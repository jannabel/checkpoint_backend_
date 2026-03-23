import { IsOptional, IsDateString, IsString, IsBoolean } from 'class-validator';
import { Transform } from 'class-transformer';

export class PayrollReportDto {
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsString()
  employeeId?: string;

  @IsOptional()
  @Transform(({ value }) => {
    if (value === null || value === undefined || value === '') return null;
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  })
  active?: boolean | null;
}

export interface PayrollReportResult {
  employeeId: string;
  name: string;
  position: string | null;
  department: string | null;
  phone: string | null;
  payrate: number | null;
  salary_type: 'HOURLY' | 'WEEKLY' | 'BIWEEKLY' | null;
  baseSalary: number | null;
  accountNumber: string | null;
  total_break_time: string;
  total_worked: string;
  paychexTotalHours: string;
  amount_to_pay: string;
}

export interface PayrollReportResponse {
  success: boolean;
  message: string;
  data: PayrollReportResult[];
  statusCode: number;
  timestamp: string;
}