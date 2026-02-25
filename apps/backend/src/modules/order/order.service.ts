import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrderService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, data: any) {
    return this.prisma.order.create({
      data: {
        studentId: userId,
        vendorId: data.vendorId,
        totalAmount: data.totalAmount,
        items: {
          create: data.items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price
          }))
        }
      }
    });
  }

  async findAllByStudent(userId: string) {
    return this.prisma.order.findMany({
      where: { studentId: userId },
      include: { items: true }
    });
  }
}
