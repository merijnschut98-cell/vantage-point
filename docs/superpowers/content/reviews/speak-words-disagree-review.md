# Review: speak.words, topic `disagree` (differ, feedback, askortell, badnews)

23 Dec 2026. Drafts on branch `sw-disagree`, nl and en, read against the contract, the proposal (3.1, 3.5, 3.6, 6), the writing checklist, the question standard, the three sister topics after their review, and the live lessons `pm.lead.feedback`, `.difficult`, `.situational`, `pm.negotiate.assert`, `.senior`, `pm.run.status`.

## Verdict

**Ready after the fixes below.** The four levels are right, the spoken sentences are mostly ones a person would say, and the texts to read fit their time. The faults: questions that repeat each other or a sister topic, two studies told not quite as they were, one Reply line that comes too early, and a round in which the choice was already made.

35 findings: 0 Critical, 19 Important, 16 Minor. All repairs are in the diff at the end.

## The six points

1. **Levels.** One disagreement in two sentences; feedback in four; choose between asking and telling, and switch; news that hurts, and the reaction. Each adds something, as proposed. **Seconds**, at 140 words a minute: the text of `hear` about 25 seconds plus pauses (limit 45), `clock` about 16 (40), the model answers 12 to 21. The Reply: two lines about 12 seconds, two answers about 25 to 30 (75). All fit. **Reply:** B3. **Title:** B1. **Drill `w32`:** A5.
2. **Questions.** Solved before looking at the key. Second defensible answer: D4, A2. Key that breaks its own lesson: A4. Given away: A6, B7. Double inside the topic: A1, B4, D5. Double with a sister topic or a live lesson: F1, F4, F5, B6. The `order` questions: no two steps can be swapped. Keys after the fixes: 6, 6, 6, 4 over the four places.
3. **Truth.** See the next section.
4. **Overlap.** One reminder each, with lesson titles that I checked against the live files. `pm.lead.feedback`: one difference was not named (F2). `perf.conversation.task` (not live yet) also cites Kluger and DeNisi, about figures for a team; here it is one paragraph about one sentence, so it can stay. `speak.words.nuance` keeps mixed news, `badnews` news that is only bad: the border holds, also in r4. `speak.words.hold` holds a boundary; `badnews` r3 holds a fact and gives a next moment. `pm.lead.difficult`, `pm.negotiate`: no second lesson.
5. **Terms.** See “Terms”.
6. **Language and script.** D7, D10, F6, F8, A3, B9, M1. See “Checked by script”.

## The sources

