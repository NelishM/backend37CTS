import { PartialType } from '@nestjs/mapped-types';
import { CreateSecondFeatureDto } from './create-second-feature.dto.js';

export class UpdateSecondFeatureDto extends PartialType(CreateSecondFeatureDto) {}
