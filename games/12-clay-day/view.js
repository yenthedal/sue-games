import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, NEAR, SECONDS, STEPS, TEXT, TUNE, WHY } from './data.js';
import { judge, makeField, sees, summary, waves } from './logic.js';
import { draw, layout } from './art.js';

const snd = { high: () => tone({ f: 1250, dur: 0.14, type: 'sine', gain: 0.1 }), low: () => tone({ f: 96, dur: 0.4, type: 'sine', gain: 0.3 }), found: (thin) => { tone({ f: thin ? 1568 : 392, dur: 0.35, type: 'triangle', gain: 0.14 }); tone({ f: thin ? 2093 : 523, dur: 0.4, type: 'triangle', gain: 0.12, wait: 0.09 }); }, missed: () => noise({ f: 300, to: 90, dur: 0.4, gain: 0.2 }), flag: () => { noise({ f: 1500, to: 700, dur: 0.12, gain: 0.2 }); tone({ f: 210, dur: 0.08, type: 'triangle', gain: 0.2, wait: 0.08 }); } };
function scene(root) {
  const v = { L: null, field: [], x: 0.6, wave: 'high', tune: 0, done: {}, found: {}, flags: [], t: 0, dim: false, still: false }, bar = document.createElement('div'); bar.className = 'box'; bar.innerHTML = ['high', 'low', 'flag'].map((k) => `<button class="${k}" data-k="${k}">${TEXT[k][0]}<small>${TEXT[k][1]}</small></button>`).join(''); root.append(bar);
  let size = [0, 0]; const fit = (w, h) => { size = [w, h]; if (w) v.L = layout(w, h, bar.offsetHeight); }, c = fitCanvas(root, fit); root.prepend(c.canvas); setTimeout(() => fit(...size), 80); document.fonts?.load('20px Teko'); const btn = (k) => bar.querySelector(`[data-k=${k}]`), press = () => ['high', 'low'].forEach((k) => btn(k).setAttribute('aria-pressed', v.wave === k));
  return { v, bar, btn, load(field, step) { Object.assign(v, { field, x: 0.6, wave: 'high', tune: 0, done: {}, found: {}, flags: [], dim: STEPS[step].dim }); btn('flag').hidden = !STEPS[step].soils.includes('clay'); press(); }, tune(k) { if (v.wave === k) return false; v.wave = k; v.tune = TUNE; press(); return true; },
    move(dt, speed) { v.t += dt; v.tune = Math.max(0, v.tune - dt); v.x += dt * speed; const q = v.field.find((p) => !v.done[p.i] && Math.abs(p.x - v.x) < NEAR); if (q && v.tune <= 0 && sees(v.wave, q) === 'yes') { v.done[q.i] = 'found'; v.found[q.i] = v.t; return { q, out: 'found' }; } const past = v.field.find((p) => !v.done[p.i] && v.x - p.x > NEAR); if (past) { v.done[past.i] = judge(past, false, v.flags.some((f) => f.i === past.i)); return { q: past, out: v.done[past.i] }; } return null; }, draw() { if (v.L && v.field.length) draw(c.ctx, v); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, items = []; const load = () => { S.load(makeField({ step: o.step, seed: o.seed }), o.step); items = []; }; load();
  const next = () => v.field.find((q) => !v.done[q.i]);
  function go(k) { if (k !== 'flag') { if (S.tune(k)) { snd[k](); api.settings.buzz(12); } return; } if (S.btn('flag').hidden) return; const q = next(); if (!q || v.flags.some((f) => f.i === q.i) || q.x - v.x > 1.6) { api.say('Set the flag closer to the dashed shape.', 1.4); return; } v.flags.push({ x: q.x + 0.55, i: q.i }); snd.flag(); api.settings.buzz(20); }
  S.bar.onclick = (e) => { const b = e.target.closest('button'); if (b) go(b.dataset.k); };
  return {
    start(opts) { o = opts; load(); },
    key(e) { const k = { h: 'high', l: 'low', f: 'flag', ArrowUp: 'high', ArrowDown: 'low' }[e.key.length === 1 ? e.key.toLowerCase() : e.key]; if (k) { go(k); e.preventDefault(); } },
    tick(dt) {
      v.still = api.settings.still; const r = S.move(dt, STEPS[o.step].speed);
      if (r) { const lost = !waves(r.q).length; items.push({ out: r.out, lost }); if (r.out === 'found') { snd.found(r.q.kind === 'thin'); v.flags = v.flags.filter((f) => f.i !== r.q.i); } else if (r.out === 'missed') { snd.missed(); api.settings.buzz(60); api.say(lost ? TEXT.clay : waves(r.q)[0] === 'high' ? TEXT.blurry : TEXT.shallow, 2); } else api.say(r.out === 'flagged' ? TEXT.flagged : TEXT.early, 1.8); }
      S.draw();
    },
    hint() { const q = next(); if (!q) return null; const w = waves(q); return w.includes(v.wave) ? null : middle(S.btn(w[0] || 'flag'), root); },
    async end() {
      await api.pause(700); const r = summary(items);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || !items.length ? LATER.good : LATER.bad, facts: [`Found: ${r.found}. Honestly flagged: ${r.flagged}. Missed: ${r.missed}. Flagged too early: ${r.early}.`, 'An empty picture has two meanings: nothing is there, or the waves did not get there. A flag keeps them apart.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, field = [{ i: 0, x: 3, soil: 'sand', kind: 'thin', depth: 0.8 }, { i: 1, x: 5.6, soil: 'sand', kind: 'big', depth: 2.1 }, { i: 2, x: 9, soil: 'loam', kind: 'thin', depth: 0.7 }, { i: 3, x: 12, soil: 'loam', kind: 'big', depth: 1.6 }]; for (const b of S.bar.children) b.tabIndex = -1; let was = 9;
  return (t) => { if (t < was) { S.load(field, 0); v.x = 1.4; was = t; } const dt = t - was; was = t; if (t > 2.4 && v.wave === 'high') S.tune('low'); S.move(dt, 1.1); S.draw(); return { ...middle(S.btn(t < 1.4 ? 'high' : 'low'), root), down: (t > 0.4 && t < 0.8) || (t > 2.3 && t < 2.8), say: t < 1.9 ? 'High waves find thin things near the top.' : 'Deep and big ahead? Switch to low waves.' }; };
}
mountGame({ level: 2, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
