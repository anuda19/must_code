import {
  Controller,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';

import { Request } from 'express';

import { RequirePermissions } from '../decorators/permissions.decorator';
import { JwtAuthGuard } from '../../auth/guards/wt-auth.guard';
import { PermissionsGuard } from '../guard/permissions.guard';
import { AdminService } from './admin.services';
import { PERMISSIONS } from '../../constant/permissions';
interface AuthenticatedRequest extends Request {
  user: {
    userId: string;
  };
}

@Controller('admin')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('me')
  getMe(@Req() req: AuthenticatedRequest) {
    return this.adminService.getMe(req.user.userId);
  }

  @Get('me/permissions')
  getMyPermissions(@Req() req: AuthenticatedRequest) {
    return this.adminService.getMyPermissions(req.user.userId);
  }

  @Get('dashboard')
  @RequirePermissions(PERMISSIONS.DASHBOARD_READ)
  getDashboard() {
    return this.adminService.getDashboard();
  }
}