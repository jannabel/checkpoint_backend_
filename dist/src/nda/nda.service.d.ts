import { CreateNdaDto } from './dto/create-nda.dto';
import { UpdateNdaDto } from './dto/update-nda.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import 'dayjs/locale/es';
import { VisitorDto } from 'src/visitors/dto/create-visitor.dto';
export declare class NdaService {
    private prisma;
    constructor(prisma: PrismaService);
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
    findOne(id: number): import(".prisma/client").Prisma.Prisma__NDAClient<{
        name: string;
        id: string;
        createdAt: Date;
        url: string | null;
        isActive: boolean;
    } | null, null, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    update(id: number, updateNdaDto: UpdateNdaDto): import(".prisma/client").Prisma.Prisma__NDAClient<{
        name: string;
        id: string;
        createdAt: Date;
        url: string | null;
        isActive: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    remove(id: number): import(".prisma/client").Prisma.Prisma__NDAClient<{
        name: string;
        id: string;
        createdAt: Date;
        url: string | null;
        isActive: boolean;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import(".prisma/client").Prisma.PrismaClientOptions>;
    fillPdfFromUrl(user: VisitorDto): Promise<string[]>;
    convertPdfToImages(pdfPath: string): Promise<string[]>;
    private scheduleImageDeletion;
    private ensureDirectoriesExist;
    private cleanupOldImages;
}
