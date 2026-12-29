# Review: modulepreload for the first screen (branch app-size)

Reviewed 23 Dec 2026: `37e73d978` and `45c2f581e` against merge base `86cfbcee6`.

## Verdict

**Safe to merge; the speed gain is not confirmed.** No case was found where the preloads break a start that works today, and in two cases the app starts where it now stays blank. My own first-visit runs, on a busy machine, do not show the 0.4 s: the median gain was 0.1 s and 4 of 12 pairs went the other way. Merge it for the sturdier start or leave it; do not merge it on the promise of 0.4 s.

## The open lead: Chrome's `ModuleMapDoNotCacheFailedFetch`

Settled in Chromium 159, with the flag on (its default there) and off (older Chrome). One failed request (503, connection reset, cut halfway) for one module or for five at once; service worker blocked.

| | Before | After |
|---|---|---|
| Flag on, a module fails once | blank until a reload | **starts**: the import asks again (2 requests) |
| Flag off, a module fails once | blank until a reload | blank until a reload |
| `src/app.js` itself fails (either) | blank until a reload | the same |
| A module answers 3 s late (either) | starts | starts |
| A module never answers (either) | does not start | the same |

With the flag off a failed preload does poison the import, but that import was the same single request before the change, and it failed the page then too. With five files failing once, the present version was still blank after one reload; the branch started after one.

I did not find which Chrome version turned the flag on, so which column the phone is in is unknown. Neither is worse than today.

The app has no recovery of its own for a failed start today. The one on `security-hold` (`src/core/swrescue.js`) waits for the load event plus 2 s and looks for a newer version. It has its own script tag, and the static imports on that branch match this list exactly. Read, not run together.

## Findings

No critical or important findings.

### Minor

1. **The test misses imports in another layout.** `tests/firstload.test.js:23`. Double quotes, `import{a}`, no spaces around `from`, a second import on a line, an import after a block comment, or a `;` in a comment inside the braces: all pass the test with the preload missing. The app still works; that file just loads later. No such import is in the repo now. Fixed below.
2. **The test misses a preload that is not in force.** `tests/firstload.test.js:32`. A line commented out in `index.html` counts as present, and an extra line with another attribute order is not seen. Fixed below.
3. **The 0.39 and 0.42 s in the plan were not reproduced.** `docs/superpowers/plans/2026-12-23-app-size.md`, "Visits" and idea 1. Two series of 5 on one machine; see the measurements here. Say so in that table.

### For the integrator

- The list is checked, not generated: `npm test` runs in CI and before the deploy, fails on a new, renamed or removed import, and prints the lines to paste.
- The current development branch (v791) merges cleanly and needs no change. `known-level` (`core/known.js`, `core/levelcheck.js`, `ui/levelcheck.js`) and `sw-words` (`core/lessondrill.js`, `ui/drillround.js`) add static imports. Whichever lands second fails the test until the lines are pasted.

## Scenarios

| Case | Before | After |
|---|---|---|
| First visit: modules asked for twice | 0 | 0 |
| Offline with a full cache, twice | starts | starts |
| Offline, one imported module missing from the cache | blank | blank |
| Back online with that cache, then offline again | starts | starts |
| New index in the old cache, naming a file that is not there, old `app.js`, offline | not reached | starts (the failed preload does no harm) |
| Update cut short: new `app.js` in the old cache, then offline | **blank**, its new import was never stored | **starts**, the preload had stored it |
| All connections dropped at 9 moments from 0.2 to 5 s, for 0.4 or 1.5 s | blank 18 of 18, reload helps | the same |

Drops with the flag off (0.4 s only): blank 9 of 9 on both sides. The update cases used today's worker with a changed version from a local server, not the real v789 files.

Mixed versions: today's worker answers each file from its cache and refreshes it apart, so mixes exist already. A preload adds no mix, because it asks for the same address the import asks for. It does fetch new files earlier, which is why the cut-short update recovers.

