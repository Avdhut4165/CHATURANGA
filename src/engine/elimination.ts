import type { Board, PlayerId } from '../types/game.types';

/** Removes every remaining piece of an eliminated player. */
export function removePlayerPieces(board: Board, owner: PlayerId): Board {
  return board.map(row => row.map(p => (p && p.owner === owner ? null : p)));
}
