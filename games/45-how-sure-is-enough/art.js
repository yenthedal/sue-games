/** One street as an engraving: the jobs above, and below what you know about the ground. */
const K = '#22305a', TAU = Math.PI * 2, W = { ochre: '#ecd09a', soil: '#e3c088', rose: '#dca69b', green: '#9db58c', sky: '#cfdde6', cream: '#f7efdd', red: '#a83b3b', blue: '#6d95b8' };
const n = (i) => { const s = Math.sin(i * 91.7) * 4371; return s - Math.floor(s); };
function top(c, id, u, grown) {
  c.lineWidth = 1.6 * u; c.strokeStyle = K; const box = (x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x * u, y * u, w * u, h * u); c.strokeRect(x * u, y * u, w * u, h * u); }, ln = (...p) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x * u, y * u) : c.moveTo(x * u, y * u))); c.stroke(); };
  const tree = (x, s) => { ln([x, 0], [x, -22 * s]); c.fillStyle = W.green; c.beginPath(); c.arc(x * u, -30 * s * u, 11 * s * u, 0, TAU); c.fill(); c.stroke(); };
  if (id === 'lines') { box(-24, -7, 14, 7, W.cream); box(-6, -7, 14, 7, W.cream); box(12, -7, 14, 7, W.cream); if (grown) { box(-12, -24, 24, 16, W.rose); ln([0, -24], [0, -40]); box(-6, -50, 12, 11, W.blue); } }
  if (id === 'lamp') { ln([0, 0], [0, -46], [13, -46]); c.fillStyle = '#f2d15c'; c.beginPath(); c.arc(15 * u, -43 * u, 5 * u, 0, Math.PI); c.fill(); c.stroke(); if (grown) box(-7, -7, 14, 7, W.rose); }
  if (id === 'tram') { c.setLineDash([4 * u, 3 * u]); c.strokeRect(-27 * u, -30 * u, 54 * u, 24 * u); ln([-20, -23], [20, -23], [20, -13], [-20, -13], [-20, -23]); ln([0, -30], [0, -39], [9, -44]); c.setLineDash([]); }
  if (id === 'price') { box(-17, -44, 34, 30, W.cream); ln([-11, -36], [11, -36]); ln([-11, -30], [4, -30]); ln([-11, -23], [9, -23]); ln([-12, -14], [-15, 0]); ln([12, -14], [15, 0]); }
  if (id === 'trees') { tree(-18, 0.8); tree(2, 1.15); tree(21, 0.75); }
  if (id === 'water') { for (const x of [-20, -9, 2]) { c.fillStyle = W.blue; c.beginPath(); c.arc((x + 4) * u, -7 * u, 6.5 * u, 0, TAU); c.fill(); c.stroke(); } c.beginPath(); c.arc(1 * u, -17 * u, 6.5 * u, 0, TAU); c.fillStyle = W.blue; c.fill(); c.stroke(); ln([22, 0], [22, -26], [16, -26]); }
  if (id === 'pier') { box(-16, -9, 32, 9, W.rose); ln([-5, -9], [-5, -52], [5, -52], [5, -9]); for (let y = -50; y < -10; y += 9) ln([-5, y], [5, y + 6]); box(-22, -20, 13, 11, W.ochre); }
  if (id === 'drain') { box(-22, -12, 20, 12, W.cream); box(3, -12, 20, 12, W.cream); ln([-22, -12], [-2, 0]); ln([3, -12], [23, 0]); }
}
/** v: { g, at, build, built, lift, t, still } */
export function draw(c, v, w, h) {
  const g = v.g, N = g.jobs.length, cw = w / N, gy = h * 0.4, gh = h - gy, u = Math.min(cw / 62, gy / 74); c.fillStyle = W.cream; c.fillRect(0, 0, w, h); c.fillStyle = W.sky; c.globalAlpha = 0.6; c.fillRect(0, 0, w, gy); c.globalAlpha = 1; c.strokeStyle = 'rgb(34 48 90 / .28)'; c.lineWidth = 1; for (let y = 5; y < gy * 0.55; y += 5 * u) { c.beginPath(); c.moveTo(w * n(y) * 0.2, y); c.lineTo(w * (0.75 + n(y + 1) * 0.25), y); c.stroke(); }
  // houses far away, then the ground with engraved strokes
  for (let i = 0; i < N * 2; i++) { const x = i * cw * 0.5, q = (20 + n(i + 4) * 22) * u; c.fillStyle = [W.ochre, W.rose, W.cream][i % 3]; c.globalAlpha = 0.55; c.fillRect(x, gy - q, cw * 0.48, q); c.globalAlpha = 0.4; c.strokeStyle = K; c.strokeRect(x, gy - q, cw * 0.48, q); c.globalAlpha = 1; }
  c.fillStyle = W.soil; c.fillRect(0, gy, w, gh); c.fillStyle = '#b9b2b3'; c.fillRect(0, gy, w, 9 * u); c.strokeStyle = 'rgb(34 48 90 / .3)'; c.lineWidth = 1; for (let i = 0; i < 170; i++) { const x = n(i) * w, y = gy + 14 * u + n(i + 300) * gh, l = (4 + n(i + 9) * 9) * u; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - 2 * u, x + l, y); c.stroke(); }
  c.strokeStyle = K; c.lineWidth = 2.2 * u; c.beginPath(); c.moveTo(0, gy); c.lineTo(w, gy); c.stroke();
  g.jobs.forEach((j, i) => {
    const x = (i + 0.5) * cw, l = g.given[i], done = v.built > i, now = v.build && Math.floor(v.built) === i, p = done ? 1 : now ? v.built - i : 0, deep = gy + 9 * u + gh * 0.1, H = gh - 26 * u, off = (n(i + 7) < 0.5 ? -1 : 1);
    if (i === v.at && !v.build) { c.fillStyle = 'rgb(255 250 240 / .55)'; c.fillRect(i * cw + 2, 2, cw - 4, h - 4); c.strokeStyle = W.red; c.lineWidth = 3 * u; c.strokeRect(i * cw + 2, 2, cw - 4, h - 4); }
    if (i) { c.strokeStyle = 'rgb(34 48 90 / .5)'; c.lineWidth = 1; c.setLineDash([3, 4]); c.beginPath(); c.moveTo(i * cw, gy); c.lineTo(i * cw, h); c.stroke(); c.setLineDash([]); }
    if (j.clay) { c.fillStyle = 'rgb(150 92 66 / .38)'; c.beginPath(); c.ellipse(x, gy + gh * 0.52, cw * 0.44, gh * 0.4, 0, 0, TAU); c.fill(); c.strokeStyle = 'rgb(110 60 44 / .6)'; for (let k = 0; k < 5; k++) { c.beginPath(); c.ellipse(x, gy + gh * 0.52, cw * 0.08 * (k + 1), gh * 0.075 * (k + 1), 0, 0.3, 2.6); c.stroke(); } }
    // two old lines in the ground: how clear they are depends on what you paid for
    for (const [k, dy, dx, col] of [[0, 0.3, 0.17 * off, W.blue], [1, 0.62, -0.1 * off, W.rose]]) {
      const px = x + dx * cw, py = gy + 9 * u + H * dy, see = v.lift ? 3 : j.clay && l === 2 ? 1.4 : l, r = (k ? 9 : 7) * u; if (see < 0) continue; c.strokeStyle = K;
      if (see >= 2) { c.fillStyle = col; if (see < 3) { c.globalAlpha = 0.4; c.fillRect(px - r, py - r * 2, r * 2, r * 4); c.globalAlpha = 1; } c.beginPath(); c.arc(px, py, r, 0, TAU); c.fill(); c.lineWidth = 2.2 * u; c.stroke(); c.fillStyle = W.cream; c.beginPath(); c.arc(px, py, r * 0.5, 0, TAU); c.fill(); c.stroke(); }
      else { const R = (see >= 1 ? 13 : 19) * u, ex = see >= 1 ? 0 : 0.1 * cw * off; c.fillStyle = col; c.globalAlpha = 0.45; c.beginPath(); c.ellipse(px + ex, py + (see >= 1 ? 0 : 8 * u), R, R * 0.85, 0, 0, TAU); c.fill(); c.globalAlpha = 1; c.setLineDash([3 * u, 3 * u]); c.lineWidth = 1.4 * u; c.stroke(); c.setLineDash([]); c.fillStyle = K; c.font = `${14 * u}px "Yeseva One"`; c.textAlign = 'center'; c.fillText('?', px + ex, py + (see >= 1 ? 5 : 13) * u); }
      if (l >= 1 || v.lift) { c.fillStyle = '#5d6584'; c.beginPath(); c.ellipse(px, gy + 2 * u, 7 * u, 2.6 * u, 0, 0, TAU); c.fill(); c.lineWidth = 1.4 * u; c.stroke(); }
      if (l === 3) { c.fillStyle = W.cream; c.fillRect(px - 5 * u, gy, 10 * u, py - r - gy); c.strokeStyle = K; c.lineWidth = 1.4 * u; c.strokeRect(px - 5 * u, gy, 10 * u, py - r - gy); for (let y = gy + 6 * u; y < py - r; y += 7 * u) { c.beginPath(); c.moveTo(px - 5 * u, y); c.lineTo(px, y); c.stroke(); } }
    }
    c.save(); c.translate(x, gy); c.globalAlpha = done || !v.build ? 1 : 0.35 + p * 0.65; top(c, j.id, u, j.grown); c.restore();
    if (p > 0 && j.dig) { const bad = l < j.need, D = j.dig * H * (bad ? Math.min(p, 0.62) : p), bx = x + (bad ? 0.17 * off * cw * (j.dig > 0.5 ? 0.6 : 1) : 0.37 * cw * -off); c.fillStyle = bad ? '#8f6a4d' : '#c9a36c'; c.fillRect(bx - 7 * u, gy, 14 * u, D); c.strokeStyle = K; c.lineWidth = 2 * u; c.strokeRect(bx - 7 * u, gy, 14 * u, D); }
    if (done) { const bad = l < j.need, over = l > j.need, y = gy * 0.17, r = 11 * u; c.fillStyle = bad ? W.red : over ? '#c08a2e' : '#2f6b55'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.strokeStyle = W.cream; c.lineWidth = 3 * u; c.beginPath(); if (bad) { c.moveTo(x - 4 * u, y - 4 * u); c.lineTo(x + 4 * u, y + 4 * u); c.moveTo(x + 4 * u, y - 4 * u); c.lineTo(x - 4 * u, y + 4 * u); } else if (over) { c.moveTo(x - 5 * u, y); c.lineTo(x + 5 * u, y); c.moveTo(x, y - 5 * u); c.lineTo(x, y + 5 * u); } else { c.moveTo(x - 5 * u, y); c.lineTo(x - 1 * u, y + 4 * u); c.lineTo(x + 5 * u, y - 4 * u); } c.stroke(); if (bad && j.dig) for (let k = 0; k < 5; k++) { const q = v.still ? 0.5 : (v.t * 0.8 + k / 5) % 1, sx = x + (k - 2) * 6 * u * q; c.fillStyle = W.blue; c.beginPath(); c.arc(sx, gy - Math.sin(q * 3.1) * 26 * u, 3 * u, 0, TAU); c.fill(); } }
  });
}
