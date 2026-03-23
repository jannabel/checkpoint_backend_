import { IsString, IsOptional, IsBase64, ValidateIf } from 'class-validator';

export class GetStatusDto {
  @IsString()
  @IsOptional()
  @ValidateIf((o) => !o.faceImage)
  employeeId?: string;

  @IsString()
  @IsBase64()
  @IsOptional()
  @ValidateIf((o) => !o.employeeId)
  faceImage?: string; // Base64 encoded image for face recognition
}
