# Review: the version line on Settings (16c8d4061)

Verdict: release after small fixes.

## Findings

1. **Important. "Not ready" for good on a phone where offline use works.** `shellReady` only looks in `vantage-point-v<VERSION>`. When the install of a new release fails (the rulings note one that failed on a single 503; 913 files, 73 MB, all or nothing), the older worker stays, stores the new files under its old name, and after one more load the page runs the new code from the old cache. Reproduced in Chromium: install v777, release v778 with one SHELL file missing, reload: "Versie 778, Nog niet klaar voor offline gebruik" on every load, while a reload with the server stopped works. Repair: ask `caches.match` for the core files, across all caches, as the worker itself does. Same run with the diff: "Klaar voor offline gebruik", offline too. An empty cache of a failed install still gives "not ready".
2. **Minor. Jargon.** "(service worker)", "registratie mislukt", "opslag geweigerd" (also shown for any other storage error, such as a full or damaged store). Plainer texts in the diff.
3. **Minor. Test gap.** Removing `clearTimeout(slow)` kept all tests green, although a fast "ready" would then be overwritten by "not ready" after 2.5 s. Test added.

Noted, no change:
- A failed first install (no older worker) says "not ready yet" without a reason. That is true; the page does not get the reason.
- After a hard reload (no controller, active worker) one load says "not ready yet". The next normal load is right.
- The `.version-num { display: block; }` rule can be removed with no test failing; it has no visible effect because the next element is a grid.
- The "large" screenshots in `shots.mjs` do not enlarge anything: it sets the root font size, the app's sizes are in px. Rechecked here with the `--text-*` tokens at 150%.
- At 320 px, nl, 150% text, Settings scrolls sideways because of the theme buttons ("Donker"), not the version line. Not part of this change.

## Checks

- Layout (Chromium, 24 cases: 320, 384, 1280 px; nl, en; light, dark; 14 and 21 px text): line visible at the end of the page and not covered; page height the same before and after the fill; scroll position kept across a redraw.
- Version drift: bumping only `sw.js` or only `VERSION` fails the test. No script, workflow or e2e file bumps or reads the CACHE value (`scripts/shellcheck.sh` reads file names only), so nothing else needs the second place. `npm test` runs in `ci.yml` and `pages.yml`, so a drift does not deploy.
- Security: `textContent` only, error names pass the shape check, nothing stored or sent.
- Mutations: 17 tried on the guarded parts, 2 survived (findings 3 and the CSS note). Nothing useful is lost from `tests/perf-subject.test.js`; `tests/domsinks.test.js` still covers the HTML sinks.
- With the diff: `npm test` 2497 pass, 2 skipped, 0 fail (run before the last added assertion; `tests/versionline.test.js` rerun after it, 10 pass); validator passes; `git apply --check` on 16c8d4061 succeeds.

## Diff

