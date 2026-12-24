# Vantage Point: rules for every session

## Subagents: always pass a model

Every `Agent` call carries an explicit `model` (`haiku`, `sonnet`, `opus` or `fable`). Without it the subagent inherits the session model, which silently makes every task as expensive as the session. Evidence and sources: `docs/superpowers/plans/2026-11-14-model-routing.md`.

| Role | Model |
|---|---|
| Fetch, search, read, summarise, triage (read-only) | `haiku` |
| Mechanical single-file change with full text in the brief and a check that must pass | `haiku` |
| Build a film, build an app feature, content with a brief | `sonnet` |
| Render batch (render, guard, manifest and SHELL merges) | `sonnet` |
| Review of a film, a content piece or a feature | `sonnet` |
| Review that touches the film kit, shared code, sync or storage; the first film of a new pattern; security or data loss | `opus` |
| Tough planning: hard designs, data migrations, plans others execute | `fable` |
| Design, architecture, plans, builder check, kit changes others depend on | `opus` |
| Final review of a whole branch | `opus` |
| A stuck round (third time the same item is sent back) | one tier above the model that got stuck |

- Pick by what happens when the agent is wrong, then by size and risk. Haiku never writes without a check that must pass.
- Fable is used for tough planning: hard designs, plans others execute, and the review of such a design (Merijn, 21 Dec: "I'd rather have a good planning which we can execute on with cheaper models, than having to fix things due to bad planning"). Otherwise Fable is not used for subagents unless Merijn asks.
- Resuming with SendMessage has no model parameter; if the model matters, start a fresh agent with `model`.
- Until Friday 25 December 20:00 Amsterdam time: keep 5 agents at work at all times, never fewer than 3 (Merijn, 23 Dec). When one finishes, start the next thing from the plan that can run alongside the others. Fable plans ahead and comes up with ideas to improve or add modules that are relevant to Merijn; those need his approval before anything is built. Other agents make films and the like. After that moment the line below holds again.
- From 23 December 19:55 to Friday 25 December 20:00 Amsterdam time: as many agents as the session and weekly limits carry, about 10 (Merijn, 23 Dec: "Calculate how many agents you can put to work to try to maximise the output we can get, then use those"; measured: 5 agents use about 13 percent of a session per hour). Browser suites still run one at a time, so the extra places go to writing, reviewing and designing. After that moment the line below holds again.
- From 24 December 08:57 Amsterdam time: at most 6 agents at once (Merijn, 24 Dec: "Make it 6"); the two lines above no longer count.
- Agents at once: at most 5 (Merijn, 22 Dec evening: "Bouw het af naar 5 agents ipv 7"). Before that: on the Max plan 3 to 4 agents at once (Merijn, 11 Dec, after six hit the 5-hour limit; earlier "several", 10 Dec), as long as they touch different files; on the Pro plan one at a time (Merijn, 4 Dec: the usage limit ran out too fast with three). Each agent works in its own worktree. When an agent stops on the limit, resume it with SendMessage instead of starting a fresh one, so it does not re-read everything.
- Safety net: `.claude/settings.json` sets `CLAUDE_CODE_SUBAGENT_MODEL=sonnet`, so a forgotten model falls back to Sonnet. It does not replace passing `model`.
- Model versions (Merijn, 22 Dec): `opus` means Opus 5.6 and `sonnet` means Sonnet 5.6, the new standards for subagents. The Agent tool takes only the family names, which resolve to the newest version; check a builder's commit trailer if in doubt.
- When an agent finishes, add one line to `docs/superpowers/plans/model-ledger.md` (date, task, model, tool uses, duration, tokens, outcome).

## Standing rules for this repo

