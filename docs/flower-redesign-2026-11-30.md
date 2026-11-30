# Flower redesign verification — 2026-11-30

The actual flower recipes changed, including preview meshes, collision shapes and OpenSCAD output. The existing rose crown and whole-stem transfer remain in use. Claude's uncommitted tulip work was preserved and extended to remove the oversized closed-cup support warning.

## Shape changes

- **Lavender:** nine whorls, each with three tapered planar florets, plus a terminal bud. Small alternating offsets/turns and gaps expose the stem between clusters. The part remains a flat, single-piece print. Its flowered face is clocked toward the front in loose arrangements.
- **Tulip:** broad cupped petals in two overlapping three-petal rings. The internal support cup stays inside the flower. Above 45 mm, half-open/closed cups gradually ease their curl and support their roots; above 60 mm that correction stays fixed. Tapered tips and the previously approved 100% width limit remain.
- **Daisy:** alternating long/short rays, a shorter inner cushion in the double form, and gentle lengthwise cupping with a bed-backed underside. The center is a taller textured gold dome with supported nubs and a sloping socket roof.

## Real STL checks

`serve.build_piece` checked the actual recipes from `app/model.js`. All listed cases were closed, one body and bed-flat, with no support warning. The validator reports tiny steep surfaces around joints as residual overhang; its warning threshold is 10 mm².

| Piece / cases | Residual overhang, mm² |
|---|---:|
| Daisy open / single / young at 55 mm | 0 / 0 / 0 |
| Daisy 40 mm narrow tight / 110 mm wide relaxed | 0 / 0 |
| Tulip 45 mm open / half / bud, classic | 3.0 / 6.3 / 8.3 |
| Tulip 110 mm open / half / bud, classic | 7.9 / 7.5 / 6.0 |
| Tulip matrix: 45/50/60/110 mm × three stages × 0.75/1 widths × classic/tight | all 48 cases below threshold |
| Lavender 165 mm straight / 240 mm curved 20° / 300 mm straight | 0 / 0 / 0 |
| New daisy center, including final socket roof | 4.1 |

The old large bud reported 39.5 mm²; it now reports 6.0 mm². The old daisy center reported 38.4 mm²; the final design reports 4.1 mm². No support warning is hidden or suppressed.

## Regression checks

- `app/floral.test.mjs`: equality of shared print/profile constants, taper, sampled lavender cylinder/frustum surfaces contained by collision shapes on 60–300 mm stems at 0/20/35°, actual preview mesh taper/bed-backed rays, supported daisy curvature and at least 1.2 mm above the center socket roof.
- Existing model tests: sampled printed petal surfaces in collision shapes across species, stages, forms and sizes; quantity, bounds and request behavior, including the tulip width cap.
- `test_bouquet.test_floral_redesign`: real meshes from app recipes at 40/110 mm daisies and 45/110 mm tulips, each stage/classic/tight, plus the center and three lavender lengths/curves.
- All 20 JavaScript suites pass, including the existing rose crowns and deterministic loose-settling checks. The original 12 Python geometry checks, the new floral mesh regression and all nine HTTP/export checks pass.
- Browser: catalogue and assembled mixed bouquet checked; each redesigned flower picked through the complete-stem flight without duplicate/leftover images. A 390 px phone view has no horizontal overflow.

These checks do not replace a physical print. Test the material and keyed joint before a full bouquet; use the existing vase calibration for fit and stability.
