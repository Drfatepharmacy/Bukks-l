import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.product.findMany({ where: { active: true } });
  }

  async create(data: any) {
    return this.prisma.product.create({ data });
  }
}
