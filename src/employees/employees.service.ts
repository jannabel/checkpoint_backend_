import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService, UserType } from '../jwt/jwt.service';
import { RekognitionService } from '../common/services/rekognition.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { TokenLogEntryDto } from './dto/token-log-entry.dto';
import { BreakDto } from './dto/break.dto';
import { LogEntryDto } from './dto/log-entry.dto';
import { UserLogEntryDto } from './dto/user-log-entry.dto';
import { UserBreakDto } from './dto/user-break.dto';
import { CreateLogDto } from './dto/create-log.dto';
import { PayrollReportDto, PayrollReportResult, PayrollReportResponse } from './dto/payroll-report.dto';
import { TimesheetDto, TimesheetResult } from './dto/timesheet.dto';
import { FaceLogEntryDto } from './dto/face-log-entry.dto';
import { RegisterFaceDto } from './dto/register-face.dto';
import { DashboardDto } from './dto/dashboard.dto';
import { LogType } from '@prisma/client';
import { PKPass } from 'passkit-generator';
import * as https from 'https';
import { differenceInMinutes, isSameDay } from 'date-fns';
import * as puppeteer from 'puppeteer';
import * as QRCode from 'qrcode';
import { DateTime } from 'luxon';

@Injectable()
export class EmployeesService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private rekognitionService: RekognitionService,
  ) {}

  // Crear empleado
  async create(createEmployeeDto: CreateEmployeeDto) {
    const employee = await this.prisma.employee.create({
      data: {
        ...createEmployeeDto,
        hasVisitors: createEmployeeDto.hasVisitors ?? false,
      },
    });

    // Generar token JWT para el empleado
    const token = this.jwtService.generateToken(employee.id, UserType.EMPLOYEE);

    return {
      employee,
      token,
      userId: employee.id,
    };
  }

  async createPass(id: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
     
    });
    if (!employee) {
      throw new UnauthorizedException('Employee not found');
    }

    // Generate a pass for the employee
    const token = this.jwtService.generateToken(employee.id, UserType.EMPLOYEE);

    return {
      employee,
      token,
    };
  }

  async createWalletPass(employeeId: string, isUpdate: boolean = false, existingSerialNumber?: string) {

    // Verify employee exists
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      include: {
        logs: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });
   

    if (!employee) {
      throw new BadRequestException('Employee not found');
    }

    // Create JSON object with the employee ID (no more JWT token)
    const employeeData = {
      token: employeeId,
      usertype: 0
    };

    try {
      // Load certificates from Supabase Storage only

      let signerCert: string;
      let signerKey: string;
      let wwdr: string;

       try {
         signerCert = await this.downloadCertificateFromSupabase('signerCert.pem');
         signerKey = await this.downloadCertificateFromSupabase('signerKey.pem');
         wwdr = await this.downloadCertificateFromSupabase('wwdr.pem');
       } catch (error) {
         throw new Error('Apple Wallet certificates not found in Supabase: ' + error.message);
       }

       const passData = await this.downloadTemplateJsonFromSupabase();

      // Update pass data with employee information
      if (isUpdate && existingSerialNumber) {
        // For updates, use the existing serial number
        passData.serialNumber = existingSerialNumber;
      } else {
        // For new passes, generate a new serial number
        passData.serialNumber = `EMP-${employeeId}-${Date.now()}`;
      }
      
      passData.description = `${employee.name || 'Employee'} - RIVERO Employee Access Pass`;
      
      // Update fields
      if (passData.generic && passData.generic.primaryFields) {
        passData.generic.primaryFields[0].value = employee.name || 'Employee';
      }
      if (passData.generic && passData.generic.secondaryFields) {
        var currentStatus = employee.logs.length > 0 ? employee.logs[0].LogType : null;
        switch (currentStatus) {
          case LogType.IN:
            passData.generic.secondaryFields[0].value = 'Working';
            break;
          case LogType.OUT:
            passData.generic.secondaryFields[0].value = 'Logged Out';
            break;
          case LogType.BREAK:
            passData.generic.secondaryFields[0].value = 'On Break';
            break;
          default:
            passData.generic.secondaryFields[0].value = 'Inactive';
            break;
        }
      }

      if (passData.generic && passData.generic.secondaryFields) {
        passData.generic.secondaryFields[1].value = employee.position || 'Warehouse';
      }
      if (passData.generic && passData.generic.auxiliaryFields) {
        passData.generic.auxiliaryFields[0].value = employee.email || 'employee@rivero.com';
      }
      passData.authenticationToken = employee.id;
      // Update barcode with employee data
      if (passData.barcodes && passData.barcodes[0]) {
        passData.barcodes[0].message = JSON.stringify(employeeData);
      }

      // Only create wallet registration record for new passes
      if (!isUpdate) {
        await this.prisma.walletRegistration.create({
          data: {
            userId: employee.id,
            serialNumber: passData.serialNumber,
            deviceLibraryIdentifier: `device-${employee.id}-${Date.now()}`, // Placeholder until real device registration
            pushToken: `push-${employee.id}-${Date.now()}`, // Placeholder until real push token
          },
        });
        console.log(`Created new wallet registration for employee ${employeeId}`);
      } else {
        console.log(`Skipping wallet registration creation for update of employee ${employeeId}`);
      }

             // Load template files from Supabase Storage
       console.log('Loading template images from Supabase Storage...');
       const iconPng = await this.downloadTemplateFromSupabase('icon.png');
       const icon2xPng = await this.downloadTemplateFromSupabase('icon@2x.png');
       const logoPng = await this.downloadTemplateFromSupabase('logo.png');

       // Configure PKPass
       const pass = new PKPass(
         {
           'icon.png': iconPng,
           'icon@2x.png': icon2xPng,
           'logo.png': logoPng,
           'pass.json': Buffer.from(JSON.stringify(passData)),
         },
                 {
           signerCert: signerCert,
           signerKey: signerKey,
           wwdr: wwdr,
           signerKeyPassphrase: process.env.SIGNER_KEY_PASSPHRASE || 'rivero123', // Default passphrase
         },
        {
          serialNumber: passData.serialNumber,
          description: `${employee.name} - Access Card`,
          organizationName: 'Rivero',
          passTypeIdentifier: 'pass.com.rivero',
          teamIdentifier: 'KQKP59ZQDG',
          webServiceURL: 'https://checkpointbackend-production.up.railway.app/passes/v1',
          authenticationToken: employeeId,
        }
      );

      // Images are already loaded from Supabase and passed to PKPass constructor above

      // Generate the .pkpass file as buffer
      const passBuffer = pass.getAsBuffer();

      return {
        success: true,
        employee: {
          id: employee.id,
          name: employee.name
        },
        employeeData,
        passBuffer,
        serialNumber: passData.serialNumber,
        fileName: `${employee.name?.replace(/\s+/g, '_') || 'employee'}_pass.pkpass`,
        message: isUpdate ? 'Apple Wallet pass updated successfully' : 'Apple Wallet pass created successfully'
      };
    } catch (error) {
      console.error('Error creating Apple Wallet pass:', error);
      throw new BadRequestException('Failed to generate Apple Wallet pass: ' + error.message);
    }
  }





  /**
   * Trigger wallet pass update for an employee
   */
  async triggerWalletPassUpdate(employeeId: string) {
    // Verify employee exists
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
    });

    if (!employee) {
      throw new BadRequestException('Employee not found');
    }

    // Find all wallet registrations for this employee
    const registrations = await this.prisma.walletRegistration.findMany({
      where: { userId: employeeId },
    });

    if (registrations.length === 0) {
      console.log(`No wallet registrations found for employee ${employeeId}`);
      return {
        employeeId,
        message: 'No wallet registrations found for this employee'
      };
    }

    // Update the registration timestamps to mark passes as modified
    await this.prisma.walletRegistration.updateMany({
      where: { userId: employeeId },
      data: { updatedAt: new Date() },
    });

    // Send push notifications to all registered devices
    let successCount = 0;
    let failureCount = 0;

    // Use the latest status from the last log for the pass update
    const lastLog = await this.prisma.employeeLogs.findFirst({
      where: { employeeId },
      orderBy: { createdAt: 'desc' },
      select: { LogType: true },
    });

    const currentStatus = lastLog?.LogType || LogType.OUT;

    for (const registration of registrations) {
      if (registration.pushToken && !registration.pushToken.startsWith('push-')) {
        try {
          // Use the new reliable push notification method
          const { ApnService } = await import('../wallet/apn.service');
          const apnService = new ApnService();
          await apnService.sendPassUpdateNotification(registration.pushToken);
          successCount++;
          console.log(`✅ Push notification sent for device ${registration.deviceLibraryIdentifier}`);
        } catch (error) {
          failureCount++;
          console.error(`❌ Failed to send push notification to ${registration.deviceLibraryIdentifier}:`, error.message);
        }
      }
    }

    return {
      employeeId,
      totalDevices: registrations.length,
      successCount,
      failureCount,
      message: `Wallet pass update triggered successfully. Sent ${successCount}/${registrations.length} notifications.`
    };
  }

  // Obtener todos los empleados
  async findAll(filters?: { active?: boolean | null }) {
    // Build the where clause for active status
    // If active is null/undefined, filter to only active employees (default behavior)
    // If active is provided (any value), include both active and inactive employees
    const activeFilter = filters?.active === null || filters?.active === undefined 
      ? { active: true }  // Default: only active employees
      : {};  // If filter is provided, don't filter by active (include all)

    const employees = await this.prisma.employee.findMany({
      where: {
        ...activeFilter,
      },
      orderBy: {
        name: 'asc'
      },
      include: {
        logs: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
        breaks: {
          where: { endTime: null },
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    return employees.map(employee => ({
      id: employee.id,
      name: employee.name,
      email: employee.email,
      phone: employee.phone,
      department: employee.department,
      position: employee.position,
      address: employee.address,
      hasVisitors: employee.hasVisitors,
      payrate: employee.payrate,
      salary_type: employee.salary_type,
      baseSalary: employee.baseSalary,
      accountNumber: employee.accountNumber,
      active: employee.active,
      currentStatus: {
        lastLog: employee.logs[0] || null,
        activeBreak: employee.breaks[0] || null
      },
      createdAt: employee.createdAt,
      updatedAt: employee.updatedAt
    }));
  }

  async getEmployee(id: string) {
    
  
    var employee = await this.prisma.employee.findUnique({
       where: { id },
     
     });
     if (!employee) {
       throw new BadRequestException('Employee not found');
     }
     return employee;
   }

  // Obtener empleado por ID
  async findOne(id: string) {
    
  
   var employee = await this.prisma.employee.findUnique({
      where: { id },
      include: {
        logs: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
        breaks: {
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    });
    if (!employee) {
      throw new BadRequestException('Employee not found');
    }
    return employee;
  }


  // Obtener logs de empleados
  async getEmployeeLogs(id: string) {
    return this.prisma.employeeLogs.findMany({
      where: { employeeId: id },
      include: {
        employee: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      take: 5,  
    });
  }

  // Actualizar empleado
  async update(id: string, updateEmployeeDto: UpdateEmployeeDto) {
    return this.prisma.employee.update({
      where: { id },
      data: updateEmployeeDto,
    });
  }

  // Eliminar empleado
  async remove(id: string) {
    return this.prisma.employee.delete({
      where: { id },
    });
  }

  // Activate/Deactivate employee
  async setActiveStatus(id: string, active: boolean) {
    const employee = await this.prisma.employee.findUnique({
      where: { id },
    });

    if (!employee) {
      throw new BadRequestException('Employee not found');
    }

    return this.prisma.employee.update({
      where: { id },
      data: { active },
    });
  }

  async logEntryWithUserId(userLogEntryDto: UserLogEntryDto) {
    let employeeId: string;
    let faceRecognitionResult: { employeeId: string; similarity: number; recognized: boolean } | null = null;

    // If faceImage is provided, use face recognition
    if (userLogEntryDto.faceImage) {
      try {
        // Convert base64 image to buffer
        let imageBuffer: Buffer;
        try {
          // Remove data URL prefix if present (e.g., "data:image/jpeg;base64,...")
          const base64Data = userLogEntryDto.faceImage.includes(',')
            ? userLogEntryDto.faceImage.split(',')[1]
            : userLogEntryDto.faceImage;
          imageBuffer = Buffer.from(base64Data, 'base64');
        } catch (error) {
          throw new BadRequestException('Invalid base64 image format');
        }

        // Execute anti-spoofing validation and face search in parallel for better performance
        const [antiSpoofingResult, faceMatch] = await Promise.allSettled([
          this.rekognitionService.validateAntiSpoofing(imageBuffer),
          this.rekognitionService.searchFaceByImage(imageBuffer, 85),
        ]);

        // Check anti-spoofing validation first
        if (antiSpoofingResult.status === 'rejected') {
          const error = antiSpoofingResult.reason;
          if (error instanceof BadRequestException) {
            throw error;
          }
          throw new BadRequestException('Failed to validate image authenticity: ' + error.message);
        }

        // Check face search result
        if (faceMatch.status === 'rejected') {
          const error = faceMatch.reason;
          if (error instanceof BadRequestException) {
            throw error;
          }
          throw new BadRequestException('Failed to search face: ' + error.message);
        }

        if (!faceMatch.value) {
          throw new BadRequestException('Face not recognized. Please ensure your face is registered.');
        }

        employeeId = faceMatch.value.employeeId;
        faceRecognitionResult = {
          employeeId: faceMatch.value.employeeId,
          similarity: faceMatch.value.similarity,
          recognized: true,
        };
      } catch (error) {
        console.error('Error in face recognition:', error);
        if (error instanceof BadRequestException) {
          throw error;
        }
        throw new BadRequestException('Failed to recognize face: ' + error.message);
      }
    } else if (userLogEntryDto.employeeId) {
      // Use provided employeeId
      employeeId = userLogEntryDto.employeeId;
    } else {
      throw new BadRequestException('Either employeeId or faceImage must be provided');
    }

    console.log('Logging entry for employee %s with type %s', employeeId, userLogEntryDto.logType);

    // Verify employee exists and check for existing logs in parallel
    // Use NOW() from PostgreSQL directly in Miami timezone for accurate date comparison
    const requestedLogType = userLogEntryDto.logType || LogType.IN;
    
    const [employee, existingLogOfType, hasInLog] = await Promise.all([
      this.prisma.employee.findUnique({
        where: { id: employeeId },
        select: {
          id: true,
          name: true,
          email: true,
          hasFaceRegistered: true,
          faceId: true,
        },
      }),
      // Check if there's already a log of this type today using NOW() from PostgreSQL
      this.prisma.$queryRaw<{ id: string }[]>`
        SELECT id FROM public."EmployeeLogs"
        WHERE "employeeId" = ${employeeId}
        AND "LogType"::text = ${requestedLogType}
        AND DATE("createdAt" AT TIME ZONE 'UTC' AT TIME ZONE 'America/New_York') = DATE(NOW() AT TIME ZONE 'America/New_York')
        LIMIT 1;
      `,
      // For OUT log, check if there's an IN log first (only if needed)
      requestedLogType === LogType.OUT
        ? this.prisma.$queryRaw<{ id: string }[]>`
            SELECT id FROM public."EmployeeLogs"
            WHERE "employeeId" = ${employeeId}
            AND "LogType"::text = 'IN'
            AND DATE("createdAt" AT TIME ZONE 'UTC' AT TIME ZONE 'America/New_York') = DATE(NOW() AT TIME ZONE 'America/New_York')
            LIMIT 1;
          `
        : Promise.resolve([]),
    ]);

    if (!employee) {
      throw new BadRequestException('Employee not found');
    }

    // Check if there's already a log of this type today
    if (existingLogOfType && existingLogOfType.length > 0) {
      throw new BadRequestException(`Already have a ${requestedLogType} log for today`);
    }

    // For OUT log, check if there's an IN log first
    if (requestedLogType === LogType.OUT && (!hasInLog || hasInLog.length === 0)) {
      throw new BadRequestException('Cannot log OUT without an IN log first');
    }

    const logEntryDto: LogEntryDto = {
      logType: userLogEntryDto.logType,
      details: userLogEntryDto.details || (faceRecognitionResult ? `Face recognition entry (similarity: ${faceRecognitionResult.similarity.toFixed(2)}%)` : undefined),
    };

    const result = await this.logEntry(employeeId, logEntryDto);

    // Add hasFaceRegistered and face recognition info to response
    const response: any = {
      ...result,
      hasFaceRegistered: employee.hasFaceRegistered,
      faceId: employee.faceId,
      faceRecognition: faceRecognitionResult,
    };

    // Add employee face registration info (ensure it's in the employee object too)
    if (result.log && typeof result.log === 'object') {
      // Ensure employee object has face registration info
      if ('employee' in result.log && result.log.employee) {
        response.employee = {
          ...(result.log as any).employee,
          hasFaceRegistered: employee.hasFaceRegistered,
          faceId: employee.faceId,
        };
      } else {
        // If log doesn't have employee nested, add it separately
        response.employee = {
          id: employee.id,
          name: employee.name,
          email: employee.email,
          hasFaceRegistered: employee.hasFaceRegistered,
          faceId: employee.faceId,
        };
      }
    } else {
      // Fallback if result.log structure is unexpected
      response.employee = {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        hasFaceRegistered: employee.hasFaceRegistered,
        faceId: employee.faceId,
      };
    }

    return response;
  }

  // Log entry using token (DEPRECATED - keep for backward compatibility)
  async logEntryWithToken(tokenLogEntryDto: TokenLogEntryDto,  id: string) {
    

    const employeeId = id;
    
    const logEntryDto: LogEntryDto = {
      logType: tokenLogEntryDto.logType,
      details: tokenLogEntryDto.details,
    };

    return this.logEntry(employeeId, logEntryDto);
  }

  // Registrar entrada/salida/break (IN/OUT/BREAK)
  async logEntry(employeeId: string, logEntryDto: LogEntryDto) {
    console.log('Logging entry for employee %s with type %s', employeeId, logEntryDto.logType);
    // Use transaction for consistency and performance
    try {
    const result = await this.prisma.$transaction(async (tx) => {
      // Get last log and active break in parallel for better performance
      const [lastLog, activeBreak] = await Promise.all([
        tx.employeeLogs.findFirst({
          where: { employeeId },
          orderBy: { createdAt: 'desc' },
          select: { LogType: true, createdAt: true }
        }),
        tx.breaks.findFirst({
          where: {
            employeeId,
            endTime: null,
          },
          select: { id: true, startTime: true }
        })
        
      ]);
    
   // obtener partes en zona America/New_York (Miami) y construir "YYYY-MM-DD HH:mm:ss"
   const now = new Date();
   const parts = new Intl.DateTimeFormat('en-US', {
     timeZone: 'America/New_York',
     year: 'numeric',
     month: '2-digit',
     day: '2-digit',
     hour: '2-digit',
     minute: '2-digit',
     second: '2-digit',
     hour12: false,
   }).formatToParts(now).reduce((acc, p) => {
     if (p.type !== 'literal') acc[p.type] = p.value;
     return acc;
   }, {} as Record<string, string>);
   
   // Normalize hour to ensure it's always 0-23 (fix for edge case where hour can be 24)
   const hour = parseInt(parts.hour, 10) % 24;
   const normalizedHour = String(hour).padStart(2, '0');

   const miamiTs = DateTime.now()
  .setZone('America/New_York')
  .toFormat('yyyy-MM-dd HH:mm:ss');
      // Determine log type based on business logic
      let logType: LogType;
      let shouldTerminateBreak = false;

      // If no log type specified, use IN by default
      const requestedLogType = logEntryDto.logType || LogType.IN;

      switch (requestedLogType) {
        case LogType.IN:
          // If last was BREAK, terminate active break and continue with IN
          if (lastLog?.LogType === LogType.BREAK && activeBreak) {
            shouldTerminateBreak = true;
          }
          logType = LogType.IN;
          break;

        case LogType.OUT:
          // Validate no active break for logout
          if (activeBreak) {
            console.log('Active break found for employee %s: %o', employeeId, activeBreak);
            // throw new BadRequestException('Cannot log out with active break. End the break first.');
          }
          logType = LogType.OUT;
          break;

        case LogType.BREAK:
          // If there's already an active break, terminate it and log IN
          if (activeBreak) {
            shouldTerminateBreak = true;
            logType = LogType.IN;
          } else {
            // Start new break
            logType = LogType.BREAK;
          }
          break;

        default:
          throw new BadRequestException(`Invalid log type: ${requestedLogType}`);
      }

   // Terminamos break activo con hora Miami
if (shouldTerminateBreak && activeBreak) {
  await tx.$executeRaw`
    UPDATE public."Breaks"
    SET "endTime" = ${miamiTs}::timestamp,
        "createdAt" = ${miamiTs}::timestamp
    WHERE id = ${activeBreak.id};
  `;
}

if (logType === LogType.BREAK && !activeBreak) {
  await tx.$executeRaw`
    INSERT INTO public."Breaks" 
      (id, "employeeId", "createdAt", "startTime", "endTime", "details", "updatedAt")
    VALUES (
      gen_random_uuid(),
      ${employeeId},
      ${miamiTs}::timestamp,
      ${miamiTs}::timestamp,
      NULL,
      ${logEntryDto.details ?? null},
      ${miamiTs}::timestamp
    );
  `;
}


 

// INSERT usando string convertido a timestamp (sin zona)
const log = await tx.$queryRaw`
  INSERT INTO public."EmployeeLogs" 
    (id, "employeeId", "createdAt", "LogType", "details", "updatedAt")
  VALUES (
    gen_random_uuid(),
    ${employeeId},
    ${miamiTs}::timestamp,
    ${logType}::"LogType",
    ${logEntryDto.details ?? null},
    (CURRENT_TIMESTAMP AT TIME ZONE 'America/New_York')  -- updatedAt en hora Miami
  )
  RETURNING 
    id,
    "employeeId",
    "createdAt",
    "LogType",
    "details",
    "updatedAt",
    (
      SELECT row_to_json(e)
      FROM (
        SELECT id, name, email
        FROM public."Employee"
        WHERE "Employee"."id" = "EmployeeLogs"."employeeId"
      ) e
    ) AS employee;
`;

      console.log('Log created: %o', log);

      // Determine message based on action performed
      let message: string;
      switch (logType) {
        case LogType.IN:
          message = shouldTerminateBreak ? 'Break ended - Entry logged' : 'Entry logged';
          break;
        case LogType.OUT:
          message = 'Exit logged';
          break;
        case LogType.BREAK:
          message = 'Break started';
          break;
        default:
          message = 'Log recorded';
      }

      return {
        log,
        message,
        currentStatus: logType,
        hasActiveBreak: logType === LogType.BREAK,
        breakTerminated: shouldTerminateBreak,
        previousStatus: lastLog?.LogType || null,
      };
    });
    
    // Trigger wallet pass update after successful log entry
    try {
      await this.triggerWalletPassUpdate(employeeId);
    } catch (error) {
      console.warn('Failed to trigger wallet pass update:', error.message);
      // Don't fail the log entry if wallet update fails
    }
    
    return result;
  }catch (error) {
      console.error('Error logging entry:', error);
      throw new BadRequestException('Failed to log entry: ' + error.message);
    }
  }

  // Handle break using userId directly
  async handleBreakWithUserId(userBreakDto: UserBreakDto) {
try{
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).formatToParts(now).reduce((acc, p) => {
      if (p.type !== 'literal') acc[p.type] = p.value;
      return acc;
    }, {} as Record<string, string>);
    
    // Normalize hour to ensure it's always 0-23 (fix for edge case where hour can be 24)
    const hour = parseInt(parts.hour, 10) % 24;
    const normalizedHour = String(hour).padStart(2, '0');
    
    const miamiTs = `${parts.year}-${parts.month}-${parts.day} ${normalizedHour}:${parts.minute}:${parts.second}`;

    // Get current date in Miami timezone for proper date filtering
    const miamiOffset = -4 * 60 * 60 * 1000; // UTC-4 for Eastern Daylight Time
    const utcNow = new Date();
    const miamiNow = new Date(utcNow.getTime() + miamiOffset);
    
    // Create start and end of day in Miami timezone
    const startOfDay = new Date(Date.UTC(miamiNow.getUTCFullYear(), miamiNow.getUTCMonth(), miamiNow.getUTCDate(), 0, 0, 0, 0));
    const endOfDay = new Date(Date.UTC(miamiNow.getUTCFullYear(), miamiNow.getUTCMonth(), miamiNow.getUTCDate(), 23, 59, 59, 999));

    // Verify employee exists and get current status
    const employee = await this.prisma.employee.findUnique({
      where: { id: userBreakDto.employeeId },
      include: {
        logs: {
          where: {
            createdAt: {
              gte: startOfDay,
              lte: endOfDay,
            },
          },
        },
        breaks: {
          where: {
            startTime: {
              gte: startOfDay,
              lte: endOfDay,
            },
          },
          orderBy: {
            startTime: 'desc',
          },
        },
      },
    });

    if (!employee) {
      throw new BadRequestException('Employee not found');
    }

    // Check if employee is clocked in
    const hasInLog = employee.logs.some(log => log.LogType === LogType.IN);
    if (!hasInLog) {
      throw new BadRequestException('Cannot take a break without clocking in first');
    }

    // Check if employee is already clocked out
    const hasOutLog = employee.logs.some(log => log.LogType === LogType.OUT);
    if (hasOutLog) {
      throw new BadRequestException('Cannot take a break after clocking out');
    }

    // Get active break if any
    const activeBreak = employee.breaks.find(b => !b.endTime);

    if (activeBreak) {
      const updatedBreak = await this.prisma.$queryRaw`
        UPDATE public."Breaks"
        SET "endTime" = ${miamiTs}::timestamp,
            "details" = ${userBreakDto.details || 'Break ended'}
        WHERE id = ${activeBreak.id}
        RETURNING *, 
          (SELECT row_to_json(e) FROM (SELECT id, name FROM public."Employee" WHERE id = "Breaks"."employeeId") e) AS employee;
      `;
    
      return {
        break: updatedBreak,
        message: 'Break ended',
        action: 'ended',
      };
    } else {
      const newBreak = await this.prisma.$queryRaw`
        INSERT INTO public."Breaks" (id, "employeeId", "createdAt", "startTime", "details", "updatedAt")
        VALUES (gen_random_uuid(), ${employee.id}, ${miamiTs}::timestamp, ${miamiTs}::timestamp, ${userBreakDto.details || 'Break started'}, ${miamiTs}::timestamp)
        RETURNING *,
          (SELECT row_to_json(e) FROM (SELECT id, name FROM public."Employee" WHERE id = "Breaks"."employeeId") e) AS employee;
      `;
    
      return {
        break: newBreak,
        message: 'Break started',
        action: 'started',
      };
    }
    
  } catch (error) {
    console.error('Error handling break:', error);
    throw new BadRequestException('Failed to handle break: ' + error.message);
  }
  }

  // Handle break using token (DEPRECATED - keep for backward compatibility)
  async handleBreak(token: string, breakDto: BreakDto) {
    let decoded;
    try {
      decoded = this.jwtService.verifyToken(token);
      if (decoded.userType !== UserType.EMPLOYEE) {
        throw new UnauthorizedException('Token invalid for employee');
      }
    } catch (error) {
      throw new UnauthorizedException('Token invalid');
    }

    const employeeId = decoded.sub;

    const activeBreak = await this.prisma.breaks.findFirst({
      where: {
        employeeId,
        endTime: undefined,
      },
    });

    if (activeBreak) {
      const updatedBreak = await this.prisma.breaks.update({
        where: { id: activeBreak.id },
        data: {
          endTime: new Date(),
        },
        include: {
          employee: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });

      return {
        break: updatedBreak,
        message: 'Break ended',
        action: 'ended',
      };
    } else {
      const newBreak = await this.prisma.breaks.create({
        data: {
          employee: {
            connect: { id: employeeId },
          },
          endTime: null,
          startTime: new Date(),
          details: breakDto.details,
        },
        include: {
          employee: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      });

      return {
        break: newBreak,
        message: 'Break started',
        action: 'started',
      };
    }
  }

  // Log out using userId directly
  async logOutWithUserId(userLogEntryDto: UserLogEntryDto) {
    let employeeId: string;

    // If faceImage is provided, use face recognition
    if (userLogEntryDto.faceImage) {
      try {
        // Convert base64 image to buffer
        let imageBuffer: Buffer;
        try {
          const base64Data = userLogEntryDto.faceImage.includes(',')
            ? userLogEntryDto.faceImage.split(',')[1]
            : userLogEntryDto.faceImage;
          imageBuffer = Buffer.from(base64Data, 'base64');
        } catch (error) {
          throw new BadRequestException('Invalid base64 image format');
        }

        // Validate anti-spoofing before searching
        await this.rekognitionService.validateAntiSpoofing(imageBuffer);

        // Search for face in Rekognition collection
        const faceMatch = await this.rekognitionService.searchFaceByImage(imageBuffer, 85);

        if (!faceMatch) {
          throw new BadRequestException('Face not recognized. Please ensure your face is registered.');
        }

        employeeId = faceMatch.employeeId;
      } catch (error) {
        console.error('Error in face recognition:', error);
        if (error instanceof BadRequestException) {
          throw error;
        }
        throw new BadRequestException('Failed to recognize face: ' + error.message);
      }
    } else if (userLogEntryDto.employeeId) {
      employeeId = userLogEntryDto.employeeId;
    } else {
      throw new BadRequestException('Either employeeId or faceImage must be provided');
    }

    // Verify employee exists
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
    });

    if (!employee) {
      throw new BadRequestException('Employee not found');
    }

    const activeBreak = await this.prisma.breaks.findFirst({
      where: {
        employeeId,
        endTime: null,
      },
    });

    if (activeBreak) {
      throw new BadRequestException('Cannot log out with active break. End the break first.');
    }

    const log = await this.prisma.employeeLogs.create({
      data: {
        employeeId,
        LogType: LogType.OUT,
        details: userLogEntryDto.details,
      },
      include: {
        employee: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return {
      log,
      message: 'Exit logged',
      currentStatus: LogType.OUT,
      employee: {
        ...(log.employee || {}),
        hasFaceRegistered: employee.hasFaceRegistered,
        faceId: employee.faceId,
      },
    };
  }

  

  // Log out using token (DEPRECATED - keep for backward compatibility)
  async logOut(token: string, logEntryDto: LogEntryDto) {
    let decoded;
    try {
      decoded = this.jwtService.verifyToken(token);
      if (decoded.userType !== UserType.EMPLOYEE) {
        throw new UnauthorizedException('Token invalid for employee');
      }
    } catch (error) {
      throw new UnauthorizedException('Token invalid');
    }

    const employeeId = decoded.sub;

    const activeBreak = await this.prisma.breaks.findFirst({
      where: {
        employeeId,
        endTime: null,
      },
    });

    if (activeBreak) {
      throw new BadRequestException('Cannot log out with active break. End the break first.');
    }

    const log = await this.prisma.employeeLogs.create({
      data: {
        employeeId,
        LogType: LogType.OUT,
      },
      include: {
        employee: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return {
      log,
      message: 'Exit logged',
      currentStatus: LogType.OUT,
    };
  }
   fixLocal(date: Date) {
    // Convierte la fecha a ISO
    const iso = date.toISOString();
  
    // Quita la Z (porque tu hora guardada está mal y NO es UTC real)
    const noZ = iso.replace('Z', '');
  
    // Devuelve un Date interpretándolo como hora local
    return new Date(noZ);  // ← aquí ya es 06:10 correcto
  }
  

  async getCurrentStatus(employeeId: string) {
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      include: {
        logs: {
          orderBy: { createdAt: 'asc' },
        },
        breaks: {
          orderBy: { startTime: 'asc' },
        },
      },
    });
    
  
    if (!employee) {
      throw new BadRequestException('Employee not found');
    }
  
    // ---------------------------
    // FIX DE FECHAS MAL GUARDADAS
    // ---------------------------
    function fixLocal(date: Date) {
      const iso = date.toISOString().replace('Z', '');
      return new Date(iso);
    }
  
    for (const log of employee.logs) {
      log.createdAt = fixLocal(log.createdAt);
    }
  
    for (const br of employee.breaks) {
      br.startTime = fixLocal(br.startTime);
      if (br.endTime) br.endTime = fixLocal(br.endTime);
    }
  
    function toLocalDateKey(date: Date) {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, '0');
      const d = String(date.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
    
    const todayLocal = new Date();
    const todayKey = toLocalDateKey(todayLocal);
    
    // ---------------------------
    // HOY LOCAL
    // ---------------------------
    // const todayLocal = new Date();
    // const todayKey = todayLocal.toISOString().split('T')[0];
  
    // ---------------------------
    // FILTRAR SOLO LOGS DE HOY
    // ---------------------------
    const todayLogs = employee.logs.filter(log =>
      toLocalDateKey(log.createdAt) === todayKey
    );
  
    const todayBreaks = employee.breaks.filter(br =>
      toLocalDateKey(br.startTime) === todayKey
    );
  
    // ---------------------------
    // CLOCK IN / CLOCK OUT
    // ---------------------------
    const clockIn = todayLogs
      .filter(l => l.LogType === 'IN')
      .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime())[0]?.createdAt ?? null;
  
    const clockOut = todayLogs
      .filter(l => l.LogType === 'OUT')
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0]?.createdAt ?? null;
  
    // ---------------------------
    // BREAK ACTIVO
    // ---------------------------
    const activeBreak = todayBreaks.find(b => !b.endTime) ?? null;
  
    // ---------------------------
    // ÚLTIMO BREAK COMPLETO
    // ---------------------------
    const lastCompletedBreak = todayBreaks
      .filter(b => b.endTime)
      .sort((a, b) => b.endTime!.getTime() - a.endTime!.getTime())[0] ?? null;
  
    // ---------------------------
    // DETERMINAR STATUS
    // ---------------------------
    let status: 'NOT_CLOCKED_IN' | 'WORKING' | 'ON_BREAK' | 'CLOCKED_OUT' = 'NOT_CLOCKED_IN';
  
    if (clockIn && !clockOut && !activeBreak) status = 'WORKING';
    if (clockIn && !clockOut && activeBreak) status = 'ON_BREAK';
    if (clockIn && clockOut) status = 'CLOCKED_OUT';

    console.log('EMPLOYEE', employee.name, employee.id, 'status', status, 'CLOCK IN:', clockIn?.toString(), 'CLOCK OUT:', clockOut?.toString(), 'ACTIVE BREAK:', activeBreak?.startTime.toString());
    // ---------------------------
    // RESPUESTA FINAL
    // ---------------------------
    return {
      employee: {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        position: employee.position,
        department: employee.department,
        hasFaceRegistered: employee.hasFaceRegistered,
        faceId: employee.faceId,
      },
      todayActivity: {
        clockIn,
        clockOut,
        activeBreak: activeBreak
          ? {
              startTime: activeBreak.startTime,
              endTime: null,
              duration: Math.floor((Date.now() - activeBreak.startTime.getTime()) / 60000),
            }
          : null,
        lastBreak: lastCompletedBreak
          ? {
              startTime: lastCompletedBreak.startTime,
              endTime: lastCompletedBreak.endTime,
              duration:
                lastCompletedBreak.endTime &&
                Math.floor(
                  (lastCompletedBreak.endTime.getTime() - lastCompletedBreak.startTime.getTime()) /
                    60000
                ),
            }
          : null,
      },
      status,
    };
  }
  

  /**
   * Get current employee status using face recognition or employee ID
   */
  async getCurrentStatusWithFace(getStatusDto: { employeeId?: string; faceImage?: string }) {
    let employeeId: string;
    let faceRecognitionResult: { employeeId: string; similarity: number; recognized: boolean } | null = null;

    // If faceImage is provided, use face recognition
    if (getStatusDto.faceImage) {
      try {
        // Convert base64 image to buffer
        let imageBuffer: Buffer;
        try {
          // Remove data URL prefix if present (e.g., "data:image/jpeg;base64,...")
          const base64Data = getStatusDto.faceImage.includes(',')
            ? getStatusDto.faceImage.split(',')[1]
            : getStatusDto.faceImage;
          imageBuffer = Buffer.from(base64Data, 'base64');
        } catch (error) {
          throw new BadRequestException('Invalid base64 image format');
        }

        // Validate anti-spoofing before searching
        await this.rekognitionService.validateAntiSpoofing(imageBuffer);

        // Search for face in Rekognition collection
        const faceMatch = await this.rekognitionService.searchFaceByImage(imageBuffer, 85);

        if (!faceMatch) {
          throw new BadRequestException('Face not recognized. Please ensure your face is registered.');
        }

        employeeId = faceMatch.employeeId;
        faceRecognitionResult = {
          employeeId: faceMatch.employeeId,
          similarity: faceMatch.similarity,
          recognized: true,
        };
      } catch (error) {
        console.error('Error in face recognition:', error);
        if (error instanceof BadRequestException) {
          throw error;
        }
        throw new BadRequestException('Failed to recognize face: ' + error.message);
      }
    } else if (getStatusDto.employeeId) {
      // Use provided employeeId
      employeeId = getStatusDto.employeeId;
    } else {
      throw new BadRequestException('Either employeeId or faceImage must be provided');
    }

    // Get status using the existing method
    const status = await this.getCurrentStatus(employeeId);

    // Add face recognition info if used
    return {
      ...status,
      faceRecognition: faceRecognitionResult,
    };
  }


  private async downloadCertificateFromSupabase(fileName: string): Promise<string> {
    const baseUrl = 'https://xsnvhpjzdpwgmfhjroii.supabase.co/storage/v1/object/public/images/certificates';
    const url = `${baseUrl}/${fileName}`;
    
    return new Promise((resolve, reject) => {
      https.get(url, (response) => {
        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download ${fileName}: ${response.statusCode}`));
          return;
        }
        
        let data = '';
        response.on('data', (chunk) => data += chunk);
        response.on('end', () => resolve(data));
      }).on('error', (error) => {
        reject(new Error(`Error downloading ${fileName}: ${error.message}`));
      });
    });
  }

  private async downloadTemplateFromSupabase(fileName: string): Promise<Buffer> {
    const baseUrl = 'https://xsnvhpjzdpwgmfhjroii.supabase.co/storage/v1/object/public/images/pass-templates/employee.pass';
    const url = `${baseUrl}/${fileName}`;
    
    
    return new Promise((resolve, reject) => {
      https.get(url, (response) => {
     
        
        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download template ${fileName}: ${response.statusCode} ${response.statusMessage}`));
          return;
        }
        
        const chunks: Buffer[] = [];
        response.on('data', (chunk) => {
          chunks.push(chunk);
         
        });
        response.on('end', () => {
          const buffer = Buffer.concat(chunks);
      
          resolve(buffer);
        });
      }).on('error', (error) => {
        console.error(`HTTPS error downloading ${fileName}:`, error);
        reject(new Error(`Error downloading template ${fileName}: ${error.message}`));
      });
    });
  }

  private async downloadTemplateJsonFromSupabase(): Promise<any> {
    const baseUrl = 'https://xsnvhpjzdpwgmfhjroii.supabase.co/storage/v1/object/public/images/pass-templates/employee.pass';
    const url = `${baseUrl}/pass.json`;
    
    return new Promise((resolve, reject) => {
      https.get(url, (response) => {
        if (response.statusCode !== 200) {
          reject(new Error(`Failed to download pass.json: ${response.statusCode}`));
          return;
        }
        
        let data = '';
        response.on('data', (chunk) => data += chunk);
        response.on('end', () => {
          try {
            resolve(JSON.parse(data));
          } catch (error) {
            reject(new Error(`Invalid JSON in pass.json: ${error.message}`));
          }
        });
      }).on('error', (error) => {
        reject(new Error(`Error downloading pass.json: ${error.message}`));
      });
    });
  }
  

  // Create or replace log entry for specific date
  async createLog(createLogDto: CreateLogDto) {
    try {
      const { employeeId, logType, createdDate, endDate, details } = createLogDto;

      function normalizeDateTime(dateStr: string) {
        if (!/\d{2}:\d{2}:\d{2}/.test(dateStr)) {
          return dateStr + ":00";
        }
        return dateStr;
      }
    
      const createdDateNormalized = normalizeDateTime(createdDate);
      const endDateNormalized = endDate ? normalizeDateTime(endDate) : null;
    
      // Obtener el día YYYY-MM-DD para filtro rango completo local
      const day = createdDateNormalized.split('T')[0];
      const startDate = `${day}T00:00:00`;
      const endDateDay = `${day}T23:59:59`;
    
      if (logType === 'IN' || logType === 'OUT') {
        const existingLogs = await this.prisma.$queryRaw<
          { id: string }[]
        >`
          SELECT id FROM public."EmployeeLogs"
          WHERE "employeeId" = ${employeeId}
          AND "LogType"::text = ${logType}
            AND "createdAt" >= ${startDate}::timestamp
            AND "createdAt" <= ${endDateDay}::timestamp
          LIMIT 1;
        `;

        
    
        if (existingLogs.length > 0) {
          await this.prisma.$executeRaw`
            UPDATE public."EmployeeLogs"
            SET "createdAt" = ${createdDateNormalized}::timestamp,
                "details" = ${details ?? null},
                "updatedAt" = NOW()
            WHERE id = ${existingLogs[0].id};
          `;
          
          return { message: `Log ${logType} actualizado en employeeLogs` };
        } else {
          await this.prisma.$executeRaw`
            INSERT INTO public."EmployeeLogs" (id, "employeeId", "LogType", "createdAt", "details", "updatedAt" )
            VALUES (gen_random_uuid(), ${employeeId}, ${logType}::"LogType", ${createdDateNormalized}::timestamp, ${details ?? null}, NOW());
          `;
            
          return { message: `Log ${logType} creado en employeeLogs` };
        }
      }
    
      if (logType === 'BREAK') {
        const existingBreaks = await this.prisma.$queryRaw<
          { id: string }[]
        >`
          SELECT id FROM public."Breaks"
          WHERE "employeeId" = ${employeeId}
            AND "startTime" >= ${startDate}::timestamp
            AND "startTime" <= ${endDateDay}::timestamp
          LIMIT 1;
        `;
    
        if (existingBreaks.length > 0) {
          await this.prisma.$executeRaw`
            UPDATE public."Breaks"
            SET "startTime" = ${createdDateNormalized}::timestamp,
                "endTime" = ${endDateNormalized}::timestamp,
                "details" = ${details ?? null},
                "updatedAt" = NOW()
            WHERE id = ${existingBreaks[0].id};
          `;
          
          return { message: 'Break actualizado en breaks' };
        } else {
          await this.prisma.$executeRaw`
            INSERT INTO public."Breaks" (id, "employeeId", "createdAt", "startTime", "endTime", "details", "updatedAt")
            VALUES (gen_random_uuid(), ${employeeId}, ${createdDateNormalized}::timestamp, ${createdDateNormalized}::timestamp, ${endDateNormalized}::timestamp, ${details ?? null}, NOW());
          `;
          return { message: 'Break creado en breaks' };
        }
      }
    
      throw new Error('Tipo de log no válido');
    } catch (error) {
      console.error('Error creating log:', error);
      throw new BadRequestException('Failed to create log: ' + error.message);
    }
  }

  // Delete all logs and breaks for a specific employee on a specific workday
  async deleteLog(employeeId: string, workday: string) {
    // Verify employee exists
    try {
      const employee = await this.prisma.employee.findUnique({
        where: { id: employeeId },
      });

      if (!employee) {
        throw new BadRequestException('Employee not found');
      }

      // Parse the workday string to create date range
      // Expected format: YYYY-MM-DD
      if (!/^\d{4}-\d{2}-\d{2}$/.test(workday)) {
        throw new BadRequestException('Invalid workday format. Expected YYYY-MM-DD');
      }

      const [year, month, day] = workday.split('-').map(Number);
      
      // Validate date components
      if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) {
        throw new BadRequestException('Invalid date values in workday');
      }

      // Create start and end of the workday using ISO-8601 DateTime format
      const startOfDay = new Date(Date.UTC(year, month - 1, day, 0, 0, 0, 0));
      const endOfDay = new Date(Date.UTC(year, month - 1, day, 23, 59, 59, 999));

      // Validate the created dates
      if (isNaN(startOfDay.getTime()) || isNaN(endOfDay.getTime())) {
        throw new BadRequestException('Invalid workday date');
      }

      return await this.prisma.$transaction(async (tx) => {
        // Delete all logs for the employee on the specified workday using ISO-8601 DateTime format
        const deletedLogs = await tx.employeeLogs.deleteMany({
          where: {
            employeeId,
            createdAt: {
              gte: startOfDay.toISOString(),
              lte: endOfDay.toISOString(),
            },
          },
        });

        // Delete all breaks for the employee on the specified workday
        // Breaks use DateTime for startTime, so we can use Date objects directly
        const deletedBreaks = await tx.breaks.deleteMany({
          where: {
            employeeId,
            startTime: {
              gte: startOfDay,
              lte: endOfDay,
            },
          },
        });

        return {
          success: true,
          message: `Successfully deleted logs and breaks for employee ${employee.name} on ${workday}`,
          deletedLogs: deletedLogs.count,
          deletedBreaks: deletedBreaks.count,
          employeeId,
          workday,
          employeeName: employee.name,
        };
      });
    } catch (error) {
      console.error('Error deleting logs and breaks:', error);
      throw new BadRequestException('Failed to delete logs and breaks: ' + error.message);
    }
  }

   formatMinutes = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const minutes = mins % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  // Get payroll report with worked hours and calculated pay
    async getPayrollReport(filters: PayrollReportDto): Promise<PayrollReportResponse> {
    // Convert filter dates to Miami timezone and create proper date ranges
    let miamiStartDate: Date | undefined;
    let miamiEndDate: Date | undefined;
    
    if (filters.startDate && filters.endDate) {
      const miamiOffset = -4 * 60 * 60 * 1000; // UTC-4 for Eastern Daylight Time
      
      // Parse the start date and set to beginning of day in Miami timezone
      const startDate = new Date(filters.startDate);
      miamiStartDate = new Date(startDate.getTime() - miamiOffset);
      miamiStartDate.setUTCHours(0, 0, 0, 0);
      
      // Parse the end date and set to end of day in Miami timezone
      const endDate = new Date(filters.endDate);
      miamiEndDate = new Date(endDate.getTime() - miamiOffset);
      miamiEndDate.setUTCHours(23, 59, 59, 999);
    }

    // Build the where clause for active status
    // If active is null/undefined, filter to only active employees (default behavior)
    // If active is provided (any value), include both active and inactive employees
    const activeFilter = filters.active === null || filters.active === undefined 
      ? { active: true }  // Default: only active employees
      : {};  // If filter is provided, don't filter by active (include all)

    const employees = await this.prisma.employee.findMany({
      where: {
        salary_type: { not: null },
        OR: [
          { baseSalary: { not: null } },
          { payrate: { not: null } },
          
          // { logs: { some: { createdAt: { gte: miamiStartDate, lte: miamiEndDate } } } }
        ],
        ...activeFilter,
      },
      include: {
        logs: {
          orderBy: { createdAt: 'asc' },
          where: miamiStartDate && miamiEndDate ? {
            createdAt: {
              gte: miamiStartDate,
              lte: miamiEndDate
            }
          } : undefined
        },
        breaks: {
          where: {
            endTime: { not: null },
            startTime: miamiStartDate && miamiEndDate ? {
              gte: miamiStartDate,
              lte: miamiEndDate
            } : undefined
          },
        },
      },
    });

    const result: PayrollReportResult[] = [];
    
  
  

    for (const employee of employees) {
      let totalWorkedMinutes = 0;
      let totalBreakMinutes = 0;

      // Group logs by day using Miami timezone
      const logsByDate: Record<string, typeof employee.logs> = {};
      const miamiOffset = -4 * 60 * 60 * 1000; // UTC-4 for Eastern Daylight Time

      for (const log of employee.logs) {
        // Convert to Miami timezone
        const miamiDate = new Date(log.createdAt.getTime() + miamiOffset);
        const day = miamiDate.toISOString().split('T')[0];
        if (!logsByDate[day]) logsByDate[day] = [];
        logsByDate[day].push(log);
      }

      // Process each day's logs
      for (const [day, dayLogs] of Object.entries(logsByDate)) {
        const clockIn = dayLogs.find((l) => l.LogType === 'IN')?.createdAt;
        const clockOut = dayLogs
          .filter((l) => l.LogType === 'OUT')
          .map((l) => l.createdAt)
          .pop();

        if (!clockIn || !clockOut) continue;

        const dayWorkedMins = differenceInMinutes(clockOut, clockIn);
        totalWorkedMinutes += dayWorkedMins;

        // Get breaks for this day using Miami timezone
        const dayBreaks = employee.breaks.filter((brk) => {
          const miamiBreakDate = new Date(brk.startTime.getTime() + miamiOffset);
          const breakDay = miamiBreakDate.toISOString().split('T')[0];
          return breakDay === day;
        });

        const dayBreakMins = dayBreaks.reduce((sum, b) => {
          if (b.endTime) {
            return sum + differenceInMinutes(b.endTime, b.startTime);
          }
          return sum;
        }, 0);

        totalBreakMinutes += dayBreakMins;
      }

      const netMinutes = totalWorkedMinutes - totalBreakMinutes;
      const netHours = netMinutes / 60;

      let amountToPay = 0;
      if (employee.salary_type === 'HOURLY') {
        amountToPay = parseFloat((netHours * (employee.payrate || 0)).toFixed(2));
      } else {
        // For BIWEEKLY, we'll return the full base salary
        amountToPay = parseFloat((Number(employee.baseSalary || 0)).toFixed(2));
      }

      result.push({
        employeeId: employee.id,
        name: employee.name,
        position: employee.position,
        department: employee.department,
        phone: employee.phone,
        payrate: employee.payrate,
        salary_type: employee.salary_type,
        baseSalary: employee.baseSalary,
        accountNumber: employee.accountNumber,
        total_break_time: this.formatMinutes(totalBreakMinutes),
        total_worked: this.formatMinutes(netMinutes),
        amount_to_pay: amountToPay.toString()
      });
    }

    // Sort results by name
    result.sort((a, b) => a.name.localeCompare(b.name));

    return {
      success: true,
      message: "Payroll report retrieved successfully",
      data: result,
      statusCode: 200,
      timestamp: new Date().toISOString()
    };

  
  }

  // Get daily timesheet with clock-in/out times for specific employee
  async getEmployeeTimesheet(filters: TimesheetDto): Promise<TimesheetResult[]> {
    const { employeeId, startDate, endDate } = filters;
  
    // Convert filter dates to Miami timezone and create proper date ranges
    let miamiStartDate: Date | undefined;
    let miamiEndDate: Date | undefined;
    
    if (startDate && endDate) {
      const miamiOffset = -4 * 60 * 60 * 1000; // UTC-4 for Eastern Daylight Time
      
      // Parse the start date and set to beginning of day in Miami timezone
      const startDateObj = new Date(startDate);
      miamiStartDate = new Date(startDateObj.getTime() - miamiOffset);
      miamiStartDate.setUTCHours(0, 0, 0, 0);
      
      // Parse the end date and set to end of day in Miami timezone
      const endDateObj = new Date(endDate);
      miamiEndDate = new Date(endDateObj.getTime() - miamiOffset);
      miamiEndDate.setUTCHours(23, 59, 59, 999);
    }
  
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      include: {
        logs: {
          orderBy: { createdAt: 'asc' },
          where: miamiStartDate && miamiEndDate ? {
            createdAt: {
              gte: miamiStartDate,
              lte: miamiEndDate
            }
          } : undefined
        },
        breaks: {
          where: {
            endTime: { not: null },
            startTime: miamiStartDate && miamiEndDate ? {
              gte: miamiStartDate,
              lte: miamiEndDate
            } : undefined
          }
        }
      }
    });
  
    if (!employee) throw new Error('Employee not found');
  
    const result: TimesheetResult[] = [];
    const groupedByDay = new Map<string, { logs: typeof employee.logs; breaks: typeof employee.breaks }>();

    function formatHoursMinutes(start: Date, end: Date) {
      const totalMinutes = differenceInMinutes(end, start);
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      return `${hours}:${minutes.toString().padStart(2, '0')} `;
    }
    
    // Agrupar logs y breaks por día
    for (const log of employee.logs) {
      const day = log.createdAt.toISOString().split('T')[0];
      if (!groupedByDay.has(day)) groupedByDay.set(day, { logs: [], breaks: [] });
      groupedByDay.get(day)!.logs.push(log);
    }
  
    for (const br of employee.breaks) {
      const day = br.startTime.toISOString().split('T')[0];
      if (!groupedByDay.has(day)) groupedByDay.set(day, { logs: [], breaks: [] });
      groupedByDay.get(day)!.breaks.push(br);
    }
  
    for (const [day, { logs, breaks }] of groupedByDay.entries()) {
      
      const clockIn = logs.filter(l => l.LogType === 'IN').sort((a,b) => a.createdAt.getTime() - b.createdAt.getTime())[0]?.createdAt ?? null;
      const clockOut = logs.filter(l => l.LogType === 'OUT').sort((a,b) => b.createdAt.getTime() - a.createdAt.getTime())[0]?.createdAt ?? null;
  
      const validBreaksByDay = breaks.filter(b =>
        isSameDay(b.startTime, clockIn)
      );
      
      // Obtener primer break start del día
      const breakStart = validBreaksByDay
        .sort((a, b) => a.startTime.getTime() - b.startTime.getTime())[0]?.startTime ?? null;
      
      // Obtener último break end del día (puede que no exista endTime)
      const breakEnd = validBreaksByDay
        .filter(b => b.endTime)
        .sort((a, b) => b.endTime!.getTime() - a.endTime!.getTime())[0]?.endTime ?? null;
      
      const breakTimeMins =  breakStart && breakEnd ? differenceInMinutes(breakEnd, breakStart) : 0;


      
      const workedMins = clockIn && clockOut
      ? Math.max(0, differenceInMinutes(clockOut, clockIn) - breakTimeMins)
      : 0;

    
    const workedHours = workedMins / 60;
    
  
      let amountToPay = 0;
      if (employee.salary_type === 'HOURLY') {
        amountToPay = (workedMins / 60) * (employee.payrate || 0);
      } else {
        amountToPay = employee.baseSalary || 0;
      }
  
      result.push({
        employeeId: employee.id,
        name: employee.name,
        position: employee.position || '',
        department: employee.department || '',
        phone: employee.phone || '',
        payrate: employee.payrate || 0,
        salary_type: employee.salary_type || '',
        baseSalary: employee.baseSalary || 0,
        accountNumber: employee.accountNumber || '',
        work_day: day,
        clock_in: clockIn ? getHourAmPm(clockIn.toISOString()) : '',
        clock_out: clockOut ? getHourAmPm(clockOut.toISOString()) : '',
        break_start: breakStart ? getHourAmPm(breakStart.toISOString()) : '',
        break_end: breakEnd ? getHourAmPm(breakEnd.toISOString()) : '',
        break_time: this.formatMinutes(breakTimeMins),
        total_worked: this.formatMinutes(workedMins),
        amount_to_pay: amountToPay
      });
    }
    
    result.sort((a, b) => b.work_day.localeCompare(a.work_day));

    return result;
  }
  

  async getEmployeesWithVisitors() {
    return this.prisma.employee.findMany({
      where: { hasVisitors: true },
      select: {
        id: true,
        name: true,
        email: true,
        department: true,
        position: true,
      },
    });
  }

    /**
   * Get the RIVERO logo as base64 string
   */
  private async getLogoBase64(): Promise<string> {
    try {
      const fs = require('fs');
      const path = require('path');
      
      // Try to read the logo from the assets directory
      const logoPath = path.join(__dirname, '../../assets/rivero_logo.png');
      
      if (fs.existsSync(logoPath)) {
        const logoBuffer = fs.readFileSync(logoPath);
        return logoBuffer.toString('base64');
      } else {
        // Fallback: create a simple base64 encoded placeholder
        // This is a minimal 1x1 white pixel as base64
        return 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';
      }
    } catch (error) {
      console.error('Error reading logo file:', error);
      return '';
    }
  }

  /**
   * Generate an employee pass image (visual representation)
   */
  async generatePassImage(employeeId: string) {
    // Verify employee exists
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      include: {
        logs: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    if (!employee) {
      throw new BadRequestException('Employee not found');
    }

    try {
      // Get current status
      const currentStatus = employee.logs.length > 0 ? employee.logs[0].LogType : null;
      let statusText = 'Inactive';
      let statusColor = '#6B7280'; // Gray

      switch (currentStatus) {
        case LogType.IN:
          statusText = 'Working';
          statusColor = '#10B981'; // Green
          break;
        case LogType.OUT:
          statusText = 'Logged Out';
          statusColor = '#EF4444'; // Red
          break;
        case LogType.BREAK:
          statusText = 'On Break';
          statusColor = '#F59E0B'; // Yellow
          break;
      }

      // Generate QR code with employee token (same as Apple Wallet)
      const employeeToken = {
        token: employee.id,
        usertype: 0
      };
      
      const qrCodeDataURL = await QRCode.toDataURL(JSON.stringify(employeeToken), {
        width: 200,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      });

      // Create HTML template matching the design
      const htmlTemplate = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body {
              margin: 0;
              padding: 0;
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              background: #2563EB;
              width: 350px;
              height: 500px;
              display: flex;
              flex-direction: column;
            }
            .pass-container {
              flex: 1;
              padding: 20px;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
            }
            .header {
              display: flex;
              align-items: center;
              margin-bottom: 30px;
            }
            .logo {
              display: flex;
              align-items: center;
              color: white;
              font-size: 24px;
              font-weight: bold;
            }
            .employee-info {
              flex: 1;
              color: white;
            }
            .employee-name {
              font-size: 28px;
              font-weight: bold;
              margin-bottom: 15px;
            }
            .info-column {
              display: flex;
              flex-direction: column;
              margin-bottom: 15px;
              font-size: 16px;
            }
            .info-label {
              font-weight: 500;
            }
            .info-value {
              font-weight: normal;
            }
            .qr-section {
              display: flex;
              justify-content: center;
              margin-top: 20px;
            }
            .qr-container {
              background: white;
              padding: 15px;
              border-radius: 12px;
              display: flex;
              justify-content: center;
              align-items: center;
            }
            .qr-code {
              width: 120px;
              height: 120px;
            }
            .qr-code img {
              width: 100%;
              height: 100%;
              object-fit: contain;
            }
          </style>
        </head>
        <body>
          <div class="pass-container">
            <div class="header">
              <div class="logo">
                RIVERO
              </div>
            </div>
            
            <div class="employee-info">
              <div class="employee-name">${employee.name || 'Employee'}</div>
              
            
              
              <div class="info-column">
                <span class="info-label">EMAIL:</span>
                <span class="info-value">${employee.email || 'N/A'}</span>
              </div>
              
              <div class="info-column">
                <span class="info-label">POSITION:</span>
                <span class="info-value">${employee.position || 'Employee'}</span>
              </div>
            </div>
            
            <div class="qr-section">
              <div class="qr-container">
                <div class="qr-code">
                  <img src="${qrCodeDataURL}" alt="Employee QR Code" />
                </div>
              </div>
            </div>
          </div>
        </body>
        </html>
      `;

      // Convert HTML to image using Puppeteer
      const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
      
      const page = await browser.newPage();
      
      // Set up file serving for assets
     
      
      await page.setContent(htmlTemplate);
      
      // Set viewport to match the card size
      await page.setViewport({
        width: 350,
        height: 500,
        deviceScaleFactor: 2, // Higher resolution
      });
      
      // Take screenshot
      const imageBuffer = await page.screenshot({
        type: 'png',
        fullPage: false,
        clip: {
          x: 0,
          y: 0,
          width: 350,
          height: 500
        }
      });
      
      await browser.close();
      
      return {
        success: true,
        employee: {
          id: employee.id,
          name: employee.name,
          position: employee.position,
          email: employee.email,
          department: employee.department
        },
        status: statusText,
        statusColor: statusColor,
        imageBuffer: imageBuffer,
        message: 'Employee pass image generated successfully'
      };

    } catch (error) {
      console.error('Error generating employee pass image:', error);
      throw new BadRequestException('Failed to generate employee pass image: ' + error.message);
    }
  }

  /**
   * Register a face for an employee in AWS Rekognition
   */
  async registerFace(registerFaceDto: RegisterFaceDto) {
    try {
      // Verify employee exists
      const employee = await this.prisma.employee.findUnique({
        where: { id: registerFaceDto.employeeId },
      });

      if (!employee) {
        throw new BadRequestException('Employee not found');
      }

      // Convert base64 image to buffer
      let imageBuffer: Buffer;
      try {
        // Remove data URL prefix if present (e.g., "data:image/jpeg;base64,...")
        const base64Data = registerFaceDto.faceImage.includes(',')
          ? registerFaceDto.faceImage.split(',')[1]
          : registerFaceDto.faceImage;
        imageBuffer = Buffer.from(base64Data, 'base64');
      } catch (error) {
        throw new BadRequestException('Invalid base64 image format');
      }

      // Validate anti-spoofing before processing
      await this.rekognitionService.validateAntiSpoofing(imageBuffer);

      // If employee already has a face registered, delete old face first
      if (employee.hasFaceRegistered && employee.faceId) {
        try {
          await this.rekognitionService.deleteEmployeeFaces(registerFaceDto.employeeId);
        } catch (error) {
          console.warn('Failed to delete old face, continuing with new registration:', error.message);
        }
      }

      // Index face in Rekognition
      const faceId = await this.rekognitionService.indexFace(
        registerFaceDto.employeeId,
        imageBuffer
      );

      // Update employee record
      await this.prisma.employee.update({
        where: { id: registerFaceDto.employeeId },
        data: {
          hasFaceRegistered: true,
          faceId: faceId,
        },
      });

      return {
        success: true,
        employeeId: registerFaceDto.employeeId,
        faceId: faceId,
        message: 'Face registered successfully',
      };
    } catch (error) {
      console.error('Error registering face:', error);
      throw new BadRequestException('Failed to register face: ' + error.message);
    }
  }

  /**
   * Log employee entry using face recognition
   */
  async logEntryWithFace(faceLogEntryDto: FaceLogEntryDto) {
    try {
      // Convert base64 image to buffer
      let imageBuffer: Buffer;
      try {
        // Remove data URL prefix if present (e.g., "data:image/jpeg;base64,...")
        const base64Data = faceLogEntryDto.faceImage.includes(',')
          ? faceLogEntryDto.faceImage.split(',')[1]
          : faceLogEntryDto.faceImage;
        imageBuffer = Buffer.from(base64Data, 'base64');
      } catch (error) {
        throw new BadRequestException('Invalid base64 image format');
      }

      // Execute anti-spoofing validation and face search in parallel for better performance
      const [antiSpoofingResult, faceMatch] = await Promise.allSettled([
        this.rekognitionService.validateAntiSpoofing(imageBuffer),
        this.rekognitionService.searchFaceByImage(imageBuffer, 85),
      ]);

      // Check anti-spoofing validation first
      if (antiSpoofingResult.status === 'rejected') {
        const error = antiSpoofingResult.reason;
        if (error instanceof BadRequestException) {
          throw error;
        }
        throw new BadRequestException('Failed to validate image authenticity: ' + error.message);
      }

      // Check face search result
      if (faceMatch.status === 'rejected') {
        const error = faceMatch.reason;
        if (error instanceof BadRequestException) {
          throw error;
        }
        throw new BadRequestException('Failed to search face: ' + error.message);
      }

      if (!faceMatch.value) {
        throw new BadRequestException('Face not recognized. Please ensure your face is registered.');
      }

      const employeeId = faceMatch.value.employeeId;

      // Verify employee exists and is active
      const employee = await this.prisma.employee.findUnique({
        where: { id: employeeId },
        select: {
          id: true,
          name: true,
          email: true,
        },
      });

      if (!employee) {
        throw new BadRequestException('Employee not found');
      }


      // Create log entry DTO
      const logEntryDto: LogEntryDto = {
        logType: faceLogEntryDto.logType || LogType.IN,
        details: faceLogEntryDto.details || `Face recognition entry (similarity: ${faceMatch.value.similarity.toFixed(2)}%)`,
      };

      // Use existing logEntry method
      const result = await this.logEntry(employeeId, logEntryDto);

      return {
        ...result,
        faceRecognition: {
          employeeId: employeeId,
          employeeName: employee.name,
          similarity: faceMatch.value.similarity,
          recognized: true,
        },
      };
    } catch (error) {
      console.error('Error logging entry with face recognition:', error);
      if (error instanceof BadRequestException) {
        throw error;
      }
      throw new BadRequestException('Failed to log entry with face recognition: ' + error.message);
    }
  }

  /**
   * Delete face registration for an employee
   */
  async deleteFaceRegistration(employeeId: string) {
    try {
      // Verify employee exists
      const employee = await this.prisma.employee.findUnique({
        where: { id: employeeId },
      });

      if (!employee) {
        throw new BadRequestException('Employee not found');
      }

      if (!employee.hasFaceRegistered) {
        return {
          success: true,
          message: 'No face registration found for this employee',
        };
      }

      // Delete face from Rekognition
      await this.rekognitionService.deleteEmployeeFaces(employeeId);

      // Update employee record
      await this.prisma.employee.update({
        where: { id: employeeId },
        data: {
          hasFaceRegistered: false,
          faceId: null,
        },
      });

      return {
        success: true,
        employeeId: employeeId,
        message: 'Face registration deleted successfully',
      };
    } catch (error) {
      console.error('Error deleting face registration:', error);
      throw new BadRequestException('Failed to delete face registration: ' + error.message);
    }
  }

  /**
   * Get dashboard data for all active employees with their current status
   * Uses the same method as getEmployeeTimesheet but filters by a specific day
   */
  async getDashboardData(filters?: DashboardDto) {
    // Get date to filter (use provided date or today) in Miami timezone (same as getEmployeeTimesheet)
    const filterDate = filters?.date ? new Date(filters.date) : new Date();
    const miamiOffset = -4 * 60 * 60 * 1000; // UTC-4 for Eastern Daylight Time
    
    // Set to beginning of the day in Miami timezone
    const miamiStartDate = new Date(filterDate.getTime() - miamiOffset);
    miamiStartDate.setUTCHours(0, 0, 0, 0);
    
    // Set to end of the day in Miami timezone
    const miamiEndDate = new Date(filterDate.getTime() - miamiOffset);
    miamiEndDate.setUTCHours(23, 59, 59, 999);

    // Build where clause for employee filters (same structure as getEmployeeTimesheet)
    const employeeWhere: any = {
      active: true,
    };

    if (filters?.search) {
      employeeWhere.OR = [
        { name: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
      ];
    }

    if (filters?.department) {
      employeeWhere.department = { equals: filters.department, mode: 'insensitive' };
    }

    if (filters?.position) {
      employeeWhere.position = { equals: filters.position, mode: 'insensitive' };
    }

    // Get all active employees with their today's logs and breaks (same as getEmployeeTimesheet)
    const employees = await this.prisma.employee.findMany({
      where: employeeWhere,
      include: {
        logs: {
          orderBy: { createdAt: 'asc' },
          where: {
            createdAt: {
              gte: miamiStartDate,
              lte: miamiEndDate
            }
          }
        },
        breaks: {
          where: {
            startTime: {
              gte: miamiStartDate,
              lte: miamiEndDate
            }
          }
        },
      },
      orderBy: {
        name: 'asc'
      }
    });

    // Build dashboard data (same logic as getEmployeeTimesheet)
    let dashboardData = employees.map(employee => {
      // Get clock in/out from logs (same as getEmployeeTimesheet line 1765-1766)
      const clockIn = employee.logs.filter(l => l.LogType === 'IN').sort((a,b) => a.createdAt.getTime() - b.createdAt.getTime())[0]?.createdAt ?? null;
      const clockOut = employee.logs.filter(l => l.LogType === 'OUT').sort((a,b) => b.createdAt.getTime() - a.createdAt.getTime())[0]?.createdAt ?? null;
      
      // Get active break (same logic)
      const activeBreak = employee.breaks.find(b => !b.endTime)?.startTime ?? null;

      // Calculate total break time for today (same as payroll line 1641-1646)
      const totalBreakMinutes = employee.breaks.reduce((sum, b) => {
        if (b.endTime) {
          // Completed break - calculate duration
          return sum + differenceInMinutes(b.endTime, b.startTime);
        } else if (activeBreak && b.startTime.getTime() === activeBreak.getTime()) {
          // Active break - calculate duration until now
          return sum + differenceInMinutes(new Date(), b.startTime);
        }
        return sum;
      }, 0);

      // Break warning: total break time exceeds 1 hour (60 minutes)
      const breakWarning = totalBreakMinutes > 60;

      // Determine status
      let status: 'working' | 'not clocked in' | 'on break' | 'clocked out';
      if (!clockIn) {
        status = 'not clocked in';
      } else if (clockOut) {
        status = 'clocked out';
      } else if (activeBreak) {
        status = 'on break';
      } else {
        status = 'working';
      }

      // Format dates exactly like getEmployeeTimesheet (line 1811-1814)
      return {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        position: employee.position,
        department: employee.department,
        status,
        clockIn: clockIn ? getHourAmPm(clockIn.toISOString()) : '',
        clockOut: clockOut ? getHourAmPm(clockOut.toISOString()) : '',
        breakStartTime: activeBreak ? getHourAmPm(activeBreak.toISOString()) : '',
        breakEndTime: activeBreak ? getHourAmPm(activeBreak.toISOString()) : '',
        breakWarning,
      };
    });

    // Filter by status if provided
    if (filters?.status) {
      dashboardData = dashboardData.filter(emp => emp.status === filters.status);
    }

    return dashboardData;
  }

} 

function getHourAmPm(isoString: string) {
  const [hour, minute] = isoString.split('T')[1].split(':');
  let h = parseInt(hour, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12; // convierte 0 a 12
  return `${String(h).padStart(2, '0')}:${minute} ${ampm}`;
}
