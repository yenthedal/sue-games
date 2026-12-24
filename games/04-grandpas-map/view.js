import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { KINDS, LATER, SECONDS, SHEET, STEPS, TEXT, WHY, WRONG_COST } from './data.js';
import { START, dig, keepOn, makeMap, summary } from './logic.js';
import { draw, paintStreet } from './art.js';

const snd = {
  paper: () => noise({ f: 3200, to: 2200, q: 0.5, dur: 0.16, gain: 0.1 }), spade: () => { noise({ f: 700, to: 260, dur: 0.18, gain: 0.3 }); noise({ f: 600, to: 240, dur: 0.18, gain: 0.25, wait: 0.2 }); },
  tin: () => [784, 1175, 1568].forEach((f, i) => tone({ f, dur: 0.4, type: 'triangle', gain: 0.1, wait: 0.35 + i * 0.09 })), no: () => tone({ f: 180, to: 130, dur: 0.35, type: 'triangle', gain: 0.2, wait: 0.35 }), ask: () => tone({ f: 520, dur: 0.08, type: 'triangle', gain: 0.08 }),
};
function scene(root) {
  const v = { bg: null, map: { marks: [], tin: { u: 0, v: 0 } }, at: { ...START }, held: false, holes: [], tin: 0, show: false, seed: 1, still: false };
  const repaint = (w, h) => { v.bg = paintStreet(w, h, v.seed); };
  const c = fitCanvas(root, repaint);
  return { v, c, load(map, seed) { Object.assign(v, { map, seed, at: { ...START }, held: false, holes: [], tin: 0, show: false }); if (c.size.w) repaint(c.size.w, c.size.h); }, draw() { if (v.bg) draw(c.ctx, v, c.size.w, c.size.h); } };
}
function create(root, api) {
  const S = scene(root), v = S.v, btn = document.createElement('button'); btn.className = 'dig'; btn.textContent = TEXT.dig; root.append(btn);
  let o = { step: 0, seed: 1 }, index = 0, n = { tins: 0, wrong: 0 }, hold = null, busy = 0;
  const load = () => { S.load(makeMap({ step: o.step, index, seed: o.seed }), (o.seed % 89) + index); btn.disabled = false; }; load();
  const cv = S.c.canvas, unit = (e) => { const q = S.c.at(e); return { ...q, ...v.bg.m.from(q) }; };
  cv.onpointerdown = (e) => { if (busy) return; cv.setPointerCapture(e.pointerId); const p = unit(e); hold = { p, from: { ...v.at }, moved: false, on: Math.abs(p.u - v.at.u) < SHEET + 0.3 && Math.abs(p.v - v.at.v) < SHEET + 0.3 }; };
  cv.onpointermove = (e) => { if (!hold || busy) return; const p = unit(e); if (!hold.moved && Math.hypot(p.x - hold.p.x, p.y - hold.p.y) < 7) return; if (!hold.moved) { hold.moved = true; if (hold.on) snd.paper(); } if (hold.on) { v.held = true; v.at = keepOn({ u: hold.from.u + p.u - hold.p.u, v: hold.from.v + p.v - hold.p.v }); } };
  cv.onpointerup = () => { if (hold && !hold.moved) { const near = v.map.marks.map((m) => ({ m, d: Math.hypot(m.u - hold.p.u, m.v - hold.p.v) })).sort((a, b) => a.d - b.d)[0]; if (near && near.d < 1) { snd.ask(); api.say(KINDS[near.m.kind][near.m.moved ? 'new' : 'old'], 3); } } if (v.held) snd.paper(); hold = null; v.held = false; };
  cv.onpointercancel = () => { hold = null; v.held = false; };
  btn.onclick = () => {
    if (busy) return; snd.spade(); api.settings.buzz(25);
    if (dig(v.map, v.at)) { n.tins += 1; v.show = true; v.tin = 0.01; snd.tin(); api.say(TEXT.hit, 1.8); busy = 2; btn.disabled = true; } else { n.wrong += 1; v.holes = [...v.holes, { ...v.at }]; snd.no(); api.lose(WRONG_COST); api.say(TEXT.miss, 2); }
  };
  return {
    start(opts) { o = opts; index = 0; n = { tins: 0, wrong: 0 }; busy = 0; hold = null; load(); },
    key(e) { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d && !busy) { const w = v.bg.m.wide; v.at = keepOn({ u: v.at.u + (w ? d[1] : d[0]) * 0.2, v: v.at.v + (w ? d[0] : d[1]) * 0.2 }); e.preventDefault(); } },
    tick(dt) { v.still = api.settings.still; if (v.tin) v.tin += dt; if (busy > 0) { busy -= dt; if (busy <= 0) { busy = 0; if (v.tin) { index += 1; load(); api.say(TEXT.next, 1.2); } } } S.draw(); },
    hint() { const a = v.bg.m.to(v.at), b = v.bg.m.to(v.map.tin), f = (performance.now() / 1800) % 1; return { x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f }; },
    async end() {
      hold = null; v.held = false; btn.hidden = true; if (!v.tin) { v.at = { ...v.map.tin }; v.show = true; v.tin = 0.01; api.say('It was here. The red rings show what moved.', 3); await api.pause(3200); } else await api.pause(900);
      btn.hidden = false; const r = summary(n);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`Tins found: ${n.tins}. Wrong holes: ${n.wrong}, at ${WRONG_COST} seconds each.`, 'Old drawings of pipes and cables are like Grandpa’s map. They were true once, and then the street changed.'] };
    },
  };
}
function demo(root, api) {
  const S = scene(root), v = S.v, base = makeMap({ step: 0, seed: 8 }); S.load(base, 8);
  const btn = document.createElement('button'); btn.className = 'dig'; btn.tabIndex = -1; btn.textContent = TEXT.dig; root.append(btn);
  return (t) => {
    v.still = api.settings.still; const f = Math.min(1, Math.max(0, (t - 0.6) / 2.2)), e = f * f * (3 - 2 * f); v.at = { u: START.u + (base.tin.u - START.u) * e, v: START.v + (base.tin.v - START.v) * e }; v.held = t > 0.5 && t < 2.9; v.tin = t > 4 ? t - 4 : 0; v.show = t > 4; S.draw(); const p = v.bg.m.to(v.at);
    if (t < 3) return { x: p.x, y: p.y + 8, down: v.held, say: 'Slide the map until the old things match.' };
    return { ...middle(btn, root), down: t > 3.8, say: 'New things may have moved. Trust the old ones, then dig.' };
  };
}
mountGame({ level: 1, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
