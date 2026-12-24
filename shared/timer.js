/** Countdown with no clock of its own: the caller feeds it seconds. */
export function createTimer(seconds) {
  let left = seconds;
  let running = false;
  return {
    get left() { return left; },
    get used() { return seconds - left; },
    get running() { return running; },
    get done() { return left <= 0; },
    start() { running = true; },
    pause() { running = false; },
    tick(dt) { if (running) left = Math.max(0, left - dt); return left; },
    lose(s) { left = Math.max(0, left - s); return left; },
  };
}
