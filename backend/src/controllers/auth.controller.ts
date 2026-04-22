import bcrypt from 'bcryptjs';
import type { Request, Response } from 'express';
import { UserRole } from '@prisma/client';
import { prisma } from '../config/prisma';
import { env } from '../config/env';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../services/token.service';
import { asyncHandler } from '../utils/async-handler';
import { HttpError } from '../utils/http-error';

const authResponse = async (userId: string) => {
  const user = await prisma.user.findUnique({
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

  const session = await prisma.refreshToken.create({
    data: {
      userId,
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * env.REFRESH_TOKEN_TTL_DAYS),
    },
  });

  return {
    user,
    accessToken: signAccessToken({ userId, role: user.role }),
    refreshToken: signRefreshToken({ userId, sessionId: session.id }),
  };
};

export const signup = asyncHandler(async (req: Request, res: Response) => {
  const existingUser = await prisma.user.findUnique({
    where: { email: req.body.email },
  });

  if (existingUser) {
    throw new HttpError(409, 'Email is already registered');
  }

  const passwordHash = await bcrypt.hash(req.body.password, 10);

  const user = await prisma.user.create({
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

  res.status(201).json({ data: await authResponse(user.id) });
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
    select: {
      id: true,
      firstname: true,
      lastname: true,
      email: true,
      role: true,
      phone: true,
      avatarUrl: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throw new HttpError(404, 'User not found');
  }

  res.json({ data: user });
});

export const refresh = asyncHandler(async (req: Request, res: Response) => {
  let payload;

  try {
    payload = verifyRefreshToken(req.body.refreshToken);
  } catch {
    throw new HttpError(401, 'Refresh token is invalid or expired');
  }

  const session = await prisma.refreshToken.findUnique({
    where: { id: payload.sessionId },
  });

  if (!session || session.userId !== payload.userId || session.revokedAt || session.expiresAt < new Date()) {
    throw new HttpError(401, 'Refresh token is invalid or expired');
  }

  await prisma.refreshToken.update({
    where: { id: session.id },
    data: { revokedAt: new Date() },
  });

  res.json({ data: await authResponse(payload.userId) });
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
