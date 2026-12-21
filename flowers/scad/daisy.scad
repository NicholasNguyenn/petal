// Daisy: Meshy petal ring (white) on the bract connector (green), yellow centre on the peg. Left assembled, right exploded.
use <../../scad/parts.scad>
use <new-parts.scad>
RING = "../out/daisy-ring-55mm.stl";
G = "#4f8a3c"; Wh = "#f3efe4"; Y = "#f0c02e";
module daisy(e = 0) {
  color(G) bract_connector();
  color(Wh) translate([0, 0, 20 + e]) import(RING);   // ring seat on connector top (z 20)
  color(Y) translate([0, 0, 22 + 2.4 * e]) center();  // centre foot in the 0.6 mm pocket, z = ring + 2.0
}
daisy(); translate([95, 0, 0]) daisy(18);
