# Review: speak.words, topic `assert` (tone, ask, hold, rank)

23 Dec 2026. Drafts at commit 45fa5e990, nl and en, read against the contract, the proposal (3.1, 3.5, 3.6, 6), the writing checklist, the question standard, `speak.voice.silence`, the live lessons `pm.negotiate.no`, `.assert` and `.senior`, `pm.lead.difficult`, and the approved drafts of `perf.conversation`.

## Verdict

**Ready after the fixes below.** The four levels are right, and most of the sentences are ones a person would say. The main fault is the one from `short`: in several places an example, a model answer or a question breaks the rule of its own lesson.

35 findings: 0 Critical, 23 Important, 12 Minor. All repairs are in the diff at the end.

| Lesson | Verdict | Main points |
|---|---|---|
| `tone` | Changes needed | T1 to T7 |
| `ask` | Changes needed | A1 to A5 |
| `hold` | Changes needed | H1 to H5 |
| `rank` | Changes needed | R1 to R6 |

## The six points

1. **Levels.** `tone` builds one clear request; `ask` adds the no and the silence; `hold` adds the second and third push and the choice to change; `rank` adds the relationship and the repair. That is what the proposal promises. **Out loud:** at 140 words a minute the text to read takes 24 seconds (limit 60), the model answers 18 to 24 seconds. In the replies the two lines take about 15 seconds when played, which leaves some 45 seconds for two short answers.
2. **Reply.** The second line of `manager` follows a firm, a vague and a yes answer. The second line of `bas` did not follow a yes; it has a new line (R1). The self-check after a yes is solved in the text: he takes the yes back in his second answer, and that counts as holding (H2, R1). No change in the app is needed.
3. **Questions.** Solved before looking at the key. More than one answer was defensible in the pre question of `tone` and in `hold` r0; `hold` c0 had two steps that could be swapped. Given away by the hint: `tone` r3, `ask` r4, `rank` p0. Double: `tone` r1 with c0, `ask` r3 with c0.
4. **Truth.** See the next section.
5. **Overlap.** One reminder each to the Projects lessons, with the right titles. Two overlaps were not named: “feit, visie, verzoek” (T3) and `perf.conversation.agree` (A4). `rank` r1 is close to a live question of `pm.negotiate.assert` (appreciation without putting yourself below), but it asks about new sentences; it can stay. `pm.lead.difficult`: none.
6. **Language and script.** Repaired: T7, T9, A6, A7, A8, H8, R7, R9. For the script, see “Checked by script”.

## The sources

- **Ames (2008).** Read the full paper. In comments of former coworkers of MBA students, assertiveness was the theme in 52% of the weaknesses, split 48% too much and 52% too little: `tone` is right. The study on fit used professionals’ reports on their own managers with staff, bosses, customers and suppliers, so the same people judged fit and effectiveness: R5.
- **Sanchez-Burks and others (2003).** Read the abstract, study 1 and the samples. Studies 1 and 2: MBA students; study 3: business undergraduates; study 4: bicultural employees. The claim is right; its place and the missing participants are not: R4.
- **Newark, Flynn and Bohns (2014).** Read the full abstract in the Crossref record. People who had refused once complied with a later request more often than the askers predicted, and the authors give the discomfort of refusing twice as the reason. The lesson is right, and `whyMore` says it was about help. No change.
- **Givi and Kirk (2023).** Read the full abstract (PubMed 38079463). People invited to something overestimate how badly the inviter takes a no. The lesson is right; only the last sentence changes: A8. That friends and couples took part, partly in imagined cases, I did not find in the abstract; it rests on the press report the writer read.
- **Lewicki, Polin and Lount (2016).** Read the abstract and the university’s report; the article itself was not open to me. 333 adults online and 422 students judged the apology of an invented job applicant. The ranking is right: R8.
- **Bertsch and others (2007), new.** Read the abstract and tables: 86 studies, 445 effects, on average almost half a standard deviation better memory for what people made up themselves than for what they read. Memory tasks, not talks: T5.

**The three claims without a source.** A sentence you made yourself: now has a source and its limit (T5). The last thing you say (A2) and the third request (H3): called practice.

## Findings

The texts are literal, as they stand in the file (`\n` is a line break). The diff applies all of them.

### Important

**T1. tone, recall r1.** The question asks for the very sentence that the worked example in the next part gives (Ruud’s board, empty at eight), and it tests the same thing as practice c0 (fact or judgement). Nothing tested “what I think”, the step where people slip into judging the person. The new question does.

- nl old: Je zegt tegen een teamleider: “Zo zoeken we elke ochtend naar de cijfers. Vul jij het bord morgen voor acht uur in?” Welke zin zet je ervoor, zodat ‘wat ik zie’ er ook in zit?
- nl new: Je zegt tegen een logistiek medewerker: “De pallet stond om kwart over zes nog in het magazijn. (…) Zet jij hem morgen om zes uur bij de lijn?” Welke zin zet je op de puntjes, als ‘wat ik denk’?
- nl old: Stel dat hij zegt: “Dat klopt niet.” Bij welke zin zijn jullie er dan snel uit?
- nl new: Stel dat jij die medewerker bent. Bij welke zin wil je helpen, en bij welke wil je jezelf verdedigen?
- nl old: “Je vindt het bord geloof ik niet zo belangrijk.”
- nl new: “Jij vindt op tijd leveren niet zo belangrijk.”
- nl old: “Ik hoop dat je begrijpt waarom ik dit vraag.”
- nl new: “Dat gaat hier wel vaker mis, heb ik gemerkt.”
- nl old: “Het bord wordt de laatste tijd slecht bijgehouden.”
- nl new: “Ik hoop dat je begrijpt waarom ik dit vraag.”
- nl old: '“Het bord was maandag en dinsdag om acht uur leeg.”', ], answer: '“Het bord was maandag en dinsdag om acht uur leeg.”',
- nl new: '“Dan kan de lijn een kwartier lang niet starten.”', ], answer: '“Dan kan de lijn een kwartier lang niet starten.”',
- nl old: Dit kan hij nakijken. “Slecht bijgehouden” lijkt een feit, maar het is een oordeel: hij kan vinden dat het best meevalt.
- nl new: Hier hoort hij wat het voor het werk betekent. “Jij vindt op tijd leveren niet zo belangrijk” denk je misschien ook, maar dat gaat over hem. Dan verdedigt hij zich, en komt de pallet niet meer ter sprake.
- en old: You say to a team leader: “That way we spend every morning looking for the figures. Will you fill in the board before eight tomorrow?” Which sentence do you put in front, so that ‘what I see’ is in there too?
- en new: You say to a warehouse worker: “The pallet was still in the warehouse at quarter past six. (…) Will you put it by the line at six tomorrow?” Which sentence goes on the dots, as ‘what I think’?
- en old: Suppose he says: “That’s not true.” With which sentence would you two sort that out quickly?
- en new: Imagine you are that worker. Which sentence makes you want to help, and which makes you want to defend yourself?
- en old: “I don’t think the board matters much to you.”
- en new: “You don’t care much about delivering on time.”
- en old: “I hope you understand why I am asking this.”
- en new: “I’ve noticed that this often goes wrong here.”
- en old: “The board has been kept badly these past weeks.”
- en new: “I hope you understand why I am asking this.”
- en old: '“The board was empty at eight on Monday and Tuesday.”', ], answer: '“The board was empty at eight on Monday and Tuesday.”',
- en new: '“Then the line can’t start for fifteen minutes.”', ], answer: '“Then the line can’t start for fifteen minutes.”',
- en old: He can check this one. “Kept badly” looks like a fact, but it is a judgement: he may feel it is not that bad.
- en new: This tells him what it means for the work. You may also think that he doesn’t care much about delivering on time, but that is about him. He will defend himself, and nobody talks about the pallet any more.

**T2. tone, pre question.** The third option is right too. The figures came “te laat”, so there is an agreed time, and “hou je aan de tijd” then says exactly what is wrong and what you want. (The fourth option changes only because the lint could not place it after T8 and T3.)

- nl old: “Dit is de tweede keer. Ik wil dat je je aan de tijd houdt.”
- nl new: “Dit is de tweede keer. Ik wil dat je dit serieuzer neemt.”
- en old: “This is the second time. I want you to stick to the agreed time.”
- en new: “This is the second time. I want you to take this more seriously.”
- en old: I’m sure we can do better than that.”
- en new: The report isn’t moving like this.”
- nl old: Volgens mij kan het beter.”
- nl new: Zo schiet het rapport niet op.”

**T3. tone, part build.** “Drie korte zinnen”, but the clear version one card earlier has two. The card now says that the middle one is added. Also, see, think, want is the live “feit, visie, verzoek” from `pm.negotiate.senior` under another name; he will recognise it and wonder. And the card did not say that “what I think” is about the work, not about the person.

- nl old: De heldere versie bouw je met drie korte zinnen.
- nl new: Met één zin ertussen is de heldere versie compleet.
- nl old: Wat ik denk: wat dat volgens jou betekent. “Dan
- nl new: Wat ik denk: wat dat betekent voor het werk, niet wat je van de ander vindt. “Dan
- nl old: Een vaste volgorde is vakwijsheid, geen wet. Je hebt er vooral iets aan als je boos bent en je eerste zin een verwijt dreigt te worden.
- nl new: In Projecten heet dit “feit, visie, verzoek”. De volgorde komt uit ervaring en is geen wet. Ze helpt vooral als je boos bent.
- en old: You build the clear version from three short sentences.
- en new: One sentence in between makes the clear version complete.
- en old: What I think: what that means, as you see it. “Then
- en new: What I think: what that means for the work, not what you think of the person. “Then
- en old: The fixed order is craft, not a law. It helps most when you are angry and your first sentence is about to become an accusation.
- en new: In Projects this is called “fact, view, request”. The order comes from experience; it’s not a law. It helps most when you are angry.

**T4. tone, parts warm and own.** The warm sentence comes after the request, so it is the last thing Ruud hears. The next lesson says that people respond to that. Put it before the request, as the model answer of this lesson already does.

- nl old: Wat ik wil: “Wil jij het morgen voor acht uur invullen?”\n\nWarm, omdat het waar is: “Vorige week stond alles erop, en toen waren we in tien minuten klaar.”
- nl new: Iets warms dat waar is: “Vorige week stond alles erop, en toen waren we in tien minuten klaar.”\nWat ik wil: “Wil jij het morgen voor acht uur invullen?”\n\nHet verzoek komt als laatste. Dan weet Ruud waar hij op kan antwoorden.
- nl old: Doe er één warme zin bij die waar is. Neem
- nl new: Zet vóór je verzoek één warme zin die waar is. Neem
- en old: What I want: “Will you fill it in before eight tomorrow?”\n\nWarm, because it is true: “Last week everything was on it, and we were done in ten minutes.”
- en new: Something warm that is true: “Last week everything was on it, and we were done in ten minutes.”\nWhat I want: “Will you fill it in before eight tomorrow?”\n\nThe request comes last. Then Ruud knows what to answer.
- en old: Add one warm sentence that is true. Record
- en new: Put one warm, true sentence before your request. Record

**T5. tone, part own, why.** A claim about memory without a source or label. There is a source: Bertsch and others (2007), 86 studies of memory tasks, opened. It measured memory tasks, not tense talks, so the lesson now says that.

- nl old: Een voorbeeldzin van een ander onthoud je niet als je gespannen bent. Een zin die je zelf hebt gemaakt en hardop hebt gezegd, vind je makkelijker terug.
- nl new: Wat je zelf bedenkt, onthoud je gemiddeld beter dan wat je alleen leest. Dat bleek uit 86 studies met geheugentaken (Bertsch en collega’s, 2007). Of het ook helpt in een gespannen gesprek, is daar niet gemeten.
- en old: Someone else’s example sentence is gone the moment you are tense. A sentence you made yourself and said out loud is easier to find again.
- en new: On average you remember what you made up yourself better than what you only read. That came out of 86 studies with memory tasks (Bertsch and others, 2007). Whether it also helps in a tense talk was not measured.

**T6. tone, recall r2.** nl and en ask something different (the English gives away “today’s”), and a list of today cannot be ready before twelve.

- nl old: Welke zin is het beste helder én warm?
- nl new: Welke zin is de beste: helder én warm?
- nl old: Stuur je die van vandaag voor twaalf uur?”
- nl new: Stuur je die van vannacht voor twaalf uur?”
- en old: You want to ask an operator for today’s log of stops. Which sentence is best at being both clear and warm?
- en new: You need an operator’s log of stops for your analysis. Which sentence is best: clear and warm?
- en old: Will you send me today’s before twelve o’clock?”
- en new: Will you send me last night’s before twelve?”

**T7. tone, situation.** The model answer uses two facts he cannot know (three slides, slide four was better). “Zoeken naar mijn verhaal” is not Dutch anyone says.

- nl old: Vanmorgen zag je het pas toen je al voor de groep stond.
- nl new: Vanmorgen zag je het pas toen je al voor de groep stond: drie slides waren anders. De slide over de planning was wel beter geworden.
- nl old: Toen moest ik zoeken naar mijn verhaal. Ik vind het fijn dat je meekijkt, en slide vier is er beter van geworden.
- nl new: Daardoor raakte ik mijn verhaal even kwijt. Ik vind het fijn dat je meekijkt, en de slide over de planning is echt beter geworden.
- en old: This morning you only noticed when you were already in front of the group.
- en new: This morning you only noticed when you were already in front of the group: three slides were different. The one about the planning had improved, though.
- en old: I had to search for my story. I like it that you look at them too, and slide four is better for it.
- en new: It threw me for a moment. I like it that you look at them too, and the one about the planning really is better.

**A1. ask, recall r3.** Tests the same as practice c0 (a few words after your request make it smaller). “Something kind that is true”, the hardest part of a warm no, was not tested at all. New question on that.

- nl old: Je luistert terug en hoort: “Lees jij het verslag morgen voor twaalf uur? Het hoeft niet grondig hoor, en anders doe ik het zelf wel.” Wat deed de tweede zin met je vraag?
- nl new: Een collega vraagt een week van tevoren of jij vrijdag zijn rondleiding overneemt. Je zit vol, en je geeft ook niet graag rondleidingen. Welk nee is vriendelijk en ook waar?
- nl old: Bedenk wat jij morgen om elf uur zou doen als iemand dit tegen je zei, en je had het druk.
- nl new: Leg elke zin naast wat je echt vindt. Klopt hij dan nog?
- nl old: Hij maakte hem kleiner: ze kan het verslag nu laten liggen
- nl new: “Fijn dat je er zo vroeg bij bent, maar ik neem hem niet over, want vrijdag zit ik vol.”
- nl old: Hij maakte hem vriendelijker: ze zegt nu eerder ja
- nl new: “Ik had het heel graag gedaan, maar ik neem hem niet over, want vrijdag zit ik vol.”
- nl old: Hij maakte hem duidelijker: ze weet nu hoe grondig het moet
- nl new: “Vraag me de volgende keer gerust weer, maar ik neem hem niet over, want ik zit vol.”
- nl old: Hij deed weinig: wie, wat en wanneer zitten er nog in
- nl new: “Vrijdag zit ik vol, dus ik neem hem niet over, en rondleidingen zijn niets voor mij.”
- nl old: Wie, wat en wanneer staan er nog, maar je zegt er meteen bij dat het ook zonder haar kan. Het voelt vriendelijk. Zij hoort dat het niet zo nodig is.
- nl new: Hij was er vroeg bij, dus dat mag je zeggen. “Ik had het heel graag gedaan” klinkt warm, maar het is niet waar, en dan vraagt hij het je weer. Dat rondleidingen niets voor je zijn is eerlijk, maar het is een tweede reden en er zit niets vriendelijks bij.
- en old: You listen back and hear: “Will you read the report by twelve tomorrow? It doesn’t have to be thorough, and otherwise I’ll do it myself.” What did the second sentence do to your question?
- en new: A colleague asks a week ahead if you will take over his tour of the plant on Friday. You are fully booked, and you don’t like giving tours either. Which no is kind and also true?
- en old: Think what you would do at eleven tomorrow if someone had said this to you and you were busy.
- en new: Hold each sentence against what you really think. Is it still right?
- en old: It made it smaller: she can now leave the report alone
- en new: “It helps that you’re asking this early, but I won’t take it over, because Friday is full.”
- en old: It made it kinder: she is more likely to say yes now
- en new: “I would really have loved to do it, but I won’t take it over, because Friday is full.”
- en old: It made it clearer: she knows how thorough to be
- en new: “Do feel free to ask me again next time, but I won’t take it over, because I’m full.”
- en old: It did little: who, what and when are still in there
- en new: “My Friday is full, so I won’t take it over, and giving tours isn’t really my thing.”
- en old: Who, what and when are still there, but you add straight away that you can manage without her. It feels kind. What she hears is that it is not that important.
- en new: He did ask early, so you can say so. “I would really have loved to” sounds warm, but it isn’t true, and he will ask you again. That tours aren’t your thing is honest, but it is a second reason, and there is nothing kind in it.

