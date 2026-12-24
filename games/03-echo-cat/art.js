/** A night street in cut paper: each sheet is a flat colour with a small shadow. */
import { WIDE } from './data.js';
const TAU = Math.PI * 2, C = { sky: '#0d262c', far: '#17424a', near: '#1f5a60', roof: '#2f7672', moon: '#ffce54', paper: '#f6ecd2', road: '#4a6369', earth: ['#6d4a3a', '#593a30', '#442b26'], coral: '#e9765b', coat: ['#f6ecd2', '#e9765b', '#8fa9ab'] };

export function layout(w, h) { const top = Math.round(h * 0.42), road = Math.max(26, h * 0.05), pad = Math.max(14, w * 0.03); return { w, h, top, road, pad, px: (x) => pad + (x / WIDE) * (w - pad * 2), ux: (p) => ((p - pad) / (w - pad * 2)) * WIDE, dy: (d) => top + road + (h - top - road - 70) * d }; }
const sheet = (c, fill, path, s = 6) => { c.save(); c.shadowColor = 'rgb(0 0 0 / .45)'; c.shadowBlur = s; c.shadowOffsetY = s * 0.6; c.fillStyle = fill; c.beginPath(); path(c); c.fill(); c.restore(); };

/** Street and soil, painted once for each size and street. */
export function paint(L, seed) {
  const cv = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1); cv.width = L.w * d; cv.height = L.h * d; const c = cv.getContext('2d'); c.scale(d, d);
  const { w, h, top, road } = L, R = (i) => { const s = Math.sin(seed * 12.9 + i * 78.2) * 43758.5; return s - Math.floor(s); };
  c.fillStyle = C.sky; c.fillRect(0, 0, w, h);
  const mr = Math.min(top * 0.22, 60); sheet(c, C.moon, (x) => x.arc(w * 0.8, top * 0.32, mr, 0, TAU), 14); c.fillStyle = '#eab83e'; for (const [a, b, r] of [[-0.3, -0.2, 0.18], [0.25, 0.3, 0.24], [0.3, -0.35, 0.1]]) { c.beginPath(); c.arc(w * 0.8 + a * mr, top * 0.32 + b * mr, r * mr, 0, TAU); c.fill(); }
  c.fillStyle = C.paper; for (let i = 0; i < 16; i++) c.fillRect(R(i) * w, R(i + 40) * top * 0.6, 3, 3);
  const bw = Math.max(74, w / 9), n = Math.ceil(w / bw) + 1;
  for (let i = 0; i < n; i++) { const bh = top * (0.42 + R(i + 9) * 0.22), x = i * bw - 20; sheet(c, C.far, (q) => { q.rect(x, top - bh, bw + 1, bh); if (R(i) > 0.5) q.arc(x + bw / 2, top - bh, bw * 0.24, 0, TAU); }); }
  for (let i = 0; i < n; i++) { const bh = top * (0.24 + R(i + 3) * 0.16), x = i * bw * 1.05 - 40 * R(2); sheet(c, i % 2 ? C.near : C.roof, (q) => { q.moveTo(x, top); q.lineTo(x, top - bh); if (i % 2) q.lineTo(x + bw * 0.45, top - bh - bw * 0.26); q.lineTo(x + bw * 0.9, top - bh); q.lineTo(x + bw * 0.9, top); }); if (R(i + 20) > 0.35) { c.fillStyle = '#b5894a'; c.fillRect(x + bw * 0.2, top - bh * 0.72, bw * 0.16, bh * 0.26); c.fillRect(x + bw * 0.52, top - bh * 0.72, bw * 0.16, bh * 0.26); } }
  for (let i = 0; i < 3; i++) { const y = top + road + (h - top - road) * [0, 0.34, 0.7][i]; sheet(c, C.earth[i], (q) => { q.moveTo(0, h); q.lineTo(0, y); for (let x = 0; x <= w + 30; x += 30) q.lineTo(x, y + (i ? Math.sin(x * 0.02 + i * 2 + seed) * 9 : 0)); q.lineTo(w, h); }, 9); }
  c.fillStyle = 'rgb(246 236 210 / .13)'; for (let i = 0; i < 46; i++) { c.beginPath(); c.ellipse(R(i + 60) * w, top + road + 12 + R(i + 120) * (h - top - road), 3 + R(i) * 6, 2 + R(i + 5) * 3, R(i) * 3, 0, TAU); c.fill(); }
  sheet(c, C.road, (q) => q.rect(0, top, w, road), 8); c.fillStyle = C.paper; for (let x = 10; x < w; x += 54) c.fillRect(x, top + road * 0.42, 26, 4);
  return cv;
}
export function cat(c, x, y, s, coat, awake) {
  c.save(); c.translate(x, y); const f = C.coat[coat], line = '#2a2320';
  sheet(c, f, (q) => { q.ellipse(0, s * 0.2, s, s * 0.62, 0, 0, TAU); }); sheet(c, f, (q) => { q.moveTo(-s * 1.2, -s * 0.72); q.lineTo(-s * 0.96, -s * 0.1); q.arc(-s * 0.62, -s * 0.08, s * 0.46, Math.PI, 0, true); q.lineTo(-s * 0.14, -s * 0.72); q.lineTo(-s * 0.44, -s * 0.46); q.lineTo(-s * 0.84, -s * 0.46); }, 4);
  c.strokeStyle = f; c.lineWidth = s * 0.2; c.lineCap = 'round'; c.beginPath(); c.arc(s * 0.75, -s * 0.1, s * 0.5, awake ? -2.6 : 0.4, awake ? 1 : 2.4); c.stroke();
  c.strokeStyle = line; c.fillStyle = line; c.lineWidth = Math.max(1.6, s * 0.06);
  for (const e of [-0.8, -0.44]) { c.beginPath(); if (awake) { c.arc(e * s, -s * 0.12, s * 0.07, 0, TAU); c.fill(); } else { c.arc(e * s, -s * 0.12, s * 0.09, 0.2, Math.PI - 0.2); c.stroke(); } }
  c.beginPath(); c.moveTo(-s * 0.68, s * 0.03); c.lineTo(-s * 0.62, s * 0.09); c.lineTo(-s * 0.56, s * 0.03); c.stroke(); for (const k of [0, 1]) { c.beginPath(); c.moveTo(-s * 0.42, s * (0.02 + k * 0.1)); c.lineTo(-s * 0.1, s * (-0.04 + k * 0.16)); c.moveTo(-s * 0.82, s * (0.02 + k * 0.1)); c.lineTo(-s * 1.14, s * (-0.04 + k * 0.16)); c.stroke(); }
  for (const k of [0.05, 0.35, 0.65]) { c.beginPath(); c.arc(k * s, -s * 0.36, s * 0.3, 0.7, 1.9); c.stroke(); } c.restore();
}
function pot(c, x, y, s) { sheet(c, '#b5562f', (q) => { q.ellipse(x, y + s * 0.1, s * 0.72, s * 0.66, 0, 0, TAU); }); sheet(c, '#d9783f', (q) => q.rect(x - s * 0.44, y - s * 0.74, s * 0.88, s * 0.24), 3); c.strokeStyle = C.paper; c.lineWidth = 2; c.setLineDash([4, 4]); c.beginPath(); c.ellipse(x, y, s * 0.68, s * 0.14, 0, 0, Math.PI); c.stroke(); c.setLineDash([]); }

