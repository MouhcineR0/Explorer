import type { NextFunction, Request, Response } from 'express';
import { HttpError } from '../utils/http-error';

export const notFoundHandler = (_req: Request, _res: Response, next: NextFunction) => {
  next(new HttpError(404, 'Route not found'));
};

export const errorHandler = (error: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({
      error: {
        message: error.message,
      },
    });
  }

  return res.status(500).json({
    error: {
      message: 'Internal server error',
    },
  });
};
