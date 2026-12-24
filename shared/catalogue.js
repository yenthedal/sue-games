// Every game in the collection. `dir` is set only when a game is built.
// Names and modes come from docs/GAMES.md.
export const GAMES = [
  { n: 1, level: 1, name: "Treasure Rush", mode: 'S/T', dir: '01-treasure-rush' },
  { n: 2, level: 1, name: "Don't Wake the Snake", mode: 'S', dir: '02-dont-wake-the-snake' },
  { n: 3, level: 1, name: "Echo Cat", mode: 'S', dir: '03-echo-cat' },
  { n: 4, level: 1, name: "Grandpa's Map", mode: 'S', dir: '04-grandpas-map' },
  { n: 5, level: 1, name: "Spaghetti", mode: 'S', dir: '05-spaghetti' },
  { n: 6, level: 1, name: "Same Street Again", mode: 'T', dir: '06-same-street-again' },
  { n: 7, level: 1, name: "Deeper Than It Looks", mode: 'S', dir: '07-deeper-than-it-looks' },
  { n: 8, level: 1, name: "Knock Knock", mode: 'S/T', dir: '08-knock-knock' },
  { n: 9, level: 1, name: "Low Battery", mode: 'S', dir: '09-low-battery' },
  { n: 10, level: 1, name: "Ice Cream Street", mode: 'S', dir: '10-ice-cream-street' },
  { n: 11, level: 2, name: "Ghost Lines", mode: 'S', dir: '11-ghost-lines' },
  { n: 12, level: 2, name: "Clay Day", mode: 'S', dir: '12-clay-day' },
  { n: 13, level: 2, name: "Hum Hunter", mode: 'S', dir: '13-hum-hunter' },
  { n: 14, level: 2, name: "Plastic Surprise", mode: 'S', dir: '14-plastic-surprise' },
  { n: 15, level: 2, name: "Noisy Neighbours", mode: 'S', dir: '15-noisy-neighbours' },
  { n: 16, level: 2, name: "Which One First?", mode: 'T', dir: '16-which-one-first', minutes: 4 },
  { n: 17, level: 2, name: "Peek Hole", mode: 'S/T', dir: '17-peek-hole' },
  { n: 18, level: 2, name: "Floating Phone", mode: 'S', dir: '18-floating-phone' },
  { n: 19, level: 2, name: "Scan Before Cover", mode: 'S', dir: '19-scan-before-cover' },
  { n: 20, level: 3, name: "Fading Paint", mode: 'S', dir: '20-fading-paint' },
  { n: 21, level: 3, name: "Dig or Stop?", mode: 'S/T', dir: '21-dig-or-stop' },
  { n: 22, level: 3, name: "Not on the Drawing", mode: 'T', dir: '22-not-on-the-drawing', minutes: 5 },
  { n: 23, level: 3, name: "First Scoop", mode: 'S', dir: '23-first-scoop' },
  { n: 24, level: 3, name: "Small Scratch", mode: 'S/T', dir: '24-small-scratch' },
  { n: 25, level: 3, name: "Something Smells", mode: 'T', dir: '25-something-smells', minutes: 4 },
  { n: 26, level: 3, name: "Night Shift", mode: 'T', dir: '26-night-shift', minutes: 5 },
  { n: 27, level: 3, name: "Blind Drill", mode: 'S', dir: '27-blind-drill' },
  { n: 28, level: 3, name: "Hanging Pipes", mode: 'S', dir: '28-hanging-pipes' },
  { n: 29, level: 4, name: "Road Opens Monday", mode: 'T', dir: '29-road-opens-monday', minutes: 4 },
  { n: 30, level: 4, name: "No Time, No Money", mode: 'T', dir: '30-no-time-no-money', minutes: 5 },
  { n: 31, level: 4, name: "Cheapest Survey Wins", mode: 'T', dir: '31-cheapest-survey-wins', minutes: 4 },
  { n: 32, level: 4, name: "The Last to Know", mode: 'S/T', dir: '32-the-last-to-know' },
  { n: 33, level: 4, name: "Not My Pipe", mode: 'T', dir: '33-not-my-pipe', minutes: 3 },
  { n: 34, level: 4, name: "Share or Hide", mode: 'T', dir: '34-share-or-hide', minutes: 5 },
  { n: 35, level: 4, name: "Who Pays?", mode: 'T', dir: '35-who-pays', minutes: 4 },
  { n: 36, level: 4, name: "Overtime", mode: 'S/T', dir: '36-overtime', minutes: 3 },
  { n: 37, level: 5, name: "The Water Repair", mode: 'S/T', dir: '37-the-water-repair', minutes: 4 },
  { n: 38, level: 5, name: "Thirty Minutes", mode: 'S/T', dir: '38-thirty-minutes', minutes: 4 },
  { n: 39, level: 5, name: "Five Years Quiet", mode: 'S/T', dir: '39-five-years-quiet', minutes: 4 },
  { n: 40, level: 5, name: "The Car Park", mode: 'S/T', dir: '40-the-car-park', minutes: 4 },
  { n: 41, level: 5, name: "The Missing Bend", mode: 'S/T', dir: '41-the-missing-bend', minutes: 4 },
  { n: 42, level: 5, name: "What the File Says", mode: 'S/T', dir: '42-what-the-file-says', minutes: 4 },
  { n: 43, level: 5, name: "Inside the Drain", mode: 'S/T', dir: '43-inside-the-drain', minutes: 4 },
  { n: 44, level: 5, name: "Two Contractors", mode: 'T', dir: '44-two-contractors', minutes: 5 },
  { n: 45, level: 6, name: "How Sure Is Enough?", mode: 'S/T', dir: '45-how-sure-is-enough', minutes: 2 },
  { n: 46, level: 6, name: "Spend One", mode: 'S', dir: '46-spend-one', minutes: 2 },
  { n: 47, level: 6, name: "Move the Line", mode: 'S/T', dir: '47-move-the-line', minutes: 2 },
  { n: 48, level: 6, name: "One Dig", mode: 'T', dir: '48-one-dig', minutes: 4 },
  { n: 49, level: 6, name: "City Memory", mode: 'S/T', dir: '49-city-memory', minutes: 1 },
  { n: 50, level: 6, name: "Ten Years Later", mode: 'S/T', dir: '50-ten-years-later', minutes: 2 },
];

