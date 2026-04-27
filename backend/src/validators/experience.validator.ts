import { z } from 'zod';

export const experienceQuerySchema = z.object({
  category: z.string().optional(),
  location: z.string().optional(),
  minPrice: z.string().optional(),
  maxPrice: z.string().optional(),
  search: z.string().optional(),
  featured: z.string().optional(),
  limit: z.string().optional(),
});

export const experienceIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const experienceUpsertSchema = z.object({
  title: z.string().min(2),
  category: z.string().min(2),
  description: z.string().min(10),
  translations: z.record(z.string(), z.record(z.string(), z.string())).optional(),
  pricePerNight: z.number().positive(),
  location: z.string().min(2),
  imageUrl: z.string().url(),
  isFeatured: z.boolean().optional(),
});
