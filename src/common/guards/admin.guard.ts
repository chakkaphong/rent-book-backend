import { Injectable, ExecutionContext, ForbiddenException,UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class AdminGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext) {
    // เรียก JwtGuard ก่อน
    const can = super.canActivate(context);
    return can;
  }

  handleRequest(err: any, user: any, info: any) {
    if (err || !user) {
      throw err || new UnauthorizedException('Invalid or missing token');
    }

    // ตรวจสอบ admin
    if (!user.isAdmin) {
      throw new ForbiddenException('Admin privileges required');
    }

    return user;
  }
}
