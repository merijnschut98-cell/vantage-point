# Security Hardening Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Close the findings of the 21 Dec security audit that code in this repo can close: nobody can sign a device into another account from outside (sign-in is a 6-digit code typed into the app, and a login link in the address bar does nothing), a deploy only happens after the tests, the content check and two browser runs pass in CI, no code runs from a third-party origin, a Content Security Policy guards the page that holds the learner's Anthropic key, the app refuses to run inside another site's page, the progress table and its rules are written down, and new unsafe DOM writes fail a test.

**Architecture:** Sign-in is Supabase email OTP: `signInWithOtp` sends a code, the learner types it, `verifyOtp` makes the session. The client no longer reads a session from the URL. Sync is also bound to a confirmed account: the cloud layer refuses every pull and push unless the signed-in email equals `settings.syncEmail`, which only a verified code or a tap in a confirm sheet can set. The Pages workflow gets test jobs that the build and the deploy depend on. Both SDKs are built once into `src/vendor/` and served same-origin. The CSP is a meta tag generated from the inline scripts of the film and figure pages (sha256 hashes), because those pages run as `srcdoc` frames and inherit the page's policy. Database work is two additive SQL files plus a read-only check file; the integrator compares them with the live database before anything is applied.

**Tech Stack:** Vanilla JS ES modules, `node --test`, `tests/fixtures/fakedom.js`, Playwright 1.63.0 (Chromium, WebKit where it can launch) for e2e, GitHub Actions, esbuild as a one-off build tool for the vendored SDKs (never a runtime dependency), Postgres SQL for Supabase.

**Spec:** `.superpowers/sdd/security-audit-2026-12-21.md` (findings F1 to F11 and the proposed standing checks). Read it with this plan.

**What the audit got right and where this plan differs.** Every claim planned for here was checked against the code at `4f7f0c0`:

| Finding | Checked at | Result |
|---|---|---|
| F1 | `src/app.js:400-409`, `:176-185`, `:411-416`; `src/core/cloud.js:20`; `src/ui/sync.js:21` | Confirmed. Two things the audit did not say: the `visibilitychange` handler pushes on `hidden` without a pull (`app.js:413`), and a reload while a confirm is open would sync again because `syncOn` is still true. So a confirm dialog alone is not enough; the guard has to sit in the cloud layer. Merijn chose a 6-digit code over the link (21 Dec), which removes the way in: see Tasks 1 and 2. |
| F2 | `src/core/cloud.js:9`, `src/core/claude.js:4`, `index.html` | Confirmed. The audit's sample CSP (`script-src 'self'`) would break every film and figure: 136 pages carry 447 inline scripts (187 distinct) and 1068 `style` attributes, and a `srcdoc` frame inherits the parent's CSP. `window.__app` stays: all six e2e scripts use it. |
| F3 | no `supabase/` folder on this branch | Confirmed. |
| F5 | as F3 | Confirmed. This plan uses `octet_length(state::text)` instead of `pg_column_size`, which measures the compressed size. |
| F7 | `src/ui/dom.js:10` and 12 call sites | Confirmed, counts in Task 6. |
| F9 | `src/core/sync.js:45-49`, `:211-238`, `:260-277` | Confirmed. One more: `k in out` in `perKey` is true for inherited names, so a remote key `toString` gives `Math.max(function, n)` = `NaN`. |
| F10 | `src/core/cloud.js:9`; `.claude/worktrees/ask-backend/supabase/functions/ask/index.ts:10` | Confirmed (2.45.4 against 2.119.2). |
| F11 | `src/core/friend.js:13` | Confirmed. |

| F4 | `.github/workflows/pages.yml`, `.github/workflows/ci.yml` | Confirmed: deploy on push of this branch, `npm test` as the only gate, actions pinned by tag. Task 0. |
| F8 | no guard in `src/`, no header possible on GitHub Pages | Confirmed. Task 11. |

Not in this plan: F6 (unmerged backend, no change needed before launch), and Cloudflare headers for F8 (not chosen). What Merijn decided is in "Decided (21 Dec)" and what only he can do is in "Steps for Merijn", both at the end.

## Global Constraints

- Branch `claude/improvisation-practice-game-voon91`. **A push of this branch deploys to production** (F4). Implementers never push; the integrator pushes, after the checks.
- After Task 0, every push by any plan waits about four minutes more and depends on the browser runs passing in CI. A flaky run is re-run, never skipped.
- **Until Task 0 lands, a push is gated only by the local checks below** (CI runs `npm test` and nothing else before a deploy). After Task 0 the deploy also waits for the unit tests, the content check and the two browser runs in CI. There is no human approval step: Merijn chose a stronger automatic gate.
- Test first: every task writes its failing test before the code.
- Before every push: `npm test`, `node src/content/courses/validate.js`, `node e2e/micro.mjs`, `node e2e/look.mjs`, `bash scripts/shellcheck.sh` (it checks HEAD, so commit first). All must pass.
- Every new file under `src/` goes in the `SHELL` list of `sw.js` in the task that creates it (`tests/sw.test.js` fails otherwise). `CACHE` in `sw.js` is bumped once per push, by the integrator, never by an implementer.
- Tests use `tests/fixtures/fakedom.js`. Its NodeLists have no array methods: use `.item(i)`, `.length` or `Array.from(list)`.
- Supabase: never delete anything; additive migrations only; no service role key anywhere; RLS unchanged or tighter. Implementers do not call Supabase or any other remote service, with two exceptions: the build in Tasks 4 and 10 fetches packages from the npm registry, Task 0 reads tag commits from github.com with `git ls-remote`, and Task 0 installs `playwright@1.63.0` from the npm registry. Only the integrator talks to the live database, and only after the read-only checks in Task 3.
- Never ask for or show secrets. No test, fixture or e2e holds a real key or token; use `sk-ant-test` and `x.y.z`.
- Stored and synced data is untrusted: it reaches the DOM as text nodes only. No new `innerHTML`, `srcdoc` or `trustedSvg` use without a line in the allowlist of Task 6 and a named, constant or escaped source.
- The service worker caches no user data; nothing in this plan changes the `fetch` handler of `sw.js`.
- Copy is in English and Dutch (`src/i18n.js`, both tables, same keys). Most learners use a phone: every new control is a tap, at least 44 px high, and fits 320 px wide without horizontal scroll.
- No model names in commit message bodies.
- `src/core/sync.js` and `src/core/storage.js` are also changed by `docs/superpowers/plans/2026-12-21-perf-migration-release0.md`. Task 7 never runs at the same time as a task of that plan; the integrator runs them one after the other. That plan may have moved `perKey` to `src/core/joins.js`: find it with `grep -rn "function perKey" src/core`. Never edit `tests/fixtures/perf-w0-client/`.
- Order of work: Task 0, 1, 2, 3, 4, 5, 6, 7, 8, 11, 9, 10 (Task 0 and Task 11 were added after the decisions and keep the other numbers stable). Pushes, in this order: **Push 0** after Task 0 (workflow only, no `CACHE` bump: no app file changes; this is the one exception to the standing rule of a bump per push); then, each with its own `CACHE` bump, **Push A** after Tasks 1-2, and only after steps 1 to 3 of "Steps for Merijn" are done; **Push B** after Tasks 3-8 and 11; **Push C** after Task 9; **Push D** after Task 10. The CSP never ships in the same push as the vendoring. What protects a device is not the wait between pushes: the service worker refreshes each file it serves, one at a time (`sw.js:117-125`), so a device that skipped Push B gets the new `cloud.js` in the same visit as the new `index.html`, and `frameAllowed` (Task 9) keeps a film or figure page that is out of step with the hash list from being shown blank. A day between Push B and Push C is kept as a soak period only. Known and accepted: a device whose first visit after Push C is cut short can hold the new `index.html` with an old `claude.js` for one visit; the coach fails once and heals on the next visit.
- The two migrations are applied by the integrator, apart from the pushes (the app does not depend on them): Task 3's after Push B; Task 5's after that, once `tests/statesize.test.js` is green and the size check of Task 5 passes (decided: apply after the check).
- Reviews: Tasks 0, 1, 2, 3, 4, 5, 6, 7, 9, 10 and 11 touch the deploy path, auth, sync, storage, shared code or the CSP and get an **opus** review. Task 8 gets a sonnet review. Implementers are sonnet.

