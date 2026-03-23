import { JwtService as NestJwtService } from '@nestjs/jwt';
export declare enum UserType {
    EMPLOYEE = 0,
    VISITOR = 1
}
export declare class JwtService {
    private jwtService;
    constructor(jwtService: NestJwtService);
    generateToken(userId: string, userType: UserType): string;
    verifyToken(token: string): any;
    validateToken(token: string): Promise<{
        userId: any;
        userType: string;
    } | undefined>;
}
