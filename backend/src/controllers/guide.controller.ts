import { Prisma } from '@prisma/client';
import type { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { asyncHandler } from '../utils/async-handler';
import { HttpError } from '../utils/http-error';
import { parsePositiveInt } from '../utils/pagination';
import { getRequestLanguage, translatedField } from '../utils/translations';

type GuideWithUser = Prisma.GuideGetPayload<{
  include: {
    user: {
      select: {
        firstname: true;
        lastname: true;
        email: true;
        avatarUrl: true;
      };
    };
  };
}>;

export const listGuides = asyncHandler(async (req: Request, res: Response) => {
  const { city, language, specialty, search, sort } = req.query as Record<string, string | undefined>;
  const lang = getRequestLanguage(req.query.lang);
  const minRating = req.query.minRating ? Number(req.query.minRating) : undefined;
  const limit = parsePositiveInt(req.query.limit, 20);

  const guides = await prisma.guide.findMany({
    where: {
      ...(city ? { city: { contains: city, mode: 'insensitive' as const } } : {}),
      ...(language ? { languages: { has: language } } : {}),
      ...(specialty ? { specialties: { has: specialty } } : {}),
      ...(Number.isFinite(minRating) ? { ratingAvg: { gte: minRating } } : {}),
      ...(search
        ? {
            OR: [
              { city: { contains: search, mode: 'insensitive' as const } },
              { bio: { contains: search, mode: 'insensitive' as const } },
              { specialties: { hasSome: [search] } },
              { languages: { hasSome: [search] } },
              { user: { firstname: { contains: search, mode: 'insensitive' as const } } },
              { user: { lastname: { contains: search, mode: 'insensitive' as const } } },
            ],
          }
        : {}),
    },
    take: limit,
    include: {
      user: {
        select: {
          firstname: true,
          lastname: true,
          avatarUrl: true,
        },
      },
    },
    orderBy:
      sort === 'rating_desc'
        ? { ratingAvg: 'desc' }
        : sort === 'reviews_desc'
          ? { reviewsCount: 'desc' }
          : { createdAt: 'desc' },
  });

  res.json({
    data: guides.map((guide) => ({
      id: guide.id,
      name: guide.user ? `${guide.user.firstname} ${guide.user.lastname}` : 'Local Guide',
      bio: translatedField(guide.translations, lang, 'bio', guide.bio),
      city: translatedField(guide.translations, lang, 'city', guide.city),
      languages: guide.languages,
      specialties: guide.specialties,
      rating_avg: guide.ratingAvg,
      reviews_count: guide.reviewsCount,
      hourly_rate: guide.hourlyRate,
      is_available: guide.isAvailable,
      avatar_url: guide.user?.avatarUrl ?? null,
      created_at: guide.createdAt,
      updated_at: guide.updatedAt,
    })),
  });
});

export const getGuideById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const lang = getRequestLanguage(req.query.lang);

  const guide = await prisma.guide.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          firstname: true,
          lastname: true,
          email: true,
          avatarUrl: true,
        },
      },
    },
  });

  if (!guide) {
    throw new HttpError(404, 'Guide not found');
  }

  const guideWithUser = guide as GuideWithUser;

  res.json({
    data: {
      id: guideWithUser.id,
      user_id: guideWithUser.userId,
      name: guideWithUser.user ? `${guideWithUser.user.firstname} ${guideWithUser.user.lastname}` : 'Local Guide',
      email: guideWithUser.user?.email ?? null,
      bio: translatedField(guideWithUser.translations, lang, 'bio', guideWithUser.bio),
      languages: guideWithUser.languages,
      specialties: guideWithUser.specialties,
      city: translatedField(guideWithUser.translations, lang, 'city', guideWithUser.city),
      rating_avg: guideWithUser.ratingAvg,
      reviews_count: guideWithUser.reviewsCount,
      hourly_rate: guideWithUser.hourlyRate,
      is_available: guideWithUser.isAvailable,
      avatar_url: guideWithUser.user?.avatarUrl ?? null,
      created_at: guideWithUser.createdAt,
      updated_at: guideWithUser.updatedAt,
    },
  });
});

export const createGuide = asyncHandler(async (req: Request, res: Response) => {
  if ((req.body.isAvailable ?? true) && req.body.hourlyRate == null) {
    throw new HttpError(400, 'Available guides must have an hourlyRate');
  }

  const guide = await prisma.guide.create({ data: req.body });
  res.status(201).json({ data: guide });
});

export const updateGuide = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const existing = await prisma.guide.findUnique({ where: { id } });

  if (!existing) {
    throw new HttpError(404, 'Guide not found');
  }

  const isAvailable = req.body.isAvailable ?? existing.isAvailable;
  const hourlyRate = req.body.hourlyRate !== undefined ? req.body.hourlyRate : existing.hourlyRate;
  if (isAvailable && hourlyRate == null) {
    throw new HttpError(400, 'Available guides must have an hourlyRate');
  }

  const guide = await prisma.guide.update({
    where: { id },
    data: req.body,
  });

  res.json({ data: guide });
});