## Review Focus

Each line names the task whose tests pin it.

1. **A hostile synced payload.** A remote row with `__proto__`, `constructor` and `toString` keys, wrong types, 5000-character strings and markup in text fields must merge without a throw, without touching any prototype, with every string capped, and must show as plain text. Task 7 (`mergeStates survives a hostile row`), Task 2 (the email in the sheet is a text node).
2. **A token from another account.** A URL with `#access_token=...&refresh_token=...` for someone else's account, opened on a signed-out device and on a device that syncs as `me@example.com`: the hash is gone from the address bar, no session is stored or replaced, no row is read or written because of it, and the signed-in device goes on syncing as `me@example.com`. Task 1 (`the client never reads a session from the URL`), Task 2 (`e2e/account.mjs`, sections `link ignored` and `link ignored while signed in`). And a device that already holds a session for another address than its `syncEmail` (the attack before this fix): nothing is read or written before a yes, not on boot, not when the app goes to the background, not after a reload with the sheet open. Task 1 (cloud and syncer tests), Task 2 (section `legacy mismatch`).
3. **An offline first load after the CSP.** With the service worker installed and the network off, a reload boots the app, opens a film frame that says hello, and imports both vendored SDKs, with no CSP message in the console. Task 9 (`e2e/csp.mjs`, section `offline`).
4. **A film or figure page that is out of step with the hash list.** In the repo: a rebuilt film has new inline scripts and a stale meta tag (Task 9, `the CSP meta is what the generator writes` fails and names the command to run). On a device: the service worker refreshes `index.html` on every visit and a frame page only when it is opened, so after any deploy that changes a film or figure a device can hold a new list with an old page, or an old list with a new page. It must never show a blank frame: the page is fetched once more, and if it is still not on the list the existing fallback runs (Task 9, `tests/framecsp.test.js` and e2e section `skew`).
5. **A learner who already syncs when Push A lands.** The stored session is not touched, so nobody is signed out. `syncOn` true and `syncEmail` equal to the session email: sync goes on with no question. `syncOn` true and `syncEmail` empty or different (the old link was opened in another browser than the one typed in): one confirm with the address, then sync goes on. Task 2 (e2e sections `existing` and `legacy mismatch`).
6. **A learner who leaves the app to read the code.** On a phone the page is often thrown away while the mail app is open. Back in the app, the code field must still be there for the same address, with the resend wait still counting. Task 2 (`pendingCode`, e2e section `code`).

---

### Task 0: A deploy waits for the tests and the browser runs (F4) [opus review]

**Files:**
- Modify: `.github/workflows/pages.yml`, `.github/workflows/ci.yml`
- Create: `tests/workflow.test.js`

**Interfaces:**
- Produces, in `pages.yml`: three jobs before `deploy`.
  - `unit`: checkout, setup-node (22), `npm test`, `node src/content/courses/validate.js`. `timeout-minutes: 10`.
  - Both `unit` and `e2e` carry their own `permissions:` block with only `contents: read`. The workflow-level block (`pages: write`, `id-token: write`) stays for `build` and `deploy`. Reason: the `e2e` job runs a package fetched from npm with no lockfile, and a bad package there must not be able to publish a site.
  - `e2e`: checkout, setup-node (22), `npm install --no-save --no-package-lock --no-audit --no-fund playwright@1.63.0` (the version the e2e scripts run with locally; they `require('playwright')` from the repo), a cache of `~/.cache/ms-playwright` keyed `playwright-1.63.0-chromium`, `npx playwright install --with-deps chromium`, then `node e2e/micro.mjs` and `node e2e/look.mjs` as two steps. `timeout-minutes: 20`. Chromium only; WebKit stays a local run (Task 9).
  - `build`: `needs: [unit, e2e]`; as today without its own `npm test`. `deploy`: `needs: build`, unchanged.
  - `unit` and `e2e` run side by side, so the gate costs the longer of the two (the micro run takes about a minute locally). Triggers, the workflow-level `permissions`, `concurrency` and the `cp -r ... _site/` line of `build` stay as they are. No step in `pages.yml` has an `if:`. No approval step and no `environment` reviewer.
- Every `uses:` in both workflow files is pinned to a full commit SHA with the tag in a comment, for example `uses: actions/checkout@<40 hex> # v4.2.2`. Resolve each with `git ls-remote --tags --sort=-v:refname https://github.com/<owner>/<repo> 'v<major>.*'` (a plain `ls-remote` sorts by text and puts `v4.1.10` before `v4.1.2`); take the first line, and its `^{}` line when there is one. The major version is the one in use today; for `actions/cache`, which is new here, `v4`. The actions: `actions/checkout`, `actions/setup-node`, `actions/cache`, `actions/configure-pages`, `actions/upload-pages-artifact`, `actions/deploy-pages`. Never write a SHA from memory: if `git ls-remote` to github.com is refused in the session, stop and report.
- Later tasks add one step each to the `e2e` job and one name to the list in the test: Task 2 `node e2e/account.mjs`, Task 11 `node e2e/framed.mjs`, Task 9 `node e2e/csp.mjs`.

- [ ] **Step 1: Write the failing test** `tests/workflow.test.js` (reads the two YAML files as text; no YAML library):

```js
const GATE = ['npm test', 'node src/content/courses/validate.js', 'node e2e/micro.mjs', 'node e2e/look.mjs'];

test('every action is pinned to a commit', () => {
  // each line matching /^\s*-?\s*uses:\s*(\S+)/ in pages.yml and ci.yml: the value matches /^[\w.-]+\/[\w.-]+@[0-9a-f]{40}$/
  // and the line ends with a comment like "# v4.2.2";
  // in each file the count of the string 'uses:' equals the count of lines that matched (catches "- { uses: actions/checkout@v4 }")
});
test('the deploy cannot run unless every gate command ran', () => {
  // pages.yml: each GATE command is the whole value of one step in the text of the `unit` or `e2e` job:
  // a line matching new RegExp('^\\s*-?\\s*run: ' + escaped(command) + '\\s*$', 'm')   (catches "node e2e/micro.mjs || echo ok");
  // the `build` job has `needs: [unit, e2e]`; the `deploy` job has `needs: build`;
  // `actions/upload-pages-artifact` and `actions/deploy-pages` appear only in `build` and `deploy`
});
test('a failing gate cannot be waved through', () => {
  // pages.yml has no 'continue-on-error', no '|| true' and no '--passWithNoTests';
  // no line of pages.yml matches /^\s*-?\s*if:/   (also catches "if: ${{ always() }}" and "!cancelled()")
});
test('the test jobs cannot publish', () => {
  // the text of the `unit` job and of the `e2e` job each holds 'permissions:' followed by 'contents: read',
  // and neither holds 'pages:' or 'id-token:'
});
test('there is no second way to deploy, and the site still gets every folder', () => {
  // .github/workflows holds exactly ci.yml and pages.yml; ci.yml names neither 'deploy-pages' nor 'upload-pages-artifact';
  // neither file holds 'pull_request_target';
  // pages.yml holds the exact line: cp -r index.html styles.css manifest.webmanifest sw.js src icons brand fonts LICENSES.md _site/
});
test('the deploy still starts from the same branches and nothing else', () => {
  // the `on:` block is exactly: push to [main, claude/improvisation-practice-game-voon91], and workflow_dispatch
});
```

