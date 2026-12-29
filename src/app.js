// App shell: state, persistence, navigation.
import './core/frameguard.js';
import { legacyRoute } from './core/moduleexit.js';
import { load, save, KEY, needsWelcome, importBackup, parseBackup, exportText } from './core/storage.js';
import { dayKey, reconcileStreak } from './core/progress.js';
import { buildLesson, makePrompt } from './core/lesson.js';
import { translator } from './i18n.js';
import { reminderMeta } from './core/reminder.js';
import { weeklyReview } from './core/review.js';
import { runTailor, fallbackPick } from './core/tailor.js';
import { aiErrorText } from './ui/dom.js';
import { parseChallenge, challengePrompt } from './core/share.js';
import { parseRateLink, parseAnswer, addFriendRating } from './core/friend.js';
import { dueReviews } from './core/spaced.js';
import en from './content/prompts.en.js';
import nl from './content/prompts.nl.js';
import { renderHome } from './ui/home.js';
import { leaveAndonIntro } from './ui/guide.js';
import { renderRound } from './ui/round.js';
import { renderFeedback } from './ui/feedback.js';
import { renderDone } from './ui/done.js';
import { renderProgress } from './ui/progress.js';
import { renderSettings } from './ui/settings.js';
import { renderConversation } from './ui/conversation.js';
import { renderWelcome } from './ui/welcome.js';
import { renderTour } from './ui/tour.js';
import { renderRealweek } from './ui/realweek.js';
import { renderWeekly } from './ui/weekly.js';
import { renderFriendRate } from './ui/friendrate.js';
import { needsWeeklyReset, weekFocus, chooseFocus } from './core/weekly.js';
import { ownedDrills, maintenanceDrill } from './core/mastery.js';
import { loadModule } from './content/courses/index.js';
import { commitPlanDraft, newPlanId, withEnglish } from './core/course.js';
import { recoverRound } from './core/round.js';
import { backfillFlair, afterSync } from './core/flair.js';
import { createCloud } from './core/cloud.js';
import { createSyncer, createAccounts, ownerOf, handsOf, handedOf, authReturn } from './core/syncer.js';
import { recordings } from './core/recordings.js';
import { sameOwner } from './core/storage.js';
import { restoreState, joinTabs } from './core/sync.js';
import { confirmAccount, askWhose } from './ui/accountconfirm.js';
import { homeSubject } from './core/today.js';
import { renderLesson } from './ui/lesson.js';
import { renderDue } from './ui/due.js';
import { renderTest } from './ui/practicetest.js';
import { renderPiece } from './ui/spokencheck.js';
import { renderSituation } from './ui/situation.js';
import { renderGlossary } from './ui/glossary.js';
import { renderApply } from './ui/apply.js';
import { renderListenback } from './ui/listenback.js';
import { renderModule } from './ui/modulescreen.js';
import { renderLevelCheck } from './ui/levelcheck.js';
import { renderBadges } from './ui/badges.js';
import { routeLeave, inRound, stayHome, resumeAtBoot, startSayItDrill } from './ui/drillround.js';
import { watchBack } from './ui/backnav.js';
import { loadCaseScreen } from './ui/caseloader.js';
import { loadSheetScreen } from './ui/sheetloader.js';
import { renderNow } from './ui/nowpack.js';

const SCREENS = {
  home: renderHome,
  round: renderRound,
  feedback: renderFeedback,
  done: renderDone,
  progress: renderProgress,
  realweek: renderRealweek,
  weekly: renderWeekly,
  settings: renderSettings,
  conversation: renderConversation,
  welcome: renderWelcome,
  tour: renderTour,
  friendrate: renderFriendRate,
  lesson: renderLesson,
  due: renderDue,
  test: renderTest,
  piece: renderPiece,
  known: renderLevelCheck,
  situation: renderSituation,
  glossary: renderGlossary,
  apply: renderApply,
  listenback: renderListenback,
  module: renderModule,
  badges: renderBadges,
  case: loadCaseScreen,
  sheet: loadSheetScreen,
  now: renderNow,
};

// The service worker object, or nothing: some private windows have none, and a browser that blocks site storage throws on reading it.
function swContainer() {
  try { return navigator.serviceWorker; } catch { return null; }
}

