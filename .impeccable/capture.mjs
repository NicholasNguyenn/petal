// Review captures from a real headless browser: node .impeccable/capture.mjs
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const URL = 'http://localhost:8770/';
const OUT = '.impeccable/review';
const PORT = 9333;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${mkdtempSync(join(tmpdir(), 'petal-'))}`,
  '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist', '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const stop = () => spawnSync('taskkill', ['/PID', String(browser.pid), '/T', '/F'], { stdio: 'ignore' });  // Edge spawns a process tree
process.on('exit', stop);
setTimeout(() => { console.log('timed out'); process.exit(1); }, 420000);

let target;
for (let i = 0; i < 40 && !target; i++) {
  await sleep(250);
  try {
    target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page');
  } catch { /* still starting */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => { ws.onopen = r; });
let id = 0;
const waiting = new Map(), logged = [];
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m.result ?? m.error); waiting.delete(m.id); }
  if (m.method === 'Runtime.exceptionThrown') logged.push(m.params.exceptionDetails.text);
};
const send = (method, params = {}) => new Promise((r) => { waiting.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const run = async (expression) => (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.value;

async function shot(name) {
  await send('Page.captureScreenshot', { format: 'jpeg', quality: 30 });  // first frame after a resize can be malformed; discard it
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 94 });
  writeFileSync(`${OUT}/${name}.jpg`, Buffer.from(data, 'base64'));
  console.log('saved', name);
}
// Counts real animation frames, so a capture can't happen while the page is stalled.
const settled = () => run(`new Promise((r) => { let n = 0; const start = performance.now();
  const tick = () => { n++; if (performance.now() - start > 2600) r({ frames: n, cards: [...document.querySelectorAll('.card')].length }); else requestAnimationFrame(tick); };
  requestAnimationFrame(tick); })`);
const say = (text) => run(`new Promise((r) => { const i = document.getElementById('say'); i.value = ${JSON.stringify(text)};
  document.getElementById('form').requestSubmit(); setTimeout(r, 900); })`);

async function open(width, height, scale, mobile) {
  await send('Emulation.setTouchEmulationEnabled', { enabled: mobile, maxTouchPoints: mobile ? 5 : 0 });
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: scale, mobile });
  await send('Page.navigate', { url: URL + '?capture=' + Date.now() });
  await sleep(3500);
  if (await run('document.title') !== 'Petal') { console.log('app did not load: no captures saved'); process.exit(1); }
  console.log(width, await settled());
}

await send('Page.enable');
await send('Runtime.enable');
await open(1440, 900, 1, false);
await shot('desktop');
await run(`document.querySelectorAll('.dot')[3].click(); 'ok'`);
await say('wider petals on this flower');
console.log('selected', await settled());
console.log(await run(`({ reply: document.getElementById('reply').textContent, chip: document.getElementById('target-name').textContent,
  changed: [...document.querySelectorAll('.part.changed .part-name')].map((n) => n.firstChild.textContent),
  string: document.getElementById('string').getAttribute('d')?.slice(0, 40), overflow: [document.documentElement.scrollWidth, innerWidth, document.documentElement.scrollHeight, innerHeight] })`));
await shot('desktop-selected-changed');
await say('make the roses 500 mm');
await sleep(600);
await shot('desktop-rejected');
await say('start over');
console.log('empty', await settled());
await shot('desktop-empty');
await open(375, 812, 2, true);
await shot('mobile-top');
console.log('mobile', await run(`[document.documentElement.scrollWidth, innerWidth]`));
console.log('touch', await run(`({ coarse: matchMedia('(pointer: coarse)').matches, dot: document.querySelector('.dot').getBoundingClientRect().width, touchAction: document.querySelector('.scene canvas').style.touchAction })`));
await run(`document.querySelectorAll('.dot')[3].click(); 'ok'`);
await say('wider petals on this flower');
await settled();
await shot('mobile-selected');
await say('make the roses 500 mm');
await sleep(600);
await shot('mobile-rejected');
await run(`document.getElementById('undo').click(); document.getElementById('target-clear').click(); 'ok'`);
await run(`window.scrollTo(0, 99999); 'ok'`);
await sleep(400);
await shot('mobile-kit');
console.log('errors', logged);
process.exit(0);  // the exit handler stops Edge
