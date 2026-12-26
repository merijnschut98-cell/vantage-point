# Model cards: what a writer must know

1. One file per module: `src/content/courses/models/<moduleId>.js` (copy `pm.intake.js`). A new file also goes into `SHELL` in `sw.js`. The id ends in the micro lesson that shows it. A picture that shows the same goes out of the lesson and of `pictures/`.
2. In the micro lesson, in nl and en: `model: { id, after }`, `after` the number of the teach block (from 0) or `'example'`. Take the block after which everything on both sides of the card has been explained; a model explained over two blocks or two micro lessons comes after the last.
3. Labels are the lesson's own words, the words its questions use too, in both languages. Read the lesson's questions before you name a part.
4. The example on the back stands on its own: no "the plant" or "step 3" from a card he has not read yet.
5. Shapes and their data: `src/ui/modelshapes.js` (shared shapes) and `src/ui/modelscenes.js` (drawings of one model, such as `iceberg`, `kata`, `rings`, `stack`, `melon`, `stones`, `strip`, `pipe`) and `src/ui/modelcharts.js` (`tiles`, `lanes`, `pareto`, `fork`, `scatter`, `sheet`); and `src/ui/modelworld.js` (`triangle`, `fronts`, `plume`, `circuit`, `dots`, `distances`; data in rule 13); each file at most 25 kB, the pencil is `src/ui/modeldraw.js`. `steps` (arrows) only for a real order; equal parts of one thing: `blocks` with `under`; levels: `stairs`, or `funnel` with `up` (a pyramid) where the base is the widest. Fixed numbers: loop 4, quad 4, fishbone 6, columns 5, blocks 3, stopbars 4, stones 3, tiles 8, fork 2, scatter 2. Try a shared shape first; a drawing of its own only when the form is the point. Colours only through the `mc-` classes, so light and dark both work.
6. Limits: 10 labels, 3 to 5 parts of 18 words, example 35, description 30. Aim lower: at 360 px the back should need little scrolling.
7. `by` with a `source` you opened, or `own: true`. A disputed maker or a much misread model: say so on the card.
8. `seeModel` passes the checker but shows nothing yet; do not use it until the line "Model: ..." is built.
9. Check: `node src/content/courses/validate.js`, add the id to `LIVE` in `tests/modelcards.test.js`, then `LOOK_ONLY='deck model' node e2e/look.mjs <folder>` measures every drawing in nl and en.
10. Read the questions of that micro lesson next to the back: an example with the same case or the same objects as a question gives the answer. Use another case.
11. The example obeys the lesson's own rule (only someone at O teaches, so the example lets nobody at U teach).
12. Look at each card yourself, front and back, 360 px, light and dark: the checker cannot see whether the picture explains the model.
13. Data of `src/ui/modelworld.js`; every name is a label `{ nl, en }` unless it says otherwise:
   - `triangle`: `inside`, `sides` (exactly 3: left, right, base), `under` (3, may be left out), `note`. Three equal conditions without an order.
   - `fronts`: `clear`, `high`, `cold`, `warm`, `coldFront`, `warmFront`, `showers`, `drizzle`, `move`. The geometry is fixed; the weather moves to the right.
   - `plume`: `y`, `from`, `to`, `narrow`, `wide`, `line`, `half`, `most`, and `days`: two or more lists of five numbers from 0 to 100, low to high (5, 25, 50, 75 and 95 percent). The bands must be wider at the end than at the start.
   - `circuit`: `lungs`, `right`, `left`, `body`, `poor`, `rich`, `note`. `right` is the right half of the heart and stands on the left.
   - `dots`: `total` (a number, whole rows of 20, at most 1,000), `groups` (exactly 2: `on` a number, `label`, `count`), `note`. `count` begins with the number `on`.
   - `distances`: `sats` (exactly 3), `distance`, `also`, `spot`, `fourth`.
   Do not write "dark" or "light" for a colour: the dark theme turns them round.
