"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmployeesController = void 0;
const common_1 = require("@nestjs/common");
const employees_service_1 = require("./employees.service");
const create_employee_dto_1 = require("./dto/create-employee.dto");
const update_employee_dto_1 = require("./dto/update-employee.dto");
const token_log_entry_dto_1 = require("./dto/token-log-entry.dto");
const break_dto_1 = require("./dto/break.dto");
const api_response_dto_1 = require("../common/dto/api-response.dto");
const log_entry_dto_1 = require("./dto/log-entry.dto");
const user_log_entry_dto_1 = require("./dto/user-log-entry.dto");
const user_break_dto_1 = require("./dto/user-break.dto");
const create_log_dto_1 = require("./dto/create-log.dto");
const payroll_report_dto_1 = require("./dto/payroll-report.dto");
const timesheet_dto_1 = require("./dto/timesheet.dto");
let EmployeesController = class EmployeesController {
    employeesService;
    constructor(employeesService) {
        this.employeesService = employeesService;
    }
    async create(createEmployeeDto) {
        const result = await this.employeesService.create(createEmployeeDto);
        return api_response_dto_1.ApiResponseDto.success(result, 'Employee created successfully', 201);
    }
    async getPayrollReport(query) {
        return this.employeesService.getPayrollReport(query);
    }
    async getEmployeeTimesheet(query) {
        const timesheet = await this.employeesService.getEmployeeTimesheet(query);
        return api_response_dto_1.ApiResponseDto.success(timesheet, 'Employee timesheet retrieved successfully');
    }
    async findAll() {
        const employees = await this.employeesService.findAll();
        return api_response_dto_1.ApiResponseDto.success(employees, 'Employees retrieved successfully');
    }
    async getEmployeesLogs(id) {
        const logs = await this.employeesService.getEmployeeLogs(id);
        return api_response_dto_1.ApiResponseDto.success(logs, 'Employees logs retrieved successfully');
    }
    async createPass(id) {
        const result = await this.employeesService.createPass(id);
        return api_response_dto_1.ApiResponseDto.success(result, 'Pass created successfully');
    }
    async createWalletPass(id, res) {
        const result = await this.employeesService.createWalletPass(id);
        res.set({
            'Content-Type': 'application/vnd.apple.pkpass',
            'Content-Disposition': `attachment; filename="${result.fileName}"`,
            'Content-Length': result.passBuffer.length.toString(),
        });
        res.send(result.passBuffer);
    }
    async findOne(authHeader) {
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new common_1.HttpException('Token required', common_1.HttpStatus.UNAUTHORIZED);
        }
        const token = authHeader.substring(7);
        const employee = await this.employeesService.findOne(token);
        if (!employee) {
            throw new common_1.HttpException('Employee not found', common_1.HttpStatus.NOT_FOUND);
        }
        return api_response_dto_1.ApiResponseDto.success(employee, 'Employee retrieved successfully');
    }
    async findOneById(id) {
        const employee = await this.employeesService.getEmployee(id);
        return api_response_dto_1.ApiResponseDto.success(employee, 'Employee retrieved successfully');
    }
    async update(id, updateEmployeeDto) {
        const employee = await this.employeesService.update(id, updateEmployeeDto);
        return api_response_dto_1.ApiResponseDto.success(employee, 'Employee updated successfully');
    }
    async remove(id) {
        const result = await this.employeesService.remove(id);
        return api_response_dto_1.ApiResponseDto.success(result, 'Employee deleted successfully');
    }
    async logEntryWithUserId(userLogEntryDto) {
        const result = await this.employeesService.logEntryWithUserId(userLogEntryDto);
        return api_response_dto_1.ApiResponseDto.success(result, result.message, 201);
    }
    async createLog(createLogDto) {
        const result = await this.employeesService.createLog(createLogDto);
        return api_response_dto_1.ApiResponseDto.success(result, result.message, 201);
    }
    async logEntryWithToken(authHeader, tokenLogEntryDto) {
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new common_1.HttpException('Token required', common_1.HttpStatus.UNAUTHORIZED);
        }
        const token = authHeader.substring(7);
        const result = await this.employeesService.logEntryWithToken(tokenLogEntryDto, token);
        return api_response_dto_1.ApiResponseDto.success(result, result.message, 201);
    }
    async handleBreakWithUserId(userBreakDto) {
        const result = await this.employeesService.handleBreakWithUserId(userBreakDto);
        return api_response_dto_1.ApiResponseDto.success(result, result.message);
    }
    async handleBreak(authHeader, breakDto) {
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new common_1.HttpException('Token required', common_1.HttpStatus.UNAUTHORIZED);
        }
        const token = authHeader.substring(7);
        const result = await this.employeesService.handleBreak(token, breakDto);
        return api_response_dto_1.ApiResponseDto.success(result, result.message);
    }
    async logOutWithUserId(userLogEntryDto) {
        const result = await this.employeesService.logOutWithUserId(userLogEntryDto);
        return api_response_dto_1.ApiResponseDto.success(result, result.message, 201);
    }
    async logOut(authHeader, logEntryDto) {
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new common_1.HttpException('Token required', common_1.HttpStatus.UNAUTHORIZED);
        }
        const token = authHeader.substring(7);
        const result = await this.employeesService.logOut(token, logEntryDto);
        return api_response_dto_1.ApiResponseDto.success(result, result.message, 201);
    }
    async getCurrentStatus(id) {
        const status = await this.employeesService.getCurrentStatus(id);
        return api_response_dto_1.ApiResponseDto.success(status, 'Employee status retrieved successfully');
    }
    async getEmployeesWithVisitors() {
        const employees = await this.employeesService.getEmployeesWithVisitors();
        return api_response_dto_1.ApiResponseDto.success(employees, 'Employees with visitors retrieved successfully');
    }
    async triggerPassUpdate(id) {
        const result = await this.employeesService.triggerWalletPassUpdate(id);
        return api_response_dto_1.ApiResponseDto.success(result, 'Wallet pass update triggered successfully');
    }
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
        return api_response_dto_1.ApiResponseDto.success(result, 'Debug information retrieved');
    }
};
exports.EmployeesController = EmployeesController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_employee_dto_1.CreateEmployeeDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('payroll-report'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [payroll_report_dto_1.PayrollReportDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "getPayrollReport", null);
__decorate([
    (0, common_1.Get)('timesheet'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [timesheet_dto_1.TimesheetDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "getEmployeeTimesheet", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(200),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('logs/:id'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "getEmployeesLogs", null);
__decorate([
    (0, common_1.Get)('create-pass/:id'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "createPass", null);
__decorate([
    (0, common_1.Post)('wallet-pass/:id'),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "createWalletPass", null);
__decorate([
    (0, common_1.Get)('one'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Headers)('authorization')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "findOne", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "findOneById", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_employee_dto_1.UpdateEmployeeDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)('log-user'),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_log_entry_dto_1.UserLogEntryDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "logEntryWithUserId", null);
__decorate([
    (0, common_1.Post)('create-log'),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_log_dto_1.CreateLogDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "createLog", null);
__decorate([
    (0, common_1.Post)('log'),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Headers)('Authorization')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, token_log_entry_dto_1.TokenLogEntryDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "logEntryWithToken", null);
__decorate([
    (0, common_1.Post)('break-user'),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_break_dto_1.UserBreakDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "handleBreakWithUserId", null);
__decorate([
    (0, common_1.Post)('break'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Headers)('authorization')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, break_dto_1.BreakDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "handleBreak", null);
__decorate([
    (0, common_1.Post)('logout-user'),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [user_log_entry_dto_1.UserLogEntryDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "logOutWithUserId", null);
__decorate([
    (0, common_1.Post)('logout'),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Headers)('authorization')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, log_entry_dto_1.LogEntryDto]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "logOut", null);
__decorate([
    (0, common_1.Get)(':id/status'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "getCurrentStatus", null);
__decorate([
    (0, common_1.Get)('with-visitors/list'),
    (0, common_1.HttpCode)(200),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "getEmployeesWithVisitors", null);
__decorate([
    (0, common_1.Post)(':id/update-pass'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "triggerPassUpdate", null);
__decorate([
    (0, common_1.Get)('debug/certificates'),
    (0, common_1.HttpCode)(200),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EmployeesController.prototype, "debugCertificates", null);
exports.EmployeesController = EmployeesController = __decorate([
    (0, common_1.Controller)('employees'),
    __metadata("design:paramtypes", [employees_service_1.EmployeesService])
], EmployeesController);
//# sourceMappingURL=employees.controller.js.map