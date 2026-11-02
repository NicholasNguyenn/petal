// Round 3, look only: can the lobed-plate language handle harder flowers?
// Rules: every bloom is flat plates stacked by color, detail no finer than
// about 1.5 mm, nothing a flat-lying print couldn't do. Not checked for printing.
$fn = 24;
stem_c = "#2f7d46";

// Flat back, straight side, stepped chamfer on top. Works on any outline.
module plate(t, b = 1, steps = 3) {
  linear_extrude(t - b) children();
  for (k = [1 : steps]) translate([0, 0, t - b + (k - 1) * b / steps])
    linear_extrude(b / steps) offset(delta = -k * b / steps) children();
}

module lobes(n, R, r) {
  for (i = [0 : n - 1]) rotate(i * 360 / n) translate([R, 0]) circle(r = r);
  circle(r = R);
}

module pointed(n, L, w) {
  for (i = [0 : n - 1]) rotate(i * 360 / n)
    polygon([[0, -w * 0.3], [L * 0.55, -w / 2], [L, 0], [L * 0.55, w / 2], [0, w * 0.3]]);
}

module spiral(turns, r0, pitch, w) {
  step = 25;
  for (a = [0 : step : turns * 360 - step]) hull() {
    rotate(a) translate([r0 + pitch * a / 360, 0]) circle(d = w, $fn = 8);
    rotate(a + step) translate([r0 + pitch * (a + step) / 360, 0]) circle(d = w, $fn = 8);
  }
}

module stem() {
  color(stem_c) cylinder(d = 10, h = 60, $fn = 8);
  color("#3f9b4f") translate([0, 0, 14]) rotate([0, -50, 20])
    plate(3, 0.8) polygon([[0, -3], [18, -7], [42, 0], [18, 7], [0, 3]]);
}

module label(t) {
  color("#333333") translate([0, -40, -12]) rotate([90, 0, 0])
    linear_extrude(1) text(t, size = 7, halign = "center");
}

module tilt() { translate([0, 0, 60]) rotate([35, 0, 0]) children(); }

module lobed() {
  stem();
  tilt() {
    color("#e8467c") plate(6, 1.6) lobes(6, 19, 13);
    color("#e8467c") translate([0, 0, 6]) cylinder(d1 = 25, d2 = 21, h = 6, $fn = 12);
    color(stem_c) translate([0, 0, 12]) cylinder(d1 = 9, d2 = 5, h = 4, $fn = 8);
  }
}

module rose() {
  stem();
  tilt() {
    color("#8f1228") plate(5) lobes(5, 14, 15);
    color("#b81d3a") translate([0, 0, 5]) rotate(36) plate(5) lobes(5, 10, 11);
    color("#d42e4e") translate([0, 0, 10]) rotate(12) plate(4) lobes(4, 6, 8);
    color("#ec4f6d") translate([0, 0, 14]) plate(3, 0.6) difference() {
      circle(r = 9);
      spiral(1.6, 2, 3.8, 1.5);
    }
  }
}

// A tulip only reads from the side, so it is a front-facing relief.
module tulip() {
  stem();
  translate([0, 4, 56]) rotate([90, 0, 0]) {
    color("#c41f4a") plate(4) polygon([[0, 0], [-14, 4], [-22, 18], [-24, 46], [-13, 34],
      [0, 56], [13, 34], [24, 46], [22, 18], [14, 4]]);
    color("#ee4a70") translate([0, 0, 4]) plate(4) polygon([[0, 2], [-11, 8], [-15, 22],
      [-11, 36], [0, 52], [11, 36], [15, 22], [11, 8]]);
  }
}

module sunflower() {
  stem();
  tilt() {
    color("#e39a10") plate(3.5) pointed(18, 35, 10);
    color("#f7c21c") translate([0, 0, 3.5]) rotate(10) plate(3.5) pointed(18, 30, 10);
    color("#5a3417") translate([0, 0, 7]) plate(4) circle(r = 15);
    color("#3a2110") translate([0, 0, 11]) {
      cylinder(d = 2.6, h = 1.2, $fn = 10);
      for (i = [0 : 5]) rotate(i * 60) translate([5, 0, 0]) cylinder(d = 2.6, h = 1.2, $fn = 10);
      for (i = [0 : 11]) rotate(15 + i * 30) translate([10, 0, 0]) cylinder(d = 2.6, h = 1.2, $fn = 10);
    }
  }
}

module daffodil() {
  stem();
  tilt() {
    color("#f7e27a") plate(4) pointed(6, 33, 24);
    color("#f5cf3c") translate([0, 0, 4]) rotate(30) plate(3) pointed(6, 25, 16);
    color("#ef8a1d") translate([0, 0, 7]) {
      cylinder(r = 9, h = 2);
      linear_extrude(13) difference() {
        lobes(10, 9, 2.6);
        circle(r = 7.5);
      }
    }
  }
}

module lily() {
  stem();
  tilt() {
    color("#ef6fa8") plate(4, 0.8) difference() {
      pointed(6, 37, 22);
      for (i = [0 : 5]) rotate(i * 60) translate([14, -0.8]) square([17, 1.6]);
    }
    color("#fff4e0") translate([0, 0, 4]) plate(2, 0.6) pointed(6, 15, 9);
    for (i = [0 : 5]) rotate(i * 60) translate([6, 0, 6]) {
      color("#3f9b4f") cylinder(d = 2.4, h = 7, $fn = 8);
      color("#e8791a") translate([0, 0, 7]) cylinder(d = 4, h = 2.2, $fn = 8);
    }
  }
}

translate([-105, 0, 130]) { lobed(); label("Your lobed plate"); }
translate([0, 0, 130]) { rose(); label("Rose"); }
translate([105, 0, 130]) { tulip(); label("Tulip"); }
translate([-105, 0, 0]) { sunflower(); label("Sunflower"); }
translate([0, 0, 0]) { daffodil(); label("Daffodil"); }
translate([105, 0, 0]) { lily(); label("Lily"); }
