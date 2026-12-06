// Track helpers for Figma Motion — paste at the top of a use_figma script, then write the tracks.
// Tracks are dense samples every 0.02 s with LINEAR segments (91 keys over 1.8 s): springs, gravity
// and compound phases can all be written this way, and the result replays exactly on the web.
// Check values: el(0.1) = 0.913, el(0.2) = 1.235, el(0.5) = 0.976; EO(0.25) = 0.775; EIO(0.5) = 0.596.
const DUR = 1.8, STEP = 0.02;

// cubic-bezier easing
const cb = (x1, y1, x2, y2) => {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = t => ((ax * t + bx) * t + cx) * t, Y = t => ((ay * t + by) * t + cy) * t, dX = t => (3 * ax * t + 2 * bx) * t + cx;
  return x => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) { const e = X(t) - x, d = dX(t); if (Math.abs(e) < 1e-6 || Math.abs(d) < 1e-6) break; t -= e / d; }
    return Y(t);
  };
};
const EO = cb(0.23, 1, 0.32, 1);          // ease-out — the STYLE's only three curves: EO, EIO, el
const EIO = cb(0.77, 0, 0.175, 1);        // ease-in-out
const el = u => u <= 0 ? 0 : u >= 1 ? 1 : Math.pow(2, -10 * u) * Math.sin((u - 0.45 / 4) * (2 * Math.PI) / 0.45) + 1; // elastic out, period 0.45

// one segment: from a to b between t0 and t1 with easing e (holds the end values outside the segment)
const seg = (t, t0, t1, a, b, e = EO) => a + (b - a) * e(Math.min(1, Math.max(0, (t - t0) / (t1 - t0))));

// FLOAT track (TRANSLATION_X/Y, ROTATION, OPACITY, SCALE_X, SCALE_Y); the last key is forced to the rest value
const track = (fn, rest) => {
  const k = [], n = Math.round(DUR / STEP);
  for (let i = 0; i <= n; i++) {
    const t = Math.round(i * STEP * 1000) / 1000;
    k.push({ timelinePosition: t, value: { type: 'FLOAT', value: Math.round(fn(t) * 1000) / 1000 }, easing: { type: 'LINEAR' } });
  }
  k[k.length - 1].value.value = rest;
  return { baseValue: { type: 'FLOAT', value: rest }, keyframes: k };
};

// VECTOR track (SCALE_XY)
const trackXY = (fn, rest) => {
  const k = [], n = Math.round(DUR / STEP);
  for (let i = 0; i <= n; i++) {
    const t = Math.round(i * STEP * 1000) / 1000, v = Math.round(fn(t) * 1000) / 1000;
    k.push({ timelinePosition: t, value: { type: 'VECTOR', value: { x: v, y: v } }, easing: { type: 'LINEAR' } });
  }
  k[k.length - 1].value.value = { x: rest, y: rest };
  return { baseValue: { type: 'VECTOR', value: { x: rest, y: rest } }, keyframes: k };
};

// Example: anticipation, jump, elastic settle — on a CHILD of the top-level frame, never the frame itself.
// node.manualKeyframeTracks = {
//   ...node.manualKeyframeTracks,
//   TRANSLATION_Y: track(t => t < 0.42 ? seg(t, 0.28, 0.42, 0, 3, EIO)
//                           : t < 0.62 ? seg(t, 0.42, 0.62, 3, -16, EO)
//                           : -16 + 16 * el((t - 0.62) / 0.9), 0),
//   SCALE_XY: trackXY(t => t < 0.42 ? seg(t, 0.28, 0.42, 1, 0.97, EIO) : seg(t, 0.42, 0.70, 0.97, 1, EO), 1),
// };
// frame.setTimelineDuration(frame.timelines[0].id, 1.8);   // a new frame defaults to 2.0 s
