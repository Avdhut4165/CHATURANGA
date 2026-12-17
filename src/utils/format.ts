import type { MoveRecord, PlayerNames } from '../types/game.types';
import { PIECE_INFO } from '../engine/pieces';

export function describeMove(r: MoveRecord, names: PlayerNames): string {
  const who = names[r.player];
  if (r.skipped) return `${who} skipped a ${r.skipped}`;
  if (r.promotedTo) return `${who}'s pawn on ${r.to} promoted to ${PIECE_INFO[r.promotedTo].name}`;
  let s = `${who} ${PIECE_INFO[r.piece].name} ${r.from}→${r.to}`;
  if (r.captured) s += ` captures ${names[r.captured.owner]} ${PIECE_INFO[r.captured.type].name}`;
  if (r.eliminated) s += ` — ${names[r.eliminated]} eliminated!`;
  return s;
}
