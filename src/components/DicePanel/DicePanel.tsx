import { useEffect, useState } from 'react';
import type { DieValue, GameState, PlayerNames } from '../../types/game.types';
import { DIE_TO_PIECES } from '../../engine/dice';
import { PIECE_INFO } from '../../engine/pieces';
import { faceAngle, targetAngle } from '../../utils/diceAngle';

const FACES: DieValue[] = [2, 3, 4, 5];

/** A traditional four-sided "stick" die: ivory faces 2,3,4,5 with gold inlay and brass end caps. */
function Die({ angle, dim }: { angle: number; dim: boolean }) {
  return (
    <div className={`die3d ${dim ? 'die3d--dim' : ''}`}>
      <div className="die3d__tilt">
        <div className="die3d__cube" style={{ transform: `rotateX(${angle}deg)` }}>
          {FACES.map((n, i) => (
            <div key={n} className="die3d__face" style={{ transform: `rotateX(${i * 90}deg) translateZ(var(--half))` }}><b>{n}</b></div>
          ))}
          <i className="die3d__cap die3d__cap--l" /><i className="die3d__cap die3d__cap--r" />
        </div>
      </div>
    </div>
  );
}

interface Props { state: GameState; rolling: boolean; faces: DieValue[]; names: PlayerNames; noMoves: boolean; onRoll: () => void; onSkip: (v: DieValue) => void }

export function DicePanel({ state, rolling, faces, names, noMoves, onRoll, onSkip }: Props) {
  const [angles, setAngles] = useState<[number, number]>([faceAngle(faces[0]), faceAngle(faces[1])]);
  // `faces` already holds the final dice when rolling starts, so the spin always ends on the real result.
  useEffect(() => {
    if (rolling) setAngles(p => [targetAngle(p[0], faces[0], 720), targetAngle(p[1], faces[1], 1080)]);
  }, [rolling]); // eslint-disable-line react-hooks/exhaustive-deps

  const pool = [...state.remaining];
  const used = (state.rolled ?? []).map(v => { const i = pool.indexOf(v); if (i < 0) return true; pool.splice(i, 1); return false; });
  const canRoll = state.phase === 'roll' && !rolling && !state.pendingPromotions.length;
  const remainingSet = [...new Set(state.remaining)];
  const showResult = !!state.rolled && !rolling;
  return (
    <section className="tray" aria-label="Dice">
      <div className="tray__felt">
        {[0, 1].map(i => (
          <div key={i} className="die-wrap" aria-label={showResult ? `Die ${i + 1}: ${state.rolled![i]}` : `Die ${i + 1}`}>
            <Die angle={angles[i]} dim={showResult && used[i]} />
            <span className="die-label">
              {showResult ? `${state.rolled![i]} · ${DIE_TO_PIECES[state.rolled![i]].map(t => PIECE_INFO[t].name).join(' / ')}` : rolling ? '…' : 'Ready'}
            </span>
          </div>
        ))}
      </div>
      <div className="tray__ctl">
        <button className="btn btn--roll" disabled={!canRoll} onClick={onRoll}>{rolling ? 'Rolling…' : 'Roll Dice'}</button>
        <p className="tray__info">
          {state.phase === 'move' && remainingSet.length ? `${state.remaining.length} move${state.remaining.length > 1 ? 's' : ''} left`
            : state.phase === 'roll' ? (canRoll ? `${names[state.currentPlayer]} · press Space` : `${names[state.currentPlayer]} to roll`) : 'Turn complete'}
        </p>
        {state.phase === 'move' && !state.pendingPromotions.length && (
          <div className="dice__skip">
            {remainingSet.map(v => <button key={v} className={`btn btn--ghost btn--sm ${noMoves ? 'btn--pulse' : ''}`} onClick={() => onSkip(v)}>Skip {v}</button>)}
          </div>
        )}
      </div>
    </section>
  );
}
