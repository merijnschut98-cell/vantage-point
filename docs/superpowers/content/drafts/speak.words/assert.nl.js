// speak.words (NL), onderwerp "Assertief zonder hard" (assert): vier lessen, Basis tot Expert.
// Bronnen, keuzes en twijfels: assert.README.md. Contract: docs/superpowers/content/briefs/speak-words-contract.md.
export default {
  lessons: [
    {
      id: 'speak.words.tone',
      gist: 'Zeg wat je ziet, wat dat betekent en wat je wilt: dan ben je helder zonder hard te zijn.',
      title: 'Zacht, hard of helder',
      pre: [
        {
          q: 'Een collega levert jou elke week cijfers. Ze zijn nu voor de tweede week op rij te laat. Na welke zin weet ze wat er mis is en wat jij van haar wilt?',
          hint: 'Stel dat jij de collega bent. Na welke zin hoef je niets meer te vragen?',
          options: [
            '“Sorry dat ik weer zeur, maar kan het misschien iets eerder?”',
            '“Ze kwamen twee keer op woensdag. Stuur je ze voortaan dinsdag?”',
            '“Dit is de tweede keer. Ik wil dat je dit serieuzer neemt.”',
            '“Ik vind het jammer dat dit zo loopt. Zo schiet het rapport niet op.”',
          ],
          answer: '“Ze kwamen twee keer op woensdag. Stuur je ze voortaan dinsdag?”',
          why: 'Hier staan een feit en een wens in, met een dag erbij. In de andere zinnen hoort ze wel dat je niet blij bent, maar ze moet raden wat je precies wilt.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Eén verzoek, drie versies',
          teach: [
            'Zacht: “Sorry, misschien kun je de cijfers iets eerder sturen, als dat lukt?” Hard: “Je bent weer te laat. Zo kan ik niet werken.” Helder: “De cijfers kwamen twee keer op woensdag. Stuur je ze voortaan dinsdag?”\n\nBij zacht hoort ze geen verzoek. Bij hard hoort ze een aanval. Bij helder hoort ze wat er is en wat je wilt.\n\nWat assertief precies is, staat in Projecten, in de les “Assertief, niet agressief”. Hier ga je het zeggen.',
          ],
          why: [
            'Te weinig en te veel vallen allebei op. Oud-collega’s van MBA-studenten noemden bij zwakke punten het vaakst hoe iemand voor zichzelf opkwam: ongeveer even vaak te slap als te fel (Ames, 2008).',
          ],
          ask: ['r0'],
        },
        {
          id: 'build',
          title: 'Wat ik zie, denk en wil',
          teach: [
            'Met één zin ertussen is de heldere versie compleet.\n\nWat ik zie: iets wat de ander kan nakijken. “De cijfers kwamen twee keer op woensdag.”\nWat ik denk: wat dat betekent voor het werk, niet wat je van de ander vindt. “Dan krijg ik het rapport donderdag niet af.”\nWat ik wil: één ding dat de ander kan doen. “Stuur je ze voortaan dinsdag?”\n\nIn Projecten heet dit “feit, visie, verzoek”. De volgorde komt uit ervaring en is geen wet. Ze helpt vooral als je boos bent.',
          ],
          why: [
            'Over een feit worden jullie het snel eens. Begin je met je oordeel, dan gaat het gesprek eerst over de vraag of dat oordeel klopt, en komt je verzoek niet meer aan de beurt.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'warm',
          title: 'Helder mag warm zijn',
          teach: [
            'Helder is niet hetzelfde als kaal. Warm word je door iets wat waar is: een naam, een bedankje voor iets wat iemand echt deed, een vraag in plaats van een bevel.\n\n“Sorry” en “misschien” klinken aardig, maar in een verzoek maken ze vooral kleiner wat je vraagt.',
          ],
          why: [
            'Wie bang is om hard te klinken, haalt vaak het verzoek weg. Dan is de zin nog steeds niet warm, en de ander weet niet meer wat je wilt.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Teamleider Ruud vult het bord voor de dagstart vaak niet in.\n\nEerste idee: “Ruud, dat bord is weer leeg, zo heeft het geen zin.” Dat is een verwijt.\n\nWat ik zie: “Ruud, het bord was maandag en dinsdag om acht uur leeg.”\nWat ik denk: “Dan zoeken we in de dagstart naar de cijfers en hebben we geen tijd voor de storing.”\nIets warms dat waar is: “Vorige week stond alles erop, en toen waren we in tien minuten klaar.”\nWat ik wil: “Wil jij het morgen voor acht uur invullen?”\n\nHet verzoek komt als laatste. Dan weet Ruud waar hij op kan antwoorden.',
          },
          ask: ['r2'],
        },
        {
          id: 'hear',
          title: 'Hoor het verschil',
          teach: [
            'Lees de drie versies hardop, met een korte stilte bij elk streepje. Speel ze een beetje: bij zacht mag je aarzelen, bij hard mag je bozig zijn.\n\nLees de heldere versie daarna rustig, alsof je iemand de weg wijst. Klinkt hij toch als een verwijt? Laat de woorden dan staan en verander je tempo.',
          ],
          why: [
            'Op papier lijken hard en helder soms op elkaar. Het verschil hoor je pas als je ze zelf achter elkaar zegt, in je eigen stem.',
          ],
          voice: {
            kind: 'read',
            text: 'Zacht. | Sorry, ik weet dat je het druk hebt, | maar misschien kun je de cijfers iets eerder sturen, | als dat lukt? | Hard. | Je bent weer te laat met de cijfers. | Zo kan ik niet werken. | Helder. | De cijfers kwamen twee keer op woensdag. | Dan krijg ik het rapport donderdag niet af. | Stuur je ze voortaan dinsdag?',
            seconds: 60,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'clearEnd', 'heardBack'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'own',
          title: 'Nu jouw eigen zinnen',
          teach: [
            'Kies iets wat je deze week echt van iemand op je werk wilt. Weet je niets? Neem dan dit: een collega gebruikt je meetformulier, maar vult de tijden niet in.\n\nZeg het in drie zinnen: wat ik zie, wat ik denk, wat ik wil. Zet vóór je verzoek één warme zin die waar is. Neem het twee keer op, en houd de tweede korter.',
          ],
          why: [
            'Wat je zelf bedenkt, onthoud je gemiddeld beter dan wat je alleen leest. Dat bleek uit 86 studies met geheugentaken (Bertsch en collega’s, 2007). Of het ook helpt in een gespannen gesprek, is daar niet gemeten.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat collega’s zeggen: “Zeg gewoon wat je nodig hebt, dan kan ik er iets mee.”',
      recall: [
        {
          q: 'Drie mensen willen dat het gereedschap na de dienst terug op het bord hangt. Koppel elke zin aan wat de ploeg hoort.',
          kind: 'match',
          hint: 'Zeg elke zin hardop en bedenk wat jij als eerste zou terugzeggen.',
          pairs: [
            ['“Zullen we eens nadenken over het gereedschap?”', 'Zacht: er is geen duidelijk verzoek'],
            ['“Ruimen jullie hier ooit iets op?”', 'Hard: we krijgen een verwijt'],
            ['“Er lagen vanmorgen vier sleutels op de werkbank. Hangen jullie ze straks terug?”', 'Helder: we weten wat er lag en wat we doen'],
          ],
          why: 'De eerste zin klinkt aardig, maar niemand hoeft er iets mee. De tweede lokt een verdediging uit. De derde noemt iets wat je kunt nakijken en vraagt één ding.',
        },
        {
          q: 'Een logistiek medewerker bracht een pallet te laat. Je wilt dat hij meewerkt en zegt: “De pallet stond om kwart over zes nog in het magazijn. … Zet je hem morgen om zes uur bij de lijn?” Welke zin past het best op de puntjes?',
          hint: 'Stel dat jij die medewerker bent. Bij welke zin wil je helpen, en bij welke wil je jezelf verdedigen?',
          options: [
            '“Jij vindt op tijd leveren niet zo belangrijk.”',
            '“Dat gaat hier wel vaker mis, heb ik gemerkt.”',
            '“Ik hoop dat je begrijpt waarom ik dit vraag.”',
            '“Dan kan de lijn een kwartier lang niet starten.”',
          ],
          answer: '“Dan kan de lijn een kwartier lang niet starten.”',
          why: 'Zo hoort hij waarom het uitmaakt: zonder die pallet staat de lijn stil. Zeg je dat hij op tijd leveren niet belangrijk vindt, dan gaat het over hem. Hij gaat zich verdedigen, en jullie praten niet meer over de pallet.',
        },
        {
          q: 'Je hebt voor je analyse de storingslijst van een operator nodig. Welke zin is de beste: helder én warm?',
          kind: 'best',
          hint: 'Zoek twee dingen in dezelfde zin: weet ze wat ze moet doen, en voelt ze zich gezien?',
          options: [
            '“Fatma, sorry, ik weet dat je het druk hebt. Zou je me misschien je lijst kunnen sturen, als het uitkomt?”',
            '“Fatma, ik heb je lijst nodig voor de grafiek van vanmiddag. Stuur je hem voor twaalf uur naar mij?”',
            '“Fatma, door jouw lijst van gisteren vonden we die sensor. Stuur je die van vannacht voor twaalf uur?”',
            '“Fatma, je bent echt een topper, zonder jou lukt het hier niet! Ik hoor wel wanneer je tijd hebt voor de lijst.”',
          ],
          answer: '“Fatma, door jouw lijst van gisteren vonden we die sensor. Stuur je die van vannacht voor twaalf uur?”',
          close: '“Fatma, ik heb je lijst nodig voor de grafiek van vanmiddag. Stuur je hem voor twaalf uur naar mij?”',
          why: 'Ze hoort wat haar lijst opleverde en wat je vandaag wilt. De zin over de grafiek is ook helder en prima als je haast hebt, maar er zit niets in over haar werk. “Topper” klinkt warm, maar het verzoek is weg.',
        },
        {
          q: 'Je oefent hardop een verzoek aan een collega: “Stuur je de cijfers voortaan dinsdag?” In de opname klinkt het als een verwijt. Wat probeer je als eerste?',
          hint: 'Kijk bij elke optie wat er met je verzoek gebeurt.',
          options: [
            'Dezelfde zin trager zeggen, met een rustig einde',
            'Er “sorry” voor zetten, dan klinkt de zin vriendelijker',
            'Dinsdag weglaten, zodat het verzoek minder streng is',
            'Er een langere uitleg over de cijfers bij geven',
          ],
          answer: 'Dezelfde zin trager zeggen, met een rustig einde',
          why: 'Het verwijt zit in hoe je het zegt. Haal je de dag weg of zet je er “sorry” voor, dan klinkt het misschien zachter, maar weet de ander ook minder goed wat je wilt.',
        },
        {
          q: 'Je wilt de collega aanspreken die het ochtendoverleg opent. In je proefopname hoor je: “Het overleg begon drie keer te laat. We komen niet meer aan de acties toe. Dit moet echt beter.” Wat verbeter je?',
          hint: 'Loop de drie zinnen langs. Bij welke zin weet de ander morgen nog niet wat hij moet doen?',
          options: [
            'De laatste zin: vraag om iets concreets, zoals “Open jij het morgen om half negen?”',
            'De eerste zin: zeg liever “best vaak”, want een getal klinkt al snel als een verwijt',
            'De tweede zin: laat weg wat jij ervan vindt, want dat lokt een discussie uit',
            'Het begin: zeg eerst dat je weet hoe druk hij het heeft, dan luistert hij beter',
          ],
          answer: 'De laatste zin: vraag om iets concreets, zoals “Open jij het morgen om half negen?”',
          why: '“Dit moet beter” is een wens zonder opdracht. Het getal kun je juist houden: “drie keer” kan hij nakijken, “best vaak” niet.',
        },
      ],
      practice: [
        {
          q: 'Je wilt een probleem bespreken en begint met wat je zelf hebt gezien of gehoord, niet met wat je ervan vindt. Welke zinnen kun je daarvoor gebruiken? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Bij welke zinnen kun je samen naar iets toe lopen of iets openen om het te controleren?',
          options: [
            '“Het overleg van dinsdag liep twintig minuten uit.”',
            '“Het team heeft de laatste weken geen zin in het werk.”',
            '“Op het formulier zijn twee vakken leeg.”',
            '“Je luistert niet naar wat wij hier zeggen.”',
            '“Jullie zaten vanaf het begin niet op dit project te wachten.”',
          ],
          answers: ['“Het overleg van dinsdag liep twintig minuten uit.”', '“Op het formulier zijn twee vakken leeg.”'],
          why: 'Een tijd en een leeg vak kun je nakijken. “Geen zin in het werk” en “je luistert niet” zijn conclusies, en waar iemand op zat te wachten kun je niet zien.',
        },
      ],
      situation: {
        scene: 'Een collega past voor de tweede keer jullie slides aan op de avond voor een presentatie bij de klant, zonder het te zeggen. Vanmorgen zag je het pas toen je al voor de groep stond: drie slides waren anders. De slide over de planning was wel beter geworden.',
        ask: 'Zeg het tegen haar in drie of vier zinnen: wat je zag, wat het betekende en wat je wilt.',
        model: 'Vanmorgen zag ik voor de groep dat er drie slides anders waren. Daardoor raakte ik mijn verhaal even kwijt. Ik vind het fijn dat je meekijkt, en de slide over de planning is echt beter geworden. Bel je me voortaan even voordat je iets verandert?',
        rubric: [
          'Je begint met iets wat zij kan nakijken',
          'Je vraagt één ding dat zij de volgende keer kan doen',
          'Je bent warm met iets wat waar is, niet met “sorry”',
        ],
      },
      sayIt: 'Zeg één verzoek van deze week drie keer hardop: zacht, hard en helder. Zeg daarna wat er in de heldere versie anders is.',
      terms: [
        { term: 'wat ik zie', def: 'Een feit dat de ander zelf kan nakijken, zoals een tijd, een aantal of een leeg vak.' },
        { term: 'wat ik wil', def: 'Eén ding dat de ander kan doen, het liefst met een dag of tijd erbij.' },
        { term: 'helder', def: 'De ander weet na je zin wat er is en wat je van hem vraagt.' },
      ],
    },
    {
      id: 'speak.words.ask',
      gist: 'Vraag met wie, wat en wanneer, weiger met een hoorbaar nee, en houd daarna je mond.',
      title: 'Eén vraag, één nee',
      pre: [
        {
          q: 'Aan het eind van een overleg zeg je: “Iemand moet de storingslijst nog nalopen.” Een week later is er niets gebeurd. Wat ontbrak vooral in je zin?',
          hint: 'Stel dat je zelf in dat overleg zat. Wat dacht je toen je deze zin hoorde?',
          options: [
            'Waarom de storingslijst zo belangrijk is',
            'Een bedankje, zodat mensen het graag doen',
            'Een naam: niemand wist dat het over hem ging',
            'Een uitleg over hoe je zo’n lijst naloopt',
          ],
          answer: 'Een naam: niemand wist dat het over hem ging',
          why: 'Bij “iemand” kijkt iedereen naar een ander. Een reden of een bedankje is aardig, maar dan is er nog steeds niemand die begint. Een dag erbij helpt ook.',
        },
      ],
      parts: [
        {
          id: 'question',
          title: 'Wie, wat, wanneer',
          teach: [
            'Een verzoek past in één zin als er drie dingen in zitten: wie, wat en wanneer.\n\n“Kunnen we eens naar de storingslijst kijken?” klinkt vriendelijk, maar niemand hoeft iets te doen. “Karin, vul jij de storingslijst van lijn 2 voor donderdag twaalf uur aan?” is net zo vriendelijk, en nu kan Karin ja of nee zeggen. Bij allebei weet je of de lijst er donderdag ligt.',
          ],
          why: [
            'Een open zin schuift het werk naar de ander: die moet nu raden of je iets vraagt, aan wie en voor wanneer. Raadt hij verkeerd, dan merken jullie dat pas als het te laat is.',
          ],
          ask: ['r0'],
        },
        {
          id: 'refuse',
          title: 'Een nee dat je hoort',
          teach: [
            'Ook een nee past in één zin: iets vriendelijks dat waar is, een duidelijk niet, en hooguit één reden. “Leuk dat je mij vraagt, maar ik doe dit niet, want vrijdag moet mijn rapport af.”\n\n“Dat wordt lastig” is voor jou een nee en voor de ander een misschien.\n\nWaarom één reden genoeg is en hoe je iets anders aanbiedt, staat in Projecten, in de les “Nee zeggen en een ruil aanbieden”.',
          ],
          why: [
            'We denken dat een nee harder aankomt dan het doet. Dat bleek bij afgeslagen uitnodigingen onder vrienden en partners, vaak in bedachte situaties (Givi en Kirk, 2023). Dat is geen werk, maar ga wel na of je angst klopt.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Projectleider Els vraagt of jij donderdag notulen maakt in een overleg waar je niet bij hoort.\n\nEerste poging: “Eh, ik moet even kijken, het is best druk.” Els hoort: misschien.\nTweede poging: “Daar ben ik niet voor.” Els hoort het nee, maar ook een deur die dichtslaat.\nDerde poging: “Goed dat je het op tijd vraagt. Ik maak de notulen niet, want donderdag loop ik mee met de avondploeg.”\n\nDaarna zeg je niets meer. Els knikt: “Dan vraag ik Peter.”',
          },
          ask: ['r1'],
        },
        {
          id: 'quiet',
          title: 'En dan stil',
          teach: [
            'Je hebt het gevraagd, of je hebt nee gezegd. Doe nu je mond dicht en tel tot drie.\n\nHet voelt alsof er nog iets bij moet: “…maar als het niet uitkomt, snap ik het hoor.” Met die paar woorden haal je je eigen zin weer weg. De ander was gewoon aan het nadenken.\n\nWat stilte verder kan doen, staat in “Stilte als instrument”, in de module over je stem.',
          ],
          why: [
            'Uit de praktijk, niet uit onderzoek: mensen reageren vaak op wat je het laatst zei. Is dat je verzoek, dan krijg je daar antwoord op. Is dat je excuus, dan praten jullie over je excuus.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'both',
          title: 'Eén keer vragen, één keer weigeren',
          teach: [
            'Zeg twee zinnen hardop, in één opname.\n\nEerst een verzoek: vraag een collega om iets wat je deze week nodig hebt. Wie, wat, wanneer. Tel daarna drie tellen in je hoofd.\n\nDan een nee: een andere collega vraagt of jij vrijdag zijn presentatie overneemt. Dat doe je niet. Eén zin, en weer drie tellen.',
          ],
          why: [
            'De stilte is het lastigste stuk, en die oefen je niet door erover te lezen. In je opname zie je of je hem liet staan of toch weer opvulde.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['thenQuiet', 'noShrink', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r3'],
        },
        {
          id: 'player',
          title: 'Nee tegen een speler',
          teach: [
            'Nu een ronde Echte situaties. Eén keer over je team: een speler vraagt iets, en jouw antwoord is nee.\n\nBedenk eerst één vriendelijk ding dat waar is. Zeg het dan in één zin, en wees stil. Meer voorbereiding heb je niet nodig.',
          ],
          why: [
            'Bij een teamgenoot wil je ook gewoon aardig gevonden worden, en dan sluipt er snel een misschien in. In één zin is daar geen plek voor.',
          ],
          drill: { id: 'real', promptId: 'captain:c11' },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort in projecten: “Zeg maar gewoon nee, dan weet ik dat ik verder moet zoeken.”',
      recall: [
        {
          q: 'Joost is teamleider van lijn 3. Van zijn lijn heb je vrijdagochtend om tien uur de omsteltijden nodig, voor een presentatie. Je wilt er zeker van zijn dat ze er dan liggen. Wat zeg je?',
          hint: 'Stel dat je Joost bent. Weet je na deze zin wat je op je lijstje zet?',
          options: [
            '“Joost, lukt het om deze week de omsteltijden van lijn 3 eens te laten klokken?”',
            '“Joost, laat jij de omsteltijden van lijn 3 klokken en stuur je ze vrijdag voor tien uur?”',
            '“Joost, ik moet vrijdag om tien uur cijfers van jullie lijn hebben. Kun je daar iets mee?”',
            '“Kan iemand van jullie de omsteltijden van lijn 3 voor vrijdag tien uur klokken?”',
          ],
          answer: '“Joost, laat jij de omsteltijden van lijn 3 klokken en stuur je ze vrijdag voor tien uur?”',
          why: 'Wie, wat en wanneer zitten erin. In de andere zinnen valt er steeds één weg: de tijd (“deze week eens”), het wat (“cijfers”) of het wie (“iemand”). “Iemand” is de drukste collega die er is: hij krijgt alles en komt aan niets toe.',
        },
        {
          q: 'Een collega vraagt of jij een extra workshop geeft. Na welke antwoorden weet hij dat je het niet doet? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel dat hij heel graag een ja wil horen. Bij welke antwoorden kan hij dat nog?',
          options: [
            '“Die workshop wordt lastig deze maand.”',
            '“Leuk idee, maar deze workshop geef ik niet.”',
            '“Ik weet nog niet of dat gaat lukken.”',
            '“Die neem ik er niet bij. Vraag het Sanne eens.”',
            '“Eigenlijk zit mijn week al behoorlijk vol.”',
          ],
          answers: ['“Leuk idee, maar deze workshop geef ik niet.”', '“Die neem ik er niet bij. Vraag het Sanne eens.”'],
          why: 'In deze twee zinnen staat wat je niet doet. “Lastig” en “behoorlijk vol” gaan over je agenda. Hij kan dan denken dat je het toch doet als hij het nog eens vraagt.',
        },
        {
          q: 'Je vraagt een planner of ze de orderlijst voor morgen negen uur stuurt. Ze kijkt naar haar scherm en zegt drie tellen niets. Je hebt die lijst echt om negen uur nodig. Wat doe je?',
          hint: 'Wat is zij in die drie tellen waarschijnlijk aan het doen?',
          options: [
            'Zeggen dat overmorgen ook nog kan, zodat ze ruimte heeft',
            'Nog eens uitleggen waar je de orderlijst voor nodig hebt',
            'Vragen of ze je wel gehoord heeft, want ze kijkt weg',
            'Even niets zeggen, tot zij zelf reageert op je vraag',
          ],
          answer: 'Even niets zeggen, tot zij zelf reageert op je vraag',
          why: 'Ze kijkt waarschijnlijk of het past. Bied je nu overmorgen aan, dan geef je je deadline weg voordat zij iets heeft gevraagd. Is het echt lang stil, vraag dan: “Lukt dat?”',
        },
        {
          q: 'Een collega vraagt een week van tevoren of jij vrijdag zijn rondleiding overneemt. Je zit vol, en je geeft ook niet graag rondleidingen. Welk nee is vriendelijk en ook waar?',
          hint: 'Leg elke zin naast wat je echt vindt. Klopt hij dan nog?',
          options: [
            '“Fijn dat je er zo vroeg bij bent, maar ik neem hem niet over, want vrijdag zit ik vol.”',
            '“Ik had het heel graag gedaan, maar ik neem hem niet over, want vrijdag zit ik vol.”',
            '“Vraag me de volgende keer gerust weer, maar ik neem hem niet over, want ik zit vol.”',
            '“Vrijdag zit ik vol, dus ik neem hem niet over, en rondleidingen zijn niets voor mij.”',
          ],
          answer: '“Fijn dat je er zo vroeg bij bent, maar ik neem hem niet over, want vrijdag zit ik vol.”',
          why: 'Hij was er vroeg bij, dus dat mag je zeggen. “Ik had het heel graag gedaan” klinkt warm, maar het is niet waar, en dan vraagt hij het je weer. Dat rondleidingen niets voor je zijn is eerlijk, maar het is een tweede reden en er zit niets vriendelijks bij.',
        },
        {
          q: 'Jij maakt als captain de opstelling. Een speler wil een maand niet trainen, maar wel elke wedstrijd spelen. Dat sta je niet toe, maar je wilt hem wel bij het team houden. Wat is het beste antwoord in één zin?',
          kind: 'best',
          hint: 'Stel dat hij jouw zin vanavond aan een teamgenoot navertelt. Wat zegt hij dan?',
          options: [
            '“Lastig, kun je anders om de week komen, dan kijken we het even aan?”',
            '“Ik snap het wel, maar de anderen zullen het niet eerlijk vinden, denk ik.”',
            '“Ik wil je er graag bij hebben, maar wie een maand niet traint, stel ik niet op.”',
            '“Nee, dat gaat niet, want wie niet meetraint, speelt bij ons ook niet mee.”',
          ],
          answer: '“Ik wil je er graag bij hebben, maar wie een maand niet traint, stel ik niet op.”',
          close: '“Nee, dat gaat niet, want wie niet meetraint, speelt bij ons ook niet mee.”',
          why: 'Twee antwoorden zijn een duidelijk nee. In het beste hoort hij ook dat je hem erbij wilt hebben, en dat was je doel. Het korte nee past als hij blijft aandringen. Met “de anderen vinden” schuif je jouw besluit af op het team.',
        },
      ],
      practice: [
        {
          q: 'Je vraagt of weigert iets en plakt er nog een zinnetje achter. Wat richt elk zinnetje aan?',
          kind: 'match',
          hint: 'Bedenk per zinnetje wat de ander er nu mee kan doen wat eerst niet kon.',
          pairs: [
            ['“…als het je uitkomt, hoor.”', 'Je deadline is weg'],
            ['“…sorry dat ik zo moeilijk doe.”', 'Een gewoon nee wordt een fout van jou'],
            ['“…want ik moet ook nog naar Breda, en mijn laptop is traag.”', 'De ander kan je redenen gaan oplossen'],
          ],
          why: 'Elk zinnetje is aardig bedoeld en haalt toch iets weg van wat je net zei. Stil zijn kost minder moeite en houdt je zin heel.',
        },
      ],
      situation: {
        scene: 'Vrijdagmiddag. De kwaliteitsmanager van je klant vraagt of jij maandag om zeven uur de introductie voor drie nieuwe operators geeft. Dat hoort niet bij je opdracht, en maandag ben je bij een andere klant.',
        ask: 'Zeg nee in één zin. Vraag haar daarna in één zin om de afkeurcijfers van deze week, die jij dinsdag nodig hebt.',
        model: 'Mooi dat je ze goed wilt laten starten, maar ik geef die introductie niet, want maandag zit ik bij een andere klant. (stil) Ik heb ook een vraag aan jou: stuur jij me de afkeurcijfers van deze week voor dinsdag negen uur? (stil)',
        rubric: [
          'In je nee zit “niet” of “nee”, met hooguit één reden',
          'In je vraag zitten wie, wat en wanneer',
          'Na beide zinnen ben je stil, zonder excuus',
        ],
      },
      sayIt: 'Bedenk een verzoek dat je deze week kreeg en liever had geweigerd. Zeg het nee alsnog hardop, in één zin, en tel dan tot drie.',
      terms: [
        { term: 'verzoek in één zin', def: 'Een vraag waarin je hoort wie het doet, wat hij doet en wanneer het klaar is.' },
        { term: 'hoorbaar nee', def: 'Een zin waarin staat wat je niet doet, zodat de ander geen misschien kan horen.' },
      ],
    },
    {
      id: 'speak.words.hold',
      gist: 'Dringt iemand aan, erken dan wat hij zegt en herhaal je grens; verander alleen van antwoord als er iets nieuws is.',
      title: 'Blijven staan',
      pre: [
        {
          q: 'Een collega vroeg je om hulp en je hebt vriendelijk nee gezegd. Even later vraagt hij het weer, zonder iets nieuws. Je wilt bij je nee blijven en geen ruzie krijgen. Wat doe je?',
          hint: 'Bedenk bij elke optie wat hij daarna zou kunnen terugzeggen.',
          options: [
            'Een nieuwe reden geven, zodat hij ziet dat het echt niet kan',
            'Je nee herhalen, in andere woorden en op dezelfde toon',
            'Een klein stukje toegeven, zodat het tussen jullie goed blijft',
            'Je nee steviger zeggen, zodat hij merkt dat je het meent',
          ],
          answer: 'Je nee herhalen, in andere woorden en op dezelfde toon',
          why: 'Er is niets veranderd, dus je antwoord ook niet. Een nieuwe reden is een nieuw punt om over te praten, en een klein stukje toegeven leert hem dat nog eens vragen helpt.',
        },
      ],
      parts: [
        {
          id: 'repeat',
          title: 'Erken, herhaal, stop',
          teach: [
            'Iemand dringt aan. Dan doe je drie dingen. Je erkent één ding dat hij zegt: “Ik hoor dat je ermee zit.” Je herhaalt je grens in andere woorden: “Deze maand komt er bij mij niets bij.” En je stopt.\n\nErkennen is niet hetzelfde als toegeven. Je laat merken dat het is aangekomen.\n\nGeef geen nieuwe reden. En let op je toon: die blijft net zo vriendelijk als de eerste keer. Dit is ervaring uit de praktijk, geen getest recept.',
          ],
          why: [
            'Een tweede nee is vervelender om te zeggen dan het eerste. In onderzoek zeiden mensen die een keer hadden geweigerd, daarna vaker ja op een nieuw verzoek dan de vrager dacht (Newark, Flynn en Bohns, 2014).',
          ],
          whyMore: [
            'De onderzoekers denken dat het door dat ongemak komt: iemand twee keer teleurstellen voelt slecht. Het ging om mensen die hulp vroegen, niet om een baas die werk verdeelt. Weet je dat het ongemak komt, dan hoef je er niet naar te luisteren.',
          ],
          ask: ['r0'],
        },
        {
          id: 'choose',
          title: 'Blijven, ruilen of aanpassen',
          teach: [
            'Blijven staan is niet altijd goed. Vraag jezelf af: hoor ik iets nieuws, of hetzelfde met meer druk?\n\nHetzelfde met meer druk, zoals een compliment, “toe nou” of “iedereen doet het”: blijf staan.\nEr kan iets anders weg of schuiven: ruil.\nEr komt een feit bij waardoor je reden of je plan niet meer klopt: pas je antwoord aan.\n\nHoe je een ruil opbouwt, staat in Projecten, in de les “Nee zeggen en een ruil aanbieden”. Hier gaat het om de keuze.',
          ],
          why: [
            'Wie nooit van antwoord verandert, luistert niet. Wie bij elke zucht verandert, heeft geen grens. Het verschil zit in wat de ander erbij zegt, niet in hoe hard hij het zegt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'shift',
          title: 'Voorbeeld: Marco wil twee uur',
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Vrijdag om tien uur geef je een workshop van vier uur aan de ploeg van Marco. Hij vraagt of het in twee uur kan. Je zegt vriendelijk nee: in twee uur vinden jullie wel oorzaken, maar geen oplossing.\n\nMarco dringt aan: “Vier uur is wel echt lang, hoor.” En even later: “O ja, om twaalf uur gaat de lijn weer draaien. Dan moet de halve ploeg terug naar de machine.”',
            ask: 'Welke van zijn twee zinnen verandert je antwoord, en wat zeg je dan?',
            reveal: '“Echt lang” is dezelfde vraag met meer druk. Daar blijf je staan. De lijn die om twaalf uur draait, is nieuw: de halve ploeg is er dan niet meer.\n\nZeg hardop dat je van antwoord verandert, en waardoor: “Dat wist ik niet. Dan doen we vrijdag twee uur voor de oorzaken en dinsdag twee uur voor de oplossing.”\n\nJe grens was de tijd die het werk nodig heeft. Die vier uur blijven staan. Alleen het rooster verandert.',
          },
          ask: ['r2'],
        },
        {
          id: 'manager',
          title: 'Je manager vraagt het twee keer',
          teach: [
            'Nu hardop. Je hebt drie klanten en je week zit vol. Je hebt vooraf besloten: er komt deze maand geen klant bij.\n\nJe manager zegt iets, en jij antwoordt. Dan zegt hij nog iets, en jij antwoordt weer. Erken wat hij zegt, herhaal je grens in andere woorden, en wees stil.\n\nZei je eerst toch ja of misschien? Herstel het in je tweede antwoord: “Ik was te snel. Het past niet, dus ik doe het niet.” Ook dat is blijven staan.',
          ],
          why: [
            'In je hoofd klinkt een tweede nee tegen je manager al snel brutaal. Zeg je hem hardop, dan hoor je dat hij ook rustig kan klinken. Dat wil je weten voordat het echt is.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Ik heb een mooie klant voor je: een bakkerij die vastloopt in de planning. Ik dacht meteen aan jou. Doe jij die erbij?',
              'Het is maar één dag per week, hoor. En ik heb al gezegd dat er maandag iemand langskomt.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['heldLine', 'thenQuiet', 'calmPace'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'third',
          title: 'En de derde keer?',
          teach: [
            'Vraagt hij het een derde keer, dan helpt herhalen vaak niet meer. Misschien zit er iets achter. Vraag ernaar: “Je vraagt het nu voor de derde keer. Wat gebeurt er als het niet lukt?”\n\nKijk daarna wie erover beslist. Je manager gaat over je uren, dus leg de keuze bij hem: “Vier klanten krijg ik niet goed gedaan. Welke van de drie draag ik dan over?”\n\nHij mag dus kiezen. Jouw grens is dat je niet doet alsof alles past.',
          ],
          why: [
            'Uit de praktijk, niet uit onderzoek: wie blijft vragen, heeft soms een zorg die hij nog niet noemde. Zolang jij die niet kent, praat hij over zijn probleem en jij over je agenda.',
          ],
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat managers zeggen: “Zeg liever nu dat het niet past dan over drie weken dat het niet af is.”',
      recall: [
        {
          q: 'Een collega wil dat je woensdag aan zijn offerte meewerkt. Je zei al nee. Hij zegt: “Kom op, het is zo gedaan, en jij bent er zo goed in.” Je wilt bij je nee blijven en de sfeer goed houden. Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Kijk bij elke zin wat hij nu nog kan voorstellen.',
          options: [
            '“Woensdag ben ik de hele dag in de fabriek, en mijn laptop doet het ook niet goed.”',
            '“Ik heb net gezegd dat het niet gaat. Vraag het dus alsjeblieft aan een ander.”',
            '“Oké, stuur hem maar door, dan kijk ik er woensdag tussendoor wel even naar.”',
            '“Dank je, dat is fijn om te horen. Woensdag werk ik niet mee aan de offerte.”',
          ],
          answer: '“Dank je, dat is fijn om te horen. Woensdag werk ik niet mee aan de offerte.”',
          close: '“Ik heb net gezegd dat het niet gaat. Vraag het dus alsjeblieft aan een ander.”',
          why: 'Je neemt het compliment aan en je grens blijft hetzelfde. “Ik heb net gezegd” is ook een duidelijk nee, maar klinkt als een standje; dat past pas als hij echt niet ophoudt. Met de fabriek en de laptop geef je hem twee dingen om op te lossen: “Dan mag je mijn laptop wel lenen.”',
        },
        {
          q: 'Je geeft in april geen extra workshop, want dan moet het rapport voor je klant af. Je collega dringt aan. Koppel wat hij zegt aan wat jij doet.',
          kind: 'match',
          hint: 'Vraag je bij elke zin af of het rapport in april nog steeds in de weg zit.',
          pairs: [
            ['“Toe nou, bij jou zijn ze altijd zo enthousiast.”', 'Je blijft bij je nee'],
            ['“En als Lisa twee hoofdstukken van je overneemt?”', 'Je praat over een ruil'],
            ['“Je klant heeft net gebeld: het rapport mag in juni.”', 'Je past je antwoord aan'],
          ],
          why: 'Een compliment verandert niets aan april. Neemt Lisa werk over, dan schuift er iets en kun je praten. Schuift het rapport naar juni, dan is je reden weg.',
        },
        {
          q: 'Een collega vroeg je een paar keer om een extra analyse. Je zei nee, omdat het verzamelen van de data twee dagen kost. Nu blijkt dat de data er al is, dus je wilt het toch doen. Hij mag alleen niet leren dat aandringen bij jou helpt. Wat zeg je?',
          hint: 'Wat leert hij van jouw zin voor de volgende keer dat jij nee zegt?',
          options: [
            '“De data is er al, dat wist ik niet. Dan doe ik de analyse, en heb je hem donderdag.”',
            '“Vooruit dan, omdat jij het bent. Maar dit is echt de laatste keer dat ik dit zo doe.”',
            '“Oké, je hebt gewonnen. Ik had er ook niet zo moeilijk over moeten doen, sorry.”',
            '“Goed, ik doe het toch. Je hebt het nu een paar keer gevraagd, dus het zal nodig zijn.”',
          ],
          answer: '“De data is er al, dat wist ik niet. Dan doe ik de analyse, en heb je hem donderdag.”',
          why: 'Hij hoort dat een feit je antwoord veranderde. Zeg je dat hij het vaak genoeg vroeg, dan leert hij dat aandringen bij jou werkt. En sorry hoeft niet: je eerste nee klopte met wat je toen wist.',
        },
        {
          q: 'Je manager wil dat je een extra klant aanneemt. Je zei nee, want je week zit vol. Hij zegt: “Maar ik heb die klant beloofd dat er maandag iemand langskomt.” Wat verandert dat aan je nee?',
          hint: 'Je reden was een volle week. Wat doet zijn zin met die reden?',
          options: [
            'Veel: de klant heeft een belofte gekregen, en die gaat voor',
            'Veel: hij is mijn manager, dus het besluit is al genomen',
            'Weinig: mijn week blijft vol, maar ik denk mee over wie kan',
            'Weinig: hij heeft het zelf beloofd, dus hij lost het maar op',
          ],
          answer: 'Weinig: mijn week blijft vol, maar ik denk mee over wie kan',
          why: 'Hij beloofde dat er iemand komt, niet dat jij komt. Je week is nog even vol, dus je reden geldt nog. Hij zit wel met een probleem. Vraag dus: “Zullen we kijken wie er maandag kan gaan?” Zo help je hem en blijft je nee staan.',
        },
        {
          q: 'Je hebt drie klanten en je week zit vol. Je manager, die je werk verdeelt, wil er een bakkerij bij. Je zei al twee keer vriendelijk nee. Nu zegt hij: “Ik heb hier niemand anders voor.” Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Bedenk bij elk antwoord wat jullie daarna tegen elkaar zouden zeggen.',
          options: [
            '“Ik heb het nu twee keer uitgelegd. Vraag het alsjeblieft aan een collega met meer ruimte.”',
            '“Dan moet er iets van mijn lijst af. Wat mag er blijven liggen, zodat de bakkerij erin past?”',
            '“Ik hoor dat het je hoog zit. Mijn week is deze maand vol, dus de bakkerij neem ik er niet bij.”',
            '“Goed, dan doe ik het. Ik kijk in het weekend wel hoe ik de andere drie klanten op tijd red.”',
          ],
          answer: '“Dan moet er iets van mijn lijst af. Wat mag er blijven liggen, zodat de bakkerij erin past?”',
          close: '“Ik hoor dat het je hoog zit. Mijn week is deze maand vol, dus de bakkerij neem ik er niet bij.”',
          why: 'Hij verdeelt je werk, dus laat hem kiezen wat er blijft liggen. Zo ziet hij wat de bakkerij kost. Vriendelijk nee zeggen was goed toen hij het de tweede keer vroeg, maar nu zeggen jullie steeds hetzelfde. Werk je het weekend door, dan ziet hij niet dat het niet past.',
        },
      ],
      practice: [
        {
          q: 'Een collega vraagt of je zijn klus overneemt. Dat doe je niet. Hij vraagt het nog twee keer, zonder dat er iets nieuws bij komt. In welke volgorde geef je deze antwoorden?',
          kind: 'order',
          hint: 'Hoor in elke zin hoe vaak hij het al gevraagd heeft.',
          items: [
            '“Leuk dat je mij vraagt, maar ik doe dit niet.”',
            '“Ik snap dat het vervelend is. Ik neem het er niet bij.”',
            '“Je komt er steeds op terug. Wat gebeurt er als het niet lukt?”',
          ],
          why: 'De eerste keer zeg je gewoon nee. De tweede keer laat je merken dat je hem begrijpt, en je antwoord blijft hetzelfde. Vraagt hij het weer, dan zoek je uit wat erachter zit. Begin je met die vraag, dan denkt hij dat je nog ja kunt zeggen.',
        },
      ],
      situation: {
        scene: 'De productieleider van je klant wil dat je donderdag de resultaten van de proef laat zien. De meting loopt tot en met maandag, dus jij zei: dinsdag. Hij zegt: “Kom op, een tussenstand is ook goed. En donderdag is de directeur er toevallig.”',
        ask: 'Is dit druk of iets nieuws? Kies of je blijft staan, ruilt of aanpast, en zeg het hardop.',
        model: 'Fijn dat de directeur er is, dat wil ik ook gebruiken. De resultaten geef ik dinsdag, want de meting loopt tot en met maandag. Donderdag kan ik wel in vijf minuten laten zien wat we meten en waarom. Zet jij me op de agenda?',
        rubric: [
          'Je erkent dat het moment met de directeur iets waard is',
          'Je grens blijft staan: geen resultaten voordat de meting klaar is',
          'Je biedt iets aan wat donderdag wel eerlijk kan',
        ],
      },
      sayIt: 'Denk aan de laatste keer dat je na aandringen toch ja zei. Zeg je tweede nee nu hardop: erken, herhaal in andere woorden, en stop.',
      terms: [
        { term: 'erkennen', def: 'Hardop laten merken dat je hoorde wat de ander zegt, zonder dat je toegeeft.' },
        { term: 'grens', def: 'Wat jij wel en niet doet. Je hoeft hem niet te bewijzen, wel duidelijk te zeggen.' },
        { term: 'nieuw feit', def: 'Informatie waardoor je reden of je plan niet meer klopt. Een compliment is dat niet.' },
      ],
    },
    {
      id: 'speak.words.rank',
      gist: 'Houd de boodschap voor iedereen even duidelijk, en pas de plek, de tijd en je toon aan de persoon aan.',
      title: 'Captain van je vrienden',
      pre: [
        {
          q: 'Je bent captain, en je vriend begint zondag op de bank. Je vertelt het hem. Wat doe je hetzelfde als bij iedere andere speler?',
          hint: 'Stel dat twee spelers later naast elkaar leggen hoe het ging. Welk verschil is dan niet eerlijk?',
          options: [
            'De toon: even zakelijk als bij spelers die je amper kent',
            'De plek: in de kleedkamer, waar het hele team bij is',
            'De uitleg: heel kort, anders lijkt het een voorkeur',
            'De boodschap: het besluit zelf, en hoe duidelijk je het zegt',
          ],
          answer: 'De boodschap: het besluit zelf, en hoe duidelijk je het zegt',
          why: 'Het besluit is voor iedereen hetzelfde. De toon, de plek en de tijd die je neemt mogen verschillen. Doe je tegen een vriend zakelijk, dan kan dat voor hem als straf voelen.',
        },
      ],
      parts: [
        {
          id: 'friend',
          title: 'Je vriend op de bank',
          teach: [
            'Je vriend hoort twee mensen tegelijk: de captain en zijn maat. De boodschap is voor hem even duidelijk als voor ieder ander. De rest pas je aan: de plek, de tijd die je neemt, hoe je hem aanspreekt.\n\nDus voor zondag, onder vier ogen, en met het besluit in je eerste zin: “Bas, je begint zondag op de bank. Ik wilde dat je het van mij hoorde.”\n\nVraagt hij waarom? Geef dan één eerlijke reden. En begin niet met tien minuten over iets anders: hij merkt het toch.',
          ],
          why: [
            'Maak je de boodschap zachter omdat hij je vriend is, dan denkt hij dat er nog iets te regelen valt. En het team ziet dat vrienden een andere captain krijgen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'above',
          title: 'Iemand die boven je staat',
          teach: [
            'Bij het bestuur van de club beslis jij niet: je vraagt. Waardeer iets wat waar is, en zeg dan als gelijke wat je nodig hebt. “Dank dat je de velden elk jaar rond krijgt. Wij willen op donderdag trainen. Kan dat vanaf februari?”\n\nZeg niet: “Jij weet het vast beter.” Dan is je vraag al kleiner voordat hij hem hoort.\n\nBen je het oneens met iemand boven je? Daarover gaat in Projecten de les “Het oneens zijn met iemand die hoger staat”.',
          ],
          why: [
            'Hoe stevig je moet zijn, hangt af van de situatie. Mensen die vonden dat hun manager dat goed aanvoelde, vonden hem ook effectiever (Ames, 2008). Dat zijn oordelen, geen gemeten resultaten.',
          ],
          ask: ['r1'],
        },
        {
          id: 'indirect',
          title: 'Als iemand het anders zegt',
          teach: [
            'Sommige mensen zeggen nee met een omweg. “Zondag wordt misschien lastig” kan dan gewoon nee zijn.\n\nWie hints gewend is, kan in een rechtstreekse zin boosheid horen. Wie rechtstreeks praat, kan de hint missen. Dan denken jullie allebei dat het duidelijk was.',
            'Wees dus zacht in de vorm en helder in de kern, onder vier ogen. En controleer twee dingen.\n\nWat hij bedoelt: “Begrijp ik goed dat je zondag niet kunt?”\nHoe jij overkwam: “Klonk dat strenger dan ik bedoelde?”\n\nBij een klant of collega werkt het net zo.',
          ],
          why: [
            'Bij Amerikanen, vooral MBA-studenten, hing het van de plek af: op het werk letten ze minder op hints dan daarbuiten. Bij Koreanen en Chinezen was dat verschil er niet (Sanchez-Burks en collega’s, 2003). Over jouw teamgenoot zegt zo’n gemiddelde weinig.',
            'Je kunt aan iemands achtergrond niet zien hoe hij praat. Eén korte vraag vertelt je meer dan een regel over een land.',
          ],
          ask: ['r2'],
        },
        {
          id: 'bas',
          title: 'Zeg het tegen je vriend',
          teach: [
            'Nu hardop. Je hebt besloten: je vriend Bas begint zondag op de bank. Hij weet het nog niet, en jullie lopen samen naar de fietsen.\n\nGeef het besluit in je eerste zin. Hij reageert, en jij antwoordt nog een keer. Neem serieus wat hij zegt over jullie vriendschap, en blijf bij je besluit.\n\nZei je eerst toch ja of misschien? Herstel het in je tweede antwoord: “Ik had het meteen moeten zeggen: je begint op de bank.”',
          ],
          why: [
            'Bij een vriend gebruikt de ander geen argument, maar jullie band. Dat raakt je meer dan een goede reden. Heb je het één keer hardop geoefend, dan herken je dat moment.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Hé, captain! Zondag tegen de koploper, ik heb er zo’n zin in. Ik begin gewoon, toch?',
              'We zijn al tien jaar vrienden, hè. Jij weet hoe graag ik zondag wil beginnen.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'heldLine', 'calmPace'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'repair',
          title: 'Als je te hard was',
          teach: [
            'Soms schoot je echt uit. Weet je het niet zeker, vraag het dan eerst na. Vaak viel het mee; waarom, staat in Projecten, in de les “Assertief, niet agressief”.\n\nWeet je het wel zeker? Zeg dan sorry en wat je deed, zonder “maar”, en wat je de volgende keer anders doet. Je sorry gaat over de toon. Het besluit blijft staan.',
          ],
          why: [
            'In een onderzoek beoordeelden mensen geschreven excuses van een verzonnen sollicitant. Het zwaarst telde dat hij zijn fout toegaf, daarna dat hij aanbood het goed te maken (Lewicki en collega’s, 2016). Excuses die je hardop zegt, zijn daar niet getest.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Na een verloren wedstrijd zeg je in de kleedkamer tegen Daan: “Jij loopt er ook altijd de kantjes van af.” Het wordt stil. Dinsdag traint hij mee, maar hij zegt niets tegen je.\n\nJe vindt nog steeds dat hij in de tweede helft drie keer bleef staan toen jullie de bal kwijt waren.',
            ask: 'Wat zeg je tegen Daan? En wat laat je weg?',
            reveal: 'Je pakt hem even apart: “Daan, zondag viel ik tegen je uit waar iedereen bij was. Dat had ik niet moeten doen, sorry. De volgende keer kom ik eerst naar jou toe.”\n\nDan ben je stil. Hij mag er iets van vinden.\n\nWat je weglaat: “maar je liep ook niet terug”. Dat punt klopt misschien, en je mag het maken, alleen niet in dezelfde adem. Vraag het later: “Mag ik nog iets zeggen over de tweede helft?”',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat teamgenoten zeggen: “Ik baalde, maar ik had het liever van jou dan van het lijstje aan de muur.”',
      recall: [
        {
          q: 'Zaterdagmiddag appt Bas, je vriend: “Speel ik morgen vanaf het begin?” Je hebt besloten dat hij op de bank begint. Wat stuur je terug?',
          hint: 'Wat weet Bas na jouw bericht, en waar rekent hij vanavond nog op?',
          options: [
            '“Dat hoor je morgen in de kleedkamer, net als de rest van het team.”',
            '“Je begint op de bank. Ik bel je zo even, dan leg ik uit waarom.”',
            '“Ik had je graag laten beginnen, maar het liep dit keer wat anders.”',
            '“Waarschijnlijk niet, maar er kan nog veel gebeuren, dus wees er wel.”',
          ],
          answer: '“Je begint op de bank. Ik bel je zo even, dan leg ik uit waarom.”',
          why: 'Hij vraagt het en jij weet het al, dus hij krijgt het antwoord. “Net als de rest” klinkt eerlijk, maar dan laat je hem wachten op iets wat vaststaat. “Waarschijnlijk niet” geeft hem hoop die er niet is.',
        },
        {
          q: 'Je wilt iets vragen aan een bestuurslid dat de trainingstijden regelt. Welke zinnen waarderen hem zonder dat je jezelf eronder zet? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kijk bij elke zin over wie van jullie twee hij eigenlijk gaat.',
          options: [
            '“Dank dat je de tijden weer voor augustus rond had.”',
            '“Sorry dat ik je lastigval, jij hebt wel wat beters te doen.”',
            '“Door jouw rooster kon ik iedereen op tijd inlichten.”',
            '“Ik ben maar captain, dus jij weet het vast beter.”',
            '“Vorig jaar heb je snel een veld voor ons geregeld. Dat hielp.”',
          ],
          answers: ['“Dank dat je de tijden weer voor augustus rond had.”', '“Door jouw rooster kon ik iedereen op tijd inlichten.”', '“Vorig jaar heb je snel een veld voor ons geregeld. Dat hielp.”'],
          why: 'Deze drie noemen iets wat hij echt deed. De andere twee gaan over jou, en maken je vraag alvast onbelangrijk. Beleefd klinkt dat wel, maar hij heeft er niets aan.',
        },
        {
          q: 'Je vraagt een nieuwe teamgenoot of hij zaterdag bardienst doet. Hij kijkt weg en zegt: “Ik zal kijken wat ik kan doen.” Je hebt liever een eerlijk antwoord dan een halve toezegging. Wat zeg je?',
          hint: 'Er zijn twee dingen die hij kan bedoelen. Na welke zin weet je welk van de twee het is?',
          options: [
            '“Komt zaterdag slecht uit? Zeg het gerust, dan zoek ik een andere dag.”',
            '“Top, dan zet ik je op de lijst voor zaterdag. Fijn dat je ons helpt!”',
            '“Wees gewoon direct, dat zijn we hier allemaal. Is het nou ja of nee?”',
            '“Prima, laat maar weten wat het wordt. Ik hoor het wel voor zaterdag.”',
          ],
          answer: '“Komt zaterdag slecht uit? Zeg het gerust, dan zoek ik een andere dag.”',
          why: 'Misschien is dit zijn nee, misschien kijkt hij echt in zijn agenda. Je maakt het makkelijk om nee te zeggen, en dan hoor je het. “Wees gewoon direct” vraagt hem te praten zoals jij.',
        },
        {
          q: 'Je bent captain en hebt besloten dat je vriend Bas zondag op de bank begint. Hij zegt: “We zijn al tien jaar vrienden. Dan kun je mij toch wel laten beginnen?” Wat is het beste antwoord op allebei: de wedstrijd én jullie vriendschap?',
          kind: 'best',
          hint: 'Lees elk antwoord alsof jij Bas bent. Wat hoor je over zondag, en wat over jullie twee?',
          options: [
            '“Dit heeft niets met vriendschap te maken. Ik ben nu de captain, en dit is het besluit.”',
            '“Je hebt gelijk, het voelt voor mij ook niet goed. Ik kijk nog even wat ik kan schuiven.”',
            '“Juist daarom hoor je het van mij, en niet pas zondag. Je begint op de bank, en dat blijft zo.”',
            '“Ik snap dat je baalt, dat zou ik ook doen. Mijn besluit blijft staan: je begint op de bank.”',
          ],
          answer: '“Juist daarom hoor je het van mij, en niet pas zondag. Je begint op de bank, en dat blijft zo.”',
          close: '“Ik snap dat je baalt, dat zou ik ook doen. Mijn besluit blijft staan: je begint op de bank.”',
          why: 'Bas vraagt ook of jullie vriendschap nog telt. Het beste antwoord zegt van wel: juist omdat hij je vriend is, vertel je het hem zelf en op tijd. Je besluit blijft staan. Zeggen dat je snapt dat hij baalt is ook goed, maar dat kun je tegen elke speler zeggen.',
        },
        {
          q: 'Misschien was je op het veld te hard tegen een teamgenoot, maar je weet het niet zeker. Zet de stappen in de goede volgorde.',
          kind: 'order',
          hint: 'Welke stap heeft geen zin zolang je een andere nog niet hebt gedaan?',
          items: [
            'Vragen hoe het bij hem aankwam',
            'Erkennen wat hij vertelt, zonder “maar”',
            'Zeggen wat je de volgende keer anders doet',
          ],
          why: 'Misschien viel het mee, dus vraag het eerst. Dan erken je wat hij zegt, en pas daarna weet je wat je de volgende keer anders moet doen.',
        },
      ],
      practice: [
        {
          q: 'Je snauwde tegen een teamgenoot die de shirts was vergeten te wassen. Je wilt dat goedmaken, maar de shirts moeten zondag wel schoon zijn en dat blijft zijn taak. Wat zeg je?',
          hint: 'Je hebt twee dingen te regelen: hoe je deed en wat er zondag nodig is. Kijk of ze allebei heel blijven.',
          options: [
            '“Sorry dat ik zo deed, maar je was ze wel vergeten. Zondag moeten ze schoon zijn.”',
            '“Sorry, laat die shirts maar zitten. Ik was ze zondagochtend zelf wel even snel.”',
            '“Vervelend als je dat zo hebt ervaren. Ik reken erop dat ze zondag schoon zijn.”',
            '“Sorry, ik snauwde tegen je, en dat was niet oké. Zorg jij dat ze zondag schoon zijn?”',
          ],
          answer: '“Sorry, ik snauwde tegen je, en dat was niet oké. Zorg jij dat ze zondag schoon zijn?”',
          why: 'Je zegt sorry voor wat je deed, zonder ‘maar’, en je vraag blijft overeind. Met “maar je was ze vergeten” hoort hij je sorry niet meer. “Als je dat zo hebt ervaren” maakt het zijn probleem.',
        },
      ],
      situation: {
        scene: 'Je vriend Joris vraagt in de groepsapp of hij zondag de penalty’s neemt. Jij hebt Sam gekozen. Vorige week viel je op het veld ook nog tegen Joris uit, en daar hebben jullie het niet over gehad. Je belt hem.',
        ask: 'Wat zeg je? Geef het besluit, en maak goed wat je nog moet goedmaken.',
        model: 'Joris, ik bel je liever dan dat ik het in de app zet. Sam neemt zondag de penalty’s. (stil) En nog iets anders. Vorige week viel ik tegen je uit op het veld. Dat had ik niet moeten doen, sorry. De volgende keer zeg ik het na afloop, als we met z’n tweeën zijn. (stil)',
        rubric: [
          'Het besluit over de penalty’s staat in je eerste zinnen, zonder misschien',
          'Je zegt wat je vorige week deed, zonder “maar”',
          'Je haalt de twee dingen uit elkaar: sorry voor je toon, niet voor je besluit',
        ],
      },
      sayIt: 'Zeg één besluit twee keer hardop: tegen een vriend in je team en tegen iemand die je amper kent. Wat bleef gelijk, en wat werd anders?',
      terms: [
        { term: 'kern', def: 'Het besluit of de vraag zelf. Die blijft voor iedereen even duidelijk.' },
        { term: 'vorm', def: 'Alles eromheen: de plek, de tijd, je toon. Die pas je aan de persoon aan.' },
        { term: 'herstellen', def: 'Zeggen wat je verkeerd deed en wat je anders gaat doen, zonder je besluit terug te nemen.' },
      ],
    },
  ],
};
