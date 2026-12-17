import type { Board, Piece, Square } from '../types/game.types';

export function cloneBoard(b: Board): Board { return b.map(r => [...r]); }

/** Moves a piece (no legality checks) and returns the new board plus any captured piece. */
export function executeMove(board: Board, from: Square, to: Square) {
  const next = cloneBoard(board);
  const moved = next[from.row][from.col] as Piece;
  const captured = next[to.row][to.col];
  next[to.row][to.col] = moved;
  next[from.row][from.col] = null;
  return { board: next, moved, captured };
}