/** Answer bars above the road: rounded for a cat, square for a pot, so shape tells them apart, not colour. */
function meter(c, x, y, a, s) { for (let i = 0; i < 5; i++) { const on = i < a.bars, w = s * (0.7 + i * 0.26), yy = y - i * s * 0.36; c.lineWidth = on ? s * 0.2 : 1.2; c.strokeStyle = on ? (a.kind === 'cat' ? C.moon : C.coral) : 'rgb(246 236 210 / .3)'; c.beginPath(); if (a.kind === 'cat') c.arc(x, yy + w * 0.7, w, -Math.PI * 0.72, -Math.PI * 0.28); else { c.moveTo(x - w * 0.6, yy); c.lineTo(x + w * 0.6, yy); } c.stroke(); } }

/** v: { L, bg, street, marks: [{x, answers}], sel, waves, holes, open, t, still } */
export function draw(c, v) {
  const { L } = v, s = Math.min(L.w * 0.055 + 6, L.h * 0.052); c.drawImage(v.bg, 0, 0, L.w, L.h);
  const things = (all) => v.street.things.forEach((t) => { if (!all && !t.show) return; const x = L.px(t.x), y = L.dy(t.d); if (t.kind === 'cat') cat(c, x, y, s, t.coat, t.found); else pot(c, x, y, s); });
  const hole = (x, d, k) => { const r = s * 2.1 * k; c.save(); c.beginPath(); c.moveTo(L.px(x) - r, L.top); c.lineTo(L.px(x) + r, L.top); c.lineTo(L.px(x) + r * 0.86, L.dy(d) + s * 1.3); c.lineTo(L.px(x) - r * 0.86, L.dy(d) + s * 1.3); c.closePath(); c.fillStyle = '#1b1210'; c.fill(); c.strokeStyle = C.paper; c.lineWidth = 2.5; c.setLineDash([7, 5]); c.stroke(); c.setLineDash([]); c.restore(); };
  v.holes.forEach((q) => hole(q.x, q.d, q.k));
  if (v.open > 0) { c.save(); c.globalAlpha = v.open; c.fillStyle = 'rgb(20 12 10 / .72)'; c.fillRect(0, L.top, L.w, L.h); c.fillRect(0, L.top, L.w, L.road); things(true); c.restore(); c.save(); c.translate(0, -v.open * L.road * 1.2); c.fillStyle = C.road; c.fillRect(0, L.top, L.w, L.road); c.restore(); } else things(false);
  v.marks.forEach((m, i) => { const x = L.px(m.x), last = i === v.marks.length - 1, k = last ? 1 : 0.62; c.globalAlpha = last ? 1 : 0.75; m.answers.forEach((a, j) => meter(c, x + (m.answers.length > 1 ? (j ? 1 : -1) * s * 0.75 * k : 0), L.top - 12, a, s * k)); if (!m.answers.length) { c.strokeStyle = C.paper; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 6, L.top - 16); c.lineTo(x + 6, L.top - 16); c.stroke(); } c.globalAlpha = 1; });
  v.waves.forEach((q) => { if (q.wait > 0) return; const r = q.r; c.save(); c.beginPath(); c.rect(0, L.top + L.road, L.w, L.h); c.clip(); c.globalAlpha = Math.max(0, q.a); c.strokeStyle = q.c; c.lineWidth = q.w; for (let k = 0; k < 3; k++) { if (r - k * 12 <= 0) break; c.beginPath(); if (q.square) c.rect(q.x - r + k * 12, q.y - r + k * 12, (r - k * 12) * 2, (r - k * 12) * 2); else c.arc(q.x, q.y, r - k * 12, 0, TAU); c.stroke(); } c.restore(); });
  if (v.sel !== null) { const x = L.px(v.sel), y = L.top + L.road / 2; c.fillStyle = C.moon; c.strokeStyle = '#12262b'; c.lineWidth = 3; c.beginPath(); c.ellipse(x, y, s * 1.1, L.road * 0.42, 0, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.arc(x, y - 3, 6, Math.PI, 0); c.stroke(); }
}
export const colour = C;
