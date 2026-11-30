# Agent log

Agent contributions, decisions, and failed cases, for the project writeup. Add an entry whenever an agent changes the design or a check fails.

## 2026-10-15: prototype, Claude Code (Opus 5.5)

Written by the agent from a pasted planning handoff, before the course proposal was applied to this code:

- `bouquet.py`, `test_bouquet.py`, `experiment.py`, `experiments/contract.md`
- `scad/connector.scad`, `scad/daisy.scad`, `scad/daisy.json`, `scad/coupon.scad`, `profile.json`

Proposed by the agent and not yet reviewed by Nicholas:

- Separate D-flat pins with sockets on every printed part, instead of pegs built into the parts.
- All connector dimensions, the clearance value, and the minimum wall.
- Modeling every part in print orientation, with assembly transforms solved from socket frames.

Checks run: `python test_bouquet.py` passed. It includes a blocked socket, thin wall, two bodies, floating part, and changed connector dimension. No slicer check or physical print has been done.

### Failed case: LLM smoke test

- **Input:** `python experiment.py tulip --attempts 2`
- **Symptom:** the harness reported "first-pass valid 0/2".
- **Cause:** both model calls were refused with HTTP 429 "individual spend limit". Plain `claude -p` failed the same way. `claude auth status` showed the CLI on an Enterprise seat, not the Pro plan used by the desktop app. No design was generated, so 0/2 was wrong: it counted a service failure as a design failure.
- **Fix:** `experiment.py` now aborts on a failed model call and scores nothing.
- **Check:** `python experiment.py tulip --attempts 1` printed the HTTP 429, wrote no score, and exited 1.
- **Evidence gap:** the agent deleted the two run folders afterward, and the fix predates this repository, so no diff exists for it. Run folders are now kept and committed.

## 2026-11-02: scope aligned to the proposal, Claude Code (Opus 5.5)

The agent compared the prototype with the proposal and course guide, then rewrote `PLAN.md` around the proposal. Nicholas chose the repository setup and reported more than 4 weeks to the deadline and access to a personal printer.

## 2026-11-02: restart direction and print test 1, Claude Code (Opus 5.5)

Nicholas rejected the October flower look and the command-line feel, and wants to maximize prettiness. The agent rendered style concepts in `concepts/`. Nicholas first preferred lobed plates, then rejected flat plates as ugly next to real LEGO flowers, and approved a curved-petal look study (`concepts/pretty.html`). The agent had recommended the plate style; that recommendation prioritized printability over the goal Nicholas stated. The software restart hasn't started.

The agent then wrote print test 1 (`print_tests/round1/`). Nothing has been printed.

### Failed cases caught before printing

- **False "not closed" mesh.** `daisy_center` was reported as open. Testing vertex welding at 3 to 6 decimals showed duplicate edges only at 3 and 4, and none at 5 and 6. The cause was `mesh_stats` rounding to 4 decimals, which merged tiny features. It now rounds to 5. Check: the piece reports closed, and `python test_bouquet.py` passes.
- **Steep petal edges too thin.** Rose and tulip measured 0.35 mm and 0.44 mm (5th percentile). Thickness was applied along z, so steep curves got thinner. It now compensates for slope. Check: tulip rose to 0.66 mm. The rose stayed at 0.33 mm, probably at seams where petals overlap, which is not confirmed.
- **Daisy ring below the bed.** Petal tip droop pushed the flat-backed ring to z = -0.279. The flat-backed petal now has no droop. Check: it rests on z = 0.
- **Rose overhang.** At a 46° tilt the rose layer had 484.8 mm² of overhang. At 56° with less tip curl it has 28.5 mm². That makes the printed layer steeper than the look study's more open layers.

## 2026-11-02: request page UI, Claude Code (Opus 5.5)

Nicholas chose the Flower Market Stall direction and said its first sketch looked bland. The agent built `app/`: a 3D bouquet, marker cards, a request bar and a kit sheet, running on labeled demo data. The AI, real print files and in-browser OpenSCAD are not connected. `app/model.test.mjs` checks quantities against hand calculations, including 76 pieces for "two daisies and one tulip".

An independent design reviewer ran three passes over captures from `.impeccable/capture.mjs`.

### Failed cases from review

- **Screenshots rejected.** The first captures were too small and came from a hidden pane that stalled animation. The agent moved to headless Edge at full size. That immediately exposed a real bug: the page overflowed by 22 px once the kit grew, cutting off the request bar. The body only had a minimum height; it now has a fixed one on desktop.
- **Uncounted parts.** Nine decorative leaves rendered in the bucket but weren't in the kit, and they stayed visible at 0 pieces. They were removed, so only counted parts render.
- **Wrong provenance.** The sheet and download named the latest change as the request. The original request and later changes are now kept separately, with a test.
- **Fixes causing regressions.** The spiral rose fix turned "red" roses salmon pink, and later framing changes covered the bucket's foot. Both were caught by the second review pass and corrected. The reply still covers the foot on a two-line phone rejection.
- **Capture script hangs.** It left 31 browser processes running and waited on a closed browser. It now stops the process tree on exit.

Open: a selected flower deep in the bouquet can stay hidden, so its width change can't be seen on the flower. Motion, real GPU frame rate and a real phone swipe are untested.

## 2026-11-03: print test 1 results and print test 2, Claude Code (Opus 5.5)

Nicholas printed test 1 (photos in `print_tests/round1/photos/`).
- **What worked:** every piece printed without supports. The daisy center came out crisp, contrary to the agent's prediction that its bumps would blur.
- **Nicholas's verdict:** the petals are ugly, specifically the petal shapes and the fused, flat look.
- **Agent's reading:** fusing turned petal overlaps into shallow ridges, and the teardrop outline is too crude.

The agent then designed test 2 (`print_tests/round2/`): one rose from separate, reshaped, thinner petals that slot into a hub, plus a fit coupon. Nothing from test 2 has been printed.

### Failed case: a checker counted air pockets as loose pieces
- **Symptom:** the reworked bud measured as 4 separate bodies.
- **Cause:** all extra shells sat inside the bud, with negative volume (-84.6, -2.1 and -0.2 mm³). They were sealed air pockets, not fragments. `mesh_stats` counted every connected shell as a body.
- **Fix:** bodies now count only positive-volume shells, and pockets are reported as voids. A new test checks a cube with an inward-wound inner cube (1 body, 1 void). The bud core was also filled.
- **Check:** `python test_bouquet.py` passes, and the bud reports 1 body.

## 2026-11-03: brick-built style and stack connectors, Claude Code (Opus 5.5)

Nicholas asked to mirror the style of 9 Mecabricks builds: recreations of LEGO Botanical sets 10328, 10280, 10289, 10311, 10329, 40524, 10368 and 10314, plus a fan-made Silent Princess flower. The agent identified the style as repeated simple pieces, crisp flat or single-curve shapes, visible joints, solid saturated colors and textured centers. It rendered a concept with original Petal pieces (`concepts/elements.*`).

Nicholas adopted the style. He rejected clip joints because clip tolerances vary, and chose stack connectors from a photo of a printed flower toy. The agent agreed, reasoning that a peg in a hole depends on one diameter and that crush ribs absorb printer variation.

Print test 3 (`print_tests/round3/`) uses a round peg in a crush-rib hole, with a fit coupon at three rib heights. Its pieces are a base, stem pieces, a leaf ring, a stacked daisy and a stacked rose. Nothing from it has been printed.

Measurement caught three problems before printing:
- the Y-branch's side peg only touched its arm, so it counted as two bodies;
- rose petals dipped 1–2 mm below the bed;
- the coupon's holes opened into the bed.

All three are fixed and re-measured. Print test 2 is superseded.

## 2026-11-03: prettier rose and daisy, Claude Code (Opus 5.5)

Nicholas asked for prettier flowers, pointing again at the 9 Mecabricks reference builds. The agent looked at the renders: the 10328 roses are closed goblets, with petals wrapped around the center and a green star of sepals underneath. The 10280 daisies have low, flat centers. The 10368 chrysanthemum gets its depth from stacked petal layers with a color gradient.

Print test 3 (not yet printed) was revised in place:
- **Rose:** the flat red petal disc became a green sepal star. The petals now curve toward the center instead of away from it. Before, each petal showed its hollow side outward, and the tiers looked like a stack of cups. There are now two cupped tiers, with the middle tier dropped, plus a bud whose three petals nest into a spiral.
- **Daisy:** the 10 mm yellow cylinder became a 7 mm nubbed dome. The 10 wide petals became 8 long and 8 short ones, with the short ones 0.8 mm prouder, so the flower reads as two rows.

### Failed cases caught before printing
- **Rose bud collided with the inner tier** (68 mm³ of overlap). The bud's core was wider than the space inside the inner petals. The inner tier now leans out further (18°, up from 9°) on a 12 mm collar, and the bud is slimmer. Check: pairwise intersections of the stacked tiers, with the peg and rib zone excluded, are empty.
- **Daisy petals reported as not closed.** The raised petals were cut back to exactly the radius of the center disc (9 mm), so their edges coincided. Clearing them to 9.4 mm fixed it. Check: `make.py` reports the piece closed, with 1 body.
- **Thin readings on rose petals** (0.66 mm at the 5th percentile). They come from slivers where neighboring petals cross, not from the petal walls (1.2–1.3 mm). This is recorded as a known risk rather than fixed.

All 12 pieces slice with no warnings: about 1 h 53 min and 33 g for one of each. Nothing printed yet.

## 2026-11-03: app-look flowers as printable heads, Claude Code (Opus 5.5)

Nicholas said he prefers the look of the app preview's flowers, found the new closed rose too upright, and asked whether the app look can be made as stackable parts. The agent ported the app's petal surface (`petalGeo` in `app/garden.js`) to OpenSCAD, so printed petals match the screen. Print test 4 (`print_tests/round4/`) has one-piece rose and tulip heads and a flat-printed daisy petal layer, all on the test 3 connector.

Rule used: a petal shell prints without supports only if it rises at least about 45° from the bed, or lies flat. The tulip (72°, 79°) prints as in the app. The daisy (4°, 14°) prints flat, with its cup kept as relief. The rose's 22–86° spiral is squeezed into 48–78°.

### Measured before printing
- **Rose overhang 288 mm²** at first. The edge ruffle (`wave`) caused 135 mm² of it, and the innermost petals curling past vertical caused 24 mm². Dropping the ruffle and capping tilt at 78° brought it to 128 mm². A gentler ruffle still cost 18–44 mm².
- **Thin cupped edges.** About 20% of rose petal samples were under 0.8 mm, because the app applies thickness straight down. Adding thickness back by the cup slope halved that to about 10%. It raised overhang to 161 mm², nearly all within 14 mm of the center, inside the bloom.
- All three pieces are closed and a single body, and slice with no warnings. Nothing printed yet.

### Decision: keep generating flowers from a petal description
Nicholas asked about other ways to generate flower models. The agent surveyed AI text/image-to-3D services (Meshy, Tripo, Hunyuan3D, TRELLIS 2), Blender procedural flower generators, text-to-CAD (Zoo, CadQuery models), and OpenSCAD sweep libraries. None was tested. Nicholas chose to keep the current approach: the LLM writes the petal rings (count, tilt, width, cup), and the same numbers drive the app preview and the printed parts. Reasons: an edit like "wider petals" stays a one-number change, the printability rule (at least 45° or flat) is built in, and screen and print match. AI mesh output isn't editable code, and it doesn't control thickness, overhang or the connector.

## 2026-11-05: end to end without a printer, Claude Code (Opus 5.5)

Nicholas asked to make Petal work end to end while his printer is unavailable. The app now goes from request to preview to a downloadable print kit:
- **One design source.** `app/model.js` `design()` describes each flower's printed pieces: petal rings (tiers), sepal star, daisy center, lavender spike. The preview (`garden.js`) draws those pieces, and `scad/parts.scad` prints them. Petal tilts follow the print test 4 rule: a petal shell rises at least 48°, or lies flat.
- **Real kit counts.** The kit sheet counts printed pieces, joints included: 14 for "two daisies and one tulip", hand-calculated in `app/model.test.mjs`. The old count of 76 counted every petal as a piece.
- **Print files.** `python serve.py` serves the app. "Download print files" sends the kit rows to `/api/build`, which renders each distinct piece once (cached in `out/parts/`), checks it, and returns a ZIP of STLs, `parts-list.md` and `manifest.json`. The server range-checks every petal number, because model-written designs will pass through it later.
- **Bloom size is printed size.** Each head's scale comes from the widest point of its actual petal surface, so a 50 mm tulip prints about 50 mm across. Before, the size was nominal.

### Failed cases
- **Dahlia reported as not closed.** Two petals touched along an edge, so four faces shared one edge. Nudging ring angles only moved the problem to other sizes. Root cause: `mesh_stats` required exactly two faces per edge. It now requires every directed edge to have its reverse, with no doubled face. That is still watertight and consistently oriented, and allows pinches, which slicers handle. Tests cover a pinch (accepted) and a doubled face (rejected).
- **Daisy at 110 mm fell into two bodies.** The petals scaled outward but the center disc didn't. The disc now scales in width, and its thickness stays 2 mm.
- **Tulip at 110 mm was rejected.** It needed scale 2.86, so the cap was raised to 3.
- **Server hung in the browser.** A single-threaded server blocked on the browser's idle extra connection. It is now threaded, with a lock so builds run one at a time.
- **Mixed text encoding.** Earlier Python edits wrote `–` and `°` into `print_tests/round4/pieces.scad` in Windows-1252. The file was repaired to UTF-8.

### Checks
- `python test_bouquet.py` passes, including `test_print_kit`: a ZIP comes out, and a 30° petal, an unknown piece and a NaN scale are rejected.
- `node app/model.test.mjs` passes.
- Every species passes at both ends of the width (0.75–1.5) and size (50–110 mm) ranges.
- In the browser, `/api/build` returned a ZIP for the default bouquet, then rebuilt one after "wider petals on the left daisy".

### Open
- **Wide shell petals:** at 150% width, rose and tulip heads report 650–3250 mm² of overhang, mostly mild slopes inside the bloom. This is a warning in the parts list, not a block.
- **No bouquet holder:** stems stand alone (Open decision 3).
- **Stems and leaves:** in the preview they are still look-only shapes.
- **Requests:** they still go through the scripted reader. No LLM is connected and there is no replay.

## 2026-11-05: bouquet holder, Claude Code (Opus 5.5)

Nicholas asked for the holder (Open decision 3). Design:
- **Pieces:** a printed version of the preview's bucket, plus an insert that wedges into the bucket's taper 13 mm below the rim.
- **Pegs:** the insert has one peg per flower, on a boss square to the stem. Each peg leans out along a line from a focal point 44 mm below the insert, so stems fan out without crossing. Pegs lean at most 40°, which prints without supports, and spread evenly over the insert.
- **Stems:** every stem gets the same number of 30 mm segments, so any flower fits any peg. The count comes from how much dome area the blooms need: 2 segments for three flowers, 4 for the 13-flower opening bouquet, at most 8.
- **One layout:** `app/model.js` `layout()` now places flowers from this geometry, so the preview shows straight, segmented stems on their pegs, flat leaf rings, and heads along their stems. The kit and `scad/parts.scad` `insert()` use the same peg list.

Tradeoff: the old preview fanned heads up to 74° from upright on curved stems, which can't be built. With straight stems and a 40° lean limit, the bouquet is a taller, tighter cone.

### Failed cases
- **Pegs too close.** At 40 flowers two pegs were 7.6 mm apart, under one stem's 8 mm. Spacing the pegs evenly by area instead of by angle gives at least 9 mm.
- **Outer stems hit the rim.** With the insert at the preview's soil level (17 mm down), the outer stems crossed the rim. The insert moved up to 13 mm below the rim, and the focal point to 44 mm. Rim clearance is now at least 1.7 mm.
- **Bucket reported as not closed.** Where the lathe profile meets the center axis, welding collapses triangles to zero area, and those looked like doubled faces. `mesh_stats` now ignores collapsed faces in the doubled-face test.

### Checks
- `node app/model.test.mjs` passes. It covers hand counts (16 pieces for "two daisies and one tulip", 85 for the opening bouquet, with the segment arithmetic written out), and for 1, 3, 13 and 40 flowers: peg lean, peg spacing and rim clearance.
- `python test_bouquet.py` passes.
- The insert renders and passes the mesh checks for 1, 3, 13 and 40 pegs, with no overhang. The bucket is 112 x 112 x 95 mm, about 52 cm³, with no overhang. A cutaway render shows the insert seated below the rim.
- The server rejects pegs closer than 8.5 mm or leaning more than 40°.
- In the browser, the opening bouquet's ZIP (insert and bucket included) built in about 10 s.

### Open
- **Not checked:** whether heads crowd each other, and whether a full bucket stays upright. The parts list says to weight the bucket.
- **Nothing printed:** insert fit in the bucket and peg strength at 40° are untested.

## 2026-11-05: curved stems, Claude Code (Opus 5.5)

Nicholas pointed out that modular stems can still curve: only the bottom segment has to stay straight. A stem's second segment can now be a bent piece (`scad/parts.scad` `bend()`):
- **Shape:** 10 mm straight around the ribbed hole, a 20 mm arc, then a peg along the new direction. It keeps the 30 mm pitch of a straight segment.
- **Angles:** bends come in 15° and 30°, chosen from the peg's lean (about three quarters as much again, rounded to 15°). Pieces stay interchangeable within a ring of pegs: straight in the middle, 15° on the middle pegs, 30° outside. Heads now tilt out up to 70°, close to the original preview's open dome.
- **Print:** every bend renders as one closed body. The only overhang is the usual 25 mm² peg-hole ceiling, and the tilted peg is within the 40° the insert's pegs already use.
- **Preview:** it draws the bend as an arc in each stem's own frame, and `model.js` `stemEnd()` computes where each head lands from the same numbers.

The wider spread changed the stem count. With the first crowding estimate, the opening bouquet needed only 2 segments, and the preview showed heads piled at the bucket mouth. Giving each bloom about twice its own area on the dome yields 3 segments.

Hand counts: "two daisies and one tulip" is still 16 pieces, with three of its six segments bent (one 15°, two 30°). The opening bouquet is 72: 39 stem segments, 12 of them bent.

Checks:
- `node app/model.test.mjs` and `python test_bouquet.py` pass. They cover bend angles, a 45° bend being rejected, and a bent segment in the ZIP test.
- In the browser, the opening bouquet's ZIP built in about 13 s.

Not checked: heads touching each other, and how firmly a bent segment holds its turn on a round peg. Crush ribs give friction only; nothing keys the rotation.

## 2026-11-05: keyed joints, Claude Code (Opus 5.5)

Nicholas asked to key the joints so bent stem segments can't swivel. Every peg in `scad/parts.scad` now has a 1.4 x 0.8 mm groove on its +x side. Every ribbed hole has a matching key rib at +x, 1.0 mm wide with 0.2 mm clearance per side and at its tip. The three crush ribs moved to 60°, 180° and 300° to make room.

Rotation carries up the stack from the insert:
- The insert's pegs face +x outward.
- Each segment's +x therefore points the way its stem leans.
- A bent segment curves toward its +x, so it can only face outward.

Leaf rings and other thin layers keep a round clearance hole and stay free to turn.

Changes:
- The October D-flat pin was a separate part. This key is cut into the round crush-rib joint from print test 3 instead.
- Print test 3's fit coupon doesn't test the key, so `serve.py` now puts a keyed fit coupon (rib heights 0.3, 0.4, 0.5 mm) and a test peg at the front of every kit, and the parts list says to print and test them first.
- STL file names now include the variant (width, bend angle), so two daisy petal layers or two bends can't be confused.

Checks:
- `test_keyed_joint` measures a stem seated on the one below. Seated correctly, it only touches at the crush ribs (0.16 mm³ of overlap in the faceted model). Turned 90°, the key rib blocks the peg (3.51 mm³). Turned 15°, it still blocks (1.04 mm³), so the play is about ±5°.
- Every piece in the opening bouquet and a 40-peg insert re-render as one closed body. The key adds no overhang.
- Both test suites pass. In the browser, the ZIP built with the fit test first.

Not checked: whether 0.2 mm key clearance suits the real printer. The fit coupon is how to find out.

## 2026-11-05: arranging after florists' rules, Claude Code (Opus 5.5)

Nicholas asked for more default variation in bloom size and especially stem length, for wide blooms not to crowd others out, and for the layout to be based on how real bouquets are made.

