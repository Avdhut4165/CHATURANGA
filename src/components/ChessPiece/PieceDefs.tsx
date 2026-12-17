import { PIECE_COLORS } from './colors';

/** Shared gradients for all pieces. Render once near the app root. */
export function PieceDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden focusable="false">
      <defs>
        {Object.entries(PIECE_COLORS).map(([k, c]) => (
          <linearGradient key={k} id={`pc-${k}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={c.light} /><stop offset=".45" stopColor={c.mid} /><stop offset="1" stopColor={c.dark} />
          </linearGradient>
        ))}
        <linearGradient id="pc-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3b0" /><stop offset=".4" stopColor="#e3b64a" /><stop offset="1" stopColor="#8f6a1c" />
        </linearGradient>
        <linearGradient id="pc-gloss" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".6" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}
