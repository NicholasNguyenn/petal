# Bouquet style guide

What a good Petal bouquet looks like, written as rules the solver can be measured against. The references are the LEGO 10374 Bouquet of Pink Roses box and florists' round (Biedermeier and posy) bouquets. Each rule names its measure; scratch scripts in the agent log compute them.

## 1. Silhouette: a dome, not a box

Draw the outline of the crown from the side. It should be round on top and fall away at the shoulders. At the bottom it tucks back in toward the vase mouth, like a ball sitting on the vase, rather than ending in a flat, wide underside on a stalk of stems (see section 1a).

| Measure (average of 8 side views) | Dome | Box | Target |
|---|---|---|---|
| **Fill**: outline area / bounding box | 0.79 | 1.00 | 0.74 to 0.825 (was 0.82; raised with the user's OK on 2026-11-17 for the 30-rose crown in the 245 mm vase) |
| **Shoulder**: outline height at 70% of the half-width / full height | 0.71 | 1.00 | 0.62 to 0.78 |
| **Width / height** of the crown | n/a | n/a | 1.3 to 1.8 |

A fill above about 0.85, or a shoulder above about 0.85, reads as square. The crown then has steep sides, because the outer flowers are stacked up its flanks instead of spreading low and wide.

## 1a. A tight, dense base (user feedback, 2026-11-17)

Real bouquets are tightest and densest near the bottom: the lowest flowers sit on the vase rim, facing out and a little down, and hide the stems.

- **Measure:** split each of the 8 preview views (30° down, outline including the vase lip) into bottom, middle and top thirds by height, and count the share of each third that flower heads cover (`docs/prototypes/crown-bands.mjs`).
- **Target:** the bottom third is covered at least as well as the middle.
- **The rounded presets today** (bottom / middle / top): 12 roses 57 / 88 / 91%, 18 roses 61 / 88 / 90%, 24 roses 67 / 90 / 92%, 30 roses 69 / 89 / 92%. The bottom is the sparsest part.
- **Why:**
  - The lowest roses sit at the crown's widest point, 83–126 mm out from the centre line and 50–60 mm above the lip.
  - Below them, the bent stems fan out across a 66–94 mm mouth.
  - From the preview's angle, that open band between the lip and the lowest ring is the sparse bottom.
- **Fix (2026-11-17): rim crowns.** The rounded presets were re-solved so the lowest roses come down toward the rim instead of floating above a fan of bare stems (`docs/prototypes/tight-base/`).

  | Roses | Lowest bloom above the rim, before → now | Bottom third covered, before → now |
  |---|---|---|
  | 12 | 18 mm → resting on it | 65 → 69% |
  | 18 | 12 mm → resting on it | 64 → 75% |
  | 24 | 22 mm → 13 mm | 69 → 77% |
  | 30 | 22 mm → 17 mm | 71 → 72% |

  - **Test:** `app/density.test.mjs` requires at least 68%.
  - **Bigger crowns:** 24 and 30 roses can't sit fully on the rim. Their lowest ring is wider than stems from the neck can reach that low.
- **Tried and removed: a leaf collar.** A printed ring of leaves around the vase rim filled the base to 86–90%, but the user found it looked funky around the pot. Cupped versions only fit with stems gathered through a 30 mm neck. The design is in the 2026-11-17 agent-log entries.

## 1b. The vase is part of the look (2026-11-17)

Long-stemmed roses stand in a tall vase, and the vase needs a real silhouette.

- **Proportion:** florists aim for an arrangement about 1.5–2× the vase's height (sources below).
  - The old 105 mm pot was about 2.2×.
  - The rounded crowns stand in a 200 mm vase, about 1.7–1.9×.
- **Silhouette:** a vase reads as a vase through distinct parts (foot, body, shoulder, neck, lip) and clear transitions between them. Classic example: the pear-shaped body, slender neck and flared mouth of a yuhuchun vase.
  - Avoid near-straight sides with every angle about the same: they read as a tube.
- **What failed:** a ribbed straight column (radius varied ±10% over 200 mm), with ribs the full height. It looked like a corrugated paper cup or a candle.
- **Shipped:** a **baluster** after the user's reference (`docs/prototypes/vase/reference-baluster.png`, a guanyin-style porcelain vase):
  - a flared foot and a slim low waist (about 15% of the height);
  - a body widening to a high shoulder (about 72%);
  - a short narrow neck and a flared mouth.
  - **Reference measurements:** the radii are fractions of its height (`REF` in `docs/prototypes/vase/baluster.mjs`). The reference is about 2.3× as tall as it is wide, with a neck radius of about 0.13× its height.
  - **Fitting:** scaled to each bouquet's solved neck and fitted outward-only around the solved profile (`balusterOver`), with the bulge eased until every wall is 45° or less.
  - **Result:** all four rounded presets stand in a **245 mm** baluster (re-solved), 127 / 150 / 146 / 154 mm wide, height/width 1.93 / 1.63 / 1.68 / 1.59. The 30-rose crown needed a gentle compaction and the 0.825 fill limit.
- **Why not the reference's full slenderness:**
  - It comes from a narrow neck. A 62 mm neck (radius 31 at 240 mm tall) found no stem route for 12 roses: the slim waist forces every stem upright, and they crowd.
  - A 72 mm neck routed only with the crown raised 12 mm above the rim, which failed the base-density tests.
  - 245 mm is the tallest that fits the 250 mm build height.
- **Glaze:** slate (`GLAZES` in `app/model.js`, `vase.color`), a deep blue-grey that contrasts with pink and shows the curve through its highlights.
  - Porcelain white is the classic alternative. Sage blends into the green scene.
  - Comparison shots are in `docs/prototypes/vase/`.
  - Ribs stay available (`vase.flutes`) but are off.
- **Stability:** the wide low body helps, but add dry ballast and test before a full bouquet.

Sources: [Sotheby's Institute, outline of a vase](https://sa.sothebysinstitute.com/outline-of-vase); [Gotheborg, porcelain shape names](https://www.gotheborg.com/glossary/namesofshapes.shtml); [Ru porcelain yuhuchun study](https://hrmars.com/papers_submitted/26194/from-song-dynasty-to-modernity-the-morphological-evolution-and-cultural-continuity-of-ru-porcelain-yuhuchun-vases.pdf); [Bloom & Wild, choosing a vase](https://www.bloomandwild.com/how-to-choose-perfect-vase); [Livingetc, florists' vase mistakes](https://livingetc.com/news/flower-experts-reveal-vase-tip).

## 1c. The short vase is a bowl (2026-12-24)

User feedback: the short vase looked especially bad. Any mixed bouquet, whatever its size, stood in the narrowest vase (34 mm across inside), so its flowers floated 40-60 mm above the rim on a stalk of bare stems, about 3.1x the vase's height in all.

![Before and after](screenshots/short-vase-before-after.png)

- **Bowl:** a round-bellied 105 mm bowl. Its mouth (48-144 mm across) follows the dome its flowers cover (`vaseFor`), so six stems get a small vase and thirty a wide one.
- **Low dome:** every bouquet in it is packed, not only roses. Each bloom takes a share of the dome matching its size: equal shares left a hole in the middle.
- **Reach:** stems may lean 40 degrees in the bowl (24 in the tall vase). Asking rim flowers to sit lower than a straight stem can reach only makes them climb and stick out.
- **Rim:** the lowest blooms rest near the lip. Leaf rings on existing joints and short foliage sprays green it. The printed collar ring (section 1a) stays out.
- **Front:** the settled bouquet is turned so its fullest side faces the front view.
- **Result:** no overlaps in 16 test bouquets of 1 to 30 stems; about 2.3-2.6x the vase's height. Florists aim lower (1.5-2x), which these stem lengths can't reach at 105 mm.
- **Lesson:** early versions scored better on the measures above and still looked ragged. Render before trusting the numbers.

### Natural and full (same day, second pass)

![Before above, after below](screenshots/short-vase-natural.png)

- **Gather:** after the flowers settle, heads are drawn in toward the mouth by small moves that touch nothing (`gather`), so blooms close up over the bare stems.
- **Uneven on purpose:** spots spiral with varied heights, a mid-size rose takes the top instead of a bud, and faces turn toward one focal side. When tulips are under half the bouquet, one drops down among the wider blooms.
- **Greenery:** leaf rings are cupped and spray blades folded. Foliage sprays stand straight, with no elbow. Baby's breath tucks 35 mm under the nearest heads.
- **Softer roses:** ruffles are calmed to match the smoother tulips and daisies (`flowers/fit/soften_roses.py`).
- **Picture score:** `look` scores the front view; 0 is perfect. It costs bare stems, a ragged outline, lopsided weight, loners, hidden heads, flower backs, and the biggest bloom dead centre.
- **Best of several:** each bouquet of 3 or more flowers is settled 4 to 8 ways side by side (`triesFor`) and the best score kept.
- **Ready-mades are picked by eye** from the top scores (`SEEDS` in `solve-ready-made.mjs`). The score narrows the choice; it doesn't make it.
- **Not checked:** a slice or a print.

### Five fixes (2026-12-31)

![Before above, after below](screenshots/five-fixes.png)

- **Tall vase:** every bouquet there now packs into the same low dome as in the bowl, 20 mm higher (`LOW.tallRise`). Before, mixed ones stood on 60-100 mm of bare stem. Past 24 stems it uses the wide-necked vase: the 30-rose crown's own neck (43 mm) jammed thick mixes, with up to 9 mm of overlap.
- **Rose crowns:** 12, 18, 24 and 30 roses are re-solved the same way and pass `density.test.mjs`. Blooms turn toward the viewer, so they stray further from the dome's own facing (mean under 40 degrees).
- **Stem joints:** each 8 mm collar swells out of the shaft over 16 mm along an S-curve, not a 4 mm cone, so joints no longer read as bamboo.
- **Dahlia:** rings of narrow petals that get shorter and steeper, over two flat skirt rings that hide the support cup. At most 9 mm2 of overhang in every stage, form and size.
- **Tipping:** the bowl's foot is 10 mm wider, and the kit says how much sand or gravel keeps the bouquet up when tipped 15 degrees (`ballast`): none to 150 g in the bowls tried, 50-950 g in the tall vase. These are estimates from mesh volumes.
- **Speed**, desktop Chrome with 8 cores: short 0.5 s for 6 stems, 1.0 s for 18, 3.6 s for 40; tall 0.5, 1.6 and 9.5 s.
- **Leggy bouquets** (31 Dec): the picking score now also charges for standing tall against the width (`LOW.tallest`), so the opening mix went from 0.95 to 1.05 times as wide as tall. The 30 roses a first visit opens on are now a settled dome in the wide-necked vase instead of the routed crown, and their kit needs no bent stems.
- **Still weak:** small bouquets still show some stem, and 20 large dahlias with 20 roses still overlap in the bowl (6 mm; the app lists it).

Sources: [University of Washington, arrangement height](https://depts.washington.edu/hortlib/pal/flower-arrangement-tips/); [Afloral, vase mouths and stem counts](https://www.afloral.com/blogs/home-styling/guide-to-vases-compotes-bowls); [CBC, vases for each arrangement](https://amp.cbc.ca/life/home/the-ideal-vase-for-every-type-of-floral-arrangement-1.6477322). Read as search summaries, not in full.

## 2. Height follows facing

- **Top:** the flowers facing straight up are the tallest. Nothing tilted more than 45° stands level with them.
- **Shoulder:** height falls smoothly as the flowers turn outward.
- **Rim:** the rim flowers face sideways or a little down, and sit lowest.
- **Measure:** the tallest blooms are the upright ones (within 30° of vertical), and the rank correlation between tilt and height is below −0.85.

## 3. Facing: every bloom faces out of the dome

- Each head faces the dome's normal where it sits: on average within 20°, never past 40°.
- There's a little variation, so the dome doesn't look machined.

## 4. Density: blooms touch

- Neighbouring blooms touch or nearly touch, as in the LEGO box.
- **Measure:** the mean gap to the nearest bloom is under 6 mm, and at least a third of the roses are within 3 mm of a neighbour.
- Real overlaps are never allowed: the collision shapes guarantee the printed parts don't intersect.

## 5. Stems and vase

- Only a short collar of stem shows between the vase lip and the rim flowers: under 40 mm.
- The crown is about 2 to 3 times as wide as the vase mouth, and sits on the vase like a cap rather than floating above it on a bundle of stems.

## 6. Variety and colour

- **Forms:** three per stage (classic, relaxed, tight), and no two neighbours share both size and form.
- **Colour:** blush, pink and berry spread through the crown, not banded.
- **Size:** buds sit high or in the gaps, and open blooms sit on the shoulders, where they show their faces.

## 7. Fillers

- Baby's breath is tucked between the roses at the crown's surface, never floating above it.
- Leaves sit low, around the rim and the stems' collar.

## Why straight stems make boxes

Every stem passes through the vase neck and leans at most a set angle. The roses can therefore only fill a cone above the neck. A low, wide rim, which is what makes a dome, needs flowers far from the axis but low down, exactly where that cone is narrowest. Pushed by their neighbours, the outer flowers climb the cone instead, and the outline gets steep sides.

The ways out are:
- **More lean:** a wide or low mouth lets the stems fan wider.
- **Steeper head connectors** (75 to 90°): rim heads hang outward from shorter stems.
- **A dome set higher:** the cone is wider higher up, at the cost of more visible stem.
- **Heights that follow where flowers can actually reach.**

The prototypes in the agent log try each of these.

## Where the presets stand (2026-11-14)

| Preset | Fill | Shoulder | Width / height | Verdict |
|---|---|---|---|---|
| 12 roses | 0.85 | 0.80 | 1.21 | boxy |
| 18 roses | 0.86 | 0.89 | 1.21 | boxy |
| 24 roses | 0.93 | 0.94 | 1.29 | box |
| 30 roses | 0.88 | 0.89 | 1.26 | boxy |

**Prototypes inside the current design** (straight stems, head turns up to 70° or more):

| Prototype | 18 roses: fill / shoulder | 30 roses: fill / shoulder |
|---|---|---|
| Heights from where heads actually are | 0.88 / 0.91 | 0.87 / 0.88 |
| More lean in wide mouths (32°) | 0.86 / 0.89 | 0.90 / 0.95 |
| Both | 0.88 / 0.91 | 0.85 / 0.83 |
| Big roses on top, buds at the rim | 0.90 / 0.91 | 0.89 / 0.85 |
| Rim turns up to 90° | 0.85 / 0.89 | 0.94 / 0.95 |
| Both | 0.90 / 0.91 | 0.88 / 0.85 |
| Everything | 0.89 / 0.88 (2 contacts) | 0.84 / 0.75 (21 contacts) |

None reaches a dome cleanly, which confirms that reach, not height rules, is the limit. A dome needs a structural change:
- **Bent upper stem pieces** for the outer ring: straight through the neck, then curving outward above it. The holder mode already prints 30° bent pieces.
- **A low, wide bowl** instead of a vase: stems can lean 40° or more, the classic dome arrangement.


## Rounded comparison (2026-11-15)

The optional rounded rose sets now meet the original silhouette, facing, height-rank and density limits. They use outward15/30degree stem bends, variable-height joints, and wider vase mouths. The original arrangements above remain the comparison baseline.

| Roses | Fill | Shoulder | Width/height | Mean gap | Nearly touching |
|---|---:|---:|---:|---:|---:|
|12|0.807|0.747|1.49|3.72mm|8/12|
|18|0.818|0.754|1.45|5.40mm|9/18|
|24|0.812|0.745|1.52|5.24mm|10/24|
|30|0.815|0.748|1.52|5.95mm|10/30|

The crown envelope uses the actual printed head/white-floret capsules in an ellipsoid, rather than a sphere fitted to bloom centroids. Every printed bloom stays inside that envelope; the tallest printed blooms face up. All heads continue outward from their stem tops. Four white sprays fit in each set; low leaf rings and foliage occupy checked space. `node app/dome.test.mjs` enforces these rules without changing the original tests or thresholds.

Rounded layouts are verified rose-set designs. Geometry edits return to free stems; colours and flower IDs can change while retaining the rounded layout. Choose **Rounded crown** to compare the two looks. Test-print a few joints and stems in the ballasted vase before relying on physical fit and stability.


## Fuller crowns (2026-11-16)

Visual feedback showed that nearest-neighbour spacing alone was insufficient: a crown could pass while retaining a bare stem collar and large visible holes. The rounded sets now use a tighter, lower composition with the same rose counts.

A new projected-coverage test counts floral head area inside an outline that includes the vase lip, across eight views. Targets: mean coverage>=79%, default view>=78%, worst view>=75%, and the lowest bloom no more than25mm above the rim. These supplement the original shape, facing and clearance limits.

Mean coverage for12/18/24/30roses is now79.6/80.2/83.4/83.7%, compared with73.3/75.3/77.3/79.0%. The12-rose mean gap fell from3.72to1.48mm and its lower collar from36.9to18.4mm. All four existing silhouette tests still pass; printed heads and florets stay inside the crown envelope. Wider necks and refitted low foliage are included in the exported kits.


## Layered30-rose comparison (2026-11-22)

The rounded30-rose study now fills volume as well as its outside shell:12open blooms,12half-open roses and6buds, with eight half-open roses tucked deeper in. Larger roses form the middle; the pink/blush/berry colours are grouped spatially. The neck is about29% narrower while the vase remains245mm tall. Broader low foliage conceals the lower joints. Compare earlier retains the prior30-rose design, and the original free-stem factory remains unchanged.

Keep the existing shape, facing, coverage and clearance limits. Floral coverage uses the primary rose/vase outline and counts actual white florets inside it; green shafts/branches and flowers outside that outline do not inflate coverage. Compound stem turns use multiple tested15/30degree parts, never an unsupported single large bend. The same rod/leaf plan and foliage dimensions must continue to drive preview, collisions and print files.
