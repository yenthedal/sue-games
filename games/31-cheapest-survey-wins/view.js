import { mountGame, fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { HIT, ITEMS, JOBS, LATER, SECONDS, STEPS, TEXT, WHY } from './data.js';
import { buy, flip, makeJobs, needs, offers, summary } from './logic.js';
import { draw } from './art.js';

const snd = { tick: () => noise({ f: 3000, q: 4, dur: 0.04, gain: 0.3 }), press: () => [0, 0.16, 0.32].forEach((w) => noise({ f: 480, q: 2, dur: 0.09, gain: 0.25, wait: w })), good: () => [440, 554].forEach((f, i) => tone({ f, dur: 0.2, type: 'sine', gain: 0.16, wait: i * 0.13 })), hit: (i) => { noise({ f: 1000, to: 140, q: 0.6, dur: 0.4, gain: 0.32, wait: i * 0.45 }); tone({ f: 120, to: 80, dur: 0.4, type: 'triangle', gain: 0.2, wait: i * 0.45 }); } };
const names = (l) => l.map((k) => ITEMS[k][0].toLowerCase()).join(', ');
function scene(root, on) {
  const B = panes(root, on), v = { street: null, got: null, show: 0, t: 0, still: false }, c = fitCanvas(B.pic);
  return { ...B, v, draw(dt) { v.t += dt; if (v.got) v.show = v.still ? 1 : Math.min(1, v.show + dt * 0.8); if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); },
    show(s) {
      if (v.got !== s.got) v.show = 0; Object.assign(v, { street: s.street, got: s.got }); const at = B.side.scrollTop, head = `<div class="kick"><span>${TEXT.job(s.i + 1)}</span><span>Public works</span></div><h2>${s.street.name}</h2>`;
      if (s.phase === 'list') B.side.innerHTML = `${head}<p>${s.street.text}</p><div class="list" role="group" aria-label="${TEXT.ask}">${Object.entries(ITEMS).map(([k, [a, b]]) => `<button data-k="${k}" aria-pressed="${s.list.includes(k)}"><i></i>${a}<small>${b}</small></button>`).join('')}</div><button class="go" data-k="send">${s.list.length ? TEXT.send : TEXT.blank}</button>`;
      if (s.phase === 'offers') B.side.innerHTML = `${head}<p>${TEXT.offers}.</p>${offers(s.street, s.list, s.tip).map((o) => `<button class="offer" data-k="o${o.i}"><b>${o.name}</b><strong>${o.price}</strong><span>${o.clear ? `${TEXT.inc}: ${names(o.does)}.` : `"${o.line}"`}${o.tip ? ` ${TEXT.tip(ITEMS[o.tip][0].toLowerCase())}` : ''}</span></button>`).join('')}${s.back ? `<button class="go alt" data-k="back">${TEXT.change}</button>` : ''}`;
      if (s.phase === 'end') { const g = s.got; B.side.innerHTML = `${head}<div class="sum" role="status"><div><span>${TEXT.price}: ${g.offer.name}</span><span>${g.offer.price}</span></div>${g.hits.map((l) => `<div><span>${TEXT.hit(l[2])}</span><span>+${HIT}</span></div>`).join('')}<div class="tot"><span>${TEXT.total}</span><span>${g.total}</span></div></div><p>${g.hits.length ? `Left out: ${names([...new Set(g.hits.map((l) => l[1]))])}.` : TEXT.found} ${g.waste.length ? `${TEXT.unused(names(g.waste))}.` : ''}</p><button class="go" data-k="next">${s.i === JOBS - 1 ? TEXT.end : TEXT.next}</button>`; }
      B.side.scrollTop = s.phase === s.was ? at : 0; s.was = s.phase;
    } };
}
function create(root, api) {
  let jobs = makeJobs(1), o = STEPS[0], done = [], over = false, s; const S = scene(root, use), load = (i) => { s = { i, street: jobs[i], phase: 'list', list: [], got: null, tip: o.tip, back: o.back }; S.show(s); }; load(0);
  function use(k) {
    if (over) return; if (ITEMS[k]) { s.list = flip(s.list, k); snd.tick(); } if (k === 'send') { s.phase = 'offers'; snd.press(); } if (k === 'back') { s.phase = 'list'; if (!o.tip) s.back = false; snd.tick(); }
    if (/^o\d$/.test(k)) { s.got = buy(s.street, offers(s.street, s.list, s.tip)[Number(k[1])], s.list); s.phase = 'end'; done.push(s.got); api.hold(true); if (s.got.hits.length) { s.got.hits.forEach((_, i) => snd.hit(i)); api.settings.buzz([90, 60, 90]); } else snd.good(); }
    if (k === 'next') { api.hold(false); if (s.i === JOBS - 1) { over = true; api.finish(); return; } load(s.i + 1); return; } S.show(s);
  }
  return {
    start({ step, seed }) { o = STEPS[step]; jobs = makeJobs(seed); done = []; over = false; load(0); },
    key(e) { const n = Number(e.key) - 1; if (s.phase === 'list' && Object.keys(ITEMS)[n]) use(Object.keys(ITEMS)[n]); if (s.phase === 'offers' && n >= 0 && n < 3) use('o' + n); },
    tick(dt) { S.v.still = api.settings.still; S.draw(dt); },
    hint() { return S.point(s.phase === 'end' ? 'next' : s.phase === 'offers' ? 'o0' : needs(s.street).find((k) => !s.list.includes(k)) || 'send'); },
    async end() { over = true; await api.pause(200); const r = summary(done); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.hits || r.why === 'blank' ? LATER.bad : LATER.good, facts: [`Streets: ${r.n}. The city paid ${r.paid} in game money.`, 'Swap roles: one of you now plays the cheapest company. Why did you leave things out?'] }; },
  };
}
function demo(root) {
  const S = scene(root), plan = [[0.9, 'trace', 'Read the notice. Tick what the street needs.'], [1.8, 'radar', 'Read the notice. Tick what the street needs.'], [2.8, 'send', 'Send your request.'], [4.2, 'o0', 'Now every offer means the same work.']]; let was = 9, at = 0, s;
  return (t) => { if (t < was) { s = { i: 0, street: makeJobs(1)[0], phase: 'list', list: [], got: null }; at = 0; S.show(s); } const dt = Math.max(0, t - was); was = t; while (at < 4 && t > plan[at][0]) { const k = plan[at][1]; if (k === 'send') s.phase = 'offers'; else if (k === 'o0') { s.got = buy(s.street, offers(s.street, s.list)[0], s.list); s.phase = 'end'; } else s.list = flip(s.list, k); S.show(s); at++; } S.draw(dt || 0.016); if (at > 3) return { say: 'Did the list cover every line?' }; const q = plan[at]; return { ...S.point(q[1]), down: t > q[0] - 0.2, say: q[2] }; };
}
mountGame({ level: 4, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
