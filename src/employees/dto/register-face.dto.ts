import { IsString, IsBase64 } from 'class-validator';

export class RegisterFaceDto {
  @IsString()
  employeeId: string;

  @IsString()
  @IsBase64()
  faceImage: string; // Base64 encoded image
}
