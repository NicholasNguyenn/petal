// Half-open tulip: cut the keyed rib socket into the fitted mesh. openscad -o ../out/tulip-half-36mm.stl tulip-half-joint.scad
use <../../scad/parts.scad>
difference() { import("../out/tulip-half-36mm-core.stl"); rib_hole(); }
