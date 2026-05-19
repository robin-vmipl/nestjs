import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { User } from './model/user.model';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { KafkaModule } from '../kafka/kafka.module';

@Module({
  imports: [
    SequelizeModule.forFeature([User]), KafkaModule

    // ClientsModule.register([
    //   {
    //     name: 'NOTIFICATION_SERVICE',
    //     transport: Transport.TCP,
    //     options: { host: '127.0.0.1', port: 4004 },
    //   },
    // ]),
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [SequelizeModule],
})
export class UserModule { }