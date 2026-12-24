/**
 * The frame every game sits in: goal line, clock, help, sound, still mode, demo, result, replay.
 *
 * def = {
 *   level, title, goal, seconds, team: true if it can be played as a team, soloOff: true if team only,
 *   steps: [{ name, note }] three difficulty steps,
 *   demo(root, api) -> (t: 0..5) => ({ x, y, down, say }),
 *   create(root, api) -> { start({ step, team, seed }), tick(dt, left), hint() -> {x, y} | null, end() -> result | Promise }
 *   result(root, result, actions)   optional, replaces the usual result screen
 * }
 */
import { createTimer } from './timer.js';
import { settings } from './settings.js';
import { createHand } from './hand.js';
import { showResult } from './results.js';

const ICON = {
  back: '<path d="M14 5l-7 7 7 7M7 12h12"/>',
  help: '<path d="M8.5 9a3.6 3.6 0 1 1 5.2 3.3c-1.2.6-1.7 1.2-1.7 2.5M12 18.4v.2"/>',
  sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>',
  mute: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>',
  move: '<path d="M3 8c3-4 6 4 9 0s6 4 9 0M3 16c3-4 6 4 9 0s6 4 9 0"/>',
  still: '<path d="M3 8h18M3 16h18"/>',
};
const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k]}</svg>`;
const DEMO_SECONDS = 5;

export function mountGame(def) {
  const q = new URLSearchParams(location.search);
  // A facilitator can change the length: ?seconds=90
  const seconds = Math.max(10, Math.min(900, Number(q.get('seconds')) || def.seconds));
  const backUrl = `../../index.html?level=${def.level}`;
  document.title = `${def.title} | SUE Games`;
  const app = document.createElement('div');
  app.className = 'game';
  app.innerHTML = `<header class="hud">
      <a class="hud-btn back" href="${backUrl}" aria-label="Back to the games">${icon('back')}</a>
      <p class="goal">${def.goal}</p>
      <p class="clock" role="timer" aria-label="Seconds left"><b>${seconds}</b></p>
      <button class="hud-btn" data-h="help" aria-label="Show how to play again" title="How to play">${icon('help')}</button>
      <button class="hud-btn" data-h="sound"></button>
      <button class="hud-btn" data-h="still"></button>
    </header>
    <main class="stage"><div class="play"></div><p class="say" aria-live="polite"></p></main>
    <div class="cover" hidden></div>`;
  document.body.append(app);
  const $ = (s) => app.querySelector(s);
  const [play, say, cover, clock] = [$('.play'), $('.say'), $('.cover'), $('.clock')];
  const hand = createHand($('.stage'));

  let mode = 'intro'; // intro | play | help | ending | result
  let timer = createTimer(seconds);
  let step = Math.max(0, Math.min(2, (Number(q.get('step')) || 1) - 1));
  let team = !!def.soloOff;
  let idle = 0;
  let touched = false; // the hand helps only until the first tap. After that, "?" is the way to ask.
  let sayTimer = 0;
  let stopDemo = null;
  let skip = null;
  let endedAt = 0;
  // Players are often still tapping when time runs out, so the first second cannot be skipped.
  const maySkip = () => mode === 'ending' && performance.now() - endedAt > 1000;

  const api = {
    settings,
    get team() { return team; },
    get left() { return timer.left; },
    say(text, seconds = 2.4) { say.textContent = text; say.classList.toggle('on', !!text); sayTimer = seconds; },
    lose(s) {
      timer.lose(s);
      const f = document.createElement('i');
      f.className = 'lost'; f.textContent = `\u2212${s}`;
      clock.append(f); setTimeout(() => f.remove(), 1200);
    },
    /** Stop or restart the clock while something is being shown. */
    hold(on) { if (mode === 'play') { if (on) timer.pause(); else timer.start(); } },
    finish() { if (mode === 'play') finish(); },
    setGoal(text) { $('.goal').textContent = text; },
    /** Wait, unless the player taps to skip. */
    pause(ms) {
      return new Promise((done) => {
        const id = setTimeout(end, ms);
        function end() { clearTimeout(id); skip = null; done(); }
        skip = end;
      });
    },
  };

  // Help can open before a game has built its scene, so the scene is made once, here.
  const game = def.create(play, api);

  function hudState() {
    const s = $('[data-h=sound]'), m = $('[data-h=still]');
    s.innerHTML = icon(settings.muted ? 'mute' : 'sound');
    s.setAttribute('aria-label', settings.muted ? 'Turn sound on' : 'Turn sound off'); s.title = s.getAttribute('aria-label');
    m.innerHTML = icon(settings.still ? 'still' : 'move');
    m.setAttribute('aria-label', settings.still ? 'Turn movement on' : 'Reduce movement'); m.title = m.getAttribute('aria-label');
  }
  $('[data-h=sound]').onclick = () => { settings.setMuted(!settings.muted); hudState(); };
  $('[data-h=still]').onclick = () => { settings.setStill(!settings.still); hudState(); };
  $('[data-h=help]').onclick = () => { if (mode === 'play') { timer.pause(); mode = 'help'; intro(true); } };
  hudState();

  function intro(midGame = false) {
    hand.hide();
    const s = def.steps[step];
    const buttons = midGame ? '<button class="btn main" data-p="go">Carry on</button>'
      : def.soloOff ? '<button class="btn main" data-p="team">Start</button>'
        : `<button class="btn main" data-p="solo">Play</button>${def.team ? '<button class="btn" data-p="team">Play as a team</button>' : ''}`;
    cover.className = 'cover intro';
    cover.innerHTML = `<div class="demo-stage" title="Tap to skip"></div>
      <div class="panel"><h1 tabindex="-1">${def.title}</h1>
        <p class="step-name">${s.name}: ${s.note}</p>
        <p class="demo-say" aria-live="polite"></p><div class="actions">${buttons}</div></div>`;
    cover.hidden = false;
    const stage = cover.querySelector('.demo-stage');
    const line = cover.querySelector('.demo-say');
    const frame = def.demo(stage, api);
    const demoHand = createHand(stage);
    let t = 0, last = performance.now(), id = 0;
    const loop = (now) => {
      t = (t + Math.min(0.1, Math.max(0, now - last) / 1000)) % (DEMO_SECONDS + 0.6); last = now;
      const f = frame(Math.min(t, DEMO_SECONDS));
      if (f) {
        if (f.x === undefined) demoHand.hide(); else demoHand.show(f);
        if (f.say && line.textContent !== f.say) line.textContent = f.say;
      }
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    stopDemo = () => { cancelAnimationFrame(id); stopDemo = null; };
    const go = (asTeam) => { stopDemo?.(); if (midGame) resume(); else { team = asTeam ?? team; begin(); } };
    cover.querySelectorAll('[data-p]').forEach((b) => { b.onclick = () => go(b.dataset.p === 'go' ? undefined : b.dataset.p === 'team'); });
    stage.onclick = () => go();
    cover.querySelector('h1').focus({ preventScroll: true });
  }

  function closeCover() { cover.hidden = true; cover.innerHTML = ''; }
  function resume() { closeCover(); mode = 'play'; idle = 0; timer.start(); }
  function begin() {
    closeCover();
    timer = createTimer(seconds);
    app.dataset.mode = 'play';
    app.dataset.step = step + 1;
    api.setGoal(def.goal);
    api.say('');
    mode = 'play'; idle = 2.5; touched = step > 0;
    game.start({ step, team, seed: Number(q.get('seed')) || Math.floor(Math.random() * 1e9) });
    timer.start();
  }
  async function finish() {
    mode = 'ending'; endedAt = performance.now(); timer.pause(); hand.hide(); app.dataset.mode = 'ending';
    const result = await game.end();
    mode = 'result'; app.dataset.mode = 'result'; api.say('');
    cover.className = 'cover ending';
    cover.hidden = false;
    cover.scrollTop = 0;
    const next = Math.min(2, step + 1);
    const actions = {
      backUrl,
      learn: def.learn,
      againLabel: step < 2 ? `Play again: ${def.steps[next].name.toLowerCase()}` : 'Play again',
      onAgain: () => { step = next; closeCover(); intro(); mode = 'intro'; app.dataset.mode = 'intro'; },
    };
    (def.result || showResult)(cover, result, actions);
  }

  app.addEventListener('pointerdown', () => { idle = 0; hand.hide(); if (mode === 'play') touched = true; if (maySkip()) skip?.(); }, true);
  addEventListener('keydown', (e) => {
    idle = 0; hand.hide();
    if (mode === 'play') touched = true;
    if (maySkip() && (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape')) skip?.();
    if (mode === 'play') game.key?.(e);
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play') $('[data-h=help]').click(); });

  let last = performance.now();
  function loop(now) {
    // The clock follows real time, even on a slow phone. Movement takes smaller steps.
    const real = Math.min(1, Math.max(0, now - last) / 1000), dt = Math.min(0.1, real); last = now;
    if (mode === 'play') {
      timer.tick(real);
      idle += dt;
      if (idle > 5 && !touched) { const h = game.hint?.(); if (h) hand.show({ ...h, down: Math.floor(now / 500) % 2 === 0 }); }
    }
    if (sayTimer > 0 && mode !== 'help') { sayTimer -= dt; if (sayTimer <= 0) say.classList.remove('on'); }
    if (mode === 'play' || mode === 'ending') game.tick?.(dt, timer.left);
    const n = Math.ceil(timer.left);
    if (clock.firstElementChild.textContent !== String(n)) clock.firstElementChild.textContent = n;
    clock.classList.toggle('low', timer.left <= 10 && mode === 'play');
    if (mode === 'play' && timer.done) finish();
    requestAnimationFrame(loop);
  }
  app.dataset.mode = 'intro';
  intro();
  requestAnimationFrame(loop);
}

/** A canvas that fills its parent and stays sharp. draw code uses CSS pixels. */
export function fitCanvas(root, onSize) {
  const canvas = document.createElement('canvas');
  root.append(canvas);
  const ctx = canvas.getContext('2d');
  const size = { w: 0, h: 0 };
  const fit = () => {
    const w = root.clientWidth, h = root.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    if (!w || !h || (w === size.w && h === size.h)) return;
    size.w = w; size.h = h;
    canvas.width = w * d; canvas.height = h * d;
    canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    onSize?.(w, h);
  };
  new ResizeObserver(fit).observe(root);
  fit();
  return { canvas, ctx, size, at: (e) => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; } };
}
