// A conservative radial envelope in the paper's local frame. Each triangle fills
// its height span, so leaf interiors (not just their tips) are kept inside.
export function paperEnvelope(triangles, height, margin = 3, slope = 1) {
  const step = 2, radii = new Float64Array(Math.ceil(height / step) + 3);
  for (let i = 0; i < triangles.length; i += 9) {
    let low = Infinity, high = -Infinity, radius = 0;
    for (let j = 0; j < 9; j += 3) {
      low = Math.min(low, triangles[i+j+1]); high = Math.max(high, triangles[i+j+1]);
      radius = Math.max(radius, Math.hypot(triangles[i+j], triangles[i+j+2]));
    }
    if (low > height + 4 || high < 0) continue;
    for (let b = Math.max(0, Math.floor((low-4)/step)); b <= Math.min(radii.length-1, Math.ceil((high+4)/step)); b++) radii[b] = Math.max(radii[b], radius);
  }
  // Lipschitz majorant: paper cannot cut inward faster than `slope` units per
  // unit of height. Broad folds stay smooth while enclosing the measured geometry.
  for (let i = 1; i < radii.length; i++) radii[i] = Math.max(radii[i], radii[i-1]-step*slope);
  for (let i = radii.length-2; i >= 0; i--) radii[i] = Math.max(radii[i], radii[i+1]-step*slope);
  return y => {
    const p = Math.max(0, Math.min(radii.length-1.001, y/step)), i = Math.floor(p);
    return radii[i]*(1-(p-i)) + radii[i+1]*(p-i) + margin;
  };
}
