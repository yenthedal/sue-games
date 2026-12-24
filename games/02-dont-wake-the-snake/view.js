import { mountGame, fitCanvas } from '../../shared/shell.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, SECONDS, STEPS, TEXT, WAKE_COST, WHY } from './data.js';
import { cleared, loud, makeGarden, nearest, rub, summary } from './logic.js';
import { draw, paintCloth } from './art.js';

const snd = {
  sand: (s) => noise({ f: 1200 + s * 90, q: 0.8, dur: 0.07, gain: Math.min(0.16, 0.03 + s / 260) }),
  bell: () => [1568, 2093, 2637].forEach((f, i) => tone({ f, dur: 0.5, type: 'triangle', gain: 0.07, wait: i * 0.07 })),
  hiss: () => { noise({ f: 6500, to: 4200, q: 0.6, dur: 0.9, gain: 0.3 }); tone({ f: 130, to: 90, dur: 0.3, type: 'square', gain: 0.05 }); },
};
function scene(root) {
  const v = { cloth: null, g: { snakes: [], heaps: [] }, look: 'plain', t: 0, still: false, touch: null, grains: [], sel: undefined };
  const c = fitCanvas(root, (w, h) => { v.cloth = paintCloth(w, h); });
  document.fonts?.load('20px Mogra');
  return { v, c, draw() { if (v.cloth) draw(c.ctx, v, c.size.w, c.size.h); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, bells = 0, wakes = 0, at = null, moved = 0, speed = 0, wheel = 0, freeze = 0, keyRub = 0;
  const calm = () => STEPS[o.step].calm;
  const load = () => { v.g = makeGarden({ step: o.step, index, seed: o.seed }); v.look = STEPS[o.step].look; v.sel = undefined; };
  load();
  const cv = S.c.canvas;
  const unit = (e) => { const q = S.c.at(e); return { ...q, ...v.cloth.m.from(q) }; };
  cv.onpointerdown = (e) => { cv.setPointerCapture(e.pointerId); at = unit(e); moved = 0; v.sel = undefined; };
  cv.onpointermove = (e) => { if (!at) return; const n = unit(e), d = Math.hypot(n.u - at.u, n.v - at.v); moved += d; if (d > 0.1 && v.grains.length < 60 && !v.still) v.grains.push({ x: n.x, y: n.y, vx: (n.x - at.x) * 3 + Math.random() * 60 - 30, vy: Math.random() * 60 - 40, life: 0.5 }); at = n; };
  cv.onpointerup = cv.onpointercancel = () => { at = null; speed = 0; };
  return {
    start(opts) { o = opts; index = bells = wakes = 0; at = null; speed = 0; freeze = 0; load(); },
    key(e) {
      const open = v.g.heaps.map((h, i) => i).filter((i) => v.g.heaps[i].done < 1); if (!open.length) return;
      if (e.key.startsWith('Arrow')) { const k = open.indexOf(v.sel), d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1; v.sel = open[(k + d + open.length) % open.length]; e.preventDefault(); }
      if (e.key === ' ' && document.activeElement?.tagName !== 'BUTTON') { if (v.sel === undefined || v.g.heaps[v.sel].done >= 1) v.sel = open[0]; keyRub += 1; e.preventDefault(); }
    },
    tick(dt, left) {
      v.t += dt; v.still = api.settings.still; freeze = Math.max(0, freeze - dt);
      v.grains = v.grains.filter((q) => { q.life -= dt; q.x += q.vx * dt; q.y += q.vy * dt; return q.life > 0; });
      let p = at, move = moved; moved = 0;
      if (!p && keyRub && v.sel !== undefined) { const h = v.g.heaps[v.sel]; p = { ...h, ...v.cloth.m.to(h) }; move = keyRub * 1.4; } keyRub = 0;
      speed += ((move / Math.max(dt, 0.008)) - speed) * Math.min(1, dt * 9);
      if (left > 0 && !freeze) {
        const r = rub(v.g, p || { u: -99, v: -99 }, p ? move : 0, dt, speed, calm()); v.g = r.g;
        wheel += move; if (wheel > 1.6) { wheel = 0; snd.sand(speed); }
        if (r.found >= 0) { bells += 1; snd.bell(); api.settings.buzz(15); api.say(TEXT.found[bells % 3], 0.9); }
        if (r.woke >= 0) { wakes += 1; freeze = 0.9; api.lose(WAKE_COST); snd.hiss(); api.settings.buzz([60, 40, 90]); api.say(TEXT.wake, 1.8); }
        if (cleared(v.g)) { index += 1; at = null; load(); api.say(TEXT.next, 1.4); }
      } else v.g = { ...v.g, snakes: v.g.snakes.map((n) => ({ ...n, awake: Math.max(0, n.awake - dt) })) };
      const l = p ? Math.max(0, ...v.g.snakes.map((n) => loud(speed, nearest(n, p), calm()))) : 0;
      v.touch = p ? { x: p.x, y: p.y, loud: Math.min(1, l) } : null; if (l > 0.35 && !freeze) api.say(TEXT.shh, 0.6);
      S.draw();
    },
    hint() { const h = v.g.heaps.find((x) => !x.near && x.done < 1) || v.g.heaps[0]; const q = v.cloth.m.to(h); return { x: q.x + Math.sin(performance.now() / 90) * v.cloth.m.k * 0.7, y: q.y }; },
    async end() {
      at = null; v.touch = null; const r = summary({ bells, wakes, gardens: index, seconds: SECONDS }); await api.pause(500);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`Bells found: ${bells}. Gardens finished: ${index}. ${wakes ? `Snakes woken: ${wakes}, at ${WAKE_COST} seconds each.` : 'Snakes woken: none.'}`, 'A real street has sleeping snakes too: buried pipes and cables. Crews mark them, then slow down beside the marks.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v; let was = 9; const base = makeGarden({ step: 0, seed: 11 });
  const far = base.heaps.findIndex((h) => !h.near), near = base.heaps.findIndex((h) => h.near);
  return (t) => {
    if (t < was) v.g = structuredClone(base); const dt = Math.max(0, t - was); was = t; v.t = t;
    const fast = t < 2, i = fast ? far : near, h = v.g.heaps[i], m = v.cloth.m, sw = Math.sin(t * (fast ? 26 : 5)) * 0.6, p = m.to({ u: h.u + sw, v: h.v });
    h.done = Math.min(1, h.done + dt * (fast ? 0.7 : 0.42)); v.touch = { ...p, loud: 0 }; S.draw();
    return { x: p.x, y: p.y, down: true, say: fast ? 'Open sand: rub fast to find the bell.' : 'Near a snake: rub slowly. Shh!' };
  };
}
mountGame({ level: 1, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
