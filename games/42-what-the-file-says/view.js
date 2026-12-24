import { mountCase } from '../../shared/case.js';
import { panes, middle } from '../../shared/kit.js';
import { noise, tone } from '../../shared/sound.js';
import { LEARN } from './learn.js';
import { ASKS, CASE, NOW, REWIND, SECONDS, STEPS, TEXT } from './data.js';
import { begin, choose, KEYS, paper, take, timeUp } from './logic.js';
import { desk, section } from './art.js';

function scene(root, on) {
  const B = panes(root, on);
  return { ...B, at(k) { const el = B.pic.querySelector(`[data-paper="${k}"]`); return el ? middle(el, root) : null; },
    show(s) {
      if (B.pic.dataset.step !== String(s.step) || !B.pic.firstElementChild) { B.pic.innerHTML = desk(s); B.pic.dataset.step = s.step; } else B.pic.querySelectorAll('[data-paper]').forEach((b) => { const k = b.dataset.paper; b.classList.toggle('up', s.up === k); b.classList.toggle('read', s.read.includes(k)); b.setAttribute('aria-pressed', s.up === k); });
      B.pic.querySelector('.mark')?.remove(); if (s.careful !== null) { B.pic.insertAdjacentHTML('beforeend', `<div class="mark">${s.careful ? TEXT.no : TEXT.yes}</div>`); B.side.innerHTML = ''; return; }
      const a = ASKS[s.ask]; B.side.innerHTML = `<p class="ask" role="status">${a.text}</p><div class="btns">${a.options.map((q, i) => `<button data-k="o${i}">${q.text}</button>`).join('')}</div>${s.read.length ? `<ul aria-label="${TEXT.notes}">${s.read.map((k) => `<li><b>${paper(k, s.step).name}:</b> ${paper(k, s.step).note}</li>`).join('')}</ul>` : `<p><b>${TEXT.start}</b></p>`}`;
    } };
}
function create(root, api) {
  let s = begin(0), over = false; const S = scene(root, (k) => { if (/^o\d$/.test(k)) pick(Number(k[1])); }); S.show(s);
  const rustle = () => noise({ f: 2300, to: 1500, q: 0.7, dur: 0.13, gain: 0.12 });
  function pick(i) { if (over) return; s = choose(s, i); if (s.careful !== null) { over = true; tone({ f: 105, to: 70, dur: 0.12, type: 'triangle', gain: 0.3 }); api.settings.buzz(35); api.finish(); } else rustle(); S.show(s); }
  const touch = (k) => { if (over) return; s = take(s, k); rustle(); S.show(s); }; S.pic.addEventListener('click', (e) => { const b = e.target.closest('[data-paper]'); if (b) touch(b.dataset.paper); });
  return {
    start({ step, team }) { s = begin(step); over = false; S.pic.innerHTML = ''; S.show(s); if (team) api.say(TEXT.team, 4); },
    key(e) { const n = Number(e.key) - 1; if (KEYS[n]) touch(KEYS[n]); if (e.key === 'c' || e.key === 'C') pick(0); if (e.key === 'a' || e.key === 'A') pick(1); },
    tick() { root.classList.toggle('still', !!api.settings.still); },
    hint() { return S.at('list'); },
    async end() { over = true; if (s.careful === null) { api.say(TEXT.timeout, 2.4); s = timeUp(s); S.show(s); await api.pause(1200); } await api.pause(1500); return s; },
  };
}
function demo(root) {
  const S = scene(root), plan = [[0.8, 'list'], [2, 'list'], [2.5, 'slip'], [3.8, 'slip']]; let was = 9, at = 0, s;
  return (t) => { if (t < was) { s = begin(0); at = 0; S.pic.innerHTML = ''; S.show(s); } was = t; while (at < 4 && t > plan[at][0]) { s = take(s, plan[at][1]); at++; S.show(s); } if (at < 4) return { ...S.at(plan[at][1]), down: t > plan[at][0] - 0.2, say: at < 2 ? 'Tap a paper to read it.' : 'Do the papers agree?' }; return { ...S.point('o0'), down: false, say: 'Then accept the record, or check the pipe.' }; };
}
mountCase({ TEXT, STEPS, SECONDS, CASE, REWIND, NOW, LEARN, create, demo, look: (el, id) => { el.innerHTML = section(id); } });
