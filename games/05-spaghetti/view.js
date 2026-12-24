import { mountGame, fitCanvas } from '../../shared/shell.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, SECONDS, STEPS, TEXT, TUG_COST, WHY, WRONG_COST } from './data.js';
import { makePlate, rightPot, serve, summary } from './logic.js';
import { draw, layout, paintPlate, size } from './art.js';

const snd = {
  slurp: () => { tone({ f: 260, to: 1300, dur: 0.55, type: 'sine', gain: 0.14 }); noise({ f: 900, to: 3200, dur: 0.5, gain: 0.1 }); }, yum: () => [660, 880].forEach((f, i) => tone({ f, dur: 0.18, type: 'square', gain: 0.04, wait: 0.75 + i * 0.12 })),
  oops: () => tone({ f: 330, to: 140, dur: 0.5, type: 'square', gain: 0.05, wait: 0.7 }), twang: () => [180, 200, 170].forEach((f, i) => tone({ f, to: f * 1.4, dur: 0.16, type: 'triangle', gain: 0.18, wait: i * 0.14 })),
};
function scene(root) {
  const v = { L: null, bg: null, plate: null, tug: null, flow: null, t: 0, fed: -1, reveal: false, still: false };
  const c = fitCanvas(root, (w, h) => { v.L = layout(w, h); v.bg = paintPlate(v.L); }); document.fonts?.load('20px Shrikhand');
  return { v, c, load(plate) { Object.assign(v, { plate, tug: null, flow: null, fed: -1, reveal: false }); }, step(dt) { v.t += dt; if (v.tug) { v.tug.t -= dt; if (v.tug.t <= 0) v.tug = null; } if (v.flow) v.flow.t += dt; }, draw() { if (v.bg && v.plate) draw(c.ctx, v); } };
}
function create(root, api) {
  const S = scene(root), v = S.v, btn = document.createElement('button'); btn.className = 'tug'; btn.textContent = TEXT.tug; root.append(btn);
  let o = { step: 0, seed: 1 }, index = 0, n = { fed: 0, wrong: 0, tugs: 0 }, busy = 0, after = null, sel = -1;
  const load = () => { S.load(makePlate({ step: o.step, index, seed: o.seed })); btn.disabled = false; sel = -1; }; load();
  const askLine = () => api.setGoal(TEXT.ask(v.plate.homes[v.plate.ask]));
  function open(pot) {
    if (busy > 0) return; const r = serve(v.plate, pot); v.flow = { pot, t: 0 }; busy = 1.5; btn.disabled = true; snd.slurp(); api.settings.buzz(15);
    if (r.ok) { snd.yum(); n.fed += 1; setTimeout(() => { v.fed = v.plate.ask; }, 750); api.say(TEXT.hit[n.fed % 3], 1.5); after = () => { index += 1; load(); askLine(); }; }
    else { snd.oops(); n.wrong += 1; api.say(r.bitten ? TEXT.bitten : TEXT.miss(r.home), 1.9); setTimeout(() => api.lose(WRONG_COST), 700); after = () => { v.flow = null; btn.disabled = false; }; }
  }
  btn.onclick = () => { if (busy > 0 || v.tug) return; n.tugs += 1; api.lose(TUG_COST); snd.twang(); api.settings.buzz([20, 40, 20]); v.tug = { pot: rightPot(v.plate), t: 1.8 }; };
  S.c.canvas.onpointerdown = (e) => { const p = S.c.at(e), L = v.L, k = Math.floor(((p.x - L.x0) / L.pw) * v.plate.n); if (k < 0 || k >= v.plate.n) return; if (p.y < L.y0 + size(L, v.plate.n) * 1.1) open(k); else if (p.y > L.y1 - 6) api.say('Tap a pot, at the top.', 1.4); };
  return {
    start(opts) { o = opts; index = 0; n = { fed: 0, wrong: 0, tugs: 0 }; busy = 0; after = null; load(); askLine(); },
    key(e) { const d = Number(e.key); if (d >= 1 && d <= v.plate.n) open(d - 1); if (e.key.toLowerCase() === 't') btn.click(); },
    tick(dt) { v.still = api.settings.still; if (busy > 0) { busy -= dt; if (busy <= 0) { after?.(); after = null; } } S.step(dt); S.draw(); },
    hint() { const L = v.L, s = v.plate.strands[rightPot(v.plate)], f = 1 - ((performance.now() / 2600) % 1), q = s.line[Math.floor(f * (s.line.length - 1))]; return { x: L.X(q.x), y: L.Y(q.y) }; },
    async end() {
      btn.hidden = true; if (!v.flow) { v.reveal = true; v.tug = { pot: rightPot(v.plate), t: 2.2 }; api.say('It was this strand.', 2); await api.pause(2300); } else await api.pause(900); btn.hidden = false; const r = summary(n);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`Houses fed: ${n.fed}. Wrong pots: ${n.wrong}. Tugs: ${n.tugs}.`, 'Under a road, cables and pipes cross like this. Crews trace each one from end to end before they switch it off or cut it.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, base = makePlate({ step: 0, seed: 4 }); S.load(base); const i = rightPot(base), s = base.strands[i]; let was = 9;
  return (t) => {
    if (t < was) S.load(base); const dt = Math.max(0, Math.min(0.1, t - was)); was = t; const L = v.L, f = Math.min(1, Math.max(0, (t - 0.6) / 2.3)), q = s.line[Math.floor((1 - f) * (s.line.length - 1))];
    if (t > 3.5 && !v.flow) v.flow = { pot: i, t: 0 }; if (t > 4.3) v.fed = base.ask; S.step(dt); S.draw();
    return { x: L.X(q.x), y: L.Y(q.y) - (f === 1 ? 14 : 0), down: t < 3 || t > 3.4, say: t < 3 ? 'Follow the strand up from the hungry house.' : 'Tap the pot at its other end.' };
  };
}
mountGame({ level: 1, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
