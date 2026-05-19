import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { UserService } from './user.service';
import { RegisterUserDto } from './dto/register-user.dto';

@Controller()
export class UserController {
  constructor(private readonly userService: UserService) { }

  @MessagePattern('user.register')
  register(dto: RegisterUserDto) {
    return this.userService.register(dto);
  }

  @MessagePattern('user.findAll')
  findAll() {
    return this.userService.findAll();
  }
}