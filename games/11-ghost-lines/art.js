/** Survey paper and ink. One spray colour. Above: the street in pen. Below: the instrument's picture. */
import { rng } from '../../shared/random.js';
import { DEEP, TEXT, WIDTH } from './data.js';
import { echo, curve } from './logic.js';
const INK = '#1c2a2b', PAPER = '#e9e6d6', SPRAY = '#e2470f';
const TAU = Math.PI * 2;

export function layout(w, h) {
  const top = Math.round(Math.max(118, Math.min(h * 0.36, 330)));
  return { w, h, top, road: Math.max(13, h * 0.024), px: (x) => (x / WIDTH) * w, mx: (p) => (p / w) * WIDTH };
}
const groundTop = (L) => L.top + L.road;
export const py = (L, d) => groundTop(L) + (d / DEEP) * (L.h - groundTop(L));
export const my = (L, y) => ((y - groundTop(L)) / (L.h - groundTop(L))) * DEEP;

/** The radar picture as an image, worked out once for each street. */
export function paintEcho(street) {
  const c = document.createElement('canvas'); c.width = 330; c.height = 210;
  const ctx = c.getContext('2d'), im = ctx.createImageData(c.width, c.height);
  for (let j = 0, i = 0; j < c.height; j++) for (let k = 0; k < c.width; k++, i += 4) {
    const a = Math.max(-1, Math.min(1, echo(street, (k / c.width) * WIDTH, (j / c.height) * DEEP) * 1.15)), t = 0.5 - a * 0.5;
    im.data[i] = 22 + t * 215; im.data[i + 1] = 34 + t * 200; im.data[i + 2] = 35 + t * 182; im.data[i + 3] = 255;
  }
  ctx.putImageData(im, 0, 0);
  return c;
}

