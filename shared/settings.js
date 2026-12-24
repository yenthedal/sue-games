/** Sound, motion and vibration choices. Kept on this device only. */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};
const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export const settings = {
  muted: store.get('sue-muted') === '1',
  still: store.get('sue-still') === null ? prefersStill() : store.get('sue-still') === '1',
  setMuted(v) { this.muted = v; store.set('sue-muted', v ? '1' : '0'); },
  setStill(v) {
    this.still = v; store.set('sue-still', v ? '1' : '0');
    document.documentElement.classList.toggle('still', v);
  },
  buzz(pattern = 20) { if (!this.still) navigator.vibrate?.(pattern); },
};
document.documentElement.classList.toggle('still', settings.still);
