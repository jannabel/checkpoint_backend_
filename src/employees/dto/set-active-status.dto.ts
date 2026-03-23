import { IsBoolean } from 'class-validator';

export class SetActiveStatusDto {
  @IsBoolean()
  active: boolean;
}

