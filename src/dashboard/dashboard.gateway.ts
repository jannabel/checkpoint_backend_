import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayInit,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable, Logger } from '@nestjs/common';

export interface DashboardUpdatePayload {
  employeeId: string;
  employeeName: string;
  event: 'clock_in' | 'clock_out' | 'break_start' | 'break_end';
  timestamp: string;
  status: 'working' | 'not clocked in' | 'on break' | 'clocked out';
  clockIn?: string;
  clockOut?: string;
  breakStartTime?: string;
  breakEndTime?: string;
}

// Build allowed origins list (same as main.ts)
const allowedOrigins = [
  'https://visitors.rivero.website',
  'https://rivero.website',
  'https://rivero-frontend-development.up.railway.app',
  'https://rivero-track-development.up.railway.app',
  'https://employees.rivero.website',
  'http://localhost:3000',
  'http://localhost:62491',
];

// Add additional origins from environment variable
if (process.env.ADDITIONAL_CORS_ORIGINS) {
  const additionalOrigins = process.env.ADDITIONAL_CORS_ORIGINS.split(',');
  allowedOrigins.push(...additionalOrigins);
}

@Injectable()
@WebSocketGateway({
  namespace: '/dashboard',
  cors: {
    origin: process.env.DISABLE_CORS === 'true' ? true : allowedOrigins,
    credentials: true,
  },
})
export class DashboardGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server: Server;

  private logger = new Logger('DashboardGateway');

  afterInit(server: Server) {
    this.logger.log('Dashboard WebSocket Gateway initialized');
  }

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  /**
   * Emit a dashboard update event to all connected clients
   */
  emitDashboardUpdate(payload: DashboardUpdatePayload) {
    this.logger.log(`Emitting dashboard update: ${payload.event} for ${payload.employeeName}`);
    this.server.emit('dashboardUpdate', payload);
  }
}

