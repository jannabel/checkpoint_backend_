import { Response } from 'express';
import { WalletService } from './wallet.service';
export declare class WalletController {
    private readonly walletService;
    constructor(walletService: WalletService);
    registerDevice(deviceLibraryIdentifier: string, passTypeIdentifier: string, serialNumber: string, authHeader: string, body: {
        pushToken: string;
    }): Promise<{
        status: string;
    }>;
    unregisterDevice(deviceLibraryIdentifier: string, passTypeIdentifier: string, serialNumber: string, authHeader: string): Promise<{
        status: string;
    }>;
    getRegistrations(deviceLibraryIdentifier: string, passTypeIdentifier: string, passesUpdatedSince?: string): Promise<{
        serialNumbers: string[];
        lastUpdated: string;
    }>;
    getPass(passTypeIdentifier: string, serialNumber: string, authHeader: string, ifModifiedSince: string, res: Response): Promise<void>;
    logMessage(body: {
        logs: string[];
    }): Promise<{
        status: string;
    }>;
    testApn(): Promise<{
        status: string;
        message: string;
    }>;
    getWalletStats(): Promise<{
        status: string;
        data: {
            totalRegistrations: number;
            uniqueUsers: number;
            averageRegistrationsPerUser: number;
            recentRegistrations: number;
            apnServiceReady: boolean;
        };
    }>;
    updateAllPasses(): Promise<{
        status: string;
        message: string;
    }>;
}
