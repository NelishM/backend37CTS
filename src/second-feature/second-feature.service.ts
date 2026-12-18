import { Injectable } from '@nestjs/common';
import { CreateSecondFeatureDto } from './dto/create-second-feature.dto.js';
import { UpdateSecondFeatureDto } from './dto/update-second-feature.dto.js';

@Injectable()
export class SecondFeatureService {
  create(createSecondFeatureDto: CreateSecondFeatureDto) {
    return 'This action adds a new secondFeature';
  }

  findAll() {
    return `This action returns all secondFeature`;
  }

  findOne(id: number) {
    return `This action returns a #${id} secondFeature`;
  }

  update(id: number, updateSecondFeatureDto: UpdateSecondFeatureDto) {
    return `This action updates a #${id} secondFeature`;
  }

  remove(id: number) {
    return `This action removes a #${id} secondFeature`;
  }
}
