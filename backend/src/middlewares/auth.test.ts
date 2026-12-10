import type { NextFunction, Request, Response } from 'express';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { prismaMock } = vi.hoisted(() => ({
  prismaMock: {
    refreshToken: {
      findFirst: vi.fn(),
    },
  },
}));

vi.mock('../config/prisma', () => ({ prisma: prismaMock }));

const originalEnv = process.env;

const loadAuth = async () => ({
  tokens: await import('../services/token.service'),
  middleware: await import('./auth'),
});

describe('requireAuth', () => {
  beforeEach(() => {
    vi.resetModules();
    prismaMock.refreshToken.findFirst.mockReset();
    process.env = {
      ...originalEnv,
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/explorer',
      JWT_SECRET: 'access-secret-1234567890-abcdefghij',
      JWT_REFRESH_SECRET: 'refresh-secret-1234567890-abcdefghij',
      ACCESS_TOKEN_TTL: '15m',
      REFRESH_TOKEN_TTL_DAYS: '30',
    };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('accepts an active session and uses the current database role', async () => {
    const { tokens, middleware } = await loadAuth();
    const token = tokens.signAccessToken({ userId: 'user-1', role: 'CLIENT', sessionId: 'session-1' });
    const req = { headers: { authorization: `Bearer ${token}` } } as Request;
    const next = vi.fn() as NextFunction;
    prismaMock.refreshToken.findFirst.mockResolvedValue({ user: { role: 'ADMIN' } });

    await middleware.requireAuth(req, {} as Response, next);

    expect(next).toHaveBeenCalledWith();
    expect(req.auth).toEqual({ userId: 'user-1', role: 'ADMIN' });
    expect(prismaMock.refreshToken.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({ id: 'session-1', userId: 'user-1', revokedAt: null }),
      }),
    );
  });

  it('rejects an access token whose session was revoked', async () => {
    const { tokens, middleware } = await loadAuth();
    const token = tokens.signAccessToken({ userId: 'user-1', role: 'CLIENT', sessionId: 'session-1' });
    const req = { headers: { authorization: `Bearer ${token}` } } as Request;
    const next = vi.fn() as NextFunction;
    prismaMock.refreshToken.findFirst.mockResolvedValue(null);

    await middleware.requireAuth(req, {} as Response, next);

    expect(next).toHaveBeenCalledWith(expect.objectContaining({ statusCode: 401 }));
    expect(req.auth).toBeUndefined();
  });
});
