import { mountGame, fitCanvas } from '../../shared/shell.js';
import { middle } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { FACTS, LATER, ROUNDS, SECONDS, SEE, STEPS, TALK, TEXT, WHY } from './data.js';
import { makeNight, reply, summary, write } from './logic.js';
import { draw } from './art.js';

const snd = { key: () => noise({ f: 2600, q: 3, dur: 0.05, gain: 0.3 }), radio: () => { noise({ f: 1900, q: 0.8, dur: 0.18, gain: 0.12 }); tone({ f: 1050, dur: 0.07, type: 'square', gain: 0.04, wait: 0.19 }); }, tick: () => tone({ f: 980, dur: 0.03, type: 'sine', gain: 0.12 }), gen: () => { noise({ f: 95, q: 1.2, dur: 0.9, gain: 0.45 }); tone({ f: 58, dur: 0.9, type: 'sawtooth', gain: 0.09 }); }, ok: () => tone({ f: 587, dur: 0.18, type: 'triangle', gain: 0.17 }), no: () => tone({ f: 196, to: 165, dur: 0.4, type: 'triangle', gain: 0.2 }), call: () => [0, 0.2].forEach((w) => tone({ f: 440, dur: 0.14, type: 'sine', gain: 0.15, wait: w })) };
const go = (k, text) => `<button class="go" data-k="${k}">${text}</button>`;
function scene(root, on) {
  root.innerHTML = '<div class="cabin"><div class="win"></div><div class="log"></div></div>'; const win = root.querySelector('.win'), log = root.querySelector('.log'), v = { night: null, phase: 'ready', slip: [], torch: null, dark: 0, t: 0, still: false }, c = fitCanvas(win); log.onclick = (e) => { const b = e.target.closest('button'); if (b) on?.(b.dataset.k); }; win.onpointermove = win.onpointerdown = (e) => { v.torch = c.at(e); };
  const slip = () => `<div class="slip"><b>${TEXT.slip}</b>${v.slip.length ? v.slip.map((i) => v.night.items[i].text).join('<br>') : TEXT.empty}</div>`;
  return { v, log, btn: (k) => log.querySelector(`[data-k="${k}"]`), left(s, of) { const b = log.querySelector('.bar i'), n = log.querySelector('.secs'); if (b) b.style.width = `${(s / of) * 100}%`; if (n) n.textContent = Math.ceil(s); },
    show(st) {
      const { phase, index, answers, q } = st; v.phase = phase; const h = (t) => `<h2>${t}</h2>`, shift = TEXT.shift(index);
      log.innerHTML = phase === 'ready' ? `${h(shift)}<p>${index ? TEXT.swap : ''}${TEXT.ready}</p>${go('see', TEXT.readyGo)}`
        : phase === 'see' ? `${h(TEXT.see)}<div class="bar"><i></i></div>${v.night.items.map((f, i) => `<button class="fact" data-k="w${i}" aria-pressed="${v.slip.includes(i)}"><i>${i + 1}</i>${f.text}<span>${v.slip.includes(i) ? TEXT.written : TEXT.write}</span></button>`).join('')}${go('talk', TEXT.seeGo)}`
        : phase === 'talk' ? `${h(TEXT.talk)}<div class="secs" role="timer">${TALK}</div>${slip()}${go('take', TEXT.talkGo)}`
        : phase === 'take' ? `${h(TEXT.take)}${go('ask', TEXT.takeGo)}`
        : phase === 'ask' ? `${h(`${TEXT.q(q)}: ${FACTS[v.night.ask[q].k].q}`)}${slip()}<div class="opts">${FACTS[v.night.ask[q].k].a.map((a, i) => `<button data-k="a${i}">${a}</button>`).join('')}<button class="ask" data-k="call">${TEXT.none}</button></div>`
        : `${h(TEXT.look)}${answers.map((a, i) => `<div class="res ${a.got === 'right' ? '' : a.got === 'called' ? 'call' : 'no'}"><b>${v.night.ask[i].text}</b>${a.got === 'right' ? TEXT.right : a.got === 'called' ? TEXT.called : FACTS[a.k].bad}</div>`).join('')}${go('next', index === ROUNDS - 1 ? TEXT.end : TEXT.next)}`; log.scrollTop = 0;
    },
    draw(dt) { v.t += dt; const to = v.phase === 'ask' || v.phase === 'take' ? 1 : v.phase === 'talk' ? 0.75 : 0; v.dark += (to - v.dark) * Math.min(1, dt * 3); if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); } };
}
function create(root, api) {
  const S = scene(root, act), v = S.v; let o = { step: 0, seed: 1 }, st, left = 0, rounds = [], over = false, beat = 0, noisy = false; const to = (phase) => { st.phase = phase; left = phase === 'see' ? SEE : phase === 'talk' ? TALK : 0; S.show(st); };
  const load = (index) => { st = { index, phase: 'ready', answers: [], q: 0 }; v.night = makeNight({ ...o, index }); v.slip = []; noisy = false; to('ready'); }; load(0);
  function act(k) {
    if (over) return; if (k[0] === 'w') { v.slip = write(v.slip, Number(k.slice(1))); snd.key(); const at = S.log.scrollTop; S.show(st); S.log.scrollTop = at; S.left(left, SEE); return; }
    if (k === 'call' || k[0] === 'a' && k !== 'ask') { const a = reply(v.night.ask[st.q], k === 'call' ? 'call' : Number(k.slice(1))); st.answers.push(a); (a.got === 'right' ? snd.ok : a.got === 'called' ? snd.call : snd.no)(); if (a.got === 'wrong') api.settings.buzz([70, 40, 70]); st.q += 1; if (st.q < v.night.ask.length) to('ask'); else { rounds.push({ night: v.night, slip: v.slip, answers: st.answers }); api.hold(true); to('end'); } return; }
    if (k === 'next') { api.hold(false); if (st.index === ROUNDS - 1) { over = true; api.finish(); } else load(st.index + 1); return; } if (k === 'talk') snd.radio(); else snd.key(); to(k);
  }
  return {
    start(opts) { o = { step: opts.step, seed: opts.seed }; rounds = []; over = false; load(0); },
    key(e) { const n = Number(e.key); if (st.phase === 'ask' && n >= 1 && n <= 3) act('a' + (n - 1)); if (st.phase === 'see' && n >= 1 && n <= v.night.items.length) act('w' + (n - 1)); },
    tick(dt) {
      v.still = api.settings.still; if (left > 0) { const was = left; left = Math.max(0, left - dt); const of = st.phase === 'see' ? SEE : TALK; S.left(left, of); if (left < 5 && Math.ceil(was) !== Math.ceil(left)) snd.tick(); if (st.phase === 'talk' && v.night.noise !== null) { const p = TALK - left - v.night.noise; if (p > 0 && p < 5) { if (!noisy) { noisy = true; api.say(TEXT.noise, 4); } beat += dt; if (beat > 0.8) { beat = 0; snd.gen(); } } } if (!left) { api.settings.buzz(80); act(st.phase === 'see' ? 'talk' : 'take'); } } S.draw(dt);
    },
    hint() { const f = st.phase; return middle(S.btn(f === 'ready' ? 'see' : f === 'see' ? (v.slip.length < 2 ? 'w' + v.night.items.findIndex((q, i) => q.k !== 'chat' && !v.slip.includes(i)) : 'talk') : f === 'talk' ? 'take' : f === 'take' ? 'ask' : f === 'ask' ? 'call' : 'next'), root); },
    async end() { over = true; if (st.answers.length && st.phase === 'ask') rounds.push({ night: v.night, slip: v.slip, answers: st.answers }); await api.pause(400); const r = summary(rounds); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good ? LATER.good : LATER.bad, facts: [`Guessed wrong: ${r.wrong}. Called the day shift: ${r.called}.${r.idle ? ` Small talk on the slip: ${r.idle}.` : ''}`, 'Say it, write it, and let the other person repeat it.'] }; },
  };
}
function demo(root) {
  const S = scene(root), v = S.v, stages = [[0.8, 'w0', 'Look, and write two things on the slip.'], [2.2, 'talk', 'Then tell the others. You have 20 seconds.'], [4.3, 'a', 'The night shift must answer. Not told? Call!']]; let was = 9, at = 0, st;
  return (t) => { if (t < was) { at = 0; v.night = makeNight({ step: 0, seed: 3 }); v.slip = []; v.dark = 0; st = { index: 0, phase: 'see', answers: [], q: 0 }; S.show(st); S.left(15, SEE); } const dt = Math.max(0, t - was); was = t; while (at < 3 && t > stages[at][0]) { if (at === 0) v.slip = [0]; if (at === 1) st.phase = 'talk'; S.show(st); at++; } if (t > 3.2 && st.phase === 'talk') { st.phase = 'ask'; S.show(st); } if (st.phase === 'talk') S.left(20 - (t - 2.2) * 6, TALK); if (st.phase === 'see') S.left(15 - t, SEE); S.draw(dt || 0.016); const i = Math.min(2, at), b = S.btn(i === 0 ? 'w0' : i === 1 ? 'talk' : 'call'); if (st.phase === 'talk') return { say: stages[1][2] }; b?.scrollIntoView?.({ block: 'nearest' }); return { ...(b ? middle(b, root) : {}), down: t > stages[i][0] - 0.2, say: stages[i][2] }; };
}
mountGame({ level: 3, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
