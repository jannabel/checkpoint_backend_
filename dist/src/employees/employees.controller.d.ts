import { Response } from 'express';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { TokenLogEntryDto } from './dto/token-log-entry.dto';
import { BreakDto } from './dto/break.dto';
import { ApiResponseDto } from '../common/dto/api-response.dto';
import { LogEntryDto } from './dto/log-entry.dto';
import { UserLogEntryDto } from './dto/user-log-entry.dto';
import { UserBreakDto } from './dto/user-break.dto';
import { CreateLogDto } from './dto/create-log.dto';
import { PayrollReportDto } from './dto/payroll-report.dto';
import { TimesheetDto } from './dto/timesheet.dto';
export declare class EmployeesController {
    private readonly employeesService;
    constructor(employeesService: EmployeesService);
    create(createEmployeeDto: CreateEmployeeDto): Promise<ApiResponseDto<{
        employee: {
            name: string;
            email: string | null;
            phone: string | null;
            department: string | null;
            position: string | null;
            address: string | null;
            hasVisitors: boolean;
            payrate: number | null;
            salary_type: import(".prisma/client").$Enums.SalaryType | null;
            baseSalary: number | null;
            accountNumber: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date | null;
        };
        token: string;
        userId: string;
    }>>;
    getPayrollReport(query: PayrollReportDto): Promise<import("./dto/payroll-report.dto").PayrollReportResponse>;
    getEmployeeTimesheet(query: TimesheetDto): Promise<ApiResponseDto<import("./dto/timesheet.dto").TimesheetResult[]>>;
    findAll(): Promise<ApiResponseDto<{
        id: string;
        name: string;
        email: string | null;
        phone: string | null;
        department: string | null;
        position: string | null;
        address: string | null;
        hasVisitors: boolean;
        payrate: number | null;
        salary_type: import(".prisma/client").$Enums.SalaryType | null;
        baseSalary: number | null;
        accountNumber: string | null;
        currentStatus: {
            lastLog: {
                details: string | null;
                employeeId: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                LogType: import(".prisma/client").$Enums.LogType;
            };
            activeBreak: {
                details: string | null;
                employeeId: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                endTime: Date | null;
                startTime: Date;
            };
        };
        createdAt: Date;
        updatedAt: Date | null;
    }[]>>;
    getEmployeesLogs(id: string): Promise<ApiResponseDto<({
        employee: {
            name: string;
            email: string | null;
            id: string;
        };
    } & {
        details: string | null;
        employeeId: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        LogType: import(".prisma/client").$Enums.LogType;
    })[]>>;
    createPass(id: string): Promise<ApiResponseDto<{
        employee: {
            name: string;
            email: string | null;
            phone: string | null;
            department: string | null;
            position: string | null;
            address: string | null;
            hasVisitors: boolean;
            payrate: number | null;
            salary_type: import(".prisma/client").$Enums.SalaryType | null;
            baseSalary: number | null;
            accountNumber: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date | null;
        };
        token: string;
    }>>;
    createWalletPass(id: string, res: Response): Promise<void>;
    findOne(authHeader: string): Promise<ApiResponseDto<{
        breaks: {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            endTime: Date | null;
            startTime: Date;
        }[];
        logs: {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            LogType: import(".prisma/client").$Enums.LogType;
        }[];
    } & {
        name: string;
        email: string | null;
        phone: string | null;
        department: string | null;
        position: string | null;
        address: string | null;
        hasVisitors: boolean;
        payrate: number | null;
        salary_type: import(".prisma/client").$Enums.SalaryType | null;
        baseSalary: number | null;
        accountNumber: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date | null;
    }>>;
    findOneById(id: string): Promise<ApiResponseDto<{
        name: string;
        email: string | null;
        phone: string | null;
        department: string | null;
        position: string | null;
        address: string | null;
        hasVisitors: boolean;
        payrate: number | null;
        salary_type: import(".prisma/client").$Enums.SalaryType | null;
        baseSalary: number | null;
        accountNumber: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date | null;
    }>>;
    update(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<ApiResponseDto<{
        name: string;
        email: string | null;
        phone: string | null;
        department: string | null;
        position: string | null;
        address: string | null;
        hasVisitors: boolean;
        payrate: number | null;
        salary_type: import(".prisma/client").$Enums.SalaryType | null;
        baseSalary: number | null;
        accountNumber: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date | null;
    }>>;
    remove(id: string): Promise<ApiResponseDto<{
        name: string;
        email: string | null;
        phone: string | null;
        department: string | null;
        position: string | null;
        address: string | null;
        hasVisitors: boolean;
        payrate: number | null;
        salary_type: import(".prisma/client").$Enums.SalaryType | null;
        baseSalary: number | null;
        accountNumber: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date | null;
    }>>;
    logEntryWithUserId(userLogEntryDto: UserLogEntryDto): Promise<ApiResponseDto<{
        log: {
            employee: {
                name: string;
                email: string | null;
                id: string;
            };
        } & {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            LogType: import(".prisma/client").$Enums.LogType;
        };
        message: string;
        currentStatus: import(".prisma/client").$Enums.LogType;
        hasActiveBreak: boolean;
        breakTerminated: boolean;
        previousStatus: import(".prisma/client").$Enums.LogType | null;
    }>>;
    createLog(createLogDto: CreateLogDto): Promise<ApiResponseDto<{
        log: any;
        breakRecord: any;
        message: string;
        action: string;
        logType: import(".prisma/client").$Enums.LogType;
        hasActiveBreak: boolean;
    }>>;
    logEntryWithToken(authHeader: string, tokenLogEntryDto: TokenLogEntryDto): Promise<ApiResponseDto<{
        log: {
            employee: {
                name: string;
                email: string | null;
                id: string;
            };
        } & {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            LogType: import(".prisma/client").$Enums.LogType;
        };
        message: string;
        currentStatus: import(".prisma/client").$Enums.LogType;
        hasActiveBreak: boolean;
        breakTerminated: boolean;
        previousStatus: import(".prisma/client").$Enums.LogType | null;
    }>>;
    handleBreakWithUserId(userBreakDto: UserBreakDto): Promise<ApiResponseDto<{
        break: {
            employee: {
                name: string;
                id: string;
            };
        } & {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            endTime: Date | null;
            startTime: Date;
        };
        message: string;
        action: string;
    }>>;
    handleBreak(authHeader: string, breakDto: BreakDto): Promise<ApiResponseDto<{
        break: {
            employee: {
                name: string;
                id: string;
            };
        } & {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            endTime: Date | null;
            startTime: Date;
        };
        message: string;
        action: string;
    }>>;
    logOutWithUserId(userLogEntryDto: UserLogEntryDto): Promise<ApiResponseDto<{
        log: {
            employee: {
                name: string;
                email: string | null;
                id: string;
            };
        } & {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            LogType: import(".prisma/client").$Enums.LogType;
        };
        message: string;
        currentStatus: "OUT";
    }>>;
    logOut(authHeader: string, logEntryDto: LogEntryDto): Promise<ApiResponseDto<{
        log: {
            employee: {
                name: string;
                email: string | null;
                id: string;
            };
        } & {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            LogType: import(".prisma/client").$Enums.LogType;
        };
        message: string;
        currentStatus: "OUT";
    }>>;
    getCurrentStatus(id: string): Promise<ApiResponseDto<{
        employee: {
            id: string;
            name: string;
            email: string | null;
            position: string | null;
            department: string | null;
        };
        todayActivity: {
            clockIn: Date | null;
            clockOut: Date | null;
            activeBreak: {
                startTime: Date;
                duration: number;
            } | null;
            lastBreak: {
                startTime: Date;
                endTime: Date | null;
                duration: number | null;
            } | null;
        };
        status: string;
    }>>;
    getEmployeesWithVisitors(): Promise<ApiResponseDto<{
        name: string;
        email: string | null;
        department: string | null;
        position: string | null;
        id: string;
    }[]>>;
    triggerPassUpdate(id: string): Promise<ApiResponseDto<{
        employeeId: string;
        message: string;
        totalDevices?: undefined;
        successCount?: undefined;
        failureCount?: undefined;
    } | {
        employeeId: string;
        totalDevices: number;
        successCount: number;
        failureCount: number;
        message: string;
    }>>;
    debugCertificates(): Promise<ApiResponseDto<{
        currentWorkingDirectory: string;
        srcCertificatesExists: any;
        rootCertificatesExists: any;
        srcCertificatesFiles: any;
        rootCertificatesFiles: any;
    }>>;
}
