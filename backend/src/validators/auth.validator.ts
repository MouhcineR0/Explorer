import { z } from 'zod';
import { UserRole } from '@prisma/client';

export const signupSchema = z.object({
  firstname: z.string().trim().min(2),
  lastname: z.string().trim().min(2),
  email: z.string().email().transform((value) => value.toLowerCase()),
  password: z.string().min(8),
  phone: z.string().trim().optional(),
  avatarUrl: z.string().url().optional(),
  role: z.nativeEnum(UserRole).optional(),
});

export const loginSchema = z.object({
  email: z.string().email().transform((value) => value.toLowerCase()),
  password: z.string().min(1),
});

export const refreshSchema = z.object({
  refreshToken: z.string().min(1),
});

export const logoutSchema = z.object({
  refreshToken: z.string().min(1).optional(),
});
