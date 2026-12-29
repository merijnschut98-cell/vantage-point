// Model cards of perf.behaviour (what a number does to people, pay, bad news, a blame culture). Sources opened on
// 29 December 2026, not shown in the app. The drawings are all our own.
// No card for the five questions of bonusread (a list, and the page part has it as a table) and none for changing a
// bonus that exists (payround): its steps are the answers to the two questions right after it.
const L = (nl, en) => ({ nl, en });
const OWN = L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing');

export default {
  'perf.behaviour.attention.less': {
    shape: 'behaveday', own: true, by: OWN,
    name: L('Aandacht verschuift', 'Attention moves'),
    alt: L('Twee even lange balken. Met het cijfer op het bord wordt het getelde deel van de dag groter en het niet getelde deel kleiner.', 'Two bars of equal length. With the number on the board the counted part of the day grows and the part not counted shrinks.'),
    draw: { before: 0.4, after: 0.68, first: L('eerst', 'before'), then: L('met het cijfer op het bord', 'with the number on the board'), counted: L('geteld', 'counted'), rest: L('niet geteld', 'not counted'), note: L('de dag wordt niet langer', 'the day gets no longer') },
    parts: [
      [L('Geteld', 'Counted'), L('Met het cijfer op het bord kan er meer tijd dan eerst naar het getelde werk gaan.', 'With the number on the board, more time may go to the work that is counted.')],
      [L('Niet geteld', 'Not counted'), L('Werk dat niemand telt, zoals opruimen, kan dan ongemerkt minder tijd krijgen.', 'Work that nobody counts, such as tidying up, may then quietly get less time.')],
      [L('Een even lange dag', 'The same working day'), L('De dag wordt niet langer. De extra tijd komt dus ergens vandaan.', 'The day gets no longer, so the extra time has to come from somewhere.')],
      [L('Geen vals spel', 'Not cheating'), L('Mensen doen hun werk en volgen wat de leiding belangrijk lijkt te vinden.', 'People do their jobs and follow what management seems to care about.')],
    ],
    work: L('Een archief telt voortaan hoeveel mappen er per dag gescand worden, en dat worden er meer. Gescheurde bladen plakken gebeurt minder vaak. Dat merkt iemand pas weken later.', 'An archive starts counting how many folders are scanned each day, and the number goes up. Torn pages get mended less often. Somebody only notices weeks later.'),
  },

  'perf.behaviour.gaming.goodhart': {
    shape: 'behavesplit', own: true,
    name: L('De wet van Goodhart', 'Goodhart’s law'),
    source: 'https://en.wikipedia.org/wiki/Goodhart%27s_law',
    by: L('Naar Charles Goodhart, 1975, en Marilyn Strathern, 1997; eigen schets, geen meting', 'After Charles Goodhart, 1975, and Marilyn Strathern, 1997; our own sketch, not measured data'),
    alt: L('Schets. Als maatstaf stijgt het cijfer samen met het werk. Als doel stijgt het cijfer verder, terwijl het werk niet beter wordt.', 'A sketch. As a measure, the number rises together with the work. As a target, the number keeps rising while the work gets no better.'),
    draw: { panels: [L('als maatstaf', 'as a measure'), L('als doel', 'as a target')], number: L('het cijfer', 'the number'), work: L('het werk', 'the work') },
    parts: [
      [L('Als maatstaf', 'As a measure'), L('Je gebruikt het cijfer om iets te meten. Gaat het werk beter, dan stijgt het cijfer mee.', 'You use the number to measure something. When the work gets better, the number rises with it.')],
      [L('Als doel', 'As a target'), L('Mensen zoeken de makkelijkste manier om het cijfer te verhogen. Het zegt dan minder over het werk.', 'People look for the easiest way to raise the number. It then tells you less about the work.')],
      [L('Van wie het komt', 'Where it comes from'), L('Goodhart schreef over geldbeleid. De bekende zin over maatstaf en doel is van Strathern.', 'Goodhart wrote about monetary policy. The familiar sentence about measure and target is Strathern’s.')],
    ],
    work: L('Een school telt hoeveel boeken de bibliotheek uitleent. Dat aantal wordt een doel. Nu leent een klas elke vrijdag een stapel, die maandag ongelezen terugkomt.', 'A school counts how many books its library lends out. That count becomes a target. Now one class borrows a stack every Friday and brings it back unread on Monday.'),
  },

  'perf.behaviour.gaming.forms': {
    shape: 'behaveways', own: true, by: OWN,
    name: L('Vier vormen van gaming', 'Four forms of gaming'),
    alt: L('Vier schetsen: werk buiten de periode schuiven, de krenten uit de pap halen, veranderen wat meetelt en cijfers verzinnen.', 'Four sketches: shifting work outside the period, cherry-picking, changing what counts and making figures up.'),
    draw: { top: L('spelen met het cijfer', 'playing the number'), ways: [L('buiten de periode schuiven', 'shifting outside the period'), L('de krenten uit de pap halen', 'cherry-picking'), L('veranderen wat meetelt', 'changing what counts'), L('cijfers verzinnen', 'making figures up')] },
    parts: [
      [L('Buiten de periode schuiven', 'Shifting outside the period'), L('Werk komt net buiten de gemeten tijd te liggen.', 'Work ends up just outside the measured time.')],
      [L('De krenten uit de pap halen', 'Cherry-picking'), L('De lastige klussen blijven liggen.', 'The hard jobs are left lying.')],
      [L('Veranderen wat meetelt', 'Changing what counts'), L('Iemand telt stilletjes anders dan eerst.', 'Someone quietly counts in a different way.')],
      [L('Cijfers verzinnen', 'Making figures up'), L('Iemand vult een getal in dat niet klopt.', 'Someone fills in a figure that is not true.')],
      [L('Waarom mensen dit doen', 'Why people do this'), L('Vaak kunnen ze het werk zelf niet veranderen, terwijl ze het getal toch moeten halen.', 'Often they cannot change the work itself, yet they still have to make the number.')],
    ],
    work: L('Een parkploeg wordt beoordeeld op het aantal gemaaide velden. De hellingen blijven liggen. Vraag dan wat het maaien daar zo lastig maakt.', 'A park crew is judged on the number of fields it mows. The slopes are left. Then ask what makes mowing them so hard.'),
  },

  'perf.behaviour.campbell.safety': {
    shape: 'behavepress', own: true,
    name: L('De wet van Campbell', 'Campbell’s law'),
    source: 'https://en.wikipedia.org/wiki/Campbell%27s_law',
    by: L('Naar Donald T. Campbell, geschreven in 1976, verschenen in 1979; eigen schets', 'After Donald T. Campbell, written in 1976, published in 1979; our own sketch'),
    alt: L('Een klein gewicht drukt op het cijfer en het werk: alles blijft recht. Een zwaar gewicht drukt het cijfer scheef en buigt het werk door.', 'A small weight presses on the number and the work: all stays straight. A heavy weight bends both the number and the work.'),
    draw: { light: L('kleine besluiten', 'small decisions'), heavy: L('belangrijke besluiten', 'important decisions'), number: L('het cijfer', 'the number'), work: L('het werk', 'the work') },
    parts: [
      [L('Kleine besluiten', 'Small decisions'), L('Er hangt weinig van het cijfer af. Niemand hoeft het mooier te maken.', 'Little depends on the number. Nobody needs to make it look better.')],
      [L('Belangrijke besluiten', 'Important decisions'), L('Hoe meer ervan afhangt, hoe groter de druk om het cijfer te vervalsen.', 'The more depends on it, the greater the pressure to corrupt the number.')],
      [L('Het werk', 'The work'), L('Het werk dat je met het cijfer wilde volgen, raakt zelf ook verstoord.', 'The work you wanted to follow with the number gets distorted as well.')],
      [L('Hoe zeker dit is', 'How sure this is'), L('Campbell gaf voorbeelden van de overheid. Het is een patroon, geen natuurwet.', 'Campbell gave examples from government figures. It is a pattern, not a law of nature.')],
    ],
    work: L('Een zwembad beoordeelt badmeesters op het aantal zwemdiploma’s. Er slagen nu ook kinderen die nog niet goed kunnen zwemmen.', 'A pool judges its instructors on the number of swimming certificates. Now some children pass who cannot swim well yet.'),
  },

  'perf.behaviour.campbell.use': {
    shape: 'behavetwouses', own: true,
    name: L('Leren of oordelen', 'Learning or judging'),
    source: 'https://codearcana.com/posts/2018/09/07/a-review-of-measuring-and-managing-performance-in-organizations.html',
    by: L('Naar Robert Austin, 1996; eigen tekening', 'After Robert Austin, 1996; our own drawing'),
    alt: L('Hetzelfde cijfer gaat twee kanten op. Informatief: een loep op het proces. Motiverend: een pijl die mensen één kant op stuurt.', 'The same number goes two ways. Informational: a lens on the process. Motivational: an arrow that steers people one way.'),
    draw: { number: L('hetzelfde cijfer', 'the same number'), left: { name: L('informatief', 'informational'), aim: L('het proces leren kennen', 'getting to know the process') }, right: { name: L('motiverend', 'motivational'), aim: L('sturen wat mensen doen', 'steering what people do') } },
    parts: [
      [L('Informatief meten', 'Informational measurement'), L('Je wilt het proces leren kennen en verbeteren. Het cijfer helpt je daarbij.', 'This is for getting to know the process and improving it. The number helps you do that.')],
      [L('Motiverend meten', 'Motivational measurement'), L('Het cijfer is bedoeld om te sturen wat mensen doen, bijvoorbeeld met een beloning of straf.', 'Here the number is for steering what people do, for instance with a reward or a penalty.')],
      [L('Hetzelfde cijfer', 'The same number'), L('Aan het cijfer zelf zie je niet waarvoor het dient.', 'The number itself does not show what it is for.')],
      [L('Waar het misgaat', 'Where it goes wrong'), L('Stuur je op een cijfer dat niet alles dekt, dan gaan mensen soms het cijfer dienen.', 'If you steer on a number that does not cover everything, people may start serving the number.')],
    ],
    work: L('Een museum meet hoelang mensen bij de kassa wachten. Kiest het daarmee de uren voor een tweede kassa, dan is dat informatief. Krijgt de snelste kassier een bonus, dan is het motiverend.', 'A museum times its ticket queue. Using that to plan a second desk is informational. Giving the fastest cashier a bonus is motivational.'),
  },

  'perf.behaviour.redesign.beside': {
    shape: 'behavecheck', own: true, by: OWN,
    name: L('Drie keer naar hetzelfde werk', 'Three looks at the same work'),
    alt: L('Dezelfde acht klussen, drie keer. Het cijfer telt ze allemaal, het tweede cijfer telt de bijwerking, de steekproef legt een loep op enkele.', 'The same eight jobs, three times. The number counts all, the second number counts the side effect, the spot check puts a lens on a few.'),
    draw: { side: [1, 4, 5], number: L('het cijfer', 'the number'), counts: L('telt elke klus', 'counts every job'), second: L('tweede cijfer', 'second number'), shows: L('telt de bijwerking', 'counts the side effect'), spot: L('steekproef', 'spot check'), sees: L('een paar klussen van dichtbij', 'a few jobs from close by') },
    parts: [
      [L('Het cijfer', 'The number'), L('Het cijfer telt elke klus mee, maar het laat niet zien wat er onderweg misging.', 'It counts every job, but not what went wrong on the way.')],
      [L('Tweede cijfer', 'Second number'), L('Dit telt de bijwerking. Kies de bijwerking die de meeste schade kan doen.', 'This counts the side effect. Pick the side effect that can do the most harm.')],
      [L('Steekproef', 'Spot check'), L('Niet alles past in een cijfer. Daarom bekijkt iemand een paar klussen van dichtbij.', 'Not everything fits in a number. So someone looks at a few jobs from close by.')],
      [L('Geen val', 'Not a trap'), L('Spreek vooraf af wie er kijkt, en vertel dat aan iedereen.', 'Agree beforehand who does the looking, and tell everyone.')],
    ],
    work: L('Schilders tellen hoeveel kozijnen ze per week schilderen. Daarnaast tellen ze hoeveel kozijnen opnieuw moeten. De voorman vertelt vooraf dat hij er af en toe een paar bekijkt.', 'Painters count how many window frames they paint in a week. They also count how many have to be redone. The foreman says beforehand that he will look at a few now and then.'),
  },

  'perf.behaviour.redesign.page': {
    shape: 'behavetrial', own: true, by: OWN,
    name: L('Een proef met een einde', 'A trial with an end'),
    alt: L('Een tijdlijn van start tot einddatum. Halverwege kan de stopregel de proef eerder stoppen. Op de einddatum kies je: houden, aanpassen of stoppen.', 'A timeline from start to end date. On the way the stop rule can end the trial early. On the end date you choose: keep, change or stop.'),
    draw: { start: L('start', 'start'), end: L('einddatum', 'end date'), stop: L('stopregel', 'stop rule'), early: L('eerder stoppen', 'stop early'), choices: [L('houden', 'keep'), L('aanpassen', 'change'), L('stoppen', 'stop')] },
    parts: [
      [L('Einddatum', 'End date'), L('Op die dag kiezen jullie samen of het cijfer blijft, verandert of verdwijnt.', 'On that day you decide together whether the number stays, changes or goes.')],
      [L('Stopregel', 'Stop rule'), L('Vooraf spreek je af bij welke waarneming jullie eerder stoppen, en wie dat besluit.', 'Beforehand you agree what you would have to see to stop early, and who decides that.')],
      [L('Waarom een datum helpt', 'Why a date helps'), L('Er komt toch een dag om te kiezen. Iemand kan dan zonder gezichtsverlies zeggen dat het niet werkt.', 'A day to choose is coming anyway. So someone can say it does not work without losing face.')],
    ],
    work: L('Een tuincentrum telt een maand lang hoeveel schappen één afdeling per uur vult. Vallen er meer dan tien planten per dag om, dan besluit de chef om eerder te stoppen.', 'For one month a garden centre counts how many shelves one section fills per hour. If more than ten plants a day get knocked over, the manager decides to stop early.'),
  },

  'perf.behaviour.fine.daycare': {
    shape: 'behaveweeks', own: true,
    name: L('Te laat, week na week', 'Late, week by week'),
    source: 'https://rady.ucsd.edu/_files/faculty-research/uri-gneezy/fine.pdf',
    by: L('Cijfers van Gneezy en Rustichini, 2000 (Haifa), tabel 1; eigen tekening', 'Figures from Gneezy and Rustichini, 2000 (Haifa), table 1; our own drawing'),
    alt: L('Twintig weken. In crèches met een boete kwamen steeds meer ouders te laat, ook nadat de boete weg was. In crèches zonder boete veranderde weinig.', 'Twenty weeks. In centres with a fine, more and more parents came late, also after the fine had gone. In centres without a fine little changed.'),
    draw: {
      from: 5, to: 16, y: L('ouders te laat', 'parents came late'), x: L('week', 'week'),
      before: L('eerst', 'first'), during: L('met de boete', 'with the fine'), after: L('erna', 'after'),
      fined: { name: L('zes crèches met een boete', 'six centres with a fine'), of: 6, sums: [50, 47, 48, 47, 39, 68, 85, 103, 121, 85, 108, 108, 115, 120, 117, 115, 97, 116, 123, 113] },
      free: { name: L('vier crèches zonder boete', 'four centres without a fine'), of: 4, sums: [37, 36, 48, 39, 27, 38, 37, 43, 36, 42, 33, 35, 37, 37, 47, 31, 27, 38, 30, 37] },
    },
    parts: [
      [L('Zes crèches met een boete', 'Six centres with a fine'), L('Eerst kwamen per crèche zo’n acht ouders per week te laat. Later was dat bijna het dubbele.', 'At first about eight parents a week came late in each centre. In the end that almost doubled.')],
      [L('Erna', 'After'), L('De boete ging in week 17 weer weg. Het aantal daalde in de vier weken erna niet.', 'The fine was dropped in week 17. The number did not fall in the four weeks that followed.')],
      [L('Vier crèches zonder boete', 'Four centres without a fine'), L('Hier kwam nooit een boete. Het aantal veranderde er weinig.', 'These never had a fine. The number changed little there.')],
    ],
    work: L('Een sportclub wil een boete voor wie de bardienst overslaat. Het bestuur telt eerst een maand hoe vaak dat gebeurt. Zonder die telling weet straks niemand wat de boete deed.', 'A sports club wants to fine members who skip bar duty. The board first counts for a month how often that happens. Without that count nobody will know what the fine did.'),
  },

  'perf.behaviour.bonusread.threshold': {
    shape: 'behavethreshold', own: true, by: OWN,
    name: L('Alles of niets', 'All or nothing'),
    alt: L('Geld tegen orders. Tot de uitbetaalgrens is er geen geld, daarboven ineens het hele bedrag. Punt 1 ligt net onder de grens, punt 2 ruim erboven.', 'Money against orders. There is no money up to the payout threshold, then the whole sum at once. Point 1 is just below it, point 2 well above.'),
    draw: { money: L('geld', 'money'), score: L('orders', 'orders'), limit: L('uitbetaalgrens', 'payout threshold'), near: L('net eronder', 'just below it'), above: L('ruim erboven', 'well above it') },
    parts: [
      [L('Uitbetaalgrens', 'Payout threshold'), L('Onder dit punt komt er geen geld. Haalt de ploeg genoeg orders, dan komt ineens het hele bedrag.', 'Below this point there is no money. Reach it, and the whole sum comes at once.')],
      [L('1. Net eronder', '1. Just below it'), L('Een paar extra orders kunnen de ploeg over de grens tillen. Elke order telt hier dus zwaar.', 'A few extra orders can lift the crew over the threshold, so each one matters a lot here.')],
      [L('2. Ruim erboven', '2. Well above it'), L('Het geld is al verdiend. Nog een order verandert het bedrag niet.', 'The money has already been earned. One more order does not change the sum.')],
    ],
    work: L('Verkopers in een winkel krijgen 150 euro als de winkel 90 klantenkaarten uitgeeft. Bij 89 kaarten is de volgende klant 150 euro waard. Bij 120 kaarten levert een nieuwe klant niets extra op.', 'Shop staff get 150 euros if the shop hands out 90 loyalty cards. At 89 cards, the next customer is worth 150 euros. At 120 cards, a new one brings nothing extra.'),
  },

  'perf.behaviour.recognise.work': {
    shape: 'behavelinks', own: true,
    name: L('Hoeveel en hoe goed', 'How much and how well'),
    source: 'https://hillkm.com/EDUC_712/Cerasoli_Nicklin_Ford_2014.pdf',
    by: L('Naar Cerasoli, Nicklin en Ford, 2014; eigen tekening', 'After Cerasoli, Nicklin and Ford, 2014; our own drawing'),
    alt: L('Een dikke pijl van beloning naar hoeveel en van plezier in het werk naar hoe goed. De twee andere pijlen zijn dun.', 'A thick arrow runs from reward to how much, and from enjoying the work to how well. The two other arrows are thin.'),
    draw: { from: [L('beloning', 'reward'), L('plezier in het werk', 'enjoying the work')], to: [L('hoeveel', 'how much'), L('hoe goed', 'how well')], strong: L('voorspelt sterker', 'predicts more strongly') },
    parts: [
      [L('Hoeveel', 'How much'), L('Hoeveel iemand doet, hangt sterker samen met een beloning.', 'How much someone does is linked more strongly to a reward.')],
      [L('Hoe goed', 'How well'), L('Hoe goed iemand het doet, hangt sterker samen met plezier in het werk.', 'How well someone does it is linked more strongly to enjoying the work.')],
      [L('Dikke en dunne pijlen', 'Thick and thin arrows'), L('Een dikke pijl voorspelt sterker. De dunne tellen ook mee.', 'A thick arrow predicts more strongly. The thin ones count too.')],
      [L('Hoe zeker dit is', 'How sure this is'), L('Het is een verband over veel studies samen. Het bewijst niet wat de oorzaak is.', 'It is a link across many studies taken together. It does not prove what causes what.')],
    ],
    work: L('Een zanger krijgt geld per optreden. Dat past bij hoe vaak hij zingt. Hoe mooi hij zingt, hangt eerder samen met het plezier dat hij erin heeft.', 'A singer is paid per show. That fits how often he sings. How beautifully he sings is linked more to how much he enjoys it.'),
  },

  'perf.behaviour.recognise.choose': {
    shape: 'behavefour', own: true, by: OWN,
    name: L('Vier keuzes', 'Four choices'),
    alt: L('Vier plaatjes: munten voor geld, een tekstwolk voor een compliment, een sleutel voor iets oplossen, en iemand die gewoon doorgaat voor niets.', 'Four pictures: coins for money, a speech bubble for a compliment, a spanner for fixing something, and a person carrying on for nothing.'),
    draw: { choices: [L('geld', 'money'), L('een compliment', 'a compliment'), L('iets oplossen', 'fixing something'), L('niets', 'nothing')] },
    parts: [
      [L('Geld', 'Money'), L('Vraag vooraf ook wat er gebeurt als het geld weer stopt.', 'Also ask beforehand what will happen when the money stops again.')],
      [L('Een compliment', 'A compliment'), L('Zeg precies wat iemand deed. Alleen “goed gedaan” zegt weinig.', 'Say exactly what someone did. “Well done” on its own says little.')],
      [L('Iets oplossen', 'Fixing something'), L('Haal weg wat mensen ergert, en zeg dat het door hun melding komt.', 'Take away what annoys people, and say it is thanks to their report.')],
      [L('Niets', 'Nothing'), L('Ook dit is een echte keuze. Niet alles wat goed gaat, vraagt een extraatje.', 'This is a real choice too. Not everything that goes well asks for an extra.')],
    ],
    work: L('De eigenaar van een bakkerij wil zijn ploeg belonen en denkt aan een etentje. Jij laat hem de vier keuzes zien. Hij kiest, jij geeft advies.', 'The owner of a bakery wants to reward his crew and is thinking of a dinner. You show him the four choices. He chooses, you advise.'),
  },

  'perf.behaviour.payround.yours': {
    shape: 'behavehandover', own: true, by: OWN,
    name: L('Jij vertelt, zij beslissen', 'You tell, they decide'),
    alt: L('Jij geeft een blad met drie punten door over een streep. Aan de andere kant beslissen de werkgever en HR over het loon.', 'You pass a page with three points across a line. On the other side the employer and HR decide on pay.'),
    draw: { you: L('jij', 'you'), lines: [L('hoe sterk het cijfer is', 'how sound the number is'), L('wat je verwacht', 'what you expect'), L('wat je niet weet', 'what you do not know')], they: L('de werkgever en HR', 'the employer and HR'), decide: L('beslissen over het loon', 'decide on pay') },
    parts: [
      [L('Hoe sterk het cijfer is', 'How sound the number is'), L('Jij weet hoe het cijfer tot stand komt. Vertel dus ook waar het zwak is.', 'You know how the number comes about. So also tell them where it is weak.')],
      [L('Wat je verwacht', 'What you expect'), L('Vertel wat mensen volgens jou gaan doen, als verwachting.', 'Tell them what you think people will do, and add that it is an expectation.')],
      [L('Wat je niet weet', 'What you do not know'), L('Dan kan iemand anders het uitzoeken.', 'Then someone else can find it out.')],
      [L('De werkgever en HR', 'The employer and HR'), L('Zij beslissen over het loon. De cao en de ondernemingsraad kunnen daar grenzen aan stellen.', 'They decide on pay. The collective agreement and the works council can set limits to that.')],
    ],
    work: L('Een woningcorporatie denkt aan een bonus op korte wachttijd aan de telefoon. Jij vertelt dat bellers die ophangen niet in het cijfer zitten. Hoeveel dat er zijn, weet je niet.', 'A housing association is considering a bonus on short waiting times on the phone. You tell them that callers who hang up are not in the number. How many there are, you do not know.'),
  },

  'perf.behaviour.hidden.reasons': {
    shape: 'behavethoughts', own: true, by: OWN,
    name: L('Vier redenen om te zwijgen', 'Four reasons for silence'),
    alt: L('Vier mensen met elk een gedachte: een boze reactie, een melding die niets oplevert, een collega, en gereedschap om het zelf op te lossen.', 'Four people, each with a thought: an angry reaction, a report that leads nowhere, a colleague, and a tool to fix it themselves.'),
    draw: { reasons: [L('bang voor de reactie', 'fear of the reaction'), L('melden verandert niets', 'reporting changes nothing'), L('trouw aan een collega', 'loyalty to a colleague'), L('eerst zelf oplossen', 'fix it first')] },
    parts: [
      [L('Bang voor de reactie', 'Fear of the reaction'), L('Iemand verwacht een boos gezicht, of is bang dat anderen slecht over hem gaan denken.', 'Someone expects an angry face, or is afraid that others will think badly of him.')],
      [L('Melden verandert niets', 'Reporting changes nothing'), L('Iemand verwacht dat er met het nieuws niets gebeurt.', 'Someone expects that nothing will be done with the news.')],
      [L('Trouw aan een collega', 'Loyalty to a colleague'), L('Iemand wil een ander niet in de problemen brengen.', 'Someone does not want to get another person into trouble.')],
      [L('Eerst zelf oplossen', 'Fix it first'), L('Iemand hoopt dat het weer goed is voordat hij het hoeft te vertellen.', 'Someone hopes it will be all right again before he has to tell anyone.')],
    ],
    work: L('Een bibliothecaris ziet dat nieuwe boeken te laat komen. Ze zegt nog niets, want ze belt eerst zelf de uitgever. Dat is geen kwade wil.', 'A librarian sees that new books will arrive late. She says nothing yet, because she is phoning the publisher herself first. There is no bad intent in that.'),
  },

  'perf.behaviour.hidden.fix': {
    shape: 'behaveroom', own: true, by: L('Eigen schets van Vantage Point, geen meting', 'Our own Vantage Point sketch, not measured data'),
    name: L('Later nieuws, minder ruimte', 'Later news, less room'),
    alt: L('Schets. Een lijn daalt in de tijd: wat er nog kan. Vroeg verteld is er veel mogelijk, laat verteld nog maar weinig.', 'A sketch. A line falls over time: what can still be done. Told early there is a lot, told late only a little.'),
    draw: { room: L('wat er nog kan', 'what can still be done'), early: L('vroeg verteld', 'told early'), late: L('laat verteld', 'told late'), time: L('tijd', 'time') },
    parts: [
      [L('Vroeg verteld', 'Told early'), L('Er is nog veel mogelijk. Iemand kan helpen, de volgorde veranderen of de klant bellen.', 'A lot is still possible. Someone can help, change the order of work or phone the customer.')],
      [L('Laat verteld', 'Told late'), L('Er is weinig meer aan te doen. Vaak kun je alleen nog zeggen dat het misgaat.', 'Little can be done now. Often you can only say that it is going wrong.')],
      [L('Wat er nog kan', 'What can still be done'), L('Dat wordt met de tijd minder. Hoe snel dat gaat, verschilt per geval.', 'This gets less over time. How fast that goes differs from case to case.')],
    ],
    work: L('Een bakker twijfelt om vier uur of zijn meel op tijd komt. Om vier uur kan hij nog meel lenen bij een andere zaak. Om zeven uur is die dicht.', 'At four o’clock a baker doubts whether his flour will arrive in time. At four he can still borrow some from another shop. At seven that shop is closed.'),
  },

  'perf.behaviour.askred.worry': {
    shape: 'behaveasked', own: true,
    name: L('Drie manieren om te vragen', 'Three ways to ask'),
    source: 'https://faculty.wharton.upenn.edu/wp-content/uploads/2018/04/Minson-VanEpps-Yip-Schweitzer.pdf',
    by: L('Cijfers van Minson en collega’s, 2018, studie 3; eigen tekening', 'Figures from Minson and colleagues, 2018, study 3; our own drawing'),
    alt: L('Bij een algemene vraag noemde 8 procent het gebrek, bij een vraag die van goed uitgaat 61 procent, bij een vraag die van een probleem uitgaat 89 procent.', 'Asked a general question, 8 percent named the fault; asked a question assuming all is well, 61 percent; asked one assuming a problem, 89 percent.'),
    draw: { head: L('deel dat het gebrek noemde', 'share who named the fault'), rows: [{ ask: L('“Wat kun je erover vertellen?”', '“What can you tell me about it?”'), share: 8 }, { ask: L('“Er is toch niets mis mee?”', '“There’s nothing wrong with it, is there?”'), share: 61 }, { ask: L('“Wat is er mis mee?”', '“What is wrong with it?”'), share: 89 }] },
    parts: [
      [L('Deel dat het gebrek noemde', 'Share who named the fault'), L('Mensen speelden in een chat dat ze een iPod verkochten die soms vastliep.', 'In a chat, people played the seller of an iPod that sometimes froze.')],
      [L('“Wat kun je erover vertellen?”', '“What can you tell me about it?”'), L('De vraag noemt geen probleem.', 'The question mentions no problem.')],
      [L('“Er is toch niets mis mee?”', '“There’s nothing wrong with it, is there?”'), L('De vraag gaat ervan uit dat het goed is.', 'The question assumes that all is well.')],
      [L('“Wat is er mis mee?”', '“What is wrong with it?”'), L('De vraag gaat uit van een probleem.', 'The question assumes a problem.')],
      [L('Let op', 'Take care'), L('Dit was een nagespeelde verkoop, geen gesprek op een werkvloer.', 'This was a sale acted out for a study, not a talk on a shop floor.')],
    ],
    work: L('Een reisbureau vroeg elke avond: “Klopt alles voor morgen?” Het antwoord was altijd ja. Nu vraagt het: “Waar twijfel je nog over?”', 'A travel agency used to ask every evening: “Is everything right for tomorrow?” The answer was always yes. Now it asks: “What are you still unsure about?”'),
  },

  'perf.behaviour.blame.middle': {
    shape: 'behavetop', own: true, by: OWN,
    name: L('De teamleider in het midden', 'The team leader in the middle'),
    alt: L('Twee keer baas, teamleider en team. Links krijgt de teamleider een uitbrander en kan hij niets beloven. Rechts krijgt hij steun en kan hij veiligheid geven.', 'Boss, team leader and team, twice. On the left he is told off and can promise nothing. On the right he gets support and can give safety.'),
    draw: { who: [L('de baas', 'the boss'), L('de teamleider', 'the team leader'), L('het team', 'the team')], left: [L('uitbrander', 'a telling-off'), L('niets te beloven', 'nothing to promise')], right: [L('steun', 'support'), L('veiligheid', 'safety')] },
    parts: [
      [L('Links: een uitbrander', 'Left: a telling-off'), L('De baas valt uit bij rood. De teamleider heeft zijn team dan niets te beloven.', 'The boss gets angry at red. The team leader then has nothing to promise the team.')],
      [L('Rechts: steun', 'Right: support'), L('De baas helpt bij rood. Dan kan de teamleider zijn team ook veiligheid geven.', 'The boss helps at red. Then the team leader can give safety to the team as well.')],
      [L('Niet één schuldige', 'Nobody to blame'), L('Ook de baas heeft vaak weer iemand boven zich.', 'The boss often has someone above him too.')],
      [L('Vraag aan de teamleider', 'Ask the team leader'), L('“Wat gebeurt er met jou als je team rood meldt?”', '“What happens to you if your team reports red?”')],
    ],
    work: L('De teamleider van een callcenter krijgt elke maandag kritiek op lange wachttijden. Zijn mensen melden storingen pas als hij ernaar vraagt. Hij kan ze niet beloven dat melden veilig is.', 'A call centre team leader is criticised every Monday for long waiting times. His people only report breakdowns when he asks. He cannot promise them that reporting is safe.'),
  },
};
