# Making a flower

Goal: multicolour printable flowers made of parts. Each colour is its own printed part, and the parts
snap together on the Petal peg joint (`scad/parts.scad`). Colour comes from the filament, never from
a texture, so Meshy only has to get the shape right.

```
0 plan parts ─► 1 prompt ─► 2 image ─► 3 Meshy ─► 4 check ─► 5 fit + joints ─► 4 check ─► 6 render ─► 7 slice/print ─► 8 app
   Claude        Claude     Antigravity  Meshy 6 Lite  script     Claude + scripts      script    OpenSCAD     Bambu Studio    Claude
```

Nothing is spent (image quota or Meshy credits) until step 0 is written down and agreed.

## The steps

### 0. Plan the parts (Claude, free)

Write a short table per flower: each part, its colour, where it attaches, which surfaces are visible,
and whether it is **made by Meshy** (anything you can see) or **made in code** (only what you can't see).
Decide how each joint is hidden (see the rules below) before writing a prompt, because the prompt has
to leave room for the next part ("left plain where a separate stamen piece fits later").

### 1. Prompt (Claude, free)

Build it from the fixed blocks below. Only the SUBJECT, VIEW and SPECIES blocks change per flower; never
reword STYLE or NEG for one flower, or the art styles drift apart. Save every prompt in `prompts/`.

| Block | Text |
|---|---|
| HEAD | `Generate exactly one image and nothing else: no variations, no retries, no code, no files. A product design modelling reference, square photograph.` |
| SUBJECT | `ONE single <part>, one separate part of a flower kit, sculpted from solid monochrome satin <colour> porcelain.` |
| VIEW | Flat radial parts: `Perfectly ORTHOGRAPHIC TOP VIEW down the flower's central axis`. Open cups: `ORTHOGRAPHIC three-quarter view from about 35 degrees above, flower axis vertical`. Closed buds: `ORTHOGRAPHIC SIDE VIEW from about 20 degrees above, flower axis vertical`. Then always: `, no perspective, entire silhouette visible with 9 percent clear margin on each side against pure matte charcoal near-black.` |
| SPECIES | Shape, counts and guards against the wrong flower (`Exactly six petals and no more, a true tulip and not a lotus or water lily`), organic irregularity, the flat seat, and where the next part fits. |
| STYLE | `Simplified for a 55 mm print: bold clean forms that still read at arm's length, petals at least 1.2 mm thick with crisp rounded rims, every petal root fused into the base as one cohesive solid, no gaps, no floating pieces, no fine ruffles, no detail smaller than 1 mm, silky smooth surfaces. The feel of a premium snap-together botanical kit piece or designer porcelain toy: realistic proportions, chunky toy-like build. Balanced soft studio light, soft contact shadows, darker occlusion between petals so every petal edge separates clearly.` |
| NEG | `No stem, no leaves, no text, no painted lines, no veins, no texture, no dew, no colour pattern.` plus the parts that belong to other pieces (`No stamens, no pistil.`) |

The style descends from the Codex prompt behind the original rose ("open English garden rose head,
sculpted from solid monochrome satin mid-rose-pink porcelain … ORTHOGRAPHIC TOP VIEW … 1 mm substantial
petal thickness at a 55mm flower size … No painted lines, no texture, no dew, no color pattern").

### 2. Reference image (Antigravity, about 0.6% of the weekly Gemini limit per image)

```
agy --sandbox --mode accept-edits --model gemini-helium-low --print="$(cat flowers/prompts/<part>.txt)"
```

The image lands in `~/.gemini/antigravity-cli/brain/<id>/*.jpg`. One image per call; stop at the first
refusal. The image quota is separate from `agy usage` and only shows up as a 429. A 503 "no capacity"
is transient: wait a minute and retry once. Avoid the hydrogen models (they try to run commands).

**Gate:** count the petals, look for rims, dishes, gaps between petals and floating bits. Rejecting an
image costs about 0.6%; rejecting a mesh costs 10 credits. Save the approved image in `refs/`.

### 3. Mesh (Meshy 6 Lite, 10 credits per part)

meshy.ai/workspace → Image to 3D → **Meshy 6 Lite** (no texture: we colour with filament), pose off,
licence CC BY 4.0. Download **STL, units cm, origin Bottom** into `flowers/out/`. Meshy keeps every
model in the workspace, so a lost download costs nothing to fetch again. `out/` is gitignored.

**The free plan allows only 10 downloads a month** (the count resets on the last day of the month, at 6 pm). The 11th download needs Pro, which we don't buy. So check the download count before spending credits on a part: a model you can't download yet still costs its 10 credits.

### 4. Check the mesh (script, free)

```
python -I flowers/fit/check_mesh.py flowers/out/<file>.stl
```

Prints bodies, watertightness, size, grams, bed contact, overhang area by height and an axis profile
(`#` solid, `+` partly, `.` empty, one character per mm from the bed). Run it on every Meshy download
and again on every fitted part. **Never judge a mesh by its render alone**: each of the three meshes
so far had a defect that no render showed (see Lessons).

### 5. Fit and add joints (Claude + scripts, free)

Scale, flatten the seat, enforce the print rules and cut the joint. Code only touches geometry nobody
sees: pegs, holes, pockets, seats and floors.

```
# daisy, sculpted whole then cut into ring + centre (current)
python -I flowers/fit/fit_daisy_whole.py flowers/out/Meshy_daisy_whole.stl flowers/out 55 --probe   # pick cut + centre radius
python -I flowers/fit/fit_daisy_whole.py flowers/out/Meshy_daisy_whole.stl flowers/out 55 2.8 11.5
openscad -o ../out/daisy-whole-centre-55mm.stl daisy-centre-joint.scad               # run from flowers/scad
# sunflower: the same script; longer petals, and a second copy of the petal row underneath to close the gaps
python -I flowers/fit/fit_daisy_whole.py flowers/out/Meshy_sunflower_whole.stl flowers/out 65 2.6 15.3 --name=sunflower-whole --stretch=17.3,1.3 --row=15,2
# anemone: the same script; petals thickened from below
python -I flowers/fit/fit_daisy_whole.py flowers/out/Meshy_anemone_whole.stl flowers/out 60 1.0 11.2 --name=anemone-whole --thick=0.5
# dahlia: one part with the joint in its solid heart
python -I flowers/fit/fit_daisy_whole.py flowers/out/Meshy_dahlia_whole.stl flowers/out 70 2.5 0 --name=dahlia-whole --solid=8,11 --thick=0.5
# peony: as the dahlia
python -I flowers/fit/fit_daisy_whole.py flowers/out/Meshy_peony_whole.stl flowers/out 70 1.5 0 --name=peony-whole --solid=8,11 --thick=0.4
# ranunculus: as the dahlia; thin upright petals thickened, hidden slots filled
python -I flowers/fit/fit_daisy_whole.py flowers/out/Meshy_ranunculus_whole.stl flowers/out 49.7 1.5 0 --name=ranunculus-whole --solid=7,11 --widen=0.15 --groove=1.5,3
# dahlia, peony, ranunculus: cut the fitted bloom into outer petals and a heart (free)
python -I flowers/fit/split_layers.py
# cosmos: the daisy's two parts; made taller, with a wider hidden floor
python -I flowers/fit/fit_daisy_whole.py flowers/out/Meshy_cosmos_whole.stl flowers/out 60 0.6 8.3 --name=cosmos-whole --tall=1.4 --floor=12.5
# tulips: cups, then the stamens from their own sculpt
python -I flowers/fit/fit_tulips.py flowers/out
openscad -o ../out/tulip-half-36mm.stl tulip-half-joint.scad                         # run from flowers/scad
python -I flowers/fit/fit_stamens.py flowers/out/Meshy_tulip_stamens.stl flowers/out/tulip-stamens-core.stl
openscad -o ../out/tulip-stamens.stl tulip-stamens-joint.scad                       # run from flowers/scad
# first daisy (petal ring only, code-made centre), kept for comparison
python -I flowers/fit/fit_daisy.py flowers/out/Meshy_AI_Ivory_Daisy_Dish_20261221_generate.stl flowers/out/daisy-ring-55mm.stl 55
```

Meshes over 90k faces are reduced to 80k first: Meshy gives about 300k, and 80k keeps every bead at
55 mm. Under cupped petals, fill at 45° (`fill45`) rather than straight down; straight down turns a
cupped daisy into a solid 16 g puck.

The scripts need trimesh, manifold3d, numpy and scipy (`PETAL_MESH_LIB` points at a folder that has them).

### 6. Render (OpenSCAD, free)

`scad/daisy-whole.scad` and `scad/tulips.scad` show each flower assembled and exploded with its connector and
cap parts. `--backend manifold --render` keeps the colours. Renders go in `renders/`.

### 7. Slice and print (Bambu Studio)

Slice each part on its own at the flower's real size. Look at the overhang and support preview, then print
one flower and test the joint fit with the fit coupon in Tools.

### 8. Into the app

`flowers/fit/soften_roses.py` calms the roses' ruffles to match the other flowers. It leaves sockets and thin walls alone.

`python -I flowers/fit/pack_app.py` (with `PETAL_MESH_LIB` set as for the fit scripts) turns each fitted part
into `app/garden-<part>.js`, in the same format as the roses, with the CC BY 4.0 header. For each part it:

- fills under overhangs in 40° steps;
- checks every 0.2 mm layer as a slicer sees it: at most 10 mm² may sit more than 0.2 mm beyond the layer
  below, counting only patches at least one 0.4 mm line wide;
- decimates to 40k faces;
- cuts the joint again in OpenSCAD.

`split_layers.py` cuts along the gaps between petal rows, gives cut-off tips back to their petal, and clears
the outer part by 0.15 mm everywhere the heart passes on its way in. `BLOOMS` in it holds each cut's outline.

Then:

1. Add the part to `sources` in `app/garden-rose.js`, `SCULPTED` in `serve.py` and `design()` in `app/model.js`. Then
   run `node app/fit-gardens.mjs` to store its collision capsules (layout never loads the meshes).
2. Re-solve the ready-made layouts that use the species: `node app/solve-ready-made.mjs <id> ...`.
3. Rebuild the gift runtime: `node app/build.mjs`.

The daisy, both tulips, the lavender, the sunflower, the anemone, the dahlia, the peony, the ranunculus and the cosmos are in the app.

## Rules

### One art style

Everything you can see comes out of the same image → Meshy path, with the same STYLE block, so it all
looks sculpted from the same smooth porcelain. Parts drawn from code primitives (spheres, hulls,
cylinders) look like a different toy next to a Meshy petal. That was wrong with the first stamens and
daisy centre and the bracts (all now sculpted). Code only makes what you can't see, plus plain stem. For small
visible parts there are two ways to stay in style:

1. **Sculpt whole, then cut** (default): prompt the flower *with* its centre or stamens, run one Meshy
   job, then cut the colour regions apart in code (a cylinder around the stamens, a disc under the
   centre) and put the joint on the cut faces, which end up hidden. One job per flower, and the styles
   match because they are one sculpt.
2. **One job per part** from a style-anchored image: give the image model the approved flower image as
   a reference ("same material, light and simplification; show only the stamen cluster"). Costs one
   image and 10 credits per part. Use it when a part is hidden in the single view (stamens deep in a cup)
   or too thin for Meshy to keep separate.

### Hide the connectors

- **Peg tips end under a cap.** The daisy centre and the tulip stamens sit on the last 6 mm of peg, so
  no peg shows from above.
- **Holes and seats sit under the bloom.** Better still: recess the connector's top into the bloom's
  underside so the joint line disappears into the flower's own shape.
- **What stays visible must read as a flower part**: a sculpted calyx cup under a daisy (done), sepals under a rose,
  a smooth stem flare under a tulip. Tulips have no sepals, so `flare_connector(R)` (`scad/new-parts.scad`)
  swells the green column into the bloom's foot (R 9.8 for the open cup, 8.4 for the half cup; slope ends
  at 45°, no supports). The shared `head_connector` itself is now a round stem bend (a tube along the
  incoming stem that runs into the column, with a 45° keel underneath) instead of a hull-shaped block.
  Its base still makes a short spur, which points into the bouquet. That spur is the part's bed contact.
- **Seams go where the colour changes anyway**, so a part line reads as a natural boundary.

### Print rules (same as `scad/parts.scad`)

A petal shell rises at least 48° from the bed or lies flat on it. Walls and petals at least 1.2 mm. One
body, watertight, no sealed voids, a flat seat with real bed contact.

### Joint numbers (`scad/parts.scad`)

Peg 5 mm × 8 mm; rib hole 5.6 mm with 0.4 mm crush ribs and a 1.4 × 0.8 mm key; slide hole 5.4 mm for
thin layers; a thin layer is 2 mm, so a peg through one still engages 6 mm. The bloom sits on the
connector top at z 20, and the peg tip is at z 28. Layer stack: green connector → petal part (2 mm
floor, slide hole) → cap pressed onto the remaining 6 mm (daisy centre, tulip stamens). A 0.6 mm
pocket in the floor lets the cap sit down into the petal part.

## Ledger

| Part | Prompt | Images used | Meshy | Fitted | Size, weight | Status |
|---|---|---|---|---|---|---|
| **Daisy, whole** → white ring + yellow centre | `prompts/daisy-whole.txt` | 1 | 10 cr | `daisy-whole-ring-55mm.stl`, `daisy-whole-centre-55mm.stl` | ring 55 × 7.4 mm, 10.9 g; centre 22.7 × 9.2 mm, 3.1 g | **Current daisy.** One sculpt cut along the colour line; the beaded centre covers the old white band |
| Daisy petal ring (first try) | `prompts/daisy-ring.txt` (v3) | 3 | 10 cr | `daisy-ring-55mm.stl` | 55 × 4.2 mm, 6.9 g | Replaced: its code-made centre was off-style |
| Open tulip cup | `prompts/tulip-open-cup.txt` (v4) | 2 | 10 cr | `tulip-open-45mm.stl` | 45 × 41 mm, 15.1 g | Fitted; well r 6.0 for the stamen plug. Slices clean: 11.3 g, 28 min |
| Tulip stamens | `prompts/tulip-stamens.txt` | 1 (+2 failed whole-tulip tries, `prompts/tulip-open-whole.txt`) | 10 cr | `tulip-stamens.stl` | 12.7 × 18.9 mm, 1.1 g | Fitted; slices clean (0.9 g, 8 min). 8 stamens (asked for 6); filaments about 1.05 mm, fragile; the 3 front stamens come out as stubs |
| Half-open tulip | `prompts/tulip-half-cup.txt` (v3) | 1 | 10 cr | `tulip-half-36mm.stl` | 36 × 50 mm, 15.7 g | Fitted; slices clean (12.1 g, 43 min). About 500 mm² of inner roof above z 28 may sag: first test print |
| Lavender spike | `prompts/lavender-spike.txt` (v2) | 2 | 10 cr | `lavender-spike-60mm-core.stl` (`fit/fit_lavender.py`) | 14.6 × 60 mm, 3.6 g | **Current lavender.** The sculpt's disc and bare stalk are cut off, so the purple starts at the lowest whorl, and a 4.2 mm solid core in that whorl holds the rib socket. The first image had open tube florets that read as coral. Not sliced yet |
| Baby's breath cluster | `prompts/babys-breath-cluster.txt` (v2) | 1 | 10 cr | none | 448k faces from Meshy | **Not used** (user's choice, 2026-12-31). Parts made in code replace it: `sprig_branch()` and `sprig_puff()` in `scad/parts.scad`. The sculpt stays undownloaded in the Meshy workspace |
| Daisy calyx cup (bracts) | `prompts/daisy-bracts.txt` (anchored on `refs/daisy-whole.jpg`) | 1 | 10 cr | `daisy-bracts-cup.stl` (`fit/fit_bracts.py`) | 25.8 × 16.6 mm; with the connector 3.0 g sliced, 14 min | Fused onto the connector (`bract_connector()`): seat on the connector top, tips cut 0.3 mm under the ring, cut back around the socket and stem path. Small bed contact (about 50 mm²): use a brim |
| **Sunflower, whole** → yellow ring + brown seed disc | `prompts/sunflower-whole.txt` | 1 | 10 cr | `sunflower-whole-ring-65mm.stl`, `sunflower-whole-centre-core-65mm.stl` | ring 65 × 9.7 mm, 12.3 g sliced, 44 min; disc 30.3 × 10.3 mm, 3.5 g, 12 min | In the app. Meshy merged the back row of petals, so the fit script lays a second copy of the sculpted row under the first. Slices with no warnings |
| **Anemone, whole** → petals + ink centre | `prompts/anemone-whole.txt` | 1 | 10 cr | `anemone-whole-ring-60mm.stl`, `anemone-whole-centre-core-60mm.stl` | petals 60 × 14.5 mm, 12.5 g sliced, 44 min; centre 22.1 × 11.4 mm, 2.4 g, 12 min | In the app, replacing the code-made one. 12 petals (asked for 8). Rims were about 1.0 mm, so `--thick` adds 0.5 mm underneath. 6.9 mm² unsupported. Slices with no warnings |
| **Dahlia, whole** → one bloom | `prompts/dahlia-whole.txt` | 1 | 10 cr | `dahlia-whole-70mm-core.stl` | 70 × 18.4 mm, 21.1 g sliced, 84 min | In the app, replacing the code-made one, on the green sepal star. `--solid` keeps the heart and gives it the rib hole. Its flat underside is pressed flat again after simplifying, or 206 mm² of the first layer floats. 1.6 mm² unsupported. Slices with no warnings |
| **Peony, whole** → one bloom | `prompts/peony-whole.txt` | 2 | 10 cr | `peony-whole-70mm-core.stl` | 70 × 31.7 mm, 31.9 g sliced, 98 min | In the app, a new flower, on the green sepal star. The first image was rejected: dish petals lying apart looked like a lotus. Asking for "one big globe" and "never a deep gap or a hole" fixed it. Needs 70,000 faces: at 50,000 the 45° wedges under the petals bend past 45°. 5.9 mm² unsupported. Slices with no warnings |
| **Ranunculus, whole** → one bloom | `prompts/ranunculus-whole.txt` | 1 | 10 cr | `ranunculus-whole-50mm-core.stl` | 50 × 31.8 mm, 21.3 g sliced, 65 min | In the app, replacing the code-made one, on the green sepal star. Petal walls came out 0.7 to 1.1 mm with deep narrow slots between them, so `--widen` adds 0.15 mm a side and `--groove` fills the slots from 3 mm below the rims. 0.0 mm² unsupported. Slices with no warnings |
| **Cosmos, whole** → petals + yellow centre | `prompts/cosmos-whole.txt` | 1 | 10 cr | `cosmos-whole-ring-60mm.stl`, `cosmos-whole-centre-core-60mm.stl` | petals 60 × 9.4 mm, 9.3 g sliced, 35 min; centre 16.3 × 9.6 mm, 1.0 g, 6 min | In the app, replacing the code-made one. The sculpt was too low to cover the peg, so `--tall=1.4`. `--floor=12.5` closes slits between the petal roots. 0.0 mm² unsupported. Slices with no warnings |

