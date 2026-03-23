"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    jwt: {
        secret: process.env.JWT_SECRET || 'your-super-secure-jwt-secret-key-change-this-in-production',
        issuer: 'checkpoint-backend',
        audience: 'checkpoint-frontend',
    },
    database: {
        url: process.env.DATABASE_URL,
    },
    server: {
        port: process.env.PORT || 3000,
        nodeEnv: process.env.NODE_ENV || 'development',
    },
    wallet: {
        passTypeIdentifier: process.env.PASS_TYPE_IDENTIFIER || 'pass.com.rivero',
        teamIdentifier: process.env.TEAM_IDENTIFIER || 'KQKP59ZQDG',
        webServiceUrl: process.env.WALLET_WEB_SERVICE_URL || 'https://employees.rivero.website',
        certificatesPath: process.env.CERTIFICATES_PATH || './src/certificates',
    },
    apn: {
        production: process.env.NODE_ENV === 'production',
        certPath: process.env.APN_CERT_PATH || './src/certificates/apn-cert.pem',
        keyPath: process.env.APN_KEY_PATH || './src/certificates/apn-key.pem',
    },
});
//# sourceMappingURL=config.js.map