/** Everything is drawn in big square pixels on a small canvas, then blown up. Four shades only. */
const A = '#1d2612', B = '#566339', M = '#94a466', P = '#b4c284', W = '#d3dfa8';
const SP = {
  hospital: ['....#######....', '....#.....#....', '....#..#..#....', '....#.###.#....', '....#..#..#....', '###############', '#.............#', '#.##.##.##.##.#', '#.##.##.##.##.#', '#.............#', '#.##.#####.##.#', '#.##.#...#.##.#', '######...######'],
  school: ['.......####....', '.......####....', '.......#.......', '......###......', '....##...##....', '..##..###..##..', '##....#.#....##', '#.....###.....#', '#.##.......##.#', '#.##..###..##.#', '#.....#.#.....#', '#.##..#.#..##.#', '#######.#######'],
  homes: ['...............', '...............', '...#.......#...', '..###.....###..', '.#####...#####.', '#######.#######', '.#...#...#...#.', '.#.#.#...#.#.#.', '.#...#...#...#.', '.#.#.#...#.#.#.', '.#.#.#...#.#.#.', '.#.#.#...#.#.#.', '.#####...#####.'],
  field: ['...............', '...............', '...............', '...............', '...............', '...............', '..#...........#', '#.#.#....#..#.#', '#.#.#..#.#.#..#', '.###...#.#.##..', '..#..#..##..#..', '..#..##.#...#..', '###############'],
  cover: ['..####..', '.#....#.', '#.#..#.#', '#..##..#', '#.#..#.#', '.#....#.', '..####..'],
  pole: ['#######', '#..#..#', '...#...', '...#...', '...#...', '...#...', '...#...'],
  note: ['#####..', '#...##.', '#.#..#.', '#..#.#.', '#...##.', '#....#.', '######.'],
  drop: ['..#..', '.###.', '.###.', '#####', '##.##', '#.###', '.###.'],
  line: ['.............', '#############', '#...........#', '#...........#', '#############', '.............'],
  tick: ['......##', '.....##.', '##..##..', '.####...', '..##....'], none: ['.####.', '#....#', '#....#', '#....#', '.####.'],
  boom: ['#..#..#', '.#.#.#.', '..###..', '#######', '..###..', '.#.#.#.', '#..#..#'],
  digger: ['..#####......', '..#...#...##.', '..#...#..#..#', '#########...#', '#########..##', '.#######..###', '#.#.#.#.#....', '.#######.....'],
};
const spr = (c, n, x, y, col) => { c.fillStyle = col; SP[n].forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === '#') c.fillRect(x + i, y + j, 1, 1); }); };
export function layout(w, h, foot, n) {
  const H = h - foot, cols = w > H * 1.15 ? n / 2 : 2, rows = Math.ceil(n / cols), S = Math.max(2, Math.floor(Math.min(w / cols / 36, H / rows / 26))), vw = Math.ceil(w / S), vh = Math.ceil(H / S), cw = vw / cols, ch = vh / rows;
  const cell = (i) => { const row = Math.floor(i / cols), k = i % cols, col = row % 2 ? cols - 1 - k : k; return { x: Math.floor(col * cw), y: Math.floor(row * ch), w: Math.floor(cw), h: Math.floor(ch), row, col }; };
  return { w, h, H, S, vw, vh, cols, rows, cell, at: (p) => { for (let i = 0; i < n; i++) { const q = cell(i); if (p.x / S >= q.x && p.x / S < q.x + cw && p.y / S >= q.y && p.y / S < q.y + ch) return i; } return -1; }, mid: (i) => { const q = cell(i); return { x: (q.x + q.w / 2) * S, y: (q.y + q.h / 2) * S }; } };
}
const roadY = (q) => q.y + Math.floor(q.h / 2) + 3;
/** v: { L, street, checked: [i], ping: {i,t}, digger (0..n) or -1, boom: {i: t}, t, pick, still } */
export function draw(c, v, buf) {
  const { L, street } = v; if (buf.width !== L.vw || buf.height !== L.vh) { buf.width = L.vw; buf.height = L.vh; } const b = buf.getContext('2d'); b.fillStyle = P; b.fillRect(0, 0, L.vw, L.vh);
  for (let i = 0; i < 90; i++) { b.fillStyle = '#a7b576'; b.fillRect((i * 47) % L.vw, (i * 31 + ((i * i) % 17)) % L.vh, 2, 1); }
  b.fillStyle = M; for (let r = 0; r < L.rows; r++) { const y = roadY(L.cell(r * L.cols)); b.fillRect(r ? 0 : 0, y, L.vw, 10); if (r < L.rows - 1) { const x = r % 2 ? 2 : L.vw - 12, y2 = roadY(L.cell((r + 1) * L.cols)); b.fillRect(x, y, 10, y2 - y + 10); } }
  street.forEach((q) => {
    const k = L.cell(q.i), y = roadY(k), done = v.checked.includes(q.i), on = v.ping?.i === q.i;
    if (done) { b.fillStyle = A; b.fillRect(k.x + 1, k.y + 1, k.w - 2, k.h - 2); b.fillStyle = B; b.fillRect(k.x + 1, y, k.w - 2, 10); }
    const ink = done ? W : A, bx = k.x + Math.floor((k.w - 15) / 2); b.strokeStyle = 'transparent'; spr(b, q.place, bx, y - 14, ink); if (q.wet) { spr(b, 'drop', bx - 9, y - 9, ink); }
    if (!done) { const s = ['cover', 'pole', 'note'].slice(0, q.signs), x0 = k.x + Math.floor((k.w - (s.length * 11 - 3)) / 2); s.forEach((n, i) => spr(b, n, x0 + i * 11, y + 1, A)); if (!q.signs) { b.fillStyle = P; for (let x = k.x + 5; x < k.x + k.w - 5; x += 8) b.fillRect(x, y + 5, 4, 1); } }
    else if (!on || v.ping.t > 0.45) { if (q.line) { spr(b, 'line', k.x + Math.floor(k.w / 2) - 14, y + 2, W); spr(b, 'tick', k.x + Math.floor(k.w / 2) + 5, y + 2, W); } else spr(b, 'none', k.x + Math.floor(k.w / 2) - 3, y + 3, W); }
    if (on && v.ping.t < 0.45) { b.fillStyle = W; b.fillRect(k.x + 1 + Math.floor((k.w - 4) * (v.still ? 0.5 : v.ping.t / 0.45)), k.y + 1, 2, k.h - 2); }
    if (v.boom[q.i] !== undefined) { const f = Math.floor((v.t - v.boom[q.i]) * 8) % 2 === 0 && !v.still && v.t - v.boom[q.i] < 1; b.fillStyle = f ? A : W; b.fillRect(k.x + 1, y - 1, k.w - 2, 12); spr(b, 'line', k.x + Math.floor(k.w / 2) - 6, y + 2, f ? W : A); b.fillStyle = f ? A : W; b.fillRect(k.x + Math.floor(k.w / 2) - 1, y, 4, 9); spr(b, 'boom', k.x + Math.floor(k.w / 2) - 2, y + 1, f ? W : A); }
    if (v.show && q.line && !done && v.boom[q.i] === undefined) spr(b, 'line', k.x + Math.floor(k.w / 2) - 6, y + 2, A);
    b.fillStyle = done ? P : M; b.fillRect(k.x, k.y, k.w, 1); b.fillRect(k.x, k.y, 1, k.h); if (v.pick === q.i) { b.fillStyle = A; for (const [x, yy, w2, h2] of [[0, 0, 8, 2], [0, 0, 2, 8], [k.w - 8, 0, 8, 2], [k.w - 2, 0, 2, 8], [0, k.h - 2, 8, 2], [0, k.h - 8, 2, 8], [k.w - 8, k.h - 2, 8, 2], [k.w - 2, k.h - 8, 2, 8]]) b.fillRect(k.x + x, k.y + yy, w2, h2); }
  });
  if (v.digger >= 0) { const i = Math.min(street.length - 1, Math.floor(v.digger)), k = L.cell(i), f = v.digger - Math.floor(v.digger), back = k.row % 2, x = k.x + Math.floor((back ? 1 - f : f) * (k.w - 13)), y = roadY(k) + 1; b.save(); if (back) { b.translate(x + 13, 0); b.scale(-1, 1); } else b.translate(x, 0); b.fillStyle = P; b.fillRect(-1, y - 1, 15, 10); spr(b, 'digger', 0, y, A); b.restore(); }
  c.imageSmoothingEnabled = false; c.drawImage(buf, 0, 0, L.vw * L.S, L.vh * L.S); c.fillStyle = 'rgb(180 194 132 / .16)'; for (let x = 0; x < L.w; x += L.S) c.fillRect(x, 0, 1, L.H); for (let y = 0; y < L.H; y += L.S) c.fillRect(0, y, L.w, 1);
}
