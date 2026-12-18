import { Test, TestingModule } from '@nestjs/testing';
import { SecondFeatureController } from './second-feature.controller.js';
import { SecondFeatureService } from './second-feature.service.js';

describe('SecondFeatureController', () => {
  let controller: SecondFeatureController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [SecondFeatureController],
      providers: [SecondFeatureService],
    }).compile();

    controller = module.get<SecondFeatureController>(SecondFeatureController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