/** The true ground, drawn like a hand-made section: hatching, stones, pipes with thick rims. */
export function paintGround(L, street, seed) {
  const c = document.createElement('canvas'), s = Math.min(2, devicePixelRatio || 1), y0 = groundTop(L), H = L.h - y0;
  c.width = L.w * s; c.height = H * s;
  const ctx = c.getContext('2d'), r = rng(seed); ctx.scale(s, s);
  ctx.fillStyle = '#d3b88c'; ctx.fillRect(0, 0, L.w, H);
  const Y = (d) => (d / DEEP) * H;
  if (street.layer) { ctx.fillStyle = '#b3905f'; ctx.beginPath(); ctx.moveTo(0, H); for (let i = 0; i <= 60; i++) ctx.lineTo((L.w * i) / 60, Y(street.layer.d + 0.03 * Math.sin((i / 60) * WIDTH * 2.1))); ctx.lineTo(L.w, H); ctx.fill(); }
  if (street.clay) { ctx.fillStyle = '#6f7f78'; ctx.beginPath(); ctx.ellipse(L.px((street.clay.from + street.clay.to) / 2), Y(1.02), L.px((street.clay.to - street.clay.from) / 2 + 0.12), Y(0.84), 0, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = 1;
  for (let i = 0; i < (L.w * H) / 520; i++) {
    const x = r() * L.w, y = r() * H, wet = street.clay && Math.hypot((x / L.w) * WIDTH - (street.clay.from + street.clay.to) / 2, ((y / H) * DEEP - 1.02) * 0.9) < 0.72;
    ctx.globalAlpha = 0.4; ctx.beginPath();
    if (wet) { ctx.moveTo(x - 7, y); ctx.lineTo(x + 7, y); ctx.stroke(); } else if (r() < 0.75) { ctx.arc(x, y, 0.8 + r(), 0, TAU); ctx.fill(); } else { ctx.moveTo(x, y); ctx.lineTo(x + 4, y - 5); ctx.lineTo(x + 9, y - 1); ctx.closePath(); ctx.stroke(); }
  }
  ctx.globalAlpha = 1;
  for (const p of street.stones) { ctx.save(); ctx.translate(L.px(p.x), Y(p.d)); const k = Math.max(0.8, L.w / 900); ctx.scale(k, k); ctx.beginPath(); ctx.moveTo(-14, 5); ctx.lineTo(-9, -9); ctx.lineTo(4, -11); ctx.lineTo(15, -2); ctx.lineTo(10, 9); ctx.closePath(); ctx.fillStyle = '#8d877a'; ctx.fill(); ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
  for (const p of street.pipes) {
    const R = Math.max(10, Math.min(30, p.size * 130 * (L.w / 900) ** 0.4)), x = L.px(p.x), y = Y(p.d) + R;
    ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fillStyle = '#f6f2e4'; ctx.fill(); ctx.lineWidth = R * 0.32; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - R * 0.55, y + R * 0.55); ctx.lineTo(x + R * 0.55, y - R * 0.55); ctx.lineWidth = 1.5; ctx.stroke();
  }
  return c;
}

function streetAbove(ctx, L, seed) {
  const r = rng(seed + 3), u = L.top / 150, g = L.top;
  const line = (d, x, y, fill, lw = 1.6) => { ctx.save(); ctx.translate(x, y); ctx.scale(u, u); const p = new Path2D(d); if (fill) { ctx.fillStyle = fill; ctx.fill(p); } ctx.lineWidth = lw / u; ctx.strokeStyle = INK; ctx.stroke(p); ctx.restore(); };
  let x = -20 * u;
  while (x < L.w) {
    const k = Math.floor(r() * 4), wall = ['#d8d2ba', '#cfd4c8', '#e2d9bd', '#d5cbb4'][Math.floor(r() * 4)];
    if (k === 0) { line('M0 0v-78h92v78M-4-78h100l-5-10H1zM12-58h24v22H12zM24-58v22M12-47h24M56-60h22v60H56zM74-30h1', x, g, wall); x += 104 * u; }
    else if (k === 1) { line('M0 0v-96h70v96M-3-96h76M10-84h18v18H10zM42-84h18v18H42zM0-52h70M4-46h62v46H4zM4-38h62M4-30h62M4-22h62M4-14h62M4-6h62', x, g, wall); x += 82 * u; }
    else if (k === 2) { line('M0 0v-34h58v34M0-26h58M12-34v34M24-34v34M36-34v34M48-34v34', x, g, wall); line('M0 0c2-22-3-34 2-52M2-38l12-12', x + 28 * u, g - 34 * u, null, 2.4); line('M0 0c-26 3-32-20-14-28-2-20 26-26 34-8 20-3 26 22 8 32-6 6-20 8-28 4z', x + 26 * u, g - 80 * u, '#a9b492'); x += 66 * u; }
    else { line('M0 0v-62h76v62M-6-62h88l-8 14H2zM8-40h60v18H8zM8-22h60v22H8zM14-40v18M28-40v18M42-40v18M56-40v18', x, g, wall); x += 90 * u; }
  }
  line('M4-7a7 7 0 1 0 .1 0M38-7a7 7 0 1 0 .1 0M8-9l5-14h13l9 13M13-23l-4-13h-6M24-23h13l3 7-8 5', L.w * (0.12 + r() * 0.2), g - 7 * u, '#cfd4c8', 1.8);
}

function cart(ctx, L, x) {
  const u = Math.max(0.8, L.top / 165), y = L.top;
  ctx.save(); ctx.translate(x, y); ctx.scale(u, u); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = INK;
  const go = (d, fill, w = 2.4) => { const p = new Path2D(d); if (fill) { ctx.fillStyle = fill; ctx.fill(p); } ctx.lineWidth = w; ctx.stroke(p); };
  go('M-14-18l-30-50h-9', null, 4.5); go('M-34-52l14-10 8 17-15 8z', '#cfe0c8'); go('M-28-51l7-4M-25-46l8-4', null, 1.3);
  go('M-24-19h48v12h-48z', SPRAY); go('M-20-7h40v5h-40z', INK, 1);
  for (const wx of [-24, 24]) { go(`M${wx - 11}-11a11 11 0 1 0 22 0a11 11 0 1 0-22 0`, '#e9e6d6'); go(`M${wx - 6}-11h12M${wx}-17v12`, null, 1.4); }
  ctx.restore();
}

function sprayMark(ctx, L, m, i, up) {
  const x = L.px(m.x), y = L.top + L.road / 2 - up, s = Math.max(10, L.w / 90), r = rng(i * 13 + 7);
  ctx.save(); ctx.strokeStyle = SPRAY; ctx.fillStyle = SPRAY; ctx.lineWidth = s * 0.42; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - s, y - 3); ctx.lineTo(x + s, y + 2); ctx.moveTo(x - 1, y - s * 0.8); ctx.lineTo(x + 1, y + s * 0.6); ctx.stroke();
  for (let k = 0; k < 14; k++) { ctx.globalAlpha = 0.7; ctx.beginPath(); ctx.arc(x + (r() - 0.5) * s * 3.4, y + (r() - 0.5) * s * 2, r() * 1.7, 0, TAU); ctx.fill(); }
  ctx.restore();
}

/** view: { L, street, pic, ground, seed, cart (game metres), seen: [from, to], marks, open: 0..1, report, focus } */
export function drawScene(ctx, v) {
  const { L } = v, y0 = groundTop(L), H = L.h - y0, up = v.open * Math.min(46, L.top * 0.2);
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, L.w, L.h);
  // ground: unseen paper, then the picture, then the truth
  ctx.fillStyle = '#d9d5c2'; ctx.fillRect(0, y0, L.w, H);
  ctx.strokeStyle = 'rgba(28,42,43,.16)'; ctx.lineWidth = 1; ctx.beginPath();
  const g = Math.max(18, L.w / 48);
  for (let x = g; x < L.w; x += g) { ctx.moveTo(x, y0); ctx.lineTo(x, L.h); } for (let y = y0 + g; y < L.h; y += g) { ctx.moveTo(0, y); ctx.lineTo(L.w, y); } ctx.stroke();
  const [a, b] = v.seen.map(L.px);
  if (b > a) { ctx.imageSmoothingEnabled = true; const k = v.pic.width / L.w; ctx.drawImage(v.pic, a * k, 0, (b - a) * k, v.pic.height, a, y0, b - a, H); }
  if (v.open > 0) {
    ctx.globalAlpha = Math.min(1, v.open * 1.2); ctx.drawImage(v.ground, 0, y0, L.w, H); ctx.globalAlpha = 1;
    ctx.setLineDash([3, 6]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(28,42,43,.75)';
    for (const p of v.street.pipes) if (!p.lost) { ctx.beginPath(); for (let o = -0.95; o <= 0.96; o += 0.05) { const x = L.px(p.x + o), y = py(L, curve(p, p.x + o)); if (o === -0.95) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke(); }
    ctx.setLineDash([]);
  }
  // street and road slab, lifted at the end
  ctx.fillStyle = v.open > 0 ? '#12100c' : PAPER; if (v.open > 0) ctx.fillRect(0, L.top - up, L.w, up + L.road);
  ctx.save(); ctx.translate(0, -up);
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, L.w, L.top); streetAbove(ctx, L, v.seed);
  ctx.fillStyle = '#4b5150'; ctx.fillRect(0, L.top, L.w, L.road); ctx.fillStyle = INK; ctx.fillRect(0, L.top - 1, L.w, 2.5); ctx.fillRect(0, L.top + L.road - 2, L.w, 3);
  ctx.restore();
  v.marks.forEach((m, i) => {
    const x = L.px(m.x), y = py(L, m.y);
    sprayMark(ctx, L, m, i, up);
    ctx.strokeStyle = '#f7f4e6'; ctx.lineWidth = 5; const plumb = () => { ctx.beginPath(); ctx.moveTo(x, y0 - up); ctx.lineTo(x, y - 9); ctx.stroke(); };
    plumb(); ctx.strokeStyle = SPRAY; ctx.lineWidth = 2.5; plumb();
    ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fillStyle = '#f7f4e6'; ctx.fill(); ctx.stroke();
    if (m.unsure) { ctx.fillStyle = SPRAY; ctx.font = '700 15px "B612 Mono"'; ctx.textAlign = 'center'; ctx.fillText('?', x, y + 5.5); } else { ctx.beginPath(); ctx.arc(x, y, 3, 0, TAU); ctx.fillStyle = SPRAY; ctx.fill(); }
  });
  if (v.open < 0.05) cart(ctx, L, Math.max(30, Math.min(L.w - 34, L.px(v.cart))));
  if (v.open < 0.05 && v.seen[1] > v.seen[0]) { ctx.strokeStyle = SPRAY; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L.px(v.cart), y0); ctx.lineTo(L.px(v.cart), L.h); ctx.stroke(); }
  if (v.report && v.open > 0.8) {
    const size = L.w > 1400 ? 24 : L.w > 700 ? 17 : 14;
    ctx.font = `700 ${size}px "B612 Mono"`; ctx.textAlign = 'center';
    const taken = [], under = L.w > 700 ? 58 : 34;
    const tag = (text, x, y, bad) => {
      const w = ctx.measureText(text).width + 14, h = size + 10, X = Math.max(w / 2 + 3, Math.min(L.w - w / 2 - 3, x)); let Yy = y;
      while (taken.some((t) => Math.abs(t.x - X) < (t.w + w) / 2 + 4 && Math.abs(t.y - Yy) < h + 3)) Yy += h + 4;
      taken.push({ x: X, y: Yy, w });
      ctx.fillStyle = bad ? INK : '#f7f4e6'; ctx.fillRect(X - w / 2, Yy, w, h); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(X - w / 2, Yy, w, h);
      ctx.fillStyle = bad ? '#f7f4e6' : INK; ctx.fillText(text, X, Yy + size + 3);
    };
    v.report.marks.forEach((m) => tag(TEXT.tag[m.kind], L.px(m.x), Math.min(L.h - 60, py(L, m.y) + under), !['found', 'unsure'].includes(m.kind)));
    v.report.missed.forEach((p) => tag(TEXT.tag.missed, L.px(p.x), Math.min(L.h - 60, py(L, p.d) + under), true));
    if (v.report.clayMissed) tag('hidden by clay', L.px((v.street.clay.from + v.street.clay.to) / 2), py(L, 1.5), true);
  }
}
