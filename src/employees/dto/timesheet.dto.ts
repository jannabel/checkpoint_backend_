import { IsOptional, IsDateString, IsString } from 'class-validator';

export class TimesheetDto {
  @IsString()
  employeeId: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;
}

export interface TimesheetResult {
  employeeId: string;
  name: string;
  position: string;
  department: string;
  phone: string;
  payrate: number;
  salary_type: string;
  baseSalary: number;
  accountNumber: string;
  work_day: string; // Date as string
  clock_in: string; // HH:MM AM/PM format
  clock_out: string; // HH:MM AM/PM format
  break_time: string; // HH:MM format
  total_worked: string; // HH:MM format
  amount_to_pay: number;
  break_start: string;
  break_end: string;
  comment?: string; // Details/comment from logs
}