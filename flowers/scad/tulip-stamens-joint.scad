// Tulip stamens: rib socket from below into the drum plug (6 mm of peg above the cup floor + 0.4),
// flat 1.2 mm roof (short 5.6 mm bridge). Run from flowers/scad:
//   openscad -o ../out/tulip-stamens.stl tulip-stamens-joint.scad
use <../../scad/parts.scad>
difference() { import("../out/tulip-stamens-core.stl"); rib_hole(depth = 6.4); }
