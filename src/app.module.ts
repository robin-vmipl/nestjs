import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatsModule } from './cats/cats.module';
import { AuthModule } from './auth/auth.module';
import { AgeModule } from './age/age.module';
import { FinanceModule } from './finance/finance.module';

@Module({
  imports: [CatsModule, AuthModule, AgeModule, FinanceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
