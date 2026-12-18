import { useMemo } from 'react';
import type { GameState, PlayerNames } from '../../types/game.types';
import { PLAYERS, TURN_ORDER } from '../../engine/pieces';
import { countPieces } from '../../engine/board';
import { Modal } from '../Modal/Modal';
import { MoveHistory } from '../MoveHistory/MoveHistory';

export function GameResult({ state, names, onAgain, onMenu }: { state: GameState; names: PlayerNames; onAgain: () => void; onMenu: () => void }) {
  const team = state.winner!;
  const bits = useMemo(() => Array.from({ length: 44 }, (_, i) => ({ l: (i * 37) % 100, d: (i % 11) * 0.18, s: 2.4 + (i % 5) * 0.5, c: ['#ff9933', '#ffffff', '#138808', '#f3d98b'][i % 4] })), []);
  const members = TURN_ORDER.filter(p => PLAYERS[p].team === team).map(p => names[p]).join(' & ');
  return (
    <Modal title={`Team ${team} Wins!`} wide>
      <div className="confetti" aria-hidden>{bits.map((b, i) => <i key={i} style={{ left: `${b.l}%`, background: b.c, animationDelay: `${b.d}s`, animationDuration: `${b.s}s` }} />)}</div>
      <p className="result__sub">{members} hold the crown.</p>
      <table className="stats">
        <thead><tr><th>Player</th><th>Team</th><th>Status</th><th>Captures</th><th>Points</th><th>Pieces left</th></tr></thead>
        <tbody>{TURN_ORDER.map(p => {
          const ps = state.players[p]; const left = Object.values(countPieces(state.board, p)).reduce((a, b) => a + b, 0);
          return <tr key={p} className={`row--${p}`}><td>{names[p]}</td><td>{PLAYERS[p].team}</td><td>{ps.eliminated ? 'Eliminated' : 'Survived'}</td>
            <td>{Object.values(ps.captures).reduce((a, b) => a + b, 0)}</td><td>{ps.points}</td><td>{left}</td></tr>;
        })}</tbody>
      </table>
      <div className="result__history"><MoveHistory history={state.history} names={names} limit={0} /></div>
      <div className="btnrow"><button className="btn" onClick={onAgain}>Play Again</button><button className="btn btn--ghost" onClick={onMenu}>Main Menu</button></div>
    </Modal>
  );
}
