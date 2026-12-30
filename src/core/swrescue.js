// The way out of a version that does not start. A new service worker waits until the page asks (src/core/swupdate.js),
// and a reload does not switch workers. When src/app.js does not parse or throws, nobody asks, so a repaired version
// would wait until every window is closed. This script stands apart from app.js: no import, its own tag in index.html.
//
// src/app.js marks #app with data-started as its last line. Without that mark two seconds after the page loaded, this
// looks for a newer version, asks it to take over and reloads once it has. A page that started is never touched.

export const TRIES = 'vp-rescue';
export const MAX = 2; // reloads by itself until a page starts again: never a loop
const WAIT_MS = 2000;

// started(): true once app.js got to its end. container: navigator.serviceWorker. storage(): sessionStorage.
export async function rescue({ started, container, storage, reload }) {
  if (started()) {
    try { storage().removeItem(TRIES); } catch { /* denied */ }
    return;
  }
  // A first visit comes straight from the network: there is nothing newer to take.
  if (!container || !container.controller) return;
  container.addEventListener('controllerchange', () => {
    if (started()) return;
    // Without a place to count, a reload by hand has to do: the new version is in use by then.
    try {
      const n = Number(storage().getItem(TRIES)) || 0;
      if (n >= MAX) return;
      storage().setItem(TRIES, String(n + 1));
    } catch { return; }
    reload();
  }, { once: true });
  const reg = await container.getRegistration();
  if (!reg) return;
  const ask = () => { if (!started() && reg.waiting) reg.waiting.postMessage({ type: 'vp-activate' }); };
  const track = (worker) => { if (worker) worker.addEventListener('statechange', ask); };
  reg.addEventListener('updatefound', () => track(reg.installing));
  track(reg.installing);
  ask();
  await reg.update().catch(() => {});
}

// In the page; not in a frame (src/core/frameguard.js refuses to start there, on purpose).
if (typeof window !== 'undefined' && window.top === window) {
  window.addEventListener('load', () => setTimeout(() => {
    const root = document.getElementById('app');
    let container; // reading it throws in a browser that blocks site storage
    try { container = navigator.serviceWorker; } catch { /* denied */ }
    rescue({
      started: () => !!(root && root.dataset.started),
      container,
      storage: () => window.sessionStorage,
      reload: () => location.reload(),
    }).catch(() => {});
  }, WAIT_MS));
}
