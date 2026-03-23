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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VisitorsController = void 0;
const common_1 = require("@nestjs/common");
const visitors_service_1 = require("./visitors.service");
const update_visitor_dto_1 = require("./dto/update-visitor.dto");
const create_visitor_dto_1 = require("./dto/create-visitor.dto");
const api_response_dto_1 = require("../common/dto/api-response.dto");
let VisitorsController = class VisitorsController {
    visitorsService;
    constructor(visitorsService) {
        this.visitorsService = visitorsService;
    }
    async create(createVisitorDto) {
        const result = await this.visitorsService.create(createVisitorDto);
        return api_response_dto_1.ApiResponseDto.success(result, 'Visit registered successfully', 201);
    }
    async findAll() {
        const visitors = await this.visitorsService.findAll();
        return api_response_dto_1.ApiResponseDto.success(visitors, 'Visitors retrieved successfully');
    }
    async getAllVisitorsEmployees() {
        const employees = await this.visitorsService.getAllVisitorsEmployee();
        return api_response_dto_1.ApiResponseDto.success(employees, 'Employees with visitors retrieved successfully');
    }
    async getByName(email) {
        const visitor = await this.visitorsService.getByEmail(email);
        if (!visitor) {
            throw new common_1.HttpException('Visitor not found', common_1.HttpStatus.NOT_FOUND);
        }
        return api_response_dto_1.ApiResponseDto.success(visitor, 'Visitor retrieved successfully');
    }
    async update(id, updateVisitorDto) {
        const result = await this.visitorsService.update(+id, updateVisitorDto);
        return api_response_dto_1.ApiResponseDto.success(result, 'Visitor updated successfully');
    }
    async remove(id) {
        const result = await this.visitorsService.remove(+id);
        return api_response_dto_1.ApiResponseDto.success(result, 'Visitor deleted successfully');
    }
    async printLabel(id) {
        const result = await this.visitorsService.printLabel(id);
        return api_response_dto_1.ApiResponseDto.success(result, result.message);
    }
};
exports.VisitorsController = VisitorsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_visitor_dto_1.RegisterVisitDto]),
    __metadata("design:returntype", Promise)
], VisitorsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(200),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VisitorsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('employees'),
    (0, common_1.HttpCode)(200),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], VisitorsController.prototype, "getAllVisitorsEmployees", null);
__decorate([
    (0, common_1.Get)(':email'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('email')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VisitorsController.prototype, "getByName", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_visitor_dto_1.UpdateVisitorDto]),
    __metadata("design:returntype", Promise)
], VisitorsController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VisitorsController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)(':id/print-label'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VisitorsController.prototype, "printLabel", null);
exports.VisitorsController = VisitorsController = __decorate([
    (0, common_1.Controller)('visitors'),
    __metadata("design:paramtypes", [visitors_service_1.VisitorsService])
], VisitorsController);
//# sourceMappingURL=visitors.controller.js.map