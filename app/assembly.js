// Seconds and millimetres; decorative motion never changes the solved bouquet.
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
export function landing(elapsed, start, duration) {
  const t = Math.max(0, Math.min(1, (elapsed - start) / duration));
  if (t >= 0.94) return { visible: true, lift: 0, turn: 0 };
  // Approach, square the keyed joint, pause, then press until it clicks.
  if (t < 0.38) return { visible: elapsed >= start, lift: 1 - 0.84 * smooth(t / 0.38), turn: 1 - smooth(t / 0.32) };
  if (t < 0.60) return { visible: true, lift: 0.16, turn: 0 };
  if (t < 0.70) return { visible: true, lift: 0.16 - 0.176 * smooth((t - 0.60) / 0.10), turn: 0 };
  // A tiny compression and two crisp releases make the contact feel tactile.
  if (t < 0.80) return { visible: true, lift: -0.016 + 0.028 * smooth((t - 0.70) / 0.10), turn: 0 };
  return { visible: true, lift: 0.012 * (1 - smooth((t - 0.80) / 0.14)), turn: 0 };
}

export function stemTiming(index, count) {
  // A golden-ratio shuffle keeps the slower build from marching left to right.
  return 0.35 + ((index * 0.61803398875) % 1) * Math.min(4.7, count * 0.16);
}

export function pieceTiming(start, index, count) {
  return start + (count < 2 ? 0 : index / (count - 1)) * 1.6;
}
