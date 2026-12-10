import bcrypt from 'bcryptjs';
import type { Request, Response } from 'express';
import { Prisma, UserRole } from '@prisma/client';
import { prisma } from '../config/prisma';
import { env } from '../config/env';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../services/token.service';
import { asyncHandler } from '../utils/async-handler';
import { HttpError } from '../utils/http-error';

const authResponse = async (userId: string, db: Prisma.TransactionClient = prisma) => {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      firstname: true,
      lastname: true,
      email: true,
      role: true,
      phone: true,
      avatarUrl: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  const session = await db.refreshToken.create({
    data: {
      userId,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * env.REFRESH_TOKEN_TTL_DAYS),
    },
  });

  return {
    user,
    accessToken: signAccessToken({ userId, role: user.role, sessionId: session.id }),
    refreshToken: signRefreshToken({ userId, sessionId: session.id }),
  };
};

const profileSelect = {
  id: true,
  firstname: true,
  lastname: true,
  email: true,
  role: true,
  phone: true,
  avatarUrl: true,
  createdAt: true,
  updatedAt: true,
} as const;

export const signup = asyncHandler(async (req: Request, res: Response) => {
  const passwordHash = await bcrypt.hash(req.body.password, 10);

  try {
    const data = await prisma.$transaction(async (db) => {
      const existingUser = await db.user.findUnique({
        where: { email: req.body.email },
      });

      if (existingUser) {
        throw new HttpError(409, 'Email is already registered');
      }

      const user = await db.user.create({
        data: {
          firstname: req.body.firstname,
          lastname: req.body.lastname,
          email: req.body.email,
          passwordHash,
          phone: req.body.phone,
          avatarUrl: req.body.avatarUrl,
          role: UserRole.CLIENT,
        },
      });

      return authResponse(user.id, db);
    }, { isolationLevel: 'Serializable' });

    res.status(201).json({ data });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      throw new HttpError(409, 'Email is already registered');
    }

    throw error;
  }
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { email: req.body.email },
  });

  if (!user) {
    throw new HttpError(401, 'Invalid email or password');
  }

  const isPasswordValid = await bcrypt.compare(req.body.password, user.passwordHash);

  if (!isPasswordValid) {
    throw new HttpError(401, 'Invalid email or password');
  }

  res.json({ data: await authResponse(user.id) });
});

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.auth!.userId },
    select: profileSelect,
  });

  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  res.json({ data: user });
});

export const updateProfile = asyncHandler(async (req: Request, res: Response) => {
  const user = await prisma.user.update({
    where: { id: req.auth!.userId },
    data: {
      ...(req.body.firstname !== undefined ? { firstname: req.body.firstname } : {}),
      ...(req.body.lastname !== undefined ? { lastname: req.body.lastname } : {}),
      ...(req.body.phone !== undefined ? { phone: req.body.phone } : {}),
      ...(req.body.avatarUrl !== undefined ? { avatarUrl: req.body.avatarUrl } : {}),
    },
    select: profileSelect,
  });

  res.json({ data: user });
});

export const changePassword = asyncHandler(async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.auth!.userId },
  });

  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  const isPasswordValid = await bcrypt.compare(req.body.currentPassword, user.passwordHash);

  if (!isPasswordValid) {
    throw new HttpError(401, 'Current password is incorrect');
  }

  if (req.body.currentPassword === req.body.newPassword) {
    throw new HttpError(400, 'New password must be different from the current password');
  }

  const passwordHash = await bcrypt.hash(req.body.newPassword, 10);

  await prisma.$transaction([
    prisma.user.update({ where: { id: user.id }, data: { passwordHash } }),
    prisma.refreshToken.updateMany({
      where: { userId: user.id, revokedAt: null },
      data: { revokedAt: new Date() },
    }),
  ], { isolationLevel: 'Serializable' });

  res.status(204).send();
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  let payload;

  try {
    payload = verifyRefreshToken(req.body.refreshToken);
  } catch {
    throw new HttpError(401, 'Refresh token is invalid or expired');
  }

  const data = await prisma.$transaction(async (db) => {
    const now = new Date();
    const consumed = await db.refreshToken.updateMany({
      where: { id: payload.sessionId, userId: payload.userId, revokedAt: null, expiresAt: { gt: now } },
      data: { revokedAt: now },
    });
    if (consumed.count !== 1) {
      throw new HttpError(401, 'Refresh token is invalid or expired');
    }
    return authResponse(payload.userId, db);
  }, { isolationLevel: 'Serializable' }).catch((error: unknown) => {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2034') {
      throw new HttpError(401, 'Refresh session changed');
    }
    throw error;
  });
  res.json({ data });
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  const token = req.body.refreshToken;

  if (!token) {
    res.status(204).send();
    return;
  }

  let payload;

  try {
    payload = verifyRefreshToken(token);
  } catch {
    throw new HttpError(401, 'Refresh token is invalid or expired');
  }

  await prisma.refreshToken.updateMany({
    where: {
      id: payload.sessionId,
      userId: payload.userId,
      revokedAt: null,
    },
    data: { revokedAt: new Date() },
  });

  res.status(204).send();
});

export const logoutAll = asyncHandler(async (req: Request, res: Response) => {
  await prisma.refreshToken.updateMany({
    where: {
      userId: req.auth!.userId,
      revokedAt: null,
    },
    data: { revokedAt: new Date() },
  });

  res.status(204).send();
});
