import { IsOptional, IsEnum, IsString } from 'class-validator';
import { LogType } from '@prisma/client';

export class LogEntryDto {
  @IsOptional()
  @IsEnum(LogType)
  logType?: LogType;

  @IsOptional()
  @IsString()
  details?: string;
} 