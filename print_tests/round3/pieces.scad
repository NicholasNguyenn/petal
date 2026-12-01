// Print test 3: stack connectors and brick-built pieces.
// Every joint is a round peg pushed into a hole with three crush ribs. The ribs squash a little,
// so the fit stays snug even when a printer runs a bit over or under size.
// Thin layers (petal discs, leaf rings) slide over a peg with clearance; at most one per joint.
// Original Petal pieces only; nothing here is a LEGO part.
part = "plate";
$fn = 48;

PEG_D = 5;             // peg diameter
PEG_L = 8;             // peg length
HOLE_D = 5.6;          // hole diameter before the ribs
RIB = 0.4;             // rib height: contact diameter = HOLE_D - 2 * RIB = 4.8, so 0.1 mm of crush per side
HOLE_DEPTH = PEG_L + 0.4;
SLIDE_D = 5.4;         // clearance hole for thin layers
LAYER = 2;             // thin-layer thickness; a peg through one still engages 6 mm
STEM_D = 8;

// ---- connector ----
module peg() {
  cylinder(d = PEG_D, h = PEG_L - 0.6);
  translate([0, 0, PEG_L - 0.6]) cylinder(d1 = PEG_D, d2 = PEG_D - 1.2, h = 0.6);
}

// Cut from a body; leaves three ribs standing inside, with a lead-in chamfer at the mouth.
module rib_hole(rib = RIB, depth = HOLE_DEPTH) {
  difference() {
    translate([0, 0, -0.01]) cylinder(d = HOLE_D, h = depth + 0.01);
    for (i = [0 : 2]) rotate(i * 120) translate([HOLE_D / 2 - rib, -0.45, 0.9]) cube([rib + 0.3, 0.9, depth]);
  }
  translate([0, 0, -0.01]) cylinder(d1 = HOLE_D + 1.2, d2 = HOLE_D, h = 0.6);
}

module slide_hole() {
  translate([0, 0, -1]) cylinder(d = SLIDE_D, h = LAYER + 2);
  translate([0, 0, -0.01]) cylinder(d1 = SLIDE_D + 1, d2 = SLIDE_D, h = 0.5);
}

// Trims anything that dips below the print bed.
module above_bed() { intersection() { children(); translate([-100, -100, 0]) cube([200, 200, 200]); } }

// ---- brick-style shape helpers ----
// Flat part with a crisp 45-degree chamfer on its top edge.
module slab(t, bevel = 0.6) {
  linear_extrude(t - bevel) children();
  translate([0, 0, t - bevel]) linear_extrude(bevel, scale = 1) offset(delta = -bevel) children();
}

module lobe(len, w) { hull() { translate([len * 0.25, 0]) circle(d = w * 0.55); translate([len - w / 2, 0]) circle(d = w); } }

module creases(n, from, to) {
  for (i = [0 : n - 1]) rotate(i * 360 / n) translate([from, -0.35, LAYER - 0.45]) cube([to - from, 0.7, 1]);
}

// ---- stems ----
module stem_segment(len = 40) {
  difference() {
    cylinder(d = STEM_D, h = len);
    rib_hole();
  }
  translate([0, 0, len]) peg();
}

// Main stem plus a side arm at 30 degrees: every layer of the arm sits on the one below.
module y_branch(len = 34, at = 12, arm = 26, tilt = 30) {
  difference() {
    union() {
      cylinder(d = STEM_D, h = len);
      translate([0, 0, at]) rotate([0, tilt, 0]) cylinder(d = STEM_D, h = arm);
    }
    rib_hole();
  }
  translate([0, 0, len]) peg();
  translate([0, 0, at]) rotate([0, tilt, 0]) translate([0, 0, arm - 0.5]) peg();  // sunk 0.5 mm so it fuses with the arm
}

// Leaf on a ring that drops over a stem peg and is clamped by the next piece.
module leaf_ring() {
  difference() {
    union() {
      slab(LAYER) circle(d = 11);
      slab(LAYER) hull() {
        translate([4, 0]) circle(d = 4);
        translate([22, 0]) scale([1, 0.42]) circle(d = 30);
        translate([46, 0]) circle(d = 1.2);
      }
    }
    slide_hole();
    translate([10, -0.4, LAYER - 0.5]) cube([30, 0.8, 1]);
  }
}

