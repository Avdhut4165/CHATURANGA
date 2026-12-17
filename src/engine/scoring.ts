import type { PieceType, PlayerState } from '../types/game.types';
import { PIECE_INFO } from './pieces';

export const emptyCaptures = (): Record<PieceType, number> => ({ king: 0, elephant: 0, horse: 0, boat: 0, pawn: 0 });
export function recordCapture(s: PlayerState, type: PieceType): PlayerState {
  return { ...s, captures: { ...s.captures, [type]: s.captures[type] + 1 }, points: s.points + PIECE_INFO[type].points };
}