### Source
The [INFLIBNET floral-arrangement chapter](https://ebooks.inflibnet.ac.in/hsp02/chapter/floral-arrangement/) gives the rules used:
- the arrangement stands at least 1.5 times its container;
- large, fully open blooms sit low and near the center;
- buds and smaller flowers go on the top and sides;
- stems are cut to different lengths;
- long, slender line flowers extend outward;
- plant material covers the container's rim.

Hand-tied bouquet guides (for example [moblumen.com](https://www.moblumen.com/en/blogs/flower-knowledge/tying-a-flower-bouquet)) describe the dome as flowers added lower toward the sides. A WVU Extension guide returned HTTP 403 and wasn't used.

### Model (`app/model.js` `layout()`)
**Rings.** Pegs are grouped into three rings, from the middle out:
- **Top ring (about 25% of pegs):** line flowers and the smallest blooms, on the longest stems.
- **Focal ring (about 40%):** the largest blooms, lower and near the center.
- **Collar (the rest):** the remaining blooms, on 30° bent outer pegs, low over the rim.

**Heights.** Each ring has a target height: the full 1.5 x bucket height (95 mm) above the rim for the top ring, 60% for the focal ring, 25% for the collar. A per-peg offset of ±8–16 mm makes neighboring stems differ. Each stem takes the segment count (2–8) that lands its head nearest the target.

**Crowding.** Each head is treated as a ball 0.84 times the bloom size; lavender is a slim spike. The biggest blooms keep their places. Any flower that would overlap a placed head moves: top and focal flowers rise on a longer stem, and collar flowers drop if they can, otherwise rise. Wide blooms therefore never crowd smaller ones out. Outer ones are tilted to the side by their bends, and the flowers around them get longer or shorter stems. `crowding()` counts any overlaps left.

**Default sizes.** A flower's size now follows its order within its species: 100%, 85%, 112%, 92%, 120% of the species default, rounded to 5 mm, like a mix of buds and open blooms. Added flowers continue the sequence.

### Results
- **"Two daisies and one tulip":** the daisies are 85 and 70 mm. The tulip (smallest) is on top with 5 segments, the 85 mm daisy is focal with 4, and the 70 mm daisy is in the collar with 2. That makes 21 pieces, hand-calculated in `app/model.test.mjs`.
- **Opening bouquet:** 71 pieces, stems of 2 to 4 segments, the dahlia low in the focal ring, and lavender on top. The tallest head reaches between 1.3 and 2 times the bucket height above the rim (tested). No heads overlap in this bouquet, "three roses and two dahlias" or "twelve roses". 40 daisies leave one overlapping pair.

### Checks
Both test suites pass. In the browser, the opening bouquet's ZIP built in 15 s: 22 rows, since size variants are separate STLs.

### Open
- A stem passing through another flower's head isn't checked.
- Color isn't used. The source puts light colors at the top and dark ones lower.

## 2026-11-05: filling gaps the way LEGO bouquets do, Claude Code (Opus 5.5)

Nicholas found the collision-avoiding arrangement too empty and asked how LEGO flower sets solve it.

### Sources
- **Brick Fanatics interview** with the 10280 Flower Bouquet designers ([brickfanatics.com](https://www.brickfanatics.com/im-very-proud-of-those-sand-green-lego-surfboards)): fullness comes from greenery, and finding big pieces that could act as leaves to fill out the bouquet was the hard part.
- **LEGO's arranging guide** ([lego.com](https://www.lego.com/en-hk/categories/adults-welcome/article/spring-bouquet-ideas)):
  - put foliage behind or around the focal flowers to fill empty spaces;
  - put small, multi-stem filler flowers between the focal blooms;
  - set leafy pieces a little taller or lower than the flowers;
  - stagger the stems;
  - build in layers, with focal flowers in front, accents behind, and filler and foliage in between.

### Changes
**Automatic fillers.** About 0.6 filler stems per bloom, keeping the insert at 40 pegs or fewer, on pegs spread evenly between the blooms' pegs:
- **Baby's breath sprigs** go on the inner pegs, between the focal blooms. Each has 9 arms leaning up to 38°, tipped with upright blossoms that flare at 43°.
- **Foliage sprays** go on the outer pegs, behind and around the blooms. Each has 3 long, pointed leaves facing out and leaning 14–34°.
- **Data and validation:** both are data in `app/model.js` `FILLER`, rendered by `scad/parts.scad` `sprig()` and `foliage()`. `serve.py` range-checks the arms and leaves.

**Placement.** Sprigs aim for 80% of the bouquet's height and foliage for 55%, so they sit between the blooms, a little taller or lower than them. Each filler takes the stem length nearest its target that doesn't overlap a bloom, with up to 4 mm of nesting.

**Tighter blooms.** The crowding ball is now 0.72 times the bloom size, down from 0.84, so heads nest the way real petals overlap.

**Repeats spread out.** Within each ring, each flower takes the free peg farthest around from others of the same kind and color. Before, the three roses sat within 85° of each other; now they are at 40°, 210° and 263°.

### Failed cases
- **Fillers floated on top.** Choosing the stem length with the most room put fillers above everything, since the space above the bouquet is always empty. Choosing the snuggest fit instead put them all down by the rim. Aiming for a height between the rings, as LEGO's guide describes, put them among the blooms.
- **Detached sprig arms.** Arms were tilted and then lifted, which moved the base of the 38° arms off the hub. Two arms were separate bodies. They now fan out from a point on the hub's top.
- **Wrong test.** The first "fillers stay below the tallest heads" check compared stem ends, not tops, and lavender spikes rise 72 mm above their stem end.

### Checks
- Both test suites pass. The demo kit is hand-calculated with its 2 fillers, and the opening bouquet with 8.
- The sprig (30 x 36 x 46 mm) and the foliage spray each print as one body. The only overhang is the peg-hole ceiling, plus about 3 mm² on the sprig.
- In the browser, the opening bouquet's ZIP built: 112 pieces on a 21-peg insert, in about 26 s.

### Open
- Fillers are always added. There is no "no filler" request yet.
- The sprigs' long bare stems show between the blooms.

## 2026-11-05: tall and narrow, after Nicholas's LEGO reference photos, Claude Code (Opus 5.5)

Nicholas sent three photos of LEGO botanical bouquets (a wildflower bouquet in a vase, a mixed bouquet in a large LEGO head, and the 10280 bouquet in a jug). He said ours still looked wide and empty, and that the big flat flowers caused clipping and blocked density.

### What the photos show
- **Shape:** the bouquets are tall and narrow, about 2–2.5 times the vase's height.
- **Stems:** they converge in the neck and stay within about 45° of upright.
- **Heads:** they are small next to the whole bouquet and layered at many heights.
- **Placement:** spikes stand in the middle, flat flowers face sideways at mid height, and spiky foliage sits low at the rim.

### Changes
**Smaller default blooms.** Rose 70 → 55 mm, dahlia 100 → 70, tulip 50 → 45, daisy 85 → 55. The dahlia's flat outer ring was cut from 31 to 22 mm petals, so it reads as a ball rather than a disc. The daisy's flat rows were thickened (1.4/2.4 → 1.8/2.8 mm) so a 40 mm daisy still has petals over 1.2 mm thick.

**Narrower fan.** The focal point dropped to 80 mm below the insert, so pegs lean at most 25° while still spreading over the same 37 mm radius. Bends now depend on stem length: stems of 5 or more segments stay straight, 3–4 bend at most 15°, and only 2-segment stems bend 30°. Before, a long 30° stem carried heads 140 mm sideways.

**Taller and layered.** The tallest heads aim for 2.2 times the bucket height above the rim. Ring heights are 1 / 0.55 / 0.3 of that, and the per-stem height offsets grew to ±40 mm.

**Greenery like LEGO.**
- Foliage sprays aim low (20% of the height), at the rim.
- Sprigs aim for 65%, between the focal blooms.
- Filler rose to about 0.8 per bloom.
- Stems of 4 or more segments get a second leaf ring just above the bend, so tall stems aren't bare.

**Size cap.** The server's scale cap went from 3 to 5. A 110 mm tulip with narrow petals needs 4.2 (113 x 113 x 189 mm), and the build-volume check is the real limit.

### Results
- **Opening bouquet:** about 200 mm across and 240 mm tall, with no overlapping heads. It has 124 pieces on a 23-peg insert, and its ZIP built in the browser in 22 s.
- **"Two daisies and one tulip":** the daisies are 55 and 45 mm. Stems are 5, 7 and 2 segments, with 5 leaf rings. The hand count is in `app/model.test.mjs`.

### Checks
- `app/model.test.mjs` now also checks that the opening bouquet is narrower than it is tall, and that its tallest head is 1.8–2.7 times the bucket height above the rim.
- Every head and sepal star renders and passes at 40 and 110 mm and at 75% and 150% width.
- Both test suites pass.

### Open
- **Stems:** at 8 mm (the minimum around a peg hole) they still read as thick next to LEGO's axles.
- **Piece count:** 124 is high, and every segment is a separate piece.

## 2026-11-05: longer stem pieces and a stem-by-stem build list, Claude Code (Opus 5.5)

Nicholas asked to cut the piece count with longer stem pieces.

**Joints only where needed.** A stem now has a joint only where something sits: the first leaf ring (after the first 30 mm), the bent piece (the second 30 mm, on its own), and the second leaf ring (just above the bend). Between joints, straight runs print as one piece, up to 120 mm. That's about as tall as an 8 mm rod prints upright without wobbling. Longer runs split evenly: 5 units become 90 + 60 mm.
- **Geometry unchanged:** stem lengths, bends and the arrangement are the same.
- **Code:** the split is `app/model.js` `stemPieces()`. `scad/parts.scad` `stem()` takes `STEM_LEN`, and `serve.py` accepts 30–120 mm.

**Build list.** Stems now vary in length and bend, so any flower no longer fits any peg. `builds()` lists every stem bottom up, in peg order from the middle out, for example "Peg 5 (leans 24°), Tulip 45 mm: 30 mm stem piece → leaf ring → 30° bent stem piece, curving outward → tulip head". The app sends it with the kit, and `parts-list.md` prints it under "Stem by stem". The server keeps it as text only and trims it.

**Results.** The opening bouquet went from 124 to 103 pieces. A straight filler stem with no leaves dropped from 7 pieces to 2.

**Checks.**
- The 30, 60, 90 and 120 mm pieces each render as one body, with only the peg-hole ceiling as overhang. 150 mm is rejected.
- The build lists use exactly the kit's stem pieces and leaf rings, and cover every peg once (tested).
- The parts list prints the stem-by-stem section (tested).
- Both suites pass. In the browser, the opening bouquet's ZIP built in about 27 s.

**Open.**
- Pegs are identified only by number and lean. The insert has no printed labels.
- The 120 mm pieces print as tall, thin rods. They may need a brim, and that's untested.

## 2026-11-06: tapered stem tops, Claude Code (Opus 5.5)

Nicholas pointed out the abrupt jump from thick to thin stems. Lavender went straight from the 8 mm stem to a 4 mm stalk, and baby's breath from 8 mm straight into 2.6 mm arms.

**Fix.** `scad/parts.scad` `taper()` gives these pieces a hub exactly as wide as the stem (8 mm, around the ribbed hole, so there's no lip at the joint), then a 14 mm cone down to the stalk.
- **Lavender:** the cone ends at its 4 mm stalk.
- **Baby's breath:** the cone ends at 3.2 mm, and the arms now branch from the top of the cone (22 mm up), not from the hub.
- **Foliage:** its hub went from 9 to 8 mm to match the stem. The leaves cover it.
- **Preview:** `garden.js` draws the same hub and cone. The sprig's crowding reach went from 24 to 37 mm, since its blossoms sit 13 mm higher.

**Checks.**
- The lavender spike, sprig and foliage spray each render as one body. Their overhang is unchanged, since a cone narrowing upward needs no support.
- Both test suites pass, and the opening bouquet's ZIP builds in the browser.

## 2026-11-06: thin flowers down to the connector, prototype, Claude Code (Opus 5.5)

Nicholas asked whether lavender, baby's breath and other thin flowers could stay thin all the way down to the connector.

**Approach (print test 5 prototype, `print_tests/round5/thin.scad`).** The whole thin flower prints lying flat, stem and blooms together, so a long 4 mm stem prints cleanly. Upright, it would wobble and fail.
- **Stem:** 4 mm wide and 3.2 mm thick, with a flat bottom and a rounded top. It curves in its own plane, so no separate bent pieces are needed.
- **Foot:** the stem ends in a tab that slides into a foot, an 8 mm upright piece with a ribbed hole on the insert peg. The foot sits 13 mm below the bucket rim, out of sight. Its slot fits one way, so the curve faces outward.

**Measured.**
- **Lavender:** 31 x 179 x 3.2 mm, no overhang, one body.
- **Baby's breath sprig:** 56 x 165 x 3.2 mm, no overhang, one body.
- **Foot:** 8 x 8 x 18 mm. The only overhang is the peg-hole ceiling.
- **Render:** `standing.png` shows both standing in their feet.
- **Bug caught:** the first stem came out 1.6 mm thick, because a unit hemisphere was scaled to half the target. Fixed.

**Tradeoffs.**
- **One color per print:** the stem prints in the bloom's color unless the filament is changed partway through or the printer has more than one filament.
- **Flat shapes:** these flowers look thin from the side.
- **Strength:** a 170 mm stem of this size is springy. That's fine for light blooms but not for roses or dahlias.

Not in the app yet. Nothing printed.

## 2026-11-06: flat thin flowers in the app, Claude Code (Opus 5.5)

Nicholas approved building the print test 5 approach into the app.

**What changed.**
- **Two pieces each.** Lavender and baby's breath are now one flat piece each (stem and blooms) standing in a foot: `scad/parts.scad` `thin_lavender`, `thin_sprig` and `foot`. The old stacked spike, the 3D sprig and the stem tapers are removed.
- **Color swap.** The blooms stand 0.8 mm prouder than the 3.2 mm stem, so pausing at 3.2 mm to swap filament gives green stems with colored bud tops.
- **One-way tab.** The tab sits 0.8 mm off center, so it only fits its slot one way round. The foot is 10 mm wide to keep the slot's walls thick enough.
- **Layout.** `app/model.js` `placeThin()` gives thin stems lengths of 90–240 mm in 25 mm steps. Each curves outward in its own plane, in 5° steps, by about half its peg's lean. Pieces print rotated 45° on the bed, so 240 mm stems fit a 220 mm bed.
- **Kit and build list.** Each thin flower is now a flat piece plus a foot, which replaces the leaf rings and stem pieces those stems used to need. The preview draws the curved stem, the flat buds and the blossom clusters.

**Failed cases.**
- **Too wide.** With flat lavender capped at 200 mm, the bouquet came out wider than tall (213 x 201 mm), and the tall-and-narrow test failed. Turning the pieces to print diagonally allows 240 mm stems, and the test passes.
- **Syntax error.** A test message contained an unescaped apostrophe ("baby's").

**Checks.**
- Flat lavender and baby's breath from 90 to 240 mm each render as one body with no overhang, the largest at 154 x 199 mm. The foot's only overhang is the peg-hole ceiling.
- Both test suites pass. They now also check that lavender and baby's breath are flat and that flat stems curve in 5° steps. The rim check uses the 10 mm foot.

**Results.** The opening bouquet went from 103 to 91 pieces, and its ZIP built in the browser.

**Open.**
- Seen edge-on, the flat flowers are thin.
- The foot's top stands about 3 mm above the bucket rim.
- A 240 mm stem of 4 x 3.2 mm PLA hasn't been printed, so its springiness is unknown.

## 2026-11-06: one collision model for predicting, avoiding and reporting, Claude Code (Opus 5.5)

Nicholas asked for a consistent collision model that avoids clipping while keeping the bouquet pretty.

### Model
**Shapes.** Every part is a set of capsules (`app/geometry.js`: segment distance after Ericson, *Real-Time Collision Detection* 5.1.9; a ball is a zero-length capsule). `app/model.js` builds them from the same data that draws the preview and prints the parts:
- **petals:** four balls along each midrib, as wide as the petal there, with cup and up to 1.6 x thickness;
- **hubs:** one capsule each; **daisy centers:** one ball each;
- **stacked stems:** a boss and first piece, the bent piece's straight base and a three-capsule arc, the upper run, and leaf rings;
- **flat flowers:** the foot, six arc capsules for the stem, bud spikes, and branches plus blossom-cluster balls;
- **foliage:** one capsule per leaf;
- **bucket:** the rim wall.

Parts collide when they come within 1 mm (`CLEAR`). Printed parts can't pass through each other, so any overlap means the kit won't assemble.

**Consistency checks** (`app/model.test.mjs`):
- every stem's capsules end exactly where its head sits;
- for all four bloom species at default, 40 mm and 110 mm sizes and 75% and 150% widths, sampled top and underside points of every petal fall inside its balls (in the first check about 100k points, all within 0.15 mm, and the ball margin is now 0.7 mm);
- a flower placed twice in one spot is detected.

### Avoiding collisions
- **Heights first.** Stems start at the florist target heights.
- **Length search.** While anything collides, the search changes one colliding stem's length by 1–2 steps, keeping the change that most lowers 1000 x overlap (mm) + (height error / 25 mm)² + 0.15 x length step. Pair overlaps are cached, and the search is capped at 1.5 s.
- **Leaves.** Leaf rings turn freely on their pegs, so each turns afterwards in 30° steps to clear its neighbors. The preview draws the chosen angles.
- **Fillers.** Each takes the length nearest its target that clears everything. A filler that can't clear is left out.
- **Report.** `collisions()` lists anything left. The app shows it under the kit, and `parts-list.md` has a Collision check section.

### Failed cases
- **Bucket check wrong.** It flagged anything below the rim outside the inner wall, including blooms hanging outside the bucket. It now counts only parts touching the wall itself.
- **Too slow.** Arranging 28 daisies took 60 s until pair overlaps were cached.
- **Pair moves:** moving both stems of a colliding pair together didn't help, and was removed.
- **Bend moves:** letting the search choose bends barely helped and widened the bouquet, and was reverted.
- **The real cause:** every remaining collision in the opening bouquet was a leaf ring. Turning the leaves cleared them.

### Results
- **No collisions:** the opening bouquet, "two daisies and one tulip", "three roses and two dahlias" and "12 lavender".
- **Collisions remain, reported:** dense single-species bouquets on this insert (twelve roses: 5, worst 3.7 mm; 20 roses; 28 daisies). The app says to try fewer or smaller flowers.
- **Opening bouquet:** it keeps 4 of its 10 fillers and is now 80 pieces.
- Both test suites pass, and the browser download built with the check included.

### Open
- **Better search:** swapping pegs within a ring might resolve the dense cases.
- **Debug overlay:** a preview overlay of the capsules isn't built.
- **Real prints:** the model covers the designs, not printed parts.

### Follow-up: trying to fit dense bouquets
- **Peg swaps tried:** a colliding flower could trade pegs with another in its ring when no length change helped. No bouquet improved (twelve roses still 5, worst 3.7 mm), so it was removed.
- **Leaf turning made fast:** it now checks only the leaf capsules against the other parts, not the whole flower at every angle. 20 roses dropped from 10.4 s to 1.4 s and 28 daisies to 2.4 s, with identical results.
- **Diagnosis:** dense one-species bouquets don't fit the space. 12 or more blooms of 45–65 mm around a 37 mm-radius insert, with pegs leaning at most 25°, overlap whatever the lengths, pegs or leaf turns. Fitting them means more room: a wider fan (pegs up to 40°, as before the narrowing) or a bigger insert and bucket for big requests. That trades against the tall, narrow look Nicholas asked for, so it's his call.

### Follow-up: a wider fan when crowded
Nicholas chose to let crowded bouquets fan wider. `arrange()` now tries pegs leaning up to 25° (tall and narrow) first. If anything still collides, it tries 30°, 35° and 40° (the most a peg prints at) and keeps the first that clears, or the one with the fewest collisions. Pegs always spread over the same 37 mm of insert, so a wider fan leans them more instead of moving them outward. The rim tests still pass at 40°.

**Results.**
- The opening bouquet stays at 25° with no collisions.
- Twelve roses now fits at 30° with no collisions (it had 5).
- 20 roses drops from 26 collisions to 14 and 28 daisies from 62 to 48, both at 40°. These are still reported.

**Open.**
- **Too slow:** trying all four fans takes 7–11 s for 20+ flowers, which stalls the page. It needs a time limit or a background thread.
- **Still too crowded:** 20+ blooms need a bigger insert and bucket.

## 2026-11-06: loose stems in a vase, opt-in prototype, Codex

Nicholas approved comparing loose stems with the working pegged arrangement before switching. Pegged mode remains the default. Existing uncommitted changes were preserved; nothing was reset or committed.

**Vase.** `app/model.js` exports `VASE`, shared by the preview and export request. The open vase is 98 mm wide and 105 mm high, with a 34.4 mm inner neck, a 0.8 mm modeled wall and a 4 mm base. Its shoulder slopes below 45 degrees. `scad/parts.scad` renders it as one continuous open shell, suitable for spiral-vase slicing: no top layers or infill and a 4 mm solid bottom. The wide base accepts dry ballast; this has not been sliced or physically printed.

**Settling.** `app/settle.js` has no DOM. It uses the existing stem/head capsule geometry and a deterministic version of the arranging seed, with a fixed iteration budget instead of a wall-clock deadline. Rigid straight stems slide and pivot at the floor. Small gravity torque increases lean; capsule pushes, the shoulder and neck constrain the stems. The solver runs 200 iterations, selecting printable stem lengths at the start and every 40 iterations, then leaving a final contact cleanup period. It reports actual overlap without the pegged arrangement's extra 1 mm clearance. `settle-worker.js` keeps the calculation off the page's main thread.

**Kit and preview.** The header's Loose vase toggle, or `?loose`, selects the prototype while preserving the current request. The vase preview uses the export profile. Thick stems use straight pieces up to 120 mm, with a solid bottom piece. Existing keyed joints between stem pieces and heads remain; there are no insert mounting pegs, bends or feet. Flat thin flowers have zero bend and no foot tab. Automatic fillers and leaf rings are omitted in this prototype: putting the pegged layout's fillers into the narrow neck caused substantial overlaps. Selection keeps loose heads attached to their stems. Loose downloads have their own vase-printing and stem-by-stem assembly instructions.

**Failures and adjustments.** Simply changing pivot directions left the opening bouquet with 10+ mm overlaps. Discrete straight-stem length selection and angular corrections that include vertical contact normals brought it below 1 mm. Changing lengths only once mid-solve left a 6.5 mm overlap after vase contact was added; repeating the selection every 40 iterations reduced that to 0.855 mm. Using the unoptimized seed was worse, so loose mode now uses the same arrangement search with a deterministic iteration limit.

**Checks.**
- Both original suites pass: `node app/model.test.mjs` and `python test_bouquet.py`.
- `node app/settle.test.mjs` passes for one tulip, two daisies and one tulip, three roses and two dahlias, twelve lavender, and the opening bouquet. It checks residual overlap below 1 mm, vase/neck containment sampled every 0.5 mm, repeatability (including fresh flower IDs), unchanged input and preview/kit stem-length counts. The opening bouquet's worst overlap is 0.855 mm; the other four fixtures have no reported overlap.
- The vase, solid-bottom stems at 30/60/90/120 mm, and straight flat lavender/sprigs at 165/240 mm all pass closed/one-body/on-bed checks with zero detected overhang and no warnings.
- Syntax checks pass for the changed browser modules. A worker transport check confirms the worker module loads and returns the settled Map correctly.
- A complete three-flower sample ZIP builds from the saved original project: 11 distinct STL files, 16 pieces including the fit coupon/test peg, loose instructions and no reported collisions.
- The fresh local server on port 8772 serves byte-identical saved prototype files. Browser visual QA could not be completed: Computer Use stopped because it could not verify the local browser URL. No visual pass is claimed.

**Open.** Twenty roses still cannot fit: 47 reported contacts, deepest 14.721 mm, about 33 seconds on this machine. The worker keeps the page responsive, but dense requests are slow. The pegged mode's existing crowded-request delay is unchanged. Friction, flex, weight distribution, stability and slicer behavior remain untested. Compare both looks before choosing a default, and test-print a few stems in the weighted vase first.

For comparison, run `python serve.py 8772`, then open `/` for pegged mode or `/?loose` for the vase prototype.

## 2026-11-06: denser pink roses, slim joining stems and a 70-degree head connector, Codex

Nicholas supplied three visual references, especially the pink-rose bouquet, and asked for a denser bouquet with thinner stems that join, considering a 70-degree connector. The references were treated as visual data. The pegged arrangement and legacy rose design remain available; existing uncommitted edits were preserved and nothing was committed.

**Stems and connector.** Loose mode now uses 4.8 mm shafts (40% thinner than the former 8 mm shafts) with short 8 mm collars retaining the existing keyed joint. A solid 120 mm bottom piece keeps its upper collar above the 105 mm vase neck; 30/60/90/120 mm extensions join above it. `SLIM` in `app/model.js` supplies preview and print dimensions. The 70-degree connector turns selected flower heads, keeping the lower stems gathered. Its permanent gusset prints head-peg up, and its angled socket uses a sloped teardrop roof. The stem's groove faces opposite the bloom: the mating test clears the intended orientation and blocks a reversed key.

**Bouquet.** The Pink rose bouquet button and `?loose&roses` load twelve pink/blush roses with 40–65 mm size variation. Upright smaller flowers sit behind a front-facing crown; lower heads use the 70-degree connector. The solver can clock round stems and choose matching printable lengths. Lower flower bases sit less than 60 mm above the rim, reducing the bare-stem gap. Optional flat white sprigs and smaller foliage are fitted only where they clear the requested flowers. The final pink preset fits one branching white sprig; requested flowers are never dropped. Mixed bouquets retain extra height for larger blooms. Loose previews stay still until dragged so the viewing front remains visible.

**Print correction found during the full export.** The legacy rose's rolled edges and unsupported roots produced overhang warnings, despite earlier closed-mesh checks. The new preset uses gentler petal cups and a permanent flaring support cup under the spiral, with a conical socket roof. All twelve pink-preset head meshes now pass without support warnings. The preview and capsule model include the cup; sampled points verify the collision model contains it. The legacy head remains unchanged. A new slim-foliage variant also has a taller hub and conical socket roof. Simple steeper petals alone made the overhangs worse and were rejected.

**Checks.**
- `node app/model.test.mjs`, `node app/settle.test.mjs` and the full `python test_bouquet.py` suite pass. The supported pink crown has no predicted overlap; the mixed opening bouquet's worst overlap is 0.092 mm.
- Tests cover deterministic settling, retained requested flowers, neck containment, upper-collar clearance, stem/connector end positions, print/assembled connector frames, kit quantities and sampled support-cup coverage.
- Every new slim piece size, the 70-degree connector, 270 mm flat flowers and slim foliage passes closed/one-body/on-bed mesh checks without support warnings. Keyed connector mating is checked with actual mesh intersections.
- Local browser inspection worked and showed that the first crown left too much bare stem. That drove the lower tier and front-facing arrangement. A later browser refresh was blocked because Computer Use could not verify the local URL, so the final support-cup revision was not visually rechecked in-browser.

**Still to test physically.** Print one slim bottom piece, one extension and one 70-degree connector first. Check fit and springiness, then try a few stems in the weighted vase. Friction, head weight, tip resistance and the 120 mm shaft's need for a brim are not proven by the mesh tests. Dense requests can still exceed the vase's capacity; remaining overlap is reported.

## 2026-11-06: at least three variants of every flower, Claude Code (Opus 5.5)

Nicholas asked for at least three variants of every flower, using LEGO's 10374 Bouquet of Pink Roses as reference. It mixes open spiral roses, half-open cups and tight buds.

**Change.** Each flower now has a `stage` (`app/model.js` `STAGES`): open, half or bud. The k-th flower of a species cycles through them. Default size follows the stage: 1.1x when open, 0.95x half-open and 0.8x as a bud, varied further by `SIZES`. Codex's `roseTilt` flag is replaced by `stage`, including in the pink-rose preset, which now sets the stage from size. Head designs (`HEADS`) take the stage:
- **Rose:** open spiral from 52° (22 petals), half-open cup from 62° (18), bud from 74° (12).
- **Tulip:** open, opening and closed, with ring tilts 62/68°, 72/79° and 80/85°.
- **Dahlia:** open (flat outer ring, rings 48–72°), half-open (pompom, 50–74° shell rings) and bud (inner rings, 66–80°).
- **Daisy:** double (two flat rows), single (16 slim petals) and young (11 short petals).

Kit rows and build-list labels name the variant.

**Overhang.** Closed tulips and dahlias showed overhang that got worse as they closed (up to 391 mm² for a 70 mm dahlia bud). Capping the petal curl didn't help, and gentler cups made it worse. The cause was unsupported petal roots. Codex's flared support cup under the rose spiral fixed it, so every head with upright petals (rose, tulip, dahlia) now gets it: tulip 73–120 mm² down to 3–4, dahlia 194–391 down to 2–3.

**Checks.**
- All four species in all three stages render as one closed body at 40 mm, default and 110 mm, at 75% and 100% petal width, with no support warnings.
- At 150% width, roses and tulips still warn of 36–389 mm² overhang. This is an existing limit at maximum width.
- The young daisy at 150% width failed the closed-mesh check because a petal edge landed exactly on another. Moving its roots from 6 to 6.3 mm fixed it; all 48 daisy variants pass.
- `node app/model.test.mjs`, `node app/settle.test.mjs` and `python test_bouquet.py` pass.
  - The demo expectations now include the stages.
  - The pink-crown height check now uses its stated limit, 2.5 x the mean bloom size (132 mm). It used a fixed 130 mm, and the mixed crown spans exactly 130.
- Not visually checked in the browser, because the local server wasn't running.

## Dome composition in the loose vase (Claude)

**Request.** "I want the flowers to point outwards like a dome -> for any given orientation there should be a heavy weight to point towards its dome's orientation with some variance", taking cues from the LEGO 10374 pink roses.

**Model** (`app/settle.js`, `crown`, `domeNormal`, `aim`):
- **Facing.** Every head faces the normal of a cap over the crown, upright at the centre and tilting to 80° (`DOME_EDGE`) at the rim.
- **Position on the cap.** A stem's place on the cap is where it crosses z = 200 mm, measured from the crown's centre, so stem length cannot move it. A lone flower is its own centre and faces up its stem.
- **Height.** Heights follow the same cap, from 245/260 mm at the centre to 175/205 mm at the rim. Outer stems therefore pass below inner heads instead of through them.
- **Variance.** A deterministic wobble of up to ±8° in tilt and ±12° in direction, plus the 5° connector steps, keeps it from looking machined.
- **Clocking.** Round stems clock freely, so each connector's turn points along the dome direction. This replaced the "front" bias for all-rose bouquets and the fixed 70° turn for every non-top flower.
- **Turn choice.** The length search tries the two printable turns nearest the dome aim. In its last pass it may take a farther turn, but only to escape a contact.

**Connectors.** `head_connector` now prints at 45–70° in 5° steps. Print checks:
- 45, 50, 55, 60, 65 and 70° are closed, single-body, on the bed and need no supports.
- 40° leaves 89 mm² of overhang.
- 30° and below lift off the bed.

Gentler aims stay straight (0°). `serve.py` rejects anything outside 45–70°; kit rows and build steps name each turn.

**Results.**
- Heads sit a mean of 9–16° off their dome normal across the test bouquets.
- No contacts remain: pink roses, opening bouquet, three roses and two dahlias, and others.
- Browser check of `/?loose&roses` and `/?loose`: a rounded crown, with rim roses facing out and down over the lip and centre heads facing up.

**Trade-offs.**
- The dome packs 12 rose stems and their collars into the neck, so at first no filler fit the pink-rose bouquet. Settling fillers alongside the flowers made it worse (roses overlapped by 2.4 mm), so I reverted it. The sprig follow-up below fixes this.
- The rose-crown height limit went from 2.5 to 2.6 × mean bloom (132 vs 131 mm), because a dome stands taller than the old flat crown.
- The heavier height weighting in the length search, (z − want)/15 instead of /25, holds the cap shape.

**Checks.** `node app/settle.test.mjs`, `node app/model.test.mjs` and `python test_bouquet.py` pass. The settle test now also checks that each head follows its dome normal (mean < 20°, max < 40°), that each bouquet has an upright centre and an outward rim, and that every connector turn is printable.

### Follow-up: white sprigs in the rose dome (Claude)

"Yes, fit sprigs."

**Free space.** Mapping free space in the settled rose dome showed the neck isn't full: a 4.6 mm sprig has up to 5.5 mm of clearance there. The old filler paths spiral in at a fixed 11 mm radius, so they never went through those gaps.

**Search** (`addFillers`, `neckGaps`):
1. The usual spiral paths are tried first.
2. If all of them touch something, `neckGaps` finds up to four of the widest neck gaps (more than 2.6 mm of room each, at least 6 mm apart).
3. Straight paths through each gap, leaning 0–20°, are ranked by clearance from the floor to 80 mm above the neck. The best eight are fully checked.
4. A near miss under 2 mm can still go in if its neighbours make room: everything relaxes for 30 steps, and the move is kept only if no contact ends deeper than before. Otherwise every stem goes back.

**Results.**
- One 240 mm white sprig now fits the pink-rose dome with no contacts. It sits inside the dome, so it shows only between the roses.
- Settling the roses takes about 6 s instead of 4.5 s (in the background worker). The opening bouquet goes from about 4 s to 6 s, because its near-miss fillers try the relax too.
- The "white sprigs fill the pink rose crown" assertion is back.
- `node app/settle.test.mjs`, `node app/model.test.mjs` and `python test_bouquet.py` pass.
- The preview shows the sprig and the status line "1 filler stem fits between the blooms. Heads face out like a dome on 45–70° connectors."


### Follow-up: bloomier baby's breath (Claude)

"Could you make the white sprigs a more bloomy like their own bouquet?"

**What it was.** Four small clusters (20 florets) spaced down the top half of the stem.

**What it is now.** A small flat bouquet of its own. 13 twigs fan out from the stem tip like stems from a binding point:
- nine outer twigs at -72° to 72°, 17–21 mm long;
- four inner twigs, 11–12 mm long, that fill the middle.

Each twig ends in a five-floret cluster, so 65 florets make a rounded dome about 48 mm wide and 27 mm tall above the tip. It still prints flat in one piece.

**One shared list.**
- `SPRIG_TWIGS` and `SPRIG_FLORETS` in `app/model.js` drive the preview (`garden.js buildThin`) and the collision model: one capsule per twig and one 8.5 mm ball per cluster.
- `scad/parts.scad thin_sprig` holds a copy of both lists. `app/model.test.mjs` now checks that the copies match.

**Print area.** The taller spray pushed curved sprigs (240 mm, 20–35° curve) past the 220 mm print area, because they were still exported turned 45°. Thin pieces now turn 45° plus half their curve, which puts their ends on the bed diagonal. Every sprig and lavender from 190 to 270 mm, straight or curved to 35°, is one closed body that fits.

**Results.**
- The pink-rose dome now fits 2 fillers, up from 1. The deepest remaining contact is 0.06 mm.
- The default loose bouquet shows two white floret clouds between the blooms.
- `node app/model.test.mjs`, `node app/settle.test.mjs` and `python test_bouquet.py` pass.
- Checked in the preview. A stale browser cache needed a fresh origin (`localhost` instead of `127.0.0.1`).

### Follow-up: round baby's breath, a slotted X of n (Claude)

"why they so flat", then "you can make slotted X of 'n' to make it fuller".

**Why they were flat.** Each spray printed as one piece lying on the bed, so all its florets sat in one plane.

**Design.** The baby's breath is now four kinds of part, with no supports needed:
- **Stem:** the flat stem as before, now bare.
- **Hub:** green, 16 mm wide and 14 mm tall, printed upright. Its socket takes the stem tip (with a 45° roof) and it has `SPRIG.fins` radial slots from the top.
- **Fins:** `SPRIG.fins` (6) identical flat fins, each a tab that slides 8 mm down a slot plus six twigs.
- **Florets:** each twig ends in a five-floret cluster.

Six fins at 60° give 180 florets in a round puff about 52 mm across. Using an egg-crate cross only works for two pieces. Radial fins in a hub work for any n, and every fin is the same print.

**Fins can't collide.** Neighbouring fins can only touch within 4 mm of the axis, so fins root 8 mm out and no floret comes within 4 mm of the axis. `app/model.test.mjs` checks this for every floret, and checks that `scad/parts.scad` holds the same `SPRIG` numbers.

**Shared data.** `SPRIG`, `sprigTop` (kit rows) and `SPRIG_STEPS` (build steps) in `app/model.js` drive:
- the preview: hub mesh, plus twigs and florets for every fin;
- the collision model: a hub capsule, plus a twig capsule and an 8.5 mm cluster ball per twig per fin;
- the kit rows and build steps in both modes.

**Tests.**
- `test_sprig_fit` assembles the parts in OpenSCAD. A fin has zero overlap with the hub, its neighbour and the opposite fin. The check is meaningful: as a control, a fin against itself overlaps by more than 100 mm³.
- The hub and fin each print as one closed body, on the bed, with no overhang.

**Fitting in bouquets.**
- The round puff is rose-sized, so in the packed rose dome it only fits on a longer stem. Loose sprig stems may now be up to 300 mm; the bare 300 mm stem fits the print area diagonally.
- The pink-rose dome fits 2 fillers: a 285 mm baby's breath whose puff sits just above the roses near the top of the dome, plus foliage.
- The default loose bouquet now fits 1 filler instead of 2.

**Checks.**
- `node app/model.test.mjs`, `node app/settle.test.mjs` and `python test_bouquet.py` pass, including the new `test_sprig_fit`.
- The preview shows a round white floret puff on a green hub.

### Follow-up: smaller, more numerous baby's breath (Claude)

"i think making it smaller and more populated is better like this" (with the LEGO 10374 box: many small white sprays, about half a rose across, tucked between the roses).

**Smaller puff.** About 34 mm across, down from 52:
- tiny florets, 4.2 mm across (2 mm petals), in threes on four twigs per fin;
- a 12 mm hub, 12 mm tall, with a 6 mm socket;
- fins rooted 6 mm out.

There are still 6 fins, so 72 florets in all. The floret radius is now a shared value (`SPRIG.floret` / `SPRIG_FLORET`) used by the print, the preview, the collision balls (5.8 mm per cluster) and the 4 mm axis rule.

**More sprays.**
- Loose bouquets now use two baby's breath for each foliage spray, and up to ceil(n/2) fillers, still capped at 6.
- The pink-rose dome now fits 3 baby's breath, up from 1.
- The settle tests run in 16 s instead of 31 s, because the smaller sprays fit sooner.

**Checks.**
- `node app/model.test.mjs`, `node app/settle.test.mjs` and `python test_bouquet.py` (11 tests) pass. That includes the assembled fit test and the hub/fin print checks.
- In the preview, the rose bouquet reads "No predicted overlap. 3 filler stems fit".

**Not yet like the box.** The sprays mostly find room above the roses, on 285–300 mm stems, rather than tucked into the gaps between them. The rose dome is too tightly packed for a 34 mm puff at its surface.

### Follow-up: tuck the sprays in among the roses (Claude)

"Yes, tuck them in."

**Change** (`app/settle.js`).
- In an all-rose dome (the LEGO 10374 case, flagged `front`), the baby's breath stems now settle together with the roses from the first step.
- `aim` gives each spray the same dome-height target as a rose head at its position, so the roses leave it a gap among their heads instead of the spray poking out above them.
- After settling, any spray still touching something is dropped, worst first, and refitted afterwards with the foliage (`addFillers` now takes an explicit list of kinds). Requested flowers are never dropped.

**Results for the pink-rose bouquet.**
- 4 sprays, up from 3, on 210–240 mm stems instead of 285–300. Their puffs sit at 210–241 mm, among the rose heads (160–287 mm), with no contacts.
- Settling takes about 3.3 s instead of 6.
- In the preview, the sprays show between the roses.

**Why only rose domes.** Doing the same in the mixed opening bouquet pushed its heads up to 57° off their dome aim; that failed the dome check, and contacts rose to 0.2 mm. So mixed bouquets still fit every filler afterwards, in the same order and with the same results as before.

**Checks.** `node app/settle.test.mjs` passes, and so do `node app/model.test.mjs` and `python test_bouquet.py`, which this change doesn't touch.

### Tried and reverted: gather step for density (Claude)

"is there any way to reach the density shown in here?", then "Yes, gather them".

**Baseline.** In the pink-rose dome, neighbouring blooms sit a mean of 16 mm apart; on the LEGO 10374 box they touch. Bloom centres span 134 mm of height, and the lowest is 61 mm above the vase lip.

**What I tried.** For all-rose domes only, a pull during the first 55–70% of settling. It moved each bloom centre (head plus 0.35 × bloom size along the head direction) onto a ball sized for 85% packing of the total bloom area (R ≈ 78 mm for the 12 roses). Stem height targets followed the same ball.

**Results.**

| Pull | Mean gap (was 16 mm) | Worst overlap | Dome check |
|---|---|---|---|
| 0.15 per step, to 70% of settling | 10.6 mm | 1.9 mm | – |
| 0.1 per step, to 55% of settling | 11.9 mm | 0.9 mm | Failed: heads up to 58° off their dome normal, because squeezed heads escaped to far connector turns |

I reverted to the version before this change (the tucked-in sprays), and `node app/settle.test.mjs` passes again.

**Why a pull can't close the gaps.**
- **Discrete lengths:** stem heights move only in 30 mm length steps, so a pull can't lower a head that sits too high. Heads stayed between 159 and 298 mm.
- **The neck:** straight stems through the 34 mm neck lean 24° at most, so low heads can't spread wide.
- **Turns:** connector turns cap at 70°.
- **Collision proxies:** the stand-ins for petals are deliberately oversized, with 1 mm of clearance on top.

Density needs those constraints changed, not just a stronger pull. Candidates:
- finer stem lengths, for example 15 mm steps;
- print-testing 75–90° connectors for a downward-facing bottom ring;
- tighter head proxies;
- a target-first layout: assign each head a spot on the packed ball, then pick its length, lean and turn to reach it.

## Finer stem lengths, then packed spots for the rose dome

**Finer lengths alone (reverted).** Stem lengths in 15 mm steps instead of 30 brought the mean gap to 13.6 mm, but the lowest roses stayed 67 mm above the lip (the stem-cover check allows 60). Lowering the rim target to 160 covered the stems, but the dome check then failed by 0.1° (mean 20.1°, limit 20).

**Kept from that:** `slimPieces` in `app/model.js` now splits whatever follows the 120 mm first piece evenly, in 15 mm multiples of at most 120 mm each. No piece is shorter than 30 mm (checked for 150 to 270 mm).

**Pack spots first (kept, for all-rose domes only).** `packSpots` in `app/settle.js`:
- sizes a ball so the blooms cover its cap at 70% packing;
- spreads spots over the cap in a Fibonacci spiral, down to 80° tilt;
- starts each stem on the line from the neck to its spot;
- pulls the stem toward its spot instead of letting gravity spread it;
- aims the head at the ball's normal;
- picks stem lengths in 15 mm steps.

What didn't work:
- **Spot heights from the round ball:** the low rim is out of reach, because straight stems through the neck lean 24° at most. With the ball high enough to reach, the lowest bloom sat 92 mm above the lip. Spot heights now follow the dome's top-to-rim curve, with the rim at 160 mm.
- **Biggest roses on top:** the 65 mm roses crowded each other and were pushed up to 270 mm stems. Sizes now stay mixed, in the order given.
- **Stopping the pull at 50% of settling:** the crown spread back out to 92 mm and the stem-cover check failed.

| Pink roses (12) | Mean gap | Widest bloom from axis | Bloom centres z | Worst overlap | Sprays |
|---|---|---|---|---|---|
| Before | 16.3 mm | 94 mm | 166–300 | 0.000 mm | 4 |
| Packed spots | 13.9 mm | 78 mm | 168–300 | 0.297 mm | 3 |

All three suites pass.

Open issues:
- the 0.3 mm overlap is new;
- three heads still reach 270 mm stems (the top is still crowded);
- the preview has not been checked by eye.

- **Area-weighted spot spacing (reverted):** the worst overlap rose to 1.3 mm, only 1 spray fit, and the settle tests failed.

## 2026-11-06: lower packed rose dome, zero overlap and four white sprays, Codex

Resumed `docs/handoff-2026-11-06.md`. Preserved the finer 15 mm stem lengths, packed-spot approach, all existing tests and the 45–70 degree connector limit. Nothing was committed, reset or stashed.

**Kept.** Small buds take the upper Fibonacci spots, larger open roses sit farther down the cap. The rose top target is 235 mm instead of 245. Neck seeds use more of the existing neck circle and a 20-degree twist, avoiding a common crossing point. During the final 40 steps, contacts around the coupling band favour sliding the stems over levering their heads, with a second contact pass. A final 40 passes after filler refitting clear the shallow contacts that a newly inserted spray could otherwise reintroduce. These changes apply only to packed all-rose domes; mixed arrangements keep their prior behaviour.

| Pink-rose preset | Handoff baseline | Updated |
|---|---:|---:|
| Worst reported overlap | 0.297 mm | 0.000 mm |
| White sprays | 3 | 4 |
| Mean nearest-bloom gap | 13.9 mm | 12.1 mm |
| Maximum bloom-centre radius | 78 mm | 93 mm |
| Bloom-centre height range | 168–300 mm | 162–283 mm |
| Lowest head base | 160.3 mm | 155.1 mm |
| 270 mm rose stems | 3 | 2 |

Bloom centres use the handoff's head-base + head-direction × 0.35 × bloom-size definition. Dome-normal error is 16.7 degrees mean and 35.7 maximum, inside the existing 20/40 degree limits.

**Rejected.** Lowering the top or reducing packing density alone still sent top heads onto long stems. A 240/255 mm length ceiling made some crowns lower but either lost sprays, left contacts or failed the original dome/coverage limits. Refining normals against the settled cap and redistributing the spray seeds did not pass all limits together. These trials were confined to scratch copies. No test thresholds were loosened.

**Checks.** Original model and settling suites pass; the Python print/export suite also passes. Added regression checks for zero reported rose-dome overlap, all four sprays, mean gap below 13 mm, top bloom centre below 290 mm and repeatability. Existing neck, lower-head, crown-span and dome-normal assertions remain intact. Native Chrome visual review at `http://localhost:8774/?loose&roses` confirmed four sprays and no predicted overlap, including a desktop-width check.

**Remaining.** This is lower and wider, but still not edge-to-edge like the LEGO box. Two long rose stems remain and some green stem is visible above the lip. Further tightening would need separate work on the reachable layout or verified collision proxies; turns over 70 degrees and physical fit/stability remain outside this change.

**Local preview/export follow-up.** The older service on port 8770 kept returning its obsolete 70-degree-only rule despite the correct current source. The saved project is running fresh at `http://localhost:8775/?loose&roses`. Verified that address serves the exact checked solver and exports 32 STL files / 95 parts including the fit-test pair, with no mesh warnings or reported collisions. The visible app kit has 93 pieces and four white sprays.


## 2026-11-06: pink reference palette and joint-mounted foliage, Codex

The user asked to move the bouquet toward the attached pink-rose reference. Kept mixed buds/half/open spiral heads and all mechanical/pose limits. Pink is now a cooler rose pink with blush accents; stems and foliage are deeper green.

Separate foliage sprays could not thread the crowded neck. Expanded turn/clock searches did not help; reserving them during settling lost white sprays or failed original aim/contact limits. Rejected these trials.

The all-rose mode now fits up to eight existing flat leaf rings onto existing slim-stem joints, trying each joint and 15-degree leaf clock. Each ring adds its real 2 mm thickness to the upper stem/head, leaving 6 mm of peg engagement. Every candidate clears other bodies, the vase and its own flower head. Preview, collision shapes, kit and build list include the ring and its lift. SCAD leaf geometry is reused unchanged.

Pink preset: 12 roses, four white sprays, eight leaves; zero reported overlap; 101 visible kit pieces. Bloom centres span 162–285 mm; mean nearest-bloom gap 12.88 mm. Model and settling suites and all 11 Python mesh/joint/export tests pass, retaining all existing thresholds. New regressions cover printed leaf silhouette containment, ring lift, kit counts and build steps. Eight CAD intersection checks found no leaf/next-part overlap. Full export has 33 STLs / 103 parts including the fit-test pair, 16 builds, no mesh warnings or predicted collisions.

Visual review at localhost8776 showed the palette and six-leaf intermediate. Final eight-leaf geometry/export passed; the last browser recheck was stopped because Computer Use could not verify the browser address. No further UI actions were attempted. An unreviewed camera experiment was removed, retaining the reviewed framing. This is closer in colour and greenery, with some bare stem and an approximate reference silhouette. Physical grip/stability needs a small print.

Saved-project preview: http://localhost:8777/?loose&roses . No reset, stash or commit.


## 2026-11-06: 18-rose comparison preset, Codex

The user asked to continue building the 1.5x bouquet. Added an 18-rose preset that keeps the original twelve and adds six 40–45 mm buds. The app now has 12/18 pink-rose controls; `?loose&roses` remains twelve and `?loose&roses=18` selects eighteen. The twelve-rose composition and 34.4 mm inner neck remain available. The larger all-rose arrangement uses a 46.4 mm inner neck, with the same wide body, 105 mm lip, 0.8 mm wall and 4 mm floor. `vaseFor(flowers)` selects shared dimensions for the solver, preview and print kit. Vase context stays on each stem/body; tests check that it cannot leak between presets.

**Selected larger layout.** Packed spots start at a 225 mm top target. Head aims follow the evolving cap, avoiding the fixed-spot aim mismatch at eighteen flowers. Bounded extra contact passes run before optional fillers are refitted and afterwards. A final 3 mm length adjustment lowers the rim rose toward z=164; further collision-free 3 mm cuts move other heads toward their packed heights. Every extension remains 30–120 mm and the first piece remains 120 mm. The printed lengths, connector frames, leaf lifts and build list all use these actual lengths. Turns remain 0 or 45–70 degrees, and stem lean remains at most 24 degrees. These tuning changes apply only to the larger all-rose arrangement.

**Results.** Eighteen roses, four white sprays and eight joint-mounted leaves; zero predicted overlap. Mean/max dome error: 18.46/39.02 degrees. Lowest head base: 161.62 mm; bloom centres: 164.70–284.23 mm; mean nearest-bloom gap: 12.62 mm. The canopy's enclosing diameter is about 270 mm. Visible kit: 137 pieces. Full export: 35 STL files / 139 parts including the fit pair, 22 stem builds, no mesh warnings. Eight CAD leaf/next-part intersection checks found zero overlap.

**Rejected.** Keeping the small neck, using smaller heads alone, or simply applying stronger pushes left contacts and lost sprays. Extra cleanup with the 42.4 mm neck stalled near 0.3 mm. A 46.4 mm neck with fixed cap normals cleared contacts but missed aim/height targets. A 255 mm length ceiling and globally lower targets also missed the original dome limits. Final bounded cap aiming and fine cuts meet the original height, density and aim targets without weakening tests.

**Validation.** Model suite, settling suite (including determinism, neck clearance, all eighteen flowers retained, original dome/cover/gap targets, actual endpoints, kit dimensions and twelve-after-eighteen isolation), and all eleven Python mesh/joint/export tests pass. Export validation caught double-encoded degree/arrow labels from the earlier text copy; repaired them and reran the Python suite successfully.

**Visual check.** In-app browser review showed the fuller crown, four sprays and eight leaves. The 12/18 controls switch the correct vase and counts. Small-screen header controls remain usable. A temporary viewport override was reset. All geometry checks remain predictions; use the larger vase in the 18-rose kit and test-print joints/stability before a full print. No reset, stash or commit.

Saved preview: http://localhost:8779/?loose&roses=18 .

**Saved-address cache follow-up.** Port8777 kept serving old cached scripts in the browser despite exact current files over HTTP. The finished build uses fresh port8779. Local responses now send Cache-Control:no-store and disregard conditional static-file headers, so copied modification times cannot preserve obsolete modules.


## 2026-11-10: three forms per stage, with density unchanged

The user asked for more variety within each kind of flower while keeping the density.

**Kept.** Every stage now comes in three forms: classic, relaxed and tight.
- **Assignment:** the j-th flower of a species and stage takes form j % 3. In the pink-rose presets, every stage shows all three.
- **Relaxed:** every petal is 4% smaller in both directions. In a rose's single-petal spiral, the inner 60% (the heart) also opens by up to 4°, never past 2° above the outer petals.
- **Tight:** petals are 14% slimmer.
- **Size fade:** above a 50 mm bloom, a form fades in proportion to 50/size.
- **Code:** `vary()` in `app/model.js`. Kit rows, labels, the preview and the arrangement cache all carry the form.

**How density is kept.** Each form only changes what stays inside the classic head.
- Settling keeps using the classic head's collision shapes (`headShapes`), so packed layouts are exactly as before.
- 12 roses: mean gap 12.9 mm, bloom centres 162–285 mm, no overlap, 4 sprays.
- 18 roses: mean gap 12.6 mm, bloom centres 165–284 mm, no overlap, 4 sprays.
- A new check in `app/model.test.mjs` keeps this honest. It covers four species, three stages, widths 0.75 and 1.5, and blooms of 50 and 110 mm. Each form's own collision shapes must stay within 0.7 mm of the classic shapes, which is the padding every shape already carries over its petal.
  - Measured worst case: 0.52 mm.
- The same test checks that each form differs from the classic and keeps the 48° print rule.

**Rejected.** These all poked out of the classic shapes:
- turning the head (spin): 1–7 mm, because tulips and daisies have few petals;
- changing a rose's petal count;
- shallower or deeper cups, which swing petal edges outward;
- shorter petals of the same width, which push the widest part out near the base;
- opening the inner rings of tulips and dahlias, which sit between their outer petals;
- inward-curled tips: 2.6 mm on tulips.

A first version without these limits was visibly bolder, but it cost density: the mean gap rose to 13.3–14.9 mm, only 2–3 sprays fit, and up to 0.27 mm of overlap appeared.

**Checks.**
- The model, settling and Python print suites pass.
- All 36 head variants (4 species × 3 stages × 3 forms) and the full 18-rose loose kit built through `serve.build_zip` with OpenSCAD, with no mesh warnings. The worst overhang was 4.5 mm² for heads and 8.5 mm² across the kit.
- The 18-rose kit now has 40 rows instead of 35; heads of one size and stage are now split by form. Total pieces are unchanged: 101 for 12 roses.
- The preview shows the slimmer, more separated tight roses next to fuller ones.

No reset, stash or commit.


## 2026-11-12: berry pink and bolder forms

The user asked for a third pink shade and bolder forms.

**Berry pink.** `berry` (#c94a87) joins the colour list as a deeper pink. I avoided the name "rose", because the chat parser already reads that word as the flower.
- The rose presets cycle blush, pink, berry, pink, giving 3 blush, 6 pink and 3 berry in the 12-rose preset.
- The preset text now says "roses in three pinks".

**Bolder forms.** Forms no longer have to fit inside the classic head.
- **Relaxed:** the inner 60% of the shell tiers (the heart) opens by 8°, never past 2° above the outer shell. Flat petals are 8% broader.
- **Tight:** petals are 14% slimmer with tips curled in (+0.06 curl). The outer shells stand 3° taller and the heart 6° taller, and a rose has two fewer petals.
- **Print rule:** inward curl and taller shells only steepen petals, and every shell stays at 48–88°.
- This applies to every species with shell tiers, so tulips and dahlias get an opening or closing heart too.

**How density is kept.** Collision shapes now cover all forms of a stage at once.
- `headShapes` returns the classic shapes, plus any shape of another form that reaches more than the 0.7 mm padding beyond them.
- A layout therefore doesn't depend on which form each flower takes.
- With the final forms this adds about 2 shapes per rose kind, and the presets settle exactly as Codex tuned them:
  - 12 roses: mean gap 12.9 mm, dome error 16.7° mean and 35.7° max;
  - 18 roses: mean gap 12.6 mm, dome error 18.5° mean and 39.0° max;
  - both: no overlap, 4 sprays.
- The forms test now checks each form's own shapes against these stage shapes.
- The loose kit labels each head's form.

**Rejected.**
- **Settling each flower with its own shapes:** it made the packed domes chaotic. Depending on the spin values, overlaps ranged from 0 to 2.7 mm, and 1–4 sprays fit. The one clean spin pair put the top rose at 299 mm, past the 290 limit.
- **Turning each form's head (spin):** it rotates every petal, which would bloat the shared shapes.
- **Four extra petals for relaxed roses:** this renumbers the whole spiral, so every petal shifts. It added 83 shapes across the preset's rose kinds, and the domes then missed the dome-aim check (40.4° and 41.3° worst, against a limit of 40).
- **Aiming 12-rose heads at the settled cap:** it caused a 0.41 mm overlap and lost a spray, the same result Codex had.

**Checks.**
- All three suites pass.
- All 36 head variants (4 species × 3 stages × 3 forms) and the full 18-rose kit (41 rows plus the fit pair) built through `serve.build_zip` with OpenSCAD, with no warnings. The worst overhang was 4.5 mm² for heads and 8.5 mm² across the kit.
- The preview shows open-hearted and slim, upright roses in blush, pink and berry.

No reset, stash or commit.


## 2026-11-12: collision shapes that hug the petals

The user asked whether the bouquet is on par with LEGO; it wasn't. 0 of 12 roses touched a neighbour, about a quarter of the crown outline was gaps, and bare stems showed above the vase. The cause: every petal's collision shape was a ball as wide as the petal, so a head's shapes reached 41–58% past the real bloom radius (42 mm for a 60 mm rose).

**Kept.**
- **Petal capsules (`petalCapsules`, `printedPoint` in `app/model.js`):**
  - Each petal gets rows of thin capsules every 6 mm (`HEAD_ROW`) along its mid-surface.
  - A row is split into up to 4 capsules where the cup bows more than 0.75 mm off a straight line.
  - Every cell of the 26 × 12 mesh that `scad/parts.scad` `petal()` prints goes to its nearest capsule, which grows to hold all 8 cell corners, plus `HEAD_PAD` (0.25 mm).
  - Capsules are convex, so the printed petal is inside.
  - Result: petal capsules reach about 3 mm past the printed petals (at most 5.1 mm, on large tulips), against about 11 mm before.
- **Each flower collides with its own form's shapes.** The shared shapes across a stage's three forms took 7 s to build and added bulk, so they're gone.
- **Speed.**
  - `settle.js` gives runs of 8 shapes a shared bounding ball.
  - `geometry.js` `overlap()` culls both sides.
  - The holder layout builds head shapes before its 1.5 s search clock starts. Otherwise building the shapes ate the budget, and the bouquet fell back to a wider fan.
  - 12 roses settle in about 14 s, against about 8 s before.
- **Packed domes.**
  - `PACK` is 0.72 (was 0.70).
  - A final `reaim` pass gives each head the printable turn nearest its settled crown's normal, but only when that adds no contact.
  - The lowest-rose trim that Codex wrote for 18 roses now runs for 12 too.

**Results.**

| | Mean gap | Touching (< 3 mm) | Crown outline covered | Overlap | Sprays | Leaves |
|---|---|---|---|---|---|---|
| 12 roses, before | 12.9 mm | 0/12 | 78% | 0 | 4 | 8 |
| 12 roses, now | 7.5 mm | 5/12 | 75–79% | 0 | **3** | 5 |
| 18 roses, before | 12.6 mm | 0/18 | 75% | 0 | 4 | 8 |
| 18 roses, now | 5.9 mm | 3/18 | 77–81% | 0 | 4 | 7 |

**Tests.**
- The model test's printed-petal check now covers every point of the printed mesh, for 4 species × 3 stages × 3 forms plus small and large sizes. It also checks that petal capsules reach no more than 5.5 mm past the printed petals.
- The forms test no longer has a containment loop.
- The model and Python suites pass, and every head variant plus the 18-rose kit (45 rows) export with no warnings.
- The settling suite passes except **"all four white sprays fit among the roses"** for 12 roses, where 3 fit. No packing value gave both a mean gap under 13 mm and 4 sprays: at 0.70 the gap is 14.2 mm with 4 sprays.

**Rejected.**
- Pulling capsule ends in from the petal edges: radii grew.
- 4 mm rows: no tighter.
- Re-aim that also escapes contacts: the leftover contacts are stem collars and support cups.
- Planned spots for the sprays: 12 roses kept 1 spray, with a 2 mm overlap.
- Denser packing (0.76–1.0): mean gap 2–5 mm, but it left collar and support-cup contacts (0.1–2.4 mm) and missed the dome aim.

**Next levers.**
- The support cup's ring of balls (about 10 mm) and the stem collars are now the bulkiest shapes.
- Spray shapes could be fitted the same way.

No reset, stash or commit.

**Decision (user, 2026-11-12):** keep the denser 12-rose dome with 3 sprays. `app/settle.test.mjs` now expects three white sprays for the 12-rose preset, and every suite passes.


## 2026-11-12: support cups and stem collars fitted

The user asked to fit the support cups and stem collars the way the petals were fitted.

**Support cup (`coreShapes` in `app/model.js`).**
- 16 meridians of capsules sit 3 mm (`CORE_INSET`, scaled) inside the rotate-extruded `CORE` flare. Each starts at the hub's edge on the bottom.
- The cup's surface (bottom, side and top) is sampled at most 1 mm apart in every direction. Each sample grows its nearest capsule; then √½ mm of sample spacing and `HEAD_PAD` are added.
- The largest ball that fits inside the cup, plus the hub, fill the middle. Another part can't reach the inside without crossing the surface, where the contact is found.
- The old ring of balls reached about 2 mm past the flare, and its central ball reached about 4 mm below the head's base.
- The gain is small, about 0.3 mm on the head's outline: other parts (the sepal star and the low petal rows) set the outline at the base.
- Two mistakes along the way:
  - The axis was first sampled as if it were surface, and the bottom disc had no nearby capsule. Both stretched the capsules to 12–16 mm.
  - At first the samples around the cup scaled with the azimuth count instead of a fixed 1 mm spacing. A 70 mm dahlia bud (2.5× scale) then poked 0.25 mm out.

**Stem collars (`stemShapes`).**
- One capsule spans the two 8 mm collars at each joint, and a 3 mm capsule holds each shoulder's thin end.
- The old collar-long capsules reached 1.6 mm past the shoulders and 4 mm beyond them, yet left the shoulders' thin ends 0.47 mm *uncovered*. That was a real coverage bug.
- Now every printed stem point above the foot is covered, and the shapes reach at most 0.56 mm past the print.

**New checks in `app/model.test.mjs`.**
- Every printed stem point is inside the stem's shapes, which reach at most 0.6 mm past the print, for 150, 255 and 270 mm stems.
- The support cup's surface is inside the head shapes for every head case.
- Cup capsules are tagged `core`, so the petal-tightness check measures petals only.

**Retune (same day).**
- **The problem:** with fitted cups and collars, the packed domes reshuffled again.
- **The scan:** `PACK` from 0.70 to 0.80, scored against every rose-dome check in the settling suite: no contacts, sprays, gap under 13 mm, top bloom under 290 mm, height span, stem cover, dome aim and leaves.
  - 18 roses passed at 0.70, 0.71, 0.73, 0.75 and 0.79.
  - 12 roses passed at none; crowded top roses were pushed above 290 mm.
- **Fix:** every packed rose dome now settles the way Codex tuned the 18-rose one: a 225 mm top target, heads aimed at the cap they settle into, and the longer contact cleanup. In `settle()`, `full = front`; only the vase differs by size.
- **Result:** 12 roses then passed at 0.73, 0.75, 0.77 and 0.79. `PACK` is now 0.79 for both sizes.

| Preset | Mean gap | Touching (< 3 mm) | Overlap | Sprays | Leaves | Dome error mean/max |
|---|---|---|---|---|---|---|
| 12 roses | 1.5 mm (was 7.5; 12.9 before the fitted petals) | 8/12 | 0 | 4 | 7 | 16.9°/28.2° |
| 18 roses | 5.2 mm (was 5.9; 12.6 before the fitted petals) | 6/18 | 0 | 4 | 7 | 17.7°/28.2° |

- **Sprays:** the 12-rose dome fits all four sprays again, so `settle.test.mjs` is back to expecting 4.
- **Shape:** the 12-rose crown is now 215 mm wide (was 240). The lowest bloom edge is still 35 mm above the lip (28 mm for 18 roses), so some stem shows.
- **Checks:** all three suites pass. All 36 head variants and the 18-rose kit build with OpenSCAD, with no warnings.

No reset, stash or commit.


## 2026-11-12: how many roses fit (tested, not changed)

The user asked how many flowers fit, then asked to try 24.

- **Geometry:** the 48 mm neck could pass 60+ slim stems; the limit is the fan above it. Stems lean at most 24° through the neck and connector turns stop at 70°, so heads reach only about 105–110 mm from the axis. The crown stopped widening at about 270–280 mm in every test.
- **Settled with the current solver** (18-rose sizes repeated):

| Roses | Contacts | Worst overlap | Mean gap |
|---|---|---|---|
| 24 | 39 | 2.3 mm | 1.9 mm |
| 30 | 66 | 11.5 mm | –3.4 mm |
| 36 | 150 | 12 mm | –11 mm |

  The 24-rose test also put its heads 23.7° off the dome on average.
- **24-rose preset tried:** the 18 preset plus six 40–50 mm roses. I scanned packing 0.7, 0.79 and 0.9 with top targets 225 and 245.
  - Every combination left 2.2–7.6 mm overlaps, 0–3 sprays and no leaves.
  - This is real overcrowding, unlike the 12-rose near-miss.
  - Reverted; there is no 24 preset.
- **Ways to raise the limit:** a wider neck for larger bouquets (Codex widened it for 18), steeper 75–90° connectors (print test first), or smaller roses.


## 2026-11-12: 24-rose preset in a wide-neck vase, and a higher camera

The user asked to try a wider neck for 24 roses.

**24 roses.**
- `WIDE_VASE` in `app/model.js` has a 58.4 mm inner neck (30 mm outer radius, against FULL_VASE's 24 mm), with the same body, lip, wall and floor.
- `vaseFor` gives it to all-rose bouquets of more than 18. 12 and 18 roses are unchanged.
- `pinkRoses(24)` is the 18-rose preset plus six 40–50 mm roses.
- A scan of packing 0.7, 0.79 and 0.9 with top targets 225 and 245 passed one setting: a 245 mm top with `PACK_WIDE` 0.7. Those apply to more than 18 roses only.
- **Result:** mean gap 6.4 mm, 4/24 touching, no overlap, 4 sprays, 8 leaves, dome error 17.3° mean and 33.1° max.
- Added a "24 pink roses" button (`?loose&roses=24`), a 24-rose block in `settle.test.mjs`, and `vaseFor` and preset checks in `model.test.mjs`.
- The 24-rose kit exports as 54 files (52 rows plus the fit pair) with no warnings; the vase is 98 × 98 × 105 mm.
- The server accepts at most 60 rows per order, so bigger bouquets also need that limit raised.

**Camera (`garden.js` `place()`).**
- The user didn't want the upward-facing top roses hidden. The sticky-note labels covered the bouquet's top, and the shallow view (about 15° down) showed upright heads edge-on.
- The camera now aims 55% of the way up the bouquet (was 40%), which puts the top below the labels, and looks down about 30°.
- Checked in the preview with 24 roses.

**Most roses (same day, tested only).** In `WIDE_VASE` with the 24-rose settings:

| Roses | Contacts | Worst overlap | Mean gap | Sprays | Dome error mean/max |
|---|---|---|---|---|---|
| 30 | 42 | 5.2 mm | 1.0 mm | 4 | 19°/50° |
| 36 | 86 | 11 mm | –0.4 mm | 0 | 24°/49° |

For comparison, 30 roses in the 48 mm neck had 11.5 mm overlaps.

- 24 is the most that settles cleanly today.
- Past 24, the 60-row print limit in `serve.py` also needs raising: 24 roses already use 52 rows.
- Next levers: tune 30 roses the way 24 was (packing and top scan), a wider neck still, or steeper 75–90° connectors (print test first).

All three suites pass. No reset, stash or commit.


## 2026-11-13: trying 30 roses (in progress, awaiting a decision)

The user asked to try more roses after the usage reset.

- **Print server:** `serve.py` now accepts up to 100 kit rows (was 60) and 60 builds (was 40), since 24 roses already need 52 rows.
- **Model:** `pinkRoses(30)` adds six more 40–50 mm roses to the 24. `JAR_VASE` (36 mm outer neck radius, 70.4 mm inner, same base) is what `vaseFor` returns for more than 24 roses.
- **Settings scanned:** for more than 24 roses only, packing and top height (in `scratchpad/settle.scan30.js`). `app/settle.js` still has the 24-rose settings, so 30 roses currently settle with those. The 12/18/24 presets are untouched.
- **In the 58 mm `WIDE_VASE`:** no setting is clean (0.14–4.3 mm overlaps).
- **In the jar:** several settings are contact-free, with 4 sprays, 7–8 leaves and a 3.8–5.5 mm mean gap, but none passes every dome-shape limit:

| Top | Packing | Fails |
|---|---|---|
| 245 mm | 0.60 | top bloom ≥ 290, crown span, dome max 49.7° |
| 235 mm | 0.65 | dome mean 21.5° (max 37.6°) |
| 240 mm | 0.62 | dome mean 23.6° / max 44.2° |
| 235 mm | 0.60 | 0.22 mm overlap |

The dome limits (mean < 20°, max < 40°) were set for 12 and 18 roses. Waiting on the user: accept a slightly looser dome aim for 30, or keep 24 as the maximum. No reset, stash or commit.

**Decision and result (2026-11-14).** The user accepted a 22° dome-aim mean for 30 roses.
- **Settings:** more than 24 roses use the jar (`JAR_VASE`, 70.4 mm inner neck), a 235 mm top and `PACK_JAR` 0.65.
- **Result:** no contacts, 4 sprays plus 2 foliage sprays, 8 leaves, a 5.5 mm mean gap with 7 of 30 touching, and dome error 21.5° mean and 37.6° max.
- **App:** "30 pink roses" button (`?loose&roses=30`).
- **Tests:** a 30-rose block in `settle.test.mjs` (mean < 22°, max < 40°, clean, 4 sprays, gap, top and cover), and a `vaseFor` check in `model.test.mjs`.
- **Prints:** the 30-rose kit exports as 59 files with no warnings; the visible app kit has 201 pieces.
- **Checks:** all three suites pass.
- **Preview:** at a narrow pane width, the three stacked colour notes cover part of the 30-rose bouquet's left side; that's a layout issue for later.


## 2026-11-14: the upright roses are the tallest in the 30-rose dome

The user saw that in the 30-rose dome the tallest flowers were corner ones, not the upward-facing ones.

**Measured** (tilt-height rank correlation; −1 is a perfect dome):
- 12, 18 and 24 roses: −0.93, −0.82 and −0.89, but each has one tilted rose (53–64°) as its tallest.
- 30 roses: −0.59, with four roses tilted over 60° within 8 mm of the top. The outer roses all sat on 270 mm stems, pushed up where there was no room lower down.

**Tried and dropped.**
- Allowing 300 mm stems alone: the outer roses rose further, and a 65° head became the tallest at 311 mm.
- Capping each packed rose at its dome height + 20 mm: 0.2–1.5 mm contacts, and the tallest were still tilted.
- Cutting too-tall tilted heads down: nearly every cut collided with the roses below.

**Kept: `raiseUpright` in `app/settle.js`.**
- Runs after `reaim`, for more than 24 roses only.
- Each head within 30° of upright grows in 3 mm steps, up to 45 mm and to stems of at most 300 mm (pieces stay ≤ 120 mm), until its bloom stands 5 mm over every tilted head's. It keeps the highest step that touches nothing. Nothing sits above the crown, so it rarely collides.
- **Result:** the tallest three blooms of the 30-rose dome face up (tilts 17°, 9° and 4°), the top bloom is at 304 mm, and it stays clean with 4 sprays and 8 leaves.
- The 30-rose test now checks that the tallest blooms face up, in place of the 290 mm top cap.
- 12, 18 and 24 roses are unchanged and still have one tilted rose as their tallest. Applying the raise there broke their tuned checks (top cap, span and leaves).

**Checks:** all three suites pass, and the 30-rose kit exports as 59 files with no warnings.


## 2026-11-14: silhouette study, style guide and a blooming loader

The user said the bouquets look square, not dome-shaped. They asked to rethink from the ground up, prototype other ideas and maybe write a style guide, and to add a loading animation.

**Style guide.** `docs/bouquet-style.md` sets measurable rules: silhouette fill and shoulder, height following facing, facing, density, stems, variety and fillers. It also explains why straight stems make boxes, and records every preset's and prototype's measurements.
- All presets measure boxy: fill 0.85–0.93 against a dome's 0.79, and shoulder 0.80–0.94 against 0.71.
- Seven prototypes in the current design were all contact-free except the all-in combination. That one came closest for 30 roses (0.84 / 0.75) but had 21 contacts.
- None changed the code. The conclusion: a dome needs reach. That means bent upper stem pieces for the outer ring, or a low wide bowl. Waiting on the user.

**Blooming loader.**
- `settle()` takes `onProgress(fraction, phase)`, with phases seed, settle (every 10 steps), fill and finish. `settle-worker.js` forwards it at most every 2%.
- `main.js` `bloom()` unfolds 8 SVG petals around a marigold heart, one per eighth of progress. The petals use a 0.45 s ease-out transform, which collapses under reduced motion.
- Under the flower: a paper caption with the phase and percentage, e.g. "Letting the stems settle 76%". It's a `progressbar` role with value text, so screen readers aren't flooded.
- Checked in the preview: six petals were open at 76%.


## 2026-11-14: bent outer stems (prototype, switched off)

The user chose bent outer stems for a dome silhouette, then added two requests: no flower should stick out too much, and no flower should look bent back up.

**Built.**
- **`app/model.js`:** `KINK` and `stemFrame(p)` map a point along a stem's path through the holder's bent piece. That's scad `bend()`: a 10 mm socket and a 20 mm arc, collar-thick, compatible with the slim keyed joint, at up to 30°. `stemShapes` follows the bend.
- **`app/settle.js`:** `placement` puts heads on bent stems; `packSpots` assigns the bends; `aim` and `reaim` use the stem top's direction.
- **`app/garden.js`:** draws the bent piece and turns the pieces above it.
- **Rules for bent stems:** a stem bends along its own lean, outward. Its head connector only tilts the head further out, by what the stem top lacks, and never turns it back up toward the dome normal (the "bending up" the user saw). The bend is 15° for spot tilts over 50° and 30° over 65°.

**Results.**

| Version | Roses | Fill | Shoulder | Mean dome aim | Notes |
|---|---|---|---|---|---|
| First (30° bend over 50°) | 18 | 0.70 | 0.60 | — | clean |
| First (30° bend over 50°) | 30 | 0.80 | 0.73 | — | clean |
| First (30° bend over 50°) | 12/18/24 | — | — | 33–35° (max up to 71°) | heads miss the dome badly |
| With the rules above | 18 | 0.76 | 0.69 | 25° (max 60°) | worst bloom 18 mm outside a sphere fitted to the blooms |
| With the rules above | 30 | 0.86 | 0.87 | — | worst bloom 50 mm outside; the 30-rose `raiseUpright` lifts the top out of the dome |

**Tried and dropped.** Replacing `raiseUpright` with a smoothing pass (cut each bloom more than 6 mm outside the fitted sphere, contact-free). It didn't reduce the outliers. It's saved as `docs/prototypes/settle.bent-stems-smoothing.js`.

**State.**
- `KINK_RING = 90` turns bending off, so all presets behave exactly as before and the settling and model suites pass.
- Straight stems keep the original head-position sum. Reordering it changed floating-point rounding enough to reshuffle the 24-rose layout into a contact.
- Not done: kit rows and build steps for the bent piece, and a test for the silhouette.
- **Next:** decide how a dome should shed outliers (e.g. assign bends by reachable radius, not spot tilt), retune the dome aim for bent stems, then turn it on.


## 2026-11-15: applied verified bent-part plumbing from the handoff

Resumed the Nov14 handoff and verified original hashes. Applied the staged bend export/build-order support, kink-inclusive head rotation, upper-group leaf positioning, bent-frame leaf collision shapes, and exact bend arc coverage margin. Added app/bent.test.mjs. The bend socket now has a45-degree conical roof;15/30degree meshes pass without support warnings, with new Python regressions. Existing12/18/24/30presets remain on their verified straight-stem solver (KINK_RING90). All three suites and the new bend regression passed in the exact staged source before applying. Dome solver work continues separately; no reset/stash/commit.


## 2026-11-15: completed rounded loose-stem rose comparison

The 12/18/24/30 rose sets now have a separate **Rounded crown** option (`?loose&roses=30&dome`). The original pegged and straight loose-stem arrangements remain available; KINK_RING stays90. Colours and IDs can change in a rounded set. Changing species, size, stage, width or form returns the bouquet to the free-stem arranger.

**Construction.** Shared `stemPlan` describes each30–120mm rod,15/30degree outward bend and leaf ring. Bends can sit at a chosen height. `stemFrame`, preview meshes, collision capsules, kit rows and bottom-up instructions use that same plan. Added explicit joint clocking and corrected the rigid head collision frame. A ring below a bend lifts the bend socket; the placement now passes that information to the shared frame. Rod lengths in the released presets are quantized to0.001mm. No head connector exceeds70degrees.

**Arrangement.** Offline packing first fits the printed head capsules to an ellipsoid, finds printable routes through a wider-neck vase, threads four finite white sprays into real gaps, and checks low leaves/foliage. Verified poses are stored in `app/dome-presets.js` and replayed by `app/dome.js`; this makes the comparison immediate and deterministic. Each geometry must match the preset signature. The app also caches each comparison mode separately. The rounded view puts the colour cards in a row above the flowers so they no longer cover the crown.

| Roses | Fill | Shoulder | Width/height | Mean nearest gap | Within3mm | Leaf rings / foliage sprays | Inner neck |
|---|---:|---:|---:|---:|---:|---:|---:|
|12|0.807|0.747|1.49|3.72mm|8/12|4 /0|66.4mm|
|18|0.818|0.754|1.45|5.40mm|9/18|2 /1|78.4mm|
|24|0.812|0.745|1.52|5.24mm|10/24|3 /2|86.4mm|
|30|0.815|0.748|1.52|5.95mm|10/30|1 /1|94.4mm|

All sets have four white sprays, no predicted pair/vase overlap, upright tallest printed blooms, and no head turning back up from its stem top. The release check contains every printed head and white-floret capsule inside the actual ellipsoid. Exploratory `outlier` values fitted to legacy centroid spheres are not physical envelope errors.

**Verified.** Existing model/form and settling suites pass, including12/18/24/30baseline cases. Python's11tests pass, including support-free15/30degree bend roofs. New `app/bent.test.mjs` covers variable bend heights, tube/rod coverage, lower and upper leaf frames, endpoints and build order. New `app/dome.test.mjs` checks finite coordinates, deterministic replay, strict pair/vase clearance, self-leaf clearance, actual endpoints, printed crown envelope, upright top, silhouette, density, ID/colour changes and correct kit vase.

All four complete kits exported with **zero mesh warnings**:44/58/66/80STL files respectively, including fit-test parts. Every part is closed, one body, flat on the bed and support-free under the existing checker. Saved ZIPs and screenshot are in `C:/Users/glitc/Documents/Codex/2026-11-06/file-c-users-glitc-onedrive-documents/outputs`.

**Browser.** Verified the 30-rose rounded view and the original loose comparison. The project is running at `http://127.0.0.1:8779/?loose&roses=30&dome` (background Python PID15572). The final browser reported a successful checked-kit download. The automation download event timed out, so the four independently verified ZIPs are also delivered directly. Screenshot: `rounded-roses-30-preview.png`. All promoted source files were hash-checked against the checkpoint before copying and byte-verified afterwards; previous originals are backed up in the Nov15work folder. No reset, stash or commit.

**Remaining physical check.** This is a software/mesh-validated prototype. Print a few stems, one bend and a connector first; check keyed fit and resting stability in the weighted vase before printing a whole bouquet. Friction, flex and tip resistance have not been tested physically.

**Reproduction.** Nov15work folder contains the isolated packer and route experiments. `release/write-presets.mjs` reads `prototype/polished-12.json`, `polished-18.json`, `route-24.json`, and normalized `paired-30.json`, preserving joint clocking and compensating lower leaves before generating the released data. Do not regenerate from the early NaN-spray trials. `before-release/` and `promoted-hashes.json` preserve the applied change boundary.


## 2026-11-16: fuller rounded crowns after visual feedback

Nicholas liked the rounded shape but still found the bouquet sparse, in the12-rose view. The old nearest-neighbour check did not measure the broad visible holes and bare stem collar.

**Changed.** Repacked all four rounded sets while keeping12/18/24/30roses and their existing head geometries. Head goals were compressed by10% (8% for30) and brought toward a cap centre at z130 instead of145. A bounded shared-body relaxation cleared stem, head and vase contacts. Wider necks let the flowers sit lower; low foliage and four white sprays were fitted again. Shorter white stems can fill lower gaps. The24-rose apex was raised1mm to preserve the existing silhouette target; one30-rose pair was brought closer to preserve the existing near-touch target. Printed rod lengths remain quantized to0.001mm.

Only `app/dome-presets.js`, the test helper `app/silhouette.js`, and new `app/density.test.mjs` were promoted. The shared geometry, printed part designs, original settling mode, UI controls and old tests are unchanged. Explicit rod-run arrays and simple vertical translations were investigated but not shipped.

**New visual check.** `crownCoverage()` projects the actual head capsules from eight views at the preview's30-degree elevation. Its outline includes the vase lip, so both internal gaps and an exposed stem collar count as open space. `density.test.mjs` requires mean coverage>=79%, default-view coverage>=78%, worst-view coverage>=75%, and the lowest bloom within25mm of the rim. The old silhouette, facing, envelope and strict collision targets were retained.

| Roses | Previous mean coverage | Fuller mean coverage | Mean gap before / after | Stem collar before / after | Fill / shoulder |
|---|---:|---:|---:|---:|---:|
|12|73.3%|79.6%|3.72 /1.48mm|36.9 /18.4mm|0.814 /0.755|
|18|75.3%|80.2%|5.40 /3.80mm|31.9 /12.4mm|0.818 /0.749|
|24|77.3%|83.4%|5.24 /4.22mm|41.3 /22.4mm|0.818 /0.751|
|30|79.0%|83.7%|5.95 /4.77mm|40.1 /22.4mm|0.819 /0.749|

All four sets retain four white sprays, upright tallest printed blooms, outward heads and zero predicted pair/vase overlap. Green foliage sprays: two in each set; collar leaf rings:2/1/2/0. Rose counts did not increase. The wider vase mouths are included in both the preview and kit.

**Verified.** Unchanged `node app/dome.test.mjs` passes all sets; new `node app/density.test.mjs` passes. Both were rerun after copying to the original project. All four complete print kits exported with zero mesh warnings,47/60/69/79STL files including fit tests. The shared model, backend and SCAD files were not changed, so their prior full-suite validation remains applicable. Original hashes were checked before promotion, and copied source and saved ZIPs were verified afterwards. No reset, stash or commit.

**Preview/output.** Refreshed Nicholas's existing12-rose view on port8779; it now shows106pieces and no predicted overlap. Reviewed a separate rendered12-rose view and saved `fuller-rounded-roses-12-preview.png`. Native-tab screenshot capture failed, so the proof image uses a fresh render of the same live app. Temporary tabs were closed. Updated kits are `fuller-rounded-roses-{12,18,24,30}-2026-11-16.zip` in the established outputs folder; the Nov15kits remain historical.

**Work/reproduction.** `C:/Users/glitc/Documents/Codex/work/bouquet-density-20261116` contains baseline hashes, source backups, isolated prototypes and preview/export files. `prototype/compact-existing.mjs` produces the constrained12/18/24/30layouts; `finish-dense.mjs` completes low spray fitting, `fix-apex.mjs` applies the24-rose1mm correction once, and `pair-dense.mjs` finishes the30-rose near-touch pair. `preview/write-dense.mjs` serializes the checked poses. Do not replace the production geometry with the abandoned experimental rod-run code in that work folder.

Physical fit, friction, flex and vase stability still require a small test print with ballast before a whole bouquet.

## 2026-11-16: rounded crowns framed below the colour cards

Reviewed Codex's rounded-crown work (Nov 15–16) and reran the model, settle, bent, dome and density suites: all pass. The rounded presets meet the Nov 14 asks: the worst bloom sits 4.6–7.6 mm outside a sphere fitted to the blooms, the mean dome aim is 4.6–7.4° (max 20°), and no head turns back up.

**Fixed.** In the rounded view the colour cards sit in a row across the stage's top, and at a 1024 × 768 window they covered the top roses of the 24- and 30-rose crowns.
- `garden.js` `fitTop()` projects every head's top with an unshifted copy of the camera.
- If a crown's top would land under the cards, it moves the picture down and zooms out just enough that the top clears the cards by 16 px. The vase base stays where it was.
- It combines with the existing bottom lift for the message area (`setLift`). `main.js` reports the cards' bottom through a ResizeObserver, in the rounded view only.

Checked in the browser:
- 12, 24 and 30 roses at 1024 × 768;
- 30 roses at phone width (375 × 812);
- the straight-stem 12-rose view, which is unchanged.

No console errors.

**Still open.** In the straight-stem view at medium widths, the stacked colour cards cover the left of the bouquet. This was already noted on Nov 12.

## 2026-11-17: a tight, dense base (study; presets unchanged)

The user said real bouquets are tighter and denser near the bottom, and asked how to get there.

**Measured.** Coverage of each preview view's outline, split into bottom, middle and top thirds (`docs/prototypes/crown-bands.mjs`):

| Roses | Bottom | Middle | Top |
|---|---|---|---|
| 12 | 57% | 88% | 91% |
| 18 | 61% | 88% | 90% |
| 24 | 67% | 90% | 92% |
| 30 | 69% | 89% | 92% |

The bottom is the sparsest part. The lowest roses sit at the crown's widest point:
- 12 roses: 83–86 mm out from the centre line, at z 155–165;
- 30 roses: 114–126 mm out;
- the lip is at z 105.

They face straight out, so a cap sits on a stalk of bent stems.

**Tried** on a scratch copy of the repo's app, with Codex's packer (`compact-pack.js` from the Nov 16 work folder). The scripts are in `docs/prototypes/tight-base/`.
1. **Moving heads only** (`tuck.mjs`): spring each head toward a tucked target, then clear contacts.
   - Pulling the base in and down: bottom 69–75%, no contacts. But the crown became as tall as it is wide (width/height 1.07), and heads missed the new surface by 25–29° (max 52°).
   - In the preview, roses stuck up and out, and the front rose hung off the lip. Rejected.
   - Lowering without tucking: bottom 64–66%, but the middle and top fell to about 80%, since the rose area is fixed.
2. **Re-solving on a lower-wrapping surface** (`ball.mjs` + `compact-ball.diff`):
   - the packer's egg-shaped surface less stretched (0.95), centred at z 155, with spots allowed to 105° from vertical;
   - every head re-aimed along the surface.

   Compared with the same packer's normal dome (bottom/middle/top 60 / 81 / 86%, mean 76.3%), it gives 65 / 84 / 86% and mean 79.1%:
   - aim: 5.2° mean, 15.8° max;
   - nothing sticks out more than 5.3 mm, and no head bends back up;
   - 10 roses nearly touch, with a 1.6 mm mean gap.

   It fails the rounded test's fill and shoulder upper limits (0.849 and 0.803 against 0.82 and 0.78), which were written for a dome that is widest at its base. It hasn't had Codex's density polish. In the preview it's more compact but not dramatically different.

**Conclusion.** With fixed rose counts, the bottom can only get denser if:
- the outline tightens there, i.e. the crown wraps lower and narrows toward the mouth; this helps, but modestly;
- material is added there: a leaf or foliage collar on the rim, as florists do, or extra low buds;
- or the stems are gathered, using a narrower mouth with the bends doing the reach.

The presets are unchanged. Every temporary preview swap of `app/dome-presets.js` was restored and its checksum checked (ba95473e…). The style guide now records the "tight, dense base" rule and its measure.

## 2026-11-17: leaf collar for the rounded crowns

The user chose a leaf collar to fill the sparse base.

**Tried first, with existing parts:**
1. **Low foliage-spray stems around the rim.** Only one fit in the 12-rose crown: the new stems crossed the bent rose stems inside the vase and in the joint forest above the lip.
2. **A leaf ring on every rose stem, then relaxing until nothing touched.** The bottom rose from 65 to 69%, but the relaxation pushed the outline toward boxy (fill 0.85, shoulder 0.81) and the top fell from 91 to 82%. Rejected.

**Built: a separate printed leaf collar.**
- **Part:** a 1.6 mm sleeve slides down the vase neck until it rests on the taper. Twelve flat leaves (24 mm wide) fan out level with the rim, under the stems, so the collar never meets one.
- **Code:**
  - `app/model.js`: `collarFit` and `collarShapes`.
  - `app/settle.js`: kit row "Leaf collar".
  - `serve.py`: `collar` piece and validation, assembly note "slide the leaf collar down over the vase neck".
  - `scad/parts.scad`: `collar()`, printed upside down: leaves on the bed, sleeve rising.
  - `app/garden.js`: draws it on the vase.
- **Presets:** the rounded presets' vases carry `collar: { leaves: 12, reach, width: 24 }`.
  - Reach is 50 mm for 12 and 18 roses, and 46 mm for 24 and 30, keeping the diameter under 210 mm for a 220 mm bed.
  - Rose 15's leaf ring on the 24-rose crown dipped below the rim into the collar's leaves, so I removed it with the work folder's `bare()`. The collar can turn freely on the neck, so it must be clear at any angle.
  - Everything else is unchanged, with zero contacts.

**Measured.** Bottom third covered, counting rose heads, leaf rings, foliage and collar:

| Roses | Before | After |
|---|---|---|
| 12 | 65% | 80% |
| 18 | 64% | 80% |
| 24 | 69% | 79% |
| 30 | 71% | 83% |

The middle third is about 89–91%. Rose-only silhouette, facing, density and coverage numbers are unchanged.

**Tests added:**
- `dome.test.mjs`: the collar clears every stem, bloom and filler; fits the bed; is in the kit.
- `density.test.mjs`: `baseCoverage` (new in `app/silhouette.js`) is at least 78%.
- `test_bouquet.py`: the collar at both preset sizes is closed, one body, flat and support-free; 5 leaves is rejected; the assembly note appears.

All five JavaScript suites and the Python suite pass. Checked in the preview at 12, 18 and 30 roses, with no console errors. The kit list shows "Leaf collar".

**Not done:**
- The kits Codex exported to its outputs folder predate the collar. Download fresh ones from the app.
- The collar's grip on the neck and its stability are untested physically.

## 2026-11-17: rim crowns, mixed two-tier collar, cupped leaves tried

The user asked for three fixes to make the base more bouquet-like:
1. overlapping leaves of mixed sizes;
2. leaves cupping the lowest roses;
3. the lowest roses resting on the rim, with the stems gathered.

**1. Mixed, overlapping collar.**
- `collarFit` now gives two tiers:
  - the collar: a sleeve plus 12 flat leaves cycling four sizes (`COLLAR_MIX`: lengths 1 / 0.8 / 0.93 / 0.84, widths 1 / 0.86 / 0.94 / 0.8, twists 0 / 4 / −3 / 2°);
  - a flat **top ring** of 0.72-scale leaves, offset by half a leaf, that drops over the neck's last 2 mm onto the collar.
- Both are flat, support-free prints. Each leaf is sent as `[angle, length, width]`; `serve.py` validates 6–16 leaves.
- The kit gains a "Leaf collar top ring" row, and the parts list says to drop it on after the collar.

**3. Rim crowns.**
- Re-solved every rounded preset with Codex's `settleDome`, from the Nov 16 work folder, in a scratch copy of `app/`.
- The solver's vase check also counts the collar's leaves, so roses, sprays, foliage and rings settle on or around it.

Chosen settings:

| Roses | Centre z | Wrap | Stretch | Neck |
|---|---|---|---|---|
| 12 | 118 | 92° | 1.2 | 42 |
| 18 | 125 | 90° | 1.25 | 48 |
| 24 | 132 | 87° | 1.2 | 52 |
| 30 | 135 | 84° | 1.2 | 56 |

The necks are unchanged; narrower ones (30–38 mm) found no route except one 12-rose case.

| Roses | Lowest bloom above the rim | Bottom third with leaves | Fill / shoulder | Coverage mean / front / worst | Mean gap | Aim, mean / max |
|---|---|---|---|---|---|---|
| 12 | −0.7 mm | 88.4% | 0.817 / 0.750 | 81.9 / 85.5 / 78.8% | 1.8 mm | 6.0 / 13.4° |
| 18 | 0.5 mm | 89.9% | 0.809 / 0.744 | 81.0 / 80.4 / 79.1% | 4.0 mm | 4.8 / 8.3° |
| 24 | 12.5 mm | 87.1% | 0.815 / 0.752 | 82.9 / 84.1 / 81.0% | 3.1 mm | 6.1 / 12.1° |
| 30 | 17.0 mm | 85.5% | 0.817 / 0.755 | 82.7 / 82.3 / 81.1% | 4.8 mm | 4.8 / 17.1° |

- Several near-misses failed dome fill by 0.001–0.005, so I tuned wrap and stretch rather than loosen the 0.82 limit.
- All four presets keep four white sprays, zero contacts, upright tallest blooms and no head bending back up.
- `density.test.mjs` now requires the base to be at least 85% covered (was 78%).

**2. Cupped leaves.**
- The top ring can take `rise` (48–70°). It prints right way up as one closed body with no overhang, and it's tested.
- In the solver, a 50° cup blocks the stems that fan out just above a 42 mm neck; 48°, 65° and shorter leaves fail too.
- It only fits with the stems gathered through a 30 mm neck, which routes for 12 roses. That crown sits 24.7 mm above the rim, and its worst view is 74.8% covered, under the 75% limit.
- So the presets use the flat two-tier collar, and the gathered posy is a candidate variant.

**Verified.**
- The model, settle, bent, dome and density suites and all 11 Python tests pass. The new Python cases cover the collar at both sizes, the top ring and the cupped ring, plus rejections for 5 leaves and a 30° rise.
- Checked in the preview at 12, 18, 24 and 30 roses, with no console errors.

**Not done.**
- These solves skip Codex's density compaction pass, so some stems still show between interior roses, about as before by the gap and coverage numbers.
- The exported kits in Codex's outputs folder predate this change.
- The collar's fit on a real vase is untested.

## 2026-11-17: leaf collar removed; fluted urn vase

The user found the leaf collar looked funky around the pot, and suggested a prettier pot.

**Collar removed** from the model, kit, server, SCAD, preview, tests and preset data.
- The rim crowns stay. They were solved with the collar as an obstacle, so removing it only frees space.
- Without the collar, the bottom third is 69 / 75 / 77 / 72% covered (12 / 18 / 24 / 30 roses), against 65 / 64 / 69 / 71% before the rim crowns. `density.test.mjs` now requires at least 68% (it was 85% with the collar).

**Fluted urn.**
- **Why:** the rounded presets' vases were near-cylinders (radius 51 → 48 for 18 roses, for example), so they read as flower pots.
- **Shape:** each profile was rewritten as an urn, only ever wider than before:
  - a foot point at z 5;
  - belly +7 / +9 / +6 mm at z 30 / 46 / 62;
  - a waist at z 84–94;
  - the neck unchanged at z 94–99;
  - a 2 mm lip flare at z 105.
- **Checks:** a script confirmed the urn is at least the old radius at every height and every slope is 45° or less.
- **Ribs:** `vase.flutes` and `vase.fluteDepth` (24 ribs, 3% of the radius) live in the vase data. Base `VASE` carries them, so the straight-stem vases are ribbed too, on their unchanged profiles. The rounded presets list them explicitly, and the kit still exports the vase exactly (`{ piece: 'vase', ...vase }`).
- **Code:**
  - `fluted()` pushes points outward only, so collision checks against the round profile stay conservative.
  - `garden.js` displaces a 192-segment lathe and uses a glazier cream (roughness 0.34, was 0.7).
  - `scad/parts.scad` `vase()` stacks scaled `fluted_ring`s per profile segment and hollows them with an inner copy.
  - `serve.py` accepts `flutes` (0, or 8–48) and `fluteDepth` (0–0.06).
- **Tests:** `test_bouquet.py` renders the 12-rose urn (closed, one body, no overhang; widest rib = belly × 1.03) and rejects 5 flutes.

All five JavaScript suites and all 11 Python tests pass. Checked in the preview at 12, 18, 24 and 30 roses, plus the straight-stem 12-rose view, with no console errors.

**Not done:** a test print of the urn in spiral-vase mode. Ribs and the belly should slice cleanly, but they're unprinted.

## 2026-11-17: tall vase for long stems

The user expected longer stems and suggested a tall vase.

**Change.** The rounded crowns stand in a 200 mm fluted vase (was 105 mm). Each crown was re-solved about 95 mm higher with the scratch packer (`docs/prototypes/tight-base/`).

| Roses | Centre z | Wrap | Stretch | Neck | Fill / shoulder | Coverage mean / front / worst | Gap | Touching | Lowest bloom above rim | Base |
|---|---|---|---|---|---|---|---|---|---|---|
| 12 | 213 | 93° | 1.2 | 42 | 0.820 / 0.754 | 80.3 / 82.6 / 76.8% | 2.4 mm | 8 | −4.4 mm | 72% |
| 18 | 220 | 90° | 1.25 | 54 | 0.810 / 0.750 | 82.5 / 82.3 / 81.1% | 3.8 mm | 12 | −3.7 mm | 71% |
| 24 | 227 | 87° | 1.2 | 52 | 0.815 / 0.751 | 80.9 / 81.0 / 79.1% | 5.4 mm | 12 | 16.6 mm | 69% |
| 30 | 231 | 85° | 1.2 | 56 | 0.814 / 0.753 | 81.2 / 80.4 / 80.2% | 5.9 mm | 11 | 16.0 mm | 71% |

- **Tuning:** a tall neck leaves stems less room to lean, so fill came out at 0.82–0.83 at first. I widened the 18-rose neck to 54 mm and tuned the wrap and centre (about 14 runs) rather than loosen the 0.82 limit.
- **Sprays:** all four presets keep four white sprays within the 300 mm one-piece limit, so no spray risers were needed.
- **Rose stems:** jointed slim pieces now run up to about 360 mm. The packer's 300 mm rose cap was raised to 420.

**Fix in `app/settle.js`.** `vaseContact`, `contain` and `push` used the base `VASE`'s 105 mm rim for every vase, so `vaseContact` skipped anything above 105 mm. With a tall vase it would have missed a stem touching the upper wall. Each now uses its own vase's rim. All existing vases have a 105 mm rim, so the straight-stem settle results are unchanged (the suite passes). `dome.test.mjs` adds a regression check: a part touching a 200 mm vase's wall at 150 mm is a contact.

**Framing.** `garden.js` `fitFrame()` replaces `fitTop()` and `setLift()`. It keeps the whole bouquet, crown top to vase base, between the colour cards and the message area, zooming and shifting only as much as needed. `main.js` reports both insets via `setInsets`.

**Tests.** `test_bouquet.py` renders the 200 mm vase: closed, one body, no overhang, 200 mm tall.

## 2026-11-17: vase aesthetics — smooth slate pear vase

The user said the vase still looked bad and asked me to look at vase aesthetics.

**References.** I searched ceramics and florist sources (cited in `docs/bouquet-style.md` 1b):
- A vase reads through distinct parts (foot, body, shoulder, neck, lip) and the transitions between them. Classic example: the pear-shaped yuhuchun.
- Potters criticise soft, same-ish angles everywhere.
- Florists put roses in a tall vase with a fairly narrow, often flared mouth.

**Critique of the tall vase.** Its radius varied ±10% over 200 mm, so it had no body, shoulder or neck. Full-height ribs made it read as a corrugated paper cup, and the 2 mm lip flare was invisible.

**Change.** `docs/prototypes/vase/vaseshape.mjs` redraws each rounded preset's vase as a smooth pear:
- a foot ring;
- the widest point at 27% of the height (neck + 30 mm radius);
- a smooth shoulder into the unchanged neck;
- a 5 mm straight flare in the last 6 mm, the most a 45° spiral-vase wall allows.

Details:
- **Profile:** 36 points; `serve.py` now allows up to 48 (was 12).
- **Outward only:** each point is the larger of the design and the solved profile (`solved-profiles.json`), so the stem routes and all collision checks still hold without re-solving.
- **Sizes:** 144 / 168 / 164 / 172 mm wide.
- **Ribs:** off (`flutes: 0`).
- **Glaze:** slate, via the new `GLAZES` list (cream, porcelain, sage, slate, blush) kept apart from flower `COLORS`. The vase's `color` drives both the preview material and the kit row's colour.
- **Comparison:** shots of porcelain, slate and sage are in `docs/prototypes/vase/`.

## 2026-11-17: baluster vase after the user's reference

The user shared a guanyin-style blue-and-white porcelain vase (saved as `docs/prototypes/vase/reference-baluster.png`) and said they liked its proportions.

**Measured from the image** (fractions of its height):
- foot radius 0.165;
- waist 0.146 at 15%;
- widest 0.215 at the shoulder, 72%;
- neck 0.13 at 92%;
- lip 0.157.

So it's about 2.3× as tall as it is wide.

**Tried the true proportions.** 240 mm tall with a 62 mm neck (radius 31):
- No 12-rose stem route at any crown height (centre 253–290, wrap 74–93°).
- Lowest-ring roses got zero candidates, and higher crowns failed on crowding: stems plus their 8 mm joint collars through a 62 mm neck past a slim waist.
- A 72 mm neck routed only with the crown 12 mm above the rim, failing the density tests (base 64.9% < 68%, coverage 76.5% < 79%).
- 18 roses with a 72 mm neck: no route.

**Shipped.** The same silhouette fitted around each solved profile (`balusterOver` in `docs/prototypes/vase/baluster.mjs`, applied by `setbaluster.mjs`):
- scaled to the solved neck;
- outward-only;
- bulge eased to stay within 45°.

Results: 119 / 143 / 139 / 147 mm wide, height/width 1.68 / 1.40 / 1.44 / 1.36, slate glaze, smooth. No re-solve was needed. The test vase in `test_bouquet.py` is now the 12-rose baluster profile.

**Option not taken yet.** A 245 mm baluster around the 12-rose neck (radius 42) gives height/width about 1.93, but every preset would need re-solving at the higher rim, and the longer sprays may exceed the 300 mm one-piece limit on 24 and 30 roses.

## 2026-11-17: 245 mm baluster

The user asked to try the 245 mm vase for proportions closer to their reference. I re-solved the presets in `baluster(245, neck)` (`docs/prototypes/vase/baluster.mjs`) at the existing necks, with crowns 45 mm higher. About 15 runs in total.

| Roses | Neck radius | Centre / wrap / stretch | Vase width, height/width | Fill | Gap | Touching | Coverage mean / front / worst | Base |
|---|---|---|---|---|---|---|---|---|
| 12 | 42 | 258 / 93° / 1.2 | 127 mm, 1.93 | 0.816 | 2.86 | 8 | 80.4 / 82.1 / 77.3% | 70.8% |
| 18 | 54 | 264 / 91° / 1.25 | 150 mm, 1.63 | 0.820 | 4.73 | 10 | 81.7 / 80.3 / 80.3% | 69.8% |
| 24 | 52 | 270 / 88° / 1.2 | 146 mm, 1.68 | 0.817 | 5.97 | 8 | 80.8 / 81.9 / 78.0% | 68.0% |

- All keep four white sprays within 300 mm (the 12-rose set has one at exactly 300). Rose stems reach about 360 mm.
- **18 roses:** the first solve missed the width/height minimum (1.2994 against 1.3). Lowering the stretch cost front coverage; a wrap of 91° fixed it.
- **30 roses:** no 245 mm layout passed in 13 runs (necks 56–62, centre 275–280, wrap 83–86°). The best had a mean gap of 6.03–6.32 mm against the 6 mm limit; others lacked near-touching roses. It keeps its passing 200 mm baluster.
- **Tight margins:** 12 (fill 0.8159), 18 (fill 0.8197) and 24 (base 0.6802) are close to their limits but deterministic, since the presets are stored data.
- `test_bouquet.py` renders the 245 mm 12-rose vase. The preview frames the taller scene automatically (`fitFrame`).
- **Fix:** `serve.py` capped vase profiles at z 200 mm, so a kit with the 245 mm vase would have been rejected (caught by the Python vase test). The cap is now the printer profile's build height (250 mm). The app server needs a restart to pick it up.

## 2026-11-17: 30 roses at 245 mm — candidate held back

The user asked me to keep tuning the 30-rose crown for the 245 mm baluster.

- **Smaller dome radius** (`EXTRA_R`, now an env option in the scratch `compact-ball.js`): −4 and −6 found no route; −3 came out looser (gap 7.2).
- **Compaction** (`docs/prototypes/tight-base/compact.mjs`, after Codex's `compact-existing.mjs`): pull every head toward the crown centre, relax, refit sprays, foliage and rings. This lowers the gap. Starting from the best layout (neck 60, centre 276, wrap 85°):

| Squeeze | Fill | Gap | Touching | Coverage mean / front / worst | Base |
|---|---|---|---|---|---|
| 3% | 0.821 | 4.86 | 11 | 83.5 / 82.3 / 82.1% | 70.8% |
| 1.5% | **0.8204** | 5.44 | 11 | 82.9 / 81.8 / 81.6% | 69.0% |

  Both have four sprays and zero contacts. Compacting layouts with more fill headroom lost near-touching roses or a spray.
- **Held back:** the 1.5% layout passes every limit except dome fill (0.8204 against the 0.82 maximum). It's saved as `docs/prototypes/vase/candidate-30-roses-245mm.json`, and the shipped 30-rose preset stays on the 200 mm baluster. Shipping it needs the user's OK to raise the fill limit slightly (to 0.825), or more tuning.
- **Update (user-approved):** the user approved raising the dome-fill limit from 0.82 to 0.825. `dome.test.mjs` and `docs/bouquet-style.md` now use 0.825.
  - The candidate is now the shipped 30-rose preset: 245 mm baluster, neck radius 60, fill 0.8204, gap 5.44 mm, 11 touching, base 69%, four sprays, zero contacts.
  - All four rounded presets now stand in the 245 mm baluster.
  - All five JavaScript suites and the 11 Python tests pass, and the 30-rose view checks out in the preview.


## 2026-11-22: layered30rose crown with a close stem bundle

Completed the natural30-rose comparison. The new rounded set uses12open,12half-open and6buds, with broader small petals. Eight half-open roses sit deeper inside the crown; the larger open roses form the focal middle rather than a dangling bottom pair. Pink is dominant (19), with an off-centre blush group (8) and three berry accents.

- The245mm vase keeps a true43mm outer neck radius at215–220mm:84.4mm inner diameter, about29% narrower than the previous118.5mm. Its flared mouth and smooth baluster body give the upper stems space to fan. The maximum profile slope is0.834, inside the support-free limit.
- Four white sprays are routed with the roses from the start. Two broader foliage sprays (56/52/48mm long;20/18/17mm wide) and a joint leaf cover the lower framework. Their per-pose leaf arrays drive preview, collision shapes and exported parts. FoliageA/B have distinct file/build-list labels.
- Compound45/60degree stem turns assemble from existing30+15 or30+30degree printed bends. Each printed bend remains at most30degrees; existing45–70degree head connectors remain. The shared stem plan now supports a leaf at a new legal rod cut, with every rod30–120mm. Independent printed-surface and endpoint tests cover the compound bends and leaf cuts.
- `pinkRoses(30)` retains the original free-stem geometry; `naturalRoses()` is the verified rounded study.12/18/24 and the earlier30-rose crown are preserved. The new Compare earlier control keeps both30-rose looks available. Front/three-quarter/side/top controls and a quiet background make the actual gaps easier to judge.

Final rose measurements: fill0.7986, shoulder0.7318, width/height1.4966, rank−0.8865, mean/max aim16.10/32.19degrees, mean neighbour gap2.48mm (previous5.44),21nearly touching (previous11), lowest bloom253.87mm versus rim245. The original silhouette, facing, density, own-leaf and full-pair clearance limits remain unchanged.

Coverage now counts individual white florets inside the primary rose/vase outline. Green filler shafts and branches do not count; distant florets cannot enlarge or inflate the outline. Regression tests cover both cases. All older presets still meet their original limits. The natural set has about79.03% mean floral coverage,80.47% front and76.76% worst; broader foliage raises base coverage to about71.5%.

Rejected approaches: a narrow cylindrical neck with a single even shell still looked like a cage and blocked the fillers. Fixed-length relaxation jammed; offline rod-length adjustment and individual rerouting cleared it. Flaring the mouth below the crown allowed earlier stem bends. `balusterOver` must not infer the neck solely from the mouth of a sparse flared profile; this vase preserves explicit narrow-neck points. The broader natural flowers did not pass the old free-stem30-rose solve (0.616mm residual), so the original factory and free baseline were retained.

Validation: model, loose settling, bent stems, compound stems, rounded presets, density and natural-comparison JavaScript suites passed; all11Python checks passed. The complete print ZIP has75checked STL entries (including the joint coupon/test peg),36stem build lists and no mesh warnings. All printed pieces are closed, one body, flat on the bed and pass the support checks. Local browser checks cover comparison, views, flower selection, console errors and390px mobile layout. Geometry is checked; fit, friction and balance still need a small physical trial.

Work, snapshots and solver experiments: `C:/Users/glitc/Documents/Codex/work/bouquet-natural-20261122`. Checked kit and review images: `C:/Users/glitc/Documents/Codex/2026-11-22/bouquet-flowers/outputs`. No reset, stash or commit.


## 2026-11-22: printed parts assemble and fall into the vase

The loose-vase preview now builds itself once when a bouquet loads or changes. The vase seats first, then stems arrive in a staggered order. Actual printed rods, collars, bends, joint leaves, sepal/head pieces, the white-spray hub and its separate fins move as whole units. Individual petals do not fly apart. A slight accelerating fall and a small settling motion keep the five-second sequence quiet. Travel is capped to keep arriving pieces below the view controls.

Replay build / Skip build is available in the rounded and free-vase views. Replay, skipping, a new bouquet, hiding the page and enabling reduced motion restore every animated object's stored position, rotation and visibility. Reduced motion shows the assembled bouquet immediately. This is a display-only sequence; solved poses, crown, print geometry, dimensions and kit counts are unchanged. Pegged-mode preview retains its existing behavior.

Files: app/assembly.js (pure timing), app/assembly.test.mjs, app/garden.js (printed units and playback), app/main.js, app/index.html and app/styles.css (replay/skip). Snapshots, visual checks and screenshots: C:/Users/glitc/Documents/Codex/work/bouquet-assembly-20261122.

Validation: assembly timing/endpoints/determinism and JavaScript syntax checks pass. Existing model, rounded-preset and natural-bouquet suites pass. An isolated local browser passes autoplay, replay, skipping, live reduced-motion cancellation and mobile layout checks with no JavaScript exceptions. Mid-build screenshots show the separate printed parts arriving. The renderer-only change did not require rebuilding STL files. No reset, stash or commit.


## 2026-11-22: keyed snap build, then faster playback

The build now approaches each joint, rotates around its keyed axis, pauses in alignment, presses with a small compression and releases to exact rest. Stems are staggered so the build reads more clearly. After the user requested a little more speed, the animation clock runs at1.25x: approximately six seconds, with the same alignment and snap phases. Model and print geometry are unchanged.

Assembly timing (including hold, alignment, compression and final rest) and renderer syntax checks pass. The click-build browser regression completed successfully: autoplay, replay, skip, live reduced-motion cancellation, mobile layout and no JavaScript exceptions. The final speed change is only a playback-clock multiplier; the existing timing test and syntax check were rerun afterward. Snapshots and tests: C:/Users/glitc/Documents/Codex/work/bouquet-click-build-20261122 and usage-handoff-policy-20261122.


## 2026-11-22: anchor the lower assembly inside the vase

The vase and stem roots now remain at their checked rest transforms throughout playback. Whole-stem lift/sideways drift and vase bounce are removed, so the lower framework cannot travel through the wall, neck or floor. A printed unit is animated only if its complete assembled world bounds lie at least6mm above the rim; lower units remain seated. Exposed pieces keep the faster keyed snap sequence. Final poses and print geometry are unchanged.

Assembly timing tests and garden.js syntax check pass. This small motion-exclusion change has not had a new browser capture. Snapshot and resumable record: C:/Users/glitc/Documents/Codex/work/bouquet-vase-clearance-20261122. No reset, stash or commit.


## 2026-11-23: export choices, card draft and printer-aware preparation

Export bouquet now opens app/export.html with two paths. Digital delivery previews the actual bouquet snapshot with recipient, sender and a note; Save card draft stores text on this device only. Sending/sharing details remain deferred, as requested. The live export chooser was opened in the user's in-app browser.

3D print preparation asks for a printer (manufacturer-linked A1, A1 mini, MK4S presets, or custom X/Y/Z) and single-spool versus automatic color feeding with2–16slots. Its palette uses actual kit colors. Standard PLA suggestions link to the manufacturer/material guides; finish/color swatches are references, not exact filament SKU matches. Settings and the optional own-vase choice are retained locally.

POST /api/measure reuses serve.build_piece and its checked mesh cache, returning actual bounds, quantities and the exact same filenames as the ZIP. app/print-planner.js packs conservative bounds with5mm edges,6mm gaps,90degree turns and a provisional40x70mm automatic tower zone. Color slots are respected. Large automatic parts can fall back to a one-color plate without a tower. Height is checked with1mm clearance; the fit coupon/peg and spiral vase stay on separate plates. Download stays blocked for this printer if a part does not fit. The vase can be omitted if the user has one. This is a guide, not G-code or an optimized slicer layout; thin parts may pack closer after slicing. Time/weight are deferred to the slicer.

The checked ZIP now optionally includes print-plan.json; old API orders still work. Save plate guide also downloads the JSON separately. The full30-rose example on an A1 estimates11single-color plates,6filament colors and260pieces (258kit pieces plus the2fit tests). The actual exported ZIP was inspected:75STLs, parts list, manifest and matching guide filenames/quantities.

Returning to the builder preserves edited flowers, request text, modes and changes via a session draft. A fast Back click works even before the export module loads. Restored IDs are reserved before new request-generated flowers, preventing duplicate IDs after navigation. No printed geometry changed.

Validation: new planner tests cover placement/non-overlap/spacing, copies, color slots, tower fallback, Z limits, rotations, settings separation, determinism and resumed IDs. Three Python API regressions cover measured/ZIP agreement, optional plan and legacy behavior, and rejected inputs. Existing model/forms, assembly and all11Python print checks pass. An isolated browser passed both routes, the gift draft, actual mesh measurement/ZIP content, printer/custom/multicolor input, fit blocking, vase omission, edited-bouquet return, empty state and390px mobile layout with no JavaScript exceptions. Desktop and mobile screenshots were visually reviewed. The isolated Chrome's native file delivery was unavailable, so the browser harness captured the actual generated download blobs and checked their contents; the application uses normal download links.

Primary local server on8779 updated (PID32632). Work, snapshots, tests, real ZIP and screenshots: C:/Users/glitc/Documents/Codex/work/bouquet-export-20261123. The stage/ directory is the initial implementation; actual project files and final hashes are authoritative. No reset, stash, commit, publishing or external messages.

## 2026-11-23: a magical card receiving experience

Digital delivery now has Preview their surprise and Copy gift link. A self-contained, versioned link carries the bouquet, names and note, including Unicode; a recipient does not need the sender's browser storage. The localhost copy explains that public delivery still needs hosting. No card was sent or published.

The receiving page starts on a dark plum stage. One ivory card flies in along a curved path with a gold sparkle trail, lands slightly ajar with a warm seam glow, and gently teases until a deliberate tap or keyboard opening. It unfolds onto the stage; the actual bouquet grows upward through a soft projection of light. The note follows the flowers. Recipients can turn the bouquet, replay the arrival or download a portrait PNG keepsake. Sound is off by default, with an optional synthesized four-note chime. Reduced motion waits for the same opening gesture, then reveals immediately. Skip animation is safe before the bouquet is ready. A failed 3D view preserves the personal note; malformed links show a friendly error.

The separate recipient renderer reuses garden.js flower/filler builders and worker-computed arrangement poses. It merges meshes by material within each stem for the reveal. Base clipping and a dithered light fade belong only to this digital presentation; the builder, print geometry, kit and print planner remain unchanged. The old loading-card placeholder was removed so the entrance shows one card. Link decoding bounds input and decompressed data and accepts only normalized flower fields.

Validation: gift codec/timeline tests (compressed and uncompressed links, Unicode, malformed input, duplicate IDs, decompression bounds, deterministic endpoints and opening order), print-planner tests, assembly tests and changed-module syntax checks pass. Actual in-app-browser checks covered desktop and390px closed/open views, keyboard opening, replay, skip, optional sound, sender preview/return with the note retained, a fresh recipient on a different local origin, reduced-motion and forced-WebGL fallback fixtures, malformed links, and a native PNG download. Normal scene renders were free of console errors; the intentional WebGL failure produced the expected error and readable-note fallback. Final entrance screenshots show the single flying card and clearer trail. The viewport was restored after phone testing. Printed geometry did not change, so no STL rebuild was needed.

Primary app remains at http://127.0.0.1:8779; receiver demo is /receive.html. Work, snapshots, fixture scripts, final source hashes and the reviewed keepsake are in C:/Users/glitc/Documents/Codex/work/bouquet-receive-20261123. Source files in the project are authoritative; stage/ contains only the initial implementation. No reset, stash or commit.

## 2026-11-23: fairy-light arrival and a deeper hover peek

The card now approaches from1450scene units behind its resting position over3.2seconds, following a small weaving path in depth. It begins as a layered golden light; the paper fades in as the light resolves into the card. Sparkles follow the same depth path. Its resting pose and bouquet reveal remain unchanged.

Before opening, a broader seam bloom and warm aura spill from the card, supported by a brighter interior light. The cover rests about8degrees ajar and eases to about30degrees on actual card hover. Hovering or focusing Open your card also invites the deeper peek. Moving away eases it closed; touch movement does not leave a hover latched. The full opening starts at the current cover angle to avoid a snap after a peek. Reduced motion keeps a static card and glow and reveals immediately after the opening gesture.

Validation: gift codec/timing tests and scene/receiver syntax checks pass. Added checks cover forward depth travel, bounded light-to-paper transition, hover opening/light levels, no reduced-motion breathing, and continuity from a peek into the full unfold. Actual in-app-browser review covered the golden-light entrance, brighter resting card, pointer hover/leave without accidental opening, clicking the hovered card, replay, desktop1280x720 and narrow447px views, and a reduced-motion fixture. Normal and reduced scene logs have no errors/warnings. The temporary viewport override was reset. No printed parts or builder arrangements changed.

Snapshots, refinement scripts, checkpoint and final source hashes: C:/Users/glitc/Documents/Codex/work/bouquet-fairy-20261123. The primary local app on8779 remains running. No reset, stash or commit.

## 2026-11-23: continuous solid-card arrival instead of a transparency dissolve

Removed the paper-material opacity animation. The card stays fully opaque and depth-writing for the entire flight. It starts nearly edge-on2600scene units behind the resting pose, then pitches toward its exact resting angle as it approaches. A soft, opaque light core conceals the distant edge; that core contracts and travels into the seam while the surrounding additive glow recedes. This makes the letter emerge through the light and turn rather than fade into existence at the front. The light core renders after the seam effects so a bright paper stripe cannot cut through the distant ball. Hover peeking, the resting seam glow and full flower reveal are preserved.

The first solid-card pass exposed a long bright edge; a fuller contracting core and deeper origin corrected it. Actual in-app-browser frames were reviewed around0.7,1.45and2.2seconds, then after the final correction around0.7and2.1seconds. The final frames show an uninterrupted light core and solid paper emerging during the approach. The complete opening reaches the note/flowers without console errors or warnings. Gift data/timing tests and scene syntax checks pass, including forward depth travel, bounded turn/glow/gather values, exact landing, hover continuity and the existing flower ordering/endpoints. No new reduced-motion fixture was run for this refinement; that branch continues to use the same final static arrival pose and hides the travelling light. No printed geometry changed.

Snapshots, scripts, checkpoint and final source hashes: C:/Users/glitc/Documents/Codex/work/bouquet-solid-flight-20261123. Primary8779 server remains running. No reset, stash or commit.

## 2026-11-23: sparkle-led flight, with the paper always solid

Following the user's preference for more sparkles than glow, removed the broad opaque light core from the preceding study. The final approach begins6500scene units back with a much smaller glint; a solid card pitches toward the viewer while a feathered trail carries the movement. Paper opacity stays1 throughout. The approach still lasts3.2seconds and reaches the same resting pose.

The trail has300 twinkling points rather than60, with20 larger glints, warm white/gold and occasional pink/lilac accents. Screen-sized points stay readable at depth; samples appear only after their emission time, spread and drift with age, and fade after landing. The travelling light is much smaller. The brighter warm seam glow and deeper hover peek remain for the landed card. The bouquet-opening burst also has more sparkles. Reduced motion hides every particle layer and the travelling light.

Actual in-app-browser frames were reviewed around0.7,1.45and2.2seconds and again after the final brightness adjustment. They show the small solid card approaching with a visible trailing ribbon of sparkles and no transparency dissolve. The full opening reaches the flowers and note; console errors/warnings are empty. Gift data/timing tests and renderer syntax pass. Desktop and reduced-motion checks from the earlier iteration are recorded above; this trail refinement was visually reviewed in the narrow receiving preview. No print geometry changed.

Final source hashes and checkpoint were refreshed in C:/Users/glitc/Documents/Codex/work/bouquet-solid-flight-20261123. Primary8779 app stays running; no reset, stash or commit.

## 2026-11-23: larger scattered fairy dust that lingers after landing

Enlarged the trail points from3.8to6screen pixels and its larger glints from8to13pixels, increasing the glints from20to34. Raised sparkle brightness and widened the scatter using a depth factor so distant particles do not collapse into a thin line. The flight path now freezes at landing while its dust gently drifts, spreads and falls. It holds briefly, then fades over about4seconds after arrival. The trail remains independent of the flower burst when the recipient opens promptly; the completed/skipped open state clears it. Background dust stays small, the card remains opaque, and reduced-motion visibility still disables all particle layers.

Validation: gift data/timeline tests and renderer syntax pass. Actual narrow in-app-browser frames at roughly2.1,4.5and6.4seconds show a wider bright cloud in flight, lingering dust after landing, then gradual fading. Replay and opening immediately after landing were also checked; dust persists through the early unfold, then the flowers/note complete normally. Console errors/warnings are empty. No new desktop or reduced-motion fixture was run for this small particle-only change. No printed geometry changed.

Snapshot, script, source hash and checkpoint: C:/Users/glitc/Documents/Codex/work/bouquet-fairy-dust-20261123. The primary8779 app stays running. No reset, stash or commit.

## 2026-11-23: show, don't tell; the card is the interaction

Recorded the user's general product rule in PRODUCT.md and DESIGN.md: guide behavior through the object and its response; avoid redundant buttons, slogans and instructions. Words remain for personal content, real choices, errors and accessibility. The gift's approved flight is explicitly separate from the older builder-motion guidance.

The closed receiving stage now shows only the card and its lingering fairy dust. Removed the visible opening CTA, surrounding headlines/taglines, generic footer, drag instruction and filler lines printed on the paper. The card front keeps its botanical artwork, 'for you' and the actual recipient name. The inside, note and saved image use the real note/name/sender without invented message/signature fillers. Post-open actions are plain Save image and Replay; sound is a quiet icon after opening. Sender previews retain their back arrow.

The transparent native target follows the projected card bounds, so clicking/tapping the object opens it. Moving within200px eases the cover further ajar; entering the card adds a small jiggle and a deeper peek. Moving away eases it back. Keyboard focus gives a visible focus ring and peek; Enter opens. Reduced motion keeps the card static and reveals instantly. The card-only composition is raised slightly, and widths through900px use a stacked note layout. There is no separate visible opening button.

Also corrected the particle fade: each sparkle now has real RGBA opacity, so a fully faded point leaves no dark fleck on the transparent canvas. Kept the larger/brighter scattered four-second fairy-dust trail. Native alpha support was checked against the pinned Three r160 shader sources and compiled successfully in the actual browser.

Validation: scene/receiver syntax and gift data/timing tests pass; all literal receiver element references match the HTML. In an independent in-app-browser preview, actual pointer approach/hover stayed closed and showed distinct peeks; keyboard Tab focused the card and Return completed the reveal. Native card clicking, replay, saved PNG download and clean post-dust resting view passed with no normal-scene console errors/warnings. Independent iframe fixtures checked722x828 and390x844 layouts without resizing the user's live preview. A reduced-motion fixture opened in408ms; intentional WebGL failure preserved the note, and an invalid link showed the plain error. The new download was visually reviewed. True touch-device input was not simulated; the opening target uses the browser's native button activation.

Work, snapshots, fixture script, verified source hashes, checkpoint and saved PNG: C:/Users/glitc/Documents/Codex/work/bouquet-quiet-card-20261123. The user's original export and live receiving tabs were preserved during testing. Primary8779 app stays running. No print geometry changed; no reset, stash or commit.

## 2026-11-23: elastic rotation, curved card approach and an idle float

The receiving bouquet's rotation now has progressive resistance at its yaw/pitch limits, a small bounded stretch, and a damped return on release. Reversing a drag responds immediately. A small receiver-only Pointer Events controller replaces OrbitControls there; the builder still uses its existing controls. Resting angular limits and the no-pan/no-zoom behavior remain. Pointer capture keeps a drag together; cancellation, hiding the page, replay and reduced motion clear motion appropriately. Reduced motion snaps to the resting limits on release.

The automatic approach is now an explicit cubic Bezier in depth with a visible sideways curve and tangent-based banking. The last0.75seconds of the existing3.2second arrival give the card a damped landing: a small positional recoil, pitch/roll and brief paper flex, followed by exact rest. The fairy-dust trail follows the same path. The paper stays fully opaque.

While waiting, the card floats vertically with3.2scene-unit amplitude over5.4seconds, eased in after landing. The actual desktop target moved about11pixels between its sampled high and low positions. Opening records the card's current height and cover angle, so it unfolds without a reset jump. Reduced motion disables the float, flight and landing and still opens immediately. Direct card interaction, quiet copy and the larger lingering dust remain.

Validation: new elastic-motion tests cover linear interior drag, progressively bounded resistance, immediate reversal, split-delta consistency, frame-independent analytic rebound, bounded fling and reduced-motion release. Gift tests cover curved forward travel, landing compression/rebound/bounds/exact rest, the float's bounds and period, opening-height continuity, and the existing link/data/reveal contracts. Both suites and renderer syntax pass. Actual in-app-browser checks reviewed desktop and390px flight/landing frames, full opening, horizontal/vertical edge drags in both directions, replay after rotation, and float/open continuity. Normal scene console errors/warnings are empty. A reduced-motion fixture opened in423ms and rotated without errors. Physical touch input was not run; the controller uses primary Pointer Events and pointer capture.

Work, before snapshots, fixture script, source hashes and checkpoint: C:/Users/glitc/Documents/Codex/work/bouquet-elastic-20261123. Primary8779 app stays running. No printed geometry changed; no reset, stash or commit.

## 2026-11-23: subtle pointer tilt and centered bouquets without a message

The waiting card now eases toward the pointer on two axes, limited to about1.6degrees horizontally and1.3degrees vertically. Influence is stronger near the card and weaker farther away; leaving eases it back. This is added as a small world-space quaternion tilt over the existing float, proximity peek and hover jiggle. Opening records the current complete orientation and slerps to flat, retaining the current floating height and cover angle. Replay resets the tilt. Reduced motion disables it, and touch movement does not latch a pointer tilt.

Blank or whitespace-only messages now use centered bouquet framing. The desktop camera drops the note-column offset; phone framing centers the flowers vertically as well. Recipient/sender names and Save image/Replay sit in a compact centered footer. Cards with a real note keep the existing side/stacked note layout. The no-link demo now has no invented note, so it shows this centered view. Sender preview fields also stay blank when blank, and no longer insert sample notes or signatures; its decorative stamp was removed.

Validation: receiver/renderer/export syntax and the existing gift data/timeline suite pass. Actual independent in-app-browser checks reviewed opposite pointer positions, subtle two-axis tilt, opening from a tilted floating pose and the unchanged note layout. A whitespace-only personalized link with Zoë/emoji and Alex showed centered flowers and real footer names on1280px and390px layouts. Normal scene logs have no errors/warnings. A reduced-motion fixture had exactly identical card bounds before/after pointer movement and opened correctly. Sender preview copy changes received syntax/read-back checks; the original editor draft was not changed or reloaded. No new test was written for these small visual rules.

Work, before snapshots, sample link/fixture script, checkpoint and final source hashes: C:/Users/glitc/Documents/Codex/work/bouquet-tilt-center-20261123. Primary8779 app stays running. No print geometry changed; no reset, stash or commit.

## 2026-11-23: slight natural flower sway after the reveal

The digital receiving flowers now ease into a small sway over1.8seconds after finishing their rise. A slow shared breeze combines with deterministic per-stem phases and slightly different frequencies, so the bouquet moves together without marching in sync. Movement is about a pixel or two at the tips in the default preview. Height-squared weighting leaves the visible stem bases anchored at the card opening and gives the upper blooms more movement than the lower framework.

This is a recipient-only vertex deformation on cloned preview geometry. A constant phase attribute survives the per-material mesh merge, and shared time/amount uniforms control the effect. Printed parts, arrangement poses, builder geometry, normals and kit data are unchanged. Replay and the incoming/build phases have zero sway; reduced motion disables it. Saved images capture the current rendered pose.

Validation: renderer syntax and the existing gift data/timing suite pass. Actual browser shader compilation and reveal produced no errors/warnings. Two normal frames several seconds apart were visually reviewed for the restrained tip movement and anchored base. Rotation and replay/opening were exercised successfully. In the reduced-motion fixture, two400x260flower-head screenshots separated by the normal page's replay/reveal sequence were byte-identical; both normal and reduced scene logs are clean. No new unit test was added for this small visual shader effect.

Before snapshot, implementation script, fixture, source hash and checkpoint: C:/Users/glitc/Documents/Codex/work/bouquet-sway-20261123. Primary8779 app stays running. No reset, stash or commit.


## 2026-11-23: wrapped bouquets for digital gifts

Digital delivery now offers three visual wrapping choices: kraft (default), cream and newspaper. The choice persists with the sender's card draft and travels in the self-contained gift link. Existing links default to kraft; missing/unknown values fall back safely. The recipient has no extra style controls or opening instructions.

Two overlapping procedural paper sheets form a folded wrap with a ribbon band, small bow and tails. Newspaper has faint print on both sides. Paper dimensions follow the digital bouquet bounds. The cropped lower display geometry gathers into the tied waist; upper flowers retain their arrangement, and printable geometry is unchanged. The wrap emerges through the existing clipped reveal and resets on replay. The card settles 16% smaller and slightly lower after opening while the wrapped bouquet stays in place. Existing anticipation, fairy dust, pointer tilt, post-reveal sway and reduced-motion behavior remain.

Validation: gift codec/timing tests pass, including all three wrapping choices, old-link defaults and unknown-style fallback. Elastic-motion tests and changed-module syntax checks pass. Actual browser checks reviewed kraft, cream and newspaper, sender draft persistence and preview navigation, desktop rotation, 390px sender/recipient layouts, reduced-motion opening/replay, normal reveal and PNG download. Final primary scene console has no errors/warnings. One temporary iframe navigation produced a browser-injected MutationObserver error with no app source location; the production app contains no MutationObserver and the phone reveal completed. Physical touch was not exercised.

Work, fixtures, before/after sources, final hashes, saved keepsake and checkpoint: C:/Users/glitc/Documents/Codex/work/bouquet-wrap-20261123. Local8779 remains running and the kraft receiving preview is open. The original export draft was preserved. No publishing, reset, stash or commit.

## 2026-11-23: taller gathered bouquet wrapping

Replaced the shallow circular wrap with three overlapping paper sheets, high side/back shoulders, asymmetric pointed corners, a lower V at the front and local pleats. The longer tapered sleeve sits below the blooms, tied near its narrow end. The digital bouquet rises30scene units inside it, giving the paper more visible length without gathering the flowers farther up. Original stem-gathering height, print geometry, styles and reveal mechanics remain.

Validation: gift codec/timeline tests and both changed modules' syntax checks pass. Actual local reveal, front/rotated views, replay, and saved PNG were reviewed. Final scene logs have no errors/warnings. The updated kraft preview is open on8779. Work, before snapshots, verified checkpoint and keepsake: C:/Users/glitc/Documents/Codex/work/bouquet-folds-20261123. No commit/reset/publish.

## 2026-11-29: complete local bouquet editing and delivery

Read the inherited runtime/product notes and audited the builder, recipient and print paths. Kept vanilla JS/Three.js and Python/OpenSCAD. Captured the pre-existing web runtime as a baseline commit, then made feature commits; unrelated print experiments and personal tooling remain untouched.

The digital paper now uses independent diagonally cut sheets, soft broad gathers and curled edges; low corners tuck into the tied waist. Both stem arrangements run off the UI thread with a bounded retry path and shared model caches. The editor has a compact keyboard-accessible preset/tools menu, validated autosave, versioned JSON Save/Open, corrected undo mode restoration, loading feedback and recovery states. Rose presets default to rounded crowns.

Digital delivery autosaves the note and can download a self-contained HTML gift with the exact posed bouquet, renderer and CSS. It needs no account, server, network or arrangement worker. Hosted links remain available and local-only links are labeled. A real-file inspection caught JS string-replacement tokens reinserting a network script; callback insertion and full-real-renderer syntax/resource tests now cover it. The receiving height budget includes the longer paper sleeve, so tall mixed bouquets fit. Existing card anticipation, sparkle trail, direct opening, elastic controls, reduced motion and sway remain.

Print preparation checks OpenSCAD availability, validates whole-number quantities and reports JSON API errors. Actual mesh bounds still drive single-spool/automatic color plates, spacing, fit blocks and checked STL exports. Save plate guide now produces readable printable HTML. Added404/favicon/meta/noscript states, local Three modules/MIT license, pinned build dependencies, README/requirements and DECISIONS.md. Older PRODUCT/PLAN notes are marked historical.

Validation: all15 JavaScript suites pass; all11 existing Python geometry checks pass;4 HTTP and3 export regressions pass. Actual browser checks cover edit/reload, design save/reopen, clear/undo, exact-layout preview, generated gift download, readable guide download, fit limits, empty export, invalid gift, WebGL fallback/retry, reduced-motion opening/replay and390px builder/crown/sender/recipient/print layouts. The real sample ZIP has18 distinct parts/35pieces, matching3 automatic-color plates versus7 single-spool plates. The corrected661282-byte gift has3 exact poses, no external resource tags and no arrangement worker. Direct file: navigation is blocked by the browser automation policy; opening the attachment itself still needs a manual full-browser check. No physical calibration or touch-device test is claimed.

Working checkpoints, before sources, reproducible test fixtures and inspected downloads are in C:/Users/glitc/Documents/Codex/work/petal-core-20261129. Primary8779 is refreshed with the current service; original user export draft is preserved. No public publishing or outbound messages.


## 2026-11-29: checked plate previews and joint/vase/paper calibration

Print preparation now shows one real 3D plate at a time with scrollable thumbnails, previous/next, arrow/Home/End keyboard selection, part counts and selected-view PNG export. Checked cached STL geometry uses the packer's XY rotation and coordinates with its bottom on Z=0. Upright stems retain their exported support-free orientation. A labeled local 256 mm model is immediate while measurements load; before printer selection a reference plan is labeled as such and kit downloads remain disabled. Unavailable WebGL falls back to measured footprints.

The existing 3/4/5 coupon is now actionable: selected crush-rib dimensions drive production sockets, measurement/preview and ZIP output together. Added explicit hand-fit record, filament note and reset on setup changes. The small calibration export includes coupon, peg, short stem and a 12 mm sleeve matching the chosen vase's neck radius/wall/flutes. A measured opening is compared to the nominal inner diameter with repeat-test guidance; no scaling of the kit is suggested. Dedicated instructions travel in calibration.md, and fit metadata travels in the full kit and printable guide. Physical fit and full-vase stability have not been established by software tests.

Digital wrapping uses a conservative triangle-height radial envelope of the actual gathered presentation geometry, smooth broad transitions and 3 units of room for subtle sway. Its shoulders stay under the lowest head mount. Paper and flowers share the same reveal transform, avoiding their former independently scaled/offset paths through one another. Printable flower geometry and arranged poses are unchanged.

Verification: all 11 original Python geometry tests and the new real socket-volume/coupon/neck regression pass; 9 HTTP/export regressions pass; focused planner, guide, portable gift/runtime, new plate placement and triangle-clearance tests pass. Real .3/.4/.5 short stems, coupon, peg and fluted neck sleeve passed closed/one-body/bed/support geometry checks. A representative 18-part kit was measured; desktop browser showed 7 single-spool versus 3 automatic plates before adding the test vase. Actual browser calibration ZIP contains all 4 checked test parts and calibration instructions. Fit-record reset, measured-neck warning, actual mesh rendering, selected plate, keyboard strip selection and narrow 390 px no-page-overflow were checked. No real printing is claimed.

Work and before snapshots: C:/Users/glitc/Documents/Codex/work/petal-calibration-20261129. The original user card draft tab is preserved. No publishing or outbound messages.


Final full-bouquet check exposed a graphics interruption while making 11 reference thumbnails for the 260-piece/30-flower bouquet. Replaced per-copy geometry clones with shared checked meshes and object transforms; the placement regression now tests that actual path and checks that buffers are shared. Defer viewer creation until the print panel is visible. An interrupted context now replaces the canvas and thumbnails with measured footprints. Closed temporary QA contexts, reloaded and verified the full 19-pink-rose plate and all 11 thumbnails render correctly. Smaller 3-flower desktop/narrow checks had already passed. Primary service is current on8779 (PID20108, session86877). No printer is assumed for the user's reference model.


## 2026-11-29: market-tag logo and stall-style export page

User asked for a new logo and export pages that feel less vibe-coded. Three logo studies (concepts/logo/index.html: A market tag, B rose letter, C kit bloom) were shown on the builder's green header, on cream paper and at 16 px; the user chose A. The user also chose to bring the export page into the builder's market stall and scoped the rework to the export page and the downloaded plate guide (not the recipient page).

- Logo: "Petal" in Permanent Marker on a marigold price tag hung from twine, punched eyelet (evenodd hole), tilted -3 deg, hanging slightly over the awning. Inline SVG in app/index.html and app/export.html (styled by .logo rules in styles.css/export.css); favicon.svg is the same tag with a drawn marker P and an ink outline for light and dark tabs.
- Export page (export.html/export.css rewritten, every id kept): header band and scalloped awning as in the builder; each view is a deep-green stage with the object (bouquet picture, the card lying on the stall, the plate viewer as a pinned paper print-out) beside a cream sheet with the choices. Removed letterspaced eyebrows, 01/02 step numbers, the two same-size pastel icon cards with arrow glyphs and pill tags, hover lift, the dark big-number summary card, slogans and the footer tagline. Print totals now use the builder's pink burst for pieces plus kit-style rows; buttons reuse the builder's green send and ink-outline styles; the download buttons sit in a sticky bar at the sheet bottom.
- Small script edits: export.js shows the bouquet picture on the choose view, plainer caption, "For name" casing, no arrow glyph in the printer link; plate-viewer.js uses drawn SVG arrows and a paper-toned canvas.
- Plate guide (print-guide.js): Petal masthead with the tag, facts rows, ink-outlined beds and parts in bloom colours, hairline part lists, print stylesheet. Existing test strings kept.
- Design detector: clean after giving the sheet a bottom inset. Scoped ignores recorded in .impeccable/config.json for the builder's green-tinted shadows (index.html), the two runtime-filled bouquet images and the awning stripes (export.html).

Another agent was editing export.js and plate-viewer.js at the same time (commits bc2fbf1..eac50f7); the user paused it. No edits overlapped; its uncommitted GPU-cleanup change in plate-viewer.js clear() was left in place.

Validation: print-guide and plate-viewer tests pass, test_web (5) passes, syntax checks pass. Browser checks at desktop and 375 px: choose, digital card (typing updates the card; test text cleared afterwards), print before and after choosing a printer (test printer preference removed afterwards), plate strip, colour list, sticky download bar, empty state in a fresh tab, no horizontal overflow, no console errors. Screenshots in .impeccable/review/export/. Nothing committed.

Finish review (impeccable finish reviewer, fresh context): disposition fix. One fix batch applied:
- The tag now hangs 18 px lower, over the awning (builder and export).
- The card keeps a 1 deg tilt on phones.
- The exported bouquet picture lightens the contact shadow to 0.3 opacity only while capturing (garden.js snapshot), so no dark smudge lands on the cream card.
- The plate print-out is held by two masking-tape strips.
- The card settle now matches the builder's keyframes, with no fade.
- Route rows hover to the paper well instead of a yellow tint.
- Reference plates are titled "Reference plate N", without a count that contradicts "Build plates —", and plate thumbnail labels are capitalized.

Not done: outlining "Petal" as SVG paths for the offline plate guide. It needs the Permanent Marker font file, which is not on this machine, so it is left for the user to approve. Re-captured at desktop and 375 px (.impeccable/review/export/r2-*), with no console errors. The detector is clean after two more scoped ignores on index.html: the awning stripes, and a heading measurement that reads the SVG logo h1 as 16 px text.

## 2026-11-30: 3D plate carousel

User asked for the plates as a 3D view showing one centred plate at a time, with previews of the previous and next plates, left and right arrows, and smooth, bouncy transitions. app/plate-viewer.js now builds one Three.js scene instead of rendering one plate plus a strip of PNG thumbnails:
- The selected plate is centred. Its neighbours sit at 1.12 bed widths to each side, scaled to 0.86, turned 0.16 rad toward the centre, pushed back slightly, and faded into the paper by scene fog.
- The camera frames the plate so the bed fills 42% of a wide (16:9) stage or 60% of a narrow (4:3, phone) one. The frame interpolates between plates of different heights, so the tall vase plate fits.
- Moves come from the arrow buttons on the stage edges, ArrowLeft/Right/Home/End on the focused stage (role group, aria-roledescription carousel), a pointer drag or swipe with a capped fling, or a tap on a side plate.
- Every move follows an under-damped spring (k 220, c 16): 10.8% overshoot, settling in 0.87 s (simulated). With reduced motion it jumps.
- Only the plates near the moving position and near the destination are built. Others are released every frame, and part-geometry GPU buffers are freed unless another visible plate shares them, so a Home/End sweep across 13 plates never holds them all.
- Save view renders only the centred plate. The measured-footprint fallback and WebGL context-loss handling remain.
- The thumbnail strip and its CSS are gone.

placePart and the {sample, show} API are unchanged, and the plate-viewer test passes. Browser checks on a 13-plate kit at desktop width: arrows, rapid clicks, mid-slide capture, drag, tapping a side plate, End and Home, the tall vessel plate, and no console errors. At 375 px: framing, arrows, no horizontal overflow. The temporary printer choice was removed afterwards.


## 2026-11-30: finish after the Claude carousel handoff

Read Claude's latest logo/stall/carousel entries, inspected the current diff and preserved the nine verified feature files in commit a97f451. No reversion of the new branding, guide or carousel. Kept unrelated personal tooling, experiments and accumulated agent-log changes outside feature commits.

Fixed continuous drag cleanup: pointermove now prunes off-screen plates rather than waiting for pointerup's animation. Save view now ensures the target plate exists and captures it through a temporary Blob download, then restores the in-flight scene. The portable gift build was refreshed after the current garden renderer adjustment; its real generated HTML tests pass. README and DECISIONS now describe the carousel rather than the superseded strip.

Verified: plate placement/shared geometry, planner, print guide, paper-envelope, portable gift and real bundled-runtime tests pass; 9 HTTP/export tests pass; the actual .3/.4/.5 socket-volume, fixed-coupon and round/fluted-neck checks pass. Actual primary 8779 preview displayed the 11 reference plates of the 260-piece bouquet with no app console errors during Home/End/rapid arrows/swipe navigation. A rose-plate PNG saved during navigation is correctly centered and contains only that plate. At 390 px the iframe page width equals its scroll width (375 px after scrollbar), and the tall-vase plate and side preview fit. The iframe captured one browser-injected MutationObserver error without an app source, matching the known fixture issue; the app has no MutationObserver and its layout/render/navigation worked. The primary recipient card opened and its fitted wrap was visually reviewed after the rebuild.

Work/checkpoint and inspected PNG: C:/Users/glitc/Documents/Codex/work/petal-finish-20261130. Primary 8779 is running on PID20108. Original draft tab1 and Claude's work are preserved. No physical print, public deployment or outbound message was performed.


## 2026-11-30: progressively guided builder, printing and cards

Implemented the approved plan without replacing Claude's stall or carousel. New export-flow.js wraps the existing controls/IDs in four print stages and three card stages. It owns URL/history navigation, progress and editable summaries, scoped saved state, prerequisite validation and heading/field focus. The existing export module still measures and exports the actual kit. Printer dimensions open for custom models; color chips and contextual controls keep setup compact. Counts/fit problems appear at plate review. Calibration is a returnable task, with results collapsed and an explicit secondary route to untested full files.

The card flow keeps the note optional and saves before navigation/pagehide as well as after typing. Browser QA caught the original 300 ms save race on a rapid edit/Next/reload; the flush fixed it. Wrapping choice, note and final review survive reload and returning from the actual recipient preview. Portable gift, small calibration ZIP and full checked kit were downloaded through the new steps.

The builder now leads with Your bouquet and Share or print. Inventory/checks and view/replay controls are optional details. Initial suggestions are limited to three; a selected flower still exposes removal. Preview retry remains outside collapsed details.

Checks: new flow gate/deep-link tests plus existing planner, plate placement, guide, builder-state, gift codec, paper clearance and portable gift/runtime tests pass. All9 HTTP/export tests pass. Browser checks cover missing printer, correct custom-dimension focus, invalid multicolor slot count, oversized-part blocking, saved-setup shortcut, step and browser Back/Forward, file-stage opt-out history, reload, note omission, wrapping, gift download and recipient-preview return. At390 px the print and card pages have no horizontal overflow, and the active question/actions remain accessible. Before sources, checkpoint and fixture server are in C:/Users/glitc/Documents/Codex/work/petal-guided-ui-20261130.

The previously running primary server had stopped; restored serve.py on8779 (PID19832, session59770) and verified /api/status responds. The QA service uses8780 (PID24984, session36470). No physical printing or outbound delivery has been performed.


## 2026-11-30 — Guided bouquet builder

Added structured Flowers → Colors → Arrangement editing with live preview, quantity limits, palettes, per-species colors, rounded/loose/pegged choices and final Share or print. Existing undo, autosave, exact export draft and worker arrangements are reused. Fine tune preserves text and individual-flower editing. Desktop and 390px phone checks covered counts, empty recovery, color edits, crown preservation/conversion, undo, reload, validation and export handoff. Focused builder, saved-state, delivery, gift, print-plan and portable-runtime suites plus all 9 HTTP/export checks pass. No physical geometry changed.


## 2026-11-30 — Visual stall picking

Replaced numeric flower rows with local SVG bunches in galvanized buckets. Each bucket picks one stem; counters, removal and exact quantities remain. A short arcing stem flight acknowledges the click immediately. Pending picked IDs survive worker restarts and only those new stems receive short, rim-safe assembly motion. Other edits no longer replay the whole bouquet automatically; explicit Replay build remains. Reduced-motion preferences suppress flight and assembly. Browser checks cover rapid picks, actual arrivals, undo, the 40-flower cap and a 390px phone without horizontal overflow.


## 2026-11-30 — Actual model stall and whole-stem flights

Replaced the SVGs with shared-renderer captures of buildFlower and the zinc bucket. A pick captures its actual new flower, lifts the full stem immediately, waits above the preview if necessary, then meets an exact-camera render at the solved pose. Vessel depth masks hide seated stem portions in the final handoff. Live flowers stay hidden until landing, preventing doubles. Snapshot/rebuild/undo cancellation and removed/failed-pick cleanup preserve complete designs. Reduced motion skips transfer. Desktop concurrent picks, cleanup and undo plus phone picking and zero page overflow verified. Main original 30-rose draft preserved, local view refreshed. Builder/assembly/portable runtime and all 9 Python HTTP/export checks pass; portable runtime rebuilt.

## 2026-11-30: tulip redesign (resumed from Codex's flower-redesign handoff)

The tulip now has two rings of three broad, deeply cupped petals with soft points. They curl up and in from the hub into an egg-shaped cup and close further from open to half-open to bud. The flared support cup that showed as a skirt is replaced by a slim one inside the petals, which only the tulip uses; rose and dahlia keep theirs. The preview and the print share the numbers in `app/model.js` `HEADS.tulip`.

Findings from the real OpenSCAD meshes (`serve.build_piece`):
- Rounded tips overhang once curled, because their flat top edge folds over.
- Removing the support cup adds overhang at the roots.
- Curl past about 0.15–0.2 tips the petals past vertical. `maxCurl` caps the tight form's extra curl; `vary()` honours `petal.maxCurl`.

Results, in mm² of overhang (the warning fires above 10):
- 45 mm heads: 3.0 open, 6.3 half-open, 8.3 bud, 5.5 bud in the tight form. The old tulip gave 2.7, 4.1, 4.5 and 2.5.
- Every head is closed, one body and flat on the bed.

The user approved capping tulip petal width at 100%:
- At 110 mm, 110% width already overhung 736 mm² as a bud.
- "Wider petals" on a tulip is now refused with a reason; narrower still works.
- The old 110 mm, 150%-width case now builds the standard tulip, at 7.9 mm².
- Remaining limit: a 110 mm bud overhangs about 40 mm², so very large closed tulips need supports.

model.test passes with the new tulip assertions. Daisy and lavender are next. The handoff is `.usage-handoff/2c1846fe66d25507e26a/handoffs/20261130T-flower-redesign-tulip-done.md`. Nothing is committed.


## 2026-11-30 — Finished lavender, tulip and daisy redesign

Preserved Claude's two-ring cupped tulip and width cap. Added size-aware easing/inner support to larger closed cups: a 48-case matrix at 45/50/60/110 mm, widths0.75/1 and classic/tight stages has no support warnings (110mm bud39.5→6.0mm²). Daisies now have alternating long/short rays, an inner cushion, and lengthwise cupping filled down to the bed. The preview's flat petals and collision sampler now match that printed surface. Raised the center to8.5mm with the same printed nub rings; supported the nubs and gave the socket a sloped ceiling/small bridge, with at least1.2mm cap material (38.4→4.1mm², no warning).

Lavender has nine tapered whorls of three beveled flat florets and a tip, mirrored in OpenSCAD and preview. New tests check all sampled printed floret surfaces against the collision envelope on curved stems. Its flowered face clocks toward the front in loose mode, as part of the real pose/contact model. The flat print and existing keyed joints remain. Desktop and390px phone picking verified all three designs and full-stem handoff with zero leftover flight images. Added floral geometry regressions and docs/flower-redesign-2026-11-30.md. Physical printing still needs the calibration workflow.


## 2026-11-30 — Retired pegged stand from the builder

User rejected the pegged option because of collisions. The builder now uses loose stems exclusively and offers In a vase / Loose bouquet. Vessel-free mode hides the vase in the live scene and whole-stem handoff, seats the stems at the ground, and filters the vase from the exact print inventory/count. Optional Natural/Rounded crown shape is independent of vessel selection. Legacy saved/imported builder files migrate to loose mode without changing flowers; old stand-containing print sessions route back to the builder for regeneration. Retained legacy engines for already-delivered gifts and tests, with no current builder route to pegs.

Focused saved-state/migration, guide, export-flow, print-planner and portable gift/runtime tests pass, as do9 HTTP/export checks. Browser checked vase removal/restoration, undo/reload, actual old JSON import, old print-session redirect, a measured7-plate vessel-free plan, round crown in both presentations and390px layout without horizontal overflow. Calibration for modular joints is preserved. No claim that removing the holder eliminates every loose-flower contact.


## 2026-11-30 — Hand-tied wrap in the builder

Added folded kraft paper to Loose bouquet with rigid spiral-gathered stems and preserved crown/print parts. Initial legacy bucket stays hidden during loading. Focused tests, asset build and9 HTTP/export checks pass; desktop/mobile and the saved31-flower bouquet verified. Details: docs/hand-tied-bouquet-2026-11-30.md. Tight gathering still reports predicted contacts; physical fit is not certified.

## 2026-11-30: rose crown as the opening bouquet

At the user's request, a first visit opens a rose crown instead of the mixed example: the same 30-rose natural crown the recipient page already shows by default. A first visit means nothing saved on this device and no `?roses=` preset link.

The crown is a stored, pre-solved layout (`naturalRoses()` with the rounded flag), so the opening preview needs no live settling. On a fresh origin (127.0.0.1:8770, no draft) it was ready 3.2 s after navigation.

Unchanged:
- Saved drafts still restore. The user's 13-flower draft on localhost reloaded intact.
- Preset links work as before.
- "New mixed bouquet" still starts the mixed example.

Change: `app/main.js`, `firstRoses`, covering the initial flowers, request text and rounded flag. The test draft on 127.0.0.1 was removed afterwards. Nothing committed.

## 2026-11-30: the stall becomes 3D space

The user found the stall background spatially inconsistent: the blurred buckets and floor band were a flat 2D picture behind the WebGL scene, so turning the bouquet or using the top view left the horizon fixed and the vase's shadow floating.

`app/garden.js` now builds the stall in the scene (`stallWorld`):
- **Floor:** receives the cast shadows and the contact shadow. It is lit by a radial pool of light that falls into shade toward the wall.
- **Bucket wall:** a tiered ring of five shelves of small buckets, painted as one seamless blurred strip with two repeats. It sits 650 units out at the floor and leans back to 1150 at 700 high, so the buckets stay in view from the usual 30° downward camera instead of hiding above the frame.
- **Key light:** now fixed in the world. It used to orbit with the camera, which swung the shadows as you turned the bouquet.
- **Old backdrop:** the CSS backdrop canvas is hidden.
- **Rounded crowns:** at first they kept their plain studio background. The user then chose the stall for them too, so the studio-only rules (hidden awning, pale gradient, dark drag hint) were removed from `styles.css`. Their layout rules stay.
- **Exported picture:** `snapshot()` hides the stall, so card pictures stay transparent.

Checks:
- Browser: front, side and top views; a drag down to eye level; the export snapshot with transparent corners and an opaque bouquet; and a first visit showing the opening 30-rose crown in the stall.
- The pane was throttled at 1 fps while the app window was in the background, which first gave stale frames; checked again with it focused (60 fps).
- Rebuilt the portable gift runtime (`build.mjs`) because it bundles `garden.js`. Full JS and HTTP suites ran after that.

Nothing committed.

## 2026-11-30: plate guide logo works offline

With the user's approval:
- Downloaded PermanentMarker-Regular.ttf (74,632 bytes, Apache 2.0, from github.com/google/fonts) into its own scratch folder.
- Installed fontTools 4.69.1 with `pip install --user`.
- Outlined "Petal" at the logo's exact placement (x 62, baseline 71, size 54, the font's own advances and kerning) as one SVG path, about 9 KB. It replaces the live `<text>` in `app/print-guide.js`.
- Dropped Permanent Marker from the guide's font link.

The downloaded plate guide now shows the real lettering offline and when printed, where before it fell back to Segoe Print or cursive. The print-guide test passes, and a rendered sample guide matches the lettered tag.

The headers in the app still use live text, which loads the web font.

The user also chose to update Impeccable and to commit the agent log, `DESIGN.md`, the logo studies and the docs.
