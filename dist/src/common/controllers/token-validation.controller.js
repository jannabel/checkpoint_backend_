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
exports.TokenValidationController = void 0;
const common_1 = require("@nestjs/common");
const token_validation_service_1 = require("../services/token-validation.service");
const token_validation_dto_1 = require("../dto/token-validation.dto");
const generate_token_dto_1 = require("../dto/generate-token.dto");
const api_response_dto_1 = require("../dto/api-response.dto");
const jwt_service_1 = require("../../jwt/jwt.service");
let TokenValidationController = class TokenValidationController {
    tokenValidationService;
    jwtService;
    constructor(tokenValidationService, jwtService) {
        this.tokenValidationService = tokenValidationService;
        this.jwtService = jwtService;
    }
    async validateToken(tokenValidationDto) {
        const result = await this.tokenValidationService.validateToken(tokenValidationDto.token);
        return api_response_dto_1.ApiResponseDto.success(result, 'Token validated successfully');
    }
    async verifyToken(tokenValidationDto) {
        try {
            const decoded = this.jwtService.verifyToken(tokenValidationDto.token);
            return api_response_dto_1.ApiResponseDto.success(decoded.userType, 'Token verified successfully');
        }
        catch (error) {
            return api_response_dto_1.ApiResponseDto.error('Invalid or expired token', 401);
        }
    }
    async generateToken(generateTokenDto) {
        try {
            const token = this.jwtService.generateToken(generateTokenDto.userId, generateTokenDto.userType);
            return api_response_dto_1.ApiResponseDto.success({ token }, 'Token generated successfully');
        }
        catch (error) {
            return api_response_dto_1.ApiResponseDto.error('Failed to generate token', 500);
        }
    }
};
exports.TokenValidationController = TokenValidationController;
__decorate([
    (0, common_1.Post)('validate'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [token_validation_dto_1.TokenValidationDto]),
    __metadata("design:returntype", Promise)
], TokenValidationController.prototype, "validateToken", null);
__decorate([
    (0, common_1.Post)('verify'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [token_validation_dto_1.TokenValidationDto]),
    __metadata("design:returntype", Promise)
], TokenValidationController.prototype, "verifyToken", null);
__decorate([
    (0, common_1.Post)('generate'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [generate_token_dto_1.GenerateTokenDto]),
    __metadata("design:returntype", Promise)
], TokenValidationController.prototype, "generateToken", null);
exports.TokenValidationController = TokenValidationController = __decorate([
    (0, common_1.Controller)('token'),
    __metadata("design:paramtypes", [token_validation_service_1.TokenValidationService,
        jwt_service_1.JwtService])
], TokenValidationController);
//# sourceMappingURL=token-validation.controller.js.map