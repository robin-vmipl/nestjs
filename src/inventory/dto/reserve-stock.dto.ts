import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class ReserveStockDto {
  @IsInt()
  @Min(1)
  orderId!: number;

  @IsString()
  @IsNotEmpty()
  stockName!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsInt()
  @Min(1)
  userId!: number;
}