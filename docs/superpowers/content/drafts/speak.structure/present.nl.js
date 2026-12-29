// speak.structure (NL), onderwerp present: Een korte presentatie. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.structure.shape',
      gist: 'Zeg eerst wat ze krijgen, geef hooguit drie punten en sluit met iets wat ze kunnen doen.',
      title: 'Openen, drie punten, sluiten',
      pre: [
        {
          q: 'Aan het eind van een workshop op de facturatieafdeling krijg jij drie minuten om af te sluiten. Mensen zijn moe, en je wilt dat ze weten waarvoor ze nog even opletten. Met welke zin open je?',
          hint: 'Ze willen naar huis. Wat moeten ze na je eerste zin weten?',
          options: [
            '“Voor ik begin: fijn dat jullie er de hele middag bij waren.”',
            '“We vonden zeven dingen, en die loop ik nu met jullie na.”',
            '“Ik vertel wat we vonden en wat ik van jullie nodig heb.”',
            '“Eerst nog even waarom we deze workshop ook alweer hielden.”',
          ],
          answer: '“Ik vertel wat we vonden en wat ik van jullie nodig heb.”',
          why: 'Nu weten ze wat er komt en dat er iets van ze gevraagd wordt. Zeven dingen aankondigen is ook duidelijk, maar dan weet niemand waarvoor hij oplet, en iedereen telt mee tot zeven. Een bedankje mag later.',
        },
      ],
      parts: [
        {
          id: 'open',
          title: 'Zeg wat ze krijgen',
          teach: [
            'Het is kwart voor vijf. De workshop op de facturatieafdeling zit erop, iemand kijkt op zijn telefoon, en jij krijgt drie minuten.\n\nBegin met wat ze krijgen: “Ik vertel wat we vonden, en daarna vraag ik jullie één ding.” Dat is je opening. Nu weten ze waarvoor ze nog even opletten.\n\nConclusie eerst ken je uit Projecten, uit “Eindrapport en eindpresentatie”. Hier sta je het zelf te zeggen.',
          ],
          why: [
            'Wie niet weet waar een verhaal heen gaat, moet elke zin vasthouden tot het duidelijk wordt.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Yvonne sluit de workshop af.\n\n“Drie dingen die we vonden, en dan een vraag. Eén: facturen zonder bestelnummer liggen het langst. Twee: niemand weet wie ze uitzoekt. Drie: op vrijdag stapelt het op. Mijn vraag: schrijf deze week op bij welke factuur je vastliep. Dinsdag leggen we de briefjes naast elkaar.”\n\nTom, het hoofd van de afdeling, knikt. Hij weet wat er van zijn mensen gevraagd wordt.',
          },
          ask: ['r0'],
        },
        {
          id: 'three',
          title: 'Hooguit drie punten',
          teach: [
            'Op de flap staan zeven bevindingen. Noem je ze alle zeven, dan weet niemand welke telt.\n\nKies er hooguit drie: de punten die bij je vraag horen. De rest mag je gewoon noemen als rest: “De andere vier mail ik vrijdag.”\n\nDrie is een vuistregel uit de praktijk, geen wet. Heb je er twee, dan zijn het er twee.',
          ],
          why: [
            'Kiezen is jouw werk. Klinkt alles even zwaar, dan kiest de luisteraar zelf wat hij onthoudt, en dat is misschien het kleinste punt.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'close',
          title: 'Een slot dat iets vraagt',
          model: { id: 'speak.structure.shape.close', after: 0 },
          teach: [
            '“Nou, dat was het wel. Nog vragen?” Zo loopt een presentatie leeg. Je slot zegt wat er nu gebeurt, wie iets doet en wanneer.\n\n“Schrijf deze week op waar je vastloopt. Dinsdag kijken we samen.”\n\nWil je vragen ophalen? Doe dat vóór je slot. Dan is de laatste zin van de middag van jou.',
          ],
          why: [
            'Na je laatste zin staan mensen op. Eindig je op een open rondje vragen, dan kan het kleinste detail mee de gang op gaan.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'read',
          title: 'Lees een toolbox voor',
          teach: [
            'Nu hardop. Je leest een korte toolbox voor de monteurs van een netbeheerder. Bij elke streep ben je een tel stil.\n\nLuister terug en let op drie plekken. Weet je na de opening wat er komt? Kun je de drie punten meetellen? Hoor je aan het eind wat er van je gevraagd wordt, en wanneer?',
          ],
          why: [
            'Met een tekst hoef je niets te bedenken. Zo hoor je hoe een opening, drie punten en een slot klinken als jij ze rustig zegt.',
          ],
          voice: {
            kind: 'read',
            text: 'Drie minuten over achteruitrijden op ons terrein. | Daarna vraag ik jullie één ding. | Eén: vorige week raakte een bus bijna een fietser. | Twee: dat was bij de poort, waar je fietsers slecht ziet. | Drie: vanaf maandag parkeren we met de neus naar buiten. | Mijn vraag: doe het vandaag al, | en zeg vrijdag waar het niet lukt.',
            seconds: 45,
            measure: ['pauses', 'phrases', 'pace'],
            check: ['pauseAtMarks', 'calmPace', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je na een goede afsluiting hoort: “Duidelijk. Dinsdag dus.”',
      recall: [
        {
          q: 'Je legt monteurs in vijf minuten een nieuw meldformulier uit. Welke eerste zin zegt wat ze krijgen?',
          hint: 'Een monteur met haast hoort de eerste zin. Wat kan hij daarna verwachten?',
          options: [
            '“Dit formulier heeft vier velden minder dan het oude formulier.”',
            '“Ik neem jullie in vijf minuten mee in het nieuwe meldformulier.”',
            '“Het formulier kwam er na klachten van monteurs en planning.”',
            '“Twee dingen: wat er verandert, en wat je maandag anders doet.”',
          ],
          answer: '“Twee dingen: wat er verandert, en wat je maandag anders doet.”',
          why: 'Ze weten nu wat er komt en wat het van ze vraagt. “Ik neem jullie mee” noemt het onderwerp, maar niet wat ze eraan hebben. Vier velden minder is goed nieuws: het eerste punt, ná je opening.',
        },
        {
          q: 'Bezoekers gaan zo de sorteerhal in en jij hebt drie minuten. Wat hoort erin, omdat ze er straks in de hal iets mee moeten? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel je voor dat ze over een minuut binnen staan. Wat moet dan al bekend zijn?',
          options: [
            'Waar ze mogen lopen en waar niet',
            'Hoeveel pakjes er per minuut door de sorteerhal gaan',
            'Dat de oordoppen in de hal in moeten',
            'Op welk uur het in de sorteerhal het drukst is',
            'Waar ze verzamelen als het alarm gaat',
            'Welk systeem in de sorteerhal de route kiest',
          ],
          answers: [
            'Waar ze mogen lopen en waar niet',
            'Dat de oordoppen in de hal in moeten',
            'Waar ze verzamelen als het alarm gaat',
          ],
          why: 'Looproute, oordoppen en verzamelplek hebben ze binnen nodig. Aantallen, drukte en systeem zijn leuk om onderweg te vertellen, bij de machine zelf. Het bouwjaar van de sorteermachine kan ook later. Veel later.',
        },
        {
          q: 'Je hebt monteurs drie punten over de digitale werkbon verteld. Welk slot kunnen ze deze week uitvoeren?',
          hint: 'Kies er een uit en vraag je af: wie doet er morgen iets anders?',
          options: [
            '“Dus: met de digitale werkbon heb je minder papier en zoekwerk.”',
            '“Ga er deze week mee aan de slag, en bel me als het niet lukt.”',
            '“Dat waren mijn drie punten. Wie wil er nog iets over kwijt?”',
            '“Vul morgen je eerste bon op je telefoon in; vrijdag bel ik.”',
          ],
          answer: '“Vul morgen je eerste bon op je telefoon in; vrijdag bel ik.”',
          why: 'Wie iets doet, wat en wanneer: dat kan morgen beginnen. “Ga ermee aan de slag” klinkt ook als een vraag, maar waarmee precies, en wanneer is het gelukt? De voordelen vatten je verhaal samen en vragen niets.',
        },
        {
          q: 'Je geeft collega’s een korte presentatie over de ontvangstbalie. Je verzoek moet het laatste zijn wat ze horen. Zet de vier zinnen in een goede volgorde.',
          kind: 'order',
          hint: 'Welke zin kondigt aan, en na welke zin staat iedereen op?',
          items: [
            '“Ik vertel wat ik aan de balie zag, en dan vraag ik iets.”',
            '“Tussen twaalf en één staat er een rij tot bij de deur.”',
            '“Is daar iets onduidelijk aan? Dan hoor ik het nu.”',
            '“Mijn vraag: probeer volgende week de pauzes te spreiden.”',
          ],
          why: 'Eerst wat ze krijgen, dan het punt, dan ruimte voor vragen en als laatste je vraag. Zo is de zin die blijft hangen de jouwe.',
        },
        {
          q: 'Je oefent een praatje voor monteurs over een nieuwe checklist. In je opname hoor je na het derde punt: “Ja, eh, dus dat. Vragen?” Hoe eindig je de tweede keer het best?',
          hint: 'Waar gaan de monteurs straks mee naar buiten?',
          options: [
            'Met je verzoek: gebruik de lijst vanaf maandag',
            'Met je drie punten, kort samengevat in één zin',
            'Met hun vragen, want dan is het goed besproken',
            'Met een bedankje aan de monteurs, voor hun aandacht',
          ],
          answer: 'Met je verzoek: gebruik de lijst vanaf maandag',
          why: 'Wat ze het laatst horen, nemen ze mee. Een samenvatting helpt onthouden, maar zegt niet wat ze maandag moeten doen. Vragen beantwoord je vlak vóór je slot, anders onthouden ze die laatste vraag en niet je verzoek.',
        },
      ],
      practice: [
        {
          q: 'Je presentatie over de ontvangstbalie bestaat onder meer uit deze zinnen. Wat doet elke zin in je verhaal?',
          kind: 'match',
          hint: 'Lees elke zin en bedenk of hij vooruitkijkt, iets vertelt, iets bewaart of iets vraagt.',
          pairs: [
            ['“Ik laat zien waar bezoekers vastlopen, en vraag dan iets.”', 'Opening'],
            ['“Aan de balie staat maar één stoel voor wie wacht.”', 'Een van de punten'],
            ['“Wat ik op de parkeerplaats zag, mail ik vrijdag.”', 'Wat je niet nu vertelt'],
            ['“Stuur bezoekers maandag via de zij-ingang en meld hoe het ging.”', 'Slot'],
          ],
          why: 'De opening kondigt aan, een punt vertelt wat je vond, de rest gaat in de mail en het slot vraagt iets met een moment erbij.',
        },
      ],
      situation: {
        scene: 'Tien bezoekers staan bij de deur van een sorteerhal. Jij opent de rondleiding. Ze gaan de inpakstraat, de sorteerband en het laadperron zien. In de hal moeten oordoppen in en blijven ze binnen de gele lijnen.',
        ask: 'Open in ongeveer een halve minuut.',
        model: '“Welkom. Ik laat jullie drie plekken zien: inpakken, sorteren en laden. In de hal is het hard, dus oordoppen in, en blijf binnen de gele lijnen. Vragen? Stel ze bij elke stop. Doe nu je oordoppen in, dan gaan we naar binnen.”',
        rubric: [
          'Je eerste zinnen zeggen wat ze gaan zien',
          'Je noemt hooguit drie punten of regels tegelijk',
          'Je laatste zin zegt wat ze nu doen',
        ],
      },
      sayIt: 'Denk aan het eerstvolgende moment waarop je iets moet vertellen. Zeg hardop je openingszin en je laatste zin.',
      terms: [
        { term: 'opening', def: 'Je eerste zin of twee, waarin je zegt wat de luisteraar krijgt.' },
        { term: 'slot', def: 'Het einde van je praatje: wat er nu gebeurt, wie iets doet en wanneer.' },
      ],
    },
    {
      id: 'speak.structure.bridge',
      gist: 'Zet tussen twee punten een brugzin die zegt wat je net had en wat er nu komt.',
      title: 'Van punt naar punt',
      pre: [
        {
          q: 'Je leidt bezoekers rond en bent klaar met het verhaal bij de sorteerband. Nu loop je naar het laadperron. Je wilt dat ze de rondleiding als één verhaal volgen. Wat zeg je onderweg?',
          hint: 'Iemand loopt achteraan en heeft even niet geluisterd. Waaraan heeft hij het meest?',
          options: [
            '“Goed, dan lopen we nu door naar het laadperron, volg mij maar.”',
            '“Dat was het sorteren. Nu zie je hoe een pakje de deur uit gaat.”',
            '“Dat was het sorteren. Heeft er iemand nog een vraag over de band?”',
            '“Over die sorteerband nog: hij draait ’s nachts ook gewoon door.”',
          ],
          answer: '“Dat was het sorteren. Nu zie je hoe een pakje de deur uit gaat.”',
          why: 'Je sluit het vorige af en zegt wat er komt. “Door naar het laadperron” zegt waar ze heen lopen, niet wat ze daar gaan zien. En met een vraagrondje sluit je wel af, maar je opent nog niets.',
        },
      ],
      parts: [
        {
          id: 'sentence',
          title: 'De brugzin',
          teach: [
            'Je hebt over de sorteerband verteld en je wilt naar het laadperron. “Eh, ja, en dan nog iets.” De bezoekers weten niet of het vorige klaar is.\n\nEen brugzin zegt twee dingen: wat was dit, en wat komt nu. “Dat was het sorteren. Nu zie je hoe een pakje de deur uit gaat.”\n\nEén zin is genoeg. Daarna begin je gewoon aan het nieuwe punt.',
          ],
          why: [
            'Een luisteraar kan niet terugbladeren. Aan de brugzin hoort hij dat er een nieuw stuk begint, en waar hij het moet opbergen.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Tom geeft een rondleiding.\n\nBij de inpaktafels vertelt hij hoe een doos gevuld wordt. Dan: “Nu is de doos dicht. De vraag is bij welke vrachtwagen hij hoort.” Bij de sorteerband legt hij dat uit. Dan: “Zo weet elke doos zijn deur. Kom mee, dan zie je die deuren.”\n\nEen bezoeker die even naar zijn telefoon keek, pikt de draad bij elke brug weer op.',
          },
          ask: ['r0'],
        },
        {
          id: 'why',
          title: 'Laat het verband horen',
          model: { id: 'speak.structure.bridge.why', after: 0 },
          teach: [
            '“En punt twee” mag, maar een brug met een verband zegt meer: “De dozen zijn dus gesorteerd. Alleen: hoe laat moeten ze weg?”\n\nZo houd je een rode draad: elk punt hangt aan het vorige of aan je opening.\n\nVind je geen verband tussen twee punten, kijk dan of het ene wel in dit praatje hoort.',
          ],
          why: [
            'Het verband zit in jouw hoofd. Zeg je het niet, dan moet de ander het zelf maken, of hij onthoudt twee losse feiten.',
          ],
          ask: ['r1', 'r2', 'c1'],
        },
        {
          id: 'round',
          title: 'Een ronde Woordbrug',
          teach: [
            'Nu een ronde Woordbrug. Je krijgt een onderwerp en drie woorden die weinig met elkaar te maken hebben. Doe alsof het je drie punten zijn. Zeg ertussen wat je net had en hoe je bij het volgende komt: “Dat was de koffie. En wie koffie haalt, komt langs de trap.”\n\nEen echte presentatie is dit niet, die komt hierna. Stokt het, wees dan even stil. Zeg daarna wat je net vertelde, dan wat er nu komt, en ga door.',
          ],
          why: [
            'Met zulke vreemde woorden kun je niet op de inhoud leunen. Wat je verhaal bij elkaar houdt is de zin ertussen, en die oefen je hier.',
          ],
          drill: { id: 'bridge', promptId: 'topic:t13' },
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Anderhalve minuut, drie punten',
          teach: [
            'Neem jezelf anderhalve minuut op. Kies drie dingen die een nieuwe collega over jouw project moet weten. Noem ze in je opening en zet ertussen een brugzin.\n\nEen gat is niet erg: een stilte van een paar tellen, en dan de brug. Meer over stil durven zijn staat in “Stilte als instrument”.',
          ],
          why: [
            'Een pauze klinkt pas als verdwalen wanneer er daarna niets verbindends komt. De brugzin laat horen dat je weet waar je bent.',
          ],
          voice: {
            kind: 'free',
            seconds: 90,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['wholePhrases', 'fewFillers', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4', 'c0'],
        },
      ],
      said: 'Wat bezoekers na een goede rondleiding zeggen: “Ik wist steeds waar we waren.”',
      recall: [
        {
          q: 'Je legt monteurs eerst uit hoe ze een nieuw formulier invullen en daarna wanneer het ingaat. Met welke zin ga je het beste van het eerste stuk naar het tweede?',
          hint: 'Zoek de zin die twee kanten op kijkt.',
          options: [
            '“Zo vul je het formulier in. Is dat tot hier duidelijk?”',
            '“Zo vul je het in. Nu: wanneer het voor jouw ploeg begint.”',
            '“Dan nu iets anders: wanneer het voor jouw ploeg begint.”',
            '“Dat was mijn eerste punt. Dan kom ik nu bij het tweede.”',
          ],
          answer: '“Zo vul je het in. Nu: wanneer het voor jouw ploeg begint.”',
          why: 'Deze zin sluit het invullen af en opent de startdatum. “Eerste punt, tweede punt” kijkt ook twee kanten op, maar noemt alleen nummers: wie even niet oplette, weet nog niet waar het over gaat.',
        },
        {
          q: 'Welke brugzinnen laten horen wat het ene punt met het andere te maken heeft? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kun je na de zin uitleggen waarom het tweede punt na het eerste komt?',
          options: [
            '“Zo groot is de uitval dus. Alleen: wie pakt hem op?”',
            '“Dat was de uitval. Dan kijk ik nu naar de roosters.”',
            '“Dat wachten kost ons een rit. Daarom kijk ik nu naar de planning.”',
            '“Dat waren de wachttijden. Ook een interessant punt: de pauzes.”',
            '“Dat was punt twee, dan komt nu punt drie van mijn lijstje.”',
          ],
          answers: [
            '“Zo groot is de uitval dus. Alleen: wie pakt hem op?”',
            '“Dat wachten kost ons een rit. Daarom kijk ik nu naar de planning.”',
          ],
          why: 'In deze twee volgt het tweede uit het eerste: “alleen” en “daarom” leggen het verband. “Dat was de uitval, dan nu de roosters” is een nette brugzin, maar je hoort niet wat die twee met elkaar te maken hebben.',
        },
        {
          q: 'Je praatje begint met de rij bij de kassa van de kantine. Punt twee is de wachttijd, punt drie de nieuwe stoelen. Je krijgt geen goede overgangszin naar de stoelen. Wat is het beste wat je doet?',
          kind: 'best',
          hint: 'Leg je derde punt naast je eerste zin.',
          options: [
            'Kijken of de stoelen bij je opening horen, en ze anders weglaten',
            'Zeggen: “Iets anders nog”, en kort over de stoelen vertellen',
            'Een langere brugzin maken die de twee toch aan elkaar knoopt',
            'De volgorde omdraaien, zodat de stoelen vooraan komen te staan',
          ],
          answer: 'Kijken of de stoelen bij je opening horen, en ze anders weglaten',
          close: 'Zeggen: “Iets anders nog”, en kort over de stoelen vertellen',
          why: 'Vind je geen overgang, dan hoort het punt er vaak niet bij. “Iets anders nog” is eerlijk en werkt als ze het echt vandaag moeten weten, maar kijk dat eerst na.',
        },
        {
          q: 'Halverwege je praatje weet je even niet meer hoe het verder gaat. Zet in volgorde wat je doet.',
          kind: 'order',
          hint: 'Eerst tijd winnen, dan terugkijken, dan vooruit.',
          items: [
            'Je bent even stil en kijkt de groep aan',
            'Je zegt in één zin wat je net vertelde',
            'Je zegt wat er nu komt',
            'Je begint aan dat punt',
          ],
          why: 'De stilte geeft je lucht, de terugblik brengt jou en hen op dezelfde plek, en de vooruitblik haalt het volgende punt terug. Ook een navigatie is even stil als hij herberekent, en niemand stapt daarom uit.',
        },
        {
          q: 'In je opname hoor je na het eerste punt vier tellen stilte, en dan: “Dat was de aanmelding. Nu de wachtruimte.” Wat vind je ervan?',
          hint: 'Wat weet iemand die luistert na die tweede zin?',
          options: [
            'Goed, maar vul zo’n stilte de volgende keer met “even kijken hoor”',
            'Goed, maar zeg er de volgende keer bij dat je de draad kwijt was',
            'Goed, maar houd zo’n stilte korter, anders haakt de luisteraar af',
            'Goed zo: na de stilte weet de luisteraar meteen waar je bent',
          ],
          answer: 'Goed zo: na de stilte weet de luisteraar meteen waar je bent',
          why: 'De brugzin vangt de stilte op. Vier tellen voelen voor jou lang, maar een luisteraar haakt pas af als er daarna niets verbindends komt. Zeg je dat je de draad kwijt was, dan let hij daarop.',
        },
      ],
      practice: [
        {
          q: 'In een presentatie wil je dat je publiek hoort wat er nu komt. Daarom zeg je een zinnetje tussen twee stukken. Welk zinnetje past bij welke overgang?',
          kind: 'match',
          hint: 'Welke zin kijkt terug naar iets wat je ziet, welke naar iets wat je weet?',
          pairs: [
            ['Van het probleem naar de oorzaak', '“Zo ziet het eruit. Waar komt het door?”'],
            ['Van de oorzaak naar je voorstel', '“Dat weten we nu. Wat doen we eraan?”'],
            ['Van je laatste punt naar je slot', '“Dat waren de drie. Nu mijn vraag.”'],
          ],
          why: 'Elk zinnetje sluit het vorige stuk af en opent het volgende. Na het probleem vraag je waar het door komt, na de oorzaak wat je eraan doet, en na je laatste punt zeg je wat je van je publiek wilt.',
        },
        {
          q: 'Een vriend leidt jullie door zijn nieuwe huis. In de keuken zegt hij: “Hier wordt dus niet gekookt.” Daarna wil hij naar boven. Welke zin verbindt de keuken met boven?',
          hint: 'Een goede brug neemt iets mee van de ene kamer naar de andere.',
          options: [
            '“Nou, dan gaan we de kamers boven zien, pas op het opstapje.”',
            '“Koken doe ik niet, slapen wel. Kom, dan zie je waar.”',
            '“Boven ligt trouwens nieuw laminaat, dat was nog een klus.”',
            '“Willen jullie koffie, of zal ik eerst de rest laten zien?”',
          ],
          answer: '“Koken doe ik niet, slapen wel. Kom, dan zie je waar.”',
          why: 'Van niet koken naar wel slapen: het vorige en het volgende zitten in één zin. Het opstapje en het laminaat zijn nuttig om te weten, maar de draad is weg.',
        },
      ],
      situation: {
        scene: 'Je leidt bezoekers door een distributiecentrum. Bij de inpaktafels heb je verteld hoe een doos op maat wordt gemaakt. Nu loop je naar het laadperron, waar de dozen per regio de vrachtwagens in gaan.',
        ask: 'Wat zeg je onderweg?',
        model: '“Zo krijgt elke bestelling zijn eigen doos. Alleen is een volle doos nog geen geleverde doos. Kom mee naar het perron, dan zie je hoe hij in de juiste vrachtwagen komt.”',
        rubric: [
          'Je zegt wat er net was',
          'Je zegt wat er nu komt',
          'Je hoort waarom het een na het ander komt',
        ],
      },
      sayIt: 'Vertel vanavond aan iemand twee dingen over je dag, met een brugzin ertussen die het verband noemt.',
      terms: [
        { term: 'brugzin', def: 'Een zin tussen twee punten: wat was dit, en wat komt nu.' },
        { term: 'rode draad', def: 'Wat je punten met elkaar en met je opening verbindt.' },
      ],
    },
    {
      id: 'speak.structure.pitch',
      gist: 'Zeg wat deze luisteraar moet horen om ja te zeggen: zijn probleem, jouw oplossing, wat het hem geeft en één stap.',
      title: 'Een voorstel pitchen',
      pre: [
        {
          q: 'Kleine orders gaan in te grote dozen. Je wilt dat Tom, hoofd van de inpakafdeling, ja zegt op een kleiner formaat. Met welke zin begin je?',
          hint: 'Waar ergert Tom zich zelf aan, los van jouw idee?',
          options: [
            '“Ik wil voor de kleine orders graag een kleinere doos proberen.”',
            '“Met een kleinere doos kopen we een stuk minder karton in.”',
            '“Je mensen proppen de halve dag papier in te grote dozen.”',
            '“Uit mijn meting blijkt dat veel dozen halfleeg weggaan.”',
          ],
          answer: '“Je mensen proppen de halve dag papier in te grote dozen.”',
          why: 'Dit is zijn afdeling en zijn last. Halflege dozen zijn hetzelfde probleem, maar dan zoals jij het hebt gemeten; Tom ziet mensen proppen. Je idee komt meteen hierna, en minder karton is een voordeel voor de inkoper.',
        },
      ],
      parts: [
        {
          id: 'problem',
          title: 'Begin bij zijn probleem',
          teach: [
            'Je loopt Tom tegen het lijf en begint over doosmaten. Hij knikt beleefd en kijkt over je schouder.\n\nBegin bij wat hij zelf lastig vindt, in zijn woorden: “Je mensen staan de halve dag papier in dozen te proppen.” Nu gaat het over zijn afdeling.\n\nDan pas komt jouw idee, en kort: “Voor kleine orders wil ik een kleinere maat.”',
          ],
          why: [
            'Iemand zegt eerder ja op een oplossing voor iets wat hij zelf vervelend vindt. Jouw mooiste detail is dat zelden.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Tom is hoofd inpak. Kleine orders gaan in te grote dozen: zijn mensen vullen ze met papier, en de rol is steeds leeg. Jij wilt twee weken een kleinere maat proberen op tafel drie. Tom heeft twee minuten.',
            ask: 'Hoe begin je, en wat vraag je van hem?',
            reveal: '“Je mensen vullen de halve doos met papier, en dan is de rol weer leeg. Met een kleinere maat hoeft dat bij kleine orders veel minder. Dan hoeft er minder vaak iemand een nieuwe rol te halen. Mag ik het twee weken op tafel drie proberen, vanaf maandag?”',
          },
          ask: ['r0'],
        },
        {
          id: 'benefit',
          title: 'Wat merkt hij ervan?',
          teach: [
            '“Een kleinere doos bespaart karton.” Fijn voor de inkoper. Maar wat merkt Tom?\n\nNoem het voordeel voor hem: wat hij straks anders ziet op zijn eigen vloer. “Er hoeft minder vaak iemand een rol papier te halen.”\n\nWeet je het niet zeker, zeg dan dat je het in de proef telt. Beloof geen getal dat je niet hebt.',
          ],
          why: [
            'Hetzelfde idee levert ieder iets anders op. Wie het voordeel van een ander hoort, moet zelf uitzoeken waarom het hem raakt.',
          ],
          ask: ['r1', 'c0', 'c1'],
        },
        {
          id: 'step',
          title: 'Vraag één volgende stap',
          model: { id: 'speak.structure.pitch.step', after: 0 },
          teach: [
            'Tom zegt: “Interessant.” En er gebeurt niets, want je vroeg niets.\n\nVraag één volgende stap, klein genoeg om nu ja op te zeggen, met wat en wanneer: “Mag ik het twee weken op tafel drie proberen, vanaf maandag?”\n\nDe geschreven versie ken je uit Projecten, uit “Het voorstel schrijven”. Hier heb je twee minuten en geen papier.',
          ],
          why: [
            'Over een heel plan moet iemand eerst nadenken en rondvragen. Op een proef aan één tafel kan hij vaak meteen antwoorden.',
          ],
          ask: ['r2'],
        },
        {
          id: 'objection',
          title: 'Als hij tegenwerpt',
          model: { id: 'speak.structure.pitch.objection', after: 0 },
          teach: [
            'Tom zegt: “Nog een maat? Dan moeten mijn mensen weer kiezen.” Dat is nog geen nee. Het is wat hij moet horen voor hij ja zegt.\n\nGeef hem gelijk waar het klopt, zeg wat je ermee doet en vraag je stap opnieuw: “Klopt. Daarom proberen we één extra maat, op één tafel. Mag dat?”',
          ],
          why: [
            'Een bezwaar laat zien waar hij mee zit. Praat je eroverheen, dan blijft het staan, en komt het later terug als nee.',
          ],
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Jouw pitch, op de klok',
          teach: [
            'Nu een ronde Spreekstructuren: je pitcht een verbetering op de werkvloer. De stappen staan erbij.\n\nBeslis vóór de klok loopt twee dingen: wie er tegenover je staat, en waar hij na afloop ja op zegt. De rest bouw je daartussen.',
          ],
          why: [
            'Weet je voor wie je praat en waar je wilt uitkomen, dan hoef je onder de klok alleen het stuk ertussen te maken.',
          ],
          drill: { id: 'frame', promptId: 'frame:f10', frameKnown: true },
          ask: ['r4'],
        },
      ],
      said: 'Wat je na een goede pitch hoort: “Oké, en wat heb je van mij nodig?” Heb je het al gezegd, dan hoor je: “Doe maar.”',
      recall: [
        {
          q: 'Je wilt bij een netbeheerder een digitale werkbon proberen. Bij het hoofd administratie loopt de maandafsluiting vaak uit, omdat de uren van de monteurs laat binnenkomen. Wat is de beste eerste zin om haar te laten luisteren?',
          kind: 'best',
          hint: 'Wie staat er tegenover je, en waar heeft zij last van?',
          options: [
            '“Jij zit elke maand op de laatste uren te wachten.”',
            '“De monteurs vinden die papieren bon erg onhandig.”',
            '“Met een digitale bon is jouw maandafsluiting straks op tijd.”',
            '“Een digitale bon scheelt het hele bedrijf veel papier.”',
          ],
          answer: '“Jij zit elke maand op de laatste uren te wachten.”',
          close: '“De monteurs vinden die papieren bon erg onhandig.”',
          why: 'Zij herkent haar eigen maand, dus ze luistert. “Straks op tijd” klinkt sterker, maar dan verkoop je al een oplossing, en je belooft wat de proef nog moet laten zien. Het ongemak van de monteurs is een goede eerste zin tegen hun ploegleider. Van minder papier ligt zij niet wakker.',
        },
        {
          q: 'Tom leidt de inpakafdeling. Je stelt hem voor om de dozen in het rek op maat te zetten. Welke zin noemt een voordeel voor hem?',
          hint: 'Tom loopt morgen over zijn eigen afdeling. Wat ziet hij?',
          options: [
            '“Je mensen hoeven er niets voor te doen, ik plak de stickers.”',
            '“Je nieuwe mensen pakken dan minder vaak de verkeerde doos.”',
            '“De inkoper ziet dan sneller welke doos hij moet bijbestellen.”',
            '“De dozen staan dan netjes op maat, zoals bij 5S is afgesproken.”',
          ],
          answer: '“Je nieuwe mensen pakken dan minder vaak de verkeerde doos.”',
          why: 'Dit raakt Toms mensen en zijn werk. Dat ze er niets voor hoeven te doen is fijn om te horen, maar dat neemt een bezwaar weg; het geeft hem nog geen reden om ja te zeggen. De inkoper heeft zijn eigen voordeel.',
        },
        {
          q: 'Je wilt bij het laadperron een vast vak voor lege pallets. De chef daar vindt het wel wat. Welke laatste zin vraagt iets waar ze nu ja op kan zeggen?',
          hint: 'Stel dat ze ja zegt. Weet je dan allebei wat er dinsdag gebeurt?',
          options: [
            '“Mag ik binnenkort bij een paar deuren zo’n vak gaan proberen?”',
            '“Als jij het ook wat vindt, werk ik eerst het plan voor het hele perron uit.”',
            '“Mag ik bij deur vier een week lang een vak afplakken, vanaf dinsdag?”',
            '“Kun jij vandaag voor het hele laadperron vakken goedkeuren?”',
          ],
          answer: '“Mag ik bij deur vier een week lang een vak afplakken, vanaf dinsdag?”',
          why: 'Eén vak, een week, een startdag: dat is te overzien. “Binnenkort bij een paar deuren” klinkt net zo klein, maar na haar ja moeten jullie nog afspreken waar en wanneer. Vakken voor het hele perron zijn te groot voor een kort gesprek.',
        },
        {
          q: 'Je wilt bij laaddeur vier een week lang een vak voor lege pallets afplakken. De chef van het laadperron is niet meteen voor. Ze zegt: “Zo’n vak kost me ruimte.” Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Ze krijgt eerst iets terug op haar zorg. Waar eindig je daarna?',
          options: [
            '“Klopt. Daarom is het één vak, bij één deur. Mag het bij vier?”',
            '“Klopt, dat snap ik. Zal ik de ruimte eerst nog eens opmeten?”',
            '“Klopt, maar je mensen zijn dan wel minder tijd kwijt aan zoeken.”',
            '“Dat valt mee, het is maar één vak. Mag het bij deur vier?”',
          ],
          answer: '“Klopt. Daarom is het één vak, bij één deur. Mag het bij vier?”',
          close: '“Klopt, dat snap ik. Zal ik de ruimte eerst nog eens opmeten?”',
          why: 'Je neemt haar zorg serieus, maakt de proef klein en vraagt je stap. “Dat valt mee” heeft dezelfde vraag, maar begint met haar ongelijk. Eerst opmeten is netjes als je geen antwoord hebt, en hier heb je er een.',
        },
        {
          q: 'Je hebt een minuut om iemand voor je idee te winnen. Na twintig seconden vertel je nog steeds hoe je alles hebt uitgezocht, en hij kijkt op zijn horloge. Wat doe je?',
          hint: 'Wat heeft hij nodig om straks ja of nee te kunnen zeggen?',
          options: [
            'Je gaat door naar je oplossing en legt die stap voor stap uit',
            'Je noemt eerst het getal waar je het langst naar hebt gezocht',
            'Je zegt wat hij ervan merkt en daarna wat je van hem vraagt',
            'Je vraagt of hij liever op een ander moment verder praat',
          ],
          answer: 'Je zegt wat hij ervan merkt en daarna wat je van hem vraagt',
          why: 'Met wat hij ervan merkt heb je zijn aandacht terug, en met je vraag kan hij kiezen. Je oplossing stap voor stap is weer een lange uitleg. Een ander moment voorstellen is beleefd, maar dan weet hij nog niet wat je van hem wilt.',
        },
      ],
      practice: [
        {
          q: 'Je stelt voor om tussen twee vestigingen herbruikbare kratten te gebruiken. Welke zinnen zeggen wat de magazijnchef er zelf van merkt? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Waar staat de chef morgen bij, met zijn eigen mensen?',
          options: [
            '“Je mensen hoeven minder lege dozen plat te maken.”',
            '“Onze CO2-cijfers zien er volgend jaar beter uit.”',
            '“Je kartoncontainer zit minder snel vol.”',
            '“De inkoper hoeft minder nieuwe dozen te bestellen.”',
          ],
          answers: [
            '“Je mensen hoeven minder lege dozen plat te maken.”',
            '“Je kartoncontainer zit minder snel vol.”',
          ],
          why: 'Minder platmaken en een minder volle container ziet hij zelf. Minder dozen bestellen is ook winst, en de CO2-cijfers tellen ook, maar die merkt iemand anders.',
        },
        {
          q: 'Je wilt voor kleine orders een kleinere doos invoeren en legt dat aan drie mensen voor. Wie krijgt welke eerste zin?',
          kind: 'match',
          hint: 'Denk bij elke persoon aan wat er deze week op zijn bureau ligt.',
          pairs: [
            ['Het hoofd inpak', '“Je mensen halen de hele dag nieuwe rollen papier.”'],
            ['De inkoper', '“Je bestelt vulpapier dat in de afvalbak eindigt.”'],
            ['De klantenservice', '“Klanten mailen jou over halflege reuzendozen.”'],
          ],
          why: 'Het idee is steeds hetzelfde: een kleinere doos. De eerste zin volgt uit waar deze persoon last van heeft.',
        },
      ],
      situation: {
        scene: 'Op de retourafdeling gaan hele dozen in de container, terwijl de inpaktafels er nieuwe pakken. Jij wilt een week proef: goede dozen apart stapelen. Fatma, de chef van retour, laat haar container twee keer per dag legen. Ze zegt meteen: “Dat is extra werk voor ons.”',
        ask: 'Pitch in een paar zinnen en geef antwoord op haar bezwaar.',
        model: '“Je container zit twee keer per dag vol met dozen die nog goed zijn. Ik wil ze apart stapelen voor de inpaktafels, dan hoeft die container minder vaak geleegd. (bezwaar) Klopt, stapelen is extra. Daarom eerst één week, en we kijken of het minder of meer werk is. Mag dat vanaf maandag?”',
        rubric: [
          'Je begint bij wat haar nu last geeft',
          'Je noemt wat zij ervan merkt, zonder getal dat je niet hebt',
          'Je geeft haar gelijk waar het klopt en vraagt één stap met een moment',
        ],
      },
      sayIt: 'Welk idee heb je nu op je werk? Zeg hardop wie ja moet zeggen, wat die ervan merkt en welke ene stap je vraagt.',
      terms: [
        { term: 'voordeel voor hem', def: 'Wat de luisteraar zelf anders merkt als hij ja zegt.' },
        { term: 'volgende stap', def: 'Iets kleins, met wat en wanneer, waar de ander nu ja op kan zeggen.' },
      ],
    },
    {
      id: 'speak.structure.cut',
      gist: 'Krijg je minder tijd, houd dan je vraag en je sterkste reden, praat niet sneller en geef de rest mee.',
      title: 'Als je tijd gehalveerd wordt',
      pre: [
        {
          q: 'De stuurgroep kent het probleem en moet vandaag ja of nee zeggen tegen jouw proef. Je zou tien minuten krijgen. De voorzitter zegt: “We lopen uit, je krijgt er drie.” Waarmee begin je?',
          hint: 'Wat moet er vandaag in die kamer gebeuren, ook als je niets anders haalt?',
          options: [
            'Met het probleem, zodat ze weten waarom je er staat',
            'Met je drie oorzaken, want daar rust je voorstel op',
            'Met de vraag of je een andere dag tien minuten krijgt',
            'Met je voorstel, en de sterkste reden die je hebt',
          ],
          answer: 'Met je voorstel, en de sterkste reden die je hebt',
          why: 'Het ja of nee is waar je tijd voor was, dus dat komt eerst. Beginnen met het probleem past als ze het nog niet kennen, maar dat kennen ze hier al. Een andere dag vragen past als het besluit kan wachten, en dat kan hier niet. Met drie oorzaken zijn je drie minuten om.',
        },
      ],
      parts: [
        {
          id: 'stays',
          title: 'Wat blijft er staan',
          model: { id: 'speak.structure.cut.stays', after: 0 },
          teach: [
            '“We hebben uitloop: jij krijgt drie minuten in plaats van tien.” Je had acht slides.\n\nWat blijft: je vraag, de sterkste reden en het ene getal of voorbeeld dat die reden draagt. Dat is je kernversie. Maak die vooraf, op een half kaartje, ook als niemand erom vraagt.\n\nDe achtergrond, de meting en het tweede idee gaan niet mee.',
          ],
          why: [
            'Onder druk houd je makkelijk wat vooraan staat of waar je het meest aan werkte. Een keuze die je thuis maakte, hoef je dan alleen uit te voeren.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Je verhaal voor de stuurgroep: hoe je hebt gemeten, drie oorzaken van wachten bij het dock, een voorstel voor vaste laadtijden en de planning. Chauffeurs wachten nu vaak 40 minuten. De voorzitter: “Het loopt uit. Drie minuten.”',
            ask: 'Wat houd je, en wat zeg je als eerste?',
            reveal: '“Ik vraag vandaag een proef met vaste laadtijden, vier weken lang. Chauffeurs wachten nu vaak 40 minuten bij het dock. De meting en de oorzaken krijgen jullie vanmiddag op één pagina. Mag de proef maandag beginnen?”',
          },
          ask: ['r0'],
        },
        {
          id: 'say',
          title: 'Niet sneller praten',
          teach: [
            'Praat niet sneller. Tien minuten in drie persen geeft een verhaal dat niemand volgt en dat toch niet klaar komt.\n\nZeg ook niet drie keer dat je het kort houdt. Zeg één keer: “Dan geef ik de vraag en de reden.” En begin.\n\nSorry zeggen voor de agenda hoeft niet. Die heb je niet zelf gemaakt.',
          ],
          why: [
            'Elke zin over de tijd gaat van je tijd af. En wie hoort dat je haast hebt, let op je haast en minder op je punt.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'slot',
          title: 'De rest meegeven',
          teach: [
            'Past het besluit niet in drie minuten, prop het er dan niet in. Geef wat je kunt en vraag een nieuw moment: “Dit vraagt tien minuten met vragen. Mag dat dinsdag?”\n\nStuur de rest vandaag mee: één pagina, met wie ze kunnen bellen.\n\nMeer daarover staat in Projecten, in “Voor de directie”.',
          ],
          why: [
            'Een ja uit haast kan later worden teruggedraaid. Een nieuw moment kost een week; een besluit dat over moet, kost meestal meer.',
          ],
          ask: ['r3'],
        },
        {
          id: 'long',
          title: 'Eerst de lange versie',
          teach: [
            'Neem een voorstel van je eigen werk. Je hebt anderhalve minuut.\n\nZeg in je eerste zin wat je vraagt. Dan twee of drie redenen, met brugzinnen ertussen. Eindig met je vraag.\n\nOnthoud je eerste zin en je sterkste reden. Die heb je zo weer nodig, op de klok.',
          ],
          why: [
            'Staat je vraag in de eerste zin, dan mag iemand je overal afbreken zonder dat het belangrijkste ontbreekt.',
          ],
          voice: {
            kind: 'free',
            seconds: 90,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['coreFirst', 'endPoint', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
        {
          id: 'short',
          title: 'Kappen terwijl je praat',
          teach: [
            'Zelfde voorstel, nu dertig seconden. Begin gewoon aan je lange versie.\n\nZodra je aan je derde zin begint, zegt de voorzitter in je hoofd: “Rond af.” Niet opnieuw beginnen. Maak je zin af en adem. Noem je sterkste reden, zeg wat je nastuurt en stel je vraag nog een keer. Daarna stil.\n\nLukt het niet? Nog een opname.',
          ],
          why: [
            'Thuis kort je in met een pen. In het overleg moet het midden in je verhaal, en dat gaat beter als je het een keer hardop hebt gedaan.',
          ],
          voice: {
            kind: 'free',
            seconds: 30,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['endPoint', 'calmPace', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat een voorzitter kan zeggen na een goede korte versie: “Helder. Stuur die pagina, dan beslissen we.”',
      recall: [
        {
          q: 'Je had tien minuten om een proef met de retourritten van de vrachtwagens te vragen, en krijgt er nu drie. Wat houd je in je verhaal? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Wat moet iemand weten om ja te zeggen? De rest kan op papier.',
          options: [
            'Dat je vier weken retourritten wilt combineren',
            'Hoe je die retourritten hebt uitgezocht',
            'Dat de wagens nu vaak halfleeg terugkomen',
            'Wie er aan de voorbereiding van de proef heeft gewerkt',
            'Hoeveel ritten dat vorige week waren',
            'Welke twee andere ideeën je hebt laten vallen',
          ],
          answers: ['Dat je vier weken retourritten wilt combineren', 'Dat de wagens nu vaak halfleeg terugkomen', 'Hoeveel ritten dat vorige week waren'],
          why: 'Vraag, reden en het ene getal. Hoe je aan de gegevens kwam en wie meehielp, is voor de pagina die je nastuurt, of voor als iemand ernaar vraagt.',
        },
        {
          q: 'Je bent bij de tweede van drie oorzaken, en je vraag heb je nog niet gesteld. Dan zegt de voorzitter: “Nog een halve minuut.” Wat is het beste vervolg?',
          kind: 'best',
          hint: 'Wat moet er in die dertig seconden in elk geval gezegd zijn?',
          options: [
            '“Dan mijn vraag: een proef van vier weken. De rest mail ik.”',
            '“Goed, ik maak deze oorzaak nog af en kom dan bij mijn vraag.”',
            '“Dan sla ik deze over en noem ik de derde, die weegt het zwaarst.”',
            '“Dan vat ik het samen: het wachten komt door drie dingen.”',
          ],
          answer: '“Dan mijn vraag: een proef van vier weken. De rest mail ik.”',
          close: '“Goed, ik maak deze oorzaak nog af en kom dan bij mijn vraag.”',
          why: 'Je vraag staat er, ook als je nu wordt afgebroken. Eerst de oorzaak afmaken kan als het een halve zin is, maar je loopt het risico je vraag te missen. De zwaarste oorzaak is een goede reden, alleen weet niemand nog waarvoor.',
        },
        {
          q: 'Tom krijgt vijf minuten in plaats van tien. De directie moet vandaag beslissen, en zijn vraag staat op de laatste slide. Hij wil alles houden door sneller te praten. Wat raad je hem aan?',
          hint: 'Wat moet de directie vandaag gehoord hebben?',
          options: [
            'Het probleem houden, met de grootste oorzaak en één getal',
            'De eerste helft houden, en de rest na afloop mailen',
            'Zijn vraag houden, met de sterkste reden en één getal',
            'Zijn verhaal houden, en vragen of het volgende week kan',
          ],
          answer: 'Zijn vraag houden, met de sterkste reden en één getal',
          why: 'Met de vraag, de reden en het getal kan de directie vandaag beslissen. Het probleem met een oorzaak past als ze alleen hoeven te begrijpen wat er speelt. De rest nasturen is goed, maar niet de helft waar zijn vraag in zit. Een nieuw moment vragen past als het besluit kan wachten.',
        },
        {
          q: 'Je krijgt drie minuten voor een keuze tussen twee magazijnindelingen, waar nog veel vragen over zijn. Wat doe je?',
          hint: 'Kan iemand in drie minuten verantwoord kiezen? En zo niet, wat heb je dan nodig?',
          options: [
            'Het besluit vandaag vragen en zeggen dat bijsturen later nog kan',
            'Je advies en de sterkste reden geven en een nieuw moment vragen',
            'Beide indelingen kort laten zien en vragen welke zij het beste vinden',
            'Je punt van de agenda halen tot er wel genoeg tijd voor is',
          ],
          answer: 'Je advies en de sterkste reden geven en een nieuw moment vragen',
          why: 'Ze horen waar je staat en krijgen de tijd om te kiezen. “Bijsturen kan later” haalt de druk eraf, maar een snel ja met veel open vragen komt vaak terug. Haal je alles van de agenda, dan gebruik je je drie minuten niet.',
        },
        {
          q: 'Je praatje van tien minuten geeft eerst alle redenen en vraagt pas in de laatste zin iets. Halverwege zegt de voorzitter: “Rond af, je tijd is om.” Wat heeft de stuurgroep dan gehoord?',
          hint: 'Denk je verhaal in tweeën. Wat zit in de tweede helft?',
          options: [
            'De redenen, en daaruit volgt vanzelf wat je van ze vraagt',
            'Een aanloop, maar nog niet wat je van ze nodig hebt',
            'Genoeg om ja te zeggen, want je sterkste reden kwam eerst',
            'Het begin, en de rest halen ze straks wel uit je stukken',
          ],
          answer: 'Een aanloop, maar nog niet wat je van ze nodig hebt',
          why: 'Staat de vraag achteraan, dan sneuvelt die als eerste. Voor jou volgt hij vanzelf uit je redenen, want jij weet waar je heen ging. De stuurgroep hoort redenen en moet raden: geld, mensen, een proef?',
        },
        {
          q: 'Je vraag zat al in je eerste zin. Midden in je verhaal hoor je: “Rond af.” Zet in volgorde wat je dan doet.',
          kind: 'order',
          hint: 'Eerst je lopende zin, als laatste de stilte.',
          items: [
            'Je maakt je zin af en haalt adem',
            'Je noemt je sterkste reden',
            'Je zegt nog kort wat je vandaag nastuurt',
            'Je sluit af met je vraag en bent dan stil',
          ],
          why: 'Je reden komt vóór de rest, voor als ze je weer afbreken. Je vraag kennen ze al; nu is het je slot, en daarna zeg je niets meer.',
        },
      ],
      practice: [
        {
          q: 'Je staat zonder sleutel voor je eigen deur. De buren zijn weg en de reservesleutel ligt binnen. Je telefoon heeft nog 3 procent. Je belt je huisgenoot, die vlakbij zit. Wat zeg je?',
          hint: 'Stel dat de telefoon na je zin uitvalt. Wat gebeurt er dan?',
          options: [
            '“Mijn telefoon valt zo uit. Kun je me bij de buren terugbellen?”',
            '“Ik sta buiten zonder sleutel. Hebben de buren er nog een van ons?”',
            '“Schrik niet, er is niets ergs. Heb je even tijd voor me?”',
            '“Ik sta buiten zonder sleutel. Kun je nu komen opendoen?”',
          ],
          answer: '“Ik sta buiten zonder sleutel. Kun je nu komen opendoen?”',
          why: 'Valt de telefoon nu uit, dan weet je huisgenoot genoeg. “Schrik niet” is lief als je alle tijd hebt, maar hier kost het je laatste procent. Een sleutel bij de buren of daar terugbellen is slim, alleen is daar vandaag niemand.',
        },
      ],
      situation: {
        scene: 'Toolbox bij een netbeheerder. Je had tien minuten over drie dingen: vanaf maandag rijdt iedereen via de zijpoort, er is een nieuwe meldknop in de app, en de kerstpakketten komen. Er komt een storing binnen: de ploeg moet over twee minuten weg.',
        ask: 'Wat zeg je, en wat doe je met de rest?',
        model: '“Eén ding voor nu: vanaf maandag rijd je via de zijpoort, de hoofdpoort gaat dicht. De meldknop en de kerstpakketten zet ik vanmiddag in de app. Vragen over de poort kunnen nu, de rest morgen. Dus maandag: zijpoort.”',
        rubric: [
          'Je eerste zin is het ene ding dat niet kan wachten',
          'Je zegt waar de rest te vinden is',
          'Je laatste zin herhaalt wat ze moeten doen',
        ],
      },
      sayIt: 'Neem de eerstvolgende presentatie in je agenda en schrijf haar kernversie op een half kaartje: vraag, sterkste reden, één getal.',
      terms: [
        { term: 'kernversie', def: 'De korte vorm die je vooraf klaar hebt: je vraag, je sterkste reden en het ene getal.' },
        { term: 'uitloop', def: 'Een overleg duurt langer dan gepland, en daardoor krimpt jouw tijd.' },
      ],
    },
  ],
};
