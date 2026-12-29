// Model cards of perf.behaviour (what a number does to people, pay, bad news, a blame culture). Sources opened on
// 29 December 2026, not shown in the app. The drawings are all our own.
const L = (nl, en) => ({ nl, en });
const OWN = L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing');

export default {
  'perf.behaviour.attention.less': {
    shape: 'behaveday', own: true, by: OWN,
    name: L('Aandacht verschuift', 'Attention moves'),
    alt: L('Twee even lange balken. Met het cijfer op het bord wordt het getelde werk groter en krijgt het niet getelde werk minder.', 'Two bars of equal length. With the number on the board the counted work grows and the work not counted gets less.'),
    draw: { before: 0.4, after: 0.68, first: L('eerst', 'before'), then: L('met het cijfer op het bord', 'with the number on the board'), counted: L('geteld werk', 'counted work'), rest: L('niet geteld', 'not counted'), note: L('de dag wordt niet langer', 'the day gets no longer') },
    parts: [
      [L('Eerst en daarna', 'Before and after'), L('Met het cijfer op het bord gaat meer aandacht naar geteld werk.', 'With the number on the board, more time goes to what is counted.')],
      [L('Niet geteld', 'Not counted'), L('Helpen, opruimen of een mankement melden kan ongemerkt minder worden.', 'Helping a colleague, tidying or reporting a small fault can quietly get less.')],
      [L('Zelfde dag', 'Same day'), L('De dag wordt niet langer: die tijd komt ergens vandaan.', 'The day gets no longer, so time for the counted work comes from somewhere.')],
      [L('Vraag vooraf', 'Ask first'), L('Wat krijgt hierdoor minder tijd? Kun je dat niet missen, spreek dan af hoe je het volgt.', 'What will get less time? If you cannot do without it, agree how to watch it.')],
    ],
    work: L('Een archief telt voortaan gescande mappen per dag. Vooraf spreekt de ploeg af dat beschadigde stukken apart gelegd blijven worden, en wie dat elke week nakijkt.', 'An archive starts counting scanned folders per day. The team agrees beforehand that damaged papers are still set aside, and who checks that every week.'),
  },

  'perf.behaviour.gaming.goodhart': {
    shape: 'behavesplit', own: true,
    name: L('De wet van Goodhart', 'Goodhart’s law'),
    source: 'https://www.damtp.cam.ac.uk/user/mem/papers/LHCE/goodhart.html',
    by: L('Charles Goodhart, 1975; bekende zin van Marilyn Strathern, 1997; eigen tekening', 'Charles Goodhart, 1975; familiar wording by Marilyn Strathern, 1997; our own drawing'),
    alt: L('Zolang een cijfer alleen een maatstaf is, stijgt het samen met het werk. Is het een doel, dan stijgt het cijfer en het werk niet.', 'While a number is only a measure, it rises together with the work. Once it is a target, the number rises and the work does not.'),
    draw: { panels: [L('als maatstaf', 'as a measure'), L('als doel', 'as a target')], number: L('het cijfer', 'the number'), work: L('het werk', 'the work') },
    parts: [
      [L('Als maatstaf', 'As a measure'), L('Een maatstaf is het cijfer waarmee je iets meet. Het beweegt mee met het werk.', 'A measure is the number you use to measure something. It moves with the work.')],
      [L('Als doel', 'As a target'), L('Komt er druk op, dan zoeken mensen de makkelijkste manier om het cijfer te bewegen.', 'Under pressure, people look for the easiest way to move the number.')],
      [L('Wat er gebeurt', 'What happens'), L('Het cijfer en het werk lopen uit elkaar. Het cijfer zegt dan minder.', 'The number and the work drift apart. The number then tells you less.')],
    ],
    work: L('Een school telt uitgeleende boeken in de eigen bibliotheek. Als doel leent een klas elke vrijdag stapels die maandag ongelezen terugkomen.', 'A school counts books lent by its library. Once it is a target, a class borrows stacks every Friday that come back unread on Monday.'),
  },

  'perf.behaviour.gaming.forms': {
    shape: 'behaveways', own: true, by: OWN,
    name: L('Vier vormen van gaming', 'Four forms of gaming'),
    alt: L('Onder de gemeten periode vier vakken: erbuiten schuiven, krenten uit de pap, anders tellen en verzinnen.', 'Below the measured period four boxes: shift outside it, cherry-picking, count differently and make it up.'),
    draw: { top: L('spelen met het cijfer', 'playing the number'), ways: [L('buiten de periode schuiven', 'shift outside the period'), L('krenten uit de pap', 'cherry-picking'), L('anders tellen', 'count differently'), L('cijfers verzinnen', 'make figures up')] },
    parts: [
      [L('Schuiven en verzinnen', 'Shifting and inventing'), L('Men kan werk of fouten buiten de periode schuiven, of cijfers verzinnen.', 'People shift outside the period what went wrong, or simply make figures up.')],
      [L('Kiezen en anders tellen', 'Picking and recounting'), L('Men haalt de krenten uit de pap, of gaat stilletjes anders tellen.', 'People go cherry-picking the easy jobs, or quietly count differently.')],
      [L('Verkeerde prikkel', 'Perverse incentive'), L('Steve Kerr, 1975: je beloont A terwijl je op B hoopt.', 'Steve Kerr, 1975: you reward A while hoping for B.')],
      [L('Waarom', 'Why'), L('Vaak zijn het gewone mensen die het werk niet kunnen veranderen en toch het getal moeten halen.', 'Often they are ordinary people who cannot change the work yet must make the number.')],
    ],
    work: L('Een parkploeg wordt geteld op gemaaide velden. De vlakke velden gaan eerst, de hellingen blijven liggen. Praat over het werk, niet over schuld.', 'A park crew is counted on fields mown. The flat fields go first, the slopes are left. Talk about the work, not about blame.'),
  },

  'perf.behaviour.campbell.work': {
    shape: 'behavechain', own: true,
    name: L('De wet van Campbell', 'Campbell’s law'),
    source: 'https://econpapers.repec.org/RePEc:eee:epplan:v:2:y:1979:i:1:p:67-90',
    by: L('Donald T. Campbell, gepubliceerd in 1979; eigen tekening', 'Donald T. Campbell, published 1979; our own drawing'),
    alt: L('Van boven naar beneden: belangrijke besluiten op een cijfer, meer druk om het te vervalsen, het werk zelf raakt verstoord.', 'From top to bottom: important decisions rest on a number, more pressure to corrupt it, the work itself gets distorted.'),
    draw: { steps: [L('belangrijke besluiten op een cijfer', 'important decisions on a number'), L('meer druk om het te vervalsen', 'more pressure to corrupt it'), L('het werk zelf raakt verstoord', 'the work itself gets distorted')] },
    parts: [
      [L('Besluiten', 'Decisions'), L('Rusten er belangrijke besluiten op een cijfer, voor geld of beoordeling, dan groeit de druk.', 'The more important decisions on a number there are, for money or appraisal, the more pressure.')],
      [L('Druk', 'Pressure'), L('Er komt meer druk om het te vervalsen.', 'There is more pressure to corrupt it.')],
      [L('Verstoring', 'Distortion'), L('Ook het werk zelf raakt verstoord, niet alleen het cijfer.', 'The work itself gets distorted, not just the meaning of the number.')],
      [L('Hoe zeker', 'How sure'), L('Campbell schreef over overheidscijfers en gaf voorbeelden. Het is een patroon, geen natuurwet.', 'Campbell wrote about government figures and gave examples. It is a pattern, not a law of nature.')],
    ],
    work: L('Een zwembad beoordeelt de badmeesters op het aantal gegeven zwemdiploma’s. Lessen worden korter en kinderen slagen die nog niet goed zwemmen.', 'A pool judges its instructors on swimming certificates awarded. Lessons get shorter and children pass who cannot yet swim well.'),
  },

  'perf.behaviour.campbell.use': {
    shape: 'behavetwouses', own: true,
    name: L('Leren of oordelen', 'Learning or judging'),
    source: 'https://dorsethouse.com/books/mmpo.html',
    by: L('Naar Robert Austin, 1996; eigen tekening', 'After Robert Austin, 1996; our own drawing'),
    alt: L('Hetzelfde cijfer gaat twee kanten op: informatief, om van het proces te leren, of motiverend, om te sturen wat mensen doen.', 'The same number goes two ways: informational, to learn about the process, or motivational, to steer what people do.'),
    draw: { number: L('hetzelfde cijfer', 'the same number'), left: { name: L('informatief', 'informational'), aim: L('om het proces te leren kennen', 'get to know the process') }, right: { name: L('motiverend', 'motivational'), aim: L('sturen wat mensen doen', 'steer what people do') } },
    parts: [
      [L('Informatief meten', 'Informational measurement'), L('Je gebruikt het cijfer om het proces te leren kennen en te verbeteren.', 'You use the number to get to know the process and improve it.')],
      [L('Motiverend meten', 'Motivational measurement'), L('Het cijfer moet sturen wat mensen doen, bijvoorbeeld met een beloning of straf.', 'The number is meant to steer what people do, for instance with a reward or penalty.')],
      [L('Vooraf kiezen', 'Choose beforehand'), L('Zeg welke van de twee het is, en alleen als dat klopt. Twijfel je, kies dan leren.', 'Say which of the two it is, and only if true. If unsure, choose learning.')],
    ],
    work: L('Een museum telt de wachttijd bij de kassa. De leiding zegt vooraf: dit is om te zien wanneer het druk is, niemand wordt erop beoordeeld.', 'A museum times the queue at the ticket desk. Management says beforehand: this is to see when it is busy, nobody is appraised on it.'),
  },

  'perf.behaviour.redesign.beside': {
    shape: 'behaveguards', own: true, by: OWN,
    name: L('Cijfer met bewaking', 'A number with guards'),
    alt: L('Bovenaan het cijfer. Links eronder een tweede cijfer dat de bijwerking laat zien, rechts een steekproef op de vloer.', 'At the top the number. Below on the left a second number that shows the side effect, on the right a spot check on the floor.'),
    draw: { number: L('het cijfer', 'the number'), second: L('tweede cijfer', 'second number'), shows: L('laat de bijwerking zien', 'shows the side effect'), spot: L('steekproef', 'spot check'), sees: L('kijkt op de vloer of het klopt', 'looks on the floor if it is true') },
    parts: [
      [L('Tweede cijfer', 'Second number'), L('Kies de bijwerking die het meeste schade doet en tel die ernaast.', 'Pick the side effect that does the most harm and count it too.')],
      [L('Steekproef', 'Spot check'), L('Niet alles past in een cijfer. Iemand kijkt op de vloer of het klopt met wat er staat.', 'Not everything fits in a number. Someone looks on the floor if it is true.')],
      [L('Open afspreken', 'Agree openly'), L('Zeg vooraf wie kijkt, en vertel het aan iedereen. Het is geen val.', 'Say beforehand who checks, and tell everyone. It is not a trap.')],
    ],
    work: L('Schilders tellen geschilderde kozijnen per week. Ernaast staat hoeveel kozijnen terugkomen, en elke vrijdag voelt de voorman aan drie kozijnen.', 'Painters count window frames painted per week. Beside it stands how many come back, and every Friday the foreman feels three frames.'),
  },

  'perf.behaviour.redesign.trial': {
    shape: 'behavetrial', own: true, by: OWN,
    name: L('Een proef met een einde', 'A trial with an end'),
    alt: L('Een tijdlijn van start tot einddatum met halverwege de stopregel. Op de einddatum kies je: houden, aanpassen of stoppen.', 'A timeline from start to end date with the stop rule on the way. On the end date you choose: keep, change or stop.'),
    draw: { start: L('start', 'start'), end: L('einddatum', 'end date'), stop: L('stopregel', 'stop rule'), early: L('eerder stoppen', 'stop early'), choices: [L('houden', 'keep'), L('aanpassen', 'change'), L('stoppen', 'stop')] },
    parts: [
      [L('Proef', 'Trial'), L('Begin met één team. Niemand voert het cijfer meteen voor altijd in.', 'Start with one team. Nobody brings the number in for good at once.')],
      [L('Stopregel', 'Stop rule'), L('Iets waarneembaars dat je vooraf afspreekt. Gebeurt het, dan kun je eerder stoppen en aanpassen.', 'Something observable agreed beforehand. If it happens, you can stop early and adjust.')],
      [L('Einddatum', 'End date'), L('Dan beslis je samen. Zo kan iemand zeggen dat het niet werkt zonder gezichtsverlies.', 'Then you decide together. Someone can say it fails without losing face.')],
    ],
    work: L('Een tuincentrum probeert zes weken lang gevulde schappen per uur te tellen bij één afdeling. Vallen er veel planten om, dan stopt de proef eerder.', 'A garden centre tries counting shelves filled per hour in one section for six weeks. If many plants get knocked over, the trial stops early.'),
  },

  'perf.behaviour.fine.price': {
    shape: 'behaveprice', own: true,
    name: L('Een boete is een prijs', 'A fine is a price'),
    source: 'https://ideas.repec.org/a/ucp/jlstud/v29y2000i1p1-17.html',
    by: L('Gneezy en Rustichini, 2000; eigen tekening', 'Gneezy and Rustichini, 2000; our own drawing'),
    alt: L('Zonder boete is te laat komen vervelend tegenover een leidster. Met boete lijkt het een extra dienst met een prijs.', 'Without a fine, coming late is unkind to a teacher. With a fine it looks like an extra service with a price.'),
    draw: { panels: [{ head: L('zonder boete', 'without a fine'), means: L('vervelend tegenover een leidster', 'unkind to a teacher') }, { head: L('met boete', 'with a fine'), means: L('je betaalt en het mag', 'you pay and it is allowed') }] },
    parts: [
      [L('Zonder boete', 'Without a fine'), L('Te laat komen was vervelend tegenover een leidster. Die moest blijven.', 'Coming late was unkind to a teacher. She had to stay.')],
      [L('Met boete', 'With a fine'), L('In Haifa kwamen daarna meer ouders te laat. Het leek een dienst die je koopt.', 'In Haifa more parents then came late. It looked like a service you buy.')],
      [L('Andere uitleg', 'Other explanation'), L('Ouders leerden dat een boete het ergste was dat kon gebeuren.', 'Parents learned that a fine was the worst that could happen.')],
      [L('Hoe zeker', 'How sure'), L('Eén studie in één stad, en geen van beide verklaringen is bewezen.', 'One study in one city, and neither explanation is proven.')],
    ],
    work: L('Een sportclub wil twee euro vragen voor wie de kantinedienst overslaat. Eerst vraagt iemand: leest een lid dat als “dan koop ik het af”?', 'A sports club wants to charge two euros for skipping bar duty. Someone asks first: will a member read it as “then I buy my way out”?'),
  },

  'perf.behaviour.bonusread.five': {
    shape: 'behaverows', own: true, by: OWN,
    name: L('Vijf vragen aan een bonus', 'Five questions for a bonus'),
    alt: L('Vijf vragen onder elkaar: waarvoor betaalt het, vanaf welke grens, over welke periode, kunnen ze er iets aan doen, wat staat er niet in.', 'Five questions in a column: what does it pay for, from which limit, over which period, can they affect it, what is not in it.'),
    draw: { numbered: true, rows: [L('Waarvoor betaalt het?', 'What does it pay for?'), L('Vanaf welke grens?', 'From which limit?'), L('Over welke periode?', 'Over which period?'), L('Kunnen zij er iets aan doen?', 'Can they affect it?'), L('Wat staat er niet in?', 'What is not in it?')] },
    parts: [
      [L('Waarvoor en vanaf', 'For what, from where'), L('Waarvoor betaalt het? Dat zegt welk werk geld oplevert, de grens wanneer.', 'What does it pay for? That says which work earns money, the limit when.')],
      [L('Periode en invloed', 'Period and influence'), L('Kunnen zij er iets aan doen? En hoe lang duurt één ronde?', 'Can they affect it? And how long is one round?')],
      [L('Niet erin', 'Not in it'), L('Wat de regeling niet telt, kan minder aandacht krijgen.', 'What the scheme does not count may get less attention.')],
      [L('Uit de praktijk', 'From practice'), L('Deze vijf vragen zijn een werkwijze, geen uitkomst van onderzoek.', 'These five questions are a way of working, not a research finding.')],
    ],
    work: L('Verhuizers krijgen extra geld per verhuizing zonder klacht in een maand. Niet geteld: schade die pas later ontdekt wordt.', 'Movers get extra money for each move without a complaint in a month. Not counted: damage that is only found later.'),
  },

  'perf.behaviour.bonusread.threshold': {
    shape: 'behavethreshold', own: true, by: OWN,
    name: L('Alles of niets', 'All or nothing'),
    alt: L('Geld tegen score: nul tot de grens, daarboven ineens het hele bedrag. Punten ver onder, net onder en ruim boven de grens.', 'Money against score: nothing up to the limit, above it the whole sum at once. Points far below, just below and well above.'),
    draw: { money: L('geld', 'money'), score: L('score', 'score'), limit: L('uitbetaalgrens', 'payout threshold'), far: L('ver eronder', 'far below'), near: L('net eronder', 'just below'), above: L('ruim erboven', 'well above') },
    parts: [
      [L('Net eronder', 'Just below'), L('Elke extra order kan de score over de grens tillen, dus daar trekt de grens het hardst.', 'Every extra order can lift the score over the limit, so it pulls hardest.')],
      [L('Ruim erboven', 'Well above'), L('Een extra order levert geen extra geld meer op.', 'One more order brings no extra money.')],
      [L('Ver eronder', 'Far below'), L('Een ploeg kan het opgeven. Dat volgt uit de regel zelf.', 'A crew may give up. That follows from the rule itself.')],
      [L('Nakijken', 'Check it'), L('Wat mensen echt doen, moet je op de vloer nakijken.', 'What people really do, you have to check on the floor.')],
    ],
    work: L('Verkopers in een winkel krijgen 150 euro als de winkel 90 klantenkaarten haalt. Bij 89 wordt er hard geworven, bij 40 nauwelijks.', 'Shop staff get 150 euros if the shop signs up 90 loyalty cards. At 89 they sign people up hard, at 40 hardly at all.'),
  },

  'perf.behaviour.recognise.work': {
    shape: 'behavepredict', own: true,
    name: L('Hoeveel en hoe goed', 'How much and how well'),
    source: 'https://hillkm.com/EDUC_712/Cerasoli_Nicklin_Ford_2014.pdf',
    by: L('Cerasoli, Nicklin en Ford, 2014 (183 studies); eigen tekening', 'Cerasoli, Nicklin and Ford, 2014 (183 studies); our own drawing'),
    alt: L('Twee pijlen: een beloning voorspelt vooral hoeveel iemand doet, plezier in het werk vooral hoe goed.', 'Two arrows: a reward mostly predicts how much someone does, enjoying the work mostly how well.'),
    draw: { note: L('voorspelt vooral', 'mostly predicts'), pairs: [[L('beloning', 'reward'), L('hoeveel', 'how much')], [L('plezier in het werk', 'enjoying the work'), L('hoe goed', 'how well')]] },
    parts: [
      [L('Beloning', 'Reward'), L('Zegt vooral iets over de hoeveelheid, zoals bij werk dat je goed kunt tellen.', 'Says mostly something about quantity, as with work that is easy to count.')],
      [L('Plezier in het werk', 'Enjoying the work'), L('Zegt vooral iets over de kwaliteit: hoe goed iemand het doet.', 'Says mostly something about quality: how well someone does it.')],
      [L('Samen', 'Together'), L('De twee hoeven elkaar niet te bijten.', 'The two need not clash.')],
      [L('Hoe zeker', 'How sure'), L('Een gemiddelde over studies uit school, werk en sport. Het voorspelt, het bewijst geen oorzaak.', 'An average over school, work and sport studies. It predicts; it does not prove cause.')],
    ],
    work: L('Een vertaalbureau kan woorden per dag tellen. Of een tekst echt goed leest, hangt meer af van iemand die plezier heeft in taal.', 'A translation agency can count words per day. Whether a text really reads well depends more on someone who enjoys language.'),
  },

  'perf.behaviour.recognise.choose': {
    shape: 'behavechoice', own: true, by: OWN,
    name: L('Vier keuzes', 'Four choices'),
    alt: L('Telbaar werk kan met geld, iets dat goed ging met een compliment, hinder los je op, gewoon werk vraagt niets.', 'Countable work may get money, something that went well a compliment, a nuisance you fix, ordinary work needs nothing.'),
    draw: { rows: [[L('werk dat goed te tellen is', 'work that is easy to count'), L('geld', 'money')], [L('iets opvallend goeds', 'something notably good'), L('compliment', 'compliment')], [L('hinder in het werk', 'a nuisance'), L('oplossen', 'fix it')], [L('gewoon goed werk', 'ordinary good work'), L('niets extra', 'nothing extra')]] },
    parts: [
      [L('Geld', 'Money'), L('Past bij werk dat goed te tellen is. Let op wat er gebeurt als het stopt.', 'Suits work that is easy to count. Watch what happens when it stops.')],
      [L('Compliment', 'Compliment'), L('Deed iemand iets opvallend goeds, noem dan wat hij deed.', 'When someone did something notably good, name what they did.')],
      [L('Oplossen', 'Fix it'), L('Is er hinder in het werk, haal die dan weg.', 'When there is a nuisance, fix it.')],
      [L('Niets extra', 'Nothing extra'), L('Gewoon goed werk vraagt niets extra. De manager kiest, jij adviseert.', 'Ordinary good work asks for nothing extra. The manager chooses, you advise.')],
    ],
    work: L('Een hoveniersbedrijf ziet dat de bladblazer steeds uitvalt. Geen bonus of taart, maar eerst een nieuwe, en zeg dat de melding hielp.', 'A landscaping firm sees the leaf blower keeps failing. No bonus or cake, but a new one first, and say their report helped.'),
  },

  'perf.behaviour.payround.yours': {
    shape: 'behavesides', own: true, by: OWN,
    name: L('Van jou of niet', 'Yours or not'),
    alt: L('Links wat jij vertelt: hoe sterk het cijfer is, wat je verwacht, wat je niet weet. Rechts wat HR en de werkgever beslissen.', 'Left what you tell: how sound the number is, what you expect, what you do not know. Right what HR and the employer decide.'),
    draw: { left: { head: L('jij vertelt', 'you tell'), items: [L('hoe sterk het cijfer is', 'how sound the number is'), L('wat je verwacht', 'what you expect'), L('wat je niet weet', 'what you do not know')] }, right: { head: L('zij beslissen', 'they decide'), items: [L('het bedrag', 'the sum'), L('wat een eerlijk loon is', 'what a fair wage is'), L('of het mag', 'whether it is allowed')] } },
    parts: [
      [L('Jij vertelt', 'You tell'), L('Je weet hoe het cijfer tot stand komt. Zeg je verwachting als verwachting.', 'You know how the number comes about. State your expectation as an expectation.')],
      [L('Zij beslissen', 'They decide'), L('Het bedrag en wat een eerlijk loon is, zijn aan de werkgever en HR.', 'The sum and what a fair wage is belong to the employer and HR.')],
      [L('Grenzen', 'Limits'), L('Of het mag, hangt ook af van cao en ondernemingsraad.', 'Whether it is allowed also depends on the collective agreement and works council.')],
      [L('Twijfel', 'Doubt'), L('Geen juridisch advies: laat HR dit nakijken en vraag je projectleider.', 'Not legal advice: let HR check and ask your project lead.')],
    ],
    work: L('Een zonnepanelenbedrijf denkt aan een premie op klussen zonder herbezoek. Jij meldt: een herbezoek wordt soms als nieuwe klus geboekt, en hoe vaak weet je niet.', 'A solar panel firm is considering a bonus on jobs without a return visit. You report: a return visit is sometimes booked as a new job, how often you do not know.'),
  },

  'perf.behaviour.payround.existing': {
    shape: 'steps', own: true, by: OWN,
    name: L('Een bonus veranderen', 'Changing a bonus'),
    alt: L('Drie stappen onder elkaar: cijfer op orde, klein deel verschuiven, samen terugkijken.', 'Three steps in a row: get the number right, shift a small part, look back together.'),
    draw: { steps: [{ label: L('op orde', 'get it right'), ask: L('klopt het cijfer?', 'is the number right?') }, { label: L('verschuiven', 'shift'), ask: L('eerst een klein deel', 'a small part first') }, { label: L('terugkijken', 'look back'), ask: L('op een vaste datum', 'on a fixed date') }] },
    parts: [
      [L('Niet zomaar weg', 'Not just away'), L('Mensen rekenen op een bestaande bonus. Ineens schrappen kan output en vertrouwen kosten.', 'People count on an existing bonus. Scrapping it at once can cost output and trust.')],
      [L('Cijfer op orde', 'Get it right'), L('Kijk eerst: klopt het cijfer? Daarna verschuif je eerst een klein deel.', 'First: is the number right? Then you shift a small part first.')],
      [L('Terugkijken', 'Look back'), L('Kijk op een vaste datum samen terug. Dit is één mogelijke volgorde.', 'Look back together on a fixed date. This is one possible order.')],
      [L('Wie beslist', 'Who decides'), L('De werkgever en HR, en de ondernemingsraad kan iets te zeggen hebben.', 'The employer and HR, and the works council may have a say.')],
    ],
    work: L('Een drukkerij betaalt al jaren per pallet, ook als die terugkomt. Eerst wordt geteld wat terugkomt, daarna pas verschuift een klein deel.', 'A printer has paid per pallet for years, even if it comes back. First the returns are counted, only then a small part shifts.'),
  },

  'perf.behaviour.hidden.reasons': {
    shape: 'behaverows', own: true,
    name: L('Vier redenen om te zwijgen', 'Four reasons for silence'),
    by: OWN,
    alt: L('Vier redenen waarom rood niet gemeld wordt: bang voor de reactie, melden verandert niets, trouw aan een collega, eerst zelf oplossen.', 'Four reasons why red is not reported: fear of the reaction, reporting changes nothing, loyalty to a colleague, fixing it first.'),
    draw: { head: L('waarom rood niet gemeld wordt', 'why red is not reported'), rows: [L('bang voor de reactie', 'fear of the reaction'), L('melden verandert niets', 'reporting changes nothing'), L('trouw aan een collega', 'loyalty to a colleague'), L('eerst zelf oplossen', 'fixing it first')] },
    parts: [
      [L('Rood', 'Red'), L('Een cijfer of status buiten de afspraak. De vraag is waarom rood niet gemeld wordt.', 'A number or status outside what was agreed. The question is why red is not reported.')],
      [L('Gewone redenen', 'Ordinary reasons'), L('Bijvoorbeeld het gevoel “melden verandert niets”, of de wens het eerst zelf oplossen.', 'For instance the feeling that reporting changes nothing, or fixing it first.')],
      [L('Hoe zeker', 'How sure'), L('Een indeling uit de praktijk, geen wet. Iemand kan twee redenen tegelijk hebben.', 'A way of sorting from practice, not a law. Someone can have two at once.')],
      [L('Onderzoek', 'Research'), L('In een kleine studie met 40 medewerkers werd het vaakst genoemd: bang om slecht over te komen.', 'In a small study of 40 employees, fear of looking bad was named most.')],
    ],
    work: L('Een kok merkt dat de koelcel te warm is en zegt niets: hij wil eerst zelf de deur repareren.', 'A cook notices the cold store is too warm and says nothing: he wants to fix the door himself first.'),
  },

  'perf.behaviour.askred.worry': {
    shape: 'behavebubbles', own: true,
    name: L('Twee soorten vragen', 'Two kinds of question'),
    by: L('Naar proeven van Minson en collega’s, 2018; eigen tekening', 'After experiments by Minson and colleagues, 2018; our own drawing'),
    source: 'https://econpapers.repec.org/RePEc:eee:jobhdp:v:147:y:2018:i:c:p:76-93',
    alt: L('Op “Alles goed?” volgt een snel ja. Op “Wat baart je zorgen?” volgt na even stil een concreet punt.', '“All well?” gets a quick yes. “What worries you?” gets a concrete point after a short silence.'),
    draw: { pairs: [{ ask: L('“Alles goed?”', '“Everything all right?”'), gets: L('een snel ja', 'a quick yes') }, { ask: L('“Waar maak je je zorgen over?”', '“What worries you?”'), gets: L('even stil, dan een punt', 'a pause, then a point') }] },
    parts: [
      [L('Ja-vraag', 'Yes question'), L('Op “Alles goed?” volgt een snel ja. Wie twijfelt, moet je eerst tegenspreken.', '“Everything all right?” gets a quick yes. Someone in doubt would have to contradict you.')],
      [L('Open en concreet', 'Open and concrete'), L('“Waar maak je je zorgen over?” Wacht daarna: even stil, dan een punt.', '“What worries you?” Then wait: a pause, then a point.')],
      [L('Hoe zeker', 'How sure'), L('Getest bij onderhandelingen en sollicitaties, niet op werkvloeren.', 'Tested in negotiations and job interviews, not on shop floors.')],
      [L('Let op', 'Mind'), L('Vraag je zo naar iets zeldzaams, dan vindt men de vrager minder prettig.', 'Ask that way about something rare and the asker is liked less.')],
    ],
    work: L('Een reisbureau vraagt de avond vóór een groepsreis niet “Klopt alles?” maar “Wat kan er morgen misgaan?”, en wacht.', 'The evening before a group trip, a travel agent does not ask “All in order?” but “What could go wrong tomorrow?”, and waits.'),
  },

  'perf.behaviour.askred.call': {
    shape: 'behaveroom', own: true, by: OWN,
    name: L('Bellen bij twijfel', 'Phone when in doubt'),
    alt: L('Van eerste twijfel tot zekerheid wordt de ruimte om nog iets te doen kleiner. Bellen bij de twijfel, niet pas bij zekerheid.', 'From first doubt to certainty the room to act shrinks. Phone at the doubt, not only once certain.'),
    draw: { room: L('wat er nog kan', 'what can still be done'), doubt: L('eerste twijfel', 'first doubt'), sure: L('zeker', 'certain'), early: L('bel nu', 'phone now'), late: L('dan is het laat', 'by then it is late') },
    parts: [
      [L('Eerste twijfel', 'First doubt'), L('Spreek af dat mensen dan al bellen. Zeg: bel nu, ook als het meevalt.', 'Agree that people phone at the first doubt. Say: phone now, even if it turns out fine.')],
      [L('Voor niets', 'For nothing'), L('Een keer voor niets bellen is prima. Zeg dat hardop, anders wacht men.', 'A call for nothing is fine. Say so aloud, or people will wait.')],
      [L('Zeker', 'Certain'), L('Wacht iemand tot het vaststaat, dan is het laat. Wat er nog kan, is dan weinig.', 'If someone waits for certainty, by then it is late: what can still be done is little.')],
    ],
    work: L('Een bakker twijfelt om vier uur of het meel op tijd komt. Hij belt meteen, en de chef kan bij een andere zaak lenen.', 'At four a baker doubts the flour will arrive in time. He phones at once, and the chef can borrow from another shop.'),
  },

  'perf.behaviour.blame.middle': {
    shape: 'behavelevels', own: true, by: OWN,
    name: L('De leider in het midden', 'The leader in the middle'),
    alt: L('Drie lagen onder elkaar: de baas, de teamleider, het team. Wat de teamleider van boven krijgt bij rood, geeft hij naar beneden door.', 'Three levels: the boss, the team leader, the team. What the team leader gets from above at red he passes down.'),
    draw: { who: [L('de baas', 'the boss'), L('de teamleider', 'the team leader'), L('het team', 'the team')], arrows: [L('uitbrander of steun bij rood', 'a telling-off or support at red'), L('veiligheid, of niet', 'safety, or not')] },
    parts: [
      [L('De baas', 'The boss'), L('Een uitbrander of steun bij rood komt van boven en bepaalt veel.', 'A telling-off or support at red comes from above and matters a lot.')],
      [L('Het team', 'The team'), L('Het team krijgt veiligheid, of niet, afhankelijk van wat de teamleider zelf krijgt.', 'The team gets safety, or not, depending on what the team leader gets.')],
      [L('Vraag', 'Ask'), L('Wat gebeurt er met jou als je team rood meldt?', 'What happens to you if your team reports red?')],
      [L('Niet van jou', 'Not yours'), L('Steun van boven regel jij niet. Vraag eerst of je het mag doorgeven.', 'Support from above is not yours to arrange. First ask if you may pass it on.')],
    ],
    work: L('Een teamleider van een callcentrum krijgt elke maandag kritiek op rode wachttijden. Daarna zwijgt zijn ploeg over uitval.', 'A call centre team leader is criticised every Monday over red waiting times. After that his crew keeps quiet about outages.'),
  },
};
