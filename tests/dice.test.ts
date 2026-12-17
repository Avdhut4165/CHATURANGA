import { describe, it, expect } from 'vitest';
import { rollDie, rollDice, DIE_TO_PIECES, eligibleTypes } from '../src/engine/dice';

describe('dice', () => {
  it('produces all four outcomes 2,3,4,5', () => {
    expect([0, 0.25, 0.5, 0.75, 0.9999].map(x => rollDie(() => x))).toEqual([2, 3, 4, 5, 5]);
  });
  it('gives each outcome equal probability', () => {
    const c: Record<number, number> = { 2: 0, 3: 0, 4: 0, 5: 0 };
    for (let i = 0; i < 4000; i++) c[rollDie(() => i / 4000)]++;
    expect(Object.values(c)).toEqual([1000, 1000, 1000, 1000]);
  });
  it('rolls two independent dice using two separate draws', () => {
    const seq = [0, 0.99]; let n = 0;
    expect(rollDice(() => seq[n++])).toEqual([2, 5]);
    expect(n).toBe(2);
  });
  it('maps dice to pieces: 2 boat, 3 horse, 4 elephant, 5 pawn/king', () => {
    expect(DIE_TO_PIECES).toEqual({ 2: ['boat'], 3: ['horse'], 4: ['elephant'], 5: ['pawn', 'king'] });
    expect(eligibleTypes([5, 5]).sort()).toEqual(['king', 'pawn']);
    expect(eligibleTypes([2, 4]).sort()).toEqual(['boat', 'elephant']);
  });
});
