import { settle, better, startsWarm, triesFor, needsSprigs, keepSprigs, findSprigs } from './settle.js';
import { tallArrangement, tallVase, canRound } from './dome.js';
// Progress goes back as it comes (every 2% at most), then the result. `previous` is the layout on screen,
// which an edit settles from (settle.js warm start).
// `layout` is a bouquet already settled, sent only for its extra baby's breath (`filler`, settle.js findSprigs). That
// takes a while, so a bouquet just settled goes back first without it, and again once it is found.
// A bouquet settled from scratch is tried several ways (settle.js triesFor): helpers, more of this same
// worker, take one seed each, so the tries cost about the time of one. They stay for the next bouquet.
const helpers = [];
const help = (k, data, onProgress) => new Promise((resolve, reject) => {
  const w = helpers[k] ||= new Worker(import.meta.url, { type: 'module' });
  w.onmessage = ({ data: d }) => { if (d.progress !== undefined) onProgress(d.progress); else if (d.result) resolve(d.result); else if (d.error) reject(new Error(d.error)); };
  w.onerror = (e) => { helpers[k] = null; reject(new Error(e.message || 'helper failed')); };
  w.postMessage(data);
});
self.onmessage = async ({ data }) => {
  let sent = -1;
  const { flowers, previous, rounded, seed, layout, filler = 'some' } = data, tries = triesFor(flowers), vase = rounded ? tallVase(flowers) : undefined;
  const onProgress = (progress, phase) => { if (progress - sent >= 0.02 || progress === 1) { sent = progress; self.postMessage({ progress, phase }); } };
  const onDraft = (draft) => self.postMessage({ draft });
  try {
    let result;
    if (layout) result = layout;
    else if (rounded && canRound(flowers)) result = tallArrangement(flowers, { onProgress, previous });
    else if (seed !== undefined || tries === 1 || typeof Worker === 'undefined' || startsWarm(flowers, previous, vase)) result = settle(flowers, { onProgress, onDraft: seed ? undefined : onDraft, previous, seed, vase });
    else {
      // The wait is as long as the slowest try, so progress counts them all; the helpers' counts arrive once this one is done.
      const share = Array(tries).fill(0), count = (k) => (p, phase) => { share[k] = p; onProgress(k || p === 1 ? share.reduce((a, b) => a + b) / tries : 0.6 * p, share[0] === 1 ? 'pick' : phase); };
      const others = Array.from({ length: tries - 1 }, (_, k) => help(k, { flowers, rounded, seed: k + 1 }, count(k + 1)).catch(() => null));
      result = settle(flowers, { onProgress: count(0), onDraft, seed: 0, vase });
      result = [result, ...await Promise.all(others)].filter(Boolean).reduce(better);
    }
    if (!layout && needsSprigs(result, filler)) { keepSprigs(flowers, result, previous?.more); if (needsSprigs(result, filler)) self.postMessage({ result }); }
    if (needsSprigs(result, filler)) findSprigs(flowers, result);
    self.postMessage({ result });
  } catch (e) { self.postMessage({ error: e.message }); }
};
