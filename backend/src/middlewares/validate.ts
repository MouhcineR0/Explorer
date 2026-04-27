import type { NextFunction, Request, Response } from 'express';
import type { ZodSchema } from 'zod';

export const validate =
  <T>(schema: ZodSchema<T>, target: 'body' | 'query' | 'params' = 'body') =>
  (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      return res.status(400).json({
        error: {
          message: 'Validation failed',
          details: result.error.flatten(),
        },
      });
    }

    if (target === 'query') {
      Object.assign(req.query, result.data);
    } else {
      req[target] = result.data as Request[typeof target];
    }

    return next();
  };
