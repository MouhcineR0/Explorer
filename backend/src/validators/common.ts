import { z } from 'zod';

const hasValidBcryptLength = (value: string) => Buffer.byteLength(value, 'utf8') <= 72;
const bcryptLengthMessage = 'Password must not exceed 72 UTF-8 bytes';

export const newPasswordSchema = z.string().min(8).refine(hasValidBcryptLength, bcryptLengthMessage);
export const currentPasswordSchema = z.string().min(1).refine(hasValidBcryptLength, bcryptLengthMessage);

export const queryLimitSchema = z.coerce.number().int().min(1).max(100).optional();
export const nonNegativeQueryNumberSchema = z.coerce.number().finite().min(0).max(1_000_000).optional();
export const ratingQuerySchema = z.coerce.number().finite().min(0).max(5).optional();

export const paginationQuerySchema = z.object({
  limit: queryLimitSchema,
});
