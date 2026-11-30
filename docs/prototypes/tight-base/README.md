# Tight-base prototypes (2026-11-17)

Scratch tools behind the rim crowns, the removed leaf collar and the tall vase. See `docs/agent-log.md`, entries from 2026-11-17.

They run against a scratch copy of `app/` with these additions:
- Codex's `compact-pack.js` from `C:/Users/glitc/Documents/Codex/work/bouquet-density-20261116/prototype/app/`, patched into `compact-ball.js` (`compact-ball.diff`):
  - `EDGE`, `STRETCH`, `CZ`, `NECK`, `LIP` (rim height) and `VASE` (a whole vase as JSON) come from the environment;
  - rose stems may run to 420 mm (jointed), and foliage stems grow with the rim;
  - `settleDome` returns its stems.
- `settle.js` with one scratch-only change: `export {relax as relaxStems}` at the end (for `tuck.mjs`).

Re-solve one preset, then write it into the repo:

    LIP=200 CZ=213 EDGE=93 STRETCH=1.2 VASE='{"profile":[[44,0],[45.5,5],[47,10],[50,40],[51,70],[50,100],[47,140],[44,175],[42.5,188],[42,194],[44,200]],"wall":0.8,"floor":4,"flutes":24,"fluteDepth":0.03}' node ball.mjs 12 tall-12.json
    node setpreset.mjs <repo>/app/dome-presets.js 12 tall-12.json

The shipped tall-vase settings for each preset are in the agent log entry "tall vase for long stems".

Then run `app/dome.test.mjs` and `app/density.test.mjs`.

- `tuck.mjs`: moves heads only. Rejected.
- `addcollar.mjs`: adds the first collar to the old presets.
