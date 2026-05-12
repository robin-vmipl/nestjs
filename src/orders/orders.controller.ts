import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('orders')
export class OrdersController {
  constructor(
    @Inject('ORDER_SERVICE') private readonly orderClient: ClientProxy,
  ) { }

  @Post()
  async createOrder(@Body() body: { stockName: string; quantity: number }) {
    try {
      const order = await firstValueFrom(
        this.orderClient.send('order.create', body),
      );

      return {
        success: true,
        message: 'Order created successfully',
        data: order,
      };
    } catch (error: any) {
      throw new HttpException(
        {
          success: false,
          message: error?.message || 'Order service error',
          data: null,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}