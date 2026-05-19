import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ClientKafka, RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';

import { User } from './model/user.model';
import { RegisterUserDto } from './dto/register-user.dto';

@Injectable()
export class UserService implements OnModuleInit {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,

    @Inject('KAFKA_SERVICE')
    private readonly kafkaClient: ClientKafka,
  ) { }

  async onModuleInit() {
    await this.kafkaClient.connect();
  }

  async register(dto: RegisterUserDto) {
    const existing = await this.userModel.findOne({
      where: { email: dto.email },
    });

    if (existing) {
      throw new RpcException('User already exists with this email');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.userModel.create({
      username: dto.username,
      email: dto.email,
      password: hashedPassword,
    });

    this.kafkaClient.emit('user.welcome', {
      username: user.username,
      email: user.email,
    });

    return {
      message: 'User registered successfully',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
    };
  }

  async findAll() {
    return this.userModel.findAll();
  }
}