// Display base with two pegs.
module base() {
  hull() {
    cylinder(d = 64, h = 4);
    cylinder(d = 60, h = 6);
  }
  translate([0, 0, 6]) peg();
  translate([-28, 4, 6]) peg();
}

// ---- daisy: petal disc + domed center ----
// 8 long petals, with 8 shorter ones between them standing 0.8 mm prouder, so it reads as two rows.
module daisy_petals() {
  difference() {
    union() {
      slab(LAYER) for (i = [0 : 7]) rotate(i * 45) lobe(28, 8);
      slab(LAYER + 0.8) difference() { for (i = [0 : 7]) rotate(i * 45 + 22.5) lobe(24, 8); circle(r = 9.4); }  // kept clear of the center's footprint
      slab(LAYER) circle(d = 18);
    }
    slide_hole();
    creases(8, 10, 24);
    translate([0, 0, 0.8]) rotate(22.5) creases(8, 10, 20);
  }
}

// Low dome of nubs (like real disc florets), over the 6 mm of peg left above the petals.
module daisy_center(d = 17, h = 7) {
  foot = 1.2;
  dome_z = function(p) foot + h * sqrt(max(0, 1 - pow(p / (d / 2), 2)));
  difference() {
    union() {
      cylinder(d = d, h = foot);
      translate([0, 0, foot]) intersection() {
        scale([1, 1, h / (d / 2)]) sphere(d = d);
        translate([-d, -d, 0]) cube(2 * d);
      }
      for (ring = [[0, 1], [2.6, 6], [5.1, 11], [7.2, 15]], i = [0 : ring[1] - 1])
        rotate(i * 360 / ring[1] + ring[0] * 9) translate([ring[0], 0, dome_z(ring[0]) - 0.5]) cylinder(d1 = 1.9, d2 = 1.3, h = 1.1, $fn = 10);
    }
    rib_hole(depth = PEG_L - LAYER + 0.4);
  }
}

// ---- rose: green sepals + two cupped tiers + bud, closing into a goblet ----
module rose_sepals() {
  difference() {
    union() {
      slab(LAYER) for (i = [0 : 4]) rotate(i * 72) hull() { translate([5, 0]) circle(d = 7); translate([20, 0]) circle(d = 1.2); }
      slab(LAYER) circle(d = 15);
    }
    slide_hole();
    creases(5, 8, 16);
  }
}

// Cupped petal: a slice of a cylinder wall, bowed out toward -y, so every print layer is the same clean arc.
// The outline is drawn face-on (x across, z up), so the petal keeps its shape however tightly it curves.
module cup_petal(len, w, r, t = 1.3) {
  intersection() {
    translate([0, r, 0]) difference() {
      cylinder(r = r, h = len, $fn = 96);
      translate([0, 0, -1]) cylinder(r = r - t, h = len + 2, $fn = 96);
    }
    translate([-50, -50, -1]) cube([100, 50 + r, len + 2]);  // near half of the wall only
    rotate([90, 0, 0]) linear_extrude(4 * r, center = true) hull() {
      translate([-w * 0.2, 0]) square([w * 0.4, 1]);
      translate([0, len - w * 0.42]) scale([1, 0.84]) circle(d = w);
    }
  }
}

// A tier: a collar with a ribbed hole below and a peg above, ringed by petals that hug the center and lean out a little.
module rose_tier(n, len, w, r, lean, phase = 0, collar = 12) {
  above_bed() difference() {
    union() {
      cylinder(d = collar, h = 10);
      for (i = [0 : n - 1]) rotate(phase + i * 360 / n) translate([collar / 2 - 0.8, 0, 0]) rotate([0, lean, 0]) rotate(90) cup_petal(len, w, r);
    }
    rib_hole();
  }
  translate([0, 0, 10]) peg();
}

