import { mountGame } from '../../shared/shell.js';
import { LEARN } from './learn.js';
import { tone, noise } from '../../shared/sound.js';
import { LATER, PHONE, SAY, SECONDS, STEPS, TEXT, TOOLS, VOICES } from './data.js';
import { newState, act, pass, summary } from './logic.js';
import { sceneSvg, TOOL_ART } from './art.js';

const snd = {
  clunk: () => { tone({ f: 190, to: 90, dur: 0.35, type: 'triangle', gain: 0.4 }); tone({ f: 1250, to: 900, dur: 0.5, gain: 0.08 }); },
  idle: () => tone({ f: 46, to: 40, dur: 0.5, type: 'sawtooth', gain: 0.045 }),
  heart: () => { tone({ f: 62, to: 40, dur: 0.16, gain: 0.4 }); tone({ f: 56, to: 38, dur: 0.18, gain: 0.3, wait: 0.2 }); },
  soil: () => noise({ f: 350, to: 160, q: 0.6, dur: 0.4, gain: 0.4 }),
  tape: () => noise({ f: 2600, to: 4200, q: 2, dur: 0.5, gain: 0.18 }),
  shutter: () => { noise({ f: 3500, dur: 0.04, gain: 0.3 }); noise({ f: 2200, dur: 0.05, gain: 0.3, wait: 0.09 }); },
  ring: () => { for (const w of [0, 0.25]) tone({ f: 440, dur: 0.18, gain: 0.07, wait: w }); },
  board: () => { noise({ f: 700, to: 300, dur: 0.12, gain: 0.5 }); noise({ f: 600, to: 250, dur: 0.12, gain: 0.4, wait: 0.2 }); },
  dump: () => noise({ f: 260, to: 90, q: 0.4, dur: 1.6, gain: 0.6 }),
};
let uid = 0;

function trench(root) {
  root.insertAdjacentHTML('beforeend', `${sceneSvg(`t${uid++}`)}<div class="voice"></div>
    <div class="tools">${TOOLS.map((t) => `<button class="tool" data-t="${t.id}"><svg viewBox="0 0 64 64" aria-hidden="true">${TOOL_ART[t.id]}</svg><span>${t.name}</span></button>`).join('')}</div>`);
  const $ = (s) => root.querySelector(s), svg = $('.pov');
  const spots = {};
  for (const [k, x, y, w, h, label] of [['scratch', 335, 290, 130, 96, 'Look at the scratch'], ['post', 532, 84, 72, 104, 'Look at the marker post']]) {
    const b = document.createElement('button'); b.className = `spot ${k}-spot`; b.setAttribute('aria-label', label); root.append(b); spots[k] = { b, x, y, w, h };
  }
  /** Pixel place of a point in the drawing, for any screen shape. */
  const at = (x, y) => { const W = root.clientWidth, H = root.clientHeight, k = Math.max(W / 800, H / 600); return { x: W / 2 + (x - 400) * k, y: H / 2 + (y - 300) * k, k }; };
  const place = () => { for (const { b, x, y, w, h } of Object.values(spots)) { const p = at(x, y); Object.assign(b.style, { left: `${p.x}px`, top: `${p.y}px`, width: `${Math.max(48, w * p.k)}px`, height: `${Math.max(48, h * p.k)}px` }); } };
  new ResizeObserver(place).observe(root); place();
  return {
    $, svg, spots, at,
    paint(s) {
      $('.fill').style.transform = `translateY(${(1 - s.soil) * 330}px)`; $('.fill').style.opacity = s.soil > 0.02 ? 1 : 0;
      svg.classList.toggle('has-board', s.board); svg.classList.toggle('has-tape', s.taped);
    },
    voice(t) { const v = $('.voice'); v.textContent = t; v.classList.toggle('on', !!t); },
  };
}

