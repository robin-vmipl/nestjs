import { Inject, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import * as bcrypt from 'bcrypt';

import { User } from './model/user.model';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User)
    private readonly userModel: typeof User,

    @Inject('NOTIFICATION_SERVICE')
    private readonly notificationClient: ClientProxy,
  ) { }

  async register(data: { username: string; email: string; password: string }) {
    const existing = await this.userModel.findOne({
      where: { email: data.email },
    });

    if (existing) {
      throw new RpcException('User already exists with this email');
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.userModel.create({
      username: data.username,
      email: data.email,
      password: hashedPassword,
    });

    this.notificationClient.emit('user.welcome', {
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