# Security Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Close the findings of the 21 Dec security audit that code in this repo can close: a login link from someone else can no longer move a device to another account, no code runs from a third-party origin, a Content Security Policy guards the page that holds the learner's Anthropic key, the progress table and its rules are written down, and new unsafe DOM writes fail a test.

**Architecture:** Sync is bound to a confirmed account: the cloud layer refuses every pull and push unless the signed-in email equals `settings.syncEmail`, and only a tap in a confirm sheet may change `syncEmail` to an address this device did not type. Both SDKs are built once into `src/vendor/` and served same-origin. The CSP is a meta tag generated from the inline scripts of the film and figure pages (sha256 hashes), because those pages run as `srcdoc` frames and inherit the page's policy. Database work is two additive SQL files plus a read-only check file; the integrator compares them with the live database before anything is applied.

**Tech Stack:** Vanilla JS ES modules, `node --test`, `tests/fixtures/fakedom.js`, Playwright (Chromium, WebKit where it can launch) for e2e, esbuild as a one-off build tool for the vendored SDKs (never a runtime dependency), Postgres SQL for Supabase.

**Spec:** `.superpowers/sdd/security-audit-2026-12-21.md` (findings F1 to F11 and the proposed standing checks). Read it with this plan.

**What the audit got right and where this plan differs.** Every claim planned for here was checked against the code at `4f7f0c0`:

| Finding | Checked at | Result |
|---|---|---|
| F1 | `src/app.js:400-409`, `:176-185`, `:411-416`; `src/core/cloud.js:20`; `src/ui/sync.js:21` | Confirmed. Two things the audit did not say: the `visibilitychange` handler pushes on `hidden` without a pull (`app.js:413`), and a reload while a confirm is open would sync again because `syncOn` is still true. So a confirm dialog alone is not enough; the guard has to sit in the cloud layer. |
| F2 | `src/core/cloud.js:9`, `src/core/claude.js:4`, `index.html` | Confirmed. The audit's sample CSP (`script-src 'self'`) would break every film and figure: 136 pages carry 447 inline scripts (187 distinct) and 1068 `style` attributes, and a `srcdoc` frame inherits the parent's CSP. `window.__app` stays: all six e2e scripts use it. |
| F3 | no `supabase/` folder on this branch | Confirmed. |
| F5 | as F3 | Confirmed. This plan uses `octet_length(state::text)` instead of `pg_column_size`, which measures the compressed size. |
| F7 | `src/ui/dom.js:10` and 12 call sites | Confirmed, counts in Task 6. |
| F9 | `src/core/sync.js:45-49`, `:211-238`, `:260-277` | Confirmed. One more: `k in out` in `perKey` is true for inherited names, so a remote key `toString` gives `Math.max(function, n)` = `NaN`. |
| F10 | `src/core/cloud.js:9`; `.claude/worktrees/ask-backend/supabase/functions/ask/index.ts:10` | Confirmed (2.45.4 against 2.119.2). |
| F11 | `src/core/friend.js:13` | Confirmed. |

Not in this plan: F4, F8 and the PKCE half of F1 (see "Decisions for Merijn"), and F6 (unmerged backend, no change needed before launch).

## Global Constraints

- Branch `claude/improvisation-practice-game-voon91`. **A push of this branch deploys to production** (F4). Implementers never push; the integrator pushes, after the checks.
- Test first: every task writes its failing test before the code.
- Before every push: `npm test`, `node src/content/courses/validate.js`, `node e2e/micro.mjs`, `node e2e/look.mjs`, `bash scripts/shellcheck.sh` (it checks HEAD, so commit first). All must pass.
- Every new file under `src/` goes in the `SHELL` list of `sw.js` in the task that creates it (`tests/sw.test.js` fails otherwise). `CACHE` in `sw.js` is bumped once per push, by the integrator, never by an implementer.
- Tests use `tests/fixtures/fakedom.js`. Its NodeLists have no array methods: use `.item(i)`, `.length` or `Array.from(list)`.
- Supabase: never delete anything; additive migrations only; no service role key anywhere; RLS unchanged or tighter. Implementers do not call Supabase or any other remote service, with one exception: the build in Tasks 4 and 10 fetches packages from the npm registry. Only the integrator talks to the live database, and only after the read-only checks in Task 3.
- Never ask for or show secrets. No test, fixture or e2e holds a real key or token; use `sk-ant-test` and `x.y.z`.
- Stored and synced data is untrusted: it reaches the DOM as text nodes only. No new `innerHTML`, `srcdoc` or `trustedSvg` use without a line in the allowlist of Task 6 and a named, constant or escaped source.
- The service worker caches no user data; nothing in this plan changes the `fetch` handler of `sw.js`.
- Copy is in English and Dutch (`src/i18n.js`, both tables, same keys). Most learners use a phone: every new control is a tap, at least 44 px high, and fits 320 px wide without horizontal scroll.
- No model names in commit message bodies.
- `src/core/sync.js` and `src/core/storage.js` are also changed by `docs/superpowers/plans/2026-12-21-perf-migration-release0.md`. Task 7 never runs at the same time as a task of that plan; the integrator runs them one after the other. That plan may have moved `perKey` to `src/core/joins.js`: find it with `grep -rn "function perKey" src/core`. Never edit `tests/fixtures/perf-w0-client/`.
- Pushes, in this order, each with its own `CACHE` bump: **Push A** after Tasks 1-2; **Push B** after Tasks 3-8; **Push C** after Task 9; **Push D** after Task 10. The CSP never ships in the same push as the vendoring. What protects a device is not the wait between pushes: the service worker refreshes each file it serves, one at a time (`sw.js:117-125`), so a device that skipped Push B gets the new `cloud.js` in the same visit as the new `index.html`, and `frameAllowed` (Task 9) keeps a film or figure page that is out of step with the hash list from being shown blank. A day between Push B and Push C is kept as a soak period only. Known and accepted: a device whose first visit after Push C is cut short can hold the new `index.html` with an old `claude.js` for one visit; the coach fails once and heals on the next visit.
- The two migrations are applied by the integrator, apart from the pushes (the app does not depend on them): Task 3's after Push B, Task 5's only after decision 4.
- Reviews: Tasks 1, 2, 3, 4, 5, 6, 7, 9 and 10 touch auth, sync, storage, shared code or the CSP and get an **opus** review. Task 8 gets a sonnet review. Implementers are sonnet.

## Review Focus

Each line names the task whose tests pin it.

1. **A hostile synced payload.** A remote row with `__proto__`, `constructor` and `toString` keys, wrong types, 5000-character strings and markup in text fields must merge without a throw, without touching any prototype, with every string capped, and must show as plain text. Task 7 (`mergeStates survives a hostile row`), Task 2 (the email in the sheet is a text node).
2. **A token from another account.** A device that syncs as `me@example.com` opens a link that signs it in as `other@example.com`: no row is read or written before a yes, not on boot, not when the app goes to the background, not after a reload with the sheet open, and a no leaves the device signed out with its local progress intact. Task 1 (cloud and syncer tests), Task 2 (`e2e/account.mjs`).
3. **An offline first load after the CSP.** With the service worker installed and the network off, a reload boots the app, opens a film frame that says hello, and imports both vendored SDKs, with no CSP message in the console. Task 9 (`e2e/csp.mjs`, section `offline`).
4. **A film or figure page that is out of step with the hash list.** In the repo: a rebuilt film has new inline scripts and a stale meta tag (Task 9, `the CSP meta is what the generator writes` fails and names the command to run). On a device: the service worker refreshes `index.html` on every visit and a frame page only when it is opened, so after any deploy that changes a film or figure a device can hold a new list with an old page, or an old list with a new page. It must never show a blank frame: the page is fetched once more, and if it is still not on the list the existing fallback runs (Task 9, `tests/framecsp.test.js` and e2e section `skew`).
5. **A learner who already syncs when Push A lands.** `syncOn` true and `syncEmail` equal to the session email: sync goes on with no question. `syncOn` true and `syncEmail` empty (the link was opened in another browser than the one typed in): one confirm, then sync goes on. Task 1 (`signInCheck`), Task 2 (e2e section `existing`).

---

### Task 1: Bind sync to a confirmed account (F1, core) [opus review]

**Files:**
- Modify: `src/core/cloud.js`, `src/core/syncer.js`
- Test: `tests/cloud.test.js`, `tests/syncer.test.js`

