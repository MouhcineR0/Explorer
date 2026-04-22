import { BookingStatus, BookingType, Prisma } from '@prisma/client';
import type { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { asyncHandler } from '../utils/async-handler';
import { diffInDays } from '../utils/date';
import { HttpError } from '../utils/http-error';

type BookingWithRelations = Prisma.BookingGetPayload<{
  include: {
    guide: {
      include: {
        user: {
          select: {
            firstname: true;
            lastname: true;
          };
        };
      };
    };
    experience: true;
  };
}>;

const calculateBookingTotal = async (input: {
  type: BookingType;
  guideId?: string | null;
  experienceId?: string | null;
  startDate: Date;
  endDate: Date;
  guests: number;
}) => {
  if (input.endDate < input.startDate) {
    throw new HttpError(400, 'endDate must be on or after startDate');
  }

  if (input.type === BookingType.GUIDE) {
    if (!input.guideId) {
      throw new HttpError(400, 'guideId is required for guide bookings');
    }

    const guide = await prisma.guide.findUnique({ where: { id: input.guideId } });
    if (!guide) {
      throw new HttpError(404, 'Guide not found');
    }

    const totalPrice = (guide.hourlyRate ?? 0) * diffInDays(input.startDate, input.endDate);

    if (totalPrice <= 0) {
      throw new HttpError(400, 'Unable to calculate totalPrice for this booking');
    }

    return totalPrice;
  }

  if (!input.experienceId) {
    throw new HttpError(400, 'experienceId is required for experience bookings');
  }

  const experience = await prisma.experience.findUnique({ where: { id: input.experienceId } });
  if (!experience) {
    throw new HttpError(404, 'Experience not found');
  }

  const totalPrice = experience.pricePerNight * diffInDays(input.startDate, input.endDate) * input.guests;

  if (totalPrice <= 0) {
    throw new HttpError(400, 'Unable to calculate totalPrice for this booking');
  }

  return totalPrice;
};

const serializeBooking = (booking: BookingWithRelations) => ({
  id: booking.id,
  user_id: booking.userId,
  type: booking.type.toLowerCase(),
  guide_id: booking.guideId,
  experience_id: booking.experienceId,
  start_date: booking.startDate,
  end_date: booking.endDate,
  guests: booking.guests,
  total_price: booking.totalPrice,
  status: booking.status.toLowerCase(),
  created_at: booking.createdAt,
  updated_at: booking.updatedAt,
  guide: booking.guide
    ? {
        id: booking.guide.id,
        city: booking.guide.city,
        hourly_rate: booking.guide.hourlyRate,
        name: booking.guide.user ? `${booking.guide.user.firstname} ${booking.guide.user.lastname}` : 'Local Guide',
      }
    : null,
  experience: booking.experience
    ? {
        id: booking.experience.id,
        title: booking.experience.title,
        location: booking.experience.location,
        price_per_night: booking.experience.pricePerNight,
      }
    : null,
});

export const listBookings = asyncHandler(async (req: Request, res: Response) => {
  const bookings = await prisma.booking.findMany({
    where: req.auth!.role === 'ADMIN' ? undefined : { userId: req.auth!.userId },
    include: {
      guide: {
        include: {
          user: {
            select: {
              firstname: true,
              lastname: true,
            },
          },
        },
      },
      experience: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ data: bookings.map((booking) => serializeBooking(booking)) });
});

export const createBooking = asyncHandler(async (req: Request, res: Response) => {
  const startDate = new Date(req.body.startDate);
  const endDate = new Date(req.body.endDate);
  const totalPrice = await calculateBookingTotal({
    type: req.body.type,
    guideId: req.body.guideId,
    experienceId: req.body.experienceId,
    startDate,
    endDate,
    guests: req.body.guests,
  });

  const booking = await prisma.booking.create({
    data: {
      userId: req.auth!.userId,
      type: req.body.type,
      guideId: req.body.type === BookingType.GUIDE ? req.body.guideId : null,
      experienceId: req.body.type === BookingType.EXPERIENCE ? req.body.experienceId : null,
      startDate,
      endDate,
      guests: req.body.guests,
      totalPrice,
      status: BookingStatus.PENDING,
    },
    include: {
      guide: {
        include: {
          user: {
            select: {
              firstname: true,
              lastname: true,
            },
          },
        },
      },
      experience: true,
    },
  });

  res.status(201).json({ data: serializeBooking(booking) });
});

export const updateBooking = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const existing = await prisma.booking.findUnique({ where: { id } });

  if (!existing) {
    throw new HttpError(404, 'Booking not found');
  }

  if (req.auth!.role !== 'ADMIN' && existing.userId !== req.auth!.userId) {
    throw new HttpError(403, 'You do not have access to this booking');
  }

  const startDate = req.body.startDate ? new Date(req.body.startDate) : existing.startDate;
  const endDate = req.body.endDate ? new Date(req.body.endDate) : existing.endDate;
  const guests = req.body.guests ?? existing.guests;
  const shouldRecalculateTotal = Boolean(req.body.startDate || req.body.endDate || req.body.guests);

  const booking = await prisma.booking.update({
    where: { id },
    data: {
      ...(req.body.status ? { status: req.body.status } : {}),
      ...(req.body.startDate ? { startDate } : {}),
      ...(req.body.endDate ? { endDate } : {}),
      ...(req.body.guests ? { guests } : {}),
      ...(shouldRecalculateTotal
        ? {
            totalPrice: await calculateBookingTotal({
              type: existing.type,
              guideId: existing.guideId,
              experienceId: existing.experienceId,
              startDate,
              endDate,
              guests,
            }),
          }
        : {}),
    },
    include: {
      guide: {
        include: {
          user: {
            select: {
              firstname: true,
              lastname: true,
            },
          },
        },
      },
      experience: true,
    },
  });

  res.json({ data: serializeBooking(booking) });
});
