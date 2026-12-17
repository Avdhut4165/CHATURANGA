/** Rotation (deg, about the stick's long axis) that brings the face showing `v` (2..5) to the front. */
export const faceAngle = (v: number) => -(v - 2) * 90;
/** Next angle >= prev + spins that lands exactly on the face for `v`, so the animation ends on the real result. */
export function targetAngle(prev: number, v: number, spins = 720): number {
  const diff = (((faceAngle(v) - prev) % 360) + 360) % 360;
  return prev + spins + diff;
}
