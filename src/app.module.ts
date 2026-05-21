import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';

import { OrderModule } from './order/order.module';
import { Order } from './order/model/order.model';

@Module({
  imports: [
    SequelizeModule.forRoot({
      dialect: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '123@robin',
      database: 'nest_micro_order',
      models: [Order],
      autoLoadModels: true,
      synchronize: true,
    }),
    OrderModule,
  ],
})
export class AppModule { }