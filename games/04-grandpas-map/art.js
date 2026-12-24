/** A street painted like an old village plan, with things drawn standing up. */
import { fieldMap } from '../../shared/kit.js';
import { LONG, SHEET, SHORT } from './data.js';
const TAU = Math.PI * 2, INK = '#4a2a14';
const noise = (i) => { const s = Math.sin(i * 91.7) * 43758.5; return s - Math.floor(s); };

export function paintStreet(w, h, seed) {
  const m = fieldMap(w, h, SHORT, LONG, 6), cv = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1); cv.width = w * d; cv.height = h * d; const c = cv.getContext('2d'); c.scale(d, d);
  const N = (i) => noise(i + seed * 13);
  c.fillStyle = '#cfd6a2'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 130; i++) { c.fillStyle = `rgb(${i % 2 ? '150 170 100' : '232 226 178'} / .28)`; c.beginPath(); c.ellipse(N(i) * w, N(i + 200) * h, 20 + N(i + 7) * 60, 12 + N(i + 9) * 30, N(i) * 3, 0, TAU); c.fill(); }
  const k = m.k, P = (u, v) => m.to({ u, v }), road = (a, b, c1, width) => { const p = P(...a), q = P(...b), s = P(...c1); for (const [col, x] of [[INK, 4], ['#e2cb9b', 0]]) { c.strokeStyle = col; c.lineWidth = width * k + x; c.lineCap = 'butt'; c.beginPath(); c.moveTo(p.x, p.y); c.quadraticCurveTo(s.x, s.y, q.x, q.y); c.stroke(); } };
  road([-9, 3 + N(1) * 2], [19, 5 + N(2) * 3], [5, 3 + N(3) * 5], 1.25); road([3 + N(4) * 4, -9], [4 + N(5) * 3, 23], [6 + N(6) * 2 - 1, 7], 1.05);
  for (let i = 0; i < 9; i++) { const p = P([0.7, 9.3][i % 2] + (N(i + 30) - 0.5) * 0.8, 1 + i * 1.4), s = k * (0.9 + N(i + 50) * 0.4), col = ['#c9825b', '#d9a066', '#b9704f'][i % 3]; c.save(); c.translate(p.x, p.y); c.rotate((N(i + 70) - 0.5) * 0.3); c.fillStyle = 'rgb(74 42 20 / .22)'; c.fillRect(-s / 2 + 5, -s / 2 + 6, s, s * 0.8); c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 1.8; c.fillRect(-s / 2, -s / 2, s, s * 0.8); c.strokeRect(-s / 2, -s / 2, s, s * 0.8); c.beginPath(); c.moveTo(-s / 2, -s * 0.1); c.lineTo(s / 2, -s * 0.1); c.stroke(); c.globalAlpha = 0.4; for (let j = 1; j < 6; j++) { c.beginPath(); c.moveTo(-s / 2 + (j * s) / 6, -s / 2); c.lineTo(-s / 2 + (j * s) / 6, s * 0.3); c.stroke(); } c.restore(); }
  return { m, cv };
}
/** mode: 'ink' on the map, 'old' or 'new' on the street. Shape and signs of age tell them apart, not colour alone. */
export function thing(c, kind, x, y, s, mode) {
  const ink = mode === 'ink', old = mode === 'old', F = (col) => { c.fillStyle = ink ? 'rgb(255 246 214 / .55)' : col; };
  c.save(); c.translate(x, y); c.strokeStyle = ink ? '#7a3d18' : INK; c.lineWidth = ink ? 2.4 : 2; c.lineJoin = 'round'; c.lineCap = 'round';
  const poly = (pts, col) => { F(col); c.beginPath(); pts.forEach(([a, b], i) => (i ? c.lineTo(a * s, b * s) : c.moveTo(a * s, b * s))); c.closePath(); c.fill(); c.stroke(); };
  if (!ink) { c.fillStyle = 'rgb(74 42 20 / .25)'; c.beginPath(); c.ellipse(s * 0.12, s * 0.5, s * 0.75, s * 0.2, 0, 0, TAU); c.fill(); }
  const stone = old ? '#a79a83' : '#f4ecd8';
  if (kind === 'well') { poly([[-0.55, -0.02], [0.55, -0.02], [0.48, 0.5], [-0.48, 0.5]], stone); F('#2f5d6b'); c.beginPath(); c.ellipse(0, -0.02 * s, 0.55 * s, 0.18 * s, 0, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-0.5 * s, 0); c.lineTo(-0.5 * s, -0.7 * s); c.lineTo(0.5 * s, -0.7 * s); c.lineTo(0.5 * s, 0); c.moveTo(0, -0.7 * s); c.lineTo(0, -0.2 * s); c.stroke(); }
  if (kind === 'tree') { const t = old || ink ? 0.17 : 0.06; poly([[-t, 0.5], [-t * 0.8, -0.1], [t * 0.8, -0.1], [t, 0.5]], '#8a5a34'); F(old ? '#5f7f3e' : '#9cc45a'); const R = old || ink ? 1 : 0.62; c.beginPath(); for (const [a, b, r] of [[-0.38, -0.25, 0.34], [0.38, -0.25, 0.34], [0, -0.55, 0.42]]) { c.moveTo((a * R + r * R) * s, (b * R - (1 - R) * 0.2) * s); c.arc(a * R * s, (b * R - (1 - R) * 0.2) * s, r * R * s, 0, TAU); } c.fill(); c.stroke(); if (!old && !ink) { c.beginPath(); c.moveTo(0.22 * s, 0.5 * s); c.lineTo(0.22 * s, -0.1 * s); c.moveTo(0, 0.15 * s); c.lineTo(0.22 * s, 0.15 * s); c.stroke(); } }
  if (kind === 'shrine') { poly([[-0.55, 0.5], [-0.55, 0.32], [0.55, 0.32], [0.55, 0.5]], stone); poly([[-0.4, 0.32], [-0.4, -0.15], [0.4, -0.15], [0.4, 0.32]], old ? '#b9a488' : '#f0b24a'); poly([[-0.48, -0.15], [0, -0.85], [0.48, -0.15]], old ? '#a79a83' : '#d9573a'); F('#4a2a14'); c.beginPath(); c.arc(0, 0.12 * s, 0.13 * s, Math.PI, 0); c.lineTo(0.13 * s, 0.32 * s); c.lineTo(-0.13 * s, 0.32 * s); c.fill(); c.stroke(); }
  if (kind === 'tank') { c.beginPath(); for (const a of [-0.35, 0, 0.35]) { c.moveTo(a * s, 0.5 * s); c.lineTo(a * 0.8 * s, -0.1 * s); } c.moveTo(-0.32 * s, 0.2 * s); c.lineTo(0.32 * s, 0.2 * s); c.stroke(); poly([[-0.48, -0.1], [-0.48, -0.62], [0.48, -0.62], [0.48, -0.1]], old ? '#9c7a62' : '#dfe8ea'); poly([[-0.52, -0.62], [0, -0.86], [0.52, -0.62]], old ? '#8a5a44' : '#7fb0c0'); }
  if (kind === 'gate') { poly([[-0.6, 0.5], [-0.6, -0.3], [-0.34, -0.3], [-0.34, 0.5]], stone); poly([[0.34, 0.5], [0.34, -0.3], [0.6, -0.3], [0.6, 0.5]], stone); poly([[-0.7, -0.3], [-0.7, -0.5], [0.7, -0.5], [0.7, -0.3]], old ? '#a79a83' : '#d9573a'); c.beginPath(); c.arc(0, -0.5 * s, 0.24 * s, Math.PI, 0); c.stroke(); }
  if (old) { c.strokeStyle = INK; c.lineWidth = 1.6; c.beginPath(); c.moveTo(-0.3 * s, 0.08 * s); c.lineTo(-0.2 * s, 0.2 * s); c.lineTo(-0.28 * s, 0.32 * s); c.lineTo(-0.18 * s, 0.44 * s); c.stroke(); c.fillStyle = '#6f8a3c'; for (const [a, b] of [[-0.45, 0.48], [-0.3, 0.53], [0.32, 0.5], [0.46, 0.46], [0.2, 0.54]]) { c.beginPath(); c.arc(a * s, b * s, 0.09 * s, 0, TAU); c.fill(); } }
  if (mode === 'new') { c.strokeStyle = '#e07b1f'; c.lineWidth = 2.5; for (const [a, b, q] of [[-0.72, -0.6, 0.16], [0.74, -0.75, 0.2], [0.82, -0.2, 0.12]]) { c.beginPath(); c.moveTo((a - q) * s, b * s); c.lineTo((a + q) * s, b * s); c.moveTo(a * s, (b - q) * s); c.lineTo(a * s, (b + q) * s); c.stroke(); } }
  c.restore();
}
/** v: { bg, map, at, held, holes, tinUp, t, still, show } */
export function draw(c, v, w, h) {
  const m = v.bg.m, k = m.k; c.drawImage(v.bg.cv, 0, 0, w, h);
  v.holes.forEach((q) => { const p = m.to(q); c.fillStyle = '#5e3a20'; c.strokeStyle = INK; c.lineWidth = 2; c.beginPath(); c.ellipse(p.x, p.y, k * 0.55, k * 0.4, 0, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#a67a4c'; c.beginPath(); c.ellipse(p.x + k * 0.72, p.y + k * 0.05, k * 0.3, k * 0.2, 0, 0, TAU); c.fill(); });
  [...v.map.marks].sort((a, b) => m.to(a).y - m.to(b).y).forEach((q) => { const p = m.to(q); thing(c, q.kind, p.x, p.y, k * 0.78, q.moved ? 'new' : 'old'); });
  const x = m.to(v.at), S = SHEET * k;
  c.save(); if (!v.held) { c.shadowColor = 'rgb(60 30 10 / .35)'; c.shadowBlur = 6; } else { c.shadowColor = 'rgb(60 30 10 / .45)'; c.shadowBlur = 18; c.shadowOffsetY = 10; }
  c.globalAlpha = v.show ? 0.16 : 0.6; c.fillStyle = '#f7e3ae'; c.beginPath(); const n = 28; for (let i = 0; i <= n * 4; i++) { const side = Math.floor(i / n) % 4, f = (i % n) / n, j = (noise(i) - 0.5) * 6, e = S + j; const q = [[-S + f * 2 * S, -e], [e, -S + f * 2 * S], [S - f * 2 * S, e], [-e, S - f * 2 * S]][side]; c.lineTo(x.x + q[0], x.y + q[1]); } c.closePath(); c.fill(); c.restore();
  c.save(); c.globalAlpha = v.show ? 0.4 : 1; c.strokeStyle = 'rgb(122 61 24 / .5)'; c.lineWidth = 1.5; c.strokeRect(x.x - S + 7, x.y - S + 7, S * 2 - 14, S * 2 - 14); c.beginPath(); c.moveTo(x.x, x.y - S); c.lineTo(x.x, x.y + S); c.moveTo(x.x - S, x.y); c.lineTo(x.x + S, x.y); c.globalAlpha *= 0.35; c.stroke(); c.globalAlpha = v.show ? 0.4 : 1;
  v.map.marks.forEach((q) => { const p = m.to({ u: v.at.u + q.mu, v: v.at.v + q.mv }); thing(c, q.kind, p.x, p.y, k * 0.78, 'ink'); });
  c.strokeStyle = '#b3240f'; c.lineWidth = Math.max(5, k * 0.17); c.lineCap = 'round'; const a = k * 0.36; c.beginPath(); c.moveTo(x.x - a, x.y - a); c.lineTo(x.x + a, x.y + a); c.moveTo(x.x + a, x.y - a); c.lineTo(x.x - a, x.y + a); c.stroke(); c.restore();
  if (v.show) v.map.marks.filter((q) => q.moved).forEach((q) => { const a0 = m.to({ u: v.map.tin.u + q.mu, v: v.map.tin.v + q.mv }), b0 = m.to(q); c.strokeStyle = '#b3240f'; c.lineWidth = 3.5; c.setLineDash([8, 6]); c.beginPath(); c.arc(a0.x, a0.y, k * 0.5, 0, TAU); c.moveTo(a0.x, a0.y); c.lineTo(b0.x, b0.y); c.stroke(); c.setLineDash([]); });
  if (v.tin > 0) { const p = m.to(v.map.tin), s = k * 0.62 * Math.min(1, v.tin * 3), y = p.y - (v.still ? 0 : Math.sin(Math.min(1, v.tin) * Math.PI) * k * 0.6); c.fillStyle = '#c93a22'; c.strokeStyle = INK; c.lineWidth = 2.5; c.fillRect(p.x - s, y - s * 0.6, s * 2, s * 1.2); c.strokeRect(p.x - s, y - s * 0.6, s * 2, s * 1.2); c.fillStyle = '#f2c14e'; c.fillRect(p.x - s, y - s * 0.12, s * 2, s * 0.24); c.beginPath(); c.arc(p.x, y, s * 0.3, 0, TAU); c.fill(); c.stroke(); }
}
