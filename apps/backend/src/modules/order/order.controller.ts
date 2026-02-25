import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { OrderService } from './order.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('orders')
@UseGuards(AuthGuard('jwt'))
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  create(@Req() req: any, @Body() body: any) {
    return this.orderService.create(req.user.userId, body);
  }

  @Get()
  findAll(@Req() req: any) {
    return this.orderService.findAllByStudent(req.user.userId);
  }
}
