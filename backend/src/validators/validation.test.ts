import { BookingType } from '@prisma/client';
import { describe, expect, it } from 'vitest';
import { loginSchema, signupSchema, updateProfileSchema } from './auth.validator';
import { createBookingSchema } from './booking.validator';
import { experienceQuerySchema } from './experience.validator';
import { guideQuerySchema } from './guide.validator';

const validSignup = {
  firstname: 'Test',
  lastname: 'User',
  email: 'test@example.com',
};

const validBooking = {
  type: BookingType.GUIDE,
  guideId: '550e8400-e29b-41d4-a716-446655440000',
  startDate: '2026-05-01T00:00:00+01:00',
  endDate: '2026-05-01T02:00:00+01:00',
  guests: 1,
};

describe('request validation', () => {
  it('rejects passwords beyond bcrypt byte limits, including multibyte input', () => {
    expect(signupSchema.safeParse({ ...validSignup, password: 'a'.repeat(73) }).success).toBe(false);
    expect(loginSchema.safeParse({ email: validSignup.email, password: 'a'.repeat(73) }).success).toBe(false);
    expect(signupSchema.safeParse({ ...validSignup, password: '🔑'.repeat(19) }).success).toBe(false);
    expect(signupSchema.safeParse({ ...validSignup, password: '🔑'.repeat(18) }).success).toBe(true);
  });

  it('allows profile contact fields to be cleared explicitly', () => {
    expect(updateProfileSchema.safeParse({ phone: null, avatarUrl: null }).success).toBe(true);
    expect(updateProfileSchema.safeParse({ phone: '' }).success).toBe(false);
  });

  it('accepts ISO offsets and rejects unsafe guest counts', () => {
    expect(createBookingSchema.safeParse(validBooking).success).toBe(true);
    expect(createBookingSchema.safeParse({ ...validBooking, guests: 2_147_483_648 }).success).toBe(false);
  });

  it('rejects malformed numeric filters and invalid page sizes', () => {
    expect(experienceQuerySchema.safeParse({ minPrice: 'abc' }).success).toBe(false);
    expect(experienceQuerySchema.safeParse({ limit: '0.5' }).success).toBe(false);
    expect(experienceQuerySchema.safeParse({ limit: '101' }).success).toBe(false);
    expect(experienceQuerySchema.parse({ limit: '40' }).limit).toBe(40);
    expect(guideQuerySchema.safeParse({ minRating: 'abc' }).success).toBe(false);
  });
});
