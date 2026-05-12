import { IsInt, IsOptional, IsString, Length, Min } from 'class-validator';

export class CreateProfileDto {
  @IsString()
  @Length(3, 50)
  fullName!: string;

  @IsOptional()
  @IsString()
  @Length(10, 15)
  phone?: string;

  @IsInt()
  @Min(1)
  userId!: number;
}