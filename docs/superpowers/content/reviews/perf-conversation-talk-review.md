# Review: perf.conversation C1 `talk` (purpose, dialogue, stuck, person)

22 Dec 2026. Drafts at commit a5f15bf, nl and en. Read in Dutch as the learner first, then against the proposal, the joint review, the old lesson, the migration design and the shared block.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `purpose` | **Changes needed** | The clearest of the four. The hockey scene and one spot against the rule for red need work. |
| `dialogue` | **Changes needed** | Good route and good practice. One key is wrong, and the rule for red misses a step. |
| `stuck` | **Changes needed** | The four choices are useful tomorrow. The part on defending gives sentences nobody would say. |
| `person` | **Changes needed** | The most valuable lesson and the most delicate. The border is right in principle, but several texts do not say whom to go to, and two questions can be defended the other way. |

All repairs are text edits. No lesson, part, id or slot changes. In the edits below, `\n` is the line break as it stands in the file. "Twice" means that the text occurs as an option and as the answer; replace both. Edits marked nl or en only have no counterpart, because the other language is already right.

**Checked by script:** all edits were applied to a copy of both drafts. Every old text was found the expected number of times, `checkParts` gives no errors, `lintQuestion` gives zero findings on every question, and the quotes of b21, b22 and b23 are still literal in both languages. The full `validate.js` does not read drafts.

## The seven points

1. **Useful tomorrow?** Yes, mostly. The choices in `dialogue` and `stuck` ("Neem de klus die het langst bleef liggen", "Dan raden we niet") are sentences a junior can really use. The weak spots are S2, H1 and the captain scene (P1). Each lesson says who the learner is; the captain scene says so again. English is more often translated than Dutch (P5, S5, H12).
2. **Levels.** Each level matches the proposal and adds something. `dialogue` does not explain the four kinds of talk again. Nothing has to move to the feedback or agreements topics: the silence, the named action and the link to coaching stay at one or two lines.
3. **Law and care.** See the ruling and H1 to H9.
4. **Two extra slots.** See the ruling.
5. **Questions.** Keys sit at positions 1 to 4 as 6, 9, 9 and 6. No typed answers, apart from the carried number in `r3`. Wrong or defendable: D1, H1, H6. Straw men: H8. Key lengths are fine; in these edits no key is the unique longest or shortest.
6. **Rule for red, chart, pictures.** The four cases in `dialogue` part 3 match the block. Missing: check the count first (D2). Broken elsewhere: P2, S1. The example adds up (28 of 40 is 70%, 5 + 7 = 12) and lies below the limit. With only 40 jobs a week, limits of 76 to 92% are tighter than chance alone would give; the example is marked as made up, so I leave it, but do not reuse these numbers in a lesson about calculating limits. The flow labels match the text; the table header does not (P3).
7. **nl and en, and "Snap ik niet".** Same content, except P4, S2 (last option), S3, H8 and D8. The "Snap ik niet" texts are simpler: daily scenes, short sentences, no new terms.

## Ruling on point 3: asking what is wrong at a sick call

**The statement stands.** The regulator still publishes it on its current site. "Rules for employers regarding sick employees" says that the nature and cause of an illness are not necessary information and that an employer is "not allowed to ask for it". It adds that he may not record or share it even if the employee tells it himself, and that permission does not change this. The Dutch page "Mijn zieke werknemer" says the same. The rare exception (epilepsy, for example, with explicit consent) is still there too.

