import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ClientKafka, RpcException } from '@nestjs/microservices';

import { Stock } from './model/stock.model';
import { Reservation } from './model/reservation.model';

import { CreateStockDto } from './dto/create-stock.dto';
import { ReserveStockDto } from './dto/reserve-stock.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel(Stock)
    private readonly stockModel: typeof Stock,

    @InjectModel(Reservation)
    private readonly reservationModel: typeof Reservation,

    @Inject('KAFKA_PRODUCER')
    private readonly kafkaClient: ClientKafka,
  ) { }

  async createStock(dto: CreateStockDto) {
    const existing = await this.stockModel.findOne({
      where: { stockName: dto.stockName },
    });

    if (existing) {
      throw new RpcException('Stock already exists with this name');
    }

    const stock = await this.stockModel.create({
      stockName: dto.stockName,
      quantity: dto.quantity,
    });

    return {
      message: 'Stock created successfully',
      stock,
    };
  }

  async reserveStock(dto: ReserveStockDto) {
    // Idempotency: if orderId already reserved, return same reservation
    const existingReservation = await this.reservationModel.findOne({
      where: { orderId: dto.orderId },
    });

    if (existingReservation) {
      return {
        message: 'Stock already reserved for this order',
        reservation: existingReservation,
      };
    }

    const stock = await this.stockModel.findOne({
      where: { stockName: dto.stockName },
    });

    if (!stock) {
      // emit failure event
      this.kafkaClient.emit('order.failed', {
        orderId: dto.orderId,
        userId: dto.userId,
        reason: `Stock not found: ${dto.stockName}`,
      });

      throw new RpcException(`Stock not found: ${dto.stockName}`);
    }

    if (stock.quantity < dto.quantity) {
      this.kafkaClient.emit('order.failed', {
        orderId: dto.orderId,
        userId: dto.userId,
        reason: `Not enough stock available for ${dto.stockName}`,
      });

      throw new RpcException(`Not enough stock available for ${dto.stockName}`);
    }

    // reduce stock
    stock.quantity = stock.quantity - dto.quantity;
    await stock.save();

    // create reservation
    const reservation = await this.reservationModel.create({
      orderId: dto.orderId,
      stockName: dto.stockName,
      quantity: dto.quantity,
      status: 'RESERVED',
    });

    // emit success event
    this.kafkaClient.emit('order.reserved', {
      orderId: dto.orderId,
      userId: dto.userId,
      stockName: dto.stockName,
      quantity: dto.quantity,
    });

    return {
      message: 'Stock reserved successfully',
      reservation,
    };
  }

  async findAllStocks() {
    return this.stockModel.findAll();
  }
}