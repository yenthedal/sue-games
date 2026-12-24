/** Noodles on a steel plate, banana leaf underneath. */
const TAU = Math.PI * 2, INK = '#1f2a1a';
export const COLS = ['#f2c84b', '#efb53a', '#f7d768', '#e9a92f', '#f4cf5c', '#ecbb42'];

export function layout(w, h) { const top = Math.max(60, h * 0.13), bottom = Math.max(142, h * 0.23), pw = Math.min(w - 20, (h - top - bottom) * (h < 380 ? 4.6 : 2.1), 1300), x0 = (w - pw) / 2; return { w, h, top, bottom, x0, pw, y0: top + 6, y1: h - bottom, X: (x) => x0 + x * pw, Y: (y) => top + 6 + y * (h - bottom - top - 6) }; }
export function icon(c, k, x, y, s) {
  c.save(); c.translate(x, y); c.fillStyle = '#fff7e6'; c.strokeStyle = INK; c.lineWidth = Math.max(1.6, s * 0.12); c.lineJoin = 'round'; c.beginPath();
  if (k === 'kite') { c.moveTo(0, -s); c.lineTo(s * 0.75, -s * 0.1); c.lineTo(0, s * 0.8); c.lineTo(-s * 0.75, -s * 0.1); c.closePath(); c.moveTo(0, -s); c.lineTo(0, s * 0.8); }
  if (k === 'bell') { c.moveTo(-s * 0.8, s * 0.5); c.quadraticCurveTo(-s * 0.5, s * 0.2, -s * 0.5, -s * 0.2); c.arc(0, -s * 0.25, s * 0.5, Math.PI, 0); c.quadraticCurveTo(s * 0.5, s * 0.2, s * 0.8, s * 0.5); c.closePath(); c.moveTo(s * 0.18, s * 0.7); c.arc(0, s * 0.7, s * 0.18, 0, TAU); }
  if (k === 'moon') { c.arc(0, 0, s * 0.85, 0.6, 5.1); c.quadraticCurveTo(-s * 0.35, -s * 0.05, s * 0.7, s * 0.48); }
  if (k === 'fish') { c.ellipse(-s * 0.15, 0, s * 0.7, s * 0.46, 0, 0, TAU); c.moveTo(s * 0.45, 0); c.lineTo(s, -s * 0.45); c.lineTo(s, s * 0.45); c.closePath(); }
  if (k === 'star') for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + (i / 10) * TAU, q = i % 2 ? 0.42 : 0.95; c.lineTo(Math.cos(a) * s * q, Math.sin(a) * s * q); }
  if (k === 'leaf') { c.moveTo(0, -s); c.quadraticCurveTo(s * 1.1, -s * 0.1, 0, s * 0.9); c.quadraticCurveTo(-s * 1.1, -s * 0.1, 0, -s); c.moveTo(0, -s * 0.7); c.lineTo(0, s * 0.9); }
  c.fill(); c.stroke(); c.restore();
}
export function paintPlate(L) {
  const cv = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1); cv.width = L.w * d; cv.height = L.h * d; const c = cv.getContext('2d'); c.scale(d, d); const { w, h } = L;
  c.fillStyle = '#2f8f46'; c.fillRect(0, 0, w, h); c.strokeStyle = '#48a75a'; c.lineWidth = 3; for (let x = -h; x < w + h; x += 26) { c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + h * 0.12, h * 0.4, x + h * 0.42, h * 0.5); c.quadraticCurveTo(x + h * 0.12, h * 0.6, x, h); c.stroke(); } c.fillStyle = '#8ecf7a'; c.fillRect(0, h * 0.5 - 4, w, 8);
  const cx = w / 2, cy = (L.y0 + L.y1) / 2, rx = L.pw / 2 + 8, ry = (L.y1 - L.y0) / 2 + 16;
  const rr = (k) => { c.beginPath(); c.roundRect(cx - rx * k, cy - ry * k, rx * 2 * k, ry * 2 * k, Math.min(rx, ry) * 0.72); };
  c.shadowColor = 'rgb(0 0 0 / .4)'; c.shadowBlur = 16; c.shadowOffsetY = 8; const g = c.createLinearGradient(cx - rx, cy - ry, cx + rx, cy + ry); for (const [a, col] of [[0, '#f6f8f8'], [0.3, '#aab4b8'], [0.5, '#e9eef0'], [0.75, '#98a3a8'], [1, '#dfe5e7']]) g.addColorStop(a, col); c.fillStyle = g; rr(1); c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = '#7d888d'; c.lineWidth = 2; rr(1); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 3; rr(0.965); c.stroke(); c.fillStyle = '#cbd3d6'; rr(0.94); c.fill(); c.strokeStyle = 'rgb(120 132 138 / .35)'; c.lineWidth = 1; for (let i = 1; i < 9; i++) { rr(0.94 * (i / 9)); c.stroke(); }
  return cv;
}
function strand(c, L, s, v, i) {
  const n = s.line.length, tug = v.tug && v.tug.pot === i ? v.tug.t : 0, W = Math.max(8, Math.min(20, L.pw * 0.026));
  const P = (q, k) => ({ x: L.X(q.x) + (tug ? Math.sin(k * 0.55 - v.t * 26) * 10 * Math.min(1, tug * 2) * Math.sin((k / n) * Math.PI) : 0), y: L.Y(q.y) });
  const path = (a, b) => { c.beginPath(); for (let k = a; k <= b; k++) { const p = P(s.line[k], k); if (k === a) c.moveTo(p.x, p.y); else c.lineTo(p.x, p.y); } };
  const cut = s.dead ? [Math.floor(n * 0.44), Math.floor(n * 0.56)] : null, parts = cut ? [[0, cut[0]], [cut[1], n - 1]] : [[0, n - 1]];
  c.lineCap = cut ? 'butt' : 'round'; c.lineJoin = 'round';
  for (const [a, b] of parts) { c.strokeStyle = 'rgb(60 40 0 / .35)'; c.lineWidth = W + 5; c.save(); c.translate(2, 4); path(a, b); c.stroke(); c.restore(); c.strokeStyle = '#7a4d08'; c.lineWidth = W + 4; path(a, b); c.stroke(); c.strokeStyle = tug ? '#fff3b0' : COLS[i]; c.lineWidth = W; path(a, b); c.stroke(); c.strokeStyle = 'rgb(255 255 255 / .55)'; c.lineWidth = W * 0.2; c.save(); c.translate(-W * 0.2, 0); path(a, b); c.stroke(); c.restore(); }
  if (v.flow && v.flow.pot === i) { const f = Math.min(1, v.flow.t / 0.8), last = cut ? cut[0] : n - 1; c.strokeStyle = '#c81e1e'; c.lineWidth = W * 0.55; c.lineCap = 'round'; path(0, Math.max(1, Math.floor(last * f))); c.stroke(); }
}
function pot(c, x, y, s, hot, t) { c.save(); c.translate(x, y); c.strokeStyle = INK; c.lineWidth = 2.5; c.fillStyle = hot ? '#c81e1e' : '#3c464a'; c.beginPath(); c.moveTo(-s, -s * 0.45); c.lineTo(-s * 0.82, s * 0.55); c.quadraticCurveTo(0, s * 0.9, s * 0.82, s * 0.55); c.lineTo(s, -s * 0.45); c.closePath(); c.fill(); c.stroke(); c.fillStyle = '#e8623a'; c.beginPath(); c.ellipse(0, -s * 0.45, s, s * 0.28, 0, 0, TAU); c.fill(); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(-s, -s * 0.1); c.lineTo(-s * 1.25, -s * 0.2); c.moveTo(s, -s * 0.1); c.lineTo(s * 1.25, -s * 0.2); c.stroke(); c.strokeStyle = 'rgb(255 255 255 / .8)'; c.lineWidth = 2.5; for (const a of [-0.35, 0.3]) { c.beginPath(); c.moveTo(a * s, -s * 0.75); c.quadraticCurveTo((a + 0.18 * Math.sin(t * 3 + a)) * s, -s * 1, a * s, -s * 1.2); c.stroke(); } c.restore(); }
function house(c, x, y, s, k, st) { c.save(); c.translate(x, y); c.strokeStyle = INK; c.lineWidth = st === 'ask' ? 4 : 2.5; c.fillStyle = st === 'ask' ? '#c81e1e' : st === 'fed' ? '#ffe27a' : '#e9dcbc'; c.fillRect(-s * 0.9, -s * 0.35, s * 1.8, s * 1.55); c.strokeRect(-s * 0.9, -s * 0.35, s * 1.8, s * 1.55); c.fillStyle = st === 'ask' ? '#7d1111' : '#8a5a34'; c.beginPath(); c.moveTo(-s * 1.12, -s * 0.35); c.lineTo(0, -s * 1.05); c.lineTo(s * 1.12, -s * 0.35); c.closePath(); c.fill(); c.stroke(); icon(c, k, 0, s * 0.42, s * 0.5); c.restore(); }
export const size = (L, n) => Math.min(L.pw / n / 2.7, 40);
/** v: { L, bg, plate, tug, flow, t, fed, wrongHome, reveal } */
export function draw(c, v) {
  const { L, plate } = v, s = size(L, plate.n); c.drawImage(v.bg, 0, 0, L.w, L.h);
  [...plate.strands].map((q, i) => [q, i]).sort((a, b) => (v.tug?.pot === a[1]) - (v.tug?.pot === b[1]) || (v.flow?.pot === a[1]) - (v.flow?.pot === b[1]) || a[0].over - b[0].over).forEach(([q, i]) => strand(c, L, q, v, i));
  if (plate.sauce && !v.reveal) { const cx = L.w / 2, cy = L.Y(0.5), rx = L.pw * 0.44, ry = (L.y1 - L.y0) * 0.2; c.fillStyle = '#8f1410'; c.strokeStyle = '#5c0a08'; c.lineWidth = 3; c.globalAlpha = v.flow ? 0.55 : 1; c.beginPath(); for (let i = 0; i <= 160; i++) { const a = (i / 160) * TAU, q = 1 + 0.09 * Math.sin(a * 5 + 1) + 0.05 * Math.sin(a * 9); c.lineTo(cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q); } c.fill(); c.stroke(); c.fillStyle = '#c8362a'; c.beginPath(); c.ellipse(cx - rx * 0.4, cy - ry * 0.35, rx * 0.2, ry * 0.14, -0.2, 0, TAU); c.fill(); c.fillStyle = '#3f8f3a'; for (const [a, b, q] of [[0.1, 0.1, 0.4], [-0.35, 0.3, 2], [0.5, -0.2, 1.2], [0.42, 0.42, 2.6]]) { c.beginPath(); c.ellipse(cx + a * rx, cy + b * ry, s * 0.4, s * 0.16, q, 0, TAU); c.fill(); } c.globalAlpha = 1; }
  for (let i = 0; i < plate.n; i++) { pot(c, L.X((i + 0.5) / plate.n), L.y0 - s * 0.35, s * 0.82, v.flow?.pot === i, v.still ? 0 : v.t + i); const k = plate.homes[i], st = v.fed === i ? 'fed' : plate.ask === i ? 'ask' : 'calm'; const x = L.X((i + 0.5) / plate.n), y = L.y1 + s * 0.95 + (st === 'ask' && !v.still ? Math.abs(Math.sin(v.t * 4)) * -5 : 0); house(c, x, y, s * 0.85, k, st); if (st === 'ask') { c.fillStyle = '#fff'; c.strokeStyle = INK; c.lineWidth = 3; c.font = `${s * 0.8}px Shrikhand`; c.textAlign = 'center'; c.strokeText('!', x + s * 0.85, y - s * 0.4); c.fillText('!', x + s * 0.85, y - s * 0.4); } }
}
