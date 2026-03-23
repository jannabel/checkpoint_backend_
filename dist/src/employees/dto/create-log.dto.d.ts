import { LogType } from '@prisma/client';
export declare class CreateLogDto {
    employeeId: string;
    logType: LogType;
    createdDate: string;
    endDate?: string;
    details?: string;
}
