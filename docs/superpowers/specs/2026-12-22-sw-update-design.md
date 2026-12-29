# How the service worker installs an update: design

Date: 22 Dec 2026. Plan: `docs/superpowers/plans/2026-12-22-sw-update.md`.
Checked against `sw.js` at `c0c5ed1` (CACHE `vantage-point-v767`) and against the Content Security Policy (commit 5aae2f54).
The build is made on top of the local branch `security-hold`, which holds that policy.

## Requirements

1. An update downloads only the files that changed.
2. A version is whole or it is not used: no cache, and no open lesson, holds files of two versions.
3. A first visit ends offline-ready, and a cut-short install goes on where it stopped.
4. A new version never takes over in the middle of a lesson.
5. A phone on today's worker moves over without a full download, and one revert brings today's worker back.
6. An old copy from the CDN cannot get into a version.
7. The developer routine does not change: SHELL, one bump, three checks.

## The problem, checked in the code

Two claims came from the security review. Both are true. Both needed a correction.

**Claim 1: every push downloads the whole shell again.** True.
`sw.js:77` opens a cache named after `CACHE` and calls `addAll` on the whole `SHELL` list with `cache: 'reload'`. A new `CACHE` name means a new, empty cache, so every file is fetched again. Nothing is reused from the cache before it.

Corrections to the numbers:

- The list has 911 entries, which are 910 files (`./` and `index.html` are the same file, fetched twice). The review said 912.
- The files are 72.59 MB on disk. Over the network it is about 23.6 MB, if the CDN compresses text (GitHub Pages does this for js, html, css, json; not measured against the live site).
- An install that takes longer than about five minutes is stopped by Chromium (known browser limit, not measured here). It then starts again from zero, because `cache: 'reload'` skips the browser's own cache. On a slow connection an update may never finish.

**Claim 2: new files end up in the old cache.** True, and wider than the review said.
`sw.js:118-121`: for every own-origin GET the worker also fetches the file from the network and stores it in the cache named `CACHE`. For the worker that is active, that is the *old* cache. This happens on every request after a deploy, not only while a new version installs. So the old cache turns into a mix file by file, as files are asked for.

Reproduced with today's `sw.js` in a sandbox (`claim2.mjs` in the scratch folder): one online visit after a deploy leaves `vantage-point-v767` with the new `index.html` next to the old `src/app.js`. If the new `index.html` (or the new `app.js`) needs a module that the old cache does not have, the app is blank offline. The Content Security Policy (commit 5aae2f54) already works around this: `src/ui/figure.js` loads `framecsp.js` lazily "because a static import would stop the app from starting offline".

One more hole: `sw.js:125` uses `caches.match`, which looks in every cache, also in the half-filled cache of the version that is installing.

## Measurements

Shell at `c0c5ed1`, by kind (script: `measure.mjs` in the scratch folder):

| Kind | Files | MB on disk | MB over the wire (gzip for text) |
|---|---:|---:|---:|
| Lessons and other content (js) | 112 | 23.17 | 6.16 |
| Film pages (html) | 96 | 22.96 | 5.33 |
| Figure pages (html) | 40 | 11.29 | 2.61 |
| Question banks (js) | 141 | 5.69 | 1.68 |
| Paintings (webp) | 67 | 3.78 | 3.78 |
| Film posters (jpg) | 96 | 1.69 | 1.69 |
| Fonts | 7 | 1.33 | 1.33 |
| App code (js, css, index) | 129 | 1.25 | 0.42 |
| Subtitles (vtt) | 192 | 0.91 | 0.41 |
| SDKs, lesson pictures, icons, other | 31 | 0.52 | 0.17 |
| **Total** | **911** | **72.59** | **23.57** |

Paintings and posters are 5.5 MB together. The weight is in the text: lessons, films and figures are 57 MB.

What a push really changed (script: `pushes.mjs`; first-parent history of the work branch, 9 to 22 Dec, one row per `CACHE` value; this counts bumps, which is an upper limit for pushes):

