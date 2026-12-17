import type { Action, GameState, PlayerId, Result, Square } from '../types/game.types';
import { toName } from '../utils/coordinates';
import { createInitialBoard } from './board';
import { PIECE_TO_DIE } from './dice';
import { executeMove } from './captures';
import { getPieceMoves, pieceAt } from './movement';
import { emptyCaptures, recordCapture } from './scoring';
import { removePlayerPieces } from './elimination';
import { findPendingPromotions, promotePawn } from './promotion';
import { nextPlayer } from './turns';
import { getWinner } from './victory';
import { TURN_ORDER } from './pieces';

export function createGame(): GameState {
  const players = Object.fromEntries(TURN_ORDER.map(p => [p, { eliminated: false, captures: emptyCaptures(), points: 0 }])) as GameState['players'];
  return { board: createInitialBoard(), players, currentPlayer: 'yellow', phase: 'roll', rolled: null, remaining: [],
    pendingPromotions: [], winner: null, history: [], turnNumber: 1 };
}

/** Legal destinations for the piece on `from`, given the current phase, owner and unused dice. */
export function legalMovesFor(state: GameState, from: Square): Square[] {
  const p = pieceAt(state.board, from);
  if (!p || state.phase !== 'move' || state.pendingPromotions.length || p.owner !== state.currentPlayer) return [];
  if (!state.remaining.includes(PIECE_TO_DIE[p.type])) return [];
  return getPieceMoves(state.board, from);
}
export function movableSquares(state: GameState): Square[] {
  const out: Square[] = [];
  state.board.forEach((r, row) => r.forEach((_, col) => { if (legalMovesFor(state, { row, col }).length) out.push({ row, col }); }));
  return out;
}

const fail = (error: string): Result => ({ ok: false, error });
const spend = (rem: GameState['remaining'], v: number) => { const i = rem.indexOf(v as never); return rem.filter((_, k) => k !== i); };

/** Ends the turn automatically once all opportunities are used and no promotion is pending. */
function settle(s: GameState): GameState {
  if (s.phase !== 'move' || s.remaining.length || s.pendingPromotions.length) return s;
  return { ...s, currentPlayer: nextPlayer(s.currentPlayer, s.players), phase: 'roll', rolled: null, turnNumber: s.turnNumber + 1 };
}

export function applyAction(state: GameState, a: Action): Result {
  if (state.phase === 'gameover') return fail('The game is over.');
  if (a.type === 'promote') {
    const pending = state.pendingPromotions.find(p => p.pieceId === a.pieceId);
    if (!pending) return fail('That pawn cannot be promoted.');
    if (!pending.options.includes(a.to)) return fail('Pawns can only promote to a piece you have lost.');
    const board = promotePawn(state.board, a.pieceId, a.to);
    const history = [...state.history, { turn: state.turnNumber, player: pending.owner, piece: 'pawn' as const, from: pending.square, to: pending.square, promotedTo: a.to }];
    const next = { ...state, board, history };
    return { ok: true, state: settle({ ...next, pendingPromotions: findPendingPromotions(board, state.players) }) };
  }
  if (state.pendingPromotions.length) return fail('Choose a promotion first.');

  if (a.type === 'roll') {
    if (state.phase !== 'roll') return fail('Dice were already rolled this turn.');
    return { ok: true, state: { ...state, phase: 'move', rolled: [...a.dice], remaining: [...a.dice] } };
  }
  if (state.phase !== 'move') return fail('Roll the dice first.');

  if (a.type === 'skip') {
    if (!state.remaining.includes(a.value)) return fail('That movement opportunity is not available.');
    const rec = { turn: state.turnNumber, player: state.currentPlayer, piece: 'pawn' as const, from: '-', to: '-', skipped: a.value };
    return { ok: true, state: settle({ ...state, remaining: spend(state.remaining, a.value), history: [...state.history, rec] }) };
  }

  // move
  const piece = pieceAt(state.board, a.from);
  if (!piece) return fail('No piece on that square.');
  if (piece.owner !== state.currentPlayer) return fail('That is not your piece.');
  if (!state.remaining.includes(PIECE_TO_DIE[piece.type])) return fail(`The dice do not allow moving a ${piece.type}.`);
  if (!getPieceMoves(state.board, a.from).some(m => m.row === a.to.row && m.col === a.to.col)) return fail('Illegal move for that piece.');

  const { board: moved, captured } = executeMove(state.board, a.from, a.to);
  let board = moved;
  let players = state.players;
  const rec: GameState['history'][number] = { turn: state.turnNumber, player: piece.owner, piece: piece.type, from: toName(a.from), to: toName(a.to) };
  let winner = state.winner;
  let phase: GameState['phase'] = state.phase;

  if (captured) {
    rec.captured = { type: captured.type, owner: captured.owner };
    players = { ...players, [piece.owner]: recordCapture(players[piece.owner], captured.type) };
    if (captured.type === 'king') {
      players = { ...players, [captured.owner]: { ...players[captured.owner], eliminated: true } };
      board = removePlayerPieces(board, captured.owner);
      rec.eliminated = captured.owner;
      winner = getWinner(players);
      if (winner) phase = 'gameover';
    }
  }
  const pendingPromotions = phase === 'gameover' ? [] : findPendingPromotions(board, players);
  const next: GameState = { ...state, board, players, winner, phase, pendingPromotions, remaining: spend(state.remaining, PIECE_TO_DIE[piece.type]), history: [...state.history, rec] };
  return { ok: true, state: settle(next) };
}

export type { PlayerId };
