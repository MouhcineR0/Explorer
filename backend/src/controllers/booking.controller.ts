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

  if (endDate < startDate) {
    throw new HttpError(400, 'endDate must be on or after startDate');
  }

  if (req.body.type === BookingType.GUIDE && !req.body.guideId) {
    throw new HttpError(400, 'guideId is required for guide bookings');
  }

  if (req.body.type === BookingType.EXPERIENCE && !req.body.experienceId) {
    throw new HttpError(400, 'experienceId is required for experience bookings');
  }

  let totalPrice = req.body.totalPrice;

  if (!totalPrice && req.body.type === BookingType.GUIDE) {
    const guide = await prisma.guide.findUnique({ where: { id: req.body.guideId } });
    if (!guide) {
      throw new HttpError(404, 'Guide not found');
    }
    totalPrice = (guide.hourlyRate ?? 0) * diffInDays(startDate, endDate);
  }

  if (!totalPrice && req.body.type === BookingType.EXPERIENCE) {
    const experience = await prisma.experience.findUnique({ where: { id: req.body.experienceId } });
    if (!experience) {
      throw new HttpError(404, 'Experience not found');
    }
    totalPrice = experience.pricePerNight * diffInDays(startDate, endDate) * req.body.guests;
  }

  if (!totalPrice || totalPrice <= 0) {
    throw new HttpError(400, 'Unable to calculate totalPrice for this booking');
  }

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

  const booking = await prisma.booking.update({
    where: { id },
    data: {
      ...(req.body.status ? { status: req.body.status } : {}),
      ...(req.body.startDate ? { startDate: new Date(req.body.startDate) } : {}),
      ...(req.body.endDate ? { endDate: new Date(req.body.endDate) } : {}),
      ...(req.body.guests ? { guests: req.body.guests } : {}),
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
