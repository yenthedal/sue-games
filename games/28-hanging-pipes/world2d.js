/** The same trench as a flat drawing, for phones that cannot show 3D. Also holds the colours and the shape of a sagging line. */
import { fitCanvas } from '../../shared/shell.js';
import { HALF, KINDS, WIDE } from './data.js';
import { front } from './logic.js';
export const COL = { sky: '#cfe9e4', rim: '#f2dcc0', soil: '#d2683a', deep: '#8f3f22', dark: '#b4522c', beam: '#1f2350', strap: '#ffffff', steel: '#7f97a8', plastic: '#2f8f83', cable: '#262a3a', clay: '#e9a06a', leaf: '#4f9a78', bag: '#e8b62c', ink: '#1f2350' };
export const LINE_Y = -0.85, BEAM_Y = 0.34;
/** Height of a line at a place z across the trench. It hangs between the walls and the straps. */
export function hang(l, z) {
  if (l.broke) { const a = Math.min(1, Math.abs(z) / WIDE); return LINE_Y - (1 - a) * 1.05; } const pts = [-WIDE, ...KINDS[l.kind].rings.filter((_, i) => l.tied[i]), WIDE]; let i = 0; while (i < pts.length - 2 && z > pts[i + 1]) i += 1; const a = pts[i], b = pts[i + 1], f = Math.max(0, Math.min(1, (z - a) / (b - a))); return LINE_Y - Math.sin(f * Math.PI) * l.sag * 0.85 * ((b - a) / (WIDE * 2)) ** 0.7;
}
export function createWorld() {
  const el = document.createElement('div'); el.className = 'stage3'; const c2 = fitCanvas(el), c = c2.ctx; let s = null, m = { k: 1, x0: 0, y0: 0, tall: true };
  const map = () => { const { w, h } = c2.size, tall = w < h, k = tall ? Math.min(w / 5.6, (h - 60) / 15.4) : Math.min(w / 15.6, h / 5.9); m = { k, tall, x0: w / 2, y0: tall ? h / 2 - 10 : h / 2 + k * 0.4 }; };
  const P = (x, y, z) => (m.tall ? { x: m.x0 - z * m.k, y: m.y0 + (x * 1.12 - y * 0.75) * m.k } : { x: m.x0 + (x * 1.12 - z * 0.28) * m.k, y: m.y0 + (z * 0.85 - y * 0.75) * m.k }), poly = (pts, col) => { c.beginPath(); pts.forEach((p, i) => { const q = P(...p); i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }); c.closePath(); c.fillStyle = col; c.fill(); }, wire = (pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => { const q = P(...p); i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }); c.stroke(); };
  return { el, flat: true, set(q) { s = q; }, screen(x, y, z) { map(); return P(x, y, z); }, frame() {
    if (!s || !c2.size.w) return; map(); const F = front(s), H = HALF, W = WIDE; c.fillStyle = COL.sky; c.fillRect(0, 0, c2.size.w, c2.size.h); poly([[-H - 0.5, 0, -W - 0.7], [H + 0.5, 0, -W - 0.7], [H + 0.5, 0, W + 0.7], [-H - 0.5, 0, W + 0.7]], COL.rim); poly([[-H, 0, -W], [H, 0, -W], [H, 0, W], [-H, 0, W]], COL.deep); if (F < H) poly([[F, 0, -W], [H, 0, -W], [H, 0, W], [F, 0, W]], COL.soil);
    for (const l of s.lines) { if (!l.free) continue; const zs = Array.from({ length: 21 }, (_, i) => -W + (i * W) / 10), r = KINDS[l.kind].r * 2 * m.k, sides = l.broke ? [zs.filter((z) => z <= -0.3), zs.filter((z) => z >= 0.3)] : [zs]; for (const q of sides) { const p = q.map((z) => [l.x, hang(l, z), z]); wire(p, COL.ink, r + 5); wire(p, COL[l.kind], r); } if (l.broke) continue; const on = KINDS[l.kind].rings.filter((_, i) => l.tied[i]); if (on.length) { for (const z of on) { const a = [[l.x, BEAM_Y, z], [l.x, hang(l, z) - KINDS[l.kind].r, z]]; wire(a, COL.ink, 9); wire(a, COL.strap, 5); } wire([[l.x, BEAM_Y, -W - 0.45], [l.x, BEAM_Y, W + 0.45]], COL.beam, m.k * 0.16); } }
  } };
}
