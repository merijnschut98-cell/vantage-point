// Keeps this device and the cloud in step: pull, merge (never overwrite),
// push. Changes push once, a few seconds after the last one. Never throws.
import { mergeStates, syncable } from './sync.js';
import { KEY, UNKNOWN, ownerOf, address, defaultState } from './storage.js';

const PUSH_DELAY = 3000;
const WRITE_TRIES = 3;
export const RESEND_SECONDS = 60;
export const CODE_WINDOW_MS = 3600000;
// The pauses before the next try after a failure that passes without the user; the last one repeats. Eight seconds
// first: a phone that wakes up often has no usable network for a moment, and says nothing when it has. Then a minute:
// the client keeps the answer of a failed token refresh for that long. At most a quarter of an hour: an app left open
// through a long outage asks four times an hour and is still soon back in step.
export const RETRY_SECONDS = [8, 60, 120, 240, 480, 900];
// A server that asks to wait is obeyed, but never for longer than a day (a timer cannot run much past three weeks).
const WAIT_MAX_MS = 86400000;
// Who asked for a sync. The later one of the list wins when two share an attempt.
const BY = ['auto', 'return', 'user'];

// onAccount(email): the cloud refused a session for another account than the
// confirmed one; nothing was read or written.
// account(): whose progress is on the device. A sync that was under way when it changed stops there.
// onStored(state): the row of that account now holds this state.
// on(), visible(): a retry is planned and run only while sync is on and the app is on screen.
// retry(): what a planned retry calls; it must end in syncNow({ by: 'auto' }) or in nothing.
export function createSyncer({ cloud, getState, setState, now = Date.now, schedule = setTimeout, cancel = clearTimeout, onAuthLost = () => {}, onAccount = () => {}, account = () => '', onStored = () => {}, on = () => true, visible = () => true, retry }) {
  let running = null;
  let timer = null;
  let timerFor = '';
  // The last failure, when it passes by itself: whose, when, and not to be tried before `notBefore`.
  let wanted = null;
  let retryTimer = null;
  // How many retries in a row have failed since the count last started.
  let step = 0;
  // True only while the last sync succeeded and no new one has started: only
  // then is it safe to push without a pull first.
  let inStep = false;
  // The row's updated_at as this device last wrote it: leaving() writes only
  // while the row still has it.
  let rev = null;
  const st = { lastSync: null, error: null };

  const stopRetry = () => {
    if (retryTimer !== null) cancel(retryTimer);
    retryTimer = null;
  };
  const stopPush = () => {
    if (timer) cancel(timer);
    timer = null;
  };
  // Still to be obeyed. A clock that was set back to before the failure says nothing about the wait: then it is over.
  const held = () => !!wanted && wanted.who === account() && now() >= wanted.at && now() < wanted.notBefore;
  // Plans the retry from the moment of the failure, so planning it again does not push it back.
  function arm() {
    stopRetry();
    if (running || !wanted || wanted.who !== account() || !on() || !visible()) return;
    const pause = RETRY_SECONDS[Math.min(step, RETRY_SECONDS.length - 1)] * 1000;
    const longest = Math.max(pause, wanted.notBefore - wanted.at);
    const due = Math.max(wanted.at + pause, wanted.notBefore) - now();
    retryTimer = schedule(fire, Math.max(0, Math.min(due, longest, WAIT_MAX_MS)));
  }
  let fire;

  const failed = (res) => {
    st.error = res.error;
    const passes = res.passing === true || res.error === 'network';
    const asked = Number.isFinite(res.wait) ? Math.max(0, res.wait * 1000) : 0;
    wanted = passes ? { who: account(), at: now(), notBefore: now() + Math.min(asked, WAIT_MAX_MS) } : null;
    if (!passes) step = 0;
    if (res.error === 'account') onAccount(res.email);
    return res;
  };

  // The account `rev` belongs to.
  let revOf = '';
  const moved = () => ({ ok: false, error: 'moved' });

  async function run() {
    const who = account();
    inStep = false;
    wanted = null;
    let changed = false;
    // The write holds only if the row is still the one that was pulled. If it
    // is not, another device wrote: pull and merge again, at most twice more.
    for (let tries = 0; tries < WRITE_TRIES; tries += 1) {
      const pulled = await cloud.pull();
      if (account() !== who) return moved();
      if (!pulled.ok) {
        if (pulled.error === 'auth') onAuthLost();
        return { ...failed(pulled), changed };
      }
      const before = getState();
      const merged = mergeStates(before, pulled.state);
      // Not always `merged`: setState may add what the merge earned (badges, medals), and that belongs in the row
      // too. A setState that was not taken (another tab took over) leaves `merged`, which still holds the row.
      let mine = merged;
      if (JSON.stringify(merged) !== JSON.stringify(before)) {
        setState(merged);
        if (getState() !== before) mine = getState();
        changed = true;
      }
      const pushed = await cloud.push(mine, pulled.rev);
      if (account() !== who) return moved();
      if (!pushed.ok) return { ...failed(pushed), changed };
      if (pushed.written === false) continue;
      inStep = true;
      rev = pushed.rev || null;
      revOf = who;
      onStored(mine);
      st.lastSync = now();
      st.error = null;
      step = 0;
      return { ok: true, changed };
    }
    failed({ ok: false, error: 'push', passing: true });
    return { ok: false, error: 'push', changed };
  }

  // The sync asked for while another one was running, to start after it.
  let next = null;
  let nextBy = 'auto';

  const api = {
    // One sync at a time; a second call waits for the running one. With
    // `fresh` (back in the app) it gets a sync that pulls after this call:
    // the running one may have pulled long ago, before the page was frozen.
    // by: 'user' (a button, a sign-in), 'return' (back in the app or online)
    // or 'auto' (a change on the device, a retry). The first two start the
    // pauses again; the last two wait when the server asked for that.
    syncNow({ fresh = false, by = 'user' } = {}) {
      if (by !== 'auto') step = 0;
      if (!running) {
        if (by !== 'user' && held()) {
          arm();
          return Promise.resolve({ ok: false, error: st.error, changed: false });
        }
        stopRetry();
        running = run().finally(() => { running = null; arm(); });
        return running;
      }
      if (!fresh) return running;
      if (!next) {
        let changed = false;
        nextBy = by;
        next = running
          .then((res) => { changed = !!res.changed; }, () => {})
          .then(() => { next = null; return this.syncNow({ by: nextBy }); })
          // what the first one brought in still needs drawing
          .then((res) => ({ ...res, changed: res.changed || changed }));
      } else if (BY.indexOf(by) > BY.indexOf(nextBy)) nextBy = by;
      return next;
    },
    // After anything that may have switched sync off, changed whose progress
    // this is, or hidden the app: what no longer applies is cancelled, and a
    // retry that may run again is planned.
    check() {
      if (timer && (!on() || timerFor !== account())) stopPush();
      if (wanted && wanted.who !== account()) { wanted = null; step = 0; stopRetry(); }
      if (!on() || !visible()) stopRetry();
      else if (retryTimer === null) arm();
    },
    // Something changed locally: sync soon. Always pull and merge first, so
    // a device that was away never rolls the cloud back.
    changed() {
      stopPush();
      timerFor = account();
      timer = schedule(async () => {
        timer = null;
        // A sync that is running may have merged before this change.
        await this.syncNow({ fresh: true, by: 'auto' });
      }, PUSH_DELAY);
    },
    // The app goes to the background: one last push, with no pull, so only
    // when in step, and only onto the row this device last wrote. If another
    // device wrote since, nothing changes. A skipped push loses nothing: the
    // state is saved on the device and the next sync merges it.
    leaving() {
      if (!inStep || !rev || account() !== revOf) return Promise.resolve(null);
      const seen = rev;
      const who = revOf;
      const sent = getState();
      return cloud.push(sent, seen).then((res) => {
        if (account() !== who) return res;
        if (res.ok && res.written) onStored(sent);
        // A sync that ran meanwhile knows a newer one.
        if (res.ok && res.written && rev === seen) rev = res.rev;
        return res;
      });
    },
    status: () => ({ ...st }),
  };

  fire = () => {
    retryTimer = null;
    // Asked again here: nobody may have said that sync went off or the app went away.
    if (!wanted || wanted.who !== account() || !on() || !visible()) return;
    if (held()) { arm(); return; }
    step += 1; // if this one fails too, the next pause is longer
    (retry || (() => api.syncNow({ by: 'auto' })))();
  };
  return api;
}

