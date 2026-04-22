import { z } from 'zod';

export const signupSchema = z.object({
  firstname: z.string().trim().min(2),
  lastname: z.string().trim().min(2),
  email: z.string().email().transform((value) => value.toLowerCase()),
  password: z.string().min(8),
  phone: z.string().trim().optional(),
  avatarUrl: z.string().url().optional(),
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

export const updateProfileSchema = z.object({
  firstname: z.string().trim().min(2).optional(),
  lastname: z.string().trim().min(2).optional(),
  phone: z.string().trim().min(6).max(30).optional(),
  avatarUrl: z.string().url().optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(8),
});
