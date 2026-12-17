import type { MoveRecord, PlayerNames } from '../../types/game.types';
import { describeMove } from '../../utils/format';

export function MoveHistory({ history, names, limit = 6 }: { history: MoveRecord[]; names: PlayerNames; limit?: number }) {
  const rows = limit ? history.slice(-limit).reverse() : [...history].reverse();
  return (
    <section className="history" aria-label="Move history">
      <h3>Recent moves</h3>
      {rows.length === 0 ? <p className="muted">No moves yet.</p> :
        <ol reversed>{rows.map((r, i) => <li key={i} className={r.captured ? 'cap' : ''}><em>T{r.turn}</em> {describeMove(r, names)}</li>)}</ol>}
    </section>
  );
}
