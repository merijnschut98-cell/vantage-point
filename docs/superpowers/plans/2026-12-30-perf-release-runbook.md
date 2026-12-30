# Performance waves: release and way back

For the integrator; the same for waves 1 to 7. Tried for waves 1 and 2 on 30 December by running the blocks below as they stand here.

Work in a worktree on the deploy branch, `claude/improvisation-practice-game-voon91`. A push there goes live by itself once its checks are green; only the integrator pushes. Release branch: `perf-wN`.

**Practice run**, before every wave: `git worktree add --detach ../trial claude/improvisation-practice-game-voon91`, run blocks A to E there, leave out the pull and every push, then `git worktree remove ../trial`.

Set these first, in one shell for all blocks (here wave 1, with 828 live):

```sh vars
B=perf-w1; N=1; OLD=828; X=829
F=tests/fixtures/alias-shipped.json
```

## 1. Before: all must be yes

- The day is not before the `seedDue` of the wave in `src/content/courses/aliases.js` (wave 1: 4 January, wave 2: 5 January, up to wave 7: 10 January). Later is fine; the date then stays.
- From wave 2: the wave before it is live for at least a day, and Merijn has opened the app once on it.
- Settings shows `vantage-point-v754` or higher on every device of Merijn. Phone and laptop were checked on 23 December; check a device added since.
- Content: before wave 3 the funnel plot, before wave 6 the Dutch bill 35.592, before wave 7 the page of the Autoriteit Persoonsgegevens on sick leave.
  - Wave 7, checked on 30 December 2026: the page itself (autoriteitpersoonsgegevens.nl) refused our reader (403), so it is not read. Read instead: the regulator's own policy rules "De zieke werknemer", [Staatscourant 2016, 21703](https://zoek.officielebekendmakingen.nl/stcrt-2016-21703.pdf), chapter 4. At a sick report the employer may not ask what the illness is or what caused it; health details the employee tells himself are in principle not written down or passed on. The lesson, the card and the bank say the same; nothing changed. These rules are from 2016, before the AVG. Still to do before the release: open the page once in a normal browser and see that it says the same.
  - Bill 35.592 (confidential adviser): looked up on 30 December 2026, still not law. The Tweede Kamer passed it on 23 May 2023. The Eerste Kamer is still in the written preparation: its committee waits for the sponsor's reply, no vote, no Staatsblad, no starting date ([dossier Eerste Kamer](https://www.eerstekamer.nl/wetsvoorstel/35592_initiatiefvoorstel_patijn)). Lessons, cards and bank name no legal duty and keep a road for a company without an adviser (HR), so nothing had to change. If the release is weeks later, open the dossier once more.
  - Funnel plot: done on 30 December, the lesson is right. Sources and recalculation: `docs/superpowers/content/drafts/perf.variation/compare.README.md`, "Content check of the funnel plot".
- The deploy branch is merged into the release branch, the final review is done, and the browser suites of `pages.yml` and `smoke.yml` are green on it.
- The practice run went well.

## 2. Release

`git pull --ff-only`, then A, B, C and `git push`.

```sh A: merge
git merge --no-ff "$B" -m "Release $X: Performance wave $N" && M=$(git rev-parse HEAD) && echo "M=$M"
# write M down: the way back needs it. No M shown: the merge failed, solve that first
```

```sh B: number
sed -i "s/VERSION = $OLD;/VERSION = $X;/" src/core/version.js
sed -i "s/vantage-point-v$OLD'/vantage-point-v$X'/" sw.js
git commit -m "Number $X" sw.js src/core/version.js     # must say: 2 files changed
```

```sh C: checks
npm test
node src/content/courses/validate.js
node scripts/lintquestions.js --list
node scripts/shell.mjs --check
node scripts/csp.mjs --check
bash scripts/shellcheck.sh
git status --short                       # empty
```

The number is a commit of its own, so that undoing the wave never brings an old number back.

## 3. After

1. The Pages run is green, the deploy job included. Red means nothing went live: repair with a new commit.
2. Settings on the live site shows the new number.
3. Look at Performance, the new module, one lesson, one review card, and Performance management: the moved lessons are gone there and stand in the new module with their progress. After wave 7 Performance management itself is gone.
4. Write number, date and M (or R) in the v16 notes.
5. Only then one message to Merijn with all steps: open the app, check the number, look at Performance and the review cards. Say that there is no timer.

## 4. Way back

Always a new number; never old code, never below 754 (older versions throw Performance progress away). Only the last live wave can be undone; for an earlier one, undo the later ones first, last one first.

Set `N` and `M`, and `OLD` and `X` to the next number. Then D, B, C, push and section 3 (the module says "coming", the lessons are back in the old module).

```sh D: withdraw
git revert --no-commit -m 1 "$M"
git checkout "$M" -- "$F"
sed -i "s/{ \"wave\": $N, /{ \"wave\": $N, \"withdrawn\": true, /" "$F"
git add "$F"                             # or the mark lands in the wrong commit
git diff --cached --stat "$M" -- "$F"    # must say: 1 insertion, 1 deletion
git commit -m "Withdraw Performance wave $N" && R=$(git rev-parse HEAD) && echo "R=$R"
# write R down: the second release needs it
```

- A conflict means that a later release touched the same lines: solve it and have it reviewed before the push.
- **Until the wave is live again, do not merge the deploy branch into later wave branches.** Git would take the withdrawn wave out of them (tried: 23 conflicts in wave 2, and files of wave 1 deleted).

## 5. Second release

Do not merge the wave branch again: git thinks it is already in. Undo the undo, on a new branch from the deploy branch:

```sh E: again
git revert --no-edit "$R"
grep -c "\"wave\": $N, \"withdrawn\"" "$F"   # must say: 0
```

Repair there what was wrong and have it reviewed. Leave the block of the wave in `aliases.js` as it was; if that block is wrong, stop: it needs a new one (design `2026-12-21-perf-id-migration-design.md`, 3.4 and 8.1). Then follow section 2 with this branch as `B`. After that the later waves can take in the deploy branch again.

## 6. What the learner notices

| Moment | Progress |
|---|---|
| Release | Moved lessons keep progress, review days and XP. Wave 1 starts two rewritten questions per language again. Test scores and the medal of the old module are kept, no longer shown. |
| Release of wave 3 | One question of the moved lesson has a new form and keeps its review day. The lesson says that it has 4 new questions. |
| Way back | The old lessons return with the progress they had. Lessons done in the new module are hidden, not lost; the XP stays. A moved lesson first done there looks undone in the old module and can give its XP once more. |
| Second release | Everything returns, with what was done in between. |
