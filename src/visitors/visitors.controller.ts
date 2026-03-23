import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, HttpException, HttpStatus } from '@nestjs/common';
import { VisitorsService } from './visitors.service';
import { UpdateVisitorDto } from './dto/update-visitor.dto';
import { RegisterVisitDto } from './dto/create-visitor.dto';
import { ApiResponseDto } from '../common/dto/api-response.dto';

@Controller('visitors')
export class VisitorsController {
  constructor(private readonly visitorsService: VisitorsService) {}

  @Post()
  @HttpCode(201)
  async create(@Body() createVisitorDto: RegisterVisitDto) {
    const result = await this.visitorsService.create(createVisitorDto);
    return ApiResponseDto.success(result, 'Visit registered successfully', 201);
  }

  @Get()
  @HttpCode(200)
  async findAll() {
    const visitors = await this.visitorsService.findAll();
    return ApiResponseDto.success(visitors, 'Visitors retrieved successfully');
  }

  @Get('employees')
  @HttpCode(200)
  async getAllVisitorsEmployees() {
    const employees = await this.visitorsService.getAllVisitorsEmployee();
    return ApiResponseDto.success(employees, 'Employees with visitors retrieved successfully');
  }

  @Get(':email')
  @HttpCode(200)
  async getByName(@Param('email') email: string) {
    const visitor = await this.visitorsService.getByEmail(email);
    if (!visitor) {
      throw new HttpException('Visitor not found', HttpStatus.NOT_FOUND);
    }
    return ApiResponseDto.success(visitor, 'Visitor retrieved successfully');
  }

  @Patch(':id')
  @HttpCode(200)
  async update(@Param('id') id: string, @Body() updateVisitorDto: UpdateVisitorDto) {
    const result = await this.visitorsService.update(+id, updateVisitorDto);
    return ApiResponseDto.success(result, 'Visitor updated successfully');
  }

  @Delete(':id')
  @HttpCode(200)
  async remove(@Param('id') id: string) {
    const result = await this.visitorsService.remove(+id);
    return ApiResponseDto.success(result, 'Visitor deleted successfully');
  }

  // Print visitor label
  @Post(':id/print-label')
  @HttpCode(200)
  async printLabel(@Param('id') id: string) {
    const result = await this.visitorsService.printLabel(id);
    return ApiResponseDto.success(result, result.message);
  }
}
