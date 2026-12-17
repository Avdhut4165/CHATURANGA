import type { PieceType, PlayerId, PlayerInfo } from '../types/game.types';

/** Turn order is clockwise on the board: Yellow -> Black -> Green -> Red. */
export const PLAYERS: Record<PlayerId, PlayerInfo> = {
  yellow: { id: 'yellow', name: 'Yellow', team: 'A', forward: 'E' },
  black: { id: 'black', name: 'Black', team: 'B', forward: 'S' },
  green: { id: 'green', name: 'Green', team: 'A', forward: 'W' },
  red: { id: 'red', name: 'Red', team: 'B', forward: 'N' },
};
export const TURN_ORDER: PlayerId[] = ['yellow', 'black', 'green', 'red'];

export const PIECE_INFO: Record<PieceType, { name: string; sanskrit: string; points: number; count: number }> = {
  king: { name: 'King', sanskrit: 'Raja', points: 5, count: 1 },
  elephant: { name: 'Elephant', sanskrit: 'Gaja', points: 4, count: 1 },
  horse: { name: 'Horse', sanskrit: 'Ashva', points: 3, count: 1 },
  boat: { name: 'Boat', sanskrit: 'Nauka', points: 2, count: 1 },
  pawn: { name: 'Pawn', sanskrit: 'Pada', points: 1, count: 4 },
};
export const PIECE_ORDER: PieceType[] = ['king', 'elephant', 'horse', 'boat', 'pawn'];
