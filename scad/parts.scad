// Petal's printable parts. serve.py renders them and checks every mesh before export.
// Joints are the print test 3 stack connector: a round peg pushed into a hole with three crush ribs.
// A head is rings of petals given as data (TIERS): the same numbers the app preview draws (app/model.js design()).
// Print rule: a petal shell rises at least 48° from the bed, or lies flat on it.
// Original Petal shapes only; nothing here is a LEGO part.
part = "head";
TIERS = [];  // [n, r, h, tilt, phase, [len, width, cup, curl, tip, pointed, wave, thick], flat]
SCALE = 1;   // scales petals only; joints keep their size
CORE = [];  // optional support core: [radius, height], shared with the preview
$fn = 48;

PEG_D = 5;             // peg diameter
PEG_L = 8;             // peg length
HOLE_D = 5.6;          // hole diameter before the ribs
RIB = 0.4;             // rib height: contact diameter = HOLE_D - 2 * RIB = 4.8, so 0.1 mm of crush per side
HOLE_DEPTH = PEG_L + 0.4;
SLIDE_D = 5.4;         // clearance hole for thin layers
LAYER = 2;             // thin-layer thickness; a peg through one still engages 6 mm
STEM_D = 8;
HUB_D = 12;
KEY_W = 1.4;           // groove in every peg, on its +x side
KEY_D = 0.8;
KEY_GAP = 0.2;         // clearance around the key rib, per side and at its tip

// ---- connector ----
// Keyed: a peg's groove fits a hole's key rib only one way, so each piece sits square to the one below.
// Both face local +x; the insert's pegs face outward, so every stem's +x points the way it leans.
module peg() {
  difference() {
    union() {
      cylinder(d = PEG_D, h = PEG_L - 0.6);
      translate([0, 0, PEG_L - 0.6]) cylinder(d1 = PEG_D, d2 = PEG_D - 1.2, h = 0.6);
    }
    translate([PEG_D / 2 - KEY_D, -KEY_W / 2, -1]) cube([KEY_D + 1, KEY_W, PEG_L + 2]);
  }
}

// Cut from a body; leaves three crush ribs and the key rib standing inside, with a lead-in chamfer at the mouth.
module rib_hole(depth = HOLE_DEPTH, rib = RIB) {
  difference() {
    translate([0, 0, -0.01]) cylinder(d = HOLE_D, h = depth + 0.01);
    for (i = [0 : 2]) rotate(60 + i * 120) translate([HOLE_D / 2 - rib, -0.45, 0.9]) cube([rib + 0.3, 0.9, depth]);
    translate([PEG_D / 2 - KEY_D + KEY_GAP, -(KEY_W / 2 - KEY_GAP), 0.9]) cube([2, KEY_W - 2 * KEY_GAP, depth]);
  }
  translate([0, 0, -0.01]) cylinder(d1 = HOLE_D + 1.2, d2 = HOLE_D, h = 0.6);
}

module slide_hole() {
  translate([0, 0, -1]) cylinder(d = SLIDE_D, h = LAYER + 2);
  translate([0, 0, -0.01]) cylinder(d1 = SLIDE_D + 1, d2 = SLIDE_D, h = 0.5);
}

module above_bed() { intersection() { children(); translate([-200, -200, 0]) cube(400); } }

// Flat part with a crisp 45-degree chamfer on its top edge.
module slab(t, bevel = 0.6) {
  linear_extrude(t - bevel) children();
  translate([0, 0, t - bevel]) linear_extrude(bevel) offset(delta = -bevel) children();
}

// ---- petals ----
// Local axes and winding match model.js rosePoint(). Angles here are in degrees.
function rose_pt(p, u, v, under) = let(
  f = p[12], a = 82*v, side = sin(a),
  h = f[2] > 180 ? u*(0.96 + 0.064*cos(a) + 0.025*side) : u * (1 - f[6]*(1-cos(a)) + 0.052*side - 0.035*cos(5*side*180/PI) + 0.017*sin((8*side+f[5]/3)*180/PI)),
  theta = f[2]*side*(0.72 + 0.28*h) + f[5]*h,
  fold = f[2] > 180 ? 0 : f[1]*(0.243*side*side - 0.042*sin((5*side+f[5]/5-2)*180/PI)),
  r = f[0] + (f[1]-f[0]+f[4]*side-fold)*h + 4*f[3]*h*(1-h) + (under ? p[7]*(1-0.21*u) : 0)
) [p[0]*h, r*sin(theta), -r*cos(theta)];


