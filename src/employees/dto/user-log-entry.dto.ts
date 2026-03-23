import { IsString, IsOptional, IsEnum } from 'class-validator';
import { LogType } from '@prisma/client';

export class UserLogEntryDto {
  @IsString()
  employeeId: string;

  @IsEnum(LogType)
  @IsOptional()
  logType?: LogType;

  @IsString()
  @IsOptional()
  details?: string;
} 