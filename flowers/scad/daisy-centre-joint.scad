// Daisy centre cut from the whole-daisy sculpt: rib socket from below, 6 mm deep (peg above the 2 mm ring floor),
// with the cone roof from center() so it prints dome-up without bridging. Run from flowers/scad:
//   openscad -o ../out/daisy-whole-centre-55mm.stl daisy-centre-joint.scad
use <../../scad/parts.scad>
PEG_L = 8; LAYER = 2; HOLE_D = 5.6; ROOF_D = 1.6;
difference() {
  import("../out/daisy-whole-centre-core-55mm.stl");
  rib_hole(depth = PEG_L - LAYER + 0.4);
  translate([0, 0, PEG_L - LAYER + 0.39]) cylinder(d1 = HOLE_D, d2 = ROOF_D, h = (HOLE_D - ROOF_D) / 2 + 0.01, $fn = 48);
}
