import { useState } from 'react';
import type { PlayerNames, Settings } from '../types/game.types';
import { useGame } from '../hooks/useGame';
import { PIECE_INFO, PIECE_ORDER } from '../engine/pieces';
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
  const { state } = g;
  const pending = state.pendingPromotions[0];
  const cur = state.players[state.currentPlayer];
  const noMoves = state.phase === 'move' && !state.pendingPromotions.length && g.movable.length === 0;

  const instruction = g.message
    ?? (pending ? `${names[pending.owner]}: choose a promotion`
    : state.phase === 'roll' ? `${names[state.currentPlayer]}, roll the dice`
    : noMoves ? 'No piece can use the remaining dice — skip it'
    : g.selected ? 'Choose a highlighted destination' : 'Select a glowing piece to move');

  return (
    <main className="app">
      <header className="topbar">
        <div className="title"><h1 className="title__logo"><Logo /></h1><p>Four Kingdoms. Two Alliances. One Crown.</p></div>
        <div className="topbar__btns">
          <button className="btn btn--ghost" onClick={onRules}>Rules</button>
          <button className="btn btn--ghost" onClick={onSettings}>Settings</button>
          <button className="btn btn--ghost" onClick={() => setPaused(true)}>Pause</button>
        </div>
      </header>
      <div className="stage">
        <aside className="side side--left"><PlayerPanel id="yellow" state={state} names={names} /><PlayerPanel id="red" state={state} names={names} /></aside>
        <GameBoard board={state.board} selected={g.selected} legal={g.legal} movable={g.movable} hints={settings.hints} lastMove={g.lastMove} onSquare={g.select} />
        <aside className="side side--right"><PlayerPanel id="black" state={state} names={names} /><PlayerPanel id="green" state={state} names={names} /></aside>
      </div>
      <section className="bottom">
        <DicePanel state={state} rolling={g.rolling} faces={g.faces} names={names} noMoves={noMoves} onRoll={g.roll} onSkip={g.skip} />
        <div className={`turnbox panel--${state.currentPlayer}`} aria-live="polite">
          <p className="turnbox__who">Current player: <b>{names[state.currentPlayer]}</b></p>
          <p className="turnbox__msg">{instruction}</p>
          <p className="turnbox__caps">Captures: {PIECE_ORDER.map(t => <span key={t}><ChessPiece type={t} owner={state.currentPlayer} size={20} title={PIECE_INFO[t].name} />×{cur.captures[t]} </span>)}</p>
        </div>
        <MoveHistory history={state.history} names={names} />
      </section>

      {pending && state.phase !== 'gameover' && (
        <Modal title={`Promote ${names[pending.owner]}'s pawn`}>
          <p className="result__sub">Your pawn on {pending.square} reached the far edge. Choose a lost piece to restore:</p>
          <div className="btnrow">{pending.options.map(t => (
            <button key={t} className="btn promo" onClick={() => g.promote(pending.pieceId, t)}>
              <ChessPiece type={t} owner={pending.owner} size={56} /><span>{PIECE_INFO[t].name}<small>{PIECE_INFO[t].sanskrit}</small></span>
            </button>))}</div>
        </Modal>
      )}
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
