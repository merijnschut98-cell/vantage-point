# Subject page (four cards) and module page (contents)

Merijn's choices, 24 December: subject page D in `docs/superpowers/specs/subject-screen/subject-screen.html`, module page D in `docs/superpowers/specs/module-screen/module-screen.html`. Open both in a browser first: they are the design. The rule behind them, in his words: "Now the big screen is cards, then content."

## Global constraints
- Storage, sync and ids do not change. Everything is read from the state through the functions that exist (`pathModel`, `levelsDone`, `isDone`, `courseTodayPick`, `mapNextModule`, `dueNow`, `testStatus`, `checkOpen`, `caseBlock`, `nowCard`).
- Text through `textContent` or `h()`, no stored string in markup. Dutch and English in `src/i18n.js`. No new filled button: a tap on the card or row opens it, small quiet text for the rest, tap area 44 px.
- 360 px wide, 412 px, laptop 1280 px; light and dark; text at 130 percent; keyboard and screen reader (a closed chapter and the hidden side of a card are inert; focus follows a turn and comes back); reduced motion without the turn.
- Back (phone gesture) closes an open card first, then leaves the page: `DEPTH` and the pattern in `src/ui/backnav.js`.
- Tests first, small commits, no CACHE or VERSION bump, no push. New files in SHELL.

## Module page
1. Head: back, title (Dutch with the English name small under it), "5 of 16".
2. Next lesson: one large card with the lesson's painting (without one: the subject's), "Next lesson" (or "Go on, card 3 of 5"), lesson title, topic and level, number of cards. The whole card opens the lesson. Module finished: the card says so and offers what is open (level test, review).
3. Topics as numbered chapters with four small bars; the chapter of the next lesson is open, one open at a time. A row per lesson: mark, lesson title, level name; finished, next, started (2/5), later. All four lessons are shown by title, also the ones that are not open yet; a tap on one of those says in one line which lesson comes first. No dashed ring, no "+2 levels", no info icon: the text "what changes at this level" goes behind a small quiet "What you learn here" in the open chapter.
4. A lesson that grew gets a small dot with the text "2 new questions" in its own row, not a line above the topic.
5. Under the chapters, quiet: "I know this already: <level>", topic and level tests, final recording (Speaking), medal, hard cases, the introduction (film or text) as one row "About this module" at the top of the chapters until it is seen, below them after.
6. Laptop: next lesson left (sticky), chapters right.

## Subject page
1. Head: subject title and "41 of 320"; streak and XP stay where the header has them now.
2. Next lesson as a low strip with a small painting. The reasons `courseTodayPick` can give (review, plan, test, lesson, done) all have a line.
3. The themes (zones of the map) as painted cards, two in a row, each with title, bar and count. A tap turns the card; the back fills the place of the grid and lists the modules with a bar each, the module of the next lesson bold; "Turn back" small below. A module still to come is muted and says so. An odd number of themes: the last card spans both columns, lower.
4. A subject with one theme (Speaking): its modules are the cards, and a tap opens the module.
5. Under it, quiet: reviews waiting (with skip today), glossary, hard cases; World knowledge keeps "Wereld nu" above the cards.
6. The drawn map, the mountain panel and the module list leave this page. Do not delete the map files or films that use them; remove only what nothing uses any more, in its own commit, after a search.
7. Laptop: strip on top, cards in one row (four) or three plus two.

## Pictures
A picture per theme in one table (`src/content/courses/themepictures.js`): existing paintings first; every theme without a good one gets a prompt in `docs/superpowers/content/briefs/theme-paintings.md` for Merijn, in the style block of the look-and-feel design. Never wait for a painting. Pictures load lazily and are not precached beyond what is today.

## Order
Module page first (own branch, review, release), then the subject page.
