// Round 2, look only: B's separate petals + chunky flat plates and keyed hub
// (reference 1) + low-poly facets, long leaves and faceted vase (reference 2).
// Every petal and plate has a flat back, so it could lie flat on a print bed.
stem_c = "#2f7d46";
leaf_c = "#3f9b4f";
pot_c = "#d9772f";

module label(t) {
  color("#333333") translate([0, -62, 0]) rotate([90, 0, 0])
    linear_extrude(1) text(t, size = 8, halign = "center");
}

// Flat-backed solid: full outline, straight side, then a chamfered top.
module plate(t, bevel = 1.6) {
  hull() {
    linear_extrude(0.01) children();
    translate([0, 0, t - bevel]) linear_extrude(0.01) children();
    translate([0, 0, t]) linear_extrude(0.01) offset(delta = -bevel) children();
  }
}

module wide_outline(w, l) {
  polygon([[0, -w * 0.28], [l * 0.45, -w / 2], [l * 0.85, -w * 0.4], [l, -w * 0.12],
           [l, w * 0.12], [l * 0.85, w * 0.4], [l * 0.45, w / 2], [0, w * 0.28]]);
}

module pointed_outline(w, l) {
  polygon([[0, -w * 0.25], [l * 0.45, -w / 2], [l * 0.8, -w * 0.3], [l, 0],
           [l * 0.8, w * 0.3], [l * 0.45, w / 2], [0, w * 0.25]]);
}

module hub(d, h, c) {
  color(c) cylinder(d1 = d, d2 = d * 0.86, h = h, $fn = 12);
}

module nub(c) {
  color(c) cylinder(d1 = 9, d2 = 5, h = 4, $fn = 8);
}

module leaf(a, z, l = 62) {
  color(leaf_c) translate([0, 0, z]) rotate([0, -48, a])
    plate(3, 1) polygon([[0, -3], [l * 0.4, -7], [l, 0], [l * 0.4, 7], [0, 3]]);
}

module stem_and_pot() {
  color(stem_c) cylinder(d = 10, h = 102, $fn = 8);
  color(stem_c) translate([0, 0, 58]) cylinder(d = 15, h = 5, $fn = 8);
  leaf(20, 60);
  leaf(160, 48, 52);
  color(pot_c) difference() {
    hull() {
      cylinder(d = 34, h = 1, $fn = 8);
      translate([0, 0, 14]) cylinder(d = 46, h = 1, $fn = 8);
      translate([0, 0, 38]) cylinder(d = 38, h = 2, $fn = 8);
    }
    translate([0, 0, 34]) cylinder(d = 30, h = 8, $fn = 8);
  }
  color("#3b2a20") translate([0, 0, 34]) cylinder(d = 31, h = 1, $fn = 8);
}

// 1: closest to reference 1. One chunky lobed plate, keyed hub, and nub.
module v1() {
  stem_and_pot();
  translate([0, 0, 102]) rotate([35, 0, 0]) {
    color("#e8467c") {
      for (i = [0 : 5]) rotate(i * 60) translate([19, 0, 0]) plate(6, 1.8) circle(r = 13, $fn = 14);
      plate(6, 1.8) circle(r = 22, $fn = 12);
    }
    translate([0, 0, 6]) hub(25, 6, "#e8467c");
    translate([0, 0, 12]) nub(stem_c);
  }
}

// 2: the mix. Six separate wide faceted petals plug into a faceted hub.
module v2() {
  stem_and_pot();
  translate([0, 0, 102]) rotate([35, 0, 0]) {
    for (i = [0 : 5]) rotate(i * 60) translate([11, 0, 0])
      color("#f4f1e8") plate(6, 2.2) wide_outline(27, 28);
    translate([0, 0, 0]) hub(26, 9, "#f5c518");
    translate([0, 0, 9]) nub("#d9772f");
  }
}

// 3: closest to reference 2. Pointed faceted petals around a daffodil cup.
module v3() {
  stem_and_pot();
  translate([0, 0, 102]) rotate([35, 0, 0]) {
    for (i = [0 : 5]) rotate(i * 60) translate([8, 0, 0])
      color("#f5c518") plate(5, 2) pointed_outline(25, 33);
    color("#ef9b20") difference() {
      cylinder(d1 = 24, d2 = 28, h = 16, $fn = 10);
      translate([0, 0, 6]) cylinder(d1 = 16, d2 = 23, h = 11, $fn = 10);
    }
  }
}

translate([-115, 0, 0]) { v1(); label("1: Lobed plate"); }
translate([0, 0, 0]) { v2(); label("2: Plug-in petals"); }
translate([115, 0, 0]) { v3(); label("3: Daffodil"); }
