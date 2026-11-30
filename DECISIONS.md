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
