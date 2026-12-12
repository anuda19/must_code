import { Module } from '@nestjs/common';

import { RolesController } from './roles/roles.controller';
import { RolesService } from './roles/roles.service';

import { PermissionsService } from './permissions/permissions.service';

import { AdminController } from './admin/admin.controller';
import { PermissionsController } from './permissions/permission.controller';
import { AdminUsersController } from '../users/admin-users.controller';
import { AdminUsersService } from '../users/admin-users.service';
import { AdminService } from './admin/admin.services';
import { PermissionsGuard } from './guard/permissions.guard';

@Module({
  controllers: [
    RolesController,
    PermissionsController,
    AdminUsersController,
    AdminController,
  ],
  providers: [
    RolesService,
    PermissionsService,
    AdminUsersService,
    AdminService,
    PermissionsGuard,
  ],
  exports: [PermissionsGuard],
})
export class RbacModule {}