import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Inject,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

@Controller('profiles')
export class ProfileController {
  constructor(
    @Inject('USER_SERVICE')
    private readonly userClient: ClientProxy,
  ) { }

  @Post()
  async create(@Body() body: any) {
    const profile = await firstValueFrom(
      this.userClient.send('profile.create', body),
    );

    return {
      success: true,
      message: 'Profile created successfully',
      data: profile,
      statusCode: HttpStatus.CREATED,
    };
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
  async findOne(@Param('id') id: string) {
    const profile = await firstValueFrom(
      this.userClient.send('profile.findOne', Number(id)),
    );

    return {
      success: true,
      message: 'Profile fetched successfully',
      data: profile,
      statusCode: HttpStatus.OK,
    };
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    const profile = await firstValueFrom(
      this.userClient.send('profile.update', { id: Number(id), ...body }),
    );

    return {
      success: true,
      message: 'Profile updated successfully',
      data: profile,
      statusCode: HttpStatus.OK,
    };
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const result = await firstValueFrom(
      this.userClient.send('profile.remove', Number(id)),
    );

    return {
      success: true,
      message: 'Profile deleted successfully',
      data: result,
      statusCode: HttpStatus.OK,
    };
  }
}