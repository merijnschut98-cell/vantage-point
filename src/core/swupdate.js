// How the page takes a new version of the app (design: docs/superpowers/specs/2026-12-22-sw-update-design.md).
// A new service worker installs in the background and then waits. The page asks it to take over only while the
// home screen shows, and reloads when it has: never in the middle of a lesson. No import: runs in the page and in Node.

// container: navigator.serviceWorker. atHome(): true while the home screen shows. reload(): loads the page again.
export function updater({ container, atHome, reload }) {
  let controlled = !!container.controller;
  const state = { ready: false };
  let reg = null;
  // Ask the waiting worker to take over. Does nothing without one, on a first visit, or away from home.
  const offer = () => {
    if (!reg || !reg.waiting || !container.controller || !atHome()) return false;
    reg.waiting.postMessage({ type: 'vp-activate' });
    return true;
  };
  const track = (worker) => {
    if (worker) worker.addEventListener('statechange', () => { if (worker.state === 'installed') offer(); });
  };
  container.addEventListener('controllerchange', () => {
    // On a first visit the first change is the worker taking this page on: nothing old to replace.
    if (!controlled) { controlled = true; return; }
    if (state.ready) return;
    state.ready = true;
    if (atHome()) reload();
  });
  return {
    state,
    offer,
    start(registration) {
      reg = registration;
      track(reg.installing);
      reg.addEventListener('updatefound', () => track(reg.installing));
      offer();
    },
  };
}
