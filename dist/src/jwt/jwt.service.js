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
exports.JwtService = exports.UserType = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
var UserType;
(function (UserType) {
    UserType[UserType["EMPLOYEE"] = 0] = "EMPLOYEE";
    UserType[UserType["VISITOR"] = 1] = "VISITOR";
})(UserType || (exports.UserType = UserType = {}));
let JwtService = class JwtService {
    jwtService;
    constructor(jwtService) {
        this.jwtService = jwtService;
    }
    generateToken(userId, userType) {
        const payload = {
            sub: userId,
            userType: userType
        };
        const signOptions = {};
        if (userType === UserType.VISITOR) {
            signOptions.expiresIn = '24h';
        }
        return this.jwtService.sign(payload, signOptions);
    }
    verifyToken(token) {
        return this.jwtService.verify(token);
    }
    async validateToken(token) {
        try {
            const decoded = this.jwtService.verify(token);
            if (decoded.userType === UserType.VISITOR) {
                return { userId: decoded.sub, userType: 'visitor' };
            }
            else if (decoded.userType === UserType.EMPLOYEE) {
                return { userId: decoded.sub, userType: 'employee' };
            }
        }
        catch (error) {
            throw new common_1.UnauthorizedException('Token inválido');
        }
    }
};
exports.JwtService = JwtService;
exports.JwtService = JwtService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [jwt_1.JwtService])
], JwtService);
//# sourceMappingURL=jwt.service.js.map