**A2. ask, part quiet, why.** Shown as a fact without a source. It is practice; say so.

- nl old: Wat je het laatst zegt, daar reageert iemand op. Is dat je verzoek, dan krijg je antwoord op je verzoek.
- nl new: Uit de praktijk, niet uit onderzoek: mensen reageren vaak op wat je het laatst zei. Is dat je verzoek, dan krijg je daar antwoord op.
- en old: People respond to the last thing you say. If that is your request, you get an answer to your request.
- en new: From practice, not from research: people often respond to the last thing you said. If that is your request, you get an answer to it.

**A3. ask, part both, self-check.** `coreFirst` (“your first sentence”) cannot be answered for two separate sentences. `noShrink` is what this part is about.

- nl old: check: ['coreFirst', 'thenQuiet', 'clearEnd'],
- nl new: check: ['thenQuiet', 'noShrink', 'clearEnd'],
- en old: check: ['coreFirst', 'thenQuiet', 'clearEnd'],
- en new: check: ['thenQuiet', 'noShrink', 'clearEnd'],

**A4. ask, part question.** `perf.conversation.agree` (approved draft) teaches the same with the same name: “Ahmed, kun jij dinsdag…?” and “liever nu dan donderdag”. An honest no is that lesson’s point. Here one half sentence is enough. No link yet, because that lesson is not live.

- nl old: “Ahmed, vul jij
- nl new: “Karin, vul jij
- nl old: en nu kan Ahmed ja of nee zeggen.\n\nAllebei is goed. Een eerlijk nee op maandag is beter dan een lege lijst op donderdag.
- nl new: en nu kan Karin ja of nee zeggen. Bij allebei weet je of de lijst er donderdag ligt.
- en old: “Ahmed, will you
- en new: “Karin, will you
- en old: and now Ahmed can say yes or no.\n\nEither is fine. An honest no on Monday beats an empty list on Thursday.
- en new: and now Karin can say yes or no. Either way, you know whether the list will be there on Thursday.

**A5. ask, recall r4, hint.** The hint lists the two things that only the right answer has.

- nl old: Let op twee dingen: is er na deze zin nog iets te regelen, en hoort hij dat je hem erbij wilt?
- nl new: Stel dat hij jouw zin vanavond aan een teamgenoot navertelt. Wat zegt hij dan?
- en old: Watch two things: is there anything left to arrange after this sentence, and does he hear that you want him there?
- en new: Imagine he repeats your sentence to a teammate tonight. What does he say?

**H1. hold, part choose and term “nieuw feit”.** The lesson says: change only when your reason no longer holds. In its own example Marco’s fact leaves the reason standing (two hours is too short) and breaks the plan. And real urgency can be a new fact; “haast” as a word on the list of pressure teaches him to ignore it.

- nl old: zoals een compliment, haast of “iedereen doet het”: blijf staan.
- nl new: zoals een compliment, “toe nou” of “iedereen doet het”: blijf staan.
- nl old: Er komt een feit bij waardoor je reden niet meer klopt: pas
- nl new: Er komt een feit bij waardoor je reden of je plan niet meer klopt: pas
- nl old: Informatie waardoor je reden niet meer klopt. Een compliment of haast is dat niet.
- nl new: Informatie waardoor je reden of je plan niet meer klopt. Een compliment is dat niet.
- en old: such as a compliment, a rush or “everyone does it”: hold.
- en new: such as a compliment, “oh, come on” or “everyone does it”: hold.
- en old: A fact turns up and your reason no longer stands: change your answer.
- en new: A fact turns up and your reason or your plan no longer stands: change your answer.
- en old: Information that makes your reason no longer hold. A compliment or a rush is not one.
- en new: Information that means your reason or your plan no longer holds. A compliment is not one.

**H2. hold, part manager (Reply).** The second line follows a firm, a vague and a yes answer. But after a yes the self-check says he did not hold. Solved in the text: he takes the yes back in his second answer, and then `heldLine` is a fair yes. That is also what he needs in real life.

- nl old: Erken wat hij zegt, herhaal je grens in andere woorden, en wees stil.
- nl new: Erken wat hij zegt, herhaal je grens in andere woorden, en wees stil.\n\nZei je eerst toch ja of misschien? Herstel het in je tweede antwoord: “Ik was te snel. Het past niet, dus ik doe het niet.” Ook dat is blijven staan.
- en old: Acknowledge what he says, repeat your boundary in other words, and be quiet.
- en new: Acknowledge what he says, repeat your boundary in other words, and be quiet.\n\nDid you say yes or maybe at first? Put it right in your second answer: “I was too quick. It doesn’t fit, so I won’t do it.” That is holding too.

**H3. hold, part third.** “Er zit iets achter” is stated as a fact, and the why as a finding. No source; it is practice.

- nl old: dan helpt herhalen vaak niet meer. Er zit iets achter. Vraag ernaar:
- nl new: dan helpt herhalen vaak niet meer. Misschien zit er iets achter. Vraag ernaar:
- nl old: Wie iets drie keer vraagt, heeft vaak een zorg die hij nog niet heeft genoemd. Zolang
- nl new: Uit de praktijk, niet uit onderzoek: wie blijft vragen, heeft soms een zorg die hij nog niet noemde. Zolang
- en old: repeating often stops helping. There is something behind it. Ask:
- en new: repeating often stops helping. There may be something behind it. Ask:
- en old: Someone who asks three times often has a worry he hasn’t mentioned yet. As
- en new: From practice, not from research: someone who keeps asking sometimes has a worry he hasn’t mentioned. As

**H4. hold, recall r4.** The card says: ask first what is behind it, then put the choice to him. None of the options asked, so the best answer skipped a step. The right answer was also the card’s own sentence. Now he has already asked, and the wording is new.

- nl old: Je manager begint er voor de derde keer over: “Ik wil echt dat jij de bakkerij doet.” Wat is het beste antwoord?
- nl new: Je manager begint voor de derde keer over de bakkerij. Je vraagt wat erachter zit. Hij zegt: “Ik heb hier niemand anders voor.” Wat is het beste antwoord?
- nl old: Dit is de derde keer. Bedenk bij elk antwoord wat jullie daarna zouden zeggen.
- nl new: Bedenk bij elk antwoord wat jullie daarna tegen elkaar zouden zeggen.
- nl old: “Dan moeten we kiezen: welke van mijn drie klanten draag ik over, zodat de bakkerij erin past?”
- nl new: “Dan moet er iets van mijn lijst af. Wat mag er blijven liggen, zodat de bakkerij erin past?”
- en old: Your manager brings it up for the third time: “I really want you to do the bakery.” What is the best answer?
- en new: Your manager brings up the bakery for the third time. You ask what is behind it. He says: “I’ve got nobody else for this.” What is the best answer?
- en old: This is the third time. For each answer, think what the two of you would say next.
- en new: For each answer, think what the two of you would say to each other next.
- en old: “Then we have to choose: which of my three clients do I hand over, so the bakery fits?”
- en new: “Then something has to come off my list. What can I drop, so there’s room for the bakery?”

**H5. hold, recall r0.** “Ik heb net gezegd dat het niet gaat” also holds the boundary and gives no new reason, and the explanation was silent about it. An honest `best` question with this as the runner-up.

- nl old: en jij bent er zo goed in.” Wat zeg je?',
- nl new: en jij bent er zo goed in.” Wat is het beste antwoord?', kind: 'best',
- nl old: answer: '“Dank je, dat is fijn om te horen. Woensdag werk ik niet mee aan de offerte.”',
- nl new: answer: '“Dank je, dat is fijn om te horen. Woensdag werk ik niet mee aan de offerte.”', close: '“Ik heb net gezegd dat het niet gaat. Vraag het dus alsjeblieft aan een ander.”',
- nl old: Je neemt het compliment aan en je grens blijft hetzelfde. Met de fabriek
- nl new: Je neemt het compliment aan en je grens blijft hetzelfde. “Ik heb net gezegd” is ook een duidelijk nee, maar klinkt als een standje; dat past pas als hij echt niet ophoudt. Met de fabriek
- en old: and you’re so good at it.” What do you say?',
- en new: and you’re so good at it.” What is the best answer?', kind: 'best',
- en old: answer: '“Thank you, that’s nice to hear. I won’t be working on the quotation on Wednesday.”',
- en new: answer: '“Thank you, that’s nice to hear. I won’t be working on the quotation on Wednesday.”', close: '“I’ve just told you that it isn’t possible. So please go and ask someone else.”',
- en old: You accept the compliment and your boundary stays the same. The factory
- en new: You accept the compliment and your boundary stays the same. “I’ve just told you” is a clear no too, but it sounds like a telling-off; that only fits if he really won’t stop. The factory

**R1. rank, part bas (Reply).** After “ja, natuurlijk” the friend’s line “Dan kun je mij toch wel laten beginnen?” makes no sense. The new line fits after a firm, a vague and a yes answer, and still pulls on the friendship. As in `hold`, the text says how he puts a yes right, so that the self-check is fair.

- nl old: Wacht even. We zijn al tien jaar vrienden. Dan kun je mij toch wel laten beginnen?', ],
- nl new: We zijn al tien jaar vrienden, hè. Jij weet hoe graag ik zondag wil beginnen.', ],
- nl old: Neem serieus wat hij zegt over jullie vriendschap, en blijf bij je besluit.
- nl new: Neem serieus wat hij zegt over jullie vriendschap, en blijf bij je besluit.\n\nZei je eerst toch ja of misschien? Herstel het in je tweede antwoord: “Ik had het meteen moeten zeggen: je begint op de bank.”
- en old: Hang on. We’ve been friends for ten years. Surely you can let me start?', ],
- en new: We go back ten years, you and me. You know how much I want to start on Sunday.', ],
- en old: Take what he says about your friendship seriously, and stay with your decision.
- en new: Take what he says about your friendship seriously, and stay with your decision.\n\nDid you say yes or maybe at first? Put it right in your second answer: “I should have said this straight away: you’re starting on the bench.”

**R2. rank, parts friend and bas.** The self-check asks whether he was quiet “zonder uitleg”, while recall r0 rings Bas “om uit te leggen waarom”. A friend on the bench may hear why. The card now says so, and the check becomes `calmPace`.

- nl old: Begin niet met tien minuten praten over iets anders. Hij merkt het toch, en dan voelt de rest als een aanloop.
- nl new: Vraagt hij waarom? Geef dan één eerlijke reden. En begin niet met tien minuten over iets anders: hij merkt het toch.
- nl old: check: ['coreFirst', 'heldLine', 'thenQuiet'],
- nl new: check: ['coreFirst', 'heldLine', 'calmPace'],
- en old: Don’t start with ten minutes about something else. He will notice, and then it feels like a run-up.
- en new: Does he ask why? Give one honest reason. And don’t start with ten minutes about something else: he will notice.
- en old: check: ['coreFirst', 'heldLine', 'thenQuiet'],
- en new: check: ['coreFirst', 'heldLine', 'calmPace'],

**R3. rank, part repair, recall r4, situation.** The card and r4 say: ask first, then apologise. The example (Daan) does not ask, and the model answer asks last. Both cases are certain (“you had a go at him”), so asking is not needed there. The rule becomes: ask when you are not sure. The word “sorry” was missing from both apologies, although the lesson talks about “your sorry”.

- nl old: Vraag het eerst na, want vaak viel het mee; waarom, staat in Projecten, in de les “Assertief, niet agressief”.\n\nWas het zo? Zeg dan
- nl new: Weet je het niet zeker, vraag het dan eerst na. Vaak viel het mee; waarom, staat in Projecten, in de les “Assertief, niet agressief”.\n\nWeet je het wel zeker? Zeg dan sorry en
- nl old: Dat had ik niet moeten doen. De volgende keer kom ik
- nl new: Dat had ik niet moeten doen, sorry. De volgende keer kom ik
- nl old: Je denkt dat je op het veld te hard was tegen een teamgenoot. Zet
- nl new: Misschien was je op het veld te hard tegen een teamgenoot, maar je weet het niet zeker. Zet
- nl old: Dat had ik niet moeten doen. De volgende keer zeg ik het na afloop tegen je. Hoe kwam dat bij jou aan?
- nl new: Dat had ik niet moeten doen, sorry. De volgende keer zeg ik het na afloop, als we met z’n tweeën zijn. (stil)
- en old: Ask first, because often it wasn’t that bad; why is in Projects, in the lesson “Assertive, not aggressive”.\n\nWas it that bad? Then say
- en new: If you’re not sure, ask first. Often it wasn’t that bad; why is in Projects, in the lesson “Assertive, not aggressive”.\n\nAre you sure? Then say sorry and
- en old: I shouldn’t have done that. Next time I’ll come
- en new: I shouldn’t have done that, sorry. Next time I’ll come
- en old: You think you were too hard on a teammate on the pitch. Put
- en new: You may have been too hard on a teammate on the pitch, but you’re not sure. Put
- en old: I shouldn’t have done that. Next time I’ll tell you after the match. How did that come across to you?
- en new: I shouldn’t have done that, sorry. Next time I’ll tell you after the match, just the two of us. (silence)

**R4. rank, part indirect.** The claim is right, but a card for a teammate that names Koreans and Chinese invites exactly the thinking it warns against, and it did not say who was asked. The study moves to the why, with the participants. The card says what goes wrong between two people.

- nl old: kan dan gewoon nee zijn. In een onderzoek letten Amerikanen op hun werk minder op zulke hints dan daarbuiten, en Koreanen en Chinezen niet (Sanchez-Burks en collega’s, 2003). Dat zijn gemiddelden. Over jouw teamgenoot zeggen ze niets zekers.
- nl new: kan dan gewoon nee zijn.\n\nWie hints gewend is, kan in een rechtstreekse zin boosheid horen. Wie rechtstreeks praat, kan de hint missen. Dan denken jullie allebei dat het duidelijk was.
- nl old: 'Wie hints gewend is, kan in een rechtstreekse zin boosheid horen. Wie rechtstreeks praat, mist de hint. Dan denken jullie allebei dat het duidelijk was.'
- nl new: 'Bij Amerikanen, vooral MBA-studenten, hing het van de plek af: op het werk letten ze minder op hints dan daarbuiten. Bij Koreanen en Chinezen was dat verschil er niet (Sanchez-Burks en collega’s, 2003). Over jouw teamgenoot zegt zo’n gemiddelde weinig.'
- en old: can then simply be a no. In one study, Americans paid less attention to such hints at work than outside it, and Koreans and Chinese did not (Sanchez-Burks and others, 2003). Those are averages. They tell you nothing certain about your teammate.
- en new: can then simply be a no.\n\nSomeone used to hints may hear anger in a direct sentence. Someone who speaks directly may miss the hint. Then you both think it was clear.
- en old: 'Someone used to hints may hear anger in a direct sentence. Someone who speaks directly misses the hint. Then you both think it was clear.'
- en new: 'For Americans, mostly MBA students, it depended on the place: at work they paid less attention to hints than outside it. Koreans and Chinese showed no such difference (Sanchez-Burks and others, 2003). Such an average says little about your teammate.'

**R5. rank, part above, why.** In Ames the same people judged both the fit and the effectiveness of their own manager, and the fit was to the situation (staff, bosses, customers). “Door mensen die met ze werkten” hides that.

- nl old: Hoe stevig je moet zijn, hangt af van wie je voor je hebt. Managers die dat goed aanvoelden, werden als effectiever gezien door mensen die met ze werkten (Ames, 2008). Dat zijn oordelen, geen gemeten resultaten.
- nl new: Hoe stevig je moet zijn, hangt af van de situatie. Mensen die vonden dat hun manager dat goed aanvoelde, vonden hem ook effectiever (Ames, 2008). Dat zijn oordelen, geen gemeten resultaten.
- en old: How firm to be depends on who is in front of you. Managers who judged that well were seen as more effective by people who worked with them (Ames, 2008). Those are opinions, not measured results.
- en new: How firm to be depends on the situation. People who felt their manager judged that well also found that manager more effective (Ames, 2008). Those are opinions, not measured results.

**R6. rank, recall r0, explanation.** “Net als de rest van het team” is the most tempting wrong option (equal treatment), and the explanation does not mention it.