| | Value |
|---|---:|
| `CACHE` bumps in two weeks | 307 (v452 to v767) |
| Bumps per day | 2 to 84 (10 to 12 Dec: 69, 73, 84); since 13 Dec 2 to 20 |
| Shell files changed per bump, median / 9 in 10 below / most | 4 / 14 / 70 |
| MB changed per bump on disk, median / 9 in 10 below / most | 0.16 / 1.25 / 7.60 |
| MB changed per bump over the wire, median / most | 0.06 / 2.00 |
| The same for the 79 bumps since 13 Dec, median on disk / over the wire | 0.49 / 0.16 |
| Bumps that changed no shell file at all | 102 of 307 (19 of 79 since 13 Dec) |
| All changed files of the two weeks together | 164 MB on disk, 48 MB over the wire |
| What today's worker downloads for the same bumps | 18 357 MB on disk, about 6 000 MB over the wire |

So a normal update needs under 1 percent of what it downloads today.

Cost of the new design per update (measured with the prototype in the scratch folder): `sw.js` 9.6 KB gzip, the list `shell.json` 101.6 KB (40.4 KB gzip), plus the changed files. A typical update is 0.1 to 0.2 MB instead of 23.6 MB. Building the list for all 911 files takes 0.1 s in Node.

## Three approaches

**A. Keep one cache per version, copy what did not change.** The new worker opens the new cache, copies every unchanged file from the old cache and downloads the rest. Small change in idea. But every update copies 72 MB on the phone and needs twice the storage while it runs, several times a day. It still needs a list with hashes to know what changed.

**B. One store, keyed by content, and a pinned list per version. Chosen.** All shell files of all versions live in one cache. The key of a file is its path plus the SHA-256 of its bytes. A version is a list: path to hash. The worker script carries the hash of its list. Nothing in the store is ever overwritten, so an update can only add files. A new version is in use when its worker is, and the browser switches workers in one step.

**C. A library (Workbox) or hashed file names.** This is approach B from a third party. It needs a build with a bundler or a renaming step, and it adds a dependency to a project that has none at run time. Hashed file names would also break the 20 tests that look for plain paths in `sw.js`.

Why B: it is the only one where "only the changed files" and "complete or not used" both follow from how the data is stored, instead of from code that has to be careful. It needs no copy on the phone. It makes an install resumable for free: a file that was fetched and checked stays, also when the install fails later. It moves an old phone with the same code path as a normal update. It is about 150 lines in `sw.js`, one build script and 30 lines in the page.

## The design

### What is stored where

| Cache | Holds | Written by |
|---|---|---|
| `vantage-shell` (new) | every shell file as `<path>?v=<sha256>`; each version's list as `shell.json?v=<sha256>`; one marker `__vp-gen` | the worker only, and only bytes whose hash it checked |
| `vantage-point-vN` (the `CACHE` name) | nothing. It exists so that the version line in Settings keeps working | the worker, at activation |
| `vantage-films` | films the learner kept (other origin, put there by the page) | unchanged |
| `spraakwater-meta` | the reminder texts (put there by the page) | unchanged |

The key keeps the path readable (`src/app.js?v=3f2a…`). Tools and the smoke test that look for a path in a cache keep working.

### The list and how it is trusted

`shell.json` is `{"v":1,"cache":"vantage-point-v768","files":{"./":"<64 hex>","index.html":"<64 hex>", …}}`: one SHA-256 for every entry of `SHELL`, in the order of `SHELL`.