// The app's petal surface (garden.js petalGeo). u runs base to tip, v across.
// floor = undef for a shell; for a petal printed flat, the local z of the bed, with the underside filled down to it.
// Optional p[8] root and p[9] point (model.js petalShape()): absent, the outline is the plain rounded or pointed one.
function petal_pt(p, u, v, under, floor) = len(p) > 12 ? rose_pt(p, u, v, under) : let(
  np = len(p), root = np > 8 ? p[8] : 0, point = np > 9 ? p[9] : (p[5] ? 1 : 0), trunc = np > 10 ? p[10] : 0, notch = np > 11 ? p[11] : 0,
  ut = u * (1 - trunc),
  len = p[0], cup = root > 0 ? p[2] * sin(90 * min(1, u / 0.3)) : p[2], curl = p[3], tip = p[4], wave = p[6], thick = p[7],
  sharp = pow(max(0, sin(180 * pow(ut, 0.86))), 0.78), round = pow(max(0, sin(180 * pow(ut, 1.55))), 0.58),
  s0 = point == 1 ? sharp : point == 0 ? round : round + (sharp - round) * point,
  s = s0 + root * (1 - u) * (1 - u) * (1 - s0),
  w = max(p[1] / 2 * s, 0.05),
  x = len * u * (1 - 0.25 * abs(curl) * u) * (1 - notch * (1 - cos(540 * v)) / 2 * pow(u, 8)),
  z = cup * v * v * w + curl * len * u * u - tip * len * pow(u, 5) + wave * sin(v * 7.5 * 180 / PI) * u * u,
  // the app measures thickness straight down; steep cupped edges get the slope back so they print thicker
  t = thick * (0.6 + 0.4 * (1 - u)) * sqrt(1 - 0.6 * v * v) * sqrt(1 + pow(2 * cup * v, 2))
) is_undef(floor) ? [x, v * w, under ? z - t : z] : [x, v * w, under ? floor : floor + thick + cup * v * v * w + curl * len * u * u];

module petal(p, floor) {
  rose = len(p) > 12;
  blade(rose ? 16 : 26, rose ? 24 : 12, function(u,v,b) petal_pt(p,u,v,b,floor), rose);
}

module blade(nu, nv, point, triangles = true) {
  n = (nu + 1) * (nv + 1);
  id = function(i, j, b = 0) i * (nv + 1) + j + b * n;
  polyhedron(
    [for (b = [0, 1], i = [0 : nu], j = [0 : nv]) point(i / nu, j / nv * 2 - 1, b == 1)],
    [for (face = concat(
      [for (i = [0 : nu - 1], j = [0 : nv - 1]) [id(i, j), id(i, j + 1), id(i + 1, j + 1), id(i + 1, j)]],
      [for (i = [0 : nu - 1], j = [0 : nv - 1]) [id(i, j, 1), id(i + 1, j, 1), id(i + 1, j + 1, 1), id(i, j + 1, 1)]],
      [for (i = [0 : nu - 1]) [id(i, 0), id(i + 1, 0), id(i + 1, 0, 1), id(i, 0, 1)]],
      [for (i = [0 : nu - 1]) [id(i, nv), id(i, nv, 1), id(i + 1, nv, 1), id(i + 1, nv)]],
      [for (j = [0 : nv - 1]) [id(0, j), id(0, j, 1), id(0, j + 1, 1), id(0, j + 1)]],
      [for (j = [0 : nv - 1]) [id(nu, j), id(nu, j + 1), id(nu, j + 1, 1), id(nu, j, 1)]])) each (triangles ? [[face[0],face[1],face[2]], [face[0],face[2],face[3]]] : [face])]);
}

// Placed as garden.js bloom() places them.
module petals(tiers) {
  for (T = tiers, i = [0 : T[0] - 1])
    rotate(i * 360 / T[0] + T[4]) translate([T[1], 0, T[2]]) rotate([0, -T[3], 0]) petal(T[5], T[6] ? -T[2] : undef);
}

