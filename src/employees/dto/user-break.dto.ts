import { IsString, IsOptional } from 'class-validator';

export class UserBreakDto {
  @IsString()
  employeeId: string;

  @IsString()
  @IsOptional()
  details?: string;
} 