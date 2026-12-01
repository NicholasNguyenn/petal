// Print test 2: one rose from separate petals that slot into a hub.
// Test 1 showed fused rings lose the overlapping depth and teardrop petals look crude,
// so these petals are separate, rounder, thinner, and print standing on their tabs.
// Flower axis is +z. A petal's local frame: +x base to tip, +z its inner (cupped) face.
part = "plate";
$fn = 40;
clear = 0.15;          // gap per side between tab and slot; tune with the fit coupon
tab = [5, 1.8, 5];     // width, thickness, length in mm

// [length, width, cup, curl in, reflex out, wave, tip notch, thickness at center, at edge]
outer_p = [30, 26, 0.32, 0.10, 0.22, 0.5, 0.07, 1.6, 1.0];
middle_p = [25, 21, 0.55, 0.16, 0.08, 0.35, 0.05, 1.7, 1.25];
bud_p = [21, 19, 1.15, 0.26, 0, 0, 0.03, 1.6, 1.1];

OUTER = [5, 10.4, 4.5, 28, 0];    // count, radius, height, tilt from horizontal, phase
MIDDLE = [5, 8.4, 9, 52, 36];

function shape(u) = pow(sin(180 * pow(u, 1.25)), 0.55);
function half_w(p, u) = max(p[1] / 2 * shape(u), 2.7 - 7 * u, 0.6);  // the base is never narrower than the tab
function lift(p, u, v) = let (w = half_w(p, u))
  p[2] * v * v * w + p[3] * p[0] * u * u - p[4] * p[0] * 4 * pow(max(0, u - 0.55), 2) + p[5] * sin(v * 540) * pow(u, 3);
function thick(p, v) = (p[7] + (p[8] - p[7]) * v * v) * sqrt(1 + pow(2 * p[2] * v, 2));
function pt(p, u, v, under) = [p[0] * u - p[6] * p[0] * exp(-pow(v * 3, 2)) * pow(u, 6), v * half_w(p, u), lift(p, u, v) - (under ? thick(p, v) : 0)];

nu = 34; nv = 16;
function pts(p) = [for (s = [0, 1], i = [0 : nu], j = [0 : nv]) pt(p, i / nu, j / nv * 2 - 1, s == 1)];
function id(i, j, s = 0) = i * (nv + 1) + j + s * (nu + 1) * (nv + 1);
function quad(a, b, c, d) = [[a, c, b], [a, d, c]];
function faces() = [
  for (i = [0 : nu - 1], j = [0 : nv - 1], f = quad(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1))) f,
  for (i = [0 : nu - 1], j = [0 : nv - 1], f = quad(id(i, j, 1), id(i, j + 1, 1), id(i + 1, j + 1, 1), id(i + 1, j, 1))) f,
  for (i = [0 : nu - 1], f = quad(id(i, 0), id(i, 0, 1), id(i + 1, 0, 1), id(i + 1, 0))) f,
  for (i = [0 : nu - 1], f = quad(id(i, nv), id(i + 1, nv), id(i + 1, nv, 1), id(i, nv, 1))) f,
  for (j = [0 : nv - 1], f = quad(id(0, j), id(0, j + 1), id(0, j + 1, 1), id(0, j, 1))) f,
  for (j = [0 : nv - 1], f = quad(id(nu, j), id(nu, j, 1), id(nu, j + 1, 1), id(nu, j + 1))) f,
];

module surface(p) { polyhedron(pts(p), faces(), convexity = 6); }

// The tab sits at the petal base, centered in the petal's thickness.
module petal(p) {
  surface(p);
  translate([-tab[2], -tab[0] / 2, -p[7] / 2 - tab[1] / 2]) cube([tab[2] + 1.5, tab[0], tab[1]]);
}

// Print orientation: standing on the tab, petal rising straight up.
module standing(p) { translate([0, 0, tab[2]]) rotate([0, -90, 0]) petal(p); }

// Same frame as a petal, so a tab drops straight into it.
module slot(p) {
  translate([-tab[2] - 0.4, -tab[0] / 2 - clear, -p[7] / 2 - tab[1] / 2 - clear]) cube([tab[2] + 0.9, tab[0] + 2 * clear, tab[1] + 2 * clear]);
}

module placed(t, i) {
  rotate(t[4] + i * 360 / t[0]) translate([t[1], 0, t[2]]) rotate([0, -t[3], 0]) children();
}

// Hub: a short frustum with angled slots for both rings and a peg on top for the bud.
module hub() {
  difference() {
    hull() {
      cylinder(r = 10.5, h = 6);
      translate([0, 0, 6]) cylinder(r1 = 10.5, r2 = 6, h = 7);
    }
    for (i = [0 : OUTER[0] - 1]) placed(OUTER, i) slot(outer_p);
    for (i = [0 : MIDDLE[0] - 1]) placed(MIDDLE, i) slot(middle_p);
  }
  translate([0, 0, 13]) cylinder(d = 4, h = 5);
}

// Rolled bud: four tight petals around a core, printed upright, socketed onto the hub peg.
module bud() {
  difference() {
    union() {
      cylinder(r = 5.5, h = 1.6);
      cylinder(r1 = 3.8, r2 = 1.4, h = 17);  // fills the bud so no air pockets are sealed inside
      // Spiral wrap: three petals at growing radius, each wide enough to curl around the one inside it.
      for (k = [0 : 2]) rotate(k * 125) translate([2 + 1.6 * k, 0, 0.8]) rotate([0, -(88 - 4 * k), 0])
        surface([bud_p[0] - k, 12 + 5 * k, 1.35 - 0.15 * k, bud_p[3], 0.04 * k, 0, 0.03, 1.6, 1.1]);
    }
    translate([0, 0, -0.01]) cylinder(d = 4 + 2 * clear, h = 5.5);
  }
}

// Three slots at different clearances, numbered in hundredths of a mm. Press an outer petal's tab into each.
module fit_coupon() {
  gaps = [0.10, 0.15, 0.20];
  difference() {
    translate([-6, -6, 0]) cube([36, 12, 8]);
    for (k = [0 : 2]) translate([k * 12, 0, 8 - tab[2] - 0.5]) translate([-tab[0] / 2 - gaps[k], -tab[1] / 2 - gaps[k], 0]) cube([tab[0] + 2 * gaps[k], tab[1] + 2 * gaps[k], tab[2] + 1]);
    for (k = [0 : 2]) translate([k * 12, -5, 8 - 0.6]) linear_extrude(1) text(str(gaps[k] * 100), size = 2.6, halign = "center");
  }
}

module assembled() {
  color("#2f7d46") hub();
  for (i = [0 : OUTER[0] - 1]) placed(OUTER, i) color("#a8162f") petal(outer_p);
  for (i = [0 : MIDDLE[0] - 1]) placed(MIDDLE, i) color("#c21f3c") petal(middle_p);
  color("#d42e4e") translate([0, 0, 13]) bud();
}

if (part == "outer_petal") standing(outer_p);
else if (part == "middle_petal") standing(middle_p);
else if (part == "bud") bud();
else if (part == "hub") hub();
else if (part == "fit_coupon") fit_coupon();
else if (part == "assembled") assembled();
else {
  for (i = [0 : 4]) translate([i * 14, 0, 0]) standing(outer_p);
  for (i = [0 : 4]) translate([i * 14, 30, 0]) standing(middle_p);
  translate([84, 0, 0]) hub();
  translate([84, 30, 0]) bud();
  translate([0, -26, 0]) fit_coupon();
}
