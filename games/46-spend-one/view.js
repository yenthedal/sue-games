import { mountGame, fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { LATER, PARTS, PURSE, SECONDS, STEPS, TEXT } from './data.js';
import { build, coins, finishAll, found, look, newGame, next, road, summary } from './logic.js';
import { draw, layout } from './art.js';

const snd = { coin: () => tone({ f: 2093, dur: 0.09, type: 'sine', gain: 0.1 }), found: () => [784, 988].forEach((f, i) => tone({ f, dur: 0.14, type: 'triangle', gain: 0.13, wait: 0.08 + i * 0.08 })), print: () => noise({ f: 420, to: 260, q: 0.8, dur: 0.1, gain: 0.2 }), hit: () => { noise({ f: 900, to: 150, q: 0.6, dur: 0.4, gain: 0.32 }); tone({ f: 110, dur: 0.25, type: 'triangle', gain: 0.22 }); }, end: () => [523, 659, 784].forEach((f, i) => tone({ f, dur: 0.3, type: 'sine', gain: 0.1, wait: i * 0.1 })) };
function scene(root, on) {
  const B = panes(root, on), v = { g: newGame(0, 1), dig: 0, over: false, t: 0, still: false, chart: 0, run: false }, c = fitCanvas(B.pic);
  const purse = (n) => `<div class="purse" role="img" aria-label="${n} coins">${Array.from({ length: PURSE }, (_, i) => `<i class="${i < n ? '' : 'gone'}"></i>`).join('')}<b>${TEXT.left(n)}</b></div>`;
  return { ...B, v, c, draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); }, part(i) { const a = c.canvas.getBoundingClientRect(), b = root.getBoundingClientRect(), L = layout(c.size.w, c.size.h); return { x: a.left - b.left + L.pad + L.cw * (i + 0.5), y: a.top - b.top + L.y + L.rh * 0.6 }; },
    show() { const g = v.g, d = road(g), b = g.bills[g.at], hit = STEPS[g.step].hit; if (v.over && b) { B.side.innerHTML = `<h2>${d.name}</h2><div class="bill"><span>${TEXT.looks}</span><b>−${b.looks}</b><span>${TEXT.hits}: ${b.hits}</span><b>−${b.hits * hit}</b><span class="sum">${TEXT.kept}</span><b class="sum">${b.kept}</b></div><p role="status">${b.missed ? TEXT.missed : b.looks ? TEXT.saved(b.saved) : TEXT.nolook}</p><button data-k="next">${g.at === 3 ? TEXT.end : TEXT.next}</button>`; return; }
      B.side.innerHTML = `<h2>${TEXT.road(g.at + 1)}: ${d.name}</h2>${purse(coins(g))}<p>${d.text} ${TEXT.hit(hit)}</p>${v.run ? '' : `<button data-k="build">${TEXT.build}</button>`}`; } };
}
function create(root, api) {
  let over = false, seen = 0, dead = false; const S = scene(root, use), v = S.v; S.show();
  const tap = (i) => { if (dead || v.run || v.over) return; const g = look(v.g, i); if (g === v.g) return; v.g = g; snd.coin(); if (found(road(g).parts[i])) snd.found(); S.show(); };
  function use(k) {
    if (dead) return; if (k === 'build' && !v.run && !v.over) { v.g = build(v.g); v.run = true; v.dig = 0; seen = 0; api.hold(true); S.show(); }
    if (k === 'next' && v.over) { api.hold(false); if (v.g.at === 3) { dead = true; api.finish(); return; } v.g = next(v.g); Object.assign(v, { over: false, run: false, dig: 0 }); S.show(); }
  }
  const cv = S.c.canvas; cv.style.cursor = 'pointer'; cv.addEventListener('pointerdown', (e) => { const p = S.c.at(e), L = layout(S.c.size.w, S.c.size.h); if (p.y > L.y - 12 && p.y < L.y + L.rh + 12) tap(Math.floor((p.x - L.pad) / L.cw)); });
  return {
    start({ step, seed }) { over = false; dead = false; Object.assign(v, { g: newGame(step, seed), dig: 0, over: false, run: false, chart: 0 }); S.show(); },
    key(e) { const n = Number(e.key) - 1; if (n >= 0 && n < PARTS) tap(n); if (e.key === 'b' || e.key === 'B') use('build'); if (e.key === 'n' || e.key === 'N') use('next'); },
    tick(dt) { v.still = api.settings.still; if (v.run && !v.over && !over) { v.dig = Math.min(PARTS, v.dig + dt * 3.2); const now = Math.floor(v.dig + 0.5); while (seen < Math.min(PARTS, now)) { const p = road(v.g).parts[seen++]; if (p.line && !found(p)) { snd.hit(); api.settings.buzz([70, 40, 70]); } else snd.print(); } if (v.dig >= PARTS) { v.over = true; v.run = false; S.show(); } } S.draw(dt); },
    hint() { if (v.over) return S.point('next'); const i = road(v.g).parts.findIndex((p) => p.sign !== 'none' && !p.looked); return i >= 0 ? S.part(i) : S.point('build'); },
    async end() {
      over = true; dead = true; v.g = finishAll(v.g); S.side.innerHTML = `<p>${TEXT.chart}</p>`; snd.end(); for (let i = 1; i <= 24; i++) { v.chart = i / 24; await api.pause(v.still ? 1 : 35); } await api.pause(2600); const r = summary(v.g);
      return { headline: r.headline, why: r.why, meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`You looked ${r.looks} times. ${r.looks ? `Each coin saved about ${r.each} coins in this game.` : 'So no line was found in time.'}`, `Lines hit: ${r.hits}. Coins kept: ${Math.max(0, r.kept)} of 48.`] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v; let was = 9, at = 0, marks = [];
  return (t) => { const dt = Math.max(0, t - was); if (t < was) { v.g = next(build(newGame(0, 6))); marks = road(v.g).parts.map((p, i) => (p.sign !== 'none' ? i : -1)).filter((i) => i >= 0).slice(0, 4); at = 0; Object.assign(v, { dig: 0, over: false, run: false }); S.show(); } was = t; while (at < marks.length && t > 0.8 + at * 0.7) { v.g = look(v.g, marks[at++]); S.show(); } if (t > 3.7) v.dig = Math.min(PARTS, (t - 3.7) * 7); S.draw(dt || 0.016); return { ...(at < marks.length ? S.part(marks[at]) : S.point('build')), down: at < marks.length ? t > 0.6 + at * 0.7 : t > 3.5 && t < 3.9, say: at < marks.length ? 'One coin, one look. Where is there a reason?' : 'Then build, and see what you missed.' }; };
}
mountGame({ level: 6, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
