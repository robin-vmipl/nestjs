import { Controller, Body, Res, Post, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { FinanceService } from './finance.service';
import { CalculateInterestDto } from './dto/interest.dto';

@Controller('finance')
export class FinanceController {
  constructor(private readonly financeService: FinanceService) { }

  @Post('interest')
  calculateInterest(@Body() dto: CalculateInterestDto, @Res() res: Response) {
    const result = this.financeService.calculateInterest(dto);

    let message = 'Interest calculated successfully';

    if (dto.annualRatePercent > 100) {
      message = 'Interest calculated successfully (Warning: Rate is above 100%)';
    }

    return res.status(HttpStatus.OK).json({
      success: true,
      message,
      data: result,
    });
  }
}
