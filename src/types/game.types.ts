export type PlayerId = 'yellow' | 'black' | 'green' | 'red';
export type TeamId = 'A' | 'B';
export type PieceType = 'king' | 'elephant' | 'horse' | 'boat' | 'pawn';
export type Direction = 'N' | 'S' | 'E' | 'W';

/** row 0 = top of screen (rank 1), col 0 = left (file a). */
export interface Square { row: number; col: number }
export interface Piece { id: string; owner: PlayerId; type: PieceType }
export type Board = (Piece | null)[][];

export interface PlayerInfo {
  id: PlayerId;
  name: string;
  team: TeamId;
  /** Direction the player's pawns advance (toward the centre / opposite edge). */
  forward: Direction;
}

export type DieValue = 2 | 3 | 4 | 5;
export type Phase = 'roll' | 'move' | 'gameover';

export interface PlayerState {
  eliminated: boolean;
  /** Opponent pieces this player has captured, by type (statistics only). */
  captures: Record<PieceType, number>;
  points: number;
}
export interface PendingPromotion { pieceId: string; owner: PlayerId; square: string; options: PieceType[] }
export interface MoveRecord {
  turn: number; player: PlayerId; piece: PieceType; from: string; to: string;
  captured?: { type: PieceType; owner: PlayerId }; eliminated?: PlayerId; promotedTo?: PieceType; skipped?: DieValue;
}
export interface GameState {
  board: Board;
  players: Record<PlayerId, PlayerState>;
  currentPlayer: PlayerId;
  phase: Phase;
  rolled: DieValue[] | null;
  /** Unused movement opportunities this turn. */
  remaining: DieValue[];
  pendingPromotions: PendingPromotion[];
  winner: TeamId | null;
  history: MoveRecord[];
  turnNumber: number;
}
export type Action =
  | { type: 'roll'; dice: [DieValue, DieValue] }
  | { type: 'move'; from: Square; to: Square }
  | { type: 'skip'; value: DieValue }
  | { type: 'promote'; pieceId: string; to: PieceType };
export type Result = { ok: true; state: GameState } | { ok: false; error: string };

export type PlayerNames = Record<PlayerId, string>;
export interface Settings { sound: boolean; hints: boolean }