**Interfaces:**
- Produces, from `cloud.js`:
  - `sameAccount(a, b): boolean`: both are non-empty strings and equal after `trim().toLowerCase()`.
  - `createCloud({ load, url, key, redirect, expect })`: `expect` is optional, `() => string | null | undefined`. When it is given, `pull` and `push` compare the session user's email with `expect()` before any table call. Not the same account: return `{ ok: false, error: 'account', email: <session email> }` and call neither `from('progress').select` nor `upsert`. No session is `{ ok: false, error: 'auth' }` as today. Without `expect` nothing changes.
- Produces, from `syncer.js`:
  - `createSyncer({ ..., onAccount = () => {} })`: when `cloud.pull()` or `cloud.push()` returns `error: 'account'`, call `onAccount(res.email)` once for that run, set `status().error` to `'account'`, return the result. `onAuthLost` is not called for `'account'`.
  - `signInCheck(sessionEmail, syncEmail): 'none' | 'go' | 'ask'`: `'none'` when `sessionEmail` is not a non-empty string; `'go'` when `sameAccount(sessionEmail, syncEmail)`; else `'ask'`.

Decision recorded here: a first sign-in whose session email equals the address typed on this device needs no confirm, because nobody else can put an address in `settings.syncEmail`. The audit's stricter "or sync was off" would add a tap to every normal sign-in and close nothing more.

- [ ] **Step 1: Write the failing tests.**

