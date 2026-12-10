import { Prisma } from '@prisma/client';
import type { NextFunction, Request, Response } from 'express';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { prismaMock } = vi.hoisted(() => ({
  prismaMock: {
    $transaction: vi.fn(),
    user: {
      findUnique: vi.fn(),
      create: vi.fn(),
    },
    refreshToken: {
      create: vi.fn(),
    },
  },
}));

vi.mock('../config/prisma', () => ({ prisma: prismaMock }));

const originalEnv = process.env;

type HandlerResult = {
  statusCode: number;
  body?: unknown;
  error?: unknown;
};

const runSignup = async (body: Record<string, unknown>) => {
  const { signup } = await import('./auth.controller');

  return new Promise<HandlerResult>((resolve) => {
    const res = {
      status: vi.fn().mockImplementation((statusCode: number) => {
        result.statusCode = statusCode;
        return res;
      }),
      json: vi.fn().mockImplementation((body: unknown) => {
        resolve({ ...result, body });
      }),
    } as unknown as Response;
    const result: HandlerResult = { statusCode: 200 };
    const next: NextFunction = (error?: unknown) => resolve({ ...result, error });

    signup({ body } as Request, res, next);
  });
};

const validBody = {
  firstname: 'Test',
  lastname: 'User',
  email: 'test@example.com',
  password: 'Password123!',
};

describe('auth.controller signup', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.resetAllMocks();
    process.env = {
      ...originalEnv,
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/explorer',
      JWT_SECRET: 'access-secret-1234567890-abcdefghij',
      JWT_REFRESH_SECRET: 'refresh-secret-1234567890-abcdefghij',
      ACCESS_TOKEN_TTL: '15m',
      REFRESH_TOKEN_TTL_DAYS: '30',
    };
    prismaMock.$transaction.mockImplementation((operation) => operation(prismaMock));
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it('creates the user and initial session in one transaction', async () => {
    const failure = new Error('session storage failed');
    prismaMock.user.findUnique
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ id: 'user-1', role: 'CLIENT' });
    prismaMock.user.create.mockResolvedValue({ id: 'user-1' });
    prismaMock.refreshToken.create.mockRejectedValue(failure);

    const result = await runSignup(validBody);

    expect(result.error).toBe(failure);
    expect(prismaMock.$transaction).toHaveBeenCalledWith(expect.any(Function), { isolationLevel: 'Serializable' });
    expect(prismaMock.user.create).toHaveBeenCalled();
    expect(prismaMock.refreshToken.create).toHaveBeenCalled();
  });

  it('returns 409 when a concurrent signup hits the unique email constraint', async () => {
    prismaMock.user.findUnique.mockResolvedValue(null);
    prismaMock.user.create.mockRejectedValue(new Prisma.PrismaClientKnownRequestError('Unique email', {
      code: 'P2002',
      clientVersion: '6.7.0',
    }));

    const result = await runSignup(validBody);

    expect(result.error).toMatchObject({ statusCode: 409, message: 'Email is already registered' });
    expect(prismaMock.refreshToken.create).not.toHaveBeenCalled();
  });
});
