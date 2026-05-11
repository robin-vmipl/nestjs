import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { User } from './interfaces/user.interface';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  private users: User[] = [];
  private idCounter = 1;

  constructor(private readonly jwtService: JwtService) { }

  // Register method to create a new user
  async register(registerDto: RegisterDto) {
    const { username, password } = registerDto;

    const existingUser = this.users.find(user => user.username === username);
    if (existingUser) {
      throw new BadRequestException('Username already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser: User = {
      id: this.idCounter++,
      username,
      password: hashedPassword,
    };

    this.users.push(newUser);

    return {
      message: 'User registered successfully',
      user: {
        id: newUser.id,
        username: newUser.username,
      },
    };
  }

  // Login method to authenticate user and return JWT token
  async login(loginDto: LoginDto) {
    const { username, password } = loginDto;
    const user = this.users.find(user => user.username === username);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user.id, username: user.username };
    const token = this.jwtService.sign(payload);
    return {
      message: 'Login successful',
      access_token: token,
    };
  }

  // Implement password strength checking logic here
  checkPasswordStrength(password: string) {
    const hasMinLength = password.length >= 8;
    const hasBonusLength = password.length <= 12;

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[^A-Za-z0-9]/.test(password);
    const hasNoSpaces = !/\s/.test(password);

    let score = 0;

    if (hasMinLength) score += 1;
    if (hasUppercase) score += 1;
    if (hasNumber) score += 1;
    if (hasSpecialChar) score += 1;
    if (hasBonusLength) score += 1;

    let strength: 'WEAK' | 'MODERATE' | 'STRONG' = 'WEAK';

    if (score <= 1) strength = 'WEAK';
    else if (score <= 3) strength = 'MODERATE';
    else strength = 'STRONG';

    const suggestions: string[] = [];

    if (!hasMinLength) suggestions.push('Use at least 8 characters');
    if (!hasUppercase) suggestions.push('Add at least one uppercase letter');
    if (!hasLowercase) suggestions.push('Add at least one lowercase letter');
    if (!hasNumber) suggestions.push('Add at least one number');
    if (!hasSpecialChar) suggestions.push('Add at least one special character');
    if (!hasNoSpaces) suggestions.push('Remove spaces from password');
    if (!hasBonusLength) suggestions.push('Use at least 12 characters for stronger security');

    return {
      score,
      strength,
      checks: {
        hasMinLength,
        hasUppercase,
        hasLowercase,
        hasNumber,
        hasSpecialChar,
        hasNoSpaces,
      },
      suggestions: score >= 4 ? [] : suggestions,
    };
  }
}


