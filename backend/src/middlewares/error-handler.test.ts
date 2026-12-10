import type { NextFunction, Request, Response } from 'express';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { errorHandler } from './error-handler';

const runErrorHandler = (error: Error & { type?: string }) => {
  const res = {
    status: vi.fn(),
    json: vi.fn(),
  } as unknown as Response;
  vi.mocked(res.status).mockReturnValue(res);
  vi.spyOn(console, 'error').mockImplementation(() => undefined);

  errorHandler(error, { method: 'POST', originalUrl: '/api/v1/auth/login' } as Request, res, vi.fn() as NextFunction);

  return res;
};

describe('errorHandler body-parser errors', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('returns 400 for malformed JSON', () => {
    const error = Object.assign(new SyntaxError('Unexpected end of JSON'), { type: 'entity.parse.failed' });
    const res = runErrorHandler(error);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ error: { message: 'Request body contains invalid JSON' } });
  });

  it('returns 413 for an oversized body', () => {
    const error = Object.assign(new Error('Body too large'), { type: 'entity.too.large' });
    const res = runErrorHandler(error);

    expect(res.status).toHaveBeenCalledWith(413);
    expect(res.json).toHaveBeenCalledWith({ error: { message: 'Request body is too large' } });
  });
});
