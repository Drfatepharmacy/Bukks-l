import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { EncryptionUtil } from '../../shared/utils/encryption.util';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async findByEmail(email: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    if (user) {
      // Example of decrypting a sensitive field (not implemented in schema yet, but for future)
      // user.phoneNumber = EncryptionUtil.decrypt(user.phoneNumber);
    }
    return user;
  }

  async create(data: any) {
    // Example of encrypting sensitive fields before saving
    // if (data.phoneNumber) data.phoneNumber = EncryptionUtil.encrypt(data.phoneNumber);
    return this.prisma.user.create({ data });
  }
}
