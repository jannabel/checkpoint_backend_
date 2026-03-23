import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { UserType } from '../../jwt/jwt.service';

export class GenerateTokenDto {
  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsEnum(UserType)
  userType: UserType;
} 