- Work on branch `claude/improvisation-practice-game-voon91`; draft PR #1 is never merged.
- Test first. Every film or content piece gets a review agent before merge; render a film right after its review.
- Bump `CACHE` in `sw.js` once per push (and `VERSION` in `src/core/version.js` with it); every new page, VTT and poster is in the `SHELL` list (`tests/swshell.test.js`).
- Before every push: `npm test`, `node src/content/courses/validate.js`, `bash scripts/shellcheck.sh` (it checks HEAD, so commit first).
- No model names in commit message bodies.
- Never ask for or show secrets.
- Content: every topic has four levels (Basis, Werkkennis, Gevorderd, Expert) and each level teaches something the lower one does not. A new module's proposal lists what each level teaches per topic before anything is written. Definitions: design addendum 3 in `docs/superpowers/specs/2026-11-13-v17-big-picture-design.md`.
- Practice tests (Merijn, 6 Dec): no lesson question (recall, pre, term) ever appears in a practice test. A bank item may be a lesson question with every number changed (`variant:`), at most 20 percent; a new question is preferred. A module without a bank has no test. The validator enforces this; every new module gets a bank and a review.
- Calculations (Merijn, 7 Dec): Merijn is not an engineer but works among engineers. Engineering content teaches how things work and how to spar on problems, not how to calculate them: at most 2 basic one-step calculation items per Engineering bank, no advanced calculations in lessons. Projects keeps simple project-lead calculations.
- Open questions (Merijn, 8 Dec): most learners use a phone, so questions that need typed text are rare. Prefer tap answers (multiple choice, best, all, order, match); a gap takes one short word or number at most.
- Playful touches (Merijn, 23 Dec: "You can use \"fun\" or \"playful\" questions AND comments in lessons more throughout all modules. No rush, but sprinkle it in every now and then"): add them in all modules, a few at a time, when fewer than the allowed number of agents are at work. They stay true, teach something, and follow the question standard; each batch gets a review.
- Model cards (Merijn, 23 Dec: "When relevant, but I'd prefer to have more of them than too little"): a model, framework or format that a lesson introduces gets its known picture, redrawn in our own style with author and year, or one of our own where none exists, on a separate card that turns around on a tap. Leave it out only when a picture adds nothing to understanding; when in doubt, make the card. Design: `docs/superpowers/specs/2026-12-23-model-cards-design.md`.
- Cards (Merijn, 23 Dec: "Het kaarten idee (er op klikken om om te draaien, swipen om naar de volgende kaart te gaan) is wat we graag willen." and "Het is niet dat de knoppen helemaal weg moeten, maar wel minimaal zichtbaar moeten zijn. [...] kleiner, en zonder groot blok. Zodat mensen focussen op het swipen en tikken/klikken."): a tap turns a card that has a back, a swipe goes to the next or previous one. The buttons for the same things stay, small and quiet: muted text or a small arrow, no filled block, no box, tap area 44 px. A filled button only for what a tap or swipe cannot do.
- Everything in cards (Merijn, 24 Dec: "De hele app moeten alle microlessen en vragen / antwoorden altijd in kaarten staan. Dat is ons thema. Kaarten die of kunnen omdraaien (tikken, of na het antwoord te geven, met animatie!), of door te vegen naar de volgende."): every micro lesson, question and answer, on every screen, is a card that turns (on a tap, or after the answer, with the animation) or that a swipe takes to the next. No new screen with questions as a list or form.
- Best-answer questions (Merijn, 24 Dec: "Question with multiple defensible answers, but one that is the best, are also good. Especially in harder modules. [...] The explanation should be very clear WHY it's the best one though"): use them, mostly at Gevorderd and Expert. The runner-up must be truly defensible (never unsafe), and the feedback says in plain words why the best one beats it and when the runner-up would be right.
- Practice tests show the answers only at the end (Merijn, 24 Dec).
- Clear questions (Merijn, 24 Dec: "Als ik heeeeeeel goed lees begrijp ik misschien wat er bedoeld is, maar het is zo vaag dat je er amper van leert."): every question stands on its own and is understood in one reading by someone who has not just seen the lesson: who, where, what is the problem, and one thing asked in whole sentences. The standard is in the writing checklist, the method (cold reading by someone who does not know the questions) in `docs/superpowers/content/briefs/clear-questions.md`; every new or changed question gets that reading before merge.
- Films (Merijn, 6 Dec): a film only where motion or a spatial picture makes it much clearer; otherwise text, with a picture where a static structure helps (`docs/superpowers/plans/2026-12-06-film-triage.md`).
- Paintings (Merijn, 13 Dec): the app's pictures are gouache paintings that Merijn generates. When a picture is needed, including a new pose of Ken the wolf, write the full prompt and ask him, one at a time or a few stacked; he uploads the result. Never block a push on a missing picture. He works from `docs/superpowers/content/briefs/gemini-image-kit.md` on GitHub: after every batch, take the finished ones off that list (to `gemini-image-kit-done.md`) and push it at once as a docs-only commit with `[skip ci]` (Merijn, 24 Dec: "Keep updating the list we just discussed when I give you new pictures."). Style block and rules: "Paintings on request" in `docs/superpowers/specs/2026-12-13-look-and-feel-design.md`.
- Micro lessons (Merijn, 6 Dec): once the design is live, every new or reworked lesson is split into 3 to 8 micro lessons, with XP per micro lesson and progress kept.
- Unpushed work is lost when the cloud machine is replaced (it happened on 22 Dec). Push approved drafts and documents right after their review; `docs/`, `films/` and `films-3d/` are not published to the site. Security code that waits for a phone check goes to `claude/security-hold`, never to the development branch. Writers and reviewers read `docs/superpowers/content/writing-checklist.md`.
- Releases he has to check on his phone (Merijn, 24 Dec: "next time do that update first, then tell me what I need to do, because now I've been waiting for 40 minutes, thinking I'd have to do something shortly with a timer on it."): finish everything first (checks, push, live, the ten minutes), send one message only when he can act, with all steps in it, and say that there is no timer.
- Decisions for Merijn are asked as multiple choice. When the permission check refuses an agent's commit and its checks are green, the integrator commits it (Merijn, 4 Dec); the integrator always pushes, after the checks.
- Security (Merijn, 21 Dec): the app is live, so every design and plan treats security as a first-class concern: auth, Supabase RLS (unchanged or tighter, additive migrations), no new data exposure through sync, stored data treated as untrusted (no innerHTML from stored strings), the service worker caches no user data, no secrets in the client.
- The live plan and its queue: `docs/superpowers/plans/2026-11-18-v18-merijn-improvements.md`.
- Film length (Merijn, 14 Nov): a video is as long as its content needs. A minute, or even half a minute, is enough when that says it; do not pad a film to reach a length. Every film brief gives the length as "what the content needs", not a target to fill.
- Film files (Merijn, 14 Dec): the MP4s live in the Cloudflare R2 bucket `vantage-films`, no longer in Supabase storage. Merijn uploads new ones with wrangler (`docs/cloudflare-r2-films.md`, "Later: new films"); Claude has no R2 key.
- Film rules and the integrator notes: `docs/superpowers/plans/2026-11-11-v16-notes.md`. Background plan: `docs/superpowers/plans/2026-11-13-v17-big-picture.md`.
