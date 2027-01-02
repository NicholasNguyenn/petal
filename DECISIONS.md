# Product decisions

## 2026-11-29 — Local, account-free core

Petal is a bouquet editor with a sentence you tap to change, a digital gift experience, and a checked 3D-print kit planner. Keep vanilla JavaScript/Three.js and Python/OpenSCAD. No paid AI, email, account or payment service is needed. Alternative: connect a hosted model and delivery backend. Reason: the complete local workflow should work without credentials, billing or external accounts. The older course proposal remains historical context.

## 2026-11-29 — Preserve a reviewable baseline

The entire existing web runtime was untracked, alongside unrelated print experiments and notes. Capture the existing app/server/part definitions first, then make feature commits. Keep unrelated files out of the commits. Alternative: mix inherited prototype code and new features in one large commit. Reason: preserve the working prototype and make this pass reversible.

## 2026-11-29 — Paper is separate overlapping sheets

Give the two front paper sheets different diagonal cuts and rounded, lightly curled edges. Low corners tuck into the tied waist; radius follows actual height so a low cut does not flare into a pointed wing. Keep smooth normals and a few broad gathers. Alternative: distort one circular sleeve. Reason: a common rim still reads as a cone or bowl, regardless of smoothness. This only changes the digital gift presentation; print parts and flower arrangements stay intact.

## 2026-11-29 — Preserve designs locally and as files

Autosave each validated bouquet on this device; reloads restore it, while an explicit preset URL starts that preset. Export returns use the exact tab draft. Provide versioned JSON Save/Open for moving designs between devices without an account. Validate imports with the same flower bounds as gifts, including duplicate IDs and file size. Alternative: anonymous cloud storage. Reason: avoid accounts, costs and accidental loss while keeping designs portable.

## 2026-11-29 — Curated crowns and compact tools

Put presets, arrangement options and file actions inside a keyboard-accessible disclosure, keeping Export prominent. Pink-rose presets open as rounded crowns; the arrangement toggles preserve the older comparisons. Alternative: show every prototype control in the main header. Reason: the old row overwhelmed small screens, and the settled rose crowns are the most useful default for these presets.

## 2026-11-29 — Keep runtime dependencies local

Retain Three.js 0.160.0, the version already used, and include only its needed modules with the MIT license. Use pinned esbuild 0.25.12 only to package gifts; no framework or runtime account is introduced. Alternative: keep CDN-only scripts or migrate frameworks. Reason: offline gifts and the local editor must not depend on a live CDN. Optional web fonts have system fallbacks.


## 2026-11-29 — Standalone digital delivery

Provide a single HTML gift containing the renderer, CSS, encoded bouquet/message and already-arranged positions. Recipients need no account, server, network or arrangement worker. Hosted links remain available, while localhost links are explicitly labeled local previews. Alternative: email API, paid hosting, or pretending localhost links can be sent. Reason: a real downloadable gift completes the local workflow and keeps personal content on the device. Some mail/browser attachment restrictions remain outside Petal; test direct file opening manually where the automated browser blocks file URLs.

## 2026-11-29 — Honest print preparation

Use actual checked STL bounds, keep fit tests and vase settings separate, and reject fractional quantities or oversized parts. Save a readable printable HTML plate guide; keep the numeric plan in the ZIP. Alternative: fake instant dimensions or provide only raw JSON. Reason: users need a guide they can read, but a plate estimate must not be confused with slicing, G-code or a physical fit guarantee. OpenSCAD availability and failures are surfaced with a retry path.

## 2026-11-29 — Fit the whole receiving bouquet

Include the longer paper sleeve in the digital presentation height budget by reducing the bloom-only height limit from 238 to 208 units. Wide rose crowns keep their width-based scale. Alternative: keep the old bloom cap after adding 30 units below it. Reason: tall mixed bouquets could otherwise clip at the top of the receiving view.

## 2026-11-29 — Keep the physical verification boundary explicit

A downloaded test kit was checked end to end: 18 unique parts, 35 printed pieces and a matching 3-plate automatic-color plan (7 plates with single spools). Mesh checks, slicing estimates and physical print calibration remain different claims. Capture the existing geometry regressions with the project; leave unrelated print experiments and personal notes untouched.


## 2026-11-29 — Arrange both stem modes off the UI thread

Run the regular pegged arrangement in a worker as well as the loose simulation. Seed the same model cache from the result, so the preview, kit and collision report keep using one arrangement. Cache by both mode and flower data. Alternative: leave large regular bouquets blocking the browser. Reason: users must be able to change a preset or recover while expensive geometry is calculated; a timeout/retry path bounds each preview attempt.


## 2026-11-29 — Verify the generated artifact, not just the template

Use replacement callbacks when inserting bundled scripts into HTML. A real downloaded gift exposed that literal dollar replacement tokens inside Three.js could otherwise reinsert the original network script tag. Add both a small regression for those tokens and a full generated-HTML syntax/resource check using the real renderer. Alternative: rely on the tiny template fixture alone. Reason: the final standalone file is the delivery contract.


## 2026-11-29 — Actual plate preview and physical calibration

- Show one selected 3D plate with a horizontally scrollable preview strip, previous/next and keyboard navigation. Render the checked cached STL meshes in the packer's exact XY placement and exported support-free orientation; do not rotate upright stems onto their sides just to look flat. The alternative would depict a different, potentially unsupported print. A labeled 256 mm model appears immediately before measurement/printer selection; measurements can replace it with a reference plan, but downloads still require a chosen printer and a valid fit. A footprint fallback handles unavailable WebGL. Save view exports the selected plate image.
- Reuse the existing three-hole keyed-joint coupon. Choosing hole 3, 4 or 5 sets the 0.3/0.4/0.5 mm crush ribs on production sockets, consistently for measurement, preview and ZIP export. Coupon holes themselves stay fixed. Keep a separate explicit hand-test record; never infer physical validation from mesh checks. Reset that record when printer, filament or print settings change. Do not scale the whole kit to fix a joint.
- Offer a small checked calibration ZIP before the full kit: coupon, peg, short stem and, when present, a 12 mm sleeve using the actual vase's top radius, wall and flute geometry. The sleeve uses zero bottom/top layers in spiral mode. Record its measured inner diameter and compare it to the designed opening; dimensional errors are corrected with the user's slicer and a repeat test. A sleeve cannot establish full-vase balance, lean or tip resistance. Those still need a few real assembled stems and dry ballast as appropriate.
- Fit digital wrapping around a conservative radial envelope of the actual gathered bouquet triangles, including leaf interiors through their height spans, with smooth broad transitions and 3 scene units of clearance for sway. Keep the loose asymmetric overlaps. Lower the paper shoulders below the lowest head mount. Synchronize the paper and flowers' reveal transform so their calibrated relation holds during the jet and elastic landing; the alternative was separately timed scaling that could drive stems through the paper. This only changes the recipient presentation, never the printable flower geometry or bouquet poses.

- Full 30-flower verification exposed graphics pressure from cloning every printed copy while generating all plate thumbnails. Share each checked mesh’s vertex buffers across copies and use object transforms for XY packing instead. Create the viewer only when print preparation is open. Handle an interrupted graphics context by showing measured footprints; retain the plan and downloads. The alternative left an empty canvas after a graphics interruption. The full 19-pink-rose plate and all 11 reference thumbnails were rechecked after the fix.

- Release GPU buffers when leaving each plate, including after thumbnail rendering. Three.js keeps the CPU geometry reusable after disposal; only the current plate needs live graphics buffers. This bounds the thumbnail cache’s graphics memory by a single plate instead of the whole bouquet kit.


## 2026-11-30 — Keep the new carousel and finish its delivery checks

Keep Claude's market-stall export design and spring carousel as the current presentation; this supersedes the initial thumbnail-strip design above. The centre plate and its visible neighbours share checked geometry. Prune off-screen groups during pointer movement as well as during spring animation, so a long uninterrupted drag does not keep every crossed plate on the GPU until release. Preserve the existing fit settings, actual STL orientation, reference model and footprint recovery.

Save view captures only the selected plate, builds that plate before capture if navigation is still moving, and downloads through a temporary Blob URL. Restore the moving view immediately after capture. The alternative data-URL path had failed to produce a native download in the local browser during earlier checks. The saved PNG was inspected for the intended rose plate, centering and absence of neighbouring plates.


## 2026-11-30 — Reveal one decision at a time

