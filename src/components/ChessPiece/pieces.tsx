/** Artwork for the five piece types (viewBox 0 0 100 100). The same drawing is used for every colour. */
interface P { o: string; line: string }
const B = (o: string) => `url(#pc-${o})`;
const GOLD = 'url(#pc-gold)';
const GLOSS = 'url(#pc-gloss)';
const RUBY = '#e5384f';
const ST = { strokeWidth: 2, strokeLinejoin: 'round' } as const;

export const Pawn = ({ o, line }: P) => (
  <g stroke={line} {...ST}>
    <path d="M34 78 Q37 57 44 48 H56 Q63 57 66 78 Z" fill={B(o)} />
    <circle cx="50" cy="30" r="14" fill={B(o)} />
    <ellipse cx="50" cy="46" rx="14" ry="4.5" fill={GOLD} />
    <path d="M36 70 Q50 75 64 70 L65 76 Q50 81 35 76 Z" fill={GOLD} />
    <circle cx="50" cy="14" r="3.6" fill={GOLD} />
    <path d="M42 27 Q43 20 50 18 Q45 23 44 31 Z" fill={GLOSS} stroke="none" />
  </g>
);

export const King = ({ o, line }: P) => (
  <g stroke={line} {...ST}>
    <path d="M28 80 Q30 58 40 49 H60 Q70 58 72 80 Z" fill={B(o)} />
    <path d="M44 50 L50 78 L56 50 Z" fill={GOLD} />
    <path d="M31 72 Q50 78 69 72 L70 78 Q50 84 30 78 Z" fill={GOLD} />
    <circle cx="50" cy="40" r="9" fill={B(o)} />
    <ellipse cx="50" cy="50" rx="12" ry="3.5" fill={GOLD} />
    <path d="M33 33 L31 15 L41 23 L50 10 L59 23 L69 15 L67 33 Z" fill={GOLD} />
    <circle cx="31" cy="13.5" r="2.6" fill={RUBY} /><circle cx="50" cy="8.5" r="3" fill={RUBY} /><circle cx="69" cy="13.5" r="2.6" fill={RUBY} />
    <path d="M36 29 H64" strokeWidth="1.4" />
    <path d="M34 58 Q36 68 34 76 Q31 66 34 58Z" fill={GLOSS} stroke="none" />
  </g>
);

export const Elephant = ({ o, line }: P) => (
  <g stroke={line} {...ST}>
    <path d="M22 78 V56 Q22 38 40 36 H56 Q72 36 74 52 V78 H64 V66 H52 V78 H44 V66 H32 V78 Z" fill={B(o)} />
    <path d="M26 44 H68 V56 Q47 64 26 56 Z" fill={GOLD} />
    <path d="M30 46 V58 M38 46 V60 M46 46 V61 M54 46 V60 M62 46 V58" strokeWidth="1" />
    <path d="M60 34 Q49 46 58 60 Q71 57 71 42 Z" fill={B(o)} />
    <circle cx="73" cy="46" r="13" fill={B(o)} />
    <path d="M79 54 Q96 56 93 75 Q91 83 84 80 Q88 70 80 66 Z" fill={B(o)} />
    <path d="M76 62 Q88 65 91 73 Q82 70 73 66 Z" fill="#f7f0dc" />
    <circle cx="77" cy="42" r="1.8" fill={line} />
    <path d="M62 36 Q70 31 80 38" fill="none" stroke={GOLD} strokeWidth="3" />
    <rect x="34" y="27" width="24" height="9" rx="2" fill={GOLD} />
    <path d="M36 27 Q46 6 56 27 Z" fill={GOLD} />
    <circle cx="46" cy="10" r="2.6" fill={RUBY} />
    <path d="M26 40 Q30 36 38 37 Q30 44 27 56Z" fill={GLOSS} stroke="none" />
  </g>
);

export const Horse = ({ o, line }: P) => (
  <g stroke={line} {...ST}>
    <path d="M32 80 Q30 58 38 46 Q38 34 34 22 L44 28 L47 12 L55 26 Q74 26 84 46 Q87 52 80 55 L72 52 Q68 60 62 63 Q66 72 64 80 Z" fill={B(o)} />
    <path d="M34 22 Q22 38 30 64 Q38 52 36 40 Q40 32 34 22 Z" fill={line} />
    <path d="M38 66 Q50 74 62 66 L64 78 Q50 84 36 78 Z" fill={GOLD} />
    <path d="M58 28 Q71 36 76 50" fill="none" stroke={GOLD} strokeWidth="3.2" />
    <circle cx="66" cy="38" r="2.6" fill="#fffbee" /><circle cx="66.6" cy="38" r="1.1" fill={line} />
    <circle cx="80" cy="49" r="1.2" fill={line} />
    <path d="M52 30 Q64 30 72 40 Q60 36 50 40 Z" fill={GLOSS} stroke="none" />
  </g>
);

export const Boat = ({ o, line }: P) => (
  <g stroke={line} {...ST}>
    <path d="M10 50 Q16 44 18 36 Q22 48 30 58 Q50 64 70 58 Q78 48 82 36 Q84 44 90 50 Q88 68 72 76 H28 Q12 68 10 50 Z" fill={B(o)} />
    <path d="M16 58 Q50 68 84 58 L82 64 Q50 74 18 64 Z" fill={GOLD} />
    <path d="M50 16 V60" stroke={GOLD} strokeWidth="3.4" />
    <path d="M28 42 Q50 8 72 42 Z" fill={B(o)} />
    <path d="M28 42 H72" stroke={GOLD} strokeWidth="3.4" />
    <path d="M50 14 V42 M39 24 Q38 34 36 42 M61 24 Q62 34 64 42" strokeWidth="1.2" />
    <path d="M50 12 L65 17 L50 22 Z" fill={GOLD} />
    <circle cx="14" cy="42" r="2.2" fill={RUBY} /><circle cx="86" cy="42" r="2.2" fill={RUBY} />
    <path d="M34 36 Q42 18 48 14 Q42 28 40 42Z" fill={GLOSS} stroke="none" />
  </g>
);
