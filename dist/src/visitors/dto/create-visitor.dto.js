"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegisterVisitDto = exports.VisitorDto = void 0;
class VisitorDto {
    name;
    email;
    countryOfOrigin;
    company;
    employeeId;
    visitTypeId;
    ndaId;
    documentNumber;
    documentType;
}
exports.VisitorDto = VisitorDto;
class RegisterVisitDto extends VisitorDto {
    documentUrl1;
    documentUrl2;
    signatureImage;
}
exports.RegisterVisitDto = RegisterVisitDto;
//# sourceMappingURL=create-visitor.dto.js.map