import { mountGame, fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { BILL, CASES, CLAUSES, LATER, SEATS, SECONDS, STEPS, TEXT, WHY } from './data.js';
import { byContract, give, grow, lawyer, makeBills, menu, open, rest, stuck, summary } from './logic.js';
import { draw, seatAt, seatFrom } from './art.js';

const snd = { coin: () => [2100, 3150].forEach((f, i) => tone({ f, dur: 0.09, type: 'sine', gain: 0.09, wait: i * 0.02 })), no: () => { tone({ f: 170, to: 130, dur: 0.22, type: 'triangle', gain: 0.24 }); noise({ f: 2600, q: 4, dur: 0.06, gain: 0.2, wait: 0.12 }); }, law: () => [0, 0.2].forEach((w) => noise({ f: 330, q: 3, dur: 0.08, gain: 0.5, wait: w })), paid: () => [523, 659, 880].forEach((f, i) => tone({ f, dur: 0.14, type: 'sine', gain: 0.13, wait: i * 0.1 })), pen: () => noise({ f: 2900, to: 2200, q: 2, dur: 0.3, gain: 0.12 }), cup: () => tone({ f: 1480, dur: 0.12, type: 'sine', gain: 0.08 }) };
function scene(root, on, tapSeat) {
  const B = panes(root, on), v = { b: null, t: 0, still: false, fly: [], shake: [0, 0, 0, 0] }, c = fitCanvas(B.pic); c.canvas.onpointerdown = (e) => { const p = c.at(e), i = seatFrom(c.size.w, c.size.h, p.x, p.y); if (i >= 0) tapSeat?.(i); };
  return { ...B, v, seat(i) { const s = seatAt(c.size.w, c.size.h, i), a = c.canvas.getBoundingClientRect(), b = root.getBoundingClientRect(); return { x: a.left - b.left + s.x, y: a.top - b.top + s.y }; },
    draw(dt) { v.t += dt; v.fly = v.fly.filter((f) => (f.p += dt * (v.still ? 9 : f.back ? 1.9 : 3)) < 1); v.shake = v.shake.map((q) => Math.max(0, q - dt * 3)); if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); },
    show(s) {
      const b = s.b; v.b = b; const con = `<div class="signed">${TEXT.signed} ${s.contract.length ? s.contract.map((k) => `<span>${CLAUSES[k].name}</span>`).join('') : TEXT.none}</div>`, h = `<div>${TEXT.bill(b.i + 1)}</div><h2>${b.text}</h2>`;
      if (s.phase === 'sign') B.side.innerHTML = `<h2>${TEXT.sign}</h2>${s.menu.map((k) => `<button class="card" data-k="${k}">${CLAUSES[k].name}<small>${CLAUSES[k].text}</small></button>`).join('')}`;
      else if (b.done) B.side.innerHTML = `${h}<div role="status"><p>${TEXT.paid(b.size)} ${b.size > BILL ? TEXT.extra(b.size - BILL) : ''}</p></div>${con}<button data-k="next">${b.i === CASES - 1 ? TEXT.end : TEXT.next}</button>`;
      else if (b.clause) B.side.innerHTML = `${h}<p class="quote" role="status">${TEXT.covered(CLAUSES[b.clause].name)} ${CLAUSES[b.clause].text}</p><button data-k="use">${TEXT.use}</button>`;
      else B.side.innerHTML = `${h}<p class="quote" role="status">${s.quote || TEXT.start}</p><p><b>${TEXT.left(rest(b))}</b></p><button data-k="law" ${stuck(b) ? '' : 'disabled'}>${TEXT.law}: ${TEXT.lawNote.toLowerCase()}</button>${s.contract.length ? con : ''}`; B.side.scrollTop = 0;
    } };
}
function create(root, api) {
  let o = { step: 0, seed: 1 }, bills, s, done = [], over = false, slow = 0; const S = scene(root, use, coin), load = (i) => { s = { ...s, phase: 'pay', quote: '', b: open(bills[i], s.contract, { ...o, i }) }; slow = 0; S.v.fly = []; S.show(s); }, fresh = () => { bills = makeBills(o.seed); done = []; s = { contract: [] }; load(0); }; fresh();
  const settled = () => { done.push(s.b); api.hold(true); snd.paid(); };
  function coin(i) { if (over || s.phase !== 'pay' || s.b.done || s.b.clause) return; const r = give(s.b, i), q = SEATS[i]; if (r.ok === null) return; s.b = r.b; S.v.fly.push({ s: i, p: 0, back: !r.ok }); if (r.ok) snd.coin(); else { snd.no(); S.v.shake[i] = 1; api.settings.buzz(30); s.quote = `<b>${q.name}:</b> ${q.no[(s.b.i + s.b.hours) % 3]}`; } if (s.b.done) settled(); S.show(s); }
  function use(k) {
    if (over) return; if (k === 'law') { s.b = lawyer(s.b); snd.law(); s.quote = `<b>${SEATS[s.b.gave].name}:</b> All right, a little more. But I am not happy.`; } if (k === 'use') { s.b = byContract(s.b); for (let i = 0; i < 4; i++) for (let j = 0; j < s.b.on[i]; j++) S.v.fly.push({ s: i, p: -j * 0.12, back: false }); settled(); }
    if (CLAUSES[k]) { s.contract = [...s.contract, k]; snd.pen(); if (k === 'dump' || k === 'nice') api.say(TEXT[k], 3); load(s.b.i + 1); return; }
    if (k === 'next') { api.hold(false); snd.cup(); if (s.b.i === CASES - 1) { over = true; api.finish(); return; } s.phase = 'sign'; s.menu = menu(s.b.kind, s.contract, o.seed, s.b.i); } S.show(s);
  }
  return {
    start(opts) { o = { step: opts.step, seed: opts.seed }; over = false; fresh(); },
    key(e) { const n = Number(e.key) - 1; if (n >= 0 && n < 4 && s.phase === 'pay') coin(n); if (s.phase === 'sign' && s.menu[n]) use(s.menu[n]); if ((e.key === 'l' || e.key === 'L') && stuck(s.b)) use('law'); },
    tick(dt) { S.v.still = api.settings.still; const g = STEPS[o.step].grow; if (g && !over && s.phase === 'pay' && !s.b.done && !s.b.clause) { slow += dt; if (slow > g) { slow = 0; s.b = grow(s.b); snd.law(); api.say(TEXT.grow, 1.6); S.show(s); } } S.draw(dt); },
    hint() { if (s.phase === 'sign') return S.point(s.menu.find((k) => k === s.b.kind) || s.menu.find((k) => k !== 'dump' && k !== 'nice')); if (s.b.done) return S.point('next'); if (s.b.clause) return S.point('use'); if (stuck(s.b)) return S.point('law'); return S.seat(s.b.full.indexOf(false)); },
    async end() { over = true; await api.pause(500); const r = summary(done, s.contract); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.why === 'clauses' ? LATER.good : LATER.bad, facts: [`Bills: ${r.n}. Paid: ${r.total}, of which ${r.extra} only for arguing or extra risk.`, 'Change seats for the next round. Is the other side still so unfair?'] }; },
  };
}
function demo(root) {
  const S = scene(root), plan = [[0.6, 0], [1.1, 0], [1.7, 1], [2.4, 0], [3.6, 'sign']]; let was = 9, at = 0, s;
  return (t) => { if (t < was) { s = { contract: [], phase: 'pay', quote: '', b: { ...open(makeBills(2)[0], [], { step: 0, seed: 2, i: 0 }), limits: [2, 2, 1, 1] } }; at = 0; S.v.fly = []; S.show(s); } const dt = Math.max(0, t - was); was = t; while (at < 5 && t > plan[at][0]) { const k = plan[at][1]; if (k === 'sign') { s.phase = 'sign'; s.menu = ['nice', s.b.kind]; } else { const r = give(s.b, k); s.b = r.b; S.v.fly.push({ s: k, p: 0, back: !r.ok }); if (!r.ok) { S.v.shake[k] = 1; s.quote = `<b>${SEATS[k].name}:</b> ${SEATS[k].no[0]}`; } } S.show(s); at++; } S.draw(dt || 0.016); if (t < 2.4) return { ...S.seat(plan[Math.min(at, 3)][1]), down: at < 4 && t > plan[at][0] - 0.15, say: 'Tap a seat to put a coin there.' }; if (t < 3.6) return { say: 'Too much? The coin comes back.' }; return { ...S.point(s.b.kind), down: t > 4.4, say: 'After each bill, sign a sentence for next time.' }; };
}
mountGame({ level: 4, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
