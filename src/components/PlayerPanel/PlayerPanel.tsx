import type { GameState, PlayerId, PlayerNames } from '../../types/game.types';
import { PIECE_INFO, PIECE_ORDER, PLAYERS } from '../../engine/pieces';
import { countPieces } from '../../engine/board';
import { ChessPiece } from '../ChessPiece/ChessPiece';

export function PlayerPanel({ id, state, names }: { id: PlayerId; state: GameState; names: PlayerNames }) {
  const p = PLAYERS[id]; const ps = state.players[id];
  const counts = countPieces(state.board, id);
  const active = state.currentPlayer === id && state.phase !== 'gameover';
  const [label, key] = ps.eliminated ? ['Eliminated', 'out'] : active ? ['To move', 'active'] : ['Waiting', 'waiting'];
  const caps = PIECE_ORDER.filter(t => ps.captures[t]);
  return (
    <section className={`panel panel--${id} ${active ? 'panel--active' : ''} ${ps.eliminated ? 'panel--out' : ''}`} aria-label={`${names[id]} player, ${label}`}>
      <header className="panel__head">
        <span className="panel__badge"><ChessPiece type="king" owner={id} size={34} /></span>
        <div><h2>{names[id]}</h2><p>{p.name} · Team {p.team}</p></div>
        <span className={`pill pill--${key}`}>{label}</span>
      </header>
      <div className="panel__row"><label>Remaining</label>
        <ul>{PIECE_ORDER.map(t => (
          <li key={t} title={`${PIECE_INFO[t].name} (${PIECE_INFO[t].sanskrit})`}><ChessPiece type={t} owner={id} size={26} /><span>×{counts[t]}</span></li>
        ))}</ul></div>
      <div className="panel__row"><label>Captured</label>
        <ul>{caps.length ? caps.map(t => <li key={t} title={PIECE_INFO[t].name}><ChessPiece type={t} owner="neutral" size={26} /><span>×{ps.captures[t]}</span></li>) : <li className="muted">none</li>}</ul>
        <b className="pts">{ps.points} pts</b></div>
      {ps.eliminated && <div className="stamp">Eliminated</div>}
    </section>
  );
}
