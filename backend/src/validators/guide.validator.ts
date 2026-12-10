import { z } from 'zod';
import { queryLimitSchema, ratingQuerySchema } from './common';

export const guideQuerySchema = z.object({
  city: z.string().optional(),
  language: z.string().optional(),
  specialty: z.string().optional(),
  minRating: ratingQuerySchema,
  search: z.string().optional(),
  limit: queryLimitSchema,
  sort: z.enum(['rating_desc', 'reviews_desc']).optional(),
});

export const guideIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const guideUpsertSchema = z.object({
  userId: z.string().uuid().optional().nullable(),
  bio: z.string().min(10),
  translations: z.record(z.string(), z.record(z.string(), z.string())).optional(),
  languages: z.array(z.string().min(1)).min(1),
  specialties: z.array(z.string().min(1)).min(1),
  city: z.string().min(2),
  ratingAvg: z.number().min(0).max(5).optional(),
  reviewsCount: z.number().int().min(0).max(1_000_000_000).optional(),
  hourlyRate: z.number().finite().positive().max(1_000_000).optional().nullable(),
  isAvailable: z.boolean().optional(),
});
