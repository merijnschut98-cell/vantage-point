// The version line on the settings screen: the cache name of the app shell (sw.js CACHE).
// Only a string of exactly that shape can pass; nothing else in the cache list reaches the page.
// A phone that moves from the worker before 2026-12-22 has two names for a moment; the lowest number is the one serving this page.
const NAME = /^vantage-point-v(\d{1,6})$/;
export function versionName(keys) {
  if (!Array.isArray(keys)) return '';
  let best = '', low = Infinity;
  for (const k of keys) {
    const m = typeof k === 'string' ? NAME.exec(k) : null;
    if (m && Number(m[1]) < low) { low = Number(m[1]); best = k; }
  }
  return best;
}
