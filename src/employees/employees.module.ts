import { Module, forwardRef } from '@nestjs/common';
import { JwtAuthModule } from '../jwt/jwt.module';
import { CommonModule } from '../common/common.module';
import { WalletModule } from '../wallet/wallet.module';
import { DashboardModule } from '../dashboard/dashboard.module';
import { EmployeesController } from './employees.controller';
import { EmployeesService } from './employees.service';

@Module({
  imports: [JwtAuthModule, CommonModule, forwardRef(() => WalletModule), DashboardModule],
  controllers: [EmployeesController],
  providers: [EmployeesService],
  exports: [EmployeesService],
})
export class EmployeesModule {} 