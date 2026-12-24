import { mountGame, fitCanvas } from '../../shared/shell.js';
import { clamp, middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, ROWS, SECONDS, STEPS, TEXT, WHY } from './data.js';
import { judge, makeRound, summary } from './logic.js';
import { draw, icon, layout, paint } from './art.js';

const snd = {
  click: (n) => tone({ f: 420 - n * 26, dur: 0.05, type: 'square', gain: 0.05 }), dig: () => [0, 0.18, 0.36].forEach((w) => noise({ f: 480, to: 200, dur: 0.13, gain: 0.3, wait: w })),
  hit: () => { tone({ f: 196, dur: 0.6, type: 'triangle', gain: 0.25, wait: 0.55 }); tone({ f: 294, dur: 0.7, type: 'triangle', gain: 0.16, wait: 0.62 }); }, deep: () => { noise({ f: 2500, to: 500, dur: 0.5, gain: 0.3, wait: 0.5 }); tone({ f: 120, to: 60, dur: 0.4, type: 'sawtooth', gain: 0.12, wait: 0.5 }); }, short: () => tone({ f: 150, to: 120, dur: 0.3, type: 'triangle', gain: 0.2, wait: 0.55 }),
};
function scene(root) {
  const notes = document.createElement('div'); notes.className = 'notes'; const btn = document.createElement('button'); btn.className = 'dig'; root.append(notes, btn);
  const v = { L: null, bg: null, round: null, guess: 0, dig: 0, out: null, t: 0 }; let size = [0, 0];
  const fit = (w, h) => { size = [w, h]; if (!w) return; v.L = layout(w, h, notes.offsetHeight); v.bg = paint(v.L); }, c = fitCanvas(root, fit); root.prepend(c.canvas); setTimeout(() => fit(...size), 80); document.fonts?.load('20px "Rozha One"').then(() => fit(...size));
  return { v, c, notes, btn, load(round, still) { Object.assign(v, { round, guess: 0, dig: 0, out: null }); notes.innerHTML = round.notes.map((n) => `<div class="note">${icon(n.kind)}<span><b>${n.year}</b> ${TEXT[n.kind](n.n)}</span></div>`).join(''); fit(...size); this.set(1); void still; },
    set(n) { v.guess = clamp(Math.round(n), 1, ROWS); btn.textContent = TEXT.dig(v.guess); }, draw() { if (v.bg && v.round) draw(c.ctx, v); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, n = { hit: 0, deep: 0, short: 0 }, hold = false; const load = () => { S.load(makeRound({ step: o.step, index, seed: o.seed })); S.btn.disabled = false; }; load();
  const cv = S.c.canvas, to = (e) => { const old = v.guess; S.set((S.c.at(e).y - v.L.y0) / v.L.u + 0.15); if (old !== v.guess) snd.click(v.guess); };
  cv.onpointerdown = (e) => { if (v.out) return; hold = true; cv.setPointerCapture(e.pointerId); to(e); }; cv.onpointermove = (e) => { if (hold && !v.out) to(e); }; cv.onpointerup = cv.onpointercancel = () => { hold = false; };
  S.btn.onclick = () => { if (v.out) return; v.out = judge(v.round, v.guess); n[v.out] += 1; S.btn.disabled = true; snd.dig(); snd[v.out](); api.settings.buzz(v.out === 'deep' ? [30, 40, 90] : 20); setTimeout(() => api.say(v.out === 'hit' ? TEXT.hit[index % 3] : TEXT[v.out] || '', 2.2), 550); };
  return {
    start(opts) { o = opts; index = 0; n = { hit: 0, deep: 0, short: 0 }; load(); },
    key(e) { if (v.out) return; if (e.key === 'ArrowDown') S.set(v.guess + 1); if (e.key === 'ArrowUp') S.set(v.guess - 1); if (e.key.startsWith('Arrow')) { e.preventDefault(); snd.click(v.guess); } if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') S.btn.click(); },
    tick(dt) { v.t += dt; if (v.out) { v.dig += dt * (v.dig < 1 ? (api.settings.still ? 9 : 1.8) : 1); if (v.dig > (v.out === 'hit' ? 3 : 3.8)) { index += 1; load(); } } S.draw(); },
    hint() { const f = (performance.now() / 1600) % 1, d = v.round.depth; return { x: v.L.px, y: v.L.y0 + v.L.u * (1 + (d - 1) * f) - 8 }; },
    async end() {
      if (!v.out) { v.out = 'show'; const g = v.guess; S.set(v.round.depth); v.dig = 1; for (let i = 0; i < 26; i++) { v.dig += 0.1; S.draw(); await api.pause(80); } S.set(g); } else await api.pause(700); const r = summary(n);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`Found: ${n.hit}. Broken: ${n.deep}. Not reached: ${n.short}.`, 'A depth is only true together with the ground it was measured from, and the day.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, round = { notes: [{ year: 1970, kind: 'laid', n: 3 }, { year: 1985, kind: 'up', n: 2 }], depth: 5, laid: 3 }; S.btn.tabIndex = -1; let was = 9;
  return (t) => {
    if (t < was) S.load(round); const dt = Math.max(0, Math.min(0.1, t - was)); was = t; if (t < 2.8) S.set(1 + 4 * clamp((t - 0.7) / 1.7)); if (t > 3.4 && !v.out) v.out = 'hit'; if (v.out) v.dig += dt * (v.dig < 1 ? 2 : 1); S.draw();
    return t < 2.7 ? { x: v.L.px, y: v.L.y0 + v.guess * v.L.u - 8, down: t > 0.6, say: 'Laid 3 deep. Then 2 more were put on top.' } : { ...(v.out && t > 4 ? {} : middle(S.btn, root)), down: t > 3.2, say: 'Now it is 5 down from today’s ground.' };
  };
}
mountGame({ level: 1, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
