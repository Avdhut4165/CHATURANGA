import { useCallback, useEffect, useRef, useState } from 'react';
import type { DieValue, GameState, PieceType, Settings, Square } from '../types/game.types';
import { applyAction, createGame, legalMovesFor, movableSquares } from '../engine/game';
import { pieceAt } from '../engine/movement';
import { PIECE_INFO } from '../engine/pieces';
import { rollDice, PIECE_TO_DIE } from '../engine/dice';
import { toName } from '../utils/coordinates';
import { play } from '../utils/sound';

export interface LastMove { from: string; to: string; pieceId: string; type: PieceType; capture: boolean; points: number; n: number }
const same = (a: Square, b: Square) => a.row === b.row && a.col === b.col;

/** Connects the pure engine to React. All rule decisions live in the engine. */
export function useGame(settings: Settings) {
  const [state, setState] = useState<GameState>(createGame);
  const [selected, setSelected] = useState<Square | null>(null);
  const [rolling, setRolling] = useState(false);
  const [faces, setFaces] = useState<DieValue[]>([2, 3]);
  const [message, setMessage] = useState<string | null>(null);
  const [lastMove, setLastMove] = useState<LastMove | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const fail = (m: string) => { setMessage(m); play('error', settings.sound); };

  const roll = useCallback(() => {
    if (rolling || state.phase !== 'roll' || state.pendingPromotions.length) return;
    const dice = rollDice(); // the result is decided first; the animation then lands on it
    setFaces(dice); setRolling(true); setSelected(null); setMessage(null); play('roll', settings.sound);
    timers.current.push(window.setTimeout(() => {
      const r = applyAction(state, { type: 'roll', dice });
      if (r.ok) setState(r.state);
      setRolling(false);
    }, 1150));
  }, [rolling, state, settings.sound]);

  const select = useCallback((sq: Square) => {
    if (rolling || state.phase === 'gameover' || state.pendingPromotions.length) return;
    if (state.phase === 'roll') return fail('Roll the dice first.');
    if (selected && legalMovesFor(state, selected).some(m => same(m, sq))) {
      const r = applyAction(state, { type: 'move', from: selected, to: sq });
      if (!r.ok) return fail(r.error);
      const mover = pieceAt(state.board, selected)!; const victim = pieceAt(state.board, sq); const capture = !!victim;
      setLastMove({ from: toName(selected), to: toName(sq), pieceId: mover.id, type: mover.type, capture, points: victim ? PIECE_INFO[victim.type].points : 0, n: Date.now() });
      play(r.state.phase === 'gameover' ? 'win' : capture ? 'capture' : 'move', settings.sound);
      setState(r.state); setSelected(null); setMessage(null);
      return;
    }
    const piece = pieceAt(state.board, sq);
    if (piece && piece.owner === state.currentPlayer) {
      if (legalMovesFor(state, sq).length) { setSelected(sq); setMessage(null); return; }
      setSelected(null);
      return fail(state.remaining.includes(PIECE_TO_DIE[piece.type])
        ? `That ${piece.type} has no legal moves right now.`
        : `Your remaining dice don't allow moving a ${piece.type}.`);
    }
    if (selected) { setSelected(null); return fail('Illegal destination for that piece.'); }
    if (piece) fail('That is not your piece.');
  }, [rolling, state, selected, settings.sound]);

  const skip = useCallback((value: DieValue) => {
    const r = applyAction(state, { type: 'skip', value });
    if (!r.ok) return fail(r.error);
    setState(r.state); setSelected(null); setMessage(null);
  }, [state]);

  const promote = useCallback((pieceId: string, to: PieceType) => {
    const r = applyAction(state, { type: 'promote', pieceId, to });
    if (!r.ok) return fail(r.error);
    play('promote', settings.sound); setState(r.state); setMessage(null);
  }, [state, settings.sound]);

  const reset = useCallback(() => {
    timers.current.forEach(clearTimeout);
    setState(createGame()); setSelected(null); setMessage(null); setLastMove(null); setRolling(false);
  }, []);

  const legal = selected ? legalMovesFor(state, selected) : [];
  const movable = state.phase === 'move' ? movableSquares(state) : [];
  return { state, selected, legal, movable, rolling, faces, message, lastMove, roll, select, skip, promote, reset };
}
