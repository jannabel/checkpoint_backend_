import { IsString, IsOptional, IsEnum } from 'class-validator';
import { LogType } from '@prisma/client';

export class TokenLogEntryDto {

  @IsOptional()
  @IsEnum(LogType)
  logType?: LogType;

  @IsOptional()
  @IsString()
  details?: string;
} 