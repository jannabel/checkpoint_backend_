import { TokenValidationService } from '../services/token-validation.service';
import { TokenValidationDto } from '../dto/token-validation.dto';
import { GenerateTokenDto } from '../dto/generate-token.dto';
import { ApiResponseDto } from '../dto/api-response.dto';
import { JwtService } from '../../jwt/jwt.service';
export declare class TokenValidationController {
    private readonly tokenValidationService;
    private readonly jwtService;
    constructor(tokenValidationService: TokenValidationService, jwtService: JwtService);
    validateToken(tokenValidationDto: TokenValidationDto): Promise<ApiResponseDto<any>>;
    verifyToken(tokenValidationDto: TokenValidationDto): Promise<ApiResponseDto<any>>;
    generateToken(generateTokenDto: GenerateTokenDto): Promise<ApiResponseDto<any>>;
}
