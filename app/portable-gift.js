import {decodeGift} from './gift-data.js';
// The runtime and worker are built locally; no model, delivery service or account is involved.
const scriptSafe = value => value.replace(/<\/script/gi, '<\\/script');
export function makePortableGift(packet, { html, css, runtime, worker }, poses) {
  if (typeof packet !== 'string' || packet.length > 64000 || !/^g1[jz]\.[\w-]+$/.test(packet)) throw new Error('The gift data could not be packaged.');
  if (![html, css, runtime, ...(poses?[]:[worker])].every(value => typeof value === 'string' && value.length > 20)) throw new Error('The gift files are incomplete. Rebuild Petal and try again.');
  const data = JSON.stringify(poses?{packet,poses}:{packet,worker}).replaceAll('<','\\u003c');
  return html.replace('<a href="./">Back to Petal</a>','').replace(/<link\b[^>]*>/gi, '')
    .replace(/<script type="importmap">[\s\S]*?<\/script>/i, '')
    .replace('</head>', () => `<style>${css}</style></head>`)
    .replace('<script type="module" src="receive.js"></script>', () => `<script>window.PETAL_GIFT=${data};</script><script>${scriptSafe(runtime)}</script>`);
}
async function preparePoses(packet) {
  const data=await decodeGift(packet);
  return new Promise((resolve,reject)=>{
    let worker;try{worker=new Worker(new URL('./gift-worker.js',import.meta.url),{type:'module'});}catch{reject(new Error('Return to your bouquet and export it again before downloading the gift.'));return;}
    const timeout=setTimeout(()=>{worker.terminate();reject(new Error('The gift took too long to prepare. Try fewer flowers.'));},60000);
    worker.onmessage=({data})=>{clearTimeout(timeout);worker.terminate();if(data.error){reject(new Error(data.error));return;}
      resolve({at:[...data.result.at],fillers:data.result.fillers||[],vase:data.result.vase});};
    worker.onerror=()=>{clearTimeout(timeout);worker.terminate();reject(new Error('The gift could not be prepared. Return to your bouquet and export it again.'));};
    worker.postMessage(data);
  });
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
export async function downloadGift(packet, poses) {
  poses ||= await preparePoses(packet);
  const names = ['receive.html','receive.css','gift-runtime.js'];
  const values = await Promise.all(names.map(async name => {
    const response = await fetch(name);
    if (!response.ok) throw new Error('Gift files are unavailable. Run npm run build in app, then retry.');
    return response.text();
  }));
  values[1] = await inlineFonts(values[1]);
  const html = makePortableGift(packet, Object.fromEntries(['html','css','runtime'].map((key,i)=>[key,values[i]])),poses);
  const url = URL.createObjectURL(new Blob([html], {type:'text/html'}));
  const a = document.createElement('a'); a.href=url; a.download='petal-gift.html'; document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
