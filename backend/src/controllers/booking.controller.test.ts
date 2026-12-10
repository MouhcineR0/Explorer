import { BookingStatus, BookingType } from '@prisma/client';
import type { NextFunction, Request, Response } from 'express';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { HttpError } from '../utils/http-error';

const { prismaMock } = vi.hoisted(() => ({
  prismaMock: {
    $transaction: vi.fn(),
    guide: {
      findUnique: vi.fn(),
    },
    experience: {
      findUnique: vi.fn(),
    },
    booking: {
      create: vi.fn(),
      findFirst: vi.fn(),
      findMany: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
    },
  },
}));

vi.mock('../config/prisma', () => ({
  prisma: prismaMock,
}));

import { createBooking, updateBooking } from './booking.controller';

type HandlerResult = {
  statusCode: number;
  body?: unknown;
  error?: unknown;
};

const createResponse = (resolve: (result: HandlerResult) => void) => {
  let statusCode = 200;

  const res = {
    status: vi.fn().mockImplementation((code: number) => {
      statusCode = code;
      return res;
    }),
    json: vi.fn().mockImplementation((body: unknown) => {
      resolve({ statusCode, body });
      return res;
    }),
    send: vi.fn().mockImplementation((body?: unknown) => {
      resolve({ statusCode, body });
      return res;
    }),
  } as unknown as Response;

  return res;
};

const runHandler = (handler: (req: Request, res: Response, next: NextFunction) => void, req: Partial<Request>) =>
  new Promise<HandlerResult>((resolve) => {
    const res = createResponse(resolve);
    const next: NextFunction = (error?: unknown) => {
      resolve({ statusCode: 500, error });
    };

    handler(req as Request, res, next);
  });

const baseGuide = {
  id: 'guide-1',
  city: 'Marrakech',
  hourlyRate: 25,
  isAvailable: true,
};

const baseExperience = {
  id: 'experience-1',
  title: 'Desert Glamping',
  location: 'Agafay Desert',
  pricePerNight: 120,
};

const bookingResponseFromCreate = (data: Record<string, unknown>) => ({
  id: 'booking-1',
  userId: String(data.userId),
  type: data.type,
  guideId: data.guideId ?? null,
  experienceId: data.experienceId ?? null,
  startDate: data.startDate,
  endDate: data.endDate,
  guests: data.guests,
  totalPrice: data.totalPrice,
  status: data.status,
  createdAt: new Date('2026-01-01T00:00:00.000Z'),
  updatedAt: new Date('2026-01-01T00:00:00.000Z'),
  guide: data.guideId
    ? {
        ...baseGuide,
        user: { firstname: 'Guide', lastname: 'One' },
      }
    : null,
  experience: data.experienceId ? baseExperience : null,
});

