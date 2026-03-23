import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Param, 
  Delete, 
  Headers,
  UseGuards,
  HttpException,
  HttpStatus,
  HttpCode,
  Res,
  Query
} from '@nestjs/common';
import { Response } from 'express';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { TokenLogEntryDto } from './dto/token-log-entry.dto';
import { BreakDto } from './dto/break.dto';
import { ApiResponseDto } from '../common/dto/api-response.dto';
import { LogEntryDto } from './dto/log-entry.dto';
import { CreateWalletPassDto } from './dto/create-wallet-pass.dto';
import { UserLogEntryDto } from './dto/user-log-entry.dto';
import { UserBreakDto } from './dto/user-break.dto';
import { CreateLogDto } from './dto/create-log.dto';
import { BulkCreateLogDto } from './dto/bulk-create-log.dto';
import { PayrollReportDto } from './dto/payroll-report.dto';
import { TimesheetDto } from './dto/timesheet.dto';
import { FaceLogEntryDto } from './dto/face-log-entry.dto';
import { RegisterFaceDto } from './dto/register-face.dto';
import { GetStatusDto } from './dto/get-status.dto';
import { SetActiveStatusDto } from './dto/set-active-status.dto';
import { GetEmployeesDto } from './dto/get-employees.dto';
import { DashboardDto } from './dto/dashboard.dto';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  // Create employee
  @Post()
  @HttpCode(201)
  async create(@Body() createEmployeeDto: CreateEmployeeDto) {
    const result = await this.employeesService.create(createEmployeeDto);
    return ApiResponseDto.success(result, 'Employee created successfully', 201);
  }

  // Get payroll report with worked hours and calculated pay
  @Get('payroll-report')
  @HttpCode(200)
  async getPayrollReport(@Query() query: PayrollReportDto) {
    return this.employeesService.getPayrollReport(query);
  }

  // Get daily timesheet with clock-in/out times for specific employee
  @Get('timesheet')
  @HttpCode(200)
  async getEmployeeTimesheet(@Query() query: TimesheetDto) {
    const timesheet = await this.employeesService.getEmployeeTimesheet(query);
    return ApiResponseDto.success(timesheet, 'Employee timesheet retrieved successfully');
  }

  // Get all employees
  @Get()
  @HttpCode(200)
  async findAll(@Query() query: GetEmployeesDto) {
    const employees = await this.employeesService.findAll(query);
    return ApiResponseDto.success(employees, 'Employees retrieved successfully');
  }

  // Get employees logs
  @Get('logs/:id')
  @HttpCode(200)
  async getEmployeesLogs(@Param('id') id: string) {
    const logs = await this.employeesService.getEmployeeLogs(id);
    return ApiResponseDto.success(logs, 'Employees logs retrieved successfully');
  }

  @Get('create-pass/:id')
  @HttpCode(200)
  async createPass(@Param('id') id: string) {
    const result = await this.employeesService.createPass(id);
    return ApiResponseDto.success(result, 'Pass created successfully');
  }

  // Create Apple Wallet Pass
  @Post('wallet-pass/:id')
  @HttpCode(201)
  async createWalletPass(
    @Param('id') id: string,
    @Res() res: Response
  ) {
    const result = await this.employeesService.createWalletPass(id);
    
    // Set headers for .pkpass file download
    res.set({
      'Content-Type': 'application/vnd.apple.pkpass',
      'Content-Disposition': `attachment; filename="${result.fileName}"`,
      'Content-Length': result.passBuffer.length.toString(),
    });
    
    res.send(result.passBuffer);
  }

  // Get employee by ID
  @Get('one')
  @HttpCode(200)
  async findOne(@Headers('authorization') authHeader: string) {
       if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new HttpException('Token required', HttpStatus.UNAUTHORIZED);
    }

    
    const token = authHeader.substring(7);
    const employee = await this.employeesService.findOne(token);
    if (!employee) {
      throw new HttpException('Employee not found', HttpStatus.NOT_FOUND);
    }
    return ApiResponseDto.success(employee, 'Employee retrieved successfully');
  }

  // Get dashboard data for active employees
  @Get('dashboard')
  @HttpCode(200)
  async getDashboard(@Query() query: DashboardDto) {
    const dashboardData = await this.employeesService.getDashboardData(query);
    return ApiResponseDto.success(dashboardData, 'Dashboard data retrieved successfully');
  }

  // Get employee by ID
  @Get(':id')
  @HttpCode(200)
  async findOneById(@Param('id') id: string) {
    const employee = await this.employeesService.getEmployee(id);
    return ApiResponseDto.success(employee, 'Employee retrieved successfully');
  }

  // Update employee
  @Post('update/:id')
  @HttpCode(200)
  async update(@Param('id') id: string, @Body() updateEmployeeDto: UpdateEmployeeDto) {
    const employee = await this.employeesService.update(id, updateEmployeeDto);
    return ApiResponseDto.success(employee, 'Employee updated successfully');
  }

  // Delete employee
  @Delete(':id')
  @HttpCode(200)
  async remove(@Param('id') id: string) {
    const result = await this.employeesService.remove(id);
    return ApiResponseDto.success(result, 'Employee deleted successfully');
  }

  // Activate/Deactivate employee
  @Post(':id/active-status')
  @HttpCode(200)
  async setActiveStatus(@Param('id') id: string, @Body() setActiveStatusDto: SetActiveStatusDto) {
    const employee = await this.employeesService.setActiveStatus(id, setActiveStatusDto.active);
    return ApiResponseDto.success(employee, `Employee ${setActiveStatusDto.active ? 'activated' : 'deactivated'} successfully`);
  }

  // Log entry using userId (NEW PREFERRED METHOD)
  @Post('log-user')
  @HttpCode(201)
  async logEntryWithUserId(@Body() userLogEntryDto: UserLogEntryDto) {
    const result = await this.employeesService.logEntryWithUserId(userLogEntryDto);
    return ApiResponseDto.success(result, result.message, 201);
  }

  // Create or replace log with specific date/time
  @Post('create-log')
  @HttpCode(201)
  async createLog(@Body() createLogDto: CreateLogDto) {
    const result = await this.employeesService.createLog(createLogDto);
    return ApiResponseDto.success(result, result.message, 201);
  }

  // Bulk create logs for multiple employees across multiple dates
  // Creates IN/OUT logs and BREAK records for multiple employees and dates
  // Request body: { dates: string[], employeeIds: string[], hoursWorked: number, breakMinutes: number, comment?: string }
  // Example: { "dates": ["2026-01-14", "2026-01-15"], "employeeIds": ["emp1", "emp2"], "hoursWorked": 8, "breakMinutes": 30, "comment": "Regular work day" }
  @Post('bulk-create-logs')
  @HttpCode(201)
  async bulkCreateLogs(@Body() bulkCreateLogDto: BulkCreateLogDto) {
    const result = await this.employeesService.bulkCreateLogs(bulkCreateLogDto);
    return ApiResponseDto.success(result, result.message, 201);
  }

  // Log entry using token (DEPRECATED - kept for backward compatibility)
  @Post('log')
  @HttpCode(201)
  async logEntryWithToken(@Headers('Authorization') authHeader: string, @Body() tokenLogEntryDto: TokenLogEntryDto) {
       if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new HttpException('Token required', HttpStatus.UNAUTHORIZED);
    }
    
    const token = authHeader.substring(7);
    const result = await this.employeesService.logEntryWithToken(tokenLogEntryDto, token);
    return ApiResponseDto.success(result, result.message, 201);
  }

  // // Log entry/salida/break with specific type
  // @Post(':id/log')
  // @HttpCode(201)
  // async logEntry(@Param('id') id: string, @Body() logEntryDto: LogEntryDto) {
  //   const result = await this.employeesService.logEntry(id, logEntryDto);
  //   return ApiResponseDto.success(result, result.message, 201);
  // }

  // // Log specific break
  // @Post(':id/break-log')
  // @HttpCode(201)
  // async logBreak(@Param('id') id: string, @Body() logEntryDto: LogEntryDto) {
  //   const result = await this.employeesService.logBreak(id, logEntryDto);
  //   return ApiResponseDto.success(result, result.message, 201);
  // }

  // Handle break using userId (NEW PREFERRED METHOD)
  @Post('break-user')
  @HttpCode(201)
  async handleBreakWithUserId(@Body() userBreakDto: UserBreakDto) {
    const result = await this.employeesService.handleBreakWithUserId(userBreakDto);
    return ApiResponseDto.success(result, result.message);
  }


  // Log out using userId (NEW PREFERRED METHOD)
  @Post('logout-user')
  @HttpCode(201)
  async logOutWithUserId(@Body() userLogEntryDto: UserLogEntryDto) {
    const result = await this.employeesService.logOutWithUserId(userLogEntryDto);
    return ApiResponseDto.success(result, result.message, 201);
  }

  // Log specific logout - requires token (DEPRECATED)
  @Post('logout')
  @HttpCode(201)
  async logOut(@Headers('authorization') authHeader: string, @Body() logEntryDto: LogEntryDto) {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new HttpException('Token required', HttpStatus.UNAUTHORIZED);
    }
    
    const token = authHeader.substring(7); // Remove 'Bearer '
    const result = await this.employeesService.logOut(token, logEntryDto);
    return ApiResponseDto.success(result, result.message, 201);
  }

  // Get current employee status
  @Get(':id/status')
  @HttpCode(200)
  async getCurrentStatus(@Param('id') id: string) {
    const status = await this.employeesService.getCurrentStatus(id);
    return ApiResponseDto.success(status, 'Employee status retrieved successfully');
  }

  // Get current employee status using face recognition or employee ID
  @Post('status')
  @HttpCode(200)
  async getCurrentStatusWithFace(@Body() getStatusDto: GetStatusDto) {
    const status = await this.employeesService.getCurrentStatusWithFace(getStatusDto);
    return ApiResponseDto.success(status, 'Employee status retrieved successfully');
  }

  // Get employees with visitors
  @Get('with-visitors/list')
  @HttpCode(200)
  async getEmployeesWithVisitors() {
    const employees = await this.employeesService.getEmployeesWithVisitors();
    return ApiResponseDto.success(employees, 'Employees with visitors retrieved successfully');
  }

  // Trigger wallet pass update for an employee
  @Post(':id/update-pass')
  @HttpCode(200)
  async triggerPassUpdate(@Param('id') id: string) {
    const result = await this.employeesService.triggerWalletPassUpdate(id);
    return ApiResponseDto.success(result, 'Wallet pass update triggered successfully');
  }

  // Delete all logs and breaks for a specific employee on a specific workday
  @Delete(':id/logs/:workday')
  @HttpCode(200)
  async deleteLog(@Param('id') id: string, @Param('workday') workday: string) {
    const result = await this.employeesService.deleteLog(id, workday);
    return ApiResponseDto.success(result, result.message);
  }

  // DEBUG: Check certificates (temporary endpoint)
  @Get('debug/certificates')
  @HttpCode(200)
  async debugCertificates() {
    const fs = require('fs');
    const path = require('path');
    
    const certificatesPath = path.join(process.cwd(), 'src/certificates');
    const rootCertificatesPath = path.join(process.cwd(), 'certificates');
    
    const result = {
      currentWorkingDirectory: process.cwd(),
      srcCertificatesExists: fs.existsSync(certificatesPath),
      rootCertificatesExists: fs.existsSync(rootCertificatesPath),
      srcCertificatesFiles: fs.existsSync(certificatesPath) ? fs.readdirSync(certificatesPath) : [],
      rootCertificatesFiles: fs.existsSync(rootCertificatesPath) ? fs.readdirSync(rootCertificatesPath) : [],
    };
    
    return ApiResponseDto.success(result, 'Debug information retrieved');
  }
  
  // Get employee pass image as base64
  @Get('pass-image-base64/:id')
  @HttpCode(200)
  async getPassImageBase64(@Param('id') id: string) {
    const result = await this.employeesService.generatePassImage(id);
    
    // Convert buffer to base64
    const base64Image = Buffer.from(result.imageBuffer).toString('base64');
    
    return ApiResponseDto.success({
      employee: result.employee,
      status: result.status,
      statusColor: result.statusColor,
      imageBase64: base64Image,
      imageType: 'image/png'
    }, 'Employee pass image generated successfully');
  }

  // Register face for employee (Face ID registration)
  @Post('face/register')
  @HttpCode(201)
  async registerFace(@Body() registerFaceDto: RegisterFaceDto) {
    const result = await this.employeesService.registerFace(registerFaceDto);
    return ApiResponseDto.success(result, result.message, 201);
  }

  // Log entry using face recognition (Face ID)
  @Post('face/log')
  @HttpCode(201)
  async logEntryWithFace(@Body() faceLogEntryDto: FaceLogEntryDto) {
    const result = await this.employeesService.logEntryWithFace(faceLogEntryDto);
    return ApiResponseDto.success(result, result.message || 'Entry logged successfully with face recognition', 201);
  }

  // Delete face registration for employee
  @Delete(':id/face')
  @HttpCode(200)
  async deleteFaceRegistration(@Param('id') id: string) {
    const result = await this.employeesService.deleteFaceRegistration(id);
    return ApiResponseDto.success(result, result.message);
  }

  // Reset face ID for employee (removes face registration and allows re-registration)
  @Post(':id/reset-face')
  @HttpCode(200)
  async resetFaceId(@Param('id') id: string) {
    const result = await this.employeesService.deleteFaceRegistration(id);
    return ApiResponseDto.success(result, 'Face ID reset successfully. Employee can now register a new face.');
  }


} 