function create(root, api) {
  const T = trench(root);
  root.insertAdjacentHTML('beforeend', `<div class="phone" hidden><div class="screen"></div></div><div class="finder" hidden><div class="frame"></div><button class="btn main shoot">Take photo</button></div>`);
  const phone = T.$('.phone'), screen = T.$('.screen'), finder = T.$('.finder'), frame = T.$('.frame');
  let s = newState(), t = 0, spoke = 0, beat = 0, zoom = 0, frameAt = { x: 0, y: 0 }, ending = false;

  const tell = (k, secs = 3) => api.say(SAY[k], secs);
  function done() { if (s.done && !ending) { ending = true; close(); api.finish(); } }
  function close() { phone.hidden = true; finder.hidden = true; root.classList.remove('busy'); }
  function doIt(action) {
    const r = act(s, action); s = r.state; T.paint(s);
    if (r.event === 'cover') { snd.soil(); api.settings.buzz(30); }
    if (r.event === 'board') { snd.board(); api.settings.buzz(25); tell('board'); }
    if (r.event === 'tape') { snd.tape(); tell('tape'); }
    if (r.event === 'number') { snd.ring(); tell('number'); }
    if (r.event === 'brushed') { snd.soil(); tell('brushed', 1.4); }
    if (r.event === 'look') { zoom = 2.6; tell('look', 4.5); }
    if (r.event === 'photoOk') { snd.shutter(); tell('photoOk'); }
    if (r.event === 'photoBuried') tell('photoBuried');
    if (r.event === 'noNumber') screenSay(PHONE.number);
    if (r.event === 'ring') { snd.ring(); drawPhone(); }
    done(); return r.event;
  }
  const screenSay = (text) => { drawPhone(text); };
  function drawPhone(note = '') {
    phone.hidden = false; root.classList.add('busy'); zoom = 0; api.say('');
    if (s.call) { screen.innerHTML = `<p class="big">${s.call.who === 'owner' ? 'Pipe owner' : 'Site supervisor'}</p><p>${PHONE.ringing}</p>`; return; }
    screen.innerHTML = `${note ? `<p class="note" role="status">${note}</p>` : ''}${['photo', 'supervisor', 'owner'].map((k) => `<button data-c="${k}" ${s[k] ? 'disabled' : ''}>${PHONE[k].label}${s[k] ? ' (done)' : ''}</button>`).join('')}<button data-c="close" class="shut">Put the phone away</button>`;
    screen.querySelectorAll('button').forEach((b) => { b.onclick = () => {
      const c = b.dataset.c;
      if (c === 'close') close();
      else if (c === 'photo') { if (s.soil > 0.55) { close(); tell('photoBuried'); } else { phone.hidden = true; finder.hidden = false; } } else doIt(c);
    }; });
  }
  T.$('.tools').onclick = (e) => {
    const id = e.target.closest('.tool')?.dataset.t; if (!id || ending) return;
    if (id === 'phone') drawPhone(); else doIt(id === 'spade' ? 'cover' : id);
  };
  T.spots.scratch.b.onclick = () => { if (!ending) { if (act(s, 'brush').event) doIt('brush'); else doIt('look'); } };
  T.spots.post.b.onclick = () => { if (ending) return; if (act(s, 'number').event) doIt('number'); else api.say('A marker post. Someone owns what is under it.', 2.5); };
  T.$('.shoot').onclick = () => {
    const c = T.at(400, 336), ok = Math.abs(c.x - frameAt.x) < 62 && Math.abs(c.y - frameAt.y) < 52;
    if (ok) { doIt('photo'); drawPhone('Photo saved. Now, who needs to see it?'); finder.hidden = true; } else { snd.shutter(); tell('photoMiss', 1.6); }
  };

  return {
    start({ step, team }) {
      s = newState(step); t = 0; spoke = 0; beat = 0; zoom = 0; ending = false; close(); T.voice(''); T.svg.classList.remove('dump', 'zoom');
      T.paint(s); snd.clunk(); api.settings.buzz([40, 30, 80]); api.say(team ? TEXT.team : TEXT.start, team ? 4 : 2.4);
    },
    key(e) { const i = Number(e.key) - 1; if (TOOLS[i] && phone.hidden) root.querySelectorAll('.tool')[i].click(); if (e.key === 'Escape') close(); },
    tick(dt, left) {
      if (ending) return;
      t += dt;
      const r = pass(s, dt); s = r.state;
      if (r.event) { drawPhone(PHONE[r.event].reply); tone({ f: 660, dur: 0.1, gain: 0.08 }); done(); }
      T.paint(s);
      while (VOICES[spoke] && t >= VOICES[spoke].at) { T.voice(VOICES[spoke].text); spoke += 1; }
      zoom = Math.max(0, zoom - dt); T.svg.classList.toggle('zoom', zoom > 0);
      beat -= dt; if (beat <= 0) { if (left < 12 && !s.board) { snd.heart(); beat = 0.85; } else { snd.idle(); beat = 0.62; } }
      T.svg.style.setProperty('--near', s.board ? 0 : Math.min(1, (60 - left) / 55).toFixed(3));
      if (!finder.hidden) {
        const c = T.at(400, 336), k = api.settings.still ? 0.35 : 1;
        frameAt = { x: c.x + Math.sin(t * 1.7 * k) * Math.min(150, root.clientWidth * 0.36), y: c.y + Math.sin(t * 2.3 * k + 1) * 46 };
        frame.style.transform = `translate(${frameAt.x}px, ${frameAt.y}px)`;
      }
    },
    hint() {
      if (!finder.hidden) return null;
      const el = !phone.hidden ? screen.querySelector('button:not(:disabled)') : s.looked ? T.$('.tool') : T.spots.scratch.b;
      if (!el) return null; const b = el.getBoundingClientRect(), a = root.getBoundingClientRect();
      return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2 };
    },
    async end() {
      ending = true; close(); T.voice('');
      if (!s.done && !s.board) { api.say('The truck tips.', 2); snd.dump(); api.settings.buzz(200); T.svg.classList.add('dump'); T.paint({ ...s, soil: 1 }); await api.pause(2200); } else await api.pause(s.done === 'settled' ? 1300 : 1000);
      const r = summary(s); return { ...r, later: LATER[r.later] };
    },
  };
}

function demo(root) {
  const T = trench(root); root.classList.add('is-demo');
  root.querySelectorAll('button').forEach((b) => { b.tabIndex = -1; });
  const s = newState();
  return (t) => {
    s.soil = t > 3.6 ? 0.55 : 0; T.paint(s); T.svg.classList.toggle('zoom', t > 0.7 && t < 2);
    const mid = (sel) => { const b = T.$(sel).getBoundingClientRect(), a = root.getBoundingClientRect(); return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height / 2 }; };
    if (t < 2) return { ...T.at(400, 336), down: t > 0.6, say: 'Tap the scratch to look closer.' };
    if (t < 3.3) return { ...mid('[data-t=phone]'), down: t > 2.6, say: 'Tap a tool to use it. Tell someone…' };
    return { ...mid('[data-t=spade]'), down: t > 3.6, say: '…or cover it and go home. You decide.' };
  };
}

mountGame({ level: 3, title: TEXT.title, goal: TEXT.goal, seconds: SECONDS, team: true, steps: STEPS, learn: LEARN, create, demo });
