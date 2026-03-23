import { IsOptional, IsString, IsEnum, IsDateString } from 'class-validator';

export enum DashboardStatus {
  WORKING = 'working',
  NOT_CLOCKED_IN = 'not clocked in',
  ON_BREAK = 'on break',
  CLOCKED_OUT = 'clocked out',
}

export class DashboardDto {
  @IsOptional()
  @IsString()
  search?: string; // Búsqueda por nombre o email

  @IsOptional()
  @IsString()
  department?: string;

  @IsOptional()
  @IsString()
  position?: string;

  @IsOptional()
  @IsEnum(DashboardStatus)
  status?: DashboardStatus;

  @IsOptional()
  @IsDateString()
  date?: string; // Fecha para filtrar (formato: YYYY-MM-DD). Si no se proporciona, usa hoy
}

