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

// Tulip stamen cluster: presses onto the 6 mm of peg left above a 2 mm petal floor, like the daisy centre.
// Six filaments with anthers round a three-lobed pistil, one colour.
module stamens(n = 6) {
  difference() {
    cylinder(d1 = 9, d2 = 6, h = 7.5);
    translate([0, 0, -0.01]) cylinder(d = HOLE_D, h = PEG_L - LAYER + 0.4);
  }
  for (i = [0 : n - 1]) rotate(i * 60) {
    hull() { translate([2.2, 0, 7]) sphere(0.8); translate([4.2, 0, 15]) sphere(0.8); }
    hull() { translate([4.1, 0, 14.6]) sphere(1.05); translate([4.7, 0, 18.6]) sphere(0.9); }
  }
  cylinder(d = 2.6, h = 15);
  for (i = [0 : 2]) rotate(i * 120 + 30) hull() { translate([0, 0, 15]) sphere(1.2); translate([1.6, 0, 16.2]) sphere(1); }
}
