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
exports.VisitTypeController = void 0;
const common_1 = require("@nestjs/common");
const visit_type_service_1 = require("./visit-type.service");
const create_visit_type_dto_1 = require("./dto/create-visit-type.dto");
const update_visit_type_dto_1 = require("./dto/update-visit-type.dto");
let VisitTypeController = class VisitTypeController {
    visitTypeService;
    constructor(visitTypeService) {
        this.visitTypeService = visitTypeService;
    }
    create(createVisitTypeDto) {
        return this.visitTypeService.create(createVisitTypeDto);
    }
    findAll() {
        return this.visitTypeService.findAll();
    }
    findOne(id) {
        return this.visitTypeService.findOne(id);
    }
    update(id, updateVisitTypeDto) {
        return this.visitTypeService.update(id, updateVisitTypeDto);
    }
    EE;
    remove(id) {
        return this.visitTypeService.remove(id);
    }
};
exports.VisitTypeController = VisitTypeController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_visit_type_dto_1.CreateVisitTypeDto]),
    __metadata("design:returntype", void 0)
], VisitTypeController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], VisitTypeController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VisitTypeController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_visit_type_dto_1.UpdateVisitTypeDto]),
    __metadata("design:returntype", void 0)
], VisitTypeController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], VisitTypeController.prototype, "remove", null);
exports.VisitTypeController = VisitTypeController = __decorate([
    (0, common_1.Controller)('visit-type'),
    __metadata("design:paramtypes", [visit_type_service_1.VisitTypeService])
], VisitTypeController);
//# sourceMappingURL=visit-type.controller.js.map