describe('booking.controller', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-04-01T12:00:00Z'));
    prismaMock.$transaction.mockImplementation((operation) => operation(prismaMock));
  });

  afterEach(() => { vi.useRealTimers(); });

  it.each([
    ['CLIENT', BookingStatus.PENDING, 403],
    ['ADMIN', BookingStatus.CANCELLED, 409],
  ] as const)('rejects confirmation by %s of a %s booking', async (role, status, expected) => {
    prismaMock.booking.findUnique.mockResolvedValueOnce({ id: 'booking-1', userId: 'user-1', status });
    const result = await runHandler(updateBooking, {
      auth: { userId: 'user-1', role },
      params: { id: 'booking-1' },
      body: { status: BookingStatus.CONFIRMED },
    } as Partial<Request>);
    expect(result.error).toMatchObject({ statusCode: expected });
    expect(prismaMock.booking.update).not.toHaveBeenCalled();
  });

  it('calculates guide booking total on the server and ignores client totalPrice', async () => {
    prismaMock.booking.findFirst.mockResolvedValueOnce(null).mockResolvedValueOnce(null);
    prismaMock.guide.findUnique.mockResolvedValue(baseGuide);
    prismaMock.booking.create.mockImplementation(async ({ data }: { data: Record<string, unknown> }) =>
      bookingResponseFromCreate(data),
    );

    const result = await runHandler(createBooking, {
      auth: { userId: 'user-1', role: 'CLIENT' },
      body: {
        type: BookingType.GUIDE,
        guideId: 'guide-1',
        startDate: '2026-05-01T00:00:00.000Z',
        endDate: '2026-05-01T02:00:00.000Z',
        guests: 2,
        totalPrice: 1,
      },
    } as Partial<Request>);

    expect(result.error).toBeUndefined();
    expect(result.statusCode).toBe(201);
    expect(prismaMock.booking.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          totalPrice: 50,
          status: BookingStatus.PENDING,
        }),
      }),
    );
    expect(result.body).toEqual(
      expect.objectContaining({
        data: expect.objectContaining({
          total_price: 50,
          status: 'pending',
        }),
      }),
    );
  });

  it('rejects guide bookings when the guide is unavailable', async () => {
    prismaMock.booking.findFirst.mockResolvedValueOnce(null).mockResolvedValueOnce(null);
    prismaMock.guide.findUnique.mockResolvedValue({ ...baseGuide, isAvailable: false });

    const result = await runHandler(createBooking, {
      auth: { userId: 'user-1', role: 'CLIENT' },
      body: {
        type: BookingType.GUIDE,
        guideId: 'guide-1',
        startDate: '2026-05-01T00:00:00.000Z',
        endDate: '2026-05-02T00:00:00.000Z',
        guests: 1,
      },
    } as Partial<Request>);

    expect(result.error).toBeInstanceOf(HttpError);
    expect((result.error as HttpError).statusCode).toBe(409);
    expect((result.error as Error).message).toBe('Guide is currently unavailable for booking');
    expect(prismaMock.booking.create).not.toHaveBeenCalled();
  });

  it('rejects bookings in the past', async () => {
    const result = await runHandler(createBooking, {
      auth: { userId: 'user-1', role: 'CLIENT' },
      body: {
        type: BookingType.EXPERIENCE,
        experienceId: 'experience-1',
        startDate: '2020-05-01T00:00:00.000Z',
        endDate: '2020-05-02T00:00:00.000Z',
        guests: 1,
      },
    } as Partial<Request>);

    expect(result.error).toBeInstanceOf(HttpError);
    expect((result.error as HttpError).statusCode).toBe(400);
    expect((result.error as Error).message).toBe('startDate must be today or later');
  });

  it('rejects guide bookings that start earlier today', async () => {
    const result = await runHandler(createBooking, {
      auth: { userId: 'user-1', role: 'CLIENT' },
      body: {
        type: BookingType.GUIDE,
        guideId: 'guide-1',
        startDate: '2026-04-01T08:00:00.000Z',
        endDate: '2026-04-01T09:00:00.000Z',
        guests: 1,
      },
    } as Partial<Request>);

    expect(result.error).toMatchObject({ statusCode: 400 });
    expect((result.error as Error).message).toBe('Guide bookings must start now or later');
    expect(prismaMock.booking.findFirst).not.toHaveBeenCalled();
  });

  it('rejects zero-night experience bookings before checking conflicts', async () => {
    const result = await runHandler(createBooking, {
      auth: { userId: 'user-1', role: 'CLIENT' },
      body: {
        type: BookingType.EXPERIENCE,
        experienceId: 'experience-1',
        startDate: '2026-05-01T00:00:00.000Z',
        endDate: '2026-05-01T00:00:00.000Z',
        guests: 1,
      },
    } as Partial<Request>);

    expect(result.error).toMatchObject({ statusCode: 400 });
    expect((result.error as Error).message).toBe('Experience check-out must be after check-in');
    expect(prismaMock.booking.findFirst).not.toHaveBeenCalled();
  });

  it('allows reservations to start exactly when another reservation ends', async () => {
    prismaMock.booking.findFirst.mockResolvedValueOnce(null).mockResolvedValueOnce(null);
    prismaMock.guide.findUnique.mockResolvedValue(baseGuide);
    prismaMock.booking.create.mockImplementation(async ({ data }: { data: Record<string, unknown> }) =>
      bookingResponseFromCreate(data),
    );

    const result = await runHandler(createBooking, {
      auth: { userId: 'user-1', role: 'CLIENT' },
      body: {
        type: BookingType.GUIDE,
        guideId: 'guide-1',
        startDate: '2026-05-01T10:00:00.000Z',
        endDate: '2026-05-01T11:00:00.000Z',
        guests: 1,
      },
    } as Partial<Request>);

    expect(result.error).toBeUndefined();
    expect(prismaMock.booking.findFirst).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          startDate: { lt: new Date('2026-05-01T11:00:00.000Z') },
          endDate: { gt: new Date('2026-05-01T10:00:00.000Z') },
        }),
      }),
    );
  });

  it('rejects overlapping active bookings for the same user', async () => {
    prismaMock.booking.findFirst.mockResolvedValueOnce({ id: 'existing-user-booking' });

    const result = await runHandler(createBooking, {
      auth: { userId: 'user-1', role: 'CLIENT' },
      body: {
        type: BookingType.EXPERIENCE,
        experienceId: 'experience-1',
        startDate: '2026-05-01T00:00:00.000Z',
        endDate: '2026-05-03T00:00:00.000Z',
        guests: 1,
      },
    } as Partial<Request>);

    expect(result.error).toBeInstanceOf(HttpError);
    expect((result.error as HttpError).statusCode).toBe(409);
    expect((result.error as Error).message).toBe('You already have an active booking that overlaps these dates');
    expect(prismaMock.booking.create).not.toHaveBeenCalled();
  });

  it('rejects guide bookings when another active guide booking overlaps', async () => {
    prismaMock.booking.findFirst.mockResolvedValueOnce(null).mockResolvedValueOnce({ id: 'guide-conflict' });

    const result = await runHandler(createBooking, {
      auth: { userId: 'user-2', role: 'CLIENT' },
      body: {
        type: BookingType.GUIDE,
        guideId: 'guide-1',
        startDate: '2026-05-01T00:00:00.000Z',
        endDate: '2026-05-03T00:00:00.000Z',
        guests: 1,
      },
    } as Partial<Request>);

    expect(result.error).toBeInstanceOf(HttpError);
    expect((result.error as HttpError).statusCode).toBe(409);
    expect((result.error as Error).message).toBe('This guide is already booked for the selected dates');
    expect(prismaMock.booking.create).not.toHaveBeenCalled();
  });

  it('recalculates experience totals on update when dates or guests change', async () => {
    prismaMock.booking.findUnique.mockResolvedValue({
      id: 'booking-1',
      userId: 'user-1',
      type: BookingType.EXPERIENCE,
      guideId: null,
      experienceId: 'experience-1',
      startDate: new Date('2026-05-01T00:00:00.000Z'),
      endDate: new Date('2026-05-02T00:00:00.000Z'),
      guests: 1,
      totalPrice: 120,
      status: BookingStatus.PENDING,
    });
    prismaMock.booking.findFirst.mockResolvedValueOnce(null);
    prismaMock.experience.findUnique.mockResolvedValue(baseExperience);
    prismaMock.booking.update.mockImplementation(async ({ data }: { data: Record<string, unknown> }) =>
      bookingResponseFromCreate({
        ...data,
        userId: 'user-1',
        type: BookingType.EXPERIENCE,
        experienceId: 'experience-1',
        status: data.status ?? BookingStatus.PENDING,
      }),
    );

    const result = await runHandler(updateBooking, {
      auth: { userId: 'user-1', role: 'CLIENT' },
      params: { id: 'booking-1' },
      body: {
        startDate: '2026-05-10T00:00:00.000Z',
        endDate: '2026-05-13T00:00:00.000Z',
        guests: 3,
      },
    } as Partial<Request>);

    expect(result.error).toBeUndefined();
    expect(prismaMock.booking.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          totalPrice: 1080,
          guests: 3,
        }),
      }),
    );
    expect(result.body).toEqual(
      expect.objectContaining({
        data: expect.objectContaining({
          total_price: 1080,
        }),
      }),
    );
  });

  it('returns confirmed bookings to pending when a customer changes reservation details', async () => {
    prismaMock.booking.findUnique.mockResolvedValue({
      id: 'booking-1',
      userId: 'user-1',
      type: BookingType.EXPERIENCE,
      guideId: null,
      experienceId: 'experience-1',
      startDate: new Date('2026-05-01T00:00:00.000Z'),
      endDate: new Date('2026-05-02T00:00:00.000Z'),
      guests: 1,
      totalPrice: 120,
      status: BookingStatus.CONFIRMED,
    });
    prismaMock.booking.findFirst.mockResolvedValueOnce(null);
    prismaMock.experience.findUnique.mockResolvedValue(baseExperience);
    prismaMock.booking.update.mockImplementation(async ({ data }: { data: Record<string, unknown> }) =>
      bookingResponseFromCreate({
        ...data,
        userId: 'user-1',
        type: BookingType.EXPERIENCE,
        experienceId: 'experience-1',
      }),
    );

    const result = await runHandler(updateBooking, {
      auth: { userId: 'user-1', role: 'CLIENT' },
      params: { id: 'booking-1' },
      body: { guests: 2 },
    } as Partial<Request>);

    expect(result.error).toBeUndefined();
    expect(prismaMock.booking.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          guests: 2,
          totalPrice: 240,
          status: BookingStatus.PENDING,
        }),
      }),
    );
  });

  it('allows cancelling a booking without running overlap checks', async () => {
    prismaMock.booking.findUnique.mockResolvedValue({
      id: 'booking-1',
      userId: 'user-1',
      type: BookingType.GUIDE,
      guideId: 'guide-1',
      experienceId: null,
      startDate: new Date('2026-05-01T00:00:00.000Z'),
      endDate: new Date('2026-05-02T00:00:00.000Z'),
      guests: 1,
      totalPrice: 25,
      status: BookingStatus.PENDING,
    });
    prismaMock.booking.update.mockImplementation(async ({ data }: { data: Record<string, unknown> }) =>
      bookingResponseFromCreate({
        ...data,
        userId: 'user-1',
        type: BookingType.GUIDE,
        guideId: 'guide-1',
        status: BookingStatus.CANCELLED,
        startDate: new Date('2026-05-01T00:00:00.000Z'),
        endDate: new Date('2026-05-02T00:00:00.000Z'),
        guests: 1,
        totalPrice: 25,
      }),
    );

    const result = await runHandler(updateBooking, {
      auth: { userId: 'user-1', role: 'CLIENT' },
      params: { id: 'booking-1' },
      body: {
        status: BookingStatus.CANCELLED,
      },
    } as Partial<Request>);

    expect(result.error).toBeUndefined();
    expect(prismaMock.booking.findFirst).not.toHaveBeenCalled();
    expect(prismaMock.booking.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          status: BookingStatus.CANCELLED,
        }),
      }),
    );
  });
});