The dahlia, the peony and the ranunculus were one part each until 2027-01-01. They are now two, cut from the same sculpts for no credits. Sliced, with no warnings:

| Flower | Outer petals | Heart |
|---|---|---|
| Dahlia 70 mm | 13.0 g, 45 min | 9.9 g, 46 min |
| Peony 70 mm | 13.1 g, 37 min | 22.0 g, 71 min |
| Ranunculus 50 mm | 14.4 g, 46 min | 6.9 g, 22 min |

Slice check (Bambu Studio engine, `print_tests/round1/slice/slice.py`: X1C, 0.2 mm, PLA, supports off):
every part slices with no warnings. Daisy ring 8.2 g / 31 min, daisy centre 1.9 g / 9 min, flare
connectors 1.8–2.1 g / 10 min. The engine flags floating islands, not sag, so the half tulip's inner
roof still needs a real print.

Total to 2026-12-31: 14 images (about 8% of a weekly Gemini limit) and 80 Meshy credits. From 2027-01-01 (260 credits and 10 downloads at the start; the plan is in [`docs/flower-ranking-2027-01-01.md`](../docs/flower-ranking-2027-01-01.md)):

| Flower | Images | Credits | Downloads | Credits left |
|---|---|---|---|---|
| Sunflower | 1 | 10 | 1 | 250 |
| Anemone | 1 | 10 | 1 | 240 |
| Dahlia | 1 | 10 | 1 | 230 |
| Peony | 1 | 10 | 2 | 220 |
| Ranunculus | 1 | 10 | 1 | 210 |
| Cosmos | 1 | 10 | 1 | 200 |