- Keep the existing stall styling and 3D carousel. Print preparation now moves through Printer → Colors → Plates → Files. Only the active section is shown, with editable summaries for prior choices. Counts and fit warnings appear at plate review, not on entry. Standard printer dimensions stay under Adjust dimensions; a custom printer opens them. Color swatches use compact chips; filament advice stays optional.
- Retain background measurement so choosing a printer and colors never waits for OpenSCAD. Plate review shows the real loading/error/fit state and cannot advance to downloads while parts are unmeasured or blocked. The checked-kit download keeps its existing server validation.
- The last stage recommends the small calibration kit and supports leaving and returning. Results live under Already printed the test?; proceeding without a fit test is an explicit secondary choice. Changing the printer, dimensions, colors or fit settings resets that choice. No physical fit is inferred or certified by completing the UI.
- Scope saved journey progress to a hash of the actual kit rows. Use URL step state and browser history for Back/Forward, and local storage to resume the same bouquet. A returning user can reuse a valid saved setup and jump to plate review. Alternative: a mandatory wizard on every visit, or one global progress flag incorrectly reused for a different bouquet.
- Digital cards move through optional Note → Wrapping → Preview. Downloading the portable gift is the main final action; links and delivery details remain under More sharing options. Flush the draft before step changes, route changes and pagehide in addition to debounced typing saves. Fast edit/Next/reload testing caught why a debounce alone was insufficient.
- The builder leads with the bouquet and three suggested changes. Keep selected-flower actions contextual, including removal: clicking a bloom brings a paper tag onto the stage holding that flower's suggestions and the request box, tied to the bloom by the string through the tag's eyelet; letting go returns the request box to Fine tune a flower. The camera does not reframe for the tag. On wide screens the tag moves to the stage's right as a specimen plate: the flower's printed pieces (garden.js printed() units, named like the parts list) shown as an upright exploded view on cream paper (the flower stood on its own stem, each piece pushed out along its own axis so bends keep their angle), the whole assembly slowly turning, numbered from the top with hairline leaders to serif labels; clicking a piece or label highlights it and names it. It renders on its own small canvas and renderer, and the bouquet slides left while it is open. Phones keep the compact tag without the plate. The tag edits the flower with direct controls instead of suggestion chips: colour swatches (the bouquet's colours first), arrow steppers for bloom size (10 mm steps, 40-110 mm) and petal width (25% steps; tulips stop at 100%) that go through the request reader's rules, a bloom-stage choice, and remove; the text box stays for anything else. Solved layouts are cached by flower shape without colour, so recolouring never re-settles. Place the printed inventory and technical checks under optional details. The header holds one toolbar row: Tools, Ready-made and Replay build, so the stage stays clear for the bouquet. A small zoom control (in, out, fit) sits in the stage's bottom-right corner (top-right below the awning on phones); its steps move the camera like the wheel, within the same limits. The sheet starts below the awning's 44 px scallops in every mode. The Ready-made button (small down arrow) opens pictures of five bouquets that load without settling (rose crowns from dome-presets.js, mixed bouquets from layouts solved ahead by app/solve-ready-made.mjs); the pictures render once in idle time and stay cached on the device. Replay build is an icon button beside it. Camera views, Compare earlier and the bouquet file actions share the Tools box. The typing help sits under the request box it explains. The Arrangement step offers the vase's body shape (baluster, pear, urn, straight; app/vase-shapes.js), glaze (GLAZES) and ribbed or smooth sides while the flowers stand in a vase; unset keeps the designed vase (a slate, smooth baluster for crowns, a cream, ribbed straight bottle for mixed bouquets). Shapes redraw only the body below the neck and only outward, keeping height, neck and lip, walls within 45° and at most 48 points, so solved layouts hold without re-settling; the choice reaches the printed vase row and is saved with the bouquet. The vase height is a separate choice, Tall or Short: Tall stands a rose set (12, 18, 24 or 30) as its rounded crown in the 245 mm vase; Short gathers the stems naturally in the 105 mm bottle, like the mixed bouquets. It is the same switch as Bouquet shape, which now only shows for a loose bouquet. The rose ready-mades are solved in the short vase ahead of time (solve-ready-made.mjs; 30 roses take about 90 s live), and any bouquet whose flower shapes match a stored layout reuses it, whatever its ids and colours. Ready-made picks play the build animation. Keep the preview retry button outside those details so an error recovery action is never hidden.
- Use brief transitions with reduced-motion support, labelled progress navigation, heading focus and field-specific validation. No timed tutorials, forced waits or new framework.


## 2026-11-30 — Guide bouquet creation before delivery

Introduce Flowers → Colors → Arrangement as three active sections with a live preview. Use visible quantity controls, three coordinated palettes and optional colors by flower type; keep the existing request editor and individual bloom actions inside Fine tune a flower. Move Share or print to the final stage. Earlier choices stay editable and existing autosave, undo, workers and export data remain the source of truth. Alternative: add a timed tour over all existing controls. Reason: progressive choices reduce the initial burden without removing precise editing.

Color changes preserve flower IDs and geometry. Quantity changes retain existing flowers and add/remove only the requested species. Rounded crowns remain limited to the verified 12/18/24/30-rose geometry; choosing that arrangement explicitly can normalize eligible rose geometry while retaining IDs and colors. Mixed bouquets offer loose or pegged arrangements. Alternative: pretend an arbitrary mixed set supports the calibrated crown. Reason: keep the working crown and printable model consistent.

Resume the current step for restored drafts, expose completed steps through labeled navigation and editable summaries, and support browser history. Explicit new presets begin with Flowers. Invalid quantities and empty bouquets cannot advance; preview failures retain their visible retry action. No new service, framework or animation tutorial is introduced.


## 2026-11-30 — Pick flowers from a visual stall

Replace the quantity list with illustrated bunches in stall buckets. The entire bunch is a labeled button that adds one flower; counters, removal and exact number entry remain underneath. Use lightweight local SVG illustrations rather than extra WebGL scenes or image services. Brief curved flight provides immediate pick feedback while the existing worker resolves the real bouquet. Only the newly picked stems play a shorter printed-piece arrival; existing flowers are not rebuilt theatrically on every click. Keep the lower framework seated and animate only pieces above the vessel rim. Exact solved poses, print geometry, export and undo remain unchanged. Reduced motion skips both flight and assembly. Alternative: replay the whole bouquet after each click, which makes individual picking feel indirect and slow.


## 2026-11-30 — Real flower renders and whole-stem picking

Replace the botanical illustrations with transparent renders made by the same buildFlower function, materials, modular stem and bucket used in the bouquet. Reuse the existing renderer for short offscreen captures and cache the results; do not allocate five additional WebGL contexts. The stall shows representative open flowers, while a pick renders the actual newly added flower, including its size/stage/color.

Lift and fly a transparent render of that complete stem immediately while the arrangement worker runs. Once its solved pose is available, capture the exact flower from the live camera and finish at its precise screen bounds before revealing the live object. Use the vessel as a depth-only mask in that final capture so the seated lower stem cannot draw over the pot. This replaces the piece-by-piece pick animation; explicit Replay build stays available. Cancel/reveal transfers before snapshots, rebuilds and undo; clean up failed or removed picks and honor reduced motion. Alternative: move a separate stylized icon or leave the real flower visible during flight, which creates a duplicate and an obvious visual handoff.


## 2026-11-30 — Make the flower design readable before picking

Use one large bloom with a camera looking into its petals for each stall tile, instead of three tiny heads above long bare stems. Give lavender the same tile area. Keep the separate full-stem render and transfer unchanged. Alternative: enlarge the entire bunch, which still spends most of the picture on stems. Only catalogue presentation changes; flower geometry and saved bouquets stay intact.


## 2026-11-30 — Redesign the flowers, including the printed recipes

Preserve the newer tulip work from Claude: two overlapping three-petal rings, a deeper cup and an internal support core. Keep tapered tips because a broadly rounded tip folds over when curled. Retain the approved width cap. For half-open and closed tulips above 45 mm, gradually ease curl/cupping through 60 mm and support the roots with an internal shoulder; this removes the previous 110 mm bud support warning without changing the normal open flower. Both geometry and collision shapes use the same size-aware recipe.

Daisies use alternating long/short rounded rays, a short inner cushion in the double form, and a gentle lengthwise rise. Fill the curved rays down to the bed instead of floating a shallow shell. Add that same surface to OpenSCAD, the preview mesh and the collision sampler. Raise the golden center to 8.5 mm; match its printed seed rings in the preview. Support the nubs from the foot and slope the keyed socket ceiling to a small 1.6 mm bridge, retaining at least 1.2 mm of material above it. Alternative: merely change the camera or add unsupported decorative petals.

Lavender uses nine tapered whorls of three flat, beveled florets plus a tip. Space and turn the florets slightly so they read as clusters rather than beads or a solid bar. Mirror the compact profile constants in OpenSCAD, and test their equality plus the collision envelope around every sampled floret on curved stems. Keep the flat print and its existing joint. Loose lavender can clock its flowered face toward the front; this is part of the solved pose used for both drawing and contacts, not a preview-only rotation.

Cache the new preview geometry and rebuild the portable gift renderer/worker. Saved designs use the new recipes on reopening; existing standalone gifts and previously exported STLs retain their earlier embedded geometry and need re-exporting for the new look.


## 2026-11-30 — Retire the pegged builder option

The builder now always uses loose stems. Offer In a vase and Loose bouquet as presentation choices; the latter hides the vessel and omits it from the print inventory. Keep Natural/Rounded crown under optional Bouquet shape, so changing the vessel does not change the user's crown. Use the existing settled layout as a gathering guide for the vessel-free bouquet, keeping its stem geometry and contact checks. Alternative: retain Pegged stand as an advanced option. The user rejected that arrangement because of its collision problems.

Migrate saved/imported builder designs to loose stems while preserving flower IDs, colors, dimensions and shape settings. Save the vase/bouquet choice with the existing versioned file and undo history. Route stale pegged or holder-containing print sessions back to the migrated builder before preparing new files. Keep legacy geometry/recipient support internally for already-delivered gifts and existing regression tests; it is not a selectable current builder mode. Joint calibration remains necessary for the modular stem connections.

Both presentations share the verified loose arrangement engine. A vase is optional hardware; this change does not claim to eliminate all flower contacts or certify physical stability. Digital card wrapping remains a later choice in the card flow.

A real saved 31-flower mixed bouquet hit the existing 60-second preview timeout after migrating to the loose-only builder. Allow up to 120 seconds for more than 20 flowers; keep smaller previews at 60 seconds and preserve cancellation/retry. This changes the time allowance, not contact tolerances or flower geometry.


### 2026-11-30 — Hand-tied loose bouquets and clean loading

Loose bouquet now includes the existing softly folded kraft paper and ribbon. Gather rigid stems through a compact 8.5 mm grid with a spiral grip, keeping flower mounts in the existing crown. Reframe the entire stem and its connectors rather than stretching preview vertices; lengths and printable pieces stay identical. Keep a separate cached arrangement for the vase so switching presentation is reversible. Recompute and report actual capsule contacts; gathering is not a physical fit certification, and contacts can remain.

Fit paper around the actual indexed mesh triangles with a conservative clearance envelope. Include paper in the depth mask used when a picked flower lands. Dispose replaced paper geometry/materials, preserve hand-tied poses in gift files, and skip their second presentation-only pinch in the receiving scene. Use real paper/ribbon for physical finishing rather than generating paper STLs. Hide the legacy bucket from initial construction and show a vessel only with a ready bouquet.


### 2026-11-30 — Paper is a digital card presentation

User correction: keep the builder and print preparation focused on printable flowers and the optional vase. Loose bouquet retains tightly gathered rigid stems, but has no paper or ribbon in its preview or print instructions. Choose Kraft, Cream or Newspaper only inside digital-card export; the receiving card keeps its fitted paper. Keep the clean loading screen and saved flower counts. This supersedes the builder-wrap decision above.

## Stage background: a greenhouse
The 3D stage stands in a greenhouse instead of the evening market stall: bright sage glazing with soft white bars and out-of-focus plants behind the glass, painted on the same ring-shaped wall; a moss-stone floor lit brightest under the bouquet whose edge matches the sill; a high daylight key with a sky fill for a short, soft shadow; a lighter contact shadow. The clip-art bucket wall, the hard floor edge and the all-green palette read as unpolished; a bright, quiet backdrop lets the bouquet carry the colour. Stage overlay text turned dark to suit. Exported pictures still leave the scenery out.

## 2026-12-02 — Visual polish pass
- Header menus: Tools and Ready-made open one at a time; Escape closes an open menu (focus back on its button) before it lets go of a selected flower; a press outside closes them.
- Builder steps are numbered (1 Flowers · 2 Colors · 3 Arrangement) and any step opens once there are flowers; only an empty bouquet locks the later two. Locked-looking tabs that silently did nothing read as broken.
- Every step ends with the same footer pinned to the sheet's foot: Back, Undo as a small icon, then Next or Share or print. Folding sections (Rose sets, Choose colors by flower, Fine tune a flower, Printed parts & checks) show a turning arrow.
- Colors step shows the bouquet's current colours as a card (dots and names) above the palettes. Vase rows are labelled with their current value (Height · Tall, Shape · Baluster, Glaze · Slate, Sides · Smooth); shape buttons draw that shape's real outline from the vase it would make.
- One spelling, "Color", throughout the builder. Small print raised from 12 px to 13 px (11 px to 12 px for thumbnail captions); "Drag to turn" fades after the first touch of the stage, or nine seconds, and stays gone on this device.
- The awning is cream and sage, the greenhouse's colours (pink stays an accent), and shallower on phones (30 px).
- Stage: a haze that starts past the bouquet's far side and follows the zoom softens the floor's back edge into the glazing; the vase is matte printed PLA with faint layer rings instead of glossy porcelain; the selected flower glows faintly as well as having the string's tie.
- Phones: the stage stays in view (sticky) while the steps scroll, short stages frame the bouquet to fill the space between awning and foot, and the zoom buttons are a small row in the bottom corner.
- The specimen plate is taller with more room for labels (canvas 44 %, labels from 46 %), and stem lengths are whole millimetres.
- The share page uses the greenhouse (glass, soft bars, a floor pool under the picture) and the sage awning instead of the old dark-green stall.


## 2026-12-02 — Prettier tulips and lavender; ranunculus, anemone and cosmos

The user found the tulip and lavender ugly and asked for more flowers, prioritising detail and looks. Every change still prints without supports; each was checked through `serve.build_piece` (real OpenSCAD meshes), not only the preview.

**Petal outline.** Four optional petal numbers, shared by the preview, collision shapes and `scad/parts.scad` `petal_pt`, and sent by `serve.py` only when a recipe sets one (existing parts keep their cache keys): `root` keeps a fraction of the width at the base, `point` blends the rounded outline into the pointed one, `trunc` cuts the outline's end into a broad blunt tip, `notch` sets back the tip between three teeth. A broad root lies flat: its cup grows in over the first 30% of the length, because a cupped broad root lifts its end face off the bed into an overhang. `curl` may now reach 0.5.

**Tulip.** Two rings of three tepals on broad roots, rising from 50–66° and curling in (0.24–0.4) into a goblet that closes from open to bud; inner tepals are narrower and cupped deeper so they nest inside the outer ones instead of poking through. Both rings stand on the bed. The support core shrank to a rounded hub shoulder, removing the pink collar that showed under the bloom. This replaces the size-based curl easing for large closed cups. Overhang at 45 mm: 2.4 / 2.8 / 2.9 mm² (open / half / bud; previously 3.0 / 6.3 / 8.3); the worst of 12 checked cases up to 110 mm is 7.2 mm².

**Lavender.** Eleven whorls of five domed florets (an ellipsoid cap centred 0.6 mm below the bed, steep at its edge, 4 mm at its peak) fanned up and outward, spaced apart low on the spike and crowding toward a two-floret tip. The old florets leaned inward and read as beads. Still one flat piece with the same joint; the collision capsules already enclose each floret's footprint. 165/0, 240/20 and 300/0 mm spikes: closed, one body, 0 mm² overhang.

**New flowers.** Ranunculus (concentric rings of small cupped petals on a sepal star), anemone (two rings of three broad bed-backed petals around an ink-coloured dome with a stamen ring) and cosmos (eight wedge petals with toothed tips around a small gold center). Centers are now sized pieces (`centerSize`: diameter, height, stamen ring) with the daisy's unchanged; a center must fit the petal layer's flat middle and stay 8.5 mm tall to cover the peg. Added the `ink` colour, palette entries and builder choices. Anemone and cosmos heads print with 0 mm² overhang and their centers with 4.1 mm², the same as the daisy's.

**Ranunculus prints after a retune.** The first recipe failed at the bud and the large open sizes (up to 107 mm²). Any petal curl, or a partly pointed tip, folds the broad outer tips into overhang, and outer petals wider than about 14 mm at a 50° tilt add more. The ranunculus now has no curl in any form (maxCurl 0), fully rounded tips, cups of 0.3–0.5 and outer petals 14 mm wide; its layered look comes from the rings' rising tilt. All 18 checked cases (three stages × 50/110 mm × three forms) are closed, one body and 2.1–3.3 mm². Ranunculus heads are now part of `test_bouquet.test_floral_redesign` with daisy, tulip, anemone and cosmos.

`app/studio.html` is a dev-only page for close-up renders of single flowers from the real recipes (`?f=tulip:open,lavender&cols=2&el=10&az=0`).

## 2026-12-02 — Faster collision checks when adding or removing flowers

Every change to the flowers re-settles the whole bouquet in a worker. Settle time was mostly the capsule contact test (`settle.js contact`), the seed layout's `overlap()` and rebuilding stem bodies that hadn't moved. The speedups below change no result: the settled layouts, fillers and reported contacts hash identically before and after for 8, 13 and 20 mixed flowers and the 12-rose dome. The seed layout and every `overlap()` value, near misses included, also match the HEAD geometry exactly.

- **Nested bounding balls in `contact`.** Runs of 4 groups (32 shapes) get a ball above the 8-shape groups. Within a passing group pair, only shapes that reach the other group's ball are paired. Pairs are still visited in the original order, so equally deep contacts resolve the same way.
- **No temporary arrays in the closest-point math.** `segParams` returns the segment parameters with the same arithmetic as `closestPoints`. A squared distance rules out pairs that can't beat the deepest contact before the square root.
- **Bodies are cached per stem.** `world()` keeps the last body for each stem and rebuilds it only when a field that `placement()` or `bodyOf()` reads has changed.
- **Early exits where only the deepest contact or the cheapest option matters.** These are filler path search (`deepest`) and `chooseLengths`. The clash only grows, so the search stops once a candidate can't win.
- **Runs of 8 shapes in `overlap()`.** Each run gets a ball holding its shapes' reach, so far-apart runs skip their 64 pair tests. Exactly the same pairs are compared as before.
- **The settle worker is reused between changes** (`main.js idleWorker`), instead of starting cold each time. It keeps its compiled code and the head shapes it has built. A worker that is still settling is stopped as before.

Node timings, before → after: 8 flowers 2.7 → 1.4 s, 13 flowers 7.0 → 3.4–4.5 s, 20 flowers 28 → 12–13.5 s, 12-rose dome 25 → 12.5–13 s. The 20-flower seed layout went from 4.9 to 0.7 s. The in-app browser runs the same code about 1.5× slower.

`settle()` also no longer runs `arrangementSeed`'s collision search, which never affected it. It only reads each flower's ring and peg direction, and those now come from `seedPegs()`, with identical hashes. That saves 0.1–0.9 s per settle.

**Edits settle warm, from the layout on screen** (`settle(flowers, { previous })`; main.js sends `shownLayout` with each change):

- **Flowers that were there** start where they settled. They keep their height and the way they face (`hold`): re-aimed at the edited crown's cap, every head would swing into its neighbours.
- **New flowers** start at the least-touching of 72 spots (24 directions × 3 distances from the middle).
- **Old fillers** settle along with the flowers, and only fillers that still touch something are refitted.
- **Passes:** 60 instead of 200, then relaxing continues until no reportable contact is left.
- **Fallback:** an edit that hasn't nearly cleared by pass 20 (over 1 mm of contact) has jammed and settles from scratch at once. So does one with over 0.1 mm left after cleanup.
- **Packed rose domes and the rounded crown** always settle from scratch.

Fourteen single edits of the 13-flower opening bouquet, warm vs full:

| Edit | Warm | Full |
|---|---|---|
| Removal | 0.4–0.7 s | 2.6–3.8 s |
| Add a 40–55 mm flower or a lavender | 0.9–1.4 s | 3.8–5.7 s |
| Add a 65 mm head (daisy, cosmos, anemone) or two roses | Falls back; 0.3–1.4 s slower than full | — |

That is 28 s in total versus 55.5 s, with at most 0.08 mm of contact left. Tried and dropped: outward lean on every stem (no fewer jams, and the bouquet widened over a chain of edits), and more frequent length choices (no consistent gain).

**Known limits.** A warm layout depends on the order of edits, so the same flowers reached another way can be arranged differently. Gift links now carry the arrangement (see below), so recipients see the sender's.

## 2026-12-02 — Gift links carry the arrangement and can be shared

- **The sender's arrangement travels with the link.** A loose vase bouquet's link (`receive.html#g1z…`) used to be re-settled from scratch on opening, so with warm starts the recipient could see a different arrangement than the sender. Now `export.js` adds the sender's arrangement: `settle.js packLayout`, each stem's pose in six rounded numbers, plus three for a turned head. `receive.js` rebuilds it with `unpackLayout`/`poseStem` instead of starting the settle worker, which also makes the card open faster. Heads land within 0.002 mm of the sender's, and a 6-flower link grows from 562 to 683 characters.
- **Link contents are untrusted.** `normalizeGift` checks every pose: the count, ranges, printable connector turns and filler kinds. A bad one is dropped, and that card arranges itself as before. The rounded crown and pegged bouquets arrange the same everywhere and carry no poses; a hand-tied one goes as its flowers.
- **Sharing.** A link opens wherever Petal's pages are served. A localhost server's links only open on the computer running it, which is why the export page labels them "local preview" and offers the self-contained gift file instead. `app/gift-home.js GIFT_HOME` sets the public address that links point at (for example a GitHub Pages site); the receive page is static, so any static host works. Where the browser has a share sheet and the link is public, a "Share gift link" button hands it to a messaging app.
## 2026-12-03 — Stems move when the bouquet changes

The design review (`.impeccable/critique/2026-12-03T05-38-41Z__app-index-html.md`) found that vase bouquets jumped: `garden.js` only grew, bent and turned flowers in the pegged dome, so after "Letting the stems settle" every loose stem was rebuilt in place.

- **Glide.** A changed stem is rebuilt at its new pose, then drawn from where the old one stood and eased home over 0.55 s (ease-out). The motion is a turn that lays the old stem's line onto the new one, pivoting on the head while the head slides across, so a stem inside the vase stays inside it. Poses are in the root's frame and stem groups sit at the identity, so a glide is that group's transform easing back to the identity. Interrupting it starts the next glide from where the stem is on screen.
- **In and out.** A stem added without a flight from its tile (undo, a typed change) is lowered 150 mm into the vase along its own line while its head opens from 60%. A removed stem lets go, rises 120 mm and fades over 0.42 s. Fillers glide when they stay within 90 mm of their old spot. More than 8 stems arriving or leaving at once (a new ready-made) simply appear.
- **Kept as before.** The pegged dome's assembly, the tile-to-vase flight and the non-guided replay are unchanged; reduced motion and hidden pages swap outright.
- **Loader.** In the builder the settling loader is a paper tag in the stage's lower left, so the bouquet stays in view while it settles.
- **Checked** by stepping the render loop by hand at 50 ms a frame: after removing a rose, the picture's difference from the final frame falls 28 → 22 → 16 → 7 → 1 → 0 over about 12 frames instead of in one.

## 2026-12-03 — A changed vase keeps its look, a fuller stall, and a signed gift

The other four fixes from the same design review.

- **Vase look survives a forced change.** A rounded crown needs a rose set of 12, 18, 24 or 30. When an edit breaks that, the tall vase used to fall back to the default short vase, and its shape and glaze were lost. Now the short vase keeps the shape, glaze and ribbing the tall one had. A note on the stage says why it changed, and its Undo button reverts the edit. The note hides 9 s after the stems finish settling, not after the click, so it can't vanish mid-settle.
- **Fuller stall.** Behind the greenhouse bars there's now a blurred row of zinc buckets full of blooms. It's repeated across the wrap so there's no seam. The haze starts later (360 to 1500 mm, was 220 to 1000), and the default framing is tighter (+450, was +520), so the bouquet fills more of the stage. After 9 s untouched on the front view, a vase bouquet turns slowly. Any pointer, wheel, zoom, selection or edit stops it.
- **Real reveal in the share preview.** On the Wrapping and Preview steps, the drawn mock-up is replaced by a frame of the actual gift page (`receive.html?preview=1&embed=1`). It plays the gift link with the chosen paper and reloads 250 ms after the paper or note changes. Embed mode hides the gift page's header and "Make one back".
- **Signed gift page.** The night reveal stays. The header gets Petal's marigold hang tag in Permanent Marker, which links back to the builder. "Edit card" gets a chevron, replacing the bare arrow. The note heading reads "For Name" in sentence case (it was uppercase tracking). The action buttons are 15 px, up from small caps. A 44 px "Make one back" button under them starts a bouquet in reply. A portable gift file drops both links, since it has no builder to go back to. With reduced motion, the envelope opens straight to the bouquet.
- **Checked** in the browser. A slate baluster stayed slate baluster after a rose set broke, and Undo restored it. The share preview showed the real reveal and reloaded when switched to newspaper. The gift page showed the tag, the chevron and "Make one back" after opening. All 26 JS test files and the Python tests pass on the rebuilt gift runtime.

## 2026-12-03 — Labels, keys, drag to add, a help card and a memory cap

These clear the to-do items in `TODO.md` that didn't need a printer or a decision from Nicholas.

- **Visible names.** "Ready-made" and "Replay" show as text next to their icons, and the replay label reads "Skip" while a build plays. Under 520 px the icons stand alone again, and the names stay as accessible labels, so the top bar doesn't wrap.
- **Keys.** Ctrl+Z (⌘Z on Mac) undoes everywhere except a text box, which keeps its own undo. Delete or Backspace removes the chosen flower. The arrow keys turn the bouquet 15° (`garden.turn`). + and − zoom like the buttons, and ? opens the help card. The arrows, Delete and +/− only act when focus isn't on something that already uses those keys.
- **Drag to add.** Dragging a bunch from its bucket onto the stage adds one flower, the same as a click. A dashed marigold outline shows where it lands. It's mouse and pen only, because on touch the buckets have to scroll the sheet; a tap still adds. Dragging a flower out to remove it was left out. Delete and the card's Remove button cover that.
- **Help card.** A paper card on the stage (at the sheet's foot on phones) says how to add, change and look around, and lists the keys. It isn't modal. It opens on a first visit in place of the one-line "Drag to turn" hint, and closing it counts as seeing that hint. Tools › Help and keys or ? opens it again, and Esc closes it.
- **Flower card.** Petal width and bloom stage fold under one line that shows their current values ("Open, 100% petals"). The fold stays open for every flower once opened. The plate keeps the printed kit's names so they match the parts list. Clicking a piece adds a plain sentence, for example "Sepal star: the green star that cups the bloom from below".
- **Phones.** The vase note sits under the awning on phones, so the vase it's describing stays in view. The stage was already pinned while the steps scroll.
- **Gift page.** One line under "Make one back" says what Petal is. Embed mode hides it.
- **OpenSCAD memory.** Each render is capped at 2 GB (`PETAL_OPENSCAD_MEMORY_MB`): a job object on Windows, RLIMIT_AS on other systems. A render that hits the cap fails with "ran out of memory" rather than slowing the machine. If the cap can't be set, the render still runs, without one. `test_openscad_memory_cap` checks that a child over the cap fails and one under it runs.
- **Already true.** The collision check already covered stems passing through other heads, since every flower's body includes its stem capsules. And the share page's two detector findings were already recorded as intentional in `.impeccable/config.json`. `PLAN.md` now says so.
- **Checked** in the browser at 1280 × 800 and 375 × 812, using your saved bouquet:
  - the help card on a first visit, and Esc closing it;
  - the arrows turning, + zooming and Ctrl+Z undoing;
  - Delete removing a rose;
  - dragging a daisy adding exactly one;
  - the folded flower card and plain piece text;
  - the gift line, reduced motion and "For Ana".

  Your draft, the card draft and the hint setting were put back afterwards.

## 2026-12-03 — Stems give way when the pointer touches them, and heads bump

- **What it does.** Moving the mouse across a flower nudges it. The stem is carried a short way along with the pointer, bumps the heads beside it, then wobbles back upright. A bumped neighbour starts swaying too, so a push passes along the bunch. Leaves in the filler move and bump the same way.
- **Only a real touch.** The first version reacted within about a head's width of a stem, so flowers moved while the mouse was still well clear of them. Now the pointer's path since the last frame is hit-tested against the flowers' own shapes, about every 10 px and at most 5 times a frame. The vase counts as in front of the stems it hides. A pointer resting on a flower doesn't push it: a lean-away on hover would make a petal edge under a still pointer flicker in and out of touch.
- **How it moves** (`app/sway.js`, driven by `garden.js` each frame). Each stem turns stiffly about its foot in the vase, so nothing bends or comes apart. The turn is a small rotation on a damped spring (about 1.2 to 1.9 swings a second, longer stems slower), capped at 0.08 rad (about 4.6°). A touch near the top pushes harder than one low on the stem. Neighbours have slightly different springs, so they don't move in step.
- **Bumps.** The printed parts' capsule model in `model.js` is too detailed to check 60 times a second, so live bumps use one ball per crown (a head, or a filler's leaves), fitted round the crown's own points. Two crowns may never come closer than they stood at rest, or than their balls touching if they stood further apart. An overlap is split between the two stems, each turned just enough to move its crown half the way out, and a closing speed bounces back softly (restitution 0.2). Three passes a frame let a push travel through a cluster. Only stems within 160 mm of a swaying one are checked, and each crown is measured once, the first time it's needed.
- **Limits.** A ball is rough for flat flowers, so a daisy stops a little short of a neighbour's petals above or below it. Lavender and baby's breath have no ball and don't bump, and stems below the heads don't collide.
- **When it's off.** It's off for touch (a swipe there scrolls or turns), while dragging the view, during an assembly or a stem's glide, on hidden pages and with reduced motion. A head that is growing, reshaping or turned to face you stays out of the bumps. Stems are set back upright before an assembly replays and before the share picture is taken. Hovering doesn't wake the idle turn.
- **Checked.**
  - `app/sway.test.mjs` covers four cases:
    - Two heads touching at rest never get closer while one swings into the other (the closest they come stays above 49.5 mm of the 50 mm they stood).
    - The bumped one wakes and moves.
    - Heads standing apart close only until their balls touch.
    - A swing away doesn't bump, but the spring's swing back does. A head 200 mm off is never touched. A carried stem stays within SWAY_MAX, and both stems settle upright.
  - In headless Chromium on the GPU, with a real mouse over a 30-rose ready-made at 1280 × 800:
    - A sweep about 30 px above the top roses changes nothing.
    - A sweep through the heads moves the bunch and settles back to rest within 4 s, with no page errors.
    - With the bumps on, the frame rate held at 61 to 62 fps across two sweeps. A CPU profile puts hit-testing at about 11% of the time, with the bump maths too small to show.
    - With reduced motion, nothing moved.

## 2026-12-03 — Stage feel: the camera glides, flowers warm under the pointer, petals fall, colours fade

The five highest-ranked ideas from a list of ten for making the builder feel smoother and livelier, while keeping it light. The other five are in `TODO.md` under "Stage feel".

- **The camera keeps your angle.** After a change that needs a new framing, the camera used to jump back to the default view. Now it keeps the angle you turned it to and glides its distance and height to the new bouquet. With reduced motion it moves there in one step, still at your angle. The view buttons and the first show still set the camera outright.
- **Flowers warm under the pointer.** A flower under the mouse takes a faint warm glow (`#ffd98a`, up to 0.16 strength, eased in over 0.15 s) and the cursor turns to a hand, so you can tell what a click will choose. The vase hides what's behind it. The glow is cleared when you press, when the pointer leaves the stage, and when a flower is chosen or removed. It's off for touch.
- **Petals fall when a flower lands or leaves.** Seven petals drop from a flower's head when it lands in the vase (from the stall or after a settle) and five when one is taken out. They fall, flutter, and shrink away within about 2 s. All of them share one instanced mesh of 48 petals, so they cost one draw call. They're off with reduced motion and on hidden pages, and are kept out of the share picture.
- **Colour changes fade.** A flower that only changes colour fades from the old colour to the new one over 0.4 s, then goes back to the shared materials. With reduced motion it changes at once.
- **Controls answer a press.** Buttons press in slightly (to 96% over 0.12 s), a flower count rolls up or down when it changes (not while you're typing in it), and a stall bunch lifts with a smoother ease. With reduced motion the buttons don't move and the counts don't roll.
- **Checked.**
  - In the browser pane, the cursor became a hand over the heads and stayed an arrow in the gaps between them.
  - In headless Chromium on the GPU at 1280 × 800, with a 30-rose ready-made:
    - Pressing + on roses ran one roll animation on the count.
    - A palette change spread over several frames instead of landing in one.
    - Red petals fell beside a red rose in the frames just after it landed.
    - After turning the view 45° and changing the count twice, the settled view kept the turned angle (the shadows fall the same way) and only its distance changed for the shorter vase.
    - The frame rate held at 59 fps both at rest and while the mouse swept through the heads for 3 s.
  - All 27 `app/*.test.mjs` files and `test_bouquet.py` pass.

## 2026-12-04 — The joint fit test is something you turn on

- **What changed.** Every print kit used to start with the fit coupon and test peg, whether you wanted them or not. Now they're opt-in. Under "Your build plates" on the export page there's an unticked box: "Add a joint fit test: a fit coupon and test peg, on their own plate". Ticking it re-measures the kit and adds the two pieces on a plate of their own ("Joint test first"). The box starts unticked on every visit and isn't remembered, so a kit only holds the test when you ask for it that time.
- **Server.** `serve.py` adds the pieces only when the order's `calibration.fitTest` is exactly `true` (`wants_fit_test`). Anything else, including a missing setting, `"yes"` or `1`, leaves them out. The small calibration kit ("Get small calibration kit") is the fit test itself, so it always holds them. The measured rows and the ZIP use the same rule, so file numbers and plate layouts still match. The manifest records `fit_test`, and a kit without the test says so in `parts-list.md` and points to the box and the small calibration kit.
- **Wording.** The plate count, the kit note and the files step now mention the joint test only when it's included.
- **Checked.**
  - `test_print_export.py` has a new test covering the default (off), unexpected values, the box ticked, and the calibration kit always holding the pieces. The measured files match the ZIP both ways.
  - `test_bouquet.py` still builds the real coupon and peg, now with the test turned on.
  - In the browser, a 30-rose bouquet on a Bambu Lab A1 showed 10 plates with the box unticked and 11 with it ticked (plate 1, "Joint test first · 2 pieces", taking the count from 258 to 260 pieces), then 10 again when unticked. The box is greyed out while the plates re-measure, and it starts unticked after a reload.
- **The small calibration kit from Tools.** The builder's Tools menu now has "Get small calibration kit" beside Save and Open bouquet, so you can download the fit test without going through the export page. It calls the same `api/calibration` route with the current bouquet, so the vase-neck sleeve matches your vase, and it uses the joint fit last chosen on the export page (hole 4 until one is chosen). In the browser it produced `petal-calibration.zip` (49 KB) with the fit coupon, test peg, short stem, vase-neck sleeve, `calibration.md` and the parts list, and the menu's status line confirmed it.
- **How to use the kit.** Under the Tools buttons, "How to use the calibration kit" opens six short steps: print under the bouquet's own settings, test holes 3 to 5 by hand, fix the slicer (not the scale) if no hole fits, measure the neck sleeve, enter the results on the 3D print kit page, and reprint the short stem if you chose another hole. The `calibration.md` in the ZIP now gives the same steps as numbered sections (`calibration_guide` in `serve.py`). It names the hole the kit's short stem was made with and leaves out the sleeve steps when there's no vase. `test_print_export.py` checks the sections and the hole. In the browser, the menu showed the steps and a downloaded kit's `calibration.md` had them, naming hole 4.
- **Looser holes for printers that print holes small.** On the first real print of the coupon, even hole 3 was too tight for the peg. Hole 3's ribs meet the 5 mm peg with zero clearance, so a printer that prints holes slightly undersized makes every hole bind. The coupon now has five holes, 1 to 5 (crush ribs 0.1 to 0.5 mm), on a 70 × 14 × 10 mm bar. Holes 1 and 2 leave 0.2 and 0.1 mm of clearance per side, and holes 3 to 5 are unchanged. Every socket in a kit can now be made at any of the five (`JOINT_RIBS` in `serve.py`), so whichever hole fits, the full kit matches it. The export page's picker lists 1 · loosest to 5 · more grip, still defaulting to 4, and the how-to, `calibration.md` and the parts list say "holes 1 to 5". The parts list now names the hole actually in use instead of always saying 4. Checked by rendering the coupon (one closed body, no warnings, 70 × 14 × 10 mm), by short stems at all five fits getting steadily more material from hole 1 to 5, by a calibration kit made at hole 2 whose guide names hole 2, and by the tests.

## 2026-12-04 — Swaying stems lever on the vase mouth

- **The problem.** A swaying stem turned about its foot on the vase floor, so at full sway (0.08 rad) it moved about 8 mm sideways where it passes the neck, 100 mm up, and cut through the vase wall.
- **The fix.** A stem in the vase now turns about the point where it crosses the vase mouth (`swayPivot` in `app/sway.js`, used by `wakeStem` in `garden.js`), the way a real stem levers on the rim. There it can't move, and the part below swings inside the vase out of sight. Without a vase (hand-tied, or the pegged bucket), or for a stem that ends below the mouth, it still turns about its foot. The lever above the mouth is shorter, so heads swing a little less far for the same angle.
- **Checked.** `app/sway.test.mjs` turns a stem by the full SWAY_MAX: about the mouth, its point at the mouth moves less than 0.000001 mm, against more than 7 mm about the foot. In headless Chromium, fast mouse sweeps through the 30-rose ready-made just above the neck left every stem inside the mouth. All 27 JS test files pass.

## 2026-12-15 — Garden roses in full bouquets

- Open roses use the approved Garden mesh. Half-open roses and buds keep their smaller profiles so the bouquet still shows three stages of bloom. The browser and STL exporter scale the same indexed triangles and keep the keyed socket at its calibrated size. A separate preview approximation could drift away from the print.
- Dense crowns give shallow contacts another settling pass before dropping a filler. A nearby printable stem cut and connector turn can recover an outward-facing bloom without widening the entire crown. The offline preset builder spends extra passes on small contacts so the interactive builder stays responsive.
- The ready-made tests check every stem pair and the vase directly in all eight saved or rounded arrangements. The full Pink crown export matched the preview triangles on all 12 open roses. Physical fit and handling still need a test print.

## 2026-12-16 — Pink Rose Spiral

- Open roses now use Nicholas Nguyen’s Pink Rose Spiral, generated from the Garden reference with Meshy 6 Lite (https://www.meshy.ai/), under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). The print adaptation reinforces the folds, raises the center, flattens the base and adds the Petal keyed socket. Smaller bloom stages keep their existing profiles.
- The approved 55 mm STL has 67,675 indexed points. Both the preview and the print exporter use 32-bit indices to keep every triangle. This avoids reducing detail to fit 16-bit indices. Attribution travels in the generated asset, the offline gift code and the print ZIP.
- Refit collision capsules to the new surface. A 2 mm extension below the third stem’s bend cleared a 1.07 mm contact in the rounded 30-rose bouquet. Recomputed the crown bounds and short-vase layouts and invalidated the previous layout cache. Physical testing remains outstanding.

## 2026-12-17 — Matching Meshy rose stages

- Generated Pink Rose Bloom and Pink Blooming Heart with Meshy 6 Lite from two references sculpted from Pink Rose Spiral. Individual masters preserve a cupped half-open silhouette and a tapered bud. Both retain the fixed Petal socket. The JS preview and Python exporter share the same indexed triangles. CC BY 4.0 credits travel in the source and print kit.
- Raising stem 17 by 3 mm restored the tall crown profile but touched a nearby sprig. Raising that sprig by 2 mm cleared it. The short vase already cleared all pairs. Bambu Studio sliced both masters upright with supports off. Physical fit still needs testing.

## 2026-12-21 — Denser 30-rose crown, fewer buds

- The 30-rose crown looked sparse: 76.9% mean coverage and 13 mm of bare stem above the rim. The heads were already as tight as the relax pass allows (2.9 mm mean gap), so pulling them together only pushed them apart again. Larger blooms were the lever.
- `naturalRoses()` now has 13 open, 15 half-open and 2 buds (was 12/12/6), and every bloom in this set is 15% larger (`NATURAL_GROW`). Buds read as filler rather than beauty; aesthetics over realism. The classic 12/18/24 sets are unchanged.
- Re-solved preset 30 from its previous poses: the lower ring is pulled 4–8 mm toward the rim, then contacts cleared with `relax`. Coverage is now 83.0% mean, 83.7% front and 80.9% on the worst side. Bare collar 2.2 mm, base 76.5%. Zero pair or vase contacts: 630 pairs in the tall vase, 561 in the short. The crown envelope radius is 165.75 mm (was 156.45).
- Only `pink-crown:short` was re-solved in `ready-made-layouts.js`. Other stored layouts kept their bytes. Layout cache key bumped to v5. Gift runtimes rebuilt.
- Uniform scaling keeps overhang angles, so slicing behaviour should not change, but the larger heads have not been sliced again. Tools: `C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\dense-1221\tools` (`squeeze.mjs 4 4 0 1 0`).
- Already failing before this change, and still failing: `density.test.mjs` (12-rose coverage 77% < 79%), `settle.test.mjs` (four white sprays), `assembly-steps.test.mjs` (unknown step).
- **Short vase follow-up.** In the short vase this crown was an upside-down cone: narrow at the rim (62 mm) and widest at the top (93 mm), with 13 heads in a flat top band and 48 mm of bare stem. The 15% blooms made it worse. That layout came from the free settle with straight stems, which lean at most 24° through a 36 mm neck, so they can only fan into a V. `pink-crown:short` now stores the tall dome lowered into the short vase (`dense-1221/tools/short.mjs`, `NECKR=48 FOLIAGE=0 STEPS=2000`, 12 mm, scale 1). Bent stems give it a real shoulder: the bands from bottom to top reach 108/108/113/89/72 mm. The lowest blooms sit 12 mm above the rim, mean coverage is 82.2%, and nothing touches (561 pairs). 30 bent stems do not route through the 36 mm neck (the old dome solver placed 4 of 30), so this layout's vase neck is 48 mm. Other short-vase bouquets keep 36 mm. The two foliage sprays are left out. Short-vase kit: 207 parts, no warnings. Layout cache key is now v6.

## 2026-12-21 — Meshy daisy and tulips, and a written flower workflow

- Old procedural daisy and tulip heads are being replaced by Meshy 6 Lite sculpts: a daisy petal ring, an open tulip cup and a half-open tulip (30 credits, 6 Antigravity reference images). They are fitted and rendered but not yet in the app.
- The workflow (plan parts → prompt → Antigravity image → Meshy → check → fit joints → render → slice → app) is in `flowers/README.md`, with the prompt blocks, the cost ledger, lessons and a critique.
- New rule: one art style. Meshy makes everything you see; code only makes pegs, holes, pockets and seats. The code-made stamens, daisy centre and bracts are off-style and will be redone by sculpting the whole flower and cutting it into colour parts.
- Sculpt whole, then cut: the daisy is now one Meshy sculpt cut into a white ring and a 22.7 mm yellow beaded centre, which also covers the old white band. Two whole-tulip images failed (a tall cup hides its stamens, so the model opened it into a lotus), so the stamens are their own Meshy sculpt on a drum plug that hides the socket in the cup floor. 50 credits and 10 images in total.
- New rule: hide the connectors. Peg tips end under a cap, the bloom covers the hole, and the green that stays visible should look like calyx or stem. The angled connector block under the tulips breaks this rule today.

## 2026-12-21 — The angled head connector is a round stem bend

The shared `head_connector` was the hull of two upright cylinders. In the bouquet it showed under every flower as a pentagonal block at the stem's turn. It is now an upright column plus a tube along the incoming stem that runs into it. The tube's roof keeps 1.2 mm over the socket's teardrop, and a 45° keel underneath replaces the old gusset. The mouth, socket, input face and peg are unchanged, so assembly geometry and the app's collision capsules still hold; the new body stays inside the old outline. The column's base remains as a short spur pointing into the bouquet, because it gives the part its bed contact. It is lighter (1.8 g of solid instead of 2.4 g at 70°; 1.3 g sliced) and has less flagged overhang (7 mm², the socket roof only). It slices without warnings at 45° and 70°. The app preview (`connectorGeo` in `app/garden.js`) draws the same shape. Not yet test-printed: the joint is the same, but the thinner wall over the socket needs a pull test.

## 2026-12-21 — Sculpted calyx cup under the daisy

The code-made bracts under the daisy were the last visible part not in the Meshy style. They are replaced by a Meshy calyx cup: two rows of grooved, pointed bracts, prompted with the approved daisy image as a style reference. It cost 1 image and 10 credits (130 left). `fit/fit_bracts.py` scales it to a 28 mm rim and puts its flat seat on the connector top (z 20). It fills the underside at 45°, then cuts the tips 0.3 mm under the daisy ring so they cup the petals. `bract_connector()` fuses it onto the connector and cuts it back around the socket and the incoming stem's path. One body; it slices without warnings at 3.0 g. Its bed contact is small (about 50 mm²), so print it with a brim.

## 2026-12-21 — Meshy daisy and tulips in the app

The app now shows and prints the Meshy flowers instead of the code-made petal layers:

- the daisy: petal ring and centre;
- the open tulip: cup and stamens;
- the half-open tulip.

`flowers/fit/pack_app.py` packs them the same way as the roses. The petals are sculpted, so width commands refuse with a message. All three forms are the same sculpt. Size still scales them.

Each part is filled under its overhangs in 40° steps, then checked layer by layer, as a slicer sees it. The rule: at most 10 mm² of any layer may sit more than 0.2 mm beyond the layer below, counting only patches at least one 0.4 mm line wide. All five parts measure 0–4.6 mm².

The app's per-face check reports 200–1400 mm² of overhang on these parts. It is reading the fill steps, Meshy's surface noise, and a stray 0.05 mm membrane inside the half tulip. So `serve.py` drops its overhang warning for these five parts only.

Costs: the fill adds about 2% plastic, and the gift runtime grows from 7.3 to 11.5 MB because it carries the five meshes.

Still to do: the flare and calyx connectors exist only in OpenSCAD, so the app puts the plain round-bend connector under these heads.

## 2026-12-21 — Faster flower loading

On `localhost`, which is what T3's browser panel opens, the flower meshes took 6.2 s to arrive. Three causes, three fixes:

- **The server listened only on 127.0.0.1.** The browser tries `::1` first and waits 300 ms before falling back. The server closes each connection, so that wait came back on every one of the module chain's requests. `serve.py` now also listens on `::1`.
- **The layout code imported the meshes.** It needs only their collision capsules, so the page script and each settle worker downloaded all 10.8 MB, three loads per page. The capsules now live in `app/garden-envelopes.js` (116 KB, written by `app/fit-gardens.mjs`; `floral.test.mjs` fails if they go stale), and `model.js` imports `garden-shape.js`. Only the 3D view loads the meshes.
- **The 3D view and its meshes started loading only after `main.js` ran.** `index.html` now preloads them.

Results on `localhost`:

| | Before | After |
|---|---|---|
| All meshes downloaded | 6.2 s | 44–77 ms |
| Settle worker ready | 1.3–1.6 s | 44 ms |
| Data per page load | 31.7 MB | 10.6 MB |

Building a flower in the browser takes 4–15 ms, so that was never the bottleneck.

Tried and dropped: caching by content hash. The browser panel never kept the multi-megabyte mesh responses, and hashing slowed every request. Static files stay `no-store`.

## 2026-12-21 — Faster stem settling

A mixed bouquet's settle took 1–13 s in the worker. Profiling showed most of the time going to the contact checks. Bounding balls around long, upright stems are as wide as the stem run is long, so two neighbouring stems ran about 200 exact capsule-distance solves per comparison. The stem bodies were also rebuilt about 57,000 times per settle.

The fixes leave every layout exactly as before:

- **Boxes as well as balls.** Each capsule, each run of 8 and each run of 32 has a box beside its ball. Around an upright stem the box is a thin column.
- **Depth pruning.** Two touching shapes overlap by at least the contact depth on every box axis and in their balls. Once a contact is found, a pair that overlaps by less can't be the deepest, so it is skipped.
- **Flat arrays.** The bounds live in `Float64Array`s (`B.F`, `B.G`, `B.U`) built with `sqrt`, instead of objects built with `hypot`. They only decide what to skip, so rounding in the last digit can't change a result.
- **Memos.** A pair of bodies or a vase check already compared is not computed again (`contact()`, `vaseContact()`), and `wallContact` skips shapes that are entirely above the rim.
- **Loops.** The hot paths use plain loops instead of `reduce`, spreads and `add`/`mul` arrays, with the sums kept in the same order.

Settle times in node, before → after. Every layout and collision list is byte-identical:

| Bouquet | Before | After |
|---|---|---|
| three roses, four daisies, two tulips | 1.24 s | 0.49 s |
| the 13-flower example | 2.69 s | 1.10 s |
| garden-mix | 2.64 s | 0.88 s |
| twelve daisies | 3.13 s | 1.03 s |
| ten roses, ten daisies and five tulips | 12.9 s | 3.8 s |
| 12 roses (packed dome) | 8.2 s | 2.6 s |
| 26 roses (packed dome) | 14.3 s | 2.6 s |
| warm edit (add a tulip) | 0.51 s | 0.14 s |

What remains is the solver's schedule. It runs 200 passes, and a crowded bouquet still has contacts on every pass, so each pass costs 11–17 ms. Running fewer passes would be faster, but it would change the layouts.

## 2026-12-21 — Tulips start as cups

The user saw a tulip opened flat with its stamens showing, and asked whether real tulips do that. They do, but only in a warm room or when the flower is past its best. A fresh bouquet shows closed cups. So new tulips now cycle half-open, half-open, bud, all of which use the Meshy half-tulip cup. The open cup with stamens is still on each flower's tag. The ready-made `garden-mix` and `lilac-meadow` were re-solved, and `model.test.mjs` counts one head piece per tulip.

## 2026-12-21 — The tall vase takes any bouquet

The user asked why the tall vase only took certain counts: "it should be any because it looks best". Tall used to mean one of the four verified rose crowns in `dome-presets.js` (12, 18, 24 or 30 roses), so any other bouquet was moved to the short vase.

Now:

- **Rose sets keep their crowns.** A rose set of 12, 18, 24 or 30 still gets its verified crown, instantly.
- **Any other bouquet settles live.** It settles in the tall vase made for that many stems: the 12, 18, 24 or 30 crown's vase, whichever is the first at least as large. `dome.js` has `canStandTall`, `tallVase` and `tallArrangement`.
- **`settle()` takes a `vase` option.** Every height that assumed the 105 mm bottle (wants, cap tops and rims, the z = 200 crossing the dome is measured at, seed slopes, length options and bounds, filler paths and neck gaps) rises by the vase's extra height: 140 mm for the 245 mm rim. Flat stems print in one piece of at most 300 mm, so they rise by 30 mm at most. The baby's breath therefore sits lower in a tall vase, around the neck. With the short vase the lift is 0, and every layout is byte-identical to before.
- **Lavender stays short.** Lavender's flat stems would end inside a 245 mm vase, so a bouquet with lavender stays in the short vase, and the note says why. Adding lavender to a tall bouquet moves it to the short vase.
- **Gift cards and saved files keep a tall bouquet tall.** They carry its stems; the stem-length limit rose from 330 to 460 mm.

Tall settles in node:

| Bouquet | Time | Deepest contact | Heads above the rim | Longest stem |
|---|---|---|---|---|
| three roses, four daisies, two tulips | 0.9 s | 0.10 mm | 95–188 mm | 410 mm |
| 7 roses | 2.2 s | 0 | 62–111 mm | 338 mm |
| 15 roses | 2.5 s | 0 | 57–123 mm | 350 mm |
| ten roses, ten daisies and five tulips | 9.3 s | 6.8 mm (the short vase gives 11 mm) | | |

Every stem prints in jointed pieces of 120 mm or less. The dome metrics are close to the short vase's, but nine daisies in the tall vase leave one head facing well off the dome (worst aim 99°). `dome.test.mjs` covers the tall mix, the gift round trip and the lavender rule.

## 2026-12-21 — Tulips face the way their stems lean

The user asked whether fresh tulips mostly point up. They do. A fresh tulip's cup carries straight on from its stem, and the stem curves toward the light only after a day or two in the vase. So tulips no longer get a turned connector: `settle.js` `turnsOf` allows them a turn of 0° only, where other flowers have 45–70°, and each tulip faces the way its stem leans (3–24° from vertical in the sample bouquets). `garden-mix` and `lilac-meadow` were re-solved.

## 2026-12-21 — Lavender is a Meshy spike on a jointed stem

The user asked to rework lavender. It was a flat printed stem with code-made florets: one piece of at most 300 mm, in a different style from the Meshy heads.

Now:

- **The head is a Meshy sculpt.** It's one 60 mm spike of closed bead-like florets in whorls (`prompts/lavender-spike.txt`, 2 images and 10 credits; the ledger is in `flowers/README.md`). `fit/fit_lavender.py` cuts off the sculpt's disc and bare stalk, scales it to 60 mm, and adds a solid core in the lowest whorl. `pack_app.py lavender-spike` fills its overhangs (0 mm² unsupported) and cuts the rib socket, which gives `garden-lavender-spike.js` with 40k faces.
- **It stands on a slim jointed stem, like every other flower.** `design()` gives lavender one mesh head at a fixed size, since lavender has no bloom size. In `settle.js` it is no longer `thin`, and like the tulip it gets a straight connector (turn 0), because a lavender spike carries straight on from its stem.
- **Lavender can stand in the tall vase.** The 300 mm flat-stem limit was the only reason it couldn't, so `canStandTall` now takes any bouquet. The note that moved a lavender bouquet to the short vase is gone.
- **The flat-lavender print path stays** for the old holder layout. The app no longer uses it.

Settled in node:

| Bouquet | Time | Deepest contact | Spike bases |
|---|---|---|---|
| 12 lavender | 0.7 s | 0 | 203–273 mm |
| lilac meadow (short vase) | 1.3 s | 0.09 mm | 174–263 mm |
| lilac meadow (tall vase) | 1.5 s | 0.08 mm | 318–410 mm |

In the opening bouquet the three spikes settle lower than the blooms (bases 172–202 mm, against 205–284 mm). Their tips end up at 232–262 mm, about where the old flat lavender's florets topped out. `lilac-meadow` was re-solved. `dome.test.mjs` now checks that lavender stands tall, and `gift.test.mjs` checks that a gift with lavender keeps the tall vase.

## 2026-12-24: The short vase is a bowl sized to its bouquet

- **Why:** mixed bouquets stood in a 34 mm neck, so straight stems lifted every flower well above the rim. The wide, low bowl was the option `docs/bouquet-style.md` listed as untried. Details and pictures are in its section 1c.
- **Replaces** `VASE` for mixed bouquets, and `FULL_VASE`, `WIDE_VASE` and `JAR_VASE` for short rose sets. The tall vase is unchanged.
- **Mouth in 4 mm steps**, so most single-flower edits keep the same vase and settle warm (0.5-0.9 s). An edit that changes the mouth settles from scratch.
- **Gift links now carry leaf rings** and accept the wider lean. A loose gift made before this change opens its old stems in the new bowl.
- **Also fixed:** a garbled degree sign in `settle.js` (since `7b48da4`) that made the assembly guide reject every head connector.
- **Not tested:** a print, or tipping. A wide, light bowl needs dry ballast. `density.test.mjs` still fails on the tall rose crowns, as it did before.

## 2026-12-24: A short bouquet is settled several ways and the best-looking one kept

- **What:** 2 to 8 tries in parallel workers, each scored on its front view (`look` in `settle.js`).
- **Why:** no single arrangement rule suited every mix, and parallel tries cost about the time of one.
- **Ready-made bouquets are still chosen by eye** among the top scores, because the score alone has picked ragged ones.
- **Unchanged:** when an added flower needs a bigger vase, the whole bouquet rearranges.

## 2026-12-31: One way to settle every bouquet

- **What:** the separate path for rose-only domes in the tall vase is gone (about 125 lines of `settle.js`). Every bouquet, in either vase, packs into the low dome and keeps the best of several tries. The routed 30-rose crowns stayed as stored layouts; the main one was replaced later the same day (below).
- **Why:** the shared path covered more (15 roses 71% to 79%, 28 roses 67% to 78%) with no overlaps.
- **Limits loosened** in `dome.test.mjs` for the settled crowns: how far blooms may stray from the dome's facing, how strictly height follows it, how far the top rose may tilt, and the count of white sprays. Fill, shoulder and density limits are unchanged.
- **Changes print parts:** slim stems, dahlia heads and bowls differ from kits made before. Joints still fit each other, as the peg and socket are the same.
- **Old gift links** still open, with stems a hair closer together than the new joints allow.

## 2026-12-31: A warmer stage and a clearer page

- **First view:** the 30-rose crown is a settled dome (seed 4 of 16) in the wide-necked vase. The tighter neck of the old crown is given up, because it forced bent stems and a sparse middle. "Compare earlier" still shows the older bud-heavy set.
- **Stage:** the grey-green floor is now a pale oak table with slightly stronger light. The bouquet is framed below the awning, not behind it.
- **Flower cards:** one way to add per card (pick the bunch, or its stepper), with the second round + removed. Shorter pictures fit three rows, and flowers already in the bouquet are outlined.
- **Help card:** a first visit shows three short lines at the lower left, without the key list. On a phone it only opens from Tools, since it covered the flower picker.
- **Share page:** the picture is cropped to the bouquet, which stands on the same table, and the two choices are cards.
- **Left alone:** the gift page's dark reveal, and the colours and type of the rest of the site.

## 2026-12-31: The digital gift is a parcel you unwrap

![Before and after](docs/screenshots/gift-unwrap.png)

- **Why:** the old reveal flew a glowing card through a night sky. It borrowed its drama from effects, looked nothing like the rest of Petal, and hid the paper that the sender had chosen until the end. This replaces the dark reveal that the entry above left alone.
- **Now:** the wrapped bouquet is set down on the builder's oak table in daylight, rustles while it waits, and is unwrapped: bow, paper, flowers from the middle outward, a few loose petals, then a signed paper note. Buttons come last. `gift-timeline.js` holds the timing.
- **Paper:** each sheet has one grid in three shapes (closed, falling open, open), so it can blend between them. The open shape is one cone just wide enough to clear every flower.
- **Shadows** are redrawn only while something moves, and every other frame then. Sway in the finished bouquet doesn't move its shadow.
- **Fixed on the way:** flowers were drawn far too dark on the gift page, because their shading data was dropped when parts were merged. Names too long for the tag take two lines, then an ellipsis.
- **Gift files** now carry Petal's two fonts. Files downloaded before this keep the old reveal and the dark flowers. Links show the new one.

## 2026-12-31: The gift ties its own bunch

![The vase arrangement in paper, and the florist's bunch](docs/screenshots/gift-florist-bunch.png)

- **Problem:** the gift showed the vase arrangement squeezed into paper. Everything below a set height was pulled toward the middle, which sheared the lowest flower heads, and the tall pile left bare stems showing.
- **Now:** `posy.js` ties the flowers as a florist would: heads packed over a dome, each facing outward, colours spread evenly, stems curving to one tie, leaves and baby's breath in the gaps. Every flower moves as one rigid piece, so none can warp. The paper widens only as far as the widest flowers.
- **The trade:** the recipient no longer sees the sender's exact vase positions, only the same flowers. This replaces "Gift links carry the arrangement" (2026-12-02). Links no longer hold stem positions, and older links still open. The gift worker, `packLayout` and `unpackLayout` are gone.
- **Speed:** flowers of a kind share one mesh, with an indexed surface and a plainer material. Shaders compile in the background, and every flower reaches the graphics card before the parcel lands. On the development laptop the 450 ms freeze is gone, 30 roses and a 34-stem mix hold 60 fps, and that mix is ready in 4.5 s instead of 20 s because nothing is settled.

## 2026-12-31: Gift paper that folds like paper

![The smooth bowl, and folded paper](docs/screenshots/gift-paper.png)

The wrap read as clay. Three faults, worst first, fixed in this order:

1. **Shape.** It was a bowl that climbed past the lowest flowers. Paper bends only one way, so it is now a straight cone from the tie. `posy.js tuck()` ends it under the outermost heads, which spill over it. This replaces the clearance envelope (`paper-clearance.js`, removed), which pushed the paper out around every flower.
2. **Folds.** The surface is flat facets between creases: pleats from the tie, short gathers just above it, and light crumpling. All sheets share one fold map, so stacked sheets never cut through each other. Edges are cut straight and rise to pointed corners.
3. **Material.** Fibres, lit cut edges, shade in the creases and beside the overlap, and a tissue lining. Newsprint has real words at their true size.

**Standing on the table.** The foot used to be a flat cut level with the wood, with no shadow under it, and tilting the parcel pushed one side through the table. It now rests on its pleat tips over a soft contact shadow, and a tilted parcel is raised by as much as its foot would sink. Fallen petals rest on their lowest point.

**String.** The flat ribbon is now two-ply twisted twine with stray fibres, knotted, with frayed ends.

**The string moves.** It was stuck on: the paper swelled through it on hover, the bow shrank to a dot, the turns blinked out and the tag moved like a board. It is now one length of twine with the tag on its end. Unwrapping pulls the tag: the loops draw in, the turns run off the neck, the string falls on the table clear of the name, and only then does the paper open. Opening takes 5.4 s, up from 5. The first version simulated the string on every frame and it jittered: it never came to rest against the paper. Now `gift-string.js` works the untying out once, while the gift loads (about 0.1 s), and the page plays those frames back. As the parcel lands, the swing of the tag and the bounce of the bow are two plain curves (`gift-timeline.js stir()`) that die away. Then it sits perfectly still; the rustle it used to give every few seconds looked like jitter and is gone.

## 2026-12-31: Baby's breath is one printed spray, the same everywhere (replaced 2027-01-01)

The user liked the white balls on the gift page, which could not be printed, and chose them over the Meshy sculpt.

- **Now:** 15 balls of 5 mm on thin twigs over one collar, 34 × 34 × 42 mm and 3.3 g, pushed onto the flat stem's tip. It replaces the hub and six fins, so each sprig is two pieces instead of eight. The builder, the print kit, the assembly guide and the gift page all draw this piece (`SPRIG` in `app/model.js`, `sprig_top()` in `scad/parts.scad`).
- **Printing:** upright, no supports. Twigs lean at most 38°, and each ball tapers into its twig. Sliced at 0.2 mm there are no floating islands, and no layer reaches more than 0.6 mm past the one below. **Not test printed:** the twigs are 1.8 mm at the tip, so print one before a whole bouquet.
- **Saved bouquets:** the new spray is wider, so the sprigs that touched a flower moved 3 to 22 mm. No flower moved. The spray is airier, so the 12-rose crown's thinnest side covers 74.9% instead of 75.2%; the test's floor went from 75% to 74.5%.

## 2026-12-31: Gift paper stays clear of the flowers

- **Problem:** petals cut through the paper by up to 13 mm. It was fitted to heads drawn 10% small, and its corners rose past the height that fit.
- **Finished bouquet:** the paper is fitted to the real petals. `posy.js brim()` gives, for each direction, the height just below the lowest petal that leans out past the paper, and every sheet stops there.
- **While opening:** the paper is down before the flowers spread, and each flower grows to full height before it leans out, so it comes down over the edge and not through it.
- **Checked** on 11 bouquets, from one rose to 40 stems, at eight moments from 2.0 s to the end: no petal touches the paper. A few leaf tips inside the paper still do, by up to 4 mm, in the narrowest bunches. On those the edge may climb by no more than 0.7 of its radius, so it stays a cut edge and not a row of spikes.

## 2027-01-01: Baby's breath presses together like everything else

Two one-piece sprays came first: all white (it read as matchsticks), then green below and white above with one filament change. The user turned the second down: every flower is built from parts that press together, "like legos", and that is the point of the kit. **Rule: one colour per printed part, and parts join by pressing. Don't merge parts to save assembly.**

- **Parts:** a green branch (collar, 7 twigs, 2.2 mm thick, 1.3 g) on the flat stem's tip, and 7 identical white puffs (10 mm, 0.45 g). Each puff is a clump of 7 balls, 4 to 5.4 mm wide, so a sprig has 49. Single balls were rejected: 49 loose 5 mm parts per sprig.
- **Joint:** the twig pushes 5 mm into a 2.5 mm hole with three crush ribs, half the height of the stem joints' ribs, so the kit's joint setting tunes both. At the standard setting the ribs touch the twig along a 2.1 mm circle. Any puff fits any twig, at any rotation.
- **Printing:** both stand upright without supports, and no floating islands at 0.2 mm. The branch's layers reach at most 0.2 mm past the last, the puff's 0.6 mm. **Not test printed:** the small joint's grip is the thing to check.
- **Same everywhere:** builder, print kit, assembly guide and gift (`SPRIG`, `SPRIG_FORKS`, `SPRIG_TIPS`, `PUFF_BALLS` in `app/model.js`; `sprig_branch()` and `sprig_puff()` in `scad/parts.scad`).
- **Saved bouquets:** only touching sprigs moved; no flower did. The 12-rose crown now holds one sprig, not two: the second no longer fits above the rim.

## 2027-01-01: Start from the person, and finish with something they can receive

A review of Petal against its purpose (someone gives flowers, someone else ends up with something beautiful) found ten gaps. What was decided for each:

- **Cards are sent as a video.** Gift links only open on this computer and chat apps block HTML files, so the main way to send a card is a 1080 x 1920 video of the unwrapping (`gift-video.js`). It is drawn frame by frame with WebCodecs and written by our own small MP4 writer (`mp4.js`), because recording the live page lost 2 to 4 seconds. MediaRecorder stays as a 720 x 1280 fallback. The gift file is for email.
- **Occasions come first.** Step 1 offers six occasions (`occasions.js`). Each opens a ready-made bouquet and gives the card page three message ideas.
- **Typed requests** read counts, several colors, moods, sizes, occasions and people with built-in rules, still without AI. With no flower selected, "make it smaller" removes a third of the flowers; "smaller blooms" resizes them.
- **Print cost is estimated** from the measured parts: a 1 mm skin with 15% infill, a single-wall vase, and 8 to 20 g an hour. Slicing 14 parts in Bambu Studio agreed within about 10% on weight. The price per kg is the person's own.
- **No printer** is a choice on the printer step. It plans for a 220 mm bed, adds the fit test and writes a one-page brief for whoever prints it.
- **Small first prints:** Single rose (about 7 pieces) and Bud vase (about 15). The single rose is posed by hand, because the solver cuts a lone stem down to the vase lip.
- **Real size** counts baby's breath as blooms.
- **Baby's breath** is None, Some or More. More never moves a flower and keeps only sprigs with no predicted contact, so a full bouquet may have no room. The gift page ties its own bunch, so its sprig count can differ from the vase's.
- **Make this bouquet** on a hosted gift opens the same flowers in the builder, without the names or the note. Undo brings back the visitor's own bouquet.
- **A gift tag** (PDF, 130 x 72 mm) carries the card's words with a printed bouquet.

## 2027-01-01: Fewer places to get stuck

A second review, this time of using Petal step by step on a desktop and a phone:

- **The next action never moves.** Every step on both pages ends in the same pinned bar: Back on the left, the next action on the right.
- **All eight flowers show at once** on a 1280 x 800 screen, as compact cards with the same 3D pictures.
- **Recoloring works on rows** (all, one kind, or one color of a kind) under eight palettes. An open row keeps its own flowers while colors are tried.
- **The flower tag** changes one flower or every one of its kind, swaps the kind, and duplicates. On phones it sits below the preview, so the change stays visible.
- **Undo steps are whole bouquets** kept for the tab, so undo and redo survive a reload and the share page.
- **My bouquets** is a named shelf of up to 24 in this browser. Files remain for moving between devices.
- **One Files screen.** The print kit is the main action and the small test kit is recommended beside it.
- **Part checks start when the share page opens**, up to six at once, and are saved beside the STLs. They are redone when the checking code or printer profile changes. Thirty new roses went from 24 to 9 seconds.
- **The server lets 128 connections wait, not 5.** With Python's default, Windows refused some of a page's files and about half of first loads lost the 3D view (6 of 12; after the change, 0 of 20).

Known and not changed: a loose bouquet's preview lets flower heads overlap by up to about 7 mm.

## 2027-01-01 — A swaying stem only moves above the vase's mouth

- **The problem.** The 2026-12-04 fix turned a whole stem about the vase mouth and assumed the part below stayed hidden inside. It didn't: at full sway its foot swung the other way, out through the wall and floor by up to 11.9 mm in the 30-rose bouquet.
- **The fix.** A stem that starts to sway is cut at the mouth (`cutGeometry` in `app/sway.js`, `cutStem` in `garden.js`). Only the part above moves. The part below is drawn standing still, and the two are joined again when the stem comes to rest. Limiting the swing instead would have left almost none, since stems already rest against the vase.
- **Checked.** In headless Chrome, mouse sweeps over the opening, Birthday and Sympathy bouquets put stems up to 11.9, 2.0 and 0.7 mm outside the vase before, and 0 mm after, at the same full sway. `app/sway.test.mjs` checks that the cut loses nothing and both parts end at the mouth.

## 2027-01-01 — The mouse is tested against simple shapes

- **The problem.** Sweeping the mouse over 30 roses dropped the preview from 60 to about 15 frames a second. 86% of that time went on testing up to six rays a frame against the drawn flowers, 3.5 million triangles.
- **The fix.** While the mouse moves, each head is an ellipsoid, each piece of stem a rod and the vase a coarse outline (`under` in `garden.js`, `hitBall` and `hitRod` in `app/sway.js`). These name the same flower as the drawn surfaces about 80 to 90% of the time. So a click, and a mouse at rest for 0.2 s, still test the surfaces of the few flowers near that point (`flowerAt`), which agreed at 99% or more of the points tried. A click on the vase no longer picks a stem hidden behind it.
- **Checked.** In headless Chrome with a 100 Hz mouse, sweeps average 16.7 ms a frame on the 30 roses, against 64 to 76 ms before, and stems still stay inside the vase.

## 2027-01-01 — A sentence you tap replaces the typing box

- **The problem.** The box looked like it understood anything, but it matched words against built-in rules. Of 33 phrases written as a person might type them, it refused 22 and got 3 of the 11 it accepted wrong: "two more roses" replaced a 12-flower bouquet with 2 roses.
- **The change.** Step 1 now reads "A medium bouquet of roses and tulips in red & berry". The sentence always describes the bouquet on show, so occasions, counters, colors and undo all update it. Tapping a word opens its choices, and a choice changes the bouquet at once (`sentenceOf` and `mixBouquet` in `builder-guide.js`).
- **What stays when a word changes.** A new size keeps the proportions and a new kind takes an average share. Flowers that stay keep their own edits, and added ones follow the colors already there.
- **Vase.** Becoming 12, 18 or 30 roses stands them as a crown in the tall vase. Leaving such a crown goes to the short vase, where small and mixed bunches look fuller.
- **"Say the change" on the flower card is gone too.** It was the same box, and the card's buttons cover color, size, kind, petals, bloom, duplicate and remove.
- **The phrase reader is gone from `model.js`** (about 240 lines). Counters call `addFlowers`, and `start` reads only the plain recipes the ready-mades are written in. Every built-in bouquet came out identical before and after.

## 2027-01-01 — Show me three

- **What it does.** Under the sentence, one press shows three finished bouquets of the size on show, each of other flowers in other colors. Picking one opens it at once. **Three more** moves on, and **More like this** keeps the flowers in two other palettes and the palette with other flowers.
- **Why it is instant.** Every recipe's layout is solved ahead (`RECIPES` in `ready-made.js`, `solve-ready-made.mjs`), and colors don't move stems. Three pictures take about 0.3 s and opening one about 0.1 s in headless Chrome. Settling a new mix live took 2 to 7 s.
- **Recipes.** 28, six to eight to a size, picked by eye from about forty tried. Mixed ones stand in the short vase: in the tall one the vase dwarfed the flowers. In eight palettes that makes 48 to 64 bouquets a size before any repeats.

## 2027-01-01 — Sunflower, the first flower added from the new ranking

- **Why.** The four flowers still drawn in code were critiqued next to the Meshy ones, and 13 candidates scored in `docs/flower-ranking-2027-01-01.md`. The sunflower came first: more Americans recognise it than a rose, and the set had no dark-centred yellow flower.
- **What it is.** One Meshy sculpt cut into two press-fit parts: a yellow petal ring and a brown seed disc that hides the peg (`RINGED` in `model.js`, shared with the daisy). 65 mm by default; brown is a new colour. 1 image, 10 credits, 1 download.
- **Repaired in the fit, not by spending again.** Meshy merged the back row of petals and made the disc more than half the width. `fit_daisy_whole.py` now lengthens the petals (`--stretch`) and lays a second copy of the sculpted row underneath (`--row`). The disc is 47% of the width.
- **Truer collision size.** New meshes split long triangles before their collision capsules are fitted, so the sunflower counts as 1.09 times its bloom, like the rose. The daisy still counts as 1.65 times, because saved layouts were settled with it.
- **Checked:** one watertight body each, 0 mm² unsupported, no slicer warnings (12.3 g and 3.5 g, 56 minutes together), no overlap in two test bouquets. Not printed.

## 2027-01-01 — The anemone is a Meshy sculpt

- **Why.** The code-made anemone was six identical slabs with straight 7 mm walls round a button (`flowers/renders/anemone-before.png`).
- **Now.** One sculpt cut into ruffled, overlapping petals in any colour and an ink centre: a dimpled button in a ring of stamens, one press-fit part that hides the peg (`flowers/renders/anemone.png`). It came back with 12 petals, not the 8 asked for; real anemones also come semi-double, and it looks fuller. 1 image, 10 credits, 1 download.
- **Stamens** keep their sculpted tops and stand on solid columns, so nothing thin can snap.
- **What changes for saved bouquets.** Anemones keep their place, size and colour but take the new shape, and petal width no longer applies. `bud-vase` was re-solved.
- **Checked:** one watertight body each, no slicer warnings (12.5 g and 2.4 g), no overlap in three bouquets. Not printed.

## 2027-01-01 — A rose crown takes an edit in place

- **The problem.** Changing one rose of a 12, 18, 24 or 30-rose crown threw the crown away and settled a new dome from scratch. That was up to 25 s for 30 roses, on the bouquet the app opens with.
- **The fix.** The crown on screen is now the starting point, as any other layout already was (`shownLayout` in `main.js`). In headless Chrome one swapped rose takes about 2 s, and a bigger flower in its place 2 to 5 s. In Node, the other flowers moved 5 mm or less for most edits. Adding a stem to a full crown can still rearrange it.

## 2027-01-01 — The dahlia is one Meshy sculpt

- **Why.** The code-made open dahlia was a cup standing on a flat skirt, its petals straight facets, and the half-open one looked like a water lily.
- **What.** One Meshy job, 10 credits, one image. One printed part in the petal color on the green sepal star, with the rib hole in its solid heart. Open, half-open and bud are the same sculpt, like the daisy, and petal width no longer changes it.
- **Simplifying rippled the underside**, which left 206 mm² of the first layer in the air. `pack_app.py` now presses the lowest 0.35 mm flat when that happens: 1.6 mm² left.
- **Garden mix** was settled again. It prints 62 parts, 22 fewer, because it has one foliage spray where it had three baby's breath sprigs.
- **Not checked:** no physical print yet.

## 2027-01-01 — The peony joins the set

- **Why.** It is the best-known full bloom the set lacked, and it can be the focal flower of a bouquet where the rose is not wanted.
- **What.** One Meshy job, 10 credits, two images (the first looked like a lotus and was rejected before Meshy). One printed part, 70 mm, blush by default, on the green sepal star. Open, half-open and bud are the same sculpt at different sizes.
- **Sealed hollows.** The sculpt had 13 tiny closed hollows in its creases, 1.5 mm³ in all. `pack_app.py` fills them. It still refuses a second body or a hollow over 2 mm³.
- **Cost to print.** It is the heaviest Meshy bloom made for this set: 32 g and 98 minutes at 70 mm.
- **Not checked:** no physical print yet.

## 2027-01-01 — The ranunculus is one Meshy sculpt

- **Why.** The code-made one was a cone of blunt tiles. A real ranunculus is a ball of thin petals wrapped tight round a button, and nine ready-made bouquets use it.
- **What.** One Meshy job, 10 credits, one image. One printed part, 50 mm, on the green sepal star. Open, half-open and bud are the same sculpt at different sizes, and petal width no longer changes it.
- **Made to print.** The petals were 0.7 to 1.1 mm thick and stood apart with deep, narrow slots between them. They are now 0.3 mm thicker, and the slots are filled from 3 mm below the rims, where nobody sees it.
- **Simplifying.** `pack_app.py` now merges the fill's stair steps before it simplifies. That keeps 45° slopes at 45° with fewer faces. Parts already in the app were not repacked, so saved bouquets keep their shapes.
- **Head weights.** `HEAD_GRAMS` for the ranunculus and the peony comes from the slicer. The volume estimate used before says 40 to 60% too much for solid blooms.
- **Ready-made bouquets.** Every one with a ranunculus or a peony was settled again and looked at. Quiet white and large-daisies got new seeds. The same seed settles differently in Node and in Chrome, so pick seeds from Node's results, as `solve-ready-made.mjs` makes them.
- **Not checked:** no physical print yet.

## 2027-01-01 — The cosmos is one Meshy sculpt, and no flower is code-made any more

- **Why.** The code-made one had eight separate paddles with see-through gaps, teeth like a saw and a smooth egg for a centre.
- **What.** One Meshy job, 10 credits, one image, cut in two like the daisy: a petal ring in the flower's color and a yellow beaded centre.
- **A hole nothing caught.** The first fit had a pinhole in the top of the centre: the sculpt was low and the socket's pointed roof broke through it. It was one watertight body and sliced without warnings, so only the picture showed it. The flower is now 1.4 times taller, this socket has a flatter roof, and `pack_app.py` refuses a part with under 0.8 mm over its socket.
- **The daisy centre has only 0.4 mm there.** It is not open, but it is thin. It was left alone because shipped flowers keep their shapes. Repacking it is free.
- **Less code.** The recipes that drew code-made heads (`HEADS`, `vary`, `spread`, `CORES`) are gone from `model.js`. Only the sepal star and the hidden joints are still drawn by code.
- **Not checked:** no physical print yet.

## 2027-01-01 — The dahlia, peony and ranunculus come apart, and a flower can have two colors

- **Why.** Every flower is built from parts that press together, but these three were one-piece blooms on a sepal star.
- **What.** Each is now outer petals plus a heart, cut from the sculpts we already had (`flowers/fit/split_layers.py`). No credits, no images. The star and the outer petals slide over the peg and the heart grips it.
- **The cut follows the petals.** A plain cylinder sliced through petals and left tips in mid-air. The outline steps between petal rows instead, and a cut-off tip goes back to its petal. The ranunculus heart is 7% slimmer so it passes the outer rims.
- **Less grip.** The heart holds about 4.6 mm of peg, where a daisy centre holds 6 mm. It is never under 3 mm at any size. This is the first thing to check on a print.
- **`heart` is an optional second color** on these three. "Inside" in the flower's tag sets it. Left alone, both layers match, so old bouquets look the same.
- **Layouts did not change.** The layers collide as the whole bloom did, so stored layouts and saved bouquets stay valid and settling is no slower.
- **Checked.** One body each, 0 to 5.6 mm² unsupported, no overlap between layers, and no slicer warnings. No physical print yet.

## 2027-01-01 — Occasions replace Ready-made

- **Why.** Ready-made, the occasions and Show me three were three doors to the same bouquets, and an occasion gave only one.
- **What.** The Ready-made menu is gone. An occasion shows a small, a medium and a large bouquet with piece counts, and "Three more" gives others. Nothing repeats in six presses. Show me three still works without an occasion.
- The former ready-mades are recipes now (`RECIPES` in `ready-made.js`).

## 2027-01-01 — The wait shows the bouquet being made

- **Why.** Progress was a small note that was easy to miss, so a few seconds felt long.
- **What.** A pale cut-out of the actual bouquet in the middle of the stage, coloring in bloom by bloom (`ghost.js`). It shows when under 80% of the flowers stay; smaller edits keep the bouquet in view with a small pill. It feels shorter but is not faster. (Replaced the same day, see below. The 3 to 4 s first written here left out part of the wait: 30 new flowers take about 6 s.)
- **A picked flower always turns to the front.** The camera stopped 70° round, so clicking a flower at the back swung it out of sight.

## 2027-01-01 — The wait is the real bouquet, out of focus

- **Why.** The user found the cut-out ugly. It was flat clip art with sticker outlines, its see-through blooms piled into mush, and it matched nothing else on the page.
- **What.** `settle()` hands over where the stems are every 30 steps (`onDraft`). The 3D scene shows them under a blur that lessens with progress, and the stems glide on to their final places. `ghost.js` is gone.
- **Page load** opens on a small picture of the bouquet as it was left (`petal:look`, about 15 KB), or `first-look.webp` the first time.
- **Progress counts every try.** The line used to reach 100% and sit there for two seconds while the other tries finished.
- **No slower.** 30 new flowers take 6 to 7 s before and after.
- **Reloading no longer settles again.** The saved layout's key depended on the order of a flower's fields, which a reload changes. The key is sorted now, and leaves out the inside color, so changing that doesn't move a stem.

## 2027-01-02 — Baby's breath is picked like a flower, and Rose sets are gone

- **Why.** The user asked why the white ones can't be a flower, and found Rose sets odd with no sets for anything else. They dated from when Petal only had roses.
- **Baby's breath** has its own tile with - and +. It replaces None / Some / More in step 3. `filler` is now a number of sprigs; older bouquets and links still say 'none', 'some' or 'more'.
- **It still goes into gaps.** Sprigs never push a flower aside, so a bouquet has room for a few (1 to 12), and the tile says when it is full. It can't stand alone yet: the solver needs flowers to fit sprigs between.
- **Instant.** Looking for room takes 2 to 20 s, so the built-in bouquets carry theirs (`solve-ready-made.mjs`). After an edit, sprigs that still fit stay; the bouquet shows at once and missing ones follow.
- **The opening bouquet** is still the 30 roses, now with five sprigs. Its own two stood at the back, out of sight. Menu > New bouquet > Pink roses brings it back.
- **Known slow spot, not new.** Adding a rose to that crown can take 11 to 17 s, because all the stems have to settle again. (Fixed the same day, see below.)

## 2027-01-02 — An added flower finds a gap instead of settling everything again

- **Why.** Adding a rose to the 30-rose crown took 11 to 20 s. The new stem got 72 rough starting places, jammed, and the whole bouquet settled from nothing.
- **What.** `slotIn()` in `settle.js` looks for a clear path with a bloom level with its neighbours while every other stem stays put. With none quite clear, it takes the nearest (within 3 mm) and the neighbours move over. Removing a flower no longer retries leaves that didn't fit before. Adding a rose now takes about 2 to 5 s, removing one about 1 s.
- **Still starts over:** a big bloom added to a crown with no room for it, and a count that changes the vase's size. Settling a new bouquet gives exactly the same result as before.
- **Added flowers take the colors already there.** A rose added to pink roses used to come out red.

## 2027-01-02 — Every part of the interface reviewed

Four reviews (menu, steps, stage, pages after the builder). The choices worth keeping:

- **Menu** holds the bouquet's own actions: keep it, start another, help. View angles moved to one button by the zoom. Replay is "Watch it build".
- **Flower tag.** Controls first; the pieces diagram folds at its foot. The picked flower is outlined, and shows through the ones in front. Sizes are in cm. Under 1000 px the tag uses the sheet.
- **Typing a count** waits until you finish: "12" used to pass through 1 and lose flowers.
- **Send** offers the video, the gift file and a full-screen look. The link shows only when Petal is hosted, since one made on localhost opens nowhere else.
- **No printer?** The plan uses the smallest usual bed that fits the bouquet, and the brief says so.

## 2027-01-02 — Long baby's breath stems print as two pieces

- **Why not just shorter?** In the opening bouquet the sprays must clear a 245 mm vase, so their stems are 280 to 300 mm. Shorter ones would sink into it.
- **Now** a stem over 225 mm prints as two pieces and a separate green sleeve (8.4 mm wide, 24 mm tall) that they press into. No flower moved. The sleeve's ribs follow the joint test like every other joint, but it has not been printed yet.
- **Where the sleeve goes** is worked out per stem: the spot nearest the middle where it touches nothing, inside the vase if there is one. Every built-in bouquet has room (tested in `ready-made.test.mjs`).
- **Result.** The opening bouquet fits an A1 mini (16 plates) and an MK4S (10) without its vase. The 245 mm vase itself is still too tall for both.
