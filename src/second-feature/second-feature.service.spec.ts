import { Test, TestingModule } from '@nestjs/testing';
import { SecondFeatureService } from './second-feature.service.js';

describe('SecondFeatureService', () => {
  let service: SecondFeatureService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SecondFeatureService],
    }).compile();

    service = module.get<SecondFeatureService>(SecondFeatureService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
