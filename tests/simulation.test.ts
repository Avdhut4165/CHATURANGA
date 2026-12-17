import { describe, it, expect } from 'vitest';
import { applyAction, createGame, movableSquares, legalMovesFor } from '../src/engine/game';
import { rollDice } from '../src/engine/dice';
import { PLAYERS } from '../src/engine/pieces';
import type { GameState, PlayerId } from '../src/types/game.types';

function mulberry32(a: number) { return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

function invariants(s: GameState) {
  const pieces = s.board.flat().filter(Boolean) as NonNullable<GameState['board'][0][0]>[];
  expect(new Set(pieces.map(p => p.id)).size).toBe(pieces.length);
  expect(pieces.length).toBeLessThanOrEqual(32);
  for (const id of Object.keys(PLAYERS) as PlayerId[]) {
    const mine = pieces.filter(p => p.owner === id);
    if (s.players[id].eliminated) expect(mine).toHaveLength(0);
    else expect(mine.filter(p => p.type === 'king')).toHaveLength(1); // a king is never lost without elimination
    expect(mine.length).toBeLessThanOrEqual(8);
  }
  expect(s.phase === 'gameover').toBe(s.winner !== null);
  if (s.phase !== 'gameover') expect(s.players[s.currentPlayer].eliminated).toBe(false);
  for (const p of s.pendingPromotions) expect(s.players[p.owner].eliminated).toBe(false);
}

describe('random-play simulation', () => {
  it('plays 300 full random games without rule violations or dead ends', () => {
    let finished = 0, captures = 0, promotions = 0;
    for (let seed = 1; seed <= 300; seed++) {
      const rng = mulberry32(seed);
      let s = createGame();
      for (let step = 0; step < 6000 && s.phase !== 'gameover'; step++) {
        let r;
        if (s.pendingPromotions.length) {
          const p = s.pendingPromotions[0];
          r = applyAction(s, { type: 'promote', pieceId: p.pieceId, to: p.options[Math.floor(rng() * p.options.length)] });
          promotions++;
        } else if (s.phase === 'roll') {
          r = applyAction(s, { type: 'roll', dice: rollDice(rng) });
        } else {
          const from = movableSquares(s);
          if (!from.length) r = applyAction(s, { type: 'skip', value: s.remaining[0] });
          else {
            const f = from[Math.floor(rng() * from.length)];
            const to = legalMovesFor(s, f);
            r = applyAction(s, { type: 'move', from: f, to: to[Math.floor(rng() * to.length)] });
          }
        }
        expect(r.ok, r.ok ? '' : (r as { error: string }).error).toBe(true);
        if (r.ok) { s = r.state; invariants(s); }
      }
      if (s.phase === 'gameover') finished++;
      captures += Object.values(s.players).reduce((n, p) => n + Object.values(p.captures).reduce((a, b) => a + b, 0), 0);
    }
    console.log(`finished ${finished}/300 games, ${captures} captures, ${promotions} promotions`);
    expect(finished).toBeGreaterThan(0);
  });
});
