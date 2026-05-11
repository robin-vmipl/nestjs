//Request → Middleware → Guard → Pipe → Controller → Service → Interceptor → Response

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';

import { CatsService } from './cats.service';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';

import type { Cat } from './interfaces/cat.interface';
// import { ApiKeyGuard } from '../auth/api-key.guard';
import { LoggingInterceptor } from '../common/interceptors/logging.interceptor';
import { TransformInterceptor } from '../common/interceptors/transform.interceptor';

import { JwtAuthGuard } from '../auth/jwt-guard';

@Controller('cats')
@UseGuards(JwtAuthGuard)
@UseInterceptors(LoggingInterceptor, TransformInterceptor)
export class CatsController {
  constructor(private readonly catsService: CatsService) {}

  // POST /cats
  @Post()
  create(@Body() createCatDto: CreateCatDto): Cat {
    return this.catsService.create(createCatDto);
  }

  // GET /cats
  @Get()
  findAll(): Cat[] {
    return this.catsService.findAll();
  }

  // GET /cats/:id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Cat {
    return this.catsService.findOne(id);
  }

  // PATCH /cats/:id
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCatDto: UpdateCatDto,
  ): Cat {
    return this.catsService.update(id, updateCatDto);
  }

  // DELETE /cats/:id
  @Delete(':id')
 remove(@Param('id', ParseIntPipe) id: number): { message: string } {
    return this.catsService.remove(id);
  }
}