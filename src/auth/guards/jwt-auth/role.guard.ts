// src/auth/guard/role.guard.ts
import { Injectable, CanActivate, ExecutionContext, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

@Injectable()
export class CookieRoleGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRole = this.reflector.getAllAndOverride<string>('role', [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRole) return true;

    const request = context.switchToHttp().getRequest();
   
    const user = request.user; 

    if (!user) {
      throw new UnauthorizedException('User session not found');
    }
    if (user.role?.toLowerCase() !== requiredRole.toLowerCase()) {
      throw new ForbiddenException(`Only ${requiredRole}s are allowed to access this route`);
    }

    return true;
  }
}