import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { CREWS, LATER, PHONE, SECONDS, STEPS, TEXT, WHY } from './data.js';
import { begin, fewest, makeYear, openRoad, over, patience, step, summary, waiting } from './logic.js';
import { draw, layout, paintGround, spot } from './art.js';

const snd = {
  horn: (i) => { const f = [330, 392, 440, 523][i]; [0, 0.13, 0.26].forEach((w, k) => tone({ f: f * (k === 1 ? 1.25 : 1), dur: 0.11, type: 'sawtooth', gain: 0.05, wait: w })); }, drill: () => { for (let i = 0; i < 9; i++) noise({ f: 500, to: 300, dur: 0.04, gain: 0.28, wait: i * 0.06 }); },
  roll: () => noise({ f: 260, to: 120, dur: 0.7, gain: 0.2 }), sad: () => { tone({ f: 220, to: 150, dur: 0.5, type: 'sawtooth', gain: 0.06 }); }, ring: () => [0, 0.12].forEach((w) => tone({ f: 900, dur: 0.09, type: 'square', gain: 0.03, wait: w })), good: () => [523, 659, 784].forEach((f, i) => tone({ f, dur: 0.16, type: 'sawtooth', gain: 0.04, wait: i * 0.1 })),
};
const ORDER = CREWS.map((c) => c.id);
function scene(root) {
  const cards = document.createElement('div'); cards.className = 'crews';
  cards.innerHTML = CREWS.map((c) => `<button class="crew" data-c="${c.id}"><b>${c.name}</b><span></span><i></i></button>`).join('');
  const btn = document.createElement('button'); btn.className = 'open'; btn.textContent = TEXT.open; const year = document.createElement('div'); year.className = 'year'; root.append(cards, btn, year);
  const v = { L: null, bg: null, state: { t: 0, crews: [] }, patches: 0, hole: 0, cars: [0, 1, 2, 3].map((i) => ({ x: i * 0.27, lane: i % 2, k: i % 3 })), order: ORDER, lift: 0, t: 0, still: false };
  const fit = (w, h) => { v.L = layout(w, h, cards.offsetHeight + 8, btn.offsetHeight + 66); v.bg = paintGround(v.L); }, c = fitCanvas(root, fit); root.prepend(c.canvas); setTimeout(() => fit(c.size.w, c.size.h), 60);
  let last = '';
  return { v, c, cards, btn, year,
    move(dt) { v.t += dt; for (const q of v.cars) { if (v.state.open > 0) { q.bump = 0; const p = spot(v.L, v.patches); if (q.lane === v.patches % 2 && Math.abs(q.x * v.L.w - p.x) < Math.min(v.L.cw * 0.19, 210) * 0.66 + 40) q.x += (q.lane ? -1 : 1) * dt * 1.2; continue; } q.x += (q.lane ? -1 : 1) * dt * 0.22 / (1 + v.patches * 0.09); if (q.x > 1.15) q.x = -0.15; if (q.x < -0.15) q.x = 1.15; q.bump = v.patches ? Math.sin(v.t * 18 + q.k) * Math.min(4, v.patches * 0.6) : 0; } v.hole = v.state.open > 0 ? v.hole + dt : 0; },
    draw(hidden, calling, n) {
      if (!v.bg) return; draw(c.ctx, v); const s = v.state;
      const list = s.crews.map((q) => ({ id: q.id, s: q.state, p: q.state === 'here' ? Math.round(patience(q, s.t) * 100) : 0, say: q.state === 'here' ? 'waiting' : q.state === 'done' ? 'done' : q.state === 'alone' ? 'dug alone' : calling === q.id ? 'calling…' : hidden && !q.known ? 'phone?' : `in ${Math.max(1, Math.ceil(q.at - s.t))} s` })), key = JSON.stringify(list) + n;
      if (key === last) return; last = key; for (const q of list) { const e = cards.querySelector(`[data-c=${q.id}]`); e.dataset.s = q.s; e.style.setProperty('--p', `${q.p}%`); e.children[1].textContent = q.say; } year.textContent = n;
    } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, years = [], rest = 0, call = null, counted = false;
  const load = () => { v.state = begin(makeYear({ step: o.step, index, seed: o.seed })); counted = false; call = null; }; load();
  const count = () => { if (counted) return; counted = true; if (v.state.openings) years.push({ openings: v.state.openings, alone: v.state.alone, best: fewest(v.state.crews) }); };
  S.btn.onclick = () => { if (rest > 0 || v.state.open > 0) return; if (!waiting(v.state).length) { api.say(TEXT.nobody, 1.2); return; } v.state = openRoad(v.state); snd.drill(); api.settings.buzz([15, 30, 15, 30, 15]); api.say(TEXT.opened, 2); };
  S.cards.onclick = (e) => { const b = e.target.closest('.crew'); if (!b || !STEPS[o.step].hidden || call) return; const q = v.state.crews.find((x) => x.id === b.dataset.c); if (q.state === 'away' && !q.known) { call = { id: q.id, t: PHONE }; snd.ring(); } };
  return {
    start(opts) { o = opts; index = 0; years = []; rest = 0; v.patches = 0; v.lift = 0; load(); },
    key(e) { if (e.key === ' ' && document.activeElement?.tagName !== 'BUTTON') S.btn.click(); const d = Number(e.key); if (d >= 1 && d <= 4) S.cards.children[d - 1].click(); },
    tick(dt) {
      v.still = api.settings.still;
      if (call) { call.t -= dt; if (call.t <= 0) { const id = call.id; v.state = { ...v.state, crews: v.state.crews.map((q) => (q.id === id ? { ...q, known: true } : q)) }; call = null; } }
      if (rest > 0) { rest -= dt; if (rest <= 0) { index += 1; load(); } }
      else {
        const r = step(v.state, dt); v.state = r.state;
        for (const e of r.events) { if (e.type === 'come' || e.type === 'join') snd.horn(ORDER.indexOf(e.crew.id)); if (e.type === 'closed') { v.patches += 1; snd.roll(); v.state.crews.forEach((q) => { if (q.state === 'done' && !q.gone) q.gone = v.t; }); } if (e.type === 'alone') { v.patches += 1; snd.sad(); api.say(TEXT.alone(e.crew.name), 2); v.state.crews.find((q) => q.id === e.crew.id).gone = v.t; } }
        if (over(v.state)) { count(); rest = 1.8; const y = years.at(-1); if (y.openings === y.best) { snd.good(); api.say(y.best === 1 ? TEXT.clean : 'Two openings. It could not be done with fewer.', 1.7); } else api.say(`${TEXT.holes(y.openings)} this year. ${y.best} would have been enough.`, 1.7); }
      }
      S.btn.disabled = v.state.open > 0 || rest > 0; S.move(dt); S.draw(STEPS[o.step].hidden, call?.id, `${TEXT.year(index + 1)} · ${TEXT.holes(v.patches + (v.state.open > 0 ? 1 : 0))}`);
    },
    hint() { return waiting(v.state).length >= 3 ? middle(S.btn, root) : null; },
    async end() {
      count(); api.say('Lift the road!', 2.6); for (let i = 1; i <= 10; i++) { v.lift = i / 10; S.draw(false, null, TEXT.holes(v.patches)); await api.pause(50); } await api.pause(1900); const r = summary(years);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`${years.length} ${years.length === 1 ? 'year' : 'years'} on the same street. ${r.best} ${r.best === 1 ? 'opening' : 'openings'} would have been enough.`, 'The four lines lie side by side. One plan, shared early, lets the crews share one hole.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v; S.btn.tabIndex = -1; let was = 9; const crews = [['water', 0.3], ['gas', 1.1], ['net', 1.9], ['power', 2.5]].map(([id, at]) => ({ ...CREWS.find((c) => c.id === id), at, leave: 7 }));
  return (t) => {
    if (t < was) { v.state = begin(crews); v.patches = 0; was = t; } const dt = Math.min(0.1, t - was); was = t; if (t > 3.5 && waiting(v.state).length === 4) v.state = openRoad(v.state);
    v.state = step(v.state, dt).state; S.move(dt); S.draw(false, null, TEXT.holes(v.state.openings));
    return { ...(t > 1.6 ? middle(S.btn, root) : {}), down: t > 3.4 && t < 4.2, say: t < 2.8 ? 'Crews arrive one by one. Hold them.' : 'Open once, when all are here.' };
  };
}
mountGame({ level: 1, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
