import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { QueryUsersDto } from '../rbac/users/dto/query-users.dto';
import { AssignRolesDto } from '../rbac/users/dto/assign-roles.dto';

@Injectable()
export class AdminUsersService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryUsersDto) {
    const {
      page = 1,
      limit = 10,
      search,
      roleId,
      sortBy = 'createdAt',
      sortOrder = 'desc',
    } = query;

    const allowedSortFields = ['createdAt', 'name', 'email'];

    if (!allowedSortFields.includes(sortBy)) {
      throw new BadRequestException('Invalid sort field');
    }

    if (!['asc', 'desc'].includes(sortOrder)) {
      throw new BadRequestException('Invalid sort order');
    }

    const where = {
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' as const } },
          { email: { contains: search, mode: 'insensitive' as const } },
        ],
      }),

      ...(roleId && {
        userRoles: {
          some: { roleId },
        },
      }),
    };

    const [users, total] = await this.prisma.$transaction([
      this.prisma.user.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: {
          [sortBy]: sortOrder,
        },
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
          updatedAt: true,
          profile: {
            select: {
              jobRole: true,
              experienceLevel: true,
              avatarUrl: true,
            },
          },
          userRoles: {
            select: {
              assignedAt: true,
              role: {
                select: {
                  id: true,
                  name: true,
                },
              },
            },
          },
        },
      }),

      this.prisma.user.count({ where }),
    ]);

    return {
      data: users,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
        updatedAt: true,
        profile: {
          select: {
            jobRole: true,
            experienceLevel: true,
            targetCompany: true,
            skills: true,
            location: true,
            avatarUrl: true,
          },
        },
        userRoles: {
          select: {
            assignedAt: true,
            assignedBy: true,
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

    return user;
  }

  async getUserRoles(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const assignments = await this.prisma.userRole.findMany({
      where: { userId },
      include: {
        role: {
          select: {
            id: true,
            name: true,
            description: true,
          },
        },
      },
    });

    return {
      userId,
      roles: assignments.map((item) => ({
        ...item.role,
        assignedAt: item.assignedAt,
        assignedBy: item.assignedBy,
      })),
    };
  }

  async assignRoles(
    userId: string,
    actorId: string,
    dto: AssignRolesDto,
  ) {
    if (userId === actorId) {
      throw new ForbiddenException(
        'You cannot modify your own roles',
      );
    }

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const roles = await this.prisma.role.findMany({
      where: {
        id: { in: dto.roleIds },
      },
      select: {
        id: true,
        name: true,
      },
    });

    if (roles.length !== dto.roleIds.length) {
      throw new BadRequestException('One or more roles are invalid');
    }

    if (roles.some((role) => role.name === 'SUPER_ADMIN')) {
      throw new ForbiddenException(
        'SUPER_ADMIN assignment must be handled through a controlled bootstrap process',
      );
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.userRole.deleteMany({
        where: { userId },
      });

      if (dto.roleIds.length) {
        await tx.userRole.createMany({
          data: dto.roleIds.map((roleId) => ({
            userId,
            roleId,
            assignedBy: actorId,
          })),
          skipDuplicates: true,
        });
      }
    });

    return this.getUserRoles(userId);
  }

  async removeRole(
    userId: string,
    roleId: string,
    actorId: string,
  ) {
    if (userId === actorId) {
      throw new ForbiddenException(
        'You cannot remove your own roles',
      );
    }

    const assignment = await this.prisma.userRole.findUnique({
      where: {
        userId_roleId: {
          userId,
          roleId,
        },
      },
      include: {
        role: {
          select: { name: true },
        },
      },
    });

    if (!assignment) {
      throw new NotFoundException('Role assignment not found');
    }

    if (assignment.role.name === 'SUPER_ADMIN') {
      throw new ForbiddenException(
        'SUPER_ADMIN assignment cannot be removed through this API',
      );
    }

    await this.prisma.userRole.delete({
      where: {
        userId_roleId: {
          userId,
          roleId,
        },
      },
    });

    return {
      success: true,
      message: 'Role removed successfully',
    };
  }
}