"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const path_1 = require("path");
const cors = require("cors");
const allowedOrigins = [
    'https://visitors.rivero.website',
    'https://rivero.website',
    'https://rivero-track-development.up.railway.app',
    'https://employees.rivero.website',
];
if (process.env.ADDITIONAL_CORS_ORIGINS) {
    const additionalOrigins = process.env.ADDITIONAL_CORS_ORIGINS.split(',');
    allowedOrigins.push(...additionalOrigins);
    console.log('🔧 Added additional CORS origins:', additionalOrigins);
}
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    console.log('🚀 Starting server...');
    console.log('📋 Allowed CORS origins:', allowedOrigins);
    console.log('🌍 Environment:', process.env.NODE_ENV || 'development');
    app.use('/temp', cors({
        origin: allowedOrigins,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
        credentials: true,
    }));
    app.useStaticAssets((0, path_1.join)(__dirname, '..', 'tmp'), {
        prefix: '/temp/',
    });
    if (process.env.DISABLE_CORS === 'true') {
        console.log('⚠️ WARNING: CORS disabled for debugging!');
        app.enableCors({
            origin: true,
            credentials: true,
        });
    }
    else {
        app.enableCors({
            origin: (origin, callback) => {
                console.log('🌐 CORS Request from origin:', origin);
                if (!origin) {
                    console.log('✅ Allowing request without origin');
                    callback(null, true);
                    return;
                }
                if (allowedOrigins.includes(origin)) {
                    console.log('✅ Origin allowed:', origin);
                    callback(null, true);
                }
                else {
                    console.log('❌ Origin NOT allowed:', origin);
                    console.log('📋 Allowed origins:', allowedOrigins);
                    callback(new Error('CORS: Origin ${origin} not allowed'));
                }
            },
            methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
            allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With'],
            credentials: true,
            optionsSuccessStatus: 200,
        });
    }
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
//# sourceMappingURL=main.js.map