```diff
diff --git a/src/core/version.js b/src/core/version.js
index 2adad09..3e32602 100644
--- a/src/core/version.js
+++ b/src/core/version.js
@@ -5,13 +5,10 @@ export const VERSION = 777;
 // Files without which the app cannot start offline. All are in the SHELL list of sw.js.
 export const CORE = ['./', 'index.html', 'styles.css', 'src/ui/home.js', 'src/core/version.js'];
 
-// Is the shell of this version stored? A failed install leaves an empty cache under the new name, so the name alone
-// says nothing. Adapt this when sw.js keeps its files elsewhere. keys() comes first: open() would create the cache.
+// Is the app stored? The worker answers from any cache (caches.match), so this looks the same way: after a failed
+// update the older worker keeps working offline from its own cache. An empty cache adds nothing; match() creates none.
 export async function shellReady(cachesApi) {
-  const name = `vantage-point-v${VERSION}`;
-  if (!(await cachesApi.keys()).includes(name)) return false;
-  const cache = await cachesApi.open(name);
-  const hits = await Promise.all(CORE.map((u) => cache.match(u, { ignoreSearch: true, ignoreVary: true })));
+  const hits = await Promise.all(CORE.map((u) => cachesApi.match(u, { ignoreSearch: true, ignoreVary: true })));
   return hits.every(Boolean);
 }
 
diff --git a/src/i18n.js b/src/i18n.js
index e88c56d..ccb70b5 100644
--- a/src/i18n.js
+++ b/src/i18n.js
@@ -607,9 +607,9 @@ const STRINGS = {
     offline_ready: 'Ready for offline use',
     offline_notReady: 'Not ready for offline use yet',
     offline_installing: 'Not ready for offline use yet: still installing',
-    offline_unsupported: 'No offline use: this browser does not support it (service worker)',
-    offline_storage: (e) => `No offline use: storage refused (${e})`,
-    offline_failed: (e) => `No offline use: registration failed (${e})`,
+    offline_unsupported: 'No offline use in this browser',
+    offline_storage: (e) => `No offline use: saving on this device failed (${e})`,
+    offline_failed: (e) => `Not ready for offline use: setting it up failed (${e})`,
     remindDenied: 'Notifications are blocked. Allow them in your browser settings to use reminders.',
     exportData: 'Export my data',
     resetData: 'Reset all progress',
@@ -1302,9 +1302,9 @@ const STRINGS = {
     offline_ready: 'Klaar voor offline gebruik',
     offline_notReady: 'Nog niet klaar voor offline gebruik',
     offline_installing: 'Nog niet klaar voor offline gebruik: bezig met installeren',
-    offline_unsupported: 'Niet offline te gebruiken: deze browser ondersteunt dat niet (service worker)',
-    offline_storage: (e) => `Niet offline te gebruiken: opslag geweigerd (${e})`,
-    offline_failed: (e) => `Niet offline te gebruiken: registratie mislukt (${e})`,
+    offline_unsupported: 'Offline gebruiken kan niet in deze browser',
+    offline_storage: (e) => `Offline gebruiken kan niet: opslaan op dit apparaat lukt niet (${e})`,
+    offline_failed: (e) => `Nog niet klaar voor offline gebruik: instellen is mislukt (${e})`,
     remindDenied: 'Meldingen zijn geblokkeerd. Sta ze toe in je browserinstellingen om herinneringen te gebruiken.',
     exportData: 'Exporteer mijn data',
     resetData: 'Alle voortgang wissen',
diff --git a/tests/versionline.test.js b/tests/versionline.test.js
index 186d492..8546107 100644
--- a/tests/versionline.test.js
+++ b/tests/versionline.test.js
@@ -12,10 +12,11 @@ const src = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'u
 
 const NAME = `vantage-point-v${VERSION}`;
 const boom = (name) => Object.assign(new Error('secret@example.com'), { name });
-const cachesWith = (names, held = CORE) => ({
-  keys: async () => names,
-  open: async (n) => ({ match: async (u) => (n === NAME && held.includes(u) ? {} : undefined) }),
-});
+// caches as the worker sees them: match() looks through every cache; `stored` maps a cache name to its files.
+const cachesWith = (names, held = CORE) => {
+  const stored = new Map(names.map((n) => [n, held]));
+  return { match: async (u) => ([...stored.values()].some((files) => files.includes(u)) ? {} : undefined) };
+};
 const nav = (controller, reg) => ({ serviceWorker: { controller, getRegistration: async () => reg } });
 
 test('the constant in the source is the number of CACHE in sw.js', () => {
@@ -26,14 +27,12 @@ test('the core files of the ready check are in the SHELL list', () => {
   for (const p of CORE) assert.ok(src('sw.js').includes(`'${p}'`), p);
 });
 
-test('ready means the cache of this version holds the core files', async () => {
+test('ready means the stored files hold the core of the app, under any cache name', async () => {
   assert.equal(await shellReady(cachesWith([NAME])), true);
+  assert.equal(await shellReady(cachesWith(['vantage-point-v1'])), true, 'after a failed update the old cache serves the app');
   assert.equal(await shellReady(cachesWith([NAME], [])), false, 'an empty cache left by a failed install');
   assert.equal(await shellReady(cachesWith([NAME], CORE.slice(1))), false);
-  let opened = 0;
-  assert.equal(await shellReady({ keys: async () => ['vantage-point-v1'], open: async () => { opened++; } }), false);
-  assert.equal(opened, 0, 'looking may not create the cache');
-  await assert.rejects(shellReady({ keys: async () => { throw boom('SecurityError'); } }));
+  await assert.rejects(shellReady({ match: async () => { throw boom('SecurityError'); } }));
 });
 
 test('only a plain error name of at most 40 letters passes', () => {
@@ -50,7 +49,7 @@ test('offline state: ready, not ready, installing and the refusals', async () =>
   assert.deepEqual(await state({ nav: nav(null, { installing: {} }) }), { id: 'installing' });
   assert.deepEqual(await state({ cachesApi: cachesWith([]), nav: nav({}, { waiting: {} }) }), { id: 'installing' });
   assert.deepEqual(await state({ nav: {} }), { id: 'unsupported' });
-  assert.deepEqual(await state({ cachesApi: { keys: async () => { throw boom('SecurityError'); } } }), { id: 'storage', name: 'SecurityError' });
+  assert.deepEqual(await state({ cachesApi: { match: async () => { throw boom('SecurityError'); } } }), { id: 'storage', name: 'SecurityError' });
   assert.deepEqual(await state({ cachesApi: undefined }), { id: 'storage', name: 'NotSupportedError' });
   assert.deepEqual(await state({ nav: nav(null), swError: 'SecurityError' }), { id: 'failed', name: 'SecurityError' });
   assert.deepEqual(await state({ nav: nav(null), swError: 'http://x' }), { id: 'failed', name: 'Error' });
@@ -116,15 +115,21 @@ test('a caches call that never answers: not ready after a short time, the true a
   mock.timers.enable({ apis: ['setTimeout'] });
   try {
     let answer;
-    const slow = { ...cachesWith([NAME]), keys: () => new Promise((r) => { answer = r; }) };
+    const gate = new Promise((r) => { answer = r; });
+    const slow = { match: () => gate };
     await draw('en', nav({}), slow, {}, async (line, now) => {
       await tick();
       assert.equal(now(), '\u00a0');
       mock.timers.tick(3000);
       assert.equal(now(), STRINGS.en.offline_notReady);
-      answer([NAME]);
+      answer({});
       await tick();
       assert.equal(now(), STRINGS.en.offline_ready);
     });
+    await draw('en', nav({}), cachesWith([NAME]), {}, async (line, now) => {
+      await tick();
+      mock.timers.tick(3000);
+      assert.equal(now(), STRINGS.en.offline_ready, 'the short-time text never overwrites an answer');
+    });
   } finally { mock.timers.reset(); }
 });
```