const storage = (() => {
  try {
    const k = '__probe__';
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
    return localStorage;
  } catch {
    const mem = {};
    return { getItem: (k) => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; }, key: (i) => Object.keys(mem)[i] ?? null, get length() { return Object.keys(mem).length; } };
  }
})();

// The service worker can't read localStorage; give it what the reminder needs.
function writeMeta(state) {
  if (!('caches' in window)) return;
  const meta = reminderMeta(state);
  caches.open('spraakwater-meta')
    .then((c) => c.put('./__meta', new Response(JSON.stringify(meta), { headers: { 'Content-Type': 'application/json' } })))
    .catch(() => {});
}

const root = document.getElementById('app');
let cleanup = null;

// Screens on which a new version may reload the page: home, and the list of "Wereld nu" (not an item being read), so
// that a withdrawn item does not stay on a phone that is left there.
const restful = (screen, params) => screen === 'home' || (screen === 'now' && !params.itemId);

export const app = {
  state: load(storage),
  session: null, // { prompts, index, xp, levelUp } during a lesson
  lessonRound: null, // { subject, lessonId, back } while a round started from a lesson runs (ui/drillround.js)
  installPrompt: null,
  navSeq: 0, // bumped on every navigation; async starters check it before navigating
  targeting: false,

  get lang() { return this.state.settings.lang; },
  get content() { return this.lang === 'en' ? en : nl; },
  get t() { return translator(this.lang); },
  // 'start' (the overview of all subjects) or a subject that is on screen.
  get subject() { return homeSubject(this.state.ui); },
  setSubject(id, screen = 'home') {
    this.setState({ ...this.state, ui: { ...(this.state.ui || {}), subject: id } });
    this.go(screen);
  },
  modules: {}, // 'lang:moduleId' -> loaded module (promise), course bodies on demand
  moduleFails: {}, // 'lang:moduleId' -> failed loads so far
  // In Dutch, the module with the English word next to each term (he needs
  // both at work). The English file is only for the terms: if it fails to
  // load, the Dutch module comes back as it is.
  openModuleTerms(subject, moduleId) {
    const nl = this.openModule(subject, moduleId);
    if (this.lang !== 'nl') return nl;
    return Promise.all([nl, this.openModule(subject, moduleId, 'en').catch(() => null)]).then(([a, b]) => withEnglish(a, b));
  },
  openModule(subject, moduleId, lang = this.lang) {
    const key = `${lang}:${moduleId}`;
    if (!this.modules[key]) {
      const attempt = this.moduleFails[key] || 0;
      this.modules[key] = loadModule(subject, moduleId, lang, attempt).catch((err) => {
        delete this.modules[key];
        this.moduleFails[key] = attempt + 1;
        throw err;
      });
    }
    return this.modules[key];
  },
  // Resolves true once the round is open, false if the module failed to load.
  startSayIt(subject, moduleId, lessonId) {
    return this.openModule(subject, moduleId).then((mod) => {
      const l = mod.lessons.find((x) => x.id === lessonId);
      if (!l) { this.go('home'); return true; }
      if (subject === 'speak' && startSayItDrill(this, l)) return true; // the drill of the lesson, not its sayIt text
      this.session = null;
      this.go('round', {
        prompt: { id: `course:${lessonId}`, drill: 'explain', body: l.sayIt, extra: { course: { subject, lessonId, terms: l.terms.map((x) => x.term), ...(l.sober === true ? { sober: true } : {}) } }, seenIds: [] },
        modifier: null,
      });
      return true;
    }).catch(() => { this.toast(this.t('loadError')); return false; });
  },
  today() { return dayKey(new Date()); },

  // Keeps the state here and on the device; false when the device could not store it.
  write(next) {
    if (this.stale) return false;
    this.state = next;
    writeMeta(next);
    const saved = save(storage, next);
    // Sync switched off or the progress changed hands: no timer of the old situation stays. Optional call: an update
    // that was cut short can leave this file beside an older syncer.js.
    this.syncer?.check?.();
    return saved;
  },
  setState(next, fromSync = false) {
    // Another person has taken over and the page is about to load again: this screen still holds the previous one.
    if (this.accounts.closing || this.stale) return;
    this.write(next);
    // Signed-in devices push their changes a few seconds later.
    if (!fromSync && this.syncer && next.settings.syncOn) this.syncer.changed();
  },
  cloud: null,
  syncer: null,
  accounts: null, // whose progress is on this device (core/syncer.js); set right below this object
  connect() {
    // Read on every call: pull and push refuse a session for any other address than the owner of the progress here.
    const owner = () => ownerOf(this.state);
    this.cloud = createCloud({ expect: owner });
    this.syncer = createSyncer({
      cloud: this.cloud,
      getState: () => this.state,
      // What another device earned is stored here too, quietly (v16 flair).
      setState: (s) => this.setState(afterSync(s, Date.now()), true),
      account: owner,
      onStored: (s) => this.accounts.stored(s),
      // A sync that failed for a passing reason is tried again, while sync is on and the app is on screen.
      on: () => this.state.settings.syncOn && !this.stale && !this.accounts?.closing,
      visible: () => document.visibilityState !== 'hidden',
      retry: () => {
        // As on return to the app: a tab that heard nothing may hold somebody else's state.
        if (takenOver(storage.getItem(KEY))) return;
        this.startSync({ by: 'auto' }).then((res) => { if (res.ok && res.changed && root.dataset.screen === 'home') this.go('home'); });
      },
      // Signed out elsewhere or the session expired: say so, and show the sign-in form again.
      onAuthLost: () => {
        if (!this.state.settings.syncOn) return;
        this.updateSettings({ syncOn: false });
        // Found out by a restore: one message instead of two on top of each other.
        if (this.restoreToast && this.restoreToast.isConnected) {
          this.restoreToast.remove();
          this.toast(`${this.t('importDone')}. ${this.t('syncSignedOut')}`, 6000);
        } else this.toast(this.t('syncSignedOut'));
      },
      // A session for another address than the owner (an old login link, a switch that was not finished): ask, one
      // sheet at a time. With sync off there is nothing to ask.
      onAccount: (email) => {
        if (!this.state.settings.syncOn) return;
        this.accounts.ask(email).then(() => { if (!this.accounts.closing && ['home', 'settings'].includes(root.dataset.screen)) this.go(root.dataset.screen); });
      },
    });
    this.accounts = createAccounts({
      store: storage,
      getState: () => this.state,
      write: (s) => this.write(s),
      cloud: this.cloud,
      syncer: this.syncer,
      sync: () => this.startSync(),
      recordings: recordings(),
      settle: (s) => recoverRound(s, this.today()),
      askWhose: (q) => askWhose(this, q),
      confirmAccount: (email) => confirmAccount(this, email),
      say: (key) => this.toast(this.t(key)),
      restart: () => location.reload(),
    });
  },
  ensureCloud() { return this.cloud; },
  // Pull, merge and push; on the first success after a verified code, sync is on.
  async startSync(opts) {
    // Only a sync that was started with sync off turns it on, not one that was still running when it was turned off.
    const first = !this.state.settings.syncOn;
    const res = await this.syncer.syncNow(opts);
    if (res.ok && first && !this.state.settings.syncOn) {
      // fromSync: the sync just pushed, so turning it on must not queue another push.
      this.setState({ ...this.state, settings: { ...this.state.settings, syncOn: true } }, true);
      this.toast(this.t('syncStarted'));
    }
    return res;
  },
  updateSettings(patch) {
    this.setState({ ...this.state, settings: { ...this.state.settings, ...patch } });
    document.documentElement.lang = this.lang;
    this.applyTheme();
  },
  // Light or dark forces a theme; auto (no attribute) follows prefers-color-scheme.
  applyTheme() {
    const th = this.state.settings.theme;
    const forced = th === 'light' || th === 'dark' ? th : null;
    if (forced) document.documentElement.dataset.theme = forced;
    else delete document.documentElement.dataset.theme;
    // The browser bar follows the canvas: beige in light, deep green in dark.
    for (const m of document.querySelectorAll('meta[name="theme-color"]')) {
      const dark = forced ? forced === 'dark' : /dark/.test(m.media || '');
      m.content = dark ? '#0B291B' : '#E8DFCA';
    }
  },
  exportJson() {
    return exportText(this.state, storage.getItem(KEY));
  },
  // Replaces progress with a backup file's contents; the old value is kept under KEY:backup.
  importJson(text) {
    const read = parseBackup(text);
    if (!read.ok) return read;
    // A tab that slept, or that is about to load again, may hold somebody else's state: what is stored by now would be
    // replaced without a copy.
    if (takenOver(storage.getItem(KEY))) return { ok: false, error: 'save' };
    // Another tab of the same person may have saved work that this one never saw, and it loads again after this.
    if (storage.getItem(KEY) !== JSON.stringify(this.state)) this.state = joinTabs(this.state, load(storage));
    const before = this.state;
    // A backup of the same owner is merged with what is here (restoreState). Any other one replaces it, so what is
    // here is set aside first. No room for that copy: nothing is replaced.
    if (!sameOwner(before, read.state) && !this.accounts.setAside()) return { ok: false, error: 'save' };
    // The new moment is in the first write: another tab must never see the backup as older than its own state.
    const res = importBackup(storage, text, (backup) => restoreState(before, backup), Math.max(Date.now(), handedOf(before) + 1));
    if (res.ok) {
      this.write(recoverRound(load(storage), this.today())); // a round that waited when the backup was made
      this.accounts.boot();
      document.documentElement.lang = this.lang;
      this.applyTheme();
      // With sync on a restore is a merge with the cloud row, at once: the older backup never replaces it. A backup
      // of somebody else is refused there, and that refusal asks.
      if (this.state.settings.syncOn) this.startSync({ fresh: true }).then((r) => { if (r.ok && r.changed && root.dataset.screen === 'home') this.go('home'); });
    }
    return res;
  },

  startLesson() {
    const prompts = buildLesson(this.content, Math.random, this.state.seen, { history: this.state.history, due: this.dueReviews(), focus: weekFocus(this.state, new Date()), owned: ownedDrills(this.state.history), maintain: maintenanceDrill(this.state.history) });
    this.session = { prompts, index: 0, xp: 0, levelUp: false };
    this.go('round', { prompt: prompts[0] });
  },
  // Spaced re-attempts: up to three earlier prompts that are due today.
  dueReviews() {
    return dueReviews(this.state.reviews, this.today(), this.content, this.lang);
  },
  startReviews() {
    const prompts = this.dueReviews().slice(0, 3);
    if (!prompts.length) return this.go('home');
    this.session = { prompts, index: 0, xp: 0, levelUp: false };
    return this.go('round', { prompt: prompts[0] });
  },
  // Only a minute: one short round still keeps the day.
  startQuick() {
    this.session = null;
    this.go('round', { prompt: makePrompt('minute', this.content, Math.random, this.state.seen), timing: { prepS: 5, answerS: 60, questions: 1 } });
  },
  startDrill(drill) {
    this.session = null;
    this.go('round', { prompt: makePrompt(drill, this.content, Math.random, this.state.seen) });
  },
  // Targeted practice: AI-written exercise for the weak spot, or the weekly focus without a key.
  async startTargeted() {
    if (this.targeting) return;
    this.targeting = true;
    const seq = this.navSeq;
    try {
      await this.pickTargeted(seq);
    } finally {
      this.targeting = false;
    }
  },
  async pickTargeted(seq) {
    const review = weeklyReview(this.state.history, Date.now());
    const fallback = () => fallbackPick(review, this.content, Math.random, this.state.seen);
    let prompt;
    let notice = '';
    const { apiKey, model } = this.state.settings;
    if (apiKey) {
      const improvements = this.state.history.filter((e) => e.coach && e.coach.improvement)
        .slice(0, 3).map((e) => e.coach.improvement);
      const res = await runTailor(apiKey, { review, improvements, lang: this.lang, model });
      if (res.ok) prompt = res.prompt;
      else notice = `${this.t('targetFallback')} ${aiErrorText(this.t, res)}`;
    }
    if (this.navSeq !== seq) return; // he navigated away while we waited
    this.session = null;
    this.go('round', { prompt: prompt || fallback(), notice });
  },
  restoreToast: null, // the "Backup restored" message, so a sign-out found by that restore replaces it
  // Small floating message that survives navigation.
  toast(text, ms = 2200) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.textContent = text;
    document.body.append(el);
    setTimeout(() => el.classList.add('out'), ms);
    setTimeout(() => el.remove(), ms + 500);
    return el;
  },
  // Adds an applied round's result to the running lesson, if any.
  addToSession({ xp = 0, levelUp = false, newBests = [], newMilestones = [], medals = [], speakMedals = [], titles = [], goalReached = false } = {}) {
    if (!this.session) return;
    this.session.medals = [...(this.session.medals || []), ...medals];
    this.session.speakMedals = [...(this.session.speakMedals || []), ...speakMedals];
    this.session.titles = [...(this.session.titles || []), ...titles];
    this.session.goalReached = this.session.goalReached || goalReached;
    this.session.xp += xp;
    this.session.levelUp = this.session.levelUp || levelUp;
    this.session.highlights = [...(this.session.highlights || []), ...newBests];
    this.session.milestones = [...(this.session.milestones || []), ...newMilestones];
  },
  // Called by feedback after a round is applied.
  nextAfterRound(result) {
    const s = this.session;
    if (!s) return this.go('home');
    this.addToSession(result);
    s.index += 1;
    if (s.index < s.prompts.length) return this.go('round', { prompt: s.prompts[s.index] });
    const summary = { xp: s.xp, levelUp: s.levelUp, highlights: s.highlights || [], milestones: s.milestones || [], medals: s.medals || [], speakMedals: s.speakMedals || [], titles: s.titles || [], goalReached: !!s.goalReached };
    this.session = null;
    return this.go('done', summary);
  },

  go(screen, params = {}) {
    if (this.accounts.closing || this.stale) return;
    [screen, params] = legacyRoute(screen, params); // an old 'check' link lands on the module screen
    [screen, params] = routeLeave(this, root.dataset.screen, screen, params); // a lesson's drill goes back to its lesson
    if (this.update && this.update.state.ready && restful(screen, params)) {
      // Let the screen being left save first (a lesson's plan), then load the new version.
      if (cleanup) { try { cleanup(); } catch { /* ignore */ } }
      cleanup = null;
      location.reload();
      return;
    }
    this.navSeq += 1;
    // Redrawing Settings after a change keeps your place on the page.
    const keepScroll = screen === 'settings' && root.dataset.screen === 'settings';
    const scrollY = window.scrollY;
    if (screen === 'home') {
      this.challengeId = null; // "Reply" only right after the challenge itself
      if (needsWelcome(this.state)) screen = 'welcome';
      else if (needsWeeklyReset(this.state, new Date())) screen = 'weekly';
    }
    // Leaving the homes ends Andon's one-time introduction (a redraw of home keeps it).
    if (screen !== 'home') leaveAndonIntro(this);
    if (cleanup) {
      try { cleanup(); } catch { /* ignore */ }
    }
    cleanup = null;
    this.land = null; // { el, top }: where the new screen puts its element, when it returns to a place (the module page)
    if (screen === 'home') stayHome(this);
    if (screen === 'home') this.modulePlace = null;
    if (!inRound(screen)) this.lessonRound = null; // after the cleanup: the feedback screen saves on its way out
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    root.replaceChildren();
    root.dataset.screen = screen;
    this.atRest = restful(screen, params);
    if (this.atRest && this.update) this.update.offer();
    let result;
    try {
      result = SCREENS[screen](app, params, root);
    } catch (err) {
      // The weekly screen sits in front of Home: never let it become a dead end.
      if (screen !== 'weekly') throw err;
      console.error(err);
      app.setState(chooseFocus(app.state, new Date(), null));
      root.replaceChildren();
      root.dataset.screen = 'home';
      result = SCREENS.home(app, {}, root);
    }
    if (typeof result === 'function') cleanup = result;
    // Move focus to the new screen's heading so screen readers announce it.
    const heading = root.querySelector('h1, .round-title');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      try { heading.focus({ preventScroll: true }); } catch { /* old browsers */ }
    }
    window.scrollTo(0, keepScroll ? scrollY : this.land ? this.land.el.getBoundingClientRect().top + window.scrollY - this.land.top : 0);
  },
};