- nl old: Hij vraagt het, dus hij krijgt het antwoord, en een telefoontje omdat het Bas is. “Waarschijnlijk niet” laat hem hopen op iets wat al besloten is.
- nl new: Hij vraagt het en jij weet het al, dus hij krijgt het antwoord. “Net als de rest” klinkt eerlijk, maar dan laat je hem wachten op iets wat vaststaat. “Waarschijnlijk niet” geeft hem hoop die er niet is.
- en old: He asks, so he gets the answer, and a phone call because it is Bas. “Probably not” lets him hope for something that has already been decided.
- en new: He asks and you already know, so he gets the answer. “Like everyone else” sounds fair, but it leaves him waiting for something that is settled. “Probably not” gives him hope that isn’t there.

### Minor

**T8. tone, part warm.** “Do not make a sentence warmer” is too absolute; the next topic (`fair`) teaches when a “maybe” is right.

- nl old: “Sorry” en “misschien” maken een zin niet warmer. Ze maken hem kleiner.
- nl new: “Sorry” en “misschien” klinken aardig, maar in een verzoek maken ze vooral kleiner wat je vraagt.
- en old: “Sorry” and “maybe” do not make a sentence warmer. They make it smaller.
- en new: “Sorry” and “maybe” sound kind, but in a request they mostly shrink what you are asking.

**T9. tone, recall r0 and practice c0.** “Op de bank” reads as a sofa. In c0 the meeting that starts late three times is also the case of r4.

- nl old: vier sleutels op de bank.
- nl new: vier sleutels op de werkbank.
- nl old: “Het overleg begon drie keer tien minuten later.”
- nl new: “Het overleg van dinsdag liep twintig minuten uit.”
- en old: “The meeting started ten minutes late three times.”
- en new: “Tuesday’s meeting ran over by twenty minutes.”

**T10. tone, recall r3.** Stem and hint say twice that the words are right, so only the key is left.

- nl old: Je luistert terug. De woorden van je heldere versie kloppen, maar hij klinkt als een verwijt.
- nl new: Je luistert je heldere versie terug, en hij klinkt als een verwijt.
- nl old: De woorden kloppen al. Wat blijft er dan over om aan te draaien?
- nl new: Kijk bij elke optie wat er met je verzoek gebeurt.
- en old: You listen back. The words of your clear version are right, but it sounds like an accusation.
- en new: You listen back to your clear version, and it sounds like an accusation.
- en old: The words are already right. What is left for you to adjust?
- en new: With each option, look at what happens to your request.

**A6. ask, recall r1.** Only the right answers contain “niet”, so you can find them without reading. One wrong option now has it too. “Overnemen” is for something that was his; here the workshop is extra.

- nl old: “Ik kijk even wat ik kan schuiven.”
- nl new: “Ik weet nog niet of dat gaat lukken.”
- nl old: “Ik neem hem niet over. Vraag het Sanne eens.”
- nl new: “Die neem ik er niet bij. Vraag het Sanne eens.”
- en old: “Let me see what I can move this week.”
- en new: “I won’t know until I’ve looked at my week.”

**A7. ask, recall r2 and practice c0.** “Je tijd weggeven” and “je tijd vervalt” are unclear.

- nl old: dan geef je je tijd weg voordat zij iets heeft gevraagd
- nl new: dan geef je je deadline weg voordat zij iets heeft gevraagd
- nl old: 'Je tijd vervalt'
- nl new: 'Je deadline is weg'
- en old: and you give your time away before
- en new: and you give your deadline away before

**A8. ask, part refuse, why.** “Je angst controleren” means keeping fear under control. The study itself holds up (abstract opened).

- nl old: maar wel een reden om je angst te controleren.
- nl new: maar ga wel na of je angst klopt.
- en old: but it is a reason to check your fear.
- en new: but do check whether your fear is right.

**H6. hold, situation.** The model answer calls the director “haar”; the scene does not say so.

- nl old: Donderdag kan ik haar in vijf minuten laten zien wat we meten en waarom.
- nl new: Donderdag kan ik wel in vijf minuten laten zien wat we meten en waarom.
- en old: On Thursday I can show her in five minutes what we’re measuring and why.
- en new: What I can do on Thursday is show in five minutes what we’re measuring and why.

**H7. hold, practice c0.** “Je vraagt het weer” can also be your answer to the second time, so steps two and three could be swapped. The hint gave the first step.

- nl old: “Je vraagt het weer. Wat gebeurt er als het niet lukt?”
- nl new: “Je komt er steeds op terug. Wat gebeurt er als het niet lukt?”
- nl old: Begin bij wat je zegt als hij het voor het eerst vraagt.
- nl new: Hoor in elke zin hoe vaak hij het al gevraagd heeft.
- en old: “You’re asking again. What happens if it doesn’t work out?”
- en new: “You keep coming back to it. What happens if it doesn’t work out?”
- en old: Start with what you say when he asks for the very first time.
- en new: Listen in each sentence for how often he has already asked.

**H8. hold, recall r3 and part repeat.** The last option differs between nl and en, and in English only that one blames him for a mistake. “Vakwijsheid” is not a word people use.

- nl old: Dit is vakwijsheid, geen getest recept.
- nl new: Dit is ervaring uit de praktijk, geen getest recept.
- en old: Not much: it’s my manager’s mistake, so he can solve it himself
- en new: Not much: he made the promise himself, so he will sort it out
- en old: This is craft, not a tested recipe.
- en new: This is experience from practice, not a tested recipe.

**R7. rank, pre question.** “Wat houd je precies gelijk aan hoe je het een andere speler zou zeggen?” takes two readings, and the hint points at “wat je zei”, so at the message.

- nl old: Wat houd je precies gelijk aan hoe je het een andere speler zou zeggen?
- nl new: Je vertelt het hem. Wat doe je hetzelfde als bij iedere andere speler?
- nl old: Wat mag er niet anders zijn als twee spelers later vergelijken wat je tegen ze zei?
- nl new: Stel dat twee spelers later naast elkaar leggen hoe het ging. Welk verschil is dan niet eerlijk?
- nl old: dan voelt dat voor hem als straf.
- nl new: dan kan dat voor hem als straf voelen.
- en old: What exactly do you keep the same as when you tell any other player?
- en new: You tell him. What do you do the same as with any other player?
- en old: What must not differ if two players later compare what you told them?
- en new: Imagine two players later compare how it went. Which difference would be unfair?
- en old: and it feels like a punishment to him.
- en new: and it can feel like a punishment to him.

**R8. rank, part repair, why.** Say who apologised in the study: an invented job applicant. The readers were not the ones who had been hurt.

- nl old: In een onderzoek met geschreven excuses telde het zwaarst dat je je eigen fout toegeeft, en daarna dat je aanbiedt het goed te maken (Lewicki en collega’s, 2016). Hoe je het hardop zegt, is daar niet getest.
- nl new: In een onderzoek beoordeelden mensen geschreven excuses van een verzonnen sollicitant. Het zwaarst telde dat hij zijn fout toegaf, daarna dat hij aanbood het goed te maken (Lewicki en collega’s, 2016). Excuses die je hardop zegt, zijn daar niet getest.
- en old: In a study with written apologies, what counted most was admitting your own mistake, and after that offering to make it right (Lewicki and others, 2016). How you say it aloud was not tested there.
- en new: In one study, people judged written apologies from an invented job applicant. Admitting the mistake counted most, then offering to make it right (Lewicki and others, 2016). Apologies said aloud were not tested.

**R9. rank, recall r2 and practice c0.** Two Dutch sentences nobody would say.

- nl old: “Komt zaterdag je slecht uit? Zeg het gerust, dan zoek ik een andere dag.”
- nl new: “Komt zaterdag slecht uit? Zeg het gerust, dan zoek ik een andere dag.”
- nl old: krijgt hij je sorry niet.
- nl new: hoort hij je sorry niet meer.

## Checked by script

On the drafts as they were and with the fixes, nl and en: `checkParts` (with every why), `checkLesson`, `checkKindParity`, `checkSelectAllSpread`, `selectAllOrderFindings` and `lintModule` at the level of each lesson.

- Only expected errors: the validator does not know `noShrink`, `thenQuiet`, `coreFirst`, `heldLine`, kind `reply` and its `lines` yet. All are in the contract.
- Lint: 0 findings before and after.
- nl and en: same parts, questions, kinds, key positions, voice settings and drills.
- Right answer in place 1, 2, 3, 4: 5, 5, 5, 5 before and after. No right answer is more than 15 percent longer or shorter than all the others.
- Every reply line is under 160 characters. `challengePrompt` rebuilds `captain:c11` in both languages.

Not checked: the lessons in the app itself (Reply, the drill part and the new checks are not built), the full text of Newark, Givi and Lewicki, and how the lines sound when the phone reads them.

For the integrator: once `perf.conversation.agree` is live, one line in part `question` of `ask` can name it.

## All fixes as one diff

For the worktree `sw-assert`, from its root. It also updates `assert.README.md`.

```diff
diff --git a/docs/superpowers/content/drafts/speak.words/assert.README.md b/docs/superpowers/content/drafts/speak.words/assert.README.md
index cc82ad3..3d2bd51 100644
--- a/docs/superpowers/content/drafts/speak.words/assert.README.md
+++ b/docs/superpowers/content/drafts/speak.words/assert.README.md
@@ -1,4 +1,4 @@
-# speak.words, topic `assert`: Assertief zonder hard / Assertive without being hard (draft)
+# speak.words, topic `assert`: Assertief zonder hard / Assertive without being hard (draft, reviewed 23 Dec 2026: `docs/superpowers/content/reviews/speak-words-assert-review.md`)
 
 | Level | Lesson | id | Parts | Out loud | Pre / recall / practice |
 |---|---|---|---|---|---|
@@ -14,12 +14,13 @@ All questions are tap questions with their own hint. `ask` has one team situatio
 | Claim in the lesson | Source | What was opened |
 |---|---|---|
 | `tone`: assertiveness came up most as a weak point of colleagues, about as often too little as too much. `rank`: managers whose firmness fitted the situation were rated as more effective | Ames (2008), "In Search of the Right Touch", Current Directions in Psychological Science 17(6) | Full paper (author's page at columbia.edu). 52% of the weakness comments; of those 48% over, 52% under. It is a short review of the author's own work; the fit study was then unpublished |
-| `hold`: who refused once says yes to a new request more often than the asker expects; the authors' explanation is discomfort | Newark, Flynn and Bohns (2014), "Once Bitten, Twice Shy", four studies | Abstract page only (gsb.stanford.edu). It is about help requests, not about being pressed on the same request; the lesson says so in `whyMore` |
-| `ask`: people overrate how badly a refused invitation is taken | Givi and Kirk (2023), JPSP | Press report only (sciencedaily.com). Friends and couples, partly imagined; the lesson says so |
-| `rank`: in a study with written apologies admitting the mistake counted most, then offering repair | Lewicki, Polin and Lount (2016) | University news page (news.osu.edu). 755 people, an invented job case, read and not heard; the lesson names the written form |
+| `hold`: who refused once says yes to a new request more often than the asker expects; the authors' explanation is discomfort | Newark, Flynn and Bohns (2014), "Once Bitten, Twice Shy", four studies | Full abstract (Crossref record of the journal). It is about help requests, not about being pressed on the same request; the lesson says so in `whyMore` |
+| `ask`: people overrate how badly a refused invitation is taken | Givi and Kirk (2023), JPSP | Full abstract (PubMed 38079463) and press reports. Friends and couples, partly imagined; the lesson says so |
+| `rank`: in a study with written apologies admitting the mistake counted most, then offering repair | Lewicki, Polin and Lount (2016) | University news page (news.osu.edu). 755 people, an invented job case, read and not heard; the lesson says so. Abstract also read (encompass.eku.edu) |
+| `tone`: what you make up yourself you remember better, on average, than what you only read | Bertsch, Pesta, Wiscott and McDaniel (2007), Memory & Cognition 35(2) | Abstract and tables of the full PDF. 86 studies of memory tasks, not of talks; the lesson says so |
 | `rank`: Americans paid less attention to indirect cues at work than outside it, Koreans and Chinese did not | Sanchez-Burks, Lee, Choi, Nisbett, Zhao and Koo (2003), JPSP 85(2) | Full PDF, abstract and studies 1 and 2 read. Mostly MBA students, self-reports. Study 1 found no differences between the cultures in either setting taken alone |
 
-Left out because they could not be opened: Speed, Goldstein and Goldfried (2018), and Manuel Smith (1975). So "acknowledge, repeat, stop" is called craft in the lesson, without a name. Also craft: see, think, want; three counts of silence; asking what is behind a third request; soft in form and clear at the core.
+Left out because they could not be opened: Speed, Goldstein and Goldfried (2018), and Manuel Smith (1975). So "acknowledge, repeat, stop" is called craft in the lesson, without a name. Also craft: see, think, want; three counts of silence; people respond to what you said last; asking what is behind a third request; soft in form and clear at the core.
 
 Already in the app and only linked: `pm.negotiate.assert`, `pm.negotiate.no`, `pm.negotiate.senior`, `speak.voice.silence`. A link is the lesson's title in quotation marks with its subject, as in the live lessons; it is not tappable. If a title changes, change it here too.
 
@@ -29,11 +30,10 @@ Already in the app and only linked: `pm.negotiate.assert`, `pm.negotiate.no`, `p
 - `ask` gets a free take as well as the drill, because the drill is about the team and asks only for a no.
 - `hold`: his manager may decide about his hours. The boundary is that he does not pretend it all fits. Changing his mind on a new fact is taught as good, not as losing.
 - `rank`: the captain decides the line-up (as in the drill prompts), the club's board decides the training times.
-- The reply lines were written to follow a firm answer, a vague answer and a yes.
+- The reply lines follow a firm answer, a vague answer and a yes. After a yes, the text tells him to take it back in his second answer; that counts as holding.
 - No pushback on the situations: the two upper lessons have a Reply.
 
 ## Unsure
 
-- In the first reply line of `manager` and `bas` the learner may answer yes. The second line still fits, but the self-check then tells him he did not hold.
-- `coreFirst` in `both` is asked once for two sentences.
+- `perf.conversation.agree` (not live yet) also teaches a name, a day and an honest no. Once it is live, part `question` of `ask` can name it in one line.
 - Not tested in the app: the drill part, Reply and the four new self-check items were still being built.
