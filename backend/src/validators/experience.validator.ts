import { z } from 'zod';
import { nonNegativeQueryNumberSchema, queryLimitSchema } from './common';

export const experienceQuerySchema = z.object({
  category: z.string().optional(),
  location: z.string().optional(),
  minPrice: nonNegativeQueryNumberSchema,
  maxPrice: nonNegativeQueryNumberSchema,
  search: z.string().optional(),
  featured: z.enum(['true', 'false']).optional(),
  limit: queryLimitSchema,
});

export const experienceIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const experienceUpsertSchema = z.object({
  title: z.string().min(2),
  category: z.string().min(2),
  description: z.string().min(10),
  translations: z.record(z.string(), z.record(z.string(), z.string())).optional(),
  pricePerNight: z.number().finite().positive().max(1_000_000),
  location: z.string().min(2),
  imageUrl: z.string().url(),
  isFeatured: z.boolean().optional(),
});
