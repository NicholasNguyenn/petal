import { springOffset } from './elastic.js';
export const clamp = t => Math.max(0, Math.min(1, t));
export const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const out = t => 1 - (1 - clamp(t)) ** 3;
export const ARRIVAL = 3.2, FLIGHT = 2.45, OPENING = 3.8, CLOSED_COVER = -.14;
const flightPoints=[[180,210,-6500],[-850,300,-3500],[170,205,-140],[0,68,0]];
export function arrival(t) {
  if(t>=ARRIVAL)return {x:0,y:68,z:0,rx:1.12,ry:-.08,rz:-.025,turn:1,light:0,gather:1,press:0};
  const u=clamp(t/FLIGHT),v=1-u,turn=smooth((u-.17)/.67);
  const point=axis=>v*v*v*flightPoints[0][axis]+3*v*v*u*flightPoints[1][axis]+3*v*u*u*flightPoints[2][axis]+u*u*u*flightPoints[3][axis];
  const tangent=axis=>3*v*v*(flightPoints[1][axis]-flightPoints[0][axis])+6*v*u*(flightPoints[2][axis]-flightPoints[1][axis])+3*u*u*(flightPoints[3][axis]-flightPoints[2][axis]);
  const landed=Math.max(0,t-FLIGHT),tail=1-smooth((landed-.5)/.25);
  const impact=axis=>springOffset(landed,3*(flightPoints[3][axis]-flightPoints[2][axis])/FLIGHT)*tail;
  const pulse=Math.sin(landed*15)*Math.exp(-landed*7)*tail;
  const bank=Math.atan2(tangent(0),Math.abs(tangent(2))+400)*.65*Math.sin(Math.PI*u);
  return {x:point(0)+impact(0),y:point(1)+impact(1),z:point(2)+impact(2),
    rx:1.12-1.085*(1-turn)-.08*pulse,ry:-.08+Math.sin(u*Math.PI*2)*.25*(1-u),rz:-.025+bank+.035*pulse,
    turn,light:1-smooth((u-.48)/.42),gather:smooth((u-.46)/.43),press:.065*Math.max(0,pulse)};
}
export const waitingFloat = (t, reduced=false) => reduced ? 0 : 3.2*Math.sin(t*Math.PI*2/5.4)*smooth(t/.6);
export function anticipation(t, hover = 0, reduced = false) {
  const peek = smooth(hover);
  return { cover: CLOSED_COVER - .38 * peek - (reduced ? 0 : .012 * (1 + Math.sin(t * 1.5))), light: 1 + .7 * peek };
}
export function unfold(t, cover = CLOSED_COVER, startY = 68) {
  const flat = smooth(t / 1.05), hinge = smooth((t - .08) / 1.22);
  return { flat, hinge, y: startY + (-40-startY) * flat, rx: 1.12 * (1 - flat), cover: cover + (-Math.PI - cover) * hinge, reveal: smooth((t - .95) / 1.9), note: smooth((t - 2.25) / .9) };
}
export function flowerRise(t, index, count) {
  const delay = .96 + (count < 2 ? 0 : (index * .61803398875 % 1) * .55), u = clamp((t - delay) / 1.45);
  // A quick upward jet, one soft overshoot, then an exact resting pose.
  const p = u < .8 ? 1.055 * out(u / .8) : 1 + .055 * (1 - smooth((u - .8) / .2));
  return { scale: Math.max(.001, p), lift: u === 1 ? 0 : -65 * (1 - out(u)), visible: u > 0, settled: u === 1 };
}
export function tease(t) {
  const phase = (t + .2) % 5.8;
  return phase < 1.1 ? Math.sin(phase * 25) * Math.sin(Math.PI * phase / 1.1) * Math.exp(-phase * 2) * .024 : 0;
}
