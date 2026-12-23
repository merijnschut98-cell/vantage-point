// Keeps this device and the cloud in step: pull, merge (never overwrite),
// push. Changes push once, a few seconds after the last one. Never throws.
import { mergeStates } from './sync.js';

const PUSH_DELAY = 3000;
const WRITE_TRIES = 3;
export const RESEND_SECONDS = 60;
export const CODE_WINDOW_MS = 3600000;

// onAccount(email): the cloud refused a session for another account than the
// confirmed one; nothing was read or written.
// account(): whose progress is on the device. A sync that was under way when it changed stops there.
// onStored(state): the row of that account now holds this state.
export function createSyncer({ cloud, getState, setState, now = Date.now, schedule = setTimeout, cancel = clearTimeout, onAuthLost = () => {}, onAccount = () => {}, account = () => '', onStored = () => {} }) {
  let running = null;
  let timer = null;
  // True only while the last sync succeeded and no new one has started: only
  // then is it safe to push without a pull first.
  let inStep = false;
  // The row's updated_at as this device last wrote it: leaving() writes only
  // while the row still has it.
  let rev = null;
  const st = { lastSync: null, error: null };

  const failed = (res) => {
    st.error = res.error;
    if (res.error === 'account') onAccount(res.email);
    return res;
  };

  // The account `rev` belongs to.
  let revOf = '';
  const moved = () => ({ ok: false, error: 'moved' });

  async function run() {
    const who = account();
    inStep = false;
    let changed = false;
    // The write holds only if the row is still the one that was pulled. If it
    // is not, another device wrote: pull and merge again, at most twice more.
    for (let tries = 0; tries < WRITE_TRIES; tries += 1) {
      const pulled = await cloud.pull();
      if (account() !== who) return moved();
      if (!pulled.ok) {
        if (pulled.error === 'auth') onAuthLost();
        return failed(pulled);
      }
      const merged = mergeStates(getState(), pulled.state);
      if (JSON.stringify(merged) !== JSON.stringify(getState())) {
        setState(merged);
        changed = true;
      }
      const pushed = await cloud.push(merged, pulled.rev);
      if (account() !== who) return moved();
      if (!pushed.ok) return failed(pushed);
      if (pushed.written === false) continue;
      inStep = true;
      rev = pushed.rev || null;
      revOf = who;
      onStored(merged);
      st.lastSync = now();
      st.error = null;
      return { ok: true, changed };
    }
    return failed({ ok: false, error: 'push' });
  }

  // The sync asked for while another one was running, to start after it.
  let next = null;

  return {
    // One sync at a time; a second call waits for the running one. With
    // `fresh` (back in the app) it gets a sync that pulls after this call:
    // the running one may have pulled long ago, before the page was frozen.
    syncNow({ fresh = false } = {}) {
      if (!running) {
        running = run().finally(() => { running = null; });
        return running;
      }
      if (!fresh) return running;
      if (!next) {
        let changed = false;
        next = running
          .then((res) => { changed = !!res.changed; }, () => {})
          .then(() => { next = null; return this.syncNow(); })
          // what the first one brought in still needs drawing
          .then((res) => (res.ok ? { ...res, changed: res.changed || changed } : res));
      }
      return next;
    },
    // Something changed locally: sync soon. Always pull and merge first, so
    // a device that was away never rolls the cloud back.
    changed() {
      if (timer) cancel(timer);
      timer = schedule(async () => {
        timer = null;
        // A sync that is running may have merged before this change.
        await this.syncNow({ fresh: true });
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
