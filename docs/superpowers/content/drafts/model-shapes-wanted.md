# Model cards of eng.improve and eng.flow that wait for a shape

26 December 2026. Nine cards of batch 2 have no honest picture with the shapes of today. Each entry gives the drawing (300 wide, at most 370 high, x to the right, y down), the card id, the block it follows, and the front and back texts in Dutch and English, ready to copy. Colours only through the `mc-` classes. Lesson labels are kept, so the label check passes.

Sources opened on 26 December 2026: five focusing steps and drum-buffer-rope https://www.leanproduction.com/theory-of-constraints/ and https://www.tocinstitute.org/five-focusing-steps.html; EOQ https://en.wikipedia.org/wiki/Economic_order_quantity. For the other seven the form comes from the lesson itself; the builder opens a source for maker and form before adding `by` and `source`.

## 1. Five focusing steps: `eng.flow.toc.steps`, after block 0

Drawing: the `loop` shape with five nodes. Today `loop` is checked for exactly 4, and its height of 300 clips a fifth node. Wanted: a ring of five, centre (150, 165), radius 112, nodes r=40 at angles -90, -18, 54, 126, 198 degrees (node 1 at the top), clockwise arcs with arrowheads, also from 5 back to 1. Height 330.

- Labels: 1 `vind` / `identify`, 2 `benut` / `exploit`, 3 `onderschik` / `subordinate`, 4 `verhoog` / `elevate`, 5 `opnieuw` / `start again`
- Name: `De vijf focusstappen` / `The five focusing steps`
- Maker: `Naar Eli Goldratt, The Goal, 1984` / `After Eli Goldratt, The Goal, 1984`
- Alt: `Kring van vijf stappen: vind, benut, onderschik, verhoog en opnieuw, met een pijl terug naar de eerste.` / `Ring of five steps: identify, exploit, subordinate, elevate and start again, with an arrow back to the first.`
- Vind en benut: `Zoek de langzaamste stap en haal er zonder geld uit te geven alles uit.` / `Identify and exploit`: `Find the slowest step and get all you can from it without spending money.`
- Onderschik: `De rest van de fabriek werkt voor die ene stap.` / `Subordinate`: `The rest of the plant works for that one step.`
- Verhoog: `Nu pas investeren in meer capaciteit.` / `Elevate`: `Only now invest in more capacity.`
- Opnieuw: `De beperking verschuift: begin weer bij stap 1.` / `Start again`: `The constraint moves: go back to step 1.`
- At work: `De controle houdt een machinefabriek op. Eerst: nooit wachten op papieren. Dan: de rest plant naar de controle. Pas daarna een tweede meetbank.` / `Inspection holds up a machine shop. First: never wait for paperwork. Then: everyone plans around inspection. Only then a second measuring bench.`
- Questions beside it: `c0` (practice item 0, the order of the steps) is shown by the picture; the teach text also lists the order.

## 2. Drum, buffer, rope: `eng.flow.toc.subordinate`, after block 0

Drawing, height 250. Four process boxes 56 wide and 44 high at y=110, at x=2, 72, 182, 242, the third one (x=152 to 212, move to x=152, width 60) filled `mc-node-on`: that is the bottleneck. Layout from left: box x=2, box x=72, buffer as three small `mc-cell` blocks 12x30 at x=130, 144 (ending at 156), bottleneck box x=164 width 60, box x=236 width 62. Arrows between them at y=132. A drum (ellipse 26x10 on top of a short cylinder) above the bottleneck at (194, 60). The rope: a dashed `mc-dash` path from under the bottleneck (194, 156) down to y=200, left to x=30, up to the first box (30, 158), with an arrowhead there.

