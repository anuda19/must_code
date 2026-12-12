import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private readonly prisma: PrismaService) {}

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        profile: {
          select: {
            jobRole: true,
            experienceLevel: true,
            avatarUrl: true,
          },
        },
        userRoles: {
          select: {
            role: {
              select: {
                id: true,
                name: true,
                description: true,
              },
            },
          },
        },
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return {
      ...user,
      roles: user.userRoles.map((item) => item.role),
      userRoles: undefined,
    };
  }

  async getMyPermissions(userId: string) {
    const assignments = await this.prisma.rolePermission.findMany({
      where: {
        role: {
          users: {
            some: { userId },
          },
        },
      },
      select: {
        permission: {
          select: {
            key: true,
            description: true,
          },
        },
      },
    });

    const permissions = [
      ...new Map(
        assignments.map((item) => [
          item.permission.key,
          item.permission,
        ]),
      ).values(),
    ];

    return {
      permissions: permissions.map((item) => item.key),
      total: permissions.length,
    };
  }

  async getDashboard() {
    const [totalUsers, totalRoles, totalPermissions] =
      await this.prisma.$transaction([
        this.prisma.user.count(),
        this.prisma.role.count(),
        this.prisma.permission.count(),
      ]);

    return {
      users: {
        total: totalUsers,
      },
      roles: {
        total: totalRoles,
      },
      permissions: {
        total: totalPermissions,
      },
    };
  }
}