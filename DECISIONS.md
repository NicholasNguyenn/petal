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

Retain Three.js0.160.0, the version already used, and include only its needed modules with the MIT license. Use pinned esbuild0.25.12 only to package gifts; no framework or runtime account is introduced. Alternative: keep CDN-only scripts or migrate frameworks. Reason: offline gifts and the local editor must not depend on a live CDN. Optional web fonts have system fallbacks.
