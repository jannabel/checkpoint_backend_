import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { Prisma } from '@prisma/client';
import { EmployeesModule } from './employees/employees.module';
import { VisitorsModule } from './visitors/visitors.module';
import { VisitTypeModule } from './visit-type/visit-type.module';
import { NdaModule } from './nda/nda.module';
import { CommonModule } from './common/common.module';
import { HttpExceptionInterceptor } from './common/interceptors/http-exception.interceptor';
import { WalletModule } from './wallet/wallet.module';
import { DashboardModule } from './dashboard/dashboard.module';

@Module({
  imports: [
    PrismaModule,
    EmployeesModule,
    VisitorsModule,
    VisitTypeModule,
    NdaModule,
    CommonModule,
    WalletModule,
    DashboardModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: HttpExceptionInterceptor,
    },
  ],
})
export class AppModule {}
