/** Decision points in a row. asks = { id: { text, options: [{ text, next: true | false }] } }, path = [ids]. false ends the scene. */
export const begin = (path, step = 0) => ({ step, path, ask: path[0], careful: null });
export function choose(s, asks, index) {
  const o = asks[s.ask]?.options[index]; if (s.careful !== null || !o) return s; if (!o.next) return { ...s, careful: false, last: s.ask };
  const next = s.path[s.path.indexOf(s.ask) + 1]; return next ? { ...s, ask: next } : { ...s, careful: true, last: s.ask };
}
/** No decision is also one: the work goes on. */
export const timeUp = (s) => (s.careful === null ? { ...s, careful: false, late: true } : s);
