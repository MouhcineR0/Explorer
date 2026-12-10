import dotenv from 'dotenv';
import path from 'path';
import { z } from 'zod';

dotenv.config({
  path: path.resolve(process.cwd(), '.env'),
});

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  CORS_ORIGIN: z.string().default('http://localhost:8081'),
  ACCESS_TOKEN_TTL: z.string().default('15m'),
  REFRESH_TOKEN_TTL_DAYS: z.coerce.number().int().positive().max(365).default(30),
  STORAGE_BUCKET: z.string().optional(),
}).refine(
  ({ JWT_SECRET, JWT_REFRESH_SECRET }) => JWT_SECRET !== JWT_REFRESH_SECRET,
  { message: 'JWT_SECRET and JWT_REFRESH_SECRET must be different', path: ['JWT_REFRESH_SECRET'] },
);

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid backend environment variables', parsed.error.flatten().fieldErrors);
  throw new Error('Backend environment validation failed');
}

export const env = parsed.data;
export const corsOrigins = env.CORS_ORIGIN.split(',').map((origin) => origin.trim()).filter(Boolean);
