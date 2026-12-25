import { settle, better, startsWarm, triesFor } from './settle.js';
import { tallArrangement } from './dome.js';
// Progress goes back as it comes (every 2% at most), then the result. `previous` is the layout on screen,
// which an edit settles from (settle.js warm start).
// A bouquet settled from scratch in the bowl is tried several ways (settle.js triesFor): helpers, more of this same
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
  const { flowers, previous, rounded, seed } = data, tries = triesFor(flowers);
  const onProgress = (progress, phase) => { if (progress - sent >= 0.02 || progress === 1) { sent = progress; self.postMessage({ progress, phase }); } };
  try {
    let result;
    if (rounded) result = tallArrangement(flowers, { onProgress, previous });
    else if (seed !== undefined || tries === 1 || typeof Worker === 'undefined' || startsWarm(flowers, previous)) result = settle(flowers, { onProgress, previous, seed });
    else {
      const others = Array.from({ length: tries - 1 }, (_, k) => help(k, { flowers, seed: k + 1 }).catch(() => null));
      result = settle(flowers, { onProgress, seed: 0 });
      result = [result, ...await Promise.all(others)].filter(Boolean).reduce(better);
    }
    self.postMessage({ result });
  } catch (e) { self.postMessage({ error: e.message }); }
};
