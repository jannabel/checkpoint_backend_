import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { ApiResponseDto } from '../dto/api-response.dto';

@Injectable()
export class HttpExceptionInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map(data => {
        // If it's already an ApiResponseDto, return it as is
        if (data && typeof data === 'object' && 'success' in data) {
          return data;
        }
        
        // If not, wrap in ApiResponseDto
        return ApiResponseDto.success(data, 'Operation successful');
      }),
      catchError(error => {
        let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Internal server error';

        if (error instanceof HttpException) {
          statusCode = error.getStatus();
          message = error.message;
        } else if (error.code === 'P2002') {
          statusCode = HttpStatus.CONFLICT;
          message = 'Duplicate record';
        } else if (error.code === 'P2025') {
          statusCode = HttpStatus.NOT_FOUND;
          message = 'Record not found';
        } else if (error.name === 'PrismaClientKnownRequestError') {
          statusCode = HttpStatus.BAD_REQUEST;
          message = 'Database request error';
        }

        const errorResponse = ApiResponseDto.error(message, statusCode);
        return throwError(() => new HttpException(errorResponse, statusCode));
      }),
    );
  }
} 