// What the page URL says after a login link: a session token, an error (an
// expired or used link), or nothing to do with sign-in.
export function authReturn(hash) {
  const h = String(hash || '');
  if (/(^|[#&])access_token=/.test(h)) return 'token';
  if (/(^|[#&])error(_code)?=/.test(h)) return 'error';
  return null;
}

// Whole seconds until a new code may be asked for: 60 down to 0.
export function resendWait(sentAt, now) {
  if (!Number.isFinite(sentAt) || !Number.isFinite(now)) return 0;
  return Math.max(0, Math.min(RESEND_SECONDS, Math.ceil((sentAt + RESEND_SECONDS * 1000 - now) / 1000)));
}

// The code this device asked for in the last hour, so the field survives a
// page that was thrown away while the mail app was open. Stored data is
// untrusted: anything off-shape is null.
export function pendingCode(ui, now) {
  const p = ui && typeof ui === 'object' ? ui.syncPending : null;
  if (!p || typeof p !== 'object') return null;
  if (typeof p.email !== 'string' || p.email.length > 254) return null;
  if (!Number.isFinite(p.sentAt) || !Number.isFinite(now)) return null;
  const age = now - p.sentAt;
  if (age < 0 || age > CODE_WINDOW_MS) return null;
  return { email: p.email, sentAt: p.sentAt };
}

// ---- Whose progress is on this device (shared phones) ----
// One rule keeps two people apart: a pull or a push happens only when the session's address is the owner of the
// progress on the device. Only a sign-in, or an answer to the question, changes the owner.
// The rules live here and in storage.js, not in a new file: a new module is missing on a phone whose update was cut
// short.

// UNKNOWN and ownerOf() are in storage.js: a restored backup needs them there too.
export { UNKNOWN, ownerOf };

// The same value gives the same text, whatever the order of its keys (the database reorders them).
const canon = (v) => (Array.isArray(v) ? v.map(canon)
  : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, canon(v[k])])) : v);
// These change with the calendar, without anyone practising.
const BY_DATE = ['quests', 'freezes', 'freezeLog', 'streak'];
const NOT_WORK = [...BY_DATE, 'version', 'onboarded', 'weekly', 'dailyGoal'];
const textOf = (state, without) => {
  const s = syncable(state);
  for (const k of without) delete s[k];
  return JSON.stringify(canon(JSON.parse(JSON.stringify(s))));
};

// A short fingerprint of the progress (cyrb53 and the length).
export function printOf(state) {
  const text = textOf(state, BY_DATE);
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < text.length; i += 1) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return `${text.length}.${(4294967296 * (2097151 & b) + (a >>> 0)).toString(36)}`;
}

// A merge adds empty lists and objects (bests.byDrill, badges, filmsSeen): they are not progress. Only here, not in
// printOf: the fingerprints that are already stored stay valid.
const filled = (v) => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return v;
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, filled(x)]).filter(([, x]) => !(x && typeof x === 'object' && Object.keys(x).length === 0)));
};
const workOf = (state) => JSON.stringify(filled(JSON.parse(textOf(state, NOT_WORK))));
export const hasProgress = (state) => workOf(state) !== workOf(defaultState());
// True only when the owner's cloud row took exactly this progress.
export const isStored = (state) => !!state.settings.syncPrint && state.settings.syncPrint === printOf(state);

