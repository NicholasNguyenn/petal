// Daisy, recipe v1. Parts are modeled in print orientation on z = 0.
// bouquet.py renders one part at a time: openscad -D part="stem" ...
include <connector.scad>

part = "stem";
bloom_d = 60;      // decorative; must not change connector dimensions
stem_d = 9;        // leaves >= 1.8 mm wall around a socket
stem_len = 40;
node_len = 20;     // stem node that carries a leaf
leaf_len = 30;
petal_count = 16;
petal_t = 1.8;
hub_d = 12;
hub_h = 14;        // two blind sockets with a 1 mm web between them

$fn = 48;

// Standing cylinder, sockets at both ends.
module stem() {
  difference() {
    cylinder(d = stem_d, h = stem_len);
    socket("bottom", [0, 0, 0], [0, 180, 0]);
    socket("top", [0, 0, stem_len]);
  }
}

// Short stem segment with a flat leaf blade lying on the bed.
module leaf() {
  w = leaf_len * 0.47;
  difference() {
    union() {
      cylinder(d = stem_d, h = node_len);
      linear_extrude(petal_t) intersection() {
        translate([leaf_len / 2, -w]) circle(r = sqrt(pow(leaf_len / 2, 2) + w * w));
        translate([leaf_len / 2, w]) circle(r = sqrt(pow(leaf_len / 2, 2) + w * w));
      }
    }
    socket("bottom", [0, 0, 0], [0, 180, 0]);
    socket("top", [0, 0, node_len]);
  }
}

// Petal ring printed face-down with the hub pointing up.
// "back" takes the stem; "front" (on the bed side) takes the center.
module petals() {
  r_in = 4;
  len = bloom_d / 2 - r_in;
  difference() {
    union() {
      cylinder(d = hub_d, h = hub_h);
      cylinder(r = r_in + 3, h = petal_t);
      for (i = [0 : petal_count - 1]) rotate(i * 360 / petal_count)
        translate([r_in + len / 2, 0, 0])
          linear_extrude(petal_t) scale([len / 2, len / 9]) circle(r = 1);
    }
    socket("back", [0, 0, hub_h]);
    socket("front", [0, 0, 0], [0, 180, 0]);
  }
}

// Domed disc center, flat side down on the bed.
module center() {
  difference() {
    intersection() {
      scale([1, 1, 1.1]) sphere(r = 8);
      cylinder(r = 9, h = 10);
    }
    socket("back", [0, 0, 0], [0, 180, 0]);
  }
}

if (part == "stem") stem();
else if (part == "leaf") leaf();
else if (part == "petals") petals();
else if (part == "center") center();
else assert(part == "pin", str("unknown part: ", part));