- [ ] **Step 2: Run** `node --test tests/workflow.test.js`. Expected: FAIL, `actions/checkout@v4` is not pinned to a commit.
- [ ] **Step 3: Implement** the Interfaces block. In `ci.yml` only the pinning changes.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`. Then, in a clean worktree (`git worktree add`), run the install line of the `e2e` job, skip `npx playwright install` (the browsers for 1.63.0 are already at `$PLAYWRIGHT_BROWSERS_PATH`), then `node e2e/micro.mjs` and `node e2e/look.mjs`; each exits 0 in about a minute. Remove the worktree. This proves the install line only; Push 0 is the proof for CI.
- [ ] **Step 5: Commit** `git add .github/workflows tests/workflow.test.js && git commit -m "A deploy waits for the tests, the content check and two browser runs"`.

**Review of Task 0 (opus):** the pin test cannot prove that a SHA belongs to the tag in its comment, or even to that repository. The reviewer resolves each of the six SHAs again with `git ls-remote` and compares.

**Push 0** (integrator): this commit alone. Before pushing, `git diff --stat origin/claude/improvisation-practice-game-voon91..HEAD` shows only the two workflow files and the test. No `CACHE` bump (the one exception to the standing rule). The site that deploys is the one already live, so a problem in the workflow shows without any app change. Watch the run (`gh api repos/{owner}/{repo}/commits/{sha}/check-runs`): `unit`, `e2e`, `build` and `deploy` must all end in success, and the e2e job in under ten minutes. If the e2e job fails in CI while it passes locally, nothing deploys (the gate fails closed); fix the workflow, never loosen the test.

---

### Task 1: Sign-in by code, and sync bound to a confirmed account (F1, core) [opus review]

**Files:**
- Modify: `src/core/cloud.js`, `src/core/syncer.js`
- Test: `tests/cloud.test.js`, `tests/syncer.test.js`

**Interfaces:**
- Produces, from `cloud.js`:
  - `sameAccount(a, b): boolean`: both are non-empty strings and equal after `trim().toLowerCase()`.
  - `cleanCode(v): string | null`: the six digits of `v` with every space removed, or `null` when what is left is not exactly `/^\d{6}$/`.
  - `createCloud({ load, url, key, expect })`. The `redirect` option is gone. The client is created with `{ auth: { persistSession: true, detectSessionInUrl: false, flowType: 'implicit' } }`: a `#access_token` in the URL is never read. The storage key does not change, so a stored session is still found.
  - `signIn(email)`: as today, but it calls `signInWithOtp({ email: addr, options: { shouldCreateUser: true } })`, with no `emailRedirectTo`. Results as today: `{ ok: true }`, or `error: 'email' | 'rate' | 'send'`.
  - `verify(email, code)`: `{ ok: false, error: 'email' }` for a bad address and `{ ok: false, error: 'code' }` when `cleanCode(code)` is `null`, both without loading the SDK. Else `verifyOtp({ email: addr, token, type: 'email' })`. A session back: `{ ok: true, email: <session user's email> }`. No error and no session: `{ ok: false, error: 'code' }`. An error with status 429 or a code or message that names a rate limit: `error: 'rate'`. Any other error from the server: `error: 'code'` with `detail`. Supabase answers a wrong code and an expired code with the same error (`otp_expired`, "Token has expired or is invalid"), so the app cannot tell them apart and says so in one message. A network failure is `error: 'network'` through `safely`, as everywhere.
  - `expect` is optional, `() => string | null | undefined`. When it is given, `pull` and `push` compare the session user's email with `expect()` before any table call. Not the same account: return `{ ok: false, error: 'account', email: <session email> }` and call neither `from('progress').select` nor `upsert`. No session is `{ ok: false, error: 'auth' }` as today. Without `expect` nothing changes.
- Produces, from `syncer.js`:
  - `createSyncer({ ..., onAccount = () => {} })`: when `cloud.pull()` or `cloud.push()` returns `error: 'account'`, call `onAccount(res.email)` once for that run, set `status().error` to `'account'`, return the result. `onAuthLost` is not called for `'account'`.
  - `RESEND_SECONDS = 60`, `CODE_WINDOW_MS = 3600000`.
  - `resendWait(sentAt, now): number`: whole seconds until a new code may be asked for, from 60 down to 0; 0 when `sentAt` is not a finite number.
  - `pendingCode(ui, now): { email, sentAt } | null`: `ui.syncPending` when it is an object with an `email` string of at most 254 characters and a finite `sentAt` with `0 <= now - sentAt <= CODE_WINDOW_MS`; else `null`.
  - `authReturn(hash)` stays as it is; Task 2 uses it only to clear the hash.

- [ ] **Step 1: Write the failing tests.**

