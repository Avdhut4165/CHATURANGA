import type { Square } from '../types/game.types';

export const BOARD_SIZE = 8;
const FILES = 'abcdefgh';

/** 'a4' -> { row: 3, col: 0 }. Rank 1 is the TOP row, as drawn on the physical board. */
export function toSquare(name: string): Square {
  const col = FILES.indexOf(name[0]);
  const row = Number(name.slice(1)) - 1;
  if (col < 0 || row < 0 || row >= BOARD_SIZE) throw new Error(`Invalid square: ${name}`);
  return { row, col };
}

export function toName({ row, col }: Square): string {
  return `${FILES[col]}${row + 1}`;
}
export const FILE_LABELS = FILES.split('');
