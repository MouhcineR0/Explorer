import { z } from 'zod';

export const createWishlistSchema = z.object({
  experienceId: z.string().uuid(),
});

export const wishlistExperienceParamSchema = z.object({
  experienceId: z.string().uuid(),
});
