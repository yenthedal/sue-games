import { mountGame, fitCanvas } from '../../shared/shell.js';
import { clamp, panes, plural } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { CLAY, LATER, LEVELS, NEWS, SECONDS, STEPS, TEXT } from './data.js';
import { canGive, give, hear, judge, left, newGame, ready, summary } from './logic.js';
import { draw } from './art.js';

const snd = { pen: () => noise({ f: 2600, to: 3300, q: 1.4, dur: 0.09, gain: 0.1 }), fit: () => [523, 659].forEach((f, i) => tone({ f, dur: 0.2, type: 'sine', gain: 0.13, wait: i * 0.09 })), over: () => tone({ f: 440, dur: 0.2, type: 'sine', gain: 0.1 }), short: () => { noise({ f: 700, to: 180, q: 0.7, dur: 0.35, gain: 0.28 }); tone({ f: 130, dur: 0.3, type: 'triangle', gain: 0.2 }); } };
const SHOW = 1.5;
function scene(root, on) {
  const B = panes(root, on), v = { g: newGame(0, 1), at: 0, build: false, built: 0, lift: false, t: 0, still: false }, c = fitCanvas(B.pic);
  return { ...B, v, c, draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); }, spot(i) { const b = root.getBoundingClientRect(), a = c.canvas.getBoundingClientRect(); return { x: a.left - b.left + c.size.w * (i + 0.5) / v.g.jobs.length, y: a.top - b.top + c.size.h * 0.3 }; },
    show(note = '') { const g = v.g, i = v.at, j = g.jobs[i];
      if (v.build) { const k = Math.min(g.jobs.length, Math.floor(v.built)) - 1; B.side.innerHTML = k < 0 ? '' : `<h2>${g.jobs[k].name}</h2><p role="status"><b>${TEXT[judge(g, k)]}</b>${g.jobs[k].clay ? 'Locators see little in wet clay. Only a hole could tell.' : g.jobs[k].why}</p>`; return; }
      B.side.innerHTML = `<div class="row"><h2>${j.name}</h2><b>${TEXT.coins(left(g))}</b></div>${note ? `<p class="news" role="status">${note}</p>` : `<p>${j.grown ? 'Now it digs deep, at a fixed place.' : j.text}${j.clay ? ` <b>${CLAY}</b>` : ''}</p>`}<div class="lev">${LEVELS.map((l, k) => `<button data-k="l${k}" aria-pressed="${g.given[i] === k}" ${canGive(g, i, k) ? '' : 'disabled'}>${l.name}<small>${l.small}: ${plural(l.cost, 'coin')}</small></button>`).join('')}</div>${ready(g) ? `<button class="go" data-k="go">${TEXT.go}</button>` : ''}`; } };
}
function create(root, api) {
  let over = false, seen = 0, o = { step: 0, seed: 1 }; const S = scene(root, use), v = S.v; S.show();
  const go = (i) => { v.at = clamp(i, 0, v.g.jobs.length - 1); S.show(); };
  function use(k) {
    if (over || v.build) return; if (k[0] === 'l') { const g = give(v.g, v.at, Number(k[1])); if (g === v.g) return; v.g = g; snd.pen(); const n = g.given.findIndex((l) => l < 0); if (n >= 0) v.at = n; S.show(); }
    if (k === 'go' && ready(v.g)) { const h = hear(v.g); if (h !== v.g) { v.g = h; v.at = h.later; api.settings.buzz(40); tone({ f: 660, dur: 0.25, type: 'triangle', gain: 0.16 }); S.show(`<b>${TEXT.news}</b>${NEWS[h.jobs[h.later].id]}.`); return; } v.build = true; v.built = 0; seen = 0; api.hold(true); S.show(); }
  }
  S.c.canvas.style.cursor = 'pointer'; S.c.canvas.addEventListener('pointerdown', (e) => { if (over || v.build) return; go(Math.floor(S.c.at(e).x / S.c.size.w * v.g.jobs.length)); });
  return {
    start({ step, seed, team }) { o = { step, seed }; over = false; Object.assign(v, { g: newGame(step, seed), at: 0, build: false, built: 0, lift: false }); S.show(); if (team) api.say(TEXT.team, 4); },
    key(e) { const n = Number(e.key) - 1; if (n >= 0 && n < 4) use(`l${n}`); if (e.key === 'ArrowRight') go(v.at + 1); if (e.key === 'ArrowLeft') go(v.at - 1); if (e.key === 'b' || e.key === 'B') use('go'); },
    tick(dt) { v.still = api.settings.still; if (v.build && !over) { v.built = Math.min(v.g.jobs.length, v.built + dt / SHOW); if (Math.floor(v.built) > seen) { snd[judge(v.g, seen)](); if (judge(v.g, seen) === 'short') api.settings.buzz([60, 40, 60]); seen++; S.show(); if (seen === v.g.jobs.length) { over = true; setTimeout(() => { api.hold(false); api.finish(); }, 1100); } } } S.draw(dt); },
    hint() { return S.point(ready(v.g) ? 'go' : `l${v.g.jobs[v.at].need}`); },
    async end() {
      over = true; const g = hear(v.g); v.g = { ...g, given: g.given.map((l) => Math.max(0, l)) }; if (!v.build) { v.build = true; v.built = v.g.jobs.length; S.show(); } S.side.innerHTML = `<h2>${TEXT.lift}</h2>`; v.lift = true; noise({ f: 300, to: 900, q: 0.8, dur: 0.5, gain: 0.14 }); await api.pause(2200);
      const r = summary(v.g); return { headline: r.headline, why: r.why, meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`Just enough: ${5 - r.short - r.over} of 5. Too little: ${r.short}. More than needed: ${r.over}.`, ...v.g.jobs.filter((_, i) => judge(v.g, i) === 'short').slice(0, 2).map((j) => `${j.name}: ${j.why}`)] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, plan = [[0.8, 0], [1.6, 1], [2.4, 2], [3.2, 3], [4, 4]]; let was = 9, at = 0;
  return (t) => { const dt = Math.max(0, t - was); if (t < was) { v.g = newGame(0, 2); v.at = 0; at = 0; S.show(); } was = t; while (at < 5 && t > plan[at][0]) { v.at = at; v.g = give(v.g, at, v.g.jobs[at].need); at++; v.at = Math.min(4, at); S.show(); } S.draw(dt || 0.016); return { ...S.point(at < 5 ? `l${v.g.jobs[v.at].need}` : 'go'), down: at < 5 && t > plan[at][0] - 0.2, say: t < 2.6 ? 'Read the job. How much must you know?' : 'Deep and fixed: look harder. No digging: a little is enough.' }; };
}
mountGame({ level: 6, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
