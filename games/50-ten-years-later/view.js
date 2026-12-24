import { mountGame } from '../../shared/shell.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { CHOICES, EVENTS, SECONDS, STEPS, TEXT } from './data.js';
import { newGame, choose, fillRest, isOver, age, calmStreet, summary } from './logic.js';

const NOTES = [262, 294, 330, 392, 440, 523];
const snd = {
  pick: (i) => { tone({ f: NOTES[i], dur: 0.7, type: 'triangle', gain: 0.12 }); tone({ f: NOTES[i] * 1.5, dur: 0.9, gain: 0.05, wait: 0.08 }); },
  year: (y) => tone({ f: NOTES[y % 6] / 2, dur: 0.6, type: 'triangle', gain: 0.08 }),
  good: () => [392, 494, 587].forEach((f, i) => tone({ f, dur: 0.6, type: 'triangle', gain: 0.08, wait: i * 0.1 })),
  bad: () => { tone({ f: 147, to: 130, dur: 0.9, type: 'triangle', gain: 0.18 }); noise({ f: 300, to: 180, q: 0.7, dur: 0.5, gain: 0.2 }); },
};

async function makeWorld() {
  const flat = new URLSearchParams(location.search).has('flat');
  if (!flat) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (gl) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return (await import('./world3d.js')).createWorld(); }
    } catch (e) { console.warn('3D is not available, using the flat street.', e); }
  }
  return (await import('./world2d.js')).createWorld();
}
const world = await makeWorld(); // one world, moved between the demo and the game

const card = (g) => {
  const c = CHOICES[g.at], opts = [['care', c.care, g.coins < 1], ['quick', c.quick, false]]; if (g.swap[g.at]) opts.reverse();
  return `<p class="q"><b>${g.at + 1} of 4</b> ${c.ask}</p><div class="opts">${opts.map(([k, text, off]) => `<button data-k="${k}" ${off ? 'disabled' : ''}><span>${text}</span><small>${off ? TEXT.noCoins : k === 'care' ? 'Costs more today' : 'Free today'}</small></button>`).join('')}</div>
    ${STEPS[g.step].coins < 4 ? `<p class="coins">${TEXT.coins(g.coins)}</p>` : ''}${g.busy ? `<p class="news">${TEXT.news} ${EVENTS[g.busy].news}.</p>` : ''}`;
};

function create(root, api) {
  root.innerHTML = '<div class="place"></div><div class="deck"></div>';
  const place = root.querySelector('.place'), deck = root.querySelector('.deck');
  let g = newGame(0, 1), state = calmStreet(), view = { open: 1, lift: 0.5 };
  const show = () => { deck.innerHTML = card(g); };
  deck.onclick = (e) => {
    const b = e.target.closest('[data-k]'); if (!b || b.disabled || isOver(g)) return;
    g = choose(g, b.dataset.k === 'care'); snd.pick(g.at); api.settings.buzz(12);
    if (isOver(g)) { deck.innerHTML = ''; api.finish(); } else show();
  };
  return {
    start({ step, seed, team }) { g = newGame(step, seed); state = calmStreet(); view = { open: 1, lift: 0.5 }; show(); if (team) api.say(TEXT.team, 4); },
    tick(dt) { if (world.el.parentNode !== place) place.append(world.el); world.set(state, g.picks, view, api.settings.still); world.frame(dt); },
    hint() { const b = deck.querySelector('[data-k]:not(:disabled)')?.getBoundingClientRect(), a = root.getBoundingClientRect(); return b && { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height * 0.6 }; },
    async end() {
      g = fillRest(g); const years = age(g);
      deck.innerHTML = '<div class="year"><b>Today</b><p>The trench is closed. The road is open.</p></div>';
      view = { open: 0, lift: 0 }; await api.pause(1500);
      for (const y of years) {
        state = y; snd.year(y.year); if (y.event) setTimeout(y.event.good ? snd.good : snd.bad, 150);
        deck.innerHTML = `<div class="year ${y.event ? (y.event.good ? 'fine' : 'hard') : ''}"><b>Year ${y.year}</b><p aria-live="polite">${y.event ? y.event.text : ''}</p></div>`;
        await api.pause(y.event ? 3400 : 750);
      }
      view = { open: 1, lift: 1 }; state = { ...state, closed: false, wet: false };
      deck.innerHTML = `<div class="year"><b>Year 10</b><p>${TEXT.end}</p></div>`; await api.pause(3600);
      const r = summary(g, years);
      const list = CHOICES.map((c) => `Year ${EVENTS[c.id].year}: ${EVENTS[c.id][g.picks[c.id] ? 'good' : 'bad']}`);
      return { headline: r.headline, why: r.why, meters: r.meters, facts: [`Coins paid at the start: ${r.early}. Coins paid later: ${r.late}. Days the road was shut: ${r.days}.`, ...list.sort((a, b) => parseInt(a.slice(5), 10) - parseInt(b.slice(5), 10))] };
    },
  };
}

function demo(root) {
  root.innerHTML = '<div class="place"></div><div class="deck"></div>'; root.classList.add('is-demo');
  const place = root.querySelector('.place'), deck = root.querySelector('.deck'); place.append(world.el);
  const base = { ...newGame(0, 1), swap: [false, false, false, false] }; deck.innerHTML = card(base); let was = 0;
  return (t) => {
    const dt = Math.max(0, Math.min(0.1, t - was)); was = t;
    const aged = t > 2.6, y = Math.min(10, Math.floor((t - 2.6) * 5));
    const s = aged ? { ...calmStreet(), patches: 1 + y * 0.6, cracks: y * 0.3, trees: 1 + y * 0.04 } : calmStreet();
    world.set(s, t > 1.7 ? { space: false } : {}, { open: aged ? 0 : 1, lift: aged ? 0 : 0.5 }, false); world.frame(dt || 0.016);
    if (aged) { const h = `<div class="year"><b>Year ${y}</b></div>`; if (deck.innerHTML !== h) deck.innerHTML = h; return { say: '…then watch ten years pass.' }; }
    if (!deck.querySelector('.q')) deck.innerHTML = card(base);
    const b = deck.querySelectorAll('[data-k]')[1].getBoundingClientRect(), a = root.getBoundingClientRect();
    return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height * 0.55, down: t > 1.5, say: 'Tap one answer, four times…' };
  };
}

mountGame({ level: 6, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
