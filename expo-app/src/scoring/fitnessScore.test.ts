import { describe, expect, it } from 'vitest';
import { Run } from '../types/Run';
import { currentScore, scoreRuns } from './fitnessScore';

const run = (id: string, day: number, overrides: Partial<Run> = {}): Run => ({
  id,
  date: new Date(2026, 0, day),
  distanceMiles: 3,
  durationSeconds: 1800,
  avgHeartRate: 150,
  ...overrides,
});

describe('scoreRuns', () => {
  it('scores the best run in a bucket at 100', () => {
    const scored = scoreRuns([run('a', 1), run('b', 2, { durationSeconds: 2400 })]);
    expect(scored[0].efficiencyScore).toBe(100);
    expect(scored[1].efficiencyScore).toBeCloseTo(75);
  });
  it('blends efficiency and VO2 when both exist', () => {
    const [a] = scoreRuns([run('a', 1, { vo2Max: 50 })]);
    expect(a.overallScore).toBe(100);
  });
  it('leaves score undefined with no data', () => {
    const [a] = scoreRuns([run('a', 1, { avgHeartRate: undefined })]);
    expect(a.overallScore).toBeUndefined();
  });
});

describe('currentScore', () => {
  it('is undefined for no scored runs', () => {
    expect(currentScore([])).toBeUndefined();
  });
  it('averages the four most recent runs', () => {
    const scored = scoreRuns([1, 2, 3, 4, 5].map((d) => run(`r${d}`, d)));
    expect(currentScore(scored)).toBe(100);
  });
});
