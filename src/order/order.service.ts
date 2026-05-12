import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class OrderService {
  private orders: any[] = [];
  private idCounter = 1;

  constructor(
    @Inject('INVENTORY_SERVICE') private readonly inventoryClient: ClientProxy,
  ) { }

  async createOrder(data: { stockName: string; quantity: number }) {
    console.log('ORDER REQUEST RECEIVED:', data);

    const stockCheck = await firstValueFrom(
      this.inventoryClient.send('inventory.checkStock', {
        name: data.stockName,
        quantity: data.quantity,
      }),
    );

    console.log('STOCK CHECK RESPONSE:', stockCheck);

    if (!stockCheck.available) {
      throw new RpcException(stockCheck.message); // ✅ correct
    }

    const order = {
      id: this.idCounter++,
      stockName: data.stockName,
      quantity: data.quantity,
      status: 'CONFIRMED',
    };

    this.orders.push(order);

    return order;
  }
}