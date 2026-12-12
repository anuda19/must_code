import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import * as nodemailer from 'nodemailer';

import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { createHash, createHmac, randomBytes, randomUUID } from 'crypto';
import { RateLimiterService } from '../common/services/rate-limiter.service';
import { CandidateProfile } from '../types/candidate-profile.types';
import { CACHE_KEYS } from '../common/cache-keys';
import { RedisCacheService } from '../common/services/redis-cache.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly rateLimiter: RateLimiterService,
    private readonly cached: RedisCacheService,
  ) {}

  private hashRefreshToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  private async buildTokenPair(
    userId: string,
    familyId: string,
    familyExpiresAt: Date,
  ) {
    const now = new Date();

    const accessToken = await this.jwtService.signAsync(
      { sub: userId },
      {
        secret: process.env.JWT_ACCESS_SECRET,
        expiresIn: '15m',
      },
    );

    const remainingSeconds = Math.floor(
      (familyExpiresAt.getTime() - now.getTime()) / 1000,
    );

    if (remainingSeconds <= 0) {
      throw new UnauthorizedException('Session expired. Please login again.');
    }

    const refreshTtlSeconds = Math.min(7 * 24 * 60 * 60, remainingSeconds);

    const refreshToken = await this.jwtService.signAsync(
      {
        sub: userId,
        jti: randomUUID(),
      },
      {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: refreshTtlSeconds,
      },
    );

    return {
      accessToken,
      refreshToken,
      refreshTokenRecord: {
        tokenHash: this.hashRefreshToken(refreshToken),
        userId,
        familyId,
        createdAt: now,
        expiresAt: new Date(now.getTime() + refreshTtlSeconds * 1000),
        familyExpiresAt,
      },
    };
  }

  async register(name: string, email: string, password: string) {
    const existingUser = await this.usersService.findByEmail(email);

    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await this.usersService.create({
      name,
      email,
      passwordHash,
    });

    return this.generateTokens(user.id);
  }

  async login(email: string, password: string, ip: string) {
    await this.rateLimiter.assertLoginAllowed(ip, email);

    const user = await this.usersService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordValid = await bcrypt.compare(password, user.passwordHash);

    if (!passwordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.generateTokens(user.id);
  }

  async generateTokens(userId: string) {
    const familyId = randomUUID();

    const now = new Date();

    const familyExpiresAt = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const tokens = await this.buildTokenPair(userId, familyId, familyExpiresAt);

    await this.prisma.refreshToken.create({
      data: tokens.refreshTokenRecord,
    });

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  async refresh(refreshToken: string) {
    let payload: { sub: string; jti: string };

    try {
      payload = await this.jwtService.verifyAsync(refreshToken, {
        secret: process.env.JWT_REFRESH_SECRET,
      });
    } catch {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    const tokenHash = this.hashRefreshToken(refreshToken);
    const now = new Date();

    const storedToken = await this.prisma.refreshToken.findUnique({
      where: { tokenHash },
    });

    if (
      !storedToken ||
      storedToken.revokedAt ||
      storedToken.userId !== payload.sub
    ) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    if (
      storedToken.expiresAt <= now ||
      !storedToken.familyExpiresAt ||
      !storedToken.familyId ||
      storedToken.familyExpiresAt <= now
    ) {
      throw new UnauthorizedException('Refresh token expired');
    }
    if (storedToken.expiresAt <= now || storedToken.familyExpiresAt <= now) {
      throw new UnauthorizedException('Refresh token expired');
    }

    const tokens = await this.buildTokenPair(
      storedToken.userId,
      storedToken.familyId,
      storedToken.familyExpiresAt,
    );

    await this.prisma.$transaction(async (tx) => {
      const result = await tx.refreshToken.updateMany({
        where: {
          id: storedToken.id,
          revokedAt: null,
          expiresAt: { gt: now },
          familyExpiresAt: { gt: now },
        },
        data: {
          revokedAt: now,
        },
      });

      if (result.count !== 1) {
        throw new UnauthorizedException('Refresh token already used');
      }

      await tx.refreshToken.create({
        data: tokens.refreshTokenRecord,
      });
    });

    return {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken,
    };
  }

  async logout(refreshToken: string) {
    const tokens = await this.prisma.refreshToken.findMany();
    for (const token of tokens) {
      if (!refreshToken || !token.tokenHash) {
        throw new UnauthorizedException('Invalid refresh token');
      }
      const matches = await bcrypt.compare(refreshToken, token.tokenHash);

      if (matches) {
        await this.prisma.refreshToken.update({
          where: {
            id: token.id,
          },
          data: {
            revokedAt: new Date(),
          },
        });

        return {
          message: 'Logged out successfully',
        };
      }
    }

    return {
      message: 'Logged out successfully',
    };
  }

  async getMe(userId: string) {
    const cacheKey = CACHE_KEYS.USER_PROFILE(userId);
    const cachedProfile = await this.cached.get<CandidateProfile>(cacheKey);

    if (cachedProfile !== null) {
      return cachedProfile;
    }
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        profile: {
          select: {
            id: true,
            experienceLevel: true,
            jobRole: true,
            targetCompany: true,
            skills: true,
            bio: true,
            location: true,
            avatarUrl: true,
            cvUrl: true,
            cvFileName: true,
            cvText: true,
            createdAt: true,
            updatedAt: true,
          },
        },
      },
    });

    if (!user) {
      throw new UnauthorizedException();
    }
    const stored = await this.cached.set(cacheKey, user, 600);

    return user;
  }

  async forgotPassword(email: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
      },
    });

    if (!user) return;

    const resetToken = randomBytes(32).toString('hex');

    const tokenHash = createHash('sha256').update(resetToken).digest('hex');

    const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

    await this.prisma.passwordResetToken.deleteMany({
      where: {
        userId: user.id,
      },
    });

    await this.prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt,
      },
    });

    const frontendUrl = process.env.FRONTEND_URL;

    if (!frontendUrl) {
      throw new Error('FRONTEND_URL is not configured.');
    }

    const resetUrl = new URL('/reset-password', frontendUrl);

    resetUrl.searchParams.set('token', resetToken);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to: user.email,
      subject: 'Reset Your Password | Xcode Technologies',
      html: `
      <div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;padding:32px;color:#1e293b;">
        <h2 style="color:#4f46e5;">Reset your password</h2>

        <p>We received a request to reset your Xcode Technologies account password.</p>

        <p>Click the button below to create a new password.</p>

        <a
          href="${resetUrl.toString()}"
          style="display:inline-block;padding:13px 24px;background:#6366f1;color:#ffffff;text-decoration:none;border-radius:8px;font-weight:600;"
        >
          Reset Password
        </a>

        <p style="margin-top:24px;font-size:13px;color:#64748b;">
          This link expires in 30 minutes. If you didn't request this,
          you can safely ignore this email.
        </p>

        <p style="font-size:12px;color:#94a3b8;">
          Xcode Technologies
        </p>
      </div>
    `,
    });
  }

  async resetPassword(token: string, newPassword: string) {
    const tokenHash = createHash('sha256').update(token).digest('hex');
    const now = new Date();

    await this.prisma.$transaction(async (tx) => {
      const resetToken = await tx.passwordResetToken.findFirst({
        where: {
          tokenHash,
          usedAt: null,
          expiresAt: { gt: now },
        },
        select: {
          id: true,
          userId: true,
        },
      });

      if (!resetToken) {
        throw new BadRequestException(
          'This password reset link is invalid or has expired.',
        );
      }

      const claimed = await tx.passwordResetToken.updateMany({
        where: {
          id: resetToken.id,
          usedAt: null,
          expiresAt: { gt: now },
        },
        data: {
          usedAt: now,
        },
      });

      if (claimed.count !== 1) {
        throw new BadRequestException(
          'This password reset link is invalid or has expired.',
        );
      }

      const hashedPassword = await bcrypt.hash(newPassword, 12);

      await tx.user.update({
        where: { id: resetToken.userId },
        data: { passwordHash: hashedPassword },
      });

      await tx.passwordResetToken.updateMany({
        where: {
          userId: resetToken.userId,
          id: { not: resetToken.id },
          usedAt: null,
        },
        data: {
          usedAt: now,
        },
      });
    });
  }
}
