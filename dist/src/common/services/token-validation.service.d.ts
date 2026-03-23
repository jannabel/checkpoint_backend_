import { JwtService } from '../../jwt/jwt.service';
export declare class TokenValidationService {
    private jwtService;
    constructor(jwtService: JwtService);
    validateToken(token: string): Promise<any>;
}
