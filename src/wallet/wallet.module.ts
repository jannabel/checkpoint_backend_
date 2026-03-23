import { Module, forwardRef } from '@nestjs/common';
import { WalletController } from './wallet.controller';
import { WalletService } from './wallet.service';
import { ApnService } from './apn.service';
import { WalletUpdateService } from './wallet-update.service';
import { PrismaModule } from '../prisma/prisma.module';
import { EmployeesModule } from '../employees/employees.module';

@Module({
  imports: [PrismaModule, forwardRef(() => EmployeesModule)],
  controllers: [WalletController],
  providers: [WalletService, ApnService, WalletUpdateService],
  exports: [WalletService, ApnService, WalletUpdateService],
})
export class WalletModule {} 