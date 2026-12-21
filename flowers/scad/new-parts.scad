// New parametric pieces for multicolour flowers (preview; not yet in the app).
use <../../scad/parts.scad>
PEG_L = 8; LAYER = 2; HOLE_D = 5.6;
$fn = 32;

// Angled connector + a ring of green bracts under the petal layer. Bracts rise ~49° so they print without supports,
// and stop below the connector top (z = 20) so the petal layer still sits flat on it.
module bract_connector(n = 10) {
  head_connector();
  for (i = [0 : n - 1]) rotate(i * 360 / n + 15)
    hull() { translate([3.6, 0, 12.6]) scale([0.7, 2.6, 1]) sphere(0.9); translate([7, 0, 16.6]) scale([0.7, 2.2, 1]) sphere(0.9); translate([9.6, 0, 19.4]) sphere(0.5); }
}
