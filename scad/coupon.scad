// Fit calibration: one bar, six sockets at increasing radial clearance.
// Print it with a few pins (openscad -D part="pin" connector.scad), find
// the loosest socket that still holds a pin firmly, and put that value in
// profile.json as socket_clearance_mm.
include <connector.scad>

clearances = [0.05, 0.10, 0.15, 0.20, 0.25, 0.30];
pitch = 12;
h = socket_depth + 2;

difference() {
  translate([-pitch / 2, -7, 0]) cube([pitch * len(clearances), 14, h]);
  for (i = [0 : len(clearances) - 1]) {
    translate([i * pitch, 0, h]) socket_cut(clearances[i]);
    translate([i * pitch, -6.5, h - 0.6])
      linear_extrude(1) text(str(clearances[i] * 100), size = 2.6, halign = "center");
  }
}
