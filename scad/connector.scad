// Connector family v1: D-flat pin + socket. Owned by the application.
// Flower files `include <connector.scad>` and call socket(); they must not
// reassign these values. bouquet.py checks the CONNECTOR echo against
// profile.json, so a reassignment fails validation.
//
// Conventions (mm):
//  - Every part is modeled in print orientation, resting on z = 0.
//  - A port frame has its origin at the socket mouth, +z pointing out of
//    the part, and the D-flat facing +y. socket() echoes the frame so
//    bouquet.py can compute assembled transforms and check the cavity.
//  - Two sockets mate through one pin; all printed parts carry sockets only.

pin_d = 5;            // pin diameter
pin_flat = 0.8;       // depth of the D-flat key
pin_len = 12;         // half the pin goes into each socket
socket_depth = pin_len / 2 + 0.5;  // pin bottoms on the part faces, not the floor
clearance = 0.15;     // radial gap per side; bouquet.py overrides it from profile.json
lead_in = 0.4;        // chamfer at socket mouth and pin ends

echo("CONNECTOR", pin_d, pin_flat, pin_len, socket_depth, clearance);

module d_profile(d = pin_d) {
  intersection() {
    circle(d = d, $fn = 48);
    translate([-d, -d]) square([2 * d, d + d / 2 - pin_flat]);
  }
}

// Cavity in the port frame: hole runs from the mouth (z = 0) into -z.
module socket_cut(c = clearance) {
  r = pin_d / 2 + c;
  translate([0, 0, -socket_depth])
    linear_extrude(socket_depth + 0.01) offset(delta = c) d_profile();
  translate([0, 0, -lead_in])
    linear_extrude(lead_in + 0.01, scale = (r + lead_in) / r) offset(delta = c) d_profile();
}

// Use inside difference(): difference() { body(); socket("top", [0, 0, h]); }
module socket(name, pos = [0, 0, 0], rot = [0, 0, 0]) {
  echo("PORT", name, pos, rot);
  translate(pos) rotate(rot) socket_cut();
}

// Pin in its own frame: axis z, centered, flat facing +y, chamfered ends.
module pin_body() {
  s = (pin_d / 2 - lead_in) / (pin_d / 2);
  for (m = [0, 1]) mirror([0, 0, m]) {
    linear_extrude(pin_len / 2 - lead_in) d_profile();
    translate([0, 0, pin_len / 2 - lead_in]) linear_extrude(lead_in, scale = s) d_profile();
  }
}

// Printed lying on its flat: layer lines run along the pin, which is the
// strong direction in bending. The "axis" port is the pin frame above.
module pin() {
  p = [0, 0, pin_d / 2 - pin_flat];
  r = [-90, 0, -90];
  echo("PORT", "axis", p, r);
  translate(p) rotate(r) pin_body();
}

if (is_undef(part) ? false : part == "pin") pin();
