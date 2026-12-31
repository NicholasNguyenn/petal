export const WRAPS = Object.freeze({
  kraft: {label:'Kraft',paper:'#d6ae7b',inside:'#dfc49c',edge:'#87603e',ribbon:'#f4e5c4',tissue:'#fdf7ec'},
  cream: {label:'Cream',paper:'#f7ecd6',inside:'#faf1dc',edge:'#c7b79c',ribbon:'#c5a08c',tissue:'#f3dcd6'},
  newspaper: {label:'Newspaper',paper:'#e6dfcb',inside:'#f3ecdc',edge:'#a29c8b',ribbon:'#d4bc95',tissue:'#fdf7ec'},
});
export const normalizeWrap = value => Object.hasOwn(WRAPS,value) ? value : 'kraft';
export function wrapPreview(value) {
  const id=normalizeWrap(value),p=WRAPS[id];
  const print=id==='newspaper'?`<path d="M59 76h27m-25 5h24m-22 5h21m-18 5h18m16-18h24m-24 6h22m-21 6h18m-18 6h16m-13 6h12" stroke="#736f62" stroke-width="1" opacity=".38"/>`:'';
  return `<svg viewBox="0 0 180 148" aria-hidden="true"><path d="M86 106 75 26m15 80 9-83m-7 83 23-68" stroke="#345c40" stroke-width="3"/><g fill="#d992aa"><path d="M62 32c-8-23 29-29 31-6 4 17-26 22-31 6z"/><path d="M89 22c0-23 35-20 31 3-2 17-30 16-31-3z"/><path d="M107 43c-4-22 27-25 31-6 4 21-26 24-31 6z"/></g><g fill="none" stroke="#f6d8e1" stroke-width="2"><path d="M70 27c12-14 25 3 11 9-12 4-18-9-8-12m27-7c14-6 24 11 8 14-12 0-17-13-6-15m13 20c13-12 24 5 10 10-10 2-16-9-8-13"/></g><path d="m43 52 34 82h22l36-83-42 18z" fill="${p.inside}" stroke="${p.edge}" stroke-width=".7"/><path d="m48 71 30 63h21l30-68-39 20z" fill="${p.paper}" stroke="${p.edge}" stroke-width=".7"/>${print}<path d="m49 72 40 37 40-42m-40 42 8 24" fill="none" stroke="${p.edge}" opacity=".4"/><path d="M73 113h30m-14 0c-23-17-25 13 0 0 24-17 27 13 0 0m0 0-10 17m10-17 12 15" fill="none" stroke="${p.ribbon}" stroke-width="3" stroke-linecap="round"/></svg>`;
}
