// The phone's back gesture and the browser's back button go one step back in the app (design
// docs/superpowers/plans/2026-12-23-back-gesture.md). The app keeps as many history entries on top of the first one as
// the screen is deep, and "back" presses whatever is on top: a sheet, a full screen, or the screen's own cross or
// back button, so back and that button always end in the same place. A new screen gets a line in DEPTH and one of those
// controls; a step inside a screen that back undoes first carries data-step (tests/backnav.test.js checks the list).
// Same address; an entry holds only its own number, and that number is not trusted when it is read back.
//
// Entries are only added during a tap or a key: Chrome skips entries added without one on the next back.

// How deep a screen is. It must be deeper than the screen its cross or back button goes to.
export const DEPTH = {
  home: 0, welcome: 0, friendrate: 0, // home counts one more on a subject (depthOf)
  progress: 1, settings: 1,
  module: 2, tour: 2, glossary: 2, due: 2, apply: 2, weekly: 2, realweek: 2, conversation: 2, round: 2, feedback: 2, done: 2, now: 2,
  lesson: 3, badges: 3, listenback: 3, known: 3, test: 3, piece: 3, situation: 3,
  case: 3, // the hard cases, opened from a subject or a module
  sheet: 3, // the cheat sheet, opened from its module
};
const DEEPEST = 20; // no screen comes near; a larger number in an entry is not ours
const LESSON_ROUND = 5; // above the lesson's card stack, which the round goes back to

const all = (doc, sel) => (doc && doc.querySelectorAll ? [...doc.querySelectorAll(sel)] : []);
const overlays = (doc) => all(doc, '[aria-modal="true"]');
const fullFigure = (doc) => all(doc, '.figure-full')[0] || null;

export function depthOf(app, root, doc) {
  const screen = root.dataset.screen;
  const step = root.querySelector('[data-step]');
  let n;
  if (screen === 'home') n = app.subject === 'start' ? 0 : 1;
  else if ((screen === 'round' || screen === 'feedback') && app.lessonRound && app.lessonRound.back) n = LESSON_ROUND;
  else n = Object.hasOwn(DEPTH, screen) ? DEPTH[screen] : 2;
  if (screen === 'lesson' && root.querySelector('.reel-on')) n += 1;
  // A theme card left turned on a subject page: what is opened from there lies one deeper, so back comes through it.
  if (screen !== 'home' && n >= 2 && app.subjectView && app.subjectView.theme && app.subjectView.subject === app.subject) n += 1;
  if (step) n += Math.max(0, Math.min(5, Math.trunc(Number(step.getAttribute('data-step'))) || 0));
  return n + overlays(doc).length + (fullFigure(doc) ? 1 : 0);
}

const press = (el) => { if (el.vpBack) el.vpBack(); else el.click(); };

// One step back from what is on screen.
export function stepBack(app, root, doc) {
  if (doc.fullscreenElement) { try { Promise.resolve(doc.exitFullscreen()).catch(() => {}); } catch { /* gone */ } return; }
  const top = overlays(doc).at(-1);
  if (top) {
    const b = top.querySelector('[data-back]');
    if (b) press(b);
    else top.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    return;
  }
  const figure = fullFigure(doc);
  if (figure) { const close = figure.querySelector('.figure-close'); if (close) press(close); return; }
  const control = ['[data-back]', '.round-top .icon-btn', '.back-btn'].map((sel) => root.querySelector(sel)).find(Boolean);
  if (control) { press(control); return; }
  const screen = root.dataset.screen;
  if (screen === 'progress' || screen === 'settings') app.setSubject('start');
  else if (screen !== 'home') app.go('home');
  else if (app.subject !== 'start') app.setSubject('start');
}

const GESTURES = ['pointerup', 'touchend', 'click', 'keydown'];
const LAND_MS = 1000; // a history.go() that never reports back is given up after this

export function watchBack(app, root, { win = window, doc = document, later = (fn, ms) => setTimeout(fn, ms) } = {}) {
  const history = win.history;
  if (!history || typeof history.pushState !== 'function') return () => {};
  const vpOf = (state) => (state && Number.isInteger(state.vp) && state.vp > 0 && state.vp <= DEEPEST ? state.vp : 0);
  let at = vpOf(history.state); // entries of ours under and including the current one (after a reload: still there)
  let going = false; // our own history.go() is on its way
  let goal = 0; // where it lands
  let goes = 0;
  let fresh = true; // false after a back or forward, until he taps or types again
  try { history.scrollRestoration = 'manual'; } catch { /* old browser */ }

  // Bring the number of entries in line with how deep the screen is.
  function sync() {
    if (going) return;
    const want = depthOf(app, root, doc);
    if (want < at) {
      going = true;
      const mine = ++goes;
      goal = want;
      later(() => {
        if (!going || goes !== mine) return;
        going = false; // the entries below are not there (a number from elsewhere): count again from here
        at = goal;
        try { history.replaceState({ vp: at }, ''); } catch { /* old browser */ }
        sync();
      }, LAND_MS);
      history.go(want - at);
      return;
    }
    const act = win.navigator && win.navigator.userActivation;
    if (want > at && fresh && (!act || act.isActive)) while (at < want) history.pushState({ vp: ++at }, '');
  }

  const onPop = (e) => {
    const n = vpOf(e && 'state' in e ? e.state : history.state);
    if (going) { going = false; at = n; if (n !== goal) fresh = false; sync(); return; } // another number: his own back came first
    fresh = false;
    const back = n < at;
    at = n;
    if (back) stepBack(app, root, doc);
    sync(); // a forward press is taken back here; nothing is ever added
  };
  // After the handlers of the tap have run (they draw the next screen). Only his own events: a click() of ours is not one.
  const onGesture = (e) => { if (e && e.isTrusted === false) return; fresh = true; later(sync, 0); };

  win.addEventListener('popstate', onPop);
  for (const type of GESTURES) win.addEventListener(type, onGesture, true);
  let observer = null;
  if (win.MutationObserver && doc.body) {
    observer = new win.MutationObserver((records) => {
      // a full-screen figure is asked for by a tap inside its own frame, which this page does not hear
      if (records.some((r) => r.type === 'attributes' && r.target.classList && r.target.classList.contains('figure-full'))) fresh = true;
      sync();
    });
    observer.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'data-screen', 'data-step'] });
  }
  sync();
  return () => {
    win.removeEventListener('popstate', onPop);
    for (const type of GESTURES) win.removeEventListener(type, onGesture, true);
    if (observer) observer.disconnect();
  };
}
