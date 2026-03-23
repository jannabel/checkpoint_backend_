import { Module } from '@nestjs/common';
import { TokenValidationService } from './services/token-validation.service';
import { TokenValidationController } from './controllers/token-validation.controller';
import { JwtAuthModule } from '../jwt/jwt.module';

@Module({
  imports: [JwtAuthModule],
  controllers: [TokenValidationController],
  providers: [TokenValidationService],
  exports: [TokenValidationService],
})
export class CommonModule {} 