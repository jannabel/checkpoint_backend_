import { IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';

export class GetEmployeesDto {
  @IsOptional()
  @Transform(({ value }) => {
    if (value === null || value === undefined || value === '') return null;
    if (value === 'true' || value === true) return true;
    if (value === 'false' || value === false) return false;
    return value;
  })
  active?: boolean | null;
}

