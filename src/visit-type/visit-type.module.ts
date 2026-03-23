import { Module } from '@nestjs/common';
import { VisitTypeService } from './visit-type.service';
import { VisitTypeController } from './visit-type.controller';

@Module({
  controllers: [VisitTypeController],
  providers: [VisitTypeService],
})
export class VisitTypeModule {}