app.connect();
// Before anything is drawn or synced: finish a switch that was cut short, and give the owner back what was set aside.
app.accounts.boot();
writeMeta(app.state);
// Another tab signed in, changed hands or erased everything: this one still holds the old state, and its next save
// would bring that back, without the owner. Then it loads again. True when it does.
function takenOver(text) {
  if (!text) return !!app.stale;
  const mine = handedOf(app.state);
  let at;
  try {
    const other = JSON.parse(text);
    at = handedOf(other);
    if (!app.stale) {
      if (handsOf(other) === handsOf(app.state)) return false;
      // An older tab wrote over a newer change of hands: put that back, the older tab then loads again. An event can be
      // old news, so look at what is stored now.
      if (at < mine) { if (storedHanded() < mine) app.write(app.state); return false; }
      if (app.accounts.closing) return false;
    }
  } catch { return !!app.stale; }
  // This tab slept, and saved its old state before it heard: the event still holds the newer one. Put that back, and
  // whatever that tab saved after it.
  const now = storedHanded();
  if (now < at || (app.mended && now === at)) { app.mended = true; try { storage.setItem(KEY, text); } catch { /* full */ } }
  if (!app.stale) {
    app.stale = true; // this page runs on until the new one is there, and may not save any more
    location.reload();
  }
  return true;
}
// Infinity when it cannot be read: then it is left alone.
function storedHanded() {
  try { return handedOf(JSON.parse(storage.getItem(KEY))); } catch { return Infinity; }
}
window.addEventListener('storage', (e) => { if (e.key === KEY) takenOver(e.newValue); });
// The page still waits for a load that did not come through: ask again, or it stays dead.
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && app.stale) location.reload(); });

