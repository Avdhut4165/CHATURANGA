import { describe, it, expect } from 'vitest';
import { applyAction } from '../src/engine/game';
import { makeState, mv, ok, at } from './helpers';

const kings = ['yellow king h1', 'green king h8', 'red king d8', 'black king e1'];

describe('captures', () => {
  it('captures an opponent, removes it, and updates statistics and history', () => {
    const s = ok(makeState([...kings, 'yellow elephant a2', 'black horse a6'], { remaining: [4, 4] }), mv('a2', 'a6'));
    expect(at(s, 'a6')).toMatchObject({ owner: 'yellow', type: 'elephant' });
    expect(s.players.yellow.captures.horse).toBe(1);
    expect(s.players.yellow.points).toBe(3);
    expect(s.history.at(-1)?.captured).toEqual({ type: 'horse', owner: 'black' });
  });
  it('accumulates points across captures (pawn 1 + boat 2)', () => {
    let s = makeState([...kings, 'yellow elephant a2', 'black pawn a3', 'red boat a5', 'black elephant a8'], { remaining: [4, 4] });
    s = ok(s, mv('a2', 'a3'));
    s = ok(s, mv('a3', 'a5'));
    expect(s.players.yellow.points).toBe(3);
  });
  it('teammates cannot capture each other', () => {
    const r = applyAction(makeState([...kings, 'yellow elephant a2', 'green pawn a6'], { remaining: [4] }), mv('a2', 'a6'));
    expect(r.ok).toBe(false);
  });
  it('rejects moves that the dice do not authorise, and moving an opponent\'s piece', () => {
    const base = makeState([...kings, 'yellow king a4', 'black pawn b4'], { remaining: [2, 2] });
    expect(applyAction(base, mv('a4', 'a5')).ok).toBe(false);
    const own = makeState([...kings, 'black pawn b4'], { remaining: [5] });
    expect(applyAction(own, mv('b4', 'b5')).ok).toBe(false);
  });
});
