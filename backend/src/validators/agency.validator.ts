import { z } from 'zod';

export const agencyIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const agencyUpsertSchema = z.object({
  name: z.string().min(2),
  logoUrl: z.string().url().optional().nullable(),
  description: z.string().min(10),
  translations: z.record(z.string(), z.record(z.string(), z.string())).optional(),
  websiteUrl: z.string().url().optional().nullable(),
  phone: z.string().optional().nullable(),
  city: z.string().min(2),
  plans: z.record(z.string(), z.unknown()).optional().nullable(),
});
