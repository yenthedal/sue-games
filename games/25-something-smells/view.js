import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { ALARMS, CARDS, EARLY, GOOD, LATER, ORDER, ROUNDS, SECONDS, STEPS, TEXT, WAY, WHY, WRONG } from './data.js';
import { begin, choose, hand, leave, makeAlarms, next, summary, turnWind, up } from './logic.js';
import { arrow, draw, wayAt } from './art.js';

const snd = { alarm: () => [0, 0.24, 0.48].forEach((w) => tone({ f: 590, dur: 0.14, type: 'square', gain: 0.05, wait: w })), ok: () => [392, 523].forEach((f, i) => tone({ f, dur: 0.15, type: 'triangle', gain: 0.17, wait: i * 0.1 })), no: () => tone({ f: 185, to: 150, dur: 0.35, type: 'sawtooth', gain: 0.07 }), wind: () => noise({ f: 500, to: 1100, q: 0.8, dur: 0.9, gain: 0.14 }), hiss: () => noise({ f: 5200, q: 0.5, dur: 0.5, gain: 0.025 }), walk: () => [0, 0.14, 0.28, 0.42].forEach((w) => noise({ f: 300, q: 1.5, dur: 0.06, gain: 0.15, wait: w })), safe: () => [392, 494, 587].forEach((f, i) => tone({ f, dur: 0.3, type: 'triangle', gain: 0.14, wait: i * 0.13 })) };
const NAMES = ['up', 'right', 'down', 'left'], label = (s, k) => (k === 'stop' ? ALARMS[s.alarm.id].stop : CARDS[k] || WRONG[k][0]);
const words = (s) => { const l = s.last; if (!l) return ''; if (l.way && !l.ok) return `<div class="told" role="status"><b>${TEXT.no}</b>${WAY[l.way]}</div>`; const why = l.ok ? (l.way ? WAY.up : GOOD[l.k]) : l.early ? EARLY[l.k] : WRONG[l.k][1]; return `<div class="told${l.ok ? ' ok' : ''}" role="status"><b>${l.ok ? TEXT.yes : TEXT.no}</b>${why}</div>`; };
function scene(root, on) {
  root.innerHTML = '<div class="plan"><div class="map"></div><div class="side"></div></div>'; const map = root.querySelector('.map'), side = root.querySelector('.side'), v = { s: null, walk: 0, gas: 1, wind: 0, t: 0, still: false, van: 0, clear: 0 }, ways = DIRS(map), c = fitCanvas(map, (w, h) => ways.forEach((b, i) => { const p = wayAt(i, w, h); b.style.left = p.x + 'px'; b.style.top = p.y + 'px'; })); map.prepend(c.canvas);
  root.firstElementChild.onclick = (e) => { const b = e.target.closest('button'); if (b) on?.(b.dataset.a, b.dataset.k); };
  return { v, btn: (k) => root.querySelector(`[data-k="${k}"]`),
    load(s) { Object.assign(v, { s, walk: 0, gas: s.gas, wind: ((s.wind - 1) * Math.PI) / 2, van: 0, clear: 0 }); },
    show(s, i, last) { v.s = s; for (const b of ways) b.hidden = !s.asking; const bar = `<ol class="steps5" aria-label="${s.done.length} of 5 steps done">${ORDER.map((_, j) => `<li class="${j < s.done.length ? 'on' : ''}"></li>`).join('')}</ol>`, head = `<h2>${i === null ? '' : TEXT.round(i) + '. '}${ALARMS[s.alarm.id].title}</h2>`; side.innerHTML = s.over ? `${head}${bar}${words(s)}<p>${TEXT.safe}</p><button class="go" data-a="next" data-k="next">${last ? TEXT.end : TEXT.next}</button>` : s.asking ? `${head}${bar}${words(s)}<p><b>${WAY.ask}</b></p>` : `${head}${bar}${words(s)}<p>${TEXT.vote}</p><div class="cards">${hand(s).map((k, j) => `<button data-a="card" data-k="${k}" data-n="${j + 1}">${label(s, k)}</button>`).join('')}</div>`; side.scrollTop = 0; },
    draw(dt) { v.t += dt; const s = v.s; if (!s) return; v.gas += (s.gas - v.gas) * Math.min(1, dt * 2); const to = ((s.wind - 1) * Math.PI) / 2, d = Math.atan2(Math.sin(to - v.wind), Math.cos(to - v.wind)); v.wind += d * Math.min(1, dt * 2.4); if (s.out !== undefined) v.walk = Math.min(1, v.walk + dt / 1.3); if (s.over) { v.van = Math.min(1, v.van + dt / 1.4); if (v.van === 1) v.clear = Math.min(1, v.clear + dt / 1.6); } if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); } };
}
const DIRS = (map) => NAMES.map((n, i) => { const b = document.createElement('button'); b.className = 'way'; b.dataset.a = 'way'; b.dataset.k = i; b.hidden = true; b.setAttribute('aria-label', `Leave by the street that goes ${n}`); b.innerHTML = arrow(i); map.append(b); return b; });
function create(root, api) {
  let list = [], i = 0, s = begin({ id: 'hiss', wind: 1, turnTo: null, seed: 1 }), done = [], over = false, beat = 0; const S = scene(root, act), show = () => S.show(s, i, i === ROUNDS - 1); S.load(s); show();
  const load = () => { s = begin(list[i]); S.load(s); show(); snd.alarm(); };
  function act(a, k) {
    if (over) return; if (a === 'next') { api.hold(false); i += 1; if (i >= ROUNDS) { over = true; api.finish(); return; } load(); return; }
    const was = s.gas; if (a === 'card') s = choose(s, k); if (a === 'way') s = leave(s, Number(k)); if (s.gas > was) { snd.no(); api.settings.buzz(70); } else if (!s.asking) snd.ok(); if (s.done.at(-1) === 'away' && s.last?.k === 'away') snd.walk();
    if (s.over) { done.push(s); api.hold(true); snd.safe(); } const wind = s.wind; s = turnWind(s); show(); if (s.wind !== wind) { snd.wind(); api.say(TEXT.turn, 3); }
  }
  return {
    start({ step, seed }) { list = makeAlarms({ step, seed }); i = 0; done = []; over = false; load(); },
    key(e) { const n = Number(e.key); if (n >= 1 && n <= 4 && !s.asking && !s.over) act('card', hand(s)[n - 1]); const w = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }[e.key]; if (w !== undefined && s.asking) { e.preventDefault(); act('way', w); } },
    tick(dt) { S.v.still = api.settings.still; beat += dt; if (beat > 1.6 && !s.over) { beat = 0; snd.hiss(); } S.draw(dt); },
    hint() { return middle(S.btn(s.over ? 'next' : s.asking ? up(s) : hand(s).find((k) => next(s).includes(k))), root); },
    async end() { over = true; const r = summary(s.over ? done : [...done, s]); await api.pause(500); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`Too early: ${r.early}. Dangerous ideas: ${r.wrong}. Wrong way: ${r.way}.`, 'The order: no sparks, people away, call from a safe place, keep others out, wait for the gas company.'] }; },
  };
}
function demo(root) {
  const S = scene(root), A = { id: 'hiss', wind: 1, turnTo: null, seed: 7 }, acts = [[1.4, 'stop'], [2.7, 'away'], [4, 'way']]; let was = 9, at = 0, s;
  return (t) => { if (t < was) { s = begin(A); at = 0; S.load(s); S.show(s, 0); } const dt = Math.max(0, t - was); was = t; while (at < acts.length && t > acts[at][0]) { s = acts[at][1] === 'way' ? leave(s, 3) : choose(s, acts[at][1]); at++; S.show(s, 0); } S.draw(dt || 0.016); if (at === 3) return { say: 'Every mistake gives the gas more time.' }; const b = S.btn(at === 2 ? 3 : acts[at][1]); b?.scrollIntoView?.({ block: 'nearest' }); return { ...(b ? middle(b, root) : {}), down: t > acts[at][0] - 0.2, say: at === 2 ? 'Leave against the wind.' : 'Agree on the next action.' }; };
}
mountGame({ level: 3, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