export const LEVELS = [
  { n: 1, name: 'Just Play', line: 'Dig, tap, laugh. Ask questions later.' },
  { n: 2, name: 'See Below', line: 'Tools that see underground, and where they go blind.' },
  { n: 3, name: 'On Site', line: 'Real pressure. The clock is running.' },
  { n: 4, name: 'In Their Shoes', line: 'Everyone has a reason. Try on theirs.' },
  { n: 5, name: 'It Already Happened', line: 'Decide first. Then read what happened.' },
  { n: 6, name: 'Do It Right', line: 'Good work, and what it looks like years later.' },
];

export const gamesIn = (level) => GAMES.filter((g) => g.level === level);
export const gameByNumber = (n) => GAMES.find((g) => g.n === n) || null;

export function modeWords(mode) {
  if (mode === 'S') return 'Solo';
  if (mode === 'T') return 'Team';
  return 'Solo or team';
}

/** `minutes` is the honest length of a built game, reading included. Others show the plan from CLAUDE.md. */
export function timeWords(game) {
  if (game.minutes) return game.minutes === 1 ? '1 min' : `about ${game.minutes} min`;
  return game.level === 4 || game.level === 5 ? 'up to 2 min' : '1 min';
}

/** Turn a query string such as "?level=4" or "?game=24" into what the first page shows. */
export function route(search) {
  const q = new URLSearchParams(search);
  const game = gameByNumber(Number(q.get('game')));
  if (game) return { view: game.dir ? 'game' : 'level', level: game.level, game };
  const level = LEVELS.find((l) => l.n === Number(q.get('level')));
  return level ? { view: 'level', level: level.n, game: null } : { view: 'doors', level: null, game: null };
}
