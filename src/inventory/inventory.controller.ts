import { Body, Controller, Get, HttpStatus, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('inventory')
export class InventoryController {
  constructor(
    @Inject('INVENTORY_SERVICE')
    private readonly inventoryClient: ClientProxy,
  ) { }

  @Post('stocks')
  async createStock(@Body() body: { stockName: string; quantity: number }) {
    const stock = await firstValueFrom(
      this.inventoryClient.send('inventory.createStock', body),
    );

    return {
      success: true,
      message: 'Stock created successfully',
      data: stock,
      statusCode: HttpStatus.CREATED,
    };
  }

  @Get('stocks')
  async findAllStocks() {
    const stocks = await firstValueFrom(
      this.inventoryClient.send('inventory.findAllStocks', {}),
    );

    return {
      success: true,
      message: 'Stocks fetched successfully',
      data: stocks,
      statusCode: HttpStatus.OK,
    };
  }
}