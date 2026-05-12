import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('profiles')
export class ProfileController {
  constructor(
    @Inject('USER_SERVICE') private readonly userClient: ClientProxy,
  ) { }

  @Post()
  async create(@Body() body: any) {
    try {
      const profile = await firstValueFrom(
        this.userClient.send('profile.create', body),
      );

      return {
        success: true,
        message: 'Profile created successfully',
        data: profile,
        statusCode: HttpStatus.CREATED,
      };
    } catch (error: any) {
      throw new HttpException(
        {
          success: false,
          message: error?.message || 'Profile creation failed',
          data: null,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Get()
  async findAll() {
    const profiles = await firstValueFrom(
      this.userClient.send('profile.findAll', {}),
    );

    return {
      success: true,
      message: 'Profiles fetched successfully',
      data: profiles,
      statusCode: HttpStatus.OK,
    };
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    try {
      const profile = await firstValueFrom(
        this.userClient.send('profile.findOne', id),
      );

      return {
        success: true,
        message: 'Profile fetched successfully',
        data: profile,
        statusCode: HttpStatus.OK,
      };
    } catch (error: any) {
      throw new HttpException(
        {
          success: false,
          message: error?.message || 'Profile not found',
          data: null,
        },
        HttpStatus.NOT_FOUND,
      );
    }
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: any,
  ) {
    try {
      const profile = await firstValueFrom(
        this.userClient.send('profile.update', { id, dto }),
      );

      return {
        success: true,
        message: 'Profile updated successfully',
        data: profile,
        statusCode: HttpStatus.OK,
      };
    } catch (error: any) {
      throw new HttpException(
        {
          success: false,
          message: error?.message || 'Profile update failed',
          data: null,
        },
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    try {
      const result = await firstValueFrom(
        this.userClient.send('profile.remove', id),
      );

      return {
        success: true,
        message: 'Profile deleted successfully',
        data: result,
        statusCode: HttpStatus.OK,
      };
    } catch (error: any) {
      throw new HttpException(
        {
          success: false,
          message: error?.message || 'Profile delete failed',
          data: null,
        },
        HttpStatus.NOT_FOUND,
      );
    }
  }
}