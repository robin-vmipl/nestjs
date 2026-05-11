export class AgeDataDto {
  years!: number;
  months!: number;
  days!: number;
  totalDays!: number;
  nextBirthdayInDays!: number;
}

export class AgeResponseDto {
  success!: boolean;
  message!: string;
  data!: AgeDataDto;
}