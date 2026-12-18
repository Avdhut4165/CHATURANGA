import { useEffect, useMemo, useRef, useState } from 'react';
import type { Board, PieceType, PlayerId, Square } from '../../types/game.types';
import { FILE_LABELS, toName } from '../../utils/coordinates';
import { BoardSquare } from '../BoardSquare/BoardSquare';
import { ChessPiece } from '../ChessPiece/ChessPiece';
import type { LastMove } from '../../hooks/useGame';

interface PV { id: string; type: PieceType; owner: PlayerId; row: number; col: number }
interface Ghost extends PV { k: string; delay: number }
const key = (s: Square) => `${s.row},${s.col}`;
const pos = (p: Square) => `translate(${p.col * 100}%, ${p.row * 100}%)`;
function views(board: Board) {
  const m = new Map<string, PV>();
  board.forEach((r, row) => r.forEach((p, col) => { if (p) m.set(p.id, { id: p.id, type: p.type, owner: p.owner, row, col }); }));
  return m;
}
const SPARKS = Array.from({ length: 8 }, (_, i) => i * 45);

interface Props { board: Board; selected: Square | null; legal: Square[]; movable: Square[]; hints: boolean; lastMove: LastMove | null; onSquare: (s: Square) => void }

export function GameBoard({ board, selected, legal, movable, hints, lastMove, onSquare }: Props) {
  const current = useMemo(() => views(board), [board]);
  const prev = useRef(current);
  const [ghosts, setGhosts] = useState<Ghost[]>([]);
  const [shake, setShake] = useState(false);
  const [intro, setIntro] = useState(true);
  useEffect(() => { const t = setTimeout(() => setIntro(false), 1200); return () => clearTimeout(t); }, []);

  // Captured / eliminated pieces linger briefly and fade out instead of vanishing.
  useEffect(() => {
    const gone = [...prev.current.values()].filter(p => !current.has(p.id));
    prev.current = current;
    if (!gone.length || !lastMove) return;
    const g = gone.map((p, i) => ({ ...p, k: `${p.id}-${lastMove.n}`, delay: i * 40 }));
    setGhosts(x => [...x, ...g]);
    const t = setTimeout(() => setGhosts(x => x.filter(y => !g.includes(y))), 1000);
    return () => clearTimeout(t);
  }, [current]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!lastMove?.capture) return;
    setShake(true); const t = setTimeout(() => setShake(false), 420); return () => clearTimeout(t);
  }, [lastMove?.n]); // eslint-disable-line react-hooks/exhaustive-deps

  const legalIdx = new Map(legal.map((s, i) => [key(s), i]));
  const movableSet = new Set(movable.map(key));
  const to = lastMove ? { row: Number(lastMove.to.slice(1)) - 1, col: 'abcdefgh'.indexOf(lastMove.to[0]) } : null;
  return (
    <div className="board-frame">
      <div className="board-files" aria-hidden>{FILE_LABELS.map(f => <span key={f}>{f}</span>)}</div>
      <div className="board-ranks" aria-hidden>{board.map((_, r) => <span key={r}>{r + 1}</span>)}</div>
      {['tl', 'tr', 'bl', 'br'].map(c => <i key={c} className={`cap cap--${c}`} />)}
      <div className={`board-surface ${shake ? 'board-surface--shake' : ''}`}>
        <div className="board" role="grid" aria-label="Chaturanga board">
          {board.map((rowArr, row) => rowArr.map((piece, col) => {
            const sq = { row, col }; const name = toName(sq); const li = legalIdx.get(key(sq));
            return <BoardSquare key={name} label={name} pieceLabel={piece ? `${piece.owner} ${piece.type}` : undefined}
              selected={!!selected && key(selected) === key(sq)} legal={hints && li !== undefined} capture={!!piece}
              last={!!lastMove && (lastMove.from === name || lastMove.to === name)} index={li ?? 0} onClick={() => onSquare(sq)} />;
          }))}
        </div>
        <div className="pieces">
          {ghosts.map(g => (
            <div key={g.k} className="pc pc--ghost" style={{ transform: pos(g) }}>
              <div className="pc__in" style={{ animationDelay: `${g.delay}ms` }}><ChessPiece type={g.type} owner={g.owner} /></div>
            </div>
          ))}
          {[...current.values()].map((p, i) => {
            const isSel = !!selected && key(selected) === key(p);
            const hop = lastMove?.pieceId === p.id && (p.type === 'horse' || p.type === 'boat');
            const cls = ['pc', isSel && 'pc--selected', hints && !selected && movableSet.has(key(p)) && 'pc--movable'].filter(Boolean).join(' ');
            return (
              <div key={p.id} data-at={toName(p)} className={cls} style={{ transform: pos(p) }}>
                <div key={`${p.type}-${hop ? lastMove!.n : 0}`} className={`pc__in ${hop ? 'pc__in--hop' : ''}`} style={intro ? { animationDelay: `${i * 22}ms` } : undefined}>
                  <ChessPiece type={p.type} owner={p.owner} />
                </div>
              </div>
            );
          })}
        </div>
        {lastMove && to && (
          <div className="fx" aria-hidden key={lastMove.n}>
            <div className="fx__at" style={{ left: `${to.col * 12.5}%`, top: `${to.row * 12.5}%` }}>
              <i className={lastMove.capture ? 'fx__ring fx__ring--cap' : 'fx__ring'} />
              {lastMove.capture && SPARKS.map(a => <i key={a} className="fx__spark" style={{ '--a': `${a}deg` } as React.CSSProperties} />)}
              {lastMove.capture && <b className="fx__pop">+{lastMove.points}</b>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
