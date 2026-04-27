import { BookingStatus } from '@prisma/client';
import type { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { asyncHandler } from '../utils/async-handler';
import { parsePositiveInt } from '../utils/pagination';
import { getRequestLanguage, translatedField } from '../utils/translations';

const serializeUser = (user: {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  role: string;
  phone: string | null;
  avatarUrl: string | null;
  createdAt: Date;
}) => ({
  id: user.id,
  firstname: user.firstname,
  lastname: user.lastname,
  email: user.email,
  role: user.role,
  phone: user.phone,
  avatar_url: user.avatarUrl,
  created_at: user.createdAt,
});

export const getAdminStats = asyncHandler(async (_req: Request, res: Response) => {
  const [totalUsers, totalBookings, pendingBookings, totalGuides, totalAgencies, totalExperiences, confirmedBookings] =
    await Promise.all([
      prisma.user.count(),
      prisma.booking.count(),
      prisma.booking.count({ where: { status: BookingStatus.PENDING } }),
      prisma.guide.count(),
      prisma.agency.count(),
      prisma.experience.count(),
      prisma.booking.count({ where: { status: BookingStatus.CONFIRMED } }),
    ]);

  const revenue = await prisma.booking.aggregate({
    where: { status: { in: [BookingStatus.PENDING, BookingStatus.CONFIRMED] } },
    _sum: { totalPrice: true },
  });

  res.json({
    data: {
      total_users: totalUsers,
      total_bookings: totalBookings,
      pending_bookings: pendingBookings,
      confirmed_bookings: confirmedBookings,
      total_guides: totalGuides,
      total_agencies: totalAgencies,
      total_experiences: totalExperiences,
      gross_revenue: revenue._sum.totalPrice ?? 0,
    },
  });
});

export const listAdminUsers = asyncHandler(async (req: Request, res: Response) => {
  const limit = Math.min(parsePositiveInt(req.query.limit, 20), 100);

  const users = await prisma.user.findMany({
    select: {
      id: true,
      firstname: true,
      lastname: true,
      email: true,
      role: true,
      phone: true,
      avatarUrl: true,
      createdAt: true,
    },
    take: limit,
    orderBy: { createdAt: 'desc' },
  });

  res.json({ data: users.map(serializeUser) });
});

export const listAdminBookings = asyncHandler(async (req: Request, res: Response) => {
  const limit = Math.min(parsePositiveInt(req.query.limit, 20), 100);
  const lang = getRequestLanguage(req.query.lang);

  const bookings = await prisma.booking.findMany({
    take: limit,
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: {
          id: true,
          firstname: true,
          lastname: true,
          email: true,
        },
      },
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

  res.json({
    data: bookings.map((booking) => ({
      id: booking.id,
      type: booking.type.toLowerCase(),
      status: booking.status.toLowerCase(),
      start_date: booking.startDate,
      end_date: booking.endDate,
      guests: booking.guests,
      total_price: booking.totalPrice,
      created_at: booking.createdAt,
      user: {
        id: booking.user.id,
        name: `${booking.user.firstname} ${booking.user.lastname}`,
        email: booking.user.email,
      },
      guide: booking.guide
        ? {
            id: booking.guide.id,
            name: booking.guide.user ? `${booking.guide.user.firstname} ${booking.guide.user.lastname}` : 'Local Guide',
            city: booking.guide.city,
          }
        : null,
      experience: booking.experience
        ? {
            id: booking.experience.id,
            title: translatedField(booking.experience.translations, lang, 'title', booking.experience.title),
            location: translatedField(booking.experience.translations, lang, 'location', booking.experience.location),
          }
        : null,
    })),
  });
});
