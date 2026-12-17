import type { Board, Piece, PieceType, PlayerId } from '../types/game.types';
import { BOARD_SIZE, toSquare } from '../utils/coordinates';
import { START_SQUARES } from './initialPosition';

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_SIZE }, () => Array<Piece | null>(BOARD_SIZE).fill(null));
}

export function createInitialBoard(): Board {
  const board = createEmptyBoard();
  for (const owner of Object.keys(START_SQUARES) as PlayerId[]) {
    for (const type of Object.keys(START_SQUARES[owner]) as PieceType[]) {
      START_SQUARES[owner][type].forEach((name, i) => {
        const { row, col } = toSquare(name);
        board[row][col] = { id: `${owner}-${type}-${i + 1}`, owner, type };
      });
    }
  }
  return board;
}

export function countPieces(board: Board, owner: PlayerId): Record<PieceType, number> {
  const counts: Record<PieceType, number> = { king: 0, elephant: 0, horse: 0, boat: 0, pawn: 0 };
  for (const row of board) for (const p of row) if (p && p.owner === owner) counts[p.type]++;
  return counts;
}
