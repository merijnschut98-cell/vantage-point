# The phone's back gesture goes one step back in the app

Problem: the app has one history entry, so Android's back (and the browser's) leaves the app, also halfway a lesson.

## Design (all in `src/ui/backnav.js`; screens change nothing)
- **History entries = depth.** Every screen has a depth; the app keeps that many entries `{ vp: n }` on top of the first one. Same address, no data in it.
- **Back and the visible button are the same.** Back presses the cross or back button of the screen, so both end in the same place (Merijn, 23 Dec). A lesson opened from the start screen goes back there, one opened from its module goes to the module; from the card stack both go to the trail.
- **Entries are added only during a tap or key.** Chrome marks entries added without a user action as skippable and then skips them on back; after a press on back an older action no longer counts, and one unasked entry makes all entries of the page skippable (Chromium, `docs/history_manipulation_intervention.md` and `render_frame_host_impl.cc`, read 23 Dec). So nothing is pushed while handling back, at boot or from the network; a missing entry is added at the next tap. Going down in depth uses `history.go`, which needs no action.
- **Back = press what is on top.** In this order: native full screen; a modal (`aria-modal`): its `[data-back]`, else Escape; the full-screen figure: its close; the screen's back control: `[data-back]`, else the header cross (`.round-top .icon-btn`), else `.back-btn`. No control: progress and settings go to the start screen, everything else to home. Feedback has no cross: its "next" button carries `data-back`, so in a session of several rounds back saves the round and goes to the next one. The welcome goes one slide back. So leaving, saving and releasing the microphone are exactly what the button does.
- A MutationObserver on the page sees screen changes, sheets and the card stack; `app.go` needs no call.
- This replaces the one entry a lesson's drill round added (`drillround.js`).

## Depth
| Screen | Depth | Back goes to |
|---|---|---|
| start screen, friend's rating page, first welcome slide | 0 | out of the app |
| second and third welcome slide | 1, 2 | the slide before |
| subject home, progress, settings | 1 | start screen |
| tour, glossary, due, apply, weekly, real week, conversation, round, done | 2 | what the cross or button does |
| feedback | 2 | what its button does: the next round, or the summary, or home; the round is saved |
| module | 2 | subject home |
| "Wereld nu": list, item | 2, 3 | subject home; an item: the list |
| lesson (trail, or a lesson without a stack) | 3 | where it was opened from: the module, or the start screen or subject home |
| card stack, or the done card after it | 4 | the trail |
| badges, level check, practice test, final recording, situation, hard case | 3 | what the cross does |
| listening back: list, one recording | 3, 4 | home; a recording: the list |
| round or feedback of a lesson's drill | 5 | the lesson, on the drill card |
| a sheet, dialog or full-screen figure | +1 | closes it |

## It cannot trap
Nothing is pushed on a back press, so every press uses up one entry. At depth 0 the extra entries are taken away at once, so the next back leaves. Forward does nothing. Reload keeps the entries; they are trimmed at boot.

Android's edge swipe: the card stack needs no zone of its own at the side. Where the phone has gesture navigation, the system owns a strip of 30 dp by default (AOSP `config_backGestureInset`), takes the touch over once it is sideways, and the page gets a `touchcancel`, which turns no card. With the three buttons nothing competes, and a zone would only lose swipes.

## A new screen
- Add it to `DEPTH` in `src/ui/backnav.js`, deeper than the screen its cross goes to. `tests/backnav.test.js` fails until it is there.
- Give it a header cross (`.round-top .icon-btn`), a `.back-btn`, or `data-back` on the control.
- A step inside the screen that back undoes first: `data-step="1"` (or higher) on an element, and a control that goes one step back.
- A sheet on top needs `aria-modal="true"` and closes on Escape or has `[data-back]`.
- Only where no visible control exists: `data-back` on an element with `element.vpBack = fn` (the welcome).