// A clean start for `email` ('' after "erase everything"). Language and theme belong to the screen, not the person.
export function freshState(state, email, at) {
  const base = defaultState();
  const { lang, theme } = state.settings;
  return { ...base, settings: { ...base.settings, lang, theme, syncEmail: email, syncOwner: email, syncOn: email !== '', handed: Math.max(at, handedOf(state) + 1), leftovers: { at, all: email === '' } } };
}

// Changes whenever the progress on the device changes hands: by a first sign-in, a switch, an "add" or an erase.
export const handedOf = (state) => { const at = (state.settings || {}).handed; return Number.isSafeInteger(at) && at > 0 ? at : 0; };
export const handsOf = (state) => `${ownerOf(state)}|${handedOf(state)}`;

// Progress set aside for someone else, until it is back with its owner.
const KEPT = `${KEY}:kept:`;
const keysOf = (store) => {
  const out = [];
  try { for (let i = 0; i < store.length; i += 1) out.push(store.key(i)); } catch { /* blocked */ }
  return out.filter((k) => typeof k === 'string');
};
const drop = (store, key) => { try { store.removeItem(key); } catch { /* blocked */ } };

// [{ key, owner, state }], owner '' when it is unknown. An unreadable copy is left alone and not listed.
export function listKept(store) {
  return keysOf(store).filter((k) => k.startsWith(KEPT)).flatMap((key) => {
    try {
      const state = JSON.parse(store.getItem(key));
      if (!state || typeof state !== 'object' || Array.isArray(state)) return [];
      const name = key.slice(KEPT.length);
      return [{ key, owner: /^\?\d+$/.test(name) ? '' : name, state }];
    } catch { return []; }
  });
}

