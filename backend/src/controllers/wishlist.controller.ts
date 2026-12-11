import type { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { asyncHandler } from '../utils/async-handler';
import { getRequestLanguage, translatedField } from '../utils/translations';

export const listWishlist = asyncHandler(async (req: Request, res: Response) => {
  const lang = getRequestLanguage(req.query.lang);
  const items = await prisma.wishlist.findMany({
    where: { userId: req.auth!.userId },
    include: { experience: true },
    orderBy: { createdAt: 'desc' },
  });

  res.json({
    data: items.map((item) => ({
      id: item.id,
      created_at: item.createdAt,
      experience: {
        ...item.experience,
        title: translatedField(item.experience.translations, lang, 'title', item.experience.title),
        description: translatedField(item.experience.translations, lang, 'description', item.experience.description),
        location: translatedField(item.experience.translations, lang, 'location', item.experience.location),
        category: translatedField(item.experience.translations, lang, 'category', item.experience.category),
      },
    })),
  });
});

export const addToWishlist = asyncHandler(async (req: Request, res: Response) => {
  const item = await prisma.wishlist.upsert({
    where: {
      userId_experienceId: {
        userId: req.auth!.userId,
        experienceId: req.body.experienceId,
      },
    },
    update: {},
    create: {
      userId: req.auth!.userId,
      experienceId: req.body.experienceId,
    },
    include: { experience: true },
  });

  res.status(201).json({ data: item });
});

export const removeFromWishlist = asyncHandler(async (req: Request, res: Response) => {
  const { experienceId } = req.params as { experienceId: string };

  await prisma.wishlist.deleteMany({
    where: {
      userId: req.auth!.userId,
      experienceId,
    },
  });

  res.status(204).send();
});
