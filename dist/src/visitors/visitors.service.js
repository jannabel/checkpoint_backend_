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
exports.VisitorsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("src/prisma/prisma.service");
const jwt_service_1 = require("../jwt/jwt.service");
let VisitorsService = class VisitorsService {
    prisma;
    jwtService;
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async create(dto) {
        return this.prisma.$transaction(async (tx) => {
            let visitor = null;
            console.log('dto', dto);
            if (dto.email) {
                visitor = await tx.visitors.findFirst({
                    where: { email: dto.email },
                });
            }
            if (!visitor) {
                visitor = await tx.visitors.create({
                    data: {
                        name: dto.name,
                        email: dto.email,
                        documentId: dto.documentNumber,
                        documentType: dto.documentType,
                        countryOfOrigin: dto.countryOfOrigin,
                        company: dto.company,
                    },
                });
            }
            console.log('Visitor created or found:', visitor);
            if (!visitor) {
                throw new Error('No se pudo crear el visitante');
            }
            const entry = await tx.visitorsEntries.create({
                data: {
                    visitor: {
                        connect: { id: visitor.id }
                    },
                    nda: {
                        connect: { id: dto.ndaId }
                    },
                    visitType: {
                        connect: { id: dto.visitTypeId }
                    },
                    employee: {
                        connect: { id: dto.employeeId }
                    },
                    visitDate: new Date(),
                    documentUrl1: dto.documentUrl1,
                    documentUrl2: dto.documentUrl2,
                    signatureImage: dto.signatureImage,
                },
                include: {
                    visitor: true,
                    employee: true,
                    visitType: true,
                },
            });
            const token = this.jwtService.generateToken(visitor.id, jwt_service_1.UserType.VISITOR);
            return {
                visitor,
                entry,
                token,
                userId: visitor.id
            };
        });
    }
    async validateVisitor(visitorId) {
        return this.prisma.$transaction(async (tx) => {
            const lastEntry = await tx.visitorsEntries.findFirst({
                where: { visitorId: visitorId },
                orderBy: { createdAt: 'desc' },
                include: {
                    visitor: true,
                    employee: true,
                    visitType: true,
                },
            });
            if (!lastEntry) {
                throw new Error('No visit entries found for this visitor');
            }
            if (lastEntry.printedLabel) {
                const updatedEntry = await tx.visitorsEntries.update({
                    where: { id: lastEntry.id },
                    data: {
                        endTime: new Date(),
                    },
                    include: {
                        visitor: true,
                        employee: true,
                        visitType: true,
                    },
                });
                return {
                    ...updatedEntry,
                    action: 'exited',
                    message: 'Visitor exit logged successfully',
                };
            }
            else {
                const updatedEntry = await tx.visitorsEntries.update({
                    where: { id: lastEntry.id },
                    data: {
                        printedLabel: true,
                        printedLabelDate: new Date(),
                    },
                    include: {
                        visitor: true,
                        employee: true,
                        visitType: true,
                    },
                });
                return {
                    ...updatedEntry,
                    action: 'label_printed',
                    message: 'Visitor label printed successfully',
                };
            }
        });
    }
    async printLabel(id) {
        return this.prisma.$transaction(async (tx) => {
            const visitor = await tx.visitors.findUnique({
                where: { id },
                include: {
                    entries: {
                        orderBy: { createdAt: 'desc' },
                        take: 1,
                    },
                },
            });
            if (!visitor) {
                throw new Error('Visitor not found');
            }
            if (!visitor.entries || visitor.entries.length === 0) {
                throw new Error('No visit entries found for this visitor');
            }
            const updatedEntry = await tx.visitorsEntries.update({
                where: { id: visitor.entries[0].id },
                data: {
                    printedLabel: true,
                    printedLabelDate: new Date(),
                },
                include: {
                    visitor: true,
                    employee: true,
                    visitType: true,
                },
            });
            return {
                entry: updatedEntry,
                message: 'Label printed successfully',
                printedAt: new Date(),
            };
        });
    }
    getAllVisitorsEmployee() {
        return this.prisma.employee.findMany({
            where: { hasVisitors: true },
        });
    }
    findAll() {
        return this.prisma.visitors.findMany({
            include: {
                entries: {
                    include: {
                        employee: true,
                    },
                },
            },
        });
    }
    getByEmail(email) {
        return this.prisma.visitors.findFirst({
            where: { email: email },
        });
    }
    update(id, updateVisitorDto) {
        return `This action updates a #${id} visitor`;
    }
    remove(id) {
        return `This action removes a #${id} visitor`;
    }
};
exports.VisitorsService = VisitorsService;
exports.VisitorsService = VisitorsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_service_1.JwtService])
], VisitorsService);
//# sourceMappingURL=visitors.service.js.map