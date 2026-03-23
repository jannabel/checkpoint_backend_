import { NdaService } from './nda.service';
import { CreateNdaDto } from './dto/create-nda.dto';
import { UpdateNdaDto } from './dto/update-nda.dto';
import { Response } from 'express';
import { VisitorDto } from 'src/visitors/dto/create-visitor.dto';
export declare class NdaController {
    private readonly ndaService;
    constructor(ndaService: NdaService);
    create(createNdaDto: CreateNdaDto): import(".prisma/client").Prisma.Prisma__NDAClient<{
        name: string;
        id: string;
        createdAt: Date;
        url: string | null;
        isActive: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        name: string;
        id: string;
        createdAt: Date;
        url: string | null;
        isActive: boolean;
    }[]>;
    findActive(): import(".prisma/client").Prisma.Prisma__NDAClient<{
        name: string;
        id: string;
        createdAt: Date;
        url: string | null;
        isActive: boolean;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateNdaDto: UpdateNdaDto): import(".prisma/client").Prisma.Prisma__NDAClient<{
        name: string;
        id: string;
        createdAt: Date;
        url: string | null;
        isActive: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: string): import(".prisma/client").Prisma.Prisma__NDAClient<{
        name: string;
        id: string;
        createdAt: Date;
        url: string | null;
        isActive: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    getPdf(createVisitorDto: VisitorDto, res: Response): Promise<void>;
}
