import type { NextFunction, Request, Response } from 'express';
import { UserRole } from '@prisma/client';
import { verifyAccessToken } from '../services/token.service';
import { HttpError } from '../utils/http-error';

export const requireAuth = (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    return next(new HttpError(401, 'Authorization token is required'));
  }

  const token = authHeader.replace('Bearer ', '').trim();

  try {
    const payload = verifyAccessToken(token);
    if (!Object.values(UserRole).includes(payload.role as UserRole)) {
      throw new Error('Invalid user role');
    }

    req.auth = {
      userId: payload.userId,
      role: payload.role as UserRole,
    };
    return next();
  } catch {
    return next(new HttpError(401, 'Invalid or expired token'));
  }
};

export const requireRole = (...roles: UserRole[]) => (req: Request, _res: Response, next: NextFunction) => {
  if (!req.auth) {
    return next(new HttpError(401, 'Authentication required'));
  }

  if (!roles.includes(req.auth.role)) {
    return next(new HttpError(403, 'You do not have permission to perform this action'));
  }

  return next();
};
