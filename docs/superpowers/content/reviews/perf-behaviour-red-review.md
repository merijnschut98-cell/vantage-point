# Review: perf.behaviour H3 `red` (hidden, askred, confidence, blame)

22 Dec 2026. Drafts at commit f9db23c, nl and en. Read in Dutch as the junior consultant first, then against the proposal, the neighbour lesson `redesign`, `pm.lead.safety`, the shared block and the twelve rules.

## Verdicts

| Lesson | Verdict | Why |
|---|---|---|
| `hidden` | **Ready after small edits** | Clear, kind and useful. Only minor repairs. |
| `askred` | **Changes needed** | Good lines to use tomorrow. Three explanations point at the wrong option, one question copies the example, and the junior makes himself the one to phone. |
| `confidence` | **Changes needed** | The most important lesson of the four. Danger and fraud do not say whom to go to, the harassment route has gaps, and two questions come before their teaching. |
| `blame` | **Changes needed** | Strong advice at the end. On the way there the learner passes on a confidence without asking, and the rule for red stops halfway. |

28 findings, 13 of them Important. All repairs are text edits. No lesson, part, id or slot changes; only some practice questions move to another part (N1, C4).

**How to read the edits.** `\n` is the line break as it stands inside the text. ⏎ is a new line in the file. "Twice" means that the text occurs as an option and as the answer or `close`; replace both. **Apply the edits per lesson, from top to bottom:** a few later edits use text that an earlier one has just changed.

**Checked by script:** all edits were applied to a copy of both drafts and the pictures file. Every old text was found the expected number of times, `checkParts` gives no errors, `lintQuestion` gives zero findings on every question, all picture labels occur in the lesson text, every quoted word in an explanation still stands in its question, and no explanation points at an option by place. The full `validate.js` does not read drafts.

## The seven points

1. **Natural Dutch.** Mostly good. "Meld het en ga door" and "Raar hoe?" are lines people say. Not good: "werkindeling" (N3), "lappen" (N1), "wat baart je zorgen" (A4), "werkt de klacht" (C10), and the telegram keys in C5, C6 and B5.
2. **Levels and borders.** Each level does what the proposal says and adds something. `askred` rightly leaves the first reaction to `pm.lead.safety`. The border with `redesign` holds: that lesson handles bent figures, this one what someone tells you. The border with `talk` holds too. The links to `perf.conversation.coach` and `perf.dashboards.owner` were missing (A5, B6).
3. **Danger, fraud, harassment.** See the ruling and C1 to C6. **One thing outside this topic:** `redesign` sends signs of fraud to "je eigen leidinggevende" / "your own lead" and danger to "de regels van het bedrijf". Use the same words there as in C1: the supervisor on the floor, and the learner's own project lead.
4. **Rule for red.** See the ruling and B3.
5. **Evidence.** All three claims are small enough and correctly limited. I checked them again through search results of the abstracts and summaries, not the full papers. Milliken: 40 interviews, most named reason is fear of being seen or labelled negatively: right. Minson: right, including the less liked asker with rare behaviour; "bekentenissen" is too heavy (A5). Edmondson: the study counted *detected* errors, so "meldden" says a little too much (B6). Craft is labelled in `blame` part 1 and in `hidden`; "begin met één team" now has the label too (B6).
6. **Questions.** Keys stand at positions 1 to 4 as 7, 6, 7 and 7. No typed answers. The 70-character key is `confidence` `r2` in Dutch (C7). Wrong explanations: A1, C5, C9. Before the teaching: N1, C4. Copies: A2, C8, B1. After the edits a few keys are still the longest by one to seven characters (such as `hidden` `r3` and `blame` `r1`); that is not a clue on a phone, so I left them.
7. **Pictures, nl and en.** The flow in `blame` matches the text and shows the signs before the advice. The table in `confidence` changes with C1. Language differences: N5, A6, C8 (`r3`), B7.

## Ruling on point 3: ask at the start who the confidential adviser is

**Right, but not complete. Keep it, and make it four questions (C3).** At the start of an assignment he asks:

1. to whom he reports danger;
2. where a suspicion of fraud goes;
3. who the confidential adviser at the client is, for the client's people;
4. who it is at his own firm, for himself.

And if there is no adviser, where people can go instead, for example HR. His own project lead helps him ask.

What the lesson must say about each kind of news:

| | At once | Never | Whom, at the client | Whom, at his own firm |
|---|---|---|---|---|
| Danger | say it now, keep people away, tell the person who told him | repair or test it himself, wait | supervisor on the floor; the first-aiders (bhv) in an emergency | his project lead afterwards, at once if nothing happens |
| Fraud | pass on what he saw or heard | dig, confront anyone | nobody directly; his project lead follows the client's rules | his project lead |
| Harassment | listen, name the adviser | confront the colleague, go to the team leader, promise silence for ever | their confidential adviser, or HR | his project lead or his own firm's adviser when it happens to him |

