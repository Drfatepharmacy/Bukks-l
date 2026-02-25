import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('password123', 10);

  // Users
  const student = await prisma.user.upsert({
    where: { email: 'student@bukks.edu' },
    update: {},
    create: {
      email: 'student@bukks.edu',
      name: 'John Student',
      password,
      role: 'STUDENT',
      walletBalance: 5000,
    },
  });

  const vendor = await prisma.user.upsert({
    where: { email: 'vendor@bukks.edu' },
    update: {},
    create: {
      email: 'vendor@bukks.edu',
      name: 'Campus Kitchen',
      password,
      role: 'VENDOR',
    },
  });

  const farmer = await prisma.user.upsert({
    where: { email: 'farmer@bukks.edu' },
    update: {},
    create: {
      email: 'farmer@bukks.edu',
      name: 'Green Acres',
      password,
      role: 'FARMER',
    },
  });

  // Health Tips
  await prisma.healthTip.createMany({
    data: [
      { category: 'hydration', tip: 'Drink at least 8 glasses of water daily.', active: true },
      { category: 'nutrition', tip: 'Eat more leafy greens for better energy.', active: true },
      { category: 'mental', tip: 'Take 10-minute breaks between study sessions.', active: true },
    ],
  });

  console.log('Seed data created successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
