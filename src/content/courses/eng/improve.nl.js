// eng.improve (NL): Technisch probleemoplossen, 4 onderwerpen × 4 niveaus: de grondoorzaak vinden (5 keer waarom, Ishikawa, is/is-niet, verifiëren), feiten, data en experimenten (gemba, opknippen, meten, DOE), PDCA en de A3 (PDCA, A3, 8D, A3 bespreken), kaizen en de waardestroom (kaizen, VSM, begeleiden, het verbetersysteem).
export default {
  lessons: [
    {
      id: "eng.improve.whys",
      gist: "5 keer waarom vraagt door tot een grondoorzaak die het probleem stopt als je hem weghaalt; de daarom-toets achterstevoren controleert de keten.",
      title: "5 keer waarom: voorbij het symptoom",
      pre: [
        {
          q: "Een machine valt stil omdat er een zekering is doorgeslagen. De monteur zet een nieuwe zekering en de machine draait weer. Wat heeft de monteur opgelost?",
          options: [
            "Het symptoom; wat de zekering liet doorslaan, is er nog",
            "De grondoorzaak, want de machine draait weer",
            "Helemaal niets, want de zekering was niet het probleem",
            "De overbelasting, want een nieuwe zekering kan meer stroom aan",
          ],
          answer: "Het symptoom; wat de zekering liet doorslaan, is er nog",
          why: "De zekering deed haar werk. Iets liet de machine te veel stroom trekken, en dat is er nog, dus de zekering slaat weer door.",
        },
      ],
      parts: [
        {
          id: "chain",
          title: "5 keer waarom en Ohno’s keten",
          teach: [
            "5 keer waarom (5 whys) is het eenvoudigste oorzaakgereedschap in Lean (de verbeteraanpak die uit het productiesysteem van Toyota komt). Je begint bij het probleem en vraagt bij elk antwoord opnieuw “waarom?”, tot je bij een oorzaak komt waar je iets mee kunt.\n\nTaiichi Ohno, de architect van het Toyota-productiesysteem, beschrijft het in zijn boek Toyota Production System (Engels 1988). Vijf is een vuistregel, geen wet: soms zijn drie keer genoeg, soms zijn het er zeven.",
            "Ohno’s eigen voorbeeld. Waarom viel de machine stil? Een zekering sloeg door door overbelasting. Waarom overbelast? Het lager (de ring met kogels waarin de as draait) kreeg te weinig smering. Waarom? De smeerpomp pompte te weinig. Waarom? Zijn as was versleten en rammelde. Waarom? Er zat geen zeef (strainer) in, dus kwam er metaalgruis in de pomp.\n\nDe tegenmaatregel is een zeef. Een nieuwe zekering, of zelfs een nieuwe pomp, had alleen een symptoom behandeld: wat je ziet, niet wat het veroorzaakt.",
          ],
          why: [
            "Het eerste antwoord noemt meestal alleen wat je kunt zien. Bij elk antwoord opnieuw waarom vragen haalt de zichtbare lagen weg, tot je bij iets komt wat je kunt veranderen.",
            "Elk antwoord in Ohno’s keten noemt de oorzaak van het antwoord ervoor. De keten stopt bij de zeef, omdat daar iets blijvend te veranderen valt.",
          ],
          simpler: [
            "Denk aan het kleine kind dat blijft vragen waarom. Na elk antwoord komt weer de vraag, tot er geen antwoorden meer komen en je weet wat er echt achter zit. Meer is dit gereedschap niet.",
            "Denk aan de verstopte gootsteen. Het water eruit scheppen laat het even goed lijken, maar de gootsteen loopt weer vol tot je de sifon eronder schoonmaakt.",
          ],
          model: { id: "eng.improve.whys.chain", after: 1 },
          ask: ["r0"],
        },
        {
          id: "rootcause",
          title: "Grondoorzaak en tegenmaatregel",
          teach: [
            "Een grondoorzaak is de oorzaak die het probleem stopt als je hem weghaalt. Toyota noemt de actie een tegenmaatregel (countermeasure) en geen oplossing: het is een stap die je test, en je past hem aan als het probleem terugkomt.\n\nControleer een keten met de daarom-toets: lees hem van achteren naar voren en zeg “daarom” tussen elke stap. “Geen zeef, daarom gruis in de pomp, daarom een versleten as...” Volgt een stap niet uit de vorige, dan zit er een gat in de keten.",
          ],
          why: [
            "Alleen een oorzaak waarmee het probleem verdwijnt als je die wegneemt, verklaart het probleem. Als je de actie een test noemt, blijft het team kijken of het probleem echt wegblijft.",
          ],
          simpler: [
            "Denk aan de lange rij dominostenen. Haal je de juiste steen vooraan weg, dan valt er daarna niets meer om. Om de rij te controleren loop je die van het eind terug en kijk je of elke steen echt de volgende raakt.",
          ],
          ask: ["r1", "r2", "r3"],
        },
        {
          id: "rules",
          title: "Drie regels voor eerlijke waaroms",
          teach: [
            "Drie regels houden een 5 keer waarom eerlijk. Begin bij een scherpe probleemstelling (problem statement): wat, waar, hoeveel, sinds wanneer (bijvoorbeeld: “40 stops per dienst op machine 3, sinds maandag”). Beantwoord elke waarom met iets wat je op de vloer hebt gecheckt, niet met een gok.\n\nEn blijf bij het proces, niet bij de persoon. “De operator vergat het” schuift de vraag door: waarom liet het proces dat gebeuren, en waarom ving niets het op?",
          ],
          why: [
            "Een vaag probleem of een gegokt antwoord stuurt de keten alle kanten op. Een persoon de schuld geven stopt de keten te vroeg, terwijl vragen wat het proces toeliet de keten op gang houdt.",
          ],
          simpler: [
            "Denk aan de automonteur. Die vraagt wanneer het gerammel begon en bij welke snelheid, rijdt zelf mee om het te horen, en kijkt naar wat er met de auto gebeurde in plaats van de bestuurder de schuld te geven.",
          ],
          ask: ["r5"],
        },
        {
          id: "practice",
          title: "In de praktijk: doodlopende wegen",
          teach: [
            "Wat je in de praktijk ziet: een 5 keer waarom in tien minuten aan het teambord, die eindigt bij “operator niet opgelet” of “geen budget”. Allebei doodlopend: je kunt er niets mee.\n\nHet gereedschap heeft ook echte grenzen: het volgt één keten, en het vindt wat de groep al dacht. Gebruik het voor alledaagse problemen op de plek waar ze ontstaan. Scherpe vraag: “Als we deze laatste waarom oplossen, stopt het eerste probleem dan, en hoe weten we dat?”",
          ],
          example: {
            kind: "worked",
            text: "In een fabriek die doppen spuitgiet, laat een robotgrijper doppen op de vloer vallen: zo’n 40 stops per dienst. Je doet met de teamleider een 5 keer waarom aan de machine.\n\nStap 1, waarom laat de grijper doppen vallen? Hij pakt ze uit het midden (gecheckt: afdrukken op de gevallen doppen). Stap 2, waarom uit het midden? De doppen komen op wisselende plekken op de transportband aan. Stap 3, waarom? De zijgeleider van de band zit los. Stap 4, waarom los? De bouten trillen los. Stap 5, waarom? Er zit geen borgmiddel (thread-lock) op en de weekcontrole neemt ze niet mee.\n\nDaarom-toets voor de vallende doppen, achterstevoren: geen borgmiddel en geen controle, daarom losse bouten, daarom een losse geleider, daarom doppen uit het midden, daarom vallen ze. Klopt. Tegenmaatregel: borgmiddel op de bouten en de geleider in de weekcontrole. Voorspelling: minder dan 5 stops per dienst binnen een week.",
            split: "Daarom-toets voor de vallende doppen, achterstevoren:",
          },
          why: [
            "Antwoorden als “operator niet opgelet” noemen geen omstandigheid die iemand kan veranderen. Alleen een keten die eindigt bij iets wat je kunt testen en daarna controleren, leidt tot actie.",
          ],
          simpler: [
            "Denk aan de doodlopende straat. Je rijdt vol vertrouwen in, maar aan het eind kun je nergens meer heen. Bij de straat met kruisingen kun je nog afslaan en iets doen. Zo werkt het ook met slotantwoorden.",
          ],
          ask: ["r4"],
        },
      ],
      said: "Wat engineers zeggen: “Kom niet met ‘de sensor was vuil’. Waarom was hij vuil, en waarom zag niemand het?”",
      recall: [
        {
          q: "Een lijn valt vier keer per dienst stil door een doorgeslagen zekering, en elke stop kost 15 minuten. Een manager zegt: “Een zekering vervangen is zo gedaan, we redden ons.” Wat is het beste antwoord?",
          options: [
            "Eens: 15 minuten per stop is kort, dus het probleem is klein",
            "Een zwaardere zekering plaatsen, zodat die veel minder vaak doorslaat",
            "De operators trainen om de lijn na een stop sneller te herstarten",
            "Die stops tellen op tot uren per week; vraag waarom de zekering doorslaat",
          ],
          answer: "Die stops tellen op tot uren per week; vraag waarom de zekering doorslaat",
          why: "Vier stops van 15 minuten tellen elke week op tot uren, en de oorzaak achter de doorgeslagen zekering is er nog.",
        },
        {
          q: "Een machine valt steeds stil. Drie mensen wijzen elk een andere oorzaak aan. Waaraan herken je de echte oorzaak?",
          hint: 'Je kunt kijken naar wie het zegt, maar je kunt ook iets uitproberen. Wat?',
          options: [
            "De meest ervaren engineer noemt haar",
            "De storing blijft weg als je haar aanpakt",
            "Ze ging in de tijd als eerste mis",
            "Ze is het antwoord na vijf keer “waarom?”",
          ],
          answer: "De storing blijft weg als je haar aanpakt",
          why: "Een oorzaak herken je aan wat er gebeurt als je haar weghaalt. Komt het probleem toch terug, dan zat er nog iets anders achter. Ervaring en doorvragen helpen je zoeken, maar bewijzen niets. Zo’n echte oorzaak heet een grondoorzaak.",
        },
        {
          q: "Een team vroeg vijf keer “waarom?” en heeft nu een rij antwoorden, van storing tot oorzaak. Hoe ga je na of die antwoorden logisch op elkaar volgen?",
          options: [
            "Tellen of de rij echt uit vijf stappen bestaat",
            "De operator de rij laten nalezen en ondertekenen",
            "De rij terug lezen, met “daarom” tussen de stappen",
            "De rij naast een rapport van vorig jaar leggen",
          ],
          answer: "De rij terug lezen, met “daarom” tussen de stappen",
          why: "Bijvoorbeeld: het filter zat dicht, dáárom kreeg de pomp geen olie, dáárom liep hij vast. Klinkt een stap raar, dan ontbreekt er iets of klopt een antwoord niet. Of het ook echt zo gebeurd is, kijk je daarna op de vloer na.",
        },
        {
          q: "Een team heeft een idee om een fout op de lijn weg te nemen. De teamleider wil het nog geen “oplossing” noemen, en bij Toyota doen ze dat ook niet. Waarom is dat verstandig?",
          hint: 'Een oplossing klinkt als klaar. Wat weet je op de dag van invoeren nog niet?',
          options: [
            "Het idee kan nog tegenvallen en moet getest worden",
            "Het lost het probleem maar tijdelijk op",
            "Zo lijkt het idee goedkoper dan het is",
            "Een oplossing moet eerst langs het management",
          ],
          answer: "Het idee kan nog tegenvallen en moet getest worden",
          why: "Noem je iets een oplossing, dan kijkt er niemand meer naar. Toyota zegt “tegenmaatregel”: iets wat je probeert tegen de oorzaak. Pas als het probleem wegblijft, weet je dat het klopt. Tot die tijd kun je het bijstellen.",
        },
        {
          q: "Een team vraagt steeds “waarom?” en eindigt bij: “De operator vergat het.” Met welke vervolgvragen vind je iets wat je kunt veranderen? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Welke operator was het, zodat we die persoon kunnen aanspreken?",
            "Waarom liet het proces hen het vergeten?",
            "Kunnen we de operators eraan herinneren beter op te letten?",
            "Waarom ving niets de misser op?",
            "Kunnen we de keten hier stoppen, want mensen maken nu eenmaal fouten?",
          ],
          answers: ["Waarom liet het proces hen het vergeten?", "Waarom ving niets de misser op?"],
          why: "Iedereen vergeet weleens iets, morgen ook. Maar je kunt wel zorgen dat het opvalt, of dat vergeten niet kan: een mal, een lampje, een vaste volgorde. Een naam of “let beter op” verandert niets aan het werk zelf.",
        },
        {
          q: "Een machine valt vaak stil. Een team zoekt de oorzaak door steeds “waarom?” te vragen. Zet de stappen op volgorde.",
          kind: "order",
          items: [
            "Opschrijven wat er misgaat, waar en hoe vaak",
            "Voor het eerst “waarom?” vragen en het antwoord nakijken",
            "Doorvragen tot een oorzaak die je kunt wegnemen",
            "De rij antwoorden terug lezen met “daarom” ertussen",
            "Een maatregel testen en zien of de storing wegblijft",
          ],
          why: "Zonder scherp probleem geeft “waarom?” vage antwoorden. Een antwoord dat je niet nakijkt, stuurt de volgende vraag de verkeerde kant op. Terug lezen laat zien of er een stap niet klopt, en dat wil je weten voordat je geld uitgeeft aan een maatregel.",
        },
      ],
      situation: {
        scene: "Je loopt een gembawalk, een ronde over de vloer om het werk te zien, bij een metaalstansbedrijf, waar persen plaatstaal vormen met stempels, gereedschap van hard staal. Op het teambord: “Pers 2 stil. Waarom? Storing onderdeelsensor. Waarom? Sensor vuil. Waarom? Niet schoongemaakt. Waarom? Operator vergeten. Actie: operators eraan herinneren.”",
        ask: "Wat vraag je de teamleider?",
        model: "Mooi dat het op het bord staat. Zullen we samen naar de sensor kijken? Waar wordt hij vuil van: olienevel, of ponsresten, de stukjes afval die de stempel uitslaat? En waarom is schoonmaken iets wat mensen moeten onthouden: staat het in de opstartcontrole, en kun je er makkelijk bij? Als we alleen mensen eraan herinneren, staat pers 2 dan volgende week weer stil? Laten we de laatste waaroms opnieuw doen aan de pers.",
        rubric: [
          "Gaat naar de echte sensor kijken in plaats van over het bord te praten",
          "Vraagt waarom de sensor vuil wordt, niet alleen waarom hij niet schoon was",
          "Maakt van “operator vergeten” een vraag over het proces",
        ],
      },
      sayIt: "Leg een teamleider in 60 seconden het verschil uit tussen een symptoom en een grondoorzaak, met Ohno’s zekeringvoorbeeld.",
      terms: [
        {
          term: "Grondoorzaak",
          def: "De oorzaak die het probleem stopt als je hem weghaalt; bewezen met bewijs, niet bij stemming gekozen.",
        },
        {
          term: "5 keer waarom",
          def: "Bij elk antwoord opnieuw “waarom?” vragen, van het probleem tot een oorzaak waar je iets mee kunt.",
        },
        {
          term: "Symptoom",
          def: "Wat je van een probleem ziet, zoals een doorgeslagen zekering, tegenover wat het veroorzaakt.",
        },
        {
          term: "Tegenmaatregel",
          def: "De actie tegen een oorzaak, behandeld als een test die je aanpast als het probleem terugkomt.",
        },
        {
          term: "Daarom-toets",
          def: "Een 5-keer-waaromketen achterstevoren lezen met “daarom” tussen de stappen om gaten te vinden.",
        },
      ],
    },
    {
      id: "eng.improve.fishbone",
      gist: "Combineer: de visgraat verbreedt met kandidaat-oorzaken, de feiten versmallen, en 5 keer waarom gaat de diepte in bij wat overblijft.",
      title: "Ishikawa en de grenzen van 5 keer waarom",
      pre: [
        {
          q: "Twee teams zoeken los van elkaar uit waarom een machine foute delen maakt. Ze vragen vijf keer “waarom?” en gaan steeds door op het antwoord. Wat gebeurt er vaak?",
          options: [
            "Ze vinden dezelfde oorzaak, want de methode ligt vast",
            "Het team met de meeste engineers vindt de echte oorzaak",
            "Ze stoppen bij vijf en kiezen dezelfde maatregel",
            "Ze komen uit bij twee verschillende oorzaken",
          ],
          answer: "Ze komen uit bij twee verschillende oorzaken",
          why: "Op één “waarom?” passen vaak meerdere antwoorden. Het team kiest er één en gaat daarop door, en die keuze hangt af van wie erbij zit. Een monteur denkt eerder aan slijtage, een inkoper aan materiaal. Verzamel daarom eerst meer mogelijke oorzaken.",
        },
      ],
      parts: [
        {
          id: "bones",
          title: "De graten van de vis",
          teach: [
            "Een Ishikawa-diagram (Ishikawa diagram), ook visgraatdiagram (fishbone) of oorzaak-gevolgdiagram genoemd, zet het probleem in de kop van een vis en de mogelijke oorzaken op de graten. Kaoru Ishikawa, een Japanse kwaliteitspionier, gebruikte het vanaf de jaren veertig en verspreidde het met zijn Guide to Quality Control.\n\nDe graten zijn groepen, vaak de 6M: mens (mensen en vaardigheden), machine, methode, materiaal, meting en milieu (de omgeving: temperatuur, vocht, stof).",
            "Maak het op de vloer, met de mensen die het werk doen, vaak in 30 tot 45 minuten. Schrijf de probleemstelling in de kop, met cijfers: “Stofinsluitingen op 4,2% van de panelen uit spuitcabine 2 sinds week 10.” Daarna plakt iedereen briefjes.\n\nElk briefje is een kandidaat-oorzaak: een oorzaak die waar kan zijn, niet een bewezen oorzaak. Het diagram verbreedt je blik; het zegt niet welke kandidaat klopt. Plak niet op elke graat iets alleen om hem te vullen.",
          ],
          why: [
            "Een oorzaak die niemand bedacht, kun je nooit testen. Zes groepen dwingen het team te zoeken op plekken waar het anders overheen kijkt.",
            "Mensen aan de machine weten dingen die nergens staan. Elke notitie als kandidaat op het diagram zetten voorkomt dat gokken te vroeg voor feiten doorgaan.",
          ],
          simpler: [
            "Denk aan de gereedschapskist met gelabelde laden. Voor je gaat zoeken, loop je elke la langs, zodat je geen la overslaat die je zelden gebruikt. De groepen op de graten werken net zo.",
            "Denk aan het prikbord van de rechercheur met foto’s van verdachten. Iedereen met motief komt op het bord, maar op het bord staan geen vonnissen. Alleen bewijs bepaalt wie blijft hangen.",
          ],
          model: { id: "eng.improve.fishbone.bones", after: 1 },
          ask: ["r2", "r4"],
        },
        {
          id: "limits",
          title: "De grenzen van 5 keer waarom",
          teach: [
            "De grenzen van 5 keer waarom. Alan Card betoogt in BMJ Quality & Safety (2017) dat het te zwak is voor serieus oorzaakonderzoek. Het volgt één keten, terwijl echte problemen vaak meer dan één bijdragende oorzaak hebben, die elk iets toevoegen. De uitkomst hangt af van wie vraagt. En het komt alleen uit bij oorzaken die de vragenstellers al kennen.\n\nCard schreef over ziekenhuizen, maar elke fabriek kent het: één nette keten, en een maand later is het probleem terug.",
          ],
          why: [
            "Een enkele keten laat alleen het pad zien waar de groep al in gelooft. Echte problemen hebben vaak meerdere oorzaken die samenwerken, en dat laat een keten niet zien.",
          ],
          simpler: [
            "Denk aan de zaklamp in de donkere kamer. De lichtbundel verlicht alleen waar je de lamp op richt, en dat doe je daar waar je al iets verwacht. Wat in de hoek staat, blijft donker.",
          ],
          ask: ["r1"],
        },
        {
          id: "combine",
          title: "De gereedschappen combineren",
          teach: [
            "Combineer dus. De visgraat verbreedt: alle kandidaten op tafel. De feiten versmallen: welke kandidaten passen bij waar en wanneer het probleem wel en niet optreedt? Daarna gaat 5 keer waarom de diepte in bij elke kandidaat die overblijft.\n\nHeeft één antwoord twee kanten, splits de keten dan in een waaromboom (why tree), een 5 keer waarom met takken. En doe een tweede keten voor de ontsnapping: waarom vingen onze controles het niet?",
          ],
          why: [
            "Elk gereedschap dekt de zwakte van het andere af. Kandidaten verzamelen geeft breedte, feiten halen af wat niet past, en de keten graaft dan diep in alleen wat overblijft.",
          ],
          simpler: [
            "Denk aan goudzoeken met de pan. Je schept ruim grind op, spoelt weg wat duidelijk geen goud is, en kijkt dan pas goed naar de korrels die glinsteren.",
          ],
          ask: ["r0", "r5"],
        },
        {
          id: "practice",
          title: "In de praktijk: de visgraatmuur",
          teach: [
            "Wat je in de praktijk ziet: een visgraatmuur met 60 briefjes en geen volgende stap, of een graat “mens” die een lijst met namen wordt. Herschrijf die briefjes als omstandigheden: “geen training op de nieuwe lak” in plaats van “Piet”.\n\nDeskundigen verschillen van mening: veel Lean-coaches vinden een 5 keer waarom op de gemba, de plek waar het werk gebeurt, met feiten bij elke stap genoeg voor dagelijkse problemen; critici willen gestructureerde methoden voor alles wat serieus of veiligheidskritisch is. Scherpe vraag: “Welke van deze oorzaken hebben we echt gezien?”",
          ],
          example: {
            kind: "worked",
            text: "Spuitcabine 2 in een fabriek die stalen kastpanelen lakt: stofinsluitingen, vuilspikkels in de lak, op 4,2% van de panelen sinds week 10.\n\nStap 1, de kop: die probleemstelling. Stap 2, de graten: het team plakt 22 briefjes, waaronder “filters over tijd” (machine), “nieuwe leverancier grondlak” (materiaal), “deuren open in de zomer” (milieu), “poetsdoeken hergebruikt” (methode).\n\nStap 3, de feiten versmallen: cabine 1 gebruikt dezelfde grondlak en heeft geen stijging, dus de leverancier valt af; de fouten pieken op maandagochtend. Er passen nog drie kandidaten: filters, het opstarten na het weekend, en de deuren.\n\nStap 4 voor de stofinsluitingen in spuitcabine 2 is een waaromboom op het opstarten: in het weekend zakt stof in de luchtkanalen, dat bij de eerste panelen naar binnen blaast, omdat de cabine meteen begint te spuiten in plaats van eerst leeg te draaien. Tegenmaatregel om te testen: 20 minuten leeg draaien op maandagochtend.",
            split: "Stap 4 voor de stofinsluitingen in spuitcabine 2 is een waaromboom op het opstarten:",
          },
          why: [
            "Notities met namen geven het team niets om te herstellen, terwijl een omstandigheid wel te veranderen is. Een muur vol notities zonder test voelt alleen als vooruitgang.",
          ],
          simpler: [
            "Denk aan het boodschappenlijstje op de koelkast dat de hele week volstaat maar nooit mee de winkel in gaat. Opschrijven lost niets op; het lijstje is pas iets waard als iemand het meeneemt en er iets mee doet.",
          ],
          ask: ["r3"],
        },
      ],
      said: "Wat engineers zeggen: “Zestig briefjes op de visgraat, prima. Welke drie passen bij de data?”",
      recall: [
        {
          q: "Een team heeft dertig mogelijke oorzaken van foute delen op een bord staan, en weinig tijd. Wat is de beste volgende stap?",
          hint: 'Er is weinig tijd en niet alles kan getest. Hoe maak je de lijst korter voordat je iets test, zonder te gokken?',
          options: [
            "Ze een voor een testen, in de volgorde van het bord",
            "Stemmen op de drie waarschijnlijkste en die testen",
            "Nagaan welke passen bij waar en wanneer het misgaat",
            "De meest ervaren engineer laten kiezen wat je test",
          ],
          answer: "Nagaan welke passen bij waar en wanneer het misgaat",
          why: "Gaat het vooral op maandag mis, dan vallen de oorzaken af die er elke dag zijn. Dat kost een uur, en nog geen enkele proef. Stemmen kan helpen als er daarna nog te veel over zijn, maar nu stem je op meningen.",
        },
        {
          q: "Een machine maakt foute delen. Een team vraagt steeds “waarom?” en gaat telkens door op het eerste antwoord. Zo komt het bij één oorzaak uit. Wat is het grootste risico?",
          options: [
            "Het kost te veel tijd tijdens een gewone dienst",
            "Het team weet niet hoeveel uitval erdoor ontstaat",
            "De methode past bij mensen, maar niet bij machines",
            "Er speelt nog iets anders mee, en dat mist het team",
          ],
          answer: "Er speelt nog iets anders mee, en dat mist het team",
          why: "Een probleem heeft vaak meerdere oorzaken tegelijk. Met één antwoord per vraag volg je maar één spoor, en welk spoor dat is, hangt af van wie er antwoordt. Onderzoeker Alan Card ziet dat als het grote bezwaar tegen “vijf keer waarom”.",
        },
        {
          q: "Een team zoekt uit waarom gelijmde delen loslaten. Het hangt briefjes op een bord, per onderwerp bij elkaar. Op één briefje staat “verkeerde lijm”. Wat weet je nu?",
          options: [
            "Dit kan de oorzaak zijn, maar dat moet nog blijken",
            "Dit is de oorzaak, want het team is het eens",
            "De volgende dienst moet andere lijm pakken",
            "Dit is het probleem dat het team gaat oplossen",
          ],
          answer: "Dit kan de oorzaak zijn, maar dat moet nog blijken",
          why: "Een briefje is een idee, geen bewijs. Ga eerst na of het klopt: laten de delen met andere lijm ook los? Zo’n bord heeft vaak de vorm van een vis en heet dan een visgraat.",
        },
        {
          q: "Een team verzamelt mogelijke oorzaken van foute delen. Onder het kopje “mens” hangen vooral briefjes met namen van operators. Wat doe je?",
          options: [
            "Het kopje weghalen en verdergaan met de machine",
            "Per briefje opschrijven wat in het werk ontbrak",
            "De teamleider met deze operators laten praten",
            "Stemmen welke operator de meeste fouten maakt",
          ],
          answer: "Per briefje opschrijven wat in het werk ontbrak",
          why: "Een naam kun je niet oplossen. “Jan” wordt dan bijvoorbeeld: “er is niet uitgelegd hoe de nieuwe klem werkt”. Dat kun je veranderen, en het helpt ook de volgende operator. Haal je het kopje weg, dan raak je zulke oorzaken kwijt.",
        },
        {
          q: "In een spuiterij laat de verf los. Een team verdeelt de mogelijke oorzaken over vier kopjes. Onder welk kopje hoort elk briefje?",
          kind: "match",
          pairs: [
            ["De filters van de afzuiging zitten vol", "Machine"],
            ["De lucht in de hal is vochtig", "Omgeving"],
            ["Er is geen uitleg gegeven over de nieuwe verf", "Mens"],
            ["Poetsdoeken worden steeds opnieuw gebruikt", "Werkwijze"],
          ],
          why: "Een filter is een deel van de installatie; vochtige lucht komt uit de hal. Bij de nieuwe verf ontbreekt kennis, en doeken hergebruiken is een gewoonte in het werk. Met kopjes zoek je breder dan je eerste idee. In een visgraat heten ze de graten.",
        },
        {
          q: "Een machine maakt foute delen en niemand weet waardoor. Je gaat het met een team uitzoeken. Zet de stappen op volgorde.",
          kind: "order",
          items: [
            "Met het hele team mogelijke oorzaken verzamelen",
            "Met feiten de oorzaken wegstrepen die niet passen",
            "Bij wat overblijft doorvragen: waardoor komt dat?",
          ],
          why: "Je kunt pas wegstrepen als er een lijst is. En doorvragen kost tijd, dus dat bewaar je voor wat na het wegstrepen overblijft. Begin je er meteen mee, dan mis je oorzaken waar niemand aan dacht. De lijst maak je vaak in de vorm van een vis: een visgraat.",
        },
      ],
      situation: {
        scene: "Je bent bij een gieterij voor aluminium spuitgietwerk (die casting), waar vloeibaar aluminium in stalen matrijzen wordt geperst. Het team heeft een visgraat over porositeit, kleine gasbelletjes in de gietstukken, met 50 briefjes. De productiemanager zegt: “Laten we elk drie stemmen geven en aan de top drie werken.”",
        ask: "Wat stel je in plaats daarvan voor?",
        model: "Stemmen kiest wat de meeste mensen geloven, niet wat de data laat zien. Kunnen we eerst elke kandidaat naast de feiten leggen: welke machine, welke dienst, welke matrijs, sinds wanneer? Kandidaten die niet passen bij waar en wanneer de porositeit optreedt, vallen af. Voor de paar die overblijven doen we een 5 keer waarom of een waaromboom, en elk krijgt een test, een eigenaar en een datum.",
        rubric: [
          "Legt uit dat stemmen geloof weergeeft, geen bewijs",
          "Stelt voor de kandidaten te versmallen met feiten over waar en wanneer",
          "Eindigt met dieper onderzoek en tests voor de overgebleven kandidaten",
        ],
      },
      sayIt: "Leg een productiemanager in 60 seconden uit wanneer een 5 keer waarom genoeg is en wanneer je ook een visgraat nodig hebt.",
      terms: [
        {
          term: "Ishikawa-diagram",
          def: "Een schema in de vorm van een visgraat, met het probleem in de kop en mogelijke oorzaken in groepen op de graten.",
        },
        {
          term: "6M",
          def: "De gebruikelijke oorzaakgroepen: mens, machine, methode, materiaal, meting en milieu.",
        },
        {
          term: "Kandidaat-oorzaak",
          def: "Een oorzaak die waar kan zijn en nog feiten of een test nodig heeft.",
        },
        {
          term: "Bijdragende oorzaak",
          def: "Een van meerdere oorzaken die samen een probleem geven; geen enkele is in zijn eentje genoeg.",
        },
        {
          term: "Waaromboom",
          def: "Een 5 keer waarom met takken, voor als één antwoord meer dan één oorzaak heeft.",
        },
      ],
    },
    {
      id: "eng.improve.isisnot",
      gist: "Een is/is-niet-tabel beschrijft wat, waar, wanneer en hoeveel; een echte oorzaak verklaart elke \"is\" en elke \"is niet\".",
      title: "Is/is-niet en stratificatie",
      pre: [
        {
          q: "Onderdelen van freesmachine 2 lekken, die van freesmachine 1 niet. Beide machines bewerken gietstukken uit dezelfde partijen. Welke verklaring wordt door dit verschil het minst waarschijnlijk?",
          options: [
            "Een versleten boor of tap op machine 2",
            "Poreus gietwerk van de leverancier",
            "Een programmawijziging op machine 2 van vorige maand",
            "Een andere koelvloeistofmix op machine 2",
          ],
          answer: "Poreus gietwerk van de leverancier",
          why: "Machine 1 krijgt hetzelfde gietwerk en daar lekt niets. Lag het aan het gietwerk, dan zouden beide machines lekkende delen geven. De oorzaak zit dus eerder in iets wat alleen bij machine 2 anders is, zoals de boor, het programma of de koelvloeistof.",
        },
      ],
      parts: [
        {
          id: "lines",
          title: "De vier lijnen van het probleem",
          teach: [
            "Een is/is-niet-analyse, uit de methode van Kepner en Tregoe (1965), beschrijft een probleem langs vier lijnen: wat (welk deel, welk defect), waar (welke machine, welke plek op het deel), wanneer (sinds wanneer, welke dienst, welk moment in de cyclus) en hoeveel (aantallen, trend).\n\nPer lijn schrijf je op wat het is, en wat het zou kunnen zijn maar níet is. In de “is niet”-kolom zit het inzicht.",
          ],
          why: [
            "Een probleem dat je alleen beschrijft door wat het is, laat de helft van de aanwijzingen weg. De plekken waar het kon voorkomen maar niet voorkomt, wijzen naar de oorzaak.",
          ],
          simpler: [
            "Denk aan de poster voor de vermiste kat. Erop staat hoe de kat eruitziet, waar die is gezien en wanneer die verdween. Ook de straten waar al gezocht is, staan erop, want die sturen de zoektocht de goede kant op.",
          ],
          ask: ["r4"],
        },
        {
          id: "distinction",
          title: "Onderscheid en wat er veranderde",
          teach: [
            "Stel daarna bij elk paar twee vragen. Wat is uniek aan de “is”-kant? Dat is een onderscheid: iets wat alleen waar is waar het probleem zit. En wat veranderde er rond het moment dat het begon?\n\nEen probleem dat op een datum begint, heeft bijna altijd een trigger: nieuw gereedschap, een programmawijziging, een andere leverancier, een nieuwe operator, een onderhoudsklus.",
          ],
          why: [
            "Iets wat alleen waar is op de plek van het probleem, is een aanwijzing. Een probleem dat op een datum begint, volgt bijna altijd op een verandering, dus die verandering is een goede plek om te zoeken.",
          ],
          simpler: [
            "Denk aan de zoekplaat waarop je verschillen zoekt. Je bestudeert niet elk plaatje apart, maar legt de plaatjes naast elkaar en ziet wat er anders is. Dat verschil, en het moment dat het ontstond, is je spoor.",
          ],
          model: { id: "eng.improve.isisnot.distinction", after: 0 },
          ask: ["r3"],
        },
        {
          id: "strat",
          title: "Stratificatie: data opsplitsen",
          teach: [
            "Stratificatie is is/is-niet met data. Splits de fouten uit per machine, caviteit (een van de holtes in de vorm van het deel in een matrijs; een matrijs heeft er vaak 4 of 8), dienst, charge (één geleverde partij materiaal, lot), operator en week. Een vlakke 5% uitval blijkt dan soms 28% op één caviteit en onder de 2% op de rest.\n\nGeconcentreerde fouten wijzen naar een specifieke oorzaak. Gelijk verdeelde fouten wijzen naar iets gemeenschappelijks: het materiaal, het ontwerp of de methode.",
          ],
          why: [
            "Opsplitsen van de data laat zien waar het probleem zit. Een oorzaak op één plek laat defecten daar samenklonteren, terwijl een oorzaak die alles deelt ze gelijkmatig verspreidt.",
          ],
          simpler: [
            "Denk aan vlekken op het tafelkleed. Zit de donkere vlek precies op de plek van het glas, dan is daar iets omgevallen. Zitten er fijne spatjes overal, dan is het hele kleed bespat, bijvoorbeeld door regen door het open raam.",
          ],
          ask: ["r2", "r0"],
        },
        {
          id: "test",
          title: "Elke theorie toetsen aan de tabel",
          teach: [
            "Een echte oorzaak verklaart elke “is” en elke “is niet”.\n\nToets elke theorie tegen de tabel: “Als het het materiaal is, waarom is lijn 1 dan goed?” Die ene vraag legt de meeste zwakke analyses bloot, want een stokpaardje verklaart meestal wel het defect, maar niet waar het afwezig is.\n\nDit is de stap die de vele kandidaten op een visgraat terugbrengt tot de paar die het testen waard zijn.",
          ],
          why: [
            "Een oorzaak die past bij de defecten maar niet bij waar ze ontbreken, verklaart maar de helft van wat je ziet. Elke theorie toetsen aan de ontbrekende gevallen haalt de favoriet weg die niet standhoudt.",
          ],
          simpler: [
            "Denk aan de sleutel van het hangslot. De juiste sleutel opent het slot waarvoor die bedoeld is en past niet op de andere sloten in de la. Opent die alles, dan zegt de sleutel niets over welk slot van jou is.",
          ],
          ask: ["r1"],
        },
        {
          id: "practice",
          title: "In de praktijk: de tabel achteraf",
          teach: [
            "Wat je in de praktijk ziet: een tabel die pas wordt ingevuld als het team zijn oorzaak al heeft gekozen, met een half lege “is niet”-kolom. Of data die je niet kunt uitsplitsen, omdat niemand heeft vastgelegd uit welke caviteit of charge een deel kwam.\n\nDeskundigen discussiëren over hoeveel structuur nodig is: sommigen vinden de tabel traag, anderen zeggen dat overslaan de reden is dat problemen terugkomen.\n\nEen scherpe vraag: “Waar zou dit defect kunnen zitten, maar zit het niet?”",
          ],
          example: {
            kind: "faded",
            text: "Klephuizen vallen voor 3% af op de lektest. De engineer weet zeker dat het porositeit is, piepkleine gasbelletjes in het metaal, van de gieterij.\n\nDe data: de lekkages begonnen in week 14; alle lekkende delen komen van bewerkingscentrum 2, geen van centrum 1; beide centra draaien dezelfde gietcharges; elk lek zit op dezelfde poort, een van de openingen met schroefdraad.",
            ask: "Wat zou jij nu doen?",
            reveal: "Toets de leverancierstheorie tegen de is-niet: dezelfde charges zijn goed op centrum 1, dus porositeit alleen verklaart het niet. Kijk wat uniek is aan centrum 2 en wat daar rond week 14 veranderde: een nieuwe boor of tap (het gereedschap dat de schroefdraad snijdt), een programmawijziging, een gerepareerde opspanning (de klem die het deel vasthoudt, fixture), andere koelvloeistof.\n\nEén poort wijst op één bewerking. Check die bewerking op centrum 2: gereedschapsslijtage, diepte, en of de boor nu in een poreuze zone komt die het oude programma miste. Bevestig het daarna door dezelfde charge op beide centra te draaien.",
          },
          why: [
            "Een tabel die wordt ingevuld nadat de oorzaak is gekozen, bevestigt alleen die keuze. Zonder registratie van caviteit of charge is de data niet op te splitsen en blijft het patroon verborgen.",
          ],
          simpler: [
            "Denk aan het gastenboek van het hotel waarin niemand het kamernummer opschreef. Achteraf kun je niet zien uit welke gang de klachten kwamen. Alleen wat op het moment zelf is vastgelegd, kun je later uitsplitsen.",
          ],
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Splits het eerst uit per caviteit. Zit het allemaal op caviteit 5, dan hoeven we het niet meer over het materiaal te hebben.”",
      recall: [
        {
          q: "Een metalen vorm heeft acht holtes en maakt zo acht plastic delen tegelijk. Van 8.000 delen zijn er 400 fout. Daarvan komen er 280 uit holte 5. Wat zegt dat?",
          options: [
            "Het ligt aan het materiaal, want de fout zit overal",
            "Er is bij holte 5 iets anders, dus kijk daar het eerst",
            "De hele vorm is versleten, want de holtes falen even erg",
            "Holte 5 is de beste, want die is het strengst bekeken",
          ],
          answer: "Er is bij holte 5 iets anders, dus kijk daar het eerst",
          why: "Uit elke holte kwamen 1.000 delen. Bij een gezamenlijke oorzaak, zoals slecht materiaal, zou je per holte zo’n 50 foute delen verwachten. Holte 5 heeft er 280, dus daar is iets anders aan de hand. Zo’n holte heet een caviteit, de vorm een matrijs.",
        },
        {
          q: "Machine 2 maakt sinds maart foute delen, machine 1 niet. Een team heeft drie ideeën over de oorzaak. Wat moet de echte oorzaak kunnen verklaren?",
          options: [
            "Waardoor de meeste van de foute delen ontstaan",
            "Wat de meest ervaren engineer al eerder zag",
            "Waarom het probleem zo veel geld kost",
            "Waarom het hier wel misgaat en daar niet",
          ],
          answer: "Waarom het hier wel misgaat en daar niet",
          why: "Slecht materiaal kan de fouten op machine 2 verklaren. Maar draait machine 1 op hetzelfde materiaal zonder fouten, dan valt dat idee af. Juist de plek waar het goed gaat, helpt je kiezen. Een overzicht van waar wel en waar niet heet een is/is-niet-tabel.",
        },
        {
          q: "Foute delen komen even vaak voor op alle machines, in alle diensten en bij alle operators. Waar zoek je het eerst?",
          options: [
            "Bij iets wat overal gelijk is, zoals het materiaal",
            "Bij de nieuwste operator en hoe die is ingewerkt",
            "Bij de machine met de meeste draaiuren",
            "Bij de nachtdienst, want daar is het minste toezicht",
          ],
          answer: "Bij iets wat overal gelijk is, zoals het materiaal",
          why: "Lag het aan één machine of één dienst, dan zag je daar meer fouten dan elders. Dat is niet zo. Dus zoek je iets wat overal hetzelfde is: het materiaal, het ontwerp of de werkwijze.",
        },
        {
          q: "Een lijn heeft sinds half maart ineens meer uitval. Waarom vraag je wat er rond die datum veranderde?",
          options: [
            "Omdat auditors een volledige tijdlijn van gebeurtenissen willen zien",
            "Omdat recente veranderingen het goedkoopst terug te draaien zijn",
            "Omdat een probleem dat op een datum begint meestal een aanleiding heeft",
            "Omdat operators veranderingen van die datum beter onthouden dan oude",
          ],
          answer: "Omdat een probleem dat op een datum begint meestal een aanleiding heeft",
          why: "Denk aan ander gereedschap, een nieuw programma, een andere leverancier of een onderhoudsklus. Thuis net zo: “niemand is eraan geweest” betekent meestal dat iemand eraan is geweest. Vraag wat er veranderde, niet wie het deed.",
        },
        {
          q: "Een tegelpers heeft een defect. Je beschrijft het in vier regels: wat, waar, wanneer en hoeveel, elk met wat wel en wat niet zo is. Op welke regel hoort elke notitie?",
          kind: "match",
          pairs: [
            ["Haarscheurtjes in het glazuur", "Wat"],
            ["Alleen tegels van de linkerkant van de oven", "Waar"],
            ["Sinds de nachtdienst van 3 juni", "Wanneer"],
            ["Zo’n 40 tegels per dag, stijgend", "Hoeveel"],
          ],
          why: "“Wat” is de fout zelf. “Waar” is de linkerkant van de oven, en dat is een sterke aanwijzing: daar is iets anders dan rechts. “Wanneer” wijst naar wat er rond 3 juni veranderde. En “hoeveel” laat zien of het erger wordt.",
        },
        {
          q: "Een fabriek maakt foute delen. Een team zet in een tabel waar de fout wel zit en waar niet, om zo oorzaken weg te strepen. Wat maakt die tabel zwak? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Het team had de oorzaak al gekozen voordat het begon",
            "Het team houdt zijn ideeën naast de plekken zonder fout",
            "De kolom “waar niet” is half leeg gebleven",
            "Er staat ook in wanneer de fout begon en hoe vaak hij is",
            "Je kunt niet zien van welke machine een deel kwam",
          ],
          answers: [
            "Het team had de oorzaak al gekozen voordat het begon",
            "De kolom “waar niet” is half leeg gebleven",
            "Je kunt niet zien van welke machine een deel kwam",
          ],
          why: "De plekken zonder fout zijn het nuttigst: is iets daar hetzelfde, dan is het waarschijnlijk niet de oorzaak. Daarvoor moet je wel weten waar elk deel vandaan komt. En wie de oorzaak al koos, ziet vooral wat daarbij past. Dit heet een is/is-niet-analyse.",
        },
      ],
      situation: {
        scene: "Je bent bij een klant in voedingsverpakkingen. Het aantal lekke seals, verpakkingen waarvan de dichtgesealde rand lekt, op één verpakkingslijn is verdubbeld. De TD-chef (hoofd technische dienst, het onderhoud) zegt dat de nieuwe folieleverancier de oorzaak is en wil terug naar de oude.",
        ask: "Wat vraag je voordat ze wisselen?",
        model: "Draait de nieuwe folie ook op de andere lijnen, en zien die ook meer lekke seals? Zo niet, dan verklaart de folie het niet alleen. Kunnen we de fouten uitsplitsen per sealbek (de verwarmde balk die de seal dichtdrukt), dienst en folierol, en op een rij zetten wat er rond dezelfde datum op deze lijn veranderde? Zitten de fouten op één bek, dan kijken we eerst naar die bek voordat we van leverancier wisselen.",
        rubric: [
          "Toetst de theorie tegen de is-niet (andere lijnen met dezelfde folie)",
          "Vraagt de fouten uit te splitsen per bek, dienst of rol",
          "Vraagt wat er rond de startdatum op deze lijn veranderde",
        ],
      },
      sayIt: "Leg een productiemanager in 60 seconden uit hoe een is/is-niet-tabel een stokpaardje onderuit kan halen.",
      terms: [
        {
          term: "Is/is-niet",
          def: "Een tabel die zet wat, waar, wanneer en hoeveel een probleem optreedt tegenover waar het zou kunnen optreden maar niet doet.",
        },
        {
          term: "Onderscheid",
          def: "Iets wat waar is voor de “is”-kant en niet voor de “is niet”-kant; een wegwijzer naar de oorzaak.",
        },
        {
          term: "Stratificatie",
          def: "Foutdata uitsplitsen per machine, caviteit, dienst, charge of tijd om te zien waar het zich concentreert.",
        },
        {
          term: "Caviteit",
          def: "Eén holte in de vorm van het deel in een matrijs; een meervoudige matrijs maakt meerdere delen per schot.",
        },
        {
          term: "Charge",
          def: "Eén partij materiaal of delen die samen is gemaakt of geleverd, herleidbaar via een nummer.",
        },
      ],
    },
    {
      id: "eng.improve.verify",
      gist: "Het sterkste bewijs voor een grondoorzaak is het defect aan- en uitzetten; verifieer daarna in productie tegen het verwachte aantal fouten.",
      title: "De fix verifiëren",
      pre: [
        {
          q: "Een defect kwam ongeveer één keer per maand voor. Na een fix is het 3 weken niet meer gezien. Wat bewijst dat?",
          options: [
            "Dat de fix werkt, want het defect is sindsdien weggebleven",
            "Bijna niks; 3 weken is korter dan de normale tussenpoos",
            "Dat de fix half werkt, want het defect komt minder vaak voor",
            "Dat het defect naar een andere productfamilie is verhuisd",
          ],
          answer: "Bijna niks; 3 weken is korter dan de normale tussenpoos",
          why: "Komt iets eens per maand voor, dan zijn drie rustige weken heel gewoon, ook zonder verandering. Wacht een paar keer de normale tussentijd af, of probeer of je het defect kunt laten terugkomen door de oude situatie te herstellen.",
        },
      ],
      parts: [
        {
          id: "onoff",
          title: "Het defect aan- en uitzetten",
          teach: [
            "Het sterkste bewijs voor een grondoorzaak is aan/uit-verificatie: het probleem aan- en uitzetten. Breng de oude situatie terug, als dat veilig en goedkoop kan, en het defect komt terug. Haal haar weg, en het defect verdwijnt.\n\nKan dat niet, laat dan zien dat het foutpercentage de oorzaak volgt, bijvoorbeeld scheuren die toenemen met gereedschapsslijtage. “Het stopte na de fix” is zwakker, want er verandert vaak meer tegelijk.",
          ],
          why: [
            "Het aan- en uitzetten van de oorzaak laat zien dat het defect die oorzaak volgt, en niet iets anders dat tegelijk veranderde. Een defect dat na een fix gewoon wegblijft, heeft mogelijk een andere reden.",
          ],
          simpler: [
            "Denk aan de lichtknop. Zet je de knop om en volgt de lamp telkens, dan weet je dat de knop de lamp bedient. Gaat de lamp uit terwijl je niets deed, dan weet je niet waarom.",
          ],
          ask: ["r1"],
        },
        {
          id: "volume",
          title: "Genoeg volume in productie",
          teach: [
            "Valideer in productie over genoeg volume. Vergelijk wat je ziet met wat je zonder fix zou verwachten.\n\nOud foutpercentage 1%, sindsdien 1.500 delen: dan verwacht je zo’n 15 fouten, dus nul is sterk bewijs; door toeval gebeurt dat maar zo’n 3 keer op de 10 miljoen. Na 100 delen verwacht je er maar 1, en nul gebeurt dan door toeval zo’n 37% van de keren, dus het zegt weinig. Zeldzame problemen vragen geduld.",
          ],
          why: [
            "Toeval kan een zeldzaam defect een tijd laten verdwijnen. Vergelijken wat je zag met wat je zonder fix zou verwachten, laat zien of de rustige periode meer is dan geluk.",
          ],
          simpler: [
            "Denk aan dobbelen om de hoogste worp. In weinig worpen die worp missen zegt niets, want dat gebeurt voortdurend. Mist die worp in heel veel pogingen achter elkaar, dan is dat verdacht. Hoe langer het stil blijft, hoe minder toeval het verklaart.",
          ],
          ask: ["r0"],
        },
        {
          id: "escape",
          title: "Het weglekpunt",
          teach: [
            "Het weglekpunt (escape point) is de plek in het proces, zo dicht mogelijk bij de grondoorzaak, waar het defect gevangen had moeten worden en dat niet gebeurde.\n\nLos dat ook op: waarom miste de controle het? Was het meetmiddel niet nauwkeurig genoeg, de controle te weinig frequent, de steekproef te klein? Een goede 8D, het standaard probleemoplosrapport in de automotive, sluit zowel de oorzaak als de ontsnapping.",
          ],
          why: [
            "Een defect dat de klant bereikte, betekent dat een controle faalde. De controle het dichtst bij de oorzaak had het moeten vangen, dus die controle herstellen voorkomt dat het volgende onbekende probleem zo ver komt.",
          ],
          simpler: [
            "Denk aan de rookmelder. Die hoort vlak bij het fornuis, waar branden ontstaan. Hangt die pas op zolder, dan staat het huis vol rook voor de melder afgaat. Met controles is het net zo.",
          ],
          ask: ["r3"],
        },
        {
          id: "readacross",
          title: "Herhaling elders voorkomen",
          teach: [
            "Voorkom herhaling elders. Pas de PFMEA aan (de proces-FMEA: de tabel van wat er per processtap mis kan gaan, en hoe je dat voorkomt en ontdekt), het control plan (welke controles waar, hoe vaak, met welk meetmiddel), de werkinstructies en het onderhoudsplan.\n\nDoe daarna de read-across: hetzelfde machinetype, hetzelfde ontwerpdetail, dezelfde leverancier, andere vestigingen. De vraag die een te smalle fix blootlegt: “Waar hebben we dit nog meer, en hebben we dat gecheckt?”",
          ],
          why: [
            "Dezelfde zwakte zit vaak overal waar dezelfde machine, hetzelfde ontwerp of dezelfde leverancier wordt gebruikt. De documenten aanpassen maakt de fix onderdeel van hoe iedereen werkt, in plaats van kennis van één team.",
          ],
          simpler: [
            "Denk aan de waterleiding die springt bij de buren in het flatgebouw. De beheerder repareert die en controleert dan dezelfde soort leiding in alle andere appartementen, want die liggen overal op dezelfde manier.",
          ],
          ask: ["r2", "r4"],
        },
        {
          id: "practice",
          title: "In de praktijk: te vroeg sluiten",
          teach: [
            "Wat je in de praktijk ziet: een 8D die na twee rustige weken dicht gaat, een PFMEA die niemand heeft geopend, en een jaar later hetzelfde defect op de zustermachine.\n\nDeskundigen discussiëren over het defect bewust terugbrengen: het is het zuiverste bewijs, maar sommige managers weigeren expres foute delen te maken. Een kleine testserie in quarantaine lost dat meestal op.\n\nEen scherpe vraag: “Hoeveel fouten hadden we sinds de fix verwacht, en hoeveel zagen we?”",
          ],
          example: {
            kind: "faded",
            text: "Puntgelaste beugels (twee platen tussen koperen elektroden geklemd en met stroom aan elkaar gelast) scheurden bij een klant. Grondoorzaak: een versleten elektrodetip op lastang 4 nadat het tipfrezen, het regelmatig bijfrezen van de tip (tip dressing), was overgeslagen. De fix: automatisch tipfrezen elke 200 lassen.\n\nVooraf werd zo’n 0,5% scheuren gevonden. Twee weken en 1.200 beugels na de fix: geen scheuren.\n\nHet team wil de 8D sluiten. De fabriek heeft 12 lastangen met dezelfde besturing, een zusterfabriek heeft er 8.",
            ask: "Wat zou jij nu doen?",
            reveal: "Het volume is veelbelovend: bij 0,5% zou je op 1.200 delen zo’n 6 scheuren zien, dus nul is echt bewijs. Maak het sterker met aan/uit-bewijs: las een kleine testserie met een bewust versleten tip en bevestig dat de scheuren terugkomen, en dat ze verdwijnen met een gefreesde tip.\n\nSluit de ontsnapping: waarom miste de beitelproef aan het eind van de lijn (een beitel tussen de platen slaan om te zien of de las houdt) de scheuren? Check frequentie en steekproefgrootte.\n\nDoe dan de read-across: staan de andere 11 lastangen en de 8 in de zusterfabriek ook op automatisch frezen? Pas PFMEA, control plan en onderhoudsplan aan voordat je sluit.",
          },
          why: [
            "Twee rustige weken zeggen weinig over een zeldzaam defect. Een kleine testserie met opzet laat de oorzaak snel zien, en de zustermachines laten zien waar dezelfde oorzaak nog meer wacht.",
          ],
          simpler: [
            "Denk aan het testen van het nieuwe dak met de tuinslang. Je wacht niet op stormachtige nachten, maar spuit de plek expres nat en kijkt binnen of er water doorkomt.",
          ],
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Kun je het aan- en uitzetten? Zo niet, dan heb je een correlatie, geen grondoorzaak.”",
      recall: [
        {
          q: "Op twee lijnen met evenveel productie is op dezelfde dag een fix ingevoerd. Fout A kwam vele keren per dienst voor, fout B een paar keer per maand. Beide zijn nu een week niet gezien. Hoe sterk bewijst die week dat elke fix werkt?",
          options: [
            "Even sterk voor B als voor A: beide lijnen zagen ongeveer evenveel delen",
            "Sterker voor A dan voor B: van A had je er intussen veel meer moeten zien",
            "Sterker voor B dan voor A: dat een zeldzame fout wegblijft, valt meer op",
            "Sterker voor A dan voor B: een veelvoorkomende fout is makkelijker te verhelpen",
          ],
          answer: "Sterker voor A dan voor B: van A had je er intussen veel meer moeten zien",
          hint: "Stel je dezelfde week op beide lijnen voor zonder enige fix.",
          why: "Nul zegt iets als je er anders veel had gezien. Bij een zeldzame fout kan een week door toeval rustig zijn, dus moet je langer wachten.",
        },
        {
          q: "Een team zegt dat foute delen door een versleten klem komen. In dezelfde week als de nieuwe klem kwam er ook nieuw materiaal binnen. Welk bewijs overtuigt je het meest dat het de klem was?",
          hint: 'Er veranderde die week meer dan één ding. Hoe houd je die uit elkaar?',
          options: [
            "Met de oude klem komt de fout terug, met de nieuwe verdwijnt hij",
            "Sinds de nieuwe klem is de fout al drie weken niet meer gezien",
            "De foute delen kwamen van de machine met die klem",
            "De oude klem is bij het nameten ver buiten zijn maat",
          ],
          answer: "Met de oude klem komt de fout terug, met de nieuwe verdwijnt hij",
          why: "Drie weken zonder fout kan ook door het nieuwe materiaal komen. Dat de klem versleten is en op de juiste machine zat, maakt hem verdacht, maar bewijst nog niets. Kun je de fout laten terugkomen en weer weghalen, dan ligt het vrijwel zeker aan de klem. Houd de proefdelen wel apart.",
        },
        {
          q: "Op machine 4 is de oorzaak van een defect weggehaald: een verkeerd afgestelde sensor. Dat is bewezen. Machine 5 en 6 zijn van hetzelfde type, maar maken andere delen. Wat doe je daar?",
          hint: 'Machine 5 en 6 lijken op machine 4, maar zijn niet dezelfde. Wat weet je nog niet over die twee?',
          options: [
            "De sensor van 5 en 6 net zo afstellen als op 4",
            "De controle op delen van 5 en 6 strenger maken",
            "De sensor van 5 en 6 nakijken, en zo nodig bijstellen",
            "Een nieuw onderzoek naar de oorzaak op 5 en 6 beginnen",
          ],
          answer: "De sensor van 5 en 6 nakijken, en zo nodig bijstellen",
          why: "Hetzelfde type heeft vaak dezelfde zwakke plek, dus je begint niet bij nul. Maar 5 en 6 maken andere delen, en daar kan een andere afstelling juist goed zijn. Maakten ze precies hetzelfde als machine 4, dan lag overnemen meer voor de hand. Een strengere controle vangt het defect pas als het er al is.",
        },
        {
          q: "Een lasfout bereikte de klant. Na het lassen volgen drie controles die hem allemaal hadden kunnen zien. De oorzaak bij het lassen is al weggenomen. Welke controle verbeter je, zodat een volgende fout zo min mogelijk schade doet?",
          options: [
            "De laatste, want dat is de laatste kans voor de klant",
            "De middelste, want daar is het deel bijna af",
            "De drie samen, want ze misten hem ook samen",
            "De eerste, want daar is nog het minste werk gedaan",
          ],
          answer: "De eerste, want daar is nog het minste werk gedaan",
          why: "Hoe eerder je een fout vindt, hoe minder werk er in een slecht deel gaat en hoe minder foute delen er al liggen. Die plek heet het weglekpunt. De laatste controle beschermt de klant ook, maar dan is het deel al helemaal afgewerkt en ligt de voorraad ertussen vol met dezelfde fout.",
        },
        {
          q: "Een team heeft een fout op één machine opgelost en bewezen dat het werkt. Hoe voorkom je dezelfde fout op andere machines? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Het onderzoek afsluiten zodra de fout weg is",
            "De risicolijst en het controleplan aanpassen",
            "Nagaan waar hetzelfde type machine nog meer staat",
            "Het de operators van deze machine vertellen, meer niet",
            "De werkinstructie en het onderhoudsplan aanpassen",
          ],
          answers: [
            "De risicolijst en het controleplan aanpassen",
            "Nagaan waar hetzelfde type machine nog meer staat",
            "De werkinstructie en het onderhoudsplan aanpassen",
          ],
          why: "Machines van hetzelfde type kunnen dezelfde fout krijgen, dus die loop je na. Wat in de plannen en instructies staat, geldt ook voor nieuwe collega’s en nieuwe machines; wat je vertelt, is over een jaar vergeten. Zo’n risicolijst heet in fabrieken vaak een PFMEA.",
        },
        {
          q: "Je hebt een fout aangepakt en gaat na of hij echt weg is. Welk begrip past bij elke situatie?",
          kind: "match",
          pairs: [
            ["Je zet de oude instelling terug en de fout komt weer terug", "Aan/uit-verificatie"],
            ["Na de aanpassing zijn er tien stuks gemaakt, allemaal goed", "Te weinig stuks om te oordelen"],
            ["De controle vlak na de machine had de fout moeten zien, maar liet hem door", "Weglekpunt"],
            ["De machine ernaast kan dezelfde oorzaak hebben, dus daar kijk je ook", "Read-across"],
          ],
          why: "Kun je de fout laten terugkomen, dan heb je de oorzaak vrijwel zeker te pakken. Een kleine serie zonder fouten kan toeval zijn. Het weglekpunt is de controle die de fout had moeten zien. En read-across betekent: nagaan of andere machines hetzelfde risico hebben.",
        },
      ],
      situation: {
        scene: "Je zit in een 8D-afsluitoverleg bij een klant. De fix voor een lekkende slangkoppeling, een nieuwe krimphoogte (hoe ver de metalen huls om de slang wordt dichtgeknepen), staat er één week in. De kwaliteitsmanager wil de 8D sluiten en door.",
        ask: "Wat vraag je voordat je sluit?",
        model: "Hoeveel koppelingen hebben we sinds de fix gemaakt, en hoeveel lekkages hadden we bij het oude percentage verwacht? Hebben we laten zien dat de verkeerde krimphoogte het lek terugbrengt? Waarom miste de lektest deze delen? En gebruiken de andere krimpmachines en slangvarianten dezelfde instelling, zodat we een read-across kunnen doen?",
        rubric: [
          "Zet het volume sinds de fix af tegen het verwachte aantal fouten",
          "Vraagt om aan/uit-bewijs en naar het weglekpunt",
          "Vraagt om read-across naar andere machines of varianten",
        ],
      },
      sayIt: "Leg een kwaliteitsmanager in 60 seconden uit waarom “het is niet meer teruggekomen” nog geen bewijs is.",
      terms: [
        {
          term: "Aan/uit-verificatie",
          def: "Een oorzaak bewijzen door het defect bewust te laten terugkomen en verdwijnen.",
        },
        {
          term: "Weglekpunt",
          def: "De plek zo dicht mogelijk bij de grondoorzaak waar het defect gedetecteerd had moeten worden.",
        },
        {
          term: "Read-across",
          def: "Een fix en de bijbehorende controles doorvoeren op vergelijkbare machines, producten en locaties.",
        },
        {
          term: "PFMEA",
          def: "Proces-FMEA: een tabel van wat er per processtap mis kan gaan, hoe erg dat is, en hoe je het voorkomt en ontdekt.",
        },
        {
          term: "Control plan",
          def: "Het document met welke kenmerken waar worden gecontroleerd, hoe vaak, met welk meetmiddel en wat je doet als het fout is.",
        },
      ],
    },
    {
      id: "eng.improve.gemba",
      gist: "Ga zelf kijken op de echte plek: het echte deel en de echte feiten laten zien waar het probleem voor het eerst optreedt.",
      title: "Ga kijken: de gemba",
      pre: [
        {
          q: "Het maandrapport zegt dat krassen op profielen “hanteringsschade” zijn. Wat is de beste eerste stap?",
          options: [
            "Zachtere handschoenen bestellen voor de operators in de fabriek",
            "Naar de lijn gaan en de gekraste profielen bekijken",
            "De ploegleiders vragen volgende maand een uitgebreider rapport te schrijven",
            "Een visuele controle bij het inpakken toevoegen tegen gekraste profielen",
          ],
          answer: "Naar de lijn gaan en de gekraste profielen bekijken",
          why: "Een rapport laat zien wat iemand koos op te schrijven. De delen en de plek laten zien wat er echt gebeurt.",
        },
      ],
      parts: [
        {
          id: "see",
          title: "Zelf gaan kijken",
          teach: [
            "Gemba is Japans voor “de echte plek”: in een fabriek de werkvloer waar de delen gemaakt worden. Genchi genbutsu, letterlijk “echte plek, echt ding”, betekent zelf gaan kijken. Jeffrey Liker noemt het een van de veertien principes in The Toyota Way (2004): je begrijpt een probleem door het te zien, niet uit een rapport of van een scherm.\n\nEen rapport toont wat iemand koos vast te leggen, vaak dagen later, in categorieën als “hanteringsschade” waar al een gok in zit.",
            "Lean-mensen spreken vaak van de drie echten (three actuals), in het Japans san gen: de echte plek, gemba (ga naar de machine); het echte deel, gembutsu (houd het foute deel naast een goed deel, onder goed licht); en de echte feiten, genjitsu (tel en meet wat je ziet).\n\nEen gekrast deel vertelt veel: welk vlak, hoe ver van het eind, in welke richting. Tien gekraste delen met de kras op dezelfde plek wijzen naar één plek in het proces.",
          ],
          why: [
            "Een rapport toont alleen wat iemand koos op te schrijven, en de categorieën bevatten al een gok. De echte plek en het echte deel laten zien wat er gebeurt voordat iemand het heeft uitgelegd.",
            "Het deel, de plek en de cijfers geven elk een ander soort bewijs. Samen voorkomen ze dat één indruk voor het hele verhaal doorgaat.",
          ],
          simpler: [
            "Denk aan de recensie van het restaurant. Daarin staat wat de schrijver koos op te schrijven. Wil je weten hoe de soep smaakt, dan moet je zelf aan tafel gaan en proeven.",
            "Denk aan de aankoop van het huis. De foto’s in de advertentie volstaan niet: je loopt door de kamers, bekijkt de vochtplek van dichtbij en meet de kamer zelf op.",
          ],
          ask: ["r1", "r0"],
        },
        {
          id: "observe",
          title: "Waarnemen en feiten meenemen",
          teach: [
            "Hoe je kijkt. Ga op één plek staan en kijk minstens tien cycli: patronen zie je pas als je er veel achter elkaar ziet. Het verhaal gaat dat Ohno nieuwe engineers urenlang in een krijtcirkel op de vloer liet staan, de Ohno-cirkel (Ohno circle), tot ze de verspilling zagen.\n\nStel open vragen: “Kun je me laten zien waar je het voor het eerst ziet?” of “Wat gebeurt er als het materiaal te laat is?” Vermijd “waarom heb je niet...”: dat klinkt als schuld en mensen klappen dicht.",
            "Neem feiten mee, geen indrukken: een schets van de lijn, aantallen, cyclustijden (cycle times), foto’s van het deel, en wat de operator zei, in hun woorden. Houd uit elkaar wat je zag en wat je verteld werd.\n\nHet doel is te vinden waar in het proces het probleem voor het eerst optreedt. Dat noem je het punt van ontstaan, en daar moet elk oorzaakonderzoek beginnen.",
          ],
          why: [
            "Een enkele cyclus laat zien wat er toevallig gebeurde. Veel cycli achter elkaar laten zien wat zich herhaalt en wat varieert, en daar zit de oorzaak. Open vragen laten mensen delen wat ze weten in plaats van zich te verdedigen.",
            "Feiten kan iemand anders nalopen, indrukken niet. Wat je zag gescheiden houden van wat je hoorde, laat later zien welke delen van het verhaal nog bewijs nodig hebben.",
          ],
          simpler: [
            "Denk aan vogels kijken. Je zit lang op dezelfde plek stil, want vogels komen zelden op commando. Patronen zie je pas na veel bezoeken, en luide vragen jagen de vogels weg.",
            "Denk aan het scheepsdagboek. Wind en positie worden gemeten en genoteerd. Wat de havenarbeiders over het weer zeggen, schrijf je ook op, maar met de aantekening: van horen zeggen.",
          ],
          ask: ["r3", "r2", "r4"],
        },
        {
          id: "practice",
          title: "In de praktijk: de rondleiding",
          teach: [
            "Wat je in de praktijk ziet: een gembawalk die eigenlijk een inspectieronde is, met een manager die de hele tijd praat en operators die stilvallen. Zeg vooraf dat je naar het proces kijkt, niet naar hen.\n\nTypische fout: één keer gaan, niets zien, en terug naar het scherm. Scherpe vraag: “Waar in het proces zien we dit defect voor het eerst?”",
          ],
          example: {
            kind: "worked",
            text: "Een aluminium extrusiebedrijf, waar heet aluminium door een matrijs tot lange profielen wordt geperst. Het rapport zegt dat 2% van de profielen gekrast is, “hanteringsschade”, en vraagt om zachtere handschoenen.\n\nStap 1, het echte deel: je verzamelt twaalf gekraste profielen. Elke kras zit op de onderkant, 30 tot 40 cm van één eind, in de lengte.\n\nStap 2, de echte plek: je volgt de route vanaf de pers. Handschoenen raken de boven- en zijkanten, nooit de onderkant. Op de koeltafel rollen de profielen over stalen rollen.\n\nStap 3, de echte feiten: bij de koeltafel kijk je naar twintig profielen. Eén rol draait niet; de profielen glijden eroverheen. Het lager zit vast.\n\nDe krassen kwamen nooit door de handschoenen. Onderhoud vervangt de rol en neemt de rollen van de koeltafel op in de weekcontrole.",
            split: "Stap 3, de echte feiten:",
          },
          why: [
            "Een ronde die voelt als een inspectie zet mensen op hun hoede, en dan laten ze alleen zien wat veilig is. Vertellen dat je naar het proces kijkt, maakt ze open, en terugkomen maakt van een blik een patroon.",
          ],
          simpler: [
            "Denk aan hengelen vanaf de kant. Stamp je luid rond, dan verstoppen de vissen zich. Blijf je rustig en kom je dag na dag terug, dan leer je waar ze zich verzamelen.",
          ],
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Laat me niet de grafiek zien, laat me het deel zien.”",
      recall: [
        {
          q: "Bij de eindcontrole liggen vijftien kastdeurtjes apart, elk met een kleine deuk op dezelfde plek boven het onderste scharniergat. Een collega zegt: “Daar werkt de scharnierboor, dus die maakt de deuk.” Wat zeg je?",
          options: [
            "Nog niet: één bron is waarschijnlijk, maar ga de stappen langs om te zien welke",
            "Eens: de boor werkt het dichtst bij die plek, dus die zal het deurtje raken",
            "Nog niet: vijftien deurtjes zijn te weinig om van één gezamenlijke bron te spreken",
            "Eens: een deuk op dezelfde plek komt van een machine, dus hanteren valt af",
          ],
          answer: "Nog niet: één bron is waarschijnlijk, maar ga de stappen langs om te zien welke",
          hint: "Vergelijk wat er tot nu toe is gezien met wat de collega concludeert.",
          why: "Dezelfde plek wijst op één bron, maar zegt niet welke. Ook een mal, een rek of de manier van vastpakken kan die plek raken. Volg dus de route en ga kijken.",
        },
        {
          q: "Een chef bij Toyota hoort over een probleem met een deel. Er ligt een rapport, maar hij doet eerst iets wat in het Japans genchi genbutsu heet. Wat doet hij?",
          hint: 'Het rapport is door iemand anders gemaakt. Hoe komt hij aan een eigen beeld?',
          options: [
            "Het probleem in eigen woorden opschrijven",
            "Experts vragen of het rapport klopt",
            "Naar de vloer gaan en het deel zelf bekijken",
            "De rest van de delen laten nameten",
          ],
          answer: "Naar de vloer gaan en het deel zelf bekijken",
          why: "Een rapport laat weg wat de schrijver niet opviel. Op de vloer zie je hoe het deel erbij ligt, wat er los of nat is en wat mensen echt doen. Genchi betekent de echte plek, genbutsu het echte ding.",
        },
        {
          q: "Je wilt van een operator horen wat er misgaat aan zijn machine. Met welke vraag vertelt hij waarschijnlijk het meest?",
          options: [
            "“Kun je me laten zien waar je het voor het eerst ziet?”",
            "“Waarom heb je dit probleem niet eerder bij de teamleider gemeld?”",
            "“Is dit probleem hier al vaker voorgekomen?”",
            "“Wie stond er vannacht op deze machine?”",
          ],
          answer: "“Kun je me laten zien waar je het voor het eerst ziet?”",
          why: "Iemand die iets laat zien, vertelt er vanzelf bij wat hij weet. Op “waarom niet eerder?” en “wie stond er?” gaat hij zich verdedigen. En op “is het vaker voorgekomen?” krijg je ja of nee.",
        },
        {
          q: "Je wilt weten waar in het werk tijd verloren gaat. Je blijft op één plek staan en bekijkt dezelfde handeling twintig keer. Wat levert dat op?",
          options: [
            "De operator merkt dat zijn werk wordt gecontroleerd",
            "Je volgt de veiligheidsregels voor bezoekers op de vloer",
            "Je bent sneller klaar dan met een ronde langs de lijn",
            "Je ziet wanneer het vlot gaat en wanneer het hapert",
          ],
          answer: "Je ziet wanneer het vlot gaat en wanneer het hapert",
          why: "Eén keer kijken kan toeval zijn. Na twintig keer zie je dat de operator soms moet zoeken, soms moet wachten en soms zo doorwerkt. In dat verschil zit de tijd die je kunt terugwinnen. Zeg wel vooraf dat je naar het werk kijkt, niet naar hem.",
        },
        {
          q: "Je komt terug van de vloer met aantekeningen. Welke zijn feiten die het waard zijn om mee te nemen? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Je indrukken over hoe gemotiveerd de operators zijn",
            "Een schets van de lijn met de plekken van het defect",
            "Een gok over de oorzaak, opgeschreven alsof het een feit is",
            "Tellingen en cyclustijden die je zelf hebt gemeten",
            "Een foto van het slechte deel naast een goed deel",
          ],
          answers: [
            "Een schets van de lijn met de plekken van het defect",
            "Tellingen en cyclustijden die je zelf hebt gemeten",
            "Een foto van het slechte deel naast een goed deel",
          ],
          why: "Een schets, je eigen tellingen en cyclustijden en foto’s kan een ander nalopen. Een indruk of een gok is pas een feit als je het hebt gezien.",
        },
        {
          q: "Je gaat op de vloer kijken hoe het werk gaat, maar het levert weinig op. Wat had je in elke situatie beter kunnen doen?",
          kind: "match",
          pairs: [
            [
              "Je praat de hele tijd en de operators worden stil",
              "Vooraf zeggen dat je naar het werk kijkt, niet naar hen",
            ],
            [
              "Je kijkt één keer, ziet niets en gaat naar kantoor",
              "Terugkomen en dezelfde handeling vaak bekijken",
            ],
            ["Je noteert een indruk alsof die vaststaat", "Apart opschrijven wat je zag en wat je hoorde"],
          ],
          why: "Wie denkt dat hij beoordeeld wordt, laat weinig zien. Eén keer kijken kan toeval zijn; pas na een tijd zie je wat steeds terugkomt. En schrijf je alles door elkaar, dan weet je later niet meer wat een feit was. Zo’n ronde heet een gembawalk.",
        },
      ],
      situation: {
        scene: "Je zit in het maandoverleg van een klant. Op het scherm: een uitvalgrafiek van de CNC-cel (computergestuurd verspanen). De productiemanager zegt: “De uitval stijgt, we hebben een camerasysteem nodig om de delen te controleren.” Niemand in de zaal is deze week bij de cel geweest.",
        ask: "Wat stel je voor?",
        model: "Voordat we over een camerasysteem besluiten: kunnen we na dit overleg naar de cel gaan en naar de afgekeurde delen kijken? Welk defect, op welk kenmerk, van welke machine? Als we zien waar het voor het eerst optreedt, weten we of we het moeten vangen of kunnen voorkomen dat het gemaakt wordt. Een halfuur bij de cel, dan besluiten we.",
        rubric: [
          "Stelt voor eerst naar de cel te gaan en dan te besluiten",
          "Vraagt de echte afgekeurde delen te zien en waar het defect optreedt",
          "Maakt onderscheid tussen het defect voorkomen en het opsporen",
        ],
      },
      sayIt: "Leg een productiemanager in 60 seconden uit waarom je naar de vloer wilt voordat je een uitvalgrafiek bespreekt.",
      terms: [
        {
          term: "Gemba",
          def: "De echte plek waar het werk gebeurt; in een fabriek de werkvloer.",
        },
        {
          term: "Genchi genbutsu",
          def: "Ga zelf kijken: een probleem begrijpen op de plek waar het gebeurt.",
        },
        {
          term: "Drie echten",
          def: "San gen: de echte plek (gemba), het echte deel (gembutsu) en de echte feiten (genjitsu).",
        },
        {
          term: "Ohno-cirkel",
          def: "Op één plek op de vloer blijven staan en het werk bekijken tot je de verspilling ziet.",
        },
      ],
    },
    {
      id: "eng.improve.breakdown",
      gist: "Knip een groot probleem met data op tot één concreet probleem op één plek, het punt van ontstaan, en begin daar met oorzaakonderzoek.",
      title: "Een groot probleem opknippen",
      pre: [
        {
          q: "De fabrieksuitval is 4,8% en de plantmanager wil een oorzaaksessie over “uitval”. Wat is daar het probleem mee?",
          options: [
            "Uitval is een kwaliteitsonderwerp, dus productiemensen kunnen eigenlijk niet meedoen",
            "Een goede oorzaaksessie vraagt minstens een hele dag",
            "“Uitval” omvat veel problemen, elk met eigen oorzaken",
            "Bij 4,8% is uitval te laag voor een sessie",
          ],
          answer: "“Uitval” omvat veel problemen, elk met eigen oorzaken",
          why: "Een fabrieksbreed getal mengt tientallen defecten op verschillende machines. Je moet het eerst opknippen in concrete problemen.",
        },
      ],
      parts: [
        {
          id: "tbp",
          title: "Toyota Business Practices",
          teach: [
            "Grote problemen zoals “de uitval is te hoog” zijn te vaag om een oorzaak te vinden. Toyota’s eigen methode in acht stappen, Toyota Business Practices (TBP), zet drie stappen vóór elke grondoorzaak: het probleem verhelderen, het opknippen, een doel stellen.\n\nDe laatste vijf: de grondoorzaak analyseren, tegenmaatregelen bedenken, ze doorvoeren, resultaat en aanpak evalueren, en standaardiseren wat werkte.",
          ],
          why: [
            "Zonder specifiek probleem heeft elk teamlid een ander beeld ervan. De eerste drie stappen maken het probleem klein en helder genoeg om een oorzaak te vinden.",
          ],
          simpler: [
            "Denk aan de verhuizing. “Alles verhuizen” is te vaag om mee te beginnen. Dus bepaal je wat er precies moet gebeuren, verdeel je het kamer voor kamer en plan je voor elke kamer de dag.",
          ],
          ask: ["r2"],
        },
        {
          id: "gap",
          title: "Gat en punt van ontstaan",
          teach: [
            "Verhelderen betekent de kloof benoemen: het verschil tussen de standaard, wat er zou moeten gebeuren, en wat er echt gebeurt. Uitvaldoel 2%, werkelijk 4,8%: een kloof (gap) van 2,8 procentpunt. Geen standaard, geen kloof: dan komt eerst een standaard.\n\nOpknippen (break down) betekent de kloof stap voor stap met data uitsplitsen. Een pareto-diagram, staven van groot naar klein gesorteerd, laat zien welk stuk het grootst is (grootste staaf vooraan, zodat het grootste stuk opvalt). Splits per afdeling, dan per machine, dan per soort defect.",
            "Blijf splitsen tot je bij één concreet probleem op één plek bent: het punt van ontstaan (point of cause), waar het probleem voor het eerst optreedt. Ga het dan zelf bekijken, op die plek. Daar begint het oorzaakonderzoek, niet bij het fabrieksgetal.\n\nEen rekenvoorbeeld: 4,8% uitval van 80.000 delen per maand is 3.840 delen. Zijn daarvan 1.000 short shots (delen die niet volgelopen zijn) op één machine, dan haalt alleen dat oplossen al 26% van alle uitval weg.",
          ],
          why: [
            "Een gat ten opzichte van een norm maakt van een gevoel een grootte. Dat gat opdelen naar afdeling, machine en defect laat zien waar het meeste zit, zodat je inzet loont.",
            "Een getal voor de hele fabriek mengt veel oorzaken, en elke theorie past bij een deel van de data. Een specifiek probleem op een specifieke plek heeft weinig oorzaken, dus het zoeken is kort.",
          ],
          simpler: [
            "Denk aan het huishoudboekje dat in de min eindigt. “We geven te veel uit” helpt niemand. Splits je het tekort per categorie, dan zie je dat het meeste in de energierekening zit.",
            "Denk aan het zoeken van je stoel in het grote stadion. “Ergens in het stadion” heeft geen zin. Je gaat van tribune naar rij naar stoel, en pas daar kijk je goed om je heen.",
          ],
          model: { id: "eng.improve.breakdown.gap", after: 1 },
          ask: ["r1", "r0", "r4"],
        },
        {
          id: "target",
          title: "Een doel voor dat stuk",
          teach: [
            "Stel dan een doel voor dat stuk: wat, hoeveel, wanneer. “Short shots op machine 7 van 1.000 naar minder dan 300 per maand vóór 30 juni.”\n\nWaarom niet alles tegelijk aanpakken? Elk klein, concreet probleem heeft weinig oorzaken, dus die vind en test je in dagen. Een fabrieksbreed probleem mengt tientallen oorzaken, en elke theorie past wel bij een deel van de data. De stukken waar je niet aan werkt, blijven zichtbaar in de uitsplitsing, voor de volgende ronde.",
          ],
          why: [
            "Een doel voor het kleine stuk vertelt het team wanneer het klaar is. Kleine problemen hebben weinig oorzaken en laten zich dus in dagen oplossen, terwijl de rest zichtbaar blijft voor de volgende ronde.",
          ],
          simpler: [
            "Denk aan het opruimen van de rommelige schuur. “Alles opruimen” levert niets op. Kies de plank met de verfblikken, zeg hoe klaar eruitziet en tegen wanneer, en voor het weekend is het gedaan.",
          ],
          ask: ["r3"],
        },
        {
          id: "practice",
          title: "Te snel naar de visgraat",
          teach: [
            "Wat je in de praktijk ziet: een team dat van “uitval 4,8%” meteen naar een visgraat (oorzakendiagram) springt, en eindigt met zestig briefjes. Of data die niet te splitsen is, omdat uitval per dienst geboekt wordt, niet per machine of defect.\n\nDeskundigen verschillen over splitsen op aantal of op kosten: een goedkoop defect kan vaak voorkomen, een duur defect zelden. De meesten beginnen met aantallen en kijken naar de kosten voordat ze kiezen. Scherpe vraag: “Aan welk stuk van die 4,8% werken we, en waar gebeurt het precies?”",
          ],
          example: {
            kind: "worked",
            text: "Een kunststoffabriek maakt 80.000 delen per maand, met 4,8% uitval: 3.840 delen. Het uitvaldoel is 2%.\n\nStap 1, per afdeling: spuitgieten 2.500, assemblage 900, inpakken 440. Spuitgieten is het grootste stuk.\nStap 2, spuitgieten per machine: machine 7 heeft 1.400 van de 2.500.\nStap 3, machine 7 per defect: 1.000 short shots (delen waarbij het plastic de matrijs niet helemaal vulde), 250 brandplekken, 150 overig.\nStap 4, het punt van ontstaan van de short shots op machine 7: aan de machine zit elke short shot op caviteit 3 (een van de holtes in de vorm van het deel in de matrijs), aan het eind van de vulling.\n\nDoel: short shots op machine 7 onder de 300 per maand vóór 30 juni. Dat alleen haalt 700 van de 3.840 afgekeurde delen weg, 18% van alle uitval. Het oorzaakonderzoek begint nu bij caviteit 3, niet bij “uitval”.",
            split: "Stap 4, het punt van ontstaan van de short shots op machine 7:",
          },
          why: [
            "Van een groot getal direct naar brainstormen geeft veel te veel oorzaken om te testen. Als de data niet te splitsen is, loopt de opdeling vast, dus de registratie moet eerst op orde.",
          ],
          simpler: [
            "Denk aan de bibliotheek waar boeken alleen per dag worden geteld en niet op onderwerp staan. Je weet hoeveel er binnenkwamen, maar nooit waar het boek over boten staat. De registratie moet de details bevatten.",
          ],
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Uitval in het algemeen kunnen we niet oplossen. Short shots op caviteit 3 van machine 7, dat lossen we deze week op.”",
      recall: [
        {
          q: "Een fabriek splitst haar afval eerst per lijn en dan per soort defect. Lijn B heeft het meeste afval, en op die lijn zijn dat vooral onvolledig gevulde spuitgietdelen (kortschoten). Wat concludeer je?",
          options: [
            "De lijnen delen dezelfde oorzaak, namelijk kortschoten",
            "Lijn B moet stoppen tot het afval weg is",
            "Kortschoten op de andere lijnen zijn geen probleem en mogen genegeerd worden",
            "Kortschoten op lijn B zijn het stuk om als eerste aan te pakken",
          ],
          answer: "Kortschoten op lijn B zijn het stuk om als eerste aan te pakken",
          why: "Elke opdeling laat zien waar het meeste afval zit. Kortschoten op lijn B is het grootste specifieke stuk, dus daar begin je.",
        },
        {
          q: "Bij de eindcontrole vindt iemand een kras op een deur. De deur ging eerst langs vier machines. Het team wil weten waardoor het komt. Welke plek zoekt het?",
          hint: 'Een fout kan laat ontdekt en vroeg gemaakt worden. Naar welke plek ga je als je de route terugloopt?',
          options: [
            "De afdeling waar de uitval het meeste geld kost",
            "De machine waar de kras voor het eerst verschijnt",
            "De machine die de meeste mensen verdenken",
            "De controle waar je foute deuren kunt tegenhouden",
          ],
          answer: "De machine waar de kras voor het eerst verschijnt",
          why: "Daar gebeurt het, dus daar kun je zien waardoor. Bij de eindcontrole zie je het gevolg. Loop dus terug: zat de kras er na machine 3 al op? En na machine 2? Die plek heet het punt van ontstaan.",
        },
        {
          q: "De directeur zegt: “We hebben te veel uitval. Zoek de oorzaak.” Meer weet het team nog niet. Wat doet het eerst?",
          hint: 'Stel dat je morgen moet beginnen met zoeken. Naar welke machine loop je dan?',
          options: [
            "Maatregelen kiezen en er budget voor regelen",
            "Zorgen dat de lijnen op dezelfde manier werken",
            "Een training volgen in het oplossen van problemen",
            "Uitzoeken wat er waar misgaat, en een doel kiezen",
          ],
          answer: "Uitzoeken wat er waar misgaat, en een doel kiezen",
          why: "“Te veel uitval” zijn waarschijnlijk tien problemen door elkaar. Pas als je weet welke fout op welke machine zit, kun je zoeken waardoor die komt. Het doel zegt wanneer je klaar bent. Bij Toyota zijn dit de eerste drie van acht stappen: verhelderen, opsplitsen, een doel stellen.",
        },
        {
          q: "Een fabriek wil minder uitval. Het team wil meteen oorzaken op een bord schrijven. Jij wilt eerst uitzoeken op welke machine en bij welk product de meeste uitval zit. Wat is je beste argument?",
          options: [
            "Een klein probleem heeft weinig oorzaken, die kun je testen",
            "Het management wil per afdeling een eigen grafiek zien",
            "Uitval in een fabriek komt meestal door één machine",
            "Zo kun je het werk gelijk over de teams verdelen",
          ],
          answer: "Een klein probleem heeft weinig oorzaken, die kun je testen",
          why: "Vraag je “waarom hebben we uitval?”, dan krijg je tientallen antwoorden. Vraag je “waarom zit er sinds maandag een kras op delen van machine 3?”, dan blijven er een paar over. Die kun je deze week nog nagaan.",
        },
        {
          q: "Je weet alleen hoeveel afval de hele fabriek heeft en wilt uitkomen bij de plek waar je moet gaan kijken. Zet de stappen in de goede volgorde.",
          kind: "order",
          items: [
            "Splits het afval per afdeling",
            "Splits de grootste afdeling per machine",
            "Splits de grootste machine per defecttype",
            "Ga bij die machine kijken waar dat defect ontstaat",
          ],
          why: "Elke stap zoomt verder in: afdeling, dan machine, dan soort defect, tot je bij de plek komt waar het probleem voor het eerst optreedt (het punt van ontstaan).",
        },
        {
          q: "Een fabriek heeft te veel afval. Een team wil weten op welke plek het ontstaat, zodat het daar kan gaan kijken. Wat houdt het team daarvan af? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Het doel noemt een getal en een datum",
            "Het team bedenkt meteen oorzaken voor “4,8% afval”",
            "Het team rekent ook uit wat het afval kost",
            "Het afval is per dienst geteld, niet per machine",
            "Het team blijft praten over “afval in het algemeen”",
          ],
          answers: [
            "Het team bedenkt meteen oorzaken voor “4,8% afval”",
            "Het afval is per dienst geteld, niet per machine",
            "Het team blijft praten over “afval in het algemeen”",
          ],
          why: "Eerst splits je het afval: welke afdeling, welke machine, welke fout? Is het alleen per dienst geteld, dan kan dat niet. En wie meteen oorzaken bedenkt voor het hele getal, gooit tien problemen op één hoop. Een duidelijk doel of een kostenplaatje zit niet in de weg.",
        },
      ],
      situation: {
        scene: "Je bent bij een fabriek van keukenapparatuur. De plantmanager opent het verbeteroverleg: “Klantklachten zijn dit jaar 40% gestegen. Ik wil vrijdag een oorzaakanalyse.” De klachten staan in een spreadsheet, één regel per klacht, met product, defect en datum.",
        ask: "Hoe reageer je?",
        model: "Graag. Veertig procent over alle producten is te breed om één oorzaak te vinden, dus laten we het eerst opknippen. Kunnen we de klachten splitsen per product, dan per soort defect, en kijken welk stuk het grootst is? Dan gaan we kijken waar dat defect voor het eerst optreedt, stellen een doel voor dat stuk, en doen daar de oorzaakanalyse. Vrijdag laat ik je de uitsplitsing en het eerste punt van ontstaan zien.",
        rubric: [
          "Legt uit dat het totaalgetal te breed is om te analyseren",
          "Stelt voor de data stap voor stap te splitsen tot het grootste stuk",
          "Wil het punt van ontstaan gaan bekijken en een doel stellen voordat hij analyseert",
        ],
      },
      sayIt: "Leg een plantmanager in 60 seconden uit waarom je een uitvalprobleem eerst opknipt voordat je oorzaken zoekt.",
      terms: [
        {
          term: "Toyota Business Practices",
          def: "Toyota’s probleemoplosmethode in acht stappen, van het probleem verhelderen tot standaardiseren wat werkte.",
        },
        {
          term: "Kloof",
          def: "Het verschil tussen de standaard, wat er zou moeten gebeuren, en wat er echt gebeurt.",
        },
        {
          term: "Pareto-diagram",
          def: "Staven van groot naar klein gesorteerd, die laten zien welke paar categorieën het grootste deel van een probleem vormen.",
        },
        {
          term: "Punt van ontstaan",
          def: "De plek in het proces waar een probleem voor het eerst optreedt; daar begint het oorzaakonderzoek.",
        },
      ],
    },
    {
      id: "eng.improve.data",
      gist: "Ken eerst de normale variatie voordat je een wijziging beoordeelt: één goede dag bewijst niks, en zeldzame fouten vragen grote steekproeven.",
      title: "Meten voordat je concludeert",
      pre: [
        {
          q: "De uitval ligt normaal tussen 3% en 7% van de delen per dag. Na een proceswijziging laat de eerste dag 3,5% zien. Wat kun je concluderen?",
          options: [
            "De wijziging werkt, want de uitval zit nu aan de lage kant",
            "De wijziging heeft de uitval erger gemaakt dan hij was",
            "Nog niks; 3,5% valt binnen de normale spreiding",
            "De manier van uitval meten moet fout zijn",
          ],
          answer: "Nog niks; 3,5% valt binnen de normale spreiding",
          why: "Een dag binnen de gewone bandbreedte is wat je ook zonder wijziging zou zien.",
        },
      ],
      parts: [
        {
          id: "variation",
          title: "Normale variatie en echte verschuivingen",
          teach: [
            "Elk proces varieert. Uitval, cyclustijd en maten bewegen van dag tot dag zonder dat iemand iets aanraakt: dat is normale variatie.\n\nKen eerst de normale spreiding voordat je een wijziging beoordeelt: zet de laatste 20 tot 30 dagen in een run chart, een grafiek van de dagwaarde in volgorde van de tijd met een middellijn (mediaan of gemiddelde), of in een regelkaart (control chart), die er statistische grenzen bij zet. Een resultaat binnen de gewone band zegt niks, hoe mooi het ook oogt.",
            "Eén goede dag bewijst niks. Je zoekt een blijvende verschuiving.\n\nEen gangbare vuistregel bij run charts: zo’n 8 punten op rij aan één kant van de middellijn wijzen op een echte verandering (boeken noemen 6 tot 9). Puur door toeval gebeurt 8 op rij aan één bepaalde kant zo’n 4 keer op de 1.000. Check ook of er tegelijk iets anders veranderde, zoals de productmix, de materiaalcharge of het rooster.",
          ],
          why: [
            "Zonder de normale spreiding lijkt elke dag nieuws. Een run chart laat zien hoe ver resultaten uit zichzelf zwerven, zodat je een echte verandering van gewoon geschommel onderscheidt.",
            "Toeval zet zelden veel punten achter elkaar aan dezelfde kant. Een aanhoudende verschuiving is dus een signaal, terwijl één goed punt is wat geluk voortdurend oplevert.",
          ],
          simpler: [
            "Denk aan elke ochtend op de weegschaal staan. Het getal schommelt van dag tot dag zonder reden. Pas als je weet hoe ver het schommelt, kun je zeggen of het nieuwe dieet iets deed.",
            "Denk aan het opgooien van de munt. Kop is niets bijzonders; worp na worp kop zonder onderbreking doet je de munt wantrouwen. Reeksen uitkomsten zeggen meer dan losse uitkomsten.",
          ],
          ask: ["r1", "r2"],
        },
        {
          id: "rare",
          title: "Zeldzame defecten en grote steekproeven",
          teach: [
            "Zeldzame fouten vragen grote steekproeven. De regel van drie: zie je nul fouten in n delen, dan kun je met 95% betrouwbaarheid zeggen dat het foutpercentage onder ongeveer 3 / n ligt. Betrouwbaarheid betekent hier: als het echte percentage zo hoog was, zag je nul fouten in minder dan 5% van de gevallen.\n\nMet 50 goede delen weet je dus alleen dat het onder de 6% zit. Wil je onder de 1% claimen, dan heb je zo’n 300 goede delen op rij nodig.",
          ],
          why: [
            "Met weinig delen kan zelfs een vrij hoog defectpercentage door geluk nul defecten geven. Alleen een lange reeks goede delen maakt een hoog percentage onwaarschijnlijk, en hoe lager het percentage dat je wilt uitsluiten, hoe langer de reeks.",
          ],
          simpler: [
            "Denk aan het controleren van de voorraadkast op motten. Avonden zonder motten bewijzen weinig, want motten laten zich niet snel zien. Pas na heel veel stille nachten kun je zeggen dat de kast waarschijnlijk schoon is.",
          ],
          ask: ["r0"],
        },
        {
          id: "gauge",
          title: "Eerst het meetmiddel vertrouwen",
          teach: [
            "Vertrouw eerst de meting. Bij een gauge R&R (herhaalbaarheid en reproduceerbaarheid) meten meerdere mensen dezelfde delen meerdere keren; je ziet hoeveel van de tolerantie (de toegestane marge) de meetfout opeet. Gangbare richtlijn van AIAG, de brancheorganisatie van de auto-industrie: onder 10% is goed, 10–30% kan acceptabel zijn, boven 30% niet.\n\nDe vraag die een zwakke analyse blootlegt: “Hoe groot was de normale variatie vooraf, en hoe goed is de meting?”",
          ],
          why: [
            "Als het meetmiddel zelf veel spreidt, vervagen de metingen het verschil tussen goede en slechte delen. Elke conclusie op die metingen rust dan op vaagheid.",
          ],
          simpler: [
            "Denk aan de meetlat van rubber. Meet je dezelfde tafel steeds opnieuw, dan krijg je steeds andere lengtes. Dan lukt geen slimme conclusie over de tafel.",
          ],
          ask: ["r3", "r4"],
        },
        {
          id: "practice",
          title: "In de praktijk: balkjes zonder spreiding",
          teach: [
            "Wat je in de praktijk ziet: een voor-en-na-staafdiagram met één staaf per kant, een doellijn, en applaus. De spreiding achter de staven ontbreekt.\n\nDeskundigen discussiëren over formele statistiek: sommigen willen bij elke wijziging een significantietoets (een berekening van hoe waarschijnlijk het resultaat door toeval is); anderen zeggen dat een run chart met genoeg punten engineers en managers sneller overtuigt, en moeilijker te misbruiken is.\n\nTypische fout: twee dingen in dezelfde week veranderen, zodat niemand kan zeggen wat werkte.",
          ],
          example: {
            kind: "faded",
            text: "Een spuitgietteam heeft dinsdag de spuitmondtemperatuur verhoogd (de spuitmond is het verwarmde puntje waar het plastic de matrijs in gaat). Woensdag was de uitval 1,8% van de delen van die dag, tegen “normaal 4%”. De afgelopen vier weken lag de dagelijkse uitval tussen 2,1% en 6,3%.\n\nDe plantmanager wil de instelling morgen op alle zes machines uitrollen.",
            ask: "Wat zou jij nu doen?",
            reveal: "Woensdag ligt net onder de laagste dag van de afgelopen maand: interessant, geen bewijs.\n\nLaat de nieuwe instelling zo’n twee weken op deze machine staan en zet de dagelijkse uitval in dezelfde grafiek als de vier weken ervoor. Zoek een blijvende reeks onder het oude gemiddelde, niet één punt. Check wat er verder veranderde: productmix, materiaalcharge, wie er in de dienst stond.\n\nWil je het sneller weten, zet de instelling dan een paar dagen terug en kijk of de uitval terugkomt. Dán uitrollen.",
          },
          why: [
            "Een staafdiagram met één staaf per kant verbergt de spreiding die vertelt of een verschil echt is. Twee dingen tegelijk veranderen maakt het onmogelijk te zeggen welke van de twee werkte.",
          ],
          simpler: [
            "Denk aan het schoolrapport met alleen het gemiddelde cijfer. Het verbergt of de leerling stabiel is of schommelt tussen heel goed en heel slecht, en zonder dat kun je veranderingen niet beoordelen.",
          ],
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Eén goede dienst is ruis. Laat me twee weken in de grafiek zien, dan praten we verder.”",
      recall: [
        {
          q: "Team A wil laten zien dat minder dan 0,5% van zijn delen fout is. Team B wil laten zien dat het bij hen onder de 5% ligt. Beide controleren delen en vinden geen fout. Wie moet er meer controleren?",
          options: [
            "Team B, want een hoger percentage vraagt meer bewijs",
            "Team A, want een zeldzame fout kom je minder snel tegen",
            "Beide evenveel, want ze controleren op dezelfde manier",
            "Dat hangt af van de operator, niet van het percentage",
          ],
          answer: "Team A, want een zeldzame fout kom je minder snel tegen",
          why: "Is 5% fout, dan kom je er na een paar tientallen delen meestal wel een tegen. Bij 0,5% kunnen honderd goede delen op rij nog toeval zijn. Een tien keer zo klein percentage aantonen vraagt ongeveer tien keer zo veel goede delen. De vuistregel daarvoor heet de regel van drie.",
        },
        {
          q: "Een team ziet de weekuitval de week na een wijziging dalen van 5% naar 4% en denkt aan gebak. Normaal ligt de weekuitval tussen 3,5% en 6%. Wat is de eerlijke samenvatting?",
          options: [
            "De uitval daalde met 20%, dus de wijziging werkt duidelijk en kan uitgerold worden",
            "Het resultaat valt binnen de normale variatie; blijf meten",
            "De wijziging maakte geen verschil voor de weekuitval",
            "Het meetsysteem moet fout zijn, want de uitval verandert niet zomaar",
          ],
          answer: "Het resultaat valt binnen de normale variatie; blijf meten",
          why: "Een week binnen de gewone bandbreedte is geen bewijs voor of tegen de wijziging.",
        },
        {
          q: "Een team zet elke week de uitval in een grafiek, met een lijn op het midden. De punten springen steeds wat op en neer. Wanneer is het niveau waarschijnlijk echt verschoven?",
          options: [
            "Acht weken op rij boven de lijn",
            "Eén week ligt ver van de andere weken af",
            "De laatste week is de laagste van de grafiek",
            "Twee weken na elkaar gaat de uitval omlaag",
          ],
          answer: "Acht weken op rij boven de lijn",
          why: "Bij toeval vallen de punten nu eens boven en dan weer onder de lijn. Acht keer op rij dezelfde kant is dan heel onwaarschijnlijk. Eén uitschieter kan een losse gebeurtenis zijn: zoek hem uit, maar het niveau hoeft niet veranderd te zijn. De grafiek heet een run chart.",
        },
        {
          q: "Je test hoe goed een meetmiddel meet (gauge R&R). De meetfout blijkt 35% van de tolerantie op het deel te zijn. Wat betekent dat?",
          options: [
            "Het proces zit voor 35% buiten zijn tolerantie",
            "35% van de gemaakte delen is afkeur",
            "De meetmethode is heel goed en kan blijven zoals hij is",
            "De meter is niet geschikt om de delen te beoordelen",
          ],
          answer: "De meter is niet geschikt om de delen te beoordelen",
          why: "Meer dan 30% van de tolerantie gaat op aan meetfout, dus de meting scheidt goed en fout niet betrouwbaar.",
        },
        {
          q: "Een verandering geeft een goed resultaat. Welke checks horen erbij voordat je het gelooft? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Wachten tot een manager de grafiek heeft goedgekeurd",
            "Het resultaat vergelijken met de normale variatie op een run chart",
            "Naar de beste dag sinds de verandering kijken en daar stoppen",
            "Nagaan dat er niets anders veranderde, zoals productmix, charge of dienstpatroon",
            "Nagaan hoe goed het meetmiddel is",
          ],
          answers: [
            "Het resultaat vergelijken met de normale variatie op een run chart",
            "Nagaan dat er niets anders veranderde, zoals productmix, charge of dienstpatroon",
            "Nagaan hoe goed het meetmiddel is",
          ],
          why: "Een goede dag kan toeval zijn: cijfers schommelen altijd. Of er veranderde tegelijk iets anders, zoals het materiaal. Of de meter klopt niet. Pas als die drie afvallen, komt het waarschijnlijk door jouw verandering. Een handtekening van de baas maakt het niet waar.",
        },
        {
          q: "Een team wil weten of een verandering de uitval echt heeft verlaagd. Wat betekent elke term die het daarbij gebruikt?",
          kind: "match",
          pairs: [
            ["Normale variatie", "De beweging van dag tot dag als niemand aan het proces zit"],
            ["Run chart", "De dagwaarden in tijdvolgorde met een middenlijn"],
            ["Regel van drie", "Geen fout in 300 delen: waarschijnlijk is minder dan 1% fout"],
            ["Gauge R&R", "Hoeveel van de tolerantie de meetfout opeet"],
          ],
          why: "Eerst wil je weten hoeveel de uitval vanzelf schommelt; dat zie je in de grafiek. Bij een zeldzame fout zegt nul weinig als je maar een paar delen bekeek; daarvoor is de regel van drie. En klopt de meting zelf niet, dan zeggen de andere cijfers ook niets.",
        },
      ],
      situation: {
        scene: "Je zit in het maandelijkse resultatenoverleg bij een klant. Een engineer laat zien dat een nieuwe opspanning, de klem die het deel vasthoudt tijdens het bewerken, de maatafkeur (delen buiten de maatgrenzen) verlaagde van 2,4% naar 0,9%, op basis van één week ervoor en één week erna.",
        ask: "Wat vraag je?",
        model: "Hoeveel varieert de afkeur normaal van week tot week, en valt 0,9% daarbuiten? Kunnen we meer weken ervoor en erna in één grafiek zien? En is de meting gecheckt: hoe ziet de gauge R&R op deze maat eruit? Houdt de daling een aantal weken stand en is de meting in orde, dan durf ik het te zeggen.",
        rubric: [
          "Vraagt naar de normale variatie van week tot week",
          "Vraagt om meer data ervoor en erna in een grafiek",
          "Vraagt of het meetsysteem geschikt is",
        ],
      },
      sayIt: "Leg een sponsor in 60 seconden uit waarom één goede dag na een wijziging niks bewijst.",
      terms: [
        {
          term: "Normale variatie",
          def: "De spreiding die een proces uit zichzelf laat zien, zonder wijziging; een resultaat daarbinnen bewijst niks.",
        },
        {
          term: "Run chart",
          def: "Een grafiek van een meetwaarde in volgorde van de tijd met een middellijn, om echte verschuivingen te zien.",
        },
        {
          term: "Regel van drie",
          def: "Nul fouten in n delen betekent met 95% betrouwbaarheid een foutpercentage onder ongeveer 3 / n.",
        },
        {
          term: "Betrouwbaarheid",
          def: "Hoe zeker een statistische uitspraak is: bij 95% zit zo’n uitspraak er ongeveer 1 op de 20 keer naast.",
        },
        {
          term: "Gauge R&R",
          def: "Een studie naar hoeveel meetvariatie komt van het meetmiddel en de mensen die meten, als deel van de tolerantie.",
        },
      ],
    },
    {
      id: "eng.improve.doe",
      gist: "Een proefopzet verandert meerdere factoren tegelijk volgens een vast schema, zodat je hoofdeffecten en interacties ziet die één factor tegelijk mist.",
      figure: "eng.improve.doe",
      title: "Proefopzetten (DOE) in gewone woorden",
      pre: [
        {
          q: "Een engineer zoekt de beste stand van een pers. Eerst test hij een paar temperaturen bij één druk. Daarna test hij een paar drukken bij één temperatuur. Wat kan hij missen?",
          options: [
            "Niets, zolang hij maar nauwkeurig meet",
            "Wat de temperatuur doet bij die ene druk",
            "Wat de druk doet bij die ene temperatuur",
            "Dat heter én meer druk samen het beste werkt",
          ],
          answer: "Dat heter én meer druk samen het beste werkt",
          why: "Hij verandert ze nooit samen, dus die combinatie heeft hij niet geprobeerd. Soms helpt heter pas als ook de druk omhoog gaat. Dat de ene instelling de andere beïnvloedt, heet een interactie.",
        },
      ],
      parts: [
        {
          id: "words",
          title: "Factoren, niveaus en hoofdeffecten",
          teach: [
            "Design of experiments (DOE), proefopzetten, verandert meerdere instellingen tegelijk volgens een vast schema.\n\nDe woorden: een factor is een instelling die je varieert (temperatuur, druk); een niveau is een waarde die je test (laag en hoog); de respons is wat je meet (uitval, sterkte); een run is één combinatie. Een volledig factorieel ontwerp (full factorial), elke combinatie van elk niveau, vraagt op twee niveaus 2 tot de macht k runs bij k factoren: 4 runs voor 2 factoren, 8 voor 3, 16 voor 4.",
            "Het hoofdeffect van een factor is de gemiddelde respons op het hoge niveau min het gemiddelde op het lage niveau.\n\nOmdat elke run voor elke factor meetelt, haal je uit hetzelfde aantal runs meer informatie dan met OFAT: één factor tegelijk veranderen en de rest vasthouden. In een 2×2 is elk hoofdeffect het gemiddelde van twee vergelijkingen in plaats van één.",
          ],
          why: [
            "Door de instellingen volgens een vast patroon te veranderen, vertelt elke run iets over elke factor. Het aantal verdubbelt met elke factor, omdat elke nieuwe factor met alle eerdere combinaties wordt gecombineerd.",
            "Elke run in een factorieel proefplan telt mee voor elke factor, dus elk effect is een gemiddelde van meerdere vergelijkingen. Eén factor tegelijk gebruikt elke run voor maar één vergelijking.",
          ],
          simpler: [
            "Denk aan het menu waarop je soep of salade kiest, en vis of pasta. Elke combinatie levert ander eten op, dus elke extra keuze laat het aantal gerechten om te proeven snel groeien.",
            "Denk aan de proef in de moestuin: bedden met en zonder mest, in de zon en in de schaduw. Elk bed vertelt je iets over de mest én over het zonlicht, niet alleen over de mest.",
          ],
          ask: ["r0", "r1"],
        },
        {
          id: "interaction",
          title: "Interactie: de factor die afhangt",
          teach: [
            "Een interactie betekent dat het effect van de ene factor afhangt van het niveau van de andere. Bij lijmen helpt een hogere uithardtemperatuur (de warmte die de lijm hard maakt) misschien alleen als de klemdruk ook hoog is.\n\nEén factor tegelijk test die hoek nooit, concludeert dus dat temperatuur “niet helpt”, en mist de beste instelling. In een grafiek zie je een interactie aan lijnen die niet parallel lopen.",
          ],
          why: [
            "Een factor kan alleen in het juiste gezelschap werken: warmte helpt als de druk ook hoog is, en anders niet. Eén factor tegelijk veranderen bezoekt die combinatie nooit, dus het effect blijft verborgen.",
          ],
          simpler: [
            "Denk aan de zonnehoed op het strand. In felle zon helpt die enorm, bij bewolking nauwelijks. Hoeveel de hoed helpt, hangt dus af van het weer.",
          ],
          ask: ["r2"],
        },
        {
          id: "goodpractice",
          title: "Goede praktijk bij proeven",
          teach: [
            "Goede praktijk: randomiseer de volgorde van de runs, zodat drift zoals het opwarmen van de machine of een nieuwe materiaalcharge niet op een factoreffect lijkt. Herhaal runs om de ruis te zien. Kies niveaus ver genoeg uit elkaar om een effect te tonen, maar veilig. Met veel factoren screen je (zoek je de paar die ertoe doen) met een fractioneel factorieel ontwerp, een gepland deel van de combinaties: 7 factoren in 8 runs in plaats van 128.\n\nDe vraag: “Hoe groot is het effect vergeleken met de spreiding tussen herhalingen?”",
          ],
          why: [
            "Machines drijven weg als ze opwarmen en materiaal verandert van charge tot charge. Een willekeurige volgorde verdeelt die drift over alle factoren, zodat die niet voor een effect doorgaat, en herhalingen laten zien hoeveel ruis er is.",
          ],
          simpler: [
            "Denk aan de wijnproeverij. Staat de beste wijn steeds aan het einde van de rij, dan weet je niet of het de wijn was of je ingedronken smaak. Schud de volgorde en die vertekening verdeelt zich.",
          ],
          ask: ["r3", "r4"],
        },
        {
          id: "practice",
          title: "Praktijk: de kenner met één knop",
          teach: [
            "Wat je in de praktijk ziet: een engineer die “de machine kent” en wekenlang aan één knop tegelijk draait, en een factoriële proef die het in twee dagen beslist.\n\nDeskundigen discussiëren over hoe ver je gaat: klassieke statistici willen herhalingen en een significantietoets; engineers in de lijn van Taguchi zoeken instellingen die ongevoelig zijn voor ruis (robust); veel praktijkmensen beginnen met een kleine screening en voegen later punten toe.\n\nTypische fouten: niveaus te dicht bij elkaar, en runs in een handige in plaats van een willekeurige volgorde.",
          ],
          example: {
            kind: "faded",
            text: "Een 2×2-proef op een spuitgietmachine, uitval per run van 500 delen.\n\nLage temperatuur, lage druk: 8%. Hoge temperatuur, lage druk: 9%. Lage temperatuur, hoge druk: 7%. Hoge temperatuur, hoge druk: 2%.\n\nVorige maand testte de engineer één factor tegelijk, vanuit laag/laag, en concludeerde: “hogere temperatuur maakt het erger, hogere druk helpt een beetje, dus het beste is 7%.”",
            ask: "Wat concludeer je uit de 2×2?",
            reveal: "Hoofdeffect temperatuur: hoog (9 en 2) gemiddeld 5,5%, laag (8 en 7) gemiddeld 7,5%, dus −2 procentpunt. Hoofdeffect druk: hoog (7 en 2) is 4,5%, laag (8 en 9) is 8,5%, dus −4 punten.\n\nMaar de temperatuur werkt per drukniveau anders: bij lage druk komt er 1 punt bij, bij hoge druk gaan er 5 af. Dat is een sterke interactie.\n\nEén factor tegelijk heeft hoog/hoog nooit getest en de hoek van 2% gemist. Volgende stap: hoog/hoog en de runs ernaast herhalen, in willekeurige volgorde, om te bevestigen dat 2% echt is en geen gelukstreffer.",
          },
          why: [
            "Wie de machine kent, probeert wat die verwacht, knop voor knop, en ziet zo nooit de combinaties die niemand verwachtte. Een klein, gepland proefplan vindt ze snel.",
          ],
          simpler: [
            "Denk aan het cijferslot met meerdere wieltjes. Wieltje voor wieltje draaien terwijl de rest blijft staan werkt alleen als elk wieltje los telt. De code heeft alle wieltjes tegelijk op de goede stand nodig.",
          ],
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Niet aan één knop tegelijk draaien, doe een kleine factoriële proef. En randomiseer, die machine drift het eerste uur.”",
      recall: [
        {
          q: "Een engineer test twee instellingen van een machine, elk op laag en hoog, in alle combinaties. Dat zijn vier proeven. Nu wil hij er een derde instelling bij. Hoeveel proeven worden het?",
          options: [
            "Vijf: er komt één proef bij voor de nieuwe instelling",
            "Vier: de nieuwe instelling kan in dezelfde proeven mee",
            "Zes: de helft van de proeven doe je nog een keer",
            "Acht: de oude proeven doe je op laag én op hoog",
          ],
          answer: "Acht: de oude proeven doe je op laag én op hoog",
          why: "De vier combinaties moet hij doen met de nieuwe instelling op laag, en nog eens met die op hoog. Bij elke instelling erbij verdubbelt het dus: vier, acht, zestien. Kies daarom vooraf welke instellingen ertoe doen. Deze opzet heet volledig factorieel.",
        },
        {
          q: "Een proef meet hoe sterk een lijmnaad is. Temperatuur en druk staan elk op laag of hoog, dus er zijn vier combinaties. Hoe bereken je wat de temperatuur gemiddeld doet?",
          hint: 'Je wilt weten wat de temperatuur doet, los van de druk. Welke metingen zet je tegenover elkaar, en hoeveel gebruik je er?',
          options: [
            "Gemiddelde van de twee hete naden min dat van de twee koude",
            "De sterkste van de vier naden min de zwakste van de vier",
            "Gemiddelde van de vier naden min de sterkte die je wilt",
            "De twee naden bij lage druk vergelijken en de rest weglaten",
          ],
          answer: "Gemiddelde van de twee hete naden min dat van de twee koude",
          why: "Bij heet zit één keer lage en één keer hoge druk, en bij koud ook. De druk telt dus aan beide kanten even zwaar mee; wat overblijft, komt door de temperatuur. Zo gebruik je alle vier de metingen. Dit heet het hoofdeffect.",
        },
        {
          q: "Bij lage druk maakt een pers minder fouten als je hem heter zet. Bij hoge druk maakt hij juist méér fouten als je hem heter zet. Wat kun je daaruit opmaken?",
          options: [
            "Dat je de twee effecten bij elkaar mag optellen",
            "Dat lage druk met veel warmte de beste stand is",
            "Dat het effect van warmte afhangt van de druk",
            "Dat de druk meer invloed heeft dan de warmte",
          ],
          answer: "Dat het effect van warmte afhangt van de druk",
          why: "Er is niet één beste temperatuur: je moet eerst weten hoe hoog de druk is. Dit heet een interactie, en je vindt haar pas als je beide instellingen samen varieert. Lage druk met veel warmte kan de beste stand zijn, maar misschien doet hoge druk met weinig warmte het nog beter. Dat staat hier niet.",
        },
        {
          q: "Een engineer test drie standen van een machine, elk een paar keer. Hij wil eerst alles op laag doen, dan midden, dan hoog. Een collega zegt: doe het door elkaar. Waarom?",
          options: [
            "Dan hoef je de machine minder vaak om te stellen",
            "Anders telt het opwarmen van de machine stiekem mee",
            "Het rekenprogramma kan niet tegen een vaste volgorde",
            "Dan heb je minder proeven nodig voor de machine",
          ],
          answer: "Anders telt het opwarmen van de machine stiekem mee",
          why: "De machine wordt in de loop van de dag warmer en het gereedschap slijt. Doe je “hoog” als laatste, dan weet je niet of het verschil door de stand komt of door de tijd. Door elkaar testen verdeelt die invloed over de standen. Dat heet randomiseren.",
        },
        {
          q: "Een machine heeft zes instellingen. Een engineer wil weten welke de uitval veroorzaakt, en verandert er in elke proef een paar tegelijk. Wat is verstandig? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Standen kiezen die bijna gelijk zijn, dan is het veilig",
            "Een proef herhalen: hoeveel schommelt de uitkomst vanzelf?",
            "De proeven doen in de volgorde die het minste werk geeft",
            "Standen kiezen die ver uit elkaar liggen, maar veilig zijn",
            "Beginnen met een goed gekozen deel van de combinaties",
          ],
          answers: [
            "Een proef herhalen: hoeveel schommelt de uitkomst vanzelf?",
            "Standen kiezen die ver uit elkaar liggen, maar veilig zijn",
            "Beginnen met een goed gekozen deel van de combinaties",
          ],
          why: "Liggen de standen dicht bij elkaar, dan zie je het verschil niet door de gewone schommeling heen. Hoe groot die is, leer je door te herhalen. Een goed gekozen deel van de combinaties is vaak genoeg. De makkelijkste volgorde is riskant: dan telt het opwarmen van de machine mee.",
        },
        {
          q: "Een engineer zoekt de beste stand van een oven. Hij legt zijn proef uit met vier vaktermen. Wat bedoelt hij met elke term?",
          kind: "match",
          pairs: [
            ["Niveau", "Een stand die je test, zoals 180 of 200 graden"],
            ["Respons", "Wat je na afloop meet, zoals het aantal foute delen"],
            ["Eén factor tegelijk", "Je verandert één instelling en laat de rest staan"],
            ["Fractioneel plan", "Je test een deel van de mogelijke combinaties"],
          ],
          why: "“Fractioneel” betekent: een deel. Zeven instellingen op laag en hoog geven 128 combinaties, maar met acht goed gekozen proeven zie je vaak al welke ertoe doen. Eén tegelijk veranderen is simpel, maar dan mis je wat instellingen samen doen.",
        },
      ],
      situation: {
        scene: "Je bent bij een lijmlijn, waar delen aan elkaar worden gelijmd. De procesengineer heeft drie weken lang lijmhoeveelheid, uithardtijd en uithardtemperatuur één voor één getest, en de hechtsterkte is nog steeds instabiel.",
        ask: "Wat stel je voor?",
        model: "Kunnen we in plaats daarvan een factoriële proef op twee niveaus doen met de drie factoren: 8 runs, één keer herhaald, in willekeurige volgorde? Dan zie je elk hoofdeffect en elke interactie, bijvoorbeeld dat de temperatuur alleen helpt bij een langere uithardtijd. Voordat we beginnen: hoeveel varieert de hechtsterkte tussen herhalingen op dezelfde instelling? Anders kunnen we een effect niet van ruis onderscheiden.",
        rubric: [
          "Stelt een kleine factoriële proef voor met het juiste aantal runs",
          "Noemt randomiseren en herhalen van runs",
          "Vraagt naar de ruis tussen herhalingen voordat effecten beoordeeld worden",
        ],
      },
      sayIt: "Leg een productiemanager in 60 seconden met een 2×2-voorbeeld uit wat een interactie is.",
      terms: [
        {
          term: "Factor",
          def: "Een instelling die je in een proef varieert, zoals temperatuur of druk.",
        },
        {
          term: "Niveau",
          def: "Een waarde waarop je een factor test, zoals laag en hoog. Elders ook: een laag in de organisatie.",
        },
        {
          term: "Respons",
          def: "Wat je bij elke run meet, zoals uitval of sterkte.",
        },
        {
          term: "Hoofdeffect",
          def: "Gemiddelde respons op het hoge niveau van een factor min het gemiddelde op het lage niveau.",
        },
        {
          term: "Interactie",
          def: "Als het effect van de ene factor afhangt van het niveau van de andere.",
        },
        {
          term: "OFAT",
          def: "One factor at a time: instellingen één voor één veranderen, waardoor je interacties mist.",
        },
      ],
    },
    {
      id: "eng.improve.pdca",
      gist: "PDCA is verbeteren als experiment: plan een tegenmaatregel met een voorspelling, doe het klein, check tegen de voorspelling en standaardiseer of stuur bij.",
      title: "PDCA: verbeteren als experiment",
      pre: [
        {
          q: "Een team verandert een instelling en schrijft in zijn plan: “Verwacht resultaat: beter.” Wat ontbreekt er?",
          options: [
            "Een voorspelling die je kunt toetsen: hoeveel beter, wanneer",
            "De handtekening van de plantmanager onderaan het plan, voor akkoord",
            "Een budgetregel voor de kosten van de verandering",
            "Een tweede tegenmaatregel voor het geval de eerste faalt",
          ],
          answer: "Een voorspelling die je kunt toetsen: hoeveel beter, wanneer",
          why: "Zonder concrete voorspelling kun je het resultaat nergens mee vergelijken, dus leer je er niets van.",
        },
      ],
      parts: [
        {
          id: "cycle",
          title: "De cyclus en de voorspelling",
          teach: [
            "PDCA staat voor Plan, Do, Check, Act: plannen, doen, checken, bijsturen, de cyclus achter elke verbetering in Lean. Plan: begrijp het probleem en de oorzaak, kies een tegenmaatregel en voorspel het resultaat. Do: probeer het, klein. Check: vergelijk het resultaat met de voorspelling. Act: standaardiseer wat werkte, of stuur bij en ga nog een rondje.\n\nHet gaat terug op de cyclus van Walter Shewhart (1939). W. Edwards Deming leerde hem vanaf 1950 in Japan, en Japanse managers maakten er PDCA van.",
            "Deming gaf later de voorkeur aan PDSA: Plan, Do, Study, Act. “Check” klinkt als inspecteren; “study” betekent leren van het verschil tussen wat je verwachtte en wat er gebeurde.\n\nDaarom is de voorspelling het hart van de cyclus. Schrijf hem als hypothese, een toetsbaar “als... dan... omdat...”: “Als we de koelemulsie dagelijks meten, zakken roestplekken binnen twee weken onder 1%, omdat de concentratie dan niet meer onder 5% komt.” Veel praktijkmensen zeggen dat Plan de meeste tijd verdient van de vier.",
          ],
          why: [
            "Verbeteren dat nooit wordt geprobeerd en gecheckt, is een gok in een plan vermomd. De vier stappen maken van elke verandering een experiment met een resultaat dat je kunt vergelijken.",
            "Zonder voorspelling is elk resultaat achteraf uit te leggen. Een opgeschreven als-dan-omdat maakt het gat tussen verwachting en uitkomst zichtbaar, en dat gat leert je iets.",
          ],
          simpler: [
            "Denk aan het stemmen van de gitaar. Je bedenkt hoeveel je de stemschroef draait, draait ze beetje bij beetje, luistert naar het resultaat, vergelijkt met de toon die je wilde en houdt het of stelt bij.",
            "Denk aan het opschrijven van je voorspelde uitslag voordat de wedstrijd begint. Na afloop laat het verschil tussen je voorspelling en de uitslag zien wat je verkeerd inschatte. Zonder opgeschreven voorspelling zeg je dat je het wel wist.",
          ],
          model: { id: "eng.improve.pdca.cycle", after: 1 },
          ask: ["r1", "r3"],
        },
        {
          id: "trial",
          title: "Klein doen, eerlijk checken",
          teach: [
            "Doe het klein: één machine, één dienst, een paar dagen. Een proef (trial), een kleinschalige test van een verandering, is goedkoop terug te draaien en snel af te lezen.\n\nCheck eerlijk. Klopt het resultaat met de voorspelling, dan klopte je beeld van de oorzaak waarschijnlijk. Zo niet, dan zat er iets fout in je beeld, en dat is informatie, geen mislukking. Ken de normale variatie (normal variation) voordat je oordeelt: hoe ver het resultaat van dag tot dag schommelt zonder dat er iets verandert.",
          ],
          why: [
            "Een kleine proef beperkt de schade als het idee fout is en geeft snel antwoord, dus er passen meer cycli in dezelfde tijd. Eerlijk checken maakt van een verrassing de volgende hypothese.",
          ],
          simpler: [
            "Denk aan het testen van het water met je teen voordat je erin duikt. Je verliest weinig als het koud is, het antwoord komt meteen, en je kunt direct elders proberen.",
          ],
          ask: ["r2", "r0"],
        },
        {
          id: "act",
          title: "Act: de volgende stap",
          teach: [
            "Act is niet “actie ondernemen”. Het betekent: beslissen wat je doet met wat je leerde. Werkte het, standaardiseer het dan, zodat het de nieuwe werkwijze wordt, en deel het met vergelijkbare lijnen (bij Toyota heet het verspreiden van een standaard naar andere lijnen yokoten). Werkte het niet, ga dan terug naar Plan met wat je nu weet.\n\nDan begint de volgende cyclus. Verbeteren is vele rondjes van het wiel, niet één groot project.",
          ],
          why: [
            "Wat je leert maar niet in een nieuwe standaard vastlegt, vervaagt weer. Handelen op het resultaat, door te standaardiseren of terug te gaan naar Plan, laat de volgende ronde hoger beginnen.",
          ],
          simpler: [
            "Denk aan het olifantenpad dat wandelaars over het gras hebben uitgesleten. Gebruiken genoeg mensen het, dan legt het park er tegels op zodat het blijft. De tegels vormen de standaard, en de volgende verbetering begint vanaf het betegelde pad.",
          ],
          ask: ["r4"],
        },
        {
          id: "practice",
          title: "Praktijk: Plan, Do, Do, Do",
          teach: [
            "Wat je in de praktijk ziet: Plan, Do, Do, Do. Er wordt iets veranderd, de volgende brand komt, en niemand checkt. Of er wordt wel gecheckt, maar tegen geen enkele voorspelling, dus elk resultaat lijkt een succes.\n\nDeskundigen verschillen over de grootte van de cyclus: een grote A3-cyclus over maanden, of veel kleine experimenten per week, zoals in Toyota Kata (Mike Rother, 2009), een routine van kleine experimenten. De meeste fabrieken hebben allebei nodig. Scherpe vraag: “Wat verwachtte je, en wat gebeurde er echt?”",
          ],
          example: {
            kind: "worked",
            text: "Een CNC-verspaningsbedrijf ziet roestplekken op 3% van de stalen delen. De koelemulsie (coolant), het olie-watermengsel dat het verspanen koelt, wordt op het oog bijgevuld.\n\nPlan: de operators meten een week en vinden dat de concentratie van 7% zakt naar onder 5% op vrijdag; onder 5% beschermt hij niet meer tegen roest. Tegenmaatregel: een dagelijkse meting met een refractometer, een klein instrument dat de concentratie afleest, en een bijvultabel. Voorspelling: roestplekken onder 1% binnen twee weken.\n\nDo: op één machine, twee weken.\n\nCheck: de concentratie blijft tussen 6% en 8%; roestplekken 0,8%. De voorspelling klopte.\n\nAct: de meting gaat in de dagelijkse opstartlijst van alle zes machines, en het team schrijft op wat het leerde voor de andere hal.",
          },
          why: [
            "Een verandering die niemand checkt, leert niets, en een check tegen geen voorspelling laat elk resultaat op succes lijken. Beide laten het team niet wijzer achter.",
          ],
          simpler: [
            "Denk aan de thermostaat die wordt verzet zonder dat iemand de kamertemperatuur afleest. De knop is gedraaid en het huis voelt anders, maar niemand weet of de nieuwe stand het verschil maakte.",
          ],
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “We hebben het geprobeerd en het leek beter. Wat verwachtte je, en hoeveel beter?”",
      recall: [
        {
          q: "Een team kan in twee weken één grote proef doen, of een paar kleine proeven van een dag. Wat is het belangrijkste voordeel van de kleine proeven?",
          hint: 'Vergelijk wat je in beide gevallen na twee weken hebt geleerd, vooral als je eerste idee niet klopt.',
          options: [
            "Je hoeft bij een kleine proef geen verwachting op te schrijven",
            "Je leert vaker iets, en een misser draai je makkelijk terug",
            "Je krijgt een preciezer antwoord dan met een grote proef",
            "Je hoeft achteraf niet te kijken of het werkte",
          ],
          answer: "Je leert vaker iets, en een misser draai je makkelijk terug",
          why: "Klopt je eerste idee niet, dan weet je dat na een dag in plaats van na twee weken. In dezelfde tijd kun je dus nog een paar keer iets beters proberen. Ook bij een kleine proef schrijf je vooraf op wat je verwacht en kijk je of dat uitkwam.",
        },
        {
          q: "Een team wil een machine heter zetten om minder uitval te krijgen, en doet eerst een proef. Wat moet het vooraf opschrijven om er iets van te leren?",
          options: [
            "Wie er na afloop van de proef bedankt wordt",
            "De definitieve werkinstructie voor de lijn",
            "De datum van de volgende controle door de auditor",
            "Welk resultaat het verwacht, met een getal",
          ],
          answer: "Welk resultaat het verwacht, met een getal",
          why: "Zonder verwachting lijkt elke uitkomst goed genoeg. Schrijf je “van 6% naar 3%” en wordt het 5%, dan weet je dat er nog iets anders speelt. Een definitieve instructie komt pas als het blijkt te werken.",
        },
        {
          q: "Het resultaat van een proef klopt niet met de voorspelling. Wat zegt dat?",
          options: [
            "De proef is mislukt en moet niet herhaald worden",
            "Je beeld van de oorzaak was onvolledig",
            "De meting moet fout zijn, dus doe hem opnieuw",
            "De voorspelling was te ambitieus voor dit team",
          ],
          answer: "Je beeld van de oorzaak was onvolledig",
          why: "Een verrassing laat zien waar je begrip niet klopte. Daar bouwt de volgende cyclus op. Een voorspelling die altijd uitkomt voelt fijn, maar je leert er weinig van.",
        },
        {
          q: "Een team verbetert in vier stappen: plannen, doen, checken, bijsturen. De kwaliteitsdenker Deming noemde de derde stap liever “bestuderen”. Waarom?",
          hint: 'Vergelijk de twee woorden. Wat vraag je je af als je iets bestudeert?',
          options: [
            "Zo heet die stap in de fabrieken van Toyota",
            "Dan komt er een extra stap bij om te trainen",
            "Het gaat om iets leren, niet om iets afvinken",
            "Het woord “check” was in Amerika beschermd",
          ],
          answer: "Het gaat om iets leren, niet om iets afvinken",
          why: "Bij een check vraag je: gelukt of niet? Bij bestuderen vraag je ook waarom het anders liep dan je had verwacht, en daar haal je de volgende verbetering uit. PDCA wordt bij hem daarom PDSA, met de S van study.",
        },
        {
          q: "Een team verwachtte dat een nieuwe instelling de uitval zou halveren. Na een proef is die amper gedaald. Wat zijn goede volgende stappen? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "De instelling toch invoeren, want het was veel werk",
            "Opnieuw een plan maken met wat je nu weet",
            "De proef mislukt noemen en het probleem laten rusten",
            "De instelling aanpassen en het nog eens proberen",
            "Nagaan wat er niet klopte aan je idee over de oorzaak",
          ],
          answers: [
            "Opnieuw een plan maken met wat je nu weet",
            "De instelling aanpassen en het nog eens proberen",
            "Nagaan wat er niet klopte aan je idee over de oorzaak",
          ],
          why: "Een proef die anders uitpakt, leert je iets: de oorzaak zit net anders dan je dacht. Met die kennis maak je een beter plan en probeer je het nog eens. Voer je het toch in, dan zit je vast aan iets wat niet werkt. In de PDCA-cyclus is dit Act, bijsturen.",
        },
        {
          q: "PDCA staat voor plannen, doen, checken en bijsturen. Drie teams proberen zo een verbetering uit en maken elk een andere fout. Welke fout hoort bij wat ze doen?",
          kind: "match",
          pairs: [
            [
              "De ene verandering na de andere gaat erin en niemand kijkt naar het resultaat",
              "Check overslaan",
            ],
            [
              "Het plan zegt alleen “verwacht beter”, dus elk resultaat lijkt een succes",
              "Een voorspelling die altijd uitkomt",
            ],
            [
              "De proef draait een maand op alle lijnen",
              "Niet klein genoeg om af te lezen of terug te draaien",
            ],
          ],
          why: "Kijk je niet naar het resultaat, dan weet je niet wat hielp. “Beter” kun je niet nakijken: noem een getal. En een proef op alle lijnen is duur als het idee tegenvalt; één lijn en een paar dagen is vaak genoeg.",
        },
      ],
      situation: {
        scene: "Je bent bij een fabriek van hydraulische slangen. Een procesengineer vertelt trots: “We hebben vorige maand het krimpgereedschap vervangen, het gereedschap dat de metalen huls op de slang knijpt, en de lekkages gingen omlaag.” Er was vooraf geen plan opgeschreven; de lekdata staat in een grafiek, en die maand zijn er nog twee andere dingen veranderd.",
        ask: "Wat vraag je?",
        model: "Mooi resultaat. Wat verwachtte je dat het nieuwe gereedschap zou doen, en hoeveel? Wat veranderde er nog meer in die maand, en kunnen we de lekdata per week zien, voor en na, in één grafiek? Is de daling echt en kunnen we hem aan het gereedschap koppelen, dan leggen we het vast als nieuwe standaard en kijken we naar de andere krimpmachines. Zullen we de volgende keer de voorspelling vóór de proef opschrijven?",
        rubric: [
          "Vraagt wat er vóór de verandering voorspeld was",
          "Brengt de andere veranderingen ter sprake en vraagt data van voor en na",
          "Sluit af met standaardiseren en met de volgende keer voorspellen",
        ],
      },
      sayIt: "Leg een teamleider in 60 seconden uit wat PDCA is en waarom de voorspelling het belangrijkst is.",
      terms: [
        {
          term: "PDCA",
          def: "Plan, Do, Check, Act: de cyclus van een verandering plannen met een voorspelling, proberen, vergelijken en beslissen.",
        },
        {
          term: "PDSA",
          def: "Plan, Do, Study, Act: Demings naam voor de cyclus, die het leren van het resultaat benadrukt.",
        },
        {
          term: "Hypothese",
          def: "Een toetsbare uitspraak “als... dan... omdat...” over wat een verandering doet.",
        },
        {
          term: "Proef",
          def: "Een kleinschalige test van een verandering, op één machine of dienst, die goedkoop terug te draaien is.",
        },
      ],
    },
    {
      id: "eng.improve.a3",
      gist: "Een A3 vertelt het probleemoplosverhaal op één vel: links het probleem begrijpen, rechts tegenmaatregelen, plan en opvolging; elk vak volgt uit het vorige.",
      title: "Het A3-rapport",
      pre: [
        {
          q: "Een team werkt een probleem uit op één blad. Rechts staat een plan met namen en data. Links, bij “hoe gaat het nu?”, staat: “De prestaties zijn slecht.” Wat is het grootste bezwaar?",
          options: [
            "Het team is te negatief, en dat motiveert niet",
            "Het plan is te groot voor één blad met een probleem",
            "Bij de situatie links staat niet wie hem opschreef",
            "Niemand kan zien of het plan bij het probleem past",
          ],
          answer: "Niemand kan zien of het plan bij het probleem past",
          why: "Wat is er slecht, hoeveel en waar? Zolang dat er niet staat, rust het plan op een mening. Misschien werkt het team hard aan iets wat het probleem niet raakt. De toon of een naam erbij verandert dat niet. Op zo’n blad, een A3, volgt elk vak uit het vorige.",
        },
      ],
      parts: [
        {
          id: "sheet",
          title: "Het blad en de linkerkant",
          teach: [
            "Een A3-rapport is Toyota’s manier om een probleemoplosverhaal te vertellen op één vel A3-papier (297 bij 420 mm). John Shook beschrijft het in Managing to Learn (Lean Enterprise Institute, 2008).\n\nDe linkerkant bevat achtergrond, huidige situatie, doel en analyse: het probleem begrijpen, de kern van Plan in PDCA. De rechterkant bevat tegenmaatregelen en het plan (de rest van Plan), en de opvolging, waar Check en Act gebeuren. Er is geen officiële indeling; de logica telt, niet het sjabloon.",
            "De linkerkant. Achtergrond: waarom dit probleem ertoe doet voor het bedrijf. Huidige situatie: hoe het proces nu werkt, als schets of grafiek van de vloer, met cijfers en het punt van ontstaan, waar het probleem voor het eerst optreedt. Het doel, als streefwaarde (target): wat, hoeveel, wanneer, geschreven als resultaat, niet als actie.\n\nAnalyse: de grondoorzaak, getoond met het eenvoudigste gereedschap dat oorzaak en gevolg duidelijk maakt, vaak een 5 keer waarom of een visgraat.",
          ],
          why: [
            "Het hele verhaal op het blad zetten dwingt de schrijver te zien hoe de delen samenhangen. Begrip links en actie rechts volgt de cyclus Plan-Do-Check-Act.",
            "Elk vak links beantwoordt de vraag die het volgende vak nodig heeft: waarom het ertoe doet, hoe het nu is, wat je wilt en wat het gat veroorzaakt. Zonder die vakken rust de tegenmaatregel op een mening.",
          ],
          simpler: [
            "Denk aan de instapkaart voor het vliegtuig. Links staat waar je vertrekt en hoe laat, rechts waar je naartoe gaat en welke stoel je krijgt. Alles wat je nodig hebt staat op die kaart.",
            "Denk aan het plan voor de bergwandeling: waarom je gaat, waar je nu staat, welke top je voor zonsondergang wilt halen en wat de weg blokkeert. Pas dan kies je de route.",
          ],
          model: { id: "eng.improve.a3.sheet", after: 1 },
          ask: ["r1", "r4"],
        },
        {
          id: "right",
          title: "De rechterkant en de volgorde",
          teach: [
            "De rechterkant. Tegenmaatregelen: elk gekoppeld aan een grondoorzaak links. Plan: wie doet wat, wanneer. Opvolging (follow-up): hoe je het resultaat tegen de voorspelling checkt, en wat er daarna komt, zoals standaardiseren en delen.\n\nLees een A3 van linksboven naar rechtsonder: elk vak moet volgen uit het vorige. Lost een tegenmaatregel iets op wat de analyse nooit vond, dan breekt het verhaal.",
          ],
          why: [
            "Elke tegenmaatregel aan een grondoorzaak koppelen laat zien of die aanpakt wat gevonden is. Van linksboven naar rechtsonder lezen legt elke stap bloot die niet uit de vorige volgt.",
          ],
          simpler: [
            "Denk aan de brug die vanaf de oevers van de rivier wordt gebouwd. De bouwdelen moeten elkaar in het midden raken. Wijst het bouwdeel van de rechteroever naar andere plek dan het bouwdeel van de linkeroever, dan sluit de brug niet aan.",
          ],
          ask: ["r0"],
        },
        {
          id: "owner",
          title: "De eigenaar en nemawashi",
          teach: [
            "Eén pagina dwingt tot kiezen: een grafiek in plaats van een alinea, de drie feiten die ertoe doen in plaats van alle twintig. Elk vak moet in seconden leesbaar zijn.\n\nDe A3-eigenaar, de ene persoon die verantwoordelijk is voor het probleem, schrijft de A3, vaak in potlood, omdat die verandert naarmate de eigenaar leert. De eigenaar bespreekt de A3 met iedereen die het raakt voordat er besloten wordt: nemawashi, Japans voor de grond voorbereiden.",
          ],
          why: [
            "Een pagina laat geen ruimte voor opvulling, dus de schrijver moet kiezen welke feiten ertoe doen. Het vooraf doorspreken betekent dat de betrokkenen eraan meegebouwd hebben en erachter staan.",
          ],
          simpler: [
            "Denk aan de tuinman die ruim op tijd rond de jonge boom graaft en de wortels insteekt voor de verhuizing. Zo voorbereid slaat de boom aan in de nieuwe grond. Besluiten die samen met de betrokkenen voorbereid werden, slaan op dezelfde manier aan.",
          ],
          ask: ["r2", "r3"],
        },
        {
          id: "practice",
          title: "In de praktijk: de A3 achteraf",
          teach: [
            "Wat je in de praktijk ziet: een A3 die na het werk geschreven wordt, als rapport voor aan de muur. Of een softwaresjabloon met twaalf vakken, ingevuld om het formulier af te hebben.\n\nDeskundigen verschillen over sjablonen: ze helpen beginners, maar verleiden mensen om vakken te vullen in plaats van na te denken. Shooks punt is dat de A3 een manier van denken en praten is, geen formulier. Scherpe vraag: “Welke grondoorzaak pakt deze tegenmaatregel aan?”",
          ],
          example: {
            kind: "worked",
            text: "Een plaatbewerkingsbedrijf. Perslijn 3 valt stil op aanvoerfouten (misfeeds): de staalstrip schuift niet goed de stempel in. De teamleider schrijft haar eerste A3.\n\nAchtergrond: pers 3 is de bottleneck voor de grootste klant. Huidige situatie: 14 aanvoerstops per dienst, 9 minuten elk, dus 126 minuten per dienst; allemaal op coils (rollen staalstrip) van één leverancier, het ergst aan het eind van elke coil. Doel: minder dan 4 stops per dienst vóór 30 juni.\n\nHaar analyse van de aanvoerfouten op pers 3, 5 keer waarom: de strip slipt in de aanvoer, omdat de oliefilm wisselt; de olie wisselt omdat het eind van de coil droger is; de aanvoerrollen waren ingesteld op geoliede strip.\n\nTegenmaatregel: een rolaandrukking voor droge strip, plus een controle van de oliefilm bij coilwissel. Plan: onderhoud vóór 10 juni. Opvolging: twee weken stops tellen; voorspeld minder dan 4 per dienst.",
            split: "Haar analyse van de aanvoerfouten op pers 3, 5 keer waarom:",
          },
          why: [
            "Een A3 die na het werk wordt geschreven, legt een verhaal vast dat al besloten is, dus niemand denkt tijdens het schrijven. Een sjabloon nodigt uit tot vakken invullen, terwijl het denken de bedoeling is.",
          ],
          simpler: [
            "Denk aan het reisdagboek. Aantekeningen tijdens de reis laten zien waarover je twijfelde en wat je onderweg besloot. Het dagboek dat je thuis achteraf schrijft, is netjes, maar het denkwerk achter de keuzes is weg.",
          ],
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Je tegenmaatregel is prima, maar ik kan de oorzaak ervan links niet vinden.”",
      recall: [
        {
          q: "Een team schreef op één blad wat het gaat veranderen en wat dat moet opleveren. Het laatste vak heet “opvolging”. Wat hoort daarin?",
          options: [
            "Welke maatregelen het team eerder op de lijn probeerde",
            "Hoe je nagaat of het lukt, en wat je daarna doet",
            "Wie het blad heeft gelezen en goedgekeurd",
            "Wat het zoeken naar de oorzaak tot nu toe heeft gekost",
          ],
          answer: "Hoe je nagaat of het lukt, en wat je daarna doet",
          why: "Zonder dit vak kijkt niemand of het resultaat klopt met de verwachting. Lukte het, dan leg je de nieuwe werkwijze vast en deel je haar met andere teams. Lukte het niet, dan zoek je verder. Zo’n blad heet een A3.",
        },
        {
          q: "Verbeteren gaat in vier stappen: plannen, doen, nagaan, bijsturen. Op een blad staat links waarom het probleem ertoe doet, hoe het nu gaat, wat je wilt en wat de oorzaak is. Bij welke stap hoort dat?",
          options: [
            "Plannen: eerst begrijpen, dan pas iets veranderen",
            "Doen: de verandering uitproberen op de vloer",
            "Nagaan: kijken of de verandering hielp",
            "Bijsturen: de nieuwe werkwijze vastleggen",
          ],
          answer: "Plannen: eerst begrijpen, dan pas iets veranderen",
          why: "Links begrijp je het probleem; op de vloer is er nog niets veranderd. Rechts komt wat je gaat doen en hoe je nagaat of het hielp. De vier stappen heten PDCA: Plan, Do, Check, Act. Het blad heet een A3.",
        },
        {
          q: "Een teamleider heeft een probleem op haar lijn. Er komt één blad met de feiten, de oorzaak en het plan. Wie laat je dat schrijven?",
          options: [
            "Een consultant, want die doet het snel en goed",
            "De kwaliteitsafdeling, want dan zijn de bladen gelijk",
            "De fabrieksleiding, zodra de oorzaak gevonden is",
            "Haarzelf, met hulp van wie ermee te maken heeft",
          ],
          answer: "Haarzelf, met hulp van wie ermee te maken heeft",
          why: "Door het zelf op te schrijven, merkt ze waar haar redenering nog een gat heeft, en het blijft haar plan. Een consultant is misschien sneller klaar, maar dan leert zij er weinig van. Die kan beter vragen stellen. Zo’n blad heet een A3.",
        },
        {
          q: "Een plan raakt drie afdelingen. Vóór de vergadering loop je bij elke afdeling langs, hoor je hun bezwaren en pas je het plan aan. Wat win je daarmee?",
          hint: 'Wanneer hoor je de bezwaren nu, en wanneer had je ze anders gehoord?',
          options: [
            "De afdelingen zijn het daarna met het hele plan eens",
            "Het plan is dan zo goed dat een proef niet meer nodig is",
            "Het besluit valt sneller, want niemand wordt nog verrast",
            "De vergadering kan vervallen, want iedereen kent het plan",
          ],
          answer: "Het besluit valt sneller, want niemand wordt nog verrast",
          why: "Bezwaren komen zo op tafel als je het plan nog kunt veranderen. Het met alles eens zijn hoeven ze niet, en het besluit valt nog steeds in de vergadering. Maar daar hoor je geen nieuwe bezwaren meer. De Japanse naam is nemawashi: de grond rond de wortels van een boom losmaken voor je hem verplant.",
        },
        {
          q: "Te veel delen uit een fabriek zijn fout. Een team werkt dat uit op één blad. Welke zin hoort in welk vak?",
          kind: "match",
          pairs: [
            ["Achtergrond", "“Klanten klagen en dreigen weg te gaan.”"],
            ["Huidige situatie", "“Nu is 6% van de delen fout, vooral op lijn 2.”"],
            ["Doel", "“In juni is hooguit 3% van de delen fout.”"],
            ["Analyse", "“De delen verschuiven doordat een klem is versleten.”"],
          ],
          why: "Je leest van boven naar beneden: waarom dit ertoe doet, hoe het er nu voor staat, waar je heen wilt en waardoor je er nog niet bent. Het doel is een resultaat met een datum, geen actie. Zo’n blad heet een A3; deze vakken staan links.",
        },
        {
          q: "Een blad met feiten, oorzaak en plan moet een team helpen nadenken over een probleem. Waaraan merk je dat het een verplicht formulier is geworden? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Je ziet hoe het ene vak uit het andere volgt",
            "Het is pas geschreven toen het werk al klaar was",
            "De schrijver sprak eerst met wie ermee te maken heeft",
            "Twaalf vakken zijn gevuld omdat het sjabloon erom vraagt",
            "Het plan pakt iets aan wat niet bij de oorzaken staat",
          ],
          answers: [
            "Het is pas geschreven toen het werk al klaar was",
            "Twaalf vakken zijn gevuld omdat het sjabloon erom vraagt",
            "Het plan pakt iets aan wat niet bij de oorzaken staat",
          ],
          why: "Het blad is bedoeld om onderweg te denken. Schrijf je het achteraf, of vul je een vak omdat het er staat, dan verandert het je keuzes niet meer. En past het plan niet bij de oorzaak, dan heeft niemand doorgedacht. Zo’n blad heet een A3.",
        },
      ],
      situation: {
        scene: "Je bent bij een fabriek van elektromotoren. Een procesengineer laat je hun A3 over wikkelfouten zien. De huidige situatie is een alinea tekst, in het analysevak staat “zie visgraat (bijlage)”, en er zijn zeven tegenmaatregelen, geen enkele gekoppeld aan een oorzaak.",
        ask: "Welke feedback geef je?",
        model: "Goed dat het op één pagina staat. Kun je de huidige situatie als grafiek of schets van de vloer laten zien, met cijfers: hoeveel fouten, waar, sinds wanneer? Welke kandidaat op de visgraat bevestigden de feiten? Zet die grondoorzaak in het analysevak. Koppel daarna elke tegenmaatregel eraan; die geen bevestigde oorzaak aanpakken, kunnen wachten. Welke zou je als eerste proberen, en wat verwacht je?",
        rubric: [
          "Vraagt om feiten en een beeld in de huidige situatie",
          "Vraagt welke oorzaak de analyse echt bevestigde",
          "Vraagt elke tegenmaatregel aan een oorzaak te koppelen, met een voorspelling",
        ],
      },
      sayIt: "Leg een teamleider in 60 seconden uit hoe een A3 een verhaal vertelt van links naar rechts.",
      terms: [
        {
          term: "A3-rapport",
          def: "Een probleemoplosverhaal op één A3-vel: achtergrond, huidige situatie, doel en analyse links; tegenmaatregelen, plan en opvolging rechts.",
        },
        {
          term: "Huidige situatie",
          def: "Hoe het proces nu werkt, getoond met feiten en cijfers van de vloer.",
        },
        {
          term: "Streefwaarde",
          def: "Het resultaat dat je wilt halen: wat, hoeveel en wanneer, geschreven als resultaat en niet als actie.",
        },
        {
          term: "A3-eigenaar",
          def: "De ene persoon die verantwoordelijk is voor het probleem en de A3 schrijft en bijwerkt.",
        },
        {
          term: "Nemawashi",
          def: "Een voorstel doorpraten met iedereen die het raakt voordat er besloten wordt.",
        },
      ],
    },
    {
      id: "eng.improve.8d",
      gist: "In een 8D koopt indammen tijd; de grondoorzaak heeft een ontstaans- en een ontsnappingsoorzaak, en de maatregel moet blijvend zijn.",
      title: "8D: indammen, oorzaak vinden, blijvend oplossen",
      pre: [
        {
          q: "Een klant vindt gescheurde beugels. De leverancier sorteert alle voorraad 100% (controleert elk stuk) en levert alleen nog goede delen. Is het probleem opgelost?",
          options: [
            "Ja, de klant krijgt nu goede delen, dus het werk is klaar",
            "Ja, zolang het sorteren gedocumenteerd en afgetekend is",
            "Nee, de klant is beschermd maar de oorzaak blijft",
            "Nee, want sorteren is niet toegestaan volgens de automotive-regels",
          ],
          answer: "Nee, de klant is beschermd maar de oorzaak blijft",
          why: "Sorteren is indammen: het houdt foute delen weg bij de klant, maar het proces blijft ze maken.",
        },
      ],
      parts: [
        {
          id: "steps",
          title: "De acht disciplines en indammen",
          teach: [
            "De 8D, van acht disciplines, is hét probleemoplossingsrapport in automotive (autofabrikanten en hun toeleveranciers) en een groot deel van de industrie. Ford maakte het eind jaren tachtig tot standaard.\n\nD1 team samenstellen. D2 het probleem in cijfers beschrijven. D3 indammen. D4 de grondoorzaak vinden. D5 de blijvende maatregel kiezen en bewijzen. D6 invoeren en valideren. D7 herhaling voorkomen. D8 afsluiten en het team bedanken.\n\nVeel versies hebben ook een D0: is een 8D nodig, en welke noodmaatregel nemen we.",
            "Indammen (D3) beschermt de klant terwijl je zoekt. Zet voorraad in quarantaine (blokkeer hem, zodat niemand hem gebruikt of verstuurt) bij jou, onderweg en bij de klant, sorteer, en markeer de eerste schone levering. Klanten verwachten dat vaak binnen 24 uur (een gangbare eis, geen wet).\n\nHet is duur en lek: mensen die op het oog sorteren missen een deel van de fouten, als vuistregel vaak 10–20%. Indammen koopt tijd. Het is nooit de oplossing, en een team dat na D3 stopt, ziet het probleem terug.",
          ],
          why: [
            "Een vaste volgorde houdt een team ervan af naar een oplossing te springen voordat het probleem beschreven en de oorzaak bewezen is. Elke stap laat een resultaat achter dat de klant kan controleren.",
            "Zolang de oorzaak onbekend is, blijven foute delen doorstromen. Indammen beschermt de klant intussen, maar omdat mensen defecten missen en de oorzaak blijft, koop je er alleen tijd mee.",
          ],
          simpler: [
            "Denk aan de spoedeisende hulp. De patiënt wordt stabiel gemaakt, het probleem wordt beschreven, de oorzaak wordt vastgesteld, de behandeling gekozen, en pas daarna gaat de patiënt naar huis. Stappen overslaan brengt de patiënt in gevaar.",
            "Denk aan de strandwacht. De zwemmer wordt meteen uit het water gehaald, en dat beschermt. Het verklaart niet waarom die zwemmer in de problemen kwam, en zonder dat gebeurt hetzelfde bij de volgende zwemmer.",
          ],
          model: { id: "eng.improve.8d.steps", after: 1 },
          ask: ["r4", "r3", "r0"],
        },
        {
          id: "rootcause",
          title: "Twee poten van de grondoorzaak",
          teach: [
            "Een echte grondoorzaak (D4), de oorzaak die het probleem stopt als je hem weghaalt, heeft twee poten. De ontstaansoorzaak: waarom maakte het proces een fout deel? De ontsnappingsoorzaak: waarom liet jouw controle het door? Allebei met bewijs, niet met een mening.\n\n“Operatorfout” is geen grondoorzaak; het verschuift de vraag alleen naar waarom het proces die fout toeliet, en waarom niemand hem ving.\n\nDe A3 vertelt hetzelfde verhaal voor problemen binnen de fabriek.",
          ],
          why: [
            "Er moeten twee dingen misgaan voordat een defect de klant bereikt: het proces maakt het en de controles missen het. Alleen het ene herstellen laat het andere open, dus beide hebben bewijs nodig.",
          ],
          simpler: [
            "Denk aan de inbraak. Hoe kwam de inbreker door het raam, en waarom zweeg het alarm? Het raam repareren en het alarm negeren laat de volgende inbraak onopgemerkt.",
          ],
          ask: ["r1", "r2"],
        },
        {
          id: "permanent",
          title: "De blijvende maatregel en D7",
          teach: [
            "De blijvende maatregel (D5–D6) haalt de oorzaak weg of blokkeert hem. In D7 pas je de FMEA aan (de tabel van wat er mis kan gaan en hoe je dat voorkomt), het control plan (welke controles waar en hoe vaak) en de werkinstructies, en kijk je naar vergelijkbare processen.\n\nDe vraag die een zwakke 8D blootlegt: “Als we verder niks doen, wat houdt dit morgen tegen?” Is het antwoord “mensen letten beter op”, dan is de 8D niet af.",
          ],
          why: [
            "Een oorzaak die op één plek is weggehaald maar in de documenten blijft, komt terug bij de volgende ploegwissel of nieuwe machine. De FMEA en het control plan aanpassen laat de fix blijven.",
          ],
          simpler: [
            "Denk aan de fietsband die steeds zacht wordt. De lek plakken helpt voor even. Pas als je de doorn vindt die nog in de band steekt, die eruit haalt en opschrijft waar die vandaan kwam, blijft de band heel.",
          ],
          ask: ["r5"],
        },
        {
          id: "practice",
          title: "In de praktijk: snel of waar",
          teach: [
            "Wat je in de praktijk ziet: een D3 binnen een dag, dan weken stilte, en een D4 met “operatorfout” of “training”. Klanten stellen vaak een deadline voor D4 en D5, bijvoorbeeld tien werkdagen; een snel rapport wordt makkelijker geaccepteerd dan een kloppend rapport.\n\nDeskundigen discussiëren over wie de 8D schrijft: de kwaliteitsafdeling alleen schrijft snel en leert weinig; een team met de operator en de insteller (die de machine klaarzet) doet er langer over maar vindt de oorzaak.",
          ],
          example: {
            kind: "faded",
            text: "Een tier-2-leverancier (een leverancier van een toeleverancier van de autofabrikant) levert kunststof behuizingen met short shots (delen waarbij het plastic de matrijs niet helemaal heeft gevuld) aan een klant in de autotoeleveringsindustrie.\n\nD3: 100% visueel sorteren van 9.000 stuks, 140 afgekeurd. In het concept-8D staat bij D4 “operator heeft de delen niet gecontroleerd”. Bij D5: “operator opnieuw getraind, extra visuele controle toegevoegd”. De kwaliteitsmanager wil hem vandaag naar de klant sturen.",
            ask: "Wat zou jij nu doen?",
            reveal: "Eerst terugsturen voor hij de deur uitgaat. “Operator heeft niet gecontroleerd” is de ontsnappingskant, en maar de helft daarvan: waarom was een visuele check de enige barrière?\n\nDe ontstaansoorzaak ontbreekt: waarom maakte de matrijs short shots? Vraag data op per caviteit (elke vormholte in de matrijs) en in de tijd: doseerslag (ingespoten kunststof per cyclus), inspuitdruk, smelttemperatuur, drogen van het granulaat (de korrels) en dichte ontluchtingen (vents, kleine luchtuitgangen).\n\nDe blijvende maatregel moet short shots voorkomen (bijvoorbeeld een procesvenster: vaste grenzen met alarmen) en automatisch detecteren (druksensor in de matrijs of gewichtscontrole), niet op beter kijken leunen. Pas daarna de PFMEA (FMEA van de processtappen) en het control plan aan, en check de andere matrijzen met hetzelfde materiaal.",
          },
          why: [
            "Een snel maar oppervlakkig rapport wordt geaccepteerd, dus het team voelt geen drang dieper te graven. De mensen het dichtst bij het proces, zoals de operator en de insteller, weten waar de oorzaak zich kan verschuilen.",
          ],
          simpler: [
            "Denk aan het onderzoek naar de rommel op school. De directeur schrijft het rapport snel en netjes vanaf kantoor, maar de schoonmakers en leerlingen die erbij waren, weten waar het misging.",
          ],
          ask: ["r6"],
        },
      ],
      said: "Wat engineers zeggen: “D3 staat, de klant is schoon. Maar we hebben nog geen D4, we hebben alleen een theorie.”",
      recall: [
        {
          q: "Een klant kreeg foute delen. De leverancier laat iemand nu een hele partij met het oog bekijken en de foute delen eruit halen. Hoeveel foute delen glippen er waarschijnlijk toch door?",
          options: [
            "Een klein deel, vaak zo’n 10 tot 20%",
            "Geen, want de hele partij is bekeken",
            "De meeste, want fouten zie je niet met het oog",
            "De helft, want of je een fout deel ziet, is een gok",
          ],
          answer: "Een klein deel, vaak zo’n 10 tot 20%",
          why: "Wie lang naar dezelfde delen kijkt, wordt moe en ziet er een paar over het hoofd. Vaak is dat 10 tot 20% van de foute delen, als vuistregel. Daarom is sorteren een tijdelijke bescherming voor de klant: de oorzaak moet nog steeds weg.",
        },
        {
          q: "Een fout deel kwam bij de klant terecht. Een team zoekt de grondoorzaak. Wanneer is het daar echt mee klaar?",
          options: [
            "Als het team het eens is over de waarschijnlijkste oorzaak",
            "Als de operator voor de nieuwe training heeft getekend",
            "Als bewezen is waardoor het misging én doorglipte",
            "Als de klant er geen klachten meer over stuurt",
          ],
          answer: "Als bewezen is waardoor het misging én doorglipte",
          why: "Er ging twee keer iets mis: het deel werd fout gemaakt, en de controle liet het door. Los je er maar één op, dan kan het weer gebeuren. En bewijs weegt zwaarder dan het met elkaar eens zijn. In een 8D, een klachtaanpak in acht stappen, is dit stap D4.",
        },
        {
          q: "In een 8D-rapport laat een team zien hoe het een klacht van een klant oplost. In een concept staat “operatorfout” als grondoorzaak. Wat is de sterkste vervolgvraag?",
          options: [
            "Welke operator was het, en hoe lang werkt die hier al?",
            "Is de operator opnieuw getraind en is de instructie getekend?",
            "Heeft de operator eerder een waarschuwing gekregen voor dezelfde fout?",
            "Waarom liet het proces dit toe, en waarom werd het niet gevangen?",
          ],
          answer: "Waarom liet het proces dit toe, en waarom werd het niet gevangen?",
          why: "Iedereen maakt weleens een fout. Train of vervang je de operator, dan kan de volgende dezelfde fout maken. Zoek dus wat in het proces de fout mogelijk maakte, en waarom geen enkele controle hem vond. Daar kun je iets aan veranderen.",
        },
        {
          q: "Een klant kreeg foute onderdelen. Sindsdien bekijken jullie elk onderdeel met de hand en halen jullie de foute eruit. De klant wil dat jullie dat blijven doen. Waarom is het probleem daarmee niet opgelost?",
          options: [
            "De klant moet de onderdelen dan zelf ook nog nakijken",
            "Je mist er altijd een paar, en de oorzaak blijft bestaan",
            "Het is pas opgelost als de klant weer tevreden is",
            "Er moet eerst een rapport zijn dat de klant goedkeurt",
          ],
          answer: "Je mist er altijd een paar, en de oorzaak blijft bestaan",
          why: "Jullie halen foute onderdelen eruit, maar het proces blijft ze maken. En wie met het oog controleert, ziet nooit alles. Dus glipt er af en toe een door naar de klant, hoe tevreden hij nu ook is. Controleren is een goede eerste stap, tot de oorzaak weg is.",
        },
        {
          q: "Een klant meldt dat er deksels scheef op jullie potten zitten. Jullie pakken dat aan met een 8D, een vaste reeks stappen. Zet wat er gebeurt in de goede volgorde.",
          kind: "order",
          items: [
            "Vaststellen dat het om 60 potten gaat, allemaal van lijn 2",
            "Alle potten van lijn 2 blokkeren, ook bij de klant",
            "Ontdekken dat een versleten grijper het deksel scheef zet",
            "Een nieuw type grijper kiezen en bewijzen dat het werkt",
            "Dat type ook op de andere lijnen laten zetten",
          ],
          why: "Eerst wil je weten hoe groot het is en om welke potten het gaat. Dan bescherm je de klant, want de oorzaak zoeken kost tijd. Een andere grijper kies je pas als je weet dat de oude het deed. De andere lijnen volgen als de oplossing bewezen is.",
        },
        {
          q: "Een klant kreeg foute delen. De oorzaak in het proces is gevonden en weggehaald. Hoe zorg je dat zoiets niet nog eens gebeurt? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "De operator die de fout maakte opnieuw trainen",
            "De risicolijst van het proces aanpassen",
            "Het controleplan aanpassen",
            "De delen voortaan extra op het oog sorteren",
            "De werkinstructies aanpassen",
            "Kijken of vergelijkbare processen hetzelfde risico hebben",
          ],
          answers: [
            "De risicolijst van het proces aanpassen",
            "Het controleplan aanpassen",
            "De werkinstructies aanpassen",
            "Kijken of vergelijkbare processen hetzelfde risico hebben",
          ],
          why: "Je legt vast wat je leerde, zodat het ook geldt voor wie hier later werkt, en je kijkt waar het nog meer kan misgaan. Sorteren vangt fouten op, maar voorkomt ze niet. De operator trainen helpt weinig als het proces de fout toeliet. In een 8D is dit stap D7.",
        },
        {
          q: "Na een klacht moet er een 8D komen, een rapport over oorzaak en maatregelen in acht stappen. De fabriek wil de oorzaak echt vinden. Wie schrijft het?",
          options: [
            "De kwaliteitsafdeling zonder anderen, want die is het snelst",
            "Een team met de operator en de insteller, ook al duurt het langer",
            "De verkoopcontactpersoon van de klant, die de klacht het best kent",
            "De fabrieksdirecteur, want die tekent het rapport uiteindelijk",
          ],
          answer: "Een team met de operator en de insteller, ook al duurt het langer",
          why: "De mensen die de machine bedienen en instellen weten waar de oorzaak kan zitten, dus een team met hen duurt langer maar vindt haar.",
        },
      ],
      situation: {
        scene: "Je zit bij een metaalstansbedrijf (een fabriek die plaatstaal in vorm perst met stempels, gereedschap van hard staal) in de wekelijkse 8D-review. Bij een klacht over bramen, scherpe opstaande randjes, op een beugel staat bij D4 “slijtage van de stempel” en bij D5 “extra visuele controle bij het inpakken”. De kwaliteitsengineer wil hem sluiten.",
        ask: "Wat vraag je?",
        model: "Welk bewijs hebben we dat slijtage deze bramen geeft: lopen braamhoogte en het aantal persslagen sinds het laatste slijpen gelijk op? En waarom viel de slijtage niet op: is er een slijpinterval of een braamcontrole bij de pers? Een check bij het inpakken is indammen; de blijvende maatregel is een slijpinterval op basis van slagen en een braamcheck aan de pers. Hebben de andere stempels op die pers hetzelfde risico?",
        rubric: [
          "Vraagt om bewijs dat de genoemde oorzaak het defect geeft",
          "Maakt onderscheid tussen ontstaans- en ontsnappingsoorzaak",
          "Noemt de inpakcontrole indammen en vraagt om een maatregel die de oorzaak weghaalt",
        ],
      },
      sayIt: "Leg een plantmanager in 60 seconden uit waarom indammen niet de oplossing is, en hoe een afgeronde D4 eruitziet.",
      terms: [
        {
          term: "8D",
          def: "Probleemoplossingsrapport in acht stappen: team, beschrijving, indammen, grondoorzaak, maatregel, invoeren en valideren, voorkomen, afsluiten.",
        },
        {
          term: "Indammen",
          def: "Tijdelijke maatregel die de klant beschermt, zoals quarantaine en sorteren, terwijl je de oorzaak zoekt.",
        },
        {
          term: "Ontstaansoorzaak",
          def: "Waarom het proces het defect maakte.",
        },
        {
          term: "Ontsnappingsoorzaak",
          def: "Waarom de controles het defect niet vingen voordat het de deur uit ging.",
        },
        {
          term: "Blijvende maatregel",
          def: "De verandering die de grondoorzaak voorgoed weghaalt of blokkeert, anders dan indammen.",
        },
      ],
    },
    {
      id: "eng.improve.a3review",
      gist: "Een mentor bespreekt een A3 vak voor vak met vragen en schrijft niets om; de eigenaar leert de gaten zelf zien.",
      title: "Een A3 bespreken: begeleiden met vragen",
      pre: [
        {
          q: "Een teamleidster zet haar probleem, oorzaak en plan op één blad (een A3). Voor de oorzaak geeft ze geen bewijs, en jij vermoedt een andere. Er zijn nog twee weken, en ze moet dit straks zelf kunnen. Wat doe je?",
          options: [
            "Haar vragen of het ook jouw oorzaak kan zijn",
            "Haar vragen waaraan ze ziet dat dit het is",
            "Haar vragen een sterk blad te volgen",
            "Haar vragen het samen te herschrijven",
          ],
          answer: "Haar vragen waaraan ze ziet dat dit het is",
          why: "Door jouw vraag merkt ze zelf dat het bewijs ontbreekt, en gaat ze op de vloer kijken. Noem je jouw oorzaak, dan zoekt ze bewijs voor jouw idee, en dat kan ook fout zijn. Een voorbeeld of samen herschrijven maakt het blad beter, maar niet haar denken. Bij grote haast is dat anders.",
        },
      ],
      parts: [
        {
          id: "mentor",
          title: "De mentor en de vakken",
          teach: [
            "In Managing to Learn vertelt Shook het verhaal van een manager, Ken, die een jonge manager, Desi, door zijn A3 coacht. De A3 gaat een paar keer heen en weer. Ken herschrijft niets; hij stelt vragen tot Desi de gaten zelf ziet.\n\nDat is de rol van een mentor: iemand met meer ervaring die het denken van de A3-eigenaar ontwikkelt met vragen, zonder het probleem over te nemen. Bij Toyota tellen het probleem oplossen en de persoon ontwikkelen even zwaar.",
            "Bespreek hem vak voor vak. Is de achtergrond gekoppeld aan een bedrijfsdoel? Toont de huidige situatie feiten van de vloer en een punt van ontstaan, of meningen? Is het doel een resultaat, met een getal en een datum?\n\nKomt de analyse uit bij een oorzaak die verklaart waar het probleem wel en niet optreedt (de is/is-niet-toets)? Pakt elke tegenmaatregel een bevestigde oorzaak aan? Zegt de opvolging hoe het resultaat tegen een voorspelling gecheckt wordt?",
          ],
          why: [
            "Een beoordelaar die de A3 herschrijft, repareert dit blad en leert niets. Vragen laten de eigenaar het gat zelf vinden, en wat je zelf vindt, onthoud je en herhaal je.",
            "Elk vak heeft een eigen taak, dus elk vak heeft een eigen vraag. Vak voor vak beoordelen vindt de plek waar het verhaal begint te breken, in plaats van te twisten over de hele pagina.",
          ],
          simpler: [
            "Denk aan koken leren bij oma. Oma kan zelf de pan roeren, maar dan leer je niets. Door te vragen wat je proeft en wat de saus nodig heeft, laat ze je het zelf ontdekken.",
            "Denk aan de checklist van de piloot voor het opstijgen. Elk punt wordt apart nagelopen: brandstof, kleppen, instrumenten. Fouten vind je bij het punt waar ze zitten, niet door in het algemeen naar het vliegtuig te kijken.",
          ],
          ask: ["r0"],
        },
        {
          id: "defects",
          title: "Typische fouten in een A3",
          teach: [
            "Typische fouten. Een verkapte oplossing: een tegenmaatregel die als probleem is opgeschreven, zoals “we hebben geen camerasysteem”, waarmee de oorzaak vastligt vóór elke analyse. Een sprong van huidige situatie meteen naar tegenmaatregelen, met een lege analyse.\n\nEen doel dat een actie is (“nieuwe droger installeren”) in plaats van een resultaat. En hagelschot-tegenmaatregelen: veel veranderingen tegelijk gestart, zodat niemand kan zeggen welke werkte.",
          ],
          why: [
            "Een vermomde oplossing beslist de oorzaak vooraf, en een hagelschot aan veranderingen verbergt welke werkte. Beide houden de A3 ervan af te laten zien hoe oorzaak en gevolg samenhangen.",
          ],
          simpler: [
            "Denk aan het innemen van allerlei middeltjes tegelijk als je ziek bent. Je knapt op, maar je leert nooit welk middel hielp, en de meeste had je misschien niet nodig.",
          ],
          ask: ["r1", "r2"],
        },
        {
          id: "authority",
          title: "Verantwoordelijkheid zonder gezag",
          teach: [
            "Shook benadrukt ook dat de eigenaar vaak verantwoordelijkheid heeft zonder zeggenschap: ze moet een probleem oplossen dat over afdelingen loopt die ze niet aanstuurt. De A3 is hoe ze instemming verdient: door haar feiten en logica aan elke afdeling te laten zien.\n\nHetzelfde heen en weer loopt tussen niveaus als catchball: een voorstel gaat op en neer, elk niveau voegt toe wat het weet, tot beide het eens zijn.",
          ],
          why: [
            "Een probleem dat over afdelingen loopt, los je niet op met de bevelen van één persoon. Feiten en logica aan elke afdeling laten zien is hoe de eigenaar instemming verdient, en catchball doet hetzelfde tussen niveaus.",
          ],
          simpler: [
            "Denk aan het organiseren van het schoolfeest. De organisator heeft geen gezag over de sportclub, het koor en de frietkraam, maar kan elk het plan laten zien en vragen wat ze nodig hebben. Door de rondes staat uiteindelijk iedereen erachter.",
          ],
          ask: ["r3"],
        },
        {
          id: "practice",
          title: "Praktijk: blijf van de pen af",
          teach: [
            "Deskundigen verschillen over A3’s bij bedrijven die het formaat kopieerden: vakken ingevuld voor het dossier, beoordeeld op netheid, niet op logica. Shooks antwoord is dat de A3 niet het punt is; het denken en het gesprek zijn het punt.\n\nAls consultant ben je vaak de mentor voor de A3 van een teamleider. Laat de pen in haar hand. Twee vragen doen het meeste werk: “Hoe weet je dat dat de oorzaak is?” en “Wat verwacht je te zien als dit werkt?”",
          ],
          example: {
            kind: "faded",
            text: "Een kunststoffabriek. Een teamleider brengt je hun eerste A3, over splay, zilverachtige strepen op spuitgietdelen door vocht in de kunststof.\n\nProbleem: “We hebben een nieuwe droger nodig.” Huidige situatie: “Materiaal is vaak nat.” Doel: “Nieuwe droger geïnstalleerd in Q3.” Analyse: leeg. Tegenmaatregel: een droger kopen voor 40.000 euro, de operators opnieuw trainen, van materiaalleverancier wisselen, een vochtcontrole bij de ingang toevoegen. Ze willen morgen je steun voor de investeringsaanvraag.",
            ask: "Hoe bespreek je hem?",
            reveal: "Begin bij wat goed is: een echt probleem, op één pagina, en ze kwamen vóór het overleg naar je toe. Vraag dan, vak voor vak.\n\nHet probleem noemt een oplossing: wat zien we eigenlijk? Splay op hoeveel delen, welke machines, sinds wanneer? “Vaak nat”: hoe gemeten, hoe nat, tegen welke grens? Het doel is een actie: welk resultaat, wanneer, bijvoorbeeld splay onder 0,5%?\n\nDe analyse ontbreekt, dus vraag de teamleider te gaan kijken: haalt de huidige droger zijn temperatuur en dauwpunt (hoe droog zijn lucht is)? Wordt het materiaal lang genoeg gedroogd bij hoge output? Vier tegenmaatregelen tegelijk verbergen welke werkte.\n\nAdviseer de investeringsaanvraag twee weken uit te stellen: eerst feiten verzamelen, dan terugkomen. Schrijf geen vak voor de teamleider.",
          },
          why: [
            "Een nette A3 kan dun denkwerk verbergen, en een nette beoordeling ook. De pen in de hand van de eigenaar laten en twee vragen stellen houdt het leren bij de persoon die moet handelen.",
          ],
          simpler: [
            "Denk aan de klimmuur. Wie op de grond het touw vasthoudt, vraagt welke greep je nu pakt, maar klimt nooit voor je.",
          ],
          ask: ["r4", "r5"],
        },
      ],
      said: "Wat engineers zeggen: “Ik heb de A3 drie keer teruggestuurd. De vierde versie was beter dan alles wat ik zelf had kunnen schrijven.”",
      recall: [
        {
          q: "Een collega werkt een probleem uit op één blad. Je leest het vak “hoe gaat het nu?”. Welke vraag stel je daarbij?",
          hint: 'Dit vak beschrijft wat er nu is, nog niet waarom en nog niet wat je doet. Wat wil je daar kunnen controleren?',
          options: [
            "Is dit een resultaat, met een getal en een datum?",
            "Pakt dit plan de oorzaak aan die je hebt gevonden?",
            "Zijn dit feiten van de vloer, of meningen?",
            "Waarom is dit probleem belangrijk voor de fabriek?",
          ],
          answer: "Zijn dit feiten van de vloer, of meningen?",
          why: "In dit vak staat hoe het werk nu echt loopt en waar het misgaat. Staat er een mening, dan rust de rest van het blad op een gok. De andere vragen passen bij het doel, het plan en de achtergrond. Zo’n blad heet een A3.",
        },
        {
          q: "Een team werkt een probleem uit op één blad. Bij “probleem” staat: “We hebben een nieuwe droger nodig.” Wat is daar mis mee?",
          options: [
            "De prijs en de leverancier van de droger ontbreken",
            "Er staat al een oplossing, maar niet wat er misgaat",
            "De zin is te kort: er horen drie regels te staan",
            "De afdeling onderhoud had dit moeten schrijven",
          ],
          answer: "Er staat al een oplossing, maar niet wat er misgaat",
          why: "Misschien komt het probleem helemaal niet door de droger. Schrijf eerst op wat je ziet, met een getal: bijvoorbeeld dat 8% van de delen te vochtig is. Daarna zoek je de oorzaak, en pas dan kies je wat je eraan doet. Zo’n blad heet een A3.",
        },
        {
          q: "Een team voerde in één week negen maatregelen tegen uitval in. Daarna halveerde de uitval een maand lang. De directeur wil de drie beste ook op een lijn met dezelfde machines en producten. Waarom kan het team die niet aanwijzen?",
          options: [
            "Een maand is te kort om een halvering te zien",
            "De tweede lijn kan andere oorzaken van uitval hebben",
            "De uitval is waarschijnlijk vanzelf gedaald",
            "De negen maatregelen begonnen allemaal tegelijk",
          ],
          answer: "De negen maatregelen begonnen allemaal tegelijk",
          why: "De halvering kan door alle negen komen, of door één. Misschien houd je acht maatregelen in stand die niets doen. Voer ze liever na elkaar in en kijk bij elke stap wat er verandert. Of de tweede lijn dezelfde oorzaken heeft, moet je ook nagaan, maar dat zegt nog niet welke drie hielpen.",
        },
        {
          q: "Een afdelingshoofd wil 20 procent minder uitval. Het team laat zien dat 12 procent haalbaar is, maar weet niet dat een klant 15 procent eist. Ze werken met catchball: een voorstel gaat heen en weer. Wat doet het hoofd nu?",
          options: [
            "De klanteis erbij leggen en een nieuw voorstel terugspelen",
            "Het doel van 12 procent overnemen, want het team kent de vloer",
            "Het doel op 15 procent zetten, want dat is wat de klant eist",
            "De teamleden een voor een bijpraten over het doel van 20 procent",
          ],
          answer: "De klanteis erbij leggen en een nieuw voorstel terugspelen",
          why: "Bij catchball voegt ieder toe wat de ander niet weet, tot beide ja kunnen zeggen. Het team kent de vloer, het hoofd de klant. Legt het hoofd 15 procent op, dan weet niemand hoe het team dat haalt. Een voor een bijpraten heet nemawashi en past als het voorstel al klaar is.",
        },
        {
          q: "Een collega laat zien hoe ze een probleem heeft uitgewerkt: feiten, oorzaak en plan. Je wilt haar helpen zelf scherper te denken. Welke vragen passen daarbij? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Kun je dit probleem wat mooier opschrijven?",
            "Hoe weet je dat dit de oorzaak is?",
            "Zal ik de analyse voor je opstellen?",
            "Wat verwacht je te zien als dit werkt?",
            "Waar komt het probleem voor, en waar niet?",
          ],
          answers: [
            "Hoe weet je dat dit de oorzaak is?",
            "Wat verwacht je te zien als dit werkt?",
            "Waar komt het probleem voor, en waar niet?",
          ],
          why: "Deze vragen sturen haar terug naar de feiten, zodat ze zelf ontdekt waar nog een gat zit. Maak je de analyse voor haar, dan heeft ze een beter stuk maar niets geleerd. En mooier opgeschreven is nog niet beter doordacht.",
        },
        {
          q: "Een teamleider werkt een probleem uit op één blad, een A3. Een ervaren collega zegt drie dingen. Wat bedoelt hij ermee?",
          kind: "match",
          pairs: [
            [
              "“Drie van deze afdelingen vallen niet onder jou.”",
              "Je moet mensen overtuigen, je kunt niets opdragen",
            ],
            ["“Het ziet er keurig uit, maar het plan past niet bij de oorzaak.”", "Je hebt op de vorm gelet, niet op de inhoud"],
            ["“Leg dat blad even weg en vertel hoe je erbij kwam.”", "Het gaat om het nadenken en het gesprek"],
          ],
          why: "Zonder macht heb je feiten nodig die anderen overtuigen; daar helpt het blad bij. Netjes ingevuld is geen bewijs dat het klopt. En het blad is een middel: door erover te praten, wordt je redenering beter.",
        },
      ],
      situation: {
        scene: "Je bent bij een fabriek van autostoelen en coacht de productiemanager, die de A3’s van de teamleiders begeleidt. In de bespreking pakt de manager de pen en herschrijft het analysevak van een teamleider: “Nee, de oorzaak is de schuimleverancier, schrijf dat op.”",
        ask: "Wat zeg je achteraf onder vier ogen tegen de productiemanager?",
        model: "Je hebt misschien gelijk over het schuim. Maar toen jij het opschreef, stopte zij met denken: het is nu jouw oorzaak, niet de hare, en ze kan hem niet verdedigen bij inkoop. Wat als je de volgende keer vraagt “hoe zou je checken of het de leverancier is?” en haar laat gaan kijken? Het duurt een paar dagen langer, en de volgende keer vindt ze het zelf. Zullen we twee vragen afspreken die je in de volgende bespreking stelt?",
        rubric: [
          "Geeft de feedback onder vier ogen en erkent dat de manager gelijk kan hebben",
          "Legt uit dat de pen pakken het eigenaarschap weghaalt bij de A3-eigenaar",
          "Stelt concrete vragen voor die de manager in plaats daarvan kan stellen",
        ],
      },
      sayIt: "Leg een productiemanager in 60 seconden uit hoe je de A3 van een teamleider bespreekt zonder hem over te nemen.",
      terms: [
        {
          term: "Mentor",
          def: "Iemand met ervaring die het denken van de A3-eigenaar ontwikkelt met vragen, zonder het probleem over te nemen.",
        },
        {
          term: "Verkapte oplossing",
          def: "Een tegenmaatregel die als probleem is opgeschreven, zoals “we hebben een nieuwe droger nodig”, waardoor de analyse wordt overgeslagen.",
        },
        {
          term: "Hagelschot-tegenmaatregelen",
          def: "Veel veranderingen tegelijk gestart, zodat niemand kan zeggen welke werkte.",
        },
        {
          term: "Catchball",
          def: "Een voorstel op en neer spelen tussen niveaus, waarbij elk niveau toevoegt wat het weet, tot beide het eens zijn.",
        },
      ],
    },
    {
      id: "eng.improve.kaizen",
      gist: "Kaizen is dagelijks klein verbeteren door het team of een event van een paar dagen; events hebben opvolging nodig om hun winst vast te houden.",
      title: "Kaizen: elke dag en in events",
      pre: [
        {
          q: "Een fabriek hield een kaizen-event van vijf dagen in de assemblagecel. Zes maanden later is de meeste winst weg. Wat is de meest voorkomende reden?",
          options: [
            "Het team was te klein voor de omvang van de assemblagecel",
            "Vijf dagen is gewoon te kort voor een echte, blijvende verandering",
            "Niemand was eigenaar van de opvolging na het event",
            "De cel was de verkeerde plek om te beginnen",
          ],
          answer: "Niemand was eigenaar van de opvolging na het event",
          why: "Tijdens het event let iedereen op. Daarna gaan mensen terug naar hun gewone werk en sluipt de oude manier weer in. Uit onderzoek naar zulke events blijkt dat resultaten blijven als iemand op de werkplek blijft kijken en bijsturen.",
        },
      ],
      parts: [
        {
          id: "forms",
          title: "Twee vormen van kaizen",
          teach: [
            "Kaizen is Japans voor “verandering ten goede”: in Lean stap voor stap verbeteren, door de mensen die het werk doen. Het boek Kaizen (1986) van Masaaki Imai maakte het woord in het Westen bekend.\n\nFabrieken gebruiken het in twee vormen. Dagelijkse kaizen (daily kaizen): veel kleine verbeteringen, elke dag, door het team in zijn eigen gebied. Een kaizen-event (kaizen event): een team dat een paar dagen fulltime aan één gebied werkt, ook kaizen blitz of verbeterworkshop genoemd.",
          ],
          why: [
            "Kleine stappen door de mensen bij het werk houden het verbeteren elke dag gaande, terwijl een korte, gerichte duw een heel gebied snel in beweging zet. De vormen verschillen in omvang en ritme, dus ze passen bij ander werk.",
          ],
          simpler: [
            "Denk aan het verzorgen van je gebit. Elke dag even poetsen houdt het gezond, terwijl de mondhygiëniste af en toe grondig reinigt wat zich opbouwde. Elk past bij ander werk.",
          ],
          ask: ["r1"],
        },
        {
          id: "shape",
          title: "De vorm van een event",
          teach: [
            "Een kaizen-event heeft een vaste vorm. Weken vooraf: het gebied kiezen, data verzamelen, het doel stellen, het team vrijmaken, vaak 6 tot 10 mensen, operators erbij. Dan meestal drie tot vijf dagen, zoals Jennifer Farris, Eileen Van Aken en collega’s in hun onderzoek naar events vonden.\n\nDag 1: training en gaan kijken. Dag 2: analyse. Dag 3 en 4: veranderingen op de vloer uitproberen. Dag 5: standaardiseren en presenteren. Wat niet af komt, gaat op een 30-dagenactielijst, met eigenaren en data.",
          ],
          why: [
            "Voorbereiding vooraf geeft het team data en een doel, dus de dagen gaan naar veranderingen proberen in plaats van gissen. De 30-dagenlijst vangt op wat niet af kwam, maar alleen als iemand eigenaar is.",
          ],
          simpler: [
            "Denk aan de repetitieweek van het toneelstuk. Vooraf ligt het stuk vast en hebben de spelers vrij. Tijdens de week wordt gelezen, worden scènes geprobeerd en wordt bijgeschaafd, en wat losraakt komt op briefjes voor de regisseur.",
          ],
          model: { id: "eng.improve.kaizen.shape", after: 0 },
          ask: ["r0", "r4"],
        },
        {
          id: "daily",
          title: "Dagelijkse kaizen en de andon",
          teach: [
            "Dagelijkse kaizen ziet er kleiner uit. Een ideeënbord bij het team; een operator ziet een probleem, de teamleider helpt, en binnen een paar dagen is de verandering gemaakt.\n\nIn fabrieken op z’n Toyota’s komen problemen boven via de andon: een koord of knop waarmee een operator meteen een probleem meldt, zodat de teamleider komt helpen. Elke trek is een klein probleem om op te lossen, en veel kleine, elke dag opgelost, leveren meer op dan één groot event per jaar.",
          ],
          why: [
            "Operators zien problemen als eerste, dus een korte route van opmerken naar oplossen houdt ze klein. De andon maakt elk probleem meteen zichtbaar, en veel kleine oplossingen tellen op.",
          ],
          simpler: [
            "Denk aan de bel op de winkelbalie. De klant belt en de verkoper komt meteen, zodat de kleine vraag beantwoord is voordat er boze rijen staan.",
          ],
          ask: ["r5"],
        },
        {
          id: "choose",
          title: "Wanneer wat, en wat onderzoek zegt",
          teach: [
            "Wanneer wat? Een event past bij een verandering die veel handen tegelijk in één gebied vraagt: een nieuwe celindeling, of een eerste omstelworkshop (de tijd verkorten om een machine op het volgende product om te zetten). Dagelijkse kaizen past bij de vele kleine problemen, en houdt de winst van een event vast.\n\nHet onderzoek is een waarschuwing: Glover, Farris en Van Aken bestudeerden 65 events bij acht productiebedrijven om te zien of de winst blijft. Dat hangt af van de opvolging op de werkplek daarna.",
          ],
          why: [
            "Een verandering die veel handen vraagt, maak je niet alleen, terwijl kleine dagelijkse problemen niet rechtvaardigen dat je een heel team verzamelt. In het onderzoek bepaalden opvolging en acceptatie op de werkplek of een verandering bleef.",
          ],
          simpler: [
            "Denk aan schilderwerk. Voor de hele kamer heb je rollers en helpers op dezelfde middag nodig, terwijl de kras op de plint wat verf en korte moeite vraagt.",
          ],
          ask: ["r3", "r2"],
        },
        {
          id: "practice",
          title: "Praktijk: de dag na vrijdag",
          teach: [
            "Wat je in de praktijk ziet: fabrieken die alleen events doen, met een muur vol foto’s en resultaten die terugzakken. De 30-dagenlijst is na drie maanden half af.\n\nDeskundigen verschillen van mening: events geven snelle, zichtbare resultaten en energie; critici, onder wie veel oud-Toyotamensen, zeggen dat echte kaizen dagelijks is, en dat events zonder dagelijkse kaizen een eenmalige duw zijn die wegzakt. Scherpe vraag aan het eind van elk event: “Wie is na vrijdag eigenaar van de open acties, en wanneer checken we ze?”",
          ],
          example: {
            kind: "worked",
            text: "Een kaizen-event van vijf dagen in een assemblagecel voor kleppen met vier operators.\n\nVoorbereiding: de output is 18 kleppen per operator per uur; doel 22. Het team: twee operators, de teamleider, een onderhoudsmonteur, een procesengineer, en jij als begeleider.\n\nDag 1 in de assemblagecel: het team kijkt naar 20 cycli, neemt de tijd op en tekent het looppad. Dag 2: 40% van elke cyclus blijkt lopen en onderdelen zoeken. Dag 3 en 4: onderdelen gaan naar de plek van gebruik, twee werkbanken worden gedraaid, en de operators proberen de nieuwe indeling, die ze drie keer bijstellen. Dag 5: de output in de proef is 23 kleppen per operator per uur, boven het doel van 22; het team schrijft het nieuwe standaardwerk (standardised work), de vastgelegde beste manier om elke taak te doen.\n\nDe 30-dagenlijst bevat 14 acties, zoals een nieuw onderdelenrek. De teamleider is eigenaar en checkt hem wekelijks aan het bord met de productiemanager.",
            split: "Dag 1",
          },
          why: [
            "Events brengen energie en snelle resultaten, maar zakken weg zonder dagelijkse gewoonte erachter. Daarom telt de vraag wie na de laatste dag eigenaar is van de open acties.",
          ],
          simpler: [
            "Denk aan het fitnesskamp. Na de intensieve dagen kom je fit terug, maar zonder dagelijks bewegen daarna zakt de conditie weg.",
          ],
          ask: ["r6"],
        },
      ],
      said: "Wat operators zeggen: “Weer een kaizenweek? Vorige keer zetten ze alles om en drie maanden later stond alles weer terug.”",
      recall: [
        {
          q: "Een team gaat in drie dagen de inpakafdeling verbeteren. De manager zegt: “Ze draaien gewoon hun diensten en schuiven aan als het rustig is.” Wat antwoord je het best?",
          options: [
            "“Dan verbeteren we een week lang, tussen de orders door.”",
            "“Dan laten we het verbeteren over aan een paar engineers.”",
            "“Zet die drie dagen andere mensen op hun plek aan de lijn.”",
            "“Dan verdelen we de drie dagen over zes halve dagen.”",
          ],
          answer: "“Zet die drie dagen andere mensen op hun plek aan de lijn.”",
          hint: "Bedenk wat het team op elk van die dagen moet doen.",
          why: "Kijken, proberen en aanpassen moet achter elkaar. In losse uren of halve dagen begin je telkens opnieuw, en blijft het half af. Zonder de operators mis je de mensen die het werk kennen. Daarom maak je het team helemaal vrij. Zulke dagen heten een kaizen-event.",
        },
        {
          q: "Een fabriek verbetert op twee manieren: gewoon elke dag, en af en toe met een speciaal event. Wat is het verschil?",
          hint: 'Let op wie het doet, hoe lang, en hoe groot de stap is. Vergelijk die drie voor beide.',
          options: [
            "Dagelijks: kleine stappen. Event: een paar dagen op één afdeling",
            "Dagelijks: de managers doen het. Event: de operators doen het",
            "Dagelijks: het moet goedkoper. Event: het werk moet veiliger",
            "Dagelijks: met een consultant erbij. Event: het team doet het zelf",
          ],
          answer: "Dagelijks: kleine stappen. Event: een paar dagen op één afdeling",
          why: "Een haak ophangen kan het team tussendoor. Voor een nieuwe indeling van een afdeling moeten mensen een paar dagen achter elkaar vrij zijn. Beide heten kaizen, Japans voor verbeteren, en bij beide doen de mensen van de vloer zelf mee.",
        },
        {
          q: "Na een paar verbeterdagen loopt een afdeling een stuk beter. Onderzoekers gingen bij zulke fabrieken na of dat zo blijft. Waar hing dat vooral van af?",
          options: [
            "Of de kosten binnen een maand terugverdiend waren",
            "Of mensen er op de werkplek daarna mee doorgingen",
            "Of de fabriek minder dan 100 mensen had",
            "Of het team in die dagen grote stappen zette",
          ],
          answer: "Of mensen er op de werkplek daarna mee doorgingen",
          why: "Zonder iemand die volgt wat er nog open staat, glijdt een afdeling terug in de oude gewoonte. Glover, Farris en Van Aken vonden in 2015 dat blijvende resultaten samenhangen met opvolging en met blijven verbeteren op de werkplek. Zulke verbeterdagen heten kaizen-events.",
        },
        {
          q: "Een team kan een paar dagen vrij krijgen van het gewone werk, om samen iets te verbeteren. Voor welke verandering is dat het meest zinvol?",
          options: [
            "Een losse bout op een geleider van de transportband die vaak lostrilt",
            "Een etiketprinter bij het inpakken die vaak vastloopt",
            "Een haak voor gereedschap die nog aan de muur moet",
            "Een nieuwe indeling van een werkplek met vijf machines",
          ],
          answer: "Een nieuwe indeling van een werkplek met vijf machines",
          why: "Machines verplaats je niet tussendoor: veel mensen moeten tegelijk meedoen en de lijn ligt even stil. Een bout, een printer of een haak kan iemand in een gewone week aanpakken. Zo’n paar dagen samen heet een kaizen-event.",
        },
        {
          q: "In een magazijn duurt het inpakken te lang. Een team gaat dat in één week samen verbeteren, met een kaizen-event. Zet in volgorde wat er gebeurt.",
          kind: "order",
          items: [
            "Van 80 pakketten meten hoe lang het inpakken duurt",
            "Met die tijden erbij samen bij de inpaktafel gaan kijken",
            "Uitzoeken waarom inpakkers zo vaak naar de dozen lopen",
            "De dozen naast de tafel zetten en kijken of dat scheelt",
            "De nieuwe plek van de dozen vastleggen als standaard",
          ],
          why: "Meten doe je in de weken vooraf, zodat het team op dag 1 met die tijden kan gaan kijken. Wat het ziet, moet je eerst begrijpen, anders verplaats je het verkeerde. En je legt pas iets vast als het bij het uitproberen echt sneller ging.",
        },
        {
          q: "Een fabriek gaat beginnen met kaizen-events, een paar dagen intensief verbeteren in één gebied. Wat betekent elke term die daarbij valt?",
          kind: "match",
          pairs: [
            ["Kaizen", "Stap voor stap verbeteren, door de mensen die het werk doen"],
            ["Andon", "Een koord of knop waarmee een operator meteen een probleem meldt"],
            ["30-dagenactielijst", "Wat in het event niet af kwam, met eigenaren en data"],
            ["Ideeënbord", "Waar het team de verbeteringen verzamelt die operators zien"],
          ],
          why: "Kaizen is een gewoonte: steeds een beetje beter. Na een event ligt er bijna altijd nog werk, daarom is er een lijst met namen en data. Het koord is voor wat nu misgaat. Het bord is voor ideeën die een paar dagen kunnen wachten.",
        },
        {
          q: "Een fabriek houdt vaak verbeterdagen: een team pakt dan samen één afdeling aan. Maar een paar maanden later is de winst steeds weer weg. Wat zul je daar waarschijnlijk zien? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Een muur vol foto’s van toen, waar niets meer bij komt",
            "Open acties met een naam erbij, die iemand naloopt",
            "Een actielijst voor 30 dagen die na drie maanden half af is",
            "Een team dat ook tussendoor kleine dingen verbetert",
            "Een teamleider die blijft vragen hoe het ervoor staat",
          ],
          answers: [
            "Een muur vol foto’s van toen, waar niets meer bij komt",
            "Een actielijst voor 30 dagen die na drie maanden half af is",
          ],
          why: "Na de verbeterdagen ligt er meestal nog werk. Kijkt er niemand meer naar, dan komen de oude gewoonten terug. Een naam bij elke actie, een teamleider die ernaar vraagt en kleine stappen tussendoor houden de winst juist vast. Zulke dagen heten kaizen-events.",
        },
      ],
      situation: {
        scene: "Je bent bij een fabriek van tuingereedschap. De plantmanager zegt: “We hebben vorig jaar acht kaizen-events gedaan, en ik zie er nu weinig van terug. Dit jaar wil ik er twaalf.”",
        ask: "Wat vraag je de plantmanager?",
        model: "Wat is er gebeurd met de 30-dagenlijsten van de events van vorig jaar: wie was eigenaar, en wie checkte? Welke winst bleef, en welke zakte terug? Voordat we events toevoegen, zou ik kijken naar wat er tussen de events gebeurt: hebben teams een dagelijkse manier om kleine problemen op te lossen, en reageert er iemand als een operator er een meldt? Misschien minder events met echte opvolging, plus dagelijkse kaizen in de gebieden die je al verbeterd hebt.",
        rubric: [
          "Vraagt wat er met de opvolging van eerdere events gebeurd is",
          "Maakt onderscheid tussen events en dagelijkse kaizen en vraagt naar de dagelijkse routine",
          "Stelt minder events met opvolging voor in plaats van meer events",
        ],
      },
      sayIt: "Leg een plantmanager in 60 seconden het verschil uit tussen dagelijkse kaizen en een kaizen-event, en wanneer elk past.",
      terms: [
        {
          term: "Kaizen",
          def: "Stap voor stap verbeteren, door de mensen die het werk doen; Japans voor “verandering ten goede”.",
        },
        {
          term: "Dagelijkse kaizen",
          def: "Veel kleine verbeteringen elke dag, gemaakt door het team in zijn eigen gebied.",
        },
        {
          term: "Kaizen-event",
          def: "Een team dat een paar dagen fulltime, vaak drie tot vijf, aan één gebied werkt; ook kaizen blitz genoemd.",
        },
        {
          term: "30-dagenactielijst",
          def: "De acties die aan het eind van een kaizen-event openstaan, elk met een eigenaar en een datum.",
        },
        {
          term: "Andon",
          def: "Een koord, knop of lamp waarmee een operator meteen een probleem meldt, zodat er hulp komt.",
        },
      ],
    },
    {
      id: "eng.improve.vsm",
      gist: "Een waardestroomkaart laat de doorlooptijd naast de bewerkingstijd zien, zodat je kiest welke verbeteringen eerst komen.",
      title: "Waardestroomanalyse (VSM)",
      pre: [
        {
          q: "Een beugel doet er in een fabriek die in series werkt zo’n 25 dagen over van rol staal tot verzending. Hoe lang wordt er in die tijd ongeveer echt aan gewerkt?",
          options: [
            "Hooguit een paar minuten in totaal",
            "Ongeveer de helft van de tijd",
            "Ongeveer een kwart van de tijd",
            "Bijna de hele tijd, behalve in het weekend",
          ],
          answer: "Hooguit een paar minuten in totaal",
          why: "In een typische fabriek die in series werkt, ligt het deel bijna de hele tijd op voorraad; de bewerking telt op tot minuten of seconden.",
        },
      ],
      parts: [
        {
          id: "stream",
          title: "Een waardestroom lopen",
          teach: [
            "Een waardestroom is elke stap, waarde toevoegend of niet, die één product van grondstof naar klant brengt. Een waardestroomkaart (value stream map) tekent die op één vel: de materiaalstroom, de informatiestroom en een tijdlijn.\n\nMike Rother en John Shook maakten de methode bekend met Learning to See (Lean Enterprise Institute). Je tekent één productfamilie, delen die ongeveer dezelfde stappen doorlopen, in potlood, terwijl je zelf over de vloer loopt, beginnend bij verzending en stroomopwaarts terug.",
          ],
          why: [
            "Eén productfamilie in kaart brengen houdt het beeld klein genoeg om in potlood op één vel te tekenen. Zelf over de vloer lopen, vanaf de klantkant, koppelt de kaart aan wat er echt is en aan wat de klant afneemt.",
          ],
          simpler: [
            "Denk aan uitzoeken hoe de koffie op je tafel kwam. Je begint bij je tafel en loopt terug langs barista, brander, handelaar en boerderij, en schrijft elke overdracht op die je werkelijk ziet.",
          ],
          ask: ["r1"],
        },
        {
          id: "symbols",
          title: "De symbolen op de kaart",
          teach: [
            "De symbolen. Een procesblok voor elke stap, met een datablok eronder: cyclustijd (seconden per deel), omsteltijd, beschikbaarheid (uptime) en het aantal operators. Een driehoek met een I voor voorraad die tussen stappen wacht, met het aantal. Gestreepte pijlen voor duwen (push): delen gemaakt volgens planning en doorgeduwd, of de volgende stap ze nodig heeft of niet.\n\nBovenaan: de klant, de leverancier en de productieplanning, met de informatiestroom, zoals orders en planningen. Onderaan: de tijdlijn.",
          ],
          why: [
            "Standaardsymbolen laten iedereen elke kaart op dezelfde manier lezen. Data onder elke stap en voorraad tussen de stappen laten zien waar delen wachten, wat een kale lijst met stappen zou verbergen.",
          ],
          simpler: [
            "Denk aan de metrokaart. Stippen vormen stations, gekleurde lijnen vormen routes, en dezelfde tekens werken in elke stad, dus reizigers lezen ze zonder te vragen.",
          ],
          model: { id: "eng.improve.vsm.symbols", after: 0 },
          ask: ["r4"],
        },
        {
          id: "timeline",
          title: "De tijdlijn is de berekening",
          teach: [
            "De tijdlijn is de berekening. Voorraad in dagen is stuks op voorraad gedeeld door de dagvraag van de klant: 2.400 beugels vóór het lassen bij 400 per dag is 6 dagen. Tel alle voorraaddagen op en je hebt de doorlooptijd (production lead time), hoe lang één deel door de fabriek doet. Tel de cyclustijden op en je hebt de bewerkingstijd (processing time).\n\nIn de voorbeeldfabriek uit Learning to See, Acme Stamping, is de doorlooptijd 23,6 dagen tegenover een bewerkingstijd van 188 seconden.",
          ],
          why: [
            "Voorraad delen door de dagvraag maakt van een stapel delen dagen wachten. Die dagen optellen geeft de tijd die een deel in de fabriek doorbrengt, en die kun je vergelijken met de tijd dat er echt aan gewerkt wordt.",
          ],
          simpler: [
            "Denk aan de rij voor het loket. Als je telt hoeveel mensen voor je staan en weet hoeveel er per uur geholpen worden, weet je hoe lang je wacht, ruim voordat je bij het loket staat.",
          ],
          ask: ["r0", "r2"],
        },
        {
          id: "future",
          title: "De toekomst en het plan",
          teach: [
            "Dan teken je de toekomstige situatie: hoe de stroom over, zeg, zes maanden moet lopen. Produceer op takt (het tempo van de klantvraag: de beschikbare tijd gedeeld door het aantal delen dat de klant wil), maak de stroom continu waar het kan, en waar het niet kan, gebruik trekken (pull) uit een kleine, beheerste voorraad in plaats van duwen.\n\nDe kaart is niet het doel. Wat eruit komt, is een plan: welke kaizen-events en projecten, in welke volgorde, om van de huidige naar de toekomstige situatie te komen.",
          ],
          why: [
            "Een toekomstige situatie geeft het team een gedeeld beeld van waar je heen wilt, en het plan zegt in welke volgorde de kaizen-events en projecten daar komen. Een kaart zonder plan verandert niets op de vloer.",
          ],
          simpler: [
            "Denk aan het plannen van de reis met de routeplanner. Die toont de route die je wilt rijden en noemt de afslagen in volgorde. De kaart van waar je staat, zonder route, brengt je nergens.",
          ],
          ask: ["r3", "r5"],
        },
        {
          id: "practice",
          title: "Praktijk: kaart zonder plan",
          teach: [
            "Wat je in de praktijk ziet: een kaart getekend in een vergaderzaal uit ERP-data (het planningssysteem van de fabriek), met voorraadaantallen die niet kloppen met de vloer. Of een prachtige kaart van alles, en geen plan.\n\nDeskundigen verschillen over fabrieken met een grote variëteit, waar honderden producten verschillende routes lopen: sommigen tekenen toch de hoofdfamilies, anderen gebruiken andere gereedschappen. Scherpe vraag tijdens het lopen: “Waar wacht het materiaal het langst, en waarom?”",
          ],
          example: {
            kind: "worked",
            text: "Een fabriek maakt stalen beugels; de klant neemt er 400 per dag af. Je loopt de stroom van verzending terug naar het coilmagazijn en telt de voorraad.\n\nStap 1, voorraad in dagen: coils voor 4.000 beugels = 10 dagen; 2.400 na het stansen = 6 dagen; 1.200 na het lassen = 3 dagen; 800 na het lakken = 2 dagen; 1.600 gereed = 4 dagen. Doorlooptijd: 10 + 6 + 3 + 2 + 4 = 25 dagen.\n\nStap 2, bewerkingstijd, uit de datablokken: stansen 2 s, lassen 45 s, lakken 60 s, assemblage 50 s, samen 157 seconden.\n\nStap 3, wat de voorraad en de bewerkingstijd laten zien: een beugel zit 25 dagen in de fabriek en er wordt nog geen drie minuten aan gewerkt. Het langste wachten is het coilmagazijn, dat maandelijks bestelt, en dan de voorraad na het stansen, dat grote series draait tussen lange omstellingen.\n\nStap 4, het plan: wekelijkse coillevering en een omstelworkshop op de pers komen eerst.",
            split: "Stap 3",
          },
          why: [
            "Een kaart uit ERP-data mist wat er op de vloer ligt, en een kaart van alles begraaft de weinige stappen die ertoe doen. Beide lijken op vooruitgang terwijl er geen verbetering volgt.",
          ],
          simpler: [
            "Denk aan de plattegrond van het stadje getekend aan het bureau in plaats van wandelend. De plattegrond ziet er netjes uit, maar de winkel die sloot en de straat die open ligt staan er niet op.",
          ],
          ask: ["r6"],
        },
      ],
      said: "Wat engineers zeggen: “Vijfentwintig dagen doorlooptijd en drie minuten werk. De rest is wachten.”",
      recall: [
        {
          q: "Op een waardestroomkaart staat elke voorraad als een aantal dagen. De orders voor een beugel dalen, maar vóór het lassen ligt een even grote stapel als vorige maand. Wat gebeurt er met het aantal dagen?",
          options: [
            "Het worden minder dagen, want de klant neemt nu minder van deze delen af",
            "Het blijven evenveel dagen, want in de stapel liggen nog even veel delen",
            "Het worden meer dagen, want het lassen heeft nu meer tijd nodig voor deze delen",
            "Het worden meer dagen, want de klant doet nu langer over deze stapel",
          ],
          answer: "Het worden meer dagen, want de klant doet nu langer over deze stapel",
          hint: "Kijk hoe een stapel delen op de kaart in tijd wordt omgerekend.",
          why: "Voorraaddagen zijn de stapel afgezet tegen wat de klant per dag afneemt. Bij dezelfde stapel en minder vraag lopen de dagen en de productiedoorlooptijd op.",
        },
        {
          q: "Je tekent hoe een product door de fabriek gaat. Je wilt zien waar meer ligt dan de klant afneemt, en loopt de route zelf. Waar kun je het best beginnen?",
          options: [
            "Bij de verzending, en dan terug naar de grondstof",
            "Bij de grondstof, en dan met de delen mee",
            "Bij de langste stap, en dan naar beide kanten",
            "Op het kantoor, bij de cijfers van de planning",
          ],
          answer: "Bij de verzending, en dan terug naar de grondstof",
          why: "Aan het eind zie je wat de klant echt afneemt. Loop je van daar terug, dan vraag je bij elke stap: waarom ligt hier meer dan de volgende stap nodig heeft? Met de delen meelopen kan ook, als je de route alleen wilt leren kennen. Dan zie je vooral wat de planning wil.",
        },
        {
          q: "Onderaan een waardestroomkaart, de tekening van alle stappen van grondstof tot verzending, loopt een tijdlijn. Welke twee tijden zet die naast elkaar?",
          options: [
            "Geplande en werkelijke bewerkingstijd per dienst",
            "De kosten per stap en de verkoopprijs",
            "De doorlooptijd en de bewerkingstijd",
            "Beschikbaarheid en omsteltijd per machine",
          ],
          answer: "De doorlooptijd en de bewerkingstijd",
          why: "De doorlooptijd is hoe lang een deel in de fabriek is, de bewerkingstijd hoe lang er echt aan gewerkt wordt. Vaak zijn dat dagen tegenover minuten. Het verschil is wachten, en daar valt meestal het meeste te winnen.",
        },
        {
          q: "Een team tekent de hele route van een product door de fabriek, met bij elke stap hoe lang het daar ligt. Waar gebruik je die kaart vooral voor?",
          options: [
            "Om de auditor te laten zien hoe de fabriek werkt",
            "Om te kiezen wat je als eerste gaat verbeteren",
            "Om uit te rekenen wat een product kost",
            "Om nieuwe collega’s de weg in de fabriek te wijzen",
          ],
          answer: "Om te kiezen wat je als eerste gaat verbeteren",
          why: "Je ziet in één keer waar het product het langst ligt. Daar valt de meeste tijd te winnen, dus daar begin je. Zonder dat overzicht verbetert elke afdeling haar eigen stukje, en merkt de klant er misschien niets van. Dit heet een waardestroomkaart.",
        },
        {
          q: "Een team tekent op één vel hoe een product door de fabriek gaat. Daarvoor zijn vaste tekens en plekken. Wat laten ze zien?",
          kind: "match",
          pairs: [
            ["Een blok met een lijstje cijfers eronder", "Een bewerking, met hoe lang die duurt"],
            ["Een driehoek met de I van inventory", "Een voorraad die ligt te wachten"],
            ["Een gestreepte pijl tussen twee stappen", "Delen die volgens planning worden doorgeduwd"],
            ["Bovenaan het vel", "De klant, met de bestellingen die binnenkomen"],
          ],
          why: "De driehoeken vallen het meest op: daar ligt werk te wachten. De gestreepte pijl zegt waarom: er is gemaakt wat op de planning stond, ook al vroeg de volgende stap er niet om. Zo’n vel heet een waardestroomkaart.",
        },
        {
          q: "Een fabriek doet weken over een product en wil weten waar de tijd blijft. Een team maakt daar tekeningen van. Zet de stappen op volgorde.",
          kind: "order",
          items: [
            "De route lopen en tekenen hoe het nu gaat",
            "In die tekening optellen hoeveel dagen het product wacht",
            "Tekenen hoe het zou moeten gaan, met minder wachten",
            "Afspreken wie wat verandert om daar te komen",
          ],
          why: "Optellen kan pas als je op de vloer hebt gezien wat er ligt. De optelling laat zien waar het product het langst wacht, en dat wil je in de nieuwe tekening anders hebben. Pas als je weet waar je heen wilt, kun je het werk verdelen. Dit heet een waardestroomanalyse.",
        },
        {
          q: "Een team tekende de hele route van een product door de fabriek, om te zien wat beter kan. Wanneer heb je weinig aan die kaart? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Hij is met potlood getekend, lopend over de vloer",
            "Hij is in een vergaderzaal getekend, uit de computer",
            "Er zit een lijst bij van wat je eerst verbetert",
            "Hij is prachtig en compleet, maar er is geen plan",
            "De voorraden op de kaart kloppen niet met de vloer",
          ],
          answers: [
            "Hij is in een vergaderzaal getekend, uit de computer",
            "Hij is prachtig en compleet, maar er is geen plan",
            "De voorraden op de kaart kloppen niet met de vloer",
          ],
          why: "De computer zegt hoe het zou moeten gaan; op de vloer zie je waar het blijft liggen. Kloppen de aantallen niet, dan verbeter je straks het verkeerde. En zonder plan verandert er niets. Potlood is juist handig, want je past de kaart onderweg aan.",
        },
      ],
      situation: {
        scene: "Je bent bij een fabriek van industriële pompen. De operationeel manager geeft je een waardestroomkaart die de planningsafdeling in twee dagen maakte, uit ERP-data, voor alle 300 producten. Er staat een doorlooptijd van 6 dagen op. De productiemanager moppert dat orders vier weken duren.",
        ask: "Wat stel je voor?",
        model: "Dank je, het is een nuttig begin. Het verschil tussen 6 dagen en vier weken zegt ons dat het systeem en de vloer niet overeenkomen. Kunnen we één productfamilie kiezen, zeg de standaardpompen, en die stroom vanaf verzending teruglopen en zelf de voorraad tellen? Een halve dag met een paar mensen van de vloer. Dan tekenen we samen de toekomstige situatie en besluiten wat we eerst verbeteren.",
        rubric: [
          "Wijst op het verschil tussen de ERP-kaart en de werkelijkheid",
          "Versmalt de kaart tot één productfamilie",
          "Stelt voor de stroom te lopen en de voorraad op de vloer te tellen",
        ],
      },
      sayIt: "Leg een productiemanager in 60 seconden uit wat een waardestroomkaart laat zien en hoe je er een maakt.",
      terms: [
        {
          term: "Waardestroom",
          def: "Elke stap, waarde toevoegend of niet, die één product van grondstof naar klant brengt.",
        },
        {
          term: "Waardestroomkaart",
          def: "Een tekening op één vel van de materiaalstroom, informatiestroom en tijdlijn van een productfamilie.",
        },
        {
          term: "Doorlooptijd",
          def: "Hoe lang één deel door de fabriek doet, grotendeels wachttijd op voorraad.",
        },
        {
          term: "Bewerkingstijd",
          def: "De tijd dat er echt aan een deel gewerkt wordt, de som van de cyclustijden.",
        },
        {
          term: "Toekomstige situatie",
          def: "Een kaart van hoe de waardestroom over een paar maanden moet lopen, de basis voor het verbeterplan.",
        },
      ],
    },
    {
      id: "eng.improve.facilitate",
      gist: "Een gespreksleider houdt de sessie feitelijk: feiten, theorieën en open vragen apart, en elke theorie eindigt met een test, een eigenaar en een datum.",
      title: "Een grondoorzaaksessie begeleiden",
      pre: [
        {
          q: "In een grondoorzaaksessie noemt de meest senior engineer in de eerste vijf minuten de oorzaak. Wat gebeurt er meestal daarna?",
          options: [
            "Het team test het snel en gaat door",
            "De anderen spreken het openlijk tegen",
            "De anderen komen niet meer met alternatieven",
            "De sessie eindigt vroeg met het juiste antwoord",
          ],
          answer: "De anderen komen niet meer met alternatieven",
          why: "Als de belangrijkste persoon het al zegt, durven of willen anderen er niet meer tegenin. De operator die iets vreemds zag, houdt dat dan voor zich. Laat daarom eerst iedereen zijn idee opschrijven, en de senior als laatste praten.",
        },
      ],
      parts: [
        {
          id: "prepare",
          title: "Voorbereiden: cijfers en mensen",
          teach: [
            "Als niet-engineer ben jij de gespreksleider (facilitator): eigenaar van het proces, niet van het antwoord.\n\nBereid voor: een probleemstelling met cijfers (wat, waar, sinds wanneer, hoeveel), de data uitgesplitst per machine en in de tijd, en de echte foute delen op tafel. Nodig de mensen uit die het probleem aanraken: operator, insteller (die de machine klaarzet), onderhoud, kwaliteit en de procesengineer. Houd de sessie op zo’n 60 tot 90 minuten (een vuistregel).",
          ],
          why: [
            "Een sessie die met vaag praten begint, drijft af naar meningen. Cijfers, uitgesplitste data en de echte delen geven iedereen dezelfde feiten om naar te kijken, en uitnodigen wie met het probleem werkt, haalt hun kennis erbij.",
          ],
          simpler: [
            "Denk aan de rechtszaak. Voordat de pleidooien beginnen, liggen de stukken, de foto’s en de getuigen klaar, zodat de rechter beweringen hoort die ergens op rusten.",
          ],
          ask: ["r4"],
        },
        {
          id: "factual",
          title: "Feitelijk houden met drie kolommen",
          teach: [
            "Houd het feitelijk. Verdeel het bord in drie kolommen: feiten, theorieën en open vragen.\n\nNoemt iemand een oorzaak, vraag dan “hoe weten we dat?” en “wat zouden we zien als dat klopt?” Achter een feit zit data of een deel dat je kunt vasthouden. Al het andere is een theorie tot het getest is.\n\nDe visgraat en 5 keer waarom geven de sessie structuur; is/is-niet houdt haar eerlijk.",
          ],
          why: [
            "Meningen voelen als feiten wanneer ze op hetzelfde bord staan. Drie kolommen maken het verschil zichtbaar, en de vraag hoe weten we dat duwt elke bewering naar data of naar de kolom theorieën.",
          ],
          simpler: [
            "Denk aan het weerbericht. Wat gisteren viel is gemeten, wat morgen komt is voorspeld, en de presentator houdt die gescheiden zodat niemand de picknick op giswerk plant.",
          ],
          ask: ["r0"],
        },
        {
          id: "expert",
          title: "De expert die het al weet",
          teach: [
            "De expert die het “al weet” heeft vaak gelijk, en je hebt die nodig. Maar een vroeg antwoord van een senior persoon geeft een ankereffect: de groep kijkt niet meer verder.\n\nZet het idee van de expert als eerste theorie op het bord, bedank de expert, en vraag dan: “Wat zou dit uitsluiten?” en “Verklaart het waarom lijn 1 goed is?” Je gaat niet op inhoud de strijd aan; je houdt iedereen aan dezelfde lat van bewijs.",
          ],
          why: [
            "Een senior stem verankert de groep, dus alternatieven blijven weg. Het idee opschrijven als eerste theorie eert de expert, terwijl een testvraag dezelfde lat van bewijs voor iedereen aanlegt.",
          ],
          simpler: [
            "Denk aan het kiezen van de film in het gezelschap. Noemt de luidste stem meteen de favoriet, dan houden de anderen op met suggesties. Zet je die op het lijstje bij de rest, dan blijft de keuze open.",
          ],
          ask: ["r1", "r2"],
        },
        {
          id: "listen",
          title: "Niet snappen en afsluiten",
          teach: [
            "Snap je iets niet, zeg dat en gebruik het: “Leg het uit zoals je het aan een nieuwe operator zou uitleggen,” of “Teken het eens voor me.” Herhaal het daarna in je eigen woorden.\n\nSluit elke sessie af met bij elke theorie een test, een eigenaar en een datum. Een sessie die eindigt met alleen meningen heeft zijn werk niet gedaan.\n\nDezelfde vaardigheden dragen een kaizen-event: jij leidt de dagen, het team is eigenaar van de antwoorden.",
          ],
          why: [
            "Toegeven dat je het niet snapt, laat de echte uitleg boven komen en laat anderen zien dat vragen veilig is. Afsluiten met een test, een eigenaar en een datum maakt van praten werk dat iemand gaat doen.",
          ],
          simpler: [
            "Denk aan de planning van het buurtfeest. De avond eindigt met afspraken die hardop worden gemaakt en op de deur worden geschreven: wie de tafels meebrengt, wie de drank, en op welke dag. Zonder dat knikt iedereen, gaat naar huis en komt er niets.",
          ],
          ask: ["r3", "r6"],
        },
        {
          id: "practice",
          title: "In de praktijk: schuld of feiten",
          teach: [
            "Wat je hoort in een vastgelopen sessie: “dat hebben we altijd al”, “het is de leverancier”, en lange stiltes van de operators.\n\nDeskundigen discussiëren over of de expert als eerste mag praten: sommige gespreksleiders laten iedereen eerst in stilte ideeën op plakbriefjes zetten, zodat rang niet stuurt; anderen vinden dat traag.\n\nTypische fout: de sessie wordt een jacht op de schuldige, en de mensen met de feiten zwijgen. Een scherpe vraag: “Wat hebben we met eigen ogen gezien?”",
          ],
          example: {
            kind: "faded",
            text: "Je begeleidt een sessie over steeds terugkerende lagerschade aan een koelwaterpomp: zes storingen in vier maanden. Een lager is de ring met stalen kogels of rollen waarin de as draait. Aanwezig: de TD-chef (hoofd technische dienst), twee monteurs, de procesengineer, inkoop en een operator.\n\nNa tien minuten zegt de TD-chef: “Het zijn die goedkope lagers waar inkoop naar is overgestapt. Dit heb ik honderd keer gezien.” Inkoop loopt rood aan, de monteurs vallen stil.",
            ask: "Wat zou jij nu doen?",
            reveal: "Schrijf “ander lagermerk” in de kolom theorieën en bedank de expert: het is een serieuze kandidaat. Maak er dan een test van: wanneer is het merk gewisseld, en volgen de storingsdata die wissel? Draaien dezelfde lagers zonder problemen in andere pompen?\n\nVraag de monteurs wat ze zagen aan de kapotte lagers: slijtagebeeld, verkleuring, smering. Vraag de operator wat er veranderde in hoe de pomp draait.\n\nVerzamel andere theorieën, zoals uitlijning (of de assen van pomp en motor in één lijn liggen), smeerinterval en draaien buiten het ontwerppunt (het debiet waarvoor hij gebouwd is), en geef elke theorie een test, een eigenaar en een datum, inclusief een schadeanalyse van het volgende lager.",
          },
          why: [
            "Schuld laat de mensen met de feiten zwijgen, en een vastgelopen zaal heeft die feiten het hardst nodig. Vragen naar wat er gezien is, verleggen de aandacht van wie naar wat.",
          ],
          simpler: [
            "Denk aan het gezinsdiner nadat de vaas viel. Vragen wie het deed laat iedereen zwijgen, terwijl vragen wat er gebeurde de mensen vertelt wat ze zagen.",
          ],
          ask: ["r5"],
        },
      ],
      said: "Wat engineers zeggen: “Ik weet al wat het is, daar hebben we geen hele sessie voor nodig.” Jouw antwoord: “Mooi, laten we dan opschrijven wat het zou bewijzen.”",
      recall: [
        {
          q: "Een team zoekt uit waarom een machine foute delen maakt. Iedereen roept iets, en al snel staat een gok op het bord alsof het vaststaat. Met welke drie kolommen voorkom je dat?",
          options: [
            "Probleem, oorzaak, maatregel",
            "Machines, mensen, materialen",
            "Feiten, theorieën, open vragen",
            "Eerste, tweede, derde oorzaak",
          ],
          answer: "Feiten, theorieën, open vragen",
          why: "Een gok krijgt zo een eigen plek, en blijft daar staan tot iemand hem getest heeft. De open vragen laten zien wat je nog moet uitzoeken. Met kolommen als machines en mensen sorteer je op onderwerp, maar zie je niet wat bewezen is.",
        },
        {
          q: "Een team zoekt de oorzaak van een defect. Een senior engineer zegt: “Ik weet de oorzaak al.” Wat is de beste reactie?",
          hint: 'Misschien heeft de engineer gelijk. Hoe houd je dat idee serieus zonder dat het zoeken stopt?',
          options: [
            "Vragen of de engineer de zaal wil verlaten zodat de anderen vrij kunnen praten",
            "Het als theorie noteren en vragen waaraan je zou zien dat het niet klopt",
            "De theorie als oorzaak accepteren en meteen de acties plannen",
            "De technische redenering direct aanvallen, punt voor punt",
          ],
          answer: "Het als theorie noteren en vragen waaraan je zou zien dat het niet klopt",
          why: "Zo houd je de expert erbij en krijgt het idee dezelfde toets als de andere. Neem je het meteen aan, dan stopt het zoeken terwijl er nog geen bewijs is. Val je het aan, dan gaat het over wie gelijk heeft in plaats van over het defect.",
        },
        {
          q: "Een engineer noemt een oorzaak zonder bewijs. Waarom vraag je dan: “wat zouden we zien als dat klopt?”",
          options: [
            "Om het overleg te vertragen zodat iedereen het kan bijhouden",
            "Om de engineers te laten zien dat jij de techniek ook kent",
            "Om uit te zoeken wie verantwoordelijk is voor het probleem",
            "Om een mening om te zetten in iets wat je kunt checken",
          ],
          answer: "Om een mening om te zetten in iets wat je kunt checken",
          why: "Als de oorzaak klopt, moet er iets te zien zijn: een spoor op het deel, of een patroon in de cijfers. Dat kun je gaan bekijken. Zo gaat het gesprek over wat je vindt, en niet over wie het hardst praat.",
        },
        {
          q: "Het team heeft twee uur gebrainstormd over een lekprobleem. Waarmee moet de grondoorzaaksessie eindigen?",
          options: [
            "Bij elke theorie een test, een eigenaar en een datum",
            "Overeenstemming in de hele groep over de grondoorzaak",
            "Een volledige lijst met ieders mening over de oorzaak",
            "Een datum voor de volgende sessie om het gesprek voort te zetten",
          ],
          answer: "Bij elke theorie een test, een eigenaar en een datum",
          why: "In een zaal kun je een oorzaak bedenken, maar niet bewijzen. Dat doet pas een test aan de machine of het deel. Zonder naam en datum blijft die test liggen. Dat iedereen het eens is, bewijst niets: een hele groep kan zich vergissen.",
        },
        {
          q: "Je bereidt een grondoorzaaksessie voor over een terugkerend defect. Welke van deze horen bij de voorbereiding? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Een lijst met theorieën van de plantmanager als start van de sessie",
            "Een probleemstelling met cijfers: wat, waar, sinds wanneer, hoeveel",
            "De data uitgesplitst per machine en in de tijd",
            "Een sessie van drie uur zodat de hele agenda erin past",
            "De echte foute delen op tafel",
            "De operator, insteller, onderhoud, kwaliteit en procesengineer uitgenodigd",
          ],
          answers: [
            "Een probleemstelling met cijfers: wat, waar, sinds wanneer, hoeveel",
            "De data uitgesplitst per machine en in de tijd",
            "De echte foute delen op tafel",
            "De operator, insteller, onderhoud, kwaliteit en procesengineer uitgenodigd",
          ],
          why: "Met cijfers en een fout deel op tafel praat je over wat er is, niet over wat iemand denkt. De mensen die ermee werken, weten dingen die in geen rapport staan. Begin je met de lijst van de baas, dan zoekt niemand verder. En na 60 tot 90 minuten is de aandacht op.",
        },
        {
          q: "Je leidt een gesprek over waarom delen breken. Je hebt vier vragen achter de hand. Wat bereik je met elke vraag?",
          kind: "match",
          pairs: [
            ["Hoe weten we dat?", "Er komen cijfers op tafel, of een deel om te bekijken"],
            ["Waaraan zouden we zien dat dit níet klopt?", "Er komt een test waardoor een idee kan afvallen"],
            ["Kun je het eens tekenen?", "Een lastige uitleg wordt duidelijk"],
            ["Wat hebben we met eigen ogen gezien?", "De groep stopt met iemand de schuld geven"],
          ],
          why: "Een mening wordt bruikbaar als er bewijs bij komt. Een idee kun je pas testen als je weet waaraan je ziet dat het fout is. Een tekening laat zien waar een uitleg hapert. En wat je met eigen ogen zag, gaat over het werk, niet over wie het deed.",
        },
        {
          q: "Je leidt een sessie om de oorzaak van een terugkerend defect te vinden, en een senior engineer denkt die al te weten. Zet je stappen in de goede volgorde.",
          kind: "order",
          items: [
            "Vooraf het probleem met cijfers opschrijven",
            "In de zaal kolommen voor feiten, theorieën en open vragen zetten",
            "Wat de engineer noemt in de kolom theorieën zetten",
            "Bij die theorie vragen waaraan je ziet dat ze niet klopt",
            "Voor die toets een eigenaar en een datum afspreken",
          ],
          why: "Met cijfers vooraf praat iedereen over hetzelfde probleem. Staan de kolommen klaar, dan kan het idee van de engineer meteen bij de theorieën, zonder strijd. Weet je waaraan je ziet dat het niet klopt, dan heb je een test. En een test zonder naam en datum gebeurt meestal niet.",
        },
      ],
      situation: {
        scene: "Je bent in de fabriek van een klant en leidt een grondoorzaaksessie over krassen op gelakte panelen. De lakstraatengineer gebruikt steeds termen die je niet kent en zegt dat het “overduidelijk de haken van de transporteur” zijn, de haken waaraan de panelen door de lakstraat hangen. De operators zeggen niks.",
        ask: "Wat doe je?",
        model: "Ik vraag de engineer de hakentheorie uit te leggen zoals die dat aan een nieuwe operator zou doen, en ik herhaal het in mijn eigen woorden. Dan zet ik het als eerste theorie op het bord en vraag wat we zouden zien als het klopt: krassen op dezelfde plek op elk paneel, in alle kleuren? Ik vraag de operators direct waar ze de krassen het eerst zien. Voordat we afsluiten krijgt elke theorie een check, een eigenaar en een datum.",
        rubric: [
          "Vraagt de expert het in gewone woorden uit te leggen en herhaalt het",
          "Maakt van de claim van de expert een toetsbare theorie",
          "Betrekt de stille operators en sluit af met tests, eigenaren en data",
        ],
      },
      sayIt: "Leg een nieuwe collega in 60 seconden uit hoe je een grondoorzaaksessie leidt als je minder van de techniek weet dan iedereen in de ruimte.",
      terms: [
        {
          term: "Gespreksleider",
          def: "Degene die de sessie leidt: eigenaar van het proces en de lat van bewijs, niet van het antwoord.",
        },
        {
          term: "Probleemstelling",
          def: "Een korte beschrijving van het probleem in cijfers: wat, waar, sinds wanneer, hoeveel.",
        },
        {
          term: "Feit",
          def: "Iets met data of een deel dat je kunt vasthouden erachter.",
        },
        {
          term: "Theorie",
          def: "Een mogelijke oorzaak die nog getest moet worden voordat iemand ernaar handelt.",
        },
        {
          term: "Ankereffect",
          def: "Als een vroeg antwoord, vaak van een senior persoon, beperkt wat de groep nog overweegt.",
        },
      ],
    },
    {
      id: "eng.improve.system",
      gist: "Dagelijks verbeteren vraagt routines, geen helden; meet hoeveel problemen per week boven komen en opgelost worden, niet alleen besparingen.",
      title: "Van events naar een systeem van dagelijks verbeteren",
      pre: [
        {
          q: "In een fabriek trekken operators zo’n 40 keer per week aan een koord om een probleem te melden. Gemiddeld duurt het 25 minuten voor er iemand komt. Wat gebeurt er waarschijnlijk?",
          options: [
            "Ze trekken er vaker aan, want ze raken eraan gewend",
            "De teamleiders gaan vanzelf sneller komen",
            "De storingen lossen zich na een tijd vanzelf op",
            "Ze trekken er minder vaak aan en modderen zelf door",
          ],
          answer: "Ze trekken er minder vaak aan en modderen zelf door",
          why: "Als melden niets oplevert, houden mensen ermee op. De problemen zijn er dan nog, maar je hoort er niet meer van. Zo’n koord heet een andon, en het werkt pas als er snel iemand komt.",
        },
      ],
      parts: [
        {
          id: "rules",
          title: "De vier regels van Toyota",
          teach: [
            "Steven Spear en Kent Bowen betogen in “Decoding the DNA of the Toyota Production System” (Harvard Business Review, 1999) dat Toyota’s kracht niet in de gereedschappen zit maar in vier regels (four rules). Eén: al het werk ligt nauwkeurig vast in inhoud, volgorde, tijd en uitkomst. Twee: elke overdracht tussen mensen is direct, met een duidelijk ja-of-nee verzoek en antwoord. Drie: de route van elk product is eenvoudig en direct. Vier: verbeteren volgt de wetenschappelijke methode, met een leraar, op het laagst mogelijke niveau.",
          ],
          why: [
            "Gereedschappen kun je kopiëren en toch werken ze niet. De vier regels beschrijven hoe het werk wordt vastgelegd, overgedragen, gerouteerd en verbeterd, en daardoor doen de gereedschappen hun werk.",
          ],
          simpler: [
            "Denk aan de regels van het bordspel. Pionnen en bord kun je overal namaken, maar het spel werkt pas als iedereen zich aan dezelfde regels houdt.",
          ],
          model: { id: "eng.improve.system.rules", after: 0 },
          ask: ["r1"],
        },
        {
          id: "builtin",
          title: "Ingebouwde tests en reageren",
          teach: [
            "De kern is dat elke regel een ingebouwde test (built-in test) heeft: een controle in het werk zelf die meteen laat zien wanneer iets afwijkt. Ligt het werk vast, dan valt elke afwijking op.\n\nMaar een signaal helpt alleen als iemand reageert. Een werkregel voor de andon: de teamleider komt binnen een minuut of twee; een trage reactie leert operators niet meer te trekken. Escalatie, van teamleider naar supervisor naar manager, vangt op wat het team niet oplost (vaak met een kort overleg op elk niveau).",
          ],
          why: [
            "Een controle in het werk laat een afwijking meteen zien, in plaats van dagen later in een audit. Het helpt alleen als iemand antwoordt, want een signaal zonder antwoord leert mensen niet meer te signaleren.",
          ],
          simpler: [
            "Denk aan het babyfoongeluid. Reageert de ouder erop, dan werkt het; wordt het genegeerd, dan leert iedereen het te negeren en blijft echt gehuil onopgemerkt.",
          ],
          ask: ["r0", "r4"],
        },
        {
          id: "routines",
          title: "Routines in plaats van helden",
          teach: [
            "Dagelijks verbeteren vraagt dan routines, geen helden. Elk signaal krijgt eerst een snelle oplossing, daarna is iemand eigenaar van de grondoorzaak. Grotere problemen krijgen een kleine A3. Teamleiders oefenen verbeteren met een vaste routine, zoals de verbeter- en coachingsroutines van Toyota Kata.\n\nEn het laagst mogelijke niveau (lowest possible level) betekent dat de mensen het dichtst bij het probleem het oplossen, met een leraar, in plaats van een engineer van kantoor die het voor hen oplost.",
          ],
          why: [
            "Een snelle oplossing houdt de lijn draaiende, en een eigenaar van de oorzaak voorkomt dat hetzelfde signaal terugkomt. De mensen het dichtst bij het probleem laten verbeteren bouwt hun vaardigheid op, wat een externe engineer niet voor hen kan doen.",
          ],
          simpler: [
            "Denk aan de losse knoop aan de jas. Aannaaien is de snelle oplossing, en iemand is eigenaar van de vraag waarom de draad steeds losschiet. Wie eigen knopen aanzet, wordt er elke keer beter in.",
          ],
          ask: ["r5"],
        },
        {
          id: "measure",
          title: "Het systeem meten",
          teach: [
            "Events hebben in zo’n systeem nog steeds een plek. De waardestroomkaart bepaalt waar; een kaizen-event zet de grote stap; dagelijkse kaizen en het bewaken van de standaard houden de winst vast en verbeteren verder.\n\nMeet het systeem, niet alleen de besparingen: hoeveel problemen er per week boven komen en opgelost worden, hoe snel iemand op de andon reageert, hoeveel A3’s teamleiders afronden. Een besparingsrapport vol events kan naast vlakke prestaties op de vloer bestaan.",
          ],
          why: [
            "Besparingen uit events kunnen er goed uitzien terwijl de vloer hetzelfde blijft. Tellen hoeveel problemen boven komen en opgelost worden, en hoe snel de reactie komt, laat zien of dagelijks verbeteren leeft.",
          ],
          simpler: [
            "Denk aan het trainingslogboek van de hardloper. Het aantal gekochte schoenen zegt niets over de conditie; de afstand per week en het tempo na verloop van tijd wel.",
          ],
          ask: ["r3"],
        },
        {
          id: "practice",
          title: "In de praktijk: het promotion office",
          teach: [
            "Deskundigen verschillen over het kaizen promotion office, een centraal team van verbeterspecialisten. Het brengt dingen op gang, maar als het voor de lijn verbetert, leert de lijn het nooit, en verdwijnt de winst zodra het team verder trekt. Rothers Toyota Kata (2009) maakt hetzelfde punt: kopieer de routines die vermogen opbouwen, niet de zichtbare gereedschappen.\n\nScherpe vraag aan een plantmanager: “Als een operator om 10:00 een probleem vindt, wat is er dan om 10:05 gebeurd?”",
          ],
          example: {
            kind: "faded",
            text: "Een fabriek van autospiegels. Vorig jaar: 12 kaizen-events, een besparingsrapport van 600.000 euro, en een kaizen promotion office van vier specialisten. Maar de OEE (het deel van de geplande tijd waarin goede delen gemaakt worden) is vlak gebleven op 64%.\n\nOp de vloer: de andon wordt zo’n 40 keer per week getrokken, met een gemiddelde wachttijd van 25 minuten. Teamleiders zijn het grootste deel van de dag bezig met invallen voor afwezige operators. Niemand houdt een lijst bij van de gemelde problemen. De plantmanager vraagt wat hij dit jaar moet doen.",
            ask: "Wat adviseer je?",
            reveal: "De events veranderen dingen, maar niets houdt dat dagelijks vast of bouwt erop voort. Begin bij de reactie: maak de teamleiders vrij om binnen een paar minuten op de andon te reageren, wat een invaller per lijn kan betekenen. Bij 40 trekken per week scheelt alleen al van 25 naar 5 minuten wachten ruim tien uur stilstand.\n\nLeg elke trek vast en geef elk een snelle oplossing en een eigenaar voor de oorzaak. Laat het promotion office lesgeven: elke specialist coacht een paar teamleiders door kleine A3’s of kata-routines in plaats van events te draaien.\n\nHoud een paar events voor de grote stappen uit de waardestroomkaart. Meet opgeloste problemen per week en de reactietijd op de andon naast de OEE.",
          },
          why: [
            "Als een centraal team het verbeteren doet, blijft de lijn afhankelijk en vertrekt de winst met het team. De lijn leren verbeteren bouwt een vermogen op dat blijft.",
          ],
          simpler: [
            "Denk aan de bijlesgever die het huiswerk voor de leerling maakt. Het blad is klaar, maar de leerling leert niets, en de volgende toets gaat slecht.",
          ],
          ask: ["r2"],
        },
      ],
      said: "Wat engineers zeggen: “We hebben geen nieuwe workshop nodig. We hebben iemand nodig die komt als de lamp aangaat.”",
      recall: [
        {
          q: "Een operator ziet iets misgaan en trekt aan een koord om hulp te vragen. De lijn maakt een deel per minuut. Hoe snel moet de teamleider er zijn?",
          options: [
            "Zodra er nog een fout deel van de lijn komt",
            "Zodra de operator er zelf niet uitkomt",
            "Binnen een minuut of twee na de trek",
            "Binnen een kwartier na de trek",
          ],
          answer: "Binnen een minuut of twee na de trek",
          why: "Met elke minuut komt er misschien een fout deel bij. Wachten tot je er nog een ziet is dus te laat, en na een kwartier zijn het er al vijftien. Wie lang op hulp wacht, trekt de volgende keer niet meer. Een vuistregel is daarom een minuut of twee. Zo’n koord heet een andon.",
        },
        {
          q: "Op een lijn loopt dezelfde handeling steeds uit. Je wilt het aanpakken zoals Toyota dat zou doen. Wie gaat ermee aan de slag, en hoe?",
          hint: 'Denk ook aan de volgende keer dat er iets hapert. Wie moet het dan kunnen?',
          options: [
            "De operators, door zich strakker aan de volgorde te houden",
            "De operators, door iets te proberen met hulp van een leraar",
            "De staf, door iets beters te bedenken en in te voeren",
            "De operators, door een collega een helder ja of nee te vragen",
          ],
          answer: "De operators, door iets te proberen met hulp van een leraar",
          why: "Wie het werk doet, ziet waar het hapert. Door iets te proberen en na te gaan of het helpt, leert het team verbeteren. De onderzoekers Spear en Bowen vonden dit bij Toyota als vierde regel. De andere drie gaan over hoe het werk zelf loopt, niet over hoe je het verandert.",
        },
        {
          q: "Een fabriek begint een apart bureau dat verbeteringen bedenkt en invoert op de lijnen. Wat is het grootste risico?",
          hint: 'Stel je de lijn voor een jaar later, als het bureau een week weg is. Wat kunnen de mensen daar dan zelf?',
          options: [
            "De mensen op de lijn leren het zelf niet",
            "Het bureau kost meer dan het de lijn oplevert",
            "Het bureau valt onder kwaliteit, niet onder productie",
            "Het bureau houdt te weinig verbeterdagen per jaar",
          ],
          answer: "De mensen op de lijn leren het zelf niet",
          why: "Zolang het bureau er is, gaat het goed. Valt het weg, dan staat de lijn stil in haar ontwikkeling, terwijl de mensen daar het eerst zien wat er hapert. Een bureau is wel nuttig als het hun leert om zelf te verbeteren.",
        },
        {
          q: "In een fabriek horen mensen op de vloer zelf dingen te verbeteren. Je wilt weten of dat in de praktijk ook gebeurt. Welk cijfer zegt het meest?",
          options: [
            "Hoeveel geld de verbeterdagen vorig jaar bespaarden",
            "Hoeveel verbeterdagen de fabriek per jaar houdt",
            "Hoeveel mensen een training hebben gevolgd",
            "Hoeveel problemen per week gemeld én opgelost worden",
          ],
          answer: "Hoeveel problemen per week gemeld én opgelost worden",
          why: "Dit cijfer laat zien dat mensen een probleem durven te noemen én dat er iets mee gebeurt, week na week. Trainingen en verbeterdagen tellen wat je organiseert. En een besparing kan uit één groot project komen waar de vloer niet bij was.",
        },
        {
          q: "In een goede fabriek valt een probleem meteen op en komt er meteen hulp. Wat zegt elke situatie daarover?",
          kind: "match",
          pairs: [
            ["Een fout deel past niet in de mal", "Het werk controleert zichzelf"],
            ["Iemand vraagt om schroeven en hoort niets", "Er is iets mis met hoe je elkaar bevoorraadt"],
            ["Na een melding komt er pas na een half uur iemand", "Straks meldt niemand meer iets"],
            ["Het team komt er niet uit en belt de chef", "Het probleem gaat een niveau omhoog"],
          ],
          why: "Een mal ontdekt een fout direct, niet pas bij de controle. Komt er op een vraag geen antwoord, dan is dat ook een probleem. Blijft hulp te lang weg, dan vraagt niemand er meer om. En wat het team niet kan oplossen, mag niet blijven liggen.",
        },
        {
          q: "Een operator ziet een fout en trekt aan een koord om dat te melden. Wat past bij een fabriek die van zulke meldingen leert? Kies alle juiste antwoorden.",
          kind: "all",
          options: [
            "Eerst een snelle oplossing, zodat de lijn verder kan",
            "Eén persoon zoekt uit waar het echt door komt",
            "Een engineer van kantoor lost het op voor de operators",
            "Een groter probleem wordt op één blad uitgewerkt",
            "Het signaal wacht tot het weekoverleg",
          ],
          answers: [
            "Eerst een snelle oplossing, zodat de lijn verder kan",
            "Eén persoon zoekt uit waar het echt door komt",
            "Een groter probleem wordt op één blad uitgewerkt",
          ],
          why: "De snelle oplossing houdt de lijn aan de gang, maar zonder iemand die verder zoekt, komt de fout terug. Een groter probleem verdient een blad met feiten en een plan, een A3. Wacht je een week of neemt kantoor het over, dan leren de operators er niets van.",
        },
      ],
      situation: {
        scene: "Je bent bij een fabriek van kunststof interieurdelen voor auto’s. De plantmanager laat trots het Lean-kantoor zien: een muur met 30 afgeronde A3’s, allemaal geschreven door de drie Lean-engineers. Op de vloer zegt een teamleider: “Problemen? Die schrijven we in het dienstboek. Soms pakken de Lean-jongens er een op.”",
        ask: "Wat zeg je tegen de plantmanager?",
        model: "Die A3’s laten zien dat je Lean-engineers problemen kunnen oplossen. De vraag is of je teamleiders het kunnen. Problemen in het dienstboek wachten tot een specialist er een oppakt. Wat als elke Lean-engineer drie teamleiders coacht door hun eigen kleine A3’s, uit de problemen in dat boek, met een korte wekelijkse bespreking aan het bord? Over een halfjaar heb je negen mensen meer die dit kunnen, en worden de problemen opgelost waar ze ontstaan.",
        rubric: [
          "Erkent het werk maar vraagt wie het vermogen opbouwt",
          "Wijst op de kloof tussen het kantoor en de vloer",
          "Stelt voor dat specialisten teamleiders coachen in plaats van voor hen op te lossen",
        ],
      },
      sayIt: "Leg een plantmanager in 60 seconden uit waarom meer kaizen-events alleen geen cultuur van dagelijks verbeteren opbouwen.",
      terms: [
        {
          term: "Vier regels",
          def: "Spear en Bowens samenvatting van Toyota: vastgelegd werk, directe overdrachten, eenvoudige routes, en verbeteren door experiment op het laagste niveau.",
        },
        {
          term: "Ingebouwde test",
          def: "Een controle in het werk zelf die meteen laat zien wanneer iets van de standaard afwijkt.",
        },
        {
          term: "Laagst mogelijke niveau",
          def: "Problemen worden opgelost door de mensen die er het dichtst bij staan, met een leraar, niet door specialisten voor hen.",
        },
        {
          term: "Kaizen promotion office",
          def: "Een centraal team van verbeterspecialisten; nuttig om te starten, schadelijk als het voor de lijn verbetert.",
        },
      ],
    },
  ],
};
