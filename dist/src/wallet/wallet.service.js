"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const apn_service_1 = require("./apn.service");
const employees_service_1 = require("src/employees/employees.service");
let WalletService = class WalletService {
    prisma;
    apnService;
    employeesService;
    constructor(prisma, apnService, employeesService) {
        this.prisma = prisma;
        this.apnService = apnService;
        this.employeesService = employeesService;
    }
    async registerDevice(deviceLibraryIdentifier, passTypeIdentifier, serialNumber, authToken, pushToken) {
        await this.verifyPassAuth(serialNumber, authToken);
        const existingRegistration = await this.prisma.walletRegistration.findUnique({
            where: {
                deviceLibraryIdentifier_serialNumber: {
                    deviceLibraryIdentifier,
                    serialNumber,
                },
            },
        });
        if (existingRegistration) {
            await this.prisma.walletRegistration.update({
                where: { id: existingRegistration.id },
                data: {
                    pushToken: pushToken ?? 'rrr',
                    updatedAt: new Date(),
                },
            });
        }
        else {
            await this.prisma.walletRegistration.create({
                data: {
                    deviceLibraryIdentifier,
                    serialNumber,
                    pushToken: pushToken ?? 'rrr',
                    userId: authToken,
                },
            });
        }
        console.log(`Device ${deviceLibraryIdentifier} registered for pass ${serialNumber}`);
    }
    async unregisterDevice(deviceLibraryIdentifier, passTypeIdentifier, serialNumber, authToken) {
        await this.verifyPassAuth(serialNumber, authToken);
        const registration = await this.prisma.walletRegistration.findUnique({
            where: {
                deviceLibraryIdentifier_serialNumber: {
                    deviceLibraryIdentifier,
                    serialNumber,
                },
            },
        });
        if (registration) {
            await this.prisma.walletRegistration.delete({
                where: { id: registration.id },
            });
            console.log(`Device ${deviceLibraryIdentifier} unregistered from pass ${serialNumber}`);
        }
    }
    async getRegistrations(deviceLibraryIdentifier, passTypeIdentifier, passesUpdatedSince) {
        let whereClause = {
            deviceLibraryIdentifier,
        };
        if (passesUpdatedSince) {
            const updatedSinceDate = new Date(passesUpdatedSince);
            whereClause.updatedAt = {
                gt: updatedSinceDate,
            };
        }
        const registrations = await this.prisma.walletRegistration.findMany({
            where: whereClause,
            select: {
                serialNumber: true,
                updatedAt: true,
            },
        });
        if (registrations.length === 0) {
            return null;
        }
        const latestUpdate = Math.max(...registrations.map(r => r.updatedAt.getTime()));
        return {
            serialNumbers: registrations.map(r => r.serialNumber),
            lastUpdated: new Date(latestUpdate).toISOString(),
        };
    }
    async getPass(passTypeIdentifier, serialNumber, authToken, ifModifiedSince) {
        const employeeId = await this.verifyPassAuth(serialNumber, authToken);
        const registration = await this.prisma.walletRegistration.findFirst({
            where: { serialNumber },
        });
        if (!registration) {
            throw new common_1.UnauthorizedException('Pass registration not found');
        }
        if (ifModifiedSince) {
            const modifiedSinceDate = new Date(ifModifiedSince);
            if (registration.updatedAt <= modifiedSinceDate) {
                return null;
            }
        }
        console.log(`Generating updated pass for employee ${employeeId} with existing serial ${serialNumber}`);
        const passResult = await this.employeesService.createWalletPass(employeeId, true, serialNumber);
        return {
            passBuffer: passResult.passBuffer,
            lastModified: registration.updatedAt,
        };
    }
    async logMessage(logs) {
        console.log('Wallet logs:', logs.join('\n'));
    }
    async verifyPassAuth(serialNumber, authToken) {
        console.log('Verifying pass auth:');
        console.log('- serialNumber:', serialNumber);
        console.log('- authToken:', authToken);
        let employeeId;
        if (serialNumber.startsWith('EMP-')) {
            const withoutPrefix = serialNumber.substring(4);
            const lastDashIndex = withoutPrefix.lastIndexOf('-');
            if (lastDashIndex === -1) {
                throw new common_1.UnauthorizedException('Invalid pass serial number format');
            }
            employeeId = withoutPrefix.substring(0, lastDashIndex);
            console.log('- Using new format, extracted employeeId:', employeeId);
        }
        else {
            employeeId = serialNumber;
            console.log('- Using legacy format, employeeId:', employeeId);
        }
        if (authToken !== employeeId) {
            console.log('- Auth token mismatch! Expected:', employeeId, 'Got:', authToken);
            throw new common_1.UnauthorizedException('Invalid authentication token');
        }
        const employee = await this.prisma.employee.findUnique({
            where: { id: employeeId },
        });
        if (!employee) {
            console.log('- Employee not found:', employeeId);
            throw new common_1.UnauthorizedException('Employee not found');
        }
        console.log('- Pass auth verified successfully for employee:', employee.name);
        return employeeId;
    }
    async triggerPassUpdate(employeeId) {
        const registrations = await this.prisma.walletRegistration.findMany({
            where: {
                userId: employeeId,
            },
        });
        if (registrations.length === 0) {
            console.log(`No wallet registrations found for employee ${employeeId}`);
            return;
        }
        await this.prisma.walletRegistration.updateMany({
            where: {
                userId: employeeId,
            },
            data: {
                updatedAt: new Date(),
            },
        });
        for (const registration of registrations) {
            try {
                await this.apnService.sendPassUpdateNotification(registration.pushToken);
                console.log(`Push notification sent for device ${registration.deviceLibraryIdentifier}`);
            }
            catch (error) {
                console.error(`Failed to send push notification to ${registration.deviceLibraryIdentifier}:`, error);
            }
        }
    }
    async triggerAllPassUpdates() {
        const registrations = await this.prisma.walletRegistration.findMany({
            distinct: ['userId'],
            select: { userId: true },
        });
        for (const registration of registrations) {
            if (registration.userId) {
                await this.triggerPassUpdate(registration.userId);
            }
        }
    }
    async testApnConnection() {
        return this.apnService.testConnection();
    }
    async getWalletStats() {
        const stats = await this.prisma.walletRegistration.aggregate({
            _count: {
                id: true,
            },
        });
        const uniqueUsers = await this.prisma.walletRegistration.groupBy({
            by: ['userId'],
            _count: {
                userId: true,
            },
        });
        const recentRegistrations = await this.prisma.walletRegistration.count({
            where: {
                createdAt: {
                    gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
                },
            },
        });
        return {
            totalRegistrations: stats._count.id,
            uniqueUsers: uniqueUsers.filter(u => u.userId).length,
            averageRegistrationsPerUser: uniqueUsers.length > 0 ? stats._count.id / uniqueUsers.length : 0,
            recentRegistrations,
            apnServiceReady: this.apnService.isReadySync(),
        };
    }
    async updateAllPasses() {
        await this.triggerAllPassUpdates();
    }
};
exports.WalletService = WalletService;
exports.WalletService = WalletService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        apn_service_1.ApnService,
        employees_service_1.EmployeesService])
], WalletService);
//# sourceMappingURL=wallet.service.js.map