import { useEffect, useState } from 'react';
import type { PlayerNames, Settings } from '../types/game.types';
import { useGame } from '../hooks/useGame';
import { PIECE_INFO } from '../engine/pieces';
import { describeMove } from '../utils/format';
import { GameBoard } from './GameBoard/GameBoard';
import { PlayerPanel } from './PlayerPanel/PlayerPanel';
import { DicePanel } from './DicePanel/DicePanel';
import { MoveHistory } from './MoveHistory/MoveHistory';
import { GameResult } from './GameResult/GameResult';
import { Modal } from './Modal/Modal';
import { ChessPiece } from './ChessPiece/ChessPiece';
import { Logo } from './Logo/Logo';

interface Props { names: PlayerNames; settings: Settings; onMenu: () => void; onRules: () => void; onSettings: () => void }

export function Game({ names, settings, onMenu, onRules, onSettings }: Props) {
  const g = useGame(settings);
  const [paused, setPaused] = useState(false);
  const [showMoves, setShowMoves] = useState(false);
  const { state } = g;
  const pending = state.pendingPromotions[0];
  const noMoves = state.phase === 'move' && !state.pendingPromotions.length && g.movable.length === 0;
  const dialogOpen = paused || showMoves || !!pending || state.phase === 'gameover';

  // Space rolls the dice (ignored while a dialog is open or a control has focus).
  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.code !== 'Space' || dialogOpen || el.closest('button, input')) return;
      e.preventDefault(); g.roll();
    };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, [dialogOpen, g.roll]); // eslint-disable-line react-hooks/exhaustive-deps

  const instruction = g.message
    ?? (pending ? `${names[pending.owner]}: choose a promotion`
    : state.phase === 'roll' ? 'Roll the dice'
    : noMoves ? 'Nothing can move — skip the die'
    : g.selected ? 'Choose a highlighted square' : 'Select a glowing piece');
  const last = state.history.at(-1);

  return (
    <main className="game">
      <header className="hud">
        <h1 className="hud__logo"><Logo /></h1>
        <div className={`banner panel--${state.currentPlayer} ${g.message ? 'banner--warn' : ''}`} key={`${state.currentPlayer}-${state.phase === 'gameover'}`} aria-live="polite">
          <span className="banner__flag"><ChessPiece type="king" owner={state.currentPlayer} size={40} /></span>
          <div className="banner__text"><strong>{names[state.currentPlayer]}’s turn</strong><span>{instruction}</span></div>
        </div>
        {last && <p className="ticker" title="Last move">{describeMove(last, names)}</p>}
        <nav className="hud__btns">
          <button className="btn btn--ghost btn--sm" onClick={() => setShowMoves(true)}>Moves</button>
          <button className="btn btn--ghost btn--sm" onClick={onRules}>Rules</button>
          <button className="btn btn--ghost btn--sm" onClick={onSettings}>Settings</button>
          <button className="btn btn--ghost btn--sm" onClick={() => setPaused(true)}>Pause</button>
        </nav>
      </header>
      <div className="tri" />
      <div className="stage">
        <aside className="rail rail--l"><PlayerPanel id="yellow" state={state} names={names} /><PlayerPanel id="red" state={state} names={names} /></aside>
        <section className="center">
          <GameBoard board={state.board} selected={g.selected} legal={g.legal} movable={g.movable} hints={settings.hints} lastMove={g.lastMove} onSquare={g.select} />
          <DicePanel state={state} rolling={g.rolling} faces={g.faces} names={names} noMoves={noMoves} onRoll={g.roll} onSkip={g.skip} />
        </section>
        <aside className="rail rail--r"><PlayerPanel id="black" state={state} names={names} /><PlayerPanel id="green" state={state} names={names} /></aside>
      </div>

      {pending && state.phase !== 'gameover' && (
        <Modal title={`Promote ${names[pending.owner]}’s pawn`}>
          <p className="result__sub">Your pawn on {pending.square} reached the far edge. Choose a lost piece to restore:</p>
          <div className="btnrow">{pending.options.map(t => (
            <button key={t} className="btn promo" onClick={() => g.promote(pending.pieceId, t)}>
              <ChessPiece type={t} owner={pending.owner} size={56} /><span>{PIECE_INFO[t].name}<small>{PIECE_INFO[t].sanskrit}</small></span>
            </button>))}</div>
        </Modal>
      )}
      {showMoves && <Modal title="Chronicle of Moves" onClose={() => setShowMoves(false)} wide><div className="result__history"><MoveHistory history={state.history} names={names} limit={0} /></div></Modal>}
      {paused && (
        <Modal title="Paused">
          <div className="btnrow btnrow--col">
            <button className="btn btn--big" onClick={() => setPaused(false)}>Resume</button>
            <button className="btn btn--ghost btn--big" onClick={() => { g.reset(); setPaused(false); }}>Restart</button>
            <button className="btn btn--ghost btn--big" onClick={onMenu}>Exit to Main Menu</button>
          </div>
        </Modal>
      )}
      {state.phase === 'gameover' && <GameResult state={state} names={names} onAgain={g.reset} onMenu={onMenu} />}
    </main>
  );
}
