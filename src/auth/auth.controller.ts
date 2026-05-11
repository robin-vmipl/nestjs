import { Body, Controller, Post, HttpStatus, Res } from '@nestjs/common';
import { Response } from 'express';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { PasswordStrengthDto } from './dto/password-strength.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('password-strength')
  checkPasswordStrength(@Body() dto: PasswordStrengthDto, @Res() res: Response) {
    const result = this.authService.checkPasswordStrength(dto.password);

    return res.status(HttpStatus.OK).json({
      success: true,
      message: 'Password strength checked successfully',
      data: result,
    });
  }
}
