import { mountCase } from '../../shared/case.js';
import { LEARN } from './learn.js';
import { tone } from '../../shared/sound.js';
import { ASKS, CASE, LOOK, NOW, REWIND, SECONDS, STEPS, TEXT } from './data.js';
import { begin, choose, timeUp } from './logic.js';
import { scene, icon } from './art.js';

const drip = () => tone({ f: 900, to: 520, dur: 0.09, gain: 0.05 });

function desk(root) {
  root.innerHTML = `<div class="view">${scene()}</div><div class="desk"><p class="ask" aria-live="polite"></p>
    <div class="looks">${LOOK.map((l) => `<button data-l="${l.id}">${icon(l.id)}<span>${l.name}</span></button>`).join('')}</div><div class="choices"></div></div>`;
  const $ = (s) => root.querySelector(s);
  return { $, ask(k) { const a = ASKS[k]; $('.ask').textContent = a.text; $('.choices').innerHTML = a.options.map((o, i) => `<button class="btn" data-i="${i}">${o.text}</button>`).join(''); } };
}

function create(root, api) {
  const D = desk(root); let s = begin(0), wait = 1;
  D.ask(s.ask);
  D.$('.looks').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; D.$('.ask').textContent = LOOK.find((l) => l.id === b.dataset.l).text; b.classList.add('seen'); };
  D.$('.choices').onclick = (e) => {
    const b = e.target.closest('button'); if (!b || s.told !== null) return;
    const before = s.ask; s = choose(s, Number(b.dataset.i));
    if (s.told !== null) api.finish(); else if (s.ask !== before) D.ask(s.ask);
  };
  return {
    start({ step, team }) { s = begin(step); D.ask(s.ask); root.querySelectorAll('.seen').forEach((x) => x.classList.remove('seen')); if (team) api.say(TEXT.team, 5); },
    tick(dt) { wait -= dt; if (wait <= 0 && s.told === null) { drip(); wait = 1.1 + Math.random() * 1.2; } },
    hint() { const el = root.querySelector('.looks button:not(.seen)') || D.$('.choices button'), b = el.getBoundingClientRect(), a = root.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height * 0.6 }; },
    async end() { const late = s.told === null; s = timeUp(s); if (late) { api.say(TEXT.timeout, 3); await api.pause(2600); } return { ...s, careful: s.told }; },
  };
}

function demo(root) {
  const D = desk(root); D.ask('first'); root.classList.add('is-demo');
  const mid = (s) => { const b = D.$(s).getBoundingClientRect(), a = root.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height * 0.6 }; };
  return (t) => {
    D.$('.ask').textContent = t > 1 && t < 3 ? LOOK[0].text : TEXT.scene;
    return t < 3 ? { ...mid('[data-l=phone]'), down: t > 1, say: 'Tap to hear each side.' } : { ...mid(`[data-i="${t < 4 ? 0 : 1}"]`), down: false, say: 'Then choose what to do first.' };
  };
}

const look = (el, change) => { el.innerHTML = scene({ reveal: true, change }); };
mountCase({ TEXT, STEPS, SECONDS, CASE, REWIND, NOW, LEARN, create, demo, look });
