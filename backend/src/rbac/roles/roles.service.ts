import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { PrismaService } from '../../prisma/prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';
import { AssignPermissionsDto } from './dto/assign-permissions.dto';

@Injectable()
export class RolesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateRoleDto) {
    const existing = await this.prisma.role.findUnique({
      where: { name: dto.name },
    });

    if (existing) {
      throw new ConflictException('Role already exists');
    }

    return this.prisma.role.create({
      data: {
        name: dto.name,
        description: dto.description,
      },
    });
  }

  async findAll() {
    const [roles, total] = await this.prisma.$transaction([
      this.prisma.role.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
          _count: {
            select: {
              users: true,
              permissions: true,
            },
          },
        },
      }),
      this.prisma.role.count(),
    ]);

    return {
      data: roles,
      total,
    };
  }

  async findOne(id: string) {
    const role = await this.prisma.role.findUnique({
      where: { id },
      include: {
        permissions: {
          include: {
            permission: true,
          },
        },
        _count: {
          select: { users: true },
        },
      },
    });

    if (!role) {
      throw new NotFoundException('Role not found');
    }

    return role;
  }

  async update(id: string, dto: UpdateRoleDto) {
    const role = await this.findOne(id);

    if (role.name === 'SUPER_ADMIN' && dto.name) {
      throw new ForbiddenException(
        'SUPER_ADMIN role cannot be renamed',
      );
    }

    if (dto.name && dto.name !== role.name) {
      const duplicate = await this.prisma.role.findUnique({
        where: { name: dto.name },
      });

      if (duplicate) {
        throw new ConflictException('Role name already exists');
      }
    }

    return this.prisma.role.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    const role = await this.findOne(id);

    if (role.name === 'SUPER_ADMIN') {
      throw new ForbiddenException(
        'SUPER_ADMIN role cannot be deleted',
      );
    }

    return this.prisma.role.delete({
      where: { id },
    });
  }

  async getPermissions(id: string) {
    const role = await this.findOne(id);

    return {
      roleId: role.id,
      roleName: role.name,
      permissions: role.permissions.map(
        (item) => item.permission,
      ),
    };
  }

  async assignPermissions(
    id: string,
    dto: AssignPermissionsDto,
  ) {
    const role = await this.findOne(id);

    if (role.name === 'SUPER_ADMIN') {
      throw new ForbiddenException(
        'SUPER_ADMIN permissions are system managed',
      );
    }

    const permissions = await this.prisma.permission.findMany({
      where: {
        key: { in: dto.permissionKeys },
      },
      select: {
        id: true,
        key: true,
      },
    });

    if (permissions.length !== dto.permissionKeys.length) {
      const validKeys = new Set(permissions.map((p) => p.key));
      const invalidKeys = dto.permissionKeys.filter(
        (key) => !validKeys.has(key),
      );

      throw new BadRequestException({
        message: 'Invalid permission keys',
        invalidKeys,
      });
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.rolePermission.deleteMany({
        where: { roleId: id },
      });

      if (permissions.length) {
        await tx.rolePermission.createMany({
          data: permissions.map((permission) => ({
            roleId: id,
            permissionId: permission.id,
          })),
          skipDuplicates: true,
        });
      }
    });

    return this.getPermissions(id);
  }
}