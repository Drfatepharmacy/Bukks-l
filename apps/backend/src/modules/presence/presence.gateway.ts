import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PrismaService } from '../prisma/prisma.service';

@WebSocketGateway({ cors: true })
export class PresenceGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;

  constructor(private prisma: PrismaService) {}

  async handleConnection(client: Socket) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      await this.updateStatus(userId, 'online');
      this.server.emit('statusChanged', { userId, status: 'online' });
    }
  }

  async handleDisconnect(client: Socket) {
    const userId = client.handshake.query.userId as string;
    if (userId) {
      await this.updateStatus(userId, 'offline');
      this.server.emit('statusChanged', { userId, status: 'offline' });
    }
  }

  @SubscribeMessage('heartbeat')
  async handleHeartbeat(client: Socket, payload: { userId: string }) {
    await this.updateStatus(payload.userId, 'online');
  }

  private async updateStatus(userId: string, status: string) {
    await this.prisma.presenceStatus.upsert({
      where: { userId },
      update: { status, lastSeen: new Date() },
      create: { userId, status, lastSeen: new Date() },
    });
  }
}
