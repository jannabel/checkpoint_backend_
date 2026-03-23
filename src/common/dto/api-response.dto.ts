export class ApiResponseDto<T = any> {
  success: boolean;
  message: string;
  data?: T;
  statusCode: number;
  timestamp: string;

  constructor(success: boolean, message: string, data?: T, statusCode: number = 200) {
    this.success = success;
    this.message = message;
    this.data = data;
    this.statusCode = statusCode;
    this.timestamp = new Date().toISOString();
  }

  static success<T>(data: T, message: string = 'Operation successful', statusCode: number = 200): ApiResponseDto<T> {
    return new ApiResponseDto(true, message, data, statusCode);
  }

  static error(message: string, statusCode: number = 400): ApiResponseDto {
    return new ApiResponseDto(false, message, undefined, statusCode);
  }
} 