import { Module } from '@nestjs/common';
import { JwtAuthModule } from '../jwt/jwt.module';
import { CommonModule } from '../common/common.module';
import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';

@Module({
  imports: [JwtAuthModule, CommonModule],
  controllers: [EmployeesController],
  providers: [EmployeesService],
  exports: [EmployeesService],
})
export class EmployeesModule {} 