import { Injectable } from '@nestjs/common';
import { CalculateInterestDto } from '../finance/dto/interest.dto';

@Injectable()
export class FinanceService {
  calculateInterest(dto: CalculateInterestDto) {
    const { principal, annualRatePercent, tenureYears } = dto;

    if (tenureYears === 0) {
      return {
        principal,
        simpleInterest: 0,
        simpleInterestTotal: principal,
        compoundInterest: 0,
        compoundInterestTotal: principal,
        differenceCI_SI: 0,
      };
    }

    const rate = annualRatePercent / 100;

    const simpleInterest = principal * rate * tenureYears;
    const simpleInterestTotal = principal + simpleInterest;

    const compoundInterestTotal = principal * Math.pow(1 + rate, tenureYears);
    const compoundInterest = compoundInterestTotal - principal;

    const differenceCI_SI = compoundInterest - simpleInterest;

    return {
      principal,
      simpleInterest: Number(simpleInterest.toFixed(2)),
      simpleInterestTotal: Number(simpleInterestTotal.toFixed(2)),
      compoundInterest: Number(compoundInterest.toFixed(2)),
      compoundInterestTotal: Number(compoundInterestTotal.toFixed(2)),
      differenceCI_SI: Number(differenceCI_SI.toFixed(2)),
    };
  }
}