- **Law.** The lesson claims no legal duty, and that is right. Search results say that the Dutch bill that would oblige employers to have a confidential adviser ([35.592](https://www.eerstekamer.nl/wetsvoorstel/35592_initiatiefvoorstel_patijn)) is still in the Senate, with no start date. I read this in search results only. So "if there is none" is a real case, not a theoretical one. Check it once more before shipping, as the proposal asks.
- "Dit is geen juridisch advies" stays.

## Ruling on point 4: "level not good enough"

**Yes, it matters here. Put it back in one sentence (B3).** This lesson starts a trial with one team. Without that sentence "binnen normale schommeling" sounds like "good enough", and a team that is always too low never gets help. "Too early to tell" was missing as well, and that is exactly this lesson's case: a new trial of six weeks has fewer than about ten points. "Check the count first" may stay with the linked lesson. The block stays under 90 words.

## `hidden`: Waarom rood verborgen blijft

### N1. Minor. `c0` asks what people need before it is taught

`c0` stands in part 1, but part 2 teaches what fear and giving up need, and part 3 what the other two need. Move it to part 3. One of its lines is also the card sentence word for word, and “lappen” is not Dutch for telling on someone.

- **nl and en, part `reasons`:** `ask: ['r0', 'c0']` becomes `ask: ['r0']`
- **nl and en, part `fix`:** `ask: ['r2']` becomes `ask: ['r2', 'c0']`
- **nl**
  - Old: “Dat heb ik al zo vaak gezegd.”
  - New: “Ze doen er toch nooit iets mee.”
- **nl**
  - Old: “Ik wil Sanne niet lappen.”
  - New: “Ik wil Sanne er niet bij lappen.”
- **en**
  - Old: “I have said that so often.”
  - New: “They never do anything with it.”

### N2. Minor. The model answer uses facts the scene does not give

The scene does not name an order or a part; “order 412” comes from Noor’s example. The learner cannot say what he was not told.

- **nl**
  - Old: Je ziet dat planner Iris in het dagoverleg niets zegt over een order die op materiaal wacht en te laat dreigt te worden. Na het overleg staan jullie samen bij de koffie.
  - New: Op de planning zie je dat order 530 op een onderdeel wacht en te laat dreigt te worden. Planner Iris zegt er in het dagoverleg niets over. Na het overleg staan jullie samen bij de koffie.
- **nl**
  - Old: Ik zag dat order 412 nog op het onderdeel wacht. Ik wil je niet overvallen: maakt iets het lastig om dat in het overleg te zeggen?
  - New: Ik zag dat order 530 nog op een onderdeel wacht. Ik wil je niet overvallen, maar is het lastig om dat in het overleg te zeggen?
- **nl**
  - Old: Als ik dat zeg, krijg ik de hele zaal over me heen.
  - New: Als ik dat zeg, krijg ik de hele groep over me heen.
- **en**
  - Old: You notice that planner Iris says nothing in the daily stand-up about an order that is waiting for material and may be late. After the meeting you are both by the coffee.
  - New: The schedule shows that order 530 is waiting for a part and may be late. Planner Iris says nothing about it in the daily stand-up. After the meeting you are both at the coffee machine.
- **en**
  - Old: I saw order 412 is still waiting for that part. I don’t want to put you on the spot: is something making it hard to raise that in the meeting?
  - New: I saw order 530 is still waiting for a part. I don’t want to put you on the spot, but is it hard to raise that in the meeting?

### N3. Minor. “Werkindeling” means a work schedule

A Dutch reader thinks of shifts. The English “working division” is no better. The term is not worth learning; “moedeloos” is.

- **nl**
  - Old: Deze vier zijn een werkindeling, geen wet.
  - New: Deze vier zijn een handige indeling uit de praktijk, geen wet.
- **nl**
  - Old: { term: 'Werkindeling', def: 'Een handige manier om iets te ordenen, die je niet als bewezen regel mag zien.' }
  - New: { term: 'Moedeloos', def: 'Niet meer geloven dat iets verandert, en het daarom opgeven.' }
- **en**
  - Old: These four are a working division, not a law.
  - New: These four are a handy way to sort what you meet in practice, not a law.
- **en**
  - Old: { term: 'Working division', def: 'A handy way to sort things that you should not treat as a proven rule.' }
  - New: { term: 'Given up', def: 'No longer believing that anything will change, and so no longer trying.' }

### N4. Minor. The leak comparison does not work

The tap is closed, and still the cellar floods. The reader stops to puzzle.

- **nl**
  - Old: Zelf dichtdraaien is prima. Maar als je dat doet zonder de huisbaas te bellen, staat de kelder misschien al vol voor hij het weet.
  - New: Zet er gerust zelf een emmer onder. Maar bel ook de huisbaas. Hoort hij het pas na een maand, dan is de vloer verrot en kan hij veel minder doen.
- **en**
  - Old: Turning it off yourself is fine. But if you do that without calling the landlord, the cellar may already be full before he knows.
  - New: By all means put a bucket under it. But phone the landlord too. If he only hears about it after a month, the floor has rotted and there is far less he can do.

### N5. Minor. A straw man in the pre question, and one option that differs

Nobody picks “voor gek staat bij de baas”. In `r1` the second option says something else in English than in Dutch.

- **nl**
  - Old: Hij wil dat de teamleider voor gek staat bij de baas
  - New: Hij wacht tot iemand er in het overleg naar vraagt
- **en**
  - Old: He wants the team leader to look foolish to the boss
  - New: He is waiting for someone to ask in the meeting
- **en**
  - Old: He does not know this order is part of his planning
  - New: He does not know the order is in his plan
- **en**
  - Old: A list of the faults he still has to record in the system
  - New: A list of the faults he still has to tell the team leader

## `askred`: Vragen zodat het slechte nieuws komt

### A1. Important. Explanations point at options by their place, and point wrong

In `r1` “na de laatste twee” includes the right answer. In `r3` “na de eerste zin” is the right answer. In `c1` “met de laatste” is the right answer. In the “again” series the options move as well. Name the reaction instead. `r3` is repaired in A2.

- **nl**
  - Old: De planner gaat nadenken en noemt een order. Na de eerste zin zegt hij ja, na de laatste twee gaat hij zich verdedigen en houdt hij de rest voor zich.
  - New: De planner gaat nadenken en noemt een order. Neem je aan dat het klopt, dan zegt hij ja. Vraag je of hij wel goed controleerde of iets niet meldde, dan gaat hij zich verdedigen.
- **nl**
  - Old: Met de eerste zin stopt hij over de pomp. Met de tweede zegt hij de volgende keer niets. Met de laatste verlies je zijn kennis en neem je zijn melding over.
  - New: Je hoort nu wat hij weet. Stel je het een week uit, dan begint hij er niet meer over. Na een verwijt zegt hij de volgende keer niets. Neem je het over, dan mis je zijn kennis.
- **nl, twice**
  - Old: “Raar hoe? Wat hoor of zie je dan, en sinds wanneer?”
  - New: “Raar hoe? Wat hoor of zie je dan, en sinds wanneer is dat?”
- **en**
  - Old: The planner starts thinking and names an order. After the first sentence he says yes; after the last two he defends himself and keeps the rest to himself.
  - New: The planner starts thinking and names an order. Assume the plan holds and he says yes. Ask whether he checked well enough or left something out, and he defends himself.
- **en**
  - Old: After the first he drops the pump. After the second he says nothing next time. With the last you lose his knowledge and take over his report.
  - New: You now hear what he knows. Put it off for a week and he drops the subject. Blame him and he says nothing next time. Take it over and you miss what he knows.
- **en**
  - Old: “Surely you should have reported that pump a long time ago.”
  - New: “You really should have reported that pump long ago.”

### A2. Important. `r3` repeats the worked example just above it

Same leak, same team leader, same eleven o’clock. The learner copies instead of thinking. A new case, with wrong options a kind colleague could say.

- **nl**
  - Old: Een operator belde over een lek. Wat zeg je na je eerste reactie het beste tegen haar?
  - New: Een inpakker belt je omdat de etiketten loslaten. Je hebt hem al bedankt. Wat zeg je daarna het beste?
- **nl, twice**
  - Old: “Ik haal de teamleider erbij; voor elf uur hoor je van ons.”
  - New: “Ik zeg het nu tegen je teamleider. Voor twee uur hoor je van mij.”
- **nl**
  - Old: “Ik zorg er wel voor, ga jij maar gewoon verder met je werk.”
  - New: “Komt goed, ik zorg ervoor. Ga jij maar gewoon door met inpakken.”
- **nl**
  - Old: “Dat had je beter meteen bij de teamleider kunnen melden.”
  - New: “Wil je dit zelf even aan je teamleider melden? Die gaat erover.”
- **nl**
  - Old: “Meld het schriftelijk, dan kijken we er donderdag naar.”
  - New: “Ik zet het op de lijst, dan bespreken we het donderdag met iedereen.”
- **nl**
  - Old: Ze wacht rustig en belt een volgende keer weer. Na de eerste zin blijft ze gissen, na de derde belt ze niet meer en na de vierde hoort ze tot donderdag niets.
  - New: Hij weet wie het hoort en wanneer hij iets terughoort. Na “komt goed” blijft hij gissen. Stuur je hem door of laat je hem tot donderdag wachten, dan belt hij de volgende keer misschien niet.
- **en**
  - Old: An operator phoned about a leak. What is best to say to her after your first reaction?
  - New: A packer phones you because the labels are coming off. You have already thanked him. What is best to say next?
- **en, twice**
  - Old: “I am fetching the team leader; you will hear from us before eleven.”
  - New: “I’m telling your team leader now. You’ll hear from me before two.”
- **en**
  - Old: “I will look after it, you just carry on with your work.”
  - New: “It’ll be fine, I’ll see to it. You just carry on with the packing.”
- **en**
  - Old: “You had better have told the team leader about this straight away.”
  - New: “Could you tell your team leader yourself? It’s up to him.”
- **en**
  - Old: “Put it in the logbook and we will look at it on Thursday.”
  - New: “I’ll put it on the list, and we’ll go over it with everyone on Thursday.”
- **en**
  - Old: She waits calmly and phones again next time. After the first she keeps guessing, after the third she stops phoning, and after the fourth she hears nothing until Thursday.
  - New: He knows who will hear it and when he hears back. After “it’ll be fine” he keeps guessing. Send him elsewhere or make him wait until Thursday, and he may not phone next time.

### A3. Important. The junior makes himself the one to phone

“Bel me dan” sets up a reporting line to the consultant, past the team leader who has to decide. The situation has it right: they phone the team leader. In the example Yara needs a reason to phone you.

- **nl**
  - Old: Spreek vooraf af wanneer iemand belt: zodra hij begint te twijfelen, niet pas als hij zeker is. Maak dat concreet: “Denk je: dit haal ik misschien niet, bel me dan.”\n\nZeg er ook bij dat een keer voor niets bellen prima is. Anders wacht iemand toch tot hij zeker weet dat het misgaat.
  - New: Help de teamleider om vooraf af te spreken wanneer zijn mensen hem bellen: zodra ze twijfelen, niet pas als ze het zeker weten. Hij kan zeggen: “Denk je: dit haal ik misschien niet? Bel me dan.”\n\nHij zegt er ook bij dat een keer voor niets bellen prima is. Anders wachten ze toch tot het zeker misgaat.
- **nl**
  - Old: Operator Yara belt om tien uur: de vulmachine lekt en de avondorder komt in gevaar. Na je eerste reactie zeg je: “Ik haal nu de teamleider erbij.
  - New: Operator Yara krijgt haar teamleider niet te pakken en belt om tien uur jou: de vulmachine lekt en de avondorder komt in gevaar. Na je eerste reactie zeg je: “Ik ga hem nu zoeken.
- **en**
  - Old: Agree beforehand when someone phones: as soon as he starts to doubt, not only when he is certain. Make it concrete: “If you think: I may not make this, phone me.”\n\nSay too that one call for nothing is fine. Otherwise people still wait until they are sure it is going wrong.
  - New: Help the team leader agree beforehand when his people phone him: as soon as they have doubts, not only once they are certain. He can say: “If you think you may not make it, phone me.”\n\nHe also says that a call for nothing now and then is fine. Otherwise they still wait until it has certainly gone wrong.
- **en**
  - Old: Operator Yara phones at ten: the filling machine is leaking and the evening order is in danger. After your first reaction you say: “I am getting the team leader now.
  - New: Operator Yara cannot reach her team leader and phones you at ten: the filling machine is leaking and the evening order is at risk. After your first reaction you say: “I’ll go and find him now.

### A4. Minor. Stiff or rude lines

“Wat baart je zorgen” is written language. “Je hebt toch niets achtergehouden” accuses. The key of the pre question does not say what the worry is about. And `r0` has a key nobody would say.

- **nl**
  - Old: “Wat baart je zorgen voor vrijdag?”
  - New: “Waar maak je je zorgen over voor vrijdag?”
- **nl**
  - Old: “Je hebt toch niets achtergehouden over die levering?”
  - New: “Je had het toch gezegd als er iets mee was?”
- **nl, twice**
  - Old: “Waar maak je je het meest zorgen over voor volgende week?”
  - New: “Waar maak je je bij die levering zorgen over?”
- **nl, twice**
  - Old: Zo gevraagd is meegaan minder moeite dan tegenspreken
  - New: “Ja” zeggen is dan makkelijker dan tegenspreken
- **en**
  - Old: “You have not been holding anything back about it, have you?”
  - New: “You would have told me if anything was up, right?”
- **en, twice**
  - Old: Put like that, agreeing takes less effort than objecting
  - New: Saying yes is easier for them than disagreeing

### A5. Minor. “Bekentenissen” is too heavy, and the link for the manager is missing

The study is described honestly, with its limits. “Bekentenissen” sounds like a police interview. The proposal asks for a link to the lesson on the manager’s reaction.

- **nl**
  - Old: In experimenten (Minson en collega’s, 2018) kreeg een vraag die een probleem veronderstelde meer bekentenissen dan een vraag die dat niet deed.
  - New: In experimenten (Minson en collega’s, 2018) gaven mensen vaker een probleem toe als de vraag ervan uitging dat er een was.
- **nl**
  - Old: en overleg bij twijfel met je eigen projectleider.'
  - New: en overleg bij twijfel met je eigen projectleider. Reageert een leidinggevende slecht op rood? Zie de les De leidinggevende coachen in de review.'
- **en**
  - Old: In experiments (Minson and colleagues, 2018), a question that assumed a problem drew more admissions than one that did not.
  - New: In experiments (Minson and colleagues, 2018), people admitted a problem more often when the question assumed there was one.
- **en**
  - Old: and talk to your own project lead if in doubt.'
  - New: and talk to your own project lead if in doubt. Does a manager react badly to red? See the lesson Coaching the leader in the review.'

### A6. Minor. `r2`: the last option differs between nl and en

Dutch has the logbook, English has “in writing”.

- **en**
  - Old: “Ask them to report it in writing at the end of the shift.”
  - New: “Ask them to report it in the logbook at the end of the shift.”
- nl: no change.

## `confidence`: Wat doe je met wat je hoort?

### C1. Important. Danger and fraud do not say whom to go to

“Meld het volgens de regels” does not help a junior who stands next to a running machine without a guard. The lesson must give a person, what he does at once and what he never does. “Je eigen leidinggevende” is unclear for a consultant: the client’s manager, or his own? The table cell “volg de regels van het bedrijf” does not answer its own column. “Deze blijven niet bij jou” also contradicts harassment, where the person chooses.

- **nl**
  - Old: Drie soorten nieuws blijven niet bij jou.\n\nGevaar: meld het direct volgens de regels van het bedrijf, met wat nodig is om het te verhelpen, en zeg dat je dat doet.\n\nTekenen van fraude: vertel het je eigen leidinggevende, volg de regels van het bedrijf en onderzoek het niet zelf.
  - New: Drie soorten nieuws los je niet alleen op.\n\nGevaar: zeg het direct tegen de leidinggevende op de vloer. Bij een noodgeval waarschuw je de bhv, de hulpverleners van het bedrijf. Houd mensen op afstand; repareer of test niets zelf. Een naam alleen als dat nodig is. Licht daarna je projectleider in; gebeurt er niets, dan meteen.\n\nTekenen van fraude: vertel je eigen projectleider wat je zag of hoorde. De naam gaat alleen naar hem. Hij volgt de regels van de klant. Zoek niets uit en spreek niemand erop aan.
- **nl**
  - Old: Bij gevaar is wachten het risico zelf.
  - New: Bij gevaar is wachten het risico zelf. Zeg wel tegen wie het je vertelde dat je het meldt.
- **nl**
  - Old: De kap: meteen melden volgens de regels van het bedrijf, en de monteur zeggen dat je dat doet. De uren: je eigen leidinggevende, volgens de regels, niet zelf uitzoeken.
  - New: De kap: meteen naar de leidinggevende op de vloer, zodat de machine stopt. Je zegt de monteur dat je dat doet en licht daarna je projectleider in. De uren: alleen je eigen projectleider, niet zelf uitzoeken.
- **nl**
  - Old: ['Een kap van een draaiende machine is weg', 'Meteen melden en zeggen dat je dat doet']
  - New: ['Een heftruck rijdt rond met slechte remmen', 'Meteen naar de leidinggevende op de vloer']
- **nl**
  - Old: ['Uren die niet zijn gewerkt', 'Eigen leidinggevende, niet zelf uitzoeken']
  - New: ['Rekeningen voor spullen die nooit kwamen', 'Eigen projectleider, niet zelf uitzoeken']
- **nl**
  - Old: en welke drie soorten nieuws niet bij jou blijven.
  - New: en welke drie soorten nieuws je niet alleen oplost.
- **en**
  - Old: Three kinds of news do not stay with you.\n\nDanger: report it at once under the company’s rules, with what is needed to fix it, and say that you are doing so.\n\nSigns of fraud: tell your own lead, follow the company’s rules and do not investigate yourself.
  - New: Three kinds of news are not yours to solve alone.\n\nDanger: tell the supervisor on the floor at once. In an emergency, alert the company’s first-aiders. Keep people away; do not repair or test anything yourself. Give a name only if needed. Then tell your project lead, and do that at once if nothing happens.\n\nSigns of fraud: tell your own project lead what you saw or heard. The name goes only to him. He follows the client’s rules. Do not dig and do not confront anyone.
- **en**
  - Old: With danger, waiting is itself the risk.
  - New: With danger, waiting is itself the risk. Do tell the person who told you that you are reporting it.
- **en**
  - Old: The guard: report it at once under the company’s rules, and tell the technician you are doing so. The hours: your own lead, under the rules, no digging of your own.
  - New: The guard: straight to the supervisor on the floor, so that the machine stops. You tell the technician you are doing so, and then tell your project lead. The hours: only your own project lead, no digging of your own.
- **en**
  - Old: ['A guard is gone from a running machine', 'Report at once and say so']
  - New: ['A forklift is driving around with bad brakes', 'Straight to the supervisor on the floor']
- **en**
  - Old: ['Hours booked but not worked', 'Your own lead, no digging']
  - New: ['Invoices for goods that never arrived', 'Your own project lead, no digging']
- **en**
  - Old: and which three kinds of news do not stay with you.
  - New: and which three kinds of news you do not solve alone.
- **red.pictures.js**
  - Old: `[L('danger', 'gevaar'), L('report it at once', 'meld het direct'), L('what is needed to fix it', 'wat nodig is om het te verhelpen')]`
  - New: `[L('danger', 'gevaar'), L('supervisor on the floor', 'leidinggevende op de vloer'), L('only if needed', 'alleen als dat nodig is')]`
- **red.pictures.js**
  - Old: `[L('signs of fraud', 'tekenen van fraude'), L('your own lead', 'je eigen leidinggevende'), L('follow the company’s rules', 'volg de regels van het bedrijf')]`
  - New: `[L('signs of fraud', 'tekenen van fraude'), L('your own project lead', 'je eigen projectleider'), L('only to him', 'alleen naar hem')]`

### C2. Important. Harassment: gaps in the route, and no word on when it happens to him

The text does not say whose adviser it is, what to do when there is none, that the team leader may be the one doing it, or where the learner goes himself. Part 2 even suggests that he may give the name in a harassment case without consent, which contradicts part 4. This edit also moves “ask at the start” to C3.

- **nl**
  - Old: Ongewenst gedrag: luister, beloof geen stilte en wijs op de vertrouwenspersoon. De persoon kiest de volgende stap, tenzij er direct gevaar is of een regel je verplicht te melden. Twijfel je, vraag dan zonder naam raad aan die vertrouwenspersoon of je leidinggevende. Vraag bij de start wie dat bij de klant en bij jouw bedrijf is.\n\nDit is geen juridisch advies: kijk welke regels bij de klant gelden.
  - New: Ongewenst gedrag: luister en wijs op de vertrouwenspersoon van het bedrijf waar de ander werkt, of op HR als die er niet is. De persoon kiest de volgende stap, tenzij er direct gevaar is of een regel je verplicht te melden. Ga niet zelf naar de teamleider; die kan het zijn. Twijfel je, vraag de vertrouwenspersoon dan om raad, zonder naam.\n\nOverkomt het jou? Ga naar je eigen projectleider of de vertrouwenspersoon van je eigen bedrijf.\n\nDit is geen juridisch advies: de regels van de klant gelden.
- **nl**
  - Old: Zegt hij nee en is het geen gevaar, fraude of ongewenst gedrag, noem dan zijn naam niet. Je kunt hem helpen het zelf te zeggen, of samen kiezen wat wel mag.
  - New: Zegt hij nee, noem dan zijn naam niet. Je kunt hem helpen het zelf te zeggen, of samen kiezen wat wel mag. Voor gevaar, fraude en ongewenst gedrag gelden andere afspraken; die komen hierna.
- **nl**
  - Old: Denk aan rook, een verdwenen kas en een nare opmerking. Bij rook bel je direct, de kas laat je aan wie erover gaat, en bij de opmerking vraag je wat de ander wil.
  - New: Denk aan rook, een lege kassa en een nare opmerking. Bij rook waarschuw je direct. De lege kassa laat je over aan wie erover gaat. Bij de opmerking vraag je wat de ander wil.
- **en**
  - Old: Harassment: listen, do not promise silence, and point to the confidential adviser. The person chooses the next step, unless there is immediate danger or a rule obliges you to report. In doubt, ask that adviser or your own lead for advice, without the name. Ask at the start who that is at the client and at your firm.\n\nThis is not legal advice: check the client’s rules.
  - New: Harassment: listen, and point to the confidential adviser at the company the person works for, or to HR if there is none. The person chooses the next step, unless there is immediate danger or a rule obliges you to report. Do not go to the team leader yourself; it may be him. In doubt, ask the adviser for advice, without the name.\n\nDoes it happen to you? Go to your own project lead or your own firm’s confidential adviser.\n\nThis is not legal advice: the client’s rules apply.
- **en**
  - Old: If he says no and it is not danger, fraud or harassment, do not give his name. You can help him say it himself, or choose together what may be passed on.
  - New: If he says no, do not give his name. You can help him say it himself, or choose together what may be passed on. Danger, fraud and harassment follow other agreements; they come next.
- **en**
  - Old: Think of smoke, a missing cash box and a nasty remark. For smoke you phone at once, the cash box you leave to whoever handles it, and for the remark you ask what the other wants.
  - New: Think of smoke, an empty till and a nasty remark. With smoke you raise the alarm at once. The empty till you leave to whoever handles it. With the remark you ask what the other person wants.

### C3. Important. “Ask at the start” is right but asks one name where he needs four

See the ruling on point 3. It becomes a second block of part 5, with its own why and “Snap ik niet”, because it is something to do on day one.

- **nl**
  - Old: Zo staat het ook in de tabel: wat je hoorde, wie het hoort en of de naam meegaat.',
  - New: Zo staat het ook in de tabel: wat je hoorde, wie het hoort en of de naam meegaat.', ⏎ 'Zoek dit uit voordat je het nodig hebt. Vraag bij de start van een opdracht vier dingen: aan wie je gevaar meldt, waar een vermoeden van fraude heen gaat, wie de vertrouwenspersoon bij de klant is en wie dat bij je eigen bedrijf is. Is er geen, vraag dan bij wie mensen wel terechtkunnen. Je projectleider helpt je hierbij.',
- **nl**
  - Old: Dat kan een ander helpen oplossen zonder dat iemand verdacht wordt.',
  - New: Dat kan een ander helpen oplossen zonder dat iemand verdacht wordt.', ⏎ 'Op het moment zelf moet je snel zijn. Dan wil je niet meer hoeven zoeken wie je moet hebben.',
- **nl**
  - Old: Je zegt tegen de beheerder dat de soep vaak koud is, niet wie dat aan de tafel zei.',
  - New: Je zegt tegen de beheerder dat de soep vaak koud is, niet wie dat aan de tafel zei.', ⏎ 'Denk aan een hotel. Je kijkt bij aankomst waar de nooduitgang is, niet pas als het brandt. Zo vraag je op je eerste dag ook naar deze namen.',
- **en**
  - Old: The table shows it as what you heard, who hears it and whether the name goes along.',
  - New: The table shows it as what you heard, who hears it and whether the name goes along.', ⏎ 'Find this out before you need it. At the start of an assignment, ask four things: whom you tell about danger, where a suspicion of fraud goes, who the confidential adviser is at the client, and who it is at your own firm. If there is none, ask where people can go instead. Your project lead helps you with this.',
- **en**
  - Old: It can help someone else fix things without anyone being suspected.',
  - New: It can help someone else fix things without anyone being suspected.', ⏎ 'When it happens you have to be quick. You do not want to start looking for the right person then.',
- **en**
  - Old: You tell the manager the soup is often cold, not who said so at the table.',
  - New: You tell the manager the soup is often cold, not who said so at the table.', ⏎ 'Think of a hotel. You check where the emergency exit is when you arrive, not once there is a fire. In the same way you ask for these names on your first day.',

### C4. Important. The two harassment questions come before the lesson teaches it

`c0` and `c1` stand in part 2, but the confidential adviser comes in part 4. Move them, and move `c2` to part 5, where all routes are known.

- **nl and en, part `name`:** `ask: ['r1', 'c0', 'c1']` becomes `ask: ['r1']`
- **nl and en, part `routes`:** `ask: ['r3', 'c2']` becomes `ask: ['r3', 'c0', 'c1']`
- **nl and en, part `day`:** `ask: ['r4', 'c3']` becomes `ask: ['r4', 'c2', 'c3']`

### C5. Important. `c0` and `c1`: telegram keys, wrong explanations

“Een vertrouwenspersoon helpt; jij kiest” is not something you say to a colleague who just told you this. The explanation of `c0` says “na de laatste vertrouwt hij je niet meer”, and the last one is the right answer. “Je moet er niet te veel van maken” is rude; a kind but mistaken colleague calls it a joke.

- **nl, twice**
  - Old: “Goed dat je het zegt. Een vertrouwenspersoon helpt; jij kiest.”
  - New: “Goed dat je het zegt. Er is een vertrouwenspersoon. Wil je de naam?”
- **nl**
  - Old: “Dat is vast niet zo bedoeld, je moet er niet te veel van maken.”
  - New: “Zou het als grapje bedoeld zijn? Zeg eens dat je het niet leuk vindt.”
- **nl**
  - Old: Hij hoort dat je het serieus neemt en houdt de regie. Na de eerste zin verlies je die, na de derde zwijgt hij, na de laatste vertrouwt hij je niet meer.
  - New: Hij merkt dat je hem serieus neemt, weet waar hulp is en kiest zelf. Zelf aanspreken of meteen melden neemt hem die keuze af. Noem je het een grapje, dan vertelt hij je niets meer.
- **nl, twice**
  - Old: “Jij kiest. Alleen bij gevaar of meldplicht praat ik, en dat hoor je.”
  - New: “Jij beslist. Moet ik het ooit toch melden, dan hoor je dat van mij.”
- **nl**
  - Old: “Oké, we vergeten dit gesprek en je hoort mij er niet meer over.”
  - New: “Oké, dan vergeten we dit gesprek. Van mij hoort niemand er ooit iets over.”
- **nl**
  - Old: Zo weet hij waar de grens ligt en komt hij makkelijker terug. Beloven dat je zwijgt kan niet, en melden of aanspreken neemt zijn keuze af.
  - New: Hij houdt de regie en weet dat er een grens is: direct gevaar, of een regel die je verplicht te melden. Altijd zwijgen kun je niet beloven. Melden of zelf aanspreken neemt hem de keuze af.
- **en, twice**
  - Old: “Glad you told me. A confidential adviser can help; you choose.”
  - New: “I’m glad you told me. There’s a confidential adviser. Want the name?”
- **en**
  - Old: “I’m sure your colleague means no harm, don’t make a fuss.”
  - New: “Could it be meant as a joke? Try saying that you don’t find it funny.”
- **en**
  - Old: He hears you take it seriously and keeps control. After the first you lose it, after the third he goes quiet, after the last he stops trusting you.
  - New: He sees that you take him seriously, knows where to find help and chooses for himself. Confronting the colleague or reporting at once takes that choice away. Call it a joke and he tells you nothing more.
- **en, twice**
  - Old: “Your choice. I only speak up for danger or a duty, and you’ll know.”
  - New: “It’s up to you. If I ever have to report it, I’ll tell you first.”
- **en**
  - Old: “Fine, then we forget this talk and you’ll never hear of it again.”
  - New: “Fine, then we forget this talk. Nobody will hear about it from me.”
- **en**
  - Old: He knows where the limit lies and will come back more easily. Promising silence is impossible, and reporting or confronting takes away his choice.
  - New: He keeps control and knows there is a limit: immediate danger, or a rule that obliges you to report. You cannot promise silence for ever. Reporting or confronting takes away his choice.

### C6. Important. `r4`: the danger answer hides behind the rules

“Zoals het bedrijf voorschrijft, en zeg je dat” is not a sentence. The learner should name the person and go now.

- **nl, twice**
  - Old: “Ik meld dit nu, zoals het bedrijf voorschrijft, en zeg je dat.”
  - New: “Dit kan niet wachten. Ik ga nu naar je teamleider. Loop je mee?”
- **nl**
  - Old: “Ik begrijp het, ik houd het tot morgen voor me.”
  - New: “Ik begrijp het. Ik wacht tot jullie het morgen zelf hebben besproken.”
- **nl**
  - Old: Hij weet wat je doet en waarom. Wachten of zelf testen laat mensen aan een machine zonder noodstop staan, en doorschuiven leidt vaak tot niets.
  - New: Dit is direct gevaar. Hij weet wat je doet en kan mee. Wachten of zelf testen laat mensen aan een machine zonder noodstop staan. Laat je het aan hem over, dan weet je niet of het gebeurt.
- **en, twice**
  - Old: “I’m reporting this now, by the company’s rules, and telling you.”
  - New: “This can’t wait. I’m going to your team leader now. Coming with me?”
- **en**
  - Old: “I understand, I’ll keep it to myself until tomorrow.”
  - New: “I understand. I’ll wait until you’ve raised it with your team tomorrow.”
- **en**
  - Old: He knows what you do and why. Waiting or testing yourself leaves people at a machine without an emergency stop, and passing it on often ends in nothing.
  - New: This is immediate danger. He knows what you are doing and can come along. Waiting or testing it yourself leaves people at a machine without an emergency stop. Leave it to him and you do not know whether it happens.

### C7. Important. `r2`: the 70-character key, and two options nobody defends

The key is now 65 characters, against 65, 66 and 68 for the others. “Had je het beter niet verteld” is rude and naming another colleague is a lie; both are replaced by mistakes a kind colleague makes. The new “op welke dag” teaches something: a detail can give him away too.

- **nl**
  - Old: Een team van drie mensen klaagt bij je over de ploegoverdracht. Een van hen wil niet herkend worden. Wat zeg je hem?
  - New: Een lasser uit een team van drie klaagt bij je over de ploegoverdracht. Hij wil niet herkend worden. Wat zeg je tegen hem?
- **nl, twice**
  - Old: “Ook zonder naam kunnen ze raden dat jij het was, in zo’n klein team.”
  - New: “Ik noem je naam niet, maar met drie man raden ze het misschien.”
- **nl**
  - Old: “Dan noem ik gewoon een andere collega als bron van de klacht.”
  - New: “Dan zeg ik dat de hele ploeg erover klaagt, dat valt niet zo op.”
- **nl**
  - Old: “Als je niet herkend wilt worden, had je het beter niet verteld.”
  - New: “Ik laat je naam weg en vertel er wel bij op welke dag het misging.”
- **nl**
  - Old: Hij hoort eerlijk wat de bescherming waard is en kan daarna kiezen. Een ander noemen is liegen.
  - New: Hij hoort eerlijk hoeveel het weglaten van zijn naam helpt en kan dan kiezen. Met de dag erbij raden ze het nog sneller, en dat de hele ploeg klaagt is niet waar.
- **en**
  - Old: A team of three people complains to you about shift handover. One of them does not want to be recognised. What do you tell him?
  - New: A welder from a team of three complains to you about shift handover. He does not want to be recognised. What do you tell him?
- **en, twice**
  - Old: “Even without a name they can guess it was you, in so small a team.”
  - New: “I won’t give your name, but with three of you they may guess.”
- **en**
  - Old: “Then I’ll just name another colleague as the source of the complaint.”
  - New: “Then I’ll say the whole team complains, that stands out less.”
- **en**
  - Old: “If you didn’t want to be recognised, you shouldn’t have told me.”
  - New: “I’ll leave out your name but do say which day it went wrong.”
- **en**
  - Old: He hears honestly what the protection is worth and can then choose. Naming someone else is lying.
  - New: He hears honestly how much leaving out his name helps, and can then choose. With the day added they guess even sooner, and it is not true that the whole team complains.

### C8. Minor. `r0`, `r1` and `r3`: too close to the card, the situation or the answer

`r0` asks the pre question again with the card sentence as key. `r1` uses the planning case of the situation. The stem of `r3` lists the two exceptions and so gives the key away, its last option differs between nl and en, and remarks about looks already come back in `c0` and the example.

- **nl**
  - Old: Een operator wil iets vertellen en vraagt eerst of het geheim blijft. Welke reactie past het best?
  - New: Een operator vraagt: “Kan ik je iets vertellen zonder dat het verder gaat?” Je weet niet waar het over gaat. Welke reactie past het best?
- **nl**
  - Old: “Zeg het gerust, wat je zegt blijft tussen ons, beloofd.”
  - New: “Natuurlijk. Wat je mij nu vertelt, blijft hier aan deze tafel.”
- **nl**
  - Old: “Houd het dan maar voor je, want ik kan er toch niets mee.”
  - New: “Liever niet, want ik bespreek zulke dingen met mijn projectleider.”
- **nl, twice**
  - Old: “Bij gevaar, fraude of ongewenst gedrag kan ik dat niet beloven.”
  - New: “Vaak wel. Maar is het gevaarlijk, dan moet ik er wel iets mee.”
- **nl**
  - Old: “Vertel eerst, dan beslis ik later of ik het geheim houd.”
  - New: “Vertel het eerst maar, dan zeg ik daarna of het geheim blijft.”
- **nl**
  - Old: De operator weet de grens en kiest zelf. Een belofte breek je later, na wegsturen zwijgt hij en achteraf beslissen voelt voor hem als een valstrik.
  - New: Hij kent de grens voordat hij vertelt en kan kiezen. Een belofte vooraf kun je misschien niet waarmaken. Achteraf beslissen voelt als een valstrik. En wie hoort dat je het toch gaat bespreken, zwijgt.
- **nl**
  - Old: Een monteur vertelt dat de planning nooit klopt en wil niet dat zijn naam valt. Wat doe je met het onderwerp?
  - New: Een monteur vertelt dat het gereedschap na de nachtdienst nooit compleet is. Hij wil niet dat zijn naam valt. Wat doe je?
- **nl**
  - Old: Zijn naam noemen, anders komt de klacht over planning nergens
  - New: Zijn naam toch noemen, anders gebeurt er niets met die klacht
- **nl, twice**
  - Old: Met zijn akkoord doorgeven aan wie de planning maakt, zonder naam
  - New: Vragen of je het zonder naam aan de ploegleider mag vertellen
- **nl**
  - Old: Je laat het liggen, want zonder naam kun je er weinig mee
  - New: Het laten liggen, want zonder naam kun je er toch weinig mee
- **nl**
  - Old: Het in het teamoverleg zeggen en vragen wie het herkent
  - New: Het in het teamoverleg zeggen en vragen wie dit ook herkent
- **nl**
  - Old: Geen gevaar, fraude of ongewenst gedrag: dan beslist hij over zijn naam. In het teamoverleg raadt iedereen wie het was.
  - New: Dit is gewoon nieuws over het werk, dus hij beslist over zijn naam. Vaak kan het onderwerp wel verder. In het teamoverleg raadt iedereen wie het was.
- **nl**
  - Old: Een medewerker vertelt dat iemand ongewenste opmerkingen maakt en wil eerst niets ondernemen. Er is geen direct gevaar en geen meldplicht. Wat doe je?
  - New: Een inpakster vertelt dat een collega haar steeds buitensluit en uitlacht. Ze wil er nu nog niets mee doen. Wat doe je?
- **nl**
  - Old: Meteen de teamleider inlichten, met de naam van de medewerker
  - New: De teamleider inlichten, zodat het vandaag nog kan stoppen
- **nl, twice**
  - Old: Zeggen wie de vertrouwenspersoon is en haar de stap laten kiezen
  - New: Vertellen bij wie ze terechtkan en haar daarna laten kiezen
- **nl**
  - Old: Beloven dat je niets meldt, wat er ook gebeurt
  - New: Beloven dat je het aan niemand vertelt, wat er ook gebeurt
- **nl**
  - Old: Zij houdt de regie en weet waar ze hulp kan krijgen. De andere drie nemen haar keuze af of beloven te veel.
  - New: Zij houdt de regie en weet waar hulp is: bij de vertrouwenspersoon, of bij HR. De teamleider of de collega inschakelen neemt haar die keuze af. Zwijgen wat er ook gebeurt, kun je niet beloven.
- **en**
  - Old: An operator wants to tell you something and first asks whether it will stay secret. Which reaction fits best?
  - New: An operator asks: “Can I tell you something without it going any further?” You do not know what it is about. Which reaction fits best?
- **en**
  - Old: “Go ahead, whatever you say stays between us here, I promise.”
  - New: “Of course. Whatever you tell me now stays here at this table.”
- **en**
  - Old: “Then keep it to yourself, as I can’t do anything with it.”
  - New: “Better not, because I discuss these things with my project lead.”
- **en, twice**
  - Old: “I can’t promise that about danger, fraud or harassment.”
  - New: “Mostly, yes. But if it’s dangerous, say, I can’t leave it there.”
- **en**
  - Old: “Tell me first, then I’ll decide later whether it stays secret.”
  - New: “Tell me first, and then I’ll say whether it can stay between us.”
- **en**
  - Old: The operator knows the limit and chooses. A promise you break later; sent away he goes quiet, and deciding afterwards feels to him like a trap.
  - New: He knows the limit before he tells you and can choose. A promise made beforehand you may not be able to keep. Deciding afterwards feels like a trap. And if he hears that you will discuss it anyway, he keeps quiet.
- **en**
  - Old: A technician says the planning is never right and does not want his name mentioned. What do you do with the topic?
  - New: A technician says the tools are never complete after the night shift. He does not want his name mentioned. What do you do?
- **en**
  - Old: Give his name, or the complaint about planning goes nowhere
  - New: Give his name anyway, or nothing happens with the complaint
- **en, twice**
  - Old: With his agreement, pass it to whoever plans, without the name
  - New: Ask if you may tell the shift leader, leaving out his name
- **en**
  - Old: Leave it, since without a name a consultant can do little
  - New: Leave it, as without a name there is little you can do anyway
- **en**
  - Old: Say it in the team meeting and ask who recognises it
  - New: Say it in the team meeting and ask who else has noticed
- **en**
  - Old: No danger, fraud or harassment, so he decides about his name. In the team meeting everyone guesses who it was.
  - New: This is ordinary news about the work, so he decides about his name. Often the topic can still go further. In the team meeting everyone guesses who it was.
- **en**
  - Old: A worker says someone makes unwanted remarks and wants to do nothing yet. There is no immediate danger and no duty to report. What do you do?
  - New: A packer says a colleague keeps leaving her out and laughing at her. She does not want to do anything about it yet. What do you do?
- **en**
  - Old: Tell the team leader at once, with the worker’s name
  - New: Tell the team leader, so that it can stop today
- **en, twice**
  - Old: Say who the confidential adviser is and let her choose the step
  - New: Tell her where she can go and then leave the choice to her
- **en**
  - Old: Promise to keep it secret for ever and ask nothing more
  - New: Promise that you will tell nobody, whatever happens
- **en**
  - Old: She keeps control and knows where to find help. The other three take away her choice or promise too much.
  - New: She keeps control and knows where help is: the confidential adviser, or HR. Bringing in the team leader or the colleague takes that choice away. Silence whatever happens is something you cannot promise.

### C9. Minor. The pre explanation points by place, and the Dutch points wrong

“Na de tweede zin loopt hij weg”: the second line is the promise. English says “third”.

- **nl**
  - Old: Hij kiest nu met kennis van de grens. Na de eerste belofte voelt hij zich later bedrogen, na de tweede zin loopt hij weg en na de laatste vertelt hij niets.
  - New: Hij kent de grens en kan nu kiezen. Beloof je alles, dan voelt hij zich later misschien bedrogen. Stuur je hem weg of laat je de grens open, dan vertelt hij waarschijnlijk niets.
- **en**
  - Old: He now chooses knowing the limit. After the first promise he later feels deceived, after the third answer he walks away, and after the last he tells nothing.
  - New: He knows the limit and can now choose. Promise everything and he may feel deceived later. Send him away or leave the limit open and he will probably tell you nothing.

### C10. Minor. Dutch and English that nobody says

“Werkt de klacht in een team van vijf” is not Dutch. An English “teller” works in a bank.

- **nl**
  - Old: Werkt de klacht in een team van vijf, dan is
  - New: Komt de klacht uit een team van vijf, dan is
- **nl**
  - Old: Zeg dat eerlijk tegen de verteller. Dan kan hij kiezen
  - New: Zeg dat eerlijk tegen wie het je vertelt. Dan kan hij kiezen
- **nl**
  - Old: jullie zijn met vijf, dus hij kan raden. Wil je het liever zelf zeggen, dan ga ik mee. Zeg maar wat je prettig vindt.
  - New: jullie zijn met vijf, dus hij kan het raden. Wil je het liever zelf zeggen, dan ga ik mee. Wat heb jij het liefst?
- **en**
  - Old: So if the complaint is in a team of five,
  - New: So if the complaint comes from a team of five,
- **en**
  - Old: Say that honestly to the teller. Then he can choose
  - New: Say that honestly to the person who told you. Then he can choose
- **en**
  - Old: A name goes along only if the teller agrees.
  - New: A name goes along only if the person agrees.
- **en**
  - Old: even if the teller does not want you to.
  - New: even if the person who told you does not want that.
- **en**
  - Old: Is honest that a small team can guess the teller
  - New: Is honest that in a small team people can guess who said it
- **en**
  - Old: Just say what you’re comfortable with.
  - New: What would you prefer?
- **red.pictures.js**
  - Old: `L('only if the teller agrees', 'als de verteller dat goed vindt')`
  - New: `L('only if the person agrees', 'als de verteller dat goed vindt')`

## `blame`: Werken in een afrekencultuur

### B1. Important. He passes on a confidence without asking

In part 4, `r3` and `c2` a team leader tells the learner that his boss tears him apart. The learner takes it to his project lead and the client without asking. One lesson earlier he learned not to do that, and here it can cost someone dearly: there are few team leaders, so the boss knows who talked. Ask first, leave the name out, and otherwise use only what he saw himself. `c2` repeated the key of `r3`; it now practises exactly this.

- **nl**
  - Old: Dekking van boven regel jij niet. Vraag je eigen projectleider het met de opdrachtgever te bespreken.
  - New: Steun van boven regel jij niet. Vraag hem eerst of je dit mag doorgeven, en zeg eerlijk dat zijn baas kan raden wie het zei. Mag het, vraag dan je eigen projectleider het met de opdrachtgever te bespreken, zonder naam. Mag het niet, geef dan alleen door wat je zelf zag.
- **nl**
  - Old: “Ik wil best open zijn over rood, maar mijn baas sloopt me.” Wat doe je?
  - New: “Ik wil best open zijn over rood, maar dan krijg ik op mijn kop van mijn baas.” Wat doe je?
- **nl**
  - Old: Zeggen dat hij zijn team gewoon moet beloven dat er niets gebeurt
  - New: Zeggen dat hij zijn team toch moet beloven dat er niets gebeurt
- **nl**
  - Old: Zelf naar zijn baas stappen en hem uitleggen dat hij zich fout gedraagt
  - New: Zelf naar zijn baas gaan en uitleggen wat zijn reactie aanricht
- **nl**
  - Old: options: ['Zeggen dat hij zijn team toch moet beloven dat er niets gebeurt', 'Zelf naar zijn baas gaan en uitleggen wat zijn reactie aanricht', 'Je projectleider vragen dit met de opdrachtgever te bespreken', 'De teamleider aanraden de rode cijfers voor zijn baas te verzachten'], ⏎ answer: 'Je projectleider vragen dit met de opdrachtgever te bespreken'
  - New: options: ['Zeggen dat hij zijn team toch moet beloven dat er niets gebeurt', 'Zelf naar zijn baas gaan en uitleggen wat zijn reactie aanricht', 'Hem vragen of je dit zonder naam aan je projectleider mag geven', 'De teamleider aanraden de rode cijfers voor zijn baas te verzachten'], ⏎ answer: 'Hem vragen of je dit zonder naam aan je projectleider mag geven'
- **nl**
  - Old: Dekking van boven kun jij niet regelen en hij niet alleen. Een lege belofte breekt later.
  - New: Hij vertelde het aan jou, dus vraag je het hem eerst. Daarna kan je projectleider er met de opdrachtgever over praten. Een belofte aan het team die zijn baas breekt, maakt het erger.
- **nl**
  - Old: De teamleider zegt na twee weken: “Ze noteren nu wel redenen, maar mijn baas vraagt nog steeds wie het was.” Wat is het beste vervolg?
  - New: Je vraagt de teamleider of je projectleider over zijn baas mag praten. Hij zegt: “Liever niet, dan weet hij dat het van mij komt.” Wat is het beste vervolg?
- **nl**
  - Old: De proef stoppen, want het blijkt hier niet mogelijk
  - New: Het toch doorgeven, want zonder steun van boven lukt het niet
- **nl**
  - Old: De redenen voortaan niet meer aan de baas laten zien
  - New: Er niets meer over zeggen en de proef gewoon door laten lopen
- **nl, twice**
  - Old: De teamleider vragen zijn baas daar zelf op aan te spreken
  - New: Hem vragen om het dan zelf met zijn baas te gaan bespreken
- **nl, twice**
  - Old: Je projectleider vragen dit met de opdrachtgever te bespreken
  - New: Alleen doorgeven wat je zelf in het weekoverleg zag gebeuren
- **nl**
  - Old: De teamleider loopt daarmee het meeste risico. Jouw projectleider kan het met de opdrachtgever bespreken. Verbergen maakt het later erger.
  - New: Wat je zelf zag, mag je projectleider weten; zijn verhaal blijft bij jou. Het toch doorgeven breekt zijn vertrouwen. Zelf met zijn baas praten kan, maar dan loopt hij het risico.
- **en**
  - Old: Cover from above is not yours to arrange. Ask your own project lead to raise it with the client.
  - New: Support from above is not yours to arrange. First ask him whether you may pass this on, and say honestly that his boss may guess who said it. If you may, ask your project lead to raise it with the client, without the name. If not, pass on only what you saw yourself.
- **en**
  - Old: “I would like to be open about red, but my boss tears me apart.” What do you do?
  - New: “I’m happy to be open about red, but then my boss tears into me.” What do you do?
- **en**
  - Old: Walk to his boss yourself and explain that he behaves wrongly
  - New: Go to his boss yourself and explain what his reaction does
- **en**
  - Old: options: ['Say he should simply promise his team that nothing will happen', 'Go to his boss yourself and explain what his reaction does', 'Ask your project lead to raise this with the client', 'Advise the team leader to soften the red figures for his boss'], ⏎ answer: 'Ask your project lead to raise this with the client'
  - New: options: ['Say he should simply promise his team that nothing will happen', 'Go to his boss yourself and explain what his reaction does', 'Ask him if you may tell your project lead, without his name', 'Advise the team leader to soften the red figures for his boss'], ⏎ answer: 'Ask him if you may tell your project lead, without his name'
- **en**
  - Old: Cover from above is not yours to arrange, nor his alone. An empty promise breaks later.
  - New: He told you, so you ask him first. After that your project lead can talk to the client about it. A promise to the team that his boss breaks makes things worse.
- **en**
  - Old: After two weeks the team leader says: “They write down reasons now, but my boss still asks who it was.” What is the best next step?
  - New: You ask the team leader whether your project lead may talk about his boss. He says: “Rather not, then he’ll know it came from me.” What is the best next step?
- **en**
  - Old: Stop the trial, as it clearly cannot be done here
  - New: Pass it on anyway, as it won’t work without support from above
- **en**
  - Old: Stop showing the reasons to the boss from now on
  - New: Say nothing more about it and just let the trial run on
- **en, twice**
  - Old: Ask the team leader to take it up with his boss himself
  - New: Ask him to go and discuss it with his boss himself then
- **en, twice**
  - Old: Ask your project lead to raise this with the client
  - New: Pass on only what you saw yourself in the weekly meeting
- **en**
  - Old: The team leader runs the most risk there. Your project lead can raise it with the client. Hiding it makes things worse later.
  - New: What you saw yourself your project lead may know; his story stays with you. Passing it on anyway breaks his trust. Talking to his boss himself is possible, but then he runs the risk.

### B2. Important. The situation asks for two observations and gives one

The rubric wants two; the scene has only the plant manager. The model takes the second from the example. The new second one is fresh and fits the signs in part 1.

- **nl**
  - Old: Maandag sprak de plantmanager een ploegchef in de groep streng aan op een rood cijfer. Je projectleider vraagt
  - New: Maandag sprak de plantmanager een ploegchef streng aan op een rood cijfer, waar iedereen bij was. Pas na het overleg, op de gang, begonnen de ploegchefs over de echte problemen. Je projectleider vraagt
- **nl**
  - Old: de plantmanager riep een ploegchef in de groep ter verantwoording, en aan de lijn worden storingen niet genoteerd.
  - New: de plantmanager sprak een ploegchef aan waar iedereen bij was, en pas op de gang ging het over de echte problemen.
- **en**
  - Old: On Monday the plant manager sharply tackled a shift leader in the group over a red figure. Your project lead asks
  - New: On Monday the plant manager told off a shift leader over a red figure in front of everyone. Only after the meeting, in the corridor, did the shift leaders bring up the real problems. Your project lead asks
- **en**
  - Old: and on the line stoppages aren’t written down.
  - New: and the real problems only came up in the corridor.

### B3. Important. The rule for red stops halfway

See the ruling on point 4. The block now also says what to do with too few weeks and with a level that is not good enough, and names the lesson. “Drie weken zwaarder wel” in the comparison said something the rule does not say. “Een actie met een naam” is confusing in a lesson that says no names: it is an owner. In `c1` the level case takes the place of the single missed day, which `r2` already asks (four pairs is the limit).

- **nl**
  - Old: Bij een week- of maandcijfer met een afgesproken actiegrens doe je bij overschrijding wat is afgesproken; anders kijk je eerst of er een signaal is. De les over het dagbord legt dat uit. Eén ernstig geval, zoals een veiligheidsincident, onderzoek je altijd, rood of niet. Spreek ook een einddatum af, en wat de leidinggevende niet doet: niemand in de groep aanspreken op een rode dag.
  - New: Is een afgesproken actiegrens van een week- of maandcijfer overschreden, doe dan wat is afgesproken. Kijk anders of er een signaal is; met minder dan ongeveer tien weken is het te vroeg om dat te zeggen. Is het niveau niet goed genoeg, dan hoort dat in een verbeterproject. Zie de les Een prestatiebord dat stuurt. Eén ernstig geval onderzoek je altijd.\n\nSpreek ook een einddatum af. En de leidinggevende spreekt niemand in de groep aan op een rode dag.
- **nl**
  - Old: Komt een reden terug, dan wordt het een actie met een naam.
  - New: Komt een reden terug, dan wordt het een actie met een eigenaar.
- **nl**
  - Old: Een dag zwaarder is geen reden voor paniek; drie weken zwaarder wel. Eén val op de trap onderzoek je meteen.
  - New: Eén dag zwaarder zegt weinig. Weeg je al maanden te veel, dan maak je een plan. En na een val van de trap ga je meteen naar de dokter.
- **nl**
  - Old: ['Een reden komt steeds terug', 'Actie met een naam']
  - New: ['Een reden komt steeds terug', 'Actie met een eigenaar']
- **nl**
  - Old: ['Eén gemiste dag', 'Reden erbij schrijven en helpen']
  - New: ['Een weekcijfer dat al maanden te laag ligt', 'Een verbeterproject voorstellen']
- **nl**
  - Old: Een actie, een notitie of een onderzoek: elk rood krijgt er een, nooit een verwijt.
  - New: Elk rood cijfer krijgt een antwoord dat erbij past, en nooit een verwijt.
- **en**
  - Old: For a weekly or monthly figure with an agreed action line, do what was agreed when it is crossed; otherwise first check for a signal. The lesson on the daily board explains this. One serious case, such as a safety incident, you always look into, red or not. Agree an end date too, and what the leader will not do: tackle someone in the group on a red day.
  - New: If a weekly or monthly figure crosses an agreed action line, do what was agreed. Otherwise check for a signal; with fewer than about ten weeks it is too early to tell. If the level is not good enough, it belongs in an improvement project. See the lesson A performance board that steers. One serious case you always look into.\n\nAgree an end date too. And the leader calls nobody out in the group on a red day.
- **en**
  - Old: If a reason comes back, it becomes an action with a name.
  - New: If a reason comes back, it becomes an action with an owner.
- **en**
  - Old: One heavier day is no cause for alarm; three heavier weeks is. A fall down the stairs you look into at once.
  - New: One heavier day says little. If you have been too heavy for months, you make a plan. And after a fall down the stairs you go to the doctor at once.
- **en**
  - Old: ['A reason keeps coming back', 'Action with a name']
  - New: ['A reason keeps coming back', 'Action with an owner']
- **en**
  - Old: ['One missed day', 'Write the reason and help']
  - New: ['A weekly figure that has been too low for months', 'Propose an improvement project']
- **en**
  - Old: An action, a note or a look into it: each red gets one, never blame.
  - New: Every red figure gets an answer that fits, and never blame.

### B4. Minor. “Leidinggevende” in the gist means the wrong person

In this lesson “leidinggevende” is the client’s manager. The advice goes to his own project lead.

- **nl**
  - Old: leg je eigen leidinggevende een advies voor.
  - New: geef je eigen projectleider advies.
- **en**
  - Old: put advice to your own lead.
  - New: advise your own project lead.

### B5. Minor. Two keys and one straw man

“Vaker? dan een actie” is telegram style. “Duidelijk niet deugt” is a choice nobody makes; “te streng” is the mistake people do make.

- **nl, twice**
  - Old: Kort noteren wat er misging en wie helpt; vaker? dan een actie
  - New: De reden noteren, hulp regelen en bij herhaling een actie
- **nl**
  - Old: Nog niet, omdat de plantmanager duidelijk niet deugt
  - New: Nog niet, omdat de plantmanager te streng is voor iedereen
- **nl, twice**
  - Old: Kleiner of nog niet, met twee dingen die je zelf zag
  - New: Kleiner of nog niet, met twee dingen die je zelf hebt gezien
- **en, twice**
  - Old: Jot down what went wrong and who helps; if it repeats, act
  - New: Note the reason, arrange help, and act if it comes back
- **en**
  - Old: Not yet, because the plant manager is clearly no good
  - New: Not yet, because the plant manager is too hard on people

### B6. Minor. Edmondson, the craft label and the last links

The study counted errors that were detected, not a wish to report; “meldden” already puts the explanation in the finding. Starting with one team is craft as well, so say so. Links to the lessons on the manager’s reaction and on who becomes visible are missing.

- **nl**
  - Old: Edmondson (1996) zag in acht ziekenhuisafdelingen dat afdelingen met betere leiding en relaties juist meer medicatiefouten meldden. Een uitleg is dat mensen daar meer durfden te zeggen.
  - New: Edmondson (1996) keek naar acht ziekenhuisafdelingen. Waar leiding en onderlinge relaties beter waren, kwamen juist meer medicatiefouten aan het licht. Een uitleg is dat mensen daar meer durfden te zeggen.
- **nl**
  - Old: Begin met één team en een leidinggevende die vooraf zegt wat er bij rood gebeurt.
  - New: Vakwijsheid: begin met één team en een leidinggevende die vooraf zegt wat er bij rood gebeurt.
- **nl**
  - Old: bekijk eerst met het team zelf wat voor problemen terugkomen.
  - New: bekijk eerst met het team zelf wat voor problemen terugkomen. Wie door een scherm zichtbaar wordt, staat in de les Van wie is dit dashboard?
- **nl**
  - Old: als waarneming en niet als oordeel over mensen. Je beslist niet alleen.
  - New: als waarneming en niet als oordeel over mensen. Je beslist niet alleen. Hoe een leidinggevende op rood kan reageren, staat in de les De leidinggevende coachen in de review.
- **en**
  - Old: Edmondson (1996) found in eight hospital units that those with better leaders and relationships reported more medication errors. One explanation is that people there dared to say more.
  - New: Edmondson (1996) looked at eight hospital units. Where leadership and relationships were better, more medication errors came to light. One explanation is that people there dared to say more.
- **en**
  - Old: Start with one team and a leader who says beforehand what happens at red.
  - New: Craft: start with one team and a leader who says beforehand what happens at red.
- **en**
  - Old: first look with the team itself at which kinds of problem keep coming back.
  - New: first look with the team itself at which kinds of problem keep coming back. Who becomes visible on a screen is in the lesson Whose dashboard is it?
- **en**
  - Old: as observations and not as judgements of people. You do not decide alone.
  - New: as observations and not as judgements of people. You do not decide alone. How a manager can react to red is in the lesson Coaching the leader in the review.

### B7. Minor. English: “tackled” sounds physical, and one option differs

“Called out” is the normal word. In the pre question the second option leaves out the project lead.

- **en**
  - Old: the plant manager tackled a shift leader in the group over a red figure
  - New: the plant manager called out a shift leader in front of everyone over a red figure
- **en**
  - Old: You report that the plant has its processes well under control
  - New: You tell your project lead that the figures here are in order
- **en**
  - Old: A scoreboard can become a pillory.
  - New: A scoreboard can turn into public shaming.
- nl: no change.

## For the next topics

1. **An explanation never says "the first" or "the last".** Name what the person said or did. The order changes in the "again" series, and here it was wrong five times.
2. **"Follow the rules" is not an answer to "whom do I tell?"** Name a person the learner can walk to.
3. **What someone tells you in one lesson stays confidential in the next.** Check every scene in which the learner passes something on.
4. **A question stands after the part that teaches it,** also when the validator accepts the place.
5. **The scene gives every fact that the model answer uses.**

## Re-review 1

22 Dec 2026. Scope: `f9db23c..467069a` (the 28 findings) and `467069a..d3dd58e` (`redesign`). Only the fixes and what they may have broken.

| Lesson | Verdict |
|---|---|
| `hidden` | **Approve** |
| `askred` | **Approve** |
| `confidence` | **Changes needed** (R1 with R1b; R2 is minor) |
| `blame` | **Approve** |
| `redesign` | **Approve** (R3 is minor) |

**Applied exactly?** Yes. I compared the drafts with my own patched copy. The only differences are the two places with "of HR" / "or HR", in both languages. The pictures file is identical.

**The questions asked**

1. **"Or HR if there is none".** Right to add. The match question still has exactly one right pairing: only one answer names the adviser or HR, and none of the other three cases is about a person being hurt. In the faded example the added words make "zij" unclear (R2).
2. **Taught before asked?** Yes. `r1` follows the name, `r2` the small team, `r3`, `c0` and `c1` the three routes, and `r4`, `c2` and `c3` come at the end. Parts 2, 3 and 4 agree on the name: he decides, and the three special kinds come in part 4. One contradiction is left inside part 4 (R1), and it comes from my own text.
3. **Table names only the adviser.** Acceptable, leave it. The table gives the main route, and the text beside it gives the exception. "Vertrouwenspersoon of HR" in the cell would look like a free choice.
4. **`redesign`.** The short version is right for a lesson about figures. First-aiders and "the name goes only to him" are not needed there: he sees the signs in the figures, usually nobody told him. What is missing is the word "only" (R3).
5. **Explanations next to changed options.** I read all of them in both languages. Each fits its options, none points at an option by place, and every quoted word is still there.

**Checked by script** on the drafts as they stand, and again with the edits below: `checkParts` no errors, `lintQuestion` zero findings, all picture labels occur in the text.

**README, no new check needed:** the line that `blame` links to the daily board lesson "without its name" is out of date, because the name is in the text now. The Edmondson row says "reported more medication errors"; make that "had more medication errors detected".

### Open findings

#### R1. Important. `confidence`: Harassment with direct danger: the two routes contradict each other

This is a gap in my own C2 text. Part 4 says that danger goes to the supervisor on the floor, and also that he must not go to the team leader about harassment, because it may be him. If someone is being threatened by that team leader, the junior has no answer. One sentence closes it. To stay within 90 words, the sentence about asking for advice moves to the why of the same block (R1b).

- **nl**
  - Old: tenzij er direct gevaar is of een regel je verplicht te melden. Ga niet zelf naar de teamleider; die kan het zijn. Twijfel je, vraag de vertrouwenspersoon dan om raad, zonder naam.\n\nOverkomt het jou? Ga naar je eigen projectleider of de vertrouwenspersoon van je eigen bedrijf.
  - New: tenzij er direct gevaar is of een regel je verplicht te melden. Ga niet zelf naar de teamleider; die kan het zijn. Haal bij direct gevaar meteen hulp bij iemand die er niet bij betrokken is.\n\nOverkomt het jou? Ga naar je projectleider of de vertrouwenspersoon van je eigen bedrijf.
- **en**
  - Old: unless there is immediate danger or a rule obliges you to report. Do not go to the team leader yourself; it may be him. In doubt, ask the adviser for advice, without the name.\n\nDoes it happen to you? Go to your own project lead or your own firm’s confidential adviser.
  - New: unless there is immediate danger or a rule obliges you to report. Do not go to the team leader yourself; it may be him. In immediate danger, get help at once from someone who is not involved.\n\nDoes it happen to you? Go to your project lead or your own firm’s confidential adviser.

#### R1b. Important. `confidence`: The advice sentence moves to the why

Goes together with R1.

- **nl**
  - Old: Pak je die af, dan komt er vaak niets meer.
  - New: Pak je die af, dan komt er vaak niets meer. Twijfel je zelf, vraag de vertrouwenspersoon dan om raad, zonder naam.
- **en**
  - Old: Take it away and often nothing more comes.
  - New: Take it away and often nothing more comes. If you are in doubt yourself, ask the adviser for advice, without the name.

#### R2. Minor. `confidence`: Faded example: who chooses?

After the added words “zij kiest” can be read as HR choosing.

- **nl**
  - Old: of HR als die er niet is; zij kiest de volgende stap.
  - New: of HR als die er niet is. De planner kiest zelf de volgende stap.
- **en**
  - Old: or HR if there is none; she chooses the next step.
  - New: or HR if there is none. The planner herself chooses the next step.

#### R3. Minor. `redesign`: Say “only” with fraud, and link to the full routes

The shortened text says not to confront anyone, but not that he should keep it from the owner of the number or the plant manager. The next block does send him to that owner, for the cases without signs of fraud, so the difference must be clear. One word solves this. The link covers the rest: first-aiders, keeping people away, and what to do if nothing happens.

- **nl**
  - Old: vertel dan je eigen projectleider wat je zag of hoorde. Hij volgt de regels van de klant. Zoek niets uit en spreek niemand erop aan.
  - New: vertel dan alleen je eigen projectleider wat je zag of hoorde. Hij volgt de regels van de klant. Zoek niets uit en spreek niemand erop aan. Meer hierover staat in de les Wat doe je met wat je hoort?
- **en**
  - Old: tell your own project lead what you saw or heard. He follows the client’s rules. Do not dig and do not confront anyone.
  - New: tell only your own project lead what you saw or heard. He follows the client’s rules. Do not dig and do not confront anyone. There is more on this in the lesson What do you do with what you hear?

