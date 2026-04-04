import { z } from 'zod';
import { BookingStatus, BookingType } from '@prisma/client';

export const bookingIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const createBookingSchema = z.object({
  type: z.nativeEnum(BookingType),
  guideId: z.string().uuid().optional(),
  experienceId: z.string().uuid().optional(),
  startDate: z.iso.datetime(),
  endDate: z.iso.datetime(),
  guests: z.number().int().positive().default(1),
  totalPrice: z.number().positive().optional(),
});

export const updateBookingSchema = z.object({
  status: z.nativeEnum(BookingStatus).optional(),
  startDate: z.iso.datetime().optional(),
  endDate: z.iso.datetime().optional(),
  guests: z.number().int().positive().optional(),
});
