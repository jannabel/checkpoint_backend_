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
exports.WalletController = void 0;
const common_1 = require("@nestjs/common");
const wallet_service_1 = require("./wallet.service");
let WalletController = class WalletController {
    walletService;
    constructor(walletService) {
        this.walletService = walletService;
    }
    async registerDevice(deviceLibraryIdentifier, passTypeIdentifier, serialNumber, authHeader, body) {
        console.log(`Registering device ${deviceLibraryIdentifier} for pass ${serialNumber}`);
        console.log('authHeader', authHeader);
        if (!authHeader || !authHeader.startsWith('ApplePass ')) {
            throw new common_1.HttpException('Invalidooooo', common_1.HttpStatus.UNAUTHORIZED);
        }
        const authToken = authHeader.substring(10);
        try {
            await this.walletService.registerDevice(deviceLibraryIdentifier, passTypeIdentifier, serialNumber, authToken, body.pushToken);
            return { status: 'registered' };
        }
        catch (error) {
            console.error('Error registering device:', error);
            if (error.message.includes('not found') || error.message.includes('unauthorized')) {
                throw new common_1.HttpException('Pass not found or unauthorized', common_1.HttpStatus.UNAUTHORIZED);
            }
            throw new common_1.HttpException('Internal server error', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async unregisterDevice(deviceLibraryIdentifier, passTypeIdentifier, serialNumber, authHeader) {
        console.log(`Unregistering device ${deviceLibraryIdentifier} for pass ${serialNumber}`);
        const authToken = authHeader ?? 'rivero123';
        try {
            await this.walletService.unregisterDevice(deviceLibraryIdentifier, passTypeIdentifier, serialNumber, authToken);
            return { status: 'unregistered' };
        }
        catch (error) {
            console.error('Error unregistering device:', error);
            if (error.message.includes('not found') || error.message.includes('unauthorized')) {
                throw new common_1.HttpException('Pass not found or unauthorized', common_1.HttpStatus.UNAUTHORIZED);
            }
            throw new common_1.HttpException('Internal server error', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getRegistrations(deviceLibraryIdentifier, passTypeIdentifier, passesUpdatedSince) {
        console.log(`Getting registrations for device ${deviceLibraryIdentifier}, passesUpdatedSince: ${passesUpdatedSince}`);
        try {
            const result = await this.walletService.getRegistrations(deviceLibraryIdentifier, passTypeIdentifier, passesUpdatedSince);
            if (!result || result.serialNumbers.length === 0) {
                throw new common_1.HttpException('No passes found', common_1.HttpStatus.NO_CONTENT);
            }
            return result;
        }
        catch (error) {
            console.error('Error getting registrations:', error);
            if (error.status === common_1.HttpStatus.NO_CONTENT) {
                throw error;
            }
            throw new common_1.HttpException('Internal server error', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getPass(passTypeIdentifier, serialNumber, authHeader, ifModifiedSince, res) {
        console.log(`Getting pass ${serialNumber}, If-Modified-Since: ${ifModifiedSince}`);
        if (!authHeader || !authHeader.startsWith('ApplePass ')) {
            throw new common_1.HttpException('Invalid authorization header', common_1.HttpStatus.UNAUTHORIZED);
        }
        const authToken = authHeader.substring(10);
        try {
            const result = await this.walletService.getPass(passTypeIdentifier, serialNumber, authToken, ifModifiedSince);
            if (!result) {
                throw new common_1.HttpException('Pass not modified', common_1.HttpStatus.NOT_MODIFIED);
            }
            res.set({
                'Content-Type': 'application/vnd.apple.pkpass',
                'Content-Length': result.passBuffer.length.toString(),
                'Last-Modified': result.lastModified.toUTCString(),
            });
            res.send(result.passBuffer);
        }
        catch (error) {
            console.error('Error getting pass:', error);
            if (error.status === common_1.HttpStatus.NOT_MODIFIED) {
                res.status(common_1.HttpStatus.NOT_MODIFIED).send();
                return;
            }
            if (error.message.includes('not found') || error.message.includes('unauthorized')) {
                throw new common_1.HttpException('Pass not found or unauthorized', common_1.HttpStatus.UNAUTHORIZED);
            }
            throw new common_1.HttpException('Internal server error', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async logMessage(body) {
        console.log('Wallet logs received:', body.logs);
        try {
            await this.walletService.logMessage(body.logs);
            return { status: 'logged' };
        }
        catch (error) {
            console.error('Error logging wallet messages:', error);
            throw new common_1.HttpException('Internal server error', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async testApn() {
        try {
            const apnReady = await this.walletService.testApnConnection();
            return {
                status: apnReady ? 'ready' : 'not_configured',
                message: apnReady
                    ? 'APN service is ready and certificates are valid'
                    : 'APN service is not configured or certificates are missing',
            };
        }
        catch (error) {
            console.error('Error testing APN connection:', error);
            throw new common_1.HttpException('Internal server error', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async getWalletStats() {
        try {
            const stats = await this.walletService.getWalletStats();
            return {
                status: 'success',
                data: stats,
            };
        }
        catch (error) {
            console.error('Error getting wallet statistics:', error);
            throw new common_1.HttpException('Internal server error', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    async updateAllPasses() {
        try {
            await this.walletService.updateAllPasses();
            return {
                status: 'success',
                message: 'Triggered pass updates for all registered employees',
            };
        }
        catch (error) {
            console.error('Error updating all passes:', error);
            throw new common_1.HttpException('Internal server error', common_1.HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
};
exports.WalletController = WalletController;
__decorate([
    (0, common_1.Post)('devices/:deviceLibraryIdentifier/registrations/:passTypeIdentifier/:serialNumber'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Param)('deviceLibraryIdentifier')),
    __param(1, (0, common_1.Param)('passTypeIdentifier')),
    __param(2, (0, common_1.Param)('serialNumber')),
    __param(3, (0, common_1.Headers)('Authorization')),
    __param(4, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "registerDevice", null);
__decorate([
    (0, common_1.Delete)('devices/:deviceLibraryIdentifier/registrations/:passTypeIdentifier/:serialNumber'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('deviceLibraryIdentifier')),
    __param(1, (0, common_1.Param)('passTypeIdentifier')),
    __param(2, (0, common_1.Param)('serialNumber')),
    __param(3, (0, common_1.Headers)('Authorization')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "unregisterDevice", null);
__decorate([
    (0, common_1.Get)('devices/:deviceLibraryIdentifier/registrations/:passTypeIdentifier'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('deviceLibraryIdentifier')),
    __param(1, (0, common_1.Param)('passTypeIdentifier')),
    __param(2, (0, common_1.Query)('passesUpdatedSince')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "getRegistrations", null);
__decorate([
    (0, common_1.Get)('passes/:passTypeIdentifier/:serialNumber'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('passTypeIdentifier')),
    __param(1, (0, common_1.Param)('serialNumber')),
    __param(2, (0, common_1.Headers)('Authorization')),
    __param(3, (0, common_1.Headers)('If-Modified-Since')),
    __param(4, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "getPass", null);
__decorate([
    (0, common_1.Post)('log'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "logMessage", null);
__decorate([
    (0, common_1.Get)('test-apn'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "testApn", null);
__decorate([
    (0, common_1.Get)('stats'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "getWalletStats", null);
__decorate([
    (0, common_1.Post)('update-all'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], WalletController.prototype, "updateAllPasses", null);
exports.WalletController = WalletController = __decorate([
    (0, common_1.Controller)('passes/v1/v1'),
    __metadata("design:paramtypes", [wallet_service_1.WalletService])
], WalletController);
//# sourceMappingURL=wallet.controller.js.map