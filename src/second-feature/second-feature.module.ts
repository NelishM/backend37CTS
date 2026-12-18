import { Module } from '@nestjs/common';
import { SecondFeatureService } from './second-feature.service.js';
import { SecondFeatureController } from './second-feature.controller.js';

@Module({
  controllers: [SecondFeatureController],
  providers: [SecondFeatureService],
})
export class SecondFeatureModule {}
