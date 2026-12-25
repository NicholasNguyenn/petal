# Soften the Meshy roses' fine wrinkles so they match the smoother tulips and daisies.
#   python -I flowers/fit/soften_roses.py <folder with the original garden-rose-*.js> <out folder>
# The originals are the roses before 2026-12-24: git show bca8c58:app/garden-rose-{bud,half,data}.js. Never run it on
# its own output. Then copy the results to app/ and run app/fit-gardens.mjs and app/solve-ready-made.mjs.
# The bottom 12 mm with the socket stays as it was, and so does anything within 1 mm of a wall thinner than 1.5 mm.
# Smoothing backs off wherever a face would fold over or pass the 45 degree overhang limit, and is repeated without
# the spots where a wall ended up thinner than 1.2 mm.
import base64, os, sys
sys.path[:0] = [os.environ.get('PETAL_MESH_LIB', r'C:\Users\glitc\Documents\Codex\work\petal-rose-1214\ai-rose-1215\meshystudy\lib')]
import numpy as np, trimesh as tm, manifold3d as md
from pathlib import Path
from scipy.sparse import csr_matrix, diags
from scipy.spatial import cKDTree

PASSES, SHARPEN = 130, 0.45

def ramp(d):
    x = np.clip(d, 0, 1)
    return x * x * (3 - 2 * x)

def points(v, f):
    t = tm.Trimesh(v, f, process=False)
    return md.Manifold(md.Mesh(v.astype('f'), f.copy())), [(v, t.vertex_normals), (t.triangles_center, t.face_normals)]

def thin_spots(v, f, limit=1.5):
    m, sides = points(v, f)
    out = []
    for pos, norm in sides:
        for p, n in zip(pos, norm):
            if p[2] > 11 and (hit := m.ray_cast(p - .001 * n, p - limit * n)): out.extend((p, hit[0].position))
    return np.array(out)

def walls(v, f):  # wall thickness at every vertex and face centre, 2.0 where it is over 1.3 mm
    m, sides = points(v, f)
    return np.hstack([[x[0].distance * 1.3 + .001 if p[2] > 11 and (x := m.ray_cast(p - .001 * n, p - 1.301 * n)) else 2.0
                       for p, n in zip(pos, norm)] for pos, norm in sides])

def soften(v, f, keep):
    mesh = tm.Trimesh(v, f, process=False)
    a, b = mesh.edges.T
    A = csr_matrix((1 / np.maximum(.1, np.linalg.norm(v[a] - v[b], axis=1)), (a, b)), shape=(len(v),) * 2)
    A = diags(1 / A.sum(1).A1) @ A
    p = v.copy()
    for _ in range(PASSES): p = .5 * (p + A @ p)
    wide = p.copy()
    for _ in range(2 * PASSES): wide = .5 * (wide + A @ wide)
    p += SHARPEN * (p - wide)  # keep the big petal folds that plain smoothing would flatten
    mask = ramp((v[:, 2] - 12) / 5) * ramp((cKDTree(keep).query(v)[0] - .95) / 2)
    for _ in range(12):
        u = (v + (p - v) * mask[:, None]).astype('f')
        w = tm.Trimesh(u, f, process=False)
        bad = ((mesh.face_normals * w.face_normals).sum(axis=1) < .15) | ((w.face_normals[:, 2] < -.707) & (mesh.face_normals[:, 2] >= -.707))
        if not bad.any(): return u
        mask *= ramp((cKDTree(v[f[bad].ravel()]).query(v)[0] - .2) / 1.5)
    raise SystemExit('some faces still fold over')

source, out = map(Path, sys.argv[1:3])
for path in sorted(source.glob('garden-rose-*.js')):
    head, blob, end = path.read_bytes().split(b'"')
    raw = bytearray(base64.b64decode(blob)); n = int(np.frombuffer(raw, '<u4', 1)[0])
    v = np.frombuffer(raw, '<f4', n * 3, 8).reshape(-1, 3).astype(float).copy()
    f = np.frombuffer(raw, '<u4', offset=8 + 12 * n).reshape(-1, 3).copy()
    keep, before = thin_spots(v, f), walls(v, f)
    for _ in range(8):
        u = soften(v, f, keep); after = walls(u.astype(float), f); bad = (after < 1.2) & (after < before - .02)
        if not bad.any(): break
        keep = np.vstack([keep, np.vstack([v, v[f].mean(1)])[bad]])
    else: raise SystemExit(f'{path.name}: walls still too thin')
    raw[8:8 + 12 * n] = u.astype('<f4').tobytes()
    (out / path.name).write_bytes(head + b'"' + base64.b64encode(raw) + b'"' + end)
    print(path.name, 'moved up to', round(float(np.linalg.norm(u - v, axis=1).max()), 2), 'mm')
