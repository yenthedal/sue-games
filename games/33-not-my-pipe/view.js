import { mountGame, fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { FLY, LATER, OFFICES, SECONDS, SIGN, STEPS, TEXT, WHY } from './data.js';
import { begin, doorFor, send, sign, summary, tick } from './logic.js';
import { COL, ICON, draw, where } from './art.js';

const snd = { fresh: () => tone({ f: 330, to: 260, dur: 0.14, type: 'sine', gain: 0.17 }), send: () => noise({ f: 1500, to: 3000, q: 1, dur: 0.16, gain: 0.13 }), no: () => [233, 185].forEach((f, i) => tone({ f, dur: 0.12, type: 'square', gain: 0.045, wait: i * 0.12 })), yes: () => tone({ f: 523, dur: 0.12, type: 'triangle', gain: 0.15 }), fixed: () => [523, 698].forEach((f, i) => tone({ f, dur: 0.12, type: 'triangle', gain: 0.16, wait: i * 0.09 })), flood: () => noise({ f: 500, to: 120, q: 0.5, dur: 0.9, gain: 0.35 }), sign: () => [0, 0.2, 0.4].forEach((w) => noise({ f: 2400, q: 2, dur: 0.12, gain: 0.12, wait: w })), done: () => [392, 494, 587, 784].forEach((f, i) => tone({ f, dur: 0.16, type: 'triangle', gain: 0.15, wait: i * 0.1 })) };
function scene(root, on) {
  const B = panes(root, on), v = { g: null, t: 0, still: false, lift: 0, shut: [], signOf: SIGN, fly: FLY }, c = fitCanvas(B.pic), words = {}, timer = {};
  B.side.innerHTML = `<div class="off">${Object.entries(OFFICES).map(([k, o]) => `<button data-k="${k}" style="border-color:${COL[k]}"><svg viewBox="0 0 30 30" aria-hidden="true">${ICON[k]}</svg><span>${o.name}<small></small></span></button>`).join('')}</div><button class="rule" data-k="sign"></button>`;
  v.office = (k) => { const b = B.btn(k).getBoundingClientRect(), a = c.canvas.getBoundingClientRect(); return { x: Math.min(c.size.w - 10, Math.max(10, b.left - a.left + b.width / 2)), y: Math.min(c.size.h - 8, Math.max(10, b.top - a.top + b.height / 2)) }; }; let was = '';
  return { ...B, v, load(g) { Object.assign(v, { g, lift: 0, shut: [] }); was = ''; for (const k of Object.keys(OFFICES)) this.word(k, '', ''); this.show(); },
    word(k, text, cls) { const b = B.btn(k); b.querySelector('small').textContent = text; b.className = cls; clearTimeout(timer[k]); if (text) timer[k] = setTimeout(() => this.word(k, '', ''), 2300); },
    show() { const g = v.g, s = g.sign > 0 ? 'on' : g.list ? 'done' : ''; if (s === was && B.btn('sign').textContent) return; was = s; const b = B.btn('sign'); b.disabled = !!s; b.innerHTML = s === 'on' ? TEXT.signing : s ? TEXT.signed : `${TEXT.rule}<small>${TEXT.ruleNote}</small>`; },
    at(p) { const q = where(c.size.w, c.size.h, p), a = c.canvas.getBoundingClientRect(), b = root.getBoundingClientRect(); return { x: a.left - b.left + q.x, y: a.top - b.top + q.y }; },
    pick(fn) { c.canvas.onpointerdown = (e) => { const q = c.at(e), l = v.g.probs.filter((p) => p.at === 'wait').map((p) => { const z = where(c.size.w, c.size.h, p); return { p, d: Math.hypot(z.x - q.x, z.y - q.y) }; }).sort((a, b) => a.d - b.d)[0]; if (l && l.d < 60) fn(l.p); }; },
    draw(dt) { v.t += dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); } };
}
function hear(S, k, p) { const o = OFFICES[p.to], T = { no: o.no[p.id % 3], far: TEXT.far, nobody: TEXT.nobody, yes: o.yes, city: TEXT.city }[k]; if (T) S.word(p.to, T, k === 'yes' || k === 'city' ? 'yes' : 'no'); }
function create(root, api) {
  let g = begin({ step: 0, seed: 1 }), over = false, beat = 0; const S = scene(root, use); S.load(g); S.pick((p) => { if (!over) g.sel = p.id; });
  function use(k) { if (over) return; if (k === 'sign') { if (sign(g)) { snd.sign(); S.show(); } return; } if (g.sign > 0) return; if (send(g, k)) snd.send(); else api.say(TEXT.pick, 1.2); }
  return {
    start({ step, seed }) { g = begin({ step, seed }); over = false; S.load(g); },
    key(e) { const k = { 1: 'water', 2: 'power', 3: 'gas', 4: 'house', s: 'sign', S: 'sign' }[e.key]; if (k) use(k); },
    tick(dt) {
      S.v.still = api.settings.still; if (!over) { if (g.sign > 0) { beat += dt; if (beat > 1.2) { beat = 0; snd.sign(); } }
        for (const [k, p] of tick(g, dt)) { if (k === 'new') snd.fresh(); if (k === 'no' || k === 'far' || k === 'nobody') { snd.no(); api.settings.buzz(20); } if (k === 'yes' || k === 'city') snd.yes(); if (p?.to) hear(S, k, p); if (k === 'fixed') snd.fixed(); if (k === 'signed') { snd.done(); api.say(TEXT.done, 2.4); } if (k === 'flood') { S.v.shut = [...S.v.shut.slice(-5), p]; snd.flood(); api.settings.buzz([90, 50, 120]); api.say(TEXT.flood, 1.9); } } S.show(); } S.draw(dt);
    },
    hint() { if (g.sign > 0) return null; if (!g.list) return S.point('sign'); const p = g.probs.find((q) => q.id === g.sel); return p ? S.point(doorFor(g, p)) : null; },
    async end() { over = true; S.v.lift = 1; await api.pause(1500); const r = summary(g); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.why === 'list' ? LATER.good : LATER.bad, facts: [`Calls that bounced: ${g.bounces}. ${g.list ? `The list was signed after ${Math.round(g.before + SIGN)} seconds.` : 'The list was never signed.'}`, 'Swap roles: play an office that you complained about.'] }; },
  };
}
function demo(root) {
  const S = scene(root); let was = 9, g, at = 0; const plan = [[0.9, 'water'], [2.6, 'sign'], [4.2, 'house']];
  return (t) => { if (t < was) { g = begin({ step: 0, seed: 3 }); g.lines[1].water.border = 'gate'; g.probs = [{ id: 1, house: 1, kind: 'water', part: 'garden', at: 'wait', age: 1, left: 0, to: null, asked: [] }]; g.id = 1; g.sel = 1; at = 0; S.load(g); } const dt = Math.max(0, t - was); was = t; g.next = 9; if (at < 3 && t > plan[at][0]) { const k = plan[at][1]; if (k === 'sign') { sign(g); g.sign = 1; } else send(g, k); at++; } for (const [k, p] of tick(g, dt)) if (p?.to) hear(S, k, p); S.show(); S.draw(dt || 0.016); if (t < 1.4) return { ...S.point('water'), down: t > 0.7, say: 'A leak! Tap the office that must repair it.' }; if (t < 2.4) return { say: 'It bounces. Nobody knows where the border is.' }; if (t < 3.6) return { ...S.point('sign'), down: t > 2.4, say: 'So let all offices sign one list.' }; return { ...S.point('house'), down: t > 4, say: 'Now everybody can see whose pipe it is.' }; };
}
mountGame({ level: 4, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
