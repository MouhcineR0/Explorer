import type { NextFunction, Request, Response } from 'express';
import { UserRole } from '@prisma/client';
import { prisma } from '../config/prisma';
import { verifyAccessToken } from '../services/token.service';
import { HttpError } from '../utils/http-error';

export const requireAuth = async (req: Request, _res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    return next(new HttpError(401, 'Authorization token is required'));
  }

  const token = authHeader.replace('Bearer ', '').trim();
  let payload: ReturnType<typeof verifyAccessToken>;

  try {
    payload = verifyAccessToken(token);
    if (!Object.values(UserRole).includes(payload.role as UserRole)) {
      throw new Error('Invalid user role');
    }
  } catch {
    return next(new HttpError(401, 'Invalid or expired token'));
  }

  try {
    const session = await prisma.refreshToken.findFirst({
      where: {
        id: payload.sessionId,
        userId: payload.userId,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      select: {
        user: {
          select: { role: true },
        },
      },
    });

    if (!session) {
      return next(new HttpError(401, 'Session is no longer active'));
    }

    req.auth = {
      userId: payload.userId,
      role: session.user.role,
    };
    return next();
  } catch (error) {
    return next(error);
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
