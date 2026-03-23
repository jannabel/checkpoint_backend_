import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { JwtService } from './jwt.service';
import config from '../config/config';

const configData = config();

@Module({
  imports: [
    JwtModule.register({
      secret: configData.jwt.secret,
      signOptions: { 
        issuer: configData.jwt.issuer,
        audience: configData.jwt.audience
      },
    }),
  ],
  providers: [JwtService],
  exports: [JwtService],
})
export class JwtAuthModule {} 