// Daisy cut from one Meshy sculpt: white ring + yellow beaded centre on the bract connector.
// Left assembled, right exploded. Fit first: fit/fit_daisy_whole.py, then daisy-centre-joint.scad.
use <new-parts.scad>
RING = "../out/daisy-whole-ring-55mm.stl"; CENTRE = "../out/daisy-whole-centre-55mm.stl";
G = "#4f8a3c"; Wh = "#f3efe4"; Y = "#f0c02e";
module daisy(e = 0) {
  color(G) bract_connector();
  color(Wh) translate([0, 0, 20 + e]) import(RING);       // ring seat on connector top (z 20)
  color(Y) translate([0, 0, 22 + 2.4 * e]) import(CENTRE); // centre sits on the 2 mm ring floor
}
daisy(); translate([95, 0, 0]) daisy(18);
