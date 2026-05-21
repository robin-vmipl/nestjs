import { Body, Controller, Get, HttpStatus, Inject, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('users')
export class UsersController {
  constructor(
    @Inject('USER_SERVICE')
    private readonly userClient: ClientProxy,
  ) { }

  @Post('register')
  async register(
    @Body() body: { username: string; email: string; password: string },
  ) {
    const user = await firstValueFrom(
      this.userClient.send('user.register', body),
    );

    return {
      success: true,
      message: 'User registered successfully',
      data: user,
      statusCode: HttpStatus.CREATED,
    };
  }

  @Get()
  async findAll() {
    const users = await firstValueFrom(this.userClient.send('user.findAll', {}));

    return {
      success: true,
      message: 'Users fetched successfully',
      data: users,
      statusCode: HttpStatus.OK,
    };
  }
}