// A head with any shell petals stands on a hub with a ribbed hole; the hub grows with the petals so their
// bases stay on it. An all-flat head is a thin layer that slides over a peg; its middle stays 2 mm thick
// for whatever stacks on top.
module head() {
  shell = len([for (T = TIERS) if (!T[6]) 1]) > 0;
  above_bed() difference() {
    union() {
      if (shell) scale(SCALE) cylinder(d = HUB_D, h = 10); else scale([SCALE, SCALE, 1]) cylinder(d = 18, h = LAYER);
      scale(SCALE) petals(TIERS);
      if (len(CORE)) scale(SCALE) rotate_extrude() polygon(concat([[0, 0]], CORE, [[0, CORE[len(CORE) - 1][1]]]));
    }
    if (shell) {
      rib_hole();
      if (len(CORE)) translate([0, 0, HOLE_DEPTH - 0.01]) cylinder(d1 = HOLE_D, d2 = 0, h = HOLE_D / 2 + 0.01);
    }
    else { slide_hole(); translate([0, 0, LAYER]) cylinder(r = 9.4, h = 200); }
  }
}

// ---- fixed pieces ----
// Low dome of nubs over the 6 mm of peg left above a petal layer.
DAISY_D = 17;
DAISY_H = 8.5;
DAISY_FOOT = 1.2;
DAISY_ROOF_D = 1.6;
// ring widens the foot by that much all round and stands a ring of stamen nubs on it (model.js centerSize()).
// The seed rings scale with the dome, so the daisy's (d = DAISY_D) stay as they were.
CENTER_D = DAISY_D;
CENTER_H = DAISY_H;
CENTER_RING = 0;
module center(d = DAISY_D, h = DAISY_H, ring = 0) {
  foot = DAISY_FOOT;
  k = d / DAISY_D;
  dome_z = function(p) foot + h * sqrt(max(0, 1 - pow(p / (d / 2), 2)));
  difference() {
    union() {
      cylinder(d = d + 2 * ring, h = foot);
      if (ring > 0) for (i = [0 : 17]) rotate(i * 20) translate([d / 2 + ring / 2, 0, foot]) cylinder(d1 = 1.5, d2 = 0.9, h = 2.2, $fn = 10);
      translate([0, 0, foot]) intersection() {
        scale([1, 1, h / (d / 2)]) sphere(d = d);
        translate([-d, -d, 0]) cube(2 * d);
      }
      for (seeds = [[0, 1], [2.6, 6], [5.1, 11], [7.2, 15]], i = [0 : max(1, round(seeds[1] * k)) - 1])
        let(r = seeds[0] * k, n = max(1, round(seeds[1] * k)))
          rotate(i * 360 / n + r * 9) translate([r, 0, foot]) cylinder(d1 = 1.9, d2 = 1.3, h = dome_z(r) + 0.6 - foot, $fn = 10);
    }
    rib_hole(depth = PEG_L - LAYER + 0.4);
    translate([0,0,PEG_L-LAYER+0.39]) cylinder(d1=HOLE_D,d2=DAISY_ROOF_D,h=(HOLE_D-DAISY_ROOF_D)/2+0.01);
  }
}

STEM_LEN = 30;  // straight stem pieces come in 30 mm steps, up to 120 mm
SOLID_BASE = false;
module stem(len = 30, solid = false) {
  difference() {
    cylinder(d = STEM_D, h = len);
    if (!solid) rib_hole();
  }
  translate([0, 0, len]) peg();
}

// Slim shafts, compatible with the existing keyed head/stem joints. Only the short end collars are 8 mm; each swells
// out of the shaft along a soft S-curve SLIM_SHOULDER long, or as long as a short piece has room for.
SLIM_D = 4.8;
SLIM_SOCKET = 10;
SLIM_SHOULDER = 16;
SLIM_TOP = 4;
module slim_stem(len, solid = false) {
  taper = min(SLIM_SHOULDER, (len - SLIM_SOCKET - SLIM_TOP) / 2);
  function r(t) = SLIM_D / 2 + (STEM_D - SLIM_D) / 4 * (1 + cos(180 * t));
  difference() {
    rotate_extrude() polygon([[0, 0], [STEM_D / 2, 0], for (k = [0:8]) [r(k / 8), SLIM_SOCKET + taper * k / 8],
      for (k = [taper * 2 < len - SLIM_SOCKET - SLIM_TOP ? 0 : 1:8]) [r(1 - k / 8), len - SLIM_TOP - taper * (1 - k / 8)], [STEM_D / 2, len], [0, len]]);
    if (!solid) {
      rib_hole();
      translate([0, 0, HOLE_DEPTH - 0.01]) cylinder(d1 = HOLE_D, d2 = 0, h = HOLE_D / 2 + 0.01);
    }
  }
  translate([0, 0, len]) peg();
}

