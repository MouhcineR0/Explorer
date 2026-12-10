import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const originalEnv = process.env;
const accessSecret = 'access-secret-1234567890-abcdefghij';
const refreshSecret = 'refresh-secret-1234567890-abcdefghij';

const loadTokenService = async () => import('./token.service');

describe('token.service', () => {
  beforeEach(() => {
    vi.resetModules();
    process.env = {
      ...originalEnv,
      DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/explorer',
      JWT_SECRET: accessSecret,
      JWT_REFRESH_SECRET: refreshSecret,
      ACCESS_TOKEN_TTL: '15m',
      REFRESH_TOKEN_TTL_DAYS: '30',
    };
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it('round-trips valid access and refresh tokens', async () => {
    const tokens = await loadTokenService();
    const accessToken = tokens.signAccessToken({ userId: 'user-1', role: 'CLIENT', sessionId: 'session-1' });
    const refreshToken = tokens.signRefreshToken({ userId: 'user-1', sessionId: 'session-1' });

    expect(tokens.verifyAccessToken(accessToken)).toEqual({ userId: 'user-1', role: 'CLIENT', sessionId: 'session-1' });
    expect(tokens.verifyRefreshToken(refreshToken)).toEqual({ userId: 'user-1', sessionId: 'session-1' });
  });

  it('rejects access and refresh tokens when used for the wrong purpose', async () => {
    const tokens = await loadTokenService();
    const accessToken = tokens.signAccessToken({ userId: 'user-1', role: 'CLIENT', sessionId: 'session-1' });
    const refreshToken = tokens.signRefreshToken({ userId: 'user-1', sessionId: 'session-1' });

    expect(() => tokens.verifyAccessToken(refreshToken)).toThrow();
    expect(() => tokens.verifyRefreshToken(accessToken)).toThrow();
  });

  it('rejects matching access and refresh secrets at startup', async () => {
    process.env.JWT_REFRESH_SECRET = accessSecret;
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    await expect(loadTokenService()).rejects.toThrow('Backend environment validation failed');
  });
});
