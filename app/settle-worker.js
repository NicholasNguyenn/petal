import { settle } from './settle.js';
import { roundedArrangement } from './dome.js';
// Progress goes back as it comes (every 2% at most), then the result. `previous` is the layout on screen,
// which an edit settles from (settle.js warm start).
self.onmessage = ({ data }) => {
  let sent = -1;
  const onProgress = (progress, phase) => { if (progress - sent >= 0.02 || progress === 1) { sent = progress; self.postMessage({ progress, phase }); } };
  try { self.postMessage({ result: (data.rounded ? roundedArrangement : settle)(data.flowers, { onProgress, previous: data.previous }) }); }
  catch (e) { self.postMessage({ error: e.message }); }
};
