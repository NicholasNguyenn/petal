import { COLORS, GLAZES } from './model.js';
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const hex = color => COLORS[color] || GLAZES[color] || '#b2bcb0';
// The Petal tag, as in the app header; the twine is drawn in soft ink for paper.
const LOGO = `<svg class="logo" viewBox="0 0 260 100" role="img" aria-label="Petal"><g transform="rotate(-3 130 50)"><path d="M2 6C10 26 22 42 34 50M14 2C16 24 24 40 34 50" fill="none" stroke="#46544c" stroke-width="1.6" stroke-linecap="round"/><path d="M44 10H232Q240 10 240 18V82Q240 90 232 90H44L14 62V38ZM40.5 50a6.5 6.5 0 1 0-13 0a6.5 6.5 0 1 0 13 0Z" fill="#ffd83d" fill-rule="evenodd"/><circle cx="34" cy="50" r="9" fill="none" stroke="#17211d" stroke-opacity=".28"/><text x="62" y="71" font-size="54" fill="#17211d" font-family="'Permanent Marker','Segoe Print',cursive">Petal</text></g></svg>`;
const STYLE = `:root{--paper:#fff9ec;--edge:#eadfc6;--ink:#17211d;--soft:#46544c;--well:#f3ead6}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:500 15px/1.5 Figtree,system-ui,sans-serif;font-variant-numeric:tabular-nums}
h1,h2,p,ul,dl,dd{margin:0;padding:0}ul{list-style:none}::selection{background:#ff7ba2}
.page{max-width:980px;margin:auto;padding:32px 28px 48px}
.masthead{display:flex;align-items:center;gap:22px;padding-bottom:18px;border-bottom:1px solid var(--ink)}
.logo{height:62px;width:auto;flex:none;overflow:visible}
h1{font:800 30px/1.1 Figtree,system-ui,sans-serif;letter-spacing:-.01em}.lede{color:var(--soft);margin-top:4px}
.facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));column-gap:36px;margin:16px 0 0}
.facts div{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:8px 0;border-bottom:1px solid var(--edge)}
.facts dt{color:var(--soft)}.facts dd{font-weight:700;text-align:right}
.note{margin-top:14px;color:var(--soft);max-width:70ch}
main{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:30px 26px;margin-top:28px}
.plate{break-inside:avoid;border-top:1px solid var(--ink);padding-top:10px}
.plate h2{font:800 18px/1.25 Figtree,system-ui,sans-serif}
.colors{display:flex;flex-wrap:wrap;gap:2px 14px;margin-top:4px;font-size:13px;color:var(--soft);text-transform:capitalize}
.colors i{display:inline-block;width:11px;height:11px;margin-right:5px;border:1px solid var(--ink);border-radius:50%;vertical-align:-1px}
.bed{display:block;width:100%;height:auto;margin:12px 0 8px}
.parts li{padding:5px 0;border-top:1px solid var(--edge);font-size:14px}
footer{margin-top:36px;padding-top:12px;border-top:1px solid var(--ink);color:var(--soft);font-size:14px;max-width:80ch}footer p+p{margin-top:8px}
@page{margin:14mm}
@media print{body{background:#fff}.page{max-width:none;padding:0}main{grid-template-columns:1fr 1fr;gap:22px}.bed{max-height:72mm}}`;

export function printGuide(plan) {
  if (!plan?.printer || !Array.isArray(plan.plates) || plan.blocked?.length) throw new Error('Resolve the print plan before saving the guide.');
  const {width,depth,height,automatic,slots}=plan.printer;
  const plates=plan.plates.map(plate=>{
    const counts=new Map();for(const p of plate.parts){const key=`${p.name} · ${p.color}`;counts.set(key,(counts.get(key)||0)+1);}
    const shapes=plate.parts.map(p=>`<rect x="${escape(p.x)}" y="${escape(p.y)}" width="${escape(p.width)}" height="${escape(p.depth)}" rx="1.5" fill="${hex(p.color)}" stroke="#17211d" stroke-width=".6"><title>${escape(p.name)} · ${escape(p.color)}</title></rect>`).join('');
    const tower=plate.tower?`<rect x="${escape(plate.tower.x)}" y="${escape(plate.tower.y)}" width="40" height="70" fill="none" stroke="#46544c" stroke-width=".8" stroke-dasharray="3 2"><title>Reserved color-change tower area</title></rect>`:'';
    const bed=`<rect width="${escape(width)}" height="${escape(depth)}" fill="#f3ead6" stroke="#17211d" stroke-width=".8"/>`;
    const colors=plate.colors.map(c=>`<span><i style="background:${hex(c)}"></i>${escape(c)}</span>`).join('');
    return `<section class="plate"><h2>Plate ${escape(plate.number)} · ${plate.kind==='fit'?'Joint test first':plate.kind==='vase'?'Vase only':'Bouquet pieces'}</h2><p class="colors">${colors}</p><svg class="bed" viewBox="-1 -1 ${escape(width+2)} ${escape(depth+2)}" role="img" aria-label="Plate ${escape(plate.number)} layout">${bed}${tower}${shapes}</svg><ul class="parts">${[...counts].map(([label,count])=>`<li>${count} × ${escape(label)}</li>`).join('')}</ul></section>`;
  }).join('');
  const c=plan.calibration||{};
  const facts=[
    ['Build plates',`${plan.plates.length} estimated`],
    ['Printed pieces',`${plan.totalParts} pieces`],
    ['Build volume',`${escape(width)} × ${escape(depth)} × ${escape(height)} mm`],
    ['Colors',automatic?`${escape(slots)} automatic color slots`:'One spool at a time'],
    ['Joint test',`Hole ${escape(Math.round((c.rib||.4)*10))} · ${c.tested?'hand-fit recorded':'physical fit not tested'}`],
    ...(c.filament?[['Test filament',escape(c.filament)]]:[]),
    ...(c.neckMeasured?[['Vase neck opening',`${escape(c.neckMeasured)} mm measured`]]:[]),
  ].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Petal plate guide</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@500;700;800&family=Permanent+Marker&display=swap"><style>${STYLE}</style></head><body><div class="page"><header class="masthead">${LOGO}<div><h1>Plate guide</h1><p class="lede">${plan.plates.length} estimated plates · ${plan.totalParts} pieces · a layout plan, not G-code</p></div></header><dl class="facts">${facts}</dl><p class="note">Open the STLs in your slicer and confirm spacing, brims and color settings. Use your browser’s Print command to print this guide or save it as a PDF.</p><main>${plates}</main><footer><p>Print the joint coupon and test peg before the rest. Print each exported piece at its original scale. The vase needs a separate spiral-vase setup with no top layers or infill and a 4 mm bottom. Check the sliced single wall against your nozzle.</p><p>Plate layouts reserve 5 mm edges and 6 mm gaps. Dashed outlines reserve tower space; your slicer determines its actual size. Read the kit’s parts-list.md for stem-by-stem assembly and fit guidance.</p></footer></div></body></html>`;
}
