import { settle, better, startsWarm, triesFor, moreSprigs } from './settle.js';
import { tallArrangement, tallVase, canRound } from './dome.js';
// Progress goes back as it comes (every 2% at most), then the result. `previous` is the layout on screen,
// which an edit settles from (settle.js warm start).
// `layout` is a bouquet already settled, sent only for its extra baby's breath (`more`, settle.js moreSprigs).
// A bouquet settled from scratch is tried several ways (settle.js triesFor): helpers, more of this same
// worker, take one seed each, so the tries cost about the time of one. They stay for the next bouquet.
const helpers = [];
const help = (k, data) => new Promise((resolve, reject) => {
  const w = helpers[k] ||= new Worker(import.meta.url, { type: 'module' });
  w.onmessage = ({ data: d }) => { if (d.result) resolve(d.result); else if (d.error) reject(new Error(d.error)); };
  w.onerror = (e) => { helpers[k] = null; reject(new Error(e.message || 'helper failed')); };
  w.postMessage(data);
});
self.onmessage = async ({ data }) => {
  let sent = -1;
  const { flowers, previous, rounded, seed, layout, more } = data, tries = triesFor(flowers), vase = rounded ? tallVase(flowers) : undefined;
  const onProgress = (progress, phase) => { if (progress - sent >= 0.02 || progress === 1) { sent = progress; self.postMessage({ progress, phase }); } };
  try {
    let result;
    if (layout) result = layout;
    else if (rounded && canRound(flowers)) result = tallArrangement(flowers, { onProgress, previous });
    else if (seed !== undefined || tries === 1 || typeof Worker === 'undefined' || startsWarm(flowers, previous, vase)) result = settle(flowers, { onProgress, previous, seed, vase });
    else {
      const others = Array.from({ length: tries - 1 }, (_, k) => help(k, { flowers, rounded, seed: k + 1 }).catch(() => null));
      result = settle(flowers, { onProgress, seed: 0, vase });
      result = [result, ...await Promise.all(others)].filter(Boolean).reduce(better);
    }
    if (more) { self.postMessage({ progress: 0.9, phase: 'fill' }); result.more = moreSprigs(flowers, result); }
    self.postMessage({ result });
  } catch (e) { self.postMessage({ error: e.message }); }
};
