import { describe, it, expect } from 'vitest';
import { applyAction } from '../src/engine/game';
import { makeState, mv, ok, at } from './helpers';

const kings = ['yellow king a4', 'green king h8', 'red king d8', 'black king e1'];

describe('promotion', () => {
  it('a pawn reaching the far edge promotes to a lost piece type', () => {
    let s = ok(makeState([...kings, 'yellow pawn g2'], { remaining: [5] }), mv('g2', 'h2'));
    expect(s.pendingPromotions[0].options.sort()).toEqual(['boat', 'elephant', 'horse']);
    expect(s.currentPlayer).toBe('yellow'); // turn waits for the choice
    expect(applyAction(s, { type: 'promote', pieceId: s.pendingPromotions[0].pieceId, to: 'king' as never }).ok).toBe(false);
    s = ok(s, { type: 'promote', pieceId: s.pendingPromotions[0].pieceId, to: 'horse' });
    expect(at(s, 'h2')?.type).toBe('horse');
    expect(s.currentPlayer).toBe('black');
  });
  it('a pawn waits, immobile, when nothing is missing', () => {
    const s = ok(makeState([...kings, 'yellow pawn g2', 'yellow elephant a3', 'yellow horse a2', 'yellow boat a1'], { remaining: [5] }), mv('g2', 'h2'));
    expect(s.pendingPromotions).toEqual([]);
    expect(at(s, 'h2')?.type).toBe('pawn');
  });
  it('a waiting pawn becomes promotable as soon as a matching piece is captured', () => {
    const pieces = [...kings, 'yellow pawn h2', 'yellow elephant a3', 'yellow horse d1', 'yellow boat a1', 'black elephant d7'];
    let s = ok(makeState(pieces, { current: 'black', remaining: [4] }), mv('d7', 'd1'));
    expect(s.pendingPromotions).toHaveLength(1);
    expect(s.pendingPromotions[0]).toMatchObject({ owner: 'yellow', options: ['horse'] });
    expect(applyAction(s, { type: 'skip', value: 4 }).ok).toBe(false); // must resolve first
    s = ok(s, { type: 'promote', pieceId: s.pendingPromotions[0].pieceId, to: 'horse' });
    expect(at(s, 'h2')?.type).toBe('horse');
    expect(s.currentPlayer).toBe('green');
  });
});
