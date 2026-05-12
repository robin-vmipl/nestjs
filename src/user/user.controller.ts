import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UserService } from './user.service';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) { }

  @MessagePattern('user.register')
  register(data: { username: string; email: string; password: string }) {
    return this.userService.register(data);
  }

  @MessagePattern('user.findAll')
  findAll() {
    return this.userService.findAll();
  }
}