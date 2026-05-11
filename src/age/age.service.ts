import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class AgeService {
  calculateAge(dateOfBirth: string) {
    const dob = new Date(dateOfBirth);
    const today = new Date();

    dob.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (dob > today) {
      throw new BadRequestException('dateOfBirth cannot be in the future');
    }

    const diffMs = today.getTime() - dob.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
      months--;
      const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      days += previousMonth.getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
    let nextBirthday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());

    if (nextBirthday < today) {
      nextBirthday = new Date(today.getFullYear() + 1, dob.getMonth(), dob.getDate());
    }

    const nextBirthdayInDays = Math.ceil(
      (nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
    );

    return {
      years,
      months,
      days,
      totalDays,
      nextBirthdayInDays,
    };
  }
}