// A 70-degree head adapter, shaped as a round stem bend so it reads as stem, not block: the incoming tube
// runs into the upright column, and the head peg prints upright. The angled socket has a 45-degree teardrop
// roof instead of a horizontal unsupported ceiling; the tube's roof keeps 1.2 mm of wall over it, and a
// 45-degree keel under the tube replaces the old gusset so nothing overhangs.
HEAD_ANGLE = 70;
CONNECTOR_RISE = 15;
CONNECTOR_TOP = 20;
CONNECTOR_MOUTH = 5;
CONNECTOR_INPUT_TOP = 12;
// Tube cross-section in the socket's frame: round, raised 1.4 mm on the roof (-x) side, 45-degree keel below (+x).
module elbow_section(r = STEM_D / 2) {
  hull() { circle(r); translate([-1.4, 0]) circle(r); polygon([[r / sqrt(2), -r / sqrt(2)], [r * sqrt(2), 0], [r / sqrt(2), r / sqrt(2)]]); }
}
module head_connector() {
  d = CONNECTOR_RISE * tan(HEAD_ANGLE / 2);
  mouth = [-d, 0, CONNECTOR_MOUTH];
  difference() {
    intersection() {
      union() {
        cylinder(d = STEM_D, h = CONNECTOR_TOP);
        translate(mouth) rotate([0, HEAD_ANGLE, 0]) hull() {
          for (z = [-1, HOLE_DEPTH + 1]) translate([0, 0, z]) linear_extrude(0.01) elbow_section();
          translate([0, 0, d / sin(HEAD_ANGLE)]) sphere(d = STEM_D);  // where the stem axis meets the column axis
        }
      }
      translate([-50, -50, 0]) cube([50 + STEM_D / 2, 100, 100]);  // bed below, and never wider than the column (app collision shape)
    }
    // Open the whole input face square to the incoming stem, so no hidden skin blocks its peg.
    translate(mouth) rotate([0, HEAD_ANGLE, 0]) translate([-100, -100, -100]) cube([200, 200, 100.01]);
    translate(mouth) rotate([0, HEAD_ANGLE, 0]) {
      rib_hole();  // the key is on the supported lower side; turn the stem's groove inward at assembly
      translate([0, 0, -0.02]) linear_extrude(HOLE_DEPTH + 0.04)
        polygon([[-HOLE_D / sqrt(8), -HOLE_D / sqrt(8)], [-4.2, 0], [-HOLE_D / sqrt(8), HOLE_D / sqrt(8)]]);
    }
  }
  translate([0, 0, CONNECTOR_TOP]) rotate(180) peg();
}

// A stem segment that turns by BEND degrees: a straight base around the ribbed hole, a 20 mm arc, then a peg
// along the new direction. The same 30 mm pitch as a straight segment. Bends stay at or under 30°, so the
// arc's underside and the tilted peg print without supports.
BEND = 30;
module bend() {
  r = 20 / (BEND * PI / 180);
  difference() {
    union() {
      cylinder(d = STEM_D, h = 10);
      translate([r, 0, 10]) mirror([1, 0, 0]) rotate([90, 0, 0]) rotate_extrude(angle = BEND, $fn = 96) translate([r, 0]) circle(d = STEM_D);
    }
    rib_hole();
    translate([0, 0, HOLE_DEPTH - 0.01]) cylinder(d1 = HOLE_D, d2 = 0, h = HOLE_D / 2 + 0.01);
  }
  translate([r - r * cos(BEND), 0, 10 + r * sin(BEND)]) rotate([0, BEND, 0]) translate([0, 0, -0.01]) peg();
}

// Matches model.js leafPoint. The ring rests on the bed along the midrib. Its margins
// rise 1.25 mm per mm of run, with a higher lip on one side and the tip swept down.
function leaf_pt(l, u, v, under) = let(arch = sin(180 * u))
  is_undef(l) ? let(
    root = u <= 1/24, w = root ? 1.55 : 2 - 1.3*u + 7.5*arch, side = abs(v),
    lift = 1.25*w*max(0, side - 0.625),
    top = root ? LAYER : 2.35 + arch*(1.6 + 3.8*v*v + 0.65*v + 0.5*max(0, 1 - 5*side))
  ) [4.2 + 42*u, 3.2*arch*u + w*v, under ? lift : top] : let(
    w = 1.8 - 1.1*u + (l[1]/2 - 1.25)*arch,
    reach = l[0]*sin(l[2])*(u - 0.09*arch)
  ) [1.4 + reach - w*(0.32*v*v + 0.12*v*(2*u-1)) + (under ? 1 : -1),
     1.6*arch + w*v, 7.5 + l[0]*cos(l[2])*u];

