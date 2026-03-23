import { Injectable } from '@nestjs/common';
import { UpdateVisitorDto } from './dto/update-visitor.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Visitors } from '@prisma/client';
import { RegisterVisitDto } from './dto/create-visitor.dto';
import { JwtService, UserType } from '../jwt/jwt.service';

@Injectable()
export class VisitorsService {

 constructor(
  private prisma: PrismaService,
  private jwtService: JwtService
 ) {}

 async create(dto: RegisterVisitDto) {
  return this.prisma.$transaction(async (tx) => {
    let visitor: Visitors | null = null;
    console.log('dto', dto);

    if (dto.email) {
      visitor = await tx.visitors.findFirst({
        where: { email: dto.email },  
      });
    }

    if (!visitor) {
      visitor = await tx.visitors.create({
        data: {
          name: dto.name,
          email: dto.email,
          documentId: dto.documentNumber,
          documentType: dto.documentType,
          countryOfOrigin: dto.countryOfOrigin,
          company: dto.company,
        },
      });
    }
    console.log('Visitor created or found:', visitor);

    if(!visitor) {
      throw new Error('No se pudo crear el visitante');
    }

    // Crear entrada
    const entry = await tx.visitorsEntries.create({
      data: {
        visitor: {
          connect: { id: visitor.id }
        },
        nda: {
          connect: { id: dto.ndaId }
        },
        visitType: {
          connect: { id: dto.visitTypeId }
        },
        employee: {
          connect: { id: dto.employeeId }
        },
        visitDate: new Date(),
        documentUrl1: dto.documentUrl1,
        documentUrl2: dto.documentUrl2,
        signatureImage: dto.signatureImage,
      },
      include: {
        visitor: true,
        employee: true,
        visitType: true,
      },
    });

    // Generate JWT with 24-hour expiration
    const token = this.jwtService.generateToken(visitor.id, UserType.VISITOR);

    return { 
      visitor, 
      entry,
      token,
      userId: visitor.id
    };
  });
}


async validateVisitor(visitorId: string) {
  return this.prisma.$transaction(async (tx) => {
    const lastEntry = await tx.visitorsEntries.findFirst({
      where: { visitorId: visitorId },
      orderBy: { createdAt: 'desc' },
      include: {
        visitor: true,
        employee: true,
        visitType: true,
      },
    });

    if (!lastEntry) {
      throw new Error('No visit entries found for this visitor');
    }

    // If label is already printed, log exit
    if (lastEntry.printedLabel) {
      const updatedEntry = await tx.visitorsEntries.update({
        where: { id: lastEntry.id },
        data: { 
          endTime: new Date(),
        },
        include: {
          visitor: true,
          employee: true,
          visitType: true,
        },
      });

      return {
        ...updatedEntry,
        action: 'exited',
        message: 'Visitor exit logged successfully',
      };
    } else {
      // Print label for first time
      const updatedEntry = await tx.visitorsEntries.update({
        where: { id: lastEntry.id },
        data: {
          printedLabel: true,
          printedLabelDate: new Date(),
        },
        include: {
          visitor: true,
          employee: true,
          visitType: true,
        },
      });

      return {
        ...updatedEntry,
        action: 'label_printed',
        message: 'Visitor label printed successfully',
      };
    }
  });
}

async printLabel(id: string) {
  return this.prisma.$transaction(async (tx) => {
    // Find visitor with their latest entry
    const visitor = await tx.visitors.findUnique({
      where: { id },
      include: {
        entries: {
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });
    
    if (!visitor) {
      throw new Error('Visitor not found');
    }

    if (!visitor.entries || visitor.entries.length === 0) {
      throw new Error('No visit entries found for this visitor');
    }

    // Update the latest entry with print information
    const updatedEntry = await tx.visitorsEntries.update({
      where: { id: visitor.entries[0].id },
      data: {
        printedLabel: true,
        printedLabelDate: new Date(),
      },
      include: {
        visitor: true,
        employee: true,
        visitType: true,
      },
    });

    return {
      entry: updatedEntry,
      message: 'Label printed successfully',
      printedAt: new Date(),
    };
  });
}


  getAllVisitorsEmployee() {
    return this.prisma.employee.findMany({
      where: {hasVisitors: true},
    });
  }

  findAll() {
    return this.prisma.visitors.findMany({
      include: {
        entries: {
          include: {
            employee: {
              select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                department: true,
              }
            },
            visitType: true,
            nda: {
              select: {
                id: true,
                name: true,
                url: true,
              }
            },
          },
        },
      },
    });
  }

getByEmail(email: string) {
    return this.prisma.visitors.findFirst({
      where: { email:  email },
    });
  }

  async getById(id: string) {
    const visitor = await this.prisma.visitors.findUnique({
      where: { id },
      include: {
        entries: {
          orderBy: { createdAt: 'desc' },
          take: 1,
          include: {
            employee: {
              select: {
                id: true,
                name: true,
                email: true,
                phone: true,
                department: true,
              }
            },
            visitType: true,
            nda: {
              select: {
                id: true,
                name: true,
                url: true,
              }
            },
          },
        },
      },
    });

    if (!visitor) {
      throw new Error('Visitor not found');
    }

    return visitor;
  }

  update(id: number, updateVisitorDto: UpdateVisitorDto) {
    return `This action updates a #${id} visitor`;
  }

  remove(id: number) {
    return `This action removes a #${id} visitor`;
  }

  async getEntryById(entryId: string) {
    const entry = await this.prisma.visitorsEntries.findUnique({
      where: { id: entryId },
      include: {
        visitor: true,
        employee: {
          select: {
            id: true,
            name: true,
            email: true,
            phone: true,
            department: true,
          }
        },
        visitType: true,
        nda: {
          select: {
            id: true,
            name: true,
            url: true,
          }
        },
      },
    });

    if (!entry) {
      throw new Error('Visitor entry not found');
    }

    return entry;
  }
}
