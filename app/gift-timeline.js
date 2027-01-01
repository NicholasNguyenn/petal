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
// The tag pulls the bow undone, the string runs off the neck after it (gift-string.js), and only then can the paper fall
// open: first wide, then down into a collar before the flowers spread out over it. `closed` and `flared` are the paper's morph weights
// (gift-wrap.js); `slip` is how much of the string has run off.
export function unwrap(t) {
  const open = smooth((t - 1.1) / 1.15), settle = smooth((t - 1.75) / 1.45), fall = clamp(t / .78);
  return { bow: 1 - smooth(t / .7), slip: smooth((t - .42) / .88), fall: fall ** 1.7, slide: smooth(fall), closed: 1 - open, flared: open * (1 - settle),
    camera: smooth((t - .5) / 3.4), note: smooth((t - 4.1) / .8) };
}
// Each flower opens from the middle of the bunch outward: `reach` is 0 for the centre stem and 1 for the rim. It grows to its
// full height first and only then leans out, so the outer ones come down over the paper's edge and never through it.
export function bloom(t, reach) {
  const u = clamp((t - 1.3 - .7 * clamp(reach)) / 2.3), grow = clamp(u / .62);
  return { scale: .4 + .6 * (out(grow) * .55 + smooth(grow) * .45), spread: .62 + .38 * smooth((u - .25) / .75) };
}
// A petal shaken loose: it rocks down from the flowers and comes to rest on the table.
export function petalFall(t, delay) {
  const u = clamp((t - 1.9 - delay) / 2.1);
  return { visible: u > 0, down: u ** 1.35, drift: out(u), rock: Math.sin(u * 13) * (1 - u) ** .7 };
}
// How the string stirs as the parcel is set down, t seconds after it began to come down: the tag swings on behind and the
// bow bounces once. Both die away, and then the parcel sits perfectly still until someone reaches for it.
export function stir(t) {
  const ring = (s, fast, calm) => s > 0 && s < 4 ? Math.sin(s * fast) * Math.exp(-s * calm) * smooth(s / .12) * smooth(4 - s) : 0;
  return { sway: .16 * ring(t - .15, 7.5, 1.9), bob: -.8 * ring(t - 1.28, 17, 4.5) };
}
// The saved video: it starts with the parcel nearly on the table, LANDING seconds into its arrival, unwraps it UNWRAP_AT seconds
// in, and lasts long enough to read the note once the bouquet is open.
export const LANDING = .9, UNWRAP_AT = 1.4;
export const videoLength = letters => Math.max(8, Math.min(22, 6.5 + letters / 22));
