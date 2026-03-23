import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import config from '../config/config';

export enum UserType {
  EMPLOYEE = 0,
  VISITOR = 1
}

@Injectable()
export class JwtService {
  constructor(private jwtService: NestJwtService) {}

  

  generateToken(userId: string, userType: UserType): string {
    const payload = { 
      sub: userId,
      userType: userType
    };
    
    // Different expiration based on user type
    const signOptions: any = {};
    
    if (userType === UserType.VISITOR) {
      // Visitors: 24 hour expiration
      signOptions.expiresIn = '24h';
    }
    // Employees: No expiration (no expiresIn option)
    
    return this.jwtService.sign(payload, signOptions);
  }

  verifyToken(token: string): any {
    return this.jwtService.verify(token);
  }

  async validateToken(token: string) {
    try {
      const decoded = this.jwtService.verify(token);
      
      if (decoded.userType === UserType.VISITOR) {
        // Es un visitante
        return { userId: decoded.sub, userType: 'visitor' };
      } else if (decoded.userType === UserType.EMPLOYEE) {
        // Es un empleado
        return { userId: decoded.sub, userType: 'employee' };
      }
    } catch (error) {
      // Token inválido, expirado o manipulado
      throw new UnauthorizedException('Token inválido');
    }
  }
} 