In `tests/cloud.test.js` (the file's `fakeSupabase` already records `upsert` calls; add a `select` call record to it):

```js
test('sameAccount ignores case and spaces and never matches an empty address', () => {
  assert.equal(sameAccount(' Me@Example.com ', 'me@example.com'), true);
  assert.equal(sameAccount('me@example.com', 'other@example.com'), false);
  assert.equal(sameAccount('', ''), false);
  assert.equal(sameAccount(null, undefined), false);
});

test('push with a session for another account writes nothing', async () => {
  const fake = fakeSupabase({ user: { id: 'u2', email: 'other@example.com' } });
  const cloud = createCloud({ load: async () => ({ createClient: () => fake }), expect: () => 'me@example.com' });
  assert.deepEqual(await cloud.push({ xp: 1 }), { ok: false, error: 'account', email: 'other@example.com' });
  assert.equal(fake.calls.filter((c) => c[0] === 'upsert').length, 0);
});

test('pull with a session for another account reads nothing', async () => {
  const fake = fakeSupabase({ user: { id: 'u2', email: 'other@example.com' }, row: { user_id: 'u2', state: { xp: 9 } } });
  const cloud = createCloud({ load: async () => ({ createClient: () => fake }), expect: () => 'me@example.com' });
  const res = await cloud.pull();
  assert.equal(res.error, 'account');
  assert.equal('state' in res, false);
  assert.equal(fake.calls.filter((c) => c[0] === 'select').length, 0);
});

test('an empty expected address blocks sync; a matching one lets it through', async () => {
  const fake = fakeSupabase();
  const load = async () => ({ createClient: () => fake });
  assert.equal((await createCloud({ load, expect: () => '' }).push({})).error, 'account');
  assert.equal((await createCloud({ load, expect: () => ' M@Example.com' }).push({})).ok, true);
});
```

In `tests/syncer.test.js`:

```js
test('signInCheck: no session, the typed address, or anything else', () => {
  assert.equal(signInCheck(null, 'me@example.com'), 'none');
  assert.equal(signInCheck('Me@Example.com', 'me@example.com '), 'go');
  assert.equal(signInCheck('other@example.com', 'me@example.com'), 'ask');
  assert.equal(signInCheck('me@example.com', ''), 'ask');
});

test('a pull refused for the wrong account tells the app once and changes nothing', async () => {
  const seen = { account: [], authLost: 0 };
  const r = rig({ pull: { ok: false, error: 'account', email: 'other@example.com' }, onAccount: (e) => seen.account.push(e), onAuthLost: () => { seen.authLost += 1; } });
  const before = JSON.stringify(r.state);
  const res = await r.syncer.syncNow();
  assert.equal(res.error, 'account');
  assert.deepEqual(seen.account, ['other@example.com']);
  assert.equal(seen.authLost, 0);
  assert.equal(JSON.stringify(r.state), before);
  assert.equal(r.pushed.length, 0);
  assert.equal(r.syncer.status().error, 'account');
});
```

`rig()` in `tests/syncer.test.js` gets three new options for this: `pull` (the result `cloud.pull` resolves with, in place of `pullOk`), `onAccount` and `onAuthLost`, both passed on to `createSyncer`.

- [ ] **Step 2: Run** `node --test tests/cloud.test.js tests/syncer.test.js`. Expected: FAIL, `sameAccount` and `signInCheck` are not exported.
- [ ] **Step 3: Implement** the four interfaces. In `cloud.js` the check sits in one helper used by both `pull` and `push`, after the session lookup and before `c.from`.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add src/core/cloud.js src/core/syncer.js tests/cloud.test.js tests/syncer.test.js && git commit -m "Sync refuses a session for another account than the confirmed one"`.

---

### Task 2: Ask before a login link changes the account (F1, app) [opus review]

**Files:**
- Create: `src/ui/accountconfirm.js`, `tests/accountconfirm.test.js`, `e2e/account.mjs`
- Modify: `src/app.js` (`ensureCloud`, the boot block at "Sync: back from a login link", a new `askAccount`), `src/i18n.js`, `sw.js` (`SHELL`), `styles.css` only if the sheet needs a rule the badge sheet does not have, `src/core/storage.js` only if `load()` drops an unknown `ui` key (then let `ui.accountAsk` through as a string of at most 254 characters)

**Interfaces:**
- Consumes: `sameAccount`, `createCloud({ expect })`, `createSyncer({ onAccount })`, `signInCheck` from Task 1.
- Produces:
  - `confirmAccount(app, email): Promise<boolean>` from `src/ui/accountconfirm.js`: a modal sheet built like the badge sheet (`src/ui/badges.js:58`: `role: 'dialog'`, `aria-modal`, `aria-labelledby`), appended to `document.body`, focus on the "no" button, removed on answer. Tab and Shift+Tab move between the two buttons and stay in the sheet (the badge sheet blocks Tab because it has one stop; this one has two). Resolves `true` on yes, `false` on no and on Escape. The email goes in through `h()` as a child, never through `trustedSvg`/`html`.
  - `app.askAccount(email): Promise<boolean>`: one sheet at a time (a second call returns the open one's promise). Before the sheet opens it stores `ui.accountAsk = email` (device-only: `ui` never syncs) and it clears that key on either answer. Yes: `updateSettings({ syncEmail: email.trim().toLowerCase() })`, then `startSync()`. No: `await cloud.signOut()`, `updateSettings({ syncOn: false })`, toast `syncSignedOut`.
  - `ensureCloud()` passes `expect: () => this.state.settings.syncEmail` to `createCloud` and `onAccount: (email) => this.askAccount(email)` to `createSyncer`.
  - Boot, when `authReturn(location.hash) === 'token'`: `const who = await app.ensureCloud().who()`, then by `signInCheck(who.email, app.state.settings.syncEmail)`: `'none'` toasts `syncFailed`; `'go'` calls `startSync()` as today; `'ask'` calls `askAccount(who.email)`. The `syncOn` branch without a token stays as it is (the guard and `onAccount` cover it). One more boot branch, for a reload with the sheet open while `syncOn` is false (a first sign-in in a mail app's browser: no hash is left and no sync runs, so the question would never come back and the link is used up): when there is no token and `ui.accountAsk` is set, call `who()`; if `sameAccount(who.email, ui.accountAsk)` call `askAccount(who.email)`, else clear `ui.accountAsk`.
- Copy (exact), keys in both tables of `src/i18n.js`:

| Key | en | nl |
|---|---|---|
| `accountTitle` | `Sync with this account?` | `Synchroniseren met dit account?` |
| `accountBody` | `(e) => \`This device is signed in as ${e}. Your progress on this device will be merged into that account. Only go on if this is your own email address.\`` | `(e) => \`Dit apparaat is aangemeld als ${e}. Je voortgang op dit apparaat wordt samengevoegd met dat account. Ga alleen door als dit je eigen e-mailadres is.\`` |
| `accountYes` | `Yes, this is me` | `Ja, dat ben ik` |
| `accountNo` | `No, sign out` | `Nee, uitloggen` |

- [ ] **Step 1: Write the failing unit test** `tests/accountconfirm.test.js` (fakedom):

```js
// fakedom has no document.body and no tag[attr] selector: make the body, select by attribute alone.
installFakeDom();
document.body = new FakeElement('body');
const app = { t: (k, ...a) => (typeof en[k] === 'function' ? en[k](...a) : en[k]) };   // en: the English table of src/i18n.js
const sheetNow = () => document.body.querySelectorAll('[role="dialog"]');
const EVIL = '<img src=x onerror=alert(1)>@example.com';

test('the sheet shows the address as text and no resolves false', async () => {
  const p = confirmAccount(app, EVIL);
  const sheet = sheetNow().item(0);
  assert.ok(sheet.textContent.includes(EVIL));
  assert.equal(sheet.querySelectorAll('img').length, 0);
  assert.equal(sheet.querySelectorAll('button').length, 2);
  sheet.querySelectorAll('[data-answer="no"]').item(0).click();
  assert.equal(await p, false);
  assert.equal(sheetNow().length, 0);
});
test('yes resolves true and removes the sheet', async () => {
  const p = confirmAccount(app, 'me@example.com');
  sheetNow().item(0).querySelectorAll('[data-answer="yes"]').item(0).click();
  assert.equal(await p, true);
  assert.equal(sheetNow().length, 0);
});
test('Escape resolves false and removes the sheet', async () => {
  const p = confirmAccount(app, 'me@example.com');
  sheetNow().item(0).dispatchEvent({ type: 'keydown', key: 'Escape', preventDefault() {} });
  assert.equal(await p, false);
  assert.equal(sheetNow().length, 0);
});
```

If the fixture dispatches events another way, use the way `tests/badgesui.test.js` closes the badge sheet with Escape; the three assertions stay.

- [ ] **Step 2: Run** `node --test tests/accountconfirm.test.js`. Expected: FAIL, cannot find module `../src/ui/accountconfirm.js`.
- [ ] **Step 3: Implement** `confirmAccount`, the four i18n keys, and add `'src/ui/accountconfirm.js'` to `SHELL`. Run `npm test`. Expected: `# fail 0` (the i18n parity test and `tests/sw.test.js` included).
- [ ] **Step 4: Write the failing e2e** `e2e/account.mjs`, in the style of `e2e/micro.mjs` (`startServer`, `serviceWorkers: 'block'`, viewport 320 x 640). No real sign-in: route both SDK addresses (`https://esm.sh/@supabase/**` and `**/src/vendor/supabase.js*`) to a fake module whose `createClient` returns a client with a fixed session email, `signOut`, and a `from('progress')` that pushes every `select` and `upsert` onto `window.__calls`. Seed `localStorage['spraakwater:v1']` with an init script. Sections and checks:
  - `other account`: state `syncOn: true, syncEmail: 'me@example.com'`, session `other@example.com`, open `/#access_token=x.y.z&refresh_token=r`. Check: the sheet is visible and contains `other@example.com`; `__calls` is empty; after `document.dispatchEvent(new Event('visibilitychange'))` with `visibilityState` overridden to `hidden`, `__calls` is still empty; no horizontal scroll; both buttons are at least 44 px high.
  - `reload`: open the page again with `page.goto('/')` (the fake client does not clear the hash, so a plain reload would keep it). Check: the sheet shows again; `__calls` is empty. Then the same with a first sign-in: state `syncOn: false, syncEmail: ''`, session `other@example.com`, open with the hash, then `page.goto('/')`. Check: the sheet shows again (from `ui.accountAsk`); `__calls` is empty; after "no", `ui.accountAsk` is gone and a further `page.goto('/')` shows no sheet.
  - `no`: tap "no". Check: `signOut` was called; `window.__app.state.settings.syncOn === false`; `syncEmail` is still `me@example.com`; `__calls` is empty; `xp` and `history` in the stored state are unchanged.
  - `yes`: same start, tap "yes". Check: the first two entries of `__calls` are a `select` then an `upsert` (do not assert the total: `updateSettings` queues one more sync 3 s later); `settings.syncEmail === 'other@example.com'`; `syncOn === true`; the upserted state has no `settings`, `ui` or `plan` key.
  - `existing`: state `syncOn: true, syncEmail: 'me@example.com'`, session `Me@Example.com`, no hash. Check: no sheet; one `upsert`.
  - `first sign-in`: state `syncOn: false, syncEmail: 'me@example.com'`, session `me@example.com`, with the hash. Check: no sheet; one `upsert`; `syncOn === true`.
- [ ] **Step 5: Run** `node e2e/account.mjs`. Expected: FAIL in section `other account` (no sheet; `__calls` holds an upsert).
- [ ] **Step 6: Implement** the `app.js` changes from the Interfaces block.
- [ ] **Step 7: Run** `node e2e/account.mjs`, `node e2e/micro.mjs`, `node e2e/look.mjs`, `npm test`. Expected: each exits 0; `# fail 0`.
- [ ] **Step 8: Commit** `git add src/ui/accountconfirm.js src/app.js src/i18n.js sw.js styles.css tests/accountconfirm.test.js e2e/account.mjs && git commit -m "A login link for another account asks before it syncs"`.

**Push A** (integrator): bump `CACHE`, run the checks of Global Constraints plus `node e2e/account.mjs`, push. After the deploy, tell Merijn in one line that a device may ask once which account it syncs with.

---

### Task 3: Record the progress table and its rules (F3) [opus review]

**Files:**
- Create: `supabase/migrations/20261221000000_progress.sql`, `supabase/checks/progress.sql`, `tests/migrations.test.js`

**Interfaces:**
- Produces: the lint in `tests/migrations.test.js`, which Task 5 and every later migration must pass; the check file the integrator runs before applying anything.

The live rules are known (read-only query of `pg_policies`, 21 Dec 2026). `public.progress` has row level security enabled and exactly these three policies, and no delete policy:

| policyname | cmd | roles | qual (using) | with_check |
|---|---|---|---|---|
| `own progress: select` | SELECT | `{authenticated}` | `((select auth.uid()) = user_id)` | none |
| `own progress: insert` | INSERT | `{authenticated}` | none | `((select auth.uid()) = user_id)` |
| `own progress: update` | UPDATE | `{authenticated}` | `((select auth.uid()) = user_id)` | `((select auth.uid()) = user_id)` |

The migration records these names and expressions exactly. On the live database it must change nothing: every statement is a no-op where the thing exists, and the by-command guards mean a second policy for a command can never be created. It never drops, replaces, alters a policy, grants or revokes. Still unknown, and filled in by the integrator from the check output before the commit: column defaults, the foreign key's delete rule, grants per role, `relforcerowsecurity`, triggers.

- [ ] **Step 1: Write the failing test** `tests/migrations.test.js`. It reads every `supabase/migrations/*.sql`, strips `--` comments, lowercases, and asserts:

```js
test('migrations only add', () => {
  // for each file, none of these match:
  // /\bdrop\b/, /\btruncate\b/, /\bdelete\s+from\b/, /\balter\s+policy\b/,
  // /\bdisable\s+row\s+level\b/, /\bcreate\s+or\s+replace\s+table\b/,
  // /\bto\s+[^;()]*\b(anon|public)\b/      (also catches "to authenticated, anon")
  // /\balter\s+table\b[^;]*\balter\s+column\b/
});
test('every table a migration creates has row level security enabled in the same file', () => {
  // each /create table (?:if not exists )?(public\.\w+)/ name also appears in
  // /alter table <name> enable row level security/
});
test('no key in a migration or a check file', () => {
  // none of /eyJ[A-Za-z0-9_-]{20,}/, /sb_secret_/, /sk-ant-/ in supabase/**/*.sql
});
test('the progress check file only reads', () => {
  // supabase/checks/progress.sql without comments: every statement starts with "select"
});
test('the progress migration records own-row rules for signed-in users only', () => {
  // contains: "create table if not exists public.progress",
  // "alter table public.progress enable row level security";
  // exactly three "create policy", all between "do $$" and "end $$", with the names
  // "own progress: select", "own progress: insert", "own progress: update",
  // each "to authenticated", each with "(select auth.uid()) = user_id";
  // insert and update carry "with check"; there is no "for delete" and no "for all";
  // the file has no "grant", "revoke", "force row level security" or "create or replace"
});
```

- [ ] **Step 2: Run** `node --test tests/migrations.test.js`. Expected: FAIL, no such directory `supabase/migrations`.
- [ ] **Step 3: Write** `supabase/migrations/20261221000000_progress.sql`. Header comment, these lines first (the style of the ask backend's migration, which is not in an implementer's worktree), then the line `-- Compared with the live database on: NOT YET (integrator fills this in)`:

```sql
-- Sync: one row of progress per signed-in learner. Recorded from the live database, 21 Dec 2026.
-- Additive only: creates what is missing. Nothing existing is altered, dropped or
-- deleted, and nothing here deletes a row. Safe to run twice. On the live database it changes nothing.
```

Body, exactly:

```sql
create table if not exists public.progress (
  user_id uuid primary key references auth.users (id),
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.progress enable row level security;

do $$
begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'progress' and cmd in ('SELECT', 'ALL')) then
    create policy "own progress: select" on public.progress for select to authenticated
      using ((select auth.uid()) = user_id);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'progress' and cmd in ('INSERT', 'ALL')) then
    create policy "own progress: insert" on public.progress for insert to authenticated
      with check ((select auth.uid()) = user_id);
  end if;
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'progress' and cmd in ('UPDATE', 'ALL')) then
    create policy "own progress: update" on public.progress for update to authenticated
      using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
  end if;
end $$;
```

- [ ] **Step 4: Write** `supabase/checks/progress.sql`: read-only catalogue queries, one per comment heading, no row content: columns and defaults (`information_schema.columns`), `relrowsecurity` and `relforcerowsecurity` (`pg_class`), every policy with `cmd`, `roles`, `qual`, `with_check` (`pg_policies`), table grants per role (`information_schema.role_table_grants`), constraints (`pg_constraint`), triggers (`pg_trigger`, not internal), and `select count(*), max(octet_length(state::text)) from public.progress`.
- [ ] **Step 5: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 6: Commit** `git add supabase tests/migrations.test.js && git commit -m "Record the progress table and its row-level rules"`.

**Integrator, before applying (not an implementer step).** Run `supabase/checks/progress.sql` against the live project, read-only, and keep the output. Then:
1. Edit the `create table` block and the header so the file describes what is live: column defaults, the foreign key's delete rule, grants per role, `relforcerowsecurity`, any trigger on `updated_at`. That block is a no-op live; it is documentation and must be true. Commit that before applying.
2. Go on only if the policy rows in the output are the three in the table above, character for character, `relrowsecurity` is true, and no grant or policy names `anon`.
3. If anything differs, apply nothing and ask Merijn with a multiple-choice question that names the difference in plain words. Removing or narrowing a live policy is not in this plan.
4. Apply the migration. **It must change nothing.** Run the check file again and compare with the output of before: the two must be identical. Any difference is reported to Merijn at once. Then run Supabase's security advisor once and note the date and both results in the file header.

---

### Task 4: Serve both SDKs from the app's own origin (F2a) [opus review]

**Files:**
- Create: `scripts/vendor/package.json`, `scripts/vendor/package-lock.json`, `scripts/vendor/entry-supabase.js`, `scripts/vendor/entry-anthropic.js`, `scripts/vendor/build.sh`, `scripts/vendor/SHA256SUMS`, `src/vendor/supabase.js`, `src/vendor/anthropic.js`, `tests/vendor.test.js`
- Modify: `src/core/cloud.js:9`, `src/core/claude.js:4`, `sw.js` (`SHELL`), `LICENSES.md`, `.gitignore` (`scripts/vendor/node_modules`), `e2e/smoke.mjs` (its two `https://esm.sh/**` routes, near lines 133 and 4236)

**Interfaces:**
- Produces: `src/vendor/supabase.js` (ES module, named export `createClient`), `src/vendor/anthropic.js` (ES module, default export the `Anthropic` class with its static error classes). `cloud.js`: `const SDK_URL = '../vendor/supabase.js'`; the `?retry=N` suffix stays. `claude.js`: `export const SDK_URL = '../vendor/anthropic.js'`.
- Versions: exactly the ones live today, `@supabase/supabase-js@2.45.4` and `@anthropic-ai/sdk@0.133.0`. The bump is Task 10, so a sign-in problem after Push B cannot come from a version change.

- [ ] **Step 1: Write the failing test** `tests/vendor.test.js`:

```js
test('no module is imported from another origin', () => {
  // walk src/ (*.js, not src/vendor/): no match of /import\s*\(\s*[`'"]https?:/ or /from\s+['"]https?:/
  // and no 'esm.sh' anywhere under src/, in sw.js or in e2e/*.mjs
  // (an e2e that still stubs esm.sh would load the real SDK and call api.anthropic.com)
});
test('the vendored files are the ones that were built', () => {
  // sha256 of src/vendor/supabase.js and src/vendor/anthropic.js equal the lines of scripts/vendor/SHA256SUMS
});
test('the vendored Supabase client loads and keeps the session where it was', async () => {
  const { createClient } = await import('../src/vendor/supabase.js');
  const c = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } });
  assert.equal(typeof c.from, 'function');
  assert.equal(c.auth.storageKey, 'sb-ysybqtdzcutmyabfwijl-auth-token');
});
test('the vendored Anthropic SDK loads with its error classes', async () => {
  const Anthropic = (await import('../src/vendor/anthropic.js')).default;
  for (const n of ['AuthenticationError', 'PermissionDeniedError', 'NotFoundError', 'RateLimitError', 'BadRequestError', 'APIConnectionError']) assert.equal(typeof Anthropic[n], 'function');
});
test('the bundles stay small and self-contained', () => {
  // each file under 600 kB; neither contains 'esm.sh', 'unpkg.com', 'jsdelivr'
});
test('LICENSES.md names both SDKs', () => { /* '@supabase/supabase-js' and '@anthropic-ai/sdk' appear */ });
```

- [ ] **Step 2: Run** `node --test tests/vendor.test.js`. Expected: FAIL, `esm.sh` found in `src/core/cloud.js`. If a built bundle later proves impossible to import in Node, move that one assertion to `e2e/account.mjs` (a real browser) and say so in the report; do not drop it.
- [ ] **Step 3: Build.** `scripts/vendor/package.json` is private with three exact `devDependencies`: the two SDKs at the versions above and `esbuild` at the exact version current on the day. Entries: `export { createClient } from '@supabase/supabase-js';` and `export { default } from '@anthropic-ai/sdk';`. This task and Task 10 are the only ones that may reach the network, and only the npm registry. The lockfile does not exist yet: make it once with `npm install --package-lock-only --ignore-scripts` in `scripts/vendor`. `build.sh` runs `npm ci --ignore-scripts` in `scripts/vendor`, then for each entry `npx esbuild <entry> --bundle --format=esm --platform=browser --target=es2020 --minify --legal-comments=eof --outfile=../../src/vendor/<name>.js`, then writes `SHA256SUMS`. The build must end with no external or unresolved import; if esbuild reports one, fix the entry or add a browser alias, never `--external`. Commit the lockfile: it pins the integrity hash of every package. `SHA256SUMS` sits next to the files it checks, so it shows a forgotten rebuild, not tampering; the lockfile and a rebuild are the check against tampering.
- [ ] **Step 4: Point the code at the files** (the two `SDK_URL` lines), add both files to `SHELL`, change the two routes in `e2e/smoke.mjs` so the fakes answer `**/src/vendor/anthropic.js*` and `**/src/vendor/supabase.js*` (no e2e may load a real SDK and call a real service), add a "SDKs (vendored)" section to `LICENSES.md` with each package's name, version and licence text from its npm package, and one line on how to rebuild (`bash scripts/vendor/build.sh`).
- [ ] **Step 5: Run** `bash scripts/vendor/build.sh && git diff --stat src/vendor`. Expected: no change (the build is repeatable). Then `npm test`, `node e2e/micro.mjs`, `node e2e/look.mjs`, `node e2e/account.mjs`, `node e2e/smoke.mjs`. Expected: `# fail 0`; each e2e exits 0.
- [ ] **Step 6: Commit** `git add scripts/vendor src/vendor src/core/cloud.js src/core/claude.js sw.js LICENSES.md .gitignore tests/vendor.test.js e2e/smoke.mjs && git commit -m "Serve the Supabase and Anthropic SDKs from the app's own origin"`.

