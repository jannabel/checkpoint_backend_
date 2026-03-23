import { Module } from '@nestjs/common';
import { TokenValidationService } from './services/token-validation.service';
import { TokenValidationController } from './controllers/token-validation.controller';
import { RekognitionService } from './services/rekognition.service';
import { JwtAuthModule } from '../jwt/jwt.module';

@Module({
  imports: [JwtAuthModule],
  controllers: [TokenValidationController],
  providers: [TokenValidationService, RekognitionService],
  exports: [TokenValidationService, RekognitionService],
})
export class CommonModule {} 