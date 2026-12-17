import { describe, it, expect } from 'vitest';
import { faceAngle, targetAngle } from '../src/utils/diceAngle';

const norm = (a: number) => ((a % 360) + 360) % 360;
describe('dice animation lands on the real result', () => {
  it('ends on the correct face for outcomes 2, 3, 4 and 5 from any starting angle', () => {
    for (const start of [0, -90, 720, 1234, -555]) for (const v of [2, 3, 4, 5]) {
      const end = targetAngle(start, v, 720);
      expect(norm(end)).toBe(norm(faceAngle(v)));
      expect(end - start).toBeGreaterThanOrEqual(720); // always spins at least twice
    }
  });
});
