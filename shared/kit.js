/** Small helpers used by several games. */
export const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const clamp5 = (v) => Math.max(0, Math.min(5, Math.round(v)));
export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** A field of short x long units, turned to suit the screen and centred. Gives both directions of the mapping. */
export function fieldMap(w, h, short, long, pad = 0) {
  const wide = w > h, a = wide ? long : short, b = wide ? short : long;
  const k = Math.min((w - pad * 2) / a, (h - pad * 2) / b), x0 = (w - a * k) / 2, y0 = (h - b * k) / 2;
  return {
    k, wide, x0, y0, w: a * k, h: b * k,
    to: (p) => (wide ? { x: x0 + p.v * k, y: y0 + p.u * k } : { x: x0 + p.u * k, y: y0 + p.v * k }),
    from: (q) => (wide ? { u: (q.y - y0) / k, v: (q.x - x0) / k } : { u: (q.x - x0) / k, v: (q.y - y0) / k }),
  };
}
/** Middle of an element, measured inside a parent. For the moving hand. */
export function middle(el, root, fy = 0.55) {
  const b = el.getBoundingClientRect(), a = root.getBoundingClientRect();
  return { x: b.left - a.left + b.width / 2, y: b.top - a.top + b.height * fy };
}
