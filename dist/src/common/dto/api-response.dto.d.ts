export declare class ApiResponseDto<T = any> {
    success: boolean;
    message: string;
    data?: T;
    statusCode: number;
    timestamp: string;
    constructor(success: boolean, message: string, data?: T, statusCode?: number);
    static success<T>(data: T, message?: string, statusCode?: number): ApiResponseDto<T>;
    static error(message: string, statusCode?: number): ApiResponseDto;
}
