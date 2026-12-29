# speak.words: what writers and builders share

Merijn approved the level proposal (`speaking-modules-proposal.md`, sections 3.1, 5 and 6) on 23 Dec 2026 with these answers.

1. Order of the modules: Wat je zegt, Structuren, Onder druk, Gesprek en luisteren.
2. Where Projects already explains something: one short reminder with a link to that lesson, then practise saying it.
3. **About one in ten example situations is about his team as captain** (he chose less than the proposal's one in four). In `speak.words` that is the lesson `speak.words.rank`, which is about it, and at most one other situation in the whole module (the lesson `speak.words.ask` may keep it). Every other team situation in section 3.1 becomes a work situation: `feedback` gets a colleague at work, and drills use a prompt from work.
4. Four extra frames for the `frame` drill, with Structuren.
5. Gold needs the practice test plus one spoken recording he judges himself; built with this module, medals already earned stay.

## Files

Drafts: `docs/superpowers/content/drafts/speak.words/<topic>.nl.js` and `<topic>.en.js`, topics `short`, `assert`, `hedges`, `disagree`, each `export default { lessons: [four lessons] }` in the form of `src/content/courses/speak/voice.nl.js`. A `<topic>.README.md` holds the sources opened, what stays unsure, and the choices made. The integrator wires them into the app.

## A part that starts a drill

```js
{ id, title, teach: ['…'], drill: { id: 'real', promptId: '<pool>:<item id>' }, ask: ['r1'] }
```

The part opens a normal round of that drill with that prompt and comes back to the lesson. It is done after the round, or after "I said it out loud". `promptId` is a real one that `challengePrompt` in `src/core/share.js` rebuilds in both languages. The app itself adds the line that a drill may use the phone's speech recognition; lessons do not repeat it. A part has a `voice` or a `drill`, never both.

## Reply: a new kind of voice part

```js
voice: { kind: 'reply', lines: ['What the other person says.', 'What they say after your answer.'], seconds: 60, measure: ['pauses', 'pace'], check: ['heldLine', 'thenQuiet'], compare: 'none' }
```

`lines`: 1 to 3 plain texts of at most 160 characters. The first is on the screen before he answers; after a tap the next one appears, and each can be heard. The second and third must fit whatever he said before. `seconds` is the limit of the whole recording (5 to 120). One recording, no speech recognition.

## New self-check items

| Id | nl | en |
|---|---|---|
| `coreFirst` | Zat je punt in je eerste zin? | Was your point in your first sentence? |
| `thenQuiet` | Was je daarna stil, zonder uitleg of excuses? | Did you then stop, without explaining or apologising? |
| `noShrink` | Lukte het zonder woorden die je boodschap kleiner maken? | Did you manage without words that shrink your message? |
| `heldLine` | Bleef je bij je punt toen de ander aandrong? | Did you keep to your point when the other person pushed? |

Every lesson of a Speaking module has at least one part done out loud: a `voice` or a `drill`.
