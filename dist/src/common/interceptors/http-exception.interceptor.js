"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpExceptionInterceptor = void 0;
const common_1 = require("@nestjs/common");
const rxjs_1 = require("rxjs");
const operators_1 = require("rxjs/operators");
const api_response_dto_1 = require("../dto/api-response.dto");
let HttpExceptionInterceptor = class HttpExceptionInterceptor {
    intercept(context, next) {
        return next.handle().pipe((0, operators_1.map)(data => {
            if (data && typeof data === 'object' && 'success' in data) {
                return data;
            }
            return api_response_dto_1.ApiResponseDto.success(data, 'Operation successful');
        }), (0, operators_1.catchError)(error => {
            let statusCode = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
            let message = 'Internal server error';
            if (error instanceof common_1.HttpException) {
                statusCode = error.getStatus();
                message = error.message;
            }
            else if (error.code === 'P2002') {
                statusCode = common_1.HttpStatus.CONFLICT;
                message = 'Duplicate record';
            }
            else if (error.code === 'P2025') {
                statusCode = common_1.HttpStatus.NOT_FOUND;
                message = 'Record not found';
            }
            else if (error.name === 'PrismaClientKnownRequestError') {
                statusCode = common_1.HttpStatus.BAD_REQUEST;
                message = 'Database request error';
            }
            const errorResponse = api_response_dto_1.ApiResponseDto.error(message, statusCode);
            return (0, rxjs_1.throwError)(() => new common_1.HttpException(errorResponse, statusCode));
        }));
    }
};
exports.HttpExceptionInterceptor = HttpExceptionInterceptor;
exports.HttpExceptionInterceptor = HttpExceptionInterceptor = __decorate([
    (0, common_1.Injectable)()
], HttpExceptionInterceptor);
//# sourceMappingURL=http-exception.interceptor.js.map