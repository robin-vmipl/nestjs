import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { OrderService } from './order.service';

@Controller()
export class OrderController {
  constructor(private readonly orderService: OrderService) { }

  @MessagePattern('order.create')
  async create(data: { stockName: string; quantity: number }) {
    return this.orderService.createOrder(data);
  }
}