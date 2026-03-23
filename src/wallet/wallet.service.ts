import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as path from 'path';
import * as fs from 'fs/promises';
import { ApnService } from './apn.service';
import { EmployeesService } from '../employees/employees.service';

@Injectable()
export class WalletService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly apnService: ApnService,
    private readonly employeesService: EmployeesService,
  ) {}

  /**
   * Register a device for push notifications
   */
  async registerDevice(
    deviceLibraryIdentifier: string,
    passTypeIdentifier: string,
    serialNumber: string,
    authToken: string,
    pushToken: string,
  ) {
    // Verify the pass exists and auth token is valid
    await this.verifyPassAuth(serialNumber, authToken);

    // Check if registration already exists
    const existingRegistration = await this.prisma.walletRegistration.findUnique({
      where: {
        deviceLibraryIdentifier_serialNumber: {
          deviceLibraryIdentifier,
          serialNumber,
        },
      },
    });

    if (existingRegistration) {
      // Update existing registration
      await this.prisma.walletRegistration.update({
        where: { id: existingRegistration.id },
        data: {
          pushToken: pushToken ?? 'rrr',
          updatedAt: new Date(),
        },
      });
    } else {
      // Create new registration
      await this.prisma.walletRegistration.create({
        data: {
          deviceLibraryIdentifier,
          serialNumber,
          pushToken: pushToken ?? 'rrr',
          userId: authToken, // Using authToken as userId since it contains employeeId
        },
      });
    }

    console.log(`Device ${deviceLibraryIdentifier} registered for pass ${serialNumber}`);
  }

  /**
   * Unregister a device from push notifications
   */
  async unregisterDevice(
    deviceLibraryIdentifier: string,
    passTypeIdentifier: string,
    serialNumber: string,
    authToken: string,
  ) {
    // Verify the pass exists and auth token is valid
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

  /**
   * Get serial numbers for passes registered on a device
   */
  async getRegistrations(
    deviceLibraryIdentifier: string,
    passTypeIdentifier: string,
    passesUpdatedSince?: string,
  ) {
    let whereClause: any = {
      deviceLibraryIdentifier,
    };

    // If passesUpdatedSince is provided, only return passes updated after that date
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

    // Get the latest update time to use as the tag
    const latestUpdate = Math.max(
      ...registrations.map(r => r.updatedAt.getTime())
    );

    return {
      serialNumbers: registrations.map(r => r.serialNumber),
      lastUpdated: new Date(latestUpdate).toISOString(),
    };
  }

  /**
   * Get the latest version of a pass
   */
  async getPass(
    passTypeIdentifier: string,
    serialNumber: string,
    authToken: string,
    ifModifiedSince?: string,
  ) {
    // Verify the pass exists and auth token is valid
    const employeeId = await this.verifyPassAuth(serialNumber, authToken);

    // Get the registration to check last modified date
    const registration = await this.prisma.walletRegistration.findFirst({
      where: { serialNumber },
    });

    if (!registration) {
      throw new UnauthorizedException('Pass registration not found');
    }

    // Check if pass was modified since the provided date
    if (ifModifiedSince) {
      const modifiedSinceDate = new Date(ifModifiedSince);
      if (registration.updatedAt <= modifiedSinceDate) {
        return null; // Not modified
      }
    }

    // Generate fresh pass with current employee data using existing serial number
    console.log(`Generating updated pass for employee ${employeeId} with existing serial ${serialNumber}`);
    const passResult = await this.employeesService.createWalletPass(employeeId, true, serialNumber);

    return {
      passBuffer: passResult.passBuffer,
      lastModified: registration.updatedAt,
    };
  }

  /**
   * Log messages from wallet for debugging
   */
  async logMessage(logs: string[]) {

    console.log('Wallet logs:', logs.join('\n'));
    
    // You could save these to a database table if needed for debugging
  }

  /**
   * Verify pass authentication token
   */
  private async verifyPassAuth(serialNumber: string, authToken: string): Promise<string> {
    console.log('Verifying pass auth:');
    console.log('- serialNumber:', serialNumber);
    console.log('- authToken:', authToken);
    
    let employeeId: string;

    // Handle two possible formats:
    // 1. New format: EMP-{employeeId}-{timestamp}
    // 2. Legacy format: just {employeeId}
    if (serialNumber.startsWith('EMP-')) {
      // New format: Extract employee ID from serial number (format: EMP-{employeeId}-{timestamp})
      // Remove "EMP-" prefix
      const withoutPrefix = serialNumber.substring(4);
      // Find the last dash (before timestamp) and extract everything before it
      const lastDashIndex = withoutPrefix.lastIndexOf('-');
      if (lastDashIndex === -1) {
        throw new UnauthorizedException('Invalid pass serial number format');
      }
      employeeId = withoutPrefix.substring(0, lastDashIndex);
      console.log('- Using new format, extracted employeeId:', employeeId);
    } else {
      // Legacy format: serialNumber is the employeeId directly
      employeeId = serialNumber;
      console.log('- Using legacy format, employeeId:', employeeId);
    }

    // Verify auth token matches employee ID
    if (authToken !== employeeId) {
      console.log('- Auth token mismatch! Expected:', employeeId, 'Got:', authToken);
      throw new UnauthorizedException('Invalid authentication token');
    }

    // Verify employee exists
    const employee = await this.prisma.employee.findUnique({
      where: { id: employeeId },
    });

    if (!employee) {
      console.log('- Employee not found:', employeeId);
      throw new UnauthorizedException('Employee not found');
    }

    console.log('- Pass auth verified successfully for employee:', employee.name);
    return employeeId;
  }

  /**
   * Trigger pass update for an employee
   */
  async triggerPassUpdate(employeeId: string): Promise<void> {
    // Find all registrations for this employee's passes
    const registrations = await this.prisma.walletRegistration.findMany({
      where: {
        userId: employeeId,
      },
    });

    if (registrations.length === 0) {
      console.log(`No wallet registrations found for employee ${employeeId}`);
      return;
    }

    // Update the registration timestamps to mark as modified
    await this.prisma.walletRegistration.updateMany({
      where: {
        userId: employeeId,
      },
      data: {
        updatedAt: new Date(),
      },
    });

    // Send push notifications to all registered devices
    for (const registration of registrations) {
      try {
        await this.apnService.sendPassUpdateNotification(registration.pushToken);
        console.log(`Push notification sent for device ${registration.deviceLibraryIdentifier}`);
      } catch (error) {
        console.error(`Failed to send push notification to ${registration.deviceLibraryIdentifier}:`, error);
      }
    }
  }

  /**
   * Trigger pass updates for all employees (useful for bulk updates)
   */
  async triggerAllPassUpdates(): Promise<void> {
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

  /**
   * Test APN connection
   */
  async testApnConnection(): Promise<boolean> {
    return this.apnService.testConnection();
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

    const recentRegistrations = await this.prisma.walletRegistration.count({
      where: {
        createdAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Last 7 days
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

  /**
   * Update all employee passes
   */
  async updateAllPasses(): Promise<void> {
    await this.triggerAllPassUpdates();
  }
} 