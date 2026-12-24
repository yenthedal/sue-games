import { LEVELS, gamesIn, route, modeWords, timeWords } from '../catalogue.js';
import { settings } from '../settings.js';
import { doorSvg, groundSvg } from './doors.js';

const app = document.getElementById('app');
const gameUrl = (g) => `games/${g.dir}/index.html`;

function doors() {
  document.title = 'SUE Games: what lies under the street';
  document.body.className = 'home';
  app.innerHTML = `<header><h1>What lies under the street?</h1><p>One-minute games. Pick a door.</p></header>
    <nav class="doors" aria-label="Levels">${LEVELS.map((l) => `<a class="door d${l.n}" href="?level=${l.n}" data-level="${l.n}">
      <span class="sign"><b>${l.n}</b> ${l.name}</span>${doorSvg(l.n)}</a>`).join('')}</nav>
    <div class="ground">${groundSvg}</div>`;
  app.querySelectorAll('.door').forEach((a) => {
    a.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      a.classList.add('open');
      setTimeout(() => go(a.getAttribute('href')), settings.still ? 0 : 420);
    };
  });
}

function level(n, wanted) {
  const l = LEVELS[n - 1];
  document.title = `${l.name} | SUE Games`;
  document.body.className = `list d${n}`;
  app.innerHTML = `<header class="over"><a class="back" href="./">Back to the doors</a><div class="mini">${doorSvg(n)}</div>
      <h1 tabindex="-1">${l.name}</h1><p>${l.line}</p></header>
    ${wanted ? `<p class="notice">“${wanted.name}” is coming soon. Here is what else is behind this door.</p>` : ''}
    <ol class="games">${gamesIn(n).map((g) => {
    const inner = `<span class="num">${g.n}</span><span class="name">${g.name}</span><span class="how">${modeWords(g.mode)}, ${timeWords(g)}</span>`;
    return g.dir ? `<li><a class="row" href="${gameUrl(g)}">${inner}<span class="state">Play</span></a></li>`
      : `<li class="row soon">${inner}<span class="state">Coming soon</span></li>`;
  }).join('')}</ol>`;
  app.querySelector('.back').onclick = (e) => { e.preventDefault(); go('./'); };
  app.querySelector('h1').focus({ preventScroll: true });
  scrollTo(0, 0);
}

function show() {
  const r = route(location.search);
  if (r.view === 'game') {
    // Pass on facilitator settings such as ?game=24&step=2.
    const q = new URLSearchParams(location.search); q.delete('game');
    location.replace(gameUrl(r.game) + (q.size ? `?${q}` : ''));
  } else if (r.view === 'level') level(r.level, r.game);
  else doors();
}
function go(url) { history.pushState(null, '', url === './' ? location.pathname : url); show(); }
addEventListener('popstate', show);
addEventListener('pageshow', (e) => { if (e.persisted) show(); });
show();
