import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Inject,
  Param,
  Post,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject('ORDER_SERVICE')
    private readonly orderClient: ClientProxy,
  ) { }

  @Post()
  async create(@Body() body: any) {
    const order = await firstValueFrom(
      this.orderClient.send('order.create', body),
    );

    return {
      success: true,
      message: 'Order created successfully',
      data: order,
      statusCode: HttpStatus.CREATED,
    };
  }

  @Get()
  async findAll() {
    const orders = await firstValueFrom(
      this.orderClient.send('order.findAll', {}),
    );

    return {
      success: true,
      message: 'Orders fetched successfully',
      data: orders,
      statusCode: HttpStatus.OK,
    };
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const order = await firstValueFrom(
      this.orderClient.send('order.findOne', Number(id)),
    );

    return {
      success: true,
      message: 'Order fetched successfully',
      data: order,
      statusCode: HttpStatus.OK,
    };
  }
}