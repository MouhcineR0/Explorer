import { describe, expect, it } from 'vitest';
import { diffInDays } from './date';

describe('diffInDays', () => {
  it('counts calendar nights rather than elapsed 24-hour periods across DST', () => {
    const start = new Date('2026-10-24T23:00:00.000Z');
    const end = new Date('2026-10-26T00:00:00.000Z');

    expect(end.getTime() - start.getTime()).toBe(25 * 60 * 60 * 1000);
    expect(diffInDays(start, end)).toBe(1);
  });

  it('counts multiple calendar nights', () => {
    expect(diffInDays(
      new Date('2026-05-01T00:00:00.000Z'),
      new Date('2026-05-04T00:00:00.000Z'),
    )).toBe(3);
  });
});
