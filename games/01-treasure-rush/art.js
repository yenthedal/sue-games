/** Everything is modelling clay: no outlines, a lit edge on the top left, a dark edge on the bottom right. */
import { rng } from '../../shared/random.js';
const TAU = Math.PI * 2;

export function layout(w, h) {
  const wide = w > h * 1.15;
  const cols = wide ? 14 : 8;
  const sky = Math.max(96, h * (wide ? 0.3 : 0.24));
  const rows = Math.max(5, Math.min(wide ? 7 : 9, Math.floor((h - sky) / (w / cols))));
  const cell = Math.min(w / cols, (h - sky) / rows);
  return { cols, rows, cell, sky, ox: (w - cell * cols) / 2, w, h };
}

export function clay(ctx, path, color, d = 3) {
  ctx.fillStyle = color; ctx.fill(path);
  ctx.save(); ctx.clip(path); ctx.lineWidth = d * 2;
  ctx.translate(d * 0.5, d * 0.5); ctx.strokeStyle = 'rgba(255,255,255,.34)'; ctx.stroke(path);
  ctx.translate(-d * 1.2, -d * 1.2); ctx.strokeStyle = 'rgba(50,10,0,.28)'; ctx.stroke(path);
  ctx.restore();
}
const P = (d) => new Path2D(d);
const circle = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, TAU); return p; };
const slab = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };

function blob(x, y, w, h, wob, r) { // a hand-rolled strip with an uneven edge
  const p = new Path2D(); p.moveTo(x, y + h);
  for (let i = 0; i <= 24; i++) p.lineTo(x + (w * i) / 24, y + (r() - 0.5) * wob);
  p.lineTo(x + w, y + h); p.closePath(); return p;
}

/** The ground and street change only with a new street or size, so they are painted once. */
export function paintBase(L, seed) {
  const c = document.createElement('canvas'); const s = Math.min(2, devicePixelRatio || 1);
  c.width = L.w * s; c.height = L.h * s;
  const ctx = c.getContext('2d'); ctx.scale(s, s);
  const r = rng(seed + 5);
  ctx.fillStyle = '#6fc6c0'; ctx.fillRect(0, 0, L.w, L.sky);
  clay(ctx, circle(L.w * 0.1, L.sky * 0.2, 17), '#ffd23c', 3);
  const base = L.sky + 2, u = Math.min(1.5, L.sky / 118);
  const houses = ['#f2788f', '#ffe08a', '#8a6fc0', '#f79a4b', '#e9f0d8'];
  let x = L.w * 0.02;
  for (let i = 0; x < L.w * (L.w > 700 ? 0.72 : 0.62); i++) {
    const hw = (54 + r() * 22) * u, hh = (54 + r() * 24) * u, col = houses[(i + seed) % 5];
    clay(ctx, slab(x, base - hh, hw, hh + 8, 7 * u), col, 4);
    clay(ctx, slab(x - 4 * u, base - hh - 6 * u, hw + 8 * u, 13 * u, 6 * u), '#a8402a', 3);
    clay(ctx, slab(x + hw * 0.6, base - 32 * u, 14 * u, 34 * u, 5), '#4b6e35', 2);
    for (const k of [0.16]) clay(ctx, slab(x + hw * k, base - hh * 0.68, 15 * u, 14 * u, 3), '#fff3b0', 2);
    x += hw + (12 + r() * 16) * u;
  }
  // soil in three rolled layers
  [['#c96a33', 0], ['#b4552a', 0.36], ['#93401f', 0.7]].forEach(([col, at]) => {
    const y = L.sky + (L.h - L.sky) * at;
    clay(ctx, blob(-9, y, L.w + 18, L.h - y + 12, 12, r), col, 5);
  });
  // thumb prints and pebbles
  for (let i = 0; i < 26; i++) {
    const px = r() * L.w, py = L.sky + 24 + r() * (L.h - L.sky - 30), a = r() * 3;
    ctx.strokeStyle = 'rgba(60,15,0,.13)'; ctx.lineWidth = 1.6;
    for (let k = 1; k < 5; k++) { ctx.beginPath(); ctx.ellipse(px, py, k * 4, k * 5.5, a, 0.3, 4.6); ctx.stroke(); }
  }
  for (let i = 0; i < 22; i++) clay(ctx, circle(r() * L.w, L.sky + 22 + r() * (L.h - L.sky), 2 + r() * 4), ['#e2a46c', '#7a351a', '#d98348'][i % 3], 1.5);
  return c;
}