// The page language follows the UI (screen readers, hyphenation, and date
// inputs in browsers that use it).
document.documentElement.lang = app.lang;
app.applyTheme();
// A plan typed on a lesson-done card when the app was closed: keep it as the plan.
if ((app.state.ui || {}).planDraft) app.setState(commitPlanDraft(app.state, app.today(), newPlanId()));
// The app was closed on the cards after a take: that round is counted now, on its own day. Before the streak freezes
// look at the missed days (reconcileNow below).
{ const next = recoverRound(app.state); if (next !== app.state) app.setState(next); }
// First v16 start: medals and titles for what he already did, quietly, once (Q7).
// Ken's name medal for earlier work is checked on every start (backfillFlair returns the same state when nothing changes).
{ const back = backfillFlair(app.state, Date.now()).state; if (back !== app.state) app.setState(back); }

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  app.installPrompt = e;
  if (root.dataset.screen === 'settings') app.go('settings');
});

// Updates: the installed app can stay open for days, so look for a new
// version whenever it comes to the foreground. A new version installs in the
// background and waits. It takes over while the home screen or the news list shows,
// and the page then reloads: never mid-lesson (src/core/swupdate.js).
if (swContainer() && location.protocol !== 'file:') {
  // Not a static import: the worker before this design puts this file in its old cache, where swupdate.js is missing
  // until the new worker is whole. The app would then not start offline. Without it a new version comes at a next start.
  import('./core/swupdate.js').then(({ updater }) => {
    app.update = updater({
      container: navigator.serviceWorker,
      atHome: () => app.atRest,
      reload: () => location.reload(),
      visible: () => document.visibilityState === 'visible',
      every: (fn, ms) => setInterval(fn, ms),
    });
  }).catch(() => {})
    .then(() => navigator.serviceWorker.register('./sw.js').then((reg) => { app.swReg = reg; if (app.update) app.update.start(reg); }).catch((err) => { app.swError = err && err.name; }));
}