- **Made** by `scripts/shell.mjs`, in the deploy job, from the exact files that go to GitHub Pages, after the tests passed. It is not committed. The same function runs inside `e2e/serve.mjs`, so the browser tests and `npm run serve` get the same worker as production.
- **Pinned**: the script writes the SHA-256 of `shell.json` into the deployed `sw.js` (`const LIST_SHA = '…';`). In the repo that constant is empty, and a worker with an empty pin refuses to install.
- **Checked** on the phone, three times: the list against `LIST_SHA` when it is fetched and every time the worker starts; every file against the list before it goes into the store; every file again each time it is served.
- **Trusted** because of one chain: the browser fetches `sw.js` over HTTPS from our own origin and compares it byte for byte (this is today's root of trust, unchanged); `sw.js` pins the list; the list pins every file. A wrong byte anywhere below `sw.js` breaks a hash and is refused.

A page script cannot change `LIST_SHA`: it lives in the worker script, which only the browser's own update can replace. So a script that got into the page cannot make a poisoned file stick in the store. The serve-time check refuses it. The type of a file is taken from its name in the worker, not from the store, because the hash covers the bytes only.

### Install (the new worker, in the background)

1. No pin: fail.
2. Get the list (from the store if an earlier try left it there, else `shell.json?v=<LIST_SHA>` from the network). Wrong hash, wrong `cache` name, or not exactly the `SHELL` entries: fail.
3. For every file whose key is not in the store yet, six at a time:
   - first look in the caches of the old kind of worker (`vantage-point-vN`). If that copy has the right hash, take it. No download.
   - else fetch `<path>?v=<hash>` with `cache: 'no-store'`, no credentials, redirects refused. Not `200`, not own origin, or wrong hash: fail. On a wrong hash it waits 10 seconds and asks once more.
   - put the checked bytes in the store under their key.
4. Check that every key of the list is in the store. If not: fail.
5. If no worker of this design was ever active on this phone: take over at once. Else: wait.

"Fail" means the install rejects. The browser throws the new worker away. The active worker, its list and its files are untouched. Files that were already stored stay and are reused at the next try (after a failure the worker starts no new download, but lets the ones under way finish and keeps them). The next try comes at the next update check: every page load and every time the app comes to the front (`app.js` already calls `registration.update()` there).

### Activation

The new worker writes the marker, opens the empty cache named `CACHE`, deletes every cache except the four in the table, and sweeps the store: every key that its own list does not name is removed. The sweep is skipped while another version installs or waits (the registration shows it; a Web Lock `vp-shell` covers the moment in between): that version sweeps when it takes over.

### Serving

- Own origin, GET or HEAD, and the path is in `SHELL` (the query is ignored): answer from the store, by the list. The bytes are hashed first. If the entry is missing or damaged, the worker fetches the file, checks it and stores it. If that also fails, the request goes to the network and nothing is stored.
- A film: as today.
- Everything else: not touched by the worker. Nothing is stored. Other origins never reach the store. The background refresh is gone.

### When the new version takes over

Today the new worker takes over the moment it is installed, and the open page then gets new files while it still runs old code. That is the same mix, in memory.

New rule: an installed worker waits. The page sends it `{ type: 'vp-activate' }` when the home screen shows (at start, when the install finishes while home is open, and on every move to home). The worker takes over only if at most one window of the app is on screen. It counts top-level windows of its own scope that are visible: not a film frame, not a page of another site on the same origin, and not a hidden window such as a forgotten tab. The page reloads on `controllerchange`, as it does today. A hidden window that shows home reloads at once; one that sits in a lesson reloads when it goes home, and until then it may get new files under old code (see "Not covered"). When the app is closed and opened again, the browser activates the waiting worker by itself.

One small fix on the way: a page that has been open since a first visit ignores every takeover today (`hadController` is false for its whole life). It now ignores only the first one, which is the worker taking the page on.

One exception: the first worker of this design on a phone takes over at once, because the page that is open there is old and does not know the message. That is exactly what today's worker does on every update.

An open app also looks for a new version by itself: every 15 minutes while it is on screen (`LOOK_MS` in `src/core/swupdate.js`), and a version that still waits is asked again at the same moment.

### News files ("Wereld nu", added 23 Dec)

The packs under `src/content/courses/world/now/` came after this design, with a rule of their own in the worker of that day: network first, three seconds, then the stored copy, so that a withdrawn item disappears. That rule cannot stay as it was: a fresher copy has no hash in the list, so it would be used unchecked, and just after a deploy the CDN could give an older copy than the phone already has.

**Decision: a news change is a release.** The packs are shell files like any other: in `SHELL`, in the list, checked before they are stored and each time they are served. There is no news rule in `sw.js`. A correction or withdrawal is a push, as the weekly manual already asked, and costs a phone about 0.1 MB.

How a withdrawn item leaves an open phone, counted from the end of the deploy: at most 10 minutes in which the CDN can hold the old copy, one look that fails on such a copy, and one that succeeds. With a look every 15 minutes that is about 45 minutes at most. The new version may reload the page on home and on the list of "Wereld nu". An item that is being read stays until he leaves it.

What this gives up compared with network first:

- An app that was closed shows its stored news for the first moments after opening, until the update is in and the page reloads. Network first had the fresh copy at that first look.
- A phone on which no update can install (no room, or two windows on screen all the time) keeps the withdrawn item until that is over or the item expires. Network first did not depend on it.

### First visit (requirement 3)

Everything at once. There is no small core first.

Reason from the numbers: the part that could wait (paintings, posters) is 5.5 MB of 72.6. A core that can teach needs the lessons and banks, and those with the app code are already 10 MB of the 23.6 MB on the wire. A split would make the first step 2.4 times shorter and would need a second download phase, a state "partly offline" and a screen text for it. Not worth it.

What changes for the first visit: the install can be cut short and goes on where it stopped. Today it starts at zero each time.

What the learner sees: the app works online from the first second, as today. Until the install is complete there is no offline app: opening it without a connection gives the browser's own "no connection" page, as today. The version line at the bottom of Settings appears when the phone is ready for offline use. It is empty before.

### Phones on today's worker (requirement 5)

The browser sees a changed `sw.js` and installs the new worker. Step 3 takes every file from the old cache whose hash is right and downloads the rest. So a phone on v767 downloads only what changed since; a phone on v700 downloads what changed since v700; a phone with a mixed cache gets every wrong file replaced, because the hash decides and not the cache name. Then the worker takes over at once (the exception above), deletes the old cache, and the open page reloads on its home screen, through code that has been in `app.js` since November.

During this one move the phone holds the old cache and the new store together: about 145 MB for a moment.

**Rollback.** The work lands as one merge commit. `git revert -m 1 <merge>` brings back today's `sw.js`, `app.js` and workflow. Phones on the new worker see a changed `sw.js`, install the old kind of worker (it downloads the whole shell once, as it always did), and its activation deletes `vantage-shell`. The new page code reloads on `controllerchange` like the old one. Nothing in the design depends on version numbers going up.

### An old copy from the CDN (requirement 6)

- Measured on the live site (22 Dec): the CDN ignores the query string and keeps a file for 600 seconds. `<path>?v=<hash>` is therefore the key in the store, not a new address on the network. `shell.json` has one address for all versions.
- After a deploy the CDN can hold the copy of the version before for `sw.js`, for `shell.json` and for each changed file, each for up to ten minutes, unless GitHub Pages clears it at a deploy (not known; the release task measures it).
- An old copy has the wrong hash. It is not stored. The install fails and the version before stays, whole.
- The next try comes at the next page load or return to the app. At the latest ten minutes after the last deploy it succeeds.

So an old copy can delay a version by up to ten minutes after each deploy, and longer on a day when deploys follow each other within ten minutes. It cannot get into a version.

### The developer routine (requirement 7)

Nothing changes for a push: add new files to `SHELL`, bump `CACHE` once, run the three checks.

- **A forgotten file**: `tests/sw.test.js` already fails when a file under `src/` or `icons/` is not in `SHELL`. `scripts/shell.mjs` fails the deploy when a `SHELL` entry is not in the site. `npm test` runs the same function on the repo (`node scripts/shell.mjs --check`).
- **An outdated hash cannot exist**: no hash is typed or committed. The deploy job computes them from the files it uploads, then `--verify` reads the result back and checks every hash before the upload step.
- **A forgotten bump**: `LIST_SHA` changes whenever a shell file changes, so phones still update. Only the number in Settings stays old. Still bump: the number is how Merijn sees which version a phone runs.
- **Merge conflicts**: none added. A committed list would change in every push of both sessions and conflict every time, like the CSP line of the Content Security Policy (commit 5aae2f54) does for films. The price of not committing it: the repo's `sw.js` does not install when served by a plain file server. `npm run serve` therefore becomes `node e2e/serve.mjs`.

### Fit with the Content Security Policy

Read: `git show 5aae2f54`.

- The policy is a meta tag in `index.html`. A meta policy does not apply to the service worker, and the worker's own fetches are all own-origin. `crypto.subtle` needs no permission. Nothing in the policy has to change.
- The policy lists a hash for every inline script of every film and figure page. So `index.html` and those pages must be from the same version. Today they are not (claim 2), and the Content Security Policy (commit 5aae2f54) adds `allowedPage()` to fall back to text when they are out of step. With this design a phone always gets `index.html` and the pages from one list, so that fallback only fires in the two cases under "Not covered". It stays as a safety net. Its second fetch no longer gets a newer page; two comments of that commit say it does and are corrected in the plan.
- `index.html` grows from 1.1 KB to 11.7 KB and changes with every film. It is one shell file like any other.
- The policy and this work both add a line to the e2e job of `pages.yml` and to `GATE` in `tests/workflow.test.js`. This work is built on top of `security-hold`, which already holds the policy.
- `e2e/csp.mjs` section `offline` waits for a controlling worker and then reloads offline. It keeps passing: on a first visit the new worker takes over at once.

## Failure cases

| Case | What happens | What the learner sees |
|---|---|---|
| Connection drops in the middle of an update | Install fails. Fetched files stay in the store. | Nothing. The old version works, online and offline. The update goes on at the next start or return to the app. |
| The app or phone is closed in the middle of an update | Same. | Same. |
| The CDN gives an old copy of a file | Wrong hash, one retry after 10 s, then the install fails. | Nothing. Old version. A check after the CDN let go of the old copy (at most ten minutes after the deploy) succeeds. |
| The CDN gives an old or broken `shell.json` | Fails against the pin. | Nothing. Old version. |
| The phone's storage is full | A `put` fails, the install fails. What was stored stays until a version activates. | Update: nothing, old version. First visit: the app works online only. |
| First visit, connection lost before the install is complete | No worker is active. The next online visit goes on where it stopped. | Online: the app works. Offline: the browser's "no connection" page. No version line in Settings yet. |
| A new version is ready while a lesson is open | The worker waits. | Nothing during the lesson. Back on home, the page reloads once into the new version. |
| Two windows of the app are on screen | The worker waits until only one is on screen, or until the app is closed and opened. | Nothing. The update comes later. |
| A second window of the app is open but hidden (a forgotten tab) | The worker takes over when the visible window shows home. | A hidden window on home reloads at once; one in a lesson reloads when it goes home. |
| A stored file is damaged or missing | Refused at serve time. Online: fetched again, checked, stored. Offline: that one request fails. | Online: nothing. Offline: one lesson, picture or film does not open; the app's own fallbacks show (text for a film). The rest works. |
| A phone last opened many versions ago, on today's worker | One install. Right files are taken from the old cache, the rest downloaded. Takes over at once. | The app opens in the old version, then reloads once on home. |
| A rollback by `git revert` | Phones install today's kind of worker and download the whole shell once. | The page reloads once on home. |
| A deploy without the build step, or with a broken list | `--verify` stops the deploy. If it still got out: no worker installs. | Phones keep their version. New visitors have no offline app until the next good deploy. |
| The browser has no Web Locks (before 2022) | Install and sweep run without the lock. | Nothing. The registration check still holds the sweep back. |
| The browser clears the site's storage | Worker, store and progress on that phone are gone, as today. | Like a first visit. |

## Not covered

- **The very first page load.** Without a worker the browser loads the page straight from the network. No hash is checked there. HTTPS is the only guard, as for any website.
- **The page of the old worker during the one move.** When the first worker of this design takes over, the open page still runs old code and gets new files until it reloads on home. Today that happens at every update; after the move only here and in the next case.
- **A second window.** A hidden window that sits in a lesson while another one triggered the takeover gets new files until it goes home.
- **Changed bytes inside a file.** A lesson file of 400 KB with one changed word is downloaded whole.
- **The kept films and the reminder cache.** `vantage-films` holds responses from the R2 origin, put there by the page; `spraakwater-meta` holds reminder texts. Both are as they were. The standing rule "the worker stores no responses from other origins" is true for the worker; the film cache is filled by the page. See "For Merijn".
- **`src/core/filmrange.js`**, which the worker loads with `importScripts`. The browser may take it from its own cache for up to ten minutes after a deploy. As today.
- **Learner data.** Progress lives in localStorage and Supabase. This design does not touch it.
- **Whether GitHub Pages clears the CDN at a deploy.** Measured: text is sent with gzip, `max-age=600`, and the query string is ignored. Not measured: whether a deploy clears the copies. The release task measures it. The design is safe either way.

## Rulings

Each line: the choice, the reason, and what it costs if it is wrong.

1. **Approach B, one content store with a pinned list.** Reason above. If wrong: one revert brings back today's worker; phones download the shell once.
2. **The list is built at deploy time and in the test server, never committed.** No conflict between two sessions, no stale hash possible. Cost if wrong: a plain file server cannot run the worker; fix is to commit the list and take the conflicts.
3. **First visit: everything at once, resumable. No core first.** The part that could wait is 8 percent. Cost if wrong: a first visit on a slow connection is not offline-ready for minutes; a core split can be added later, the store allows it.
4. **A new version waits and takes over on the home screen, when at most one window of the app is on screen.** A lesson on screen gets no files of two versions, and a forgotten tab cannot hold the phone back for weeks. A hidden window in a lesson may get new files under old code until it goes home. Cost if wrong: a phone that never shows home and is never closed stays on its version; so does a phone that always has two windows of the app on screen. It still works.
5. **The first worker of this design takes over at once.** Old pages cannot send the message. Cost if wrong: one mixed session per phone, as with every update today.
6. **Every file is hashed again when it is served.** A poisoned or damaged store entry is never used. Cost: a few milliseconds per file on a slow phone (not measured on a phone). If it hurts: remove four lines in `serve()`.
7. **No good copy anywhere: pass the request to the network, store nothing.** An online learner gets a working app instead of a blank one. Cost if wrong: one session may mix two versions; nothing of it is kept.
8. **The background refresh is removed.** It is the cause of claim 2. Cost: a content fix reaches a phone only through a new worker, so only after a deploy with a changed shell. That is every push.
9. **One retry after 10 s on a wrong hash, none on a network error.** Covers a deploy that is half done. It does not cover the ten minutes in which the CDN can hold an old copy; the next update check does. Cost if wrong: an update is one app start later.
10. **The store key is `<path>?v=<hash>`; the same address is asked from the network, with `cache: 'no-store'`.** The CDN ignores the query (measured), so this is not a new address there. The hash check decides. Cost: none.
11. **`SHELL` stays a hand-kept list in `sw.js`, and `CACHE` is still bumped.** 20 tests and the routine depend on it. Cost: none new.
12. **Full SHA-256 in hex.** Easy to read and compare by hand. Cost: the list is 40 KB per update; base64 would save 8 KB.
13. **Web Locks between install and sweep; no guard without the API.** Cost if wrong: on a browser from before 2022 a rare failed install, which runs again.
14. **The work lands as one merge commit.** That makes "one git revert" true. Cost: none.
15. **Old caches are deleted at activation, not before.** The old version must stay whole until the new one is in use. Cost: about 145 MB for a moment during the move.
16. **`e2e/swupdate.mjs` joins the deploy gate.** A broken update path would lock every phone on its version. Cost: about two minutes more per deploy (to be measured in Task 5; over four minutes: see the task).
17. **Updates apply on the home screen only, not on welcome or the weekly screen.** As today. Since 23 Dec also on the list of "Wereld nu" (ruling 20).
18. **`npm run serve` runs `e2e/serve.mjs` on port 8080.** So a developer gets the real worker. Cost: needs Node instead of Python.
19. **The release waits for Merijn's phone check.** Build and review go ahead now; the push happens when he has his phone and ten minutes. The move of a real phone from today's worker is the one thing no test here can show. Cost if wrong: phones keep downloading the whole shell at every update for a few more days, as they do now.
20. **A news change is a release; no separate rule for the news files** (23 Dec). One way in for every file, always checked. Cost if wrong: a withdrawn item can show for up to about 45 minutes in an open app, and for a moment in an app just opened. The way back is a news rule in the worker that uses the network copy without storing it.
21. **An open app looks for a new version every 15 minutes, only while it is on screen** (23 Dec). Cost: one conditional request for `sw.js` each time.

## For Merijn

Nothing blocks the build. Two things need you after it:

1. **The phone check in the release task** (Task 8): about five minutes on your own phone, with the steps written out. Nobody else can do it.
2. **The film cache and the rule on other origins.** The kept films come from R2, another origin, and sit in the cache `vantage-films`. The page puts them there, not the worker, and this design leaves it alone. Choose:
   - A. Leave it and read the rule as "the shell store holds own-origin files only" (advice: the films are public files, and keeping them is the feature).
   - B. Have a later task move kept films under the same hash check.
   - C. Stop keeping films offline.
