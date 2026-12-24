import { mountGame, fitCanvas } from '../../shared/shell.js';
import { clamp, middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, SECONDS, STEPS, TEXT, WHY, WIDE, WRONG_COST } from './data.js';
import { done, knock, lift, makeStreet, summary } from './logic.js';
import { colour, draw, layout, paint } from './art.js';

const snd = {
  knock: () => { tone({ f: 150, to: 70, dur: 0.12, type: 'triangle', gain: 0.3 }); noise({ f: 500, dur: 0.05, gain: 0.2 }); },
  cat: (b, wait) => { tone({ f: 520 + b * 20, to: 760, dur: 0.16, type: 'sawtooth', gain: 0.012 * b, wait }); tone({ f: 760, to: 430, dur: 0.3, type: 'sawtooth', gain: 0.012 * b, wait: wait + 0.15 }); },
  pot: (b, wait) => { tone({ f: 330, dur: 0.12, type: 'square', gain: 0.012 * b, wait }); tone({ f: 247, dur: 0.18, type: 'square', gain: 0.01 * b, wait: wait + 0.05 }); },
  lid: () => noise({ f: 300, to: 700, dur: 0.3, gain: 0.25 }), sad: () => tone({ f: 220, to: 150, dur: 0.4, type: 'triangle', gain: 0.15 }), glad: () => [523, 659, 880].forEach((f, i) => tone({ f, dur: 0.22, type: 'triangle', gain: 0.1, wait: i * 0.09 })),
};
function scene(root) {
  const v = { street: { things: [] }, marks: [], sel: null, waves: [], holes: [], open: 0, t: 0, seed: 1 };
  const repaint = () => { if (v.L) v.bg = paint(v.L, v.seed); };
  const c = fitCanvas(root, (w, h) => { v.L = layout(w, h); repaint(); });
  return { v, c,
    load(street, seed) { Object.assign(v, { street, seed, marks: [], sel: null, waves: [], holes: [], open: 0 }); repaint(); },
    knock(x, still) {
      const answers = knock(v.street, x), L = v.L; v.sel = x; v.marks = [...v.marks, { x, answers: [], late: answers }];
      const m = v.marks[v.marks.length - 1], dist = answers.map((a) => Math.hypot(L.px(a.x) - L.px(x), L.dy(a.d) - L.top));
      if (still) { m.answers = answers; return { answers, wait: 0 }; }
      v.waves.push({ x: L.px(x), y: L.top, r: 0, a: 0.9, w: 3, c: colour.paper, speed: L.w * 1.3 });
      const wait = 0.16 + (dist.length ? Math.max(...dist) / (L.w * 1.3) : 0.2);
      // Rings come back to the knock from all round, so they show strength but not direction.
      answers.forEach((a) => v.waves.push({ x: L.px(x), y: L.top, r: L.w * 0.32, a: 0.25 + a.bars * 0.13, w: 1 + a.bars * 1.1, c: a.kind === 'cat' ? colour.moon : colour.coral, speed: -L.w * 1.2, wait: wait, square: a.kind === 'pot' }));
      setTimeout(() => { m.answers = answers; }, wait * 1000 + 260); return { answers, wait };
    },
    step(dt) { v.t += dt; v.waves = v.waves.filter((q) => { if (q.wait > 0) { q.wait -= dt; return true; } q.r += q.speed * dt; if (q.speed > 0) q.a -= dt * 0.75; return q.a > 0 && q.r >= 0; }); v.holes.forEach((q) => { q.k = Math.min(1, q.k + dt * 6); }); },
    draw() { if (v.bg) draw(c.ctx, v); } };
}
function create(root, api) {
  const S = scene(root), v = S.v, btn = document.createElement('button'); btn.className = 'lift'; root.append(btn);
  let o = { step: 0, seed: 1 }, index = 0, n = { cats: 0, holes: 0, pots: 0, knocks: 0 }, busy = 0, next = null;
  const label = () => { btn.disabled = v.sel === null || busy > 0; btn.textContent = v.sel === null ? TEXT.first : TEXT.lift; };
  const load = () => { S.load(makeStreet({ step: o.step, index, seed: o.seed }), (o.seed % 97) + index); label(); }; load();
  function hit(x) { if (busy > 0) return; const { answers, wait } = S.knock(clamp(x, 0.3, WIDE - 0.3), api.settings.still); n.knocks += 1; snd.knock(); api.settings.buzz(12); answers.forEach((a) => snd[a.kind](a.bars, wait + 0.2)); busy = 0.35; if (!answers.length) api.say(TEXT.none, 1.2); label(); }
  function open() {
    if (v.sel === null || busy > 0) return; const r = lift(v.street, v.sel); v.street = r.street; snd.lid();
    const t = r.at === undefined ? null : v.street.things[r.at]; if (t) t.show = true;
    v.holes.push({ x: t ? t.x : v.sel, d: t ? t.d : 0.5, k: 0 }); busy = 0.7;
    if (r.got === 'cat') { n.cats += 1; snd.glad(); api.settings.buzz([20, 30, 20]); api.say(done(v.street) ? TEXT.hit[n.cats % 3] : `${TEXT.hit[n.cats % 3]} ${TEXT.more}`, 1.5); v.marks = []; if (done(v.street)) { busy = 1.3; next = () => { index += 1; load(); }; } }
    else { n[r.got === 'pot' ? 'pots' : 'holes'] += 1; snd.sad(); api.lose(WRONG_COST); api.say(r.got === 'pot' ? TEXT.pot : TEXT.miss, 1.5); }
    v.sel = null; label();
  }
  btn.onclick = open;
  S.c.canvas.onpointerdown = (e) => hit(v.L.ux(S.c.at(e).x));
  return {
    start(opts) { o = opts; index = 0; n = { cats: 0, holes: 0, pots: 0, knocks: 0 }; busy = 0; next = null; load(); },
    key(e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { v.sel = clamp((v.sel ?? WIDE / 2) + (e.key === 'ArrowRight' ? 0.4 : -0.4), 0.3, WIDE - 0.3); label(); e.preventDefault(); } if (e.key === ' ' && document.activeElement !== btn) { hit(v.sel ?? WIDE / 2); e.preventDefault(); } },
    tick(dt) { if (busy > 0) { busy -= dt; if (busy <= 0) { if (next) { next(); next = null; } label(); } } S.step(dt); S.draw(); },
    hint() { return v.sel === null ? { x: v.L.px(5), y: v.L.top + v.L.road / 2 } : middle(btn, root); },
    async end() {
      btn.hidden = true; v.sel = null; if (!done(v.street)) { api.say('Lift the road!', 1.6); snd.lid(); const t0 = performance.now(), f = () => { v.open = api.settings.still ? 1 : clamp((performance.now() - t0) / 500); if (v.open < 1) requestAnimationFrame(f); }; f(); await api.pause(2600); } else await api.pause(700);
      btn.hidden = false; v.open = 0; const r = summary(n);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`Cats found: ${n.cats}. Empty holes: ${n.holes}. Pots: ${n.pots}.`, `Knocks: ${n.knocks}. Every knock left the road whole.`, 'Survey crews do this for real. They send a signal down, read what comes back, and dig only to check.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, st = () => ({ quiet: 0, things: [{ kind: 'cat', x: 6.6, d: 0.45, coat: 1 }] }); S.load(st(), 3);
  const btn = document.createElement('button'); btn.className = 'lift'; btn.tabIndex = -1; btn.textContent = TEXT.lift; root.append(btn); let was = 9, k = 0;
  return (t) => {
    if (t < was) { S.load(st(), 3); k = 0; } const dt = Math.max(0, Math.min(0.1, t - was)); was = t;
    if (t > 0.7 && k === 0) { S.knock(3.4); k = 1; } if (t > 2.2 && k === 1) { S.knock(6.4); k = 2; } if (t > 3.9 && k === 2) { v.street.things[0].show = v.street.things[0].found = true; v.holes.push({ x: 6.6, d: 0.45, k: 0 }); v.sel = null; k = 3; }
    S.step(dt); S.draw(); const y = v.L.top + v.L.road / 2;
    if (t < 1.8) return { x: v.L.px(3.4), y, down: t > 0.6 && t < 1, say: 'Tap the road to knock.' };
    if (t < 3.3) return { x: v.L.px(6.4), y, down: t > 2.1 && t < 2.5, say: 'More bars? The cat is closer.' };
    return { ...middle(btn, root), down: t > 3.8, say: 'Most bars? Lift the lid there.' };
  };
}
mountGame({ level: 1, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
