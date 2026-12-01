// Print test 5 (prototype): thin flowers that stay thin down to the connector.
// The whole flower (stem and blooms) prints lying flat, so a 4 mm stem can be long and can curve in its own
// plane. Its bottom tab slides into a foot: a short upright piece that sits on an insert peg below the
// bucket rim, out of sight. The slot only fits one way, so the curve faces outward.
// Original Petal shapes only; nothing here is a LEGO part.
use <../../scad/parts.scad>
part = "lavender";
$fn = 32;
W = 4;         // stem width, in the plane of the curve
T = 3.2;       // stem thickness, printed flat: 16 layers at 0.2 mm
TAB = 9;       // straight tab at the bottom, into the foot
GAP = 0.15;    // clearance per side in the foot's slot
STEM_D = 8;

// A stem lying on the bed: a flat-bottomed rod with a rounded top, along an arc that turns `bend` degrees
// over its length. Points come back so blooms can sit on the curve.
function arc_pt(len, bend, s) = let(r = len / (bend * PI / 180), a = bend * s / len)
  bend == 0 ? [0, s] : [r - r * cos(a), r * sin(a)];
module flat_stem(len, bend) {
  for (k = [0 : 23]) hull() for (s = [k, k + 1] * len / 24)
    translate(arc_pt(len, bend, s)) scale([W / 2, W / 2, T]) intersection() { sphere(d = 2); translate([-1, -1, 0]) cube(2); }
  translate([-W / 2, -TAB, 0]) cube([W, TAB + 0.5, T]);
}

// Lavender: a curving stem with flat buds on both sides of its top 70 mm, a bud at the tip.
module lavender_flat(len = 170, bend = 18) {
  flat_stem(len, bend);
  for (k = [0 : 15]) let(s = len - 70 + k * 4.4, p = arc_pt(len, bend, s), side = k % 2 ? 1 : -1)
    translate(p) rotate(-bend * s / len) translate([side * 2.6, 0, 0]) scale([1, 1.5, 1]) cylinder(d = 4.2 - k * 0.08, h = T, $fn = 16);
  translate(arc_pt(len, bend, len)) scale([1, 1.4, 1]) cylinder(d = 3.6, h = T, $fn = 16);
}

// Baby's breath: a curving stem with side branches in its plane, each ending in a few flat blossoms.
module blossom() { for (i = [0 : 4]) rotate(i * 72) translate([1.6, 0, 0]) cylinder(d = 3, h = T * 0.8, $fn = 12); cylinder(d = 2.4, h = T * 0.8); }
module sprig_flat(len = 150, bend = 14) {
  flat_stem(len, bend);
  for (b = [[0.55, 35, 34], [0.7, -40, 30], [0.85, 30, 24], [1, 0, 0]]) let(s = b[0] * len, p = arc_pt(len, bend, s))
    translate(p) rotate(-bend * s / len) {
      rotate(b[1]) translate([-1, 0, 0]) cube([2, b[2], T * 0.7]);
      rotate(b[1]) for (c = [[0, b[2]], [-4, b[2] - 5], [4, b[2] - 4], [-2, b[2] + 4], [3, b[2] + 3]]) translate(c) blossom();
    }
}

// The foot: a ribbed hole for the insert peg below, a keyed slot for the tab above. 8 mm wide like the
// stems; it sits on the insert, 13 mm below the bucket rim.
module foot() {
  difference() {
    cylinder(d = STEM_D, h = 18);
    rib_hole();
    translate([-W / 2 - GAP, -T / 2 - GAP, 18 - TAB + 0.5]) cube([W + 2 * GAP, T + 2 * GAP, TAB]);
  }
}

// Render only: a foot on a peg stub, with the lavender standing in it (flat piece turned upright).
module standing() {
  color("#2c4a3a") translate([0, 0, -6]) cylinder(d = 30, h = 6);
  color("#3f7a4e") foot();
  color("#7d5bbf") translate([0, T / 2, 18 - TAB + 0.5 + TAB]) rotate([90, 0, 0]) lavender_flat();
  color("white") translate([24, T / 2, 0]) { color("#3f7a4e") foot(); translate([0, 0, 18 - TAB + 0.5 + TAB]) rotate([90, 0, 0]) sprig_flat(); }
}

if (part == "lavender") lavender_flat();
else if (part == "sprig") sprig_flat();
else if (part == "foot") foot();
else if (part == "standing") standing();
