// Look-only comparison of three flower styles. Not checked for printing.
$fn = 48;
green = "#3f9b4f";
petal = "white";
yellow = "#f5c518";

module label(t) {
  color("#333333") translate([0, -48, 0]) rotate([90, 0, 0])
    linear_extrude(1) text(t, size = 9, halign = "center");
}

// A: pixel flower built from studded square bricks
module brick(c, s = 10, h = 4) {
  color(c) {
    translate([-s / 2 + 0.2, -s / 2 + 0.2, 0]) cube([s - 0.4, s - 0.4, h]);
    translate([0, 0, h]) cylinder(d = 6, h = 1.8);
  }
}

module a() {
  for (i = [0 : 8]) translate([0, 0, i * 11]) {
    color(green) translate([-5, -5, 0]) cube([10, 10, 10.6]);
    color(green) translate([0, 0, 10.6]) cylinder(d = 6, h = 0.4);
  }
  for (i = [1 : 3]) translate([i * 10, 0, 22 + i * 5]) brick(green);
  translate([0, 0, 100]) rotate([35, 0, 0]) for (x = [-3 : 3], y = [-3 : 3]) {
    ax = abs(x); ay = abs(y);
    center = ax <= 1 && ay <= 1;
    arm = (ax <= 1 && ay <= 3) || (ay <= 1 && ax <= 3) || (ax == 2 && ay == 2);
    if (center || arm) translate([x * 10, y * 10, 0]) brick(center ? yellow : petal);
  }
}

// B: chunky rounded petals that plug into a hub one at a time
module b_petal() {
  scale([1, 1, 0.45]) hull() {
    translate([14, 0, 0]) sphere(r = 5);
    translate([30, 0, 0]) sphere(r = 8.5);
  }
}

module b() {
  color(green) cylinder(d = 11, h = 100);
  for (z = [30, 65]) color(green) translate([0, 0, z]) cylinder(d = 15, h = 5);
  color(green) translate([0, 0, 32]) rotate([0, -25, 0]) scale([1, 0.55, 0.22]) hull() {
    translate([10, 0, 0]) sphere(r = 8);
    translate([34, 0, 0]) sphere(r = 10);
  }
  translate([0, 0, 102]) rotate([35, 0, 0]) {
    for (i = [0 : 9]) color(petal) rotate(i * 36) b_petal();
    color(green) translate([0, 0, -8]) cylinder(d = 26, h = 6);
    color(yellow) scale([1, 1, 0.55]) sphere(r = 13);
  }
}

// C: stacking toy, with petal rings threaded on a post and a beaded stem
module c_ring(r, n, t = 4) {
  linear_extrude(t) {
    circle(r = r * 0.45);
    for (i = [0 : n - 1]) rotate(i * 360 / n)
      translate([r * 0.68, 0]) scale([r * 0.34, r * 0.16]) circle(r = 1);
  }
}

module c() {
  for (i = [0 : 6]) color(green) translate([0, 0, 7 + i * 14]) scale([1, 1, 0.95]) sphere(r = 7.5);
  color(green) translate([0, 0, 44]) rotate([0, -20, 0]) scale([1, 0.5, 0.12]) translate([24, 0, 0]) sphere(r = 22);
  translate([0, 0, 104]) rotate([35, 0, 0]) {
    color(petal) c_ring(36, 12);
    color(petal) translate([0, 0, 4.6]) rotate(15) c_ring(28, 12);
    color(petal) translate([0, 0, 9.2]) c_ring(20, 10);
    color(yellow) translate([0, 0, 13.8]) scale([1, 1, 0.55]) sphere(r = 9);
  }
}

translate([-100, 0, 0]) { a(); label("A: Pixel bricks"); }
translate([0, 0, 0]) { b(); label("B: Snap-in petals"); }
translate([100, 0, 0]) { c(); label("C: Stacking toy"); }
