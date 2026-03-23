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
exports.NdaController = void 0;
const common_1 = require("@nestjs/common");
const nda_service_1 = require("./nda.service");
const create_nda_dto_1 = require("./dto/create-nda.dto");
const update_nda_dto_1 = require("./dto/update-nda.dto");
const create_visitor_dto_1 = require("src/visitors/dto/create-visitor.dto");
let NdaController = class NdaController {
    ndaService;
    constructor(ndaService) {
        this.ndaService = ndaService;
    }
    create(createNdaDto) {
        return this.ndaService.create(createNdaDto);
    }
    findAll() {
        return this.ndaService.findAll();
    }
    findActive() {
        return this.ndaService.findActive();
    }
    update(id, updateNdaDto) {
        return this.ndaService.update(+id, updateNdaDto);
    }
    remove(id) {
        return this.ndaService.remove(+id);
    }
    async getPdf(createVisitorDto, res) {
        console.log('Generating PDF for visitor:', createVisitorDto);
        try {
            const imagePaths = await this.ndaService.fillPdfFromUrl(createVisitorDto);
            const nda = await this.ndaService.findActive();
            console.log('PDF generated successfully, image paths:', imagePaths);
            res.setHeader('Content-Type', 'application/json');
            console.log('Returning response with NDA ID:', nda);
            console.log('Returning response with NDA ID:', nda?.id);
            res.json({
                success: true,
                message: 'PDF generated and converted to images successfully',
                data: {
                    ndaId: nda?.id,
                    imagePaths: imagePaths,
                    count: imagePaths.length
                }
            });
        }
        catch (error) {
            console.error('Error generating PDF:', error);
            res.status(500).json({
                success: false,
                message: 'Failed to generate PDF',
                error: error.message
            });
        }
    }
};
exports.NdaController = NdaController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_nda_dto_1.CreateNdaDto]),
    __metadata("design:returntype", void 0)
], NdaController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NdaController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('active'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], NdaController.prototype, "findActive", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_nda_dto_1.UpdateNdaDto]),
    __metadata("design:returntype", void 0)
], NdaController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], NdaController.prototype, "remove", null);
__decorate([
    (0, common_1.Post)('pdf'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_visitor_dto_1.VisitorDto, Object]),
    __metadata("design:returntype", Promise)
], NdaController.prototype, "getPdf", null);
exports.NdaController = NdaController = __decorate([
    (0, common_1.Controller)('nda'),
    __metadata("design:paramtypes", [nda_service_1.NdaService])
], NdaController);
//# sourceMappingURL=nda.controller.js.map