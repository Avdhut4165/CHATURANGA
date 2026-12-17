import type { PlayerId } from '../../types/game.types';
export type Tint = PlayerId | 'neutral';
/** light -> mid -> dark gives each piece its 3D shading; `line` is the outline colour. */
export const PIECE_COLORS: Record<Tint, { light: string; mid: string; dark: string; line: string }> = {
  yellow: { light: '#ffe681', mid: '#f2b816', dark: '#a87500', line: '#5a3d00' },
  black: { light: '#6e6e80', mid: '#2a2a35', dark: '#0a0a0f', line: '#030307' },
  green: { light: '#86e690', mid: '#2f9a3f', dark: '#145a22', line: '#073512' },
  red: { light: '#ff8f80', mid: '#d62a1f', dark: '#7d0f08', line: '#3d0502' },
  neutral: { light: '#fffbee', mid: '#e4d6aa', dark: '#9d8a55', line: '#4a3c1a' },
};