// Cover missed days with streak freezes: at boot and whenever the installed
// app comes back to the foreground (Android keeps it alive across days).
app.reconcile = () => { reconcileNow(); };
function reconcileNow() {
  const r = reconcileStreak(app.state, app.today());
  app.broke = app.broke || r.broke;
  if (r.usedFreeze) {
    app.setState(r.state);
    app.toast(app.t('freezeUsed'));
  }
  return r;
}
reconcileNow();
// Sync: a device that is already signed in. A login link in the address bar
// (an old email, or someone else's link) does nothing: the hash is dropped
// before anything can load the SDK, and it never starts a sync.
if (authReturn(location.hash)) {
  history.replaceState(null, '', location.pathname + location.search);
  app.toast(app.t('syncUseCode'));
}
if (app.state.settings.syncOn) {
  app.startSync().then((res) => {
    // The welcome too: after a switch the new account may turn out to have been welcomed long ago.
    if (res.ok && (root.dataset.screen === 'home' || (root.dataset.screen === 'welcome' && !needsWelcome(app.state)))) app.go('home');
  });
}
// Without a network sync stays on; it goes on as soon as the network is back.
window.addEventListener('online', () => {
  // As on return to the app: a tab that heard nothing may hold somebody else's state.
  if (takenOver(storage.getItem(KEY))) return;
  // A hidden app asks nothing; it syncs when it is looked at again.
  if (document.visibilityState === 'hidden') return;
  // fresh: a sync that was still trying without a network does not stand in for this one. If that one and this one
  // both fail (the network is not usable yet), the syncer tries again after a minute.
  if (app.state.settings.syncOn && app.cloud) app.startSync({ fresh: true, by: 'return' }).then((res) => { if (res.ok && res.changed && root.dataset.screen === 'home') app.go('home'); });
});
document.addEventListener('visibilitychange', () => {
  // A tab that was frozen heard nothing: look before anything is saved or synced.
  if (document.visibilityState === 'visible' && takenOver(storage.getItem(KEY))) return;
  // Hidden: no retry runs and no timer for one stays.
  app.syncer.check?.();
  if (app.state.settings.syncOn && app.cloud) {
    if (document.visibilityState === 'hidden') app.syncer.leaving();
    else {
      // Show what the other device did, as on boot. fresh: a sync that was
      // under way when the app was left has an old pull.
      app.startSync({ fresh: true, by: 'return' }).then((res) => { if (res.changed && root.dataset.screen === 'home') app.go('home'); });
    }
  }
  if (document.visibilityState !== 'visible') return;
  if (app.swReg) app.swReg.update().catch(() => {});
  const r = reconcileNow();
  if ((r.usedFreeze || r.broke) && root.dataset.screen === 'home') app.go('home');
});
// A challenge link (?c=drill.promptId.lang) opens that exact prompt.
// A rating link (?r=…) opens the friend's page; an answer link (?rr=…) stores his friend's rating.
{
  const ch = parseChallenge(location.search);
  const ask = parseRateLink(location.search);
  const answer = parseAnswer(location.search);
  const query = new URLSearchParams(location.search);
  const hasRate = query.has('r');
  const hasAnswer = query.has('rr');
  if (location.search) history.replaceState(null, '', location.pathname);
  const prompt = ch && challengePrompt(ch, ch.lang === 'en' ? en : nl);
  if (answer) {
    const next = addFriendRating(app.state, answer, Date.now());
    if (next !== app.state) {
      app.setState(next);
      app.toast(app.t('friendRated'));
    } else app.toast(app.t('friendUnknown'));
  } else if (hasAnswer) app.toast(app.t('friendUnknown'));
  if (hasRate) {
    // The friend needs no account: nothing is saved and onboarding stays as it was.
    const friendPrompt = ask && challengePrompt(ask, ask.lang === 'en' ? en : nl);
    app.go('friendrate', { ask, prompt: friendPrompt });
  } else if (prompt) {
    if (ch.lang !== app.lang) app.updateSettings({ lang: ch.lang });
    if (needsWelcome(app.state)) app.setState({ ...app.state, ui: { ...(app.state.ui || {}), pendingWelcome: true } });
    app.challengeId = prompt.id;
    app.go('round', { prompt, notice: app.t('challengeNotice'), modifier: null });
  } else if (needsWelcome(app.state) || !resumeAtBoot(app)) {
    app.go(needsWelcome(app.state) ? 'welcome' : 'home');
  }
}
watchBack(app, root);
window.__app = app; // handy for debugging on device
// Last line: the app started. Without this mark src/core/swrescue.js takes a repaired version (tests hold it last).
root.dataset.started = '1';