export function drawTreasure(ctx, kind, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 40, s / 40);
  const gold = '#ffc52e';
  if (kind === 'pot') { clay(ctx, P('M-11-6c-16 10-8 24 11 24S27 4 11-6z'), '#e08a1e', 3); clay(ctx, slab(-14, -14, 28, 9, 4), gold, 2); clay(ctx, circle(-4, -14, 5), '#ffe37a', 1.5); clay(ctx, circle(5, -15, 5), '#ffe37a', 1.5); }
  if (kind === 'coin') { clay(ctx, circle(0, 0, 15), gold, 3.5); clay(ctx, circle(0, 0, 8), '#e59a15', 2); }
  if (kind === 'key') { const p = P('M-16-7a8 8 0 1 1 1 13zM-3-3h20v6h-3v6h-5v-6h-12z'); clay(ctx, p, '#f3e3c0', 2); clay(ctx, circle(-9, 0, 3.5), '#93401f', 1); }
  if (kind === 'car') { clay(ctx, P('M-18 6v-8l8-2 5-8h12l6 8 6 2v8z'), '#e23b2e', 3); clay(ctx, circle(-9, 7, 5.5), '#3a1c12', 1.5); clay(ctx, circle(10, 7, 5.5), '#3a1c12', 1.5); }
  if (kind === 'ring') { ctx.strokeStyle = gold; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 5, 11, 0, TAU); ctx.stroke(); clay(ctx, P('M-7-14h14l4 6-11 10-11-10z'), '#57d2ea', 2.5); }
  if (kind === 'spoon') { clay(ctx, P('M-17-9c7-7 15 1 13 7L17 14l-4 4L-8 3c-8 1-14-6-9-12z'), '#e9edf0', 2.5); }
  ctx.restore();
}

const COLOR = { water: '#2f8fd6', power: '#ef3f3a', phone: '#5b3a8c' };
/** Hidden things. Pattern as well as colour: rings, zigzag, dots. */
export function drawHidden(ctx, h, L, alpha, label) {
  const [c0, r0] = h.cells[0], n = h.cells.length, s = L.cell;
  const x = L.ox + c0 * s, y = L.sky + (r0 + 0.5) * s, w = n * s;
  ctx.save(); ctx.globalAlpha = alpha;
  clay(ctx, slab(x + 3, y - s * 0.25, w - 6, s * 0.5, s * 0.25), COLOR[h.kind], s * 0.07);
  ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = Math.max(2, s * 0.05); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < n; i++) {
    const cx = x + (i + 0.5) * s;
    ctx.beginPath();
    if (h.kind === 'water') { ctx.moveTo(cx, y - s * 0.17); ctx.bezierCurveTo(cx + s * 0.22, y + s * 0.1, cx + s * 0.08, y + s * 0.17, cx, y + s * 0.16); ctx.bezierCurveTo(cx - s * 0.08, y + s * 0.17, cx - s * 0.22, y + s * 0.1, cx, y - s * 0.17); ctx.fill(); }
    if (h.kind === 'power') { ctx.moveTo(cx + s * 0.06, y - s * 0.17); ctx.lineTo(cx - s * 0.1, y + s * 0.03); ctx.lineTo(cx + s * 0.08, y - s * 0.02); ctx.lineTo(cx - s * 0.06, y + s * 0.17); ctx.stroke(); }
    if (h.kind === 'phone') for (const k of [-0.2, 0, 0.2]) { ctx.moveTo(cx + k * s, y); ctx.arc(cx + k * s, y, s * 0.055, 0, TAU); ctx.fill(); }
  }
  if (label) {
    ctx.font = `700 ${Math.max(14, s * 0.3)}px "Baloo 2"`; ctx.textAlign = 'center';
    const tw = ctx.measureText(label).width + 12, tx = Math.max(tw / 2 + 2, Math.min(L.w - tw / 2 - 2, x + w / 2)), ty = y + s * 0.25;
    ctx.fillStyle = '#fff4d8'; ctx.fill(slab(tx - tw / 2, ty, tw, 21, 5)); ctx.fillStyle = '#3b1d12'; ctx.fillText(label, tx, ty + 16);
  }
  ctx.restore();
}

