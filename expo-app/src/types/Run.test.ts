import { describe, expect, it } from 'vitest';
import { Run, bucketForDistance, efficiencyIndex, formatPace, paceMinutesPerMile, speedMph } from './Run';

const run = (overrides: Partial<Run> = {}): Run => ({
  id: 'r1',
  date: new Date('2026-01-01'),
  distanceMiles: 3,
  durationSeconds: 1800,
  ...overrides,
});

describe('bucketForDistance', () => {
  it('buckets by mileage', () => {
    expect(bucketForDistance(2.9)).toBe('short');
    expect(bucketForDistance(3)).toBe('medium');
    expect(bucketForDistance(6)).toBe('medium');
    expect(bucketForDistance(6.1)).toBe('long');
  });
});

describe('pace and speed', () => {
  it('computes pace and speed', () => {
    expect(paceMinutesPerMile(run())).toBe(10);
    expect(speedMph(run())).toBe(6);
  });
  it('handles zero distance and duration', () => {
    expect(paceMinutesPerMile(run({ distanceMiles: 0 }))).toBe(0);
    expect(speedMph(run({ durationSeconds: 0 }))).toBe(0);
  });
  it('formats pace', () => {
    expect(formatPace(run())).toBe('10:00 /mi');
  });
});

describe('efficiencyIndex', () => {
  it('is undefined without heart rate', () => {
    expect(efficiencyIndex(run())).toBeUndefined();
  });
  it('scales speed per beat', () => {
    expect(efficiencyIndex(run({ avgHeartRate: 150 }))).toBeCloseTo(4);
  });
});
