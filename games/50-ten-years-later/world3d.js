/** A painted wooden model of one street. Simple shapes only. */
import * as T from '../../shared/vendor/three.module.min.js';
const mat = {}; const M = (c) => (mat[c] ||= new T.MeshLambertMaterial({ color: c, flatShading: true }));
const box = (w, h, d, c, x = 0, y = 0, z = 0) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; return m; };
const tube = (pts, r, c) => { const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)), false, 'catmullrom', 0.2), 70, r, 10), M(c)); m.castShadow = true; return m; };
const W = 12, FRONT = 3.2;

function shop(i) {
  const g = new T.Group(), h = [2.5, 3.3, 2.2, 3, 2.6][i], col = ['#e9c46a', '#e8896b', '#f3e3c3', '#7fb0a2', '#d9a08b'][i], aw = ['#2f6f6a', '#f3e3c3', '#c8553d', '#e9c46a', '#3d6b4f'][i];
  g.add(box(2.1, h, 1.9, col, 0, h / 2, 0), box(2.24, 0.14, 2.04, '#fff7e6', 0, h, 0));
  g.add(box(1.7, 1.15, 0.06, '#4a3a30', 0, 0.62, 0.96));
  const awn = box(2, 0.08, 0.8, aw, 0, 1.42, 1.25); awn.rotation.x = 0.32; g.add(awn);
  for (const x of [-0.5, 0.5]) if (h > 2.4) g.add(box(0.46, 0.6, 0.06, '#5d8a94', x, 2.05, 0.95));
  for (const x of [-0.45, 0, 0.45]) g.add(box(0.3, 0.3, 0.3, ['#e0813c', '#9cbf5b', '#d8b13a'][Math.round(x * 2 + 1)], x, 0.2, 1.15));
  const shutter = box(1.72, 1.2, 0.08, '#9a9d97', 0, 0.62, 1.01); for (let k = 0; k < 5; k++) shutter.add(box(1.72, 0.03, 0.1, '#74776f', 0, -0.5 + k * 0.24, 0));
  shutter.scale.y = 0.01; shutter.position.y = 1.2; g.add(shutter); g.userData.shutter = shutter;
  return g;
}
function tree() {
  const g = new T.Group(); g.add(box(0.16, 1.1, 0.16, '#7a5233', 0, 0.55, 0));
  for (const [x, y, z, r] of [[0, 1.6, 0, 0.62], [0.38, 1.3, 0.1, 0.42], [-0.34, 1.38, -0.12, 0.44]]) { const m = new T.Mesh(new T.IcosahedronGeometry(r, 0), M('#6f9a4e')); m.position.set(x, y, z); m.castShadow = true; g.add(m); }
  return g;
}
function auto() { // autorickshaw
  const g = new T.Group();
  g.add(box(1, 0.34, 0.62, '#2f7d4f', 0, 0.36, 0), box(0.86, 0.12, 0.62, '#f0b92d', -0.04, 0.98, 0), box(0.07, 0.5, 0.58, '#f0b92d', -0.44, 0.7, 0), box(0.05, 0.46, 0.5, '#9cc4c4', 0.34, 0.72, 0));
  for (const [x, z] of [[-0.3, 0.3], [-0.3, -0.3], [0.38, 0]]) { const w = new T.Mesh(new T.CylinderGeometry(0.15, 0.15, 0.1, 12), M('#2c2723')); w.rotation.x = Math.PI / 2; w.position.set(x, 0.15, z); g.add(w); }
  return g;
}

