import {
  Controller,
  Get,
  Param,
  UseGuards,
} from '@nestjs/common';

import { RequirePermissions } from '../decorators/permissions.decorator';
import { PermissionsService } from './permissions.service';
import { JwtAuthGuard } from '../../auth/guards/wt-auth.guard';
import { PermissionsGuard } from '../guard/permissions.guard';
import { PERMISSIONS } from '../../constant/permissions';

@Controller('admin/permissions')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class PermissionsController {
  constructor(
    private readonly permissionsService: PermissionsService,
  ) {}

  @Get()
  @RequirePermissions(PERMISSIONS.ROLES_READ)
  findAll() {
    return this.permissionsService.findAll();
  }

  @Get(':id')
  @RequirePermissions(PERMISSIONS.ROLES_READ)
  findOne(@Param('id') id: string) {
    return this.permissionsService.findOne(id);
  }
}