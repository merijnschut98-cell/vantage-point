# Review: the back gesture

Reviewed 23 and 24 December 2026, on branch `back-gesture` after merging v797. Design: `docs/superpowers/plans/2026-12-23-back-gesture.md` (updated with this review).

**Verdict: can go live.** A short look on the phone afterwards is enough; nothing here can lose work or lock the app.

## Findings

| # | Weight | Finding | What was done |
|---|---|---|---|
| 1 | high | Feedback inside a session of several rounds: back saved the round but went home, so the session ended without a word. The "too short" version of that screen had no control for back at all and did the same. | Back presses the screen's own button: the next round, the summary, home, or the lesson. The round is saved once. |
| 2 | high | "Wereld nu" was new: back on an item skipped the list and went to the subject home. | Its back button is marked; an item is one step deeper than the list. |
| 3 | medium | Back and the cross differed on a lesson opened from the start screen (back: module, cross: start screen). | One control. From the start screen back to the start screen, from the module to the module. |
| 4 | medium | 24 px at both sides of the card stack turned no card. With the three-button navigation every swipe that starts there was lost, for nothing in return. | Zone removed, see "The side of the card stack". |
| 5 | medium | A screen left out of the list silently got depth 2. The final recording opens from a module (2), so its first back left nothing in reserve and a later one left the app too early. One recording in "listening back" had the depth of its list. | Every screen is in the list; tests fail for one that is not. |
| 6 | medium | Welcome: back left the app from every slide. | One slide back; from the first slide out of the app. |
| 7 | low | A number in a history entry with nothing below it (stored or made up) left the app asking for the same jump again and again; a very late jump was taken for a press on back. | Numbers outside 1 to 20 count as none; after a second without a landing the count is put right. |
| 8 | low | The browser check of the practice test used a test id that does not exist: it tested the home screen. | Right id, and a check that the test is open. |

## The questions of the brief

1. **Trapped or thrown out.** Nothing is added on a back press, so every press uses up an entry; a press always gets closer to leaving. Two quick presses count as two. During saving the cross of a round is off, so back does nothing and the result still comes. After a reload the entries are trimmed. After an update reload the same. Forward is taken back. A link, or a resumed lesson, has no entry until the first tap: back before any tap leaves, as Chrome would do anyway. Each tab has its own history. A sheet that sync opens gets its entry at the next tap; on the start screen back would leave the app while that question is open, nothing is answered then and it comes back.
   Known limit: several presses on back without one tap in between can leave the app one screen earlier than the table says, when a screen needed more depth than was left (for example feedback, next round, home).
   *Chrome's rule*, read again in the source: an entry added without a user action makes all entries of that page skippable; an action makes them all count again; after a press on back an older action no longer counts for adding. Our own `history.go()` does not reset it. So "added at the next tap" is right, and adding any earlier would be harmful.
2. **Lost or counted twice.** Back is a press on the visible button, so it runs the same code: rounds, conversation, lesson drill, practice test, level check, final recording, weekly choice, plan. A round is applied once (`commit()`). What the cross throws away (a half practice test, a running recording), back throws away too.
4. **History state** holds one small number, nothing personal, and is checked when read.
5. **One place.** The list `DEPTH`, plus a control on the screen. The tests also check that every screen has a control and that every sheet can be seen by back. The hard cases screen of branch `cases-ui` is already in the list (depth 3) and has a cross; its stack leaves as its cross does.
6. **Known lessons and the tour button.** Read, no problem: a known lesson shows its stops as done with the label "known", it stays open for doing it with XP, and the tour button goes once a level check has been tried.

## The side of the card stack

Android's gesture navigation owns 30 dp by default at each side (AOSP `config_backGestureInset`, `NavigationBarModeGesturalOverlay`), wider than 24 px. Once a touch there is clearly sideways the system takes it over (`EdgeBackGestureHandler`, `pilferPointers`) and the page gets a `touchcancel`, which puts the card back. So with gesture navigation the zone did nothing, and with the three buttons it only cost swipes: the cards themselves start at 8 px. A swipe from the right side is always "back" with gesture navigation; the app cannot change that.

## Checks

- `npm test`, `validate.js` and `shellcheck.sh`: green.
- `e2e/back.mjs`: green, 29 seconds; now also a session of rounds, the welcome, a lesson from the start screen (back and cross side by side) and swipes at the side. It runs in `smoke.yml`, beside the smoke test, which shows a failure without holding the deploy until the check has proved steady.
- `e2e/micro.mjs`: green. `e2e/smoke.mjs` (app set): green, 113 steps.
- The real back button of a desktop Chrome (its toolbar, clicked by the system's mouse, not Playwright's `goBack`, which does not apply the skip rule): four entries from one tap were walked back one by one, then the app was left. As a control, an entry added without an action was skipped together with the whole app, so the rule was on.

## Not checked

- A real phone: the Samsung gesture, its sensitivity setting, and Samsung Internet.
- iPhone: Safari's edge swipe and the installed app. Safari has its own rule for entries without an action; we only add during a tap, which should satisfy it.
- An update reload with a real service worker: read in the code, the browser checks block the service worker.

## Sources (read 23 December 2026)

- https://chromium.googlesource.com/chromium/src/+/main/docs/history_manipulation_intervention.md
- https://chromium.googlesource.com/chromium/src/+/main/content/browser/renderer_host/render_frame_host_impl.cc and `navigation_controller_impl.cc`
- https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/packages/overlays/NavigationBarModeGesturalOverlay/res/values/config.xml
- https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/packages/SystemUI/src/com/android/systemui/navigationbar/gestural/EdgeBackGestureHandler.java
