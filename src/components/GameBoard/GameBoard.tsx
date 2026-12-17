import type { Board, Square } from '../../types/game.types';
import { FILE_LABELS, toName } from '../../utils/coordinates';
import { BoardSquare } from '../BoardSquare/BoardSquare';
import type { LastMove } from '../../hooks/useGame';

const key = (s: Square) => `${s.row},${s.col}`;

interface Props { board: Board; selected: Square | null; legal: Square[]; movable: Square[]; hints: boolean; lastMove: LastMove | null; onSquare: (s: Square) => void }

export function GameBoard({ board, selected, legal, movable, hints, lastMove, onSquare }: Props) {
  const legalSet = new Set(legal.map(key));
  const movableSet = new Set(movable.map(key));
  return (
    <div className="board-frame">
      <div className="board-files" aria-hidden>{FILE_LABELS.map(f => <span key={f}>{f}</span>)}</div>
      <div className="board-ranks" aria-hidden>{board.map((_, r) => <span key={r}>{r + 1}</span>)}</div>
      <div className="board" role="grid" aria-label="Chaturanga board">
        {board.map((rowArr, row) => rowArr.map((piece, col) => {
          const sq = { row, col }; const name = toName(sq);
          return <BoardSquare key={name} label={name} piece={piece}
            selected={!!selected && key(selected) === key(sq)} legal={hints ? legalSet.has(key(sq)) : false}
            movable={hints && !selected && movableSet.has(key(sq))}
            flash={lastMove && lastMove.to === name ? lastMove : null} onClick={() => onSquare(sq)} />;
        }))}
      </div>
    </div>
  );
}
