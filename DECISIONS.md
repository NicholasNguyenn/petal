# Product decisions

## 2026-11-29 — Local, account-free core

Petal is a bouquet editor with a deterministic request reader, a digital gift experience, and a checked 3D-print kit planner. Keep vanilla JavaScript/Three.js and Python/OpenSCAD. No paid AI, email, account or payment service is needed. Alternative: connect a hosted model and delivery backend. Reason: the complete local workflow should work without credentials, billing or external accounts. The older course proposal remains historical context.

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
- The builder leads with the bouquet and three suggested changes. Keep selected-flower actions contextual, including removal. Place the printed inventory and technical checks under optional details and camera/build controls under Views & build. Keep the preview retry button outside those details so an error recovery action is never hidden.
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
