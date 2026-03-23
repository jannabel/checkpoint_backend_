import { IsString, IsOptional, IsEnum, IsBase64, ValidateIf } from 'class-validator';
import { LogType } from '@prisma/client';

export class UserLogEntryDto {
  @IsString()
  @IsOptional()
  @ValidateIf((o) => !o.faceImage)
  employeeId?: string;

  @IsString()
  @IsBase64()
  @IsOptional()
  @ValidateIf((o) => !o.employeeId)
  faceImage?: string; // Base64 encoded image for face recognition

  @IsEnum(LogType)
  @IsOptional()
  logType?: LogType;

  @IsString()
  @IsOptional()
  details?: string;
} 