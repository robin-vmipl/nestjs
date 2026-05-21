import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { InventoryModule } from './inventory/inventory.module';

import { Stock } from './inventory/model/stock.model';
import { Reservation } from './inventory/model/reservation.model';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '123@robin',
      database: 'nest_micro_inventory',
      models: [Stock, Reservation],
      autoLoadModels: true,
      synchronize: true,
    }),
    InventoryModule,
  ],
})
export class AppModule { }