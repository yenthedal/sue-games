/** The same trench from above, for phones that cannot show 3D. */
import { fitCanvas } from '../../shared/shell.js';
import { fieldMap } from '../../shared/kit.js';
import { HALF, REACH, WIDTH } from './data.js';
import { record } from './logic.js';
export const COL = { bg: '#dfe9c4', rim: '#c9cfa8', soil: '#9b5a34', deep: '#6e3a20', pipe: '#1f8f8a', cable: '#e9a51f', red: '#c3281e', leaf: '#4f8a2a', ink: '#2c2a16', map: '#c3281e' };
const TAU = Math.PI * 2, WI = 6.4;
export function createWorld() {
  const el = document.createElement('div'); el.className = 'world'; const c2 = fitCanvas(el), c = c2.ctx; let s = null, m = null, still = false, t = 0; const map = () => (m = fieldMap(c2.size.w, c2.size.h - (c2.size.w < c2.size.h ? 48 : 0), WI, HALF * 2 + 0.6, 6)), P = (x, z) => m.to({ u: z + WI / 2, v: x + HALF + 0.3 });
  const line = (pts, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); pts.forEach((p, i) => { const q = P(p.x, p.z); i ? c.lineTo(q.x, q.y) : c.moveTo(q.x, q.y); }); c.stroke(); }, rect = (x0, x1, z0, z1, col) => { const a = P(x0, z0), b = P(x1, z1); c.fillStyle = col; c.fillRect(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.abs(a.x - b.x), Math.abs(a.y - b.y)); };
  return {
    el, flat: true, set(q, st) { s = q; still = st; }, pick(X, Y) { map(); const b = el.getBoundingClientRect(), p = m.from({ x: X - b.left, y: Y - b.top }); return { x: p.v - HALF - 0.3, z: p.u - WI / 2 }; }, screen(x, z) { map(); return P(x, z); },
    frame(dt) {
      t += dt; if (!s || !c2.size.w) return; map(); const k = m.k; c.fillStyle = COL.bg; c.fillRect(0, 0, c2.size.w, c2.size.h); rect(-HALF, HALF, -WI / 2 + 0.3, WI / 2 - 0.3, COL.rim); rect(-HALF, HALF, -WIDTH, WIDTH, COL.deep); for (const x of s.trench.cross) line([{ x, z: -WIDTH }, { x, z: WIDTH }], COL.cable, k * 0.2); const ends = [{ x: -HALF, z: s.trench.path[0].z }, ...s.trench.path, { x: HALF, z: s.trench.path.at(-1).z }]; line(ends, COL.ink, k * 0.52); line(ends, COL.pipe, k * 0.4);
      const [a, b] = s.soil; c.globalAlpha = 1 - s.xray * 0.75; if (a > -HALF) rect(-HALF, a, -WIDTH, WIDTH, COL.soil); if (b < HALF) rect(b, HALF, -WIDTH, WIDTH, COL.soil); c.globalAlpha = 1;
      for (const q of s.trench.spots) { const p = P(q.x, q.z), got = s.got.includes(q.i), hid = q.x < a || q.x > b; if (hid && !s.xray) continue; if (q.kind === 'valve') { c.fillStyle = COL.red; c.beginPath(); c.arc(p.x, p.y, k * 0.3, 0, TAU); c.fill(); } c.strokeStyle = got ? '#fff3c9' : '#fff'; c.lineWidth = 4; c.beginPath(); c.arc(p.x, p.y, k * 0.5 + (got || still ? 0 : Math.sin(t * 5) * 2), 0, TAU); c.stroke(); if (got) { c.fillStyle = COL.leaf; c.beginPath(); c.arc(p.x, p.y, k * 0.36, 0, TAU); c.fill(); c.strokeStyle = '#fff'; c.beginPath(); c.moveTo(p.x - k * 0.16, p.y); c.lineTo(p.x - k * 0.03, p.y + k * 0.13); c.lineTo(p.x + k * 0.18, p.y - k * 0.13); c.stroke(); } }
      if (s.xray) { const r = record(s.trench, s.got); if (r.length > 1) { c.setLineDash([k * 0.4, k * 0.3]); line(r, '#fff', k * 0.22); line(r, COL.map, k * 0.13); c.setLineDash([]); } }
      if (s.cur && !s.xray) { const p = P(s.cur.x, s.cur.z), z = k * REACH; c.strokeStyle = COL.ink; c.lineWidth = 4; c.strokeRect(p.x - z, p.y - z, z * 2, z * 2); if (s.prog) { c.strokeStyle = COL.leaf; c.lineWidth = 7; c.beginPath(); c.arc(p.x, p.y, z * 0.8, -1.57, -1.57 + s.prog * TAU); c.stroke(); } }
    },
  };
}
