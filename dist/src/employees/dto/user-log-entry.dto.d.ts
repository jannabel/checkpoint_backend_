import { LogType } from '@prisma/client';
export declare class UserLogEntryDto {
    employeeId: string;
    logType?: LogType;
    details?: string;
}
