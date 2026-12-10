import { z } from 'zod';
import { BookingStatus, BookingType } from '@prisma/client';

export const bookingIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const createBookingSchema = z.object({
  type: z.nativeEnum(BookingType),
  guideId: z.string().uuid().optional(),
  experienceId: z.string().uuid().optional(),
  startDate: z.iso.datetime({ offset: true }),
  endDate: z.iso.datetime({ offset: true }),
  guests: z.number().int().positive().max(100).default(1),
  totalPrice: z.number().positive().max(1_000_000).optional(),
});

export const updateBookingSchema = z.object({
  status: z.nativeEnum(BookingStatus).optional(),
  startDate: z.iso.datetime({ offset: true }).optional(),
  endDate: z.iso.datetime({ offset: true }).optional(),
  guests: z.number().int().positive().max(100).optional(),
});
