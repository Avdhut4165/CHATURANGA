import { describe, it, expect } from 'vitest';
import { removePlayerPieces } from '../src/engine/elimination';
import { makeState, mv, ok, at } from './helpers';

describe('elimination', () => {
  it('capturing a king eliminates the player and removes all their pieces', () => {
    const s0 = makeState(['yellow king h1', 'yellow elephant a2', 'black king a6', 'black pawn h8', 'black horse c3', 'green king h5', 'red king d8'], { remaining: [4] });
    const s = ok(s0, mv('a2', 'a6'));
    expect(s.players.black.eliminated).toBe(true);
    expect(at(s, 'h8')).toBeNull();
    expect(at(s, 'c3')).toBeNull();
    expect(s.players.yellow.points).toBe(5);
    expect(s.winner).toBeNull();
  });
  it('removePlayerPieces only touches that owner', () => {
    const b = removePlayerPieces(makeState(['black pawn a1', 'red pawn b1']).board, 'black');
    expect(b.flat().filter(Boolean)).toHaveLength(1);
  });
});
