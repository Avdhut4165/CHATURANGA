import type { PlayerId, PlayerState } from '../types/game.types';
import { TURN_ORDER } from './pieces';

export function nextPlayer(current: PlayerId, players: Record<PlayerId, PlayerState>): PlayerId {
  const i = TURN_ORDER.indexOf(current);
  for (let k = 1; k <= TURN_ORDER.length; k++) {
    const p = TURN_ORDER[(i + k) % TURN_ORDER.length];
    if (!players[p].eliminated) return p;
  }
  return current;
}
