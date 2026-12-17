import type { DieValue, PieceType } from '../types/game.types';

export const DIE_VALUES: DieValue[] = [2, 3, 4, 5];
export const DIE_TO_PIECES: Record<DieValue, PieceType[]> = { 2: ['boat'], 3: ['horse'], 4: ['elephant'], 5: ['pawn', 'king'] };
export const PIECE_TO_DIE: Record<PieceType, DieValue> = { boat: 2, horse: 3, elephant: 4, pawn: 5, king: 5 };

/** One four-outcome die; each outcome has probability 1/4. */
export function rollDie(rng: () => number = Math.random): DieValue {
  return DIE_VALUES[Math.min(3, Math.floor(rng() * 4))];
}
/** Two independent dice (two separate rng draws). */
export function rollDice(rng: () => number = Math.random): [DieValue, DieValue] {
  const a = rollDie(rng); const b = rollDie(rng);
  return [a, b];
}
export function eligibleTypes(values: DieValue[]): PieceType[] {
  return [...new Set(values.flatMap(v => DIE_TO_PIECES[v]))];
}
