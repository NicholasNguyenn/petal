# Hand-tied loose bouquet — 2026-11-30

The Loose bouquet option now reuses the receiving card's folded kraft paper and ribbon. Rigid stems pass through a compact spiral grip, preserving all flower mount positions, stem lengths, bends and joints. The vase has its own cached poses and remains reversible. Paper clearance samples actual indexed triangles, and the landing image uses paper as a depth mask. Saved export poses retain the hand-tied marker, so receiving cards do not pinch them a second time. Real paper and ribbon are finishing materials, not STL parts.

The legacy bucket starts hidden; no vessel is shown until a nonempty bouquet is ready. Repeated mode updates preserve the bouquet's vertical grounding.

## Verification

- New hand-tie tests: mixed daisy/tulip/lavender and a 12-rose crown; deterministic poses, no base mutation, same printable pieces, exact stem endpoints, unit orientations and 8.5 mm grip-point spacing.
- Builder state, guided builder, paper clearance, gift data, portable gift, floral mesh and portable runtime tests passed.
- Asset build passed. All 5 HTTP and 4 print-export checks passed. The HTTP checks required local socket permission; the initial restricted run was rejected by Windows, and the permitted rerun passed.
- Browser: loading screenshot shows no old stand; 12-rose desktop paper, vase-to-wrap switching, and 390 px iframe (375 px usable body) with no horizontal overflow. No app error/warning logs in checked tabs.
- Main saved design: all 31 flowers retained, Loose bouquet selected, fitted paper visible, ready Share or print button and no console errors. Open on port8779.

## Limits

The tight grip is a presentation/assembly prototype, not a contact-free physical solver. It recomputes and displays remaining capsule contacts instead of inheriting the vase's collision result. For example, the gathered 12-rose fixture retains predicted contacts. No new claim of print stability or joint fit; use the existing small-print workflow and adjust the physical tie. No SCAD or printable geometry changed in this task. Full slow geometry suites were not repeated for these pose/presentation changes.
