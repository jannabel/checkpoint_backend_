import { IsString, IsArray, IsNumber, IsOptional, ValidateNested, ArrayMinSize } from 'class-validator';
import { Type } from 'class-transformer';

export class BulkCreateLogDto {
  @IsArray()
  @ArrayMinSize(1, { message: 'At least one date is required' })
  @IsString({ each: true })
  dates: string[]; // Array of dates in ISO format (e.g., "2026-01-14")

  @IsArray()
  @ArrayMinSize(1, { message: 'At least one employee is required' })
  @IsString({ each: true })
  employeeIds: string[]; // Array of employee IDs

  @IsNumber()
  hoursWorked: number; // Number of hours worked per day

  @IsNumber()
  breakMinutes: number; // Number of minutes on break

  @IsOptional()
  @IsString()
  comment?: string; // Comment to save in details column
}

