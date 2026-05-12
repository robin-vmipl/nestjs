import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { RpcException } from '@nestjs/microservices';

import { Profile } from './model/profile.model';
import { User } from '../user/model/user.model';

import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfileService {
  constructor(
    @InjectModel(Profile)
    private readonly profileModel: typeof Profile,

    @InjectModel(User)
    private readonly userModel: typeof User,
  ) { }

  async create(dto: CreateProfileDto) {
    const user = await this.userModel.findByPk(dto.userId);

    if (!user) {
      throw new RpcException('User not found');
    }

    const existing = await this.profileModel.findOne({
      where: { userId: dto.userId },
    });

    if (existing) {
      throw new RpcException('Profile already exists for this user');
    }

    return this.profileModel.create(dto);
  }

  async findAll() {
    return this.profileModel.findAll({ include: [User] });
  }

  async findOne(id: number) {
    const profile = await this.profileModel.findByPk(id, { include: [User] });

    if (!profile) {
      throw new RpcException('Profile not found');
    }

    return profile;
  }

  async update(id: number, dto: UpdateProfileDto) {
    const profile = await this.profileModel.findByPk(id);

    if (!profile) {
      throw new RpcException('Profile not found');
    }

    await profile.update(dto);

    return this.profileModel.findByPk(id, { include: [User] });
  }

  async remove(id: number) {
    const profile = await this.profileModel.findByPk(id);

    if (!profile) {
      throw new RpcException('Profile not found');
    }

    await profile.destroy();

    return { message: 'Profile deleted successfully' };
  }
}