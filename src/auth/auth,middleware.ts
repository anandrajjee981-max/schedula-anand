
import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request, Response, NextFunction } from 'express';
import { CurrentUserPayload } from './types/auth.type';

@Injectable()
export class Authmiddleare implements NestMiddleware {
  constructor(private readonly jwtservice: JwtService) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const token = req.cookies?.['access_token'];
    if (!token) {
      throw new UnauthorizedException('token not found');
    }
    try {
      const payload = await this.jwtservice.verifyAsync(token);
      const user: CurrentUserPayload = {
        id: payload.sub,
        email: payload.email,
        role: payload.role,
      };
      (req as Request & { user: CurrentUserPayload }).user = user;
      next();
    } catch (err) {
      throw new UnauthorizedException('unauthorised access');
    }
  }
}


