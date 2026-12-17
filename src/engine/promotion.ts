import type { Board, PendingPromotion, PieceType, PlayerId, PlayerState, Square } from '../types/game.types';
import { toName } from '../utils/coordinates';
import { PLAYERS } from './pieces';
import { cloneBoard } from './captures';
import { countPieces } from './board';

export const PROMOTABLE: PieceType[] = ['elephant', 'horse', 'boat'];

export function isOnPromotionEdge(owner: PlayerId, s: Square): boolean {
  switch (PLAYERS[owner].forward) {
    case 'E': return s.col === 7;
    case 'W': return s.col === 0;
    case 'S': return s.row === 7;
    default: return s.row === 0;
  }
}
/** Elephant/Horse/Boat types the owner currently has none of (i.e. has lost). */
export function missingTypes(board: Board, owner: PlayerId): PieceType[] {
  const c = countPieces(board, owner);
  return PROMOTABLE.filter(t => c[t] === 0);
}
/** Every pawn standing on its final edge whose owner has something to promote to. Waiting pawns appear here once a piece is lost. */
export function findPendingPromotions(board: Board, players: Record<PlayerId, PlayerState>): PendingPromotion[] {
  const out: PendingPromotion[] = [];
  board.forEach((rowArr, row) => rowArr.forEach((p, col) => {
    if (!p || p.type !== 'pawn' || players[p.owner].eliminated || !isOnPromotionEdge(p.owner, { row, col })) return;
    const options = missingTypes(board, p.owner);
    if (options.length) out.push({ pieceId: p.id, owner: p.owner, square: toName({ row, col }), options });
  }));
  return out;
}
export function promotePawn(board: Board, pieceId: string, to: PieceType): Board {
  const next = cloneBoard(board);
  next.forEach((r, i) => r.forEach((p, j) => { if (p && p.id === pieceId) next[i][j] = { ...p, type: to }; }));
  return next;
}
