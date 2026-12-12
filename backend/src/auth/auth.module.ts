import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UsersModule } from '../users/users.module';
import { RateLimiterService } from '../common/services/rate-limiter.service';
import { RedisCacheService } from '../common/services/redis-cache.service';

@Module({
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.register({}),
  ],

  controllers: [AuthController],

  providers: [
    AuthService,
    JwtStrategy,
    RateLimiterService,
    RedisCacheService
  ],
})
export class AuthModule {}