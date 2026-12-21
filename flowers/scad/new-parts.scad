// New parametric pieces for multicolour flowers (preview; not yet in the app).
use <../../scad/parts.scad>
PEG_L = 8; LAYER = 2; HOLE_D = 5.6;
$fn = 32;

// Angled connector + the daisy's sculpted calyx cup (Meshy; fit/fit_bracts.py puts its seat on the connector top,
// z 20, with its underside filled at 45 degrees). The cup is cut back around the socket and the incoming stem's
// path, so it can't block the joint at any head angle (the mouth is at x = -15 tan(angle / 2), z 5).
module bract_connector() {  // head_connector() uses HEAD_ANGLE = 70 from parts.scad; the cut below assumes the same angle
  angle = 70;
  head_connector();
  difference() {
    import("../out/daisy-bracts-cup.stl");
    translate([-15 * tan(angle / 2), 0, 5]) rotate([0, angle, 0]) translate([0, 0, -60]) cylinder(r = 4.4, h = 60 + 8.9);
  }
}

// Angled connector whose column swells into the bloom's foot, so the green under a tulip reads as the
// stem's receptacle. The flare's slope grows to 45° at the top (r 4 -> R over 2(R-4) mm): no supports.
// R sits just inside the bloom's foot radius so no ledge shows (open cup 10, half cup 8.6).
module flare_connector(R = 9.8) {
  h = 2 * (R - 4);
  head_connector();
  translate([0, 0, 20 - h]) rotate_extrude($fn = 96)
    polygon(concat([[0, 0]], [for (t = [0 : 0.05 : 1]) [4 + (R - 4) * t * t, t * h]], [[0, h]]));
}
