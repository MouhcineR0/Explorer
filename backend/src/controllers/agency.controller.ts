import type { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { asyncHandler } from '../utils/async-handler';
import { HttpError } from '../utils/http-error';

export const listAgencies = asyncHandler(async (_req: Request, res: Response) => {
  const agencies = await prisma.agency.findMany({
    orderBy: { createdAt: 'desc' },
  });

  res.json({ data: agencies });
});

export const getAgencyById = asyncHandler(async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };

  const agency = await prisma.agency.findUnique({
    where: { id },
  });

  if (!agency) {
    throw new HttpError(404, 'Agency not found');
  }

  res.json({ data: agency });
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