## Lessons

| What went wrong | Fix |
|---|---|
| Daisy v1 got a golf-ball centre; v2 was a ribbed sunburst with gaps and a dish rim | Say what the centre is ("low flat floor, flush, no rim or lip") and what the flower is *not* ("not a sunburst or medallion") |
| Tulip v3 came back as a lotus with heart-shaped tips | Count and identity guards: "exactly six petals … not a lotus … single pointed tip, no notch" |
| Daisy petals floated 3.3 mm above the bed and touched it only in a ring | Cut flat at the petal undersides, then fill straight down (height-field) so nothing overhangs |
| The open tulip's base was dished underneath (64 mm² of bed contact); the first stamen pocket became a sealed void | Add a solid 2 mm base disc, cut the pocket from the floor up into the cup, and check the axis profile |
| The half tulip came in as 28 bodies | Keep the largest body; check again after every boolean |
| `trimesh` ray casting needs rtree (not installed) | Use manifold3d `slice`/`project` instead |
| Whole tulip with stamens, twice: 7–8 petals, wide lotus cup, a low lumpy front petal | A tall cup hides its stamens, so the image model opens the cup to show them. Sculpt whole works for parts you see in the same view (daisy centre); for parts inside a cup, sculpt the part alone |
| The stamen plug came out 6.4 mm tall at the planned 9.8 mm width: no room for a socket | The plug height sets the socket. Widen the well (r 6.0), so the 11.6 mm plug is 7.6 mm tall and the plug hides in the cup floor |
| `fill45` with round joins ran for over 20 minutes | Round joins add arc points to the outline every layer; use mitre joins, `simplify(0.02)` and one `batch_boolean` (7 s) |
| `fit_bracts.py` crashed (access violation) in the 45° fill | manifold3d crashes on empty cross-sections; stop the fill once a layer below the part is empty |
| The app's per-face overhang check flagged every Meshy part (200–1400 mm²): steps from the 45° fill, surface noise, and a 0.05 mm stray membrane inside the half tulip | Check layer by layer, as a slicer does (`unsupported` in `pack_app.py`). Slice the fill mid-layer and put each slab under the layer it holds; one layer lower, it stepped every slope past 23° |
| `find -newer` picked up the reference image Antigravity copied into its brain folder | Take the file name Antigravity prints, not the first new `.jpg` |
| The downloaded STL was not in the Downloads folder | `preview_status` lists the browser's downloads with their paths. Downloading the same model again does not use another download: the count on the button went from 10 to 9 for two clicks |
| Meshy merged the sunflower's back petals, leaving gaps down to the floor | `--row=15,2` in `fit_daisy_whole.py` adds a second, lower, turned copy of the sculpted petals. No credits, and it stays in style |
| A sealed 2 mm hollow above the seed disc's socket: the daisy's cone roof starts 0.4 mm above the socket's end | `CAP` in `pack_app.py` starts it at the socket. The daisy centre still has a 0.4 mm skin there (it is in use, so its shape stays) |
| Packed parts kept zero-thickness slivers, and skins that only touch, which an STL welds into open edges | `pack_app.py` simplifies, nudges touching skins 0.004 mm apart, and refuses a part that is not one watertight body |
| A flat flower counted as 1.6 times its real width in the layout, because long triangles on its base fatten the collision capsules | `fitGarden` splits long triangles for meshes made from now on; older ones keep their fit, as saved layouts depend on it |
| The old Meshy tab could not be driven after the session restarted | Open a new tab of your own; it shares the signed-in profile |