- Source for the README, in place of the `[check]`: [Rules for employers regarding sick employees](https://www.autoriteitpersoonsgegevens.nl/en/themes/employment-and-benefits/sick-employees/rules-for-employers-regarding-sick-employees) and [Mijn zieke werknemer](https://autoriteitpersoonsgegevens.nl/nl/onderwerpen/werk-en-uitkering/mijn-zieke-werknemer).
- **How sure:** I read the text of these pages through a search engine on 22 Dec. The site refused direct access (403), and I saw no date on the pages. Whether the 2016 policy rules were formally replaced I could not confirm; wetten.nl did not load. The lesson does not depend on that, because it cites no rule. Someone should open the page once in a browser before this wave ships.
- Add "In Nederland" (H9), because the English reader may work elsewhere.
- The parts did not say whom to go to in danger, for harassment, or when the learner himself is pressed. H2 and H4 repair that.

## Ruling on point 4: keep five parts, append `r4` and `r5`

**The writer of `dialogue` is right, and so is the writer of `perf.behaviour`.** The difference is whether the lesson teaches something the old one did not.

- **What the design promises.** Progress, boxes and schedule move along; nothing is lowered or deleted. A question added to an old lesson is asked when he takes the lesson again, and until then that level does not count as "owned". That is in the plain-words section for Merijn and next to the answered decision M2, with `perf.kpis.steer#r4` as the example. So appending keeps the promise.
- **Why it is right here.** The old lesson told him to look at "six to eight points" and said nothing about a red number without a signal. The new part 3 is the only place in the subject that teaches what you then say. A learner who passed the old lesson does not know this. Calling the level "owned" would be untrue.
- **Why four parts are right in `perf.behaviour`.** Its writer reports the same four questions and mostly the same content in smaller pieces, so there is nothing new to prove.
- **What it costs.** Someone who owned the old lesson sees this level as passed, not owned, until he repeats it. The lesson stays passed, the levels stay open and no XP or box is lost. One extra slot costs the same as two, so dropping only `r4` gains nothing.

**What must be done now:** name `r4` and `r5` as appended in the brief of wave 7 (design 5.5, step 3), set `questions` to 6 in the index, and do not seed them in the alias block. Add one line to section 3 of the proposal: "`dialogue` gets two appended slots, `r4` and `r5`, because part 3 is new."

**If the parts are merged after all,** these are the changes, all of them. The result was checked with `checkParts` and has no errors; b21 to b23 stay literal.

| New part | Teach | Why and "Snap ik niet" | Asks |
|---|---|---|---|
| `facts` Eerst de feiten / Facts first, with the flow picture | the two blocks below | `facts` second, `nosignal` first | r0, c2, c3 |
| `cause` De eigenaar zoekt de oorzaak / The owner looks for the cause | the two blocks below | why: `owner` first, `cause` second; simpler: `owner` first, `cause` second | r2, c0, c1 |
| `example` Een voorbeeld: storm of materiaal / An example: storm or materials | none, only the example | none | r3 |
| `agreement` | unchanged | unchanged | r1, c4 |

- Delete `r4`. Move `r5` (as repaired in D1) to practice in the place of `c2`, and delete the old `c2`. `questions` is then 4.
- Lost: the practice of not naming your own idea, the reply to "moet ik nu uitleggen", and any review of the no-signal rule, since practice questions do not come back in reviews.

- `facts` block 1, nl: In deze les ben je junior Lean-consultant bij een klant. Je helpt bij het weekgesprek; niemand daar werkt voor jou.\n\nEen prestatiegesprek heeft drie stappen: feiten, oorzaak, afspraak. Eerst de feiten: is dit een echte verandering of een gewone week? Dat zie je aan een grafiek met grenzen. Bij een signaal controleer je eerst de telling. Wordt de data betwist, los dan eerst de data op, anders wordt het overleg een discussie over de data.
- `facts` block 2, nl: Geen signaal? Zeg dat: “Binnen de gewone schommeling, deze week geen actie.” Vraag niet naar een oorzaak. Is het niveau te laag, spreek dan af wie het meeneemt naar een verbeterproject.\n\nTe weinig weken, minder dan ongeveer tien? Spreek af wie de grafiek regelt en wanneer jullie weer kijken. Eén ernstig geval bespreek je altijd. Is een afgesproken grens overschreden, begin dan bij die afspraak.
- `facts` block 1, en: In this lesson you are a junior Lean consultant at a client. You help with the weekly talk; nobody there works for you.\n\nA performance conversation has three steps: facts, cause, commitment. Facts first: is this a real change or a normal week? A chart with limits shows you. On a signal, check the count first. If the data is disputed, fix the data first, or the meeting turns into an argument about the data.
- `facts` block 2, en: No signal? Say so: “Within normal variation, no action this week.” Do not ask for a cause. If the level is too low, agree who takes it to an improvement project.\n\nToo few weeks, fewer than about ten? Agree who arranges the chart and when you look again. One serious case is always discussed. If an agreed line was crossed, start from that agreement.
- `cause` block 1, nl: Laat de eigenaar van het cijfer eerst praten. Stel een open vraag, een vraag waar je geen ja of nee op kunt zeggen: “Waar bleven de klussen hangen?” Is het antwoord kort, wacht dan even en vraag door op zijn woorden. Beantwoord je eigen vraag niet.
- `cause` block 2, nl: Houd een eenmalige oorzaak, die niet terugkomt, zoals een storm, apart van een patroon, een oorzaak die steeds terugkomt, zoals materiaal dat elke maandag te laat is. Op een patroon maak je een afspraak.\n\nLigt de eerste verklaring buiten het team, accepteer dat deel en vraag welk deel er wel binnen lag.
- `cause` block 1, en: Let the owner of the number speak first. Ask an open question, one that can’t be answered with yes or no: “Where did the jobs get stuck?” If the answer is short, wait a moment and ask on from his own words. Do not answer your own question.
- `cause` block 2, en: Separate a one-off, a cause that won’t come back, like a storm, from a pattern, a cause that keeps returning, like materials late every Monday. You make a commitment on a pattern.\n\nIf the first explanation is outside the team, accept that part and ask which part was inside it.

## `purpose`: Een gesprek over een cijfer

### P1. Important. The pushback line answers words the learner did not say

The scene teaches him to leave out the coach’s words. Bram then asks who said exactly those words, so the reply only makes sense if the learner failed. The model answer also dodges Bram’s question about the coach, and “Ik tel drie van de zes” is not how a captain talks to a teammate.

- **nl**
  - Old: Wie zegt er dat ik er met de pet naar gooi? De trainer zeker.
  - New: Heeft de trainer je soms gestuurd?
- **nl**
  - Old: Het gaat me niet om een etiket. Ik tel drie van de zes. Dat anderen ook wel eens niet komen, kan kloppen, en daar kijk ik ook naar. Nu wil ik weten hoe het met jou zit en welke trainingen je wel haalt.
  - New: Hij begon erover, dat klopt. Maar ik vraag het ook voor mezelf: je was er drie van de zes keer niet en we missen je. Anderen spreek ik ook aan als ze vaak weg zijn. Hoe zit het bij jou, en welke trainingen lukken wel?
- **nl**
  - Old: Neemt het etiket niet over en gaat niet over de trainer discussiëren
  - New: Is eerlijk over de trainer, maar herhaalt zijn oordeel niet
- **en**
  - Old: Who says I can’t be bothered? The coach, I suppose.
  - New: Did the coach send you?
- **en**
  - Old: I am not after a label. I count three out of six. That others sometimes do not come either may well be true, and I will look at that too. Right now I want to know how it is with you and which sessions you can make.
  - New: He brought it up, that’s true. But I’m asking for myself too: you missed three out of six and we miss you out there. I talk to the others as well when they’re away a lot. What’s going on with you, and which sessions can you make?
- **en**
  - Old: Does not take over the label and does not argue about the coach
  - New: Is honest about the coach, but does not repeat his judgement

### P2. Important. The worked example looks for a cause after one weekly number

“Vorige week 7 van de 10” is a weekly figure, and the model sentence goes straight to what held up the other 3. The rule for red, and the next lesson, first ask whether this is more than a normal week. One sentence repairs it without teaching limits at Basis.

- **nl**
  - Old: Welk soort gesprek is dit? Je wilt het resultaat verbeteren, niet Ron beoordelen.
  - New: Je hebt vooraf nagekeken dat dit geen gewone week is. Hoe je dat doet, komt in de volgende les.\n\nWelk soort gesprek is dit? Je wilt het resultaat verbeteren, niet Ron beoordelen.
- **en**
  - Old: Which kind of talk is this? You want to improve the result, not judge Ron.
  - New: You checked beforehand that this is not a normal week. How you do that comes in the next lesson.\n\nWhich kind of talk is this? You want to improve the result, not judge Ron.

### P3. Minor. The table says the fact is “about Ron”

The lesson teaches that a fact is about the work. The header “over Ron” above the fact row says the opposite. Also change the header in `talk.pictures.js` to `L('what you can say', 'wat je kunt zeggen')`; the new sentence contains that label.

- **nl**
  - Old: In de tabel staat per soort wat er over Ron gezegd kan worden.
  - New: In de tabel staat per soort wat je kunt zeggen.
- **nl**
  - Old: elk met de zin die daar over Ron bij hoort.
  - New: elk met een zin die erbij hoort.
- **en**
  - Old: The table shows per kind what can be said about Ron.
  - New: The table shows what you can say for each kind.
- **en**
  - Old: each with the matching sentence about Ron.
  - New: each with a matching sentence.

### P4. Minor. nl `r1`: the explanation quotes an option that is not there, and nl and en differ

The nl option talks about pallets; its explanation and the English say “niet serieus genoeg”.

- **nl**
  - Old: Die ploeg denkt te weinig aan de pallets die weg moeten
  - New: Die ploeg neemt de orders niet serieus genoeg
- **en**
  - Old: That crew does not take it seriously enough
  - New: That crew does not take the orders seriously enough

### P5. Minor. English that reads as translated

Nobody says these at work.

- **en**
  - Old: “How far are you?”
  - New: “How far along are you?”
- **en**
  - Old: “I find you not good enough this quarter.”
  - New: “You haven’t been good enough this quarter.”
- **en**
  - Old: I want to understand what is going on and see what does work. What is in the way?”
  - New: I’d like to know what’s going on, and which sessions you can make. What’s getting in the way?”
- nl: no change.

## `dialogue`: Feiten, oorzaak, afspraak

### D1. Important. The key of `r5` says the target is too low

“Als 85% te weinig blijft” / “If 85% stays too little” is about the target, not the result. The team is at 84% on average against 85%. As written the key is wrong. The stem also needs the average, or the learner cannot see that the level is the issue. “Orders” becomes “klussen”, as in the rest of the lesson.

- **nl**
  - Old: Het weekcijfer is rood: 81%, doel 85%. De grenzen zijn ongeveer 76 en 92% en er is geen lange reeks.
  - New: Het weekcijfer is rood: 81%, doel 85%. Het gemiddelde is 84%, de grenzen zijn ongeveer 76 en 92% en er is geen lange reeks.
- **nl, twice**
  - Old: “Dit is een gewone week. Als 85% te weinig blijft, wie pakt dat als verbetering op?”
  - New: “Dit is een gewone week. Gemiddeld zitten we net onder de 85%: wie pakt dat op?”
- **nl**
  - Old: “We zetten een extra controle op de orders, dan komt het vanzelf wel weer goed.”
  - New: “We zetten een extra controle op de klussen, dan komt het vanzelf wel weer goed.”
- **en**
  - Old: The weekly number is red: 81%, target 85%. The limits are about 76 and 92% and there is no long run.
  - New: The weekly number is red: 81%, target 85%. The average is 84%, the limits are about 76 and 92% and there is no long run.
- **en, twice**
  - Old: “This is a normal week. If 85% stays too little, who takes it up as an improvement?”
  - New: “This is a normal week. On average we’re just under the 85%: who’ll take that on?”
- **en**
  - Old: “We’ll put an extra check on the orders, then it will surely sort itself out again.”
  - New: “We’ll put an extra check on the jobs, then it will surely sort itself out again.”

### D2. Important. The rule for red says: on a signal, check the count first

The shared block has that step before the search for a cause. The lesson goes from signal to cause, in the text and in the example.

- **nl**
  - Old: Dat zie je aan een grafiek met grenzen (de les “Signaal en ruis in het overleg”).
  - New: Dat zie je aan een grafiek met grenzen (de les “Signaal en ruis in het overleg”). Is er een signaal, controleer dan eerst of er goed geteld is.
- **nl**
  - Old: Dat ligt onder de ondergrens, dus er is een signaal.
  - New: Dat ligt onder de ondergrens, dus er is een signaal. De telling klopt, dat heb je nagekeken.
- **en**
  - Old: A chart with limits shows you (the lesson “Signals and noise in the review”).
  - New: A chart with limits shows you (the lesson “Signals and noise in the review”). If there is a signal, first check that the count is right.
- **en**
  - Old: That is below the lower limit, so there is a signal.
  - New: That is below the lower limit, so there is a signal. You checked the count, and it is right.

### D3. Minor. `c2`: “weer rood” makes the key incomplete

A team that is red again and again may have a level that is too low, and then stopping at “past bij wat jullie normaal halen” breaks the rule in this same part.

- **nl**
  - Old: Een teamleider zegt: “Ik heb weer rood. Moet ik nu uitleggen wat er mis was?”
  - New: Een teamleider zegt: “Ik sta deze week op rood. Moet ik nu uitleggen wat er mis was?”
- **en**
  - Old: A team lead says: “I’m red again. Do I have to explain now what went wrong?”
  - New: A team lead says: “I’m red this week. Do I have to explain now what went wrong?”

### D4. Minor. No sentence for “too early to tell”, and “actiegrens” is not explained

The shared block gives the note. This lesson owns what you say, so give the sentence.

- **nl**
  - Old: Is een afgesproken actiegrens overschreden, begin dan bij wat er is afgesproken.
  - New: Is er vooraf een grens afgesproken waarbij je iets doet, en is die overschreden, begin dan bij die afspraak.
- **nl**
  - Old: spreek dan af wie de grafiek regelt en wanneer jullie weer kijken.
  - New: spreek dan af wie de grafiek regelt en wanneer jullie weer kijken: “Dit is nog te vroeg om te zeggen. Sara maakt de grafiek, begin maart kijken we weer.”
- **en**
  - Old: If an agreed action line was crossed, start from what was agreed.
  - New: If you agreed beforehand on a line where you act, and it was crossed, start from that agreement.
- **en**
  - Old: agree who arranges the chart and when you look again.
  - New: agree who arranges the chart and when you look again: “It’s too early to tell. Sara will make the chart, and we’ll look again in early March.”

### D5. Minor. The lesson never lets the learner hear a finished agreement

The old example ended with one; the new one stops before it. This sentence does not give away `r1` or `c4`.

- **nl**
  - Old: Vraag: “Wie doet wat, op welke dag?” Begin
  - New: Vraag: “Wie doet wat, op welke dag?” Het antwoord klinkt bijvoorbeeld zo: “Ahmed zet maandag twee reservepompen klaar. Volgende week kijken we of er nog klussen op stilvielen.” Begin
- **en**
  - Old: Ask: “Who does what, on which day?” Start
  - New: Ask: “Who does what, on which day?” The answer sounds like this, for example: “Ahmed puts out two spare pumps on Monday. Next week we’ll see whether any jobs still stopped for lack of one.” Start

### D6. Minor. Explanations that quote words not in the options; `r1` is not true

In `r1` the third and fourth option do have a moment, so “niks daarvan” is wrong.

- **nl**
  - Old: De andere hebben niks daarvan.
  - New: De andere noemen geen eigenaar en niets wat je kunt nakijken.
- **nl**
  - Old: Bij “zou je moeten weten” gaat hij zich verdedigen.
  - New: Zeg je dat hij het eigenlijk moet weten, dan gaat hij zich verdedigen.
- **nl**
  - Old: “Binnenkort” en “beter opletten” kun je niet controleren
  - New: “Binnenkort” en “wat meer aandacht” kun je niet controleren
- **en**
  - Old: The others have none of these.
  - New: The others name no owner and nothing you can check.
- **en**
  - Old: With “never mind” he thinks it is finished. With “you ought to know” he starts defending himself.
  - New: With “no worries” he thinks it is finished. Tell him he ought to know and he starts defending himself.
- **en**
  - Old: “Soon” and “pay attention” cannot be checked
  - New: “Soon” and “some more attention” cannot be checked

### D7. Minor. The model answer of the situation has no road for “no signal”

It says what happens if it is a signal and leaves the other half open, which is the new part of the lesson.

- **nl**
  - Old: Is het een signaal, dan stel ik de teamleider open vragen over waar orders bleven hangen.
  - New: Is het een signaal, dan stel ik de teamleider open vragen over waar orders bleven hangen. Zo niet, dan vraag ik wie het niveau als verbetering oppakt.
- **en**
  - Old: If it is a signal, I ask the team leader open questions about where orders got stuck.
  - New: If it is a signal, I ask the team leader open questions about where orders got stuck. If not, I ask who takes on the level as an improvement.

### D8. Minor. English part title differs from the Dutch

The Dutch asks what you say.

- **en**
  - Old: No signal: what then?
  - New: No signal: what do you say?
- nl: no change.

## `stuck`: Als het gesprek vastloopt

### S1. Important. “Niemand weet het” may mean there is nothing to find

The lesson below teaches: no signal, no search for a cause. Here the learner goes looking anyway. He should first check that there is something to look for.

- **nl**
  - Old: “Ik weet het niet” is vaak gewoon waar. Stop dan met vragen aan tafel en ga samen kijken
  - New: “Ik weet het niet” is vaak gewoon waar. Kijk eerst of er wel een signaal was: zo niet, dan is er misschien geen aparte oorzaak. Is dat er wel, stop dan met vragen aan tafel en ga samen kijken
- **en**
  - Old: “I don’t know” is often simply true. Then stop asking at the table and go and look together
  - New: “I don’t know” is often simply true. First check that there was a signal: if not, there may be no separate cause. If there was, stop asking at the table and go and look together

### S2. Important. The two sentences for someone who defends himself would make it worse

“We zijn nu aan het verdedigen” and “We zijn nu aan het uitleggen waarom het niet aan jou ligt” sound like sarcasm: everybody knows who “we” is. Nobody on a shop floor says them. The learner needs a sentence that takes the blame off the table.

- **nl**
  - Old: Stop met argumenten en zeg wat je ziet gebeuren: “We zijn nu aan het uitleggen waarom het niet aan jou ligt. Dat was niet mijn bedoeling.”
  - New: Stop met argumenten en haal de schuld van tafel: “Volgens mij klinkt het alsof ik jou de schuld geef. Dat bedoel ik niet.”
- **nl, twice**
  - Old: “We zijn nu aan het verdedigen. Ik wil samen zorgen dat er minder blijft liggen.”
  - New: “Het gaat me niet om schuld. Wat helpt om er volgende week minder te laten liggen?”
- **nl**
  - Old: “Zal ik de orders voortaan zelf nalopen, dan heb je dit gedoe niet meer?”
  - New: “Zal ik de orders voortaan zelf nalopen, dan heb jij dit gedoe niet meer?”
- **nl**
  - Old: Neem je de planning over, dan hoort hij dat je hem niet vertrouwt.
  - New: Loop je de orders zelf na, dan hoort hij dat je hem niet vertrouwt.
- **en**
  - Old: Stop arguing and say what you see happening: “We are now explaining why it is not your fault. That was not my intention.”
  - New: Stop arguing and take the blame off the table: “I think it sounds as if I’m blaming you. That’s not what I mean.”
- **en, twice**
  - Old: “We are now defending. I want us to make sure less gets stuck.”
  - New: “I’m not after blame. What would help us to get fewer of them stuck next week?”
- **en**
  - Old: “Shall I chase the orders myself from now on?”
  - New: “Shall I chase the orders myself from now on, so you’re rid of this hassle?”
- **en**
  - Old: Take over the planning and he hears that you do not trust him.
  - New: Chase the orders yourself and he hears that you do not trust him.

### S3. Important. The model answer takes the problem over from Kees

The rubric says he must not. English says “I will set up half an hour with them”; Dutch says “Wel regel ik met jou”. In `c1` Kees arranges the talk.

- **nl**
  - Old: Wel regel ik met jou een halfuur met hen erbij. Neem een late order mee als voorbeeld. Past donderdag om tien uur?
  - New: Vraag jij ze voor een halfuur, dan zit ik erbij. Neem een late order mee als voorbeeld. Lukt donderdag om tien uur?
- **en**
  - Old: I will set up half an hour with them, with you there. Bring one late order as an example. Does Thursday at ten suit you?
  - New: You ask them for half an hour, and I’ll be there too. Bring one late order as an example. Would Thursday at ten work?

### S4. Minor. Explanations that quote words not in the options

- **nl**
  - Old: Bij “volgende punt” en “we kijken wel” weet de ander
  - New: Bij “het volgende punt” en “we kijken nog wel” weet de ander
- **nl**
  - Old: Met “komt vanzelf goed” gaat zijn zorg niet weg.
  - New: Zeg je dat het vanzelf goed komt, dan gaat zijn zorg niet weg.
- **en**
  - Old: With “leave it” he learns that nothing is needed.
  - New: With “let it rest” he learns that nothing is needed.
- **en**
  - Old: With “it will sort itself out” his worry does not go away.
  - New: Tell him it will sort itself out and his worry does not go away.

### S5. Minor. English: “continue with two people” is not what you say

“Met z’n tweeën” is “just the two of you”.

- **en**
  - Old: stop and set a time, or continue with two.
  - New: stop and set a time, or carry on with just the two of you.
- **en**
  - Old: stop and set a time, or continue with two people. Say out loud
  - New: stop and set a time, or carry on with just the two of you. Say out loud
- **en**
  - Old: or continuing later with two people.
  - New: or carrying on later with just the two of you.
- **en**
  - Old: stop with a time, or continue with two people?
  - New: stop and set a time, or carry on with just the two of you?
- **en**
  - Old: or the talk has brought nothing
  - New: or the talk was a waste of time
- nl: no change.

## `person`: Gaat dit over het werk of over de persoon?

### H1. Important. `r3`: a man with a heart problem who sleeps badly, standing at a machine

The part itself says immediate danger is reported at once. In this scene “Dat moet ik aan Sandra doorgeven” can be defended, and the key could teach silence where someone may get hurt. Take the danger out of the question. The old key is also cold (“Ik noteer niets”, “I note nothing”), so nobody would say it.

- **nl**
  - Old: Hans zegt aan de machine: “Eerlijk gezegd slaap ik slecht, ik heb iets met mijn hart.” Wat zeg je?
  - New: Bij de koffie zegt Hans: “Eerlijk gezegd gaat het niet zo goed. Ik loop in het ziekenhuis.” Wat zeg je?
- **nl**
  - Old: “Wat vervelend voor je. Wat zegt de dokter ervan, en mag je dan eigenlijk wel werken?”
  - New: “Wat vervelend voor je. Wat zeggen de artsen ervan, en mag je dan eigenlijk wel werken?”
- **nl, twice**
  - Old: “Dank dat je het zegt. Ik noteer niets. Moet Sandra het weten, dan vertel jij het.”
  - New: “Dat is niet niks. Ik schrijf het niet op, en of Sandra het hoort, bepaal jij.”
- **nl**
  - Old: “Dat moet ik aan Sandra doorgeven, dan kan ze er rekening mee houden.”
  - New: “Wat naar. Ik zeg het even tegen Sandra, dan kan ze rekening met je houden.”
- **nl**
  - Old: “Daar ga ik niet over. Laten we weer naar de machine gaan kijken.”
  - New: “Daar ga ik niet over. Zullen we het weer over de nachtdienst hebben?”
- **nl**
  - Old: Vraag je naar de dokter, dan ga je over zijn gezondheid.
  - New: Vraag je naar de artsen, dan moet hij over zijn ziekte praten terwijl hij dat misschien niet wil.
- **en**
  - Old: Hans says at the machine: “To be honest I sleep badly, I have a problem with my heart.” What do you say?
  - New: Over coffee Hans says: “To be honest, I’m not doing so well. I’m being treated in hospital.” What do you say?
- **en**
  - Old: “I’m sorry to hear that. What does the doctor say, and are you actually allowed to work?”
  - New: “I’m sorry to hear that. What do the doctors say, and are you actually allowed to be at work?”
- **en, twice**
  - Old: “Thank you for telling me. I note nothing. If Sandra needs to know, you tell her.”
  - New: “That’s a lot to deal with. I won’t write it down, and whether Sandra hears is up to you.”
- **en**
  - Old: “I will have to pass that on to Sandra, so that she can take account of it at work.”
  - New: “That’s rough. I’ll have a quick word with Sandra, so she can take it into account.”
- **en**
  - Old: “That’s not for me. Let’s go and look at the machine again.”
  - New: “That’s not for me. Shall we get back to talking about the night shift?”
- **en**
  - Old: Ask about the doctor and you go into his health.
  - New: Ask about the doctors and he has to talk about his illness when he may not want to.

### H2. Important. Danger and help: the text does not say whom to tell

“Meld je dat meteen” has no address and stands right after “geef het niet door”. A junior needs to know who. The same block now also names the company doctor, and the confidential adviser for harassment, in line with the wording of the joint review; the detail stays in `perf.behaviour.confidence`.

- **nl**
  - Old: Wil hij dat zijn leidinggevende het weet, dan vertelt hij het zelf. Is er direct gevaar, dan meld je dat meteen. Wat je met iets vertrouwelijks doet, staat in de les “Wat doe je met wat je hoort?”. Dit is geen juridisch advies.
  - New: Wil hij dat zijn leidinggevende het weet, dan vertelt hij het zelf. Zoekt hij hulp, dan kan hij ook naar de bedrijfsarts.\n\nIs er nu gevaar, bijvoorbeeld omdat iemand onwel wordt bij een machine, roep dan meteen de bhv’er en de leidinggevende op de vloer. Vertel wat zij nodig hebben om te helpen.\n\nVertelt iemand over pesten of intimidatie, wijs dan op de vertrouwenspersoon (de les “Wat doe je met wat je hoort?”). Dit is geen juridisch advies.
- **en**
  - Old: If he wants his manager to know, he tells her himself. If there is immediate danger, report that at once. What to do with something told in confidence is in the lesson “What do you do with what you hear?”. This is not legal advice.
  - New: If he wants his manager to know, he tells her himself. If he wants help, he can also go to the company doctor.\n\nIf there is danger now, for example because someone becomes unwell at a machine, call the first-aider and the supervisor on the floor at once. Tell them what they need to know to help.\n\nIf someone tells you about bullying or harassment, point to the confidential adviser (the lesson “What do you do with what you hear?”). This is not legal advice.

### H3. Important. “Regels die elke organisatie zelf invult” is wrong

Privacy rules on staff data are law, and they also bind the consultant who handles the table. `pm.measure.people` already teaches that. Saying each organisation fills them in invites “the client said it was fine”.

- **nl**
  - Old: Voor gegevens over personen gelden regels die elke organisatie zelf invult. Die hoef jij niet te kennen, wel te weten bij wie je moet zijn.
  - New: Voor gegevens over personen gelden wettelijke regels, ook voor jou. Je hoeft ze niet uit je hoofd te kennen, wel te weten wie je vraagt voordat je begint.
- **en**
  - Old: Data about people come with rules that each organisation fills in itself. You do not need to know them, but you do need to know who to go to.
  - New: The law sets rules for data about people, and they apply to you too. You need not know them by heart, but you do need to know who to ask before you start.

### H4. Important. Nobody is named for the learner himself

A plant manager presses a junior to write a name in a report. The lesson sends Sandra to HR, but the junior stands alone. He has a project lead of his own.

- **nl**
  - Old: Je houdt geen dossier over Hans bij en je zegt niet wie er weg moet.
  - New: Je houdt geen dossier over Hans bij en je zegt niet wie er weg moet. Blijft Sandra aandringen, bel dan je eigen projectleider voordat je iets opschrijft.
- **en**
  - Old: You keep no file on Hans and you do not say who should go.
  - New: You keep no file on Hans and you do not say who should go. If Sandra keeps pressing, call your own project lead before you write anything down.

### H5. Important. Part 1 sends him to compare people before part 3 says to ask first

“Halen anderen het ook niet?” invites a list per name, which is exactly what needs HR and sometimes the works council.

- **nl**
  - Old: Halen anderen het onder die omstandigheden ook niet, dan ligt het waarschijnlijk aan het werk.
  - New: Kijk per dienst of per soort order, niet per naam. Gaat het onder die omstandigheden bij anderen ook mis, dan ligt het waarschijnlijk aan het werk.
- **en**
  - Old: If others do not manage it either under those circumstances, it probably lies in the work.
  - New: Look per shift or per kind of order, not per name. If it goes wrong for others too under those circumstances, it probably lies in the work.

### H6. Important. `r4`: the second option can be defended

A table made to improve the process may not simply be used for a personnel matter. “Gebruik ze liever niet voor dit doel” is what a privacy officer would say. Settle that in the stem and the text, and replace the option.

- **nl**
  - Old: Sandra wil jouw tabel over de nachtdienst naar HR sturen. Welke zin zet je erbij?
  - New: HR vindt het goed dat jouw tabel over de nachtdienst wordt meegestuurd. Welke zin zet je erbij?
- **nl**
  - Old: “Deze cijfers zijn vertrouwelijk, gebruik ze liever niet voor dit doel.”
  - New: “’s Nachts zijn er meer storingen, dus aan Hans kan het niet liggen.”
- **nl**
  - Old: “Liever niet gebruiken” zegt niet waarom.
  - New: “Meer storingen” is een verklaring die niet in de tabel staat, dus HR trekt een conclusie die niemand heeft nagekeken.
- **nl**
  - Old: Wordt het een personeelszaak, draag dan over aan zijn leidinggevende of HR.
  - New: Wordt het een personeelszaak, draag dan over aan zijn leidinggevende of HR. Een tabel die je voor het proces maakte, stuur je niet zomaar mee: vraag HR eerst of dat mag.
- **en**
  - Old: Sandra wants to send your table about the night shift to HR. Which sentence do you add?
  - New: HR agrees that your table about the night shift can be sent along. Which sentence do you add?
- **en**
  - Old: “These numbers are confidential, please rather not use them for this.”
  - New: “There are more breakdowns at night, so it cannot be down to Hans.”
- **en**
  - Old: “Rather not use” does not say why.
  - New: “More breakdowns” is an explanation that is not in the table, so HR draws a conclusion nobody has checked.
- **en**
  - Old: If it becomes a personnel matter, hand it over to his manager or HR.
  - New: If it becomes a personnel matter, hand it over to his manager or HR. Do not just send along a table you made for the process: ask HR first whether that is allowed.

### H7. Important. The model answer sends Sandra to ask Hans about his health

Sandra thinks he is ill. “Praat dan zelf met hem” points a manager to a question she may not ask either. HR and the company doctor are the route.

- **nl**
  - Old: Maak je je zorgen, praat dan zelf met hem en haal HR erbij.
  - New: Maak je je zorgen, vraag dan HR hoe je dat goed aanpakt, eventueel met de bedrijfsarts.
- **nl**
  - Old: Verwijst naar haar eigen gesprek en HR en biedt wel iets concreets
  - New: Verwijst voor de zorgen naar HR en biedt wel iets concreets
- **en**
  - Old: If you are worried, talk to him yourself and bring in HR.
  - New: If you are worried, ask HR how to handle that properly, with the company doctor if needed.
- **en**
  - Old: Points to her own talk and HR, and still offers something concrete
  - New: Points to HR for the worry, and still offers something concrete

### H8. Important. `r1`: two wrong options are plain rude

“Je snapt niet hoe je deze stap doet, hè?” is ruled out by tone alone. These two are what a well-meaning manager says, and they do fill in the answer.

- **nl**
  - Old: “Je snapt niet hoe je deze stap doet, hè?”
  - New: “Zal ik je een training aan de machine geven, zodat het sneller gaat?”
- **nl**
  - Old: “Waarom doe je niet gewoon beter je best aan de machine?”
  - New: “Komt het door je tempo dat de kleine series blijven liggen?”
- **nl**
  - Old: Bij “hè” en “je best” hoort hij het oordeel al, dus verdedigt hij zich of zwijgt.
  - New: Met de training is al besloten dat hij het niet kan, en bij “je tempo” hoort hij een oordeel. Dan zegt hij ja om ervan af te zijn, of hij verdedigt zich.
- **en**
  - Old: “You don’t get how that step should go, do you?”
  - New: “Shall I give you some training at the machine, so it goes faster?”
- **en**
  - Old: “Why don’t you just do your best?”
  - New: “Is it your pace that leaves the small batches waiting?”
- **en**
  - Old: In “do you?” and “your best” he already hears the verdict, so he defends himself or goes quiet.
  - New: The training already decides that he cannot do it, and in “your pace” he hears a verdict. Then he says yes to be rid of it, or he defends himself.

### H9. Minor. The sick-call sentence is Dutch law, and a normal “how are you” must stay allowed

See ruling 3. “Nooit vragen” without this makes a junior cold.

- **nl**
  - Old: Ook zijn werkgever mag bij een ziekmelding niet vragen wat hij heeft
  - New: In Nederland mag ook zijn werkgever bij een ziekmelding niet vragen wat hij heeft
- **nl**
  - Old: Ook niet vriendelijk, en ook niet als je denkt dat het helpt.
  - New: “Hoe gaat het?” mag natuurlijk. Wat iemand heeft, vraag je niet, ook niet als je denkt dat het helpt.
- **en**
  - Old: Even his employer may not ask what is wrong when he calls in sick
  - New: In the Netherlands even his employer may not ask what is wrong when he calls in sick
- **en**
  - Old: Not kindly either, and not if you think it helps.
  - New: “How are you?” is fine, of course. You do not ask what someone has, not even if you think it helps.

### H10. Minor. `c2`: Hans asks for help, and the key offers it without asking him

Going to Sandra is itself a signal, so he decides. The stem also says what “it” is, because the question reads poorly alone.

- **nl**
  - Old: Hans zegt daarna: “Zeg jij het maar tegen haar, ik durf niet.” Wat zeg je?
  - New: Hans zegt daarna over zijn ziekte: “Zeg jij het maar tegen Sandra, ik durf niet.” Wat zeg je?
- **nl, twice**
  - Old: “Dat verhaal is van jou. Ik kan haar wel vragen of ze tijd voor je heeft.”
  - New: “Dat vertel je beter zelf. Zal ik vragen of ze vandaag tijd voor je heeft?”
- **nl**
  - Old: Bij “met niemand praten” blijft hij ermee zitten. Ook “hij heeft het zwaar” is doorgeven
  - New: Zeg je dat hij met niemand hoeft te praten, dan blijft hij ermee zitten. Ook zeggen dat hij het zwaar heeft, is doorgeven
- **en**
  - Old: Hans then says: “You tell her, I don’t dare.” What do you say?
  - New: Hans then says about his illness: “You tell Sandra, I don’t dare.” What do you say?
- **en, twice**
  - Old: “That story is yours. I can ask her whether she has time for you.”
  - New: “It’s better coming from you. Shall I ask if she has time for you today?”
- **en**
  - Old: With “not to anyone” he is left holding it. “He is having a hard time” is passing it on too
  - New: Tell him he need not talk to anyone and he is left holding it. Saying that he is having a hard time is passing it on too

### H11. Minor. Explanations that quote words not in the options

“Prima vent” and “Niet mee bemoeien” are left over from an earlier version.

- **nl**
  - Old: Bij “prima vent” voelt ze zich niet serieus genomen.
  - New: Bij “maak je er niet druk om” voelt ze zich niet serieus genomen.
- **nl**
  - Old: “Niet mee bemoeien” laat haar alleen met een gok over.
  - New: Met “succes ermee” staat ze er alleen voor en gaat ze gokken.
- **en**
  - Old: With “fine fellow” she feels she is not taken seriously.
  - New: With “do not worry about it” she feels she is not taken seriously.
- **en**
  - Old: “Not get involved” leaves her alone with a guess.
  - New: With “good luck” she is on her own and starts guessing.

### H12. Minor. English sentences that sound translated

- **en, twice**
  - Old: “I won’t keep that. If it worries you, it belongs with you and HR.”
  - New: “I won’t keep track of that. If it worries you, take it up with HR.”
- **en, twice**
  - Old: “I don’t give that verdict. I can show what the numbers do and don’t say.”
  - New: “That’s not for me to judge. I can show what the numbers do and don’t say.”
- nl: no change.

## For the next topics (feedback, agreements)

1. **Say each line aloud as the person, to the person.** If it describes the conversation ("we zijn nu aan het verdedigen"), rewrite it as something you would say to a colleague.
2. **Check every scene against the rule for red.** Before anyone asks for a cause, the text says there is a signal and the count is right, or that the talk is about the level.
3. **Try to defend each wrong option in good faith.** Take danger, privacy and an explicit request for help out of the scene unless they are the point. No rude options: write what a kind but mistaken colleague says.
4. **"Not your role" always comes with a name:** his manager, HR, the company doctor, the confidential adviser, the first-aider, or your own project lead when you are the one being pressed.
5. **Reread each explanation after changing an option.** Quote only words that are still there, in both languages.
6. **Pushback must also fit a learner who did it well.** And check that the model answer passes its own rubric.
7. **Old lessons:** append a recall slot only when the lesson teaches something the old one did not, and say so in the README. Otherwise keep the four slots and merge parts.
8. **Write the English from the situation, not from the Dutch sentence.**
