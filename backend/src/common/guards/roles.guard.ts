import {
  CanActivate,
  ExecutionContext,
  Injectable,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { UserRole } from '../enums/user-role.enum';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  private roleLevel(role: UserRole): number {
    switch (role) {
      case UserRole.OWNER:
        return 5;
      case UserRole.ADMIN:
        return 4;
      case UserRole.MASTER:
        return 3;
      case UserRole.SELLER:
        return 2;
      case UserRole.RECEIVER:
        return 1;
      default:
        return 0;
    }
  }

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user || !user.role) {
      throw new ForbiddenException('User role not found');
    }

    const userLevel = this.roleLevel(user.role);

    const hasAccess = requiredRoles.some(
      (role) => userLevel >= this.roleLevel(role),
    );

    if (!hasAccess) {
      throw new ForbiddenException('You do not have permission');
    }

    return true;
  }
}