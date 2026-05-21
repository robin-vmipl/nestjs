import { Controller, OnModuleInit } from '@nestjs/common';
import { ClientKafka, MessagePattern } from '@nestjs/microservices';
import { Inject } from '@nestjs/common';

import { InventoryService } from './inventory.service';
import { CreateStockDto } from './dto/create-stock.dto';
import { ReserveStockDto } from './dto/reserve-stock.dto';

@Controller()
export class InventoryController implements OnModuleInit {
  constructor(
    private readonly inventoryService: InventoryService,

    @Inject('KAFKA_PRODUCER')
    private readonly kafkaClient: ClientKafka,
  ) { }

  async onModuleInit() {
    await this.kafkaClient.connect();
  }

  @MessagePattern('inventory.createStock')
  createStock(dto: CreateStockDto) {
    return this.inventoryService.createStock(dto);
  }

  @MessagePattern('inventory.reserveStock')
  reserveStock(dto: ReserveStockDto) {
    return this.inventoryService.reserveStock(dto);
  }

  @MessagePattern('inventory.findAllStocks')
  findAllStocks() {
    return this.inventoryService.findAllStocks();
  }
}