import { Module } from '@nestjs/common';

import { UsersModule } from './users/users.module';
import { OrdersModule } from './orders/orders.module';
import { ProfileModule } from './profile/profile.module';

@Module({
  imports: [UsersModule, OrdersModule, ProfileModule],
})
export class AppModule { }