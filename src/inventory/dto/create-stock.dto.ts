import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateStockDto {
  @IsString()
  @IsNotEmpty()
  stockName!: string;

  @IsInt()
  @Min(0)
  quantity!: number;
}