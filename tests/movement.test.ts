import { describe, it, expect } from 'vitest';
import { getPieceMoves } from '../src/engine/movement';
import { makeState, names, sq } from './helpers';

const moves = (pieces: string[], from: string) => names(getPieceMoves(makeState(pieces).board, sq(from)));

describe('movement', () => {
  it('king moves one square in any of 8 directions', () => {
    expect(moves(['yellow king d4'], 'd4')).toEqual(['c3', 'c4', 'c5', 'd3', 'd5', 'e3', 'e4', 'e5']);
  });
  it('king cannot step onto a teammate but can capture an opponent', () => {
    expect(moves(['yellow king d4', 'green pawn d3', 'red pawn e4'], 'd4')).toEqual(['c3', 'c4', 'c5', 'd5', 'e3', 'e4', 'e5']);
  });
  it('elephant slides orthogonally, is blocked by pieces, captures the first opponent', () => {
    expect(moves(['yellow elephant d4', 'green pawn d6', 'black pawn f4'], 'd4'))
      .toEqual(['a4', 'b4', 'c4', 'd1', 'd2', 'd3', 'd5', 'e4', 'f4']);
  });
  it('horse makes L-jumps over other pieces', () => {
    expect(moves(['yellow horse d4', 'red pawn c4', 'red pawn e4', 'red pawn d3', 'red pawn d5'], 'd4'))
      .toEqual(['b3', 'b5', 'c2', 'c6', 'e2', 'e6', 'f3', 'f5']);
  });
  it('boat jumps exactly two squares diagonally', () => {
    expect(moves(['yellow boat d4', 'red pawn c3', 'red pawn e5'], 'd4')).toEqual(['b2', 'b6', 'f2', 'f6']);
  });
  it('pawns advance one square in each player\'s own forward direction', () => {
    expect(moves(['yellow pawn c4'], 'c4')).toEqual(['d4']);
    expect(moves(['black pawn d4'], 'd4')).toEqual(['d5']);
    expect(moves(['green pawn e4'], 'e4')).toEqual(['d4']);
    expect(moves(['red pawn e4'], 'e4')).toEqual(['e3']);
  });
  it('pawns capture diagonally forward only, never allies, and cannot move into an occupied square', () => {
    expect(moves(['yellow pawn c4', 'red pawn d3', 'black pawn d5'], 'c4')).toEqual(['d3', 'd4', 'd5']);
    expect(moves(['yellow pawn c4', 'green pawn d3', 'red pawn d4'], 'c4')).toEqual([]);
    expect(moves(['black pawn d4', 'yellow pawn c5', 'red pawn e5'], 'd4')).toEqual(['c5', 'd5']); // red is Black's teammate
  });
  it('a pawn on its final edge cannot move', () => {
    expect(moves(['yellow pawn h4', 'red pawn g3'], 'h4')).toEqual([]);
  });
});
