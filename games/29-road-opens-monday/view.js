import { mountGame, fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, REPAIR, SECONDS, SEGS, STEPS, TEXT, WHY } from './data.js';
import { act, begin, can, summary } from './logic.js';
import { draw } from './art.js';

const snd = { ring: () => [0, 0.12, 0.34, 0.46].forEach((w) => tone({ f: 740, dur: 0.09, type: 'square', gain: 0.045, wait: w })), build: () => { noise({ f: 300, to: 160, q: 0.8, dur: 0.6, gain: 0.25 }); tone({ f: 392, dur: 0.18, type: 'triangle', gain: 0.13, wait: 0.5 }); }, look: () => [523, 659].forEach((f, i) => tone({ f, dur: 0.12, type: 'sine', gain: 0.17, wait: i * 0.13 })), hit: () => { noise({ f: 1500, to: 300, q: 0.5, dur: 0.9, gain: 0.35 }); tone({ f: 110, to: 70, dur: 0.6, type: 'triangle', gain: 0.25 }); }, rain: () => noise({ f: 2600, q: 0.3, dur: 1.1, gain: 0.12 }), yes: () => [392, 494, 587].forEach((f, i) => tone({ f, dur: 0.16, type: 'triangle', gain: 0.16, wait: i * 0.11 })), no: () => tone({ f: 185, to: 150, dur: 0.4, type: 'sawtooth', gain: 0.07 }), tar: () => noise({ f: 160, q: 0.8, dur: 1, gain: 0.4 }) };
const SOUND = { look: 'look', build: 'build', care: 'build', hit: 'hit', rain: 'rain', yes: 'yes', no: 'no', early: 'no', tar: 'tar' }, say = (e) => (e === 'hit' ? TEXT.hit(REPAIR) : TEXT[e]);
function scene(root, on) {
  const B = panes(root, on), v = { g: null, t: 0, still: false, lift: 0, rain: false }, c = fitCanvas(B.pic);
  return { ...B, v, draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); },
    show(g, ev) {
      v.g = g; v.rain = !!ev?.includes('rain'); const n = Math.max(g.day, 0) + g.left, days = Array.from({ length: n }, (_, i) => `<li class="${i < g.day ? 'gone' : i === g.day ? 'now' : ''}">${i + 1}</li>`).join('') + `<li class="open">${TEXT.open}</li>`, [who, what] = g.calls[g.log.length % g.calls.length];
      B.side.innerHTML = `<ol class="days" aria-label="${TEXT.day(g.left)}">${days}</ol><p><b>${g.left ? TEXT.day(g.left) : TEXT.end}.</b> ${g.deal ? `${TEXT.deal}.` : ''}</p>` + (ev ? `<div class="call" role="status">${[...new Set(ev)].map((e) => `<p>${say(e)}</p>`).join('')}</div><div class="acts"><button class="key" data-k="next">${g.over ? TEXT.end : TEXT.next}</button></div>`
        : `<div class="call"><b>${who}</b>${what}</div><div class="acts">${['look', 'build', 'talk', 'tar'].filter((a) => a !== 'tar' || can(g, a)).map((a) => `<button class="${a === 'tar' ? 'tar' : ''}" data-k="${a}" ${can(g, a) ? '' : 'disabled'}>${TEXT.acts[a][0]}<small>${TEXT.acts[a][1]}</small></button>`).join('')}</div>`); B.side.scrollTop = 0;
    } };
}
function create(root, api) {
  let g = begin({ step: 0, seed: 1 }), wait = false, over = false; const S = scene(root, use); S.show(g);
  function use(k) {
    if (over) return; if (k === 'next') { if (!wait) return; wait = false; api.hold(false); if (g.over) { over = true; api.finish(); return; } S.show(g); snd.ring(); return; }
    if (wait) return; const r = act(g, k); if (!r.ev.length) return; g = r.g; wait = true; api.hold(true); r.ev.forEach((e, i) => setTimeout(() => snd[SOUND[e]](), i * 500)); api.settings.buzz(r.ev.includes('hit') ? [100, 50, 140] : 20); S.show(g, r.ev);
  }
  return {
    start({ step, seed }) { g = begin({ step, seed }); wait = false; over = false; S.v.lift = 0; S.show(g); },
    key(e) { const k = { 1: 'look', 2: 'build', 3: 'talk', 4: 'tar', Enter: 'next' }[e.key]; if (k && !(k === 'next' && e.target.closest?.('button'))) use(k); },
    tick(dt) { S.v.still = api.settings.still; S.draw(dt); },
    hint() { return S.point(wait ? 'next' : !g.looks ? 'look' : can(g, 'talk') ? 'talk' : 'build'); },
    async end() { over = true; for (let i = 1; i <= 10; i++) { S.v.lift = i / 10; await api.pause(50); } await api.pause(1000); const r = summary(g); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.why === 'deal' ? LATER.deal : r.why === 'tar' ? LATER.tar : LATER.bad, facts: [`Parts ready: ${r.n} of ${SEGS}. Lines hit: ${g.hits}. Survey days: ${g.looks}.`, 'Now pass the car keys. The next person is the city engineer.'] }; },
  };
}
function demo(root) {
  const S = scene(root), plan = [[1.1, 'look', 'Survey ahead: now you see the line.'], [2.7, 'talk', 'With facts, the minister listens.'], [4.2, 'build', 'Then build, part by part.']]; let was = 9, at = 0, g;
  return (t) => { if (t < was) { g = begin({ step: 0, seed: 4 }); g.wet = []; at = 0; S.show(g); } const dt = Math.max(0, t - was); was = t; while (at < 3 && t > plan[at][0]) { g = act(g, plan[at][1]).g; S.show(g); at++; } S.draw(dt || 0.016); const q = plan[Math.min(at, 2)]; return { ...S.point(q[1]), down: t > q[0] - 0.2, say: q[2] }; };
}
mountGame({ level: 4, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