## Critique of this process

**What works.** It's cheap: about 0.6% of a weekly limit per image and 10 credits per part. A flower
goes from prompt to fitted part in about an hour. The joint is parametric and shared with the roses,
so the fit is known before printing. Skipping textures keeps Meshy at its cheapest tier and moves
colour to the filament, where we want it.

**What's wrong with it, worst first:**

1. **Two art styles by construction.** Meshy sculpts the petals while OpenSCAD primitives make the
   stamens, centres and bracts, so every flower mixes realistic porcelain with blocky toy parts. Fixed
   by the "one art style" rule above: Meshy makes everything you see. Done for the daisy centre and the
   tulip stamens and the daisy's bracts.
2. **"1 to N parts in one prompt" can't work literally.** Image-to-3D turns one picture into one fused
   mesh; an exploded picture would come back as one lump. N parts means one sculpt cut into N, or N
   anchored jobs.
3. **Meshy guesses the back from one view.** All three meshes had hidden defects (floating petals, a
   dished foot, 28 bodies) that the image and Meshy's preview didn't show. The check script is the gate
   that catches them; it was ad hoc before and is now `fit/check_mesh.py`.
4. **Free-form prompts drift.** Each species took 1 to 3 images to land. Fixed blocks plus species guards
   cut that, and keeping every prompt here stops relearning the same failure words.
5. **The connector shows.** The angled green block is plainly visible under the tulips. The bloom should
   swallow the connector top, and the visible green should look like stem or calyx.
6. **The slicer check comes last.** Overhang problems (the half tulip's inner roof) only show at the
   end. Slice before showing renders.
7. **Fit numbers are tuned by hand per flower** (daisy cut 3.35 mm, half-tulip core r 5.5 × 12.5 mm,
   tulip base disc r 10 mm). That's fine for three flowers. At the fourth, pull them into one fit script
   with a small per-part table.
8. **Costs are hard to see.** The Antigravity image quota only appears as a 429, and Meshy credits only
   on its site. The ledger above is the record.
9. **Licences.** Meshy models are CC BY 4.0 and need the attribution header, as the rose has. Check
   Google's terms for the generated reference images before selling kits.
