import { PrismaService } from '../prisma/prisma.service';
import { ApnService } from './apn.service';
import { LogType } from '@prisma/client';
export declare class WalletUpdateService {
    private readonly prisma;
    private readonly apnService;
    constructor(prisma: PrismaService, apnService: ApnService);
    updatePassForStatusChange(employeeId: string, newStatus: LogType): Promise<void>;
    updateAllPasses(): Promise<void>;
    getWalletStats(): Promise<{
        totalRegistrations: number;
        uniqueUsers: number;
        averageRegistrationsPerUser: number;
    }>;
}