module leaf() {
  difference() {
    union() {
      slab(LAYER) circle(d = 11);
      blade(24, 16, function(u,v,b) leaf_pt(undef,u,v,b));
    }
    slide_hole();
  }
}

LEAVES = [];  // [length, width, lean, azimuth] per leaf
FOLIAGE_HUB = 12;
module foliage(hub = 10, roof = false) {
  difference() {
    union() {
      cylinder(d = STEM_D, h = hub);
      for (l = LEAVES) rotate(l[3]) blade(24, 16, function(u,v,b) leaf_pt(l,u,v,b));
    }
    rib_hole();
    if (roof) translate([0, 0, HOLE_DEPTH - 0.01]) cylinder(d1 = HOLE_D, d2 = 0, h = HOLE_D / 2 + 0.01);
  }
}

// ---- thin flowers: printed flat, standing in a foot (print test 5) ----
// Lavender and baby's breath print lying flat as one piece, stem and blooms together, so a 4 mm stem can be
// long and curve outward in its own plane. Blooms stand 0.8 mm prouder than the stem: pause at 3.2 mm and
// swap to the bloom color for green stems. A tab at the bottom slides into a foot on the insert peg; it sits
// 0.8 mm off center, so it only fits one way round and the curve faces out.
THIN_LEN = 150;
THIN_BEND = 15;
LOOSE = false;
FLAT_W = 4;
FLAT_T = 3.2;
BLOOM_T = 4;
TAB = 7;
TAB_X = 0.8;
FOOT_H = 16.5;

function arc_pt(len, bend, s) = let(r = len / (bend * PI / 180), a = bend * s / len) bend == 0 ? [0, s] : [r - r * cos(a), r * sin(a)];
function arc_turn(len, bend, s) = -bend * s / len;

module flat_stem(len, bend) {
  for (k = [0 : 23]) hull() for (s = [k, k + 1] * len / 24)
    translate(arc_pt(len, bend, s)) scale([FLAT_W / 2, FLAT_W / 2, FLAT_T]) intersection() { sphere(d = 2, $fn = 16); translate([-1, -1, 0]) cube(2); }
  if (!LOOSE) translate([-FLAT_W / 2 - TAB_X, -TAB, 0]) cube([FLAT_W, TAB + 0.5, FLAT_T]);
}

// Whorls of five domed florets, shared with model.js lavenderFlorets() and LAVENDER.
LAVENDER_SPAN = 70;
LAVENDER_NODES = 11;
LAVENDER_REACH = 4.6;
LAVENDER_RX = 1.6;
LAVENDER_RY = 3.2;
LAVENDER_THICK = 4;
LAVENDER_SINK = 0.6;
LAVENDER_FAN = [[1, 0.3, 34, 1], [0.5, 1.5, 12, 0.95], [0, 2.6, 0, 0.92]];
function lavender_florets(len) = let(span = min(LAVENDER_SPAN, len - 25)) concat(
  [for (k = [0 : LAVENDER_NODES - 1]) let(t = k / (LAVENDER_NODES - 1), s = len - span - 3 + span * (1 - pow(1 - t, 1.5)),
      taper = 1 - 0.42 * t, lean = k % 2 ? 4 : -4, reach = LAVENDER_REACH * (1 - 0.5 * t))
    each [for (f = LAVENDER_FAN, side = (f[0] > 0 ? [-1, 1] : [1]))
      [s + f[1] * taper, side * f[0] * reach, LAVENDER_RX * taper * f[3], LAVENDER_RY * taper * f[3], -side * f[2] * (1 - 0.3 * t) + lean]]],
  [[len - 2.6, 0, 1.15, 2.1, 0], [len - 0.9, 0, 0.95, 1.7, 0]]);
// The cap of an ellipsoid centred LAVENDER_SINK below the bed: steep at its edge, LAVENDER_THICK at its peak.
module lavender_floret(rx, ry) {
  h = LAVENDER_THICK + LAVENDER_SINK;
  intersection() {
    scale([rx, ry, h]) translate([0, 0, -LAVENDER_SINK / h]) sphere(r = 1, $fn = 18);
    translate([-10, -10, 0]) cube(20);
  }
}
module thin_lavender(len, bend) {
  flat_stem(len, bend);
  for (bud = lavender_florets(len))
    translate(arc_pt(len, bend, bud[0])) rotate(arc_turn(len, bend, bud[0])) translate([bud[1], 0, 0]) rotate(bud[4]) lavender_floret(bud[2], bud[3]);
}

