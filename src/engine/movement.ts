import type { Board, Direction, Piece, PlayerId, Square } from '../types/game.types';
import { BOARD_SIZE } from '../utils/coordinates';
import { PLAYERS } from './pieces';

export const areTeammates = (a: PlayerId, b: PlayerId) => PLAYERS[a].team === PLAYERS[b].team;
export const inBounds = (r: number, c: number) => r >= 0 && c >= 0 && r < BOARD_SIZE && c < BOARD_SIZE;
export const pieceAt = (b: Board, s: Square) => b[s.row][s.col];

const DELTA: Record<Direction, [number, number]> = { N: [-1, 0], S: [1, 0], E: [0, 1], W: [0, -1] };
const ORTHO: [number, number][] = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const DIAG: [number, number][] = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const L_JUMPS: [number, number][] = [[-2, -1], [-2, 1], [2, -1], [2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2]];

/** A square a piece may land on: empty, or holding an opponent (never a teammate or own piece). */
function canLand(b: Board, p: Piece, r: number, c: number) {
  if (!inBounds(r, c)) return false;
  const t = b[r][c];
  return !t || !areTeammates(t.owner, p.owner);
}

/** Pure geometric legal moves of the piece on `from`; dice are not considered here. */
export function getPieceMoves(board: Board, from: Square): Square[] {
  const p = pieceAt(board, from);
  if (!p) return [];
  const out: Square[] = [];
  const add = (r: number, c: number) => { if (canLand(board, p, r, c)) out.push({ row: r, col: c }); };
  const { row, col } = from;

  switch (p.type) {
    case 'king':
      for (const [dr, dc] of [...ORTHO, ...DIAG]) add(row + dr, col + dc);
      break;
    case 'horse':
      for (const [dr, dc] of L_JUMPS) add(row + dr, col + dc);
      break;
    case 'boat':
      for (const [dr, dc] of DIAG) add(row + 2 * dr, col + 2 * dc);
      break;
    case 'elephant':
      for (const [dr, dc] of ORTHO) {
        let r = row + dr, c = col + dc;
        while (inBounds(r, c)) {
          if (canLand(board, p, r, c)) out.push({ row: r, col: c });
          if (board[r][c]) break; // blocked: cannot pass through any piece
          r += dr; c += dc;
        }
      }
      break;
    case 'pawn': {
      const [fr, fc] = DELTA[PLAYERS[p.owner].forward];
      const r = row + fr, c = col + fc;
      if (inBounds(r, c) && !board[r][c]) out.push({ row: r, col: c });
      const sides: [number, number][] = fr !== 0 ? [[fr, -1], [fr, 1]] : [[-1, fc], [1, fc]];
      for (const [dr, dc] of sides) {
        const rr = row + dr, cc = col + dc;
        if (inBounds(rr, cc)) { const t = board[rr][cc]; if (t && !areTeammates(t.owner, p.owner)) out.push({ row: rr, col: cc }); }
      }
      break;
    }
  }
  return out;
}
