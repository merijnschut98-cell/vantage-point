# Performance waves: release and way back

For the integrator. The same steps serve waves 1 to 7. `N` is the wave, `X` the next free number (828 is live on 30 December, so wave 1 is 829 unless something ships first). All steps below were tried for wave 1 on 30 December, and the git steps for wave 2 as well.

Run the commands in a worktree that is on the deploy branch, `claude/improvisation-practice-game-voon91`. The release branch is `w1-final` for wave 1 and `perf-wN` for the others, or the branch of its final review. A push to the deploy branch goes live by itself when its checks are green. Only the integrator pushes.

## 1. Before: all must be yes

- Wave 1: it is 4 January 2027 or later.
- Wave 2 and up: the wave before it has been live for at least one day, and Merijn has opened the app once on it.
- The day is not before the `seedDue` of the wave in `src/content/courses/aliases.js` (wave 2: 5 January, wave 7: 10 January). Later is fine; the date then stays.
- Settings shows `vantage-point-v754` or higher on every device Merijn uses. Phone and laptop were checked on 23 December. A device added since is checked first.
- Content checks: before wave 3 the funnel plot, before wave 6 the Dutch bill 35.592, before wave 7 the page of the Autoriteit Persoonsgegevens on sick leave.
- The final review of the branch is done and its findings are closed.
- The browser suites named in `.github/workflows/pages.yml` and `smoke.yml` are green on the release branch.
- The deploy branch is merged into the release branch, without conflicts left.
- Sections 2 and 4 have been tried in a scratch worktree, without a push. Wave 1: done.

## 2. Release

```
B=w1-final; N=1; OLD=828; X=829
git pull --ff-only
git merge --no-ff "$B" -m "Release $X: Performance wave $N"
git rev-parse HEAD                      # write this down: it is M, the way back needs it
sed -i "s/VERSION = $OLD/VERSION = $X/" src/core/version.js
sed -i "s/vantage-point-v$OLD/vantage-point-v$X/" sw.js
git diff --stat                         # two files, one line each
git commit -am "Number $X"
```

`--no-ff` is needed: without a merge commit there is nothing to undo in one step. The number is a commit of its own, so that undoing the wave never puts an old number back.

Checks, all green before the push:

```
npm test
node src/content/courses/validate.js
node scripts/lintquestions.js --list
node scripts/shell.mjs --check
node scripts/csp.mjs --check
bash scripts/shellcheck.sh
git status --short                      # empty
```

Then `git push`.

## 3. After

1. The Pages run is green up to and including the deploy job. A red run means nothing went live: repair forward, with a new commit.
2. On the live site, Settings shows `vantage-point-vX`.
3. Look at Performance, the new module, one lesson, one review card, and the old module Performance management. The moved lessons are gone there and stand in the new module with their progress.
4. Write the number, the date and M in the v16 notes.
5. Only now tell Merijn, in one message with all steps: open the app, check the number in Settings, look at Performance and at the review cards. Say that there is no timer.

## 4. Way back

Always forward, with a new number. Never put old code back, and never go below 754: older versions throw Performance progress away.

```
N=1; M=<the merge commit from section 2>; OLD=829; X=830; F=tests/fixtures/alias-shipped.json
git revert --no-commit -m 1 $M
git checkout $M -- $F
sed -i "s/{ \"wave\": $N, /{ \"wave\": $N, \"withdrawn\": true, /" $F
git add $F                              # without this the mark lands in the wrong commit
git diff --cached $M -- $F              # one line: "withdrawn": true was added to wave N
git commit -m "Withdraw Performance wave $N"
git rev-parse HEAD                      # write this down: it is R, the second release needs it
```

Then the number (the two `sed` lines and the commit of section 2), the checks, the push and section 3. In step 3 the new module says "coming" and the lessons are back in the old module.

- Only the last wave that is live can be undone. To undo an earlier one, first undo the ones after it, last one first.
- A conflict means that a later release touched the same lines. Solve it, and have the result reviewed before the push.
- **Until the wave is live again, do not merge the deploy branch into later wave branches.** Git would take the withdrawn wave out of them too (tried: 23 conflicts in wave 2, and files of wave 1 deleted).

## 5. Second release

Do not merge the wave branch again: git thinks it is already in. Undo the undo:

```
R=<the commit from section 4>
git revert --no-edit $R
grep -c '"withdrawn": true, "module"' tests/fixtures/alias-shipped.json    # 0
```

Make this on a branch of its own, repair there what was wrong, and leave the block of the wave in `src/content/courses/aliases.js` exactly as it was. Have it reviewed, then follow section 2 with this branch. After that the deploy branch can be merged into the later waves again. If the block itself is wrong, stop: that needs a new block (design `2026-12-21-perf-id-migration-design.md`, 3.4 and 8.1).

## 6. What the learner notices

| Moment | Progress |
|---|---|
| Release | Moved lessons keep their progress, review days and XP. Two rewritten questions per language start again in wave 1. Practice test scores and the medal of the old module are kept, but no longer shown. |
| Way back | The old lessons return with the progress they had. A new lesson done in between is hidden, not lost. Its XP stays. A moved lesson that was first done in the new module looks undone in the old one, and gives its XP once more if it is done again. |
| Second release | Everything returns, together with what was done in between. |
