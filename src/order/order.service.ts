import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ClientKafka, ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import { Order } from './model/order.model';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order)
    private readonly orderModel: typeof Order,

    @Inject('INVENTORY_SERVICE')
    private readonly inventoryClient: ClientProxy,

    @Inject('KAFKA_SERVICE')
    private readonly kafkaClient: ClientKafka,
  ) { }

  async createOrder(dto: CreateOrderDto) {
    // Step 1: Create order in DB as PENDING
    const order = await this.orderModel.create({
      userId: dto.userId,
      stockName: dto.stockName,
      quantity: dto.quantity,
      status: 'PENDING',
      failureReason: null,
    });

    // Step 2: Reserve stock synchronously (TCP)
    try {
      await firstValueFrom(
        this.inventoryClient.send('inventory.reserveStock', {
          orderId: order.id,
          userId: dto.userId,
          stockName: dto.stockName,
          quantity: dto.quantity,
        }),
      );
    } catch (err: any) {
      // Step 3: update order as FAILED
      await order.update({
        status: 'FAILED',
        failureReason: err?.message || 'Inventory reservation failed',
      });

      throw new RpcException(err?.message || 'Inventory reservation failed');
    }

    // Step 4: update order as CONFIRMED
    await order.update({
      status: 'CONFIRMED',
    });

    // Step 5: Emit Kafka event (async)
    this.kafkaClient.emit('order.created', {
      orderId: order.id,
      userId: order.userId,
      stockName: order.stockName,
      quantity: order.quantity,
      status: order.status,
    });

    return {
      message: 'Order created successfully',
      order,
    };
  }

  async findAll() {
    return this.orderModel.findAll();
  }

  async findOne(id: number) {
    const order = await this.orderModel.findByPk(id);

    if (!order) {
      throw new RpcException('Order not found');
    }

    return order;
  }
}