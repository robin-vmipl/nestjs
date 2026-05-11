import { IsString, Length } from 'class-validator';

export class PasswordStrengthDto {
  @IsString({ message: 'password must be a string' })
  @Length(1, 128, {
    message: 'password length must be between 1 and 128 characters',
  })
  password!: string;
}