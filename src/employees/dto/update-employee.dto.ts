import { PartialType } from '@nestjs/mapped-types';
import { CreateEmployeeDto, SalaryType } from './create-employee.dto';
import { IsString, IsEmail, IsOptional, IsBoolean, IsNumber, IsEnum, Min } from 'class-validator';

export class UpdateEmployeeDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  department?: string;

  @IsOptional()
  @IsString()
  position?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsBoolean()
  hasVisitors?: boolean;

  @IsOptional()
  @IsNumber()
  @Min(0)
  payrate?: number;

  @IsOptional()
  @IsEnum(SalaryType)
  salary_type?: SalaryType;

  @IsOptional()
  @IsNumber()
  @Min(0)
  baseSalary?: number;

  @IsOptional()
  @IsString()
  accountNumber?: string;

  @IsOptional()
  @IsBoolean()
  active?: boolean;
} 