import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import * as cors from 'cors';
import { json, urlencoded } from 'express';


const allowedOrigins = [
  'https://visitors.rivero.website',
  'https://rivero.website',
  'https://rivero-frontend-development.up.railway.app',
  'https://rivero-track-development.up.railway.app',
  'https://employees.rivero.website',
  'http://localhost:3000',
  'http://localhost:62491',
  // 'https://922efd1b3fdd.ngrok-free.app',
];

// Agregar orígenes adicionales desde =variables de entorno
if (process.env.ADDITIONAL_CORS_ORIGINS) {
  const additionalOrigins = process.env.ADDITIONAL_CORS_ORIGINS.split(',');
  allowedOrigins.push(...additionalOrigins);
  console.log('🔧 Added additional CORS origins:', additionalOrigins);
}

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  // Increase body size limit for image uploads (base64 encoded images can be large)
  // Default is 100kb, increasing to 50MB to handle face recognition images
  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ extended: true, limit: '50mb' }));
  
  console.log('🚀 Starting server...');
  console.log('📋 Allowed CORS origins:', allowedOrigins);
  console.log('🌍 Environment:', process.env.NODE_ENV || 'development');
  console.log('📦 Body size limit: 50MB (for image uploads)');
// Antes de `useStaticAssets`
app.use('/temp', cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  credentials: true,
}));
  app.useStaticAssets(join(__dirname, '..', 'tmp'), {
    prefix: '/temp/',
  });
  
  // Configuración CORS más robusta
  if (process.env.DISABLE_CORS === 'true') {
    console.log('⚠️ WARNING: CORS disabled for debugging!');
    app.enableCors({
      origin: true,
      credentials: true,
    });
  } else {
    app.enableCors({
      origin: (origin, callback) => {
        console.log('🌐 CORS Request from origin:', origin);
        
        // Permitir peticiones sin origin (postman, mobile apps, etc.)
        if (!origin) {
          console.log('✅ Allowing request without origin');
          callback(null, true);
          return;
        }
        
        // Verificar si el origin está en la lista permitida
        if (allowedOrigins.includes(origin)) {
          console.log('✅ Origin allowed:', origin);
          callback(null, true);
        } else {
          console.log('❌ Origin NOT allowed:', origin);
          console.log('📋 Allowed origins:', allowedOrigins);
          callback(new Error('CORS: Origin ${origin} not allowed'));
        }
      },
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
      allowedHeaders: ['Content-Type', 'Authorization', 'Accept', 'Origin', 'X-Requested-With'],
      credentials: true,
      optionsSuccessStatus: 200, // Para soporte de browsers antiguos
    });
  }
  
  await app.listen(process.env.PORT ?? 3002);
}

bootstrap();