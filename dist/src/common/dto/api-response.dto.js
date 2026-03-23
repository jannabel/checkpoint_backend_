"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApiResponseDto = void 0;
class ApiResponseDto {
    success;
    message;
    data;
    statusCode;
    timestamp;
    constructor(success, message, data, statusCode = 200) {
        this.success = success;
        this.message = message;
        this.data = data;
        this.statusCode = statusCode;
        this.timestamp = new Date().toISOString();
    }
    static success(data, message = 'Operation successful', statusCode = 200) {
        return new ApiResponseDto(true, message, data, statusCode);
    }
    static error(message, statusCode = 400) {
        return new ApiResponseDto(false, message, undefined, statusCode);
    }
}
exports.ApiResponseDto = ApiResponseDto;
//# sourceMappingURL=api-response.dto.js.map