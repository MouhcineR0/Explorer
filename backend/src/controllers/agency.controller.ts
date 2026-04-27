import type { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { asyncHandler } from '../utils/async-handler';
import { HttpError } from '../utils/http-error';
import { getRequestLanguage, translatedField } from '../utils/translations';

const serializeAgency = (agency: Awaited<ReturnType<typeof prisma.agency.findMany>>[number], lang: string) => ({
  ...agency,
  name: translatedField(agency.translations, lang, 'name', agency.name),
  description: translatedField(agency.translations, lang, 'description', agency.description),
  city: translatedField(agency.translations, lang, 'city', agency.city),
});

export const listAgencies = asyncHandler(async (req: Request, res: Response) => {
  const lang = getRequestLanguage(req.query.lang);
  const agencies = await prisma.agency.findMany({
    orderBy: { createdAt: 'desc' },
  });

  res.json({ data: agencies.map((agency) => serializeAgency(agency, lang)) });
});

export const getAgencyById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const lang = getRequestLanguage(req.query.lang);

  const agency = await prisma.agency.findUnique({
    where: { id },
  });

  if (!agency) {
    throw new HttpError(404, 'Agency not found');
  }

  res.json({ data: serializeAgency(agency, lang) });
});

export const createAgency = asyncHandler(async (req: Request, res: Response) => {
  const agency = await prisma.agency.create({ data: req.body });
  res.status(201).json({ data: agency });
});

export const updateAgency = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  const existing = await prisma.agency.findUnique({ where: { id } });

  if (!existing) {
    throw new HttpError(404, 'Agency not found');
  }

  const agency = await prisma.agency.update({
    where: { id },
    data: req.body,
  });

  res.json({ data: agency });
});