---

### Task 5: A size limit on a synced row (F5) [opus review]

**Files:**
- Create: `supabase/migrations/20261221000100_progress_state_size.sql`, `tests/statesize.test.js`
- Modify: `tests/migrations.test.js`

**Interfaces:**
- Consumes: the lint of Task 3 and `supabase/checks/progress.sql` (its last query gives the largest row today).
- Produces: constraint `progress_state_size`: `octet_length(state::text) <= 1048576` (1 MiB).

- [ ] **Step 1: Write the failing test** in `tests/migrations.test.js`:

```js
test('the size limit is added once, by name, and only if it is missing', () => {
  // the file contains "progress_state_size", "octet_length(state::text) <= 1048576",
  // "where conname = 'progress_state_size' and conrelid = 'public.progress'::regclass",
  // and "alter table public.progress add constraint"; the lint of Task 3 passes on it
});
```

And `tests/statesize.test.js`, which shows that an honest device stays far under the limit:

```js
test('a device with every list at its cap syncs well under the limit', () => {
  // build a state with every cap filled: 200 history entries, 200 sessions per subject, 200 events with
  // full reflections, the voice log at its cap, friend asks and ratings, and every lesson of every module
  // in the content index done, with checks, tests, medals and plans; strings at their maximum length
  assert.ok(JSON.stringify(syncable(state)).length < 524288);     // half the limit
});
```

