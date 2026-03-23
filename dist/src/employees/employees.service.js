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
exports.EmployeesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const jwt_service_1 = require("../jwt/jwt.service");
const client_1 = require("@prisma/client");
const passkit_generator_1 = require("passkit-generator");
const https = require("https");
const date_fns_1 = require("date-fns");
const timeZone = 'America/Mexico_City';
let EmployeesService = class EmployeesService {
    prisma;
    jwtService;
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async create(createEmployeeDto) {
        const employee = await this.prisma.employee.create({
            data: {
                ...createEmployeeDto,
                hasVisitors: createEmployeeDto.hasVisitors ?? false,
            },
        });
        const token = this.jwtService.generateToken(employee.id, jwt_service_1.UserType.EMPLOYEE);
        return {
            employee,
            token,
            userId: employee.id,
        };
    }
    async createPass(id) {
        const employee = await this.prisma.employee.findUnique({
            where: { id },
        });
        if (!employee) {
            throw new common_1.UnauthorizedException('Employee not found');
        }
        const token = this.jwtService.generateToken(employee.id, jwt_service_1.UserType.EMPLOYEE);
        return {
            employee,
            token,
        };
    }
    async createWalletPass(employeeId, isUpdate = false, existingSerialNumber) {
        const employee = await this.prisma.employee.findUnique({
            where: { id: employeeId },
            include: {
                logs: {
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                },
            },
        });
        console.log(employee);
        if (!employee) {
            throw new common_1.BadRequestException('Employee not found');
        }
        const employeeData = {
            token: employeeId,
            usertype: 0
        };
        try {
            let signerCert;
            let signerKey;
            let wwdr;
            console.log('Loading certificates from Supabase Storage...');
            try {
                signerCert = await this.downloadCertificateFromSupabase('signerCert.pem');
                signerKey = await this.downloadCertificateFromSupabase('signerKey.pem');
                wwdr = await this.downloadCertificateFromSupabase('wwdr.pem');
            }
            catch (error) {
                throw new Error('Apple Wallet certificates not found in Supabase: ' + error.message);
            }
            console.log('Loading pass.json from Supabase Storage...');
            const passData = await this.downloadTemplateJsonFromSupabase();
            if (isUpdate && existingSerialNumber) {
                passData.serialNumber = existingSerialNumber;
                console.log(`Updating existing pass with serial: ${existingSerialNumber}`);
            }
            else {
                passData.serialNumber = `EMP-${employeeId}-${Date.now()}`;
                console.log(`Creating new pass with serial: ${passData.serialNumber}`);
            }
            passData.description = `${employee.name || 'Employee'} - RIVERO Employee Access Pass`;
            if (passData.generic && passData.generic.primaryFields) {
                passData.generic.primaryFields[0].value = employee.name || 'Employee';
            }
            if (passData.generic && passData.generic.secondaryFields) {
                var currentStatus = employee.logs.length > 0 ? employee.logs[0].LogType : null;
                switch (currentStatus) {
                    case client_1.LogType.IN:
                        console.log('Working');
                        passData.generic.secondaryFields[0].value = 'Working';
                        break;
                    case client_1.LogType.OUT:
                        console.log('Logged Out');
                        passData.generic.secondaryFields[0].value = 'Logged Out';
                        break;
                    case client_1.LogType.BREAK:
                        console.log('On Break');
                        passData.generic.secondaryFields[0].value = 'On Break';
                        break;
                    default:
                        console.log('Inactive');
                        passData.generic.secondaryFields[0].value = 'Inactive';
                        break;
                }
            }
            if (passData.generic && passData.generic.secondaryFields) {
                passData.generic.secondaryFields[1].value = employee.position || 'Warehouse';
            }
            if (passData.generic && passData.generic.auxiliaryFields) {
                passData.generic.auxiliaryFields[0].value = employee.email || 'employee@rivero.com';
            }
            passData.authenticationToken = employee.id;
            if (passData.barcodes && passData.barcodes[0]) {
                passData.barcodes[0].message = JSON.stringify(employeeData);
            }
            if (!isUpdate) {
                await this.prisma.walletRegistration.create({
                    data: {
                        userId: employee.id,
                        serialNumber: passData.serialNumber,
                        deviceLibraryIdentifier: `device-${employee.id}-${Date.now()}`,
                        pushToken: `push-${employee.id}-${Date.now()}`,
                    },
                });
                console.log(`Created new wallet registration for employee ${employeeId}`);
            }
            else {
                console.log(`Skipping wallet registration creation for update of employee ${employeeId}`);
            }
            console.log('Loading template images from Supabase Storage...');
            const iconPng = await this.downloadTemplateFromSupabase('icon.png');
            const icon2xPng = await this.downloadTemplateFromSupabase('icon@2x.png');
            const logoPng = await this.downloadTemplateFromSupabase('logo.png');
            const pass = new passkit_generator_1.PKPass({
                'icon.png': iconPng,
                'icon@2x.png': icon2xPng,
                'logo.png': logoPng,
                'pass.json': Buffer.from(JSON.stringify(passData)),
            }, {
                signerCert: signerCert,
                signerKey: signerKey,
                wwdr: wwdr,
                signerKeyPassphrase: process.env.SIGNER_KEY_PASSPHRASE || 'rivero123',
            }, {
                serialNumber: passData.serialNumber,
                description: `${employee.name} - Access Card`,
                organizationName: 'Rivero',
                passTypeIdentifier: 'pass.com.rivero',
                teamIdentifier: 'KQKP59ZQDG',
                webServiceURL: 'https://checkpointbackend-production.up.railway.app/passes/v1',
                authenticationToken: employeeId,
            });
            const passBuffer = pass.getAsBuffer();
            return {
                success: true,
                employee: {
                    id: employee.id,
                    name: employee.name
                },
                employeeData,
                passBuffer,
                serialNumber: passData.serialNumber,
                fileName: `${employee.name?.replace(/\s+/g, '_') || 'employee'}_pass.pkpass`,
                message: isUpdate ? 'Apple Wallet pass updated successfully' : 'Apple Wallet pass created successfully'
            };
        }
        catch (error) {
            console.error('Error creating Apple Wallet pass:', error);
            throw new common_1.BadRequestException('Failed to generate Apple Wallet pass: ' + error.message);
        }
    }
    async triggerWalletPassUpdate(employeeId) {
        const employee = await this.prisma.employee.findUnique({
            where: { id: employeeId },
        });
        if (!employee) {
            throw new common_1.BadRequestException('Employee not found');
        }
        const registrations = await this.prisma.walletRegistration.findMany({
            where: { userId: employeeId },
        });
        if (registrations.length === 0) {
            console.log(`No wallet registrations found for employee ${employeeId}`);
            return {
                employeeId,
                message: 'No wallet registrations found for this employee'
            };
        }
        await this.prisma.walletRegistration.updateMany({
            where: { userId: employeeId },
            data: { updatedAt: new Date() },
        });
        let successCount = 0;
        let failureCount = 0;
        const lastLog = await this.prisma.employeeLogs.findFirst({
            where: { employeeId },
            orderBy: { createdAt: 'desc' },
            select: { LogType: true },
        });
        const currentStatus = lastLog?.LogType || client_1.LogType.OUT;
        for (const registration of registrations) {
            if (registration.pushToken && !registration.pushToken.startsWith('push-')) {
                try {
                    const { ApnService } = await Promise.resolve().then(() => require('../wallet/apn.service'));
                    const apnService = new ApnService();
                    await apnService.sendPassUpdateNotification(registration.pushToken);
                    successCount++;
                    console.log(`✅ Push notification sent for device ${registration.deviceLibraryIdentifier}`);
                }
                catch (error) {
                    failureCount++;
                    console.error(`❌ Failed to send push notification to ${registration.deviceLibraryIdentifier}:`, error.message);
                }
            }
        }
        return {
            employeeId,
            totalDevices: registrations.length,
            successCount,
            failureCount,
            message: `Wallet pass update triggered successfully. Sent ${successCount}/${registrations.length} notifications.`
        };
    }
    async findAll() {
        const employees = await this.prisma.employee.findMany({
            orderBy: {
                name: 'asc'
            },
            include: {
                logs: {
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                },
                breaks: {
                    where: { endTime: null },
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                },
            },
        });
        return employees.map(employee => ({
            id: employee.id,
            name: employee.name,
            email: employee.email,
            phone: employee.phone,
            department: employee.department,
            position: employee.position,
            address: employee.address,
            hasVisitors: employee.hasVisitors,
            payrate: employee.payrate,
            salary_type: employee.salary_type,
            baseSalary: employee.baseSalary,
            accountNumber: employee.accountNumber,
            currentStatus: {
                lastLog: employee.logs[0] || null,
                activeBreak: employee.breaks[0] || null
            },
            createdAt: employee.createdAt,
            updatedAt: employee.updatedAt
        }));
    }
    async getEmployee(id) {
        var employee = await this.prisma.employee.findUnique({
            where: { id },
        });
        if (!employee) {
            throw new common_1.BadRequestException('Employee not found');
        }
        return employee;
    }
    async findOne(id) {
        var employee = await this.prisma.employee.findUnique({
            where: { id },
            include: {
                logs: {
                    orderBy: { createdAt: 'desc' },
                    take: 10,
                },
                breaks: {
                    orderBy: { createdAt: 'desc' },
                    take: 10,
                },
            },
        });
        if (!employee) {
            throw new common_1.BadRequestException('Employee not found');
        }
        return employee;
    }
    async getEmployeeLogs(id) {
        return this.prisma.employeeLogs.findMany({
            where: { employeeId: id },
            include: {
                employee: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
            take: 5,
        });
    }
    async update(id, updateEmployeeDto) {
        return this.prisma.employee.update({
            where: { id },
            data: updateEmployeeDto,
        });
    }
    async remove(id) {
        return this.prisma.employee.delete({
            where: { id },
        });
    }
    async logEntryWithUserId(userLogEntryDto) {
        console.log('Logging entry for employee %s with type %s', userLogEntryDto.employeeId, userLogEntryDto.logType);
        const employee = await this.prisma.employee.findUnique({
            where: { id: userLogEntryDto.employeeId },
            include: {
                logs: {
                    where: {
                        createdAt: {
                            gte: new Date(new Date().setHours(0, 0, 0, 0)),
                            lte: new Date(new Date().setHours(23, 59, 59, 999)),
                        },
                    },
                    orderBy: {
                        createdAt: 'desc',
                    },
                },
            },
        });
        if (!employee) {
            throw new common_1.BadRequestException('Employee not found');
        }
        const existingLog = employee.logs.find(log => log.LogType === userLogEntryDto.logType);
        if (existingLog) {
            throw new common_1.BadRequestException(`Already have a ${userLogEntryDto.logType} log for today`);
        }
        if (userLogEntryDto.logType === client_1.LogType.OUT) {
            const hasInLog = employee.logs.some(log => log.LogType === client_1.LogType.IN);
            if (!hasInLog) {
                throw new common_1.BadRequestException('Cannot log OUT without an IN log first');
            }
        }
        const logEntryDto = {
            logType: userLogEntryDto.logType,
            details: userLogEntryDto.details,
        };
        return this.logEntry(userLogEntryDto.employeeId, logEntryDto);
    }
    async logEntryWithToken(tokenLogEntryDto, id) {
        const employeeId = id;
        const logEntryDto = {
            logType: tokenLogEntryDto.logType,
            details: tokenLogEntryDto.details,
        };
        return this.logEntry(employeeId, logEntryDto);
    }
    async logEntry(employeeId, logEntryDto) {
        console.log('Logging entry for employee %s with type %s', employeeId, logEntryDto.logType);
        try {
            const result = await this.prisma.$transaction(async (tx) => {
                const [lastLog, activeBreak] = await Promise.all([
                    tx.employeeLogs.findFirst({
                        where: { employeeId },
                        orderBy: { createdAt: 'desc' },
                        select: { LogType: true, createdAt: true }
                    }),
                    tx.breaks.findFirst({
                        where: {
                            employeeId,
                            endTime: null,
                        },
                        select: { id: true, startTime: true }
                    })
                ]);
                let logType;
                let shouldTerminateBreak = false;
                const requestedLogType = logEntryDto.logType || client_1.LogType.IN;
                switch (requestedLogType) {
                    case client_1.LogType.IN:
                        if (lastLog?.LogType === client_1.LogType.BREAK && activeBreak) {
                            shouldTerminateBreak = true;
                        }
                        logType = client_1.LogType.IN;
                        break;
                    case client_1.LogType.OUT:
                        if (activeBreak) {
                            console.log('Active break found for employee %s: %o', employeeId, activeBreak);
                        }
                        logType = client_1.LogType.OUT;
                        break;
                    case client_1.LogType.BREAK:
                        if (activeBreak) {
                            shouldTerminateBreak = true;
                            logType = client_1.LogType.IN;
                        }
                        else {
                            logType = client_1.LogType.BREAK;
                        }
                        break;
                    default:
                        throw new common_1.BadRequestException(`Invalid log type: ${requestedLogType}`);
                }
                if (shouldTerminateBreak && activeBreak) {
                    await tx.breaks.update({
                        where: { id: activeBreak.id },
                        data: { endTime: new Date() }
                    });
                }
                if (logType === client_1.LogType.BREAK && !activeBreak) {
                    await tx.breaks.create({
                        data: {
                            employee: { connect: { id: employeeId } },
                            startTime: new Date(),
                            endTime: null,
                            details: logEntryDto.details,
                        }
                    });
                }
                const log = await tx.employeeLogs.create({
                    data: {
                        employeeId,
                        LogType: logType,
                        details: logEntryDto.details,
                    },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                            },
                        },
                    },
                });
                console.log('Log created: %o', log);
                let message;
                switch (logType) {
                    case client_1.LogType.IN:
                        message = shouldTerminateBreak ? 'Break ended - Entry logged' : 'Entry logged';
                        break;
                    case client_1.LogType.OUT:
                        message = 'Exit logged';
                        break;
                    case client_1.LogType.BREAK:
                        message = 'Break started';
                        break;
                    default:
                        message = 'Log recorded';
                }
                return {
                    log,
                    message,
                    currentStatus: logType,
                    hasActiveBreak: logType === client_1.LogType.BREAK,
                    breakTerminated: shouldTerminateBreak,
                    previousStatus: lastLog?.LogType || null,
                };
            });
            try {
                await this.triggerWalletPassUpdate(employeeId);
            }
            catch (error) {
                console.warn('Failed to trigger wallet pass update:', error.message);
            }
            return result;
        }
        catch (error) {
            console.error('Error logging entry:', error);
            throw new common_1.BadRequestException('Failed to log entry: ' + error.message);
        }
    }
    async handleBreakWithUserId(userBreakDto) {
        const employee = await this.prisma.employee.findUnique({
            where: { id: userBreakDto.employeeId },
            include: {
                logs: {
                    where: {
                        createdAt: {
                            gte: new Date(new Date().setHours(0, 0, 0, 0)),
                            lte: new Date(new Date().setHours(23, 59, 59, 999)),
                        },
                    },
                },
                breaks: {
                    where: {
                        startTime: {
                            gte: new Date(new Date().setHours(0, 0, 0, 0)),
                            lte: new Date(new Date().setHours(23, 59, 59, 999)),
                        },
                    },
                    orderBy: {
                        startTime: 'desc',
                    },
                },
            },
        });
        if (!employee) {
            throw new common_1.BadRequestException('Employee not found');
        }
        const hasInLog = employee.logs.some(log => log.LogType === client_1.LogType.IN);
        if (!hasInLog) {
            throw new common_1.BadRequestException('Cannot take a break without clocking in first');
        }
        const hasOutLog = employee.logs.some(log => log.LogType === client_1.LogType.OUT);
        if (hasOutLog) {
            throw new common_1.BadRequestException('Cannot take a break after clocking out');
        }
        const activeBreak = employee.breaks.find(b => !b.endTime);
        if (activeBreak) {
            const updatedBreak = await this.prisma.breaks.update({
                where: { id: activeBreak.id },
                data: {
                    endTime: new Date(),
                    details: userBreakDto.details || 'Break ended',
                },
                include: {
                    employee: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            return {
                break: updatedBreak,
                message: 'Break ended',
                action: 'ended',
            };
        }
        else {
            const newBreak = await this.prisma.breaks.create({
                data: {
                    employee: {
                        connect: { id: employee.id },
                    },
                    startTime: new Date(),
                    details: userBreakDto.details || 'Break started',
                },
                include: {
                    employee: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            return {
                break: newBreak,
                message: 'Break started',
                action: 'started',
            };
        }
    }
    async handleBreak(token, breakDto) {
        let decoded;
        try {
            decoded = this.jwtService.verifyToken(token);
            if (decoded.userType !== jwt_service_1.UserType.EMPLOYEE) {
                throw new common_1.UnauthorizedException('Token invalid for employee');
            }
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Token invalid');
        }
        const employeeId = decoded.sub;
        const activeBreak = await this.prisma.breaks.findFirst({
            where: {
                employeeId,
                endTime: undefined,
            },
        });
        if (activeBreak) {
            const updatedBreak = await this.prisma.breaks.update({
                where: { id: activeBreak.id },
                data: {
                    endTime: new Date(),
                },
                include: {
                    employee: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            return {
                break: updatedBreak,
                message: 'Break ended',
                action: 'ended',
            };
        }
        else {
            const newBreak = await this.prisma.breaks.create({
                data: {
                    employee: {
                        connect: { id: employeeId },
                    },
                    endTime: null,
                    startTime: new Date(),
                    details: breakDto.details,
                },
                include: {
                    employee: {
                        select: {
                            id: true,
                            name: true,
                        },
                    },
                },
            });
            return {
                break: newBreak,
                message: 'Break started',
                action: 'started',
            };
        }
    }
    async logOutWithUserId(userLogEntryDto) {
        const employee = await this.prisma.employee.findUnique({
            where: { id: userLogEntryDto.employeeId },
        });
        if (!employee) {
            throw new common_1.BadRequestException('Employee not found');
        }
        const employeeId = userLogEntryDto.employeeId;
        const activeBreak = await this.prisma.breaks.findFirst({
            where: {
                employeeId,
                endTime: null,
            },
        });
        console.log('Active break for employee %s: %o', employeeId, activeBreak);
        if (activeBreak) {
            throw new common_1.BadRequestException('Cannot log out with active break. End the break first.');
        }
        const log = await this.prisma.employeeLogs.create({
            data: {
                employeeId,
                LogType: client_1.LogType.OUT,
                details: userLogEntryDto.details,
            },
            include: {
                employee: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });
        return {
            log,
            message: 'Exit logged',
            currentStatus: client_1.LogType.OUT,
        };
    }
    async logOut(token, logEntryDto) {
        let decoded;
        try {
            decoded = this.jwtService.verifyToken(token);
            if (decoded.userType !== jwt_service_1.UserType.EMPLOYEE) {
                throw new common_1.UnauthorizedException('Token invalid for employee');
            }
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Token invalid');
        }
        const employeeId = decoded.sub;
        const activeBreak = await this.prisma.breaks.findFirst({
            where: {
                employeeId,
                endTime: null,
            },
        });
        console.log('Active break for employee %s: %o', employeeId, activeBreak);
        if (activeBreak) {
            throw new common_1.BadRequestException('Cannot log out with active break. End the break first.');
        }
        const log = await this.prisma.employeeLogs.create({
            data: {
                employeeId,
                LogType: client_1.LogType.OUT,
            },
            include: {
                employee: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },
        });
        return {
            log,
            message: 'Exit logged',
            currentStatus: client_1.LogType.OUT,
        };
    }
    async getCurrentStatus(employeeId) {
        const today = new Date();
        const startOfDay = new Date(today.setHours(0, 0, 0, 0));
        const endOfDay = new Date(today.setHours(23, 59, 59, 999));
        const employee = await this.prisma.employee.findUnique({
            where: { id: employeeId },
            include: {
                logs: {
                    where: {
                        createdAt: {
                            gte: startOfDay,
                            lte: endOfDay,
                        },
                    },
                    orderBy: { createdAt: 'desc' },
                },
                breaks: {
                    where: {
                        startTime: {
                            gte: startOfDay,
                            lte: endOfDay,
                        },
                    },
                    orderBy: { startTime: 'desc' },
                },
            },
        });
        if (!employee) {
            throw new common_1.BadRequestException('Employee not found');
        }
        const clockIn = employee.logs.find(log => log.LogType === client_1.LogType.IN);
        const clockOut = employee.logs.find(log => log.LogType === client_1.LogType.OUT);
        const activeBreak = employee.breaks.find(b => !b.endTime);
        const lastCompletedBreak = employee.breaks.find(b => b.endTime);
        let status = 'NOT_CLOCKED_IN';
        if (clockIn) {
            if (clockOut) {
                status = 'CLOCKED_OUT';
            }
            else if (activeBreak) {
                status = 'ON_BREAK';
            }
            else {
                status = 'WORKING';
            }
        }
        return {
            employee: {
                id: employee.id,
                name: employee.name,
                email: employee.email,
                position: employee.position,
                department: employee.department,
            },
            todayActivity: {
                clockIn: clockIn?.createdAt || null,
                clockOut: clockOut?.createdAt || null,
                activeBreak: activeBreak ? {
                    startTime: activeBreak.startTime,
                    duration: activeBreak.endTime ?
                        Math.floor((activeBreak.endTime.getTime() - activeBreak.startTime.getTime()) / 1000 / 60) :
                        Math.floor((new Date().getTime() - activeBreak.startTime.getTime()) / 1000 / 60)
                } : null,
                lastBreak: lastCompletedBreak ? {
                    startTime: lastCompletedBreak.startTime,
                    endTime: lastCompletedBreak.endTime,
                    duration: lastCompletedBreak.endTime ?
                        Math.floor((lastCompletedBreak.endTime.getTime() - lastCompletedBreak.startTime.getTime()) / 1000 / 60) :
                        null
                } : null,
            },
            status,
        };
    }
    async downloadCertificateFromSupabase(fileName) {
        const baseUrl = 'https://xsnvhpjzdpwgmfhjroii.supabase.co/storage/v1/object/public/images/certificates';
        const url = `${baseUrl}/${fileName}`;
        return new Promise((resolve, reject) => {
            https.get(url, (response) => {
                if (response.statusCode !== 200) {
                    reject(new Error(`Failed to download ${fileName}: ${response.statusCode}`));
                    return;
                }
                let data = '';
                response.on('data', (chunk) => data += chunk);
                response.on('end', () => resolve(data));
            }).on('error', (error) => {
                reject(new Error(`Error downloading ${fileName}: ${error.message}`));
            });
        });
    }
    async downloadTemplateFromSupabase(fileName) {
        const baseUrl = 'https://xsnvhpjzdpwgmfhjroii.supabase.co/storage/v1/object/public/images/pass-templates/employee.pass';
        const url = `${baseUrl}/${fileName}`;
        console.log(`Downloading template: ${fileName} from ${url}`);
        return new Promise((resolve, reject) => {
            https.get(url, (response) => {
                console.log(`Response for ${fileName}: ${response.statusCode} ${response.statusMessage}`);
                console.log(`Headers:`, response.headers);
                if (response.statusCode !== 200) {
                    reject(new Error(`Failed to download template ${fileName}: ${response.statusCode} ${response.statusMessage}`));
                    return;
                }
                const chunks = [];
                response.on('data', (chunk) => {
                    chunks.push(chunk);
                    console.log(`Received chunk for ${fileName}: ${chunk.length} bytes`);
                });
                response.on('end', () => {
                    const buffer = Buffer.concat(chunks);
                    console.log(`Download complete for ${fileName}: ${buffer.length} total bytes`);
                    resolve(buffer);
                });
            }).on('error', (error) => {
                console.error(`HTTPS error downloading ${fileName}:`, error);
                reject(new Error(`Error downloading template ${fileName}: ${error.message}`));
            });
        });
    }
    async downloadTemplateJsonFromSupabase() {
        const baseUrl = 'https://xsnvhpjzdpwgmfhjroii.supabase.co/storage/v1/object/public/images/pass-templates/employee.pass';
        const url = `${baseUrl}/pass.json`;
        return new Promise((resolve, reject) => {
            https.get(url, (response) => {
                if (response.statusCode !== 200) {
                    reject(new Error(`Failed to download pass.json: ${response.statusCode}`));
                    return;
                }
                let data = '';
                response.on('data', (chunk) => data += chunk);
                response.on('end', () => {
                    try {
                        resolve(JSON.parse(data));
                    }
                    catch (error) {
                        reject(new Error(`Invalid JSON in pass.json: ${error.message}`));
                    }
                });
            }).on('error', (error) => {
                reject(new Error(`Error downloading pass.json: ${error.message}`));
            });
        });
    }
    async createLog(createLogDto) {
        const { employeeId, logType, createdDate, endDate, details } = createLogDto;
        const employee = await this.prisma.employee.findUnique({
            where: { id: employeeId },
        });
        if (!employee) {
            throw new common_1.BadRequestException('Employee not found');
        }
        const [year, month, day] = createdDate.split('T')[0].split('-').map(Number);
        const searchDate = new Date(Date.UTC(year, month - 1, day));
        console.log('Date components:', { year, month, day });
        console.log('Search date:', searchDate.toISOString());
        return await this.prisma.$transaction(async (tx) => {
            const existingLog = await tx.employeeLogs.findFirst({
                where: {
                    employeeId,
                    LogType: logType,
                    createdAt: {
                        equals: searchDate
                    }
                },
            });
            console.log('existingLog', existingLog);
            console.log('existingLog', existingLog);
            let log;
            let breakRecord;
            if (existingLog) {
                log = await tx.employeeLogs.update({
                    where: { id: existingLog.id },
                    data: {
                        createdAt: searchDate,
                        details,
                        updatedAt: new Date(),
                    },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                            },
                        },
                    },
                });
            }
            else {
                console.log('creating new log', createdDate);
                log = await tx.employeeLogs.create({
                    data: {
                        employeeId,
                        LogType: logType,
                        createdAt: searchDate,
                        details,
                    },
                    include: {
                        employee: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                            },
                        },
                    },
                });
            }
            if (logType === client_1.LogType.BREAK) {
                if (!endDate) {
                    throw new common_1.BadRequestException('endDate is required for break records');
                }
                const existingBreak = await tx.breaks.findFirst({
                    where: {
                        employeeId,
                        startTime: {
                            equals: searchDate
                        }
                    },
                });
                if (existingBreak) {
                    breakRecord = await tx.breaks.update({
                        where: { id: existingBreak.id },
                        data: {
                            startTime: searchDate,
                            endTime: endDate ? (() => {
                                const [endYear, endMonth, endDay] = endDate.split('T')[0].split('-').map(Number);
                                return new Date(Date.UTC(endYear, endMonth - 1, endDay));
                            })() : null,
                            details,
                        },
                    });
                }
                else {
                    breakRecord = await tx.breaks.create({
                        data: {
                            employeeId,
                            startTime: searchDate,
                            endTime: endDate ? (() => {
                                const [endYear, endMonth, endDay] = endDate.split('T')[0].split('-').map(Number);
                                return new Date(Date.UTC(endYear, endMonth - 1, endDay));
                            })() : null,
                            details,
                        },
                    });
                }
            }
            const action = existingLog ? 'updated' : 'created';
            let message;
            switch (logType) {
                case client_1.LogType.IN:
                    message = `Entry ${action} successfully`;
                    break;
                case client_1.LogType.OUT:
                    message = `Exit ${action} successfully`;
                    break;
                case client_1.LogType.BREAK:
                    message = `Break ${action} successfully`;
                    break;
                default:
                    message = `Log ${action} successfully`;
            }
            return {
                log,
                breakRecord,
                message,
                action,
                logType,
                hasActiveBreak: logType === client_1.LogType.BREAK,
            };
        });
    }
    async getPayrollReport(filters) {
        const employees = await this.prisma.employee.findMany({
            include: {
                logs: {
                    orderBy: { createdAt: 'asc' },
                    where: filters.startDate && filters.endDate ? {
                        createdAt: {
                            gte: new Date(filters.startDate),
                            lte: new Date(filters.endDate)
                        }
                    } : undefined
                },
                breaks: {
                    where: {
                        endTime: { not: null },
                        startTime: filters.startDate && filters.endDate ? {
                            gte: new Date(filters.startDate),
                            lte: new Date(filters.endDate)
                        } : undefined
                    },
                },
            },
        });
        const result = [];
        const formatMinutes = (mins) => {
            const hours = Math.floor(mins / 60);
            const minutes = mins % 60;
            return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        };
        for (const employee of employees) {
            let totalWorkedMinutes = 0;
            let totalBreakMinutes = 0;
            const logsByDate = {};
            for (const log of employee.logs) {
                const day = log.createdAt.toISOString().split('T')[0];
                if (!logsByDate[day])
                    logsByDate[day] = [];
                logsByDate[day].push(log);
            }
            for (const [day, dayLogs] of Object.entries(logsByDate)) {
                const clockIn = dayLogs.find((l) => l.LogType === 'IN')?.createdAt;
                const clockOut = dayLogs
                    .filter((l) => l.LogType === 'OUT')
                    .map((l) => l.createdAt)
                    .pop();
                if (!clockIn || !clockOut)
                    continue;
                const dayWorkedMins = (0, date_fns_1.differenceInMinutes)(clockOut, clockIn);
                totalWorkedMinutes += dayWorkedMins;
                const dayBreaks = employee.breaks.filter((brk) => {
                    const breakDay = brk.startTime.toISOString().split('T')[0];
                    return breakDay === day;
                });
                const dayBreakMins = dayBreaks.reduce((sum, b) => {
                    if (b.endTime) {
                        return sum + (0, date_fns_1.differenceInMinutes)(b.endTime, b.startTime);
                    }
                    return sum;
                }, 0);
                totalBreakMinutes += dayBreakMins;
            }
            const netMinutes = totalWorkedMinutes - totalBreakMinutes;
            const netHours = netMinutes / 60;
            let amountToPay = 0;
            if (employee.salary_type === 'HOURLY') {
                amountToPay = parseFloat((netHours * (employee.payrate || 0)).toFixed(2));
            }
            else {
                amountToPay = parseFloat((Number(employee.baseSalary || 0)).toFixed(2));
            }
            result.push({
                employeeId: employee.id,
                name: employee.name,
                position: employee.position,
                department: employee.department,
                phone: employee.phone,
                payrate: employee.payrate,
                salary_type: employee.salary_type,
                baseSalary: employee.baseSalary,
                accountNumber: employee.accountNumber,
                total_break_time: formatMinutes(totalBreakMinutes),
                total_worked: formatMinutes(netMinutes),
                amount_to_pay: amountToPay.toString()
            });
        }
        result.sort((a, b) => a.name.localeCompare(b.name));
        return {
            success: true,
            message: "Payroll report retrieved successfully",
            data: result,
            statusCode: 200,
            timestamp: new Date().toISOString()
        };
    }
    async getEmployeeTimesheet(filters) {
        const { employeeId, startDate, endDate } = filters;
        const logs = await this.prisma.employeeLogs.findMany({
            where: {
                employeeId,
                createdAt: {
                    gte: startDate,
                    lte: endDate,
                },
            },
            orderBy: {
                createdAt: 'asc',
            },
        });
        const breaks = await this.prisma.breaks.findMany({
            where: {
                employeeId,
                endTime: {
                    not: null,
                },
            },
        });
        const employee = await this.prisma.employee.findUnique({
            where: { id: employeeId },
        });
        if (!employee)
            throw new Error('Employee not found');
        const groupedByDate = {};
        for (const log of logs) {
            const dateKey = log.createdAt.toISOString().split('T')[0];
            if (!groupedByDate[dateKey]) {
                groupedByDate[dateKey] = { in: [], out: [] };
            }
            if (log.LogType === 'IN')
                groupedByDate[dateKey].in.push(log.createdAt);
            if (log.LogType === 'OUT')
                groupedByDate[dateKey].out.push(log.createdAt);
        }
        const results = [];
        for (const [dateKey, entries] of Object.entries(groupedByDate)) {
            const clockIn = entries.in.length > 0
                ? new Date(Math.min(...entries.in.map((d) => d.getTime())))
                : null;
            const clockOut = entries.out.length > 0
                ? new Date(Math.max(...entries.out.map((d) => d.getTime())))
                : null;
            const totalSessionMinutes = clockIn && clockOut
                ? (0, date_fns_1.differenceInMinutes)(clockOut, clockIn)
                : 0;
            const dayBreaks = breaks.filter((b) => b.startTime.toISOString().startsWith(dateKey));
            const totalBreakMinutes = dayBreaks.reduce((sum, b) => {
                if (b.endTime) {
                    return sum + (0, date_fns_1.differenceInMinutes)(b.endTime, b.startTime);
                }
                return sum;
            }, 0);
            const totalWorkedMinutes = totalSessionMinutes > 0
                ? Math.max(0, totalSessionMinutes - totalBreakMinutes)
                : 0;
            const breakHH = String(Math.floor(totalBreakMinutes / 60)).padStart(2, '0');
            const breakMM = String(totalBreakMinutes % 60).padStart(2, '0');
            const workedHH = String(Math.floor(totalWorkedMinutes / 60)).padStart(2, '0');
            const workedMM = String(totalWorkedMinutes % 60).padStart(2, '0');
            const amountToPay = employee.salary_type === 'HOURLY'
                ? parseFloat(((totalWorkedMinutes / 60) * (employee.payrate || 0)).toFixed(2))
                : employee.salary_type === 'BIWEEKLY'
                    ? parseFloat(((employee.baseSalary || 0) / 30).toFixed(2))
                    : null;
            results.push({
                employeeId: employee.id,
                name: employee.name,
                position: employee.position || '',
                department: employee.department || '',
                phone: employee.phone || '',
                payrate: employee.payrate || 0,
                salary_type: employee.salary_type || '',
                baseSalary: employee.baseSalary || 0,
                accountNumber: employee.accountNumber || '',
                work_day: dateKey,
                clock_in: clockIn ? clockIn.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false }) : '',
                clock_out: clockOut ? clockOut.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false }) : '',
                break_time: `${breakHH}:${breakMM}`,
                total_worked: `${workedHH}:${workedMM}`,
                amount_to_pay: amountToPay ?? 0,
            });
        }
        return results;
    }
    async getEmployeesWithVisitors() {
        return this.prisma.employee.findMany({
            where: { hasVisitors: true },
            select: {
                id: true,
                name: true,
                email: true,
                department: true,
                position: true,
            },
        });
    }
};
exports.EmployeesService = EmployeesService;
exports.EmployeesService = EmployeesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_service_1.JwtService])
], EmployeesService);
//# sourceMappingURL=employees.service.js.map