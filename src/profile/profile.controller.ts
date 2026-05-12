import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { ProfileService } from './profile.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Controller()
export class ProfileController {
  constructor(private readonly profileService: ProfileService) { }

  @MessagePattern('profile.create')
  create(dto: CreateProfileDto) {
    return this.profileService.create(dto);
  }

  @MessagePattern('profile.findAll')
  findAll() {
    return this.profileService.findAll();
  }

  @MessagePattern('profile.findOne')
  findOne(id: number) {
    return this.profileService.findOne(id);
  }

  @MessagePattern('profile.update')
  update(data: { id: number; dto: UpdateProfileDto }) {
    return this.profileService.update(data.id, data.dto);
  }

  @MessagePattern('profile.remove')
  remove(id: number) {
    return this.profileService.remove(id);
  }
}