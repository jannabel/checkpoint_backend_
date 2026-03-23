import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '../jwt/jwt.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { TokenLogEntryDto } from './dto/token-log-entry.dto';
import { BreakDto } from './dto/break.dto';
import { LogEntryDto } from './dto/log-entry.dto';
import { UserLogEntryDto } from './dto/user-log-entry.dto';
import { UserBreakDto } from './dto/user-break.dto';
import { CreateLogDto } from './dto/create-log.dto';
import { PayrollReportDto, PayrollReportResponse } from './dto/payroll-report.dto';
import { TimesheetDto, TimesheetResult } from './dto/timesheet.dto';
export declare class EmployeesService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    create(createEmployeeDto: CreateEmployeeDto): Promise<{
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
    }>;
    createPass(id: string): Promise<{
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
    }>;
    createWalletPass(employeeId: string, isUpdate?: boolean, existingSerialNumber?: string): Promise<{
        success: boolean;
        employee: {
            id: string;
            name: string;
        };
        employeeData: {
            token: string;
            usertype: number;
        };
        passBuffer: Buffer<ArrayBufferLike>;
        serialNumber: any;
        fileName: string;
        message: string;
    }>;
    triggerWalletPassUpdate(employeeId: string): Promise<{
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
    }>;
    findAll(): Promise<{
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
    }[]>;
    getEmployee(id: string): Promise<{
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
    }>;
    findOne(id: string): Promise<{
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
    }>;
    getEmployeeLogs(id: string): Promise<({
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
    })[]>;
    update(id: string, updateEmployeeDto: UpdateEmployeeDto): Promise<{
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
    }>;
    remove(id: string): Promise<{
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
    }>;
    logEntryWithUserId(userLogEntryDto: UserLogEntryDto): Promise<{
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
    }>;
    logEntryWithToken(tokenLogEntryDto: TokenLogEntryDto, id: string): Promise<{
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
    }>;
    logEntry(employeeId: string, logEntryDto: LogEntryDto): Promise<{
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
    }>;
    handleBreakWithUserId(userBreakDto: UserBreakDto): Promise<{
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
    }>;
    handleBreak(token: string, breakDto: BreakDto): Promise<{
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
    }>;
    logOutWithUserId(userLogEntryDto: UserLogEntryDto): Promise<{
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
    }>;
    logOut(token: string, logEntryDto: LogEntryDto): Promise<{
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
    }>;
    getCurrentStatus(employeeId: string): Promise<{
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
    }>;
    private downloadCertificateFromSupabase;
    private downloadTemplateFromSupabase;
    private downloadTemplateJsonFromSupabase;
    createLog(createLogDto: CreateLogDto): Promise<{
        log: any;
        breakRecord: any;
        message: string;
        action: string;
        logType: import(".prisma/client").$Enums.LogType;
        hasActiveBreak: boolean;
    }>;
    getPayrollReport(filters: PayrollReportDto): Promise<PayrollReportResponse>;
    getEmployeeTimesheet(filters: TimesheetDto): Promise<TimesheetResult[]>;
    getEmployeesWithVisitors(): Promise<{
        name: string;
        email: string | null;
        department: string | null;
        position: string | null;
        id: string;
    }[]>;
}