Content policy: `script-src 'self'` covers the preloads, and `csp.mjs --check` says the hashes are right on the merged copy. The app starts under the policy with the preloads in force; I did not read the browser console for messages (`e2e/csp.mjs` does).

## Measurements

First visit, 12 runs each, alternating, processor slowed 4x, 1.6 Mbit/s and 150 ms, local HTTP/2 server with gzip. Load on the machine was about 15 on 4 cores.

| | Median start | Lowest | Highest |
|---|---:|---:|---:|
| Before | 8.89 s | 8.49 s | 9.88 s |
| After | 8.69 s | 8.31 s | 9.22 s |

Median of the paired differences: 0.11 s in favour of the branch, faster in 8 of 12. That is within the noise. The starts are also twice as slow as in the builder's runs (4.4 s), so the two sets do not compare directly. This neither proves nor disproves the 0.4 s.

**Not measured: the return visit.** The series was stopped to free the browser slot. The builder claims no gain there either. Whether 140 cache lookups at once are slower on a phone is open.

## Is it worth it?

The risk found is close to nil and the upkeep is pasting lines when an import changes. The proven benefit is a sturdier start, not speed. To claim the speed, repeat `cold` and return visits on a quiet machine.

## Tests

With the fix, 18 of 19 rule breaks fail the test. The one left is an existing import put inside a block comment: one file too many is preloaded, which is harmless. A new import inside a block comment fails the test without need.

On a copy of the development branch (v791) with this branch and the fix merged: `npm test` 2842 pass, 0 fail, 2 skipped; `validate.js` passes.

Not run: `e2e/smoke.mjs`, `e2e/csp.mjs`, WebKit, a real phone, the live site.

## Fix

```diff
diff --git a/tests/firstload.test.js b/tests/firstload.test.js
index 2358a5ab9..f32fb5f14 100644
--- a/tests/firstload.test.js
+++ b/tests/firstload.test.js
@@ -12,7 +12,8 @@ import { gzipSync } from 'node:zlib';
 const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url));
 const ENTRY = 'src/app.js';
 
-// Every file reached from the entry by `import ... from` and `export ... from` (not import()).
+// Every file reached from the entry by a static import or export, in any layout or quotes (not import()).
+// Lines that are only a // comment do not count; an import inside a block comment does.
 function staticGraph() {
   const seen = new Set();
   const todo = [ENTRY];
@@ -20,21 +21,22 @@ function staticGraph() {
     const file = todo.pop();
     if (seen.has(file)) continue;
     seen.add(file);
-    for (const m of String(read(file)).matchAll(/^\s*(?:import|export)\s[^;]*?from\s*'([^']+)'|^\s*import\s*'([^']+)'/gm)) {
-      const spec = m[1] || m[2];
-      if (spec.startsWith('.')) todo.push(posix.join(posix.dirname(file), spec));
+    const source = String(read(file)).replace(/^\s*\/\/.*$/gm, '');
+    for (const [, , spec] of source.matchAll(/\b(?:from|import)\s*(['"])(\.[^'"]+\.js)\1/g)) {
+      todo.push(posix.join(posix.dirname(file), spec));
     }
   }
   return [...seen].sort();
 }
 
-const html = String(read('index.html'));
+const html = String(read('index.html')).replace(/<!--[\s\S]*?-->/g, '');
 const preloaded = [...html.matchAll(/<link rel="modulepreload" href="([^"]+)">/g)].map((m) => m[1]);
 
 test('index.html preloads exactly the modules the first screen imports', () => {
   const want = staticGraph().filter((f) => f !== ENTRY);
   const lines = want.map((f) => `  <link rel="modulepreload" href="${f}">`).join('\n');
   assert.deepEqual([...preloaded].sort(), want, `the modulepreload lines in index.html should be:\n${lines}\n`);
+  assert.equal(html.match(/modulepreload/g).length, preloaded.length, 'every modulepreload line has the one form this test reads');
 });
 
 test('every preloaded module is in the service-worker SHELL', () => {
```
