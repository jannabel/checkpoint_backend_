import { Module } from '@nestjs/common';
import { NdaService } from './nda.service';
import { NdaController } from './nda.controller';

@Module({
  controllers: [NdaController],
  providers: [NdaService],
})
export class NdaModule {}
