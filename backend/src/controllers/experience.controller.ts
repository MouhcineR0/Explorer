import type { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { asyncHandler } from '../utils/async-handler';
import { HttpError } from '../utils/http-error';
import { parsePositiveInt } from '../utils/pagination';
import { getRequestLanguage, translatedField } from '../utils/translations';

export const listExperiences = asyncHandler(async (req: Request, res: Response) => {
  const { category, location, search } = req.query as Record<string, string | undefined>;
  const lang = getRequestLanguage(req.query.lang);
  const minPrice = req.query.minPrice ? Number(req.query.minPrice) : undefined;
  const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : undefined;
  const featured = req.query.featured === 'true' ? true : req.query.featured === 'false' ? false : undefined;
  const limit = parsePositiveInt(req.query.limit, 20);

  const experiences = await prisma.experience.findMany({
    where: {
      ...(category ? { category: { contains: category, mode: 'insensitive' as const } } : {}),
      ...(location ? { location: { contains: location, mode: 'insensitive' as const } } : {}),
      ...(typeof featured === 'boolean' ? { isFeatured: featured } : {}),
      ...((Number.isFinite(minPrice) || Number.isFinite(maxPrice))
        ? {
            pricePerNight: {
              ...(Number.isFinite(minPrice) ? { gte: minPrice } : {}),
              ...(Number.isFinite(maxPrice) ? { lte: maxPrice } : {}),
            },
          }
        : {}),
      ...(search
        ? {
            OR: [
              { title: { contains: search, mode: 'insensitive' as const } },
              { description: { contains: search, mode: 'insensitive' as const } },
              { location: { contains: search, mode: 'insensitive' as const } },
              { category: { contains: search, mode: 'insensitive' as const } },
            ],
          }
        : {}),
    },
    take: limit,
    orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
  });

  res.json({
    data: experiences.map((experience) => ({
      id: experience.id,
      title: translatedField(experience.translations, lang, 'title', experience.title),
      category: translatedField(experience.translations, lang, 'category', experience.category),
      description: translatedField(experience.translations, lang, 'description', experience.description),
      price_per_night: experience.pricePerNight,
      location: translatedField(experience.translations, lang, 'location', experience.location),
      image_url: experience.imageUrl,
      is_featured: experience.isFeatured,
      created_at: experience.createdAt,
      updated_at: experience.updatedAt,
    })),
  });
});

export const getExperienceById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const lang = getRequestLanguage(req.query.lang);

  const experience = await prisma.experience.findUnique({
    where: { id },
  });

  if (!experience) {
    throw new HttpError(404, 'Experience not found');
  }

  res.json({
    data: {
      id: experience.id,
      title: translatedField(experience.translations, lang, 'title', experience.title),
      category: translatedField(experience.translations, lang, 'category', experience.category),
      description: translatedField(experience.translations, lang, 'description', experience.description),
      price_per_night: experience.pricePerNight,
      location: translatedField(experience.translations, lang, 'location', experience.location),
      image_url: experience.imageUrl,
      is_featured: experience.isFeatured,
      created_at: experience.createdAt,
      updated_at: experience.updatedAt,
    },
  });
});

export const createExperience = asyncHandler(async (req: Request, res: Response) => {
  const experience = await prisma.experience.create({ data: req.body });
  res.status(201).json({ data: experience });
});

export const updateExperience = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const existing = await prisma.experience.findUnique({ where: { id } });

  if (!existing) {
    throw new HttpError(404, 'Experience not found');
  }

  const experience = await prisma.experience.update({
    where: { id },
    data: req.body,
  });

  res.json({ data: experience });
});
