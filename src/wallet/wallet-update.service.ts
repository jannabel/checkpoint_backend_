import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ApnService } from './apn.service';
import { LogType } from '@prisma/client';


@Injectable()
export class WalletUpdateService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly apnService: ApnService,
  ) {
   
  }

  /**
   * Update wallet pass when employee status changes
   */
  async updatePassForStatusChange(employeeId: string, newStatus: LogType): Promise<void> {
    try {
      // Find all wallet registrations for this employee
      const registrations = await this.prisma.walletRegistration.findMany({
        where: { userId: employeeId },
      });

      if (registrations.length === 0) {
        console.log(`No wallet registrations found for employee ${employeeId}`);
        return;
      }

      // Update the registration timestamps to mark passes as modified
      await this.prisma.walletRegistration.updateMany({
        where: { userId: employeeId },
        data: { updatedAt: new Date() },
      });

      // Send push notifications to trigger pass updates
      const pushTokens = registrations
        .map(reg => reg.pushToken)
        .filter(token => token && !token.startsWith('push-')); // Filter out placeholder tokens

      if (pushTokens.length > 0) {
        await this.apnService.sendPassUpdateNotifications(pushTokens);
        console.log(`✅ Sent wallet pass update notifications for employee ${employeeId} status change to ${newStatus}`);
      }

    } catch (error) {
      console.error(`❌ Failed to update wallet pass for employee ${employeeId}:`, error);
      // Don't throw error to avoid breaking the main operation
    }
  }
  



  /**
   * Batch update all employee passes (useful for maintenance)
   */
  async updateAllPasses(): Promise<void> {
    try {
      const uniqueEmployees = await this.prisma.walletRegistration.findMany({
        distinct: ['userId'],
        select: { userId: true },
        where: { userId: { not: null } },
      });

      for (const { userId } of uniqueEmployees) {
        if (userId) {
          // Get employee's current status
          const lastLog = await this.prisma.employeeLogs.findFirst({
            where: { employeeId: userId },
            orderBy: { createdAt: 'desc' },
            select: { LogType: true },
          });

          const currentStatus = lastLog?.LogType || LogType.OUT;
          await this.updatePassForStatusChange(userId, currentStatus);
        }
      }

      console.log(`✅ Updated wallet passes for ${uniqueEmployees.length} employees`);
    } catch (error) {
      console.error('❌ Failed to update all wallet passes:', error);
    }
  }

  /**
   * Get wallet registration statistics
   */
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
} 