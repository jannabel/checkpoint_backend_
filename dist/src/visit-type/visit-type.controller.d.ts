import { VisitTypeService } from './visit-type.service';
import { CreateVisitTypeDto } from './dto/create-visit-type.dto';
import { UpdateVisitTypeDto } from './dto/update-visit-type.dto';
export declare class VisitTypeController {
    private readonly visitTypeService;
    constructor(visitTypeService: VisitTypeService);
    create(createVisitTypeDto: CreateVisitTypeDto): import(".prisma/client").Prisma.Prisma__VisitTypeClient<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        isActive: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    findAll(): import(".prisma/client").Prisma.PrismaPromise<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        isActive: boolean;
    }[]>;
    findOne(id: string): import(".prisma/client").Prisma.Prisma__VisitTypeClient<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        isActive: boolean;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: string, updateVisitTypeDto: UpdateVisitTypeDto): import(".prisma/client").Prisma.Prisma__VisitTypeClient<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        isActive: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    EE: any;
    remove(id: string): import(".prisma/client").Prisma.Prisma__VisitTypeClient<{
        name: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        isActive: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
}