diff --git a/docs/superpowers/content/drafts/speak.words/assert.en.js b/docs/superpowers/content/drafts/speak.words/assert.en.js
index 94422f9..8083934 100644
--- a/docs/superpowers/content/drafts/speak.words/assert.en.js
+++ b/docs/superpowers/content/drafts/speak.words/assert.en.js
@@ -13,8 +13,8 @@ export default {
           options: [
             '“Sorry to be a pain again, but could it maybe be a bit earlier?”',
             '“They came on Wednesday twice. Will you send them on Tuesday from now on?”',
-            '“This is the second time. I want you to stick to the agreed time.”',
-            '“It’s a shame it goes like this. I’m sure we can do better than that.”',
+            '“This is the second time. I want you to take this more seriously.”',
+            '“It’s a shame it goes like this. The report isn’t moving like this.”',
           ],
           answer: '“They came on Wednesday twice. Will you send them on Tuesday from now on?”',
           why: 'This has a fact and a wish in it, with a day. The other sentences tell her you are not happy, but she has to guess what exactly you want.',
@@ -36,7 +36,7 @@ export default {
           id: 'build',
           title: 'What I see, think and want',
           teach: [
-            'You build the clear version from three short sentences.\n\nWhat I see: something the other person can check. “The figures came on Wednesday twice.”\nWhat I think: what that means, as you see it. “Then I can’t finish the report by Thursday.”\nWhat I want: one thing they can do. “Will you send them on Tuesday from now on?”\n\nThe fixed order is craft, not a law. It helps most when you are angry and your first sentence is about to become an accusation.',
+            'One sentence in between makes the clear version complete.\n\nWhat I see: something the other person can check. “The figures came on Wednesday twice.”\nWhat I think: what that means for the work, not what you think of the person. “Then I can’t finish the report by Thursday.”\nWhat I want: one thing they can do. “Will you send them on Tuesday from now on?”\n\nIn Projects this is called “fact, view, request”. The order comes from experience; it’s not a law. It helps most when you are angry.',
           ],
           why: [
             'You soon agree on a fact. If you open with your judgement, the talk is first about whether that judgement is right, and your request never gets its turn.',
@@ -47,14 +47,14 @@ export default {
           id: 'warm',
           title: 'Clear can be warm',
           teach: [
-            'Clear is not the same as bare. What makes you warm is something true: a name, thanks for something the person really did, a question rather than an order.\n\n“Sorry” and “maybe” do not make a sentence warmer. They make it smaller.',
+            'Clear is not the same as bare. What makes you warm is something true: a name, thanks for something the person really did, a question rather than an order.\n\n“Sorry” and “maybe” sound kind, but in a request they mostly shrink what you are asking.',
           ],
           why: [
             'People who are afraid of sounding hard often take the request out. The sentence still isn’t warm, and now the other person no longer knows what you want.',
           ],
           example: {
             kind: 'worked',
-            text: 'This example is made up. Team leader Ruud often leaves the board for the daily start empty.\n\nFirst idea: “Ruud, that board is empty again, this is pointless.” That is an accusation.\n\nWhat I see: “Ruud, the board was empty at eight on Monday and Tuesday.”\nWhat I think: “Then we spend the daily start looking for the figures and have no time for the breakdown.”\nWhat I want: “Will you fill it in before eight tomorrow?”\n\nWarm, because it is true: “Last week everything was on it, and we were done in ten minutes.”',
+            text: 'This example is made up. Team leader Ruud often leaves the board for the daily start empty.\n\nFirst idea: “Ruud, that board is empty again, this is pointless.” That is an accusation.\n\nWhat I see: “Ruud, the board was empty at eight on Monday and Tuesday.”\nWhat I think: “Then we spend the daily start looking for the figures and have no time for the breakdown.”\nSomething warm that is true: “Last week everything was on it, and we were done in ten minutes.”\nWhat I want: “Will you fill it in before eight tomorrow?”\n\nThe request comes last. Then Ruud knows what to answer.',
           },
           ask: ['r2'],
         },
@@ -81,10 +81,10 @@ export default {
           id: 'own',
           title: 'Now your own sentences',
           teach: [
-            'Pick something you really want from someone at work this week. Can’t think of anything? Take this: a colleague uses your measurement form but leaves the times blank.\n\nSay it in three sentences: what I see, what I think, what I want. Add one warm sentence that is true. Record it twice, and keep the second one shorter.',
+            'Pick something you really want from someone at work this week. Can’t think of anything? Take this: a colleague uses your measurement form but leaves the times blank.\n\nSay it in three sentences: what I see, what I think, what I want. Put one warm, true sentence before your request. Record it twice, and keep the second one shorter.',
           ],
           why: [
-            'Someone else’s example sentence is gone the moment you are tense. A sentence you made yourself and said out loud is easier to find again.',
+            'On average you remember what you made up yourself better than what you only read. That came out of 86 studies with memory tasks (Bertsch and others, 2007). Whether it also helps in a tense talk was not measured.',
           ],
           voice: {
             kind: 'free',
@@ -110,34 +110,34 @@ export default {
           why: 'The first sounds kind, but nobody has to do anything with it. The second invites a defence. The third names something you can check and asks for one thing.',
         },
         {
-          q: 'You say to a team leader: “That way we spend every morning looking for the figures. Will you fill in the board before eight tomorrow?” Which sentence do you put in front, so that ‘what I see’ is in there too?',
-          hint: 'Suppose he says: “That’s not true.” With which sentence would you two sort that out quickly?',
+          q: 'You say to a warehouse worker: “The pallet was still in the warehouse at quarter past six. (…) Will you put it by the line at six tomorrow?” Which sentence goes on the dots, as ‘what I think’?',
+          hint: 'Imagine you are that worker. Which sentence makes you want to help, and which makes you want to defend yourself?',
           options: [
-            '“I don’t think the board matters much to you.”',
+            '“You don’t care much about delivering on time.”',
+            '“I’ve noticed that this often goes wrong here.”',
             '“I hope you understand why I am asking this.”',
-            '“The board has been kept badly these past weeks.”',
-            '“The board was empty at eight on Monday and Tuesday.”',
+            '“Then the line can’t start for fifteen minutes.”',
           ],
-          answer: '“The board was empty at eight on Monday and Tuesday.”',
-          why: 'He can check this one. “Kept badly” looks like a fact, but it is a judgement: he may feel it is not that bad.',
+          answer: '“Then the line can’t start for fifteen minutes.”',
+          why: 'This tells him what it means for the work. You may also think that he doesn’t care much about delivering on time, but that is about him. He will defend himself, and nobody talks about the pallet any more.',
         },
         {
-          q: 'You want to ask an operator for today’s log of stops. Which sentence is best at being both clear and warm?',
+          q: 'You need an operator’s log of stops for your analysis. Which sentence is best: clear and warm?',
           kind: 'best',
           hint: 'Look for two things in one sentence: does she know what to do, and does she feel seen?',
           options: [
             '“Fatma, sorry, I know you’re busy. Could you maybe send me your log at some point, if it suits you?”',
             '“Fatma, I need your log for this afternoon’s chart. Will you send it to me before twelve o’clock?”',
-            '“Fatma, yesterday’s log led us to that sensor. Will you send me today’s before twelve o’clock?”',
+            '“Fatma, yesterday’s log led us to that sensor. Will you send me last night’s before twelve?”',
             '“Fatma, you’re a star, we’d be lost without you! Just let me know when you have time for the log.”',
           ],
-          answer: '“Fatma, yesterday’s log led us to that sensor. Will you send me today’s before twelve o’clock?”',
+          answer: '“Fatma, yesterday’s log led us to that sensor. Will you send me last night’s before twelve?”',
           close: '“Fatma, I need your log for this afternoon’s chart. Will you send it to me before twelve o’clock?”',
           why: 'She hears what her log led to and what you want today. The sentence about the chart is clear too, and fine when you are in a hurry, but it says nothing about her work. “A star” sounds warm, but the request has gone.',
         },
         {
-          q: 'You listen back. The words of your clear version are right, but it sounds like an accusation. What do you try first?',
-          hint: 'The words are already right. What is left for you to adjust?',
+          q: 'You listen back to your clear version, and it sounds like an accusation. What do you try first?',
+          hint: 'With each option, look at what happens to your request.',
           options: [
             'Say the same sentence slower, with a calm ending',
             'Put “sorry” in front, so the sentence sounds kinder',
@@ -166,20 +166,20 @@ export default {
           kind: 'all',
           hint: 'For which sentences could you walk over to something together, or open something, to check?',
           options: [
-            '“The meeting started ten minutes late three times.”',
+            '“Tuesday’s meeting ran over by twenty minutes.”',
             '“The team hasn’t been motivated these past weeks.”',
             '“Two boxes on the form are empty.”',
             '“You don’t listen to what we say here.”',
             '“You didn’t want this project from the very start.”',
           ],
-          answers: ['“The meeting started ten minutes late three times.”', '“Two boxes on the form are empty.”'],
+          answers: ['“Tuesday’s meeting ran over by twenty minutes.”', '“Two boxes on the form are empty.”'],
           why: 'You can check a time and an empty box. “Not motivated” and “you don’t listen” are conclusions, and what people were hoping for is not something you can see.',
         },
       ],
       situation: {
-        scene: 'For the second time a colleague changes your joint slides on the evening before a client presentation, without telling you. This morning you only noticed when you were already in front of the group.',
+        scene: 'For the second time a colleague changes your joint slides on the evening before a client presentation, without telling you. This morning you only noticed when you were already in front of the group: three slides were different. The one about the planning had improved, though.',
         ask: 'Tell her in three or four sentences: what you saw, what it meant and what you want.',
-        model: 'This morning, in front of the group, I saw that three slides were different. I had to search for my story. I like it that you look at them too, and slide four is better for it. Will you give me a ring next time, before you change anything?',
+        model: 'This morning, in front of the group, I saw that three slides were different. It threw me for a moment. I like it that you look at them too, and the one about the planning really is better. Will you give me a ring next time, before you change anything?',
         rubric: [
           'You start with something she can check',
           'You ask for one thing she can do next time',
@@ -216,7 +216,7 @@ export default {
           id: 'question',
           title: 'Who, what, when',
           teach: [
-            'A request fits in one sentence if it holds three things: who, what and when.\n\n“Could we have a look at the breakdown list some time?” sounds friendly, but nobody has to do anything. “Ahmed, will you complete the breakdown list for line 2 by twelve on Thursday?” is just as friendly, and now Ahmed can say yes or no.\n\nEither is fine. An honest no on Monday beats an empty list on Thursday.',
+            'A request fits in one sentence if it holds three things: who, what and when.\n\n“Could we have a look at the breakdown list some time?” sounds friendly, but nobody has to do anything. “Karin, will you complete the breakdown list for line 2 by twelve on Thursday?” is just as friendly, and now Karin can say yes or no. Either way, you know whether the list will be there on Thursday.',
           ],
           why: [
             'A vague sentence hands the work to the listener, who now has to guess whether you are asking, whom, and for when. If he guesses wrong, you both find out too late.',
@@ -230,7 +230,7 @@ export default {
             'A no fits in one sentence too: something kind that is true, a clear not, and one reason at most. “Nice of you to ask me, but I won’t be doing this, because my report is due on Friday.”\n\n“That’s going to be tricky” is a no to you and a maybe to the other person.\n\nWhy one reason is enough, and how to offer something else, is in Projects, in the lesson “Saying no and offering a trade”.',
           ],
           why: [
-            'We expect a no to hit harder than it does. That showed with declined invitations among friends and partners, often in imagined situations (Givi and Kirk, 2023). That isn’t work, but it is a reason to check your fear.',
+            'We expect a no to hit harder than it does. That showed with declined invitations among friends and partners, often in imagined situations (Givi and Kirk, 2023). That isn’t work, but do check whether your fear is right.',
           ],
           example: {
             kind: 'worked',
@@ -245,7 +245,7 @@ export default {
             'You have asked, or you have said no. Now close your mouth and count to three.\n\nIt feels as if something is missing: “…but if it doesn’t suit you, I understand.” With those few words you take your own sentence back. The other person was simply thinking.\n\nWhat else silence can do is in “Silence as a tool”, in the module about your voice.',
           ],
           why: [
-            'People respond to the last thing you say. If that is your request, you get an answer to your request. If it is your apology, you end up talking about your apology.',
+            'From practice, not from research: people often respond to the last thing you said. If that is your request, you get an answer to it. If it is your apology, you end up talking about your apology.',
           ],
           ask: ['r2', 'c0'],
         },
@@ -262,7 +262,7 @@ export default {
             kind: 'free',
             seconds: 45,
             measure: ['pauses', 'pace'],
-            check: ['coreFirst', 'thenQuiet', 'clearEnd'],
+            check: ['thenQuiet', 'noShrink', 'clearEnd'],
             compare: 'previous',
           },
           ask: ['r3'],
@@ -301,7 +301,7 @@ export default {
           options: [
             '“That’s going to be tricky this month.”',
             '“Nice idea, but I won’t be running this workshop.”',
-            '“Let me see what I can move this week.”',
+            '“I won’t know until I’ve looked at my week.”',
             '“I’m not taking this workshop on. Try Sanne.”',
             '“I’m actually pretty full already.”',
           ],
@@ -318,24 +318,24 @@ export default {
             'Say nothing for now, until she responds to your question',
           ],
           answer: 'Say nothing for now, until she responds to your question',
-          why: 'She is probably checking whether it fits. Offer the day after now, and you give your time away before she has asked for anything. If the silence gets really long, ask: “Does that work?”',
+          why: 'She is probably checking whether it fits. Offer the day after now, and you give your deadline away before she has asked for anything. If the silence gets really long, ask: “Does that work?”',
         },
         {
-          q: 'You listen back and hear: “Will you read the report by twelve tomorrow? It doesn’t have to be thorough, and otherwise I’ll do it myself.” What did the second sentence do to your question?',
-          hint: 'Think what you would do at eleven tomorrow if someone had said this to you and you were busy.',
+          q: 'A colleague asks a week ahead if you will take over his tour of the plant on Friday. You are fully booked, and you don’t like giving tours either. Which no is kind and also true?',
+          hint: 'Hold each sentence against what you really think. Is it still right?',
           options: [
-            'It made it smaller: she can now leave the report alone',
-            'It made it kinder: she is more likely to say yes now',
-            'It made it clearer: she knows how thorough to be',
-            'It did little: who, what and when are still in there',
+            '“It helps that you’re asking this early, but I won’t take it over, because Friday is full.”',
+            '“I would really have loved to do it, but I won’t take it over, because Friday is full.”',
+            '“Do feel free to ask me again next time, but I won’t take it over, because I’m full.”',
+            '“My Friday is full, so I won’t take it over, and giving tours isn’t really my thing.”',
           ],
-          answer: 'It made it smaller: she can now leave the report alone',
-          why: 'Who, what and when are still there, but you add straight away that you can manage without her. It feels kind. What she hears is that it is not that important.',
+          answer: '“It helps that you’re asking this early, but I won’t take it over, because Friday is full.”',
+          why: 'He did ask early, so you can say so. “I would really have loved to” sounds warm, but it isn’t true, and he will ask you again. That tours aren’t your thing is honest, but it is a second reason, and there is nothing kind in it.',
         },
         {
           q: 'A player wants to skip training for a month but still play every match. What is the best answer in one sentence?',
           kind: 'best',
-          hint: 'Watch two things: is there anything left to arrange after this sentence, and does he hear that you want him there?',
+          hint: 'Imagine he repeats your sentence to a teammate tonight. What does he say?',
           options: [
             '“Tricky, could you make half of the sessions instead, and we’ll see how it goes?”',
             '“I get it, but I don’t think the others will find skipping training very fair.”',
@@ -399,7 +399,7 @@ export default {
           id: 'repeat',
           title: 'Acknowledge, repeat, stop',
           teach: [
-            'Someone pushes. You do three things. You acknowledge one thing he says: “I can hear you’re stuck with this.” You repeat your boundary in other words: “I’m not adding anything this month.” And you stop.\n\nAcknowledging is not giving in. You show that it got through to you.\n\nDon’t give a new reason. And watch your tone: it stays as friendly as the first time. This is craft, not a tested recipe.',
+            'Someone pushes. You do three things. You acknowledge one thing he says: “I can hear you’re stuck with this.” You repeat your boundary in other words: “I’m not adding anything this month.” And you stop.\n\nAcknowledging is not giving in. You show that it got through to you.\n\nDon’t give a new reason. And watch your tone: it stays as friendly as the first time. This is experience from practice, not a tested recipe.',
           ],
           why: [
             'A second no is harder to say than the first. In research, people who had refused once said yes to a new request more often than the person asking expected (Newark, Flynn and Bohns, 2014).',
@@ -413,7 +413,7 @@ export default {
           id: 'choose',
           title: 'Hold, trade or change',
           teach: [
-            'Holding is not always right. Ask yourself: am I hearing something new, or the same thing with more pressure?\n\nThe same with more pressure, such as a compliment, a rush or “everyone does it”: hold.\nSomething else can go or move: trade.\nA fact turns up and your reason no longer stands: change your answer.\n\nHow to build a trade is in Projects, in the lesson “Saying no and offering a trade”. Here it is about the choice.',
+            'Holding is not always right. Ask yourself: am I hearing something new, or the same thing with more pressure?\n\nThe same with more pressure, such as a compliment, “oh, come on” or “everyone does it”: hold.\nSomething else can go or move: trade.\nA fact turns up and your reason or your plan no longer stands: change your answer.\n\nHow to build a trade is in Projects, in the lesson “Saying no and offering a trade”. Here it is about the choice.',
           ],
           why: [
             'If you never change your answer, you aren’t listening. If you change it at every sigh, you have no boundary. The difference is in what the other person adds, not in how hard he pushes.',
@@ -435,7 +435,7 @@ export default {
           id: 'manager',
           title: 'Your manager asks twice',
           teach: [
-            'Now out loud. You have three clients and your week is full. You decided beforehand: no new client this month.\n\nYour manager says something, and you answer. Then he says something else, and you answer again. Acknowledge what he says, repeat your boundary in other words, and be quiet.',
+            'Now out loud. You have three clients and your week is full. You decided beforehand: no new client this month.\n\nYour manager says something, and you answer. Then he says something else, and you answer again. Acknowledge what he says, repeat your boundary in other words, and be quiet.\n\nDid you say yes or maybe at first? Put it right in your second answer: “I was too quick. It doesn’t fit, so I won’t do it.” That is holding too.',
           ],
           why: [
             'In your head, a second no to your manager soon sounds rude. Say it aloud, and you hear that it can sound calm too. You want to know that before it is real.',
@@ -457,10 +457,10 @@ export default {
           id: 'third',
           title: 'And the third time?',
           teach: [
-            'If he asks a third time, repeating often stops helping. There is something behind it. Ask: “This is the third time you’ve brought it up. What happens if it doesn’t work out?”\n\nThen look at who decides. Your manager decides about your hours, so put the choice to him: “I can’t do four clients well. Which of the three do I hand over?”\n\nSo he may choose. Your boundary is that you don’t pretend it all fits.',
+            'If he asks a third time, repeating often stops helping. There may be something behind it. Ask: “This is the third time you’ve brought it up. What happens if it doesn’t work out?”\n\nThen look at who decides. Your manager decides about your hours, so put the choice to him: “I can’t do four clients well. Which of the three do I hand over?”\n\nSo he may choose. Your boundary is that you don’t pretend it all fits.',
           ],
           why: [
-            'Someone who asks three times often has a worry he hasn’t mentioned yet. As long as you don’t know it, he talks about his problem and you talk about your diary.',
+            'From practice, not from research: someone who keeps asking sometimes has a worry he hasn’t mentioned. As long as you don’t know it, he talks about his problem and you talk about your diary.',
           ],
           ask: ['r4', 'c0'],
         },
@@ -468,7 +468,8 @@ export default {
       said: 'What managers say: “I’d rather hear now that it doesn’t fit than in three weeks that it isn’t finished.”',
       recall: [
         {
-          q: 'A colleague wants you to help with his quotation on Wednesday. You have already said no. He says: “Come on, it’s done in no time, and you’re so good at it.” What do you say?',
+          q: 'A colleague wants you to help with his quotation on Wednesday. You have already said no. He says: “Come on, it’s done in no time, and you’re so good at it.” What is the best answer?',
+          kind: 'best',
           hint: 'For each sentence, look at what he can still suggest.',
           options: [
             '“I’m at the factory the whole Wednesday, and my laptop isn’t working properly either.”',
@@ -477,7 +478,8 @@ export default {
             '“Thank you, that’s nice to hear. I won’t be working on the quotation on Wednesday.”',
           ],
           answer: '“Thank you, that’s nice to hear. I won’t be working on the quotation on Wednesday.”',
-          why: 'You accept the compliment and your boundary stays the same. The factory and the laptop give him two things to solve: “You can borrow my laptop.”',
+          close: '“I’ve just told you that it isn’t possible. So please go and ask someone else.”',
+          why: 'You accept the compliment and your boundary stays the same. “I’ve just told you” is a clear no too, but it sounds like a telling-off; that only fits if he really won’t stop. The factory and the laptop give him two things to solve: “You can borrow my laptop.”',
         },
         {
           q: 'You are not running an extra workshop in April, because your client’s report is due then. Your colleague pushes. Match what he says with what you do.',
@@ -509,22 +511,22 @@ export default {
             'A lot: a client has been promised something, and that comes first',
             'A lot: he is the boss, so the decision has already been made',
             'Not much: your week is just as full, but you can help him think',
-            'Not much: it’s my manager’s mistake, so he can solve it himself',
+            'Not much: he made the promise himself, so he will sort it out',
           ],
           answer: 'Not much: your week is just as full, but you can help him think',
           why: 'His promise doesn’t empty your week. He does have a problem, though, so help him look: “Shall we see who could go on Monday?” You hold, and you don’t leave him on his own with it.',
         },
         {
-          q: 'Your manager brings it up for the third time: “I really want you to do the bakery.” What is the best answer?',
+          q: 'Your manager brings up the bakery for the third time. You ask what is behind it. He says: “I’ve got nobody else for this.” What is the best answer?',
           kind: 'best',
-          hint: 'This is the third time. For each answer, think what the two of you would say next.',
+          hint: 'For each answer, think what the two of you would say to each other next.',
           options: [
             '“I’ve explained it twice now. Please ask one of my colleagues who has a bit more room.”',
-            '“Then we have to choose: which of my three clients do I hand over, so the bakery fits?”',
+            '“Then something has to come off my list. What can I drop, so there’s room for the bakery?”',
             '“I can hear it matters to you. My week is full this month, so I’m not adding the bakery.”',
             '“Fine, I’ll do it. I’ll work out at the weekend how to keep the other three on schedule.”',
           ],
-          answer: '“Then we have to choose: which of my three clients do I hand over, so the bakery fits?”',
+          answer: '“Then something has to come off my list. What can I drop, so there’s room for the bakery?”',
           close: '“I can hear it matters to you. My week is full this month, so I’m not adding the bakery.”',
           why: 'He decides about your hours, so give him the real choice. Acknowledging and repeating was right the second time; the third time you are going in circles. The weekend hides that it doesn’t fit.',
         },
@@ -533,11 +535,11 @@ export default {
         {
           q: 'Someone keeps pushing, and nothing new is added. Put your responses in the right order.',
           kind: 'order',
-          hint: 'Start with what you say when he asks for the very first time.',
+          hint: 'Listen in each sentence for how often he has already asked.',
           items: [
             '“Nice of you to ask me, but I won’t be doing this.”',
             '“I see it’s a nuisance. I’m not taking it on.”',
-            '“You’re asking again. What happens if it doesn’t work out?”',
+            '“You keep coming back to it. What happens if it doesn’t work out?”',
           ],
           why: 'First an ordinary no. Then acknowledge and repeat. If he keeps asking, find out what is behind it. Start with that question, and your no still seems open.',
         },
@@ -545,7 +547,7 @@ export default {
       situation: {
         scene: 'Your client’s production manager wants you to show the results of the trial on Thursday. The measurement runs until the end of Monday, so you said: Tuesday. He says: “Come on, an interim result is fine too. And the director happens to be here on Thursday.”',
         ask: 'Is this pressure or something new? Choose whether you hold, trade or change, and say it aloud.',
-        model: 'Good that the director will be here, I’d like to use that too. I’ll give you the results on Tuesday, because we’re measuring until the end of Monday. On Thursday I can show her in five minutes what we’re measuring and why. Will you put me on the agenda?',
+        model: 'Good that the director will be here, I’d like to use that too. I’ll give you the results on Tuesday, because we’re measuring until the end of Monday. What I can do on Thursday is show in five minutes what we’re measuring and why. Will you put me on the agenda?',
         rubric: [
           'You acknowledge that the moment with the director is worth something',
           'Your boundary stands: no results before the measurement is finished',
@@ -556,7 +558,7 @@ export default {
       terms: [
         { term: 'acknowledge', def: 'Show out loud that you heard what the other person says, without giving in.' },
         { term: 'boundary', def: 'What you will and won’t do. You don’t have to prove it, but you do have to say it clearly.' },
-        { term: 'new fact', def: 'Information that makes your reason no longer hold. A compliment or a rush is not one.' },
+        { term: 'new fact', def: 'Information that means your reason or your plan no longer holds. A compliment is not one.' },
       ],
     },
     {
@@ -565,8 +567,8 @@ export default {
       title: 'Captain of your friends',
       pre: [
         {
-          q: 'You are captain, and your friend starts on the bench on Sunday. What exactly do you keep the same as when you tell any other player?',
-          hint: 'What must not differ if two players later compare what you told them?',
+          q: 'You are captain, and your friend starts on the bench on Sunday. You tell him. What do you do the same as with any other player?',
+          hint: 'Imagine two players later compare how it went. Which difference would be unfair?',
           options: [
             'The tone: as businesslike as with players you hardly know',
             'The place: in the changing room, with the whole team there',
@@ -574,7 +576,7 @@ export default {
             'The message: the decision itself, and how clearly you say it',
           ],
           answer: 'The message: the decision itself, and how clearly you say it',
-          why: 'The decision is the same for everyone. The tone, the place and the time you take may differ. Be businesslike with a friend, and it feels like a punishment to him.',
+          why: 'The decision is the same for everyone. The tone, the place and the time you take may differ. Be businesslike with a friend, and it can feel like a punishment to him.',
         },
       ],
       parts: [
@@ -582,7 +584,7 @@ export default {
           id: 'friend',
           title: 'Your friend on the bench',
           teach: [
-            'Your friend hears two people at once: the captain and his mate. The message is as clear for him as for anyone else. You adapt the rest: the place, the time you take, how you speak to him.\n\nSo before Sunday, just the two of you, and with the decision in your first sentence: “Bas, you’re starting on the bench on Sunday. I wanted you to hear it from me.”\n\nDon’t start with ten minutes about something else. He will notice, and then it feels like a run-up.',
+            'Your friend hears two people at once: the captain and his mate. The message is as clear for him as for anyone else. You adapt the rest: the place, the time you take, how you speak to him.\n\nSo before Sunday, just the two of you, and with the decision in your first sentence: “Bas, you’re starting on the bench on Sunday. I wanted you to hear it from me.”\n\nDoes he ask why? Give one honest reason. And don’t start with ten minutes about something else: he will notice.',
           ],
           why: [
             'If you soften the message because he is your friend, he thinks there is still something to arrange. And the team sees that friends get a different captain.',
@@ -596,7 +598,7 @@ export default {
             'With the club’s board you don’t decide: you ask. Appreciate something that is true, and then say as an equal what you need. “Thanks for sorting out the pitches every year. We’d like to train on Thursdays. Could that work from February?”\n\nDon’t say: “I’m sure you know best.” Then your question has shrunk before he hears it.\n\nDo you disagree with someone above you? In Projects, the lesson “Disagreeing with someone more senior” is about that.',
           ],
           why: [
-            'How firm to be depends on who is in front of you. Managers who judged that well were seen as more effective by people who worked with them (Ames, 2008). Those are opinions, not measured results.',
+            'How firm to be depends on the situation. People who felt their manager judged that well also found that manager more effective (Ames, 2008). Those are opinions, not measured results.',
           ],
           ask: ['r1'],
         },
@@ -604,11 +606,11 @@ export default {
           id: 'indirect',
           title: 'When someone says it differently',
           teach: [
-            'Some people say no in a roundabout way. “Sunday might be difficult” can then simply be a no. In one study, Americans paid less attention to such hints at work than outside it, and Koreans and Chinese did not (Sanchez-Burks and others, 2003). Those are averages. They tell you nothing certain about your teammate.',
+            'Some people say no in a roundabout way. “Sunday might be difficult” can then simply be a no.\n\nSomeone used to hints may hear anger in a direct sentence. Someone who speaks directly may miss the hint. Then you both think it was clear.',
             'So be soft in form and clear at the core, just the two of you. And check two things.\n\nWhat he means: “Do I get it right that you can’t make Sunday?”\nHow you came across: “Did that sound stricter than I meant it?”\n\nIt works the same way with a client or a colleague.',
           ],
           why: [
-            'Someone used to hints may hear anger in a direct sentence. Someone who speaks directly misses the hint. Then you both think it was clear.',
+            'For Americans, mostly MBA students, it depended on the place: at work they paid less attention to hints than outside it. Koreans and Chinese showed no such difference (Sanchez-Burks and others, 2003). Such an average says little about your teammate.',
             'You can’t tell from someone’s background how he talks. One short question tells you more than a rule about a country.',
           ],
           ask: ['r2'],
@@ -617,7 +619,7 @@ export default {
           id: 'bas',
           title: 'Tell your friend',
           teach: [
-            'Now out loud. You have decided: your friend Bas starts on the bench on Sunday. He doesn’t know yet, and you are walking to your bikes together.\n\nGive the decision in your first sentence. He reacts, and you answer once more. Take what he says about your friendship seriously, and stay with your decision.',
+            'Now out loud. You have decided: your friend Bas starts on the bench on Sunday. He doesn’t know yet, and you are walking to your bikes together.\n\nGive the decision in your first sentence. He reacts, and you answer once more. Take what he says about your friendship seriously, and stay with your decision.\n\nDid you say yes or maybe at first? Put it right in your second answer: “I should have said this straight away: you’re starting on the bench.”',
           ],
           why: [
             'A friend doesn’t use an argument but the bond between you. That gets to you more than a good reason. Once you have practised it aloud, you recognise the moment.',
@@ -626,11 +628,11 @@ export default {
             kind: 'reply',
             lines: [
               'Hey, captain! Top of the league on Sunday, I’m really up for it. I’m starting, right?',
-              'Hang on. We’ve been friends for ten years. Surely you can let me start?',
+              'We go back ten years, you and me. You know how much I want to start on Sunday.',
             ],
             seconds: 60,
             measure: ['pauses', 'pace'],
-            check: ['coreFirst', 'heldLine', 'thenQuiet'],
+            check: ['coreFirst', 'heldLine', 'calmPace'],
             compare: 'none',
           },
           ask: ['r3'],
@@ -639,16 +641,16 @@ export default {
           id: 'repair',
           title: 'When you were too hard',
           teach: [
-            'Sometimes you really did lash out. Ask first, because often it wasn’t that bad; why is in Projects, in the lesson “Assertive, not aggressive”.\n\nWas it that bad? Then say what you did, without a “but”, and what you will do differently next time. Your sorry is about the tone. The decision stands.',
+            'Sometimes you really did lash out. If you’re not sure, ask first. Often it wasn’t that bad; why is in Projects, in the lesson “Assertive, not aggressive”.\n\nAre you sure? Then say sorry and what you did, without a “but”, and what you will do differently next time. Your sorry is about the tone. The decision stands.',
           ],
           why: [
-            'In a study with written apologies, what counted most was admitting your own mistake, and after that offering to make it right (Lewicki and others, 2016). How you say it aloud was not tested there.',
+            'In one study, people judged written apologies from an invented job applicant. Admitting the mistake counted most, then offering to make it right (Lewicki and others, 2016). Apologies said aloud were not tested.',
           ],
           example: {
             kind: 'faded',
             text: 'This example is made up. After a lost match you say to Daan in the changing room: “You always take it easy out there.” It goes quiet. On Tuesday he trains, but he doesn’t say a word to you.\n\nYou still think he stood still three times in the second half after the team lost the ball.',
             ask: 'What do you say to Daan? And what do you leave out?',
-            reveal: 'You take him aside: “Daan, on Sunday I had a go at you in front of everyone. I shouldn’t have done that. Next time I’ll come to you first.”\n\nThen you are quiet. He is allowed to have an opinion about it.\n\nWhat you leave out: “but you weren’t tracking back either”. That point may be right, and you may make it, just not in the same breath. Ask later: “Can I say something about the second half as well?”',
+            reveal: 'You take him aside: “Daan, on Sunday I had a go at you in front of everyone. I shouldn’t have done that, sorry. Next time I’ll come to you first.”\n\nThen you are quiet. He is allowed to have an opinion about it.\n\nWhat you leave out: “but you weren’t tracking back either”. That point may be right, and you may make it, just not in the same breath. Ask later: “Can I say something about the second half as well?”',
           },
           ask: ['r4', 'c0'],
         },
@@ -665,7 +667,7 @@ export default {
             '“Probably not, but a lot can still happen, so do make sure you’re there.”',
           ],
           answer: '“You’re starting on the bench. I’ll ring you in a minute to explain.”',
-          why: 'He asks, so he gets the answer, and a phone call because it is Bas. “Probably not” lets him hope for something that has already been decided.',
+          why: 'He asks and you already know, so he gets the answer. “Like everyone else” sounds fair, but it leaves him waiting for something that is settled. “Probably not” gives him hope that isn’t there.',
         },
         {
           q: 'You want to ask something of a board member who arranges the training times. Which sentences appreciate him without putting yourself below him? Pick every correct answer.',
@@ -708,7 +710,7 @@ export default {
           why: 'He is really asking whether your friendship still counts. The best answer says yes to that, and no to Sunday. Understanding that he is gutted is good too, and fits better with a player you know less well.',
         },
         {
-          q: 'You think you were too hard on a teammate on the pitch. Put the steps in the right order.',
+          q: 'You may have been too hard on a teammate on the pitch, but you’re not sure. Put the steps in the right order.',
           kind: 'order',
           hint: 'Which step makes no sense as long as you haven’t done another one?',
           items: [
@@ -736,7 +738,7 @@ export default {
       situation: {
         scene: 'Your friend Joris asks in the group chat if he is taking the penalties on Sunday. You have chosen Sam. Last week you also had a go at Joris on the pitch, and you two haven’t talked about it. You ring him.',
         ask: 'What do you say? Give the decision, and put right what still needs putting right.',
-        model: 'Joris, I’d rather ring you than put this in the chat. Sam is taking the penalties on Sunday. (silence) And something else. Last week I had a go at you on the pitch. I shouldn’t have done that. Next time I’ll tell you after the match. How did that come across to you?',
+        model: 'Joris, I’d rather ring you than put this in the chat. Sam is taking the penalties on Sunday. (silence) And something else. Last week I had a go at you on the pitch. I shouldn’t have done that, sorry. Next time I’ll tell you after the match, just the two of us. (silence)',
         rubric: [
           'The decision about the penalties is in your first sentences, without a maybe',
           'You say what you did last week, without a “but”',
diff --git a/docs/superpowers/content/drafts/speak.words/assert.nl.js b/docs/superpowers/content/drafts/speak.words/assert.nl.js
index eea4cd1..763ae35 100644
--- a/docs/superpowers/content/drafts/speak.words/assert.nl.js
+++ b/docs/superpowers/content/drafts/speak.words/assert.nl.js
@@ -13,8 +13,8 @@ export default {
           options: [
             '“Sorry dat ik weer zeur, maar kan het misschien iets eerder?”',
             '“Ze kwamen twee keer op woensdag. Stuur je ze voortaan dinsdag?”',
-            '“Dit is de tweede keer. Ik wil dat je je aan de tijd houdt.”',
-            '“Ik vind het jammer dat dit zo loopt. Volgens mij kan het beter.”',
+            '“Dit is de tweede keer. Ik wil dat je dit serieuzer neemt.”',
+            '“Ik vind het jammer dat dit zo loopt. Zo schiet het rapport niet op.”',
           ],
           answer: '“Ze kwamen twee keer op woensdag. Stuur je ze voortaan dinsdag?”',
           why: 'Hier staan een feit en een wens in, met een dag erbij. In de andere zinnen hoort ze wel dat je niet blij bent, maar ze moet raden wat je precies wilt.',
@@ -36,7 +36,7 @@ export default {
           id: 'build',
           title: 'Wat ik zie, denk en wil',
           teach: [
-            'De heldere versie bouw je met drie korte zinnen.\n\nWat ik zie: iets wat de ander kan nakijken. “De cijfers kwamen twee keer op woensdag.”\nWat ik denk: wat dat volgens jou betekent. “Dan krijg ik het rapport donderdag niet af.”\nWat ik wil: één ding dat de ander kan doen. “Stuur je ze voortaan dinsdag?”\n\nEen vaste volgorde is vakwijsheid, geen wet. Je hebt er vooral iets aan als je boos bent en je eerste zin een verwijt dreigt te worden.',
+            'Met één zin ertussen is de heldere versie compleet.\n\nWat ik zie: iets wat de ander kan nakijken. “De cijfers kwamen twee keer op woensdag.”\nWat ik denk: wat dat betekent voor het werk, niet wat je van de ander vindt. “Dan krijg ik het rapport donderdag niet af.”\nWat ik wil: één ding dat de ander kan doen. “Stuur je ze voortaan dinsdag?”\n\nIn Projecten heet dit “feit, visie, verzoek”. De volgorde komt uit ervaring en is geen wet. Ze helpt vooral als je boos bent.',
           ],
           why: [
             'Over een feit worden jullie het snel eens. Begin je met je oordeel, dan gaat het gesprek eerst over de vraag of dat oordeel klopt, en komt je verzoek niet meer aan de beurt.',
@@ -47,14 +47,14 @@ export default {
           id: 'warm',
           title: 'Helder mag warm zijn',
           teach: [
-            'Helder is niet hetzelfde als kaal. Warm word je door iets wat waar is: een naam, een bedankje voor iets wat iemand echt deed, een vraag in plaats van een bevel.\n\n“Sorry” en “misschien” maken een zin niet warmer. Ze maken hem kleiner.',
+            'Helder is niet hetzelfde als kaal. Warm word je door iets wat waar is: een naam, een bedankje voor iets wat iemand echt deed, een vraag in plaats van een bevel.\n\n“Sorry” en “misschien” klinken aardig, maar in een verzoek maken ze vooral kleiner wat je vraagt.',
           ],
           why: [
             'Wie bang is om hard te klinken, haalt vaak het verzoek weg. Dan is de zin nog steeds niet warm, en de ander weet niet meer wat je wilt.',
           ],
           example: {
             kind: 'worked',
-            text: 'Dit voorbeeld is verzonnen. Teamleider Ruud vult het bord voor de dagstart vaak niet in.\n\nEerste idee: “Ruud, dat bord is weer leeg, zo heeft het geen zin.” Dat is een verwijt.\n\nWat ik zie: “Ruud, het bord was maandag en dinsdag om acht uur leeg.”\nWat ik denk: “Dan zoeken we in de dagstart naar de cijfers en hebben we geen tijd voor de storing.”\nWat ik wil: “Wil jij het morgen voor acht uur invullen?”\n\nWarm, omdat het waar is: “Vorige week stond alles erop, en toen waren we in tien minuten klaar.”',
+            text: 'Dit voorbeeld is verzonnen. Teamleider Ruud vult het bord voor de dagstart vaak niet in.\n\nEerste idee: “Ruud, dat bord is weer leeg, zo heeft het geen zin.” Dat is een verwijt.\n\nWat ik zie: “Ruud, het bord was maandag en dinsdag om acht uur leeg.”\nWat ik denk: “Dan zoeken we in de dagstart naar de cijfers en hebben we geen tijd voor de storing.”\nIets warms dat waar is: “Vorige week stond alles erop, en toen waren we in tien minuten klaar.”\nWat ik wil: “Wil jij het morgen voor acht uur invullen?”\n\nHet verzoek komt als laatste. Dan weet Ruud waar hij op kan antwoorden.',
           },
           ask: ['r2'],
         },
@@ -81,10 +81,10 @@ export default {
           id: 'own',
           title: 'Nu jouw eigen zinnen',
           teach: [
-            'Kies iets wat je deze week echt van iemand op je werk wilt. Weet je niets? Neem dan dit: een collega gebruikt je meetformulier, maar vult de tijden niet in.\n\nZeg het in drie zinnen: wat ik zie, wat ik denk, wat ik wil. Doe er één warme zin bij die waar is. Neem het twee keer op, en houd de tweede korter.',
+            'Kies iets wat je deze week echt van iemand op je werk wilt. Weet je niets? Neem dan dit: een collega gebruikt je meetformulier, maar vult de tijden niet in.\n\nZeg het in drie zinnen: wat ik zie, wat ik denk, wat ik wil. Zet vóór je verzoek één warme zin die waar is. Neem het twee keer op, en houd de tweede korter.',
           ],
           why: [
-            'Een voorbeeldzin van een ander onthoud je niet als je gespannen bent. Een zin die je zelf hebt gemaakt en hardop hebt gezegd, vind je makkelijker terug.',
+            'Wat je zelf bedenkt, onthoud je gemiddeld beter dan wat je alleen leest. Dat bleek uit 86 studies met geheugentaken (Bertsch en collega’s, 2007). Of het ook helpt in een gespannen gesprek, is daar niet gemeten.',
           ],
           voice: {
             kind: 'free',
@@ -105,39 +105,39 @@ export default {
           pairs: [
             ['“Zullen we eens nadenken over het gereedschap?”', 'Zacht: er is geen duidelijk verzoek'],
             ['“Ruimen jullie hier ooit iets op?”', 'Hard: we krijgen een verwijt'],
-            ['“Er lagen vanmorgen vier sleutels op de bank. Hangen jullie ze straks terug?”', 'Helder: we weten wat er lag en wat we doen'],
+            ['“Er lagen vanmorgen vier sleutels op de werkbank. Hangen jullie ze straks terug?”', 'Helder: we weten wat er lag en wat we doen'],
           ],
           why: 'De eerste zin klinkt aardig, maar niemand hoeft er iets mee. De tweede lokt een verdediging uit. De derde noemt iets wat je kunt nakijken en vraagt één ding.',
         },
         {
-          q: 'Je zegt tegen een teamleider: “Zo zoeken we elke ochtend naar de cijfers. Vul jij het bord morgen voor acht uur in?” Welke zin zet je ervoor, zodat ‘wat ik zie’ er ook in zit?',
-          hint: 'Stel dat hij zegt: “Dat klopt niet.” Bij welke zin zijn jullie er dan snel uit?',
+          q: 'Je zegt tegen een logistiek medewerker: “De pallet stond om kwart over zes nog in het magazijn. (…) Zet jij hem morgen om zes uur bij de lijn?” Welke zin zet je op de puntjes, als ‘wat ik denk’?',
+          hint: 'Stel dat jij die medewerker bent. Bij welke zin wil je helpen, en bij welke wil je jezelf verdedigen?',
           options: [
-            '“Je vindt het bord geloof ik niet zo belangrijk.”',
+            '“Jij vindt op tijd leveren niet zo belangrijk.”',
+            '“Dat gaat hier wel vaker mis, heb ik gemerkt.”',
             '“Ik hoop dat je begrijpt waarom ik dit vraag.”',
-            '“Het bord wordt de laatste tijd slecht bijgehouden.”',
-            '“Het bord was maandag en dinsdag om acht uur leeg.”',
+            '“Dan kan de lijn een kwartier lang niet starten.”',
           ],
-          answer: '“Het bord was maandag en dinsdag om acht uur leeg.”',
-          why: 'Dit kan hij nakijken. “Slecht bijgehouden” lijkt een feit, maar het is een oordeel: hij kan vinden dat het best meevalt.',
+          answer: '“Dan kan de lijn een kwartier lang niet starten.”',
+          why: 'Hier hoort hij wat het voor het werk betekent. “Jij vindt op tijd leveren niet zo belangrijk” denk je misschien ook, maar dat gaat over hem. Dan verdedigt hij zich, en komt de pallet niet meer ter sprake.',
         },
         {
-          q: 'Je hebt voor je analyse de storingslijst van een operator nodig. Welke zin is het beste helder én warm?',
+          q: 'Je hebt voor je analyse de storingslijst van een operator nodig. Welke zin is de beste: helder én warm?',
           kind: 'best',
           hint: 'Zoek twee dingen in dezelfde zin: weet ze wat ze moet doen, en voelt ze zich gezien?',
           options: [
             '“Fatma, sorry, ik weet dat je het druk hebt. Zou je me misschien je lijst kunnen sturen, als het uitkomt?”',
             '“Fatma, ik heb je lijst nodig voor de grafiek van vanmiddag. Stuur je hem voor twaalf uur naar mij?”',
-            '“Fatma, door jouw lijst van gisteren vonden we die sensor. Stuur je die van vandaag voor twaalf uur?”',
+            '“Fatma, door jouw lijst van gisteren vonden we die sensor. Stuur je die van vannacht voor twaalf uur?”',
             '“Fatma, je bent echt een topper, zonder jou lukt het hier niet! Ik hoor wel wanneer je tijd hebt voor de lijst.”',
           ],
-          answer: '“Fatma, door jouw lijst van gisteren vonden we die sensor. Stuur je die van vandaag voor twaalf uur?”',
+          answer: '“Fatma, door jouw lijst van gisteren vonden we die sensor. Stuur je die van vannacht voor twaalf uur?”',
           close: '“Fatma, ik heb je lijst nodig voor de grafiek van vanmiddag. Stuur je hem voor twaalf uur naar mij?”',
           why: 'Ze hoort wat haar lijst opleverde en wat je vandaag wilt. De zin over de grafiek is ook helder en prima als je haast hebt, maar er zit niets in over haar werk. “Topper” klinkt warm, maar het verzoek is weg.',
         },
         {
-          q: 'Je luistert terug. De woorden van je heldere versie kloppen, maar hij klinkt als een verwijt. Wat probeer je als eerste?',
-          hint: 'De woorden kloppen al. Wat blijft er dan over om aan te draaien?',
+          q: 'Je luistert je heldere versie terug, en hij klinkt als een verwijt. Wat probeer je als eerste?',
+          hint: 'Kijk bij elke optie wat er met je verzoek gebeurt.',
           options: [
             'Dezelfde zin trager zeggen, met een rustig einde',
             'Er “sorry” voor zetten, dan klinkt de zin vriendelijker',
@@ -166,20 +166,20 @@ export default {
           kind: 'all',
           hint: 'Bij welke zinnen kun je samen naar iets toe lopen of iets openen om het te controleren?',
           options: [
-            '“Het overleg begon drie keer tien minuten later.”',
+            '“Het overleg van dinsdag liep twintig minuten uit.”',
             '“Het team heeft de laatste weken geen zin in het werk.”',
             '“Op het formulier zijn twee vakken leeg.”',
             '“Je luistert niet naar wat wij hier zeggen.”',
             '“Jullie zaten vanaf het begin niet op dit project te wachten.”',
           ],
-          answers: ['“Het overleg begon drie keer tien minuten later.”', '“Op het formulier zijn twee vakken leeg.”'],
+          answers: ['“Het overleg van dinsdag liep twintig minuten uit.”', '“Op het formulier zijn twee vakken leeg.”'],
           why: 'Een tijd en een leeg vak kun je nakijken. “Geen zin in het werk” en “je luistert niet” zijn conclusies, en waar iemand op zat te wachten kun je niet zien.',
         },
       ],
       situation: {
-        scene: 'Een collega past voor de tweede keer jullie slides aan op de avond voor een presentatie bij de klant, zonder het te zeggen. Vanmorgen zag je het pas toen je al voor de groep stond.',
+        scene: 'Een collega past voor de tweede keer jullie slides aan op de avond voor een presentatie bij de klant, zonder het te zeggen. Vanmorgen zag je het pas toen je al voor de groep stond: drie slides waren anders. De slide over de planning was wel beter geworden.',
         ask: 'Zeg het tegen haar in drie of vier zinnen: wat je zag, wat het betekende en wat je wilt.',
-        model: 'Vanmorgen zag ik voor de groep dat er drie slides anders waren. Toen moest ik zoeken naar mijn verhaal. Ik vind het fijn dat je meekijkt, en slide vier is er beter van geworden. Bel je me voortaan even voordat je iets verandert?',
+        model: 'Vanmorgen zag ik voor de groep dat er drie slides anders waren. Daardoor raakte ik mijn verhaal even kwijt. Ik vind het fijn dat je meekijkt, en de slide over de planning is echt beter geworden. Bel je me voortaan even voordat je iets verandert?',
         rubric: [
           'Je begint met iets wat zij kan nakijken',
           'Je vraagt één ding dat zij de volgende keer kan doen',
@@ -216,7 +216,7 @@ export default {
           id: 'question',
           title: 'Wie, wat, wanneer',
           teach: [
-            'Een verzoek past in één zin als er drie dingen in zitten: wie, wat en wanneer.\n\n“Kunnen we eens naar de storingslijst kijken?” klinkt vriendelijk, maar niemand hoeft iets te doen. “Ahmed, vul jij de storingslijst van lijn 2 voor donderdag twaalf uur aan?” is net zo vriendelijk, en nu kan Ahmed ja of nee zeggen.\n\nAllebei is goed. Een eerlijk nee op maandag is beter dan een lege lijst op donderdag.',
+            'Een verzoek past in één zin als er drie dingen in zitten: wie, wat en wanneer.\n\n“Kunnen we eens naar de storingslijst kijken?” klinkt vriendelijk, maar niemand hoeft iets te doen. “Karin, vul jij de storingslijst van lijn 2 voor donderdag twaalf uur aan?” is net zo vriendelijk, en nu kan Karin ja of nee zeggen. Bij allebei weet je of de lijst er donderdag ligt.',
           ],
           why: [
             'Een open zin schuift het werk naar de ander: die moet nu raden of je iets vraagt, aan wie en voor wanneer. Raadt hij verkeerd, dan merken jullie dat pas als het te laat is.',
@@ -230,7 +230,7 @@ export default {
             'Ook een nee past in één zin: iets vriendelijks dat waar is, een duidelijk niet, en hooguit één reden. “Leuk dat je mij vraagt, maar ik doe dit niet, want vrijdag moet mijn rapport af.”\n\n“Dat wordt lastig” is voor jou een nee en voor de ander een misschien.\n\nWaarom één reden genoeg is en hoe je iets anders aanbiedt, staat in Projecten, in de les “Nee zeggen en een ruil aanbieden”.',
           ],
           why: [
-            'We denken dat een nee harder aankomt dan het doet. Dat bleek bij afgeslagen uitnodigingen onder vrienden en partners, vaak in bedachte situaties (Givi en Kirk, 2023). Dat is geen werk, maar wel een reden om je angst te controleren.',
+            'We denken dat een nee harder aankomt dan het doet. Dat bleek bij afgeslagen uitnodigingen onder vrienden en partners, vaak in bedachte situaties (Givi en Kirk, 2023). Dat is geen werk, maar ga wel na of je angst klopt.',
           ],
           example: {
             kind: 'worked',
@@ -245,7 +245,7 @@ export default {
             'Je hebt het gevraagd, of je hebt nee gezegd. Doe nu je mond dicht en tel tot drie.\n\nHet voelt alsof er nog iets bij moet: “…maar als het niet uitkomt, snap ik het hoor.” Met die paar woorden haal je je eigen zin weer weg. De ander was gewoon aan het nadenken.\n\nWat stilte verder kan doen, staat in “Stilte als instrument”, in de module over je stem.',
           ],
           why: [
-            'Wat je het laatst zegt, daar reageert iemand op. Is dat je verzoek, dan krijg je antwoord op je verzoek. Is dat je excuus, dan praten jullie over je excuus.',
+            'Uit de praktijk, niet uit onderzoek: mensen reageren vaak op wat je het laatst zei. Is dat je verzoek, dan krijg je daar antwoord op. Is dat je excuus, dan praten jullie over je excuus.',
           ],
           ask: ['r2', 'c0'],
         },
@@ -262,7 +262,7 @@ export default {
             kind: 'free',
             seconds: 45,
             measure: ['pauses', 'pace'],
-            check: ['coreFirst', 'thenQuiet', 'clearEnd'],
+            check: ['thenQuiet', 'noShrink', 'clearEnd'],
             compare: 'previous',
           },
           ask: ['r3'],
@@ -301,11 +301,11 @@ export default {
           options: [
             '“Dat wordt lastig deze maand.”',
             '“Leuk idee, maar deze workshop geef ik niet.”',
-            '“Ik kijk even wat ik kan schuiven.”',
-            '“Ik neem hem niet over. Vraag het Sanne eens.”',
+            '“Ik weet nog niet of dat gaat lukken.”',
+            '“Die neem ik er niet bij. Vraag het Sanne eens.”',
             '“Eigenlijk zit mijn week al behoorlijk vol.”',
           ],
-          answers: ['“Leuk idee, maar deze workshop geef ik niet.”', '“Ik neem hem niet over. Vraag het Sanne eens.”'],
+          answers: ['“Leuk idee, maar deze workshop geef ik niet.”', '“Die neem ik er niet bij. Vraag het Sanne eens.”'],
           why: 'In deze twee zinnen staat wat je niet doet. “Lastig” en “behoorlijk vol” gaan over je agenda. Hij kan dan denken dat je het toch doet als hij het nog eens vraagt.',
         },
         {
@@ -318,24 +318,24 @@ export default {
             'Even niets zeggen, tot zij zelf reageert op je vraag',
           ],
           answer: 'Even niets zeggen, tot zij zelf reageert op je vraag',
-          why: 'Ze kijkt waarschijnlijk of het past. Bied je nu overmorgen aan, dan geef je je tijd weg voordat zij iets heeft gevraagd. Is het echt lang stil, vraag dan: “Lukt dat?”',
+          why: 'Ze kijkt waarschijnlijk of het past. Bied je nu overmorgen aan, dan geef je je deadline weg voordat zij iets heeft gevraagd. Is het echt lang stil, vraag dan: “Lukt dat?”',
         },
         {
-          q: 'Je luistert terug en hoort: “Lees jij het verslag morgen voor twaalf uur? Het hoeft niet grondig hoor, en anders doe ik het zelf wel.” Wat deed de tweede zin met je vraag?',
-          hint: 'Bedenk wat jij morgen om elf uur zou doen als iemand dit tegen je zei, en je had het druk.',
+          q: 'Een collega vraagt een week van tevoren of jij vrijdag zijn rondleiding overneemt. Je zit vol, en je geeft ook niet graag rondleidingen. Welk nee is vriendelijk en ook waar?',
+          hint: 'Leg elke zin naast wat je echt vindt. Klopt hij dan nog?',
           options: [
-            'Hij maakte hem kleiner: ze kan het verslag nu laten liggen',
-            'Hij maakte hem vriendelijker: ze zegt nu eerder ja',
-            'Hij maakte hem duidelijker: ze weet nu hoe grondig het moet',
-            'Hij deed weinig: wie, wat en wanneer zitten er nog in',
+            '“Fijn dat je er zo vroeg bij bent, maar ik neem hem niet over, want vrijdag zit ik vol.”',
+            '“Ik had het heel graag gedaan, maar ik neem hem niet over, want vrijdag zit ik vol.”',
+            '“Vraag me de volgende keer gerust weer, maar ik neem hem niet over, want ik zit vol.”',
+            '“Vrijdag zit ik vol, dus ik neem hem niet over, en rondleidingen zijn niets voor mij.”',
           ],
-          answer: 'Hij maakte hem kleiner: ze kan het verslag nu laten liggen',
-          why: 'Wie, wat en wanneer staan er nog, maar je zegt er meteen bij dat het ook zonder haar kan. Het voelt vriendelijk. Zij hoort dat het niet zo nodig is.',
+          answer: '“Fijn dat je er zo vroeg bij bent, maar ik neem hem niet over, want vrijdag zit ik vol.”',
+          why: 'Hij was er vroeg bij, dus dat mag je zeggen. “Ik had het heel graag gedaan” klinkt warm, maar het is niet waar, en dan vraagt hij het je weer. Dat rondleidingen niets voor je zijn is eerlijk, maar het is een tweede reden en er zit niets vriendelijks bij.',
         },
         {
           q: 'Een speler wil een maand niet trainen, maar wel elke wedstrijd spelen. Wat is het beste antwoord in één zin?',
           kind: 'best',
-          hint: 'Let op twee dingen: is er na deze zin nog iets te regelen, en hoort hij dat je hem erbij wilt?',
+          hint: 'Stel dat hij jouw zin vanavond aan een teamgenoot navertelt. Wat zegt hij dan?',
           options: [
             '“Lastig, kun je anders om de week komen, dan kijken we het even aan?”',
             '“Ik snap het wel, maar de anderen zullen het niet eerlijk vinden, denk ik.”',
@@ -353,7 +353,7 @@ export default {
           kind: 'match',
           hint: 'Bedenk per zinnetje wat de ander er nu mee kan doen wat eerst niet kon.',
           pairs: [
-            ['“…als het je uitkomt, hoor.”', 'Je tijd vervalt'],
+            ['“…als het je uitkomt, hoor.”', 'Je deadline is weg'],
             ['“…sorry dat ik zo moeilijk doe.”', 'Een gewoon nee wordt een fout van jou'],
             ['“…want ik moet ook nog naar Breda, en mijn laptop is traag.”', 'De ander kan je redenen gaan oplossen'],
           ],
@@ -399,7 +399,7 @@ export default {
           id: 'repeat',
           title: 'Erken, herhaal, stop',
           teach: [
-            'Iemand dringt aan. Dan doe je drie dingen. Je erkent één ding dat hij zegt: “Ik hoor dat je ermee zit.” Je herhaalt je grens in andere woorden: “Deze maand komt er bij mij niets bij.” En je stopt.\n\nErkennen is niet hetzelfde als toegeven. Je laat merken dat het is aangekomen.\n\nGeef geen nieuwe reden. En let op je toon: die blijft net zo vriendelijk als de eerste keer. Dit is vakwijsheid, geen getest recept.',
+            'Iemand dringt aan. Dan doe je drie dingen. Je erkent één ding dat hij zegt: “Ik hoor dat je ermee zit.” Je herhaalt je grens in andere woorden: “Deze maand komt er bij mij niets bij.” En je stopt.\n\nErkennen is niet hetzelfde als toegeven. Je laat merken dat het is aangekomen.\n\nGeef geen nieuwe reden. En let op je toon: die blijft net zo vriendelijk als de eerste keer. Dit is ervaring uit de praktijk, geen getest recept.',
           ],
           why: [
             'Een tweede nee is vervelender om te zeggen dan het eerste. In onderzoek zeiden mensen die een keer hadden geweigerd, daarna vaker ja op een nieuw verzoek dan de vrager dacht (Newark, Flynn en Bohns, 2014).',
@@ -413,7 +413,7 @@ export default {
           id: 'choose',
           title: 'Blijven, ruilen of aanpassen',
           teach: [
-            'Blijven staan is niet altijd goed. Vraag jezelf af: hoor ik iets nieuws, of hetzelfde met meer druk?\n\nHetzelfde met meer druk, zoals een compliment, haast of “iedereen doet het”: blijf staan.\nEr kan iets anders weg of schuiven: ruil.\nEr komt een feit bij waardoor je reden niet meer klopt: pas je antwoord aan.\n\nHoe je een ruil opbouwt, staat in Projecten, in de les “Nee zeggen en een ruil aanbieden”. Hier gaat het om de keuze.',
+            'Blijven staan is niet altijd goed. Vraag jezelf af: hoor ik iets nieuws, of hetzelfde met meer druk?\n\nHetzelfde met meer druk, zoals een compliment, “toe nou” of “iedereen doet het”: blijf staan.\nEr kan iets anders weg of schuiven: ruil.\nEr komt een feit bij waardoor je reden of je plan niet meer klopt: pas je antwoord aan.\n\nHoe je een ruil opbouwt, staat in Projecten, in de les “Nee zeggen en een ruil aanbieden”. Hier gaat het om de keuze.',
           ],
           why: [
             'Wie nooit van antwoord verandert, luistert niet. Wie bij elke zucht verandert, heeft geen grens. Het verschil zit in wat de ander erbij zegt, niet in hoe hard hij het zegt.',
@@ -435,7 +435,7 @@ export default {
           id: 'manager',
           title: 'Je manager vraagt het twee keer',
           teach: [
-            'Nu hardop. Je hebt drie klanten en je week zit vol. Je hebt vooraf besloten: er komt deze maand geen klant bij.\n\nJe manager zegt iets, en jij antwoordt. Dan zegt hij nog iets, en jij antwoordt weer. Erken wat hij zegt, herhaal je grens in andere woorden, en wees stil.',
+            'Nu hardop. Je hebt drie klanten en je week zit vol. Je hebt vooraf besloten: er komt deze maand geen klant bij.\n\nJe manager zegt iets, en jij antwoordt. Dan zegt hij nog iets, en jij antwoordt weer. Erken wat hij zegt, herhaal je grens in andere woorden, en wees stil.\n\nZei je eerst toch ja of misschien? Herstel het in je tweede antwoord: “Ik was te snel. Het past niet, dus ik doe het niet.” Ook dat is blijven staan.',
           ],
           why: [
             'In je hoofd klinkt een tweede nee tegen je manager al snel brutaal. Zeg je hem hardop, dan hoor je dat hij ook rustig kan klinken. Dat wil je weten voordat het echt is.',
@@ -457,10 +457,10 @@ export default {
           id: 'third',
           title: 'En de derde keer?',
           teach: [
-            'Vraagt hij het een derde keer, dan helpt herhalen vaak niet meer. Er zit iets achter. Vraag ernaar: “Je vraagt het nu voor de derde keer. Wat gebeurt er als het niet lukt?”\n\nKijk daarna wie erover beslist. Je manager gaat over je uren, dus leg de keuze bij hem: “Vier klanten krijg ik niet goed gedaan. Welke van de drie draag ik dan over?”\n\nHij mag dus kiezen. Jouw grens is dat je niet doet alsof alles past.',
+            'Vraagt hij het een derde keer, dan helpt herhalen vaak niet meer. Misschien zit er iets achter. Vraag ernaar: “Je vraagt het nu voor de derde keer. Wat gebeurt er als het niet lukt?”\n\nKijk daarna wie erover beslist. Je manager gaat over je uren, dus leg de keuze bij hem: “Vier klanten krijg ik niet goed gedaan. Welke van de drie draag ik dan over?”\n\nHij mag dus kiezen. Jouw grens is dat je niet doet alsof alles past.',
           ],
           why: [
-            'Wie iets drie keer vraagt, heeft vaak een zorg die hij nog niet heeft genoemd. Zolang jij die niet kent, praat hij over zijn probleem en jij over je agenda.',
+            'Uit de praktijk, niet uit onderzoek: wie blijft vragen, heeft soms een zorg die hij nog niet noemde. Zolang jij die niet kent, praat hij over zijn probleem en jij over je agenda.',
           ],
           ask: ['r4', 'c0'],
         },
@@ -468,7 +468,8 @@ export default {
       said: 'Wat managers zeggen: “Zeg liever nu dat het niet past dan over drie weken dat het niet af is.”',
       recall: [
         {
-          q: 'Een collega wil dat je woensdag aan zijn offerte meewerkt. Je zei al nee. Hij zegt: “Kom op, het is zo gedaan, en jij bent er zo goed in.” Wat zeg je?',
+          q: 'Een collega wil dat je woensdag aan zijn offerte meewerkt. Je zei al nee. Hij zegt: “Kom op, het is zo gedaan, en jij bent er zo goed in.” Wat is het beste antwoord?',
+          kind: 'best',
           hint: 'Kijk bij elke zin wat hij nu nog kan voorstellen.',
           options: [
             '“Woensdag ben ik de hele dag in de fabriek, en mijn laptop doet het ook niet goed.”',
@@ -477,7 +478,8 @@ export default {
             '“Dank je, dat is fijn om te horen. Woensdag werk ik niet mee aan de offerte.”',
           ],
           answer: '“Dank je, dat is fijn om te horen. Woensdag werk ik niet mee aan de offerte.”',
-          why: 'Je neemt het compliment aan en je grens blijft hetzelfde. Met de fabriek en de laptop geef je hem twee dingen om op te lossen: “Dan mag je mijn laptop wel lenen.”',
+          close: '“Ik heb net gezegd dat het niet gaat. Vraag het dus alsjeblieft aan een ander.”',
+          why: 'Je neemt het compliment aan en je grens blijft hetzelfde. “Ik heb net gezegd” is ook een duidelijk nee, maar klinkt als een standje; dat past pas als hij echt niet ophoudt. Met de fabriek en de laptop geef je hem twee dingen om op te lossen: “Dan mag je mijn laptop wel lenen.”',
         },
         {
           q: 'Je geeft in april geen extra workshop, want dan moet het rapport voor je klant af. Je collega dringt aan. Koppel wat hij zegt aan wat jij doet.',
@@ -515,16 +517,16 @@ export default {
           why: 'Zijn belofte maakt jouw week niet leger. Hij zit wel met een probleem, dus help hem zoeken: “Zullen we kijken wie er maandag kan gaan?” Zo blijf je staan en laat je hem niet alleen.',
         },
         {
-          q: 'Je manager begint er voor de derde keer over: “Ik wil echt dat jij de bakkerij doet.” Wat is het beste antwoord?',
+          q: 'Je manager begint voor de derde keer over de bakkerij. Je vraagt wat erachter zit. Hij zegt: “Ik heb hier niemand anders voor.” Wat is het beste antwoord?',
           kind: 'best',
-          hint: 'Dit is de derde keer. Bedenk bij elk antwoord wat jullie daarna zouden zeggen.',
+          hint: 'Bedenk bij elk antwoord wat jullie daarna tegen elkaar zouden zeggen.',
           options: [
             '“Ik heb het nu twee keer uitgelegd. Vraag het alsjeblieft aan een collega met meer ruimte.”',
-            '“Dan moeten we kiezen: welke van mijn drie klanten draag ik over, zodat de bakkerij erin past?”',
+            '“Dan moet er iets van mijn lijst af. Wat mag er blijven liggen, zodat de bakkerij erin past?”',
             '“Ik hoor dat het je hoog zit. Mijn week is deze maand vol, dus de bakkerij neem ik er niet bij.”',
             '“Goed, dan doe ik het. Ik kijk in het weekend wel hoe ik de andere drie klanten op tijd red.”',
           ],
-          answer: '“Dan moeten we kiezen: welke van mijn drie klanten draag ik over, zodat de bakkerij erin past?”',
+          answer: '“Dan moet er iets van mijn lijst af. Wat mag er blijven liggen, zodat de bakkerij erin past?”',
           close: '“Ik hoor dat het je hoog zit. Mijn week is deze maand vol, dus de bakkerij neem ik er niet bij.”',
           why: 'Hij gaat over je uren, dus geef hem de echte keuze. Erkennen en herhalen was goed bij de tweede keer; bij de derde keer draaien jullie rond. Met het weekend verstop je dat het niet past.',
         },
@@ -533,11 +535,11 @@ export default {
         {
           q: 'Iemand blijft aandringen, zonder dat er iets nieuws bij komt. Zet jouw reacties in de goede volgorde.',
           kind: 'order',
-          hint: 'Begin bij wat je zegt als hij het voor het eerst vraagt.',
+          hint: 'Hoor in elke zin hoe vaak hij het al gevraagd heeft.',
           items: [
             '“Leuk dat je mij vraagt, maar ik doe dit niet.”',
             '“Ik snap dat het vervelend is. Ik neem het er niet bij.”',
-            '“Je vraagt het weer. Wat gebeurt er als het niet lukt?”',
+            '“Je komt er steeds op terug. Wat gebeurt er als het niet lukt?”',
           ],
           why: 'Eerst een gewoon nee. Dan erkennen en herhalen. Blijft hij vragen, dan zoek je uit wat erachter zit. Begin je daar meteen mee, dan lijkt je nee nog open.',
         },
@@ -545,7 +547,7 @@ export default {
       situation: {
         scene: 'De productieleider van je klant wil dat je donderdag de resultaten van de proef laat zien. De meting loopt tot en met maandag, dus jij zei: dinsdag. Hij zegt: “Kom op, een tussenstand is ook goed. En donderdag is de directeur er toevallig.”',
         ask: 'Is dit druk of iets nieuws? Kies of je blijft staan, ruilt of aanpast, en zeg het hardop.',
-        model: 'Fijn dat de directeur er is, dat wil ik ook gebruiken. De resultaten geef ik dinsdag, want de meting loopt tot en met maandag. Donderdag kan ik haar in vijf minuten laten zien wat we meten en waarom. Zet jij me op de agenda?',
+        model: 'Fijn dat de directeur er is, dat wil ik ook gebruiken. De resultaten geef ik dinsdag, want de meting loopt tot en met maandag. Donderdag kan ik wel in vijf minuten laten zien wat we meten en waarom. Zet jij me op de agenda?',
         rubric: [
           'Je erkent dat het moment met de directeur iets waard is',
           'Je grens blijft staan: geen resultaten voordat de meting klaar is',
@@ -556,7 +558,7 @@ export default {
       terms: [
         { term: 'erkennen', def: 'Hardop laten merken dat je hoorde wat de ander zegt, zonder dat je toegeeft.' },
         { term: 'grens', def: 'Wat jij wel en niet doet. Je hoeft hem niet te bewijzen, wel duidelijk te zeggen.' },
-        { term: 'nieuw feit', def: 'Informatie waardoor je reden niet meer klopt. Een compliment of haast is dat niet.' },
+        { term: 'nieuw feit', def: 'Informatie waardoor je reden of je plan niet meer klopt. Een compliment is dat niet.' },
       ],
     },
     {
@@ -565,8 +567,8 @@ export default {
       title: 'Captain van je vrienden',
       pre: [
         {
-          q: 'Je bent captain, en je vriend begint zondag op de bank. Wat houd je precies gelijk aan hoe je het een andere speler zou zeggen?',
-          hint: 'Wat mag er niet anders zijn als twee spelers later vergelijken wat je tegen ze zei?',
+          q: 'Je bent captain, en je vriend begint zondag op de bank. Je vertelt het hem. Wat doe je hetzelfde als bij iedere andere speler?',
+          hint: 'Stel dat twee spelers later naast elkaar leggen hoe het ging. Welk verschil is dan niet eerlijk?',
           options: [
             'De toon: even zakelijk als bij spelers die je amper kent',
             'De plek: in de kleedkamer, waar het hele team bij is',
@@ -574,7 +576,7 @@ export default {
             'De boodschap: het besluit zelf, en hoe duidelijk je het zegt',
           ],
           answer: 'De boodschap: het besluit zelf, en hoe duidelijk je het zegt',
-          why: 'Het besluit is voor iedereen hetzelfde. De toon, de plek en de tijd die je neemt mogen verschillen. Doe je tegen een vriend zakelijk, dan voelt dat voor hem als straf.',
+          why: 'Het besluit is voor iedereen hetzelfde. De toon, de plek en de tijd die je neemt mogen verschillen. Doe je tegen een vriend zakelijk, dan kan dat voor hem als straf voelen.',
         },
       ],
       parts: [
@@ -582,7 +584,7 @@ export default {
           id: 'friend',
           title: 'Je vriend op de bank',
           teach: [
-            'Je vriend hoort twee mensen tegelijk: de captain en zijn maat. De boodschap is voor hem even duidelijk als voor ieder ander. De rest pas je aan: de plek, de tijd die je neemt, hoe je hem aanspreekt.\n\nDus voor zondag, onder vier ogen, en met het besluit in je eerste zin: “Bas, je begint zondag op de bank. Ik wilde dat je het van mij hoorde.”\n\nBegin niet met tien minuten praten over iets anders. Hij merkt het toch, en dan voelt de rest als een aanloop.',
+            'Je vriend hoort twee mensen tegelijk: de captain en zijn maat. De boodschap is voor hem even duidelijk als voor ieder ander. De rest pas je aan: de plek, de tijd die je neemt, hoe je hem aanspreekt.\n\nDus voor zondag, onder vier ogen, en met het besluit in je eerste zin: “Bas, je begint zondag op de bank. Ik wilde dat je het van mij hoorde.”\n\nVraagt hij waarom? Geef dan één eerlijke reden. En begin niet met tien minuten over iets anders: hij merkt het toch.',
           ],
           why: [
             'Maak je de boodschap zachter omdat hij je vriend is, dan denkt hij dat er nog iets te regelen valt. En het team ziet dat vrienden een andere captain krijgen.',
@@ -596,7 +598,7 @@ export default {
             'Bij het bestuur van de club beslis jij niet: je vraagt. Waardeer iets wat waar is, en zeg dan als gelijke wat je nodig hebt. “Dank dat je de velden elk jaar rond krijgt. Wij willen op donderdag trainen. Kan dat vanaf februari?”\n\nZeg niet: “Jij weet het vast beter.” Dan is je vraag al kleiner voordat hij hem hoort.\n\nBen je het oneens met iemand boven je? Daarover gaat in Projecten de les “Het oneens zijn met iemand die hoger staat”.',
           ],
           why: [
-            'Hoe stevig je moet zijn, hangt af van wie je voor je hebt. Managers die dat goed aanvoelden, werden als effectiever gezien door mensen die met ze werkten (Ames, 2008). Dat zijn oordelen, geen gemeten resultaten.',
+            'Hoe stevig je moet zijn, hangt af van de situatie. Mensen die vonden dat hun manager dat goed aanvoelde, vonden hem ook effectiever (Ames, 2008). Dat zijn oordelen, geen gemeten resultaten.',
           ],
           ask: ['r1'],
         },
@@ -604,11 +606,11 @@ export default {
           id: 'indirect',
           title: 'Als iemand het anders zegt',
           teach: [
-            'Sommige mensen zeggen nee met een omweg. “Zondag wordt misschien lastig” kan dan gewoon nee zijn. In een onderzoek letten Amerikanen op hun werk minder op zulke hints dan daarbuiten, en Koreanen en Chinezen niet (Sanchez-Burks en collega’s, 2003). Dat zijn gemiddelden. Over jouw teamgenoot zeggen ze niets zekers.',
+            'Sommige mensen zeggen nee met een omweg. “Zondag wordt misschien lastig” kan dan gewoon nee zijn.\n\nWie hints gewend is, kan in een rechtstreekse zin boosheid horen. Wie rechtstreeks praat, kan de hint missen. Dan denken jullie allebei dat het duidelijk was.',
             'Wees dus zacht in de vorm en helder in de kern, onder vier ogen. En controleer twee dingen.\n\nWat hij bedoelt: “Begrijp ik goed dat je zondag niet kunt?”\nHoe jij overkwam: “Klonk dat strenger dan ik bedoelde?”\n\nBij een klant of collega werkt het net zo.',
           ],
           why: [
-            'Wie hints gewend is, kan in een rechtstreekse zin boosheid horen. Wie rechtstreeks praat, mist de hint. Dan denken jullie allebei dat het duidelijk was.',
+            'Bij Amerikanen, vooral MBA-studenten, hing het van de plek af: op het werk letten ze minder op hints dan daarbuiten. Bij Koreanen en Chinezen was dat verschil er niet (Sanchez-Burks en collega’s, 2003). Over jouw teamgenoot zegt zo’n gemiddelde weinig.',
             'Je kunt aan iemands achtergrond niet zien hoe hij praat. Eén korte vraag vertelt je meer dan een regel over een land.',
           ],
           ask: ['r2'],
@@ -617,7 +619,7 @@ export default {
           id: 'bas',
           title: 'Zeg het tegen je vriend',
           teach: [
-            'Nu hardop. Je hebt besloten: je vriend Bas begint zondag op de bank. Hij weet het nog niet, en jullie lopen samen naar de fietsen.\n\nGeef het besluit in je eerste zin. Hij reageert, en jij antwoordt nog een keer. Neem serieus wat hij zegt over jullie vriendschap, en blijf bij je besluit.',
+            'Nu hardop. Je hebt besloten: je vriend Bas begint zondag op de bank. Hij weet het nog niet, en jullie lopen samen naar de fietsen.\n\nGeef het besluit in je eerste zin. Hij reageert, en jij antwoordt nog een keer. Neem serieus wat hij zegt over jullie vriendschap, en blijf bij je besluit.\n\nZei je eerst toch ja of misschien? Herstel het in je tweede antwoord: “Ik had het meteen moeten zeggen: je begint op de bank.”',
           ],
           why: [
             'Bij een vriend gebruikt de ander geen argument, maar jullie band. Dat raakt je meer dan een goede reden. Heb je het één keer hardop geoefend, dan herken je dat moment.',
@@ -626,11 +628,11 @@ export default {
             kind: 'reply',
             lines: [
               'Hé, captain! Zondag tegen de koploper, ik heb er zo’n zin in. Ik begin gewoon, toch?',
-              'Wacht even. We zijn al tien jaar vrienden. Dan kun je mij toch wel laten beginnen?',
+              'We zijn al tien jaar vrienden, hè. Jij weet hoe graag ik zondag wil beginnen.',
             ],
             seconds: 60,
             measure: ['pauses', 'pace'],
-            check: ['coreFirst', 'heldLine', 'thenQuiet'],
+            check: ['coreFirst', 'heldLine', 'calmPace'],
             compare: 'none',
           },
           ask: ['r3'],
@@ -639,16 +641,16 @@ export default {
           id: 'repair',
           title: 'Als je te hard was',
           teach: [
-            'Soms schoot je echt uit. Vraag het eerst na, want vaak viel het mee; waarom, staat in Projecten, in de les “Assertief, niet agressief”.\n\nWas het zo? Zeg dan wat je deed, zonder “maar”, en wat je de volgende keer anders doet. Je sorry gaat over de toon. Het besluit blijft staan.',
+            'Soms schoot je echt uit. Weet je het niet zeker, vraag het dan eerst na. Vaak viel het mee; waarom, staat in Projecten, in de les “Assertief, niet agressief”.\n\nWeet je het wel zeker? Zeg dan sorry en wat je deed, zonder “maar”, en wat je de volgende keer anders doet. Je sorry gaat over de toon. Het besluit blijft staan.',
           ],
           why: [
-            'In een onderzoek met geschreven excuses telde het zwaarst dat je je eigen fout toegeeft, en daarna dat je aanbiedt het goed te maken (Lewicki en collega’s, 2016). Hoe je het hardop zegt, is daar niet getest.',
+            'In een onderzoek beoordeelden mensen geschreven excuses van een verzonnen sollicitant. Het zwaarst telde dat hij zijn fout toegaf, daarna dat hij aanbood het goed te maken (Lewicki en collega’s, 2016). Excuses die je hardop zegt, zijn daar niet getest.',
           ],
           example: {
             kind: 'faded',
             text: 'Dit voorbeeld is verzonnen. Na een verloren wedstrijd zeg je in de kleedkamer tegen Daan: “Jij loopt er ook altijd de kantjes van af.” Het wordt stil. Dinsdag traint hij mee, maar hij zegt niets tegen je.\n\nJe vindt nog steeds dat hij in de tweede helft drie keer bleef staan toen jullie de bal kwijt waren.',
             ask: 'Wat zeg je tegen Daan? En wat laat je weg?',
-            reveal: 'Je pakt hem even apart: “Daan, zondag viel ik tegen je uit waar iedereen bij was. Dat had ik niet moeten doen. De volgende keer kom ik eerst naar jou toe.”\n\nDan ben je stil. Hij mag er iets van vinden.\n\nWat je weglaat: “maar je liep ook niet terug”. Dat punt klopt misschien, en je mag het maken, alleen niet in dezelfde adem. Vraag het later: “Mag ik nog iets zeggen over de tweede helft?”',
+            reveal: 'Je pakt hem even apart: “Daan, zondag viel ik tegen je uit waar iedereen bij was. Dat had ik niet moeten doen, sorry. De volgende keer kom ik eerst naar jou toe.”\n\nDan ben je stil. Hij mag er iets van vinden.\n\nWat je weglaat: “maar je liep ook niet terug”. Dat punt klopt misschien, en je mag het maken, alleen niet in dezelfde adem. Vraag het later: “Mag ik nog iets zeggen over de tweede helft?”',
           },
           ask: ['r4', 'c0'],
         },
@@ -665,7 +667,7 @@ export default {
             '“Waarschijnlijk niet, maar er kan nog veel gebeuren, dus wees er wel.”',
           ],
           answer: '“Je begint op de bank. Ik bel je zo even, dan leg ik uit waarom.”',
-          why: 'Hij vraagt het, dus hij krijgt het antwoord, en een telefoontje omdat het Bas is. “Waarschijnlijk niet” laat hem hopen op iets wat al besloten is.',
+          why: 'Hij vraagt het en jij weet het al, dus hij krijgt het antwoord. “Net als de rest” klinkt eerlijk, maar dan laat je hem wachten op iets wat vaststaat. “Waarschijnlijk niet” geeft hem hoop die er niet is.',
         },
         {
           q: 'Je wilt iets vragen aan een bestuurslid dat de trainingstijden regelt. Welke zinnen waarderen hem zonder dat je jezelf eronder zet? Kies alle juiste antwoorden.',
@@ -685,12 +687,12 @@ export default {
           q: 'Je vraagt een nieuwe teamgenoot of hij zaterdag bardienst doet. Hij kijkt weg en zegt: “Ik zal kijken wat ik kan doen.” Wat zeg je?',
           hint: 'Er zijn twee dingen die hij kan bedoelen. Na welke zin weet je welk van de twee het is?',
           options: [
-            '“Komt zaterdag je slecht uit? Zeg het gerust, dan zoek ik een andere dag.”',
+            '“Komt zaterdag slecht uit? Zeg het gerust, dan zoek ik een andere dag.”',
             '“Top, dan zet ik je op de lijst voor zaterdag. Fijn dat je ons helpt!”',
             '“Wees gewoon direct, dat zijn we hier allemaal. Is het nou ja of nee?”',
             '“Prima, laat maar weten wat het wordt. Ik hoor het wel voor zaterdag.”',
           ],
-          answer: '“Komt zaterdag je slecht uit? Zeg het gerust, dan zoek ik een andere dag.”',
+          answer: '“Komt zaterdag slecht uit? Zeg het gerust, dan zoek ik een andere dag.”',
           why: 'Misschien is dit zijn nee, misschien kijkt hij echt in zijn agenda. Je maakt het makkelijk om nee te zeggen, en dan hoor je het. “Wees gewoon direct” vraagt hem te praten zoals jij.',
         },
         {
@@ -708,7 +710,7 @@ export default {
           why: 'Hij vraagt eigenlijk of jullie vriendschap nog telt. Het beste antwoord zegt ja daarop, en nee op zondag. Begrip voor het balen is ook goed, en bij een speler die je minder kent past dat beter.',
         },
         {
-          q: 'Je denkt dat je op het veld te hard was tegen een teamgenoot. Zet de stappen in de goede volgorde.',
+          q: 'Misschien was je op het veld te hard tegen een teamgenoot, maar je weet het niet zeker. Zet de stappen in de goede volgorde.',
           kind: 'order',
           hint: 'Welke stap heeft geen zin zolang je een andere nog niet hebt gedaan?',
           items: [
@@ -730,13 +732,13 @@ export default {
             '“Ik snauwde tegen je, en dat was niet oké. Zorg jij dat ze zondag schoon zijn?”',
           ],
           answer: '“Ik snauwde tegen je, en dat was niet oké. Zorg jij dat ze zondag schoon zijn?”',
-          why: 'Je geeft toe wat je deed en je vraag blijft overeind. Met “maar je was ze vergeten” krijgt hij je sorry niet. “Als je dat zo hebt ervaren” maakt het zijn probleem.',
+          why: 'Je geeft toe wat je deed en je vraag blijft overeind. Met “maar je was ze vergeten” hoort hij je sorry niet meer. “Als je dat zo hebt ervaren” maakt het zijn probleem.',
         },
       ],
       situation: {
         scene: 'Je vriend Joris vraagt in de groepsapp of hij zondag de penalty’s neemt. Jij hebt Sam gekozen. Vorige week viel je op het veld ook nog tegen Joris uit, en daar hebben jullie het niet over gehad. Je belt hem.',
         ask: 'Wat zeg je? Geef het besluit, en maak goed wat je nog moet goedmaken.',
-        model: 'Joris, ik bel je liever dan dat ik het in de app zet. Sam neemt zondag de penalty’s. (stil) En nog iets anders. Vorige week viel ik tegen je uit op het veld. Dat had ik niet moeten doen. De volgende keer zeg ik het na afloop tegen je. Hoe kwam dat bij jou aan?',
+        model: 'Joris, ik bel je liever dan dat ik het in de app zet. Sam neemt zondag de penalty’s. (stil) En nog iets anders. Vorige week viel ik tegen je uit op het veld. Dat had ik niet moeten doen, sorry. De volgende keer zeg ik het na afloop, als we met z’n tweeën zijn. (stil)',
         rubric: [
           'Het besluit over de penalty’s staat in je eerste zinnen, zonder misschien',
           'Je zegt wat je vorige week deed, zonder “maar”',
```
