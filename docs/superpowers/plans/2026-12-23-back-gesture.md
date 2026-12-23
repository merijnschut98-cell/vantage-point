# The phone's back gesture goes one step back in the app

Problem: the app has one history entry, so Android's back (and the browser's) leaves the app, also halfway a lesson.

## Design (all in `src/ui/backnav.js`; screens change nothing)
- **History entries = depth.** Every screen has a depth; the app keeps that many entries `{ vp: n }` on top of the first one. Same address, no data in it.
- **Entries are added only during a tap or key.** Chrome marks entries added without a user action as skippable and then skips them on back (Chromium, `docs/history_manipulation_intervention.md`, read 23 Dec). So nothing is pushed while handling back, at boot or from the network; a missing entry is added at the next tap. Going down in depth uses `history.go`, which needs no action.
- **Back = press what is on top.** In this order: native full screen; a modal (`aria-modal`): its `[data-back]`, else Escape; the full-screen figure: its close; the screen's back control: `[data-back]`, else the header cross (`.round-top .icon-btn`), else `.back-btn`. No control: progress and settings go to the start screen, everything else to home. So leaving, saving and releasing the microphone are exactly what the button does.
- A MutationObserver on the page sees screen changes, sheets and the card stack; `app.go` needs no call.
- This replaces the one entry a lesson's drill round added (`drillround.js`).

## Depth
| Screen | Depth | Back goes to |
|---|---|---|
| start screen, welcome, friend's rating page | 0 | out of the app |
| subject home, progress, settings | 1 | start screen |
| tour, glossary, due, apply, weekly, real week, conversation, round, feedback, done | 2 | what the cross or button does |
| module | 2 | subject home |
| lesson (trail, or a lesson without a stack) | 3 | the module (also when opened from home) |
| card stack, or the done card after it | 4 | the trail |
| badges, listening back, level check, practice test, situation | 3 | what the cross does |
| round or feedback of a lesson's drill | 5 | the lesson, on the drill card |
| a sheet, dialog or full-screen figure | +1 | closes it |

## It cannot trap
Nothing is pushed on a back press, so every press uses up one entry. At depth 0 the extra entries are taken away at once, so the next back leaves. Forward does nothing. Reload keeps the entries; they are trimmed at boot.

Android's edge swipe: the card stack ignores a touch that starts within 24 px of a screen edge, so it cannot also turn a card.

## A new screen
- Give it a header cross (`.round-top .icon-btn`), a `.back-btn`, or `data-back` on the control. If back must differ from the button's click, set `element.vpBack = fn`.
- A sheet on top needs `aria-modal="true"` and closes on Escape or has `[data-back]`.
- A screen opened from a screen of depth 2 or more must be deeper than it: add it to `DEPTH`.
