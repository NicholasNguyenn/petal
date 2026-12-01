# Print test 2: one rose from separate petals

Test 1 showed that fused petal rings lose their overlapping depth and that the teardrop petal shape looks crude (`../round1/README.md`). This test builds one rose from separate petals that slot into a hub at their angles:
- **Petal shapes:** broader, with wavy rims, a small notch at the tip, and outer tips that curl outward.
- **Thickness:** 1.6–1.7 mm at the center and 1.0–1.25 mm at the edges, down from 2.4 mm.

The renders `assembled.png` and `assembled-top.png` show how it should look once assembled.

## What to print

Use red PLA if you have it, since color affects how the result reads, and **no supports**.

| File | Copies | Notes |
|---|---|---|
| `outer_petal.stl` | 5 | Stands on its tab. Turn on a brim, because the footprint is small. |
| `middle_petal.stl` | 5 | Same as the outer petal. |
| `bud.stl` | 1 | Stands upright on its base. |
| `hub.stl` | 1 | Green if you can. Its angled slots may need a little cleanup. |
| `fit_coupon.stl` | 1 | Slots at 0.10, 0.15 and 0.20 mm gap per side. |

Bambu Studio's engine estimates about 2 hours and 18 g if each piece is printed alone. One combined plate should be faster. These numbers come from a stand-in X1 Carbon PLA profile.

**To avoid the strings from test 1:** print the petals together and the hub and bud separately, or dry the filament. Neither has been tested.

## Assembly

1. Fit-test first: push one petal's tab into each coupon slot, and note the loosest slot that still holds.
2. Press the 5 outer petals into the hub's low slots, cupped side facing inward.
3. Press the 5 middle petals into the upper slots.
4. Push the bud onto the peg on top.

If the tabs are too tight or too loose, tell me the coupon number that fit. The slot gap is a single setting in `pieces.scad`.

## What's been checked

- Every piece is one closed body, and all slice without warnings.
- The petals print standing, the orientation that gave the smoothest faces in test 1.
- **The checker had a bug.** It counted sealed air pockets inside the bud as separate pieces. It now counts only outward-facing shells as bodies and reports pockets separately, with a test. The bud core was also filled so no pockets remain.

## Known risks

- **Fragile tips:** the bud's tight petal tips and the middle petals' edges measure thinnest, 0.4–0.5 mm by ray sampling, which reads low near edges. They may come out ragged.
- **Hub slots:** the hub has the most overhang, 146 mm². That comes from the ceilings of its angled slots, which have to bridge.
- **Bud from above:** seen from straight above, a few bud petal edges still poke up.

Nothing has been printed or assembled. Fit, strength and looks are all unknown until you print it.

## Results to record

1. Which coupon slot fits best?
2. Did any petal fall over or snap while printing?
3. Does it assemble, and does it stay together?
4. **Most important:** is it pretty, compared with test 1? Photos from the side and from above.

## Regenerate

```bash
python print_tests/round2/make.py
SLICE_SRC=print_tests/round2 python print_tests/round1/slice/slice.py
```
