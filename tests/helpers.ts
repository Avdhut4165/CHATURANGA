import type { DieValue, GameState, PieceType, PlayerId, Square } from '../src/types/game.types';
import { createEmptyBoard } from '../src/engine/board';
import { createGame } from '../src/engine/game';
import { toSquare } from '../src/utils/coordinates';

export const sq = (n: string): Square => toSquare(n);
let id = 0;
/** makeState(['yellow king a4', ...], { remaining: [5, 5] }) builds a mid-turn position. */
export function makeState(pieces: string[], o: { current?: PlayerId; remaining?: DieValue[]; eliminated?: PlayerId[] } = {}): GameState {
  const base = createGame();
  const board = createEmptyBoard();
  for (const spec of pieces) {
    const [owner, type, at] = spec.split(' ');
    const s = toSquare(at);
    board[s.row][s.col] = { id: `${owner}-${type}-${++id}`, owner: owner as PlayerId, type: type as PieceType };
  }
  const players = { ...base.players };
  for (const e of o.eliminated ?? []) players[e] = { ...players[e], eliminated: true };
  const remaining = o.remaining ?? [2, 3, 4, 5];
  return { ...base, board, players, currentPlayer: o.current ?? 'yellow', phase: 'move', rolled: remaining, remaining };
}
export const names = (ss: Square[]) => ss.map(s => 'abcdefgh'[s.col] + (s.row + 1)).sort();

import { applyAction } from '../src/engine/game';
import type { Action } from '../src/types/game.types';
export function ok(s: GameState, a: Action): GameState {
  const r = applyAction(s, a);
  if (!r.ok) throw new Error(r.error);
  return r.state;
}
export const mv = (from: string, to: string): Action => ({ type: 'move', from: sq(from), to: sq(to) });
export const at = (s: GameState, n: string) => { const q = sq(n); return s.board[q.row][q.col]; };
