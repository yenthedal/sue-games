/** Everything is drawn as if stamped onto cloth with carved wooden blocks. */
import { fieldMap } from '../../shared/kit.js';
import { LONG, SHORT } from './data.js';
const C = { indigo: '#14283f', blue: '#24517b', red: '#97251f', cotton: '#f2e6cc', sand: '#deb776', deep: '#b98945', gold: '#e9b43d' };
const TAU = Math.PI * 2;

function star(c, x, y, r, fill) { c.fillStyle = fill; for (let i = 0; i < 8; i++) { c.save(); c.translate(x, y); c.rotate((i / 8) * TAU); c.beginPath(); c.moveTo(0, -r * 0.2); c.quadraticCurveTo(r * 0.3, -r * 0.6, 0, -r); c.quadraticCurveTo(-r * 0.3, -r * 0.6, 0, -r * 0.2); c.fill(); c.restore(); } c.beginPath(); c.arc(x, y, r * 0.16, 0, TAU); c.fill(); }

/** The cloth and the bare sand, painted once for each screen size. */
export function paintCloth(w, h) {
  const m = fieldMap(w, h, SHORT, LONG, 14), cv = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1);
  cv.width = w * d; cv.height = h * d; const c = cv.getContext('2d'); c.scale(d, d);
  c.fillStyle = C.indigo; c.fillRect(0, 0, w, h);
  const s = 46; for (let j = -1; j < h / s + 1; j++) for (let i = -1; i < w / s + 1; i++) { const x = i * s + (j % 2 ? s / 2 : 0) + 10, y = j * s + 10; star(c, x, y, 17, C.cotton); c.strokeStyle = C.red; c.lineWidth = 3; c.beginPath(); c.arc(x, y, 21, 0, TAU); c.stroke(); }
  c.fillStyle = C.red; c.fillRect(m.x0 - 9, m.y0 - 9, m.w + 18, m.h + 18); c.fillStyle = C.sand; c.fillRect(m.x0, m.y0, m.w, m.h);
  c.save(); c.beginPath(); c.rect(m.x0, m.y0, m.w, m.h); c.clip();
  for (let y = m.y0 + 8, r = 0; y < m.y0 + m.h; y += 15, r++) for (let x = m.x0 + (r % 2) * 13; x < m.x0 + m.w; x += 26) { c.strokeStyle = 'rgb(138 92 34 / .28)'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 6, 0.3, 2.6); c.stroke(); }
  c.restore(); c.strokeStyle = C.indigo; c.lineWidth = 3; c.strokeRect(m.x0, m.y0, m.w, m.h);
  return { m, cv };
}
const trace = (c, pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); };