In `tests/cloud.test.js` (the file's `fakeSupabase` records `otp` and `upsert` calls; add a `select` record, a `verifyOtp` that records `['verify', args]` and answers from a `verifyResult` option, and let `cloudWith` capture the options `createClient` was called with). The existing test `sign-in sends a magic link back to the app` is replaced by the first test below; drop `redirect` from the other `createCloud` calls.

```js
test('sign-in asks for a code and names no link target', async () => {
  const fake = fakeSupabase({ user: null });
  assert.equal((await cloudWith(fake).signIn('  M@Example.com ')).ok, true);
  assert.deepEqual(fake.calls[0], ['otp', { email: 'm@example.com', options: { shouldCreateUser: true } }]);
});

test('the client never reads a session from the URL', async () => {
  const fake = fakeSupabase();
  await cloudWith(fake).who();
  assert.equal(fake.options.auth.detectSessionInUrl, false);
  assert.equal(fake.options.auth.persistSession, true);
});

test('cleanCode takes six digits, with or without spaces, and nothing else', () => {
  assert.equal(cleanCode('123456'), '123456');
  assert.equal(cleanCode(' 123 456 '), '123456');
  for (const bad of ['12345', '1234567', '12345a', '', null, undefined, '１２３４５６']) assert.equal(cleanCode(bad), null);
});

test('verify sends the address, the code and the email type, and gives the session address back', async () => {
  const fake = fakeSupabase({ user: null, verifyResult: { data: { session: { user: { id: 'u1', email: 'm@example.com' } } }, error: null } });
  assert.deepEqual(await cloudWith(fake).verify(' M@Example.com', '123 456'), { ok: true, email: 'm@example.com' });
  assert.deepEqual(fake.calls[0], ['verify', { email: 'm@example.com', token: '123456', type: 'email' }]);
});

test('a code that is not six digits never reaches the server', async () => {
  const fake = fakeSupabase({ user: null });
  assert.deepEqual(await cloudWith(fake).verify('m@example.com', '12345'), { ok: false, error: 'code' });
  assert.equal(fake.calls.length, 0);
});

test('a wrong or expired code and too many tries are told apart', async () => {
  const wrong = fakeSupabase({ user: null, verifyResult: { data: { session: null }, error: { status: 403, code: 'otp_expired', message: 'Token has expired or is invalid' } } });
  assert.equal((await cloudWith(wrong).verify('m@example.com', '000000')).error, 'code');
  const many = fakeSupabase({ user: null, verifyResult: { data: { session: null }, error: { status: 429, code: 'over_request_rate_limit', message: 'rate limit' } } });
  assert.equal((await cloudWith(many).verify('m@example.com', '000000')).error, 'rate');
});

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
test('a new code can be asked for after a minute', () => {
  assert.equal(resendWait(1000, 1000), 60);
  assert.equal(resendWait(1000, 1000 + 59001), 1);
  assert.equal(resendWait(1000, 1000 + 60000), 0);
  assert.equal(resendWait(1000, 999999999), 0);
  assert.equal(resendWait(undefined, 1000), 0);
});

test('a code that was asked for is remembered for an hour, on this device only', () => {
  const p = { email: 'me@example.com', sentAt: 1000 };
  assert.deepEqual(pendingCode({ syncPending: p }, 1000 + 3600000), p);
  assert.equal(pendingCode({ syncPending: p }, 1000 + 3600001), null);
  assert.equal(pendingCode({ syncPending: p }, 999), null);                    // a clock set back
  assert.equal(pendingCode({ syncPending: { email: 5, sentAt: 1000 } }, 2000), null);
  assert.equal(pendingCode({ syncPending: { email: 'x'.repeat(255), sentAt: 1000 } }, 2000), null);
  assert.equal(pendingCode({}, 2000), null);
  assert.equal(pendingCode(undefined, 2000), null);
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

- [ ] **Step 2: Run** `node --test tests/cloud.test.js tests/syncer.test.js`. Expected: FAIL, `sameAccount`, `cleanCode`, `resendWait` and `pendingCode` are not exported.
- [ ] **Step 3: Implement** the Interfaces block. In `cloud.js` the account check sits in one helper used by both `pull` and `push`, after the session lookup and before `c.from`.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add src/core/cloud.js src/core/syncer.js tests/cloud.test.js tests/syncer.test.js && git commit -m "Sign-in by code; sync refuses a session for another account than the confirmed one"`. Task 1 and Task 2 go live together (Push A): after this commit alone the app can send a code but has no field to type it in.

---

### Task 2: The code field, no more login links, and one question for old sessions (F1, app) [opus review]

**Files:**
- Create: `src/ui/accountconfirm.js`, `tests/accountconfirm.test.js`, `tests/syncsection.test.js`, `e2e/account.mjs`
- Modify: `src/ui/sync.js` (`syncSection`), `src/app.js` (`ensureCloud`, the boot block at "Sync: back from a login link", a new `askAccount`), `src/i18n.js`, `sw.js` (`SHELL`), `styles.css` only where the two new controls need a rule, `.github/workflows/pages.yml` and `tests/workflow.test.js` (one more e2e step, see Task 0)

**Interfaces:**
- Consumes from Task 1: `sameAccount`, `cleanCode`, `createCloud({ expect })` with `signIn` and `verify`, `createSyncer({ onAccount })`, `resendWait`, `pendingCode`, `RESEND_SECONDS`, `authReturn`.
- Produces, in `syncSection(app, now = Date.now, tick = setInterval)`, three states:
  - **Signed in** (`settings.syncOn`): as today.
  - **Code** (`pendingCode(app.state.ui, now())` is not null): the line `syncCodeSent(email)`; an input `data-role="code"` with `type="text"`, `inputmode="numeric"`, `autocomplete="one-time-code"`, `pattern="[0-9 ]*"`, `maxlength="7"`, `aria-label` `syncCodeLabel`, class `text-input`; a button `data-role="verify"` (`syncCodeGo`), disabled while `cleanCode(input.value)` is `null` and while a call runs, Enter in the field does the same; a button `data-role="resend"`, disabled with the label `syncCodeResendIn(seconds)` while `resendWait(sentAt, now()) > 0` and then enabled with `syncCodeResend` (the label is refreshed once a second by `tick`; the interval is cleared when the card leaves the document); a button `data-role="other"` (`syncCodeOther`); the note `role="status"`.
    - Verify ok: `app.updateSettings({ syncEmail: res.email.trim().toLowerCase() })`, clear `ui.syncPending`, `const r = await app.startSync()`; when `r.ok` is not true (a network blip right after the code was used up), `app.updateSettings({ syncOn: true })`, so the learner does not land on the email form with a valid session and no message: the signed-in card then shows `syncFailed` and the Sync now button. Then `app.go('settings')`.
    - Verify `'code'`: note `syncCodeWrong`, the field emptied and focused, still on this state. `'rate'`: note `syncRateLimit`. Anything else: note `syncFailed`.
    - Resend: `signIn(email)` again; ok sets `ui.syncPending.sentAt = now()` and the note `syncCodeSentAgain`; `'rate'` the note `syncRateLimit`.
    - Other: clear `ui.syncPending`, `app.go('settings')` (the email field).
  - **Email** (else): as today, but on a sent code it stores `ui.syncPending = { email: <trimmed, lower case>, sentAt: now() }` and calls `app.go('settings')`, which draws the code state; it no longer sets `settings.syncEmail` (only a verified code or the confirm sheet may).
  - `ui.syncPending` is written with `app.setState({ ...app.state, ui: { ...app.state.ui, syncPending } }, true)` (device-only: `ui` never syncs, and `fromSync` true so it queues no push).
- Produces, in `src/app.js`:
  - `ensureCloud()` passes `expect: () => this.state.settings.syncEmail` to `createCloud` (and no `redirect`), and `onAccount: (email) => this.askAccount(email)` to `createSyncer`.
  - Boot: when `authReturn(location.hash)` is `'token'` or `'error'`, first `history.replaceState(null, '', location.pathname + location.search)` (before anything can load the SDK), then toast `syncUseCode`. The hash never starts a sync and never loads the SDK. After that, as today: `if (app.state.settings.syncOn) app.startSync()...`.
  - `app.askAccount(email): Promise<boolean>`: one sheet at a time (a second call returns the open one's promise). Yes: `updateSettings({ syncEmail: email.trim().toLowerCase() })`, then `startSync()`. No: `await cloud.signOut()`, `updateSettings({ syncOn: false })`, toast `syncSignedOut`.
  - `confirmAccount(app, email): Promise<boolean>` from `src/ui/accountconfirm.js`: a modal sheet built like the badge sheet (`src/ui/badges.js:58`: `role: 'dialog'`, `aria-modal`, `aria-labelledby`), appended to `document.body`, focus on the "no" button, removed on answer. Tab and Shift+Tab move between the two buttons and stay in the sheet. Resolves `true` on yes, `false` on no and on Escape. The email goes in through `h()` as a child, never as markup.

**Why the confirm sheet stays, and where.** With a code, a new sign-in needs no question: the session can only come from a code typed on this device for an address typed on this device, and `syncEmail` is set from that verified session. The sheet would add nothing there, so it is not shown at sign-in. It stays for one case only: a device that already holds a session whose address is not its `syncEmail`. That is both the honest learner who opened the old link in another browser than the one typed in (`syncEmail` empty) and the learner who was signed into someone else's account by the attack before this fix. The two cannot be told apart from the stored data, so the device shows the address once and asks. Yes keeps the learner signed in with one tap; no ends the foreign session. The reload case needs nothing extra: the sheet only comes from a sync run, a sync run needs `syncOn`, and with `syncOn` true every boot runs one.

- Copy (exact), both tables of `src/i18n.js`. New keys:

| Key | en | nl |
|---|---|---|
| `syncCodeSent` | `(e) => \`We sent a 6-digit code to ${e}. Type it here.\`` | `(e) => \`We hebben een code van 6 cijfers gestuurd naar ${e}. Typ hem hier.\`` |
| `syncCodeLabel` | `6-digit code` | `Code van 6 cijfers` |
| `syncCodeGo` | `Sign in` | `Inloggen` |
| `syncCodeWrong` | `That code is not right or no longer valid. Check it, or ask for a new one.` | `Die code klopt niet of is niet meer geldig. Kijk hem na of vraag een nieuwe aan.` |
| `syncCodeResend` | `Send a new code` | `Stuur een nieuwe code` |
| `syncCodeResendIn` | `(s) => \`Send a new code (in ${s} s)\`` | `(s) => \`Stuur een nieuwe code (over ${s} s)\`` |
| `syncCodeSentAgain` | `A new code is on its way. The old one no longer works.` | `Er is een nieuwe code onderweg. De oude werkt niet meer.` |
| `syncCodeOther` | `Use another email address` | `Ander e-mailadres gebruiken` |
| `syncUseCode` | `Login links no longer work. Ask for a code in Settings.` | `Inloglinks werken niet meer. Vraag een code aan in Instellingen.` |
| `accountTitle` | `Sync with this account?` | `Synchroniseren met dit account?` |
| `accountBody` | `(e) => \`This device is signed in as ${e}. Your progress on this device will be merged into that account. Only go on if this is your own email address.\`` | `(e) => \`Dit apparaat is aangemeld als ${e}. Je voortgang op dit apparaat wordt samengevoegd met dat account. Ga alleen door als dit je eigen e-mailadres is.\`` |
| `accountYes` | `Yes, this is me` | `Ja, dat ben ik` |
| `accountNo` | `No, sign out` | `Nee, uitloggen` |

  Changed keys (every place that says "login link" now says "code"): `syncSend` becomes `Send me a code` / `Stuur me een code`; `syncRateLimit` becomes `Too many login emails in a short time. Try again in an hour and use the newest code.` / `Te veel inlogmails kort na elkaar. Probeer het over een uur opnieuw en gebruik de nieuwste code.`; `syncHelp` becomes `Use the same progress on your phone and laptop. Enter your email; you get a 6-digit code by email. Type it here. Your API key and settings stay on each device.` / `Gebruik dezelfde voortgang op je telefoon en laptop. Vul je e-mail in; je krijgt per mail een code van 6 cijfers. Typ hem hier. Je API-sleutel en instellingen blijven op elk apparaat apart.`; in `syncSignedOut` replace "login link" / "inloglink" by "code" and keep the rest of the sentence. `syncLinkSent` and `syncLinkExpired` are removed, with every use.

- [ ] **Step 1: Write the failing unit tests.** `tests/accountconfirm.test.js` (fakedom):

```js
// fakedom has no document.body and no tag[attr] selector: make the body, select by attribute alone.
const { FakeElement } = installFakeDom();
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
  sheetNow().item(0).dispatch('keydown', { key: 'Escape', preventDefault() {} });   // the fixture's dispatch(type, extra), as tests/badgesui.test.js:126
  assert.equal(await p, false);
  assert.equal(sheetNow().length, 0);
});
```

`tests/syncsection.test.js` (fakedom). The stub app: `state` with `settings` and `ui`, `t` as above, `lang: 'en'`, `setState(s) { this.state = s; }`, `updateSettings(p)`, `go(screen)` recording its calls, `startSync` recording and resolving `{ ok: true }`, `ensureCloud()` returning a cloud whose `signIn` and `verify` record their arguments and resolve what the test sets. `one = (card, role) => card.querySelectorAll(\`[data-role="${role}"]\`).item(0)`; `NOW = 1700000000000`; `tick = () => 0`.

```js
test('with no code asked for, the card asks for an address and has no code field', () => {
  const card = syncSection(app, () => NOW, tick);
  assert.equal(card.querySelectorAll('[data-role="code"]').length, 0);
  assert.equal(card.querySelectorAll('[type="email"]').length, 1);
});

test('sending a code remembers the address on this device and does not confirm it', async () => {
  // type ' Me@Example.com ' in the email field, click send; signIn resolves { ok: true }
  assert.deepEqual(app.state.ui.syncPending, { email: 'me@example.com', sentAt: NOW });
  assert.equal(app.state.settings.syncEmail, '');
  assert.equal(app.state.settings.syncOn, false);
});

test('the code field is one a phone can fill from the message', () => {
  app.state.ui.syncPending = { email: 'me@example.com', sentAt: NOW };
  const code = one(syncSection(app, () => NOW, tick), 'code');
  assert.equal(code.getAttribute('inputmode'), 'numeric');
  assert.equal(code.getAttribute('autocomplete'), 'one-time-code');
  assert.equal(code.getAttribute('type'), 'text');
  assert.equal(code.getAttribute('maxlength'), '7');
});

test('the sign-in button waits for six digits, then verifies and starts sync', async () => {
  // pending as above; verify resolves { ok: true, email: 'Me@Example.com' }
  // value '12345' -> verify button disabled; value '123 456' -> enabled; click
  assert.deepEqual(verifyCalls, [['me@example.com', '123 456']]);
  assert.equal(app.state.settings.syncEmail, 'me@example.com');
  assert.equal('syncPending' in app.state.ui, false);
  assert.equal(startSyncCalls, 1);
});

test('a first sync that fails after a good code leaves the learner signed in, with a message', async () => {
  // verify resolves { ok: true, email: 'me@example.com' }; startSync resolves { ok: false, error: 'network' }
  assert.equal(app.state.settings.syncOn, true);
  assert.equal(app.state.settings.syncEmail, 'me@example.com');
  assert.equal('syncPending' in app.state.ui, false);
  assert.deepEqual(goCalls, ['settings']);
});

test('a wrong code says so, empties the field and changes nothing else', async () => {
  // verify resolves { ok: false, error: 'code' }
  assert.equal(note.textContent, en.syncCodeWrong);
  assert.equal(one(card, 'code').value, '');
  assert.equal(app.state.settings.syncEmail, '');
  assert.equal(startSyncCalls, 0);
  assert.deepEqual(app.state.ui.syncPending, { email: 'me@example.com', sentAt: NOW });
});

test('a new code can be asked for only after the wait, and the wait starts again', async () => {
  let now = NOW + 10000;
  // card = syncSection(app, () => now, tick): resend is disabled and reads en.syncCodeResendIn(50)
  // now = NOW + 60000, render again: resend is enabled and reads en.syncCodeResend; click; signIn resolves { ok: true }
  assert.deepEqual(signInCalls, ['me@example.com']);
  assert.equal(app.state.ui.syncPending.sentAt, NOW + 60000);
  // signIn resolves { ok: false, error: 'rate' } on a further resend: note reads en.syncRateLimit
});

test('a code asked for more than an hour ago is forgotten', () => {
  app.state.ui.syncPending = { email: 'me@example.com', sentAt: NOW - 3600001 };
  assert.equal(syncSection(app, () => NOW, tick).querySelectorAll('[data-role="code"]').length, 0);
});

test('another address goes back to the email field', () => { /* click data-role="other": 'syncPending' not in app.state.ui; go called with 'settings' */ });
```

- [ ] **Step 2: Run** `node --test tests/accountconfirm.test.js tests/syncsection.test.js`. Expected: FAIL, cannot find module `../src/ui/accountconfirm.js`.
- [ ] **Step 3: Implement** `confirmAccount`, the three states of `syncSection`, the i18n keys, and add `'src/ui/accountconfirm.js'` to `SHELL`. Run `npm test`. Expected: `# fail 0` (the i18n parity test and `tests/sw.test.js` included).
- [ ] **Step 4: Write the failing e2e** `e2e/account.mjs`, in the style of `e2e/micro.mjs` (`startServer`, `serviceWorkers: 'block'`, viewport 320 x 640). No real sign-in and no real email: route both SDK addresses (`https://esm.sh/@supabase/**` and `**/src/vendor/supabase.js*`) to a fake module (answered with `access-control-allow-origin: *` and a JavaScript content type; `e2e/smoke.mjs:133` has the pattern). Its `createClient(url, key, options)` puts `options` on `window.__opts`, counts loads on `window.__loads`, and returns a client with a session email the section sets, `signInWithOtp` and `verifyOtp` that push their arguments onto `window.__auth` and answer what the section sets, `signOut`, and a `from('progress')` that pushes every `select` and `upsert` onto `window.__calls`. Seed `localStorage['spraakwater:v1']` with an init script. Sections and checks:
  - `link ignored`: state `syncOn: false`, no session. Open `/#access_token=x.y.z&refresh_token=r&type=magiclink`. Check: `location.hash === ''` and `location.href` holds no `access_token`; the toast reads `syncUseCode` (a toast shows for 2.2 s, `src/app.js:280`, so the copy is short); `window.__loads` is undefined (the SDK was never loaded); no `localStorage` key starts with `sb-`; `__calls` is undefined. The same for `/#error=access_denied&error_code=otp_expired`.
  - `link ignored while signed in`: state `syncOn: true, syncEmail: 'me@example.com'`, session `me@example.com`. Open with the same hash. Check: the hash is gone; `__opts.auth.detectSessionInUrl === false`; the first two `__calls` are a `select` then an `upsert`; `settings.syncEmail` is still `me@example.com`; no sheet.
  - `code`: state signed out. In Settings type `Me@Example.com`, tap send. Check: `__auth[0]` is `['otp', { email: 'me@example.com', options: { shouldCreateUser: true } }]`; the code field is visible with `inputmode="numeric"` and `autocomplete="one-time-code"`; the resend button is disabled; no horizontal scroll; every control is at least 44 px high. Then `page.goto('/')` and open Settings again (the learner went to the mail app and the page was thrown away): the code field is there, the line names `me@example.com`, resend is still disabled. Type `123 456`, tap sign in. Check: `__auth[1]` is `['verify', { email: 'me@example.com', token: '123456', type: 'email' }]`; the first two `__calls` are a `select` then an `upsert`; `settings.syncOn === true`; `settings.syncEmail === 'me@example.com'`; `ui.syncPending` is gone; the upserted state has no `settings`, `ui` or `plan` key.
  - `wrong code`: `verifyOtp` answers `{ data: { session: null }, error: { status: 403, code: 'otp_expired', message: 'Token has expired or is invalid' } }`. Check: the note reads `syncCodeWrong`; the field is empty and has focus; `__calls` is empty; `syncOn === false`. Then let `verifyOtp` answer a session and type the code again: sync starts (an expired or mistyped code never locks the learner out). Last, `verifyOtp` answers a session while the first `select` fails: Settings shows the signed-in card with `syncFailed` and the Sync now button, not the email field; `settings.syncOn === true`.
  - `resend`: with `page.clock.install()`. Right after a send the resend button is disabled and its label counts down; `page.clock.fastForward(61000)`; it is enabled; tap; `__auth` holds a second `otp` call; the button is disabled again. With `signInWithOtp` answering `{ error: { status: 429, message: 'rate limit' } }`: the note reads `syncRateLimit`.
  - `another address`: tap it. Check: the email field shows; `ui.syncPending` is gone.
  - `existing`: state `syncOn: true, syncEmail: 'me@example.com'`, session `Me@Example.com`, no hash. Check: no sheet; no code field in Settings; the first two `__calls` are a `select` then an `upsert`. The learner who was signed in stays signed in.
  - `legacy mismatch`: state `syncOn: true, syncEmail: ''`, session `other@example.com`. Check: the sheet is visible and contains `other@example.com`; `__calls` is empty; after `document.dispatchEvent(new Event('visibilitychange'))` with `visibilityState` overridden to `hidden`, `__calls` is still empty; `page.goto('/')`: the sheet shows again and `__calls` is empty; both buttons are at least 44 px high and nothing scrolls sideways. Tap "no": `signOut` was called; `syncOn === false`; `__calls` is empty; `xp` and `history` in the stored state are unchanged. From the same start, tap "yes": the first two `__calls` are a `select` then an `upsert` (do not assert the total: `updateSettings` queues one more sync 3 s later); `settings.syncEmail === 'other@example.com'`; `syncOn === true`.
- [ ] **Step 5: Run** `node e2e/account.mjs`. Expected: FAIL in section `link ignored` (the hash is still there, or `__loads` is 1).
- [ ] **Step 6: Implement** the `app.js` changes from the Interfaces block, and add the step `node e2e/account.mjs` to the `e2e` job of `pages.yml` and to `GATE` in `tests/workflow.test.js`.
- [ ] **Step 7: Run** `node e2e/account.mjs`, `node e2e/micro.mjs`, `node e2e/look.mjs`, `npm test`. Expected: each exits 0; `# fail 0`.
- [ ] **Step 8: Commit** `git add src/ui/accountconfirm.js src/ui/sync.js src/app.js src/i18n.js sw.js styles.css tests e2e/account.mjs .github/workflows/pages.yml && git commit -m "Sign in with a code from the email; a login link in the address bar does nothing"`.

**Push A** (integrator). **Not before steps 1 to 3 of "Steps for Merijn" are done** (the email must carry the code, or nobody can sign in after this push); ask him and wait for his yes. Then bump `CACHE`, run the checks of Global Constraints plus `node e2e/account.mjs`, push. After the deploy, ask Merijn to sign in once with his own address and once with an address never used before (step 3 of "Steps for Merijn"; this is the only proof that the real email and the real `verifyOtp` work on both paths; no test can send a real email), and tell him in one line that a device may ask once which account it syncs with. A week after Push A, remind him of step 4 of "Steps for Merijn". **Rollback:** `git revert` the commits of Tasks 1 and 2, bump `CACHE`, push; the email still carries the link until step 4, so the old sign-in works again.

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
- Produces: constraint `progress_state_size`: `octet_length(state::text) <= 8388608` (8 MiB, Merijn 22 Dec).

- [ ] **Step 1: Write the failing test** in `tests/migrations.test.js`:

```js
test('the size limit is added once, by name, and only if it is missing', () => {
  // the file contains "progress_state_size", "octet_length(state::text) <= 8388608",
  // "where conname = 'progress_state_size' and conrelid = 'public.progress'::regclass",
  // and "alter table public.progress add constraint"; the lint of Task 3 passes on it
});
```

And `tests/statesize.test.js`, which shows that an honest device stays far under the limit:

```js
test('a device with every list at its cap syncs well under the limit', () => {
  // build a state with every cap filled: 200 history entries, 200 sessions per subject, 200 events with
  // full reflections, the voice log at its cap, friend asks and ratings, and every lesson of every module
  // in the content index done, with checks, tests, medals and plans; strings at their maximum length.
  // The caps live in src/core/sync.js:10-14 and :87, and FILMS_SEEN_CAP in src/core/badges.js.
  assert.ok(JSON.stringify(syncable(state)).length < 4194304);     // half the limit
});
```

If this test cannot pass with honest data, stop and report: the limit is raised in this task before anything is applied, and the test keeps the rule "a full device is under half the limit".

- [ ] **Step 2: Run** `node --test tests/migrations.test.js tests/statesize.test.js`. Expected: FAIL, the migration file does not exist (the size test may already pass; it pins the margin).
- [ ] **Step 3: Write the migration**: a header (additive, safe to run twice, what it limits and why: one account cannot fill the database; that `jsonb::text` is about 10 percent longer than the JSON the app sends; and that the only way back is `alter table public.progress drop constraint progress_state_size`, a manual change by hand that this repo's lint forbids in a migration), then one `do $$ ... $$` block that adds the check constraint when `pg_constraint` has no row `where conname = 'progress_state_size' and conrelid = 'public.progress'::regclass`.
- [ ] **Step 4: Run** `npm test`. Expected: `# fail 0`.
- [ ] **Step 5: Commit** `git add supabase/migrations/20261221000100_progress_state_size.sql tests/migrations.test.js tests/statesize.test.js && git commit -m "Limit a synced progress row to 1 MiB"`.

**Integrator, applying (decided: apply after the size check).** Once `tests/statesize.test.js` is green on the branch and the Task 3 migration is in: read the largest row from the check file. Apply, with the Supabase migration tool, only if it is under 2097152 bytes (a quarter of the limit). If it is larger, apply nothing and ask Merijn (multiple choice: a higher limit, or look at why a row is that big first). An existing row over the limit makes the statement fail and change nothing; it never deletes.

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

---

### Task 11: The app refuses to run inside another site's page (F8) [opus review]

**Files:**
- Create: `src/core/framed.js`, `src/core/frameguard.js`, `tests/framed.test.js`, `tests/fixtures/framed.html`, `e2e/framed.mjs`
- Modify: `src/app.js` (its first line), `sw.js` (`SHELL`: both new files), `.github/workflows/pages.yml` and `tests/workflow.test.js` (one more e2e step, see Task 0). `src/i18n.js` is not touched: the guard runs before any other module is evaluated, so its two lines of copy live in `framed.js`.

**Interfaces:**
- Produces, from `src/core/framed.js` (no import):
  - `isFramed(win = window): boolean`: `win.top !== win.self`; if reading `win.top` throws, `true`.
  - `refuseFrame(doc = document, href = location.origin + location.pathname): void`: empties `doc.body` and puts in one paragraph and one link, both as text nodes: `Vantage Point does not open inside another page.` / `Vantage Point opent niet binnen een andere pagina.` and a link `Open Vantage Point` with `href` and `target="_top"`, `rel="noopener"`. No markup from strings.
- `src/core/frameguard.js`, three lines: import the two, and `if (isFramed()) { refuseFrame(); throw new Error('framed'); }`. `src/app.js` imports it as its **first** import (`import './core/frameguard.js';`). Modules are evaluated in import order, so when the guard throws, no other module of the app is evaluated (they are still downloaded: a browser fetches the whole static import graph first): no state is read, no screen is drawn, no sync starts. The app's own film and figure frames are children of the app, not the app in a frame, and are not affected.
- This is the guard in code that Merijn chose. It does not replace a `frame-ancestors` header (a meta tag cannot set one) and does nothing for a first visit over http; both would need a server in front of the site, which was not chosen.

- [ ] **Step 1: Write the failing tests.** `tests/framed.test.js`:

```js
test('a top-level page is not framed; a page inside another is', () => {
  const top = {}; top.top = top; top.self = top;
  assert.equal(isFramed(top), false);
  const inner = { top }; inner.self = inner;
  assert.equal(isFramed(inner), true);
});
test('a page that may not even look at its parent counts as framed', () => {
  const blind = { get top() { throw new Error('cross-origin'); } }; blind.self = blind;
  assert.equal(isFramed(blind), true);
});
test('the refusal is two text nodes and a link to the top window', () => {
  // fakedom: document.body = new FakeElement('body') with a child in it; refuseFrame(document, 'https://www.vantagepoint-academy.nl/')
  // body has no element left from before; one link with href 'https://www.vantagepoint-academy.nl/' and target '_top';
  // body.textContent includes 'Vantage Point does not open inside another page.' and 'Vantage Point opent niet binnen een andere pagina.'
});
test('the guard is the first thing the app loads', () => {
  // the first import statement in src/app.js is "import './core/frameguard.js';"
});
```

- [ ] **Step 2: Run** `node --test tests/framed.test.js`. Expected: FAIL, cannot find module `../src/core/framed.js`.
- [ ] **Step 3: Implement** the three files' worth of code and add both new files to `SHELL`. `tests/fixtures/framed.html` is a bare page with `<iframe src="/" title="app"></iframe>`.
- [ ] **Step 4: Write and run the e2e** `e2e/framed.mjs`: open `tests/fixtures/framed.html`. In a fresh context, in the inner frame: the refusal text is visible, the link has `target="_top"`, `window.__app` is undefined, `#app` has no child, `localStorage` has no key `spraakwater:v1` after the framed load, `navigator.serviceWorker.getRegistrations()` is empty in the frame, and the only page error is `framed`. Then open `/` at the top level: `window.__app` exists and no refusal text shows. And inside the app, a film frame still says hello (the guard does not hit the app's own frames). Add the step `node e2e/framed.mjs` to the `e2e` job of `pages.yml` and to `GATE` in `tests/workflow.test.js`. Run `node e2e/framed.mjs`, `node e2e/micro.mjs`, `node e2e/look.mjs`, `npm test`. Expected: each exits 0; `# fail 0`.
- [ ] **Step 5: Commit** `git add src/core/framed.js src/core/frameguard.js src/app.js sw.js tests/framed.test.js tests/workflow.test.js tests/fixtures/framed.html e2e/framed.mjs .github/workflows/pages.yml && git commit -m "The app refuses to run inside another site's page"`.

**Push B** (integrator): Tasks 3 to 8 and 11 merged, `CACHE` bumped once, all checks plus `node e2e/account.mjs`. After the deploy, open the site in a browser tab and as the installed app: both show the home screen (a false alarm of the frame guard would show the refusal to everyone). Then tap "Sync now" on a phone; it must say when it last synced. **Rollback:** `git revert` the commits of Task 4 and Task 11 (the two tasks of this push that change how the app loads), bump `CACHE`, push. The Task 3 migration is applied after this push, by the integrator block of Task 3; the Task 5 migration follows it, by the integrator block of Task 5.

**Before Push C:** the final opus review of the whole branch (Tasks 0 to 9 and 11), so it comes before the riskiest push and not after three of them.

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
- [ ] **Step 5: Run** `node e2e/csp.mjs`. Expected: exit 0, last line `csp: chromium ok, webkit ok` (or `webkit NOT RUN`). Add the step `node e2e/csp.mjs` to the `e2e` job of `pages.yml` and to `GATE` in `tests/workflow.test.js` (in CI it runs Chromium and prints `webkit NOT RUN`; add both files to this task's commit). Then `node e2e/micro.mjs`, `node e2e/look.mjs`, `node e2e/account.mjs`, `npm test`. Expected: each exits 0; `# fail 0`.
- [ ] **Step 6: If a section fails**, fix the page or the policy by the narrowest change and say which in the report. Never add `'unsafe-inline'` or `'unsafe-eval'` to `script-src`, a wildcard, or a new origin; if nothing narrower works, stop and report.
- [ ] **Step 7: Commit** `git add src/core/framecsp.js src/ui/film.js src/ui/figure.js sw.js scripts/csp.mjs tests e2e/csp.mjs index.html docs/superpowers/plans/2026-11-11-v16-notes.md && git commit -m "Content Security Policy: own origin, hashed frame scripts, three named services"`.

**Push C** (integrator), after the whole-branch review, and a day after Push B as a soak period. Most learners use a phone, and iPhones run WebKit. If the e2e printed `webkit NOT RUN`, ask Merijn before pushing (multiple choice: he opens a film and a figure on his iPhone right after the deploy while the integrator waits, or the push waits until WebKit can run). After the deploy, on a phone: open one film, one figure, the coach with a key, "Sync now". **Rollback:** the policy, the loaders and the check are one commit. Revert that commit, bump `CACHE` to a number not used before, run the push checks, push. The revert goes through the same CI gate, so it is not immediate. If another film or figure has changed since that commit, the revert conflicts on the policy line in `index.html`: remove the whole line. Then tell people with the app on their phone: open the app, wait a moment, close it fully, open it again (an app that the policy blocked completely stays blank on the first open and works on the second).

---

### Task 10: Bring supabase-js up to date (F10) [opus review]

**Files:**
- Modify: `scripts/vendor/package.json`, `scripts/vendor/package-lock.json`, `scripts/vendor/SHA256SUMS`, `src/vendor/supabase.js`, `LICENSES.md` (the version)
- Test: `tests/vendor.test.js`, `tests/cloud.test.js`

**Interfaces:**
- Consumes: the build of Task 4; the `storageKey` test of Task 4, which must stay green so signed-in devices stay signed in.
- Produces: `@supabase/supabase-js` at 2.119.2, the version the ask backend pins (`.claude/worktrees/ask-backend/supabase/functions/ask/index.ts:10`). If that version is not on npm, the latest 2.x, stated in the report. The options the app passes stay as Task 1 left them (`detectSessionInUrl: false`); add to the test that `signInWithOtp` and `verifyOtp` are functions on `c.auth`.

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
  for (const m of ['signInWithOtp', 'verifyOtp', 'signOut', 'getSession']) assert.equal(typeof c.auth[m], 'function');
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

**Push D** (integrator). After the deploy the sign-in path can only be proven live: ask Merijn to tap "Sync now" on a signed-in phone (must work without signing in again), and, when it suits him, to sign out and in once with a code. **Rollback:** revert the commit, bump `CACHE`, push.

---

## Integrator close-out

- Add `docs/security-checks.md` with the audit's seven standing checks, each with the test that now enforces it where one exists (check 1: `tests/domsinks.test.js`; check 2: `tests/vendor.test.js` and `tests/csp.test.js`; check 3: Task 7's cleaners; check 4: `tests/migrations.test.js`; check 6: `e2e/account.mjs`; check 7: `tests/workflow.test.js`), and point to it from the Security line of `CLAUDE.md`.
- One line per finished agent in `docs/superpowers/plans/model-ledger.md`.
- The final opus review of the whole branch comes before Push C (see the note after Push B); Task 10 gets its own opus review before Push D.

## Decided (21 Dec)

- **Deploys (F4):** a stronger automatic gate, no human tap. Task 0. Until it lands, pushes are gated by the local checks only.
- **Sign-in (F1):** a 6-digit code instead of the login link. Tasks 1 and 2, and the steps below. The app keeps the code field for an hour; if the project's code lifetime is shorter, the learner gets the wrong-or-expired message and asks for a new one. PKCE is not built: with no link there is nothing to bind.
- **Framing (F8):** a guard in the app's own code. Task 11. No Cloudflare in front of the site.
- **Size limit (F5):** applied to the live database after the size check. Task 5; the integrator applies it with the Supabase migration tool once `tests/statesize.test.js` is green and the largest live row is under a quarter of the limit.

## Steps for Merijn

Code cannot do these, and no agent opens the Supabase dashboard. Both are in Supabase: Authentication, Emails, Templates.

**Step 1, before Push A (the integrator waits for your yes on steps 1 to 3).** Change two templates, "Magic Link" and "Confirm signup" (the second is what a new learner may get the first time), to the same text. It shows the code and, for now, still the link, so the version of the app that is live today keeps working until the new one is out.

Subject:

```
{{ .Token }} is your Vantage Point code
```

Message body:

```html
<h2>Your login code / Je inlogcode</h2>
<p>Type this code in Vantage Point, under Settings, Sync:</p>
<p>Typ deze code in Vantage Point, bij Instellingen, Synchroniseren:</p>
<p style="font-size:28px;letter-spacing:4px;"><strong>{{ .Token }}</strong></p>
<p>The code works once and for a short time. Did you not ask for it? Then you can ignore this email.</p>
<p>De code werkt één keer en maar kort. Heb je hem niet aangevraagd? Dan kun je deze mail negeren.</p>
<p>Still on an older version of the app? <a href="{{ .ConfirmationURL }}">Log in with this link</a>.</p>
```

Then check one setting, under Authentication, Sign In / Providers, Email: "Email OTP Length" is 6. The app only accepts six digits.

**Step 2, before Push A: which mail service sends the code, and how many an hour?** Look under Authentication, Emails, SMTP Settings: is "Enable Custom SMTP" on or off? And under Authentication, Rate Limits: what is the number for emails sent per hour? Tell the integrator both.
- With Supabase's built-in mail service (custom SMTP off) the whole project may send only a few emails an hour, for all learners together. A code flow asks for more emails than the link did, because every "Send a new code" is one more. So with the built-in service "Send a new code" will often answer with the message "Too many login emails in a short time", and a second learner who signs in in the same hour may get nothing. The app handles this (it shows that message and the first code keeps working until it expires), but it is a real limit while only a few people sign in per hour.
- Recommended as a later step, not needed for Push A: your own SMTP service (for example Resend, Postmark or Brevo; a free plan is enough at this size). That lifts the limit to what you set and sends the email from your own domain. It is a setting in the same screen plus a DNS record; no code changes.

**Step 3, after step 1 and before Push A: try both kinds of email.** In the live app, ask for a login email for your own address and for an address that has never been used (for example yourname+test@ your own domain or mail service). Both emails must show six digits. A new address gets the "Confirm signup" template, a known one the "Magic Link" template, so this checks both. With the built-in mail service, leave some minutes between the two. After Push A, sign in once with each.

**Step 4, a week after Push A (the integrator reminds you).** Take the last line out of both templates, the one with `{{ .ConfirmationURL }}`. From then on the email holds no link at all, so nobody can be talked into tapping one. It also ends a nuisance of the week in between: a mail scanner that opens the link uses up the token, and the code in the same email then fails.

**After Push A and after Push D:** sign in once on your phone with a code, and tap "Sync now". That is the only proof that the real email arrives and the real code is accepted.