- Labels: `trommel` / `drum` above the drum; `buffer` / `buffer` under the blocks (y=176); `touw` / `rope` under the dashed line (y=220); `bottleneck` / `bottleneck` inside the box; `vrijgeven` / `release` under the first box
- Name: `Drum-buffer-rope` / `Drum-buffer-rope`
- Maker: `Naar Eli Goldratt (Theory of Constraints)` / `After Eli Goldratt (Theory of Constraints)`
- Alt: `Rij machines met de bottleneck: de trommel erboven, een buffer ervoor en een touw terug naar de start.` / `A row of machines with the bottleneck: a drum above it, a buffer before it and a rope back to the start.`
- Trommel: `Het tempo van de bottleneck. Dat is het ritme voor iedereen.` / `Drum`: `The pace of the bottleneck. That is the rhythm for everyone.`
- Buffer: `Een paar uur werk vóór de bottleneck, zodat een storing hem niet stil zet.` / `Buffer`: `A few hours of work before the bottleneck, so a breakdown does not stop it.`
- Touw: `Nieuw werk start pas als de bottleneck er ruimte voor heeft.` / `Rope`: `New work starts only when the bottleneck has room for it.`
- At work: `In een lakkerij is de oven het traagst. Voor de oven hangt vier uur werk klaar, en stralen start pas als er een rek uit de oven komt.` / `In a paint shop the oven is slowest. Four hours of work hang ready before it, and blasting starts only when a rack leaves the oven.`
- Questions beside it: `c1` (practice item 1, match drum, buffer, rope, exploit) and `r2` (what is missing: the signal) are answered by the back; both are also answered by the teach text.

## 3. EOQ: `eng.flow.batch.eoq`, after block 0

Drawing: the `curve` shape with three lines instead of one (`lines: [{ points, label }]`), no zones. Axes as `curve`: x0=10, x1=292, y0=286, y1=34. Points 0 to 100. Holding cost: straight from (5, 4) to (100, 80). Setup cost: (10, 90), (15, 60), (20, 45), (30, 30), (45, 20), (70, 13), (100, 9). Total: (10, 94), (15, 68), (20, 58), (30, 53), (35, 52), (45, 55), (70, 66), (100, 89). The values come from setup = 900 / x and holding = 0.8 x, total their sum: the lowest total is near x=34, where the two lines cross, so draw the mark there: a dashed upright line from the axis to (34, 53).

- Labels: y `kosten per jaar` / `cost per year`, x `seriegrootte` / `batch size`, `omstellen` / `setup cost` (by the falling line), `voorraad` / `holding cost` (by the rising line), `samen` / `total`, `beste serie` / `best batch` (under the mark)
- Name: `EOQ: de beste serie` / `EOQ: the best batch`
- Maker: `Naar Ford W. Harris, 1913` / `After Ford W. Harris, 1913`
- Alt: `Drie lijnen: omstelkosten dalen, voorraadkosten stijgen, en hun som is het laagst bij de beste serie.` / `Three lines: setup cost falls, holding cost rises, and their sum is lowest at the best batch.`
- Omstellen: `Grotere series, minder omstellingen per jaar: deze lijn daalt.` / `Setup cost`: `Bigger batches, fewer changeovers a year: this line falls.`
- Voorraad: `Grotere series, meer stuks op de plank: deze lijn stijgt.` / `Holding cost`: `Bigger batches, more parts on the shelf: this line rises.`
- Beste serie: `Waar de som het laagst is. Rond het dal is de lijn vlak.` / `Best batch`: `Where the sum is lowest. Around the bottom the line is flat.`
- At work: `Een stansafdeling maakt een ring in series van 20.000. Omstellen kost nu een derde: dan is de beste serie nog ruim de helft.` / `A press shop makes a ring in batches of 20,000. A changeover now costs a third: the best batch is then still well over half.` (square root of 1/3 is 0.58)
- Questions beside it: `r0` (a quarter of the setup cost, half the batch) uses the same rule; the example takes a third.

## 4. Product wheel: `eng.flow.wheel.wheel`, after block 0

Drawing, height 320. A ring around (150, 160), outer r=132, inner r=62, clockwise from the top, with an arrowhead outside the ring at the top. Slices (share of the turn): A 34% (`mc-cell-on`), B 26% (`mc-cell-on`), C 16% (`mc-cell`), D 12% (`mc-cell`, dashed border `mc-ext`: a slow mover), and 12% empty (`mc-zone`). Between slices a gap of 3 degrees in `mc-stripe`: the changeovers. Letters A, B, C, D in the middle of each slice (plain text, not translated). `een ronde` / `one turn` in the centre.

