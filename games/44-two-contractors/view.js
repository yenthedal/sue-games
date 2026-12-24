import { mountCase } from '../../shared/case.js';
import { middle } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { ASKS, CARDS, CASE, NOW, REVEAL, REWIND, SECONDS, STEPS, TEXT, UNSURE, YES } from './data.js';
import { begin, reveal, say, split, timeUp, told, vote } from './logic.js';
import { section, street } from './art.js';

function scene(root) {
  root.innerHTML = `<div class="duo"><section class="firm a" aria-label="${TEXT.a}"></section><div class="mid"></div><section class="firm b" aria-label="${TEXT.b}"></section></div>`;
  const E = { a: root.querySelector('.a'), b: root.querySelector('.b') }, mid = root.querySelector('.mid'); let last = '';
  return { at(k) { const el = root.querySelector(`[data-k="${k}"]`); el?.scrollIntoView?.({ block: 'nearest' }); return el ? middle(el, root) : null; },
    street(s) { const r = mid.getBoundingClientRect(), tall = r.height > r.width, name = s.careful === true ? (s.step ? TEXT.later : TEXT.someone) : told(s) ? TEXT.nobody : '', key = `${tall}${name}`; if (key !== last) { last = key; mid.innerHTML = street(name, tall); } },
    show(s) {
      for (const side of ['a', 'b']) {
        const head = `<h2>${TEXT[side]}</h2>`, btn = (i, t, on) => `<button data-k="${side}${i}"${on === undefined ? '' : ` aria-pressed="${on}"`}>${t}</button>`; let h;
        if (s.careful !== null) h = head;
        else if (!told(s)) h = `${head}<p>${CARDS[s.step][side]}</p>${s.said[side] === null ? `<p><b>${TEXT.secret}</b></p><div>${btn(0, YES)}${btn(1, UNSURE)}</div>` : `<p role="status"><b>${TEXT.wait}</b></p>`}`;
        else { const a = ASKS[s.ask]; h = `${head}<p>${s.ask === 'first' ? `<b>${REVEAL[reveal(s)]}</b> ` : ''}${a.text}</p><p role="status"><b>${split(s) ? TEXT.other : TEXT.both}</b></p><div>${a.options.map((q, i) => btn(i, q.text, s.pick[side] === i)).join('')}</div>`; }
        E[side].innerHTML = h;
      }
      this.street(s);
    } };
}
function create(root, api) {
  let s = begin(0), over = false; const S = scene(root); S.show(s);
  function use(side, i) { if (over) return; const was = s; s = told(s) ? vote(s, side, i) : say(s, side, i); if (s === was) return; noise({ f: 1700, q: 0.8, dur: 0.07, gain: 0.12 }); if (!told(was) && told(s)) { tone({ f: 260, dur: 0.16, type: 'sine', gain: 0.1 }); api.settings.buzz(25); } if (s.careful !== null) { over = true; api.finish(); } S.show(s); }
  root.addEventListener('click', (e) => { const k = e.target.closest?.('[data-k]')?.dataset.k; if (k) use(k[0], Number(k[1])); });
  return {
    start({ step }) { s = begin(step); over = false; S.show(s); },
    key(e) { const k = { q: ['a', 0], w: ['a', 1], o: ['b', 0], p: ['b', 1] }[e.key.toLowerCase()]; if (k) use(...k); },
    tick() { S.street(s); },
    hint() { return S.at(told(s) ? 'b0' : s.said.b === null ? 'b1' : 'a1'); },
    async end() { over = true; if (s.careful === null) { api.say(TEXT.timeout, 2.6); s = timeUp(s); S.show(s); await api.pause(1400); } await api.pause(1400); return s; },
  };
}
function demo(root) {
  const S = scene(root), plan = [[1, 'b', 1], [2.1, 'a', 1], [3.5, 'b', 0], [4.5, 'a', 0]]; let was = 9, at = 0, s;
  return (t) => { if (t < was) { s = begin(0); at = 0; S.show(s); } was = t; while (at < 4 && t > plan[at][0]) { const [, side, i] = plan[at++]; s = told(s) ? vote(s, side, i) : say(s, side, i); S.show(s); } S.street(s); const n = plan[Math.min(at, 3)]; return { ...(S.at(n[1] + n[2]) || { x: -99, y: -99 }), down: at < 4 && t > n[0] - 0.2, say: at < 2 ? 'Each side answers alone.' : 'Then both sides choose together.' }; };
}
mountCase({ TEXT, STEPS, SECONDS, CASE, REWIND, NOW, LEARN, create, demo, soloOff: true, look: (el, id) => { el.innerHTML = section(id); } });
