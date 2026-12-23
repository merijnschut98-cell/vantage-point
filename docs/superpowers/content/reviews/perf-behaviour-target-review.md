# Review: perf.behaviour, topic H1 `target` (draft, commit a386684)

Reviewed: `.claude/worktrees/agent-a026f68f201417220/docs/superpowers/content/drafts/perf.behaviour/` (nl, en, pictures, README). No draft file was changed.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `perf.behaviour.attention` (Basis) | **Changes needed** | evidence limit not said; three recall questions can be answered without the idea |
| `perf.behaviour.gaming` (Werkkennis) | **Changes needed** | one carried sum sits in a part that does not prepare it |
| `perf.behaviour.campbell` (Gevorderd) | **Changes needed** | "voorlopende cijfers" is asked but never explained |
| `perf.behaviour.redesign` (Expert) | **Changes needed** | danger is treated like fraud: no "report it now" |

All four are close. The level build-up matches the proposal, each level adds something, and nothing from H2 or H3 is taught beyond what the proposal gives H1 (the two "no bonus on it" lines are in the proposal). The pushback scenes are realistic and no model answer accuses anyone. No typed answers (the numbers are carried items).

## Facts

| Fact | Outcome | Source |
|---|---|---|
| Wells Fargo, "about two million accounts and credit cards", 2016 | **Holds with a hedge missing.** 1,534,280 deposit accounts and 565,443 credit card *applications* that *may not* have been authorised. The lesson drops "may" and calls applications cards | [CFPB testimony](https://www.consumerfinance.gov/archive/newsroom/written-testimony-richard-cordray-director-cfpb-senate-committee-banking-housing-and-urban-affairs/), opened. Later figure 3.5 million (bank's review, 2017) and the 2020 DOJ settlement ([release](https://www.justice.gov/archives/opa/pr/wells-fargo-agrees-pay-3-billion-resolve-criminal-and-civil-investigations-sales-practices)): seen in search summaries only, page text could not be opened |
| OSHA memo of 2012 | **Holds.** Incentives that discourage reporting can be unlawful discrimination under section 11(c). Nuance not in the lesson: [OSHA's 2018 memo](https://www.osha.gov/laws-regs/standardinterpretations/2018-10-11) says rate-based programs are permissible as long as they are not run in a way that discourages reporting | [OSHA, 12 March 2012](https://www.osha.gov/laws-regs/standardinterpretations/2012-03-12-0), opened |
| Kerr 1975, "rewarding A while hoping for B" | **Holds.** Read in the author's 1995 updated reprint (AME 9(1)), not the 1975 original; the 1975 reference (AMJ 18(4)) seen in search only. "Perverse incentive" is not his term; the lesson says he "described this", which is fine | [1995 reprint](https://appstate.edu/~steelekm/classes/psy5150/Documents/Kerr1975-95.pdf), opened |
| Campbell 1979 | **Holds as paraphrase.** He wrote about "quantitative social indicators" in public decision-making (votes, census, crime, test scores) and called the evidence largely anecdotal. The lesson applies it to company numbers without saying so (Minor 3) | [JMDE reprint](https://journals.sfu.ca/jmde/index.php/jmde_1/article/download/297/292/988), opened |
| Austin 1996, informational and motivational measurement | **Partly checked. The book itself could not be opened** (O'Reilly 403). A review quotes: "Motivational measurement is, by definition, intended to cause reactions in the people being measured", and dysfunction when not all critical dimensions are covered. So "to reward or punish" is narrower than Austin (Minor 4) | [review with quotes](https://codearcana.com/posts/2018/09/07/a-review-of-measuring-and-managing-performance-in-organizations.html), secondary |

Basis and pay: the lesson does **not** say it honestly. It never mentions that the research is about incentives, and the pre feedback states the effect without pay as a fact (Important 1). The proposal (section 1) asks each lesson to say which claims are tested.

## Important

### 1. attention: the evidence limit is not said
Part `shift`, add at the end of `teach[0]`:
- nl: `\n\nHet sterkste onderzoek hierover gaat over werk waarbij geld aan een resultaat hangt. Dat een cijfer zonder geld ook aandacht trekt, is aannemelijk, maar minder goed bewezen. Het kan dus gebeuren; het hoeft niet.`
- en: `\n\nThe strongest research on this is about work where money hangs on a result. That a number without money pulls attention too is plausible, but less well proven. So it can happen; it need not.`

`pre.why`:
- nl `Wat zichtbaar geteld wordt, valt op. Ook zonder bonus kan de aandacht ernaartoe verschuiven.`
- en `What is counted in plain view stands out. Attention can move towards it, even without a bonus.`

### 2. attention recall 1 (changeover times): the key is the card sentence
The key "Wat zichtbaar geteld wordt, krijgt eerder aandacht en tijd" repeats card and pre feedback word for word. New options (key stays 4th):
- nl: `Met een cijfer op het bord gaat het omstellen vanzelf een stuk sneller` / `Zonder bord weet de ploeg niet goed wat er bij het omstellen hoort` / `Op het bord zie je later welke dienst te traag heeft omgesteld` / **`Wie elke dag de stand ziet, pakt het omstellen eerder op`**
- en: `With a number on the board, changeovers get much faster by themselves` / `Without a board the crew does not really know what a changeover involves` / `On the board you can later see which shift changed over too slowly` / **`People who see the score daily will pick up changeovers sooner`**

### 3. attention recall 2 (alarmed team leader): the stem gives the key
"en daarvoor hing hij het op" answers it.
- nl q `Een teamleider hing het aantal te late orders op. Nu schrikt hij: de ploeg heeft het in het dagoverleg bijna nergens anders meer over. Wat zeg je?`
  options `Haal het cijfer weg voordat de ploeg er te veel op gaat sturen` / **`Daar hing je het voor op; kijk nu wat daardoor moet wijken`** / `Wacht maar, dit zakt vanzelf weg zodra het nieuwe eraf is` / `Mooi, dan gaat het werk nu beter en hoef je niets na te gaan`
- en q `A team leader put up the number of late orders. Now he is alarmed: in the daily stand-up the crew talks of little else. What do you say?`
  options `Take the number down before the crew starts steering on nothing else` / **`That is why you put it up; now see what has to give way for it`** / `Just wait, it will fade once the novelty of the number wears off` / `Good, so the work is better now and there is nothing left to check`

`why` stays.

### 4. attention recall 4 (best, warehouse): it is the worked example again
Same case, same answer: recognition only. New case (key stays 3rd, `close` = option 1):
- nl q `In een werkplaats gaat het aantal reparaties per dag omhoog, maar gebruikt gereedschap blijft nu vaak rondslingeren. Wat is de beste eerste stap?`
  options `Het cijfer van het bord halen, omdat het blijkbaar schade doet` / `De snelste monteurs vragen waarom juist zij niets opruimen` / **`Met de chef zeggen dat opruimen erbij hoort, en daarop letten`** / `De avonddienst voortaan het gereedschap laten opruimen`
- en q `In a workshop, repairs per day go up, but used tools are now often left lying around. What is the best first step?`
  options `Take the number off the board, since it is clearly doing harm` / `Ask the fastest technicians why they in particular tidy nothing` / **`Say with the manager that tidying is part of the job, and watch`** / `Have the evening shift put the tools away from now on`

`why` stays.

### 5. gaming: recall 4 (the repeat-rate sum) is asked before its case is taught
Part `forms` asks `r3`, about restored outages that return. Nothing there is about that; the netbeheerder story comes two parts later, in `pair`. Fix in both languages: move the `example` block unchanged from part `pair` to part `forms`. `ask` stays as it is, no slot moves, bank quotes are untouched. Its last lines then preview `pair`, which is fine.

### 6. campbell: "voorlopende cijfers" is never taught
The old live lesson explained leading against lagging numbers; the rework dropped it. The faded reveal, the situation model and rubric 3 still ask for it. Add as a new paragraph at the end of part `away`, `teach[1]`:
- nl `\n\nZet naast het aantal ongevallen ook voorlopende cijfers. Die zeggen iets voordat er iemand gewond raakt, zoals gelopen veiligheidsrondes en afgeronde acties. Het aantal ongevallen loopt achter: dat zie je pas als het al mis is.`
- en `\n\nPut leading numbers beside the injury count too. They tell you something before anyone gets hurt, such as safety walks done and actions closed. The injury count is lagging: you only see it once things have gone wrong.`

### 7. redesign, part `bent`: danger needs "now"
"Zie je tekenen van fraude of gevaar, ga dan naar je eigen leidinggevende" gives danger the same slow route as fraud. H3 Gevorderd (proposal) says: report danger now and say that you do. Replace that sentence:
- nl `Zie je gevaar, meld het dan meteen volgens de regels van het bedrijf en zeg dat je dat doet. Zie je tekenen van fraude, ga dan naar je eigen leidinggevende, volg de regels van het bedrijf en onderzoek het niet zelf.`
- en `If you see danger, report it at once under the company’s rules and say that you are doing so. If you see signs of fraud, go to your own lead, follow the company’s rules and do not investigate yourself.`

## Minor

1. **Wells Fargo** (gaming, `goodhart`). nl `Een toezichthouder meldde in 2016 ongeveer twee miljoen rekeningen en creditcardaanvragen waarvoor klanten mogelijk geen toestemming hadden gegeven.` en `In 2016 a regulator reported about two million accounts and credit card applications that customers may not have authorised.` (replaces "Volgens toezichthouders ging het ..." / "According to regulators ...").
2. **OSHA** (campbell, `safety`). Add after the 2012 sentence: nl `In 2018 schreef OSHA erbij dat een beloning voor weinig ongevallen mag, zolang die het melden niet ontmoedigt.` en `In 2018 OSHA added that rewarding a low injury count is allowed, as long as it does not discourage reporting.`
3. **Campbell's field** (campbell, `work`). Add at the end of `teach[0]`: nl ` Hij schreef over cijfers van de overheid, zoals toetsscores en misdaadcijfers. Dat het in een bedrijf net zo werkt, is aannemelijk.` en ` He wrote about government figures, such as test scores and crime figures. That it works the same way in a company is plausible.`
4. **Austin** (campbell, `use` and term). nl `Motiverend meten is bedoeld om te sturen wat de gemeten mensen doen, bijvoorbeeld door ze te belonen of te straffen.` en `Motivational measurement is meant to steer what the measured people do, for instance by rewarding or punishing them.` Term def: nl `Een cijfer gebruiken om te sturen wat mensen doen, bijvoorbeeld met beloning of straf; lokt vervorming uit als de maatstaf onvolledig is (Austin, 1996).` en `Using a number to steer what people do, for instance with reward or punishment; invites distortion when the measure is incomplete (Austin, 1996).`
5. **gaming recall 3, the two weak options** (same test, key stays 2nd):
   - option 1: nl `Het team uitleggen waar het cijfer voor is en vragen eerlijk te meten` / en `Explain to the team what the number is for and ask them to record honestly`
   - option 4: nl `Het cijfer vaker controleren en wie sjoemelt daar persoonlijk op aanspreken` / en `Check the number more often and take up any fiddling with the person`
6. **attention recall 3**, third option is not about cost: nl `Hoeveel tijd kost het bijhouden van de telling per dag?` en `How much time per day will keeping the count itself take?`
7. **attention practice 2**, nl and en differ. nl `Korte klussen uit de werkorders oppakken` -> `Korte orders uit de weekplanning oppakken`.
8. **gaming practice 3**, "na 23 uur" leaves 24 to 25 open. nl q `Een ploeg moet meldingen binnen 24 uur sluiten. Veel meldingen gaan net vóór de 24 uur dicht en bijna geen net erna. Wat doe je eerst?` en `A crew has to close tickets within 24 hours. Many are closed just before the 24 hours and almost none just after. What do you do first?`
9. **campbell recall 1, option 2**, nl and en differ: en -> `Numbers about people can’t be measured well inside a factory`.
10. **Simpler texts that are not simpler.**
    - gaming, heights: nl `Denk aan een lengte-eis bij een achtbaan. Staat bijna niemand er net onder en staan heel veel mensen er net boven, dan staat er iemand op zijn tenen.` en `Think of a height limit at a roller coaster. If hardly anyone is just under it and very many are just over, people are standing on tiptoe.`
    - gaming, "de klok": nl `Denk aan een monteur die uitlegt hoe de hersteltijd wordt genoteerd. Vraag je wie er sjoemelt, dan zwijgt hij. Vraag je hoe het gaat, dan legt hij het uit.` en `Think of a technician explaining how the repair time gets noted. Ask who is fiddling and he goes quiet. Ask how it goes and he explains.`
    - campbell, cook (last two sentences): nl `Hij kan de klok te vroeg stilzetten, maar ook halfgaar vlees opdienen. Met het eerste klopt alleen de tijd niet, met het tweede is het eten slecht.` en `He can stop the clock too early, but he can also serve half-cooked meat. The first only spoils the figure, the second spoils the food.`
11. **"Meldcultuur"** is a term in campbell but no card uses it. Add at the end of `safety`, `teach[1]`: nl ` Een werkplek waar mensen zulke dingen wel vroeg melden, heet een goede meldcultuur.` en ` A workplace where people do report such things early has a good reporting culture.`
12. **campbell, `away`**: the bank quote "Bedank mensen voor het aantal in plaats van het te bestraffen." must stay literal; add after it nl ` Dus: zijn het er veel, zeg dan dank je en mopper niet.` en ` So: when there are many, say thank you and do not grumble.` The sentence "Deskundigen zijn het er niet over eens ..." belongs at the end of part `use`, not after the league table.
13. **gaming, `pair`**: nl `Snel hersteld?` -> `Meet je snel herstellen?`; `Levering op tijd?` -> `Meet je levering op tijd?`. "Welke set cijfers ... is een andere vraag" points nowhere: name the lesson of `perf.kpis.choose` or drop it.
14. **redesign, `bent`**: "Lijken cijfers gebogen" is unnatural, and the title says "geknoei" before the mistake check. nl title `Als cijfers niet kloppen`, sentence start `Kloppen cijfers niet, kijk dan eerst ...`; en title `If figures do not add up`, start `If figures do not add up, first check ...`.
15. **redesign recall 4** (six orders): an earlier date than the log can itself look like fraud. nl q `Een teamleider zette bij zes orders een eerdere gereeddatum dan in het logboek staat. Een systeemfout is het niet, een vergissing kan nog, en er hangt geen geld of veiligheid aan. Wat doe je eerst?` en `A team leader gave six orders an earlier ready date than the logbook shows. It is no system fault, it may still be a mistake, and no money or safety hangs on it. What do you do first?` en option 1: `Ask him what happened and say that you cannot keep it to yourself`. Others stay.
16. **redesign, `page`** asks `r4` (the end date) but its card does not teach deciding. Add to `teach[0]`: nl `\n\nOp de einddatum leg je de pagina erbij en kies je: houden, aanpassen of stoppen. Is het tweede cijfer slechter geworden, dan weet je niet of het werk beter is.` en `\n\nOn the end date you take out the page and choose: keep, change or stop. If the second number got worse, you do not know whether the work is better.`
17. **redesign order practice**: step 4 is not on a card. Add to `bent`, after "Ga daarna naar de eigenaar van het cijfer.": nl ` Spreek dan af wat er aan het cijfer verandert.` en ` Then agree what changes in the number.`
18. **redesign small wording.** recall 5 key: nl `Aanpassen en nog een proef draaien, en eerst het verschuiven regelen`. Situation en: `He asks whether it can simply go up.` -> `He asks whether he can just put it up.` Pushback: nl `vrijdagochtend` -> `vóór de start`; en `on Friday morning` -> `before the start`. "de lessen over data" -> name `Wie mag een cijfer aanpassen?` once wired.
19. **redesign select-all**: "De naam van de snelste ploeg" is a straw man. nl `Een hoger doel voor de weken daarna`, en `A higher number for the weeks after`.
20. **Charts.** Both pass `checkChart` of `chart-stage1`, every chart label occurs in the lesson in both languages, the ring positions are right (1-based: 88 and 90), and the data is plausible and marked made up. Without the chart, "In de verzonnen grafiek ..." points at nothing: ship after the chart component, or write "In een verzonnen telling ..." / "In a made-up count ...". Add to the gaming card: nl `De staaf 88 telt de scores van 88 tot 90%.` en `The column 88 counts the scores from 88 to 90%.`

## Other checks

- **Moved items:** the eight old slots keep index, kind and answer. Reworded stems and options do not change the right answer. Bank items b24 to b28: the source quotes are literal in nl and en (rechecked), and no new lesson question duplicates them.
- **Levels:** Basis does not name Goodhart and shows the useful side first. Expert ends in a one-page trial plan and asks the workers beforehand.
- **nl and en:** same content apart from Minor 7, 9 and the small en wording in 18.
- **Lint:** `lintQuestion` on every replacement question, option and stem above (nl and en): zero findings. Key positions unchanged.

## Re-review 1 (commit 6f84843, `git diff a386684 6f84843`)

Scope: the fixes and what they could have broken. No draft was changed.

| Lesson | Verdict |
|---|---|
| `perf.behaviour.attention` | **Approve** |
| `perf.behaviour.gaming` | **Changes needed** (R1) |
| `perf.behaviour.campbell` | **Changes needed** (R3, R4) |
| `perf.behaviour.redesign` | **Changes needed** (R5) |

### Checked and in order
- **Austin:** the card still separates learning from judging, and claims nothing beyond what was checked (the two terms, his writing on them). Recall `use` still has the right key. Only the last sentence reads badly (R3).
- **`bent`:** danger first ("at once, and say so"), then the mistake check, then fraud, then the person and the owner. This matches H3 as proposed. The six-orders question, its feedback and the order practice follow it; all say or imply no danger.
- **`shift`:** easy to follow. Optional only: "Zo kan er al iets bewegen" lost what "al" referred to; `Zo kan er iets veranderen zonder dat je verder iets doet:` / `So something can change without you doing anything else:` is clearer.
- **`gaming` order:** `goodhart` r0, `forms` r3 (now after its case), `signs` r1, `pair` r2 are each taught before they are asked. The repeat-rate question is unchanged, and all four recall keys keep their slot.
- **attention recall 1 to 4**, the end-date card on `page`, "voorlopende cijfers" on `away`: in order.
- **Checks:** bank quotes b24 to b28 literal in nl and en; `lintModule` with the part texts joined: zero findings; no teach block over 90 words.

### Open
**R1 (Important), gaming, `goodhart`: Wells Fargo no longer says who opened the accounts.** My replacement sentence caused this: targets and accounts now stand side by side with no link, so a reader who does not know the story misses the gaming. The [CFPB testimony](https://www.consumerfinance.gov/archive/newsroom/written-testimony-richard-cordray-director-cfpb-senate-committee-banking-housing-and-urban-affairs/) says employees of the bank created unauthorised accounts to meet sales goals and collect bonuses. Replace the second paragraph of `teach[0]` (85 and 79 words for the block):
- nl `Bij de Amerikaanse bank Wells Fargo stonden medewerkers onder zware verkoopdoelen. Om die te halen en een bonus te krijgen openden ze rekeningen zonder toestemming van klanten. Een toezichthouder meldde in 2016 ongeveer twee miljoen rekeningen en creditcardaanvragen waarbij die toestemming mogelijk ontbrak.`
- en `At the American bank Wells Fargo, staff were under heavy sales targets. To hit them and earn a bonus, they opened accounts without customers’ consent. In 2016 a regulator reported about two million accounts and credit card applications where that consent may have been missing.`

**R2 (Minor), gaming, heights simpler text** (my text): "dan staat er iemand" does not match "very many" or the en "people". nl `dan staat er iemand op zijn tenen` -> `dan staan er mensen op hun tenen`.

**R3 (Minor), campbell, `use`, last sentence of `teach[0]`:** "dan kan dat sturen mensen uitnodigen" reads as "sturen mensen".
- nl `Dekt een cijfer niet alles wat telt en stuur je er toch op, dan gaan mensen soms het cijfer dienen in plaats van het werk.`
- en `If a number does not cover everything that matters and you steer on it anyway, people may start serving the number instead of the work.`

**R4 (Minor), campbell, `safety`, end of `teach[1]`** (my placement): after the Engineering sentence, "zulke dingen" points at nothing. Move the culture sentence to before `Meer hierover ...` / `The Engineering lessons ...`, worded:
- nl `Een werkplek waar mensen problemen en bijna-ongevallen vroeg melden, heet een goede meldcultuur.`
- en `A workplace where people report problems and near misses early has a good reporting culture.`

**R5 (Minor), redesign, select-all `why`** (my replacement missed it): it still speaks of "a name", an option that is gone.
- nl `Een oproep of een naam beslist niets.` -> `Een oproep of een hoger doel beslist niets.`
- en `An appeal or a name decides nothing.` -> `An appeal or a higher number decides nothing.`
