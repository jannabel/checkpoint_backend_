import { IsString, IsNotEmpty } from 'class-validator';

export class CreateWalletPassDto {
  @IsString()
  @IsNotEmpty()
  employeeId: string;

} 