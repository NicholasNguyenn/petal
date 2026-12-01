# Print test 1: curved petals

Question: how much of the curved-petal look survives on a real printer?

Load the `.stl` files into Bambu Studio without rotating them, since they're already in print orientation. Use 0.20 mm layers and **no supports**. One color is fine for all of them.

| File | What it tests | Time | Weight | Overhang (mm²) | Prediction |
|---|---|---|---|---|---|
| `daisy_ring_flat.stl` | 13 petals fused, flat back | 19 min | 7.8 g | 0 | Most likely to print cleanly; the question is whether it still looks pretty |
| `daisy_center.stl` | Domed center with 1.9 mm bumps | 5 min | 0.9 g | 9.6 | Bumps may blur together |
| `rose_ring.stl` | 5 overlapping petals fused, one bowl | 16 min | 5.3 g | 28.5 | Thin seams where petals overlap (about 0.33 mm) |
| `tulip_ring.stl` | 3 steep petals fused | 25 min | 7.7 g | 59.2 | Inward-curving tips may droop or look rough |
| `daisy_petal_standing.stl` | Single petal standing on a foot | 7 min | 0.7 g | 0 | Smoothest faces; might snap or wobble while printing |
| `daisy_petal_lying.stl` | Single petal on its curved back | 3 min | 0.6 g | 244.5 | Worst underside; likely needs supports |

If you're short on time, print `daisy_ring_flat` and `rose_ring` first.

## What's been checked

- All six are closed meshes in one body, and all slice with no warnings in Bambu Studio's engine (`slice/slice_results.json`).
- Time and weight come from a stand-in profile: X1 Carbon, 0.4 mm nozzle, Bambu PLA Basic, 0.20 mm layers.
- Predictions are guesses from the geometry. Nothing has been printed.
- This tests shape only: hubs are solid, and there are no connectors.
- These are test versions, slightly different from the look study. Petals are thicker, the rose layer is steeper (56° instead of the look study's 46°), and the daisy ring has a flat back.

## Results to record

For each piece, note the printer and filament used, then:

1. Did it finish without failing?
2. How does the underside look: clean, rough, or stringy?
3. Any broken or missing bits, especially thin edges and petal tips?
4. How pretty is it in your hand, from 1 to 5?

Photos of the top and underside go in this folder. They're the evidence for your slides.

## Regenerate

```bash
python print_tests/round1/make.py
python print_tests/round1/slice/slice.py
```

## Results, 2026-11-03

Printed by Nicholas on a Bambu printer, normal Bambu PLA settings, single green PLA. Photos are in `photos/`.

| Piece | Printed? | Verdict |
|---|---|---|
| daisy_center | Yes, bumps crisp | Best result. The prediction that the bumps would blur was wrong. |
| daisy_petal_standing | Yes, smooth | Prints well, but the shape reads as a paddle and the neck is very thin. |
| tulip_ring | Yes | Recognizable as a tulip; stringing between parts. |
| rose_ring | Yes | Reads as a pentagonal cup. Fused overlaps print as shallow ridges, and the rim is ragged. |
| daisy_ring_flat | Yes | Clean but flat, cookie-cutter look. |
| daisy_petal_lying | Yes | Plain flat petal; underside not photographed. |

Nicholas's judgement: the petals are ugly.

What this test shows:
- Printing these shapes without supports works.
- Fusing petals into one piece removes the overlapping depth that made the renders pretty.
- The teardrop petal outline is too crude.
- 2.4 mm petals look chunky.
- Stringing comes from travel moves between tall parts. Printing parts separately or drying the filament should help; neither has been tested.