module rose_outer() { rose_tier(5, 26, 21, 13, 17, 36, 13); }
module rose_inner() { rose_tier(4, 21, 15, 9, 18, 0, 12); }

// Rolled bud: three petals spiralling around a core, its hole underneath.
module rose_bud() {
  above_bed() difference() {
    union() {
      cylinder(d = 8.4, h = 9.6);
      translate([0, 0, 9.6]) cylinder(d1 = 8.4, d2 = 4, h = 2.5);
      // each petal curves around the center at its own radius, so they nest into a spiral
      for (k = [0 : 2]) rotate(k * 130) translate([4.8 + 0.8 * k, 0, 0]) rotate([0, 3, 0]) rotate(90) cup_petal(13 + k, 10 + 2 * k, 4.8 + 0.8 * k, 1.2);
    }
    rib_hole();
  }
}

// Render only: any overlap between rose tiers in their stacked positions, outside the pegs (should be empty).
module rose_clash() difference() {
  union() rose_clash_all();
  cylinder(r = 3.2, h = 100);  // pegs meet crush ribs here by design
}
module rose_clash_all() {
  intersection() { rose_outer(); translate([0, 0, 10]) rose_inner(); }
  intersection() { translate([0, 0, 10]) rose_inner(); translate([0, 0, 20]) rose_bud(); }
  intersection() { rose_outer(); translate([0, 0, 20]) rose_bud(); }
}

// ---- fit test ----
// Three holes at rib heights 0.3, 0.4 and 0.5 mm (labeled 3, 4, 5). Push the test peg into each.
module fit_coupon() {
  ribs = [0.3, 0.4, 0.5];
  difference() {
    translate([-7, -7, 0]) cube([42, 14, 10]);
    for (k = [0 : 2]) translate([k * 14, 0, 10]) mirror([0, 0, 1]) rib_hole(ribs[k]);  // open on top
    for (k = [0 : 2]) translate([k * 14, -6.2, 10 - 0.6]) linear_extrude(1) text(str(ribs[k] * 10), size = 3, halign = "center");
  }
}

module test_peg() {
  cylinder(d = 12, h = 2);
  translate([0, 0, 2]) peg();
}

// ---- assembled view (render only) ----
module assembled() {
  color("#5b6670") base();
  // rose on stem + leaf + stem, center peg
  color("#3f8a5c") translate([0, 0, 6]) stem_segment(30);
  color("#4d9a62") translate([0, 0, 36]) rotate(200) leaf_ring();
  color("#3f8a5c") translate([0, 0, 36 + LAYER]) stem_segment(30);
  translate([0, 0, 68]) {
    color("#2f7d46") rose_sepals();
    color("#a8162f") translate([0, 0, LAYER]) rose_outer();
    color("#c21f3c") translate([0, 0, LAYER + 10]) rose_inner();
    color("#d8324f") translate([0, 0, LAYER + 20]) rose_bud();
  }
  // daisy on the side branch
  translate([-28, 4, 6]) {
    color("#3f8a5c") y_branch();
    translate([0, 0, 34]) { color("white") daisy_petals(); color("#f5c518") translate([0, 0, LAYER]) daisy_center(); }
    translate([0, 0, 12]) rotate([0, 30, 0]) translate([0, 0, 26]) { color("white") daisy_petals(); color("#f5c518") translate([0, 0, LAYER]) daisy_center(); }
  }
}

if (part == "base") base();
else if (part == "stem_segment") stem_segment(30);
else if (part == "y_branch") y_branch();
else if (part == "leaf_ring") leaf_ring();
else if (part == "daisy_petals") daisy_petals();
else if (part == "daisy_center") daisy_center();
else if (part == "rose_sepals") rose_sepals();
else if (part == "rose_outer") rose_outer();
else if (part == "rose_clash") rose_clash();
else if (part == "rose_inner") rose_inner();
else if (part == "rose_bud") rose_bud();
else if (part == "fit_coupon") fit_coupon();
else if (part == "test_peg") test_peg();
else if (part == "assembled") assembled();
