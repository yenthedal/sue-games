/** A plywood site table with the things people leave on it. Ballpoint doodles instead of portraits. */
import { rng } from '../../shared/random.js';

function grain() {
  const r = rng(21); let d = '';
  for (let i = 0; i < 46; i++) { const y = i * 14 + r() * 8; d += `<path d="M-10 ${y}c${150 + r() * 90} ${r() * 20 - 10} ${300 + r() * 90} ${r() * 24 - 12} 500 ${r() * 10 - 5}s${230 + r() * 80} ${r() * 22 - 11} 520 ${r() * 8 - 4}" stroke="${r() < 0.5 ? '#a8763c' : '#ddb277'}" stroke-width="${0.8 + r() * 2.2}" opacity="${0.35 + r() * 0.4}"/>`; }
  for (const [x, y] of [[170, 130], [760, 420], [560, 60]]) for (let k = 1; k < 5; k++) d += `<ellipse cx="${x}" cy="${y}" rx="${k * 8}" ry="${k * 3.6}" stroke="#8a5a28" stroke-width="1.300" opacity=".6"/>`;
  return d;
}
export const TABLE = `<svg class="table" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 0h1000v640H0z" fill="#c9985a"/><g fill="none">${grain()}</g></svg>`;

/** Things on the table, placed by CSS at the edges. */
export const CHAI = '<svg class="chai" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="56" cy="60" rx="38" ry="34" fill="#6b4320" opacity=".35"/><circle cx="50" cy="50" r="35" fill="#dfe6e2" stroke="#33454a" stroke-width="2.500"/><circle cx="50" cy="50" r="28" fill="#a9602a" stroke="#6b3815" stroke-width="2"/><path d="M30 44c8-12 24-14 34-6" stroke="#dba06a" stroke-width="4" fill="none" stroke-linecap="round"/><g stroke="#93a7a6" stroke-width="2">' + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${50 + Math.cos(a) * 29} ${50 + Math.sin(a) * 29}L${50 + Math.cos(a) * 34} ${50 + Math.sin(a) * 34}"/>`; }).join('') + '</g></svg>';
export const HELMET = '<svg class="helmet" viewBox="0 0 160 160" aria-hidden="true"><ellipse cx="90" cy="96" rx="64" ry="54" fill="#5a3714" opacity=".35"/><ellipse cx="78" cy="80" rx="66" ry="56" fill="#e9b41d" stroke="#4d3406" stroke-width="3"/><ellipse cx="76" cy="74" rx="48" ry="40" fill="#f6cb3d" stroke="#4d3406" stroke-width="2"/><path d="M34 60c24-12 60-12 84 0M30 76c28-8 64-8 92 0M38 94c22 8 54 8 76 0" stroke="#b98508" stroke-width="5" fill="none"/></svg>';
export const PENCIL = '<svg class="pencil" viewBox="0 0 200 26" aria-hidden="true"><path d="M8 20h170l16-9" stroke="#5a3714" stroke-width="7" opacity=".35"/><path d="M4 4h150v14H4z" fill="#b72c22" stroke="#4a0f0a" stroke-width="2"/><path d="M4 8.500h150M4 13.500h150" stroke="#7a1a13" stroke-width="1.500"/><path d="M154 4l30 7-30 7z" fill="#ecc891" stroke="#4a0f0a" stroke-width="2"/><path d="M175 8.500l9 2.500-9 2.500z" fill="#222"/></svg>';

/** One doodle for each role: the thing they would bring to the table. */
const D = {
  contractor: 'M10 46c0-10 6-14 14-14h20c10 0 14 6 14 14M18 32V20c0-8 28-8 28 0v12M24 24h16M14 54h46M20 46v8M52 46v8M30 40h8',
  city: 'M26 34c-8-6-6-22 8-22s16 16 8 22v8h14v10H12V42h14zM10 58h48M18 47h32',
  finance: 'M14 8h40v52H14zM20 14h28v10H20zM21 32h5M31 32h5M42 32h5M21 41h5M31 41h5M42 41h5M21 50h5M31 50h5M42 50h5',
  bidder: 'M12 14l30-6 10 46-30 6zM20 22l18-4M22 30l18-4M24 38l18-4M26 46l10-2M46 30l12 18M56 50l4 6-7-3',
  operator: 'M8 50h30v8H8zM12 50V34h16l6 16M30 38l14-22 14 14M58 30l-2 14-10 2-2-8zM12 34v-8h12v8M14 54h1M23 54h1M32 54h1',
  engineer: 'M8 44L46 10l12 12L20 56zM46 10c-6-3-10 3-6 7l12 11M8 44c-3 7 5 14 12 12M20 40l14-12M26 46l8-7',
  foreman: 'M10 42c0-34 48-34 48 0M4 42h60v8H4zM30 16h8v26h-8M20 24v18M48 24v18',
  shop: 'M34 10v44M20 56h28M12 18h44M12 18L4 36h16zM56 18l-8 18h16zM4 36c2 8 14 8 16 0M48 36c2 8 14 8 16 0',
};
export const doodle = (id) => `<svg class="doodle" viewBox="0 0 68 66" aria-hidden="true"><path d="${D[id]}" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/** The marks that a played answer leaves on its piece of road. Shape differs, not only colour. */
export const MARK = {
  rule: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="none" stroke="#a31f2b" stroke-width="3"/><circle cx="20" cy="20" r="11.500" fill="none" stroke="#a31f2b" stroke-width="1.500"/><path d="M13 20l5 6 10-12" fill="none" stroke="#a31f2b" stroke-width="3.500"/></svg>',
  help: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 21l8 9 15-20" fill="none" stroke="#1f3f94" stroke-width="4" stroke-linecap="round"/></svg>',
  miss: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 14c0-9 15-9 15 0 0 6-8 6-8 13M20 33v1" fill="none" stroke="#3a3128" stroke-width="4" stroke-linecap="round"/></svg>',
  scold: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 8l12 8-6 6 13 4-4 10M23 26l13-4M16 16l12-10" fill="none" stroke="#3a3128" stroke-width="3" stroke-linejoin="round"/></svg>',
};
