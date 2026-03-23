import { Test, TestingModule } from '@nestjs/testing';
import { VisitTypeController } from './visit-type.controller';
import { VisitTypeService } from './visit-type.service';

describe('VisitTypeController', () => {
  let controller: VisitTypeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VisitTypeController],
      providers: [VisitTypeService],
    }).compile();

    controller = module.get<VisitTypeController>(VisitTypeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