- Labels: centre `een ronde` / `one turn`; outside the slices `hardlopers` / `high runners` (by A and B), `langzaamlopers` / `slow movers` (by D), `omstelling` / `changeover` (by one gap), `reserve` / `reserve` (by the empty slice)
- Name: `Het productwiel` / `The product wheel`
- Maker: `Naar Peter L. King, The Product Wheel Handbook` / `After Peter L. King, The Product Wheel Handbook`
- Alt: `Een wiel met een punt per product, omstellingen ertussen en wat reserve. Eén ronde is de EPEI.` / `A wheel with a slice per product, changeovers between them and some reserve. One turn is the EPEI.`
- Een ronde: `Een vaste volgorde. De tijd van één ronde is de EPEI.` / `One turn`: `A fixed sequence. The time of one turn is the EPEI.`
- Hardlopers en langzaamlopers: `Hardlopers elke ronde, langzaamlopers om de twee of vier rondes.` / `High and slow`: `High runners every turn, slow movers every second or fourth turn.`
- Omstelling: `Samen passen ze in het omsteltijdbudget.` / `Changeover`: `Together they fit the changeover time budget.`
- At work: `Een extrusielijn draait elke week drie profielen, in vaste volgorde. Het vierde, dat weinig verkoopt, komt om de week, met wat extra voorraad.` / `An extrusion line runs three profiles every week in a fixed order. The fourth, a slow seller, comes every other week with some extra stock.`
- Questions beside it: `r3` (how to plan a slow seller) is answered by the back and by the teach text. The part "reserve" is explained only in micro lesson `length`: leave the reserve slice out if the card stays after `wheel`.

## 5. Changeover matrix: `eng.flow.wheel.matrix`, after block 0

The `sheet` shape can almost do it, but a 3 by 3 matrix takes 16 labels (max 10) and numbers in a cell need `weights`. Wanted: a shape `matrix`: names once in `draw.names`, minutes as plain numbers. Height 250. Column headers at y=40, row names at x=2 (width 74), cells 70x52 from x=80, y=56. Diagonal cells `mc-gap` with a dash, short changeovers `mc-cell`, long ones `mc-cell-on`. A small `naar →` / `to →` above the columns and `van ↓` / `from ↓` above the row names.

