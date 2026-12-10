import { BookingStatus, BookingType, Prisma } from '@prisma/client';
import type { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { asyncHandler } from '../utils/async-handler';
import { calendarDayNumber, diffInDays } from '../utils/date';
import { HttpError } from '../utils/http-error';
import { getRequestLanguage, translatedField } from '../utils/translations';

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

const assertBookingWindowIsAllowed = (type: BookingType, startDate: Date, endDate: Date) => {
  if (type === BookingType.EXPERIENCE) {
    if (endDate <= startDate) {
      throw new HttpError(400, 'Experience check-out must be after check-in');
    }

    if (calendarDayNumber(startDate) < calendarDayNumber(new Date())) {
      throw new HttpError(400, 'startDate must be today or later');
    }

    return;
  }

  if (endDate < startDate) {
    throw new HttpError(400, 'endDate must be on or after startDate');
  }

  if (startDate < new Date()) {
    throw new HttpError(400, 'Guide bookings must start now or later');
  }
};

const bookingTransaction = async <T>(operation: (db: Prisma.TransactionClient) => Promise<T>) => {
  try {
    return await prisma.$transaction(operation, { isolationLevel: 'Serializable' });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2034') {
      throw new HttpError(409, 'Booking availability changed. Please try again.');
    }
    throw error;
  }
};

const assertBookingConflicts = async (db: Prisma.TransactionClient, input: {
  bookingId?: string;
  userId: string;
  type: BookingType;
  guideId?: string | null;
  startDate: Date;
  endDate: Date;
  status: BookingStatus;
}) => {
  if (input.status === BookingStatus.CANCELLED) {
    return;
  }

  const overlapWhere = {
    startDate: { lt: input.endDate },
    endDate: { gt: input.startDate },
    status: { in: [BookingStatus.PENDING, BookingStatus.CONFIRMED] },
    ...(input.bookingId ? { id: { not: input.bookingId } } : {}),
  };

  const conflictingUserBooking = await db.booking.findFirst({
    where: {
      userId: input.userId,
      ...overlapWhere,
    },
  });

  if (conflictingUserBooking) {
    throw new HttpError(409, 'You already have an active booking that overlaps these dates');
  }

  if (input.type !== BookingType.GUIDE || !input.guideId) {
    return;
  }

  const conflictingGuideBooking = await db.booking.findFirst({
    where: {
      guideId: input.guideId,
      type: BookingType.GUIDE,
      ...overlapWhere,
    },
  });

  if (conflictingGuideBooking) {
    throw new HttpError(409, 'This guide is already booked for the selected dates');
  }
};

const calculateBookingTotal = async (db: Prisma.TransactionClient, input: {
  type: BookingType;
  guideId?: string | null;
  experienceId?: string | null;
  startDate: Date;
  endDate: Date;
  guests: number;
}) => {
  assertBookingWindowIsAllowed(input.type, input.startDate, input.endDate);

  if (input.type === BookingType.GUIDE) {
    if (!input.guideId) {
      throw new HttpError(400, 'guideId is required for guide bookings');
    }

    const guide = await db.guide.findUnique({ where: { id: input.guideId } });
    if (!guide) {
      throw new HttpError(404, 'Guide not found');
    }

    if (!guide.isAvailable) {
      throw new HttpError(409, 'Guide is currently unavailable for booking');
    }

    const totalPrice = (guide.hourlyRate ?? 0) * Math.max(1, Math.ceil((input.endDate.getTime() - input.startDate.getTime()) / 3_600_000));

    if (!Number.isFinite(totalPrice) || totalPrice <= 0 || totalPrice > 100_000_000) {
      throw new HttpError(400, 'Unable to calculate totalPrice for this booking');
    }

    return totalPrice;
  }

  if (!input.experienceId) {
    throw new HttpError(400, 'experienceId is required for experience bookings');
  }

  const experience = await db.experience.findUnique({ where: { id: input.experienceId } });
  if (!experience) {
    throw new HttpError(404, 'Experience not found');
  }

  const totalPrice = experience.pricePerNight * diffInDays(input.startDate, input.endDate) * input.guests;

  if (!Number.isFinite(totalPrice) || totalPrice <= 0 || totalPrice > 100_000_000) {
    throw new HttpError(400, 'Unable to calculate totalPrice for this booking');
  }

  return totalPrice;
};

