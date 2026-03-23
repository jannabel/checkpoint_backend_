import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { VisitTypeService } from './visit-type.service';
import { CreateVisitTypeDto } from './dto/create-visit-type.dto';
import { UpdateVisitTypeDto } from './dto/update-visit-type.dto';

@Controller('visit-type')
export class VisitTypeController {
  constructor(private readonly visitTypeService: VisitTypeService) {}

  @Post()
  create(@Body() createVisitTypeDto: CreateVisitTypeDto) {
    return this.visitTypeService.create(createVisitTypeDto);
  }

  @Get()
  findAll() {
    return this.visitTypeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.visitTypeService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVisitTypeDto: UpdateVisitTypeDto) {
    return this.visitTypeService.update(id, updateVisitTypeDto);
  }
EE
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.visitTypeService.remove(id);
  }
}