/** view: { L, base, patch, t, know, lift, dark, spurts, crumbs, bag, cursor, mole } */
export function drawScene(ctx, v) {
  const { L, base, patch: p, t } = v, s = L.cell;
  const X = (c) => L.ox + (c + 0.5) * s, Y = (r) => L.sky + (r + 0.5) * s;
  ctx.clearRect(0, 0, L.w, L.h);
  ctx.drawImage(base, 0, 0, L.w, L.h);
  for (const [k, n] of Object.entries(p.stones)) {
    if (p.open[k]) continue;
    const [c, r] = k.split(',').map(Number);
    ctx.save(); ctx.translate(X(c), Y(r)); ctx.scale(s / 40, s / 40);
    clay(ctx, P('M-15 4l5-15 14-4 12 10-3 14-16 5z'), n === 2 ? '#b9b2a6' : n === 1 ? '#a39a8c' : '#8d8375', 4);
    if (n < 2) { ctx.strokeStyle = '#3b1d12'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-5, -10); ctx.lineTo(1, -1); ctx.lineTo(-3, 9); if (n < 1) { ctx.moveTo(1, -1); ctx.lineTo(12, 2); } ctx.stroke(); }
    ctx.restore();
  }
  for (const h of p.hidden) if (v.know > 0 && !h.hit) drawHidden(ctx, h, L, v.know, v.lift > 0.6 ? v.names?.[h.kind] : null);
  // dug ground: one joined dark hollow
  const cells = Object.keys(p.open).map((k) => k.split(',').map(Number));
  const hollow = (grow, col) => {
    ctx.fillStyle = col; ctx.beginPath();
    for (const [c, r] of cells) {
      ctx.roundRect(L.ox + c * s + 3 - grow, L.sky + r * s + 3 - grow, s - 6 + grow * 2, s - 6 + grow * 2, s * 0.3);
      if (p.open[`${c + 1},${r}`]) ctx.rect(X(c), L.sky + r * s + 5 - grow, s, s - 10 + grow * 2);
      if (p.open[`${c},${r + 1}`] || r === 0) ctx.rect(L.ox + c * s + 5 - grow, r === 0 ? L.sky - 4 : Y(r), s - 10 + grow * 2, r === 0 ? s / 2 : s);
      if (p.open[`${c + 1},${r}`] && p.open[`${c},${r + 1}`] && p.open[`${c + 1},${r + 1}`]) ctx.rect(X(c), Y(r), s, s);
      if (r === 0 && p.open[`${c},1`]) ctx.rect(L.ox + c * s + 5 - grow, Y(0), s - 10 + grow * 2, s);
    }
    ctx.fill('nonzero');
  };
  hollow(2.5, '#e58b4d'); hollow(0, '#4a1d10');
  for (const h of p.hidden) if (h.hit) drawHidden(ctx, h, L, 1, v.lift > 0.6 ? v.names?.[h.kind] : null);
  p.treasures.forEach((q, i) => {
    if (q.found) return;
    const pulse = v.still ? 0 : Math.sin(t * 4 + i * 2) * 0.06;
    ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = 'rgba(255,214,120,.35)'; ctx.fill(circle(X(q.c), Y(q.r), s * (0.5 + pulse))); ctx.restore();
    drawTreasure(ctx, q.kind, X(q.c), Y(q.r), s * (0.9 + pulse));
  });
  // turf lid. Lifts at the end, or a little when Mole shows the ground.
  const up = v.lift * Math.min(L.sky * 0.55, 90);
  ctx.save(); ctx.translate(0, -up); ctx.rotate(-v.lift * 0.012);
  const lid = new Path2D(); lid.moveTo(-10, L.sky - 9);
  for (let i = 0; i <= 40; i++) lid.lineTo((L.w * i) / 40, L.sky - 10 + Math.sin(i * 1.9) * 2.5);
  lid.lineTo(L.w + 10, L.sky + 8); lid.lineTo(-10, L.sky + 8); lid.closePath();
  if (v.lift > 0.02) { clay(ctx, lid, '#5f9a2f', 3); } else {
    ctx.save(); ctx.beginPath();
    for (let c = 0; c < p.cols; c++) if (!p.open[`${c},0`]) ctx.rect(L.ox + c * s - (c === 0 ? 99 : 0), L.sky - 30, s + (c === 0 || c === p.cols - 1 ? 99 : 0), 60);
    ctx.clip(); clay(ctx, lid, '#5f9a2f', 3); ctx.restore();
  }
  ctx.restore();
  // Mole
  const mx = L.w - Math.min(58, L.w * 0.14), my = L.sky - 6, k = Math.min(1.25, L.sky / 125), rise = 12 * (v.mole || 0);
  ctx.save(); ctx.translate(mx, my + 3); ctx.scale(k, k);
  clay(ctx, P('M-36 6c4-17 22-20 36-20s32 3 36 20z'), '#7a351a', 4);
  ctx.save(); ctx.beginPath(); ctx.rect(-60, -100, 120, 90); ctx.clip(); ctx.translate(0, 4 - rise);
  clay(ctx, P('M-20 8c-4-52 44-52 40 0z'), '#4a3f4d', 4); clay(ctx, P('M-9-14c0-9 18-9 18 0 0 8-18 8-18 0z'), '#f0a6a0', 2);
  for (const e of [-9, 9]) { clay(ctx, circle(e, -21, 6.5), '#fff', 1.5); ctx.fillStyle = '#1c1014'; ctx.fill(circle(e + Math.sin(t * 0.9) * 2, -20, 3)); }
  clay(ctx, P('M-20-28c4-16 36-16 40 0z'), '#ffcf2e', 3); ctx.restore();
  ctx.restore();
  // fountains, sparks, crumbs
  for (const f of v.spurts) {
    const x = X(f.c), a = Math.max(0, 1 - f.age / 2.2); if (!a) continue;
    if (f.kind === 'water') { for (let i = 0; i < 16; i++) { const q = (f.age * 1.3 + i / 16) % 1, dx = Math.sin(i * 7.3) * 34 * q; clay(ctx, circle(x + dx, L.sky + 6 - Math.sin(q * Math.PI) * L.sky * 0.75 * a, 5 + (i % 3) * 2), '#3aa0e8', 2); } }
    else { ctx.strokeStyle = f.kind === 'power' ? '#ffe14a' : '#fff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.globalAlpha = a; for (let i = 0; i < 8; i++) { const an = i * TAU / 8, q = s * (0.35 + f.age * 0.5); ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * q, Y(f.r) + Math.sin(an) * q); ctx.lineTo(x + Math.cos(an) * q * 1.5, Y(f.r) + Math.sin(an) * q * 1.5); ctx.stroke(); } ctx.globalAlpha = 1; }
  }
  for (const c of v.crumbs) { ctx.globalAlpha = Math.max(0, 1 - c.age * 1.8); ctx.fillStyle = '#e08a4d'; ctx.fill(circle(c.x + c.vx * c.age, c.y + c.vy * c.age + 420 * c.age * c.age, c.s)); } ctx.globalAlpha = 1;
  if (v.dark > 0) { ctx.fillStyle = `rgba(20,8,40,${0.62 * Math.min(1, v.dark)})`; ctx.fillRect(0, 0, L.w, L.h); }
  if (v.cursor) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.strokeRect(L.ox + v.cursor[0] * s + 2, L.sky + v.cursor[1] * s + 2, s - 4, s - 4); ctx.strokeStyle = '#3b1d12'; ctx.lineWidth = 1.5; ctx.strokeRect(L.ox + v.cursor[0] * s, L.sky + v.cursor[1] * s, s, s); }
}