- **Yeomans and others (2020).** Read study 4 in the author manuscript (Imperial College). 771 people wrote a reply to someone with the opposite view on one of two social issues; part of them first read four tips. 1,548 raters with the opposite view, also recruited online, rated the replies of the taught writers as more persuasive (standardised effect .24). So the claim holds once the tips are named: D3.
- **The co-author.** Francesca Gino is an author. The Crossref record shows no correction or retraction. On [Many Co-Authors, paper 18](https://manycoauthors.org/gino/18), all four other authors state that she was **not** involved in collecting the data of any of the five studies. Yeomans wrote there on 7 Nov 2023 that a full independent audit was under way, and that data and code are on OSF (osf.io/2n59b). I found no published result of that audit. These are the authors' own statements. **Ruling: the lesson may cite it, as “Yeomans en collega's”, without a remark about her.** The advice is labelled as practice and stands without it. If a notice appears, only the second paragraph of `share` goes.
- **Kluger and DeNisi (1996).** Read the abstract, results and conclusion in the full article. 607 effects, 23,663 observations, average d = .41; “in over one third of the cases” performance fell; effectiveness “decreases as attention moves up the hierarchy closer to the self and away from the task”. The theory got “partial support”. The claim needed one correction: F3.
- **Manning and Amare (2017).** “Bad news first: How optimal directness depends on what is negated”, IEEE ProComm, DOI 10.1109/IPCC.2017.8013959. **The paper stayed closed**, and the page with the abstract did not load. I read the BYU press release, and the content of the abstract as a search engine shows it: 145 people; visual, textual and verbal messages; for social news a consistently small buffer; for physical facts, explaining first was never preferred to leading with the news. The new text claims no more than these two: B2.
- **Craft.** Two sentences in place of “yes, but”, asking or telling, the warning for a promised date: labelled. The silence of five counts and the handling of the first reaction carry no label, but claim no proof.

## Terms

**`boodschap` / `message` is there twice.** In `speak.words.core` it is what you claim about a topic, true or false. In `speak.words.rank` it is the decision or the question itself. **Change `rank`:** `core` is built on the word, and `rank` already says “zacht in de vorm en helder in de kern”, so *kern* and *vorm* are its natural pair. The running text of `rank` may keep “boodschap” as an ordinary word.

- nl old: `{ term: 'boodschap', def: 'Het besluit of de vraag zelf. Die blijft voor iedereen even duidelijk.' }`
- nl new: `{ term: 'kern', def: 'Het besluit of de vraag zelf. Die blijft voor iedereen even duidelijk.' }`
- en old: `{ term: 'message', def: 'The decision or the question itself. It stays equally clear for everyone.' }`
- en new: `{ term: 'core', def: 'The decision or the question itself. It stays equally clear for everyone.' }`

This is in `assert.nl.js` and `assert.en.js`, so not in the diff below.

The other terms of the four topics:

- No other term occurs twice in the module. No two definitions contradict each other.
- English “run-up” here and “warm-up” in `trim`, for one Dutch word: B9. `assert.en.js` has no “run-up” left.
- `waarneembaar gedrag` / `observable behaviour` is also a term in live `pm.lead`, with the same meaning. No change.
- `effect` here is `impact` in `pm.lead.feedback`; the card of part `four` names both.
- Close, but different and clear: `openlijk wisselen` and `open weglaten`; `wat ik zie` and `waarneembaar gedrag` (the card says how they relate).

## Checked by script

- `checkLesson`, `checkParts`, `checkVoice`, `checkQuestion` and `checkKindParity` of `validate.js`, before and after: the only messages are the expected ones (no `meta.parts` yet, kind `reply`, field `lines`, the new self-check items).
- nl and en: same questions, kinds, order, answer places, parts, `ask` and voice settings.
- `questionlint.js`: no signals before or after. No key is more than 15 percent longer or shorter than all other options.
- The diff passes `git apply --check` on the worktree `sw-disagree` and gives the checked files when applied to a copy.

The texts below are literal (`\n` is a line break); lists of options are joined with “ / ”.

## Important

**D1. `differ` p0: the scene does not hold.** A daily start at four in the afternoon is not a daily start, and nothing said why he wanted it, so “a calmer start” came from nowhere. Now it moves from seven to nine, with his reason, and the key gives one reason, as the lesson asks.

`differ` p0.q

- nl old: Een collega wil de dagstart naar vier uur ’s middags verplaatsen. Jij vindt dat de nachtploeg dan buiten de boot valt. Na welke reactie hoort hij jouw punt het best?
- nl new: Een collega wil de dagstart van zeven naar negen uur verplaatsen, omdat het om zeven uur zo druk is. Jij vindt dat de nachtploeg dan buiten de boot valt. Na welke reactie hoort hij jouw punt het best?

`differ` p0.options

- nl old: “Ja, maar om vier uur krijg je de nacht er echt niet bij.” / “Je wilt een rustiger begin, ik ook. Om vier uur mist de nacht het.” / “Goed idee, we kunnen dat gewoon eens een weekje gaan proberen.” / “Volgens mij zit er in je plan geen gedachte aan de nachtploeg.”
- nl new: “Ja, maar om negen uur krijg je de nachtploeg er niet meer bij.” / “Je wilt een rustiger begin, ik ook. Om negen uur is de nacht al weg.” / “Goed idee, we kunnen dat gewoon eens een weekje gaan proberen.” / “Volgens mij heb je in dit plan niet aan de nachtploeg gedacht.”

`differ` p0.answer

- nl old: “Je wilt een rustiger begin, ik ook. Om vier uur mist de nacht het.”
- nl new: “Je wilt een rustiger begin, ik ook. Om negen uur is de nacht al weg.”

`differ` p0.why

- nl old: Hij hoort dat zijn doel is aangekomen en waar jij het probleem ziet. “Ja, maar” en “geen gedachte aan” vragen om verdediging. “Goed idee” verzwijgt wat jij vindt.
- nl new: Hij hoort dat zijn doel is aangekomen en waar jij het probleem ziet. Na “ja, maar” of een verwijt gaat hij zijn plan verdedigen. “Goed idee” verzwijgt wat jij vindt.

`differ` p0.q

- en old: A colleague wants to move the daily start to four in the afternoon. You think the night shift will be left out. After which reply is he most likely to hear your point?
- en new: A colleague wants to move the daily start from seven to nine, because seven is so hectic. You think the night shift will be left out. After which reply is he most likely to hear your point?

`differ` p0.options

- en old: “Yes, but at four you are not going to get nights in.” / “You want a calmer start, so do I. At four, nights miss it.” / “Good idea, we can simply give that a try for a week and see.” / “I think there is no thought for the night shift in your plan.”
- en new: “Yes, but at nine you won’t get the night shift in any more.” / “You want a calmer start, so do I. By nine the night shift has left.” / “Good idea, we can simply give that a try for a week and see.” / “I don’t think you gave the night shift any thought in this plan.”

`differ` p0.answer

- en old: “You want a calmer start, so do I. At four, nights miss it.”
- en new: “You want a calmer start, so do I. By nine the night shift has left.”

`differ` p0.why

- en old: He hears that his aim landed and where you see the problem. “Yes, but” and “no thought” ask him to defend. “Good idea” hides what you think.
- en new: He hears that his aim landed and where you see the problem. After “yes, but” or a reproach he starts defending his plan. “Good idea” hides what you think.

**D3. `differ` part `share`: the study is told too freely.** The writers were taught a recipe of four tips (acknowledge, find agreement, positive wording, soften). Their replies were compared with those of writers without it. “When the writer voiced understanding and agreement” suggests that this part alone was tested.

`differ` part share, teach

- nl old: In een online experiment vonden lezers met een andere mening reacties overtuigender als de schrijver onder meer begrip en instemming uitsprak (Yeomans en collega’s, 2020). Het waren geschreven reacties over maatschappelijke kwesties. De stap naar je werk is onze stap.
- nl new: In een online experiment kregen sommige schrijvers tips, zoals: toon begrip en zoek iets waar je het mee eens bent. Lezers met een andere mening vonden hun reacties overtuigender (Yeomans en collega’s, 2020). Het ging over maatschappelijke kwesties. De stap naar je werk is onze stap.
- en old: In an online experiment, readers with a different opinion found replies more persuasive when the writer voiced understanding and agreement, among other things (Yeomans and others, 2020). These were written replies on social issues. The step to your work is ours.
- en new: In an online experiment some of the writers were given four tips, such as: show understanding and find something you agree on. Readers with a different opinion rated their replies as more persuasive (Yeomans and others, 2020). The topics were social issues. The step to your work is ours.

**D4. `differ` r1: two honest openings.** He sees nothing in the plan, so “I do wonder whether you have thought about this long enough” is honest too. The question now also asks that the other keeps listening.

`differ` r1.q

- nl old: Een collega wil de voorraad voortaan met een app tellen. Jij ziet niets in het plan. Met welke zin kun je toch eerlijk beginnen?
- nl new: Een collega wil de voorraad voortaan met een app tellen. Jij ziet niets in het plan. Met welke zin begin je, zodat je eerlijk bent en hij blijft luisteren?
- en old: A colleague wants to count stock with an app from now on. You see nothing in the plan. Which sentence lets you start honestly anyway?
- en new: A colleague wants to count stock with an app from now on. You see nothing in the plan. Which sentence do you start with, so that you are honest and he keeps listening?

**D5. `differ` r2: same case as `askortell`.** “Call it an idea, we measured one day” and the situation of `askortell` (“call it a first estimate, we measured one week”) are one exercise; `hedges.fair` r2 is close as well. New case.

`differ` r2.q

- nl old: Een collega wil de klant morgen een oplossing laten zien. Jullie hebben alleen de cijfers van maandag. Je zei al: “Je wilt morgen iets tonen.” Wat is de beste tweede zin?
- nl new: Een collega wil dit weekend het hele magazijn opnieuw indelen. Je zei al: “Je wilt dat niemand meer hoeft te zoeken.” Wat is de beste tweede zin?

`differ` r2.options

- nl old: “Ik zou het een idee noemen en geen oplossing, want we hebben één dag gemeten.” / “Ik vind je plan gewoon veel te vroeg, en dat zie je zelf denk ik ook wel.” / “Ik zou nog niets laten zien, want we hebben pas één dag gemeten.” / “Er zijn een hoop redenen om dit niet te doen, ik mail ze je vanavond.”
- nl new: “Ik zou met één gangpad beginnen, want dan zien we maandag al of het werkt.” / “Ik vind je plan gewoon veel te groot, en dat zie je zelf denk ik ook wel.” / “Ik zou nog een week wachten, want de avondploeg weet nog van niets.” / “Er zijn een hoop redenen om dit niet te doen, ik mail ze je vanavond.”

`differ` r2.answer

- nl old: “Ik zou het een idee noemen en geen oplossing, want we hebben één dag gemeten.”
- nl new: “Ik zou met één gangpad beginnen, want dan zien we maandag al of het werkt.”

`differ` r2.close

- nl old: “Ik zou nog niets laten zien, want we hebben pas één dag gemeten.”
- nl new: “Ik zou nog een week wachten, want de avondploeg weet nog van niets.”

`differ` r2.why

- nl old: Beide geven jouw kijk met een reden. De beste laat zijn doel heel: hij kan morgen toch iets tonen. Niets laten zien is beter als de klant een idee meteen als besluit opvat.
- nl new: Beide geven jouw kijk met een reden. De beste laat zijn doel heel: dit weekend wordt er al iets beter. Wachten is beter als de avondploeg maandag anders niets kan vinden.

`differ` r2.q

- en old: A colleague wants to show the client a solution tomorrow. You only have Monday’s figures. You already said: “You want to show something tomorrow.” What is the best second sentence?
- en new: A colleague wants to rearrange the whole warehouse this weekend. You already said: “You want nobody to have to search any more.” What is the best second sentence?

`differ` r2.options

- en old: “I’d call it a first idea, not an answer, because we have measured for one day.” / “I find your plan much too early, and I think you can see that yourself.” / “I’d show nothing yet, because we have measured for just one day.” / “There are plenty of reasons not to do this, I’ll email them tonight.”
- en new: “I’d start with one aisle, because then we’ll see on Monday if it works.” / “I find your plan much too big, and I think you can see that yourself.” / “I’d wait another week, because the evening shift hasn’t been told yet.” / “There are plenty of reasons not to do this, I’ll email them tonight.”

`differ` r2.answer

- en old: “I’d call it a first idea, not an answer, because we have measured for one day.”
- en new: “I’d start with one aisle, because then we’ll see on Monday if it works.”

`differ` r2.close

- en old: “I’d show nothing yet, because we have measured for just one day.”
- en new: “I’d wait another week, because the evening shift hasn’t been told yet.”

`differ` r2.why

- en old: Both give your view with a reason. The best one keeps his aim whole: he can still show something. Showing nothing is better if the client would take an idea as a decision.
- en new: Both give your view with a reason. The best one keeps his aim whole: something already gets better this weekend. Waiting is better if the evening shift would otherwise find nothing on Monday.

**F1. `feedback` p0: the scene of `speak.words.tone`.** A weekly list that comes on Wednesday is p0 and the example of `tone`, and the situation of `pm.lead.feedback`. New scene.

`feedback` p0.q

- nl old: Femke stuurt de actielijst voor de derde week te laat. Je gaat het haar zeggen. Welke zin kan ze het minst wegwuiven?
- nl new: Femke zet acties op het bord op ‘klaar’ terwijl ze nog niet klaar zijn. Je gaat er iets van zeggen. Welke zin kan ze het minst wegwuiven?

`feedback` p0.options

- nl old: “Je neemt die actielijst de laatste tijd niet serieus.” / “Iedereen merkt dat je er met je hoofd niet bij bent.” / “De lijst van maandag kwam pas woensdag om elf uur.” / “We moeten het eens hebben over je gedrag in ons team.”
- nl new: “Je neemt de acties op het bord de laatste tijd niet serieus.” / “Iedereen merkt dat je er met je hoofd niet bij bent.” / “Actie 12 stond op klaar, en de kast is nog niet besteld.” / “We moeten het eens hebben over hoe jij hier werkt.”

`feedback` p0.answer

- nl old: “De lijst van maandag kwam pas woensdag om elf uur.”
- nl new: “Actie 12 stond op klaar, en de kast is nog niet besteld.”

`feedback` p0.why

- nl old: Een dag en een tijd kan ze nakijken. “Niet serieus” en “er met je hoofd niet bij” zijn jouw oordeel, en over een oordeel kun je lang twisten.
- nl new: Het bord en de bestelling kan ze nakijken. “Niet serieus” en “er met je hoofd niet bij” zijn jouw oordeel, en over een oordeel kun je lang twisten.

`feedback` p0.q

- en old: Femke sends the action list late for the third week. You are going to tell her. Which sentence is hardest for her to wave away?
- en new: Femke marks actions on the board as “done” when they are not done yet. You are going to say something about it. Which sentence is hardest for her to wave away?

`feedback` p0.options

- en old: “You haven’t been taking that action list seriously lately.” / “Everyone can tell that your mind is somewhere else.” / “Monday’s list did not arrive until Wednesday at eleven.” / “We need to have a word about your behaviour in our team.”
- en new: “You haven’t been taking that action board seriously lately.” / “Everyone can tell that your mind is somewhere else.” / “Action 12 said done, and the cabinet hasn’t been ordered yet.” / “We need to have a word about the way you work in here.”

`feedback` p0.answer

- en old: “Monday’s list did not arrive until Wednesday at eleven.”
- en new: “Action 12 said done, and the cabinet hasn’t been ordered yet.”

`feedback` p0.why

- en old: She can check a day and a time. “Not serious” and “mind somewhere else” are your judgement, and a judgement can be argued about for a long time.
- en new: She can check the board and the order. “Not seriously” and “mind somewhere else” are your judgement, and a judgement can be argued about for a long time.

**F3. `feedback` part `saw`: Kluger and DeNisi say something else.** The paper says that feedback works less well as attention moves to the self. It does not say that the drops in performance happened more often then. Also shorter.

`feedback` part saw, teach

- nl old: Kluger en DeNisi (1996) telden veel studies naar feedback op prestaties bij elkaar op, in het lab en op het werk. Gemiddeld hielp het, maar in ruim een derde van de gevallen ging de prestatie omlaag, eerder als de aandacht van de taak naar de persoon ging. Dat het voor jouw gesprek geldt, is onze stap.
- nl new: Kluger en DeNisi (1996) legden veel studies naar feedback naast elkaar, uit het lab en van het werk. Gemiddeld hielp feedback, maar in ruim een derde van de gevallen werd de prestatie slechter. Het werkte minder goed als de aandacht van de taak naar de persoon verschoof. Dat dit ook voor jouw gesprek geldt, is onze stap.
- en old: Kluger and DeNisi (1996) pooled many studies of feedback on performance, in the lab and at work. On average it helped, but in over a third of cases performance went down, more so when attention moved from the task to the person. That it holds for your conversation is our step.
- en new: Kluger and DeNisi (1996) pooled many studies of feedback, in the lab and at work. On average it helped, but in over a third of cases performance got worse. It worked less well when attention moved from the task to the person. That this holds for your conversation too is our step.

**F4. `feedback` r3: third late-figures scene.** Same scene as `tone` and as the old p0. New scene; the wrong options stay the three things people really say.

`feedback` r3.q

- nl old: De cijfers van een collega waren te laat. Welk effect kun je het best noemen?
- nl new: Een collega zou een vergaderzaal reserveren voor het gesprek met de klant en vergat het. Welk effect kun je het best noemen?

`feedback` r3.options

- nl old: “Iedereen in het team vindt dat heel erg vervelend.” / “Ik moest de klant vertellen dat het een dag later wordt.” / “Dat is niet goed voor de sfeer en het vertrouwen hier.” / “Als dit zo doorgaat, gaat het hele project nog mislukken.”
- nl new: “Iedereen in het team vindt dat heel erg vervelend.” / “Ik stond met vier mensen van de klant op de gang.” / “Dat is niet goed voor de sfeer en het vertrouwen hier.” / “Als dit zo doorgaat, raken we die klant straks nog kwijt.”

`feedback` r3.answer

- nl old: “Ik moest de klant vertellen dat het een dag later wordt.”
- nl new: “Ik stond met vier mensen van de klant op de gang.”

`feedback` r3.why

- nl old: Dit is gebeurd en jij was erbij. “Iedereen” kun je niet waarmaken, en de sfeer en het mislukken zijn voorspellingen waar hij tegenin kan gaan.
- nl new: Dit is gebeurd en jij was erbij. “Iedereen” kun je niet waarmaken, en over de sfeer of een klant die misschien weggaat kan hij met je in discussie.

`feedback` r3.q

- en old: A colleague’s figures were late. Which effect is best to name?
- en new: A colleague was going to book a meeting room for the talk with the client and forgot. Which effect is best to name?

`feedback` r3.options

- en old: “Everyone in the team finds that really very annoying.” / “I had to tell the client it would be a day later.” / “That is not good for the mood and the trust in here.” / “If this goes on, the whole project is going to fail.”
- en new: “Everyone in the team finds that really very annoying.” / “I stood in the corridor with four people from the client.” / “That is not good for the mood and the trust in here.” / “If this goes on, we are going to end up losing that client.”

`feedback` r3.answer

- en old: “I had to tell the client it would be a day later.”
- en new: “I stood in the corridor with four people from the client.”

`feedback` r3.why

- en old: This happened and you were there. You can’t back up “everyone”, and the mood and the failure are predictions he can argue with.
- en new: This happened and you were there. You can’t back up “everyone”, and he can argue with you about the mood or a client who might leave.

**F5. `feedback` r4: the silence question exists already.** “They say nothing after your request, what do you do?” is `speak.words.ask` r3, practice c0 of `range`, and `badnews` r2. The slot now tests what this part teaches: hear the fifth sentence that slips in.

`feedback` r4.q

- nl old: Je gaf een collega in vier zinnen feedback over een lijst die te laat kwam, met je verzoek als laatste. Hij kijkt je aan en zegt niets. Wat doe je?
- nl new: Je hoort jezelf terug: “Het gaat om de vrachtwagen van gisteren. Je tekende de vrachtbrief zonder te tellen. We kwamen vanmorgen zes dozen tekort. Dat gaat bij jou eigenlijk al maanden zo. Tel je de lading van vanmiddag voordat je tekent?” Welke zin haal je eruit?

`feedback` r4.hint

- nl old: Wiens beurt is het na een verzoek?
- nl new: Geef elke zin zijn plek uit de les. Welke zin houd je over?

`feedback` r4.options

- nl old: Een tweede voorbeeld van vorige maand erbij geven / Uitleggen dat je het niet vervelend bedoelt, hoor / Je verzoek herhalen, zodat het goed aankomt / Stil blijven en wachten tot hij zelf reageert
- nl new: “Je tekende de vrachtbrief zonder te tellen.” / “We kwamen vanmorgen zes dozen tekort.” / “Dat gaat bij jou eigenlijk al maanden zo.” / “Tel je de lading van vanmiddag voordat je tekent?”

`feedback` r4.answer

- nl old: Stil blijven en wachten tot hij zelf reageert
- nl new: “Dat gaat bij jou eigenlijk al maanden zo.”

`feedback` r4.why

- nl old: Je hebt iets gevraagd, dus hij is aan zet. Een extra voorbeeld maakt van één punt een dossier, en een uitleg maakt je boodschap kleiner.
- nl new: Deze zin heeft geen plek. Hij maakt van één vrachtwagen een dossier, en de ander gaat over die maanden praten in plaats van over het tellen van vanmiddag.

`feedback` r4.q

- en old: You gave a colleague feedback in four sentences about a list that came late, with your request last. He looks at you and says nothing. What do you do?
- en new: You play yourself back: “This is about yesterday’s lorry. You signed the delivery note without counting. This morning we were six boxes short. It has been like this with you for months. Will you count this afternoon’s load before you sign?” Which sentence do you take out?

`feedback` r4.hint

- en old: After a request, whose turn is it?
- en new: Give each sentence its place from the lesson. Which one is left over?

`feedback` r4.options

- en old: Add a second example from last month / Explain that you don’t mean it in a bad way / Repeat your request, so that it lands well / Stay quiet and wait until he responds himself
- en new: “You signed the delivery note without counting.” / “This morning we were six boxes short.” / “It has been like this with you for months.” / “Will you count this afternoon’s load before you sign?”

`feedback` r4.answer

- en old: Stay quiet and wait until he responds himself
- en new: “It has been like this with you for months.”

`feedback` r4.why

- en old: You asked something, so it is his move. An extra example turns one point into a file, and an explanation makes your message smaller.
- en new: This sentence has no place. It turns one lorry into a case file, and the other person will talk about those months instead of about counting this afternoon.

**A1. `askortell` r2: same test as c0.** Both ask to spot a question with a verdict in it. r2 now asks him to say the view himself, which was taught and not tested.

`askortell` r2.q

- nl old: Je loopt met een teamleider langs zijn lijn. Welke vraag verbergt een oordeel?
- nl new: Een collega wil morgen een nieuwe looproute invoeren. Jij vindt dat de operators er eerst naar moeten kijken, en dat is niet gebeurd. Wat zeg je?

`askortell` r2.hint

- nl old: Bij welke vraag is er maar één antwoord dat de vrager wil horen?
- nl new: Stel dat jij die collega bent. Na welke zin hoef je niet te raden wat er bedoeld wordt?

`askortell` r2.options

- nl old: “Waar in de lijn zag jij het werk stil komen te liggen?” / “Heb je er niet aan gedacht om eerst te gaan kijken?” / “Wat verwacht je dat er verandert als dit werkt?” / “Wie van de operators heeft hier al naar gekeken?”
- nl new: “Denk je niet dat de operators hier iets van gaan vinden?” / “Heb je de operators er eigenlijk wel bij betrokken?” / “Ik zou eerst de operators laten kijken, want zij lopen hem.” / “Hoe denk je dat de operators morgen gaan reageren?”

`askortell` r2.answer

- nl old: “Heb je er niet aan gedacht om eerst te gaan kijken?”
- nl new: “Ik zou eerst de operators laten kijken, want zij lopen hem.”

`askortell` r2.why

- nl old: De vrager vindt dat hij had moeten kijken. Zeg dat dan: “Ik zou eerst gaan kijken.” Op de andere drie vragen is elk antwoord bruikbaar.
- nl new: Je hebt al een mening, dus zeg die met je reden. In de drie vragen hoort hij dat er iets mis is, en moet hij raden wat jij wilt.

`askortell` r2.q

- en old: You walk along a line with its team leader. Which question hides a verdict?
- en new: A colleague wants to bring in a new walking route tomorrow. You think the operators should look at it first, and that hasn’t happened. What do you say?

`askortell` r2.hint

- en old: With which question is there just one answer the asker wants to hear?
- en new: Imagine you are that colleague. After which sentence don’t you have to guess what is meant?

`askortell` r2.options

- en old: “Where in this process did you see the waiting start?” / “Didn’t it occur to you to go and look first?” / “What do you expect to change if this works out?” / “Which operator already has a view on this problem?”
- en new: “Don’t you think the operators will have views on this?” / “Did you actually get the operators involved in this?” / “I’d let the operators look first, because they walk it.” / “How do you think the operators will react tomorrow?”

`askortell` r2.answer

- en old: “Didn’t it occur to you to go and look first?”
- en new: “I’d let the operators look first, because they walk it.”

`askortell` r2.why

- en old: The asker thinks he should have looked. Then say so: “I’d go and look first.” With the other three, any answer is useful.
- en new: You already have a view, so say it with your reason. The three questions tell him something is wrong and leave him guessing what you want.

**A2. `askortell` c0: a “real question” with a view in it.** “What would convince you it is something else?” shows that the asker thinks it is something else. By the test of the lesson it is not a real question.

`askortell` c0.options

- nl old: “Wat zag je gebeuren vlak voor de stop?” / “Is jouw antwoord niet een beetje kort door de bocht?” / “Waarom heb je niet gewoon de cijfers gepakt?” / “Wat zou jou overtuigen dat het iets anders is?” / “Denk je niet dat de ploeg dit gaat haten?”
- nl new: “Wat zag je gebeuren vlak voor de stop?” / “Is jouw antwoord niet een beetje kort door de bocht?” / “Waarom heb je niet gewoon de cijfers gepakt?” / “Wie stond erbij toen de band stilviel?” / “Denk je niet dat de ploeg dit gaat haten?”

`askortell` c0.answers

- nl old: “Wat zag je gebeuren vlak voor de stop?” / “Wat zou jou overtuigen dat het iets anders is?”
- nl new: “Wat zag je gebeuren vlak voor de stop?” / “Wie stond erbij toen de band stilviel?”

`askortell` c0.options

- en old: “What did you see happen just before the stop?” / “Isn’t your answer jumping to conclusions a bit?” / “Why didn’t you just take the figures?” / “What would convince you it is something else?” / “Don’t you think the shift is going to hate this?”
- en new: “What did you see happen just before the stop?” / “Isn’t your answer jumping to conclusions a bit?” / “Why didn’t you just take the figures?” / “Who was there when the belt stopped?” / “Don’t you think the shift is going to hate this?”

`askortell` c0.answers

- en old: “What did you see happen just before the stop?” / “What would convince you it is something else?”
- en new: “What did you see happen just before the stop?” / “Who was there when the belt stopped?”

**A3. `askortell` example (nl): wrong person.** Nadia shows the screen to the team leaders in an hour, not to you. The English is right.

`askortell` part switch, example

- nl old: en laat het je over een uur zien.
- nl new: en laat het hun over een uur zien.

**A4. `askortell` r3: the key hides a verdict.** “Which day could slip?” presumes that a day will slip, which is just what Wouter denies.

`askortell` r3.options

- nl old: “Tel de dagen maar na, dan zie je zelf dat het niet past.” / “Ik draai het om: welke dag mag volgens jou uitlopen?” / “Merk je dat je nu vooral jezelf aan het verdedigen bent?” / “Goed, we merken het wel als de eerste datum niet lukt.”
- nl new: “Tel de dagen maar na, dan zie je zelf dat het niet past.” / “Ik draai het om: waar heb jij de meeste ruimte ingebouwd?” / “Merk je dat je nu vooral jezelf aan het verdedigen bent?” / “Goed, we merken het wel als de eerste datum niet lukt.”

`askortell` r3.answer

- nl old: “Ik draai het om: welke dag mag volgens jou uitlopen?”
- nl new: “Ik draai het om: waar heb jij de meeste ruimte ingebouwd?”

`askortell` r3.options

- en old: “Count the days yourself, then you will see it doesn’t fit.” / “Let me turn it round: which day could slip, you think?” / “Do you notice you are mostly defending yourself now?” / “Fine, we will notice if the first date is missed.”
- en new: “Count the days yourself, then you will see it doesn’t fit.” / “Let me turn it round: where did you build in the most slack?” / “Do you notice you are mostly defending yourself now?” / “Fine, we will notice if the first date is missed.”

`askortell` r3.answer

- en old: “Let me turn it round: which day could slip, you think?”
- en new: “Let me turn it round: where did you build in the most slack?”

**A5. `askortell`: the choice was never made aloud.** The drill prompt says “ask”, and the take was called “Now: tell”. The drill card now says why asking fits (time, a cheap miss). The take gives the changed facts and lets him choose first. r4 and r5 change places, because the new r4 would give that choice away.

`askortell` part drill, teach

- nl old: Jij bent coach en je vraagt.\n\n
- nl new: Jij bent coach. Er is tijd en een misser kost weinig, dus je vraagt.\n\n
- en old: You are the coach and you ask.\n\n
- en new: You are the coach. There is time and a miss costs little, so you ask.\n\n

`askortell` part tell, title

- nl old: En nu: zeggen
- nl new: Kies opnieuw
- en old: Now: tell
- en new: Choose again

`askortell` part tell, teach

- nl old: Je vroeg de leerling wat hij verwacht, en hij zegt: “Komt wel goed.” Nu start het experiment over een uur op een drukke lijn, en een fout kost een hele dienst productie.\n\nWissel openlijk: zeg dat je nu niet meer vraagt. Zeg dan wat je wilt, geef je reden en sluit af met één echte vraag, voor als hij iets weet wat jij mist. Stop dan.
- nl new: Je vroeg de leerling wat hij verwacht, en hij zegt: “Komt wel goed.” Dan hoor je dat het experiment over een uur start op een drukke lijn. Een fout kost een hele dienst productie.\n\nKies eerst: nog een vraag, of zeggen? Neem dan op wat je tegen hem zegt. Wissel je, zeg dat er dan bij. Geef wat je wilt en je reden, en sluit af met één echte vraag, voor als jij iets mist. Stop dan.
- en old: You asked the learner what they expect, and they say: “It’ll be fine.” Now the experiment starts in an hour on a busy line, and a mistake costs a whole shift of output.\n\nSwitch openly: say that you are done asking. Then say what you want, give your reason and end with one real question, in case they know something you miss. Then stop.
- en new: You asked the learner what they expect, and they say: “It’ll be fine.” Then you hear that the experiment starts in an hour on a busy line. A mistake costs a whole shift of output.\n\nChoose first: another question, or tell? Then record what you say to them. If you switch, say so. Give what you want and your reason, and end with one real question, in case you are missing something. Then stop.

**A6. `askortell` r4: the stem and the hint give the answer.** The stem said that failing costs next to nothing, and the key repeated it. The new question asks what would change the choice.

`askortell` r4.q

- nl old: Een leerling wil aan één werkbank een uur lang een andere volgorde proberen. Jij verwacht dat het niet werkt, en misgaan kost bijna niets. Waarom past hier een vraag?
- nl new: Een leerling wil aan één werkbank een uur lang een andere volgorde proberen. Jij verwacht dat het niet werkt, en toch stel je een vraag. Wanneer zou je het hem wél gewoon zeggen?

`askortell` r4.hint

- nl old: Wat krijgt de leerling als het misgaat, en wat kost dat?
- nl new: Zoek wat er in de situatie zelf verandert, en niet alleen in het gesprek.

`askortell` r4.options

- nl old: Hij kan van de uitkomst zelf leren, en een misser kost weinig / Als coach hoor je je eigen mening voor je te houden, ook later / Dan kun je naderhand zeggen dat je hem hebt gewaarschuwd / Een vraag klinkt vriendelijker, ook als er veel op het spel staat
- nl new: Als een tweede coach ook denkt dat zijn volgorde niet gaat werken / Als hij je vraag moeilijk vindt en er even over moet nadenken / Als hij zijn plan al aan een paar collega’s heeft laten zien / Als er straks een spoedorder over diezelfde werkbank moet

`askortell` r4.answer

- nl old: Hij kan van de uitkomst zelf leren, en een misser kost weinig
- nl new: Als er straks een spoedorder over diezelfde werkbank moet

`askortell` r4.why

- nl old: De lage prijs maakt ruimte om te leren. Kost een misser veel, dan zeg je het. Een vraag om later gelijk te krijgen is een verkapte mening.
- nl new: Dan kost een misser ineens veel, en is de ruimte om te leren weg. Dat een ander het met je eens is, maakt het nog steeds een verwachting. En nadenken is juist wat je vraag moest doen.

`askortell` r4.q

- en old: A learner wants to try a different sequence at one workbench for an hour. You expect it to fail, and failing costs next to nothing. Why does a question fit here?
- en new: A learner wants to try a different sequence at one workbench for an hour. You expect it to fail, and still you ask a question. When would you simply tell him instead?

`askortell` r4.hint

- en old: What does the learner get if it goes wrong, and what does that cost?
- en new: Look for what changes in the situation itself, and not just in the conversation.

`askortell` r4.options

- en old: He can learn from the outcome himself, and a miss costs little / As a coach you should keep your own opinion to yourself, later too / Then your opinion was on record and you can say you warned him / A question sounds friendlier, even when a lot is at stake
- en new: If a second coach also thinks that his sequence won’t work / If he finds your question hard and needs a while to think / If he has already shown the experiment to a few colleagues / If a rush order is about to go through that same workbench

`askortell` r4.answer

- en old: He can learn from the outcome himself, and a miss costs little
- en new: If a rush order is about to go through that same workbench

`askortell` r4.why

- en old: The low price makes room to learn. If a miss costs a lot, you tell. A question meant to be proved right later is a disguised opinion.
- en new: Then a miss suddenly costs a lot, and the room to learn is gone. Someone agreeing with you still leaves it an expectation. And thinking is just what your question was meant to start.

`askortell` parts drill and tell, ask

- nl old: drill: ['r4'], tell: ['r5']
- nl new: drill: ['r5'], tell: ['r4']
- en old: drill: ['r4'], tell: ['r5']
- en new: drill: ['r5'], tell: ['r4']

**B1. `badnews` title against its own rule.** The title says “in your first sentence”; the lesson, the situation and the example put a warning sentence there. “Slecht nieuws voorop” / “Bad news first” is also the term of the lesson. The title was in the approved proposal, so the integrator should know that it changes.

`badnews` title

- nl old: Slecht nieuws in je eerste zin
- nl new: Slecht nieuws voorop
- en old: Bad news in your first sentence
- en new: Bad news first

**B2. `badnews` parts `first` and `warn`: the study, and what is practice.** The people compared two versions per case and valued clear and direct most. They saw visual, written and spoken messages, so “on paper” is wrong. And the study does support the short warning for news about a relationship or being fired; the card called that craft.

`badnews` part first, teach

- nl old: Twee Amerikaanse onderzoekers lieten 145 mensen kiezen tussen versies van bedachte slechte berichten. De meesten hadden liever weinig of geen aanloop (Manning en Amare, 2017). Dat was op papier. De stap naar jouw gesprek is onze stap.
- nl new: Twee Amerikaanse onderzoekers legden 145 mensen bedachte slechte berichten voor, telkens in twee versies. De meesten hechtten het meest aan duidelijk en direct (Manning en Amare, 2017). Ze stelden zich het nieuws alleen voor. De stap naar jouw gesprek is onze stap.
- en old: Two American researchers had 145 people choose between versions of made-up bad messages. Most preferred little or no run-up (Manning and Amare, 2017). That was on paper. The step to your conversation is ours.
- en new: Two American researchers showed 145 people made-up bad news, each time in two versions. Most of them valued clear and direct above all (Manning and Amare, 2017). They were only imagining the news. The step to your conversation is ours.

`badnews` part warn, teach

- nl old: Daarna komt meteen het nieuws.\n\nDoe dat als het de ander zelf raakt: zijn baan, zijn naam of iets wat hij beloofde. Moet er nu gehandeld worden, zoals bij gevaar, sla de zin dan over. De lezers in het onderzoek wilden bij feiten over de buitenwereld geen aanloop. De rest is vakwijsheid.
- nl new: Komt het nieuws er direct achteraan, dan staat het nog steeds voorop.\n\nDoe dat als het de ander zelf raakt: zijn baan, zijn naam of iets wat hij beloofde. In het onderzoek kozen mensen bij nieuws over een relatie of ontslag ook voor zo’n korte buffer, en bij feiten, zoals brand, niet. Dat het bij een beloofde datum helpt, is vakwijsheid.\n\nKan iemand gewond raken? Sla de zin dan over.
- en old: The news follows at once.\n\nDo that when it touches them personally: their job, their name or something they promised. When action is needed now, as with danger, skip it. The readers in the study wanted no run-up for facts about the physical world. The rest is craft.
- en new: If the news follows at once, it still comes first.\n\nDo that when it touches them personally: their job, their name or something they promised. In the study people also chose a short buffer like this for news about a relationship or being fired, and not for facts such as a fire. That it helps with a promised date is practice, not proof.\n\nCan someone get hurt? Then skip it.

**B3. `badnews` Reply: the second line came too early.** Said aloud after three answers. Old line after a firm answer: fits. After a vague one: “go live anyway” answers something he has not heard. After no news: it does not fit. The new line is a promise and a push, and fits all three. The card says what to do if the news was not out yet, and gives him a day for “when he will hear more”, which was missing.

`badnews` part say, reply line 2

- nl old: Ik heb 1 maart al aan de directie beloofd. Kunnen we niet gewoon toch live gaan?
- nl new: Ho, wacht. Ik heb 1 maart al aan de directie beloofd. Die datum moet gewoon blijven staan.
- en old: I have already promised the board 1 March. Can’t we just go live anyway?
- en new: Hold on. I’ve already promised the board 1 March. That date has to stand.

`badnews` part say, teach

- nl old: Na zijn reactie: benoem wat je hoort, laat het nieuws even groot en zeg wanneer hij meer hoort.
- nl new: Na zijn reactie: benoem wat je hoort, laat het nieuws even groot en zeg wanneer hij meer hoort. Vrijdag heb je de nieuwe planning.\n\nHad je de nieuwe datum nog niet gezegd? Begin daar dan mee in je tweede antwoord.
- en old: After his reaction: name what you hear, keep the news the same size and say when he will hear more.
- en new: After his reaction: name what you hear, keep the news the same size and say when he will hear more. You will have the new schedule on Friday.\n\nHadn’t you said the new date yet? Then open your second answer with it.

**B4. `badnews` p0 and r0.** p0 gave the very sentence he has to make himself in the take (go-live, 1 to 22 March). p0 and r0 were also the same test (news among run-ups). p0 has a new case; in r0 the wrong options are now the cause, the plan and the good news, which is what the card is about.

`badnews` p0.q

- nl old: Je moet de sponsor vertellen dat de go-live van 1 maart drie weken later wordt. Waarmee begin je?
- nl new: Je moet teamleider Ilse vertellen dat haar nieuwe heftafel zes weken later komt. Waarmee begin je?

`badnews` p0.hint

- nl old: Na welke zin weet hij wat er voor hem verandert?
- nl new: Na welke zin weet ze wat er voor haar verandert?

`badnews` p0.options

- nl old: “We hebben de afgelopen weken heel hard gewerkt met het team.” / “Hoe kijk je op dit moment zelf tegen de planning aan?” / “Er zijn in de planning wat uitdagingen die ik wil doornemen.” / “De go-live schuift op, van 1 maart naar 22 maart.”
- nl new: “We zijn hier de afgelopen weken heel druk mee geweest.” / “Hoe kijk je op dit moment zelf tegen de planning aan?” / “Er zijn rond je heftafel wat uitdagingen die ik wil doornemen.” / “Je heftafel komt later: niet op 1 maart, maar op 12 april.”

`badnews` p0.answer

- nl old: “De go-live schuift op, van 1 maart naar 22 maart.”
- nl new: “Je heftafel komt later: niet op 1 maart, maar op 12 april.”

`badnews` p0.why

- nl old: Hij weet meteen wat er verandert. Na elke andere opening moet hij nog raden of het meevalt of tegenvalt.
- nl new: Ze weet meteen wat er verandert. Na elke andere opening moet ze nog raden of het meevalt of tegenvalt.

`badnews` p0.q

- en old: You have to tell the sponsor that the go-live of 1 March moves three weeks. How do you open?
- en new: You have to tell team leader Ilse that her new lifting table arrives six weeks late. How do you open?

`badnews` p0.hint

- en old: After which sentence does he know what changes for him?
- en new: After which sentence does she know what changes for her?

`badnews` p0.options

- en old: “We have worked very hard with the team over the past weeks.” / “How do you yourself see the schedule at this point?” / “There are some challenges I want to take you through.” / “The go-live is moving, from 1 March to 22 March.”
- en new: “We have been very busy with this over the past weeks.” / “How do you yourself see the schedule at this point?” / “There are some challenges I want to take you through.” / “Your lifting table is late: 12 April instead of 1 March.”

`badnews` p0.answer

- en old: “The go-live is moving, from 1 March to 22 March.”
- en new: “Your lifting table is late: 12 April instead of 1 March.”

`badnews` p0.why

- en old: He knows at once what changes. After any of the other openings he still has to guess whether it is good or bad.
- en new: She knows at once what changes. After any of the other openings she still has to guess whether it is good or bad.

`badnews` r0.q

- nl old: Tobias heeft zijn mensen ingeroosterd om met de nieuwe scanner te leren werken. De trainer is uitgevallen. Met welke zin zet je het nieuws voorop?
- nl new: Tobias heeft zijn mensen ingeroosterd om met de nieuwe scanners te leren werken. De trainer is uitgevallen. Met welke zin zet je het nieuws voorop?

`badnews` r0.hint

- nl old: Na welke zin kan Tobias zijn rooster al aanpassen?
- nl new: Bij welke zin hoeft hij niet zelf te bedenken wat het voor hem betekent?

`badnews` r0.options

- nl old: “Je weet dat we al een tijdje met de planning zitten te puzzelen.” / “De scannertraining van donderdag gaat voor jouw ploeg niet door.” / “Ik wil je meenemen in wat er de afgelopen week is gebeurd.” / “Voordat ik iets zeg: we hebben er veel moeite voor gedaan.”
- nl new: “De trainer voor de scanners is gisteren ziek geworden.” / “De scannertraining van donderdag gaat voor jouw ploeg niet door.” / “Ik heb een voorstel voor je rooster van de komende twee weken.” / “Met de nieuwe scanners zelf is niets mis, die liggen al klaar.”

`badnews` r0.answer

- nl old: “De scannertraining van donderdag gaat voor jouw ploeg niet door.”
- nl new: “De scannertraining van donderdag gaat voor jouw ploeg niet door.”

`badnews` r0.why

- nl old: Dit is het nieuws zelf. De andere drie zijn aanloop: hij hoort dat er iets komt en gaat raden wat.
- nl new: Dit is wat er voor hem verandert. De zieke trainer is de oorzaak: waar, en die komt daarna. Bij het voorstel en de goede scanners hoort hij nog niet eens dat er iets vervalt.

`badnews` r0.q

- en old: Tobias has rostered his people to learn to work with the new handheld devices. The trainer has dropped out. Which sentence puts the news first?
- en new: Tobias has rostered his people to learn to work with the new scanners. The trainer has dropped out. Which sentence puts the news first?

`badnews` r0.hint

- en old: After which sentence can Tobias already change his roster?
- en new: With which sentence doesn’t he have to work out for himself what it means for him?

`badnews` r0.options

- en old: “You know we have been puzzling over the schedule for a while.” / “The scanner session for your shift on Thursday is off.” / “I want to take you through what happened over the past week.” / “Before I say anything: we have put a lot of effort into it.”
- en new: “The trainer for the scanners fell ill yesterday.” / “The scanner training for your shift on Thursday is off.” / “I have a suggestion for your roster for the next two weeks.” / “The new scanners themselves are fine, they are ready to use.”

`badnews` r0.answer

- en old: “The scanner session for your shift on Thursday is off.”
- en new: “The scanner training for your shift on Thursday is off.”

`badnews` r0.why

- en old: This is the news itself. The other three are run-up: he hears that something is coming and starts guessing what.
- en new: This is what changes for him. The sick trainer is the cause: true, and it comes after. With the suggestion and the working scanners he doesn’t even hear that something is off.

**B6. `badnews` r2: silence for the fourth time.** See F5. The slot now tests the second half of the card: what you say when nothing comes.

`badnews` r2.q

- nl old: Je vertelde de sponsor net dat de levering vier weken later komt. Hij pakt zijn telefoon en begint in zijn agenda te bladeren. Wat doe je?
- nl new: Je vertelde Ilse net dat haar heftafel zes weken later komt. Je was stil en telde tot vijf. Ze kijkt je aan en zegt nog niets. Wat zeg je?

`badnews` r2.hint

- nl old: Waar is zijn aandacht nu, en wat kan hij dan nog horen?
- nl new: Wie weet op dit moment het best wat zij nodig heeft?

`badnews` r2.options

- nl old: Alvast doorpraten over de oorzaak, zodat er geen tijd verloren gaat / Zeggen dat het achteraf misschien nog wel zal meevallen / Aanbieden er een andere keer op terug te komen en gaan / Niets zeggen tot hij opkijkt, ook als dat lang voelt
- nl new: “De maker van je heftafel wacht op een onderdeel.” / “Misschien komt hij toch iets eerder, hoor.” / “Wat wil je nu als eerste van me weten?” / “Neem de tijd, ik bel je volgende week.”

`badnews` r2.answer

- nl old: Niets zeggen tot hij opkijkt, ook als dat lang voelt
- nl new: “Wat wil je nu als eerste van me weten?”

`badnews` r2.why

- nl old: Hij rekent uit wat dit voor hem betekent. Uitleg hoort hij nu half, en geruststellen maakt het nieuws kleiner dan het is. Kijkt hij op, dan komt zijn eerste vraag.
- nl new: Ze heeft haar stilte gehad, en met een open vraag kiest zij wat nu telt. Met de oorzaak vul jij dat voor haar in. “Toch iets eerder” maakt het nieuws kleiner, en met een week wachten laat je haar ermee zitten.

`badnews` r2.q

- en old: You have just told the sponsor that the delivery comes four weeks later. He picks up his phone and starts scrolling through his diary. What do you do?
- en new: You have just told Ilse that her lifting table arrives six weeks late. You were quiet and counted to five. She looks at you and still says nothing. What do you say?

`badnews` r2.hint

- en old: Where is his attention now, and what can he still take in?
- en new: Who knows best at this moment what she needs?

`badnews` r2.options

- en old: Talk on about the cause, so that no time gets lost / Say that with hindsight it may well turn out fine / Offer to come back to it some other time and leave / Say nothing until he looks up, even if it feels long
- en new: “The maker of the table is still waiting for a part.” / “It might still come a little sooner, I hope.” / “What do you want to know from me first?” / “Take your time, I’ll call you next week.”

`badnews` r2.answer

- en old: Say nothing until he looks up, even if it feels long
- en new: “What do you want to know from me first?”

`badnews` r2.why

- en old: He is working out what this means for him. He half hears an explanation now, and reassurance makes the news smaller than it is. When he looks up, his first question comes.
- en new: She has had her silence, and an open question lets her choose what matters now. With the cause you decide that for her. “A little sooner” shrinks the news, and a week’s wait leaves her alone with it.

## Minor

**D2. `differ` part `two`: “but” is used on purpose in `speak.words.ask`.** “Leuk idee, maar deze workshop geef ik niet” is a right answer there. One line prevents the contradiction.

`differ` part two, teach

- nl old: Maak er dus twee losse zinnen van, met een korte stilte ertussen.
- nl new: Maak er dus twee losse zinnen van, met een korte stilte ertussen.\n\nIn een kort nee kan ‘maar’ prima. Hier wil je dat de ander met je verder praat.
- en old: So make it two separate sentences, with a short silence between them.
- en new: So make it two separate sentences, with a short silence between them.\n\nIn a short no, “but” is fine. Here you want the other person to keep talking with you.

**D6. `differ` r4.** The pair was close to the new r2, and the hint did not fit the third sentence.

`differ` r4, pair 2

- nl old: “Ik zou het op één lijn proberen, want dan is een fout snel terug te draaien.”
- nl new: “Ik zou het eerst aan de ploeg vragen, want zij werken er elke dag mee.”
- en old: “I’d try it on one line, because then a mistake is easy to undo.”
- en new: “I’d ask the shift first, because they work with it every day.”

`differ` r4.hint

- nl old: Kijk bij elke zin over wie hij gaat: over de ander, over jou of over allebei.
- nl new: Lees elke zin helemaal uit. Wat weet de ander daarna wat hij eerst niet wist?
- en old: For each sentence, see who it is about: the other person, you, or both.
- en new: Read each sentence right to the end. What does the other person know then that they didn’t before?

**D7. `differ` situation: hard to read at once.** 

`differ` situation, scene

- nl old: In een werksessie stelt een collega voor de klant vandaag al een nieuwe planning te sturen.
- nl new: In een werksessie wil een collega vandaag al een nieuwe planning naar de klant sturen.
- en old: In a working session a colleague suggests sending the client a new schedule today.
- en new: In a working session a colleague wants to send the client a new schedule today.

**D8. `differ` said: praises the lesson with a “but”.** 

`differ` said

- nl old: “We zagen het anders, maar ik had wel het idee dat je me gehoord had.”
- nl new: “We zagen het anders, en toch had ik het idee dat je me gehoord had.”
- en old: “We saw it differently, but I did feel you had heard me.”
- en new: “We saw it differently, and I still felt you had heard me.”

**D9. `differ` part `own`: “volgens mij” is right here.** `hedges.fair` teaches to keep it when you disagree, and the self-check asks about shrinking words.

`differ` part own, teach

- nl old: Daarna stop je. Hoor je een ‘maar’, neem het dan nog eens op.
- nl new: Daarna stop je. Eén ‘volgens mij’ mag: het is jouw kijk. Hoor je een ‘maar’, neem het dan nog eens op.
- en old: Then stop. If you hear a “but”, record it again.
- en new: Then stop. One “I think” is fine: it is your view. If you hear a “but”, record it again.

**D10. `differ` r0 hint: clumsy.** 

`differ` r0.hint

- nl old: Wat weet Wouter na jouw zin over wat er van zijn eigen punt is aangekomen?
- nl new: Wat weet Wouter na jouw zin over zijn eigen punt?
- en old: After your sentence, what does Wouter know about how much of his own point arrived?
- en new: After your sentence, what does Wouter know about his own point?

**F2. `feedback` part `four`: the difference with `pm.lead.feedback`.** That lesson ends with a question (“Wat speelde er?”), this one with a request. Say when the question comes first.

`feedback` part four, teach

- nl old: Hier zeg je het hardop, met een verzoek als vierde zin.
- nl new: Hier zeg je het hardop, met een verzoek als vierde zin. Snap je niet waarom hij het deed, vraag dat dan eerst.
- en old: Here you say it aloud, with a request as the fourth sentence.
- en new: Here you say it aloud, with a request as the fourth sentence. If you don’t get why he did it, ask that first.

**F6. `feedback` r5: clumsy key.** 

`feedback` r5.q

- nl old: Je zei over een A3: “Je tekende een nieuwe kar, maar niet waarom monteurs nu lopen. Daardoor kon ik die stap niet volgen.” Welk verzoek past erachter?
- nl new: Je zei over een A3: “Je tekende een nieuwe kar, maar er staat niet bij waarom monteurs nu lopen. Daardoor kon ik die stap niet volgen.” Welk verzoek past erachter?

`feedback` r5.options

- nl old: “Kun je de oplossing als geheel nog wat scherper bekijken?” / “Zet je er vandaag bij wat je bij dat lopen zag?” / “Denk je zelf dat de manager dit gaat geloven?” / “Wil je een oplossing voortaan grondiger analyseren?”
- nl new: “Kun je de oplossing als geheel nog wat scherper bekijken?” / “Zet je er vandaag bij wat je op de vloer hebt gezien?” / “Denk je zelf dat de manager dit gaat geloven?” / “Wil je een oplossing voortaan grondiger analyseren?”

`feedback` r5.answer

- nl old: “Zet je er vandaag bij wat je bij dat lopen zag?”
- nl new: “Zet je er vandaag bij wat je op de vloer hebt gezien?”

`feedback` r5.q

- en old: You said about an A3: “You drew a new cart, but not why fitters walk now. Because of that I couldn’t follow the step.” Which request fits after it?
- en new: You said about an A3: “You drew a new cart, but it doesn’t say why fitters walk now. Because of that I couldn’t follow the step.” Which request fits after it?

`feedback` r5.options

- en old: “Could you take a sharper look at the whole solution?” / “Will you add today what you saw during that walking?” / “Do you think the manager is going to believe this?” / “Will you analyse things more thoroughly from now on?”
- en new: “Could you take a sharper look at the whole solution?” / “Will you add today what you saw on the shop floor?” / “Do you think the manager is going to believe this?” / “Will you analyse things more thoroughly from now on?”

`feedback` r5.answer

- en old: “Will you add today what you saw during that walking?”
- en new: “Will you add today what you saw on the shop floor?”

**F7. `feedback` sayIt.** Something you liked has no request, so the four sentences do not work.

`feedback` sayIt

- nl old: Denk aan iets wat een collega deze week deed en wat beter kon, of wat je juist goed vond.
- nl new: Denk aan iets wat een collega deze week deed en wat beter kon.
- en old: Think of something a colleague did this week that could be better, or that you thought was good.
- en new: Think of something a colleague did this week that could have gone better.

**F8. `feedback` example: “en klaar” is unclear.** 

`feedback` part rest, example

- nl old: Hij noemt één dag dat hij op tijd was, en klaar.
- nl new: Hij noemt één dag dat hij op tijd was, en je punt is weg.
- en old: He names one day he was on time, and that’s that.
- en new: He names one day he was on time, and your point is gone.

**A7. `askortell` part `hidden`.** The sentence does not say what is wrong: fast is not yet too fast.

`askortell` part hidden, teach

- nl old: “Ik vind het snel gaan, want we hebben de oorzaak nog niet gezien.”
- nl new: “Ik vind dit te snel, want we hebben de oorzaak nog niet gezien.”
- en old: “I think this is fast, because we haven’t seen the cause yet.”
- en new: “I think this is too fast, because we haven’t seen the cause yet.”

**B5. `badnews` r1.** A meeting in another room is not bad news, while the question says it is. nl and en differed on the machine.

`badnews` r1.options

- nl old: Een operator staat naast een machine waarvan de afscherming los zit / Een teamlid hoort dat zijn tijdelijke contract niet wordt verlengd / Een collega hoort dat het overleg over de planning naar kamer 3 gaat / Een sponsor hoort dat de datum die hij noemde niet gehaald wordt / Een collega hoort dat zijn voorstel voor de klant is afgewezen
- nl new: Een operator staat op het punt een machine met een losse afscherming te starten / Een teamlid hoort dat zijn tijdelijke contract niet wordt verlengd / Een collega hoort dat de planning pas morgen wordt geprint / Een sponsor hoort dat de datum die hij noemde niet gehaald wordt / Een collega hoort dat zijn voorstel voor de klant is afgewezen

`badnews` r1.why

- nl old: Een contract, een genoemde datum en een afgewezen voorstel raken de persoon zelf. Bij de losse afscherming kan iemand gewond raken: zeg het direct. Een andere kamer is geen slecht nieuws.
- nl new: Een contract, een genoemde datum en een afgewezen voorstel raken de persoon zelf. Bij de losse afscherming kan iemand gewond raken: zeg het direct. Een planning die een dag later hangt is lastig, maar gaat niet over hem.

`badnews` r1.options

- en old: An operator is about to start work at a machine with a loose guard / A team member hears that his temporary contract will not be renewed / A colleague hears that the schedule meeting moves to room 3 / A sponsor hears that the date he announced will not be met / A colleague hears that his proposal for the client was turned down
- en new: An operator is about to start work at a machine with a loose guard / A team member hears that his temporary contract will not be renewed / A colleague hears that the schedule won’t be printed until tomorrow / A sponsor hears that the date he announced will not be met / A colleague hears that his proposal for the client was turned down

`badnews` r1.why

- en old: A contract, an announced date and a rejected proposal touch the person. With the loose guard someone can get hurt: say it directly. Another room is not bad news.
- en new: A contract, an announced date and a rejected proposal touch the person. With the loose guard someone can get hurt: say it directly. A schedule that goes up a day late is a nuisance, but it isn’t about him.

**B7. `badnews` r4.** “Report the tests a week later” is something nobody says, and the hint gave the answer.

`badnews` r4.hint

- nl old: Wat onthoudt de ander als hij alleen de eerste zin goed hoort?
- nl new: Schrijf op wat de ander na deze zinnen zeker weet, en wat nog niet.

`badnews` r4.options

- nl old: Het nieuws staat achter iets goeds, en het klinkt klein en vaag / De oorzaak ontbreekt, en die hoort in je eerste zin te staan / Je noemt de tests, en die mag je pas na een week melden / Je zegt niet dat je het vervelend vindt voor de ander
- nl new: Het nieuws staat achter iets goeds, en het klinkt klein en vaag / De oorzaak ontbreekt, en die hoort in je eerste zin te staan / Je noemt de tests, en die horen in een ander gesprek thuis / Je zegt niet dat je het vervelend vindt voor de ander

`badnews` r4.hint

- en old: What does the other person remember if he only takes in the first sentence?
- en new: Write down what the other person knows for sure after these sentences, and what not yet.

`badnews` r4.options

- en old: The news comes after something good, and it sounds small and vague / The cause is missing, and it belongs in your first sentence / You mention the tests, which you should report a week later / You don’t say that you are sorry about it for the other person
- en new: The news comes after something good, and it sounds small and vague / The cause is missing, and it belongs in your first sentence / You mention the tests, and those belong in another conversation / You don’t say that you are sorry about it for the other person

**B8. `badnews` situation.** Tuesday is late for a week that starts on Monday.

`badnews` situation, model

- nl old: Dinsdag om twaalf uur hoor je van mij
- nl new: Maandag om tien uur hoor je van mij
- en old: On Tuesday at twelve you will hear from me
- en new: On Monday at ten you will hear from me

**B9. English: “run-up” and “warm-up”.** `speak.words.trim` has the term warm-up for the Dutch “aanloop”. One word in the module.

`differ` part share, teach

- en old: is not a polite run-up.
- en new: is not a polite warm-up.

`badnews` part first, why

- en old: During a run-up they sense
- en new: During a warm-up they sense

`badnews` part warn, why

- en old: it is a run-up again.
- en new: it is a warm-up again.

`badnews` sayIt

- en old: brought with a run-up.
- en new: brought with a long warm-up.

**M1. English: “This is craft.”** Nobody says that as a sentence. The label stays, in plain words.

`differ` part two, teach

- en old: This is craft.
- en new: This is practice, not proof.

`askortell` part choose, teach

- en old: This is craft.
- en new: This is practice, not proof.

## Not checked

- The full paper of Manning and Amare, and whether the audit of Yeomans and others was ever published.
- The app itself: the drill part, the Reply and the new self-check items on a phone.
- Whether another file repeats the old title of `badnews` (the proposal does).

## The diff

Apply from the root of the worktree `sw-disagree` with `git apply`.

```diff
diff --git a/docs/superpowers/content/drafts/speak.words/disagree.README.md b/docs/superpowers/content/drafts/speak.words/disagree.README.md
index 26033f8..9749820 100644
--- a/docs/superpowers/content/drafts/speak.words/disagree.README.md
+++ b/docs/superpowers/content/drafts/speak.words/disagree.README.md
@@ -1,13 +1,13 @@
 # speak.words, topic `disagree`: Oneens zijn en feedback geven / Disagreeing and giving feedback (draft)
 
-23 Dec 2026. Files `disagree.nl.js` and `disagree.en.js`. Not reviewed, not wired in.
+23 Dec 2026. Files `disagree.nl.js` and `disagree.en.js`. Reviewed on 23 Dec (`docs/superpowers/content/reviews/speak-words-disagree-review.md`), not wired in.
 
 | Level | Lesson | id | Parts | Out loud | Pre / recall / practice |
 |---|---|---|---|---|---|
 | Basis | Eerst erkennen, dan jouw kijk | `speak.words.differ` | two, share, view, hear, own | `hear` (read), `own` (free, 20 s) | 1 / 5 / 1 |
 | Werkkennis | Feedback in vier zinnen | `speak.words.feedback` | four, saw, rest, clock, real | `clock` (read, 40 s), `real` (drill `real`, `work:w23`) | 1 / 6 / 1 |
 | Gevorderd | Vragen of zeggen | `speak.words.askortell` | choose, hidden, switch, drill, tell | `drill` (drill `real`, `work:w32`), `tell` (free, 45 s) | 1 / 6 / 1 |
-| Expert | Slecht nieuws in je eerste zin | `speak.words.badnews` | first, warn, silence, react, say | `say` (reply, 2 lines) | 1 / 5 / 1 |
+| Expert | Slecht nieuws voorop | `speak.words.badnews` | first, warn, silence, react, say | `say` (reply, 2 lines) | 1 / 5 / 1 |
 
 No situation is about his team.
 
@@ -15,7 +15,7 @@ No situation is about his team.
 
 - Drills use work prompts (contract answer 3): `feedback` takes `work:w23` (the A3) instead of the captain prompt `c01`; `askortell` then takes `work:w32` (a learner's experiment: ask) and the take is the other version (tell).
 - `feedback` uses a colleague at work, not the left back.
-- `badnews`: one warning sentence may go before the news, so the self-check of the Reply is `noShrink`, `heldLine`, `thenQuiet`, not `coreFirst`.
+- `badnews`: one warning sentence may go before the news, so the self-check of the Reply is `noShrink`, `heldLine`, `thenQuiet`, not `coreFirst`. For the same reason the title is "Slecht nieuws voorop" / "Bad news first", not "in je eerste zin".
 
 ## Kept apart from the neighbours
 
@@ -30,9 +30,9 @@ No situation is about his team.
 |---|---|---|---|
 | Yeomans, Minson, Collins, Chen and Gino (2020), OBHDP 160, 131-148 | Author manuscript (Imperial College repository): abstract, the model's features, study 4; the Crossref record | `differ` part `share`: readers with another view rated replies more persuasive when the writer was told to be receptive (acknowledge, agree, positive wording, soften) | Online, written, on two social issues. "Persuasive" is a rating, not a changed mind. The lesson says the step to work is ours |
 | Kluger and DeNisi (1996), Psychological Bulletin 119(2), 254-284 | Full article (copy on mrbartonmaths.com): abstract, method, first results | `feedback` part `saw`: helps on average, over a third of effects lowered performance, less so as attention moves to the self | All kinds of feedback interventions, lab and field, not a talk between colleagues. The direction on the self is the authors' theory with moderator tests |
-| Manning and Amare (2017), IEEE ProComm | The BYU press release only; the paper page was empty | `badnews` parts `first` and `warn`: 145 people, little or no run-up preferred; a very short one for social news, none for physical facts | Imagined messages, chosen on paper. Who the 145 were is not in the release. Open the paper before going further than the release |
+| Manning and Amare (2017), IEEE ProComm | The BYU press release; the reviewer also saw the abstract, as a search engine shows it, not the paper | `badnews` parts `first` and `warn`: 145 people, two versions per scenario; clear and direct valued most; a small buffer chosen for social news, never preferred for physical facts | Imagined messages (visual, written and spoken). Who the 145 were is not in the release or the abstract. Do not go further than these two |
 
-**The co-author.** Francesca Gino co-wrote Yeomans (2020); other papers of hers were retracted. The Crossref record shows no correction or retraction, and a web search found none. manycoauthors.org could not be searched for this paper, so who collected its data stays unchecked. The lesson's advice stands without the study; if a notice appears, delete the second paragraph of `share`.
+**The co-author.** Francesca Gino co-wrote Yeomans (2020); other papers of hers were retracted. The Crossref record shows no correction or retraction, and a web search found none. On manycoauthors.org (paper 18) all four other authors state that she was not involved in collecting the data of any of the five studies; Yeomans announced an independent audit there (7 Nov 2023), no result seen. The lesson's advice stands without the study; if a notice appears, delete the second paragraph of `share`.
 
 ## Craft, not tested research
 
@@ -40,8 +40,7 @@ Two sentences instead of "yes, but"; SBI with a request as fourth sentence; ask
 
 ## Unsure
 
-- `boodschap` / `message` is a term in both `speak.words.core` (short) and `speak.words.rank` (assert). Not from this topic; the integrator has to pick one.
+- `boodschap` / `message` is a term in both `speak.words.core` (short) and `speak.words.rank` (assert). The review proposes to rename the one in `rank`.
 - The drill screen for `w23` and `w32` shows the prompt, not the four sentences; the lesson part carries them.
-- `w32` itself says "ask instead of telling", so the choice in that round is already made; the choice is practised in the tap questions and the take.
-- In the Reply, a learner who gave no news in the first answer still gets the second line ("I have promised the board 1 March"), which then sounds early.
+- `w32` itself says "ask instead of telling", so that round practises the question; the card says why asking fits there. The choice itself is made in the take after it (`tell`), in the tap questions and in the situation.
 - Not tested in the app: the drill part, Reply and the new self-check items.
diff --git a/docs/superpowers/content/drafts/speak.words/disagree.en.js b/docs/superpowers/content/drafts/speak.words/disagree.en.js
index 2521c32..858345d 100644
--- a/docs/superpowers/content/drafts/speak.words/disagree.en.js
+++ b/docs/superpowers/content/drafts/speak.words/disagree.en.js
@@ -8,16 +8,16 @@ export default {
       title: 'First acknowledge, then your view',
       pre: [
         {
-          q: 'A colleague wants to move the daily start to four in the afternoon. You think the night shift will be left out. After which reply is he most likely to hear your point?',
+          q: 'A colleague wants to move the daily start from seven to nine, because seven is so hectic. You think the night shift will be left out. After which reply is he most likely to hear your point?',
           hint: 'Imagine it was your idea. After which sentence would you still want to hear more from the other person?',
           options: [
-            '“Yes, but at four you are not going to get nights in.”',
-            '“You want a calmer start, so do I. At four, nights miss it.”',
+            '“Yes, but at nine you won’t get the night shift in any more.”',
+            '“You want a calmer start, so do I. By nine the night shift has left.”',
             '“Good idea, we can simply give that a try for a week and see.”',
-            '“I think there is no thought for the night shift in your plan.”',
+            '“I don’t think you gave the night shift any thought in this plan.”',
           ],
-          answer: '“You want a calmer start, so do I. At four, nights miss it.”',
-          why: 'He hears that his aim landed and where you see the problem. “Yes, but” and “no thought” ask him to defend. “Good idea” hides what you think.',
+          answer: '“You want a calmer start, so do I. By nine the night shift has left.”',
+          why: 'He hears that his aim landed and where you see the problem. After “yes, but” or a reproach he starts defending his plan. “Good idea” hides what you think.',
         },
       ],
       parts: [
@@ -25,7 +25,7 @@ export default {
           id: 'two',
           title: 'Two sentences',
           teach: [
-            'Disagreeing fits in two sentences. First what you understood from the other person or share with them. Then your view, with one reason.\n\n“Yes, but” does the first in one word and takes it straight back: people mostly hear what comes after “but”. This is craft.\n\nSo make it two separate sentences, with a short silence between them.',
+            'Disagreeing fits in two sentences. First what you understood from the other person or share with them. Then your view, with one reason.\n\n“Yes, but” does the first in one word and takes it straight back: people mostly hear what comes after “but”. This is practice, not proof.\n\nSo make it two separate sentences, with a short silence between them.\n\nIn a short no, “but” is fine. Here you want the other person to keep talking with you.',
           ],
           why: [
             'People listen to your view once they notice that theirs has landed. Otherwise they repeat their idea, and you repeat yours.',
@@ -36,7 +36,7 @@ export default {
           id: 'share',
           title: 'First something that’s true',
           teach: [
-            'The first sentence is not a polite run-up. Say something you really understand or share, such as their aim: “You want the waiting time down.” If there is nothing you agree with, sum up what they want.\n\nIn an online experiment, readers with a different opinion found replies more persuasive when the writer voiced understanding and agreement, among other things (Yeomans and others, 2020). These were written replies on social issues. The step to your work is ours.',
+            'The first sentence is not a polite warm-up. Say something you really understand or share, such as their aim: “You want the waiting time down.” If there is nothing you agree with, sum up what they want.\n\nIn an online experiment some of the writers were given four tips, such as: show understanding and find something you agree on. Readers with a different opinion rated their replies as more persuasive (Yeomans and others, 2020). The topics were social issues. The step to your work is ours.',
           ],
           why: [
             'You often share an aim even when you see the approach differently. Then the difference is about how to get there, and not about which of you is right.',
@@ -81,7 +81,7 @@ export default {
           id: 'own',
           title: 'Your turn, twenty seconds',
           teach: [
-            'A colleague says: “Tomorrow we hang a board by the line with a target per hour.” You think the shift should have a say first.\n\nAnswer aloud in two sentences: what you understand or share, then your view with one reason. Then stop. If you hear a “but”, record it again.',
+            'A colleague says: “Tomorrow we hang a board by the line with a target per hour.” You think the shift should have a say first.\n\nAnswer aloud in two sentences: what you understand or share, then your view with one reason. Then stop. One “I think” is fine: it is your view. If you hear a “but”, record it again.',
           ],
           why: [
             'Under a little pressure “yes, but” comes back by itself. You hear it in your recording, and mostly not in the middle of a talk.',
@@ -96,11 +96,11 @@ export default {
           ask: ['r4'],
         },
       ],
-      said: 'What colleagues say: “We saw it differently, but I did feel you had heard me.”',
+      said: 'What colleagues say: “We saw it differently, and I still felt you had heard me.”',
       recall: [
         {
           q: 'Wouter suggests dropping the weekly meeting. You say: “Yes, but then nobody hears what is going on.” What is the best change?',
-          hint: 'After your sentence, what does Wouter know about how much of his own point arrived?',
+          hint: 'After your sentence, what does Wouter know about his own point?',
           options: [
             'Put your worry first, and say “yes” after it',
             'Swap the word “but” for “however”, which sounds calmer',
@@ -111,7 +111,7 @@ export default {
           why: '“Yes” alone does not show what you understood. Name his aim, such as less meeting time, and he can set your worry next to it. “However” is the same word in a suit.',
         },
         {
-          q: 'A colleague wants to count stock with an app from now on. You see nothing in the plan. Which sentence lets you start honestly anyway?',
+          q: 'A colleague wants to count stock with an app from now on. You see nothing in the plan. Which sentence do you start with, so that you are honest and he keeps listening?',
           hint: 'Which sentence stays true even if you think the plan is bad?',
           options: [
             '“What a clever idea, I would not have thought of that myself.”',
@@ -123,18 +123,18 @@ export default {
           why: 'Summing up is not agreeing, so it works when you disagree too. A compliment you don’t mean makes your second sentence hard to believe.',
         },
         {
-          q: 'A colleague wants to show the client a solution tomorrow. You only have Monday’s figures. You already said: “You want to show something tomorrow.” What is the best second sentence?',
+          q: 'A colleague wants to rearrange the whole warehouse this weekend. You already said: “You want nobody to have to search any more.” What is the best second sentence?',
           kind: 'best',
           hint: 'See which sentence gives a reason and also does something with what he wants.',
           options: [
-            '“I’d call it a first idea, not an answer, because we have measured for one day.”',
-            '“I find your plan much too early, and I think you can see that yourself.”',
-            '“I’d show nothing yet, because we have measured for just one day.”',
+            '“I’d start with one aisle, because then we’ll see on Monday if it works.”',
+            '“I find your plan much too big, and I think you can see that yourself.”',
+            '“I’d wait another week, because the evening shift hasn’t been told yet.”',
             '“There are plenty of reasons not to do this, I’ll email them tonight.”',
           ],
-          answer: '“I’d call it a first idea, not an answer, because we have measured for one day.”',
-          close: '“I’d show nothing yet, because we have measured for just one day.”',
-          why: 'Both give your view with a reason. The best one keeps his aim whole: he can still show something. Showing nothing is better if the client would take an idea as a decision.',
+          answer: '“I’d start with one aisle, because then we’ll see on Monday if it works.”',
+          close: '“I’d wait another week, because the evening shift hasn’t been told yet.”',
+          why: 'Both give your view with a reason. The best one keeps his aim whole: something already gets better this weekend. Waiting is better if the evening shift would otherwise find nothing on Monday.',
         },
         {
           q: 'You practise a reply to a colleague’s plan and hear in your recording: “You want faster changeovers, so do I. I don’t like this.” What does the other person miss most?',
@@ -151,10 +151,10 @@ export default {
         {
           q: 'Match each sentence to what it does.',
           kind: 'match',
-          hint: 'For each sentence, see who it is about: the other person, you, or both.',
+          hint: 'Read each sentence right to the end. What does the other person know then that they didn’t before?',
           pairs: [
             ['“You are after more calm on the floor, and so am I.”', 'Names what you share'],
-            ['“I’d try it on one line, because then a mistake is easy to undo.”', 'Gives your view with a reason'],
+            ['“I’d ask the shift first, because they work with it every day.”', 'Gives your view with a reason'],
             ['“Good point, but that won’t work here.”', 'Takes the acknowledgement straight back'],
           ],
           why: 'The first two together are a whole answer. The third starts as acknowledgement, and “but” removes it before the other person gets anything from it.',
@@ -174,7 +174,7 @@ export default {
         },
       ],
       situation: {
-        scene: 'In a working session a colleague suggests sending the client a new schedule today. You know that the delivery date of an important part is not fixed until Thursday.',
+        scene: 'In a working session a colleague wants to send the client a new schedule today. You know that the delivery date of an important part is not fixed until Thursday.',
         ask: 'Say in two sentences that you see it differently.',
         model: '“You want the client to know quickly where they stand, and so do I. I’d send the schedule on Thursday, because the delivery date is fixed by then.”',
         rubric: [
@@ -196,16 +196,16 @@ export default {
       title: 'Feedback in four sentences',
       pre: [
         {
-          q: 'Femke sends the action list late for the third week. You are going to tell her. Which sentence is hardest for her to wave away?',
+          q: 'Femke marks actions on the board as “done” when they are not done yet. You are going to say something about it. Which sentence is hardest for her to wave away?',
           hint: 'Imagine Femke says: “It’s not that bad.” With which sentence can you point at something?',
           options: [
-            '“You haven’t been taking that action list seriously lately.”',
+            '“You haven’t been taking that action board seriously lately.”',
             '“Everyone can tell that your mind is somewhere else.”',
-            '“Monday’s list did not arrive until Wednesday at eleven.”',
-            '“We need to have a word about your behaviour in our team.”',
+            '“Action 12 said done, and the cabinet hasn’t been ordered yet.”',
+            '“We need to have a word about the way you work in here.”',
           ],
-          answer: '“Monday’s list did not arrive until Wednesday at eleven.”',
-          why: 'She can check a day and a time. “Not serious” and “mind somewhere else” are your judgement, and a judgement can be argued about for a long time.',
+          answer: '“Action 12 said done, and the cabinet hasn’t been ordered yet.”',
+          why: 'She can check the board and the order. “Not seriously” and “mind somewhere else” are your judgement, and a judgement can be argued about for a long time.',
         },
       ],
       parts: [
@@ -213,7 +213,7 @@ export default {
           id: 'four',
           title: 'Four sentences',
           teach: [
-            'Situation, behaviour, effect, request: one sentence each, in ordinary words.\n\nSituation, behaviour and impact together are called SBI, explained in Projects, in the lesson “Feedback that lands”. Here you say it aloud, with a request as the fourth sentence.\n\nIt is close to “what I see, think and want” from the lesson “Soft, hard or clear”. The difference: you name the moment first, so they know what this is about.',
+            'Situation, behaviour, effect, request: one sentence each, in ordinary words.\n\nSituation, behaviour and impact together are called SBI, explained in Projects, in the lesson “Feedback that lands”. Here you say it aloud, with a request as the fourth sentence. If you don’t get why he did it, ask that first.\n\nIt is close to “what I see, think and want” from the lesson “Soft, hard or clear”. The difference: you name the moment first, so they know what this is about.',
           ],
           why: [
             'With four fixed places you don’t have to search under pressure, and you notice when a fifth sentence creeps in.',
@@ -224,7 +224,7 @@ export default {
           id: 'saw',
           title: 'Stay with what you saw',
           teach: [
-            'The sentence about behaviour holds what a camera would have seen or heard: “You came in at ten past seven.” Not “you’re sloppy” or “you don’t care”.\n\nKluger and DeNisi (1996) pooled many studies of feedback on performance, in the lab and at work. On average it helped, but in over a third of cases performance went down, more so when attention moved from the task to the person. That it holds for your conversation is our step.',
+            'The sentence about behaviour holds what a camera would have seen or heard: “You came in at ten past seven.” Not “you’re sloppy” or “you don’t care”.\n\nKluger and DeNisi (1996) pooled many studies of feedback, in the lab and at work. On average it helped, but in over a third of cases performance got worse. It worked less well when attention moved from the task to the person. That this holds for your conversation too is our step.',
           ],
           why: [
             'He can do something about behaviour. With a judgement about who he is, his attention goes to defending himself and everything stays as it was.',
@@ -242,7 +242,7 @@ export default {
           ],
           example: {
             kind: 'worked',
-            text: 'This example is made up. Koen came in after the start of the handover three weeks running.\n\nFirst idea: “Koen, this can’t go on, you’re never there.” He names one day he was on time, and that’s that.\n\nSituation: “This is about Monday’s handover.”\nBehaviour: “You came in ten minutes after the start.”\nEffect: “The night shift had to explain the breakdown again for you.”\nRequest: “Will you be in at seven on Thursday?”',
+            text: 'This example is made up. Koen came in after the start of the handover three weeks running.\n\nFirst idea: “Koen, this can’t go on, you’re never there.” He names one day he was on time, and your point is gone.\n\nSituation: “This is about Monday’s handover.”\nBehaviour: “You came in ten minutes after the start.”\nEffect: “The night shift had to explain the breakdown again for you.”\nRequest: “Will you be in at seven on Thursday?”',
           },
           ask: ['r3'],
         },
@@ -317,39 +317,39 @@ export default {
           why: 'His reply is about himself, so he heard a judgement. A compliment first would not have changed that. Go back to the moment: “I mean Friday, the two totals.”',
         },
         {
-          q: 'A colleague’s figures were late. Which effect is best to name?',
+          q: 'A colleague was going to book a meeting room for the talk with the client and forgot. Which effect is best to name?',
           hint: 'Which consequence did you go through yourself, and can he picture it?',
           options: [
             '“Everyone in the team finds that really very annoying.”',
-            '“I had to tell the client it would be a day later.”',
+            '“I stood in the corridor with four people from the client.”',
             '“That is not good for the mood and the trust in here.”',
-            '“If this goes on, the whole project is going to fail.”',
+            '“If this goes on, we are going to end up losing that client.”',
           ],
-          answer: '“I had to tell the client it would be a day later.”',
-          why: 'This happened and you were there. You can’t back up “everyone”, and the mood and the failure are predictions he can argue with.',
+          answer: '“I stood in the corridor with four people from the client.”',
+          why: 'This happened and you were there. You can’t back up “everyone”, and he can argue with you about the mood or a client who might leave.',
         },
         {
-          q: 'You gave a colleague feedback in four sentences about a list that came late, with your request last. He looks at you and says nothing. What do you do?',
-          hint: 'After a request, whose turn is it?',
+          q: 'You play yourself back: “This is about yesterday’s lorry. You signed the delivery note without counting. This morning we were six boxes short. It has been like this with you for months. Will you count this afternoon’s load before you sign?” Which sentence do you take out?',
+          hint: 'Give each sentence its place from the lesson. Which one is left over?',
           options: [
-            'Add a second example from last month',
-            'Explain that you don’t mean it in a bad way',
-            'Repeat your request, so that it lands well',
-            'Stay quiet and wait until he responds himself',
+            '“You signed the delivery note without counting.”',
+            '“This morning we were six boxes short.”',
+            '“It has been like this with you for months.”',
+            '“Will you count this afternoon’s load before you sign?”',
           ],
-          answer: 'Stay quiet and wait until he responds himself',
-          why: 'You asked something, so it is his move. An extra example turns one point into a file, and an explanation makes your message smaller.',
+          answer: '“It has been like this with you for months.”',
+          why: 'This sentence has no place. It turns one lorry into a case file, and the other person will talk about those months instead of about counting this afternoon.',
         },
         {
-          q: 'You said about an A3: “You drew a new cart, but not why fitters walk now. Because of that I couldn’t follow the step.” Which request fits after it?',
+          q: 'You said about an A3: “You drew a new cart, but it doesn’t say why fitters walk now. Because of that I couldn’t follow the step.” Which request fits after it?',
           hint: 'After which request does he know what he will do this afternoon?',
           options: [
             '“Could you take a sharper look at the whole solution?”',
-            '“Will you add today what you saw during that walking?”',
+            '“Will you add today what you saw on the shop floor?”',
             '“Do you think the manager is going to believe this?”',
             '“Will you analyse things more thoroughly from now on?”',
           ],
-          answer: '“Will you add today what you saw during that walking?”',
+          answer: '“Will you add today what you saw on the shop floor?”',
           why: 'This is one thing, with a day, that fills exactly the gap. “Sharper” and “more thoroughly” don’t say what he should do.',
         },
       ],
@@ -377,7 +377,7 @@ export default {
           'You end with one request and then stay quiet',
         ],
       },
-      sayIt: 'Think of something a colleague did this week that could be better, or that you thought was good. Say your four sentences aloud. Can you do it within forty seconds?',
+      sayIt: 'Think of something a colleague did this week that could have gone better. Say your four sentences aloud. Can you do it within forty seconds?',
       terms: [
         { term: 'situation', def: 'When and where it was, so that you talk about the same moment.' },
         { term: 'observable behaviour', def: 'What someone did or said, as a camera could have recorded it.' },
@@ -407,7 +407,7 @@ export default {
           id: 'choose',
           title: 'Choose per person and moment',
           teach: [
-            'Whether to ask or tell is a choice you make per person and per moment.\n\nAsk when they know something you don’t, when they have to learn to do it themselves, and when there is time. Tell when you have a fact they lack, when time is short, or when they ask for your view. If someone can get hurt, say it at once.\n\nWhich style suits whom is in Projects, in the lesson “Coach, direct or delegate”. This is craft.',
+            'Whether to ask or tell is a choice you make per person and per moment.\n\nAsk when they know something you don’t, when they have to learn to do it themselves, and when there is time. Tell when you have a fact they lack, when time is short, or when they ask for your view. If someone can get hurt, say it at once.\n\nWhich style suits whom is in Projects, in the lesson “Coach, direct or delegate”. This is practice, not proof.',
           ],
           why: [
             'A good question makes the other person think, and that takes time. Without that time, or without the knowledge, being asked feels like being tested.',
@@ -418,7 +418,7 @@ export default {
           id: 'hidden',
           title: 'A question with a verdict inside',
           teach: [
-            '“Don’t you think yourself that this is going a bit fast?” is not a question. It is your opinion with a question mark. They hear the verdict and also have to guess what you want. That is worse than simply asking or simply telling.\n\nThe test: can you do something with any answer? If you want to hear just one, say it yourself: “I think this is fast, because we haven’t seen the cause yet.”',
+            '“Don’t you think yourself that this is going a bit fast?” is not a question. It is your opinion with a question mark. They hear the verdict and also have to guess what you want. That is worse than simply asking or simply telling.\n\nThe test: can you do something with any answer? If you want to hear just one, say it yourself: “I think this is too fast, because we haven’t seen the cause yet.”',
           ],
           why: [
             'Someone who notices there is a right answer starts hunting for it or digs in. Either way they stop thinking about the work.',
@@ -446,19 +446,19 @@ export default {
           id: 'drill',
           title: 'First the question',
           teach: [
-            'Now a round of Real situations: a learner proposes an experiment that will clearly fail. You are the coach and you ask.\n\nAsk a question where you can do something with any answer, such as what they expect to see. Then stop and let them think.',
+            'Now a round of Real situations: a learner proposes an experiment that will clearly fail. You are the coach. There is time and a miss costs little, so you ask.\n\nAsk a question where you can do something with any answer, such as what they expect to see. Then stop and let them think.',
           ],
           why: [
             'An experiment that fails on a small scale can teach them more than your explanation. That depends on what it costs when it goes wrong.',
           ],
           drill: { id: 'real', promptId: 'work:w32' },
-          ask: ['r4'],
+          ask: ['r5'],
         },
         {
           id: 'tell',
-          title: 'Now: tell',
+          title: 'Choose again',
           teach: [
-            'You asked the learner what they expect, and they say: “It’ll be fine.” Now the experiment starts in an hour on a busy line, and a mistake costs a whole shift of output.\n\nSwitch openly: say that you are done asking. Then say what you want, give your reason and end with one real question, in case they know something you miss. Then stop.',
+            'You asked the learner what they expect, and they say: “It’ll be fine.” Then you hear that the experiment starts in an hour on a busy line. A mistake costs a whole shift of output.\n\nChoose first: another question, or tell? Then record what you say to them. If you switch, say so. Give what you want and your reason, and end with one real question, in case you are missing something. Then stop.',
           ],
           why: [
             'The same person can need a question on Monday and a clear sentence on Tuesday. What changed is the price of getting it wrong.',
@@ -470,7 +470,7 @@ export default {
             check: ['noShrink', 'clearEnd', 'thenQuiet'],
             compare: 'none',
           },
-          ask: ['r5'],
+          ask: ['r4'],
         },
       ],
       said: 'What learners say: “I’d rather hear what you think than have to guess it from your questions.”',
@@ -500,40 +500,40 @@ export default {
           why: 'He has knowledge you lack and has to take it further himself. In the other three you know something that is needed now, or you are asked for your view.',
         },
         {
-          q: 'You walk along a line with its team leader. Which question hides a verdict?',
-          hint: 'With which question is there just one answer the asker wants to hear?',
+          q: 'A colleague wants to bring in a new walking route tomorrow. You think the operators should look at it first, and that hasn’t happened. What do you say?',
+          hint: 'Imagine you are that colleague. After which sentence don’t you have to guess what is meant?',
           options: [
-            '“Where in this process did you see the waiting start?”',
-            '“Didn’t it occur to you to go and look first?”',
-            '“What do you expect to change if this works out?”',
-            '“Which operator already has a view on this problem?”',
+            '“Don’t you think the operators will have views on this?”',
+            '“Did you actually get the operators involved in this?”',
+            '“I’d let the operators look first, because they walk it.”',
+            '“How do you think the operators will react tomorrow?”',
           ],
-          answer: '“Didn’t it occur to you to go and look first?”',
-          why: 'The asker thinks he should have looked. Then say so: “I’d go and look first.” With the other three, any answer is useful.',
+          answer: '“I’d let the operators look first, because they walk it.”',
+          why: 'You already have a view, so say it with your reason. The three questions tell him something is wrong and leave him guessing what you want.',
         },
         {
           q: 'You told Wouter: “I think your schedule is too tight.” He has been explaining for two minutes why it all adds up. What do you say?',
           hint: 'Telling got you a defence. What haven’t you tried yet?',
           options: [
             '“Count the days yourself, then you will see it doesn’t fit.”',
-            '“Let me turn it round: which day could slip, you think?”',
+            '“Let me turn it round: where did you build in the most slack?”',
             '“Do you notice you are mostly defending yourself now?”',
             '“Fine, we will notice if the first date is missed.”',
           ],
-          answer: '“Let me turn it round: which day could slip, you think?”',
+          answer: '“Let me turn it round: where did you build in the most slack?”',
           why: 'You switch openly from telling to asking, and you can follow up any answer. Telling again gets another defence, and walking away leaves the schedule tight.',
         },
         {
-          q: 'A learner wants to try a different sequence at one workbench for an hour. You expect it to fail, and failing costs next to nothing. Why does a question fit here?',
-          hint: 'What does the learner get if it goes wrong, and what does that cost?',
+          q: 'A learner wants to try a different sequence at one workbench for an hour. You expect it to fail, and still you ask a question. When would you simply tell him instead?',
+          hint: 'Look for what changes in the situation itself, and not just in the conversation.',
           options: [
-            'He can learn from the outcome himself, and a miss costs little',
-            'As a coach you should keep your own opinion to yourself, later too',
-            'Then your opinion was on record and you can say you warned him',
-            'A question sounds friendlier, even when a lot is at stake',
+            'If a second coach also thinks that his sequence won’t work',
+            'If he finds your question hard and needs a while to think',
+            'If he has already shown the experiment to a few colleagues',
+            'If a rush order is about to go through that same workbench',
           ],
-          answer: 'He can learn from the outcome himself, and a miss costs little',
-          why: 'The low price makes room to learn. If a miss costs a lot, you tell. A question meant to be proved right later is a disguised opinion.',
+          answer: 'If a rush order is about to go through that same workbench',
+          why: 'Then a miss suddenly costs a lot, and the room to learn is gone. Someone agreeing with you still leaves it an expectation. And thinking is just what your question was meant to start.',
         },
         {
           q: 'Match each situation to what you do.',
@@ -556,10 +556,10 @@ export default {
             '“What did you see happen just before the stop?”',
             '“Isn’t your answer jumping to conclusions a bit?”',
             '“Why didn’t you just take the figures?”',
-            '“What would convince you it is something else?”',
+            '“Who was there when the belt stopped?”',
             '“Don’t you think the shift is going to hate this?”',
           ],
-          answers: ['“What did you see happen just before the stop?”', '“What would convince you it is something else?”'],
+          answers: ['“What did you see happen just before the stop?”', '“Who was there when the belt stopped?”'],
           why: 'With these two any answer can take you further. The other three already hold the verdict: too hasty, forgot the figures, the shift is against it.',
         },
       ],
@@ -583,19 +583,19 @@ export default {
     {
       id: 'speak.words.badnews',
       gist: 'Put bad news first, after one warning sentence at most, then be quiet and don’t shrink it when the reaction comes.',
-      title: 'Bad news in your first sentence',
+      title: 'Bad news first',
       pre: [
         {
-          q: 'You have to tell the sponsor that the go-live of 1 March moves three weeks. How do you open?',
-          hint: 'After which sentence does he know what changes for him?',
+          q: 'You have to tell team leader Ilse that her new lifting table arrives six weeks late. How do you open?',
+          hint: 'After which sentence does she know what changes for her?',
           options: [
-            '“We have worked very hard with the team over the past weeks.”',
+            '“We have been very busy with this over the past weeks.”',
             '“How do you yourself see the schedule at this point?”',
             '“There are some challenges I want to take you through.”',
-            '“The go-live is moving, from 1 March to 22 March.”',
+            '“Your lifting table is late: 12 April instead of 1 March.”',
           ],
-          answer: '“The go-live is moving, from 1 March to 22 March.”',
-          why: 'He knows at once what changes. After any of the other openings he still has to guess whether it is good or bad.',
+          answer: '“Your lifting table is late: 12 April instead of 1 March.”',
+          why: 'She knows at once what changes. After any of the other openings she still has to guess whether it is good or bad.',
         },
       ],
       parts: [
@@ -603,10 +603,10 @@ export default {
           id: 'first',
           title: 'The news first',
           teach: [
-            'With bad news you want to explain first. Turn it round: first what changes, then why. “We can’t use last week’s measurement.”\n\nTwo American researchers had 145 people choose between versions of made-up bad messages. Most preferred little or no run-up (Manning and Amare, 2017). That was on paper. The step to your conversation is ours.\n\nReporting early is in Projects, in the lesson “Honest status”.',
+            'With bad news you want to explain first. Turn it round: first what changes, then why. “We can’t use last week’s measurement.”\n\nTwo American researchers showed 145 people made-up bad news, each time in two versions. Most of them valued clear and direct above all (Manning and Amare, 2017). They were only imagining the news. The step to your conversation is ours.\n\nReporting early is in Projects, in the lesson “Honest status”.',
           ],
           why: [
-            'During a run-up they sense something is coming and start guessing. They listen for where it is going, not to what you explain.',
+            'During a warm-up they sense something is coming and start guessing. They listen for where it is going, not to what you explain.',
           ],
           ask: ['r0'],
         },
@@ -614,10 +614,10 @@ export default {
           id: 'warn',
           title: 'One warning sentence',
           teach: [
-            'Sometimes one short sentence in front helps: “I have bad news about the schedule.” The news follows at once.\n\nDo that when it touches them personally: their job, their name or something they promised. When action is needed now, as with danger, skip it. The readers in the study wanted no run-up for facts about the physical world. The rest is craft.',
+            'Sometimes one short sentence in front helps: “I have bad news about the schedule.” If the news follows at once, it still comes first.\n\nDo that when it touches them personally: their job, their name or something they promised. In the study people also chose a short buffer like this for news about a relationship or being fired, and not for facts such as a fire. That it helps with a promised date is practice, not proof.\n\nCan someone get hurt? Then skip it.',
           ],
           why: [
-            'A warning gives them two seconds to sit down. Once it grows into a paragraph, it is a run-up again.',
+            'A warning gives them two seconds to sit down. Once it grows into a paragraph, it is a warm-up again.',
           ],
           ask: ['r1'],
         },
@@ -653,7 +653,7 @@ export default {
           id: 'say',
           title: 'Tell the sponsor',
           teach: [
-            'Now aloud. The go-live of 1 March becomes 22 March, because the link with the stock system doesn’t work yet. The sponsor speaks, you answer.\n\nGive the news, with one warning sentence in front at most, and be quiet. After his reaction: name what you hear, keep the news the same size and say when he will hear more.',
+            'Now aloud. The go-live of 1 March becomes 22 March, because the link with the stock system doesn’t work yet. The sponsor speaks, you answer.\n\nGive the news, with one warning sentence in front at most, and be quiet. After his reaction: name what you hear, keep the news the same size and say when he will hear more. You will have the new schedule on Friday.\n\nHadn’t you said the new date yet? Then open your second answer with it.',
           ],
           why: [
             'Saying the news is easy on paper. The hard moment is the second after his reaction, and you practise that by hearing it.',
@@ -662,7 +662,7 @@ export default {
             kind: 'reply',
             lines: [
               'You wanted to talk. I have ten minutes, so tell me: where do we stand?',
-              'I have already promised the board 1 March. Can’t we just go live anyway?',
+              'Hold on. I’ve already promised the board 1 March. That date has to stand.',
             ],
             seconds: 75,
             measure: ['pauses', 'pace'],
@@ -675,16 +675,16 @@ export default {
       said: 'What sponsors say: “I wasn’t happy, but I could act on it the same afternoon.”',
       recall: [
         {
-          q: 'Tobias has rostered his people to learn to work with the new handheld devices. The trainer has dropped out. Which sentence puts the news first?',
-          hint: 'After which sentence can Tobias already change his roster?',
+          q: 'Tobias has rostered his people to learn to work with the new scanners. The trainer has dropped out. Which sentence puts the news first?',
+          hint: 'With which sentence doesn’t he have to work out for himself what it means for him?',
           options: [
-            '“You know we have been puzzling over the schedule for a while.”',
-            '“The scanner session for your shift on Thursday is off.”',
-            '“I want to take you through what happened over the past week.”',
-            '“Before I say anything: we have put a lot of effort into it.”',
+            '“The trainer for the scanners fell ill yesterday.”',
+            '“The scanner training for your shift on Thursday is off.”',
+            '“I have a suggestion for your roster for the next two weeks.”',
+            '“The new scanners themselves are fine, they are ready to use.”',
           ],
-          answer: '“The scanner session for your shift on Thursday is off.”',
-          why: 'This is the news itself. The other three are run-up: he hears that something is coming and starts guessing what.',
+          answer: '“The scanner training for your shift on Thursday is off.”',
+          why: 'This is what changes for him. The sick trainer is the cause: true, and it comes after. With the suggestion and the working scanners he doesn’t even hear that something is off.',
         },
         {
           q: 'With which bad news does one warning sentence in front fit? Choose all that apply.',
@@ -693,24 +693,24 @@ export default {
           options: [
             'An operator is about to start work at a machine with a loose guard',
             'A team member hears that his temporary contract will not be renewed',
-            'A colleague hears that the schedule meeting moves to room 3',
+            'A colleague hears that the schedule won’t be printed until tomorrow',
             'A sponsor hears that the date he announced will not be met',
             'A colleague hears that his proposal for the client was turned down',
           ],
           answers: ['A team member hears that his temporary contract will not be renewed', 'A sponsor hears that the date he announced will not be met', 'A colleague hears that his proposal for the client was turned down'],
-          why: 'A contract, an announced date and a rejected proposal touch the person. With the loose guard someone can get hurt: say it directly. Another room is not bad news.',
+          why: 'A contract, an announced date and a rejected proposal touch the person. With the loose guard someone can get hurt: say it directly. A schedule that goes up a day late is a nuisance, but it isn’t about him.',
         },
         {
-          q: 'You have just told the sponsor that the delivery comes four weeks later. He picks up his phone and starts scrolling through his diary. What do you do?',
-          hint: 'Where is his attention now, and what can he still take in?',
+          q: 'You have just told Ilse that her lifting table arrives six weeks late. You were quiet and counted to five. She looks at you and still says nothing. What do you say?',
+          hint: 'Who knows best at this moment what she needs?',
           options: [
-            'Talk on about the cause, so that no time gets lost',
-            'Say that with hindsight it may well turn out fine',
-            'Offer to come back to it some other time and leave',
-            'Say nothing until he looks up, even if it feels long',
+            '“The maker of the table is still waiting for a part.”',
+            '“It might still come a little sooner, I hope.”',
+            '“What do you want to know from me first?”',
+            '“Take your time, I’ll call you next week.”',
           ],
-          answer: 'Say nothing until he looks up, even if it feels long',
-          why: 'He is working out what this means for him. He half hears an explanation now, and reassurance makes the news smaller than it is. When he looks up, his first question comes.',
+          answer: '“What do you want to know from me first?”',
+          why: 'She has had her silence, and an open question lets her choose what matters now. With the cause you decide that for her. “A little sooner” shrinks the news, and a week’s wait leaves her alone with it.',
         },
         {
           q: 'You told the sponsor that handover moves three weeks. He says: “Three weeks? Make it two.” What is the best answer?',
@@ -728,11 +728,11 @@ export default {
         },
         {
           q: 'You practised your message and hear: “The good news first: the tests are going fine. Just the handover will be a bit later.” What is the problem?',
-          hint: 'What does the other person remember if he only takes in the first sentence?',
+          hint: 'Write down what the other person knows for sure after these sentences, and what not yet.',
           options: [
             'The news comes after something good, and it sounds small and vague',
             'The cause is missing, and it belongs in your first sentence',
-            'You mention the tests, which you should report a week later',
+            'You mention the tests, and those belong in another conversation',
             'You don’t say that you are sorry about it for the other person',
           ],
           answer: 'The news comes after something good, and it sounds small and vague',
@@ -757,14 +757,14 @@ export default {
       situation: {
         scene: 'Your client has freed two operators for an improvement week starting on Monday, and the team leader has told his shift. On Friday afternoon you hear that you will be on another assignment that week.',
         ask: 'Phone the team leader. What do you say, also after his reaction?',
-        model: '“I have bad news about Monday. I can’t run the improvement week.” (quiet) “I see this hits hard, you have already told your shift. I can’t change anything about Monday. On Tuesday at twelve you will hear from me who can take it over, or when it can happen.”',
+        model: '“I have bad news about Monday. I can’t run the improvement week.” (quiet) “I see this hits hard, you have already told your shift. I can’t change anything about Monday. On Monday at ten you will hear from me who can take it over, or when it can happen.”',
         rubric: [
           'The news comes first, after one warning sentence at most',
           'After the reaction the news stays the same size',
           'You say what is fixed and when he will hear more',
         ],
       },
-      sayIt: 'Think of bad news you recently brought with a run-up. Say it again aloud: news first, then five seconds of silence.',
+      sayIt: 'Think of bad news you recently brought with a long warm-up. Say it again aloud: news first, then five seconds of silence.',
       terms: [
         { term: 'news first', def: 'Saying what changes before saying why.' },
         { term: 'warning sentence', def: 'One short sentence that says bad news is coming, followed at once by the news.' },
diff --git a/docs/superpowers/content/drafts/speak.words/disagree.nl.js b/docs/superpowers/content/drafts/speak.words/disagree.nl.js
index c29f0ca..34e89e8 100644
--- a/docs/superpowers/content/drafts/speak.words/disagree.nl.js
+++ b/docs/superpowers/content/drafts/speak.words/disagree.nl.js
@@ -8,16 +8,16 @@ export default {
       title: 'Eerst erkennen, dan jouw kijk',
       pre: [
         {
-          q: 'Een collega wil de dagstart naar vier uur ’s middags verplaatsen. Jij vindt dat de nachtploeg dan buiten de boot valt. Na welke reactie hoort hij jouw punt het best?',
+          q: 'Een collega wil de dagstart van zeven naar negen uur verplaatsen, omdat het om zeven uur zo druk is. Jij vindt dat de nachtploeg dan buiten de boot valt. Na welke reactie hoort hij jouw punt het best?',
           hint: 'Stel dat het jouw idee was. Na welke zin wil je nog iets van de ander horen?',
           options: [
-            '“Ja, maar om vier uur krijg je de nacht er echt niet bij.”',
-            '“Je wilt een rustiger begin, ik ook. Om vier uur mist de nacht het.”',
+            '“Ja, maar om negen uur krijg je de nachtploeg er niet meer bij.”',
+            '“Je wilt een rustiger begin, ik ook. Om negen uur is de nacht al weg.”',
             '“Goed idee, we kunnen dat gewoon eens een weekje gaan proberen.”',
-            '“Volgens mij zit er in je plan geen gedachte aan de nachtploeg.”',
+            '“Volgens mij heb je in dit plan niet aan de nachtploeg gedacht.”',
           ],
-          answer: '“Je wilt een rustiger begin, ik ook. Om vier uur mist de nacht het.”',
-          why: 'Hij hoort dat zijn doel is aangekomen en waar jij het probleem ziet. “Ja, maar” en “geen gedachte aan” vragen om verdediging. “Goed idee” verzwijgt wat jij vindt.',
+          answer: '“Je wilt een rustiger begin, ik ook. Om negen uur is de nacht al weg.”',
+          why: 'Hij hoort dat zijn doel is aangekomen en waar jij het probleem ziet. Na “ja, maar” of een verwijt gaat hij zijn plan verdedigen. “Goed idee” verzwijgt wat jij vindt.',
         },
       ],
       parts: [
@@ -25,7 +25,7 @@ export default {
           id: 'two',
           title: 'Twee zinnen',
           teach: [
-            'Oneens zijn past in twee zinnen. Eerst wat je van de ander begreep of met hem deelt. Dan jouw kijk, met één reden.\n\n“Ja, maar” doet het eerste in één woord en haalt het meteen weer weg: de ander hoort vooral wat na ‘maar’ komt. Dit is vakwijsheid.\n\nMaak er dus twee losse zinnen van, met een korte stilte ertussen.',
+            'Oneens zijn past in twee zinnen. Eerst wat je van de ander begreep of met hem deelt. Dan jouw kijk, met één reden.\n\n“Ja, maar” doet het eerste in één woord en haalt het meteen weer weg: de ander hoort vooral wat na ‘maar’ komt. Dit is vakwijsheid.\n\nMaak er dus twee losse zinnen van, met een korte stilte ertussen.\n\nIn een kort nee kan ‘maar’ prima. Hier wil je dat de ander met je verder praat.',
           ],
           why: [
             'De ander luistert pas naar jouw kijk als hij merkt dat de zijne is aangekomen. Anders herhaalt hij zijn idee, en herhaal jij het jouwe.',
@@ -36,7 +36,7 @@ export default {
           id: 'share',
           title: 'Eerst iets wat echt klopt',
           teach: [
-            'De eerste zin is geen beleefd opstapje. Zeg iets wat je echt begrijpt of deelt, zoals zijn doel: “Je wilt dat de wachttijd omlaag gaat.” Vind je niets om het mee eens te zijn, vat dan samen wat hij wil.\n\nIn een online experiment vonden lezers met een andere mening reacties overtuigender als de schrijver onder meer begrip en instemming uitsprak (Yeomans en collega’s, 2020). Het waren geschreven reacties over maatschappelijke kwesties. De stap naar je werk is onze stap.',
+            'De eerste zin is geen beleefd opstapje. Zeg iets wat je echt begrijpt of deelt, zoals zijn doel: “Je wilt dat de wachttijd omlaag gaat.” Vind je niets om het mee eens te zijn, vat dan samen wat hij wil.\n\nIn een online experiment kregen sommige schrijvers tips, zoals: toon begrip en zoek iets waar je het mee eens bent. Lezers met een andere mening vonden hun reacties overtuigender (Yeomans en collega’s, 2020). Het ging over maatschappelijke kwesties. De stap naar je werk is onze stap.',
           ],
           why: [
             'Een doel deel je vaak wel, ook als je de aanpak anders ziet. Dan gaat het verschil over de weg ernaartoe, en niet over wie van jullie gelijk heeft.',
@@ -81,7 +81,7 @@ export default {
           id: 'own',
           title: 'Nu jij, in twintig seconden',
           teach: [
-            'Een collega zegt: “Morgen hangen we bij de lijn een bord met een doel per uur.” Jij vindt dat de ploeg eerst moet meepraten.\n\nAntwoord hardop in twee zinnen: wat je begrijpt of deelt, dan jouw kijk met één reden. Daarna stop je. Hoor je een ‘maar’, neem het dan nog eens op.',
+            'Een collega zegt: “Morgen hangen we bij de lijn een bord met een doel per uur.” Jij vindt dat de ploeg eerst moet meepraten.\n\nAntwoord hardop in twee zinnen: wat je begrijpt of deelt, dan jouw kijk met één reden. Daarna stop je. Eén ‘volgens mij’ mag: het is jouw kijk. Hoor je een ‘maar’, neem het dan nog eens op.',
           ],
           why: [
             'Onder een beetje spanning komt ‘ja, maar’ vanzelf terug. In je opname hoor je het, midden in een gesprek meestal niet.',
@@ -96,11 +96,11 @@ export default {
           ask: ['r4'],
         },
       ],
-      said: 'Wat collega’s zeggen: “We zagen het anders, maar ik had wel het idee dat je me gehoord had.”',
+      said: 'Wat collega’s zeggen: “We zagen het anders, en toch had ik het idee dat je me gehoord had.”',
       recall: [
         {
           q: 'Wouter stelt voor het weekoverleg te schrappen. Jij zegt: “Ja, maar dan hoort niemand meer wat er speelt.” Wat verander je het best?',
-          hint: 'Wat weet Wouter na jouw zin over wat er van zijn eigen punt is aangekomen?',
+          hint: 'Wat weet Wouter na jouw zin over zijn eigen punt?',
           options: [
             'Je zorg vooraan zetten, en daarna pas “ja” zeggen',
             'Het woordje “maar” vervangen door “echter”, dat klinkt rustiger',
@@ -111,7 +111,7 @@ export default {
           why: '“Ja” alleen laat niet zien wat je begreep. Noem je zijn doel, zoals minder vergadertijd, dan kan hij jouw zorg ernaast leggen. “Echter” is hetzelfde woord in een net pak.',
         },
         {
-          q: 'Een collega wil de voorraad voortaan met een app tellen. Jij ziet niets in het plan. Met welke zin kun je toch eerlijk beginnen?',
+          q: 'Een collega wil de voorraad voortaan met een app tellen. Jij ziet niets in het plan. Met welke zin begin je, zodat je eerlijk bent en hij blijft luisteren?',
           hint: 'Welke zin blijft waar, ook als je het plan slecht vindt?',
           options: [
             '“Wat een slim idee van je, daar was ik zelf niet op gekomen.”',
@@ -123,18 +123,18 @@ export default {
           why: 'Samenvatten is geen instemmen, dus het kan ook als je het oneens bent. Een compliment dat je niet meent, maakt je tweede zin ongeloofwaardig.',
         },
         {
-          q: 'Een collega wil de klant morgen een oplossing laten zien. Jullie hebben alleen de cijfers van maandag. Je zei al: “Je wilt morgen iets tonen.” Wat is de beste tweede zin?',
+          q: 'Een collega wil dit weekend het hele magazijn opnieuw indelen. Je zei al: “Je wilt dat niemand meer hoeft te zoeken.” Wat is de beste tweede zin?',
           kind: 'best',
           hint: 'Kijk welke zin een reden geeft en ook iets doet met wat hij wil.',
           options: [
-            '“Ik zou het een idee noemen en geen oplossing, want we hebben één dag gemeten.”',
-            '“Ik vind je plan gewoon veel te vroeg, en dat zie je zelf denk ik ook wel.”',
-            '“Ik zou nog niets laten zien, want we hebben pas één dag gemeten.”',
+            '“Ik zou met één gangpad beginnen, want dan zien we maandag al of het werkt.”',
+            '“Ik vind je plan gewoon veel te groot, en dat zie je zelf denk ik ook wel.”',
+            '“Ik zou nog een week wachten, want de avondploeg weet nog van niets.”',
             '“Er zijn een hoop redenen om dit niet te doen, ik mail ze je vanavond.”',
           ],
-          answer: '“Ik zou het een idee noemen en geen oplossing, want we hebben één dag gemeten.”',
-          close: '“Ik zou nog niets laten zien, want we hebben pas één dag gemeten.”',
-          why: 'Beide geven jouw kijk met een reden. De beste laat zijn doel heel: hij kan morgen toch iets tonen. Niets laten zien is beter als de klant een idee meteen als besluit opvat.',
+          answer: '“Ik zou met één gangpad beginnen, want dan zien we maandag al of het werkt.”',
+          close: '“Ik zou nog een week wachten, want de avondploeg weet nog van niets.”',
+          why: 'Beide geven jouw kijk met een reden. De beste laat zijn doel heel: dit weekend wordt er al iets beter. Wachten is beter als de avondploeg maandag anders niets kan vinden.',
         },
         {
           q: 'Je oefent een reactie op het plan van een collega en hoort in je opname: “Je wilt sneller omstellen, dat wil ik ook. Ik zie dit niet zitten.” Wat mist de ander het meest?',
@@ -151,10 +151,10 @@ export default {
         {
           q: 'Koppel elke zin aan wat hij doet.',
           kind: 'match',
-          hint: 'Kijk bij elke zin over wie hij gaat: over de ander, over jou of over allebei.',
+          hint: 'Lees elke zin helemaal uit. Wat weet de ander daarna wat hij eerst niet wist?',
           pairs: [
             ['“Je zoekt meer rust op de afdeling, dat zoek ik ook.”', 'Noemt wat jullie delen'],
-            ['“Ik zou het op één lijn proberen, want dan is een fout snel terug te draaien.”', 'Geeft jouw kijk met een reden'],
+            ['“Ik zou het eerst aan de ploeg vragen, want zij werken er elke dag mee.”', 'Geeft jouw kijk met een reden'],
             ['“Goed punt, maar dat werkt hier niet.”', 'Neemt de erkenning meteen terug'],
           ],
           why: 'De eerste twee samen zijn een heel antwoord. De derde begint als erkenning, en ‘maar’ haalt die weg voordat de ander er iets aan heeft.',
@@ -174,7 +174,7 @@ export default {
         },
       ],
       situation: {
-        scene: 'In een werksessie stelt een collega voor de klant vandaag al een nieuwe planning te sturen. Jij weet dat de leverdatum van een belangrijk onderdeel pas donderdag vaststaat.',
+        scene: 'In een werksessie wil een collega vandaag al een nieuwe planning naar de klant sturen. Jij weet dat de leverdatum van een belangrijk onderdeel pas donderdag vaststaat.',
         ask: 'Zeg in twee zinnen dat je het anders ziet.',
         model: '“Je wilt dat de klant snel weet waar hij aan toe is, en dat wil ik ook. Ik zou de planning donderdag sturen, want dan staat de leverdatum vast.”',
         rubric: [
@@ -196,16 +196,16 @@ export default {
       title: 'Feedback in vier zinnen',
       pre: [
         {
-          q: 'Femke stuurt de actielijst voor de derde week te laat. Je gaat het haar zeggen. Welke zin kan ze het minst wegwuiven?',
+          q: 'Femke zet acties op het bord op ‘klaar’ terwijl ze nog niet klaar zijn. Je gaat er iets van zeggen. Welke zin kan ze het minst wegwuiven?',
           hint: 'Stel dat Femke zegt: “Dat valt wel mee.” Bij welke zin kun je iets aanwijzen?',
           options: [
-            '“Je neemt die actielijst de laatste tijd niet serieus.”',
+            '“Je neemt de acties op het bord de laatste tijd niet serieus.”',
             '“Iedereen merkt dat je er met je hoofd niet bij bent.”',
-            '“De lijst van maandag kwam pas woensdag om elf uur.”',
-            '“We moeten het eens hebben over je gedrag in ons team.”',
+            '“Actie 12 stond op klaar, en de kast is nog niet besteld.”',
+            '“We moeten het eens hebben over hoe jij hier werkt.”',
           ],
-          answer: '“De lijst van maandag kwam pas woensdag om elf uur.”',
-          why: 'Een dag en een tijd kan ze nakijken. “Niet serieus” en “er met je hoofd niet bij” zijn jouw oordeel, en over een oordeel kun je lang twisten.',
+          answer: '“Actie 12 stond op klaar, en de kast is nog niet besteld.”',
+          why: 'Het bord en de bestelling kan ze nakijken. “Niet serieus” en “er met je hoofd niet bij” zijn jouw oordeel, en over een oordeel kun je lang twisten.',
         },
       ],
       parts: [
@@ -213,7 +213,7 @@ export default {
           id: 'four',
           title: 'Vier zinnen',
           teach: [
-            'Situatie, gedrag, effect, verzoek: één zin per stuk, in gewone woorden.\n\nSituatie, gedrag en impact samen heten SBI, uitgelegd in Projecten, in de les “Feedback die aankomt”. Hier zeg je het hardop, met een verzoek als vierde zin.\n\nHet lijkt op ‘wat ik zie, denk en wil’ uit de les “Zacht, hard of helder”. Het verschil: je noemt eerst het moment, zodat de ander weet waarover het gaat.',
+            'Situatie, gedrag, effect, verzoek: één zin per stuk, in gewone woorden.\n\nSituatie, gedrag en impact samen heten SBI, uitgelegd in Projecten, in de les “Feedback die aankomt”. Hier zeg je het hardop, met een verzoek als vierde zin. Snap je niet waarom hij het deed, vraag dat dan eerst.\n\nHet lijkt op ‘wat ik zie, denk en wil’ uit de les “Zacht, hard of helder”. Het verschil: je noemt eerst het moment, zodat de ander weet waarover het gaat.',
           ],
           why: [
             'Met vier vaste plekken hoef je onder spanning niet te zoeken, en je merkt zelf wanneer er een vijfde zin bij sluipt.',
@@ -224,7 +224,7 @@ export default {
           id: 'saw',
           title: 'Blijf bij wat je zag',
           teach: [
-            'De zin over gedrag bevat wat een camera had gezien of gehoord: “Je kwam om tien over zeven.” Niet “je bent slordig” of “het boeit je niet”.\n\nKluger en DeNisi (1996) telden veel studies naar feedback op prestaties bij elkaar op, in het lab en op het werk. Gemiddeld hielp het, maar in ruim een derde van de gevallen ging de prestatie omlaag, eerder als de aandacht van de taak naar de persoon ging. Dat het voor jouw gesprek geldt, is onze stap.',
+            'De zin over gedrag bevat wat een camera had gezien of gehoord: “Je kwam om tien over zeven.” Niet “je bent slordig” of “het boeit je niet”.\n\nKluger en DeNisi (1996) legden veel studies naar feedback naast elkaar, uit het lab en van het werk. Gemiddeld hielp feedback, maar in ruim een derde van de gevallen werd de prestatie slechter. Het werkte minder goed als de aandacht van de taak naar de persoon verschoof. Dat dit ook voor jouw gesprek geldt, is onze stap.',
           ],
           why: [
             'Aan gedrag kan hij iets doen. Bij een oordeel over wie hij is, gaat zijn aandacht naar zichzelf verdedigen en blijft alles zoals het was.',
@@ -242,7 +242,7 @@ export default {
           ],
           example: {
             kind: 'worked',
-            text: 'Dit voorbeeld is verzonnen. Koen kwam drie weken op rij na de start van de overdracht.\n\nEerste idee: “Koen, zo kan het niet langer, je bent er nooit.” Hij noemt één dag dat hij op tijd was, en klaar.\n\nSituatie: “Het gaat om de overdracht van maandag.”\nGedrag: “Je kwam tien minuten na de start binnen.”\nEffect: “De nachtploeg moest de storing voor jou opnieuw uitleggen.”\nVerzoek: “Ben je donderdag om zeven uur binnen?”',
+            text: 'Dit voorbeeld is verzonnen. Koen kwam drie weken op rij na de start van de overdracht.\n\nEerste idee: “Koen, zo kan het niet langer, je bent er nooit.” Hij noemt één dag dat hij op tijd was, en je punt is weg.\n\nSituatie: “Het gaat om de overdracht van maandag.”\nGedrag: “Je kwam tien minuten na de start binnen.”\nEffect: “De nachtploeg moest de storing voor jou opnieuw uitleggen.”\nVerzoek: “Ben je donderdag om zeven uur binnen?”',
           },
           ask: ['r3'],
         },
@@ -317,39 +317,39 @@ export default {
           why: 'Zijn antwoord gaat over hemzelf, dus hij hoorde een oordeel. Een compliment vooraf had dat niet veranderd. Ga terug naar het moment: “Ik bedoel vrijdag, de twee totalen.”',
         },
         {
-          q: 'De cijfers van een collega waren te laat. Welk effect kun je het best noemen?',
+          q: 'Een collega zou een vergaderzaal reserveren voor het gesprek met de klant en vergat het. Welk effect kun je het best noemen?',
           hint: 'Welk gevolg heb je zelf meegemaakt, en kan hij zich voorstellen?',
           options: [
             '“Iedereen in het team vindt dat heel erg vervelend.”',
-            '“Ik moest de klant vertellen dat het een dag later wordt.”',
+            '“Ik stond met vier mensen van de klant op de gang.”',
             '“Dat is niet goed voor de sfeer en het vertrouwen hier.”',
-            '“Als dit zo doorgaat, gaat het hele project nog mislukken.”',
+            '“Als dit zo doorgaat, raken we die klant straks nog kwijt.”',
           ],
-          answer: '“Ik moest de klant vertellen dat het een dag later wordt.”',
-          why: 'Dit is gebeurd en jij was erbij. “Iedereen” kun je niet waarmaken, en de sfeer en het mislukken zijn voorspellingen waar hij tegenin kan gaan.',
+          answer: '“Ik stond met vier mensen van de klant op de gang.”',
+          why: 'Dit is gebeurd en jij was erbij. “Iedereen” kun je niet waarmaken, en over de sfeer of een klant die misschien weggaat kan hij met je in discussie.',
         },
         {
-          q: 'Je gaf een collega in vier zinnen feedback over een lijst die te laat kwam, met je verzoek als laatste. Hij kijkt je aan en zegt niets. Wat doe je?',
-          hint: 'Wiens beurt is het na een verzoek?',
+          q: 'Je hoort jezelf terug: “Het gaat om de vrachtwagen van gisteren. Je tekende de vrachtbrief zonder te tellen. We kwamen vanmorgen zes dozen tekort. Dat gaat bij jou eigenlijk al maanden zo. Tel je de lading van vanmiddag voordat je tekent?” Welke zin haal je eruit?',
+          hint: 'Geef elke zin zijn plek uit de les. Welke zin houd je over?',
           options: [
-            'Een tweede voorbeeld van vorige maand erbij geven',
-            'Uitleggen dat je het niet vervelend bedoelt, hoor',
-            'Je verzoek herhalen, zodat het goed aankomt',
-            'Stil blijven en wachten tot hij zelf reageert',
+            '“Je tekende de vrachtbrief zonder te tellen.”',
+            '“We kwamen vanmorgen zes dozen tekort.”',
+            '“Dat gaat bij jou eigenlijk al maanden zo.”',
+            '“Tel je de lading van vanmiddag voordat je tekent?”',
           ],
-          answer: 'Stil blijven en wachten tot hij zelf reageert',
-          why: 'Je hebt iets gevraagd, dus hij is aan zet. Een extra voorbeeld maakt van één punt een dossier, en een uitleg maakt je boodschap kleiner.',
+          answer: '“Dat gaat bij jou eigenlijk al maanden zo.”',
+          why: 'Deze zin heeft geen plek. Hij maakt van één vrachtwagen een dossier, en de ander gaat over die maanden praten in plaats van over het tellen van vanmiddag.',
         },
         {
-          q: 'Je zei over een A3: “Je tekende een nieuwe kar, maar niet waarom monteurs nu lopen. Daardoor kon ik die stap niet volgen.” Welk verzoek past erachter?',
+          q: 'Je zei over een A3: “Je tekende een nieuwe kar, maar er staat niet bij waarom monteurs nu lopen. Daardoor kon ik die stap niet volgen.” Welk verzoek past erachter?',
           hint: 'Na welk verzoek weet hij wat hij vanmiddag gaat doen?',
           options: [
             '“Kun je de oplossing als geheel nog wat scherper bekijken?”',
-            '“Zet je er vandaag bij wat je bij dat lopen zag?”',
+            '“Zet je er vandaag bij wat je op de vloer hebt gezien?”',
             '“Denk je zelf dat de manager dit gaat geloven?”',
             '“Wil je een oplossing voortaan grondiger analyseren?”',
           ],
-          answer: '“Zet je er vandaag bij wat je bij dat lopen zag?”',
+          answer: '“Zet je er vandaag bij wat je op de vloer hebt gezien?”',
           why: 'Dit is één ding, met een dag, dat precies het gat vult. “Scherper” en “grondiger” zeggen niet wat hij moet doen.',
         },
       ],
@@ -377,7 +377,7 @@ export default {
           'Je eindigt met één verzoek en bent dan stil',
         ],
       },
-      sayIt: 'Denk aan iets wat een collega deze week deed en wat beter kon, of wat je juist goed vond. Zeg hardop je vier zinnen. Lukt het binnen veertig seconden?',
+      sayIt: 'Denk aan iets wat een collega deze week deed en wat beter kon. Zeg hardop je vier zinnen. Lukt het binnen veertig seconden?',
       terms: [
         { term: 'situatie', def: 'Wanneer en waar het was, zodat jullie over hetzelfde moment praten.' },
         { term: 'waarneembaar gedrag', def: 'Wat iemand deed of zei, zoals een camera het had kunnen vastleggen.' },
@@ -418,7 +418,7 @@ export default {
           id: 'hidden',
           title: 'Een vraag met een oordeel erin',
           teach: [
-            '“Vind je zelf niet dat dit wat snel gaat?” is geen vraag. Het is jouw mening met een vraagteken erachter. De ander hoort het oordeel en moet ook nog raden wat je wilt. Dat is slechter dan gewoon vragen of gewoon zeggen.\n\nDe test: kun je met elk antwoord iets? Wil je maar één antwoord horen, zeg dat dan zelf: “Ik vind het snel gaan, want we hebben de oorzaak nog niet gezien.”',
+            '“Vind je zelf niet dat dit wat snel gaat?” is geen vraag. Het is jouw mening met een vraagteken erachter. De ander hoort het oordeel en moet ook nog raden wat je wilt. Dat is slechter dan gewoon vragen of gewoon zeggen.\n\nDe test: kun je met elk antwoord iets? Wil je maar één antwoord horen, zeg dat dan zelf: “Ik vind dit te snel, want we hebben de oorzaak nog niet gezien.”',
           ],
           why: [
             'Wie merkt dat er een goed antwoord is, gaat dat zoeken of gaat dwarsliggen. In beide gevallen denkt hij niet meer na over het werk.',
@@ -436,7 +436,7 @@ export default {
           ],
           example: {
             kind: 'faded',
-            text: 'Dit voorbeeld is verzonnen. Nadia heeft voor de teamleiders een scherm gemaakt met veertien cijfers en laat het je over een uur zien.\n\nJij vraagt: “Wat wil een teamleider hier morgenochtend mee doen?” Ze zegt: “Alles, gewoon het totaalplaatje.” Je vraagt: “En welk cijfer kijkt hij eerst?” Ze zegt: “Ligt eraan.”',
+            text: 'Dit voorbeeld is verzonnen. Nadia heeft voor de teamleiders een scherm gemaakt met veertien cijfers en laat het hun over een uur zien.\n\nJij vraagt: “Wat wil een teamleider hier morgenochtend mee doen?” Ze zegt: “Alles, gewoon het totaalplaatje.” Je vraagt: “En welk cijfer kijkt hij eerst?” Ze zegt: “Ligt eraan.”',
             ask: 'Wat doe je nu, en wat zeg je?',
             reveal: 'Je vragen draaien rond en de tijd dringt, dus je wisselt openlijk:\n\n“Ik stop met vragen en zeg wat ik zie. Ik zocht net een minuut naar de uitval. Voor de dagstart zou ik vier cijfers kiezen.”\n\nDan een vraag die echt open is: “Welke vier zou jij houden?” Elk antwoord helpt je verder.',
           },
@@ -446,19 +446,19 @@ export default {
           id: 'drill',
           title: 'Eerst de vraag',
           teach: [
-            'Nu een ronde Echte situaties: een leerling stelt een experiment voor dat duidelijk gaat mislukken. Jij bent coach en je vraagt.\n\nStel een vraag waarbij je met elk antwoord iets kunt, zoals naar wat hij verwacht te zien. Stop dan en laat hem denken.',
+            'Nu een ronde Echte situaties: een leerling stelt een experiment voor dat duidelijk gaat mislukken. Jij bent coach. Er is tijd en een misser kost weinig, dus je vraagt.\n\nStel een vraag waarbij je met elk antwoord iets kunt, zoals naar wat hij verwacht te zien. Stop dan en laat hem denken.',
           ],
           why: [
             'Een experiment dat klein mislukt, kan hem meer leren dan jouw uitleg. Dat hangt af van wat het kost als het misgaat.',
           ],
           drill: { id: 'real', promptId: 'work:w32' },
-          ask: ['r4'],
+          ask: ['r5'],
         },
         {
           id: 'tell',
-          title: 'En nu: zeggen',
+          title: 'Kies opnieuw',
           teach: [
-            'Je vroeg de leerling wat hij verwacht, en hij zegt: “Komt wel goed.” Nu start het experiment over een uur op een drukke lijn, en een fout kost een hele dienst productie.\n\nWissel openlijk: zeg dat je nu niet meer vraagt. Zeg dan wat je wilt, geef je reden en sluit af met één echte vraag, voor als hij iets weet wat jij mist. Stop dan.',
+            'Je vroeg de leerling wat hij verwacht, en hij zegt: “Komt wel goed.” Dan hoor je dat het experiment over een uur start op een drukke lijn. Een fout kost een hele dienst productie.\n\nKies eerst: nog een vraag, of zeggen? Neem dan op wat je tegen hem zegt. Wissel je, zeg dat er dan bij. Geef wat je wilt en je reden, en sluit af met één echte vraag, voor als jij iets mist. Stop dan.',
           ],
           why: [
             'Dezelfde persoon kan op maandag een vraag nodig hebben en op dinsdag een duidelijke zin. Wat er veranderde, is de prijs van een misser.',
@@ -470,7 +470,7 @@ export default {
             check: ['noShrink', 'clearEnd', 'thenQuiet'],
             compare: 'none',
           },
-          ask: ['r5'],
+          ask: ['r4'],
         },
       ],
       said: 'Wat leerlingen zeggen: “Ik hoor liever wat je denkt dan dat ik het moet raden uit je vragen.”',
@@ -500,40 +500,40 @@ export default {
           why: 'Hij heeft kennis die jij mist en hij moet er zelf mee verder. In de andere drie weet jij iets wat nu nodig is, of er wordt om je mening gevraagd.',
         },
         {
-          q: 'Je loopt met een teamleider langs zijn lijn. Welke vraag verbergt een oordeel?',
-          hint: 'Bij welke vraag is er maar één antwoord dat de vrager wil horen?',
+          q: 'Een collega wil morgen een nieuwe looproute invoeren. Jij vindt dat de operators er eerst naar moeten kijken, en dat is niet gebeurd. Wat zeg je?',
+          hint: 'Stel dat jij die collega bent. Na welke zin hoef je niet te raden wat er bedoeld wordt?',
           options: [
-            '“Waar in de lijn zag jij het werk stil komen te liggen?”',
-            '“Heb je er niet aan gedacht om eerst te gaan kijken?”',
-            '“Wat verwacht je dat er verandert als dit werkt?”',
-            '“Wie van de operators heeft hier al naar gekeken?”',
+            '“Denk je niet dat de operators hier iets van gaan vinden?”',
+            '“Heb je de operators er eigenlijk wel bij betrokken?”',
+            '“Ik zou eerst de operators laten kijken, want zij lopen hem.”',
+            '“Hoe denk je dat de operators morgen gaan reageren?”',
           ],
-          answer: '“Heb je er niet aan gedacht om eerst te gaan kijken?”',
-          why: 'De vrager vindt dat hij had moeten kijken. Zeg dat dan: “Ik zou eerst gaan kijken.” Op de andere drie vragen is elk antwoord bruikbaar.',
+          answer: '“Ik zou eerst de operators laten kijken, want zij lopen hem.”',
+          why: 'Je hebt al een mening, dus zeg die met je reden. In de drie vragen hoort hij dat er iets mis is, en moet hij raden wat jij wilt.',
         },
         {
           q: 'Je zei tegen Wouter: “Ik vind je planning te krap.” Hij legt nu al twee minuten uit waarom alles klopt. Wat zeg je?',
           hint: 'Zeggen leverde verdediging op. Wat heb je nog niet geprobeerd?',
           options: [
             '“Tel de dagen maar na, dan zie je zelf dat het niet past.”',
-            '“Ik draai het om: welke dag mag volgens jou uitlopen?”',
+            '“Ik draai het om: waar heb jij de meeste ruimte ingebouwd?”',
             '“Merk je dat je nu vooral jezelf aan het verdedigen bent?”',
             '“Goed, we merken het wel als de eerste datum niet lukt.”',
           ],
-          answer: '“Ik draai het om: welke dag mag volgens jou uitlopen?”',
+          answer: '“Ik draai het om: waar heb jij de meeste ruimte ingebouwd?”',
           why: 'Je wisselt openlijk van zeggen naar vragen, en op elk antwoord kun je door. Nog eens zeggen levert nog eens verdedigen op, en weglopen lost de krappe planning niet op.',
         },
         {
-          q: 'Een leerling wil aan één werkbank een uur lang een andere volgorde proberen. Jij verwacht dat het niet werkt, en misgaan kost bijna niets. Waarom past hier een vraag?',
-          hint: 'Wat krijgt de leerling als het misgaat, en wat kost dat?',
+          q: 'Een leerling wil aan één werkbank een uur lang een andere volgorde proberen. Jij verwacht dat het niet werkt, en toch stel je een vraag. Wanneer zou je het hem wél gewoon zeggen?',
+          hint: 'Zoek wat er in de situatie zelf verandert, en niet alleen in het gesprek.',
           options: [
-            'Hij kan van de uitkomst zelf leren, en een misser kost weinig',
-            'Als coach hoor je je eigen mening voor je te houden, ook later',
-            'Dan kun je naderhand zeggen dat je hem hebt gewaarschuwd',
-            'Een vraag klinkt vriendelijker, ook als er veel op het spel staat',
+            'Als een tweede coach ook denkt dat zijn volgorde niet gaat werken',
+            'Als hij je vraag moeilijk vindt en er even over moet nadenken',
+            'Als hij zijn plan al aan een paar collega’s heeft laten zien',
+            'Als er straks een spoedorder over diezelfde werkbank moet',
           ],
-          answer: 'Hij kan van de uitkomst zelf leren, en een misser kost weinig',
-          why: 'De lage prijs maakt ruimte om te leren. Kost een misser veel, dan zeg je het. Een vraag om later gelijk te krijgen is een verkapte mening.',
+          answer: 'Als er straks een spoedorder over diezelfde werkbank moet',
+          why: 'Dan kost een misser ineens veel, en is de ruimte om te leren weg. Dat een ander het met je eens is, maakt het nog steeds een verwachting. En nadenken is juist wat je vraag moest doen.',
         },
         {
           q: 'Koppel elke situatie aan wat je doet.',
@@ -556,10 +556,10 @@ export default {
             '“Wat zag je gebeuren vlak voor de stop?”',
             '“Is jouw antwoord niet een beetje kort door de bocht?”',
             '“Waarom heb je niet gewoon de cijfers gepakt?”',
-            '“Wat zou jou overtuigen dat het iets anders is?”',
+            '“Wie stond erbij toen de band stilviel?”',
             '“Denk je niet dat de ploeg dit gaat haten?”',
           ],
-          answers: ['“Wat zag je gebeuren vlak voor de stop?”', '“Wat zou jou overtuigen dat het iets anders is?”'],
+          answers: ['“Wat zag je gebeuren vlak voor de stop?”', '“Wie stond erbij toen de band stilviel?”'],
           why: 'Op deze twee kan elk antwoord jullie verder helpen. In de andere drie zit het oordeel al: te kort door de bocht, cijfers vergeten, de ploeg is tegen.',
         },
       ],
@@ -583,19 +583,19 @@ export default {
     {
       id: 'speak.words.badnews',
       gist: 'Zet slecht nieuws voorop, na hooguit één waarschuwende zin, wees dan stil en maak het niet kleiner als de reactie komt.',
-      title: 'Slecht nieuws in je eerste zin',
+      title: 'Slecht nieuws voorop',
       pre: [
         {
-          q: 'Je moet de sponsor vertellen dat de go-live van 1 maart drie weken later wordt. Waarmee begin je?',
-          hint: 'Na welke zin weet hij wat er voor hem verandert?',
+          q: 'Je moet teamleider Ilse vertellen dat haar nieuwe heftafel zes weken later komt. Waarmee begin je?',
+          hint: 'Na welke zin weet ze wat er voor haar verandert?',
           options: [
-            '“We hebben de afgelopen weken heel hard gewerkt met het team.”',
+            '“We zijn hier de afgelopen weken heel druk mee geweest.”',
             '“Hoe kijk je op dit moment zelf tegen de planning aan?”',
-            '“Er zijn in de planning wat uitdagingen die ik wil doornemen.”',
-            '“De go-live schuift op, van 1 maart naar 22 maart.”',
+            '“Er zijn rond je heftafel wat uitdagingen die ik wil doornemen.”',
+            '“Je heftafel komt later: niet op 1 maart, maar op 12 april.”',
           ],
-          answer: '“De go-live schuift op, van 1 maart naar 22 maart.”',
-          why: 'Hij weet meteen wat er verandert. Na elke andere opening moet hij nog raden of het meevalt of tegenvalt.',
+          answer: '“Je heftafel komt later: niet op 1 maart, maar op 12 april.”',
+          why: 'Ze weet meteen wat er verandert. Na elke andere opening moet ze nog raden of het meevalt of tegenvalt.',
         },
       ],
       parts: [
@@ -603,7 +603,7 @@ export default {
           id: 'first',
           title: 'Het nieuws voorop',
           teach: [
-            'Bij slecht nieuws wil je eerst uitleggen. Draai het om: eerst wat er verandert, dan pas waarom. “De meting van vorige week kunnen we niet gebruiken.”\n\nTwee Amerikaanse onderzoekers lieten 145 mensen kiezen tussen versies van bedachte slechte berichten. De meesten hadden liever weinig of geen aanloop (Manning en Amare, 2017). Dat was op papier. De stap naar jouw gesprek is onze stap.\n\nVroeg melden staat in Projecten, in de les “Eerlijke status”.',
+            'Bij slecht nieuws wil je eerst uitleggen. Draai het om: eerst wat er verandert, dan pas waarom. “De meting van vorige week kunnen we niet gebruiken.”\n\nTwee Amerikaanse onderzoekers legden 145 mensen bedachte slechte berichten voor, telkens in twee versies. De meesten hechtten het meest aan duidelijk en direct (Manning en Amare, 2017). Ze stelden zich het nieuws alleen voor. De stap naar jouw gesprek is onze stap.\n\nVroeg melden staat in Projecten, in de les “Eerlijke status”.',
           ],
           why: [
             'Tijdens een aanloop voelt de ander dat er iets komt en gaat hij raden. Hij luistert dan waar het heen gaat, niet naar wat je uitlegt.',
@@ -614,7 +614,7 @@ export default {
           id: 'warn',
           title: 'Eén waarschuwende zin',
           teach: [
-            'Soms helpt één korte zin vooraf: “Ik heb slecht nieuws over de planning.” Daarna komt meteen het nieuws.\n\nDoe dat als het de ander zelf raakt: zijn baan, zijn naam of iets wat hij beloofde. Moet er nu gehandeld worden, zoals bij gevaar, sla de zin dan over. De lezers in het onderzoek wilden bij feiten over de buitenwereld geen aanloop. De rest is vakwijsheid.',
+            'Soms helpt één korte zin vooraf: “Ik heb slecht nieuws over de planning.” Komt het nieuws er direct achteraan, dan staat het nog steeds voorop.\n\nDoe dat als het de ander zelf raakt: zijn baan, zijn naam of iets wat hij beloofde. In het onderzoek kozen mensen bij nieuws over een relatie of ontslag ook voor zo’n korte buffer, en bij feiten, zoals brand, niet. Dat het bij een beloofde datum helpt, is vakwijsheid.\n\nKan iemand gewond raken? Sla de zin dan over.',
           ],
           why: [
             'Een waarschuwing geeft de ander twee tellen om te gaan zitten. Wordt het een alinea, dan is het weer een aanloop.',
@@ -653,7 +653,7 @@ export default {
           id: 'say',
           title: 'Zeg het de sponsor',
           teach: [
-            'Nu hardop. De go-live van 1 maart wordt 22 maart, omdat de koppeling met het voorraadsysteem nog niet werkt. De sponsor spreekt, jij antwoordt.\n\nGeef het nieuws, met hooguit één waarschuwende zin ervoor, en wees stil. Na zijn reactie: benoem wat je hoort, laat het nieuws even groot en zeg wanneer hij meer hoort.',
+            'Nu hardop. De go-live van 1 maart wordt 22 maart, omdat de koppeling met het voorraadsysteem nog niet werkt. De sponsor spreekt, jij antwoordt.\n\nGeef het nieuws, met hooguit één waarschuwende zin ervoor, en wees stil. Na zijn reactie: benoem wat je hoort, laat het nieuws even groot en zeg wanneer hij meer hoort. Vrijdag heb je de nieuwe planning.\n\nHad je de nieuwe datum nog niet gezegd? Begin daar dan mee in je tweede antwoord.',
           ],
           why: [
             'Het nieuws zeggen lukt op papier makkelijk. Het moeilijke moment is de seconde na zijn reactie, en die oefen je door hem te horen.',
@@ -662,7 +662,7 @@ export default {
             kind: 'reply',
             lines: [
               'Je wilde me spreken. Ik heb tien minuten, dus vertel: hoe staan we ervoor?',
-              'Ik heb 1 maart al aan de directie beloofd. Kunnen we niet gewoon toch live gaan?',
+              'Ho, wacht. Ik heb 1 maart al aan de directie beloofd. Die datum moet gewoon blijven staan.',
             ],
             seconds: 75,
             measure: ['pauses', 'pace'],
@@ -675,42 +675,42 @@ export default {
       said: 'Wat sponsors zeggen: “Ik was niet blij, maar ik kon er dezelfde middag iets mee.”',
       recall: [
         {
-          q: 'Tobias heeft zijn mensen ingeroosterd om met de nieuwe scanner te leren werken. De trainer is uitgevallen. Met welke zin zet je het nieuws voorop?',
-          hint: 'Na welke zin kan Tobias zijn rooster al aanpassen?',
+          q: 'Tobias heeft zijn mensen ingeroosterd om met de nieuwe scanners te leren werken. De trainer is uitgevallen. Met welke zin zet je het nieuws voorop?',
+          hint: 'Bij welke zin hoeft hij niet zelf te bedenken wat het voor hem betekent?',
           options: [
-            '“Je weet dat we al een tijdje met de planning zitten te puzzelen.”',
+            '“De trainer voor de scanners is gisteren ziek geworden.”',
             '“De scannertraining van donderdag gaat voor jouw ploeg niet door.”',
-            '“Ik wil je meenemen in wat er de afgelopen week is gebeurd.”',
-            '“Voordat ik iets zeg: we hebben er veel moeite voor gedaan.”',
+            '“Ik heb een voorstel voor je rooster van de komende twee weken.”',
+            '“Met de nieuwe scanners zelf is niets mis, die liggen al klaar.”',
           ],
           answer: '“De scannertraining van donderdag gaat voor jouw ploeg niet door.”',
-          why: 'Dit is het nieuws zelf. De andere drie zijn aanloop: hij hoort dat er iets komt en gaat raden wat.',
+          why: 'Dit is wat er voor hem verandert. De zieke trainer is de oorzaak: waar, en die komt daarna. Bij het voorstel en de goede scanners hoort hij nog niet eens dat er iets vervalt.',
         },
         {
           q: 'Bij welk slecht nieuws past één waarschuwende zin vooraf? Kies alle juiste antwoorden.',
           kind: 'all',
           hint: 'Vraag je bij elk geval af: raakt het de ander zelf, en moet er nu meteen iets gebeuren?',
           options: [
-            'Een operator staat naast een machine waarvan de afscherming los zit',
+            'Een operator staat op het punt een machine met een losse afscherming te starten',
             'Een teamlid hoort dat zijn tijdelijke contract niet wordt verlengd',
-            'Een collega hoort dat het overleg over de planning naar kamer 3 gaat',
+            'Een collega hoort dat de planning pas morgen wordt geprint',
             'Een sponsor hoort dat de datum die hij noemde niet gehaald wordt',
             'Een collega hoort dat zijn voorstel voor de klant is afgewezen',
           ],
           answers: ['Een teamlid hoort dat zijn tijdelijke contract niet wordt verlengd', 'Een sponsor hoort dat de datum die hij noemde niet gehaald wordt', 'Een collega hoort dat zijn voorstel voor de klant is afgewezen'],
-          why: 'Een contract, een genoemde datum en een afgewezen voorstel raken de persoon zelf. Bij de losse afscherming kan iemand gewond raken: zeg het direct. Een andere kamer is geen slecht nieuws.',
+          why: 'Een contract, een genoemde datum en een afgewezen voorstel raken de persoon zelf. Bij de losse afscherming kan iemand gewond raken: zeg het direct. Een planning die een dag later hangt is lastig, maar gaat niet over hem.',
         },
         {
-          q: 'Je vertelde de sponsor net dat de levering vier weken later komt. Hij pakt zijn telefoon en begint in zijn agenda te bladeren. Wat doe je?',
-          hint: 'Waar is zijn aandacht nu, en wat kan hij dan nog horen?',
+          q: 'Je vertelde Ilse net dat haar heftafel zes weken later komt. Je was stil en telde tot vijf. Ze kijkt je aan en zegt nog niets. Wat zeg je?',
+          hint: 'Wie weet op dit moment het best wat zij nodig heeft?',
           options: [
-            'Alvast doorpraten over de oorzaak, zodat er geen tijd verloren gaat',
-            'Zeggen dat het achteraf misschien nog wel zal meevallen',
-            'Aanbieden er een andere keer op terug te komen en gaan',
-            'Niets zeggen tot hij opkijkt, ook als dat lang voelt',
+            '“De maker van je heftafel wacht op een onderdeel.”',
+            '“Misschien komt hij toch iets eerder, hoor.”',
+            '“Wat wil je nu als eerste van me weten?”',
+            '“Neem de tijd, ik bel je volgende week.”',
           ],
-          answer: 'Niets zeggen tot hij opkijkt, ook als dat lang voelt',
-          why: 'Hij rekent uit wat dit voor hem betekent. Uitleg hoort hij nu half, en geruststellen maakt het nieuws kleiner dan het is. Kijkt hij op, dan komt zijn eerste vraag.',
+          answer: '“Wat wil je nu als eerste van me weten?”',
+          why: 'Ze heeft haar stilte gehad, en met een open vraag kiest zij wat nu telt. Met de oorzaak vul jij dat voor haar in. “Toch iets eerder” maakt het nieuws kleiner, en met een week wachten laat je haar ermee zitten.',
         },
         {
           q: 'Je vertelde de sponsor dat de oplevering drie weken later wordt. Hij zegt: “Drie weken? Maak er twee van.” Wat is het beste antwoord?',
@@ -728,11 +728,11 @@ export default {
         },
         {
           q: 'Je oefende je bericht en hoort terug: “Eerst het goede nieuws: de tests lopen prima. Alleen wordt de oplevering wat later.” Wat is het probleem?',
-          hint: 'Wat onthoudt de ander als hij alleen de eerste zin goed hoort?',
+          hint: 'Schrijf op wat de ander na deze zinnen zeker weet, en wat nog niet.',
           options: [
             'Het nieuws staat achter iets goeds, en het klinkt klein en vaag',
             'De oorzaak ontbreekt, en die hoort in je eerste zin te staan',
-            'Je noemt de tests, en die mag je pas na een week melden',
+            'Je noemt de tests, en die horen in een ander gesprek thuis',
             'Je zegt niet dat je het vervelend vindt voor de ander',
           ],
           answer: 'Het nieuws staat achter iets goeds, en het klinkt klein en vaag',
@@ -757,7 +757,7 @@ export default {
       situation: {
         scene: 'Je klant heeft twee operators vrijgemaakt voor een verbeterweek die maandag begint, en de teamleider heeft zijn ploeg ingelicht. Vrijdagmiddag hoor je dat jij die week op een andere opdracht zit.',
         ask: 'Bel de teamleider. Wat zeg je, ook na zijn reactie?',
-        model: '“Ik heb slecht nieuws over maandag. Ik kan de verbeterweek niet doen.” (stil) “Ik snap dat dit hard aankomt, je hebt je ploeg al ingelicht. Aan maandag kan ik niets veranderen. Dinsdag om twaalf uur hoor je van mij wie het kan overnemen of wanneer het wel kan.”',
+        model: '“Ik heb slecht nieuws over maandag. Ik kan de verbeterweek niet doen.” (stil) “Ik snap dat dit hard aankomt, je hebt je ploeg al ingelicht. Aan maandag kan ik niets veranderen. Maandag om tien uur hoor je van mij wie het kan overnemen of wanneer het wel kan.”',
         rubric: [
           'Het nieuws staat voorop, na hooguit één waarschuwende zin',
           'Na de reactie blijft het nieuws even groot',
```
