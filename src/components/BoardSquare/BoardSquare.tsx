import type { Piece } from '../../types/game.types';
import { ChessPiece } from '../ChessPiece/ChessPiece';

interface Props {
  label: string; piece: Piece | null;
  selected: boolean; legal: boolean; movable: boolean; flash: { n: number; capture: boolean } | null; onClick: () => void;
}

export function BoardSquare({ label, piece, selected, legal, movable, flash, onClick }: Props) {
  const cls = ['sq', selected && 'sq--selected', legal && (piece ? 'sq--capture' : 'sq--legal'), movable && 'sq--movable']
    .filter(Boolean).join(' ');
  return (
    <button type="button" className={cls} data-square={label} onClick={onClick}
      aria-label={`${label}${piece ? `, ${piece.owner} ${piece.type}` : ''}${legal ? ', legal move' : ''}`}>
      {piece && <span key={flash?.n} className={flash ? 'piece piece--landed' : 'piece'}><ChessPiece type={piece.type} owner={piece.owner} /></span>}
      {flash && <i key={`f${flash.n}`} className={flash.capture ? 'burst burst--capture' : 'burst'} />}
    </button>
  );
}