If this test cannot pass with honest data, stop and report: the limit is raised in this task before anything is applied, and the test keeps the rule "a full device is under half the limit".

- [ ] **Step 2: Run** `node --test tests/migrations.test.js tests/statesize.test.js`. Expected: FAIL, the migration file does not exist (the size test may already pass; it pins the margin).
- [ ] **Step 3: Write the migration**: a header (additive, safe to run twice, what it limits and why: one account cannot fill the database; that `jsonb::text` is about 10 percent longer than the JSON the app sends; and that the only way back is `alter table public.progress drop constraint progress_state_size`, a manual change by hand that this repo's lint forbids in a migration), then one `do $$ ... $$` block that adds the check constraint when `pg_constraint` has no row `where conname = 'progress_state_size' and conrelid = 'public.progress'::regclass`.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add supabase/migrations/20261221000100_progress_state_size.sql tests/migrations.test.js tests/statesize.test.js && git commit -m "Limit a synced progress row to 1 MiB"`.

**Integrator, before applying.** Applying this is Merijn's choice (decision 4): until he answers, the file is in the repo and nothing is applied. After a yes: read the largest row from the check file. Apply only if it is under 262144 bytes (a quarter of the limit). If it is larger, apply nothing and ask Merijn (multiple choice: a higher limit, or look at why a row is that big first). An existing row over the limit makes the statement fail and change nothing; it never deletes.

---

### Task 6: Unsafe DOM writes need a line in an allowlist (F7) [opus review]

**Files:**
- Create: `tests/domsinks.test.js`
- Modify: `src/ui/dom.js:10`, and the eight `html:` call sites: `src/ui/lesson.js:203`, `src/ui/lessonview.js:41`, `src/ui/flairui.js:35,82,191`, `src/ui/partfinish.js:42`, `src/ui/pathmap.js:50`, `src/ui/standing.js:65`; any test that passes `html:` to `h()`

**Interfaces:**
- Produces: `h(tag, { trustedSvg })` sets `innerHTML`; `h(tag, { html })` no longer does (it becomes a plain attribute). The allowlist below is the contract for every later task and plan.

- [ ] **Step 1: Write the failing test** `tests/domsinks.test.js`:

```js
// A sink is a place where a string becomes markup or code. Every use is listed here with its count.
// To add one: name the source of every value in the commit message and show it is constant, numeric or escaped.
const ALLOWED = {
  'src/ui/dom.js': { innerHTML: 1, trustedSvg: 1 },
  'src/ui/icons.js': { innerHTML: 1 },
  'src/ui/subjectmap.js': { innerHTML: 1 },
  'src/ui/progress.js': { innerHTML: 2 },
  'src/ui/round.js': { innerHTML: 1 },
  'src/ui/film.js': { srcdoc: 2 },
  'src/ui/figure.js': { srcdoc: 1 },
  'src/ui/lesson.js': { trustedSvg: 1 },
  'src/ui/lessonview.js': { trustedSvg: 1 },
  'src/ui/flairui.js': { trustedSvg: 3 },
  'src/ui/partfinish.js': { trustedSvg: 1 },
  'src/ui/pathmap.js': { trustedSvg: 1 },
  'src/ui/standing.js': { trustedSvg: 1 },
};
const SINKS = {
  innerHTML: /\.innerHTML\b/g, outerHTML: /\.outerHTML\b/g, srcdoc: /\.srcdoc\b/g,
  insertAdjacentHTML: /insertAdjacentHTML/g, documentWrite: /document\.write/g,
  eval: /\beval\s*\(/g, newFunction: /new Function\b/g, domParser: /DOMParser|createContextualFragment/g,
  trustedSvg: /\btrustedSvg\b/g, html: /\bhtml\s*:/g,
};
test('every DOM sink in the app is on the allowlist, with its count', () => {
  // walk src/**/*.js and sw.js, skipping src/vendor/; count each SINKS pattern per file;
  // the `html` and `trustedSvg` patterns count only in src/ui/ and src/app.js (a lesson text may say "html:");
  // assert.deepEqual(found, ALLOWED) (files with no sink are left out of `found`)
});
test('h() no longer turns an html attribute into markup', () => {
  const el = h('div', { html: '<b>x</b>' });
  assert.equal(el.querySelectorAll('b').length, 0);
  assert.equal(el.innerHTML, '');
});
```

- [ ] **Step 2: Run** `node --test tests/domsinks.test.js`. Expected: FAIL, `html: 3` found in `src/ui/flairui.js` and not allowed.
- [ ] **Step 3: Rename** the attribute in `dom.js` and at the eight call sites, and in the tests that used it. No other change to what is rendered.
- [ ] **Step 4: Run** `npm test`, `node e2e/look.mjs`, `node e2e/micro.mjs`. Expected: `# fail 0`; each e2e exits 0.
- [ ] **Step 5: Commit** `git add src/ui tests && git commit -m "Rename the markup attribute of h() to trustedSvg and list every DOM sink in a test"`.

---

### Task 7: Clean everything that comes in from another device (F9) [opus review]

**Files:**
- Modify: `src/core/sync.js` (`clean`, `mergeStates`, `mergeBests`), the file that holds `perKey`, `src/core/realweek.js`, `src/core/friend.js`
- Test: `tests/sync.test.js`, `tests/realweek.test.js`, `tests/friend.test.js`

**Interfaces:**
- Produces:
  - `stripUnsafeKeys(value): value` (in `sync.js`, exported): a deep copy of plain JSON without any `__proto__`, `constructor` or `prototype` key at any depth; deeper than 40 levels becomes `null`. `clean(r)` runs it first.
  - `perKey` and the `out[k] =` loop of `mergeBests` test membership with `Object.hasOwn`, never `in`, and skip the three key names.
  - `cleanEvents(v): Event[]` from `realweek.js`: keeps an item only if it is an object with `id` a string of 1 to 40 characters, `type` in `EVENT_TYPES`, `date` matching `DATE_RE`, `text` a non-empty string. `text` is capped at `TEXT_MAX`; `reflection` is `null` or `{ rating: clamped to an integer 1..5 as `reflect` does, next: string capped at NOTE_MAX, skills: the members of SKILLS }`; `topics` at most 2 strings; `shareWithCoach` a boolean when present. Any other field survives only when it is a boolean, a finite number, `null` or a string (capped at 500), so a field a newer version adds is not lost. At most 200 items: when there are more, the 200 with the latest dates, in the order they came.
  - `cleanFriendAsks(v)`, `cleanFriendRatings(v)` from `friend.js`: keys must match `NONCE_RE`. An ask is `{ promptId: string up to 80, drill: string up to 40, ts: finite number }`. A rating is `{ clear, structured, confident: integers 1..5, line: string through the file's cleanLine capped at LINE_MAX, ts: finite number }`; anything else is dropped.
  - In `clean(r)`: `events`, `friendAsks`, `friendRatings` go through their cleaners; `seen` and `drillLevels` keep finite numbers only; `programme`, `weekly` and `quests` are dropped unless they are plain objects. Unknown top-level keys still pass (an older app must not drop what a newer one syncs; `tests/micro-oldclient.test.js` and `tests/speak-oldclient.test.js` stay green).

- [ ] **Step 1: Write the failing tests.** In `tests/sync.test.js`:

```js
const hostile = JSON.parse(`{
  "xp": 5, "__proto__": { "polluted": 1 },
  "days": { "__proto__": { "x": 1 }, "toString": 7, "2026-12-01": 2 },
  "reviews": { "constructor": { "due": "2999-01-01" } },
  "bests": { "__proto__": { "value": 1 } },
  "events": [
    { "id": "e1", "type": "client", "date": "2026-12-24", "text": "<img src=x onerror=alert(1)>", "future": "kept",
      "reflection": { "rating": 99, "next": "${'x'.repeat(5000)}", "skills": ["frame", "evil"] } },
    { "id": { "a": 1 }, "type": "client", "date": "2026-12-24", "text": "t" },
    { "id": "e3", "type": "heist", "date": "2026-12-24", "text": "t" }, "str", null ],
  "friendRatings": { "abc12345": { "clear": 9, "structured": 2, "confident": 3, "line": "hi", "ts": 1 },
                     "good1234": { "clear": 4, "structured": 5, "confident": 3, "line": "${'y'.repeat(999)}", "ts": 2 } },
  "friendAsks": { "BAD KEY": { "promptId": "p", "drill": "minute", "ts": 1 } },
  "seen": { "p1": "many", "p2": 3 }, "drillLevels": { "minute": 1e400, "story": 2 },
  "programme": "soon", "quests": [1, 2], "someNewField": { "a": 1 }
}`);

test('mergeStates survives a hostile row', () => {
  const m = mergeStates(defaultState(), hostile);
  assert.equal({}.polluted, undefined);
  assert.equal(Object.getPrototypeOf(m), Object.prototype);
  assert.equal(Object.getPrototypeOf(m.days), Object.prototype);
  assert.equal(Object.getPrototypeOf(m.bests), Object.prototype);
  assert.equal(Object.hasOwn(m.reviews, 'constructor'), false);
  assert.deepEqual(m.days, { toString: 7, '2026-12-01': 2 });
  assert.equal(m.events.length, 1);
  assert.equal(m.events[0].text, '<img src=x onerror=alert(1)>');   // text stays text; h() renders it as a text node
  assert.equal(m.events[0].future, 'kept');
  assert.deepEqual(m.events[0].reflection, { rating: 5, next: 'x'.repeat(160), skills: ['frame'] });
  assert.deepEqual(Object.keys(m.friendRatings), ['good1234']);
  assert.equal(m.friendRatings.good1234.line.length, 140);
  assert.deepEqual(m.friendAsks, {});
  assert.deepEqual(m.seen, { p2: 3 });
  assert.equal(m.drillLevels.story, 2);
  assert.equal(m.drillLevels.minute, 1);                        // the default; the remote Infinity is dropped
  assert.ok(Object.values(m.drillLevels).every(Number.isFinite));
  assert.notEqual(typeof m.programme, 'string');
  assert.equal(Array.isArray(m.quests), false);
  assert.deepEqual(m.someNewField, { a: 1 });
  assert.doesNotThrow(() => JSON.stringify(m));
  assert.doesNotThrow(() => mergeStates(m, hostile));           // a second pull of the same row
});

test('stripUnsafeKeys removes the three names at any depth and stops at 40 levels', () => { /* nested fixture; a 60-deep chain ends in null */ });
// The test that stops a cleaner from dropping real data, which would empty the cloud copy.
test('a row from an honest device comes through whole', () => {
  const full = { id: 'e1abc', type: 'client', date: '2026-12-24', text: 'Kick-off with the client',
    reflection: { rating: 4, next: 'n', skills: ['frame', 'pause'] }, topics: ['eng.gridbasics'], shareWithCoach: true };
  const open = { id: 'e2abc', type: 'presentation', date: '2026-12-28', text: 'Board update', reflection: null };
  const remote = {
    ...syncable(defaultState()),
    events: [full, open],
    friendAsks: { abcd1234: { promptId: 'p1', drill: 'minute', ts: 1700000000000 } },
    friendRatings: { abcd1234: { clear: 4, structured: 5, confident: 3, line: 'Clear and calm', ts: 1700000000001 } },
    seen: { p1: 3, p2: 1 },
    drillLevels: { ...defaultState().drillLevels, story: 3 },
    programme: /* a valid programme as src/core/programme.js makes it */,
    weekly: /* a valid week as the weekly module makes it */,
    quests: /* a valid day of quests as the quests module makes it */,
  };
  const m = mergeStates(defaultState(), remote);
  for (const k of ['events', 'friendAsks', 'friendRatings', 'seen', 'drillLevels', 'programme', 'weekly', 'quests']) assert.deepEqual(m[k], remote[k], k);
});
```

`'eng.gridbasics'` stands for any module id that `pickableModules` returns; build `programme`, `weekly` and `quests` with the app's own functions, not by hand. `tests/realweek.test.js` and `tests/friend.test.js` get one test per cleaner with the same kinds of bad items, plus: a list of 250 valid events comes back as the 200 latest.

- [ ] **Step 2: Run** `node --test tests/sync.test.js tests/realweek.test.js tests/friend.test.js`. Expected: FAIL, `stripUnsafeKeys` is not exported.
- [ ] **Step 3: Implement** the Interfaces block.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`, the old-client tests and `tests/micro-sync.test.js` included.
- [ ] **Step 5: Commit** `git add src/core tests && git commit -m "Clean events, friend data and unsafe keys in a row from another device"`.

---

### Task 8: A friend-link nonce from the secure generator (F11) [sonnet review]

**Files:**
- Modify: `src/core/friend.js:13`
- Test: `tests/friend.test.js`

**Interfaces:**
- Produces: `newNonce(rand = secureRand)`; `secureRand(): number` in `[0, 1)` from `crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32`. The injectable `rand` stays for tests.

- [ ] **Step 1: Write the failing test:**

```js
test('newNonce does not use Math.random', () => {
  const real = Math.random;
  Math.random = () => { throw new Error('Math.random used'); };
  try { assert.match(newNonce(), /^[a-z0-9]{8}$/); } finally { Math.random = real; }
  assert.equal(readFileSync(new URL('../src/core/friend.js', import.meta.url), 'utf8').includes('Math.random'), false);
});
```

- [ ] **Step 2: Run** `node --test tests/friend.test.js`. Expected: FAIL with "Math.random used".
- [ ] **Step 3: Implement.** The existing `newNonce(() => 0) === 'aaaaaaaa'` test stays.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add src/core/friend.js tests/friend.test.js && git commit -m "Friend-link nonce from the secure random generator"`.

**Push B** (integrator): Tasks 3 to 8 merged, `CACHE` bumped once, all checks plus `node e2e/account.mjs`. After the deploy, open the app once on a phone and tap "Sync now"; it must say when it last synced. **Rollback:** `git revert` the commit of Task 4 (the only task of this push that changes how the app loads), bump `CACHE`, push. The Task 3 migration is applied after this push, by the integrator block of Task 3; the Task 5 migration waits for decision 4.

**Before Push C:** the final opus review of the whole branch (Tasks 1 to 9), so it comes before the riskiest push and not after three of them.

---

### Task 9: A Content Security Policy that the films survive (F2b) [opus review]

**Files:**
- Create: `src/core/framecsp.js`, `scripts/csp.mjs`, `tests/csp.test.js`, `tests/framecsp.test.js`, `e2e/csp.mjs`
- Modify: `index.html` (one meta tag, directly after `<meta charset>`), `src/ui/film.js` (`loadFilm`, and the second `srcdoc` path near line 305), `src/ui/figure.js` (`loadFigure`), `sw.js` (`SHELL`: `'src/core/framecsp.js'`; the `fetch` handler is not touched), `tests/film.test.js` and the figure test, `docs/superpowers/plans/2026-11-11-v16-notes.md` (one line under the film rules: after any change to a film or figure page, run `node scripts/csp.mjs --write`; every film or figure branch edits the same one line of `index.html`, so on a merge conflict in that line take either side and run the command again; the integrator runs it after every merge that touches a film or figure page)

**Interfaces:**
- Consumes: `src/vendor/*.js` from Task 4 (no remote script origin is left to allow).
- Produces, from `src/core/framecsp.js` (runs in the page and in Node; no import):
  - `inlineScripts(html: string): string[]`: the text between the tags of every `<script>` without `src` whose type is absent, `module` or `text/javascript`. `application/json` blocks are skipped. This is the one extractor; `scripts/csp.mjs` imports it, so the page and the generator cannot drift.
  - `hashesOf(html: string): Promise<string[]>`: `'sha256-' + base64` of each, with `crypto.subtle.digest('SHA-256', ...)` over the UTF-8 text.
  - `frameAllowed(html: string, doc = document): Promise<boolean>`: `true` when `doc` has no `meta[http-equiv="Content-Security-Policy"]`, or when every hash of `html` is in that tag's `script-src`.
- Changes `loadFilm(frame, url, fetchFn, wait)` and `loadFigure(frame, src, fetchFn, wait)`, `wait = (ms) => new Promise((r) => setTimeout(r, ms))`: after the fetch, if `!(await frameAllowed(html))`, `await wait(1500)` and fetch once more (by then the worker's background refresh has stored the new page; this heals a new list with an old page while online). Still not allowed: return `false` and never set `srcdoc`; the existing fallbacks then run (film: the video or the lesson text; figure: the wrapper is removed). The path near `film.js:305` that sets `srcdoc` from text it fetched itself goes through the same check. Keep the number of `.srcdoc` assignments per file as it is (film.js 2, figure.js 1), so the Task 6 allowlist holds.
- Produces, from `scripts/csp.mjs`:
  - `inlineScriptHashes(html: string): string[]`: the same hashes as `hashesOf`, computed with `node:crypto` over `inlineScripts(html)`.
  - `framePages(): string[]`: every `.html` under `src/content/courses/films/` and `src/content/courses/figures/`.
  - `policy(hashes: string[]): string`: the directives below, hashes sorted and unique.
  - `metaTag(policy): string` and a CLI: `node scripts/csp.mjs --write` rewrites the tag in `index.html`; `--check` exits 1 when it differs.
- The policy, in this order, separated by `; `:

```
default-src 'self'
script-src 'self' <the hashes>
style-src 'self' 'unsafe-inline'
img-src 'self' data: blob:
media-src 'self' blob: https://pub-11fcc989fdb04e8cb2f67d14e92da596.r2.dev
font-src 'self'
connect-src 'self' https://ysybqtdzcutmyabfwijl.supabase.co https://api.anthropic.com https://pub-11fcc989fdb04e8cb2f67d14e92da596.r2.dev
frame-src 'self'
worker-src 'self'
manifest-src 'self'
object-src 'none'
base-uri 'none'
form-action 'none'
```

Why hashes and not `'unsafe-inline'` for scripts: the realistic future hole is markup written through `trustedSvg` with an `onerror` attribute. `'unsafe-inline'` would let that run and the policy would protect nothing; hashes block it. The price is about 10 kB in `index.html` and one command after a film or figure changes, and a test that fails when it is forgotten. Styles keep `'unsafe-inline'`: the pages carry 1068 `style` attributes, which cannot be hashed. `frame-ancestors` cannot be set by a meta tag (F8, see Decisions).

- [ ] **Step 1: Write the failing unit test** `tests/csp.test.js`:

```js
test('the CSP meta is what the generator writes', () => {
  // index.html contains metaTag(policy(all hashes of framePages()));
  // on failure the message says: run `node scripts/csp.mjs --write`
  // (after a merge conflict in that line: take either side, then run it)
});
test('the meta tag comes before anything that loads', () => {
  // its index in index.html is lower than the first <link, <script and <style
});
test('scripts may come from this origin and the listed hashes only', () => {
  // the script-src directive has no 'unsafe-inline', 'unsafe-eval', 'unsafe-hashes', '*', 'https:', 'data:', 'blob:' and no host
});
test('only three other origins are named, each for a reason', () => {
  // every https:// origin in the policy is one of: the Supabase URL from cloud.js, https://api.anthropic.com, FILMS_R2 from filmrange.js;
  // and `base` in src/content/courses/films/manifest.json equals FILMS_R2
});
test('no page relies on what the policy blocks', () => {
  // index.html and every framePages() file: no inline event handler (/\son[a-z]+\s*=\s*["']/ inside a tag),
  // no <script src= to another origin, no <base, no carriage return, no javascript: URL
});
test('inlineScriptHashes skips data blocks and hashes module scripts', () => {
  // '<script type="application/json">{}</script><script type="module">a()</script><script>b()</script>'
  // -> two hashes, equal to sha256 base64 of 'a()' and 'b()'
});
```

And `tests/framecsp.test.js`, plus the loader tests in `tests/film.test.js` and the figure test (fake `fetchFn`, `wait` that resolves at once and records its argument, a fake `doc` whose meta lists only the hash of `ok()`):

```js
const LISTED = '<script>ok()</script>';
const UNLISTED = '<script>ok()</script><script>extra()</script>';

test('hashesOf gives what the generator gives', async () => {
  // for three real pages (one film, one figure, one figure with a vp-phone script):
  // assert.deepEqual(await hashesOf(html), inlineScriptHashes(html))
});
test('a document without a policy allows every page', async () => {
  assert.equal(await frameAllowed(UNLISTED, docWithoutMeta), true);
});
test('a page with a script that is not on the list is not allowed', async () => {
  assert.equal(await frameAllowed(LISTED, doc), true);
  assert.equal(await frameAllowed(UNLISTED, doc), false);
});
test('a page out of step is fetched once more and then shown', async () => {
  // fetchFn answers UNLISTED, then LISTED
  assert.equal(await loadFilm(frame, url, fetchFn, wait), true);
  assert.equal(frame.srcdoc, LISTED);
  assert.deepEqual(waited, [1500]);
  assert.equal(fetches, 2);
});
test('a page still out of step is never put in the frame', async () => {
  // fetchFn answers UNLISTED twice
  assert.equal(await loadFilm(frame, url, fetchFn, wait), false);
  assert.equal(srcdocWrites, 0);          // frame.srcdoc has a setter that counts
  assert.equal(fetches, 2);
});
// the same two tests for loadFigure
```

- [ ] **Step 2: Run** `node --test tests/csp.test.js tests/framecsp.test.js`. Expected: FAIL, cannot find module `../scripts/csp.mjs`.
- [ ] **Step 3: Implement** `src/core/framecsp.js`, the two loaders, `scripts/csp.mjs`, add `'src/core/framecsp.js'` to `SHELL`, and run `node scripts/csp.mjs --write`. Run `npm test`. Expected: `# fail 0`.
- [ ] **Step 4: Write the e2e** `e2e/csp.mjs` (Playwright, `startServer`). It collects every console message and page error that contains `Content Security Policy` or `Content-Security-Policy` from every frame, and fails on any outside the `control` section. External origins are answered by `context.route` stubs with CORS headers, so nothing leaves the machine. Sections:
  - `control` (proves the policy is on and that a block is seen, in each engine): a sandboxed `srcdoc` frame with one inline script that is not on the list and would `postMessage` to the parent: no message arrives within 500 ms, at least one CSP message was captured from that frame and at least one from the top page (if an engine gives no message from inside a sandboxed frame, the run fails here and not silently later). Also: `import('https://esm.sh/x.js')` (routed to a script that sets `window.__cdn`) rejects and `__cdn` is undefined; a `div` whose `innerHTML` is `<img src="/nope.png" onerror="window.__pwned = 1">` leaves `__pwned` undefined after 500 ms; `fetch('https://example.com/')` (routed) rejects; `new Function('return 1')` throws.
  - `frames`: for every `framePages()` file, on the app page, make `iframe[sandbox="allow-scripts"]`, set `name` to `?theme=light&lang=nl`, set `srcdoc` to the fetched text, wait for load plus 300 ms. Films: the parent received a `{ type: 'vp-film', op: 'hello' }` message from that frame (the message `filmBridge` in `src/ui/film.js` waits for). Figures: at 320 px wide, each of the 40 figures (all carry a `vp-phone` script) posts `{ type: 'vp-figure', op: 'size' }` to the parent; a rendered body is not proof, since it is there even when no script ran. No CSP message for any of the 136 pages.
  - `app`: one film opened through the lesson screen the way `e2e/micro.mjs` opens the sample lesson, and one figure; both visible. An element built with `h('div', { style: { width: '10px' } })` and one with a `style` attribute both get their style.
  - `origins`: `fetch` to the Supabase URL, to `https://api.anthropic.com/v1/messages` and to an R2 `.mp4` address (all routed) resolve; a `<video>` with the R2 address raises no CSP message; `URL.createObjectURL` audio and a `data:` image raise none.
  - `skew`: route one film page and one figure page to copies with one extra inline script (a page out of step with the list). Check: neither frame is shown; the lesson goes on; the film falls back to its video or text; the figure's wrapper is gone; there is no CSP message, because the page was never put in a frame.
  - `sdks`: `import('/src/vendor/supabase.js')` gives `createClient`, and `createClient(url, key)` does not throw; `import('/src/vendor/anthropic.js')` gives a default export that constructs with `{ apiKey: 'sk-ant-test', dangerouslyAllowBrowser: true }`.
  - `offline`: a context with service workers allowed; load, wait for `navigator.serviceWorker.controller`; `context.setOffline(true)`; reload. `window.__app` exists; a film frame says hello; both SDK imports resolve; no CSP message.
  - `webkit`: the `control`, `frames` (every tenth film plus all 40 figures), `skew` and `app` sections again in `playwright.webkit`. If WebKit cannot launch, print `webkit: NOT RUN` and exit 0; the last line of the output states which engines ran.
- [ ] **Step 5: Run** `node e2e/csp.mjs`. Expected: exit 0, last line `csp: chromium ok, webkit ok` (or `webkit NOT RUN`). Then `node e2e/micro.mjs`, `node e2e/look.mjs`, `node e2e/account.mjs`, `npm test`. Expected: each exits 0; `# fail 0`.
- [ ] **Step 6: If a section fails**, fix the page or the policy by the narrowest change and say which in the report. Never add `'unsafe-inline'` or `'unsafe-eval'` to `script-src`, a wildcard, or a new origin; if nothing narrower works, stop and report.
- [ ] **Step 7: Commit** `git add src/core/framecsp.js src/ui/film.js src/ui/figure.js sw.js scripts/csp.mjs tests e2e/csp.mjs index.html docs/superpowers/plans/2026-11-11-v16-notes.md && git commit -m "Content Security Policy: own origin, hashed frame scripts, three named services"`.

**Push C** (integrator), after the whole-branch review, and a day after Push B as a soak period. Most learners use a phone, and iPhones run WebKit. If the e2e printed `webkit NOT RUN`, ask Merijn before pushing (multiple choice: he opens a film and a figure on his iPhone right after the deploy while the integrator waits, or the push waits until WebKit can run). After the deploy, on a phone: open one film, one figure, the coach with a key, "Sync now". **Rollback:** `git revert` the commit of this task, bump `CACHE`, push; without the tag `frameAllowed` allows every page, so nothing else depends on it.

---

### Task 10: Bring supabase-js up to date (F10) [opus review]

**Files:**
- Modify: `scripts/vendor/package.json`, `scripts/vendor/package-lock.json`, `scripts/vendor/SHA256SUMS`, `src/vendor/supabase.js`, `LICENSES.md` (the version)
- Test: `tests/vendor.test.js`, `tests/cloud.test.js`

**Interfaces:**
- Consumes: the build of Task 4; the `storageKey` test of Task 4, which must stay green so signed-in devices stay signed in.
- Produces: `@supabase/supabase-js` at 2.119.2, the version the ask backend pins (`.claude/worktrees/ask-backend/supabase/functions/ask/index.ts:10`). If that version is not on npm, the latest 2.x, stated in the report. `flowType: 'implicit'` stays; changing the flow waits for decision 2.

- [ ] **Step 1: Write the failing tests.** In `tests/vendor.test.js`:

```js
test('supabase-js is the version the ask backend uses', () => {
  // scripts/vendor/package.json devDependencies['@supabase/supabase-js'] === '2.119.2'
});
test('the client still accepts the options the app passes', async () => {
  const { createClient } = await import('../src/vendor/supabase.js');
  const c = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, detectSessionInUrl: false, flowType: 'implicit', autoRefreshToken: false, storage: memoryStorage() } });
  assert.equal(c.auth.flowType, 'implicit');
  assert.equal(c.auth.storageKey, 'sb-ysybqtdzcutmyabfwijl-auth-token');
  assert.equal((await c.auth.getSession()).data.session, null);
  for (const m of ['signInWithOtp', 'signOut', 'getSession']) assert.equal(typeof c.auth[m], 'function');
});
test('a session stored by the old version is read by the new one', async () => {
  // memoryStorage() seeded under the storage key with { access_token: 'x.y.z', refresh_token: 'r', token_type: 'bearer',
  // expires_at: <now + 3600>, expires_in: 3600, user: { id: 'u1', email: 'me@example.com' } };
  // getSession() returns a session whose user.email is 'me@example.com', with no network call (global fetch stubbed to throw)
});
```

- [ ] **Step 2: Run** `node --test tests/vendor.test.js`. Expected: FAIL on the version test.
- [ ] **Step 3: Bump and rebuild** with `bash scripts/vendor/build.sh`; update `SHA256SUMS` and the version in `LICENSES.md`.
- [ ] **Step 4: Run** `npm test`, `node e2e/account.mjs`, `node e2e/csp.mjs`, `node e2e/micro.mjs`, `node e2e/look.mjs`. Expected: `# fail 0`; each exits 0 (the new bundle needs no hash: it is a same-origin file).
- [ ] **Step 5: Commit** `git add scripts/vendor src/vendor/supabase.js LICENSES.md tests && git commit -m "Update the vendored Supabase client"`.

**Push D** (integrator). After the deploy the sign-in path can only be proven live: ask Merijn to tap "Sync now" on a signed-in phone (must work without a new link), and, when it suits him, to sign out and in once with a login link. **Rollback:** revert the commit, bump `CACHE`, push.

---

## Integrator close-out

- Add `docs/security-checks.md` with the audit's seven standing checks, each with the test that now enforces it where one exists (check 1: `tests/domsinks.test.js`; check 2: `tests/vendor.test.js` and `tests/csp.test.js`; check 3: Task 7's cleaners; check 4: `tests/migrations.test.js`; check 6: `e2e/account.mjs`), and point to it from the Security line of `CLAUDE.md`.
- One line per finished agent in `docs/superpowers/plans/model-ledger.md`.
- The final opus review of the whole branch comes before Push C (see the note after Push B); Task 10 gets its own opus review before Push D.

## Decisions for Merijn

None of these is planned as a task, except that decision 4 says whether the file of Task 5 is applied. Each needs one answer.

**1. Who may put a new version live? (F4)** Today every push of the agent branch goes live at once, with the tests as the only gate.
- **A. You approve each deploy with one tap in GitHub (recommended).** Cost: one tap per push, and a push waits until you tap; this plan alone needs four. The tap confirms that a deploy happens, not that the code is right: the reviews stay the check on the code. On a private repository this setting needs a paid GitHub plan; the integrator checks the repository's visibility before this option is offered.
- B. Only the `main` branch goes live. Cost: every release needs a merge to `main`, and the rule "PR #1 is never merged" has to change.
- C. Leave it as it is. Cost: nothing now; a wrong or tampered push reaches every learner's phone, where their own Anthropic key is stored.

With A or B, a small follow-up task also pins the workflow's actions to exact versions.

**2. How strict should the login link be? (F1)** This plan makes the app ask "is this your account?" when a link signs a device in as an address it did not type.
- **A. Keep the question only (recommended for now).** Cost: nothing more to build; someone who taps "yes" on a look-alike address can still be fooled.
- B. Also bind the link to the browser that asked for it (PKCE). Cost: a medium build, and a link opened in another browser than the one you typed your email in stops working. That happens often on phones (a mail app's own browser, an installed app next to Safari).
- C. Replace the link by a 6-digit code from the email that you type into the app. Cost: a medium build, a change to the email template in Supabase, and typing six digits; it works in every browser and in the installed app, and nobody can sign you in from outside.

**3. Extra protection that only a server in front of the site can give? (F8)** GitHub Pages cannot send the headers that stop another site from showing the app inside its own page, or that force a secure connection on a first visit.
- A. Do nothing. Cost: none; the risk is small (a tricked tap on Settings or sign out).
- **B. A small guard in the app's own code that refuses to run inside another site's page (recommended).** Cost: one small task; it does not cover the first-visit case.
- C. Put Cloudflare in front of the site. Cost: about an hour of your time for a DNS change, one more service to look after (free plan); it gives the full set of headers.

**4. Put the 1 MiB limit on the live database? (F5)** Task 5 writes the rule that one account's synced progress may not be larger than 1 MiB. Applying it is a change to the live database.
- **A. Apply it after the size check (recommended).** Cost: a row that ever grows over the limit stops syncing until someone looks at it (a full device stays under half the limit, and a test keeps it so), and taking the limit off again is a manual database change.
- B. Keep the file in the repo and apply it later. Cost: until then one account can fill the free database and stop sync for everyone.
