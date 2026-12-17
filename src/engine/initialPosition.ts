import type { PieceType, PlayerId } from '../types/game.types';

/**
 * Each army fills a 2x4 home block (4 pieces on the edge line + 4 pawns beside them):
 * Yellow a-b/1-4, Black e-h/1-2, Green g-h/5-8, Red a-d/7-8. Confirmed by the owner.
 */
export const START_SQUARES: Record<PlayerId, Record<PieceType, string[]>> = {
  yellow: { king: ['a4'], elephant: ['a3'], horse: ['a2'], boat: ['a1'], pawn: ['b1', 'b2', 'b3', 'b4'] },
  black: { king: ['e1'], elephant: ['f1'], horse: ['g1'], boat: ['h1'], pawn: ['e2', 'f2', 'g2', 'h2'] },
  green: { king: ['h5'], elephant: ['h6'], horse: ['h7'], boat: ['h8'], pawn: ['g5', 'g6', 'g7', 'g8'] },
  red: { king: ['d8'], elephant: ['c8'], horse: ['b8'], boat: ['a8'], pawn: ['a7', 'b7', 'c7', 'd7'] },
};

