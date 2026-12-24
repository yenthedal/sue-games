import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, PLACES, SECONDS, STEPS, TEXT, WHY } from './data.js';
import { hits, makeStreet, quality, risk, summary } from './logic.js';
import { draw, layout } from './art.js';

const sq = (f, dur, wait = 0, gain = 0.045, to = f) => tone({ f, to, dur, type: 'square', gain, wait });
const snd = { scan: () => sq(500, 0.4, 0, 0.03, 1500), found: () => { sq(988, 0.07, 0.42); sq(1319, 0.14, 0.5); }, clear: () => sq(440, 0.12, 0.42), no: () => sq(160, 0.2), step: () => sq(110, 0.04, 0, 0.03), boom: () => { noise({ f: 900, to: 90, dur: 0.6, gain: 0.35 }); sq(300, 0.5, 0, 0.05, 60); }, win: () => [659, 784, 988, 1319].forEach((f, i) => sq(f, 0.1, i * 0.09)) };
function scene(root) {
  const v = { L: null, street: null, checked: [], ping: null, digger: -1, boom: {}, t: 0, pick: -1, show: false, still: false }, bar = document.createElement('div'); bar.className = 'bar'; bar.innerHTML = `<div class="cells" role="img"></div><button class="send">${TEXT.send}</button>`; root.append(bar);
  const cells = bar.firstChild, btn = bar.lastChild, buf = document.createElement('canvas'); let size = [0, 0]; const fit = (w, h) => { size = [w, h]; if (w && v.street) v.L = layout(w, h, bar.offsetHeight, v.street.length); }, c = fitCanvas(root, fit); root.prepend(c.canvas); setTimeout(() => fit(...size), 80);
  return { v, c, btn, load(street) { Object.assign(v, { street, checked: [], ping: null, digger: -1, boom: {}, pick: -1, show: false }); fit(...size); }, power(left, all) { cells.innerHTML = Array.from({ length: all }, (_, i) => `<i class="${i < left ? 'on' : ''}"></i>`).join(''); cells.setAttribute('aria-label', `${left} of ${all} bars left`); }, draw(dt) { v.t += dt; if (v.ping) v.ping.t += dt; if (v.L) draw(c.ctx, v, buf); } };
}
function create(root, api) {
  const S = scene(root), v = S.v; let o = { step: 0, seed: 1 }, index = 0, streets = [], bars = 4, bad = [], stop = 0, rest = 0, kb = false;
  const load = () => { S.load(makeStreet({ step: o.step, index, seed: o.seed })); bars = STEPS[o.step].bars; S.power(bars, bars); S.btn.disabled = false; rest = 0; stop = 0; }; load();
  function check(i) { if (i < 0 || v.digger >= 0 || v.checked.includes(i)) return; const q = v.street[i]; if (q.cost > bars) { snd.no(); api.say(bars ? TEXT.low : TEXT.empty, 1.6); return; } bars -= q.cost; S.power(bars, STEPS[o.step].bars); v.checked = [...v.checked, i]; v.ping = { i, t: 0 }; snd.scan(); (q.line ? snd.found : snd.clear)(); api.settings.buzz(q.line ? [15, 30, 15] : 15); }
  S.c.canvas.onpointerdown = (e) => { v.pick = -1; check(v.L.at(S.c.at(e))); };
  S.btn.onclick = () => { if (v.digger >= 0) return; S.btn.disabled = true; v.digger = 0; bad = hits(v.street, v.checked); const pickd = v.checked.map((i) => v.street[i]), avg = (f) => pickd.reduce((a, q) => a + f(q), 0) / Math.max(1, pickd.length); streets.push({ quality: quality(v.street, v.checked, STEPS[o.step].bars), hits: bad.length, harm: bad.reduce((a, q) => a + PLACES[q.place].harm, 0), signs: avg((q) => q.signs), place: avg((q) => PLACES[q.place].harm) }); };
  return {
    start(opts) { o = opts; index = 0; streets = []; load(); },
    key(e) { const n = v.street.length, d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { v.pick = v.pick < 0 ? 0 : (v.pick + d + n) % n; e.preventDefault(); } if ((e.key === 'Enter' || e.key === ' ') && v.pick >= 0 && document.activeElement?.tagName !== 'BUTTON') check(v.pick); void kb; },
    tick(dt) {
      v.still = api.settings.still;
      if (v.digger >= 0) {
        if (stop > 0) stop -= dt; else if (v.digger < v.street.length) { const was = Math.floor(v.digger + 0.5); v.digger += dt * 3.4; const now = Math.floor(v.digger + 0.5); if (now !== was && now - 1 < v.street.length) { snd.step(); const q = bad.find((x) => x.i === now - 1); if (q) { v.boom[q.i] = v.t; snd.boom(); api.settings.buzz([60, 30, 60]); api.say(TEXT.hit(q.place), 1.4); stop = 0.75; } } } else { v.digger = v.street.length - 0.001; if (!rest) { rest = 1.1; if (!bad.length) { snd.win(); api.say(TEXT.safe, 1.2); } } }
        if (rest > 0) { rest -= dt; if (rest <= 0) { index += 1; load(); } }
      }
      S.draw(dt);
    },
    hint() { return v.L.mid([...v.street].sort((a, b) => risk(b) - risk(a))[0].i); },
    async end() {
      if (v.digger < 0) { v.show = true; api.say('Lift the road! These lines were here.', 2.4); } S.draw(0); await api.pause(2300); const r = summary(streets);
      return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || !streets.length ? LATER.good : LATER.bad, facts: [`Streets finished: ${streets.length}. Lines broken: ${r.broken}.`, '“Well spent” compares your choice with the best possible one. Luck does not count, so a line can still break after a wise choice.'] };
    },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, street = [[3, 'hospital'], [0, 'school'], [3, 'field'], [2, 'school'], [1, 'homes'], [0, 'field'], [2, 'homes'], [0, 'homes']].map(([signs, place], i) => ({ i, signs, place, wet: false, cost: 1, line: i === 0 || i === 3 })); S.btn.tabIndex = -1; let was = 9;
  return (t) => {
    if (t < was) { S.load(street); S.power(4, 4); was = t; } const dt = t - was; was = t; if (t > 1.3 && !v.checked.length) { v.checked = [0]; v.ping = { i: 0, t: 0 }; S.power(3, 4); } if (t > 3 && v.checked.length === 1) { v.checked = [0, 3]; v.ping = { i: 3, t: 0 }; S.power(2, 4); } S.draw(dt);
    const p = t < 4 ? v.L.mid(t < 2 ? 0 : 3) : middle(S.btn, root); return { ...p, down: (t > 1.1 && t < 1.7) || (t > 2.8 && t < 3.3) || t > 4.4, say: t < 2.3 ? 'Signs on the road mean: something is likely below.' : t < 4 ? 'A school or hospital means: a break hurts more.' : 'Bars used? Send the crew.' };
  };
}
mountGame({ level: 1, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: false, steps: STEPS, learn: LEARN, create, demo });
