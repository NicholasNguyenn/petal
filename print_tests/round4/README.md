# Print test 4: the app's flowers as printable heads

Nicholas prefers the look of the app preview over the brick-built pieces from test 3. This test checks whether that look can be printed. The petals use the same surface as `app/garden.js` (`petalGeo`), ported to OpenSCAD, so a printed petal matches the one on screen.

`trio.png` shows the result. Original shapes only; nothing here is a LEGO part. Nothing has been printed.

## What had to change to print without supports

A petal shell prints cleanly only if it rises at least about 45° from the bed, or lies flat on it.

| Flower | App | Printed |
|---|---|---|
| Rose | 22-petal spiral, tilts 22–86° | Same spiral with tilts squeezed into 48–78°, so it opens a little less. Tip droop and edge ruffle are dropped: the ruffle alone added 135 mm² of overhang |
| Tulip | 3 + 3 petals at 72° and 79° | As in the app |
| Daisy | 2 rows of 13 petals at 4° and 14° | Printed flat; each petal's cup stays as relief on top, and the second row stands 1 mm prouder |

Both shell heads also get extra thickness on steep, cupped edges. The app measures thickness straight down, which left about 20% of the rose's surface under 0.8 mm. With the extra thickness it's about 10%: feather edges and places where petals cross.

## Pieces

Each head is one piece, so it is one color. It goes on a stem's peg with the test 3 connector.

| File | Color | Notes |
|---|---|---|
| `rose_head.stl` | red | Goes over test 3's green `rose_sepals` |
| `tulip_head.stl` | pink | |
| `daisy_petals.stl` | white | Thin layer under test 3's `daisy_center` |

Use these instead of test 3's rose and daisy heads. The base, stems, leaf ring, fit coupon and peg from test 3 stay the same.

| Piece | Overhang | Bambu estimate |
|---|---|---|
| rose_head | 161 mm², almost all inside the bloom within 14 mm of the center. The outer petals have under 5 mm² | 54 min, 15.2 g |
| tulip_head | 87 mm² | 44 min, 11.7 g |
| daisy_petals | 1 mm² | 24 min, 8.6 g |

Every piece is closed and a single body, and all slice with no warnings (stand-in X1 Carbon PLA profile). The overhang figures include each hole's 25 mm² ceiling bridge.

## Known risks
- **Rose inner petals:** they curl over the center and may sag or string.
- **Feather edges:** about 10% of the petal surface is under 0.8 mm, and the slicer may drop the thinnest rims.
- **One color per head:** the app's darker rose heart would need the spiral split into nested rings that press together. That is not built.

## Regenerate

```bash
python print_tests/round4/make.py
SLICE_SRC=print_tests/round4 python print_tests/round1/slice/slice.py
```
