import type { PieceType } from '../../types/game.types';
import { PIECE_COLORS, type Tint } from './colors';
import { Boat, Elephant, Horse, King, Pawn } from './pieces';

const SHAPES = { pawn: Pawn, king: King, elephant: Elephant, horse: Horse, boat: Boat };
interface Props { type: PieceType; owner: Tint; size?: number | string; title?: string }

/** Custom inline-SVG piece on a gold base plate. Requires <PieceDefs /> once in the page. */
export function ChessPiece({ type, owner, size = '94%', title }: Props) {
  const Shape = SHAPES[type];
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={title ?? `${owner} ${type}`} className="piece-svg">
      <ellipse cx="50" cy="91" rx="32" ry="4.5" fill="#000" opacity=".28" />
      <path d="M20 86 Q20 79 28 78 H72 Q80 79 80 86 Q80 92 72 92 H28 Q20 92 20 86 Z" fill="url(#pc-gold)" stroke="#6b4a0c" strokeWidth="1.6" />
      <path d="M26 82 H74" stroke="#fff6c8" strokeWidth="1.2" opacity=".7" />
      <Shape o={owner} line={PIECE_COLORS[owner].line} />
    </svg>
  );
}
