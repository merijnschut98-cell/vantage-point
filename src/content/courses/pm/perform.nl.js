// pm.perform (Nederlands): sturen op prestaties: het prestatiegesprek en gedrag, en ritme en systeem. De lessen over indicatoren staan in perf.kpis, die over doelen in perf.goals, die over spreiding in perf.variation; de rest verhuist module voor module.
export default {
  lessons: [
    {
      id: 'pm.perform.dialogue',
      gist: 'Een prestatiegesprek heeft drie stappen: feiten, oorzaak, afspraak; spring niet van een rood cijfer naar “beter je best doen”.',
      title: 'Het prestatiegesprek',
      pre: [
        {
          q: 'Het weekcijfer van een team is rood geworden, onder het doel op het bord. Waar hoort de eerste vraag in een goed prestatiegesprek over te gaan?',
          options: ['Wie verantwoordelijk is voor het cijfer en waarom het gemist is', 'Hoe snel het team het cijfer weer groen kan krijgen', 'Waarom niemand de daling de weken ervoor zag aankomen', 'Wat de data zegt: echte verandering of gewone week'],
          answer: 'Wat de data zegt: echte verandering of gewone week',
          why: 'Eerst eens worden over de feiten. Over oorzaken of schuld praten voordat je weet of er echt iets veranderd is, verspilt het overleg.',
        },
      ],
      teach: [
        'Een prestatiegesprek is een kort, vast gesprek over de cijfers tussen een leidinggevende en het team of de persoon die er eigenaar van is; op teamniveau vaak wekelijks, 15 tot 30 minuten. Het heeft drie stappen: feiten, oorzaak, afspraak.\n\nDe meeste overleggen slaan het midden over en springen van een rood cijfer, een cijfer onder het doel, naar “beter je best doen”.',
        'Feiten. Wat laat het cijfer zien, tegen welk doel, over welke periode? Is het een echte verandering of een gewone week?\n\nKijk naar de trend, zes tot acht punten in plaats van één. Word het eerst eens over de feiten voordat je het over het waarom hebt. Wordt de data betwist, los dan eerst de data op, anders wordt het overleg een discussie over de data.',
        'Oorzaak. Stel een open vraag, een vraag waar je geen ja of nee op kunt zeggen: “Wat gebeurde er in de weken die goed gingen?” “Waar bleven de klussen hangen?” Ga kijken als het kan.\n\nHoud een eenmalige oorzaak, die niet terugkomt, zoals een storm, apart van een patroon, een oorzaak die steeds terugkomt, zoals materiaal dat elke maandag te laat is. Ligt de eerste verklaring buiten de invloed van het team, accepteer dat deel en vraag welk deel er wel binnen lag.',
        'Een afspraak sluit het gesprek af: één of twee acties, elk met een eigenaar, een datum en een manier om te zien of het gewerkt heeft. Begin de volgende keer met die acties.\n\nDe toon: hard op de cijfers, zacht op de mensen. Het doel is leren wat je moet doen, niet uitzoeken wie de schuld heeft. De vaardigheden daarachter staan in Mensen leiden (Feedback die aankomt).',
        'Wat je ziet misgaan: het overleg wordt een statusrondje waarin iedereen zijn cijfers voorleest; acties stapelen zich op zonder eigenaar; de leidinggevende beantwoordt zijn eigen vragen. Een goede gewoonte: de eigenaar van het cijfer praat eerst, de leidinggevende als laatste.\n\nIn de praktijk verschillen de meningen over openbaar of onder vier ogen: een rood cijfer op een teambord is open, maar de prestatie van één persoon bespreek je apart.\n\nEen scherpe vraag: “Wat spraken we de vorige keer af, en werkte het?”',
      ],
      example: {
        kind: 'worked',
        text: 'Een netbeheerder, weekoverleg met ploegleider Mark. Doel: 85% van de klussen start op de geplande dag. De laatste vier weken: 84, 86, 83 en 70%. Vorige week stonden er 40 klussen gepland en 12 daarvan startten niet op de geplande dag. Mark begint met: “Dat was het weer. Daar konden we niks aan doen.”\n\nFeiten: 70% (28 van de 40) ligt duidelijk onder de normale 83 tot 86%, dus het is de moeite waard om te bespreken.\n\nOorzaak: je vraagt hoe de 12 gemiste klussen verdeeld zijn. Mark zoekt het uit: 5 kwamen door de storm, 7 doordat het materiaal niet klaar was. Je accepteert de storm als eenmalig en richt je op het deel dat wel binnen de invloed van het team ligt, het materiaal.\n\nAfspraak: Mark checkt elke donderdag met het magazijn het materiaal voor de klussen van volgende week. Het volgende overleg begint met hoe die check ging.',
      },
      said: 'Wat je hoort in projecten: “Voordat we het over het waarom hebben: zijn we het eens over wat de cijfers zeggen?”',
      recall: [
        {
          q: 'Wat is de volgorde van de drie stappen in een prestatiegesprek?',
          options: ['Oorzaak, feiten, afspraak', 'Feiten, oorzaak, afspraak', 'Afspraak, feiten, oorzaak', 'Feiten, afspraak, oorzaak'],
          answer: 'Feiten, oorzaak, afspraak',
          why: 'Je wordt het eens over wat er gebeurde, dan waarom, dan wat je gaat doen. Sla je de oorzaak over, dan krijg je acties die niks oplossen.',
        },
        {
          q: 'Welke van deze is een goede afspraak aan het eind van een prestatiegesprek?',
          options: ['“We gaan volgende week allemaal beter ons best doen en letten goed op de planning”', '“Mark checkt op donderdag het materiaal met het magazijn; volgende week evalueren we”', '“Iedereen let vanaf de dienst van morgen beter op de planning van de klussen”', '“We hebben het er in het maandoverleg weer over, met het hele team erbij”'],
          answer: '“Mark checkt op donderdag het materiaal met het magazijn; volgende week evalueren we”',
          why: 'Er zit een eigenaar, een moment en een manier om te checken of het werkt in. De andere hebben niks daarvan.',
        },
        {
          q: 'Een teamleider schuift een gemist doel helemaal af op iets buiten de invloed van zijn team. Wat is de beste reactie?',
          options: ['Het accepteren en snel doorgaan naar het volgende cijfer op het bord', 'Zeggen dat het als een smoes klinkt en vragen of hij beter zijn best doet', 'Het deel van buiten accepteren, en vragen welk deel het team kon beïnvloeden', 'Escaleren naar zijn leidinggevende, die kan beoordelen of het klopt'],
          answer: 'Het deel van buiten accepteren, en vragen welk deel het team kon beïnvloeden',
          why: 'Een echte oorzaak van buiten ontkennen kost vertrouwen. Vragen naar het deel van binnen houdt het gesprek bij wat het team kan veranderen.',
        },
        {
          q: 'Vorige week stonden er 40 klussen gepland en startten er 30 op de geplande dag. Van de 10 klussen die dat niet deden, werden er 4 opgehouden door het weer en 6 door ontbrekend materiaal. Welk deel van de gemiste klussen kwam door ontbrekend materiaal, in %?',
          number: 60,
          tolerance: 0.5,
          unit: '%',
          hint: 'Deel de klussen die door ontbrekend materiaal misliepen door alle gemiste klussen, niet door alle geplande.',
          why: '6 van de 10 gemiste klussen: 6 / 10 = 60%.',
        },
      ],
      situation: {
        scene: 'Je begeleidt het maandelijkse prestatieoverleg bij een onderdelenfabrikant. De leverbetrouwbaarheid van één waardestroom (value stream: alle stappen die één productfamilie doorloopt, van order tot verzending) is gezakt van 92% naar 81%. De plantmanager draait zich waar iedereen bij is naar de teamleider: “Dit is onacceptabel. Wat ga je eraan doen?” De teamleider valt stil.',
        ask: 'Wat zeg je als begeleider?',
        model: 'Ik zou rustig ingrijpen: “Zullen we eerst kijken wat de data laat zien? Dan komen we daarna bij de acties.” Ik zou de trend laten zien en vragen of de daling over de hele maand verspreid zit of in één week. Dan stel ik de teamleider open vragen over waar orders zijn blijven hangen. En ik zou afsluiten met een of twee acties, elk met een eigenaar en een datum, die we volgende maand als eerste bespreken.',
        rubric: [
          'Brengt het overleg terug naar de feiten zonder de plantmanager aan te vallen',
          'Stelt open vragen over de oorzaak voordat het over acties gaat',
          'Sluit af met concrete acties met eigenaar en datum',
        ],
        pushback: {
          lines: [
            'Ik heb geen proceslesje nodig. Ik wil weten wie dit gaat oplossen.',
            'We kijken al maanden naar data. Het wordt tijd voor consequenties.',
          ],
          model: 'Helder, je wilt een eigenaar, en die heb je voordat we deze kamer uitgaan. Geef ons tien minuten om te vinden waar de orders bleven hangen, zodat die eigenaar het goede oplost. Slaan we dat over, dan zitten we hier volgende maand met hetzelfde cijfer. Ik schrijf de actie, de eigenaar en de datum op, en daar openen we het volgende overleg mee.',
          rubric: [
            'Erkent zijn behoefte aan een eigenaar en aan snelheid',
            'Herhaalt waarom tien minuten voor de oorzaak ertoe doen',
            'Zegt toe dat er in dit overleg een actie met eigenaar en datum komt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een goed prestatiegesprek voert als een cijfer rood is geworden.',
      terms: [
        { term: 'Prestatiegesprek', def: 'Een kort, vast gesprek over de cijfers: feiten, oorzaak, afspraak.' },
        { term: 'Open vraag', def: 'Een vraag waar je geen ja of nee op kunt zeggen, zoals “Waar bleven de klussen hangen?”' },
        { term: 'Eenmalige oorzaak', def: 'Een oorzaak die niet terugkomt, zoals een storm, in tegenstelling tot een patroon.' },
        { term: 'Patroon', def: 'Een oorzaak die steeds terugkomt, zoals materiaal dat elke maandag te laat is.' },
        { term: 'Afspraak', def: 'Een actie met een eigenaar, een datum en een manier om te checken of het gewerkt heeft.' },
      ],
    },
    {
      id: 'pm.perform.gaming',
      gist: 'Zodra een maatstaf een doel wordt, is het geen goede maatstaf meer: mensen laten het cijfer bewegen zonder te verbeteren wat het toont.',
      title: 'Gaming en verkeerde prikkels',
      pre: [
        {
          q: 'Een klantenservice wordt beloond voor een korte gemiddelde gespreksduur. Wat is een waarschijnlijke bijwerking?',
          options: ['Medewerkers hangen te vroeg op, dus klanten bellen terug', 'Klanten worden beter geholpen, omdat medewerkers sneller ter zake komen', 'Er bellen minder klanten, omdat antwoorden sneller te krijgen zijn', 'Er verandert weinig, omdat medewerkers de beloning negeren'],
          answer: 'Medewerkers hangen te vroeg op, dus klanten bellen terug',
          why: 'De goedkoopste manier om gesprekken korter te maken, is ze eerder beëindigen. Het cijfer wordt beter terwijl de service slechter wordt.',
        },
      ],
      teach: [
        'De wet van Goodhart gaat terug op econoom Charles Goodhart (1975), die waarschuwde dat een statistiek die je gebruikt om te sturen zich anders gaat gedragen. De zin die iedereen citeert is van antropoloog Marilyn Strathern (1997): “Zodra een maatstaf een doel wordt, is het geen goede maatstaf meer.”\n\nZet druk op één cijfer en mensen vinden de goedkoopste manier om het te bewegen. Dat is gaming: het cijfer laten bewegen zonder te verbeteren wat het moest laten zien.',
        'Bekende vormen: werk, kosten of fouten net buiten de gemeten periode of scope schuiven; de krenten uit de pap halen (cherry-picking), de makkelijke klussen doen om een aantal te halen en de lastige laten liggen; de definitie veranderen van wat meetelt; en sjoemelen met de data.\n\nEen verkeerde prikkel (perverse incentive) is een beloning die het tegenovergestelde uitlokt van wat je wilde. Steve Kerr beschreef het in 1975: “On the Folly of Rewarding A, While Hoping for B”, oftewel A belonen en op B hopen.',
        'Het schoolvoorbeeld is Wells Fargo. Onder agressieve verkoopdoelen openden medewerkers rekeningen waar klanten nooit om hadden gevraagd: zo’n 1,5 miljoen betaal- en spaarrekeningen en 565.000 creditcards volgens de toezichthouders in 2016, later geschat op tot 3,5 miljoen rekeningen. De bank betaalde in 2016 185 miljoen dollar aan boetes, en in 2020 nog eens 3 miljard dollar om strafzaken en civiele zaken te schikken.\n\nNiemand ontwierp fraude; de doelen en de druk maakten het de makkelijkste manier om goed voor de dag te komen.',
        'Hoe je het herkent: het cijfer wordt beter, maar niks eromheen.\n\nPlotselinge sprongen vlak voor de deadline. Resultaten die zich net boven de grenswaarde ophopen, de lijn tussen rood en groen. Gekoppelde cijfers die de verkeerde kant op gaan, zoals leverbetrouwbaarheid omhoog terwijl de klachten ook stijgen. En vraag het op de vloer: “Wat doen mensen om dit cijfer groen te krijgen?”',
        'Voorkomen: zet indicatoren in paren, houd sommige cijfers alleen om van te leren, zonder bonus eraan, pas de definitie aan als je gaming ziet, en kijk naar het werk zelf. Gaming komt meestal niet van slechte mensen; het is een redelijk antwoord op een slecht ontworpen systeem, dus pak eerst het systeem aan.\n\nDeskundigen discussiëren of bonussen überhaupt aan losse KPI’s moeten hangen. Een scherpe vraag: “Als je dit cijfer wilde halen zonder iets te verbeteren, hoe zou je dat doen?”',
      ],
      example: {
        kind: 'worked',
        text: 'Een netbeheerder koppelt een teambonus aan “aandeel storingen binnen 4 uur verholpen”. In één kwartaal gaat dat van 88% naar 97%. In hetzelfde kwartaal stijgt het aantal storingen dat binnen 30 dagen op hetzelfde adres terugkomt van 6 naar 14 per 100 verholpen storingen.\n\nHet vermoeden: de klok wordt stilgezet met tijdelijke oplossingen. De stroom is snel terug, maar de echte reparatie blijft liggen of gebeurt niet.\n\nCheck het, beschuldig niet: je legt de verholpen storingen naast de vervolgwerkorders (de klussen die worden aangemaakt om een reparatie af te maken), en vraagt ploegen wat ze doen om de 4 uur te halen.\n\nPas dan het systeem aan: koppel het 4-uurscijfer aan terugkerende storingen binnen 30 dagen, en stel voor de bonus los te maken van dat ene cijfer. Hoe dezelfde druk het werk zelf kan beschadigen, is de volgende les.',
      },
      said: 'Wat je hoort in projecten: “Dat cijfer is heel snel heel veel beter geworden. Wat moesten mensen doen om het groen te krijgen?”',
      recall: [
        {
          q: 'Wat zegt de wet van Goodhart, in de formulering die de meeste mensen citeren?',
          options: ['Wat gemeten wordt, wordt gedaan, dus meet wat ertoe doet', 'Zodra een maatstaf een doel wordt, is het geen goede maatstaf meer', 'Het grootste deel van de resultaten komt uit een paar oorzaken', 'Werk dijt uit tot de tijd die ervoor beschikbaar is vol is'],
          answer: 'Zodra een maatstaf een doel wordt, is het geen goede maatstaf meer',
          why: 'Druk op een cijfer stuurt gedrag naar het cijfer, en dan laat het niet meer zien wat het moest laten zien.',
        },
        {
          q: 'Welk patroon is een waarschuwing voor gaming?',
          options: ['Resultaten schommelen willekeurig rond het gemiddelde', 'Resultaten hopen zich op net boven de grens', 'Het cijfer verbetert langzaam over een paar maanden', 'Twee gekoppelde cijfers verbeteren samen'],
          answer: 'Resultaten hopen zich op net boven de grens',
          why: 'Natuurlijke resultaten zijn gespreid. Een ophoping net boven de lijn wijst erop dat mensen op de lijn zelf sturen.',
        },
        {
          q: 'Je vermoedt dat een team een KPI aan het gamen is. Welke reactie pakt de oorzaak aan?',
          options: ['Het team schriftelijk waarschuwen dat gaming voortaan wordt bestraft', 'De maatstaf herontwerpen en koppelen aan een cijfer dat de bijwerking toont', 'Een tweede bonus invoeren die eerlijk rapporteren van het cijfer beloont', 'Helemaal stoppen met dit cijfer meten tot het team zich gedraagt'],
          answer: 'De maatstaf herontwerpen en koppelen aan een cijfer dat de bijwerking toont',
          why: 'Gaming is meestal een redelijke reactie op een slecht ontworpen systeem. Verander je het systeem, dan verdwijnt de reden ervoor.',
        },
        {
          q: 'Voordat er een bonus aan de hersteltijd hing, kwamen 6 van elke 100 verholpen storingen binnen 30 dagen op hetzelfde adres terug. Na de bonus waren dat er 14 van elke 100. Met hoeveel procentpunt steeg dit terugkeerpercentage?',
          number: 8,
          tolerance: 0.1,
          unit: 'procentpunt',
          hint: 'Trek het oude terugkeerpercentage af van het nieuwe; beide zijn geteld per honderd verholpen storingen.',
          why: 'Van 6% naar 14% is een stijging van 14 − 6 = 8 procentpunt. (Relatief is dat een stijging van zo’n 133%, daarom zeg je “procentpunt” om duidelijk te zijn.)',
        },
      ],
      situation: {
        scene: 'Bij een onderdelenfabrikant meldt de inkoopmanager trots dat de gemiddelde inkoopprijzen dit jaar 8% lager zijn, precies haar bonusdoel. Jij hebt ook gezien dat het aantal lijnstops door te late of verkeerde onderdelen van een nieuwe, goedkopere leverancier steeg van 3 naar 11 per maand.',
        ask: 'Hoe breng je dit in het managementoverleg?',
        model: 'Eerst zou ik de besparing erkennen: 8% is echt geld. Dan leg ik de twee cijfers naast elkaar: “In dezelfde periode gingen de lijnstops door te late of verkeerde onderdelen van 3 naar 11 per maand. Ik wil graag weten wat die stops kosten, zodat we het totaal zien.” En ik zou voorstellen om in de doelen van inkoop de inkoopprijs te koppelen aan de leverbetrouwbaarheid van leveranciers.',
        rubric: [
          'Erkent het resultaat zonder iemand te beschuldigen',
          'Zet de bijwerking met data naast het cijfer',
          'Stelt voor de indicator te koppelen, zodat het systeem verandert',
        ],
        pushback: {
          lines: [
            'Lijnstops zijn het probleem van productie. Inkoop heeft precies gedaan wat er gevraagd werd.',
            'Je zet mijn afdeling te kijk waar het hele managementteam bij zit.',
          ],
          model: 'Je hebt gedaan wat het doel vroeg, en dat is nou juist het punt: het doel keek alleen naar de prijs. Ik geef inkoop niet de schuld; het systeem beloont één cijfer. Als we de lijnstops op geld zetten, zien we de totale kosten van de leverancierskeuze. Zullen we voor het volgende overleg samen die kosten uitrekenen, zodat jij het hele plaatje presenteert?',
          rubric: [
            'Erkent dat ze haar doel heeft gehaald en geen schuld heeft',
            'Herhaalt dat het probleem het eenzijdige doel is',
            'Stelt voor eerst samen de totale kosten uit te rekenen',
          ],
        },
      },
      sayIt: 'Leg een plantmanager in 60 seconden de wet van Goodhart uit, met één voorbeeld van hoe een KPI gegamed kan worden.',
      terms: [
        { term: 'Wet van Goodhart', def: 'Zodra een maatstaf een doel wordt, is het geen goede maatstaf meer (Goodhart 1975, in de formulering van Strathern uit 1997).' },
        { term: 'Gaming', def: 'Een cijfer laten bewegen op een manier die niet verbetert wat het moest laten zien.' },
        { term: 'Krenten uit de pap halen', def: 'De makkelijke gevallen doen om een aantal te halen, en de lastige laten liggen.' },
        { term: 'Verkeerde prikkel', def: 'Een beloning die gedrag uitlokt dat het tegenovergestelde is van wat bedoeld was.' },
        { term: 'Grenswaarde', def: 'De lijn tussen rood en groen bij een KPI; resultaten die zich net daarboven ophopen zijn een waarschuwing.' },
      ],
    },
    {
      id: 'pm.perform.campbell',
      gist: 'Hoe meer een cijfer voor belangrijke besluiten dient, hoe groter de druk het te vervalsen; houd cijfers waar je meer van wilt weg van beloning.',
      title: 'Meten om te leren of om te oordelen',
      pre: [
        {
          q: 'Een fabriek betaalt een teambonus voor elke maand zonder registreerbaar ongeval (een letsel dat ernstig genoeg is om wettelijk te registreren). Wat is het grootste risico?',
          options: ['Mensen nemen minder risico, dus de productie gaat trager', 'De bonus wordt een vast deel van het loon en verliest zijn werking', 'Teams gaan met elkaar concurreren in plaats van elkaar te helpen', 'Ongevallen worden niet gemeld, dus het cijfer flatteert'],
          answer: 'Ongevallen worden niet gemeld, dus het cijfer flatteert',
          why: 'De goedkoopste manier om de bonus te houden is ongevallen uit de registratie houden. Het cijfer verbetert; de risico’s blijven.',
        },
      ],
      teach: [
        'De wet van Campbell komt van sociaal wetenschapper Donald T. Campbell, uit een paper uit het midden van de jaren zeventig, gepubliceerd in 1979: hoe meer een cijfer wordt gebruikt voor belangrijke besluiten, hoe meer het bloot staat aan druk om het te vervalsen, en hoe meer het juist het werk verstoort dat het moest volgen.\n\nDe wet van Goodhart, uit de vorige les, zegt dat het cijfer zijn betekenis verliest. Campbell voegt toe dat het werk zelf slechter wordt.',
        'Veiligheid laat het duidelijk zien. Een bonus voor maanden zonder ongeval kan mensen ertoe brengen letsel te verzwijgen of als EHBO-geval te registreren. In een memo uit 2012 waarschuwde OSHA, de Amerikaanse toezichthouder op arbeidsveiligheid, dat beloningen waarvan het verlies een redelijke werknemer ervan weerhoudt een ongeval te melden, onder de Amerikaanse wet onrechtmatige discriminatie kunnen zijn.\n\nErger: ook een bijna-ongeval, een voorval waarbij iemand gewond had kunnen raken, wordt dan niet meer gemeld. De fabriek verliest haar vroege waarschuwingen juist als ze zich het veiligst waant.',
        'Robert Austin (Measuring and Managing Performance in Organizations, 1996) onderscheidt twee toepassingen van hetzelfde cijfer. Informatief meten is om te leren over het proces en het te verbeteren. Motiverend meten is om mensen te belonen of te straffen.\n\nOmdat bijna geen maatstaf alles dekt wat ertoe doet, nodigt motiverend gebruik mensen uit de maatstaf te dienen in plaats van het werk. Besluit welke toepassing een cijfer heeft, en zeg het hardop.',
        'Ontwerp om te leren. Houd cijfers waar je er meer van wilt weg van beloning: gemelde bijna-ongevallen, fouten die het team zelf vond, geëscaleerde problemen. Bedank mensen voor het aantal in plaats van het te bestraffen.\n\nLet op paren: dalen de bijna-ongevallen samen met de ongevallen, vermoed dan stilte, geen veiligheid. En gebruik voorlopende veiligheidscijfers, zoals gelopen veiligheidsrondes en afgeronde acties, naast het achterlopende aantal ongevallen.',
        'Een meldcultuur, waarin mensen problemen vroeg melden omdat dat veilig en nuttig is, kost jaren om op te bouwen en één openbare afrekening om te breken.\n\nDeskundigen discussiëren of één cijfer beide toepassingen kan dienen; veel fabrieken houden een paar cijfers om te beoordelen en veel meer alleen om te leren.\n\nEen scherpe vraag: “Als iemand morgen een probleem meldt, zet dit cijfer hem dan in een slecht daglicht?”',
      ],
      example: {
        kind: 'faded',
        text: 'Een metaalbedrijf heeft bij de poort een bord dat de dagen zonder verzuimongeval telt, en een teambonus bij elke 100 dagen. In twee jaar daalden de registreerbare ongevallen van 9 naar 2 per jaar. In dezelfde periode stegen de EHBO-gevallen in het logboek van 30 naar 55, en daalden de gemelde bijna-ongevallen van 120 naar 40 per jaar. Het aantal mensen en uren bleef gelijk.',
        ask: 'Wat lees je in deze cijfers, en wat stel je voor?',
        reveal: 'Het patroon wijst eerder op stilte dan op veiligheid: stijgende EHBO-gevallen terwijl de registreerbare ongevallen dalen, wijzen op letsel dat lager wordt ingeschaald, en de daling in bijna-ongevallen op mensen die niet meer melden. Controleer een steekproef van EHBO-gevallen met de veiligheidskundige, en vraag mensen vertrouwelijk wat er gebeurt als ze iets melden.\n\nStel voor de bonus los te maken van het aantal ongevallen, teams te bedanken voor gemelde bijna-ongevallen, en voorlopende cijfers, zoals veiligheidsrondes en afgeronde acties, naast de ongevallen op het bord te zetten.',
      },
      said: 'Wat je hoort in projecten: “Sinds de bonus waren onze veiligheidscijfers nog nooit zo goed. Gek genoeg voelt de vloer niet veiliger.”',
      recall: [
        {
          q: 'Wat voegt de wet van Campbell toe aan de wet van Goodhart?',
          options: ['Cijfers moeten maar één keer per jaar worden gerapporteerd om betrouwbaar te blijven', 'Maatschappelijke cijfers zijn binnen een fabriek niet betrouwbaar te meten', 'Een cijfer wordt betrouwbaarder zodra het aan beloning is gekoppeld', 'De druk bederft ook het werk dat het cijfer moest volgen'],
          answer: 'De druk bederft ook het werk dat het cijfer moest volgen',
          why: 'Goodhart: het cijfer verliest zijn betekenis. Campbell: ook het werk dat het volgt, raakt vervormd.',
        },
        {
          q: 'Een fabriek meldde vorig jaar 120 bijna-ongevallen en dit jaar 40, met dezelfde mensen en uren. Met hoeveel procent daalde het melden van bijna-ongevallen?',
          number: 66.7,
          tolerance: 0.5,
          unit: '%',
          hint: 'Deel de daling door het aantal van vorig jaar, niet door dat van dit jaar.',
          why: '120 − 40 = 80 meldingen minder; 80 / 120 = 0,667, een daling van zo’n 66,7%.',
        },
        {
          q: 'Een manager gebruikt een cijfer om het proces te leren kennen en te verbeteren, niet om mensen te belonen of te straffen. Welke toepassing van meten is dat in de woorden van Austin?',
          options: ['Motiverend meten', 'Benchmarkend meten', 'Informatief meten', 'Toezichthoudend meten'],
          answer: 'Informatief meten',
          why: 'De andere toepassing, motiverend meten, beloont of straft mensen met het cijfer.',
        },
        {
          q: 'Welk cijfer houd je weg van bonussen, zodat mensen blijven melden?',
          options: ['Gemaakte stuks per dienst door het team', 'Bijna-ongevallen gemeld door de teams', 'Energiekosten per ton product van het team', 'Orderregels op tijd verzonden door het team'],
          answer: 'Bijna-ongevallen gemeld door de teams',
          why: 'Daarvan wil je er juist meer gemeld zien. Elke straf of bonus op het aantal leert mensen hun mond te houden.',
        },
      ],
      situation: {
        scene: 'De concerndirecteur veiligheid van een verpakkingsbedrijf wil “dagen zonder ongeval” op elk tier 1-bord, met een maandelijkse ranglijst van alle fabrieken. De plantmanager van één fabriek vraagt wat jij ervan vindt voordat hij haar antwoordt.',
        ask: 'Wat adviseer je hem?',
        model: 'Ik zou zeggen dat de bedoeling goed is, maar dat een ranglijst op ongevallen stilte uitlokt: fabrieken en teams gaan wedijveren in niet melden. Ik zou voorstellen dat hij ongevallen eerlijk aan het concern blijft rapporteren, maar op de tier 1-borden voorlopende cijfers voorstelt, zoals gemelde bijna-ongevallen en afgeronde veiligheidsacties, zonder ranglijst. En aanbieden het melden van bijna-ongevallen tussen fabrieken te vergelijken als teken van een gezonde meldcultuur.',
        rubric: [
          'Steunt het doel en benoemt het risico van ondermelding',
          'Scheidt eerlijk rapporteren aan het concern van sturen op de vloer',
          'Stelt voorlopende veiligheidscijfers voor zonder ranglijst',
        ],
        pushback: {
          lines: [
            'Ze is een collega van mijn baas. Ik kan haar niet zomaar zeggen dat het idee van het concern fout is.',
            'Zonder ranglijst nemen fabrieken veiligheid niet serieus.',
          ],
          model: 'Je hoeft het niet fout te noemen; je kunt aanbieden een versie in jouw fabriek te testen. Rangschik op iets waar je meer van wilt, zoals gemelde bijna-ongevallen en afgeronde acties, en houd het aantal ongevallen eerlijk en zonder ranglijst. Dan laat je haar na drie maanden zien wat de borden je vertellen. Zal ik het pilotvoorstel van één pagina voor je schrijven?',
          rubric: [
            'Erkent de politieke positie waarin hij zit',
            'Herhaalt waarom een ranglijst op ongevallen averechts werkt',
            'Biedt een pilot als concrete volgende stap waarbij niemand gezichtsverlies lijdt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden de wet van Campbell uit, met één voorbeeld uit de veiligheid in een fabriek.',
      terms: [
        { term: 'Wet van Campbell', def: 'Hoe meer een cijfer wordt gebruikt voor belangrijke besluiten, hoe meer het wordt vervalst en hoe meer het het werk verstoort dat het volgt (Campbell, 1979).' },
        { term: 'Bijna-ongeval', def: 'Een voorval waarbij iemand gewond had kunnen raken maar dat niet gebeurde; een vroege waarschuwing die je gemeld wilt zien.' },
        { term: 'Informatief meten', def: 'Een cijfer gebruiken om te leren over het proces en het te verbeteren (Austin, 1996).' },
        { term: 'Motiverend meten', def: 'Een cijfer gebruiken om mensen te belonen of te straffen; lokt vervorming uit als de maatstaf onvolledig is (Austin, 1996).' },
        { term: 'Meldcultuur', def: 'Een werkplek waar mensen problemen en bijna-ongevallen vroeg melden omdat dat veilig en nuttig is.' },
      ],
    },
    {
      id: 'pm.perform.coach',
      gist: 'De eerste reactie van de leidinggevende op rood bepaalt of mensen blijven melden; observeer als coach eerst, geef dan onder vier ogen feedback.',
      title: 'De leidinggevende coachen in het overleg',
      pre: [
        {
          q: 'In de studie van Amy Edmondson naar verpleegteams in ziekenhuizen meldden de betere teams meer medicatiefouten. Wat was haar verklaring?',
          options: ['De betere teams hadden meer nieuwe verpleegkundigen op hun afdeling', 'De betere teams draaiden langere diensten met meer patiënten', 'Hun leidinggevenden telden fouten strenger dan anderen', 'Ze durfden fouten te melden, dus kwamen er meer boven'],
          answer: 'Ze durfden fouten te melden, dus kwamen er meer boven',
          why: 'Waarschijnlijk maakten ze niet meer fouten; ze meldden er meer, omdat dat veilig was.',
        },
      ],
      teach: [
        'Psychologische veiligheid is, in de definitie van Amy Edmondson uit 1999, de gedeelde overtuiging dat het team veilig is om interpersoonlijk risico te nemen: je uitspreken, een fout toegeven, met een rood cijfer komen. Haar eerdere ziekenhuisstudie vond dat de betere verpleegteams meer medicatiefouten meldden, kennelijk omdat ze zich daar veilig genoeg voor voelden.\n\nIn een prestatieoverleg bepaalt de eerste reactie van de leidinggevende op rood of er rood blijft verschijnen.',
        'Observeer voordat je coacht. Kijk in het overleg van een plantmanager wie het meest praat, hoeveel vragen hij stelt tegenover hoeveel uitspraken hij doet, wat zijn eerste woorden zijn bij een rood cijfer (“Wie?” of “Wat is er gebeurd?”), en of iemand met een probleem komt dat nog niet op het bord staat.\n\nEen simpel observatieformulier werkt: turf zijn vragen en uitspraken, en noteer zijn eerste woorden bij elk rood cijfer.',
        'Geef feedback onder vier ogen en kort erna, over specifiek gedrag en het effect ervan: “Toen lijn 2 rood stond, was je eerste vraag wie er in de dienst zat. Daarna bracht niemand meer een probleem in.” Vraag dan wat hij wilde bereiken.\n\nDe basis staat in Mensen leiden (Feedback die aankomt); je uitspreken tegenover iemand die hoger staat in Onderhandelen en voet bij stuk houden (Het oneens zijn met iemand die hoger staat).',
        'Spreek één gedrag af om te proberen, niet vijf. Bijvoorbeeld: bij elk rood cijfer is zijn eerste vraag “Wat weten we tot nu toe?” Spreek een klein signaal af dat je in het overleg mag geven, en kijk na twee weken samen terug.\n\nDoe het zelf voor als je begeleidt. Leiderstandaardwerk, in Landen (Leiderstandaardwerk en de gembawalk), zet hem in deze overleggen; jouw coaching zorgt dat die tijd telt.',
        'Wat misgaat: de consultant wordt de lijfwacht of de criticus van de leidinggevende; feedback waar zijn team bij staat; alleen de junioren worden gecoacht.\n\nSommigen vinden dat veiligheid lagere normen betekent. Edmondson is het daar niet mee eens: zij combineert veel veiligheid met hoge normen. Haar vier zones en haar gereedschap voor leidinggevenden staan in Mensen leiden (Psychologische veiligheid opbouwen).\n\nEen scherpe vraag aan de leidinggevende: “Wat zijn mensen je na het vorige overleg niet meer gaan vertellen?”',
      ],
      example: {
        kind: 'faded',
        text: 'Je zit bij het wekelijkse overleg van de plantmanager van een kunststoffabriek met zijn afdelingshoofden. In 30 minuten turf je 42 uitspraken en 6 vragen van hem. Bij beide rode KPI’s zijn zijn eerste woorden: “Wie zat er in die dienst?” Geen enkel afdelingshoofd brengt een probleem in dat nog niet op het bord staat. Na afloop vraagt hij je: “Goed overleg, toch?”',
        ask: 'Hoe geef je hem feedback, en wat stel je voor?',
        reveal: 'Vraag eerst hoe hij het zelf zag, en geef dan onder vier ogen de feiten: “Ik telde 42 uitspraken en 6 vragen van jou. Bij beide rode cijfers was je eerste vraag wie er in de dienst zat. Daarna bracht niemand nog iets nieuws in.” Vraag wat hij van het overleg wil; de meeste leidinggevenden zeggen dat ze problemen vroeg willen horen.\n\nStel één verandering voor: bij elk rood cijfer is zijn eerste vraag “Wat weten we tot nu toe?”, en volgende week turf je opnieuw.',
      },
      said: 'Wat je hoort in projecten: “Mijn deur staat altijd open. Er komt nooit iemand met problemen, dus het gaat kennelijk goed.”',
      recall: [
        {
          q: 'In 30 minuten van het overleg van een plantmanager turf je 42 uitspraken en 6 vragen van hem. Welk deel van zijn bijdragen waren vragen, in %?',
          number: 12.5,
          tolerance: 0.5,
          unit: '%',
          hint: 'Tel vragen en uitspraken op voor al zijn bijdragen, en neem dan het aandeel van de vragen.',
          why: '42 + 6 = 48 bijdragen; 6 / 48 = 0,125, dus 12,5% waren vragen.',
        },
        {
          q: 'Je wilt het teamklimaat beoordelen met het begrip psychologische veiligheid. Hoe definieerde Edmondson dat begrip?',
          options: ['Een record van een heel jaar zonder verzuimongeval in het team', 'Een afspraak dat niemand in het team op zijn resultaten wordt beoordeeld', 'De gedeelde overtuiging dat het team veilig is voor interpersoonlijk risico', 'Een afspraak dat doelen halverwege het jaar niet worden verhoogd voor het team'],
          answer: 'De gedeelde overtuiging dat het team veilig is voor interpersoonlijk risico',
          why: 'Het gaat om je uitspreken, fouten toegeven en problemen aankaarten, niet om lagere normen.',
        },
        {
          q: 'Wanneer geef je een plantmanager feedback op hoe hij het overleg leidde?',
          options: ['Onder vier ogen en snel, over specifiek gedrag en het effect', 'In het overleg zelf, zodat iedereen ziet dat de lat hoog ligt', 'Aan het eind van het project, als hoofdstuk in het eindrapport', 'Pas als hij er zelf om vraagt, zodat het niet opdringerig is'],
          answer: 'Onder vier ogen en snel, over specifiek gedrag en het effect',
          why: 'Onder vier ogen spaart zijn gezicht; kort erna houdt het geheugen vers; specifiek maakt het bruikbaar.',
        },
        {
          q: 'Je spreekt met een plantmanager één gedrag af voor het volgende overleg. Welke eerste vraag bij een rood cijfer zorgt dat mensen problemen blijven melden?',
          options: ['“Wie stond er op die dienst?”', '“Waarom heeft niemand dit gezien?”', '“Wie lost dit rode cijfer voor vrijdag op?”', '“Wat weten we tot nu toe?”'],
          answer: '“Wat weten we tot nu toe?”',
          why: 'Een vraag naar feiten nodigt uit tot informatie. “Wie?” en “waarom heeft niemand?” leren mensen het volgende rood te verbergen.',
        },
      ],
      situation: {
        scene: 'Je begeleidt het maandoverleg bij een metaalbedrijf. Als het uitvalcijfer van de perserij voor de derde maand rood is, zegt de plantmanager waar iedereen bij is tegen de teamleider: “Als dit nog een keer gebeurt, moeten we het over je functie hebben.” Na het overleg vraagt hij je: “Hoe deed ik het?”',
        ask: 'Wat antwoord je?',
        model: 'Ik zou eerlijk antwoorden, onder vier ogen: “Je maakte de urgentie duidelijk. En na die opmerking bracht niemand de rest van het overleg nog iets in, ook de teamleider niet, die waarschijnlijk weet waarom de uitval omhoog is.” Dan vraag ik wat hij wilde bereiken. Ik zou voorstellen dat hij volgende maand de rode regel opent met “Wat heb je tot nu toe gevonden?”, en dat hij de teamleider deze week een-op-een spreekt over steun.',
        rubric: [
          'Erkent zijn bedoeling en benoemt het effect van het specifieke gedrag',
          'Vraagt wat hij wilde bereiken',
          'Stelt één concreet gedrag en een gesprek onder vier ogen voor',
        ],
        pushback: {
          lines: [
            'Mensen hier hebben druk nodig. Zonder druk gebeurt er niks.',
            'Je bent een junior consultant. Ik leid al twintig jaar fabrieken.',
          ],
          model: 'Jij kent deze fabriek veel beter dan ik, en druk heeft zijn plek. Wat ik zag, is dat na die opmerking de informatie stopte, en informatie heb je nodig om te sturen. Probeer één maand: dezelfde lat, maar open de rode regel met een vraag. Helpt het niet, dan heb je niks verloren. Zal ik volgende maand weer turven?',
          rubric: [
            'Erkent zijn ervaring en de rol van druk',
            'Herhaalt het effect op informatie, die hij nodig heeft',
            'Stelt een proef van een maand voor met weinig risico en een manier om het te checken',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe de reactie van een leidinggevende op een rood cijfer bepaalt wat mensen hem de volgende keer vertellen.',
      terms: [
        { term: 'Psychologische veiligheid', def: 'De gedeelde overtuiging dat het team veilig is om interpersoonlijk risico te nemen, zoals een fout toegeven (Edmondson, 1999).' },
        { term: 'Observatieformulier', def: 'Een simpele turflijst van wat een leidinggevende in een overleg doet, zoals vragen tegenover uitspraken en eerste woorden bij een rood cijfer.' },
        { term: 'Interpersoonlijk risico', def: 'Iets doen in een team waardoor je dom, onkundig of negatief kunt overkomen, zoals een fout toegeven of met een rood cijfer komen.' },
        { term: 'Leiderstandaardwerk', def: 'Een vaste lijst van wat een leidinggevende dagelijks en wekelijks doet om het proces te checken, zoals overleggen bijwonen en over de vloer lopen.' },
      ],
    },
  ],
};