// Baby's breath: a green branch whose collar takes the flat stem's tip, and a white puff pressed onto each twig. Sizes, forks
// [x, y, z], tips [x, y, z, fork] and a puff's balls [x, y, z, radius] are app/model.js SPRIG, SPRIG_FORKS, SPRIG_TIPS and
// PUFF_BALLS (app/model.test.mjs checks).
SPRIG_TWIG = 2.2;
SPRIG_COLLAR = 8.4;
SPRIG_COLLAR_H = 9.5;
SPRIG_SOCKET = 6;
SPRIG_HOLE = 2.5;
SPRIG_SEAT = 5;
SPRIG_FORKS = [[5.8, 2.1, 12.5], [-4.7, 4, 12.5], [-1.1, -6.1, 12.5]];
SPRIG_TIPS = [[0.4, -0.3, 30.5, -1], [14.4, -2.5, 22.5, 0], [8.9, 10.6, 26, 0], [-5, 13.7, 22.5, 1], [-13.7, 2.4, 26, 1], [-9.4, -11.2, 22.5, 2], [4.8, -13.1, 26, 2]];
PUFF_BALLS = [[3.2, 0.0, 1.7, 2.6], [1.1, 3.3, 1.2, 2.0], [-2.5, 2.0, 1.6, 2.5], [-3.0, -2.1, 1.2, 2.0], [0.9, -3.4, 1.5, 2.4], [0.8, 0.7, 6.6, 2.7], [-1.8, -0.7, 5.3, 2.1]];
module thin_sprig(len, bend) { flat_stem(len, bend); }
// A round twig from a to b; its tip narrows to lead into a puff.
module twig(a, b, tip = false) {
  v = b - a; l = norm(v);
  translate(a) rotate([0, acos(v[2] / l), atan2(v[1], v[0])]) {
    sphere(d = SPRIG_TWIG, $fn = 24);
    cylinder(d = SPRIG_TWIG, h = l - (tip ? 0.5 : 0), $fn = 24);
    if (tip) translate([0, 0, l - 0.5]) cylinder(d1 = SPRIG_TWIG, d2 = SPRIG_TWIG - 0.7, h = 0.5, $fn = 24);
  }
}
// Printed upright: the collar's socket has a 45-degree roof, so nothing needs support.
module sprig_branch() {
  w = FLAT_W + 0.4; t = FLAT_T + 0.4;
  difference() {
    union() {
      cylinder(d = SPRIG_COLLAR, h = SPRIG_COLLAR_H, $fn = 48);
      translate([0, 0, SPRIG_COLLAR_H]) cylinder(d1 = SPRIG_COLLAR, d2 = 4, h = 3, $fn = 48);
    }
    translate([-w / 2, -t / 2, -0.01]) cube([w, t, SPRIG_SOCKET + 0.01]);
    translate([0, 0, SPRIG_SOCKET]) linear_extrude(height = w / 2, scale = 0) square([w, t], center = true);
  }
  translate([0, 0, SPRIG_COLLAR_H]) {
    for (f = SPRIG_FORKS) twig([0, 0, 0], f);
    for (p = SPRIG_TIPS) twig(p[3] < 0 ? [0, 0, 0] : SPRIG_FORKS[p[3]], [p[0], p[1], p[2]], true);
  }
}
// A long stem prints as two pieces, so it fits a small bed. This sleeve joins them, both flat sides the same way: a socket
// at each end, the lower one with a 45-degree roof. Three crush ribs hold each stem's flat side against the wall.
SPRIG_JOIN = 24;
SPRIG_JOIN_DEPTH = 10;
module sprig_sleeve() {
  w = FLAT_W + 0.4; t = FLAT_T + 0.4; d = SPRIG_JOIN_DEPTH;
  module mouth() {
    difference() {
      translate([-w / 2, -t / 2, -0.01]) cube([w, t, d + 0.01]);
      for (x = [-1, 1]) translate([x * w / 2 - RIB + 0.05, -t / 2 + 0.3, 0.9]) cube([2 * (RIB - 0.05), 0.6, d]);
      translate([-0.3, t / 2 - RIB - 0.2, 0.9]) cube([0.6, 2, d]);
    }
    hull() { translate([-w / 2 - 0.4, -t / 2 - 0.4, -0.01]) cube([w + 0.8, t + 0.8, 0.01]); translate([-w / 2, -t / 2, 0.4]) cube([w, t, 0.01]); }
  }
  difference() {
    cylinder(d = SPRIG_COLLAR, h = SPRIG_JOIN);
    mouth();
    translate([0, 0, d]) linear_extrude(height = w / 2, scale = 0) square([w, t], center = true);
    translate([0, 0, SPRIG_JOIN]) mirror([0, 0, 1]) mouth();
  }
}
// Printed on its flat underside. Three crush ribs, half the height of the stem joints' RIB, grip the twig.
module sprig_puff() {
  difference() {
    above_bed() {
      cylinder(d = 5, h = SPRIG_SEAT + 2.5, $fn = 32);
      for (b = PUFF_BALLS) translate([b[0], b[1], b[2]]) sphere(r = b[3], $fn = 40);
    }
    difference() {
      translate([0, 0, -0.01]) cylinder(d = SPRIG_HOLE, h = SPRIG_SEAT + 0.01, $fn = 32);
      for (i = [0 : 2]) rotate(60 + i * 120) translate([SPRIG_HOLE / 2 - RIB / 2, -0.3, 0.7]) cube([1, 0.6, SPRIG_SEAT]);
    }
    translate([0, 0, SPRIG_SEAT - 0.01]) cylinder(d1 = SPRIG_HOLE, d2 = 0, h = SPRIG_HOLE / 2, $fn = 32);
    translate([0, 0, -0.01]) cylinder(d1 = SPRIG_HOLE + 0.8, d2 = SPRIG_HOLE, h = 0.4, $fn = 32);
  }
}