function drawSnake(c, m, n, look, t, still) {
  const k = m.k, wob = n.awake > 0 && !still ? Math.sin(t * 38) * k * 0.16 : 0;
  const pts = n.pts.map((p, i) => { const q = m.to(p); return { x: q.x + (i % 2 ? wob : -wob) * 0.6, y: q.y + (i % 2 ? wob : -wob) }; });
  const awake = n.awake > 0, chalk = look !== 'plain' && !awake;
  c.lineCap = 'round'; c.lineJoin = 'round';
  if (chalk) {
    c.strokeStyle = 'rgb(255 253 244 / .95)'; c.lineWidth = Math.max(3, k * 0.13);
    for (const side of [-0.34, 0.34]) { c.setLineDash(look === 'faded' ? [k * 0.4, k * 1.5] : [k * 0.42, k * 0.3]); trace(c, pts.map((p, i) => { const q = pts[Math.min(i + 1, pts.length - 1)], o = pts[Math.max(0, i - 1)], a = Math.atan2(q.y - o.y, q.x - o.x); return { x: p.x - Math.sin(a) * side * k, y: p.y + Math.cos(a) * side * k }; })); c.stroke(); }
    c.setLineDash([]);
  } else {
    c.strokeStyle = 'rgb(90 50 10 / .25)'; c.lineWidth = k * 0.78; trace(c, pts.map((p) => ({ x: p.x + 4, y: p.y + 5 }))); c.stroke();
    c.strokeStyle = C.indigo; c.lineWidth = k * 0.7; trace(c, pts); c.stroke();
    c.strokeStyle = awake ? C.red : C.blue; c.lineWidth = k * 0.52; trace(c, pts); c.stroke();
    for (let i = 2; i < pts.length - 3; i += 3) { const p = pts[i], q = pts[i + 1], a = Math.atan2(q.y - p.y, q.x - p.x); c.save(); c.translate(p.x, p.y); c.rotate(a); c.fillStyle = C.cotton; c.beginPath(); c.moveTo(-k * 0.2, 0); c.lineTo(0, -k * 0.19); c.lineTo(k * 0.2, 0); c.lineTo(0, k * 0.19); c.fill(); c.fillStyle = C.red; c.beginPath(); c.arc(0, 0, k * 0.06, 0, TAU); c.fill(); c.restore(); }
  }
  // the head always shows, so a sleeping snake is never a trick
  const e = pts[pts.length - 1], b = pts[pts.length - 4], a = Math.atan2(e.y - b.y, e.x - b.x);
  c.save(); c.translate(e.x, e.y); c.rotate(a); if (Math.abs(a) > Math.PI / 2) c.scale(1, -1);
  c.fillStyle = awake ? C.red : C.blue; c.strokeStyle = C.indigo; c.lineWidth = Math.max(2.5, k * 0.09); c.beginPath(); c.ellipse(k * 0.2, 0, k * 0.62, k * 0.44, 0, 0, TAU); c.fill(); c.stroke();
  for (const y of [-0.18, 0.18]) { c.beginPath(); if (awake || n.alarm > 0.45) { c.fillStyle = C.cotton; c.arc(k * 0.4, y * k, k * (awake ? 0.15 : 0.1), 0, TAU); c.fill(); c.fillStyle = C.indigo; c.beginPath(); c.arc(k * 0.43, y * k, k * 0.05, 0, TAU); c.fill(); } else { c.strokeStyle = C.cotton; c.lineWidth = Math.max(2, k * 0.07); c.arc(k * 0.38, y * k, k * 0.1, 0.2, Math.PI - 0.2); c.stroke(); } }
  if (awake) { c.strokeStyle = C.red; c.lineWidth = Math.max(2, k * 0.08); c.beginPath(); c.moveTo(k * 0.8, 0); c.lineTo(k * 1.25, 0); c.lineTo(k * 1.45, -k * 0.14); c.moveTo(k * 1.25, 0); c.lineTo(k * 1.45, k * 0.14); c.stroke(); }
  c.restore();
  const zx = Math.min(m.x0 + m.w - k * 1.2, Math.max(m.x0 + k * 0.4, e.x)), up = Math.max(m.y0 + k * 0.9, e.y - k * 0.8);
  c.font = `${Math.max(15, k * 0.6)}px Mogra`; c.fillStyle = C.indigo; c.textAlign = 'center';
  if (awake) c.fillText('HISSS!', zx, up); else if (n.alarm > 0.12) { c.fillStyle = C.indigo; c.fillRect(zx - k * 0.7, up - k * 0.5, k * 1.4, k * 0.26); c.fillStyle = C.red; c.fillRect(zx - k * 0.64, up - k * 0.44, k * 1.28 * n.alarm, k * 0.14); } else { const z = still ? 0 : (t * 0.5 + n.pts[0].v) % 1; c.globalAlpha = 0.85; c.fillText('z', zx, up - z * 5); c.font = `${Math.max(12, k * 0.42)}px Mogra`; c.fillText('z', zx + k * 0.36, up - k * 0.32 - z * 8); c.globalAlpha = 1; }
}
function drawHeap(c, m, h, t) {
  const p = m.to(h), k = m.k, r = k * 0.72;
  if (h.done > 0) { c.fillStyle = '#8f632b'; c.beginPath(); c.arc(p.x, p.y, r * (0.55 + 0.45 * h.done), 0, TAU); c.fill(); }
  if (h.done > 0.25) { // the bell
    c.save(); c.translate(p.x, p.y); c.globalAlpha = Math.min(1, (h.done - 0.25) * 1.6); const s = r * (h.done >= 1 ? 0.78 + 0.05 * Math.sin(t * 6) : 0.7);
    c.fillStyle = C.gold; c.strokeStyle = C.indigo; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, s, 0, TAU); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-s * 0.6, s * 0.18); c.lineTo(s * 0.6, s * 0.18); c.stroke(); c.fillStyle = C.indigo; for (const x of [-0.6, 0.6]) { c.beginPath(); c.arc(x * s, s * 0.18, s * 0.14, 0, TAU); c.fill(); } c.fillStyle = '#fff2c0'; c.beginPath(); c.arc(-s * 0.35, -s * 0.4, s * 0.18, 0, TAU); c.fill(); c.restore();
  }
  if (h.done < 1) { const a = 1 - h.done; c.globalAlpha = a; c.fillStyle = C.deep; c.beginPath(); c.ellipse(p.x, p.y + 2, r, r * 0.86, 0, 0, TAU); c.fill(); c.fillStyle = '#f0cf92'; c.beginPath(); c.ellipse(p.x - r * 0.12, p.y - r * 0.16, r * 0.74, r * 0.58, 0, 0, TAU); c.fill(); c.strokeStyle = C.red; c.lineWidth = 2.5; c.setLineDash([5, 5]); c.beginPath(); c.arc(p.x, p.y, r * 1.02, 0, TAU); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; }
}
/** v: { cloth, g, look, t, still, touch: {x, y, loud}, grains, sel } */
export function draw(c, v, w, h) {
  const m = v.cloth.m; c.drawImage(v.cloth.cv, 0, 0, w, h);
  c.save(); c.beginPath(); c.rect(m.x0 - 9, m.y0 - 9, m.w + 18, m.h + 18); c.clip();
  v.g.heaps.forEach((x) => drawHeap(c, m, x, v.still ? 0 : v.t)); v.g.snakes.forEach((n) => drawSnake(c, m, n, v.look, v.t, v.still));
  c.fillStyle = '#8f632b'; v.grains.forEach((q) => { c.globalAlpha = Math.min(1, q.life * 2); c.fillRect(q.x, q.y, 3, 3); }); c.globalAlpha = 1; c.restore();
  if (v.sel !== undefined && v.g.heaps[v.sel]) { const p = m.to(v.g.heaps[v.sel]); c.strokeStyle = C.indigo; c.lineWidth = 4; c.strokeRect(p.x - m.k, p.y - m.k, m.k * 2, m.k * 2); }
  if (v.touch) { const L = v.touch.loud, R = m.k * (0.95 + L * 0.7); c.strokeStyle = L > 0.05 ? C.red : C.cotton; c.lineWidth = L > 0.05 ? 6 : 4; c.beginPath(); const n = 40; for (let i = 0; i <= n; i++) { const a = (i / n) * TAU, q = R * (1 + (i % 2 ? L * 0.28 : 0)); c.lineTo(v.touch.x + Math.cos(a) * q, v.touch.y + Math.sin(a) * q); } c.stroke(); }
}