- Names: `wit` / `white`, `geel` / `yellow`, `zwart` / `black`. Minutes, row from, column to: wit: -, 10, 20; geel: 40, -, 15; zwart: 60, 50, - (the lesson's own figures; the example on the back takes other ones)
- Name: `De omstelmatrix` / `The changeover matrix`
- Maker: our own drawing (`own: true`), `Eigen tekening` / `Our own drawing`
- Alt: `Tabel van kleur naar kleur met minuten. Van licht naar donker kort, van donker naar licht lang.` / `Table from colour to colour with minutes. Light to dark is short, dark to light is long.`
- Van en naar: `Lees de rij van het oude product, de kolom van het nieuwe.` / `From and to`: `Read the row of the old product, the column of the new one.`
- Kort en lang: `Licht naar donker is snel klaar, andersom vraagt lang reinigen.` / `Short and long`: `Light to dark is quick, the other way needs long cleaning.`
- De volgorde: `Het wiel volgt de korte weg door de tabel.` / `The order`: `The wheel follows the short route through the table.`
- At work: `Een afvullijn van sauzen: zonder noten naar met noten 15 minuten, terug 90. Dus draait de notensaus als laatste van de week.` / `A sauce filling line: nut-free to nuts 15 minutes, back again 90. So the nut sauce runs last in the week.`
- Questions beside it: `c0` (practice item 0, match the words) and `r2` (why light before dark) are answered by the back; both are in the teach text.

## 6. Precedence diagram: `eng.flow.precedence.diagram`, after block 0

Drawing, height 270: a network. Nodes are boxes 66x46 with the task name and its time. Positions (top left): A (2, 112), B (82, 44), C (82, 180), D (162, 44), E (162, 180), F (232, 112). Arrows A to B, A to C, B to D, C to E, D to F, E to F, from the middle of the right side to the middle of the left side. Times as plain text: A 30 s, B 15 s, C 40 s, D 20 s, E 10 s, F 25 s (not the lesson's figures).

- Labels: `taak` / `task` inside the legend, `taaktijd` / `task time`, `moet vóór` / `must come before` (a legend under the network at y=250, with a short arrow), letters A to F plain
- Name: `Het volgordediagram` / `The precedence diagram`
- Maker: `Uit de lijnbalancering` / `From assembly line balancing`
- Alt: `Zes taken in hokjes met hun tijd. Pijlen lopen van A via twee takken naar F.` / `Six tasks in boxes with their times. Arrows run from A along two branches to F.`
- Hokje: `Eén werkelement met zijn taaktijd.` / `Box`: `One work element with its task time.`
- Pijl: `Deze taak moet klaar zijn voor de volgende begint.` / `Arrow`: `This task must be done before the next one starts.`
- Geen pijl: `Takken zonder pijl ertussen mogen in elke volgorde of tegelijk.` / `No arrow`: `Branches with no arrow between them may go in any order or at once.`
- At work: `Een pomp bouwen: eerst het huis op de drager, dan de as, dan het deksel. De typeplaat mag op elk moment na het huis.` / `Building a pump: first the casing on the frame, then the shaft, then the cover. The type plate can go on any time after the casing.`
- Questions beside it: `r4` (no arrow between D and E) is answered by the part "Geen pijl" and by the teach text. Letters D and E are used in both: the builder may rename the nodes to 1 to 6.

## 7. Takt, cycle and lead time: `eng.flow.takt.lead`, after block 0

The card stands after micro lesson `lead`, where all three times have been explained. Drawing, height 270: three rulers for one product, each with a name at the left above it. Ruler 1 (y=40), takt: equal ticks every 74 units across 2 to 298, with `60 s` between two ticks: the customer's beat. Ruler 2 (y=120), cycle time: the same, ticks every 65 units, `52 s`: the station's beat. Ruler 3 (y=200), lead time: one long bar 296 wide `mc-cell` with one very thin `mc-head` stripe for the work, `4 dagen` / `4 days` in it. A break mark on ruler 3 is not needed: it is not on the same scale, and the text under it says so: `niet op dezelfde schaal` / `not to the same scale` (y=262).

- Labels: `takt` / `takt time`, `cyclustijd` / `cycle time`, `doorlooptijd` / `lead time`, `klant` / `customer`, `station` / `station`
- Name: `Takt, cyclustijd en doorlooptijd` / `Takt, cycle and lead time`
- Maker: our own drawing (`own: true`)
- Alt: `Drie linialen: de klant vraagt elke 60 seconden een product, het station levert elke 52, de hele weg duurt 4 dagen.` / `Three rulers: the customer asks for a product every 60 seconds, the station delivers every 52, the whole way takes 4 days.`
- Takt: `Het tempo van de klant: beschikbare tijd ÷ vraag.` / `Takt time`: `The customer's pace: available time ÷ demand.`
- Cyclustijd: `Wat de lijn echt doet: de tijd tussen twee goede producten.` / `Cycle time`: `What the line really does: the time between two good parts.`
- Doorlooptijd: `Alle kalendertijd van grondstof tot verzending, wachten inbegrepen.` / `Lead time`: `All calendar time from raw material to shipping, waiting included.`
- At work: `Een lijn voor lampen: klant vraagt elke 90 seconden, lijn levert elke 80, maar een lamp is zes dagen onderweg. Daar zit het wachten.` / `A lamp line: the customer asks every 90 seconds, the line delivers every 80, yet a lamp takes six days. That is the waiting.`
- Questions beside it: `r2` (which of four times is longest) is answered by the picture and the teach text; `c0` (practice item 0, match the waiting places) is not.

## 8. Yamazumi: `eng.flow.balance.yamazumi`, after block 0

Drawing, height 320: four stacked bars, 54 wide, at x=26, 96, 166, 236, standing on an axis at y=270. Scale 2.5 units a second. Blocks (seconds, bottom up): station 1: 20, 25, 15 (60); station 2: 30, 25, 20 (75); station 3: 25, 20 (45); station 4: 20, 30, 12 (62). Each block `mc-cell` with a 2 unit gap, the part above takt `mc-cell-on`. Takt line at 70 s: a dashed `mc-stop` line at y=95 from x=2 to 298.

- Labels: `takt 70 s` / `takt 70 s` (above the line, left), `station` / `station` with the numbers 1 to 4 under the bars as plain text, `taak` / `task` with a small leader to one block, `boven takt` / `above takt` by the top of bar 2
- Name: `De Yamazumi` / `The Yamazumi`
- Maker: `Japans voor “opgestapeld”, uit de Toyota-praktijk` / `Japanese for “piled up”, from Toyota practice`
- Alt: `Gestapelde balken per station met de taktlijn erdoorheen. Alleen station 2 steekt erboven uit.` / `Stacked bars per station with the takt line through them. Only station 2 sticks out above it.`
- Balk: `Alle taken van één station, op elkaar gestapeld.` / `Bar`: `All the tasks of one station, piled on top of each other.`
- Taktlijn: `Wat erboven uitsteekt, haalt het tempo van de klant niet.` / `Takt line`: `What sticks out above it cannot keep the customer's pace.`
- Ruimte: `Onder de lijn zie je waar een taak bij kan.` / `Room`: `Below the line you see where a task can go.`
- At work: `In een meubelfabriek hangt de Yamazumi met magneetstrookjes aan de wand. Operators schuiven samen een taak van het volle station naar het lege.` / `A furniture factory has the Yamazumi on the wall with magnetic strips. The operators move a task together from the full station to the empty one.`
- Questions beside it: `c1` (practice item 1, match words) is partly answered by the back; `r4` (old task times) is not.

## 9. The four rules of the Toyota system: `eng.improve.system.rules`, after block 0

Spear and Bowen describe four rules and draw no picture. The design asks for four small scenes, one per rule. Drawing, height 320: four panels of 146x156, two by two, no axes (so not the `quad` shape), each with a name at the bottom. Scene 1, work: a person (circle and arc, as in `stack`) beside a numbered list of three rules. Scene 2, link: two persons with one straight arrow each way. Scene 3, path: three boxes in one straight line with arrows. Scene 4, improve: a person with a small loop arrow and a second person beside (the teacher).

- Labels: `werk` / `work`, `overdracht` / `handover`, `route` / `path`, `verbeteren` / `improvement`
- Name: `De vier regels van Toyota` / `Spear and Bowen's four rules`
- Maker: `Naar Steven Spear en Kent Bowen, Harvard Business Review, 1999. De tekeningetjes zijn van ons.` / `After Steven Spear and Kent Bowen, Harvard Business Review, 1999. The small scenes are ours.`
- Alt: `Vier tekeningetjes: een vaste werkwijze, een directe overdracht, een rechte route en verbeteren met een leraar.` / `Four small scenes: fixed work, a direct handover, a straight path and improving with a teacher.`
- Werk: `Inhoud, volgorde, tijd en uitkomst liggen nauwkeurig vast.` / `Work`: `Content, sequence, timing and outcome are highly specified.`
- Overdracht: `Direct van mens tot mens, met een ja-of-nee vraag en antwoord.` / `Handover`: `Directly from person to person, with a yes-or-no request and response.`
- Route: `Elk product volgt een eenvoudige, rechte weg.` / `Path`: `Every product follows a simple, direct path.`
- Verbeteren: `Als een experiment, met een leraar, op het laagst mogelijke niveau.` / `Improvement`: `As an experiment, with a teacher, at the lowest possible level.`
- At work: `Op een verpakkingsafdeling is er één kaart voor de aanvraag van dozen, één persoon die levert en een antwoord binnen tien minuten.` / `A packing department has one card to ask for boxes, one person who delivers and an answer within ten minutes.`
- Questions beside it: `r1` (who works on a recurring overrun, and how) is answered by the part "Verbeteren" and by the teach text.
