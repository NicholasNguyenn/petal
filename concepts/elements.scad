// Look-only concept: flowers composed from a small library of original, flat-printing pieces
// that clip onto bars, in the brick-built botanical style. Not print-checked.
// None of these are LEGO parts; sizes are Petal's own.
$fn = 32;
BAR = 3.2;   // stem and hub bar diameter

// ---- the element library ----
module clip() {  // C-clip that snaps onto a bar; every petal and leaf ends in one
  rotate([90, 0, 0]) difference() {
    cylinder(d = BAR + 2.4, h = 3, center = true);
    cylinder(d = BAR, h = 4, center = true);
    translate([0, -BAR, 0]) cube([BAR * 0.8, BAR * 2, 4], center = true);
  }
}

module bar(len) { rotate([0, 90, 0]) cylinder(d = BAR, h = len); }

// Flat petal tile with a crisp chamfered rim and a center crease.
module petal_tile(l = 14, w = 8, t = 1.6) {
  translate([0, 0, -t / 2]) difference() {
    hull() {
      translate([2, 0, 0]) cylinder(d = w * 0.45, h = t);
      translate([l - w / 2, 0, 0]) cylinder(d = w, h = t);
    }
    translate([l * 0.35, -0.35, t - 0.4]) cube([l * 0.55, 0.7, 1]);
  }
  clip();
}

// Single-curve petal: a slice of a cylinder, so every layer of a print is the same arc.
module curved_petal(l = 16, w = 14, r = 9, t = 1.4) {
  intersection() {
    translate([0, 0, r]) rotate([0, 90, 0]) difference() {
      cylinder(r = r + t, h = l);
      translate([0, 0, -1]) cylinder(r = r, h = l + 2);
    }
    hull() {
      translate([1, -2, -2]) cube([1, 4, 30]);
      translate([l - w / 2, 0, -2]) cylinder(d = w, h = 30);
    }
  }
  clip();
}

module leaf_plate(l = 30, w = 9) {
  translate([0, 0, -0.8]) difference() {
    hull() {
      translate([1, 0, 0]) cylinder(d = 2.5, h = 1.6);
      translate([l * 0.45, 0, 0]) scale([1, w / l * 2.2, 1]) cylinder(d = l * 0.45, h = 1.6);
      translate([l, 0, 0]) cylinder(d = 0.8, h = 1.6);
    }
    translate([3, -0.3, 1.2]) cube([l * 0.8, 0.6, 1]);
  }
  clip();
}

// Round plate with a ring of nubs: daisy and sunflower centers.
module nub_plate(d = 10, rings = 2) {
  cylinder(d = d, h = 1.8);
  for (r = [0 : rings], i = [0 : max(1, r * 6) - 1])
    rotate(i * 360 / max(1, r * 6) + r * 15) translate([r * d / (2 * rings + 1.6), 0, 1.8]) cylinder(d = 1.6, h = 1, $fn = 12);
}

// Five-petal blossom on a short stalk: the filler piece.
module tiny_flower() {
  for (i = [0 : 4]) rotate(i * 72) translate([1.6, 0, 0]) scale([1, 0.7, 1]) cylinder(d = 3.2, h = 1);
  translate([0, 0, 1]) sphere(d = 1.6);
}

// A hub: a stub of stem with bars at a fixed tilt, where petals clip on.
module hub(n, tilt, len = 4) {
  cylinder(d = 6, h = 3, center = true);
  for (i = [0 : n - 1]) rotate(i * 360 / n) rotate([0, -tilt, 0]) bar(len);
}

// ---- flowers composed from those pieces ----
module ring(n, tilt, phase = 0, at = 4) {
  for (i = [0 : n - 1]) rotate(phase + i * 360 / n) translate([at * cos(tilt), 0, at * sin(tilt)]) rotate([0, -tilt, 0]) children();
}

module rose(c1, c2, c3) {
  color("#2f7d46") hub(5, 20);
  color(c1) ring(5, 22) curved_petal(17, 15, 9);
  color(c2) translate([0, 0, 2]) ring(5, 55, 36, 3) curved_petal(14, 13, 7);
  color(c3) translate([0, 0, 4]) ring(4, 78, 10, 1.8) curved_petal(11, 10, 5);
}

module daisy(c) {
  color("#2f7d46") hub(8, 5);
  color(c) ring(8, 4) petal_tile(14, 7);
  color(c) translate([0, 0, 1.2]) ring(8, 10, 22.5) petal_tile(12, 6.5);
  color("#f5c518") translate([0, 0, 1.5]) nub_plate(10);
}

module tulip(c1, c2) {
  color(c1) ring(3, 74) curved_petal(20, 16, 8);
  color(c2) translate([0, 0, 1]) ring(3, 80, 60, 3) curved_petal(19, 15, 7);
}

module sunflower() {
  color("#f2b21f") ring(12, 2) petal_tile(13, 6);
  color("#f7c834") translate([0, 0, 1.1]) ring(12, 8, 15) petal_tile(11, 5.5);
  color("#5a3417") translate([0, 0, 1.6]) nub_plate(14, 3);
}

module filler_sprig(c) {
  color("#3f8a5c") translate([0, 0, -40]) cylinder(d = 1.6, h = 82);
  for (k = [0 : 5]) translate([0, 0, 22 + k * 4]) rotate(k * 140) {
    color("#3f8a5c") rotate([0, 60, 0]) cylinder(d = 1.2, h = 6);
    color(c) translate([5 * sin(60), 0, 5 * cos(60) + 1]) tiny_flower();
  }
}

module stem(h) { color("#2f7d46") translate([0, 0, -h]) cylinder(d = BAR, h = h); }

module flower_on_stem(h, lean = 0, turn = 0) {
  rotate(turn) rotate([0, lean, 0]) {
    stem(h);
    color("#4d8f58") translate([0, 0, -h * 0.55]) rotate([0, -35, 30]) leaf_plate(30, 10);
    color("#4d8f58") translate([0, 0, -h * 0.7]) rotate([0, -40, 200]) leaf_plate(26, 9);
    children();
  }
}

// A small bouquet laid out for the render.
translate([0, 0, 0]) flower_on_stem(60) rotate([20, 0, 0]) rose("#c21f3c", "#d42e4e", "#e04c62");
translate([-24, 6, -8]) flower_on_stem(56, -14, 0) rotate([25, 0, 0]) daisy("white");
translate([24, 4, -6]) flower_on_stem(58, 12, 0) rotate([20, 0, 0]) tulip("#ee6f92", "#f28ea6");
translate([-10, -14, -18]) flower_on_stem(50, -6, 0) rotate([40, 0, 0]) sunflower();
translate([14, -16, -16]) flower_on_stem(52, 8, 0) rotate([35, 0, 0]) daisy("#fbf8f0");
translate([4, 14, 14]) filler_sprig("white");
translate([-18, 14, 6]) rotate([0, -10, 0]) filler_sprig("#f6d2e8");
translate([30, 12, 4]) rotate([0, 12, 0]) filler_sprig("white");
