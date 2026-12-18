interface Props { label: string; pieceLabel?: string; selected: boolean; legal: boolean; capture: boolean; last: boolean; index: number; onClick: () => void }

/** One board cell. Pieces are drawn in a separate layer so they can slide between squares. */
export function BoardSquare({ label, pieceLabel, selected, legal, capture, last, index, onClick }: Props) {
  const cls = ['sq', selected && 'sq--selected', legal && (capture ? 'sq--capture' : 'sq--legal'), last && 'sq--last'].filter(Boolean).join(' ');
  return <button type="button" className={cls} data-square={label} style={{ '--i': index } as React.CSSProperties} onClick={onClick}
    aria-label={`${label}${pieceLabel ? `, ${pieceLabel}` : ''}${legal ? ', legal move' : ''}`} />;
}
