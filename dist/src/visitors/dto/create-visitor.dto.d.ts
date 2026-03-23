export declare class VisitorDto {
    name: string;
    email?: string;
    countryOfOrigin?: string;
    company?: string;
    employeeId: string;
    visitTypeId: string;
    ndaId?: string;
    documentNumber?: string;
    documentType?: string;
}
export declare class RegisterVisitDto extends VisitorDto {
    documentUrl1?: string;
    documentUrl2?: string;
    signatureImage?: string;
}
