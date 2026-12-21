use <../../scad/parts.scad>
use <new-parts.scad>
G = "#4f8a3c"; P = "#e8879f"; Y = "#f0c02e"; D = "#6a2a3c";
OPEN = "../out/tulip-open-45mm.stl"; HALF = "../out/tulip-half-36mm.stl"; STAMENS = "../out/tulip-stamens.stl";
// open cup: sits on connector top (z 20), stamens on the peg above the 2 mm floor (z 22)
module open_tulip(e = 0) { color(G) flare_connector(9.8); color(P) translate([0, 0, 20 + e]) import(OPEN); color(Y) translate([0, 0, 22 + 2.6 * e]) import(STAMENS); }  // Meshy stamens: plug sits in the cup well on the 2 mm floor
module half_tulip(e = 0) { color(G) flare_connector(8.4); color(D) translate([0, 0, 20 + e]) import(HALF); }
open_tulip(); translate([60, 0, 0]) open_tulip(25);
translate([130, 0, 0]) half_tulip(); translate([180, 0, 0]) half_tulip(25);