// Sits on an insert peg (keyed, so its slot faces the way the peg leans); the flat flower's tab slides in.
module foot() {
  difference() {
    cylinder(d = 10, h = FOOT_H);
    rib_hole();
    translate([-FLAT_W / 2 - TAB_X - 0.15, -FLAT_T / 2 - 0.15, FOOT_H - TAB]) cube([FLAT_W + 0.3, FLAT_T + 0.3, TAB + 1]);
  }
}

// ---- holder: a bucket, and an insert that wedges into its taper just below the rim ----
PEGS = [];  // per flower: [x, y, lean, azimuth] at the insert's top face (app/model.js layout())
// The preview's bucket, outer wall as [r, z] from the bottom; the rim is at z = 95.
BUCKET = [[34, 0], [36, 3], [38, 12], [39, 14], [41, 17], [46, 52], [47, 54], [49, 57], [54, 89], [55, 92], [56, 94], [56, 95]];
WALL = 1.6;
INSERT_TOP = 82;       // 13 mm below the rim: the preview's soil level
INSERT_T = 6;
BOSS = 4;              // each stem stands on a boss square to it

module bucket() {
  rotate_extrude($fn = 96) polygon(concat([[0, 0]], BUCKET, [for (i = [len(BUCKET) - 1 : -1 : 1]) [BUCKET[i][0] - WALL, max(BUCKET[i][1], 2)]], [[0, 2]]));
}

// Open, continuous wall with no ledges or handles: suitable for spiral-vase slicing.
// Use a 4 mm bottom, zero top layers/infill and the slicer's single continuous wall.
// The wide base accepts ballast; actual stability still needs a print test.
VASE_PROFILE = [[45, 0], [49, 8], [49, 25], [18, 92], [18, 105]];
VASE_WALL = 0.8;
VASE_FLOOR = 4;
VASE_FLUTES = 0;       // vertical ribs (app/model.js fluted): 0 is a plain round vase
VASE_FLUTE_DEPTH = 0;  // how far a rib bulges out, as a fraction of the radius
// A fluted ring of radius r: bulges outward only, so the inside is never smaller than the round profile.
module fluted_ring(r) {
  m = VASE_FLUTES * 8;
  polygon([for (k = [0 : m - 1]) let(a = 360 * k / m, rr = r * (1 + VASE_FLUTE_DEPTH * (1 + cos(VASE_FLUTES * a)) / 2)) [rr * cos(a), rr * sin(a)]]);
}
// Profile segments stacked as scaled fluted rings; scaling a ring by r2/r1 gives exactly the next ring.
module fluted_body(profile) {
  for (i = [0 : len(profile) - 2]) let(p = profile[i], q = profile[i + 1])
    translate([0, 0, p[1]]) linear_extrude(q[1] - p[1], scale = q[0] / p[0]) fluted_ring(p[0]);
}
module vase_neck() {
  top = VASE_PROFILE[len(VASE_PROFILE)-1][0];
  difference() {
    if (VASE_FLUTES == 0) cylinder(r=top,h=12,$fn=96);
    else linear_extrude(12) fluted_ring(top);
    translate([0,0,-.01]) cylinder(r=top-VASE_WALL,h=12.02,$fn=96);
  }
}

