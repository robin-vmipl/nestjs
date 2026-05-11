import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { Response } from 'express';
import { AgeService } from './age.service';
import { CalculateAgeDto } from './dto/calculate-age.dto';

@Controller('age')
export class AgeController {
  constructor(private readonly ageService: AgeService) { }

  @Post('calculate')
  calculate(@Body() dto: CalculateAgeDto, @Res() res: Response) {
    const result = this.ageService.calculateAge(dto.dateOfBirth);

    return res.status(HttpStatus.OK).json({
      success: true,
      message: 'Age calculated successfully',
      data: result,
    });
  }
}