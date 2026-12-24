import { mountGame, fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { DAYS, JARS, LATER, MAX, SECONDS, SHOW, STEPS, TEXT, WHY } from './data.js';
import { KEYS, oldRule, placed, runDay, summary } from './logic.js';
import { draw } from './art.js';

const drum = (f, w = 0, g = 0.3) => tone({ f, to: f * 0.7, dur: 0.12, type: 'sine', gain: g, wait: w });
const snd = { coin: () => tone({ f: 1760, dur: 0.07, type: 'sine', gain: 0.1 }), start: () => [0, 0.15, 0.3, 0.375, 0.45].forEach((w, i) => drum(i % 2 ? 190 : 130, w)), beat: (i) => drum(i % 3 ? 175 : 115, 0, 0.17), found: () => [587, 784].forEach((f, i) => tone({ f, dur: 0.16, type: 'triangle', gain: 0.15, wait: i * 0.1 })), hit: () => { noise({ f: 1100, to: 160, q: 0.6, dur: 0.5, gain: 0.36 }); drum(80, 0.05, 0.4); }, hidden: () => noise({ f: 420, to: 260, q: 0.6, dur: 0.5, gain: 0.22 }), stone: () => [392, 370, 349].forEach((f, i) => tone({ f, dur: 0.1, type: 'triangle', gain: 0.12, wait: i * 0.1 })), late: () => noise({ f: 240, to: 70, q: 0.6, dur: 1.1, gain: 0.45 }) }; snd.paper = snd.stone;
function scene(root, on) {
  const B = panes(root, on), v = { res: null, p: 0, t: 0, still: false, pay: oldRule(0), idle: true, dayNo: 1, reveal: false }, c = fitCanvas(B.pic);
  return { ...B, v, draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); }, line(t) { const q = B.side.querySelector('.crew'); if (q && q.textContent !== t) q.textContent = t; },
    show(s) {
      const cfg = STEPS[s.step], free = cfg.coins - placed(s.pay), top = `<div class="top"><span>${TEXT.day(s.day)}</span><span>${s.phase === 'plan' ? TEXT.coins(free) : ''}</span></div>`; Object.assign(v, { pay: s.pay, idle: s.phase !== 'work', dayNo: s.day, res: s.phase === 'plan' ? null : s.res, reveal: false });
      if (s.phase === 'plan') B.side.innerHTML = `${top}${s.day === 1 && !s.touched ? `<p class="crew">${TEXT.old}</p>` : ''}${KEYS.map((k) => `<div class="jar"><span><b>${JARS[k][0]}</b><small>${JARS[k][1]}</small></span><button data-k="-${k}" aria-label="${JARS[k][0]}: ${TEXT.less}" ${s.pay[k] ? '' : 'disabled'}>&minus;</button><span class="pips" role="img" aria-label="${s.pay[k]}">${Array.from({ length: MAX }, (_, i) => `<i class="${i < s.pay[k] ? 'on' : ''}"></i>`).join('')}</span><button data-k="+${k}" aria-label="${JARS[k][0]}: ${TEXT.more}" ${free ? '' : 'disabled'}>+</button></div>`).join('')}<button class="go" data-k="go" ${free ? 'disabled' : ''}>${free ? TEXT.place : TEXT.start}</button>`;
      if (s.phase === 'work') B.side.innerHTML = `${top}<p class="crew" role="status"></p>`;
      if (s.phase === 'end') B.side.innerHTML = `${top}<div class="sum" role="status"><span>${TEXT.metres}</span><b>${s.res.metres}</b><span>${TEXT.target}</span><b>${cfg.target}</b><span>${TEXT.known}</span><b>${s.res.hits}</b>${s.res.late ? `<span>${TEXT.came}</span><b>${s.res.late}</b>` : ''}</div><button class="go" data-k="next">${s.day === DAYS ? TEXT.end : TEXT.next}</button>`;
    } };
}
const words = (e, i) => (e.kind === 'late' ? TEXT.late : TEXT[e.kind][i % 2]);
function create(root, api) {
  let s, o = { step: 0, seed: 1 }, days = [], over = false, seen = 0, beat = 0, bn = 0; const S = scene(root, use), fresh = () => { days = []; s = { step: o.step, day: 1, phase: 'plan', pay: oldRule(o.step), touched: false }; S.v.p = 0; S.show(s); }; fresh();
  function use(k) {
    if (over) return; const m = /^([-+])(\w+)$/.exec(k); if (m) { const d = m[1] === '+' ? 1 : -1; if (d > 0 && placed(s.pay) >= STEPS[s.step].coins) return; if (s.pay[m[2]] + d < 0) return; s.pay = { ...s.pay, [m[2]]: s.pay[m[2]] + d }; s.touched = true; snd.coin(); S.show(s); S.btn(k)?.focus?.({ preventScroll: true }); return; }
    if (k === 'go' && placed(s.pay) === STEPS[s.step].coins) { s.res = runDay({ step: s.step, seed: o.seed, day: s.day, pay: s.pay, old: days.at(-1)?.hidden || 0 }); s.phase = 'work'; seen = 0; S.v.p = 0; snd.start(); api.hold(true); S.show(s); S.line((s.pay.metres > 3 ? TEXT.run : TEXT.calm)[s.day % 2]); }
    if (k === 'next') { if (s.day === DAYS) { over = true; api.hold(false); api.finish(); return; } api.hold(false); s = { ...s, day: s.day + 1, phase: 'plan', touched: true }; S.v.p = 0; S.show(s); }
  }
  return {
    start(opts) { o = { step: opts.step, seed: opts.seed }; over = false; S.v.reveal = false; fresh(); },
    key(e) { if (e.key === 'Enter' && !e.target.closest?.('button')) use(s.phase === 'plan' ? 'go' : 'next'); },
    tick(dt) { S.v.still = api.settings.still; if (!over) work(dt); S.draw(dt); },
    hint() { return S.point(s.phase === 'end' ? 'next' : placed(s.pay) < STEPS[s.step].coins ? (s.pay.look < 2 ? '+look' : s.pay.tell < 1 ? '+tell' : '+metres') : s.pay.metres > 3 && s.day > 1 ? '-metres' : 'go'); },
    async end() { over = true; const last = [...days].reverse().find((d) => d.hidden) || days.at(-1); if (last) { Object.assign(S.v, { res: last, pay: last.pay, reveal: true }); for (let i = 0; i <= 24; i++) { S.v.p = 0.35 + (i / 24) * 0.65; await api.pause(70); } await api.pause(500); } const r = summary(days, s.step); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.good || r.why === 'none' ? LATER.good : LATER.bad, facts: [`Metres: ${r.metres}. Lines found in time: ${r.found}. Hits reported: ${r.hits}.`, `Hits that nobody told you about: ${r.hidden}.`] }; },
  };
  function work(dt) { if (s.phase !== 'work' || over) return; S.v.p = Math.min(1, S.v.p + dt / SHOW); beat += dt; if (beat > (s.pay.metres > 3 ? 0.17 : 0.34)) { beat = 0; snd.beat(bn++); } while (seen < s.res.ev.length && S.v.p >= s.res.ev[seen].x) { const e = s.res.ev[seen++]; snd[e.kind](); S.line(words(e, seen + s.day)); if (e.kind === 'hit' || e.kind === 'late') api.settings.buzz([80, 40, 100]); } if (S.v.p >= 1) { days.push(s.res); s.phase = 'end'; S.show(s); } }
}
function demo(root) {
  const S = scene(root), plan = [[0.6, '-metres'], [1.1, '-metres'], [1.7, '+look'], [2.2, '+look'], [3, 'go']]; let was = 9, at = 0, s, seen = 0;
  return (t) => { if (t < was) { s = { step: 0, day: 1, phase: 'plan', pay: { metres: 4, look: 0, tell: 2, clean: 0 }, touched: true }; at = 0; seen = 0; S.v.p = 0; S.show(s); } const dt = Math.max(0, t - was); was = t; while (at < 5 && t > plan[at][0]) { const k = plan[at][1]; if (k === 'go') { s.phase = 'work'; s.res = runDay({ step: 0, seed: 5, day: 1, pay: s.pay }); s.res.ev.forEach((e) => { e.kind = 'found'; }); } else s.pay = { ...s.pay, [k.slice(1)]: s.pay[k.slice(1)] + (k[0] === '+' ? 1 : -1) }; S.show(s); at++; } if (s.phase === 'work') { S.v.p = Math.min(1, S.v.p + dt / 3.5); while (seen < s.res.ev.length && S.v.p >= s.res.ev[seen].x) S.line(words(s.res.ev[seen], seen++)); } S.draw(dt || 0.016); if (at > 4) return { say: 'The crew does what it is paid for.' }; return { ...S.point(plan[at][1]), down: t > plan[at][0] - 0.15, say: at < 4 ? 'Move coins: what do you pay for?' : 'Then start the day.' }; };
}
mountGame({ level: 4, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
