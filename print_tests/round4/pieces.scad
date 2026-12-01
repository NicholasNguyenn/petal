// Print test 4 (look study): the app preview's flowers as printable heads.
// Petals use the same surface as app/garden.js petalGeo, so a printed petal matches the one on screen.
// Printing rule: a petal shell needs to rise at least ~45° from the bed, or lie flat on it.
//   rose:  app tilts 22–86° are remapped to 48–78°, so the spiral opens a little less than on screen.
//   tulip: app tilts 72° and 79° print as-is.
//   daisy: app tilts 4° and 14° are printed flat, with the petal cup kept as relief on top.
// Heads join stems with the print test 3 connector. Original Petal shapes only; nothing here is a LEGO part.
use <../round3/pieces.scad>
part = "rose_head";
LAYER = 2;

// p = [len, width, cup, curl, tip, pointed, wave, thick]. floor = undef for a shell; for a petal printed
// flat, the local z of the bed, and the underside is filled down to it.
function petal_pt(p, u, v, under, floor) = let(
  len = p[0], cup = p[2], curl = p[3], tip = p[4], wave = p[6], thick = p[7],
  s = p[5] ? pow(max(0, sin(180 * pow(u, 0.86))), 0.78) : pow(max(0, sin(180 * pow(u, 1.55))), 0.58),
  w = max(p[1] / 2 * s, 0.05),
  x = len * u * (1 - 0.25 * abs(curl) * u),
  z = cup * v * v * w + curl * len * u * u - tip * len * pow(u, 5) + wave * sin(v * 7.5 * 180 / PI) * u * u,
  // the app measures thickness straight down; steep cupped edges get the slope back so they print >= 0.9 mm
  t = thick * (0.6 + 0.4 * (1 - u)) * sqrt(1 - 0.6 * v * v) * sqrt(1 + pow(2 * cup * v, 2))
) is_undef(floor) ? [x, v * w, under ? z - t : z] : [x, v * w, under ? floor : floor + thick + cup * v * v * w];

module petal(p, floor, nu = 26, nv = 12) {
  n = (nu + 1) * (nv + 1);
  id = function(i, j, b = 0) i * (nv + 1) + j + b * n;
  polyhedron(
    [for (b = [0, 1], i = [0 : nu], j = [0 : nv]) petal_pt(p, i / nu, j / nv * 2 - 1, b == 1, floor)],
    concat(
      [for (i = [0 : nu - 1], j = [0 : nv - 1]) [id(i, j), id(i, j + 1), id(i + 1, j + 1), id(i + 1, j)]],
      [for (i = [0 : nu - 1], j = [0 : nv - 1]) [id(i, j, 1), id(i + 1, j, 1), id(i + 1, j + 1, 1), id(i, j + 1, 1)]],
      [for (i = [0 : nu - 1]) [id(i, 0), id(i + 1, 0), id(i + 1, 0, 1), id(i, 0, 1)]],
      [for (i = [0 : nu - 1]) [id(i, nv), id(i, nv, 1), id(i + 1, nv, 1), id(i + 1, nv)]],
      [for (j = [0 : nv - 1]) [id(0, j), id(0, j, 1), id(0, j + 1, 1), id(0, j + 1)]],
      [for (j = [0 : nv - 1]) [id(nu, j), id(nu, j + 1), id(nu, j + 1, 1), id(nu, j, 1)]]));
}

// tier = [n, r, h, tilt, phase, petal, flat], placed as garden.js bloom() does; lift raises the app's z to the bed.
module petals(tiers, lift) {
  for (T = tiers, i = [0 : T[0] - 1])
    rotate(i * 360 / T[0] + T[4]) translate([T[1], 0, T[2] + lift]) rotate([0, -T[3], 0]) petal(T[5], T[6] ? -(T[2] + lift) : undef);
}

// One golden-angle spiral, as in the app, with tilts squeezed into 48–78°. Dropped for printing: the tip droop
// and the edge ruffle (wave), which hang over air (the ruffle alone added 135 mm² of overhang).
ROSE = [for (i = [0 : 21]) let(t = i / 21, tilt = 22 + 64 * pow(t, 0.75))
  [1, 8 - 6 * t, -2 + 6 * t, 48 + (tilt - 22) * 30 / 64, i * 137.5,
   [30 - 16 * t, 31 - 14 * t, 0.38 + 0.8 * t, 0.03 + 0.07 * t, 0, false, 0, 2.4], false]];

TULIP = [[3, 5, -1, 72, 0, [46, 31, 0.8, 0.09, -0.05, true, 0, 2.4], false],
         [3, 4, 0, 79, 60, [44, 29, 0.9, 0.07, 0, true, 0, 2.4], false]];

// Flat petals: the last petal number is the slab thickness, so the second row stands 1 mm prouder.
DAISY = [[13, 6, 0, 0, 0, [28, 12.5, 0.3, 0, 0, false, 0, 1.4], true],
         [13, 6, 0, 0, 13.8, [25, 12, 0.32, 0, 0, false, 0, 2.4], true]];

// A solid hub carries the petals and the ribbed hole for the stem peg.
module head(tiers, lift, hub = 12) {
  above_bed() difference() {
    union() { cylinder(d = hub, h = 10); petals(tiers, lift); }
    rib_hole();
  }
}

module rose_head() head(ROSE, 2);
module tulip_head() head(TULIP, 1, 11);

// Two flat rows of 13 cupped petals; the middle stays 2 mm thick so the print test 3 center sits on it.
module daisy_petals() {
  difference() {
    union() { petals(DAISY, 0); cylinder(d = 18, h = LAYER); }
    translate([0, 0, LAYER]) cylinder(r = 9.4, h = 10);
    slide_hole();
  }
}

// ---- views (render only) ----
module trio() {
  translate([-62, 0, 0]) { color("#2f7d46") rose_sepals(); color("#b81d3a") translate([0, 0, LAYER]) rose_head(); }
  color("#ee6f92") tulip_head();
  translate([62, 0, 0]) { color("#fbf8f0") daisy_petals(); color("#f7c21c") translate([0, 0, LAYER]) daisy_center(); }
}

if (part == "rose_head") rose_head();
else if (part == "tulip_head") tulip_head();
else if (part == "daisy_petals") daisy_petals();
else if (part == "trio") trio();
