import { IsNumber, Min } from 'class-validator';

export class CalculateInterestDto {
  @IsNumber({}, { message: 'principal must be a number' })
  @Min(0, { message: 'principal can not be a negative' })
  principal!: number;

  @IsNumber({}, { message: 'annualRatePercent must be a number' })
  @Min(0, { message: 'annualRatePercent can not be a negative' })
  annualRatePercent!: number;

  @IsNumber({}, { message: 'tenureYears must be a number' })
  @Min(0, { message: 'tenureYears can not be a negative' })
  tenureYears!: number;
}