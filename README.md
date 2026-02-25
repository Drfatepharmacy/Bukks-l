# Bukks - PHARMCHEF 2026

Campus food ecosystem connecting farmers → vendors → students.

## Vision
Real-time logistics, supply intelligence, delivery optimization, dynamic health tips, and futuristic UI.

## Tech Stack
- **Frontend**: Next.js 14, Tailwind CSS, Framer Motion, Zustand
- **Backend**: NestJS, Prisma, PostgreSQL, Socket.io
- **Monorepo**: npm Workspaces
- **Infrastructure**: Docker

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Database**
   ```bash
   cd infrastructure/docker
   docker-compose up -d
   ```

3. **Backend Setup**
   ```bash
   cd apps/backend
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```

4. **Run Development Mode**
   ```bash
   npm run dev
   ```

## Features
- AES-256-GCM Encryption for sensitive fields
- Real-time Presence System (Status dots)
- Dynamic Health Tips & Scheduler
- Role-based Access Control (RBAC)
- Wallet & Ledger-based transactions
- Flexible Mock/Real service integration

## Environment Variables
Copy `.env.example` to `.env` and fill in the values.
