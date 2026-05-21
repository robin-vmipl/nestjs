import { Module } from '@nestjs/common';

import { UsersModule } from './users/users.module';
import { ProfileModule } from './profile/profile.module';
import { OrdersModule } from './orders/orders.module';
import { InventoryModule } from './inventory/inventory.module';

@Module({
  imports: [UsersModule, ProfileModule, OrdersModule, InventoryModule],
})
export class AppModule { }