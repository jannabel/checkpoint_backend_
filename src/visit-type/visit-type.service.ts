import { Injectable } from '@nestjs/common';
import { CreateVisitTypeDto } from './dto/create-visit-type.dto';
import { UpdateVisitTypeDto } from './dto/update-visit-type.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VisitTypeService {

  constructor(private prisma: PrismaService) {}

  create(createVisitTypeDto: CreateVisitTypeDto) {
    return this.prisma.visitType.create({
      data: {
        name: createVisitTypeDto.name,
        description: createVisitTypeDto.description,
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });
  }

  findAll() {
    return this.prisma.visitType.findMany({
      where: {
        isActive: true,
      },
    });
  }

  findOne(id: string) {
    return this.prisma.visitType.findUnique({
      where: { id },
    });
  }

  update(id: string, updateVisitTypeDto: UpdateVisitTypeDto) {
    return this.prisma.visitType.update({
      where: { id },
      data: {
        name: updateVisitTypeDto.name,
        description: updateVisitTypeDto.description,
      },
    });
  }

  remove(id: string) {
    return this.prisma.visitType.delete({
      where: { id },
    });
  }
}
