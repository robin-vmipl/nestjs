import { Controller, OnModuleInit } from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { ClientKafka, MessagePattern } from '@nestjs/microservices';

import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller()
export class OrderController implements OnModuleInit {
  constructor(
    private readonly orderService: OrderService,

    @Inject('KAFKA_SERVICE')
    private readonly kafkaClient: ClientKafka,
  ) { }

  async onModuleInit() {
    await this.kafkaClient.connect();
  }

  @MessagePattern('order.create')
  create(dto: CreateOrderDto) {
    return this.orderService.createOrder(dto);
  }

  @MessagePattern('order.findAll')
  findAll() {
    return this.orderService.findAll();
  }

  @MessagePattern('order.findOne')
  findOne(id: number) {
    return this.orderService.findOne(id);
  }
}