import { mountGame } from '../../shared/shell.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { ASK_COST, CARDS, KINDS, LATER, SECONDS, STEPS, TEXT } from './data.js';
import { newGame, current, isOver, ask, answer, canPlay, summary } from './logic.js';
import { TABLE, CHAI, HELMET, PENCIL, MARK, doodle } from './art.js';

const snd = {
  deal: () => noise({ f: 1800, to: 3200, q: 0.8, dur: 0.12, gain: 0.22 }),
  rule: () => { noise({ f: 220, to: 120, q: 0.8, dur: 0.18, gain: 0.8 }); tone({ f: 130, to: 80, dur: 0.16, gain: 0.3 }); },
  help: () => { noise({ f: 3200, q: 3, dur: 0.08, gain: 0.25 }); noise({ f: 3800, q: 3, dur: 0.16, gain: 0.25, wait: 0.1 }); },
  miss: () => { tone({ f: 330, to: 300, dur: 0.2, type: 'triangle', gain: 0.12 }); tone({ f: 262, to: 235, dur: 0.35, type: 'triangle', gain: 0.12, wait: 0.2 }); },
  scold: () => { for (let i = 0; i < 5; i++) noise({ f: 1400 + i * 300, q: 1.5, dur: 0.07, gain: 0.25, wait: i * 0.05 }); },
};
const tilt = (i) => [-1.6, 1.1, -0.7, 1.8, -1.2, 0.8][i % 6];

function table(root) {
  root.innerHTML = `${TABLE}${CHAI}${HELMET}${PENCIL}<div class="board"><ol class="road" aria-label="The street so far">${'<li></li>'.repeat(CARDS)}</ol><div class="excuse"></div><div class="hand"></div></div>`;
  const $ = (s) => root.querySelector(s);
  return {
    $,
    road(g) {
      $('.road').querySelectorAll('li').forEach((li, i) => { const p = g.plays[i]; li.className = p ? `k-${p.kind}` : i === g.at ? 'now' : ''; li.innerHTML = p ? `${MARK[p.kind]}<span class="sr">${KINDS[p.kind].label}</span>` : `<span>${i + 1}</span>`; });
    },
    excuse(g) {
      const c = current(g), ex = $('.excuse');
      ex.style.setProperty('--tilt', `${tilt(g.at)}deg`);
      ex.innerHTML = `<p class="who">${doodle(c.id)}<span>${g.at ? `The ${c.who}` : TEXT.reader(c.who)}</span></p><p class="says">${g.asked ? c.says : c.short}</p>${g.asked ? '' : `<button class="askwhy">${TEXT.ask}</button>`}`;
    },
    hand(g) {
      $('.hand').className = 'hand';
      $('.hand').innerHTML = `${g.at ? (Number.isFinite(g.stamps) ? '<p class="vote"></p>' : '') : `<p class="vote">${TEXT.vote}</p>`}${current(g).options.map((o, i) => `<button class="answer" data-k="${o.kind}" style="--tilt:${tilt(i + 1)}deg" ${canPlay(g, o.kind) ? '' : 'disabled'}>${o.text}${canPlay(g, o.kind) ? '' : `<small>${TEXT.noStamps}</small>`}</button>`).join('')}`;
    },
    reply(o, last) {
      $('.hand').className = 'hand replied';
      $('.hand').innerHTML = `<div class="played k-${o.kind}"><p>${o.text}</p><p class="kind">${MARK[o.kind]}<b>${KINDS[o.kind].label}</b></p></div><p class="reply" role="status">${o.reply}</p><button class="btn main next">${last ? 'See the street' : 'Next excuse'}</button>`;
    },
  };
}

function create(root, api) {
  const T = table(root); let g = newGame(1), locked = true;
  const showStamps = () => { if (Number.isFinite(g.stamps)) T.$('.vote')?.append(` Agreements left: ${g.stamps}.`); };
  function deal() {
    locked = false; T.road(g); T.excuse(g); T.hand(g); showStamps(); snd.deal();
    T.$('.askwhy')?.addEventListener('click', () => { g = ask(g); api.lose(ASK_COST); T.excuse(g); snd.deal(); });
  }
  T.$('.hand').onclick = (e) => {
    const next = e.target.closest('.next');
    if (next) { api.hold(false); if (isOver(g)) api.finish(); else deal(); return; }
    const k = e.target.closest('.answer')?.dataset.k;
    if (!k || locked || !canPlay(g, k)) return;
    locked = true; api.hold(true);
    const c = current(g), o = c.options.find((x) => x.kind === k);
    g = ask(g); T.excuse(g); g = answer(g, k); T.road(g);
    T.reply(o, isOver(g)); snd[k](); api.settings.buzz(k === 'rule' ? [15, 30, 60] : 15);
    T.$('.next').focus({ preventScroll: true });
  };
  return {
    start({ step, seed }) { g = newGame(seed, step); deal(); },
    key(e) { const b = root.querySelectorAll('.answer')[Number(e.key) - 1]; if (b) b.click(); },
    hint() { const el = T.$('.next') || T.$('.askwhy') || T.$('.answer'); if (!el) return null; const b = el.getBoundingClientRect(), a = root.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height * 0.7 }; },
    async end() {
      locked = true; if (!isOver(g)) { api.say('Time! The tea is cold.', 2); await api.pause(1500); }
      const r = summary(g);
      return {
        headline: r.headline, why: r.why, meters: r.meters, later: LATER[r.later],
        facts: [`Rules changed: ${r.count.rule}. Favours for today: ${r.count.help}.`, `Wrong problem: ${r.count.miss}. Blame: ${r.count.scold}.`, 'This is one result for the whole street, not for one player.', 'Before you play again, swap roles: pass the reader’s seat to the left.'],
      };
    },
  };
}

function demo(root) {
  const T = table(root); root.classList.add('is-demo'); const g = newGame(4, 0);
  g.cards[0] = { ...g.cards.find((c) => c.id === 'operator') || g.cards[0] };
  g.cards[0].options = ['help', 'miss', 'rule', 'scold'].map((k) => g.cards[0].options.find((o) => o.kind === k));
  T.road(g); T.excuse(g); T.hand(g); let shown = 0;
  return (t) => {
    const want = t > 3 ? 1 : 0;
    if (want !== shown) { shown = want; if (want) { const o = current(g).options.find((x) => x.kind === 'help'); const h = answer(g, 'help'); T.road(h); T.reply(o); } else { T.road(g); T.hand(g); } }
    const mid = (s) => { const el = T.$(s); if (!el) return {}; const b = el.getBoundingClientRect(), a = root.getBoundingClientRect(); return { x: b.left - a.left + b.width * 0.6, y: b.top - a.top + b.height * 0.6 }; };
    if (t < 1.7) return { ...mid('.says'), down: false, say: 'One player reads the excuse aloud.' };
    if (t < 3) return { ...mid('[data-k=help]'), down: t > 2.5, say: 'The others vote, then tap one answer.' };
    return { say: 'See what the person says back.' };
  };
}

mountGame({ level: 4, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, soloOff: true, steps: STEPS, learn: LEARN, create, demo });
