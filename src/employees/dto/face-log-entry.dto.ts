import { IsString, IsOptional, IsEnum, IsBase64 } from 'class-validator';
import { LogType } from '@prisma/client';

export class FaceLogEntryDto {
  @IsString()
  @IsBase64()
  faceImage: string; // Base64 encoded image

  @IsEnum(LogType)
  @IsOptional()
  logType?: LogType;

  @IsString()
  @IsOptional()
  details?: string;
}
