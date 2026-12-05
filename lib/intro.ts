/** Delay (seconds) hero animations should wait while the intro loader is covering the page. */
export function introDelay(): number {
  return typeof document !== "undefined" && document.documentElement.dataset.intro ? 1.55 : 0;
}
