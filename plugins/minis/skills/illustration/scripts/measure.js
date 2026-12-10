// Measurement gate for an illustration frame — paste into use_figma, replace __ID__ with the node ID.
// Run it on the new frame and on 2–3 library neighbours, then compare line by line (SKILL.md → "Measure").
const n = await figma.getNodeByIdAsync('__ID__');
const fb = n.absoluteBoundingBox;
const hex = c => [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, anchors = 0, maxA = 0;
const sw = {}, sc = {}, fc = {}, bad = [];
for (const m of n.findAll(() => true)) {
  if (m.visible === false) continue;
  const leaf = !('children' in m) || m.type === 'BOOLEAN_OPERATION';
  const b = m.absoluteRenderBounds;
  if (leaf && b && !m.isMask) {
    x0 = Math.min(x0, b.x); y0 = Math.min(y0, b.y);
    x1 = Math.max(x1, b.x + b.width); y1 = Math.max(y1, b.y + b.height);
  }
  if (m.type === 'VECTOR') {
    const a = m.vectorPaths.reduce((s, p) => s + (p.data.match(/[MLCQ]/g) || []).length, 0);
    anchors += a; maxA = Math.max(maxA, a);
  }
  if ('strokes' in m && m.strokes.length) {
    const w = typeof m.strokeWeight === 'number' ? Math.round(m.strokeWeight * 100) / 100 : 'mix';
    sw[w] = (sw[w] || 0) + 1;
    for (const s of m.strokes) if (s.type === 'SOLID') sc[hex(s.color)] = (sc[hex(s.color)] || 0) + 1;
    if (m.strokeAlign !== 'CENTER') bad.push(m.name + ': strokeAlign ' + m.strokeAlign);
  }
  if ('fills' in m && Array.isArray(m.fills)) {
    for (const f of m.fills) {
      if (f.visible === false) continue;
      if (f.type === 'SOLID') fc[hex(f.color)] = (fc[hex(f.color)] || 0) + 1;
      else if (f.type.startsWith('GRADIENT')) for (const s of f.gradientStops) fc[hex(s.color)] = (fc[hex(s.color)] || 0) + 1;
    }
  }
  if ('effects' in m && m.effects.length) bad.push(m.name + ': effect');
  if ('blendMode' in m && !['NORMAL', 'PASS_THROUGH'].includes(m.blendMode)) bad.push(m.name + ': blend ' + m.blendMode);
}
const w = x1 - x0, h = y1 - y0, L = Math.max(w, h), S = Math.min(w, h), r = v => Math.round(v * 10) / 10;
return {
  frame: [n.width, n.height], fills: n.fills.length, clip: n.clipsContent,
  ink: [r(w), r(h)],
  margins: { l: r(x0 - fb.x), t: r(y0 - fb.y), r: r(fb.x + fb.width - x1), b: r(fb.y + fb.height - y1) },
  B: r(L * Math.pow(S / L, 0.25)),
  nodes: n.findAll(() => true).length, anchors, maxA,
  strokeWeights: sw, strokeColors: sc, fillColors: fc, bad,
};
