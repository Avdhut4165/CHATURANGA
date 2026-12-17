import { describe, it, expect } from 'vitest';
import { applyAction, createGame, legalMovesFor, movableSquares } from '../src/engine/game';
import { nextPlayer } from '../src/engine/turns';
import { makeState, mv, ok, at } from './helpers';

const kings = ['green king h8', 'red king d8', 'black king e1'];

describe('turn management', () => {
  it('rotates Yellow -> Black -> Green -> Red -> Yellow', () => {
    const g = createGame();
    expect(['yellow', 'black', 'green', 'red'].map(p => nextPlayer(p as never, g.players))).toEqual(['black', 'green', 'red', 'yellow']);
  });
  it('skips eliminated players', () => {
    const s = ok(makeState([...kings, 'yellow boat a1'], { remaining: [2], eliminated: ['black'] }), mv('a1', 'c3'));
    expect(s.currentPlayer).toBe('green');
  });
  it('requires a roll before moving, and only one roll per turn', () => {
    const g = createGame();
    expect(applyAction(g, mv('a4', 'a5')).ok).toBe(false);
    const rolled = ok(g, { type: 'roll', dice: [5, 3] });
    expect(rolled.remaining).toEqual([5, 3]);
    expect(applyAction(rolled, { type: 'roll', dice: [2, 2] }).ok).toBe(false);
  });
  it('the same piece may move twice when both dice allow it', () => {
    let s = makeState([...kings, 'yellow king a4'], { remaining: [5, 5] });
    s = ok(s, mv('a4', 'a5'));
    expect(s.currentPlayer).toBe('yellow');
    s = ok(s, mv('a5', 'a6'));
    expect(at(s, 'a6')?.type).toBe('king');
    expect(s.currentPlayer).toBe('black');
    expect(s.phase).toBe('roll');
  });
  it('uses one die per move; the other opportunity remains', () => {
    const s = ok(makeState([...kings, 'yellow king a4', 'yellow boat a1'], { remaining: [5, 2] }), mv('a4', 'a5'));
    expect(s.remaining).toEqual([2]);
    expect(legalMovesFor(s, { row: 0, col: 0 })).toHaveLength(1);
  });
  it('lets a player skip an unavailable opportunity and does not auto-reroll', () => {
    let s = ok(createGame(), { type: 'roll', dice: [2, 2] });
    expect(s.phase).toBe('move'); // no reroll
    s = ok(s, { type: 'skip', value: 2 });
    expect(s.currentPlayer).toBe('yellow');
    s = ok(s, { type: 'skip', value: 2 });
    expect(s.currentPlayer).toBe('black');
  });
  it('rejects skipping a die that was not rolled', () => {
    const s = ok(createGame(), { type: 'roll', dice: [5, 3] });
    expect(applyAction(s, { type: 'skip', value: 4 }).ok).toBe(false);
  });
  it('lists movable squares from the dice', () => {
    const s = ok(createGame(), { type: 'roll', dice: [3, 3] }); // horse only
    expect(movableSquares(s)).toEqual([{ row: 1, col: 0 }]);
  });
});
