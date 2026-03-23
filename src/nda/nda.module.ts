import { Module } from '@nestjs/common';
import { NdaService } from './nda.service';
import { NdaController } from './nda.controller';
import { VisitorsModule } from '../visitors/visitors.module';

@Module({
  imports: [VisitorsModule],
  controllers: [NdaController],
  providers: [NdaService],
})
export class NdaModule {}
