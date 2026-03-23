import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService, UserType } from '../jwt/jwt.service';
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
import { LogType } from '@prisma/client';
import { PKPass } from 'passkit-generator';
import * as https from 'https';
import { differenceInMinutes, isSameDay } from 'date-fns';



@Injectable()
export class EmployeesService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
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
  async findAll() {
    const employees = await this.prisma.employee.findMany({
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

  async logEntryWithUserId(userLogEntryDto: UserLogEntryDto) {
    console.log('Logging entry for employee %s with type %s', userLogEntryDto.employeeId, userLogEntryDto.logType);
    // Verify employee exists
    const employee = await this.prisma.employee.findUnique({
      where: { id: userLogEntryDto.employeeId },
      include: {
        logs: {
          where: {
            createdAt: {
              gte: new Date(new Date().setHours(0, 0, 0, 0)), // Start of today
              lte: new Date(new Date().setHours(23, 59, 59, 999)), // End of today
            },
          },
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });

    if (!employee) {
      throw new BadRequestException('Employee not found');
    }

    // Check if there's already a log of this type today
    const existingLog = employee.logs.find(log => log.LogType === userLogEntryDto.logType);
    if (existingLog) {
      throw new BadRequestException(`Already have a ${userLogEntryDto.logType} log for today`);
    }

    // For OUT log, check if there's an IN log first
    if (userLogEntryDto.logType === LogType.OUT) {
      const hasInLog = employee.logs.some(log => log.LogType === LogType.IN);
      if (!hasInLog) {
        throw new BadRequestException('Cannot log OUT without an IN log first');
      }
    }

    const logEntryDto: LogEntryDto = {
      logType: userLogEntryDto.logType,
      details: userLogEntryDto.details,
    };

    return this.logEntry(userLogEntryDto.employeeId, logEntryDto);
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
   
   const miamiTs = `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;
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
      ("employeeId", "startTime", "endTime", "details")
    VALUES (
      ${employeeId},
      ${miamiTs}::timestamp,
      NULL,
      ${logEntryDto.details ?? null}
    );
  `;
}


 

// INSERT usando string convertido a timestamp (sin zona)
const log = await tx.$queryRaw`
  INSERT INTO public."EmployeeLogs" 
    ("employeeId", "createdAt", "LogType", "details", "updatedAt")
  VALUES (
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
    
    const miamiTs = `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}:${parts.second}`;

    // Verify employee exists and get current status
    const employee = await this.prisma.employee.findUnique({
      where: { id: userBreakDto.employeeId },
      include: {
        logs: {
          where: {
            createdAt: {
              gte: new Date(new Date().setHours(0, 0, 0, 0)), // Start of today
              lte: new Date(new Date().setHours(23, 59, 59, 999)), // End of today
            },
          },
        },
        breaks: {
          where: {
            startTime: {
              gte: new Date(new Date().setHours(0, 0, 0, 0)), // Start of today
              lte: new Date(new Date().setHours(23, 59, 59, 999)), // End of today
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
        INSERT INTO public."Breaks" ("employeeId", "createdAt", "startTime", "details", "updatedAt")
        VALUES (${employee.id}, ${miamiTs}::timestamp, ${miamiTs}::timestamp, ${userBreakDto.details || 'Break started'}, ${miamiTs}::timestamp)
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
    // Verify employee exists
    const employee = await this.prisma.employee.findUnique({
      where: { id: userLogEntryDto.employeeId },
    });

    if (!employee) {
      throw new BadRequestException('Employee not found');
    }

    const employeeId = userLogEntryDto.employeeId;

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

  async getCurrentStatus(employeeId: string) {
    // Get current date in Miami timezone
    const miamiOffset = -4 * 60 * 60 * 1000; // UTC-4 for Eastern Daylight Time
    const utcNow = new Date();
    const miamiNow = new Date(utcNow.getTime() + miamiOffset);
    
    // Create start and end of day in Miami timezone
    const startOfDay = new Date(Date.UTC(miamiNow.getUTCFullYear(), miamiNow.getUTCMonth(), miamiNow.getUTCDate(), 0, 0, 0, 0));
    const endOfDay = new Date(Date.UTC(miamiNow.getUTCFullYear(), miamiNow.getUTCMonth(), miamiNow.getUTCDate(), 23, 59, 59, 999));

    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
      include: {
        logs: {
          where: {
            createdAt: {
              gte: startOfDay,
              lte: endOfDay,
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        breaks: {
          where: {
            startTime: {
              gte: startOfDay,
              lte: endOfDay,
            },
          },
          orderBy: { startTime: 'desc' },
        },
      },
    });

    if (!employee) {
      throw new BadRequestException('Employee not found');
    }

    const clockIn = employee.logs.find(log => log.LogType === LogType.IN);
    const clockOut = employee.logs.find(log => log.LogType === LogType.OUT);
    const activeBreak = employee.breaks.find(b => !b.endTime);
    const lastCompletedBreak = employee.breaks.find(b => b.endTime);

    let status = 'NOT_CLOCKED_IN';
    if (clockIn) {
      if (clockOut) {
        status = 'CLOCKED_OUT';
      } else if (activeBreak) {
        status = 'ON_BREAK';
      } else {
        status = 'WORKING';
      }
    }

    return {
      employee: {
        id: employee.id,
        name: employee.name,
        email: employee.email,
        position: employee.position,
        department: employee.department,
      },
      todayActivity: {
        clockIn: clockIn?.createdAt || null,
        clockOut: clockOut?.createdAt || null,
        activeBreak: activeBreak ? {
          startTime: activeBreak.startTime,
          duration: activeBreak.endTime ? 
            Math.floor((activeBreak.endTime.getTime() - activeBreak.startTime.getTime()) / 1000 / 60) : 
            Math.floor((miamiNow.getTime() - activeBreak.startTime.getTime()) / 1000 / 60)
        } : null,
        lastBreak: lastCompletedBreak ? {
          startTime: lastCompletedBreak.startTime,
          endTime: lastCompletedBreak.endTime,
          duration: lastCompletedBreak.endTime ? 
            Math.floor((lastCompletedBreak.endTime.getTime() - lastCompletedBreak.startTime.getTime()) / 1000 / 60) : 
            null
        } : null,
      },
      status,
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
            INSERT INTO public."EmployeeLogs" ("employeeId", "LogType", "createdAt", "details", "updatedAt" )
            VALUES (${employeeId}, ${logType}::"LogType", ${createdDateNormalized}::timestamp, ${details ?? null}, NOW());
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
            INSERT INTO public."Breaks" ("employeeId", "startTime", "endTime", "details", "updatedAt")
            VALUES (${employeeId}, ${createdDateNormalized}::timestamp, ${endDateNormalized}::timestamp, ${details ?? null}, NOW());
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

    const employees = await this.prisma.employee.findMany({
      where: {
        salary_type: { not: null },
        OR: [
          { baseSalary: { not: null } },
          { payrate: { not: null } },
          
          // { logs: { some: { createdAt: { gte: miamiStartDate, lte: miamiEndDate } } } }
        ],
        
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

} 

function getHourAmPm(isoString: string) {
  const [hour, minute] = isoString.split('T')[1].split(':');
  let h = parseInt(hour, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12; // convierte 0 a 12
  return `${String(h).padStart(2, '0')}:${minute} ${ampm}`;
}
