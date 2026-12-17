type Kind = 'roll' | 'move' | 'capture' | 'promote' | 'win' | 'error';
let ctx: AudioContext | null = null;

function tone(freq: number, dur: number, delay = 0, type: OscillatorType = 'sine', vol = 0.07) {
  try {
    ctx ??= new AudioContext();
    const t = ctx.currentTime + delay;
    const o = ctx.createOscillator(); const g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur);
  } catch { /* audio unavailable */ }
}
/** Synthesised effects (Web Audio) so no audio files are needed. */
export function play(kind: Kind, enabled: boolean) {
  if (!enabled) return;
  switch (kind) {
    case 'roll': [0, .06, .12, .2].forEach((d, i) => tone(300 + i * 90, .07, d, 'square', .04)); break;
    case 'move': tone(220, .12, 0, 'triangle', .1); break;
    case 'capture': tone(150, .18, 0, 'sawtooth', .08); tone(90, .25, .05, 'square', .06); break;
    case 'promote': [523, 659, 784].forEach((f, i) => tone(f, .2, i * .1)); break;
    case 'win': [523, 659, 784, 1046].forEach((f, i) => tone(f, .35, i * .15)); break;
    case 'error': tone(120, .15, 0, 'square', .05); break;
  }
}
