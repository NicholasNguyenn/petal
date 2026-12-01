# Print test 3: stack connectors and brick-built pieces

Nicholas adopted the brick-built botanical style from the reference builds (Mecabricks recreations of LEGO Botanical sets). He chose stack connectors because clip fits vary too much between prints. These are original Petal pieces, not LEGO parts. This test supersedes print test 2.

**How the joint works:**
- A round 5 mm peg, 8 mm long, pushes into a 5.6 mm hole with three crush ribs.
- The ribs squash slightly, so the fit stays snug even when a printer runs a little over or under size.
- Thin 2 mm layers (petal discs and leaf rings) slide over a peg. Put at most one thin layer on each joint.

`assembled.png` shows the intended result, and `rose.png` and `daisy.png` show close-ups. Original sizes and shapes; nothing here is copied from LEGO.

## What to print

Print every piece flat side down, as exported, with **no supports**. Colors are suggestions.

| File | Copies | Color | Notes |
|---|---|---|---|
| `fit_coupon.stl` + `test_peg.stl` | 1 each | any | Print and test these first |
| `base.stl` | 1 | gray | Display base with two pegs |
| `stem_segment.stl` | 2 | green | Hole at the bottom, peg on top |
| `y_branch.stl` | 1 | green | Its arm leans 30°, which prints without supports |
| `leaf_ring.stl` | 1 | green | Thin layer |
| `daisy_petals.stl` | 1–2 | white | Thin layer: 8 long petals, with 8 shorter, slightly raised ones between them |
| `daisy_center.stl` | 1–2 | yellow | Low nubbed dome |
| `rose_sepals.stl` | 1 | green | Thin layer: a five-point star under the rose |
| `rose_outer.stl`, `rose_inner.stl`, `rose_bud.stl` | 1 each | reds, darkest outside | Stacking tiers. Petals curve around the center, so the tiers close into a cup |

Bambu Studio's engine estimates about 1 hour 53 minutes and 33 g for one of each, printed alone, using a stand-in X1 Carbon PLA profile. All pieces slice with no warnings.

## Fit test first

1. Push the test peg into each coupon hole. They're labeled 3, 4 and 5, for rib heights of 0.3, 0.4 and 0.5 mm.
2. Pick the hole that goes in with firm thumb pressure, holds, and comes back out without breaking anything.
3. The other parts use 4. If 3 or 5 fits better, tell me and I'll change one number (`RIB`) and re-export.

## Assembly

1. **Rose stem:** base center peg, then a stem segment, then the leaf ring, then a second stem segment.
2. **Rose head:** on that top peg, the green sepals, then the outer tier, inner tier and bud.
3. **Daisy:** base side peg, then the Y-branch. On its top peg, the daisy petals and then the center. Its side arm can take a second daisy if you print two.

## Known risks

- **Rose seams:** where neighboring petals cross, the mesh leaves slivers thinner than a nozzle line (5th-percentile thickness 0.66 mm on the inner tier, 0.85 mm on the bud). The slicer drops them, so expect small ridges at the seams, not holes. The petals themselves are 1.2–1.3 mm.
- **Daisy center nubs:** the outer ring sits on the dome's steep side, so each nub has a ledge under 1 mm wide (about 14 mm² in total).
- **Hole ceilings:** every peg hole has a short bridge at its top, about 25 mm² each.
- **Pegs:** they print upright, so their layers run across the peg. Strength under bending is untested.
- **Stability:** the base's pegs aren't sized for the weight of a full bouquet.

Nothing has been printed yet, so fit, strength and looks are all unknown.

## Results to record

1. Which coupon hole fit best?
2. Do the pieces stack and stay put? Do the thin layers spin freely when they should?
3. Did any peg snap during assembly or after a few cycles?
4. **Most important:** is it pretty? Photos from the side and from above.

## Regenerate

```bash
python print_tests/round3/make.py
SLICE_SRC=print_tests/round3 python print_tests/round1/slice/slice.py
```
