import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService, UserType } from '../../jwt/jwt.service';

@Injectable()
export class TokenValidationService {
  constructor(
    private jwtService: JwtService,
  ) {}

  async validateToken(token: string) {
    try {
      const decoded = this.jwtService.verifyToken(token);
      return decoded.userType;
    } catch (error) {
      throw new UnauthorizedException('Invalid token');
    }
  }
}