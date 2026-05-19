import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('users')
export class UsersController {
  constructor(
    @Inject('USER_SERVICE') private readonly userClient: ClientProxy,
  ) { }

  @Post('register')
  async register(@Body() body: any) {
    try {
      const user = await firstValueFrom(
        this.userClient.send('user.register', body),
      );

      return {
        success: true,
        message: 'User registered successfully',
        data: user,
      };
    } catch (error: any) {
      // extract microservice error message
      const msg =
        error?.message ||
        error?.response?.message ||
        error?.error ||
        'Internal server error';

      throw new HttpException(
        {
          success: false,
          message: msg,
          data: null,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}