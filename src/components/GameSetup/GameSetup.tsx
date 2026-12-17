import { useState } from 'react';
import type { PlayerId, PlayerNames } from '../../types/game.types';
import { PLAYERS, TURN_ORDER } from '../../engine/pieces';
import { ChessPiece } from '../ChessPiece/ChessPiece';

export function GameSetup({ initial, onStart, onBack }: { initial: PlayerNames; onStart: (n: PlayerNames) => void; onBack: () => void }) {
  const [names, setNames] = useState<PlayerNames>(initial);
  const set = (id: PlayerId, v: string) => setNames(n => ({ ...n, [id]: v }));
  const start = () => onStart(Object.fromEntries(TURN_ORDER.map(p => [p, names[p].trim() || PLAYERS[p].name])) as PlayerNames);
  return (
    <main className="menu">
      <div className="menu__card menu__card--setup">
        <h1 className="h1-sm">New Game</h1>
        <p className="tagline">Four local players share this device. Play goes clockwise; opposite corners are allies.</p>
        <div className="setup">
          {TURN_ORDER.map((id, i) => (
            <label key={id} className={`setup__row panel--${id}`}>
              <ChessPiece type="king" owner={id} size={36} />
              <span>Seat {i + 1} · Team {PLAYERS[id].team} <small>(Human · local)</small></span>
              <input value={names[id]} maxLength={14} onChange={e => set(id, e.target.value)} aria-label={`${PLAYERS[id].name} player name`} />
            </label>
          ))}
        </div>
        <p className="muted">Team A: Yellow &amp; Green · Team B: Black &amp; Red</p>
        <div className="btnrow"><button className="btn btn--big" onClick={start}>Start Game</button><button className="btn btn--ghost btn--big" onClick={onBack}>Back</button></div>
      </div>
    </main>
  );
}
