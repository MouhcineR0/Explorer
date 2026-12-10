import jwt from 'jsonwebtoken';
import { env } from '../config/env';

const ISSUER = 'explorer-backend';
const ACCESS_AUDIENCE = 'explorer-api';
const REFRESH_AUDIENCE = 'explorer-auth';

type AccessTokenPayload = {
  userId: string;
  role: string;
  sessionId: string;
};

type RefreshTokenPayload = {
  userId: string;
  sessionId: string;
};

type TokenPayload = jwt.JwtPayload & {
  type?: unknown;
  userId?: unknown;
  role?: unknown;
  sessionId?: unknown;
};

const verifyToken = (token: string, secret: string, audience: string, type: 'access' | 'refresh') => {
  const payload = jwt.verify(token, secret, {
    algorithms: ['HS256'],
    audience,
    issuer: ISSUER,
  }) as TokenPayload;

  if (payload.type !== type || typeof payload.userId !== 'string' || !payload.userId) {
    throw new Error('Invalid token payload');
  }

  return payload;
};

export const signAccessToken = (payload: AccessTokenPayload) =>
  jwt.sign({ ...payload, type: 'access' }, env.JWT_SECRET, {
    algorithm: 'HS256',
    audience: ACCESS_AUDIENCE,
    issuer: ISSUER,
    expiresIn: env.ACCESS_TOKEN_TTL as jwt.SignOptions['expiresIn'],
  });

export const verifyAccessToken = (token: string): AccessTokenPayload => {
  const payload = verifyToken(token, env.JWT_SECRET, ACCESS_AUDIENCE, 'access');

  if (typeof payload.role !== 'string' || !payload.role || typeof payload.sessionId !== 'string' || !payload.sessionId) {
    throw new Error('Invalid access token payload');
  }

  return { userId: payload.userId as string, role: payload.role, sessionId: payload.sessionId };
};

export const signRefreshToken = (payload: RefreshTokenPayload) =>
  jwt.sign({ ...payload, type: 'refresh' }, env.JWT_REFRESH_SECRET, {
    algorithm: 'HS256',
    audience: REFRESH_AUDIENCE,
    issuer: ISSUER,
    expiresIn: `${env.REFRESH_TOKEN_TTL_DAYS}d` as jwt.SignOptions['expiresIn'],
  });

export const verifyRefreshToken = (token: string): RefreshTokenPayload => {
  const payload = verifyToken(token, env.JWT_REFRESH_SECRET, REFRESH_AUDIENCE, 'refresh');

  if (typeof payload.sessionId !== 'string' || !payload.sessionId) {
    throw new Error('Invalid refresh token payload');
  }

  return { userId: payload.userId as string, sessionId: payload.sessionId };
};