module vase() {
  floor_r = lookup(VASE_FLOOR, [for (p = VASE_PROFILE) [p[1], p[0]]]);
  if (VASE_FLUTES == 0)
    rotate_extrude($fn = 96) polygon(concat([[0, 0]], VASE_PROFILE,
      [for (i = [len(VASE_PROFILE) - 1 : -1 : 1]) [VASE_PROFILE[i][0] - VASE_WALL, VASE_PROFILE[i][1]]],
      [[floor_r - VASE_WALL, VASE_FLOOR], [0, VASE_FLOOR]]));
  else difference() {
    fluted_body(VASE_PROFILE);
    let(top = VASE_PROFILE[len(VASE_PROFILE) - 1])
      fluted_body(concat([[floor_r - VASE_WALL, VASE_FLOOR]],
        [for (p = VASE_PROFILE) if (p[1] > VASE_FLOOR) [p[0] - VASE_WALL, p[1]]], [[top[0] - VASE_WALL, top[1] + 1]]));
  }
}

// Sized to the bucket's inner wall where the insert's underside sits, so it wedges there.
module insert() {
  r = lookup(INSERT_TOP - INSERT_T, [for (p = BUCKET) [p[1], p[0]]]) - WALL - 0.1;
  above_bed() {
    cylinder(r = r, h = INSERT_T, $fn = 96);
    for (p = PEGS) translate([p[0], p[1], INSERT_T]) rotate([0, 0, p[3]]) rotate([0, p[2], 0]) {
      translate([0, 0, -INSERT_T - 4]) cylinder(d = STEM_D, h = INSERT_T + 4 + BOSS);
      translate([0, 0, BOSS - 0.01]) peg();
    }
  }
}

// ---- fit test: the small calibration kit, and any full kit that asks for it ----
// Keyed holes with crush ribs of 0.1 to 0.5 mm (labeled 1 to 5); the parts use the hole you choose, 4 by default.
// Against the 5 mm peg, hole 3 is a zero-clearance fit; holes 1 and 2 leave 0.2 and 0.1 mm of clearance per side
// for printers that print holes small.
module coupon() {
  ribs = [0.1, 0.2, 0.3, 0.4, 0.5];
  difference() {
    translate([-7, -7, 0]) cube([14 * len(ribs), 14, 10]);
    for (k = [0 : len(ribs) - 1]) translate([k * 14, 0, 10]) mirror([0, 0, 1]) rib_hole(rib = ribs[k]);  // open on top
    for (k = [0 : len(ribs) - 1]) translate([k * 14, -6.2, 10 - 0.6]) linear_extrude(1) text(str(round(ribs[k] * 10)), size = 3, halign = "center");
  }
}

module test_peg() {
  cylinder(d = 12, h = 2);
  translate([0, 0, 2]) peg();
}

if (part == "head") head();
else if (part == "coupon") coupon();
else if (part == "test_peg") test_peg();
else if (part == "insert") insert();
else if (part == "bend") bend();
// Flat flowers lie across the bed's diagonal, so stems up to 240 mm fit a 220 mm bed.
else if (part == "thin_lavender") rotate(45 + THIN_BEND / 2) thin_lavender(THIN_LEN, THIN_BEND);
else if (part == "thin_sprig") rotate(45 + THIN_BEND / 2) thin_sprig(THIN_LEN, THIN_BEND);
else if (part == "foot") foot();
else if (part == "sprig_branch") sprig_branch();
else if (part == "sprig_puff") sprig_puff();
else if (part == "sprig_sleeve") sprig_sleeve();
else if (part == "foliage") foliage();
else if (part == "slim_foliage") foliage(FOLIAGE_HUB, true);
else if (part == "bucket") bucket();
else if (part == "vase") vase();
else if (part == "vase_neck") vase_neck();
else if (part == "center") center(CENTER_D, CENTER_H, CENTER_RING);
else if (part == "stem") stem(STEM_LEN, SOLID_BASE);
else if (part == "slim_stem") slim_stem(STEM_LEN, SOLID_BASE);
else if (part == "head_connector") head_connector();
else if (part == "leaf") leaf();
