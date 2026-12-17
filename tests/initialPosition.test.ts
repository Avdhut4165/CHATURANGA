import { describe, it, expect } from 'vitest';
import { createInitialBoard } from '../src/engine/board';
import { START_SQUARES } from '../src/engine/initialPosition';
import { toName, toSquare } from '../src/utils/coordinates';
import type { PieceType, PlayerId } from '../src/types/game.types';

const board = createInitialBoard();
const at = (n: string) => { const s = toSquare(n); return board[s.row][s.col]; };

describe('initial board', () => {
  it('has 32 pieces: 8 per player', () => {
    const flat = board.flat().filter(Boolean);
    expect(flat).toHaveLength(32);
    for (const o of ['yellow', 'black', 'green', 'red']) expect(flat.filter(p => p!.owner === o)).toHaveLength(8);
  });
  it('places every piece on its exact verified square', () => {
    for (const o of Object.keys(START_SQUARES) as PlayerId[])
      for (const t of Object.keys(START_SQUARES[o]) as PieceType[])
        for (const n of START_SQUARES[o][t]) expect(at(n)).toMatchObject({ owner: o, type: t });
  });
  it('spot-checks the corners and kings', () => {
    expect(at('a4')).toMatchObject({ owner: 'yellow', type: 'king' });
    expect(at('e1')).toMatchObject({ owner: 'black', type: 'king' });
    expect(at('h5')).toMatchObject({ owner: 'green', type: 'king' });
    expect(at('d8')).toMatchObject({ owner: 'red', type: 'king' });
    expect(at('a1')).toMatchObject({ owner: 'yellow', type: 'boat' });
    expect(at('h8')).toMatchObject({ owner: 'green', type: 'boat' });
  });
  it('each army is the previous one rotated 90° clockwise', () => {
    const order: PlayerId[] = ['yellow', 'black', 'green', 'red'];
    order.forEach((o, i) => {
      const next = order[(i + 1) % 4];
      for (const t of Object.keys(START_SQUARES[o]) as PieceType[]) {
        const rotated = START_SQUARES[o][t].map(n => { const { row, col } = toSquare(n); return toName({ row: col, col: 7 - row }); }).sort();
        expect(rotated).toEqual([...START_SQUARES[next][t]].sort());
      }
    });
  });
});

describe('home blocks', () => {
  const blocks: Record<string, [number, number, number, number]> = { yellow: [0, 3, 0, 1], black: [0, 1, 4, 7], green: [4, 7, 6, 7], red: [6, 7, 0, 3] };
  it('each army exactly fills its own 2x4 home block, pawns included', () => {
    for (const [owner, [r0, r1, c0, c1]] of Object.entries(blocks))
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) expect(board[r][c]?.owner).toBe(owner);
  });
  it('starts the fourth pawns on b4, e2, g5 and d7', () => {
    expect([at('b4'), at('e2'), at('g5'), at('d7')].map(p => `${p?.owner} ${p?.type}`)).toEqual(['yellow pawn', 'black pawn', 'green pawn', 'red pawn']);
  });
});
