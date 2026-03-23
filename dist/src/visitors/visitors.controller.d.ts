import { VisitorsService } from './visitors.service';
import { UpdateVisitorDto } from './dto/update-visitor.dto';
import { RegisterVisitDto } from './dto/create-visitor.dto';
import { ApiResponseDto } from '../common/dto/api-response.dto';
export declare class VisitorsController {
    private readonly visitorsService;
    constructor(visitorsService: VisitorsService);
    create(createVisitorDto: RegisterVisitDto): Promise<ApiResponseDto<{
        visitor: {
            name: string;
            email: string | null;
            details: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            countryOfOrigin: string | null;
            company: string | null;
            documentType: string | null;
            documentId: string | null;
            nDAId: string | null;
        };
        entry: {
            employee: {
                name: string;
                email: string | null;
                phone: string | null;
                department: string | null;
                position: string | null;
                address: string | null;
                hasVisitors: boolean;
                payrate: number | null;
                salary_type: import(".prisma/client").$Enums.SalaryType | null;
                baseSalary: number | null;
                accountNumber: string | null;
                id: string;
                createdAt: Date;
                updatedAt: Date | null;
            };
            visitType: {
                name: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
                isActive: boolean;
            };
            visitor: {
                name: string;
                email: string | null;
                details: string | null;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                countryOfOrigin: string | null;
                company: string | null;
                documentType: string | null;
                documentId: string | null;
                nDAId: string | null;
            };
        } & {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            endTime: Date | null;
            documentUrl1: string | null;
            documentUrl2: string | null;
            signatureImage: string | null;
            visitTypeId: string;
            ndaId: string;
            visitorId: string;
            visitDate: Date;
            printedLabel: boolean;
            printedLabelDate: Date | null;
        };
        token: string;
        userId: string;
    }>>;
    findAll(): Promise<ApiResponseDto<({
        entries: ({
            employee: {
                name: string;
                email: string | null;
                phone: string | null;
                department: string | null;
                position: string | null;
                address: string | null;
                hasVisitors: boolean;
                payrate: number | null;
                salary_type: import(".prisma/client").$Enums.SalaryType | null;
                baseSalary: number | null;
                accountNumber: string | null;
                id: string;
                createdAt: Date;
                updatedAt: Date | null;
            };
        } & {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            endTime: Date | null;
            documentUrl1: string | null;
            documentUrl2: string | null;
            signatureImage: string | null;
            visitTypeId: string;
            ndaId: string;
            visitorId: string;
            visitDate: Date;
            printedLabel: boolean;
            printedLabelDate: Date | null;
        })[];
    } & {
        name: string;
        email: string | null;
        details: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        countryOfOrigin: string | null;
        company: string | null;
        documentType: string | null;
        documentId: string | null;
        nDAId: string | null;
    })[]>>;
    getAllVisitorsEmployees(): Promise<ApiResponseDto<{
        name: string;
        email: string | null;
        phone: string | null;
        department: string | null;
        position: string | null;
        address: string | null;
        hasVisitors: boolean;
        payrate: number | null;
        salary_type: import(".prisma/client").$Enums.SalaryType | null;
        baseSalary: number | null;
        accountNumber: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date | null;
    }[]>>;
    getByName(email: string): Promise<ApiResponseDto<{
        name: string;
        email: string | null;
        details: string | null;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        countryOfOrigin: string | null;
        company: string | null;
        documentType: string | null;
        documentId: string | null;
        nDAId: string | null;
    }>>;
    update(id: string, updateVisitorDto: UpdateVisitorDto): Promise<ApiResponseDto<string>>;
    remove(id: string): Promise<ApiResponseDto<string>>;
    printLabel(id: string): Promise<ApiResponseDto<{
        entry: {
            employee: {
                name: string;
                email: string | null;
                phone: string | null;
                department: string | null;
                position: string | null;
                address: string | null;
                hasVisitors: boolean;
                payrate: number | null;
                salary_type: import(".prisma/client").$Enums.SalaryType | null;
                baseSalary: number | null;
                accountNumber: string | null;
                id: string;
                createdAt: Date;
                updatedAt: Date | null;
            };
            visitType: {
                name: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                description: string | null;
                isActive: boolean;
            };
            visitor: {
                name: string;
                email: string | null;
                details: string | null;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                countryOfOrigin: string | null;
                company: string | null;
                documentType: string | null;
                documentId: string | null;
                nDAId: string | null;
            };
        } & {
            details: string | null;
            employeeId: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            endTime: Date | null;
            documentUrl1: string | null;
            documentUrl2: string | null;
            signatureImage: string | null;
            visitTypeId: string;
            ndaId: string;
            visitorId: string;
            visitDate: Date;
            printedLabel: boolean;
            printedLabelDate: Date | null;
        };
        message: string;
        printedAt: Date;
    }>>;
}
