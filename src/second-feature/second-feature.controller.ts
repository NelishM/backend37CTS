import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { SecondFeatureService } from './second-feature.service.js';
import { CreateSecondFeatureDto } from './dto/create-second-feature.dto.js';
import { UpdateSecondFeatureDto } from './dto/update-second-feature.dto.js';

@Controller('second-feature')
export class SecondFeatureController {
  constructor(private readonly secondFeatureService: SecondFeatureService) {}

  @Post()
  create(@Body() createSecondFeatureDto: CreateSecondFeatureDto) {
    return this.secondFeatureService.create(createSecondFeatureDto);
  }

  @Get()
  findAll() {
    return this.secondFeatureService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.secondFeatureService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSecondFeatureDto: UpdateSecondFeatureDto) {
    return this.secondFeatureService.update(+id, updateSecondFeatureDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.secondFeatureService.remove(+id);
  }
}
