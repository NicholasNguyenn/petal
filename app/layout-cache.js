// Solved bouquet layouts kept on this device, so reopening a bouquet skips the 15-25 s settle.
// Keys are main.js previewKey strings. `at` is a Map, so it is stored as its entries.
// shortcut: entries outlive code changes to settling; bump KEY when settle.js or dome.js output changes.
const KEY = 'petal:layouts:v10', MAX = 6;

const read = (storage) => { try { const v = JSON.parse(storage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch { return []; } };

export function loadLayout(storage, key) {
  const hit = read(storage).find((e) => Array.isArray(e) && e[0] === key)?.[1];
  const ok = hit && Array.isArray(hit.at) && hit.at.every((p) => Array.isArray(p) && p.length === 2 && p[1] && typeof p[1] === 'object') && Array.isArray(hit.fillers) && (hit.more === undefined || Array.isArray(hit.more));
  return ok ? { ...hit, at: new Map(hit.at) } : null;
}

export function saveLayout(storage, key, result) {
  const entries = [[key, { ...result, at: [...result.at] }], ...read(storage).filter((e) => Array.isArray(e) && e[0] !== key)].slice(0, MAX);
  try { storage.setItem(KEY, JSON.stringify(entries)); } catch { try { storage.removeItem(KEY); } catch { /* storage blocked: just don't persist */ } }
}
