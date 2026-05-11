import { IsDateString } from 'class-validator';

export class CalculateAgeDto {
  @IsDateString({},{message: 'dateOfBirth must be a valid ISO 8601 date string'})
  dateOfBirth!: string;
}