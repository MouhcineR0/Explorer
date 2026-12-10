import { z } from 'zod';
import { currentPasswordSchema, newPasswordSchema } from './common';

export const signupSchema = z.object({
  firstname: z.string().trim().min(2),
  lastname: z.string().trim().min(2),
  email: z.string().email().transform((value) => value.toLowerCase()),
  password: newPasswordSchema,
  phone: z.string().trim().optional(),
  avatarUrl: z.string().url().optional(),
});

export const loginSchema = z.object({
  email: z.string().email().transform((value) => value.toLowerCase()),
  password: currentPasswordSchema,
});

export const refreshSchema = z.object({
  refreshToken: z.string().min(1),
});

export const logoutSchema = z.object({
  refreshToken: z.string().min(1).optional(),
});

export const updateProfileSchema = z.object({
  firstname: z.string().trim().min(2).optional(),
  lastname: z.string().trim().min(2).optional(),
  phone: z.string().trim().min(6).max(30).optional().nullable(),
  avatarUrl: z.string().url().optional().nullable(),
});

export const changePasswordSchema = z.object({
  currentPassword: currentPasswordSchema,
  newPassword: newPasswordSchema,
});
