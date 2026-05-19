import { IsEmail, IsString, Length } from 'class-validator';

export class RegisterUserDto {
  @IsString()
  @Length(3, 20)
  username!: string;

  @IsEmail()
  email!: string;

  @IsString()
  @Length(6, 50)
  password!: string;
}