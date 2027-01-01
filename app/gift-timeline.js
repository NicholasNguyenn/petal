// The gift's timing, as plain functions of seconds: a wrapped parcel is set down, waits, and is unwrapped.
export const clamp = t => Math.max(0, Math.min(1, t));
export const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const out = t => 1 - (1 - clamp(t)) ** 3;
export const ARRIVAL = 1.9, OPENING = 5.4;
// Lowered onto the table by an unseen hand, with a small give as it takes its own weight.
export function arrival(t) {
  const u = clamp(t / 1.35), landed = Math.max(0, t - 1.3), press = landed ? Math.sin(landed * 11) * Math.exp(-landed * 7) : 0;
  return { y: 360 * (1 - u) ** 2.4, turn: .3 * (1 - smooth(t / 1.6)), press: .035 * Math.max(0, press) };
}
// Now and then the parcel rustles, as if something inside wants out.
export function tease(t) {
  const phase = (t + 4.6) % 5.8;
  return phase < 1.1 ? Math.sin(phase * 25) * Math.sin(Math.PI * phase / 1.1) * Math.exp(-phase * 2) : 0;
}
// The tag pulls the bow undone, the string runs off the neck after it (gift-string.js), and only then can the paper fall
// open: first wide, then down into a collar round the flowers. `closed` and `flared` are the paper's morph weights
// (gift-wrap.js); `slip` is how much of the string has run off.
export function unwrap(t) {
  const open = smooth((t - 1) / 1.15), settle = smooth((t - 2) / 1.9), fall = clamp(t / .78);
  return { bow: 1 - smooth(t / .7), slip: smooth((t - .4) / .72), fall: fall ** 1.7, slide: smooth(fall), closed: 1 - open, flared: open * (1 - settle),
    camera: smooth((t - .5) / 3.4), note: smooth((t - 4.1) / .8) };
}
// Each flower spreads from the middle of the bunch outward: `reach` is 0 for the centre stem and 1 for the rim.
export function bloom(t, reach) {
  const u = clamp((t - 1.2 - 1.2 * clamp(reach)) / 2), p = out(u) * .55 + smooth(u) * .45;
  return { scale: .4 + .6 * p, spread: .5 + .5 * p, turn: .5 * (1 - p) };
}
// A petal shaken loose: it rocks down from the flowers and comes to rest on the table.
export function petalFall(t, delay) {
  const u = clamp((t - 1.9 - delay) / 2.1);
  return { visible: u > 0, down: u ** 1.35, drift: out(u), rock: Math.sin(u * 13) * (1 - u) ** .7 };
}
