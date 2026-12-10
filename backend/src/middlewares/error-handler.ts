import { Prisma } from '@prisma/client';
import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../utils/http-error';

export const notFoundHandler = (_req: Request, _res: Response, next: NextFunction) => {
  next(new HttpError(404, 'Route not found'));
};

export const errorHandler = (error: Error, req: Request, res: Response, _next: NextFunction) => {
  console.error('[Explorer API]', {
    message: error.message,
    stack: error.stack,
    method: req.method,
    path: req.originalUrl,
    timestamp: new Date().toISOString(),
  });

  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({
      error: {
        message: error.message,
      },
    });
  }

  const bodyParserError = error as Error & { type?: string };
  if (bodyParserError.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: { message: 'Request body contains invalid JSON' },
    });
  }

  if (bodyParserError.type === 'entity.too.large') {
    return res.status(413).json({
      error: { message: 'Request body is too large' },
    });
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    return res.status(503).json({
      error: {
        message: 'Service temporarily unavailable. Please try again soon.',
      },
    });
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P1001') {
    return res.status(503).json({
      error: {
        message: 'Service temporarily unavailable. Please try again soon.',
      },
    });
  }

  return res.status(500).json({
    error: {
      message: 'Something went wrong. Please try again.',
    },
  });
};
