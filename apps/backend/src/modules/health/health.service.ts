import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class HealthService {
  private readonly logger = new Logger(HealthService.name);

  constructor(private prisma: PrismaService) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async handleDailyHealthTips() {
    this.logger.log('Rotating health tips for students...');
    // Logic to update/select active health tips
  }

  @Cron(CronExpression.EVERY_HOUR)
  async sendReminders() {
    const now = new Date();
    const currentTime = `${now.getHours()}:00`; // Simplified

    const reminders = await this.prisma.studentReminder.findMany({
      where: { reminderTime: currentTime, active: true },
      include: { student: true, healthTip: true }
    });

    for (const reminder of reminders) {
      this.logger.log(`Sending health tip reminder to ${reminder.student.email}: ${reminder.healthTip?.tip}`);
      await this.prisma.studentReminder.update({
        where: { id: reminder.id },
        data: { lastSent: new Date() }
      });
    }
  }

  async getDailyTip() {
    return this.prisma.healthTip.findFirst({
      where: { active: true },
      orderBy: { createdAt: 'desc' }
    });
  }
}
