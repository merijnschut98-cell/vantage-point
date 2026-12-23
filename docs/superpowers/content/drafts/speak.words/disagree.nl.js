// speak.words (NL), onderwerp "Oneens zijn en feedback geven" (disagree): vier lessen, Basis tot Expert.
// Bronnen, keuzes en twijfels: disagree.README.md. Contract: docs/superpowers/content/briefs/speak-words-contract.md.
export default {
  lessons: [
    {
      id: 'speak.words.differ',
      gist: 'Oneens zijn past in twee zinnen: wat je begrijpt of deelt, dan jouw kijk met één reden, zonder ‘ja, maar’.',
      title: 'Eerst erkennen, dan jouw kijk',
      pre: [
        {
          q: 'Een collega wil de dagstart naar vier uur ’s middags verplaatsen. Jij vindt dat de nachtploeg dan buiten de boot valt. Na welke reactie hoort hij jouw punt het best?',
          hint: 'Stel dat het jouw idee was. Na welke zin wil je nog iets van de ander horen?',
          options: [
            '“Ja, maar om vier uur krijg je de nacht er echt niet bij.”',
            '“Je wilt een rustiger begin, ik ook. Om vier uur mist de nacht het.”',
            '“Goed idee, we kunnen dat gewoon eens een weekje gaan proberen.”',
            '“Volgens mij zit er in je plan geen gedachte aan de nachtploeg.”',
          ],
          answer: '“Je wilt een rustiger begin, ik ook. Om vier uur mist de nacht het.”',
          why: 'Hij hoort dat zijn doel is aangekomen en waar jij het probleem ziet. “Ja, maar” en “geen gedachte aan” vragen om verdediging. “Goed idee” verzwijgt wat jij vindt.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Twee zinnen',
          teach: [
            'Oneens zijn past in twee zinnen. Eerst wat je van de ander begreep of met hem deelt. Dan jouw kijk, met één reden.\n\n“Ja, maar” doet het eerste in één woord en haalt het meteen weer weg: de ander hoort vooral wat na ‘maar’ komt. Dit is vakwijsheid.\n\nMaak er dus twee losse zinnen van, met een korte stilte ertussen.',
          ],
          why: [
            'De ander luistert pas naar jouw kijk als hij merkt dat de zijne is aangekomen. Anders herhaalt hij zijn idee, en herhaal jij het jouwe.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'share',
          title: 'Eerst iets wat echt klopt',
          teach: [
            'De eerste zin is geen beleefd opstapje. Zeg iets wat je echt begrijpt of deelt, zoals zijn doel: “Je wilt dat de wachttijd omlaag gaat.” Vind je niets om het mee eens te zijn, vat dan samen wat hij wil.\n\nIn een online experiment vonden lezers met een andere mening reacties overtuigender als de schrijver onder meer begrip en instemming uitsprak (Yeomans en collega’s, 2020). Het waren geschreven reacties over maatschappelijke kwesties. De stap naar je werk is onze stap.',
          ],
          why: [
            'Een doel deel je vaak wel, ook als je de aanpak anders ziet. Dan gaat het verschil over de weg ernaartoe, en niet over wie van jullie gelijk heeft.',
          ],
          ask: ['r1'],
        },
        {
          id: 'view',
          title: 'Dan jouw kijk',
          teach: [
            'Nu jouw zin. Zeg wat jij anders zou doen en waarom: “Ik zou eerst een uur meekijken, want ik weet nog niet waar de fout ontstaat.” Geef één reden. Geef je er drie, dan kiest hij de zwakste om over te praten.\n\nWeet je iets niet zeker, zeg dat dan op die ene plek.\n\nStaat de ander hoger dan jij? Kijk dan in Projecten naar de les “Het oneens zijn met iemand die hoger staat”.',
          ],
          why: [
            'Een mening die je als jouw kijk brengt, kan de ander onderzoeken. Een vonnis over zijn plan moet hij verdedigen.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Samira wil vanaf morgen elke operator een checklist laten invullen.\n\nEerste idee: “Ja, maar ze hebben al zoveel formulieren.”\n\nZin één, wat klopt: “Je wilt dat we fouten zien voordat de klant ze ziet, en dat wil ik ook.”\nZin twee, jouw kijk: “Ik zou eerst een ochtend meekijken, want ik weet nog niet bij welke stap het misgaat.”\n\nDan stil. Samira vraagt: “Hoe lang heb je nodig?” Nu praten jullie over de aanpak.',
          },
          ask: ['r2'],
        },
        {
          id: 'hear',
          title: 'Hoor wat ‘maar’ doet',
          teach: [
            'Lees beide versies hardop, met een korte stilte bij elk streepje. Luister terug bij het woordje ‘maar’: wat weet je dan nog van de zin ervoor?',
          ],
          why: [
            'Op papier lijkt ‘maar’ een klein woord. Hoor je het in je eigen stem, dan merk je hoe het de eerste helft wegduwt.',
          ],
          voice: {
            kind: 'read',
            text: 'Met maar. | Ja, een formulier is handig, | maar ik denk niet dat het werkt. | Zonder maar. | Je wilt de fouten eerder zien, | en dat wil ik ook. | Ik zou eerst een uur meekijken, | want ik weet nog niet waar het misgaat.',
            seconds: 45,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'clearEnd', 'heardBack'],
            compare: 'none',
          },
          ask: ['r3'],
        },
        {
          id: 'own',
          title: 'Nu jij, in twintig seconden',
          teach: [
            'Een collega zegt: “Morgen hangen we bij de lijn een bord met een doel per uur.” Jij vindt dat de ploeg eerst moet meepraten.\n\nAntwoord hardop in twee zinnen: wat je begrijpt of deelt, dan jouw kijk met één reden. Daarna stop je. Hoor je een ‘maar’, neem het dan nog eens op.',
          ],
          why: [
            'Onder een beetje spanning komt ‘ja, maar’ vanzelf terug. In je opname hoor je het, midden in een gesprek meestal niet.',
          ],
          voice: {
            kind: 'free',
            seconds: 20,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'thenQuiet', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat collega’s zeggen: “We zagen het anders, maar ik had wel het idee dat je me gehoord had.”',
      recall: [
        {
          q: 'Wouter stelt voor het weekoverleg te schrappen. Jij zegt: “Ja, maar dan hoort niemand meer wat er speelt.” Wat verander je het best?',
          hint: 'Wat weet Wouter na jouw zin over wat er van zijn eigen punt is aangekomen?',
          options: [
            'Je zorg vooraan zetten, en daarna pas “ja” zeggen',
            'Het woordje “maar” vervangen door “echter”, dat klinkt rustiger',
            'Eerst zeggen wat hij wil bereiken, dan jouw zorg',
            'Twee redenen erbij geven, dan weegt je zorg zwaarder',
          ],
          answer: 'Eerst zeggen wat hij wil bereiken, dan jouw zorg',
          why: '“Ja” alleen laat niet zien wat je begreep. Noem je zijn doel, zoals minder vergadertijd, dan kan hij jouw zorg ernaast leggen. “Echter” is hetzelfde woord in een net pak.',
        },
        {
          q: 'Een collega wil de voorraad voortaan met een app tellen. Jij ziet niets in het plan. Met welke zin kun je toch eerlijk beginnen?',
          hint: 'Welke zin blijft waar, ook als je het plan slecht vindt?',
          options: [
            '“Wat een slim idee van je, daar was ik zelf niet op gekomen.”',
            '“Als ik je goed begrijp, wil je minder tijd kwijt zijn aan tellen.”',
            '“Ik vraag me af of je hier wel lang genoeg over hebt nagedacht.”',
            '“Daar kunnen we zeker eens met elkaar naar gaan kijken, denk ik.”',
          ],
          answer: '“Als ik je goed begrijp, wil je minder tijd kwijt zijn aan tellen.”',
          why: 'Samenvatten is geen instemmen, dus het kan ook als je het oneens bent. Een compliment dat je niet meent, maakt je tweede zin ongeloofwaardig.',
        },
        {
          q: 'Een collega wil de klant morgen een oplossing laten zien. Jullie hebben alleen de cijfers van maandag. Je zei al: “Je wilt morgen iets tonen.” Wat is de beste tweede zin?',
          kind: 'best',
          hint: 'Kijk welke zin een reden geeft en ook iets doet met wat hij wil.',
          options: [
            '“Ik zou het een idee noemen en geen oplossing, want we hebben één dag gemeten.”',
            '“Ik vind je plan gewoon veel te vroeg, en dat zie je zelf denk ik ook wel.”',
            '“Ik zou nog niets laten zien, want we hebben pas één dag gemeten.”',
            '“Er zijn een hoop redenen om dit niet te doen, ik mail ze je vanavond.”',
          ],
          answer: '“Ik zou het een idee noemen en geen oplossing, want we hebben één dag gemeten.”',
          close: '“Ik zou nog niets laten zien, want we hebben pas één dag gemeten.”',
          why: 'Beide geven jouw kijk met een reden. De beste laat zijn doel heel: hij kan morgen toch iets tonen. Niets laten zien is beter als de klant een idee meteen als besluit opvat.',
        },
        {
          q: 'Je oefent een reactie op het plan van een collega en hoort in je opname: “Je wilt sneller omstellen, dat wil ik ook. Ik zie dit niet zitten.” Wat mist de ander het meest?',
          hint: 'Stel dat je zelf de ander bent. Welke vraag zou je nu stellen?',
          options: [
            'Een compliment over hem, zodat jouw kijk minder hard aankomt',
            'Een excuus dat je het er niet mee eens kunt zijn',
            'Jouw eerste zin nog een keer, maar dan langzamer',
            'Waarom je het niet ziet zitten en wat je zou doen',
          ],
          answer: 'Waarom je het niet ziet zitten en wat je zou doen',
          why: 'Zonder reden en zonder andere weg kan hij alleen vragen “waarom niet?” of zijn plan herhalen. Een compliment of excuus geeft hem niets om mee te werken.',
        },
        {
          q: 'Koppel elke zin aan wat hij doet.',
          kind: 'match',
          hint: 'Kijk bij elke zin over wie hij gaat: over de ander, over jou of over allebei.',
          pairs: [
            ['“Je zoekt meer rust op de afdeling, dat zoek ik ook.”', 'Noemt wat jullie delen'],
            ['“Ik zou het op één lijn proberen, want dan is een fout snel terug te draaien.”', 'Geeft jouw kijk met een reden'],
            ['“Goed punt, maar dat werkt hier niet.”', 'Neemt de erkenning meteen terug'],
          ],
          why: 'De eerste twee samen zijn een heel antwoord. De derde begint als erkenning, en ‘maar’ haalt die weg voordat de ander er iets aan heeft.',
        },
      ],
      practice: [
        {
          q: 'Je snapt nog niet waarom een collega zijn plan wil. Je bent het waarschijnlijk oneens. Zet je stappen in volgorde.',
          kind: 'order',
          hint: 'Welke stap kun je niet zetten zolang je een andere nog niet hebt gezet?',
          items: [
            'Vragen wat hij ermee wil bereiken',
            'Zijn antwoord in je eigen woorden teruggeven',
            'Zeggen wat jij dan zou doen, met één reden',
          ],
          why: 'Zonder zijn antwoord kun je niets teruggeven. En jouw kijk komt pas aan als hij heeft gehoord dat je hem begreep.',
        },
      ],
      situation: {
        scene: 'In een werksessie stelt een collega voor de klant vandaag al een nieuwe planning te sturen. Jij weet dat de leverdatum van een belangrijk onderdeel pas donderdag vaststaat.',
        ask: 'Zeg in twee zinnen dat je het anders ziet.',
        model: '“Je wilt dat de klant snel weet waar hij aan toe is, en dat wil ik ook. Ik zou de planning donderdag sturen, want dan staat de leverdatum vast.”',
        rubric: [
          'Je eerste zin noemt iets wat je echt begrijpt of deelt',
          'Je tweede zin zegt wat jij zou doen, met één reden',
          'Er zit geen ‘ja, maar’ in',
        ],
      },
      sayIt: 'Denk aan iets waar je het deze week niet mee eens was. Zeg het alsnog hardop in twee zinnen, met één reden en zonder ‘maar’.',
      terms: [
        { term: 'ja, maar', def: 'Een begin dat instemming geeft en die met het volgende woord weer terugneemt.' },
        { term: 'gedeeld doel', def: 'Wat jij en de ander allebei willen, ook als jullie een andere weg zien.' },
        { term: 'jouw kijk', def: 'Wat jij anders zou doen, gezegd als jouw voorstel, met één reden.' },
      ],
    },
    {
      id: 'speak.words.feedback',
      gist: 'Zeg feedback in vier zinnen, situatie, gedrag, effect en verzoek, binnen veertig seconden en over wat je zelf zag.',
      title: 'Feedback in vier zinnen',
      pre: [
        {
          q: 'Femke stuurt de actielijst voor de derde week te laat. Je gaat het haar zeggen. Welke zin kan ze het minst wegwuiven?',
          hint: 'Stel dat Femke zegt: “Dat valt wel mee.” Bij welke zin kun je iets aanwijzen?',
          options: [
            '“Je neemt die actielijst de laatste tijd niet serieus.”',
            '“Iedereen merkt dat je er met je hoofd niet bij bent.”',
            '“De lijst van maandag kwam pas woensdag om elf uur.”',
            '“We moeten het eens hebben over je gedrag in ons team.”',
          ],
          answer: '“De lijst van maandag kwam pas woensdag om elf uur.”',
          why: 'Een dag en een tijd kan ze nakijken. “Niet serieus” en “er met je hoofd niet bij” zijn jouw oordeel, en over een oordeel kun je lang twisten.',
        },
      ],
      parts: [
        {
          id: 'four',
          title: 'Vier zinnen',
          teach: [
            'Situatie, gedrag, effect, verzoek: één zin per stuk, in gewone woorden.\n\nSituatie, gedrag en impact samen heten SBI, uitgelegd in Projecten, in de les “Feedback die aankomt”. Hier zeg je het hardop, met een verzoek als vierde zin.\n\nHet lijkt op ‘wat ik zie, denk en wil’ uit de les “Zacht, hard of helder”. Het verschil: je noemt eerst het moment, zodat de ander weet waarover het gaat.',
          ],
          why: [
            'Met vier vaste plekken hoef je onder spanning niet te zoeken, en je merkt zelf wanneer er een vijfde zin bij sluipt.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'saw',
          title: 'Blijf bij wat je zag',
          teach: [
            'De zin over gedrag bevat wat een camera had gezien of gehoord: “Je kwam om tien over zeven.” Niet “je bent slordig” of “het boeit je niet”.\n\nKluger en DeNisi (1996) telden veel studies naar feedback op prestaties bij elkaar op, in het lab en op het werk. Gemiddeld hielp het, maar in ruim een derde van de gevallen ging de prestatie omlaag, eerder als de aandacht van de taak naar de persoon ging. Dat het voor jouw gesprek geldt, is onze stap.',
          ],
          why: [
            'Aan gedrag kan hij iets doen. Bij een oordeel over wie hij is, gaat zijn aandacht naar zichzelf verdedigen en blijft alles zoals het was.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'rest',
          title: 'Effect en verzoek',
          teach: [
            'Het effect is iets wat jij zag gebeuren of zelf merkte, niet wat ‘iedereen’ ervan vindt. Het verzoek is één ding, met een moment erbij.\n\nWarmte mag, als het waar is en over hem gaat: “Je uitleg over lijn 2 hielp de nieuwe operator vorige week echt.” Gebruik zo’n zin niet als verpakking. Zeg hem omdat je hem meent.',
          ],
          why: [
            'Zonder effect snapt de ander niet waarom je erover begint, en zonder verzoek weet hij niet wat je morgen van hem wilt.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Koen kwam drie weken op rij na de start van de overdracht.\n\nEerste idee: “Koen, zo kan het niet langer, je bent er nooit.” Hij noemt één dag dat hij op tijd was, en klaar.\n\nSituatie: “Het gaat om de overdracht van maandag.”\nGedrag: “Je kwam tien minuten na de start binnen.”\nEffect: “De nachtploeg moest de storing voor jou opnieuw uitleggen.”\nVerzoek: “Ben je donderdag om zeven uur binnen?”',
          },
          ask: ['r3'],
        },
        {
          id: 'clock',
          title: 'Binnen veertig seconden',
          teach: [
            'Lees de vier zinnen hardop, rustig, met een stilte bij elk streepje. Het past ruim binnen veertig seconden. Houd je tijd over, vul die dan niet op.',
          ],
          why: [
            'Lang praten voelt zorgvuldig. Bij elke extra zin vindt de ander er iets bij om over te beginnen in plaats van over je punt.',
          ],
          voice: {
            kind: 'read',
            text: 'Koen, het gaat om de overdracht van maandag. | Je kwam tien minuten na de start binnen. | De nachtploeg moest de storing voor jou opnieuw uitleggen. | Ben je donderdag om zeven uur binnen?',
            seconds: 40,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['calmPace', 'pauseAtMarks', 'clearEnd'],
            compare: 'none',
          },
          ask: ['r4'],
        },
        {
          id: 'real',
          title: 'Nu over een A3',
          teach: [
            'Nu een ronde Echte situaties: de A3 van je collega springt meteen naar een oplossing, en hij moet hem nog presenteren.\n\nZeg je vier zinnen. Situatie: toen je zijn A3 las. Gedrag: wat hij er wel en niet op zette. Effect: wat jij daardoor niet kon volgen. Verzoek: één ding, met een tijd.',
          ],
          why: [
            'Werk op papier lijkt veiliger om te bespreken dan gedrag. Toch is “je analyse deugt niet” net zo goed een oordeel als “je bent slordig”.',
          ],
          drill: { id: 'real', promptId: 'work:w23' },
          ask: ['r5'],
        },
      ],
      said: 'Wat collega’s zeggen: “Het duurde nog geen minuut, en ik wist wat ik woensdag anders moest doen.”',
      recall: [
        {
          q: 'Een collega zegde bij de klant iets toe zonder overleg. Zet je feedback in de volgorde van deze les.',
          kind: 'order',
          hint: 'Begin bij waar en wanneer. Eindig bij wat hij de volgende keer kan doen.',
          items: [
            '“Het gaat om het gesprek met de klant van vanmorgen.”',
            '“Je zei het rapport voor vrijdag toe zonder het mij te vragen.”',
            '“Daardoor moet ik mijn bezoek van donderdag verzetten.”',
            '“Vraag je het me de volgende keer eerst?”',
          ],
          why: 'Eerst het moment, dan wat hij deed, dan wat dat jou kostte, dan wat je vraagt. Begin je met het verzoek, dan weet hij niet waar het vandaan komt.',
        },
        {
          q: 'Je vindt dat een collega slordig rapporteert. Welke zin hoort op de plek van gedrag?',
          hint: 'Bij welke zin kunnen jullie samen iets openslaan om hem te controleren?',
          options: [
            '“Je rapport van vorige week was echt behoorlijk slordig.”',
            '“Je neemt het met de cijfers de laatste tijd niet zo nauw.”',
            '“In je rapport van vrijdag verschilden twee totalen.”',
            '“Het valt mij op dat de kwaliteit je de laatste tijd weinig boeit.”',
          ],
          answer: '“In je rapport van vrijdag verschilden twee totalen.”',
          why: 'Twee totalen die niet gelijk zijn, kun je aanwijzen. “Slordig” en “niet zo nauw” klinken als waarneming, maar zijn jouw conclusie.',
        },
        {
          q: 'Je gaf een collega feedback en hij antwoordt: “Dus jij vindt dat het mij niet interesseert?” Wat ging er waarschijnlijk mis?',
          hint: 'Waar denkt hij dat je het over had: over een moment of over hem?',
          options: [
            'Je zin ging over wie hij is, niet over wat hij deed',
            'Je sprak te kort, zodat hij je niet kon volgen',
            'Je gaf vooraf geen compliment om het effect te verzachten',
            'Je stelde geen vraag, dus hij wist niet wat je wilde',
          ],
          answer: 'Je zin ging over wie hij is, niet over wat hij deed',
          why: 'Zijn antwoord gaat over hemzelf, dus hij hoorde een oordeel. Een compliment vooraf had dat niet veranderd. Ga terug naar het moment: “Ik bedoel vrijdag, de twee totalen.”',
        },
        {
          q: 'De cijfers van een collega waren te laat. Welk effect kun je het best noemen?',
          hint: 'Welk gevolg heb je zelf meegemaakt, en kan hij zich voorstellen?',
          options: [
            '“Iedereen in het team vindt dat heel erg vervelend.”',
            '“Ik moest de klant vertellen dat het een dag later wordt.”',
            '“Dat is niet goed voor de sfeer en het vertrouwen hier.”',
            '“Als dit zo doorgaat, gaat het hele project nog mislukken.”',
          ],
          answer: '“Ik moest de klant vertellen dat het een dag later wordt.”',
          why: 'Dit is gebeurd en jij was erbij. “Iedereen” kun je niet waarmaken, en de sfeer en het mislukken zijn voorspellingen waar hij tegenin kan gaan.',
        },
        {
          q: 'Je gaf een collega in vier zinnen feedback over een lijst die te laat kwam, met je verzoek als laatste. Hij kijkt je aan en zegt niets. Wat doe je?',
          hint: 'Wiens beurt is het na een verzoek?',
          options: [
            'Een tweede voorbeeld van vorige maand erbij geven',
            'Uitleggen dat je het niet vervelend bedoelt, hoor',
            'Je verzoek herhalen, zodat het goed aankomt',
            'Stil blijven en wachten tot hij zelf reageert',
          ],
          answer: 'Stil blijven en wachten tot hij zelf reageert',
          why: 'Je hebt iets gevraagd, dus hij is aan zet. Een extra voorbeeld maakt van één punt een dossier, en een uitleg maakt je boodschap kleiner.',
        },
        {
          q: 'Je zei over een A3: “Je tekende een nieuwe kar, maar niet waarom monteurs nu lopen. Daardoor kon ik die stap niet volgen.” Welk verzoek past erachter?',
          hint: 'Na welk verzoek weet hij wat hij vanmiddag gaat doen?',
          options: [
            '“Kun je de oplossing als geheel nog wat scherper bekijken?”',
            '“Zet je er vandaag bij wat je bij dat lopen zag?”',
            '“Denk je zelf dat de manager dit gaat geloven?”',
            '“Wil je een oplossing voortaan grondiger analyseren?”',
          ],
          answer: '“Zet je er vandaag bij wat je bij dat lopen zag?”',
          why: 'Dit is één ding, met een dag, dat precies het gat vult. “Scherper” en “grondiger” zeggen niet wat hij moet doen.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke zin van de feedback aan zijn naam.',
          kind: 'match',
          hint: 'Zoek eerst de zin die om iets vraagt, en dan de zin die alleen een moment noemt.',
          pairs: [
            ['“Het gaat om de dagstart van dinsdag.”', 'Situatie'],
            ['“Je praatte door Priya heen.”', 'Gedrag'],
            ['“Haar vraag over de planning kwam daarna niet meer terug.”', 'Effect'],
            ['“Laat je haar donderdag uitpraten?”', 'Verzoek'],
          ],
          why: 'Elke zin doet één ding. Staat er in de zin over gedrag al een gevolg of een oordeel, haal dat eruit en zet het bij effect of laat het weg.',
        },
      ],
      situation: {
        scene: 'Een collega heeft deze maand drie keer een meetsessie op de vloer op het laatste moment afgezegd. Gisteren stond je alleen bij de lijn, met een operator die er tijd voor had vrijgemaakt.',
        ask: 'Geef je feedback in vier zinnen.',
        model: '“Gisteren om twee uur zouden we samen meten. Je zegde tien minuten van tevoren af in de app. De operator had zijn pauze verzet, en ik stond daar alleen met hem. Laat je het voortaan een dag eerder weten als je niet kunt?”',
        rubric: [
          'Je noemt één moment, niet “vaak” of “de laatste tijd”',
          'Je gedrag en effect zijn dingen die je zelf zag of merkte',
          'Je eindigt met één verzoek en bent dan stil',
        ],
      },
      sayIt: 'Denk aan iets wat een collega deze week deed en wat beter kon, of wat je juist goed vond. Zeg hardop je vier zinnen. Lukt het binnen veertig seconden?',
      terms: [
        { term: 'situatie', def: 'Wanneer en waar het was, zodat jullie over hetzelfde moment praten.' },
        { term: 'waarneembaar gedrag', def: 'Wat iemand deed of zei, zoals een camera het had kunnen vastleggen.' },
        { term: 'effect', def: 'Wat er door dat gedrag gebeurde of wat jij ervan merkte.' },
      ],
    },
    {
      id: 'speak.words.askortell',
      gist: 'Vraag als de ander iets weet of kan leren, zeg het als jij iets weet wat nu moet, en verpak geen oordeel als vraag.',
      title: 'Vragen of zeggen',
      pre: [
        {
          q: 'Je collega Hidde plant een meting op vrijdagmiddag. Jij weet dat de lijn dan stilstaat. Wat zeg je tegen hem?',
          hint: 'Wie van jullie twee heeft iets wat de ander niet heeft?',
          options: [
            '“Vrijdagmiddag staat de lijn stil, dus dan meet je niets.”',
            '“Denk je zelf dat vrijdagmiddag een handig moment is?”',
            '“Hoe heb je die meting gepland, en waar let je dan op?”',
            '“Prima, laat me na vrijdag weten wat je hebt gemeten.”',
          ],
          answer: '“Vrijdagmiddag staat de lijn stil, dus dan meet je niets.”',
          why: 'Jij hebt een feit dat hij mist. Een vraag laat hem raden naar iets wat je in één zin kunt zeggen. “Een handig moment?” is jouw mening met een vraagteken.',
        },
      ],
      parts: [
        {
          id: 'choose',
          title: 'Kies per persoon en moment',
          teach: [
            'Vragen of zeggen kies je per persoon en per moment.\n\nVraag als de ander iets weet wat jij niet weet, als hij het zelf moet leren kunnen, en als er tijd is. Zeg het als jij een feit hebt dat hij mist, als de tijd krap is, of als hij om je mening vraagt. Kan iemand zich bezeren, dan zeg je het meteen.\n\nWelke stijl bij wie past, staat in Projecten, in de les “Coachen, instrueren of delegeren”. Dit is vakwijsheid.',
          ],
          why: [
            'Een goede vraag laat de ander zelf nadenken, en dat kost tijd. Is die tijd er niet, of heeft hij de kennis niet, dan voelt vragen als een overhoring.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'hidden',
          title: 'Een vraag met een oordeel erin',
          teach: [
            '“Vind je zelf niet dat dit wat snel gaat?” is geen vraag. Het is jouw mening met een vraagteken erachter. De ander hoort het oordeel en moet ook nog raden wat je wilt. Dat is slechter dan gewoon vragen of gewoon zeggen.\n\nDe test: kun je met elk antwoord iets? Wil je maar één antwoord horen, zeg dat dan zelf: “Ik vind het snel gaan, want we hebben de oorzaak nog niet gezien.”',
          ],
          why: [
            'Wie merkt dat er een goed antwoord is, gaat dat zoeken of gaat dwarsliggen. In beide gevallen denkt hij niet meer na over het werk.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'switch',
          title: 'Wisselen als het niet werkt',
          teach: [
            'Werkt je keuze niet, wissel dan en zeg dat erbij.\n\nJe vroeg, en het blijft stil of draait rond: “Ik zeg nu gewoon wat ik zie.”\nJe zei het, en hij gaat zich verdedigen: “Misschien mis ik iets. Wat heb jij gezien?”',
          ],
          why: [
            'Zeg je hardop dat je wisselt, dan voelt het niet als een strikvraag die alsnog op jouw mening uitloopt.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Nadia heeft voor de teamleiders een scherm gemaakt met veertien cijfers en laat het je over een uur zien.\n\nJij vraagt: “Wat wil een teamleider hier morgenochtend mee doen?” Ze zegt: “Alles, gewoon het totaalplaatje.” Je vraagt: “En welk cijfer kijkt hij eerst?” Ze zegt: “Ligt eraan.”',
            ask: 'Wat doe je nu, en wat zeg je?',
            reveal: 'Je vragen draaien rond en de tijd dringt, dus je wisselt openlijk:\n\n“Ik stop met vragen en zeg wat ik zie. Ik zocht net een minuut naar de uitval. Voor de dagstart zou ik vier cijfers kiezen.”\n\nDan een vraag die echt open is: “Welke vier zou jij houden?” Elk antwoord helpt je verder.',
          },
          ask: ['r3'],
        },
        {
          id: 'drill',
          title: 'Eerst de vraag',
          teach: [
            'Nu een ronde Echte situaties: een leerling stelt een experiment voor dat duidelijk gaat mislukken. Jij bent coach en je vraagt.\n\nStel een vraag waarbij je met elk antwoord iets kunt, zoals naar wat hij verwacht te zien. Stop dan en laat hem denken.',
          ],
          why: [
            'Een experiment dat klein mislukt, kan hem meer leren dan jouw uitleg. Dat hangt af van wat het kost als het misgaat.',
          ],
          drill: { id: 'real', promptId: 'work:w32' },
          ask: ['r4'],
        },
        {
          id: 'tell',
          title: 'En nu: zeggen',
          teach: [
            'Je vroeg de leerling wat hij verwacht, en hij zegt: “Komt wel goed.” Nu start het experiment over een uur op een drukke lijn, en een fout kost een hele dienst productie.\n\nWissel openlijk: zeg dat je nu niet meer vraagt. Zeg dan wat je wilt, geef je reden en sluit af met één echte vraag, voor als hij iets weet wat jij mist. Stop dan.',
          ],
          why: [
            'Dezelfde persoon kan op maandag een vraag nodig hebben en op dinsdag een duidelijke zin. Wat er veranderde, is de prijs van een misser.',
          ],
          voice: {
            kind: 'free',
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'clearEnd', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat leerlingen zeggen: “Ik hoor liever wat je denkt dan dat ik het moet raden uit je vragen.”',
      recall: [
        {
          q: 'Een nieuwe collega vraagt: “Zal ik dit zo naar de klant sturen?” Je ziet dat het totaal onderaan niet klopt. Wat zeg je?',
          hint: 'Wat weet jij al, en wat vraagt hij van je?',
          options: [
            '“Wat vind je zelf van de bedragen die erin staan?”',
            '“Kun je het voor het sturen nog eens rustig doorlezen?”',
            '“Ziet er netjes uit, ik kijk straks zelf de puntjes na.”',
            '“Nog niet: het totaal onderaan klopt niet met de regels.”',
          ],
          answer: '“Nog niet: het totaal onderaan klopt niet met de regels.”',
          why: 'Hij vraagt om je oordeel en jij ziet een fout die nu de deur uit dreigt te gaan. Zeg het. Vragen wat hij zelf vindt, maakt er een raadspel van.',
        },
        {
          q: 'In welke situatie past een vraag het best, beter dan meteen zeggen wat jij vindt?',
          hint: 'Waar weet de ander meer dan jij, en is er nog ruimte om na te denken?',
          options: [
            'Een teamleider kent de storingen van zijn lijn beter dan jij en moet het plan straks dragen',
            'Een stagiair staat op het punt een hele dag op de verkeerde locatie te gaan meten',
            'Je manager vraagt welke van twee opzetten jij zelf zou kiezen voor het project',
            'Over tien minuten begint de presentatie en op de tweede slide staat een verkeerd getal',
          ],
          answer: 'Een teamleider kent de storingen van zijn lijn beter dan jij en moet het plan straks dragen',
          why: 'Hij heeft kennis die jij mist en hij moet er zelf mee verder. In de andere drie weet jij iets wat nu nodig is, of er wordt om je mening gevraagd.',
        },
        {
          q: 'Je loopt met een teamleider langs zijn lijn. Welke vraag verbergt een oordeel?',
          hint: 'Bij welke vraag is er maar één antwoord dat de vrager wil horen?',
          options: [
            '“Waar in de lijn zag jij het werk stil komen te liggen?”',
            '“Heb je er niet aan gedacht om eerst te gaan kijken?”',
            '“Wat verwacht je dat er verandert als dit werkt?”',
            '“Wie van de operators heeft hier al naar gekeken?”',
          ],
          answer: '“Heb je er niet aan gedacht om eerst te gaan kijken?”',
          why: 'De vrager vindt dat hij had moeten kijken. Zeg dat dan: “Ik zou eerst gaan kijken.” Op de andere drie vragen is elk antwoord bruikbaar.',
        },
        {
          q: 'Je zei tegen Wouter: “Ik vind je planning te krap.” Hij legt nu al twee minuten uit waarom alles klopt. Wat zeg je?',
          hint: 'Zeggen leverde verdediging op. Wat heb je nog niet geprobeerd?',
          options: [
            '“Tel de dagen maar na, dan zie je zelf dat het niet past.”',
            '“Ik draai het om: welke dag mag volgens jou uitlopen?”',
            '“Merk je dat je nu vooral jezelf aan het verdedigen bent?”',
            '“Goed, we merken het wel als de eerste datum niet lukt.”',
          ],
          answer: '“Ik draai het om: welke dag mag volgens jou uitlopen?”',
          why: 'Je wisselt openlijk van zeggen naar vragen, en op elk antwoord kun je door. Nog eens zeggen levert nog eens verdedigen op, en weglopen lost de krappe planning niet op.',
        },
        {
          q: 'Een leerling wil aan één werkbank een uur lang een andere volgorde proberen. Jij verwacht dat het niet werkt, en misgaan kost bijna niets. Waarom past hier een vraag?',
          hint: 'Wat krijgt de leerling als het misgaat, en wat kost dat?',
          options: [
            'Hij kan van de uitkomst zelf leren, en een misser kost weinig',
            'Als coach hoor je je eigen mening voor je te houden, ook later',
            'Dan kun je naderhand zeggen dat je hem hebt gewaarschuwd',
            'Een vraag klinkt vriendelijker, ook als er veel op het spel staat',
          ],
          answer: 'Hij kan van de uitkomst zelf leren, en een misser kost weinig',
          why: 'De lage prijs maakt ruimte om te leren. Kost een misser veel, dan zeg je het. Een vraag om later gelijk te krijgen is een verkapte mening.',
        },
        {
          q: 'Koppel elke situatie aan wat je doet.',
          kind: 'match',
          hint: 'Kijk per situatie wie iets weet wat de ander mist, en hoeveel haast er is.',
          pairs: [
            ['Een operator kent de machine beter dan jij, en er is tijd', 'Vragen en luisteren'],
            ['Jij hebt een feit dat je collega mist, en het moet vandaag', 'Het zeggen, met je reden'],
            ['Je vragen draaien al tien minuten rond', 'Hardop wisselen naar zeggen'],
          ],
          why: 'De keuze volgt uit wie wat weet en hoeveel tijd er is. En een keuze die niet werkt, mag je veranderen.',
        },
      ],
      practice: [
        {
          q: 'Je bespreekt met een collega een stilstand aan station 3. Welke zinnen zijn echte vragen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Kun je bij de vraag met elk antwoord iets, of hoop je op één antwoord?',
          options: [
            '“Wat zag je gebeuren vlak voor de stop?”',
            '“Is jouw antwoord niet een beetje kort door de bocht?”',
            '“Waarom heb je niet gewoon de cijfers gepakt?”',
            '“Wat zou jou overtuigen dat het iets anders is?”',
            '“Denk je niet dat de ploeg dit gaat haten?”',
          ],
          answers: ['“Wat zag je gebeuren vlak voor de stop?”', '“Wat zou jou overtuigen dat het iets anders is?”'],
          why: 'Op deze twee kan elk antwoord jullie verder helpen. In de andere drie zit het oordeel al: te kort door de bocht, cijfers vergeten, de ploeg is tegen.',
        },
      ],
      situation: {
        scene: 'Een collega wil morgen in de stuurgroep een besparing noemen die hij uit één week data heeft berekend. Hij vraagt je niets.',
        ask: 'Kies vragen of zeggen, spreek het uit, en bedenk wat je zegt als dat niet werkt.',
        model: '“Ik zeg het je liever nu dan morgen: noem het een eerste schatting, want we hebben maar één week gemeten.” Gaat hij zich verdedigen: “Misschien mis ik iets. Wat maakt dat die week een gewone week was?”',
        rubric: [
          'Bij zeggen staat je punt voorop, met een reden',
          'In je vraag zit geen verstopt oordeel',
          'Je wisselt openlijk als de eerste keuze niet werkt',
        ],
      },
      sayIt: 'Denk aan een vraag die je laatst stelde terwijl je het antwoord al wist. Zeg nu hardop wat je eigenlijk vond, met je reden.',
      terms: [
        { term: 'verkapte mening', def: 'Een vraag waarbij je maar één antwoord wilt horen.' },
        { term: 'echte vraag', def: 'Een vraag waarbij je met elk antwoord iets kunt.' },
        { term: 'openlijk wisselen', def: 'Hardop zeggen dat je van vragen naar zeggen gaat, of andersom.' },
      ],
    },
    {
      id: 'speak.words.badnews',
      gist: 'Zet slecht nieuws voorop, na hooguit één waarschuwende zin, wees dan stil en maak het niet kleiner als de reactie komt.',
      title: 'Slecht nieuws in je eerste zin',
      pre: [
        {
          q: 'Je moet de sponsor vertellen dat de go-live van 1 maart drie weken later wordt. Waarmee begin je?',
          hint: 'Na welke zin weet hij wat er voor hem verandert?',
          options: [
            '“We hebben de afgelopen weken heel hard gewerkt met het team.”',
            '“Hoe kijk je op dit moment zelf tegen de planning aan?”',
            '“Er zijn in de planning wat uitdagingen die ik wil doornemen.”',
            '“De go-live schuift op, van 1 maart naar 22 maart.”',
          ],
          answer: '“De go-live schuift op, van 1 maart naar 22 maart.”',
          why: 'Hij weet meteen wat er verandert. Na elke andere opening moet hij nog raden of het meevalt of tegenvalt.',
        },
      ],
      parts: [
        {
          id: 'first',
          title: 'Het nieuws voorop',
          teach: [
            'Bij slecht nieuws wil je eerst uitleggen. Draai het om: eerst wat er verandert, dan pas waarom. “De meting van vorige week kunnen we niet gebruiken.”\n\nTwee Amerikaanse onderzoekers lieten 145 mensen kiezen tussen versies van bedachte slechte berichten. De meesten hadden liever weinig of geen aanloop (Manning en Amare, 2017). Dat was op papier. De stap naar jouw gesprek is onze stap.\n\nVroeg melden staat in Projecten, in de les “Eerlijke status”.',
          ],
          why: [
            'Tijdens een aanloop voelt de ander dat er iets komt en gaat hij raden. Hij luistert dan waar het heen gaat, niet naar wat je uitlegt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'warn',
          title: 'Eén waarschuwende zin',
          teach: [
            'Soms helpt één korte zin vooraf: “Ik heb slecht nieuws over de planning.” Daarna komt meteen het nieuws.\n\nDoe dat als het de ander zelf raakt: zijn baan, zijn naam of iets wat hij beloofde. Moet er nu gehandeld worden, zoals bij gevaar, sla de zin dan over. De lezers in het onderzoek wilden bij feiten over de buitenwereld geen aanloop. De rest is vakwijsheid.',
          ],
          why: [
            'Een waarschuwing geeft de ander twee tellen om te gaan zitten. Wordt het een alinea, dan is het weer een aanloop.',
          ],
          ask: ['r1'],
        },
        {
          id: 'silence',
          title: 'En dan stil',
          teach: [
            'Na het nieuws stop je. Niet meteen de oorzaak, niet meteen je herstelplan, geen “maar het goede nieuws is”.\n\nDe ander is bezig: met zijn agenda, zijn baas, de klant aan wie hij iets beloofde. Wat je nu zegt, hoort hij half. Tel in je hoofd tot vijf. Komt er niets, vraag dan: “Wil je eerst de oorzaak horen, of wat ik voorstel?”',
          ],
          why: [
            'De eerste vraag van de ander vertelt wat hem het meest raakt. Vul je de stilte, dan beantwoord je vragen die hij niet had.',
          ],
          ask: ['r2'],
        },
        {
          id: 'react',
          title: 'De eerste reactie',
          teach: [
            'Reken op een reactie: boosheid, ongeloof, “kan het echt niet?”. Benoem wat je hoort: “Ik snap dat dit slecht valt, je hebt die datum genoemd.” Laat het nieuws even groot. Zeg niet “misschien worden het twee weken” omdat hij schrikt.\n\nZeg daarna wat vaststaat, wat nog open is en wanneer hij meer hoort. Beloof wat je kunt waarmaken. Meer over zo’n gesprek staat in Projecten, “Moeilijke gesprekken”.',
          ],
          why: [
            'Maak je het nieuws kleiner om de sfeer te redden, dan plant hij met iets wat niet klopt, en moet je het later nog eens brengen.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Je maakte een fout in een berekening: de besparing is half zo groot als je vorige week zei. De productiemanager heeft jouw getal al in zijn plan gezet.\n\nJij: “Ik heb slecht nieuws over de besparing. Die is half zo groot als ik zei.”\nHij: “Dat meen je niet. Ik heb dat getal al doorgestuurd.”',
            ask: 'Wat zeg je nu, en wat laat je weg?',
            reveal: '“Ik snap dat dit vervelend is, je hebt het al gedeeld. Het blijft de helft: ik heb elke ploeg dubbel geteld. Dat is mijn fout. De meting zelf klopt. Vanmiddag om vier uur krijg je het nieuwe getal op één blad, om door te sturen.”\n\nWeg laat je: “misschien valt het nog mee”, een lange verontschuldiging en hoe druk je het had.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'say',
          title: 'Zeg het de sponsor',
          teach: [
            'Nu hardop. De go-live van 1 maart wordt 22 maart, omdat de koppeling met het voorraadsysteem nog niet werkt. De sponsor spreekt, jij antwoordt.\n\nGeef het nieuws, met hooguit één waarschuwende zin ervoor, en wees stil. Na zijn reactie: benoem wat je hoort, laat het nieuws even groot en zeg wanneer hij meer hoort.',
          ],
          why: [
            'Het nieuws zeggen lukt op papier makkelijk. Het moeilijke moment is de seconde na zijn reactie, en die oefen je door hem te horen.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Je wilde me spreken. Ik heb tien minuten, dus vertel: hoe staan we ervoor?',
              'Ik heb 1 maart al aan de directie beloofd. Kunnen we niet gewoon toch live gaan?',
            ],
            seconds: 75,
            measure: ['pauses', 'pace'],
            check: ['noShrink', 'heldLine', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat sponsors zeggen: “Ik was niet blij, maar ik kon er dezelfde middag iets mee.”',
      recall: [
        {
          q: 'Tobias heeft zijn mensen ingeroosterd om met de nieuwe scanner te leren werken. De trainer is uitgevallen. Met welke zin zet je het nieuws voorop?',
          hint: 'Na welke zin kan Tobias zijn rooster al aanpassen?',
          options: [
            '“Je weet dat we al een tijdje met de planning zitten te puzzelen.”',
            '“De scannertraining van donderdag gaat voor jouw ploeg niet door.”',
            '“Ik wil je meenemen in wat er de afgelopen week is gebeurd.”',
            '“Voordat ik iets zeg: we hebben er veel moeite voor gedaan.”',
          ],
          answer: '“De scannertraining van donderdag gaat voor jouw ploeg niet door.”',
          why: 'Dit is het nieuws zelf. De andere drie zijn aanloop: hij hoort dat er iets komt en gaat raden wat.',
        },
        {
          q: 'Bij welk slecht nieuws past één waarschuwende zin vooraf? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Vraag je bij elk geval af: raakt het de ander zelf, en moet er nu meteen iets gebeuren?',
          options: [
            'Een operator staat naast een machine waarvan de afscherming los zit',
            'Een teamlid hoort dat zijn tijdelijke contract niet wordt verlengd',
            'Een collega hoort dat het overleg over de planning naar kamer 3 gaat',
            'Een sponsor hoort dat de datum die hij noemde niet gehaald wordt',
            'Een collega hoort dat zijn voorstel voor de klant is afgewezen',
          ],
          answers: ['Een teamlid hoort dat zijn tijdelijke contract niet wordt verlengd', 'Een sponsor hoort dat de datum die hij noemde niet gehaald wordt', 'Een collega hoort dat zijn voorstel voor de klant is afgewezen'],
          why: 'Een contract, een genoemde datum en een afgewezen voorstel raken de persoon zelf. Bij de losse afscherming kan iemand gewond raken: zeg het direct. Een andere kamer is geen slecht nieuws.',
        },
        {
          q: 'Je vertelde de sponsor net dat de levering vier weken later komt. Hij pakt zijn telefoon en begint in zijn agenda te bladeren. Wat doe je?',
          hint: 'Waar is zijn aandacht nu, en wat kan hij dan nog horen?',
          options: [
            'Alvast doorpraten over de oorzaak, zodat er geen tijd verloren gaat',
            'Zeggen dat het achteraf misschien nog wel zal meevallen',
            'Aanbieden er een andere keer op terug te komen en gaan',
            'Niets zeggen tot hij opkijkt, ook als dat lang voelt',
          ],
          answer: 'Niets zeggen tot hij opkijkt, ook als dat lang voelt',
          why: 'Hij rekent uit wat dit voor hem betekent. Uitleg hoort hij nu half, en geruststellen maakt het nieuws kleiner dan het is. Kijkt hij op, dan komt zijn eerste vraag.',
        },
        {
          q: 'Je vertelde de sponsor dat de oplevering drie weken later wordt. Hij zegt: “Drie weken? Maak er twee van.” Wat is het beste antwoord?',
          kind: 'best',
          hint: 'Let op twee dingen: blijft het nieuws even groot, en weet hij wat er nu gebeurt?',
          options: [
            '“Ik snap dat twee je zou helpen. Het blijft drie, en vrijdag laat ik zien waar de tijd in zit.”',
            '“Het blijft drie weken. Twee kan ik niet waarmaken, want de koppeling werkt nog niet.”',
            '“Twee weken wordt krap, maar ik ga mijn best doen om daar dicht in de buurt te komen.”',
            '“Dat begrijp ik. Laten we twee à drie weken zeggen en kijken hoe het de komende tijd loopt.”',
          ],
          answer: '“Ik snap dat twee je zou helpen. Het blijft drie, en vrijdag laat ik zien waar de tijd in zit.”',
          close: '“Het blijft drie weken. Twee kan ik niet waarmaken, want de koppeling werkt nog niet.”',
          why: 'Beide houden drie weken. De beste laat horen wat hij wil en geeft een volgend moment. Het korte antwoord past als hij het voor de derde keer vraagt en er niets meer te bespreken is.',
        },
        {
          q: 'Je oefende je bericht en hoort terug: “Eerst het goede nieuws: de tests lopen prima. Alleen wordt de oplevering wat later.” Wat is het probleem?',
          hint: 'Wat onthoudt de ander als hij alleen de eerste zin goed hoort?',
          options: [
            'Het nieuws staat achter iets goeds, en het klinkt klein en vaag',
            'De oorzaak ontbreekt, en die hoort in je eerste zin te staan',
            'Je noemt de tests, en die mag je pas na een week melden',
            'Je zegt niet dat je het vervelend vindt voor de ander',
          ],
          answer: 'Het nieuws staat achter iets goeds, en het klinkt klein en vaag',
          why: '“Alleen” en “wat later” maken het klein, en hoeveel later weet hij niet. De tests mag je noemen, na het nieuws.',
        },
      ],
      practice: [
        {
          q: 'Je brengt slecht nieuws dat de ander zelf raakt. Zet de stappen in de volgorde van deze les.',
          kind: 'order',
          hint: 'Welke stap kun je pas zetten als de ander iets heeft gezegd of gedaan?',
          items: [
            'Eén zin dat je slecht nieuws hebt',
            'Het nieuws zelf',
            'Stil zijn tot de eerste reactie',
            'Benoemen wat je van de ander hoort',
            'Zeggen wat vaststaat en wanneer meer komt',
          ],
          why: 'De waarschuwing gaat vooraf aan het nieuws, en de stilte lokt de reactie uit. Die benoem je, en dan sluit je af met wat nu geldt.',
        },
      ],
      situation: {
        scene: 'Je klant heeft twee operators vrijgemaakt voor een verbeterweek die maandag begint, en de teamleider heeft zijn ploeg ingelicht. Vrijdagmiddag hoor je dat jij die week op een andere opdracht zit.',
        ask: 'Bel de teamleider. Wat zeg je, ook na zijn reactie?',
        model: '“Ik heb slecht nieuws over maandag. Ik kan de verbeterweek niet doen.” (stil) “Ik snap dat dit hard aankomt, je hebt je ploeg al ingelicht. Aan maandag kan ik niets veranderen. Dinsdag om twaalf uur hoor je van mij wie het kan overnemen of wanneer het wel kan.”',
        rubric: [
          'Het nieuws staat voorop, na hooguit één waarschuwende zin',
          'Na de reactie blijft het nieuws even groot',
          'Je zegt wat vaststaat en wanneer hij meer hoort',
        ],
      },
      sayIt: 'Denk aan slecht nieuws dat je laatst met een aanloop bracht. Zeg het opnieuw hardop: nieuws voorop, dan vijf tellen stil.',
      terms: [
        { term: 'nieuws voorop', def: 'Eerst zeggen wat er verandert, en pas daarna waarom.' },
        { term: 'waarschuwende zin', def: 'Eén korte zin die zegt dat er slecht nieuws komt, direct gevolgd door het nieuws.' },
        { term: 'eerste reactie', def: 'Wat de ander meteen zegt of doet, vaak ongeloof, boosheid of onderhandelen.' },
      ],
    },
  ],
};
