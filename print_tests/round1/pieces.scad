// Print test 1: how much of the curved-petal look survives on a real printer?
// Every piece is modeled in print orientation on z = 0. Hubs are solid here
// because this test is about shape, not connector fit.
part = "all";
$fn = 48;

// [len, width, cup, curl, tip, pointed, wave, thick]
daisy_p = [28, 12.5, 0.3, 0.03, 0.08, false, 0, 2.4];
daisy_flat_p = [28, 12.5, 0.3, 0.03, 0, false, 0, 2.4];  // no tip droop: a flat back can't go below the bed
rose_p = [25, 27, 0.55, 0, 0.03, false, 0.4, 2.4];
tulip_p = [46, 31, 0.8, 0.09, -0.05, true, 0, 2.4];

function outline(u, pointed) = pointed ? pow(sin(180 * pow(u, 0.86)), 0.78) : pow(sin(180 * pow(u, 1.55)), 0.58);
function half_w(p, u) = max(p[1] / 2 * outline(u, p[5]), 0.7);  // blunt tips, about 3 lines wide
function thick_at(p, u, v) = p[7] * (0.6 + 0.4 * (1 - u)) * sqrt(1 - 0.6 * v * v);  // edges stay >= 0.9 mm
function lift(p, u, v) = let (w = half_w(p, u))
  p[2] * v * v * w + p[3] * p[0] * u * u - p[4] * p[0] * pow(u, 5) + p[6] * sin(v * 430) * u * u;
// Curved petals offset along z, so steep edges get extra z to keep their true thickness.
function pt(p, u, v, under, flat) = let (w = half_w(p, u), t = thick_at(p, u, v), steep = sqrt(1 + pow(2 * p[2] * v, 2)))
  [p[0] * u * (1 - 0.25 * abs(p[3]) * u), v * w,
   flat ? (under ? 0 : t + lift(p, u, v)) : lift(p, u, v) - (under ? t * steep : 0)];

nu = 30; nv = 14;
function pts(p, flat) = [for (s = [0, 1], i = [0 : nu], j = [0 : nv]) pt(p, i / nu, j / nv * 2 - 1, s == 1, flat)];
function id(i, j, s = 0) = i * (nv + 1) + j + s * (nu + 1) * (nv + 1);
function quad(a, b, c, d) = [[a, c, b], [a, d, c]];  // OpenSCAD winds outward faces clockwise
function faces() = [
  for (i = [0 : nu - 1], j = [0 : nv - 1], f = quad(id(i, j), id(i + 1, j), id(i + 1, j + 1), id(i, j + 1))) f,
  for (i = [0 : nu - 1], j = [0 : nv - 1], f = quad(id(i, j, 1), id(i, j + 1, 1), id(i + 1, j + 1, 1), id(i + 1, j, 1))) f,
  for (i = [0 : nu - 1], f = quad(id(i, 0), id(i, 0, 1), id(i + 1, 0, 1), id(i + 1, 0))) f,
  for (i = [0 : nu - 1], f = quad(id(i, nv), id(i + 1, nv), id(i + 1, nv, 1), id(i, nv, 1))) f,
  for (j = [0 : nv - 1], f = quad(id(0, j), id(0, j + 1), id(0, j + 1, 1), id(0, j, 1))) f,
  for (j = [0 : nv - 1], f = quad(id(nu, j), id(nu, j, 1), id(nu, j + 1, 1), id(nu, j + 1))) f,
];

module petal(p, flat = false) { polyhedron(pts(p, flat), faces(), convexity = 6); }

module above_bed() {
  intersection() {
    children();
    translate([-200, -200, 0]) cube([400, 400, 300]);
  }
}

module ring(p, n, r, h, tilt) {
  for (i = [0 : n - 1]) rotate(i * 360 / n) translate([r, 0, h]) rotate([0, -tilt, 0]) petal(p);
}

// Single petal lying on its back, cup facing up.
module daisy_petal_lying() {
  low = min([for (q = pts(daisy_p, false)) q[2]]);
  above_bed() translate([0, 0, -low - 0.3]) petal(daisy_p);
}

// Same petal standing on a small foot, for comparing the surface finish.
module daisy_petal_standing() {
  cylinder(d = 8, h = 2);
  translate([0, 0, 1.5]) rotate([0, -90, 0]) translate([-1, 0, 1.2]) petal(daisy_p);
}

// 13 petals fused into one piece with a flat back: no supports, one part instead of 13.
module daisy_ring_flat() {
  cylinder(r = 11, h = 2.4);
  for (i = [0 : 12]) rotate(i * 360 / 13) translate([6, 0, 0]) petal(daisy_flat_p, flat = true);
}

// Yellow center that sits on the daisy ring.
module daisy_center() {
  intersection() {
    union() {
      scale([1, 1, 0.65]) sphere(r = 8.5);
      for (i = [0 : 71]) let (r = 8.1 * sqrt((i + 0.5) / 72), a = i * 137.5)
        translate([r * cos(a), r * sin(a), 5.5 * sqrt(max(0, 1 - pow(r / 8.5, 2))) + 0.1]) sphere(r = 0.95, $fn = 10);
    }
    translate([-20, -20, 0]) cube([40, 40, 20]);
  }
}

// One rose layer: 5 overlapping petals at 56 degrees, printed as one bowl.
module rose_ring() {
  above_bed() union() {
    cylinder(r = 10, h = 3);
    ring(rose_p, 5, 6, 2, 56);
  }
}

// Outer tulip cup: 3 steep petals, printed as one piece.
module tulip_ring() {
  above_bed() union() {
    cylinder(r = 9, h = 3);
    ring(tulip_p, 3, 5, 2, 72);
  }
}

module show(c, x, y) { color(c) translate([x, y, 0]) children(); }

if (part == "daisy_petal_lying") daisy_petal_lying();
else if (part == "daisy_petal_standing") daisy_petal_standing();
else if (part == "daisy_ring_flat") daisy_ring_flat();
else if (part == "daisy_center") daisy_center();
else if (part == "rose_ring") rose_ring();
else if (part == "tulip_ring") tulip_ring();
else {
  show("white", -80, 0) daisy_ring_flat();
  show("#efb51f", -80, 0) translate([0, 0, 5]) daisy_center();
  show("white", -80, -55) daisy_petal_lying();
  show("white", -30, -55) daisy_petal_standing();
  show("#c92a46", 15, 0) rose_ring();
  show("#ea6f8f", 85, 0) tulip_ring();
}
