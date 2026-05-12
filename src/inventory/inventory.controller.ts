import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class InventoryController {
  private stock = [
    { name: 'iphone', quantity: 5 },
    { name: 'laptop', quantity: 10 },
  ];

  @MessagePattern('inventory.checkStock')
  checkStock(data: { name: string; quantity: number }) {
    console.log("INVENTORY CHECK REQUEST:", data);

    const item = this.stock.find((s) => s.name === data.name);

    if (!item) {
      return { available: false, message: 'Stock item not found' };
    }

    if (item.quantity < data.quantity) {
      return { available: false, message: 'Not enough stock available' };
    }

    return { available: true, message: 'Stock available' };
  }
}