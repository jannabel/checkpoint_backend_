import { IsOptional, IsDateString, IsString } from 'class-validator';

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
}

export interface PayrollReportResult {
  employeeId: string;
  name: string;
  position: string | null;
  department: string | null;
  phone: string | null;
  payrate: number | null;
  salary_type: 'HOURLY' | 'BIWEEKLY' | null;
  baseSalary: number | null;
  accountNumber: string | null;
  total_break_time: string;
  total_worked: string;
  amount_to_pay: string;
}

export interface PayrollReportResponse {
  success: boolean;
  message: string;
  data: PayrollReportResult[];
  statusCode: number;
  timestamp: string;
}