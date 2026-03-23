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
exports.WalletUpdateService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const apn_service_1 = require("./apn.service");
const client_1 = require("@prisma/client");
let WalletUpdateService = class WalletUpdateService {
    prisma;
    apnService;
    constructor(prisma, apnService) {
        this.prisma = prisma;
        this.apnService = apnService;
    }
    async updatePassForStatusChange(employeeId, newStatus) {
        try {
            const registrations = await this.prisma.walletRegistration.findMany({
                where: { userId: employeeId },
            });
            if (registrations.length === 0) {
                console.log(`No wallet registrations found for employee ${employeeId}`);
                return;
            }
            await this.prisma.walletRegistration.updateMany({
                where: { userId: employeeId },
                data: { updatedAt: new Date() },
            });
            const pushTokens = registrations
                .map(reg => reg.pushToken)
                .filter(token => token && !token.startsWith('push-'));
            if (pushTokens.length > 0) {
                await this.apnService.sendPassUpdateNotifications(pushTokens);
                console.log(`✅ Sent wallet pass update notifications for employee ${employeeId} status change to ${newStatus}`);
            }
        }
        catch (error) {
            console.error(`❌ Failed to update wallet pass for employee ${employeeId}:`, error);
        }
    }
    async updateAllPasses() {
        try {
            const uniqueEmployees = await this.prisma.walletRegistration.findMany({
                distinct: ['userId'],
                select: { userId: true },
                where: { userId: { not: null } },
            });
            for (const { userId } of uniqueEmployees) {
                if (userId) {
                    const lastLog = await this.prisma.employeeLogs.findFirst({
                        where: { employeeId: userId },
                        orderBy: { createdAt: 'desc' },
                        select: { LogType: true },
                    });
                    const currentStatus = lastLog?.LogType || client_1.LogType.OUT;
                    await this.updatePassForStatusChange(userId, currentStatus);
                }
            }
            console.log(`✅ Updated wallet passes for ${uniqueEmployees.length} employees`);
        }
        catch (error) {
            console.error('❌ Failed to update all wallet passes:', error);
        }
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
        return {
            totalRegistrations: stats._count.id,
            uniqueUsers: uniqueUsers.filter(u => u.userId).length,
            averageRegistrationsPerUser: uniqueUsers.length > 0 ? stats._count.id / uniqueUsers.length : 0,
        };
    }
};
exports.WalletUpdateService = WalletUpdateService;
exports.WalletUpdateService = WalletUpdateService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        apn_service_1.ApnService])
], WalletUpdateService);
//# sourceMappingURL=wallet-update.service.js.map