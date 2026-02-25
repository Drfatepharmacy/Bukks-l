import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class WalletService {
  constructor(private prisma: PrismaService) {}

  async getBalance(userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    return user?.walletBalance || 0;
  }

  async addTransaction(userId: string, amount: number, type: string) {
    return this.prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: { id: userId },
        data: { walletBalance: { increment: amount } }
      });
      return tx.transaction.create({
        data: { userId, amount, type, status: 'COMPLETED' }
      });
    });
  }
}