// True once the copy is certainly on the device.
export function keepAside(store, state, at) {
  const owner = ownerOf(state);
  const old = listKept(store).find((k) => k.owner === owner);
  const all = syncable(owner !== UNKNOWN && old ? mergeStates(state, old.state) : state);
  const text = JSON.stringify(all);
  const key = KEPT + (owner === UNKNOWN ? UNKNOWN + at : owner);
  if (owner === UNKNOWN && listKept(store).some((k) => !k.owner && JSON.stringify(k.state) === text)) return true;
  try { store.setItem(key, text); return store.getItem(key) === text; } catch { return false; }
}

// What else of a person is in localStorage. `all` (erase everything): also copies set aside and the login.
export function removeLeftovers(store, all) {
  const mine = (k) => k === `${KEY}:backup` || k === 'vp-flame-grew' || k.startsWith('spraakwater:corrupt:') || k.startsWith('vp:testgen:') || k === 'vp:test:kept'
    || (all && (k.startsWith(KEPT) || k.startsWith('sb-')));
  for (const k of keysOf(store).filter(mine)) drop(store, k);
}

// What happens when an account signs in, out, or meets someone else's progress.
// write(state): keep it in memory and on the device, without queueing a sync; false when it could not be stored.
// askWhose and confirmAccount: the two sheets. sync(): start a sync. say(key): a toast. restart(): load the page again.
// settle(state): the state with the round that still waits on the cards after a take counted (core/round.js).
// Between the write in startOver and the restart `closing` is true: the screens still hold the previous person's data.
export function createAccounts({ store, getState, write, cloud, syncer, sync, recordings, settle = (s) => s, askWhose, confirmAccount, say = () => {}, restart = () => {}, now = Date.now, wait = (ms) => new Promise((r) => { setTimeout(r, ms); }) }) {
  let closing = false;
  let asking = null;
  // Later than every earlier change of hands, also when the clock was set back.
  const stamp = () => Math.max(now(), handedOf(getState()) + 1);
  const set = (patch) => { const s = getState(); return write({ ...s, settings: { ...s.settings, ...patch } }); };

  // Progress set aside for the present owner comes back. Written first, removed after.
  function adopt() {
    const owner = ownerOf(getState());
    if (owner === '' || owner === UNKNOWN) return;
    for (const k of listKept(store)) if (k.owner === owner) takeBack(k);
  }
  function takeBack(k) {
    const s = getState();
    const m = mergeStates(s, k.state);
    if (!write({ ...m, settings: { ...m.settings, handed: stamp() } })) { write(s); return false; }
    drop(store, k.key);
    return true;
  }

  function claim(email, on) {
    const s = getState();
    const { syncPending, ...ui } = s.ui || {};
    const print = ownerOf(s) === email ? s.settings.syncPrint : '';
    if (!write({ ...s, ui, settings: { ...s.settings, syncEmail: email, syncOwner: email, syncPrint: print || '', syncOn: on, ...(ownerOf(s) === email ? {} : { handed: stamp() }) } })) return false;
    adopt();
    return true;
  }

  // After the write in startOver, and at the next start when the app closed before it was done.
  // atOnce: nothing of the next person is there yet, so every recording goes, also one made while the clock was ahead.
  // A page that slept in between may wake up beside a tab in which the next person has been busy: it leaves both the
  // state and the recordings alone, and the start that follows does the rest by the time.
  async function tidy(atOnce = false) {
    const mark = getState().settings.leftovers;
    if (!mark || !Number.isFinite(mark.at)) return;
    const slept = () => atOnce && Math.abs(now() - mark.at) > 10000;
    if (slept()) return;
    removeLeftovers(store, mark.all === true);
    if (mark.all) set({ leftovers: { at: mark.at } });
    if (recordings.available) {
      const list = await recordings.read();
      if (slept() || (!list && !atOnce)) return; // done at the next start
      const old = atOnce ? [] : list.filter((r) => r.ts < mark.at);
      let done = true;
      if (atOnce || old.length === list.length) done = await recordings.clear();
      else for (const r of old) done = (await recordings.remove(r.id)) && done;
      if (!done) return; // tried again at the next start
    }
    set({ leftovers: undefined });
  }

  async function startOver(email) {
    const s = getState();
    const login = !!(s.settings.syncOn || s.settings.syncEmail);
    closing = true;
    if (!write(freshState(s, email, now()))) {
      write(s);
      closing = false;
      // Those two writes cancelled a push that was waiting.
      if (s.settings.syncOn) syncer.changed?.();
      return false;
    }
    if (email === '' && login) await Promise.race([cloud.signOut(), wait(3000)]);
    await Promise.race([tidy(true), wait(3000)]);
    restart();
    return true;
  }

  const dropLogin = () => { for (const k of keysOf(store).filter((x) => x.startsWith('sb-'))) drop(store, k); };
  // `leaving` stays until the login is gone: a page that closes or loads again before that leaves the rest to boot().
  async function off() {
    set({ syncOn: false, leaving: true }); // first: nothing may ask or sync while the sign-out runs
    // Without a network and with a token that has run out, the client tries for 25 seconds.
    await Promise.race([cloud.signOut(), wait(3000)]);
    dropLogin();
    set({ leaving: undefined });
  }

  async function decide(email, verified) {
    const from = ownerOf(getState());
    let answer = verified ? 'yes' : null;
    const here = settle(getState());
    if (from !== '' && hasProgress(here)) {
      answer = await askWhose({ email, owner: from === UNKNOWN ? '' : from, stored: isStored(here) });
    } else if (!verified) answer = (await confirmAccount(email)) ? 'yes' : 'no';
    if (answer === 'yes') answer = from === '' || from === UNKNOWN ? 'add' : 'fresh';
    if (answer !== 'add' && answer !== 'fresh') {
      await off();
      say('syncSignedOut');
      return 'no';
    }
    // Read again: the state may have moved while the question was open.
    const before = getState();
    const s = settle(getState());
    const known = from !== '' && from !== UNKNOWN;
    // Nothing has changed then, and the other account does not stay signed in on top of it.
    const giveUp = async () => { await off(); say('whoseFailed'); return 'failed'; };
    if (hasProgress(s) && !isStored(s) && (answer === 'fresh' || known) && !keepAside(store, s, now())) return giveUp();
    const ok = answer === 'fresh' ? await startOver(email) : claim(email, true) || (write(before), false);
    if (!ok) return giveUp();
    if (answer === 'add') await sync();
    return answer;
  }

  const ask = (email, verified = false) => {
    // No address is nobody: '' would mean "erase everything" further on.
    if (!address(email)) return off().then(() => { say('syncSignedOut'); return 'no'; });
    if (!asking) asking = decide(address(email), verified).finally(() => { asking = null; });
    return asking;
  };

  return {
    get closing() { return closing; },
    ask,
    // A code was right. 'same': go on with the first sync; anything else: the question was asked and answered.
    signedIn(email) {
      const to = address(email);
      const from = ownerOf(getState());
      if (!to) return ask(to);
      if (from === '' || from === to) {
        const before = getState();
        if (claim(to, !!before.settings.syncOn)) return Promise.resolve('same');
        write(before);
        return off().then(() => { say('whoseFailed'); return 'failed'; });
      }
      // On before the question, with the old owner still there: every pull and push is refused, and after a restart the
      // first sync is refused too and asks again.
      const s = getState();
      const { syncPending, ...ui } = s.ui || {};
      write({ ...s, ui, settings: { ...s.settings, syncOn: true } });
      return ask(to, true);
    },
    // One last sync while the login is still there, so that nothing has to be set aside later.
    async turnOff() {
      set({ syncOn: false, leaving: true });
      await Promise.race([syncer.syncNow({ fresh: true }), wait(5000)]);
      await off();
    },
    async erase() { if (!(await startOver(''))) say('whoseFailed'); },
    // The row of the owner now holds this state.
    stored(state) {
      const print = printOf(state);
      if (getState().settings.syncPrint !== print) set({ syncPrint: print });
    },
    // At every start and after a restored backup, before the first sync.
    boot() {
      if (getState().settings.leaving) {
        if (!getState().settings.syncOn) dropLogin();
        set({ leaving: undefined });
      }
      if (typeof getState().settings.syncOwner !== 'string') {
        const owner = ownerOf(getState());
        if (owner) set({ syncOwner: owner });
      }
      adopt();
      return tidy();
    },
    // Progress from before any sign-in: the next account that signs in gets it, unless someone says it is not theirs.
    unclaimed: () => ownerOf(getState()) === '' && hasProgress(getState()),
    notMine: () => set({ syncOwner: UNKNOWN, handed: stamp() }),
    // Sync is off, and the progress of this address is still on the screen of whoever holds the device.
    staying() {
      const s = getState();
      const owner = ownerOf(s);
      return !s.settings.syncOn && owner !== UNKNOWN && hasProgress(s) ? owner : '';
    },
    // Something here may be in no account: erasing would lose it for good.
    unsaved: () => hasProgress(getState()) && !isStored(getState()),
    // Before a backup of somebody else replaces what is here: a later switch clears the state from before the backup.
    setAside() {
      const s = getState();
      const mine = ownerOf(s) === '' ? { ...s, settings: { ...s.settings, syncOwner: UNKNOWN } } : s;
      return !hasProgress(s) || isStored(s) || keepAside(store, mine, now());
    },
    // Copies of others, or of an unknown person, for the line in Settings.
    kept: () => listKept(store).filter((k) => k.owner !== ownerOf(getState())),
    takeBack(key) {
      const k = listKept(store).find((x) => x.key === key && !x.owner);
      return !!k && takeBack(k);
    },
  };
}
