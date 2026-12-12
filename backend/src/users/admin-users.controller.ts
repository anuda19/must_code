import {
  Controller,
  Delete,
  Get,
  Param,
  Put,
  Query,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';

import { Request } from 'express';

import { AdminUsersService } from './admin-users.service';
import { JwtAuthGuard } from '../auth/guards/wt-auth.guard';
import { PermissionsGuard } from '../rbac/guard/permissions.guard';
import { RequirePermissions } from '../rbac/decorators/permissions.decorator';
import { PERMISSIONS } from '../constant/permissions';
import { QueryUsersDto } from '../rbac/users/dto/query-users.dto';
import { AssignRolesDto } from '../rbac/users/dto/assign-roles.dto';

interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
  };
}

@Controller('admin/users')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class AdminUsersController {
  constructor(
    private readonly adminUsersService: AdminUsersService,
  ) {}

  @Get()
  @RequirePermissions(PERMISSIONS.USERS_READ)
  findAll(@Query() query: QueryUsersDto) {
    return this.adminUsersService.findAll(query);
  }

  @Get(':id')
  @RequirePermissions(PERMISSIONS.USERS_READ)
  findOne(@Param('id') id: string) {
    return this.adminUsersService.findOne(id);
  }

  @Get(':id/roles')
  @RequirePermissions(PERMISSIONS.USERS_READ)
  getUserRoles(@Param('id') id: string) {
    return this.adminUsersService.getUserRoles(id);
  }

  @Put(':id/roles')
  @RequirePermissions(PERMISSIONS.USERS_ASSIGN_ROLES)
  assignRoles(
    @Param('id') id: string,
    @Body() dto: AssignRolesDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.adminUsersService.assignRoles(
      id,
      req.user.userId,
      dto,
    );
  }

  @Delete(':id/roles/:roleId')
  @RequirePermissions(PERMISSIONS.USERS_ASSIGN_ROLES)
  removeRole(
    @Param('id') id: string,
    @Param('roleId') roleId: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.adminUsersService.removeRole(
      id,
      roleId,
      req.user.userId,
    );
  }
}