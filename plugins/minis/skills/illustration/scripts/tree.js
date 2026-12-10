// Layer tree with paints, for reading a library neighbour — paste into use_figma, replace __ID__.
// Output notation: L55 = linear gradient at 55° (0° right, 90° down), R = radial, colour:position%,
// /92 = stop opacity, @55 = paint opacity, w6 = stroke weight, C/I/O = stroke align.
const n = await figma.getNodeByIdAsync('__ID__'), fb = n.absoluteBoundingBox;
const hex = c => [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
function paint(p, m) {
  if (p.visible === false) return null;
  const o = p.opacity !== undefined && p.opacity < 1 ? '@' + Math.round(p.opacity * 100) : '';
  if (p.type === 'SOLID') return hex(p.color) + o;
  if (p.type.startsWith('GRADIENT')) {
    const t = p.gradientTransform, det = t[0][0] * t[1][1] - t[0][1] * t[1][0];
    const inv = (gx, gy) => { const x = gx - t[0][2], y = gy - t[1][2]; return [(t[1][1] * x - t[0][1] * y) / det * m.width, (-t[1][0] * x + t[0][0] * y) / det * m.height]; };
    const a = inv(0, 0.5), b = inv(1, 0.5), ang = Math.round(Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI);
    return (p.type === 'GRADIENT_LINEAR' ? 'L' : 'R') + ang + '[' + p.gradientStops.map(s => hex(s.color) + (s.color.a < 1 ? '/' + Math.round(s.color.a * 100) : '') + ':' + Math.round(s.position * 100)).join(' ') + ']' + o;
  }
  return p.type;
}
function walk(m, d) {
  let s = '  '.repeat(d) + m.type[0] + ' "' + m.name + '"';
  const b = m.absoluteRenderBounds;
  if (b) s += ' ' + Math.round(b.x - fb.x) + ',' + Math.round(b.y - fb.y) + ' ' + Math.round(b.width) + 'x' + Math.round(b.height);
  if ('fills' in m && Array.isArray(m.fills) && !('children' in m)) { const f = m.fills.map(p => paint(p, m)).filter(Boolean); if (f.length) s += ' F:' + f.join('+'); }
  if ('strokes' in m && m.strokes.length) s += ' S:' + m.strokes.map(p => paint(p, m)).filter(Boolean).join('+') + ' w' + (typeof m.strokeWeight === 'number' ? Math.round(m.strokeWeight * 100) / 100 : 'mix') + ' ' + m.strokeAlign[0];
  if ('opacity' in m && m.opacity < 1) s += ' op' + Math.round(m.opacity * 100);
  if (m.isMask) s += ' MASK';
  if (m.type === 'VECTOR') s += ' a' + m.vectorPaths.reduce((q, p) => q + (p.data.match(/[MLCQ]/g) || []).length, 0);
  if (m.rotation) s += ' rot' + Math.round(m.rotation);
  let out = [s];
  if ('children' in m) for (const c of m.children) out = out.concat(walk(c, d + 1));
  return out;
}
return walk(n, 0).join('\n');
