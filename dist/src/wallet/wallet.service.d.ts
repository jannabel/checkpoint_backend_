import { PrismaService } from '../prisma/prisma.service';
import { ApnService } from './apn.service';
import { EmployeesService } from 'src/employees/employees.service';
export declare class WalletService {
    private readonly prisma;
    private readonly apnService;
    private readonly employeesService;
    constructor(prisma: PrismaService, apnService: ApnService, employeesService: EmployeesService);
    registerDevice(deviceLibraryIdentifier: string, passTypeIdentifier: string, serialNumber: string, authToken: string, pushToken: string): Promise<void>;
    unregisterDevice(deviceLibraryIdentifier: string, passTypeIdentifier: string, serialNumber: string, authToken: string): Promise<void>;
    getRegistrations(deviceLibraryIdentifier: string, passTypeIdentifier: string, passesUpdatedSince?: string): Promise<{
        serialNumbers: string[];
        lastUpdated: string;
    } | null>;
    getPass(passTypeIdentifier: string, serialNumber: string, authToken: string, ifModifiedSince?: string): Promise<{
        passBuffer: Buffer<ArrayBufferLike>;
        lastModified: Date;
    } | null>;
    logMessage(logs: string[]): Promise<void>;
    private verifyPassAuth;
    triggerPassUpdate(employeeId: string): Promise<void>;
    triggerAllPassUpdates(): Promise<void>;
    testApnConnection(): Promise<boolean>;
    getWalletStats(): Promise<{
        totalRegistrations: number;
        uniqueUsers: number;
        averageRegistrationsPerUser: number;
        recentRegistrations: number;
        apnServiceReady: boolean;
    }>;
    updateAllPasses(): Promise<void>;
}
