import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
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
import { PayrollReportDto } from './dto/payroll-report.dto';
import { TimesheetDto } from './dto/timesheet.dto';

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
  async findAll() {
    const employees = await this.employeesService.findAll();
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


} 