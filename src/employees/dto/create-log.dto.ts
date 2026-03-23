import { IsString, IsEnum, IsDateString, IsOptional } from 'class-validator';
import { LogType } from '@prisma/client';

export class CreateLogDto {
  @IsString()
  employeeId: string;

  @IsEnum(LogType)
  logType: LogType;

  @IsDateString()
  createdDate: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsString()
  details?: string;
}