export function createWorld() {
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.shadowMap.enabled = true;
  const el = document.createElement('div'); el.className = 'world'; el.append(renderer.domElement);
  const scene = new T.Scene(), sky = new T.Color('#dbe7d0'); scene.background = sky;
  const cam = new T.PerspectiveCamera(30, 1, 1, 100);
  const sun = new T.DirectionalLight('#fff1d6', 2.5); sun.position.set(-6, 11, 9); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9 }); sun.shadow.bias = -0.002;
  scene.add(sun, new T.HemisphereLight('#f6f7e8', '#a98a68', 1.7));

  // ground: a tray of soil that is open at the front, closed by a panel
  scene.add(box(W, 0.4, 8, '#6d4a32', 0, -3.2, -0.8), box(W, 3, 3.4, '#a9744a', 0, -1.5, -3.1), box(0.12, 3, 4.6, '#8d5d3a', -W / 2 + 0.06, -1.5, 0.9));
  for (let i = 0; i < 12; i++) scene.add(box(0.25 + (i % 3) * 0.1, 0.2, 0.1, i % 2 ? '#caa27a' : '#7e5436', -5.4 + i * 0.97, -0.7 - ((i * 7) % 5) * 0.42, -1.38));
  const panel = new T.Group(); panel.add(box(W, 3, 0.14, '#a9744a', 0, -1.5, FRONT + 0.07), box(W, 0.5, 0.18, '#8d5d3a', 0, -2.4, FRONT + 0.07)); scene.add(panel);
  // lid: road and everything on it
  const lid = new T.Group(); scene.add(lid);
  scene.add(box(W, 0.3, 3.4, '#cfc3aa', 0, 0.02, -3.1));
  lid.add(box(W, 0.24, 4.6, '#8b8983', 0, -0.02, 0.9)); for (let i = 0; i < 6; i++) lid.add(box(0.9, 0.02, 0.1, '#f3ead2', -5 + i * 2, 0.115, 0.9));
  const shops = [0, 1, 2, 3, 4].map((i) => { const s = shop(i); s.position.set(-4.8 + i * 2.4, 0.15, -3.5); scene.add(s); return s; });
  const trees = [-3.6, 1.2, 5.6].map((x) => { const t = tree(); t.position.set(x, 0.15, -1.85); scene.add(t); return t; });
  const rick = auto(); lid.add(rick); rick.position.set(-5, 0.1, 0.1);
  // pipes that were already there
  const under = new T.Group(); scene.add(under);
  under.add(tube([[-6, -1.05, -0.6], [6, -1.05, -0.6]], 0.2, '#3f7f94'), tube([[-6, -1.7, 0.5], [6, -1.7, 0.5]], 0.26, '#e0a63a'), tube([[-6, -0.75, 1], [6, -0.75, 1]], 0.09, '#3a302a'));
  const old = tube([[-6, -1.35, 1.9], [-1, -1.2, 1.5], [2, -1.5, 2], [6, -1.4, 1.6]], 0.15, '#a7a296'); under.add(old);
  const clear = tube([[-6, -2.35, 2.4], [6, -2.35, 2.4]], 0.24, '#cf5a3c');
  const squeezed = tube([[-6, -1.4, 0.2], [-3.4, -1.3, -0.2], [-1.6, -0.55, 0.3], [0.4, -1.35, 1.1], [2.4, -2.2, 0.3], [4, -1.2, 0], [6, -1.4, 0.4]], 0.24, '#cf5a3c');
  under.add(clear, squeezed);
  const knots = Array.from({ length: 5 }, (_, i) => { const x = -4.4 + i * 2.1, c = ['#3a302a', '#7d5a8a', '#3f7f94', '#3a302a', '#e0a63a'][i]; const k = tube([[x - 2, -0.6 - (i % 3) * 0.3, 2.7], [x - 0.8, -1.9, 1.6 + (i % 2)], [x + 0.1, -0.7, 2.3], [x + 0.9, -1.8, 0.8], [x + 2, -0.9 - (i % 2) * 0.6, 2.6]], 0.08 + (i % 3) * 0.04, c); under.add(k); return k; });
  // signs of careful work
  const marks = new T.Group(); for (let i = 0; i < 8; i++) marks.add(box(0.5, 0.02, 0.09, '#cf5a3c', -5.2 + i * 1.5, 0.12, 1.75)); lid.add(marks);
  const tags = new T.Group(); for (const x of [-4.6, -1.5, 1.6, 4.7]) { tags.add(box(0.5, 0.36, 0.05, '#fff7e6', x, -2.0, 2.72), box(0.32, 0.05, 0.06, '#3a302a', x, -1.96, 2.73)); } under.add(tags);
  const board = new T.Group(); board.add(box(0.1, 1.4, 0.1, '#7a5233', -0.5, 0.7, 0), box(0.1, 1.4, 0.1, '#7a5233', 0.5, 0.7, 0), box(1.5, 0.95, 0.08, '#fff7e6', 0, 1.35, 0), box(1.3, 0.07, 0.1, '#3f7f94', 0, 1.55, 0), box(1.3, 0.07, 0.1, '#cf5a3c', 0, 1.35, 0), box(1.3, 0.07, 0.1, '#e0a63a', 0, 1.15, 0)); board.position.set(4.4, 0.1, 2.5); lid.add(board);
  // wear
  const patches = Array.from({ length: 11 }, (_, i) => { const p = box(0.9 + (i % 3) * 0.3, 0.03, 0.7 + (i % 2) * 0.35, i % 2 ? '#5b5854' : '#6d6a64', -4.9 + ((i * 4.3) % 10), 0.115 + i * 0.002, -0.7 + ((i * 1.7) % 3.4)); p.rotation.y = (i % 5) * 0.05; lid.add(p); return p; });
  const cracks = Array.from({ length: 6 }, (_, i) => { const g = new T.Group(); for (let k = 0; k < 4; k++) { const b = box(0.5, 0.02, 0.045, '#3b3733', k * 0.4, 0, (k % 2) * 0.16); b.rotation.y = k % 2 ? 0.7 : -0.6; g.add(b); } g.position.set(-4.6 + i * 1.7, 0.14, 0.3 + ((i * 1.3) % 2.2)); lid.add(g); return g; });
  const pool = new T.Mesh(new T.CylinderGeometry(1.25, 1.25, 0.03, 20), M('#7fb3c4')); pool.position.set(-1.4, 0.16, 1.2); pool.scale.z = 0.62; lid.add(pool);
  const barriers = new T.Group(); for (const x of [-3.2, 0.4]) { const b = new T.Group(); b.add(box(0.08, 0.8, 0.08, '#4a3a30', 0, 0.4, -0.6), box(0.08, 0.8, 0.08, '#4a3a30', 0, 0.4, 0.6), box(0.1, 0.24, 1.7, '#f3ead2', 0, 0.68, 0)); for (const z of [-0.55, 0, 0.55]) b.add(box(0.12, 0.24, 0.26, '#c8553d', 0, 0.68, z)); b.position.set(x, 0.1, 1.2); barriers.add(b); } lid.add(barriers);

  let s = { patches: 1, cracks: 0, trees: 1, shut: 0, tangle: 0 }, picks = {}, want = { open: 1, lift: 0.5 }, now = { open: 1, lift: 0.5 }, t = 0, still = false;
  const grown = (o, on, k) => { const v = o.scale.x + ((on ? 1 : 0.001) - o.scale.x) * k; o.scale.setScalar(Math.max(0.001, v)); o.visible = v > 0.02; };
  let size = '';
  function fit() {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h || size === `${w}x${h}`) return; size = `${w}x${h}`;
    renderer.setSize(w, h, false); cam.aspect = w / h;
    const d = Math.max(24.5, Math.min(46, 28.5 / Math.min(1.42, cam.aspect * 0.92) * 0.98)); cam.userData.d = d; cam.updateProjectionMatrix();
  }
  return {
    el, flat: false,
    set(state, p, view, isStill) { s = state; picks = p; want = view; still = isStill; },
    frame(dt) {
      fit(); t += dt; const k = still ? 1 : Math.min(1, dt * 4.5);
      now.open += (want.open - now.open) * k; now.lift += (want.lift - now.lift) * (still ? 1 : Math.min(1, dt * 2.4));
      panel.position.y = -now.open * 3.1; panel.visible = now.open < 0.97; lid.position.y = now.lift * 2.3; lid.rotation.x = -now.lift * 0.1;
      const d = cam.userData.d || 30, a = 0.5 + (still ? 0 : Math.sin(t * 0.14) * 0.05), up = 0.42 - now.lift * 0.12;
      cam.position.set(Math.sin(a) * Math.cos(up) * d, Math.sin(up) * d, Math.cos(a) * Math.cos(up) * d); cam.lookAt(0, -0.75 + now.lift * 0.75, 0);
      grown(marks, picks.look === true, k); grown(tags, picks.record === true, k); grown(board, picks.share === true, k); grown(clear, picks.space === true, k); grown(squeezed, picks.space === false, k); grown(old, picks.look === true || want.lift > 0.9, k);
      patches.forEach((o, i) => grown(o, i < s.patches, k)); cracks.forEach((o, i) => grown(o, i < s.cracks, k)); knots.forEach((o, i) => grown(o, i < s.tangle, k)); grown(barriers, s.closed, k);
      const ps = pool.scale.x + ((s.wet ? 1 : 0.001) - pool.scale.x) * k; pool.scale.set(ps, 1, ps * 0.62); pool.visible = ps > 0.02;
      trees.forEach((o) => { o.scale.setScalar(o.scale.x + (s.trees - o.scale.x) * k); });
      shops.forEach((o, i) => { const sh = o.userData.shutter, v = sh.scale.y + (([1, 3, 0].slice(0, s.shut).includes(i) ? 1 : 0.01) - sh.scale.y) * k; sh.scale.y = v; sh.position.y = 1.22 - 0.6 * v; });
      if (!s.closed && want.lift < 0.9 && !still) rick.position.x = ((rick.position.x + 6.6 + dt * 1.5) % 12) - 6.6; rick.visible = rick.position.x > -5.6 && rick.position.x < 5.5;
      renderer.render(scene, cam);
    },
  };
}
