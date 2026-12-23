// Keeps this device and the cloud in step: pull, merge (never overwrite),
// push. Changes push once, a few seconds after the last one. Never throws.
import { mergeStates, syncable } from './sync.js';

const PUSH_DELAY = 3000;
export const RESEND_SECONDS = 60;
export const CODE_WINDOW_MS = 3600000;

// onAccount(email): the cloud refused a session for another account than the
// confirmed one; nothing was read or written.
export function createSyncer({ cloud, getState, setState, now = Date.now, schedule = setTimeout, cancel = clearTimeout, onAuthLost = () => {}, onAccount = () => {} }) {
  let running = null;
  let timer = null;
  const st = { lastSync: null, error: null };
  // True only while the last sync succeeded and no new one has started: only then may leaving() push without
  // a pull. It is not stored, so after a reload it is false until a sync has worked again.
  let inStep = false;
  // What syncs of the state the row took last. Without a change in it leaving() has nothing to push, and must
  // not: another device may have written a newer row.
  let sent = null;
  const toSend = () => JSON.stringify(syncable(getState()));

  async function run() {
    inStep = false;
    const pulled = await cloud.pull();
    if (!pulled.ok) {
      st.error = pulled.error;
      if (pulled.error === 'auth') onAuthLost();
      else if (pulled.error === 'account') onAccount(pulled.email);
      return pulled;
    }
    const merged = mergeStates(getState(), pulled.state);
    const changed = JSON.stringify(merged) !== JSON.stringify(getState());
    if (changed) setState(merged);
    // Not `merged`: setState may have added what the merge earned (badges, medals), and that belongs in the row too.
    const mine = toSend();
    const pushed = await cloud.push(getState());
    if (!pushed.ok) {
      st.error = pushed.error;
      if (pushed.error === 'account') onAccount(pushed.email);
      return pushed;
    }
    inStep = true;
    sent = mine;
    st.lastSync = now();
    st.error = null;
    return { ok: true, changed };
  }

  return {
    // One sync at a time; a second call waits for the running one.
    syncNow() {
      if (!running) running = run().finally(() => { running = null; });
      return running;
    },
    // Something changed locally: sync soon. Always pull and merge first, so
    // a device that was away never rolls the cloud back.
    changed() {
      if (timer) cancel(timer);
      timer = schedule(async () => {
        timer = null;
        // A sync that is still running may have sent the state from before this change: then one more follows.
        await this.restored();
      }, PUSH_DELAY);
    },
    // The state was replaced by an older one (a restored backup): merge it with the cloud now, after the
    // running sync if there is one. Its run() clears inStep, so nothing is pushed on leaving until it works.
    restored() {
      if (!running) return this.syncNow();
      return running.then((first) => this.syncNow().then((res) => ({ ...res, changed: !!(res.changed || first.changed) })));
    },
    // The app goes to the background: one last push, with no pull. Skipping it loses nothing: the state is
    // saved on the device and the next sync merges it. Left open on purpose: a change of the last PUSH_DELAY is
    // pushed over a row that another device may have updated. That device still has its own work, and its next
    // sync merges it back into the row.
    leaving: () => (inStep && toSend() !== sent ? cloud.push(getState()) : Promise.resolve(null)),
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
