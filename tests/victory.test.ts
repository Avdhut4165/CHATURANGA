import { describe, it, expect } from 'vitest';
import { createGame } from '../src/engine/game';
import { getWinner } from '../src/engine/victory';
import { makeState, mv, ok } from './helpers';

describe('victory', () => {
  it('no winner at the start; one eliminated opponent is not enough', () => {
    const g = createGame();
    expect(getWinner(g.players)).toBeNull();
    expect(getWinner({ ...g.players, black: { ...g.players.black, eliminated: true } })).toBeNull();
  });
  it('team A wins when both Black and Red are eliminated', () => {
    const s0 = makeState(['yellow king h1', 'yellow elephant a2', 'red king a6', 'green king h8'], { remaining: [4], eliminated: ['black'] });
    const s = ok(s0, mv('a2', 'a6'));
    expect(s.winner).toBe('A');
    expect(s.phase).toBe('gameover');
  });
  it('team B wins when Yellow and Green are eliminated', () => {
    const s0 = makeState(['black king h1', 'black elephant a2', 'green king a6', 'red king h8'], { current: 'black', remaining: [4], eliminated: ['yellow'] });
    expect(ok(s0, mv('a2', 'a6')).winner).toBe('B');
  });
});
