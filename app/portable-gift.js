import { design } from './model.js';
import { decodeGift } from './gift-data.js';
// The runtime is built locally; no model, delivery service or account is involved.
const scriptSafe = value => value.replace(/<\/script/gi, '<\\/script');
export function makePortableGift(packet, { html, css, runtime }) {
  if (typeof packet !== 'string' || packet.length > 64000 || !/^g1[jz]\.[\w-]+$/.test(packet)) throw new Error('The gift data could not be packaged.');
  if (![html, css, runtime].every(value => typeof value === 'string' && value.length > 20)) throw new Error('The gift files are incomplete. Rebuild Petal and try again.');
  const data = JSON.stringify({packet}).replaceAll('<','\\u003c');
  return html.replace('<a href="./">Make a bouquet of your own</a>','').replace(/<link\b[^>]*>/gi, '')
    .replace(/<script type="importmap">[\s\S]*?<\/script>/i, '')
    .replace('</head>', () => `<style>${css}</style></head>`)
    .replace('<script type="module" src="receive.js"></script>', () => `<script>window.PETAL_GIFT=${data};</script><script>${scriptSafe(runtime)}</script>`);
}
// A gift file has no folder beside it, so its fonts travel inside the styles. One that can't be read keeps its
// fallback typeface.
export async function inlineFonts(css, load = fetch) {
  for (const [whole, path] of [...css.matchAll(/url\((fonts\/[\w-]+\.woff2)\)/g)]) {
    try {
      const bytes = new Uint8Array(await (await load(path)).arrayBuffer()); let text = '';
      for (const byte of bytes) text += String.fromCharCode(byte);
      css = css.replace(whole, () => `url(data:font/woff2;base64,${btoa(text)})`);
    } catch { /* fallback typeface */ }
  }
  return css;
}
// The runtime holds every sculpted flower, 0.4 to 3 MB each. A gift only draws its own, so the others stay behind.
export function onlyMeshesOf(flowers, runtime, sources) {
  const used = new Set(flowers.flatMap(design).filter(p => p.dims?.garden).map(({ dims: { mesh, roseStage = 'open' } }) => mesh ?? roseStage));
  for (const [name, data] of Object.entries(sources)) if (!used.has(name)) runtime = runtime.replace(data, '');
  return runtime;
}
export async function downloadGift(packet) {
  const names = ['receive.html','receive.css','gift-runtime.js'];
  const values = await Promise.all(names.map(async name => {
    const response = await fetch(name);
    if (!response.ok) throw new Error('Gift files are unavailable. Run npm run build in app, then retry.');
    return response.text();
  }));
  values[1] = await inlineFonts(values[1]);
  values[2] = onlyMeshesOf((await decodeGift(packet)).flowers, values[2], (await import('./garden-rose.js')).sources);
  const html = makePortableGift(packet, Object.fromEntries(['html','css','runtime'].map((key,i)=>[key,values[i]])));
  const url = URL.createObjectURL(new Blob([html], {type:'text/html'}));
  const a = document.createElement('a'); a.href=url; a.download='petal-gift.html'; document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