const serializeBooking = (booking: BookingWithRelations, lang = 'en') => ({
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
        title: translatedField(booking.experience.translations, lang, 'title', booking.experience.title),
        location: translatedField(booking.experience.translations, lang, 'location', booking.experience.location),
        price_per_night: booking.experience.pricePerNight,
      }
    : null,
});

export const listBookings = asyncHandler(async (req: Request, res: Response) => {
  const lang = getRequestLanguage(req.query.lang);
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

  res.json({ data: bookings.map((booking) => serializeBooking(booking, lang)) });
});

export const createBooking = asyncHandler(async (req: Request, res: Response) => {
  const startDate = new Date(req.body.startDate);
  const endDate = new Date(req.body.endDate);
  assertBookingWindowIsAllowed(req.body.type, startDate, endDate);

  const booking = await bookingTransaction(async (db) => {
    await assertBookingConflicts(db, {
      userId: req.auth!.userId,
      type: req.body.type,
      guideId: req.body.guideId,
      startDate,
      endDate,
      status: BookingStatus.PENDING,
    });

    const totalPrice = await calculateBookingTotal(db, {
      type: req.body.type,
      guideId: req.body.guideId,
      experienceId: req.body.experienceId,
      startDate,
      endDate,
      guests: req.body.guests,
    });

    return db.booking.create({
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
  });

  res.status(201).json({ data: serializeBooking(booking) });
});

export const updateBooking = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const booking = await bookingTransaction(async (db) => {
    const existing = await db.booking.findUnique({ where: { id } });

    if (!existing) {
      throw new HttpError(404, 'Booking not found');
    }

    if (req.auth!.role !== 'ADMIN' && existing.userId !== req.auth!.userId) {
      throw new HttpError(403, 'You do not have access to this booking');
    }

    const startDate = req.body.startDate ? new Date(req.body.startDate) : existing.startDate;
    const endDate = req.body.endDate ? new Date(req.body.endDate) : existing.endDate;
    const guests = req.body.guests ?? existing.guests;
    let status = req.body.status ?? existing.status;
    if (existing.status === BookingStatus.CANCELLED) {
      throw new HttpError(409, 'Cancelled bookings cannot be changed');
    }
    if (req.body.status && req.body.status !== BookingStatus.CANCELLED &&
        (req.auth!.role !== 'ADMIN' || existing.status !== BookingStatus.PENDING || status !== BookingStatus.CONFIRMED)) {
      throw new HttpError(403, 'Only an administrator can confirm a pending booking');
    }

    const shouldRecalculateTotal = Boolean(req.body.startDate || req.body.endDate || req.body.guests);

    if (shouldRecalculateTotal) {
      assertBookingWindowIsAllowed(existing.type, startDate, endDate);
    }

    if (
      req.auth!.role !== 'ADMIN' &&
      existing.status === BookingStatus.CONFIRMED &&
      shouldRecalculateTotal &&
      status !== BookingStatus.CANCELLED
    ) {
      status = BookingStatus.PENDING;
    }

    if (req.body.status === BookingStatus.CONFIRMED && !shouldRecalculateTotal) {
      await calculateBookingTotal(db, { ...existing, startDate, endDate, guests });
    }

    if (shouldRecalculateTotal || req.body.status) {
      await assertBookingConflicts(db, {
        bookingId: existing.id,
        userId: existing.userId,
        type: existing.type,
        guideId: existing.guideId,
        startDate,
        endDate,
        status,
      });
    }

    return db.booking.update({
      where: { id },
      data: {
        ...(req.body.status || status !== existing.status ? { status } : {}),
        ...(req.body.startDate ? { startDate } : {}),
        ...(req.body.endDate ? { endDate } : {}),
        ...(req.body.guests ? { guests } : {}),
        ...(shouldRecalculateTotal
          ? {
              totalPrice: await calculateBookingTotal(db, {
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
  });

  res.json({ data: serializeBooking(booking) });
});
