import { Test, TestingModule } from '@nestjs/testing';
import { VisitTypeService } from './visit-type.service';

describe('VisitTypeService', () => {
  let service: VisitTypeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VisitTypeService],
    }).compile();

    service = module.get<VisitTypeService>(VisitTypeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
