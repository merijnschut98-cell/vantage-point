# Review of the introduction and level openers of perf.data

Verdict: approved once the 28 replacements below are in. Checked against perf/data.{nl,en}.js and the bank at each level. Replacements tested on a scratch copy.

Not changed: the level 2 texts still name Werkkennis in the second sentence (the app's level-name rule).

## Intro, paragraph 1

"steer on numbers" is Dutch in English words (the module title keeps "steer on"). The paragraph ended on an empty "That is what this module is about"; it now says what the learner will be able to do, within what the four topics teach.

- **nl** introtext.js, perf.data, intro paragraph 1
  - Old: `Op je werk stuur je vaak op cijfers die anderen noteren, zoals stilstanden, leverdata of scores van een audit. Vraagt een engineer of zo’n cijfer klopt, dan wil je daar een goed antwoord op hebben. Daar gaat deze module over.`
  - New: `Op je werk stuur je vaak op cijfers die anderen noteren, zoals stilstanden, leverdata of auditscores. Vraagt een engineer of zo’n cijfer klopt, dan wil je daar een goed antwoord op hebben. Daarom leer je hier hoe zulke cijfers ontstaan, hoe je ze controleert en wat ze wel en niet zeggen.`
- **en** introtext.js, perf.data, intro paragraph 1
  - Old: `At work you often steer on numbers that other people write down, such as stoppages, delivery dates or audit scores. When an engineer asks whether such a number is right, you want to have a good answer. That is what this module is about.`
  - New: `At work you often rely on numbers that other people write down, such as stoppages, delivery dates or audit scores. When an engineer asks whether such a number is right, you want to have a good answer. So here you learn how these numbers come about, how to check them and what they do and do not say.`

## Intro, paragraph 2

The "Je begint met ... Dan volgt" run is the same as in kpis, goals and behaviour. Titles stay as in the index, in order.

- **nl** introtext.js, perf.data, intro paragraph 2
  - Old: `Je begint met Gegevens verzamelen, over wat je vastlegt en hoe een team dat volhoudt. Dan volgt de vraag Kun je het cijfer vertrouwen? Het derde onderwerp heet Waar komt het cijfer vandaan? Het laatste is Wat één cijfer verbergt, over wat een gemiddelde of totaal niet laat zien.`
  - New: `In Gegevens verzamelen kies je wat je vastlegt en hoe een team dat volhoudt. Het onderwerp Kun je het cijfer vertrouwen? gaat over fouten en hoe erg die zijn. Bij Waar komt het cijfer vandaan? volg je de weg van werkvloer naar bord. Het slot is Wat één cijfer verbergt, over wat een gemiddelde of totaal niet laat zien.`
- **en** introtext.js, perf.data, intro paragraph 2
  - Old: `You start with Collecting data, about what you record and how a team keeps it up. Then comes the question Can you trust the number? The third topic is called Where does the number come from? The last one is What one number hides, about what an average or a total does not show.`
  - New: `In Collecting data you choose what to record and how a team keeps it up. Can you trust the number? is about errors and how much they matter. With Where does the number come from? you follow the path from the floor to the board. The closing topic, What one number hides, shows what an average or a total leaves out.`

## collect 2

Hands over the recall answers on extra fields and states the recipe of the lesson; "try it out first" sits next to a pre question whose answer is a different first step (look at what exists).

- **nl** openers.perf.js, perf.data/collect, 2
  - Old: `Je weet nu welke velden een regel nodig heeft. Op Werkkennis zet je met een ploeg een registratie op die zij ook echt bijhouden. Daarvoor kies je weinig velden en een korte redenenlijst, en je probeert het eerst uit.`
  - New: `Je weet nu welke velden een registratie nodig heeft. Op Werkkennis zet je samen met een ploeg iets op dat ook na de eerste weken nog wordt ingevuld. Daarna weet je waar je begint, wat je vraagt en wat je met de regels doet.`
- **en** openers.perf.js, perf.data/collect, 2
  - Old: `You now know which fields a record needs. At Working knowledge you set up a record with a crew that they will really keep up. To get there you choose few fields and a short list of reasons, and you try it out first.`
  - New: `You now know which fields a record needs. At Working knowledge you and a crew set up something that still gets filled in after the first weeks. Afterwards you know where to start, what to ask for and what to do with the lines.`

## collect 3

"Met Gevorderd / Advanced is about". Gives the pre answer (tally by hand, a sample, for a set time) and the bank item about the clinic with no stop date. The lesson also has a review date, not only stopping.

- **nl** openers.perf.js, perf.data/collect, 3
  - Old: `Met Gevorderd kies je hoe je verzamelt. Dat kan met de hand, uit het systeem of automatisch, en soms is een steekproef genoeg. Ook spreek je vooraf af wanneer je weer stopt.`
  - New: `Uit het systeem halen lijkt vaak het makkelijkst, maar is het ook het beste? Op Gevorderd kies je hoe je verzamelt en hoeveel gevallen je bekijkt. Je weegt wat het mensen kost en hoe nauwkeurig het moet zijn.`
- **en** openers.perf.js, perf.data/collect, 3
  - Old: `Advanced is about choosing how you collect. That can be by hand, from the system or automatically, and sometimes a sample is enough. You also agree up front when you will stop again.`
  - New: `Pulling it from the system often looks easiest, but is it also best? At the Advanced level you choose how to collect and how many cases to look at. You weigh what it costs people and how precise it has to be.`

## collect 4

Truth: knowing who uses a form and what people fear does not show who may stop it (the lesson: the process owner, after compulsory records are checked). Also points at the pre answer, and uses the "Bij Expert / As an Expert" formula.

- **nl** openers.perf.js, perf.data/collect, 4
  - Old: `Bij Expert kijk je niet meer naar één formulier maar naar alles wat een team moet invullen. Je vraagt wie er iets mee doet en waar mensen bang voor zijn. Dan weet je wie een registratie mag stoppen.`
  - New: `Na een paar jaar vult een monteur soms drie keer hetzelfde in. Op Expert kijk je naar alle formulieren samen, wie er iets aan heeft en wat mensen zorgen baart. Ook komt aan bod wat je nagaat voor een formulier verdwijnt.`
- **en** openers.perf.js, perf.data/collect, 4
  - Old: `As an Expert you no longer look at one form but at everything a team has to fill in. You ask who uses it and what people are afraid of. That shows you who is allowed to stop a record.`
  - New: `After a few years a technician may fill in the same thing three times. At Expert level you look at all the forms together, who gains from them and what worries people. It also covers what to check before a form is dropped.`

## trust 2

Gives the pre answer (from the system you never find what is missing). Truth: "those errors" are bias and noise from level 1; the two-way check looks for wrong and missing lines.

- **nl** openers.perf.js, perf.data/trust, 2
  - Old: `Hiervoor zag je dat een cijfer op twee manieren mis kan zitten. Op Werkkennis ga je die fouten zelf zoeken, van het systeem naar de vloer en andersom. Zo ontdek je ook wat er helemaal niet in staat.`
  - New: `Twee soorten afwijking in een cijfer ken je nu. Op Werkkennis ga je zelf na of het klopt met wat er op de werkvloer gebeurt. Je zegt welke kant een verschil op gaat en meldt dat zonder iemand iets te verwijten.`
- **en** openers.perf.js, perf.data/trust, 2
  - Old: `Before this you saw that a number can be wrong in two ways. At Working knowledge you go looking for those errors yourself, from the system to the floor and back. That way you also find what is missing altogether.`
  - New: `A number can be off in two ways, as you saw. At Working knowledge you check for yourself whether it matches what happens on the floor. You say which way a difference leans and report it without blaming anybody.`

## trust 3

"With Advanced"; "note" is now "caveat"; and not every number gets a caveat (the lesson has four choices, and the adviser proposes).

- **nl** openers.perf.js, perf.data/trust, 3
  - Old: `Een fout vinden is nog geen reden om een cijfer weg te gooien. Op Gevorderd leg je de fout naast het besluit dat ervan afhangt. Daarna kun je zeggen of het cijfer goed genoeg is en welke kanttekening erbij hoort.`
  - New: `Een fout vinden is nog geen reden om een cijfer weg te gooien. Op Gevorderd leg je de fout naast het besluit dat ervan afhangt. Daarna kun je voorstellen wat er met het cijfer moet gebeuren.`
- **en** openers.perf.js, perf.data/trust, 3
  - Old: `Finding an error is no reason yet to throw a number away. With Advanced you put the error next to the decision that depends on it. Afterwards you can say whether the number is good enough and what note goes with it.`
  - New: `Finding an error is no reason yet to throw a number away. At the Advanced level you put the error next to the decision that depends on it. Afterwards you can propose what should happen to the number.`

## trust 4

"Weigh who gave it" hands over the pre answer (work or scorer) and a bank item. "As an Expert" formula.

- **nl** openers.perf.js, perf.data/trust, 4
  - Old: `Tot nu toe ging het om dingen die je kunt tellen of meten. Een auditscore of een enquête is iemands oordeel. Bij Expert weeg je wie dat oordeel gaf, wie niet antwoordde en of je er een doel aan mag hangen.`
  - New: `Tot nu toe ging het om dingen die je kunt tellen of meten. Een auditscore of een enquête is iets anders, want daar zit een oordeel in. Op Expert leer je wat je navraagt voor je zo’n cijfer gelooft of er een doel aan hangt.`
- **en** openers.perf.js, perf.data/trust, 4
  - Old: `So far it was about things you can count or measure. An audit score or a survey is somebody’s judgement. As an Expert you weigh who gave it, who did not answer and whether you can hang a target on it.`
  - New: `So far you have looked at things you can count or measure. An audit score or a survey is different, because there is a judgement inside it. At Expert level you learn what to ask before you trust such a number or hang a target on it.`

## source 2

"Does not have to guess" is the pre answer word for word.

- **nl** openers.perf.js, perf.data/source, 2
  - Old: `De stappen die een cijfer aflegt, ken je nu. Op Werkkennis vraag je zelf een uitdraai aan, zo duidelijk dat de maker niet hoeft te gokken. Voor je gaat rekenen, controleer je wat je hebt gekregen.`
  - New: `De stappen die een cijfer aflegt, ken je nu. Op Werkkennis vraag je zelf een uitdraai aan bij IT of de planning. Voor je ermee gaat rekenen, kijk je eerst of het bestand klopt met wat je vroeg.`
- **en** openers.perf.js, perf.data/source, 2
  - Old: `You have seen the path a number travels. At Working knowledge you ask for an extract yourself, so clearly that whoever makes it does not have to guess. Before you calculate, you check what you were given.`
  - New: `You have seen the path a number travels. At Working knowledge you ask IT or planning for an extract yourself. Before you calculate with it, you check that the file matches what you asked for.`

## source 3

Truth: the lesson says choose the leading source per decision, not one winner that counts from now on. "Record by record" is the pre answer. "With Advanced".

- **nl** openers.perf.js, perf.data/source, 3
  - Old: `Soms geven twee systemen voor hetzelfde een ander cijfer. Met Gevorderd leg je de lijsten regel voor regel naast elkaar en zoek je waar het verschil vandaan komt. Tot slot spreek je af welke bron voortaan telt.`
  - New: `De planning zegt het ene, de lijst van de teamleider het andere. Op Gevorderd leer je hoe je uitzoekt waar zo’n verschil vandaan komt. Je spreekt ook af welke bron bij welk besluit telt.`
- **en** openers.perf.js, perf.data/source, 3
  - Old: `Sometimes two systems give a different number for the same thing. With Advanced you match the lists record by record and look for where the gap comes from. In the end you agree which source counts from now on.`
  - New: `Planning says one thing, the team leader’s list another. At the Advanced level you learn how to find out where such a gap comes from. You also agree which source counts for which decision.`

## source 4

"Who may change, until when, what stays visible" is the answer to the pre question, the trace question and a bank item. "Bij Expert / As an Expert".

- **nl** openers.perf.js, perf.data/source, 4
  - Old: `Wie twee bronnen vergelijkt, komt fouten tegen die iemand wil herstellen. Bij Expert maak je daar regels voor binnen een organisatie. Het gaat om wie mag aanpassen, tot wanneer en wat je daarvan blijft zien.`
  - New: `Een uur voor het overleg vraagt een manager of je een cijfer nog even kunt aanpassen. Op Expert leer je wat je dan doet. Ook leer je welke afspraken over corrigeren ervoor zorgen dat mensen het cijfer blijven geloven.`
- **en** openers.perf.js, perf.data/source, 4
  - Old: `If you compare two sources, you come across errors that somebody wants to repair. As an Expert you set rules for that inside an organisation. They cover who may change a number, until when and what stays visible.`
  - New: `An hour before the meeting a manager asks you to just change a number. At Expert level you learn what to do then. You also learn which rules for correcting keep people trusting the number.`

## shape 2

The open cases are the answer to a practice question ("what do you check first") and a bank item.

- **nl** openers.perf.js, perf.data/shape, 2
  - Old: `Dat een gemiddelde veel verbergt, heb je gezien. Op Werkkennis kies je de samenvatting die past bij wat iemand wil weten. Je let ook op de gevallen die nog openstaan, want die tellen vaak niet mee.`
  - New: `Dat een gemiddelde veel verbergt, heb je gezien. Op Werkkennis kies je de samenvatting die past bij wat iemand wil weten. Je leert ook wat je nagaat voor je zo’n cijfer meldt.`
- **en** openers.perf.js, perf.data/shape, 2
  - Old: `An average hides a lot, as you saw. At Working knowledge you pick the summary that fits what somebody wants to know. You also watch the cases that are still open, because they are often left out.`
  - New: `An average hides a lot, as you saw. At Working knowledge you pick the summary that fits what somebody wants to know. You also learn what to check before you report such a number.`

## shape 3

Gives the pre answer (the share of hard work has changed) and the key of two recall questions.

- **nl** openers.perf.js, perf.data/shape, 3
  - Old: `Een totaal kan je ook op het verkeerde been zetten. Op Gevorderd splits je het uit in groepen en kijk je of de verhouding tussen makkelijk en moeilijk werk is veranderd. Dan weet je of je het totaal, de groepen of allebei laat zien.`
  - New: `Zakt het totaal, dan krijgt de ploeg al snel de schuld. Op Gevorderd leer je wat je eerst navraagt voor iemand dat zegt. Daarna kies je hoe je het cijfer eerlijk laat zien.`
- **en** openers.perf.js, perf.data/shape, 3
  - Old: `A total can also put you on the wrong track. At the Advanced level you split it into groups and check whether the share of easy and hard work has changed. Then you know whether to show the total, the groups or both.`
  - New: `When the total drops, the crew soon gets the blame. At the Advanced level you learn what to ask before anybody says that. You then choose how to show the number fairly.`

## shape 4

"A rare but serious case" is the pre answer and the first recall answer; a changed calculation is not something that "drops out" of a summary. "Bij Expert / As an Expert".

- **nl** openers.perf.js, perf.data/shape, 4
  - Old: `De directie ziet meestal alleen de samenvatting. Bij Expert bedenk je wat daarin wegvalt, zoals een zeldzaam maar ernstig geval of een berekening die halverwege het jaar is veranderd. Je zorgt dat de directie dat toch te zien krijgt.`
  - New: `De directie ziet vaak alleen een samenvatting, en die kan kloppen zonder alles te vertellen. Op Expert leer je wat je er zelf bij opzoekt. Daarnaast gaat het over wat je doet als halverwege het jaar anders wordt samengevat.`
- **en** openers.perf.js, perf.data/shape, 4
  - Old: `Senior management usually sees only the summary. As an Expert you think about what drops out of it, such as a rare but serious case or a calculation that changed halfway through the year. Your job is to make sure they still get to see it.`
  - New: `Senior management often sees only a summary, and that can be right without telling everything. At Expert level you learn what to look up yourself and put with it. Another question is what to do when the way of summing up changes halfway through the year.`
