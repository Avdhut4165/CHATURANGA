import type { PlayerId, PlayerState, TeamId } from '../types/game.types';
import { PLAYERS } from './pieces';

/** A team wins when both opposing kings have been captured (both opponents eliminated). */
export function getWinner(players: Record<PlayerId, PlayerState>): TeamId | null {
  const out = (t: TeamId) => (Object.keys(players) as PlayerId[]).filter(p => PLAYERS[p].team === t).every(p => players[p].eliminated);
  if (out('B')) return 'A';
  if (out('A')) return 'B';
  return null;
}
