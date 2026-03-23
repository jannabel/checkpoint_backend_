import { Controller, Post, Body, HttpCode } from '@nestjs/common';
import { TokenValidationService } from '../services/token-validation.service';
import { TokenValidationDto } from '../dto/token-validation.dto';
import { GenerateTokenDto } from '../dto/generate-token.dto';
import { ApiResponseDto } from '../dto/api-response.dto';
import { JwtService, UserType } from '../../jwt/jwt.service';


@Controller('token')
export class TokenValidationController {
  constructor(
    private readonly tokenValidationService: TokenValidationService,
    private readonly jwtService: JwtService,
  ) {}

  @Post('validate')
  @HttpCode(200)
  async validateToken(@Body() tokenValidationDto: TokenValidationDto) {
    const result = await this.tokenValidationService.validateToken(tokenValidationDto.token);
    return ApiResponseDto.success(result, 'Token validated successfully');
  }

  @Post('verify')
  @HttpCode(200)
  async verifyToken(@Body() tokenValidationDto: TokenValidationDto) {
    try {
      const decoded = this.jwtService.verifyToken(tokenValidationDto.token);
      return ApiResponseDto.success(decoded.userType, 'Token verified successfully');
    } catch (error) {
      return ApiResponseDto.error('Invalid or expired token', 401);
    }
  }

  @Post('generate')
  @HttpCode(200)
  async generateToken(@Body() generateTokenDto: GenerateTokenDto) {
    try {
      const token = this.jwtService.generateToken(generateTokenDto.userId, generateTokenDto.userType);
      return ApiResponseDto.success({ token }, 'Token generated successfully');
    } catch (error) {
      return ApiResponseDto.error('Failed to generate token', 500);
    }
  }
} 