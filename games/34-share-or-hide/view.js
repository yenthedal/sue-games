import { mountGame, fitCanvas } from '../../shared/shell.js';
import { panes } from '../../shared/kit.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { ASK_AFTER, LATER, OWNERS, RULES, SECONDS, STEPS, TEXT, WHY, YEARS } from './data.js';
import { playYear, summary } from './logic.js';
import { draw } from './art.js';

const snd = { cloth: () => noise({ f: 1100, to: 700, q: 0.7, dur: 0.16, gain: 0.17 }), stitch: () => [0, 0.09, 0.18].forEach((w) => noise({ f: 3600, q: 5, dur: 0.03, gain: 0.3, wait: w })), hit: (i) => { noise({ f: 1900, to: 500, q: 0.9, dur: 0.3, gain: 0.26, wait: i * 0.3 }); tone({ f: 146, to: 104, dur: 0.35, type: 'triangle', gain: 0.18, wait: i * 0.3 }); }, good: () => [330, 415, 494].forEach((f, i) => tone({ f, dur: 0.24, type: 'sine', gain: 0.15, wait: i * 0.13 })) };
function scene(root, on) {
  const B = panes(root, on), v = { votes: null, res: null, show: 0, t: 0, lift: 0, still: false, turn: -1 }, c = fitCanvas(B.pic);
  return { ...B, v, draw(dt) { v.t += dt; if (v.res) v.show = v.still ? 9 : v.show + dt; if (c.size.w) draw(c.ctx, v, c.size.w, c.size.h); },
    show(s) {
      const o = OWNERS[s.who], h = `<div>${TEXT.year(s.year)}${s.rule ? ` &middot; ${RULES[s.rule].name}` : ''}</div>`; v.turn = s.phase === 'pass' || s.phase === 'vote' ? s.who : -1; if (s.phase !== 'res') { v.votes = null; v.res = null; v.show = 0; } else { v.votes = s.res.votes; v.res = s.res; }
      if (s.phase === 'pass') B.side.innerHTML = `${h}<h2>${TEXT.pass(o.name)}</h2><p>${TEXT.away} ${s.who ? '' : s.talk ? TEXT.talk : TEXT.quiet}</p>${s.who || s.year > 1 ? '' : `<p>${TEXT.people}</p>`}<button data-k="ready">${TEXT.ready}</button>`;
      if (s.phase === 'vote') B.side.innerHTML = `${h}<h2>${o.name}</h2><p>"${o.fear}"</p><div class="pair"><button data-k="share">${TEXT.share}<small>${TEXT.shareNote(s.rule)}</small></button><button class="r" data-k="hide">${TEXT.hide}<small>${TEXT.hideNote(s.rule)}</small></button></div>`;
      if (s.phase === 'res') { const r = s.res; B.side.innerHTML = `${h}<h2>${TEXT.res}: ${r.total}</h2><div role="status"><p>${TEXT.hits(r.hits)} ${r.stolen.map((i, q) => (q ? TEXT.theft2 : TEXT.theft)(OWNERS[i].name)).join(' ')}</p></div><div class="tab">${OWNERS.map((q, i) => `<span>${q.name}</span><span>${r.votes[i] ? TEXT.shared : `<b>${TEXT.hid}</b>`}</span><span>${r.cost[i]}</span>`).join('')}</div><button data-k="next">${s.year === YEARS ? TEXT.end : s.year === ASK_AFTER ? TEXT.rule : TEXT.next}</button>`; }
      if (s.phase === 'rule') B.side.innerHTML = `${h}<h2>${TEXT.rule}</h2><p>${TEXT.ruleAsk}</p>${s.menu.map((k) => `<button data-k="${k}">${RULES[k].name}<small>${RULES[k].text}</small></button>`).join('')}`;
      if (s.phase === 'told') B.side.innerHTML = `${h}<h2>${RULES[s.rule].name}</h2><p role="status">${RULES[s.rule].next}</p><button data-k="go">${TEXT.next}</button>`; B.side.scrollTop = 0;
    } };
}
function create(root, api) {
  let s, o = { step: 0, seed: 1 }, done = [], over = false; const S = scene(root, use), fresh = () => { done = []; s = { phase: 'pass', who: 0, year: 1, votes: [], rule: null, talk: STEPS[o.step].talk, menu: [['open', 'club', 'word'], ['word', 'open', 'club'], ['club', 'word', 'open']][o.seed % 3] }; S.show(s); }; fresh();
  const year = () => { api.hold(false); if (s.year === YEARS) { over = true; api.finish(); return false; } Object.assign(s, { phase: 'pass', year: s.year + 1, who: 0, votes: [] }); return true; };
  function use(k) {
    if (over) return; if (k === 'ready') { s.phase = 'vote'; snd.cloth(); }
    if (k === 'share' || k === 'hide') { snd.stitch(); s.votes = [...s.votes, k === 'share']; if (s.votes.length < 4) { s.who += 1; s.phase = 'pass'; } else { s.res = playYear({ step: o.step, seed: o.seed, year: s.year, votes: s.votes, rule: s.rule }); done.push(s.res); s.phase = 'res'; api.hold(true); if (s.res.hits) { for (let i = 0; i < s.res.hits; i++) snd.hit(i); api.settings.buzz([80, 60, 80]); } else snd.good(); } }
    if (k === 'next') { if (s.year === ASK_AFTER && !s.rule) { s.phase = 'rule'; api.hold(false); } else if (!year()) return; snd.cloth(); } if (RULES[k]) { s.rule = k; s.phase = 'told'; snd.stitch(); } if (k === 'go' && !year()) return; S.show(s);
  }
  return {
    start(opts) { o = { step: opts.step, seed: opts.seed }; over = false; S.v.lift = 0; fresh(); },
    key(e) { const k = { 1: 0, 2: 1, 3: 2 }[e.key]; if (k === undefined) return; if (s.phase === 'vote' && k < 2) use(['share', 'hide'][k]); if (s.phase === 'rule') use(s.menu[k]); },
    tick(dt) { S.v.still = api.settings.still; S.draw(dt); },
    hint() { return S.point({ pass: 'ready', vote: 'share', res: 'next', rule: 'club', told: 'go' }[s.phase]); },
    async end() { over = true; S.v.res = null; S.v.votes = null; for (let i = 1; i <= 10; i++) { S.v.lift = i / 10; await api.pause(40); } await api.pause(1000); const r = summary(done); return { headline: r.headline, why: WHY[r.why], meters: r.meters, later: r.why === 'club' || r.why === 'luck' ? LATER.good : LATER.bad, facts: [done.map((d) => `Year ${d.year}: ${d.total}`).join(', ') + '. This is what the whole street paid.', 'Swap owners and play again. Does the new owner vote like the old one?'] }; },
  };
}
function demo(root) {
  const S = scene(root), plan = [[0.8, 'ready'], [2, 'hide'], [9, '']]; let was = 9, at = 0, s;
  return (t) => { if (t < was) { s = { phase: 'pass', who: 2, year: 1, votes: [], rule: null, talk: true }; at = 0; S.show(s); } const dt = Math.max(0, t - was); was = t; if (t > plan[at][0]) { const k = plan[at][1]; if (k === 'ready') s.phase = 'vote'; else { s.phase = 'res'; s.res = playYear({ step: 0, seed: 2, year: 1, votes: [true, true, false, true], rule: null }); } S.show(s); at++; } S.draw(dt || 0.016); if (at === 0) return { ...S.point('ready'), down: t > 0.6, say: 'Pass the device. Each owner votes alone.' }; if (at === 1) return { ...S.point('hide'), down: t > 1.8, say: 'Share your map, or hide it?' }; return { say: t < 3.6 ? 'Power hid its line. The digger found it.' : 'Look at what the whole street pays.' }; };
}
mountGame({ level: 4, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
