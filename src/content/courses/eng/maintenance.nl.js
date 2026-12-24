// eng.maintenance (NL): Onderhoud als 4 onderwerpen × 4 niveaus: strategieën, TPM, werkvoorbereiding en reservedelen, onderhoud meten.
export default {
  lessons: [
    // Topic: Onderhoudsstrategieën
    {
      id: 'eng.maintenance.strategies',
      gist: 'Kies per asset de strategie naar wat de storing kost; laten stukgaan is prima als uitval goedkoop, veilig en snel te verhelpen is.',
      title: 'Vier onderhoudsstrategieën',
      pre: [
        {
          q: 'Op de bottleneck (de stap die de output van de fabriek bepaalt) loopt de trilling van een koelwaterpomp al maanden op. Valt het lager uit, dan staat de lijn dagen stil, en het reservedeel heeft zes weken levertijd. Wat is de verstandige aanpak?',
          options: ['Laten draaien tot hij stukgaat en dan reageren', 'De pomp jaarlijks op een vaste datum vervangen', 'De trilling in de gaten houden en de reparatie op tijd plannen', 'Doorlopen zonder de trilling te meten'],
          answer: 'De trilling in de gaten houden en de reparatie op tijd plannen',
          why: 'De storing is duur en geeft waarschuwing, dus je meet en plant de reparatie in een stop. Wachten kost dagen output, en vervangen op de kalender gooit misschien een pomp weg die nog goed is.',
        },
      ],
      parts: [
        {
          id: 'reactive',
          title: 'Laten stukgaan',
          teach: [
            'Correctief onderhoud, ook wel run-to-failure of storingsonderhoud: je repareert een machine pas als hij stuk is. Prima als uitval goedkoop en veilig is en niet op de bottleneck zit, de traagste stap die de output van de hele lijn bepaalt. Denk aan een armatuur, of een kleine motor met een reserve op de plank.\n\nAls standaard is het duur: een ongeplande reparatie kost volgens de vuistregel drie tot vijf keer dezelfde reparatie gepland, door spoedonderdelen, overwerk en gemiste productie.',
          ],
          why: ['Een ongeplande reparatie kost extra omdat alles in haast gebeurt: onderdelen worden direct besteld, mensen werken over en er gaat productie verloren zolang de machine stilstaat. Is de storing goedkoop en onschuldig, dan blijven die extra kosten klein.'],
          simpler: ['Denk aan het lampje van een zaklamp die je zelden gebruikt. Je controleert het niet elke week. Gaat het stuk, dan zet je er een nieuw in, dat kost weinig en niemand heeft er last van. Wachten tot het stukgaat is verstandig als falen bijna niets kost.'],
          ask: ['r2'],
        },
        {
          id: 'preventive',
          title: 'Vaste intervallen',
          teach: [
            'Preventief onderhoud gaat op tijd of gebruik: je onderhoudt of vervangt met een vast interval, hoe de conditie ook is. Tandwielkastolie elke 4.000 draaiuren, filters elke maand, V-snaren (rubberen aandrijfriemen) elk jaar.\n\nHet werkt voor onderdelen die duidelijk slijten door gebruik. Het is zonde als je goede onderdelen weggooit, en het heeft een risico: elke keer dat je een machine openmaakt, kun je er een fout in brengen, zoals vuil of een slecht gemonteerde afdichting.',
          ],
          why: ['Een vast interval kijkt niet naar de machine, dus je vervangt op een inschatting van de slijtage. Dat werkt bij onderdelen die gelijkmatig slijten, maar je opent ook machines die dat niet nodig hadden.'],
          simpler: ['Denk aan het ontkalken van een waterkoker op een vaste datum, wat de toestand ook is. De waterkoker blijft gezond, maar soms zat er nog geen kalk in, en bij elke demontage riskeer je een afdichting die daarna niet goed zit.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'condition',
          title: 'Meten en voorspellen',
          teach: [
            'Toestandsafhankelijk onderhoud: je meet de conditie en grijpt in als die over een grenswaarde (threshold) gaat, een grens die je vooraf afspreekt. Typische metingen zijn het trillingsniveau van een lager, een temperatuur, of slijtagedeeltjes in de olie.\n\nOp de vloer zie je een monteur die elke maand een ronde loopt met een handmeter, of draadloze sensoren op de lagerhuizen die elk uur een waarde sturen. Je maakt de machine pas open als de getallen dat zeggen.',
            'Predictief onderhoud gaat een stap verder: je gebruikt de trend om te voorspellen wanneer de grens bereikt wordt, en plant de reparatie in een geplande stop (planned stop), een moment dat de lijn toch al stilstaat.\n\nDat kost sensoren, software en analysetijd, dus het loont op kritische, dure assets: de hoofdaandrijving van een pers, een tandwielkast op de bottleneck, een vermogenstransformator. Experts waarschuwen voor de hype: sensoren op alles geven alarmen die niemand leest. De waarde zit in iemand die op de trend handelt.',
          ],
          why: [
            'Een meting laat de echte toestand van het onderdeel zien, dus je hoeft de slijtage niet te raden. De grenswaarde maakt van die meting een besluit om in te grijpen.',
            'Een trend is een meting die je steeds herhaalt. Trek je die door, dan zie je wanneer de grens bereikt wordt, en heb je tijd om onderdelen te bestellen en een stop te gebruiken die er toch al was.',
          ],
          simpler: [
            'Denk aan een autoband. Je wisselt de band niet op een vaste datum. Je kijkt af en toe naar het profiel en vervangt de band als het profiel onder het streepje is gesleten. De meting beslist, niet de kalender.',
            'Denk aan de regenvoorspelling in een weerapp. De app ziet waar de regenwolk heen trekt en zegt wanneer die bij je is, zodat je op tijd vertrekt of een jas meeneemt in plaats van onderweg nat te worden.',
          ],
          pictures: [
            {
              id: 'eng.maintenance.strategies.four',
              alt: 'Tabel met de vier onderhoudsstrategieën en wanneer elke past: correctief als uitval goedkoop en veilig is, preventief bij slijtage, toestandsafhankelijk bij een grenswaarde, predictief bij kritische assets.',
            },
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'choose',
          title: 'Kies per asset',
          teach: [
            'Je kiest een strategie per asset en per faalwijze (failure mode), de specifieke manier waarop iets kapotgaat (een versleten lager, een doorgebrande motorwikkeling). Die denkwijze heet RCM (reliability-centred maintenance); ze is ontstaan in de luchtvaart in de jaren zestig en zeventig: per faalwijze vraag je wat de storing kost en welke taak de moeite waard is.\n\nBij goede fabrieken is vaak 85% of meer van de uren gepland werk. Een scherpe vraag: welk deel van de uren van vorige maand was gepland, en welke assets slokten de ongeplande uren op?',
          ],
          why: ['Storingen verschillen in kosten en in waarschuwingssignalen, dus geen enkele strategie past bij elke machine. Je inspanning afstemmen per asset en faalwijze besteedt geld waar een storing pijn doet.'],
          simpler: ['Denk aan het onderhoud van een huis. De rookmelder krijgt regelmatig een druk op de testknop, het dak een blik na een storm en een gebarsten tegel vervang je gewoon als iemand het ziet. Elk onderdeel krijgt de zorg die past bij wat een uitval kost.'],
          example: {
            kind: 'worked',
            text: 'Een stansbedrijf heeft twee kandidaten. Eerst de hoofdtandwielkast van de bottleneckpers: €60.000 nieuw, 10 weken levertijd. Laten draaien tot hij stuk gaat legt de fabriek wekenlang stil: geen optie.\n\nPreventief reviseren (helemaal uit elkaar halen en opnieuw opbouwen) elke 2 jaar kost €25.000 en maakt een gezonde kast open. Een maandelijkse trillingsronde (een monteur die elke machine op een vaste ronde meet, €3.000 per jaar) plus elk kwartaal olieanalyse (€400 per jaar) ziet lagerschade maanden van tevoren; een lager wisselen in een gepland weekend kost €4.000. Keuze: toestandsafhankelijk.\n\nDan de transportbandmotoren op de inpaklijn: €400, reserves op voorraad, 15 minuten wisselen. Keuze: laten draaien tot hij stuk gaat.',
          },
          ask: ['r0'],
        },
      ],
      said: 'Wat engineers zeggen: “Die kast zit op de bottleneck met tien weken levertijd. Die laten we niet stukdraaien, die gaat op de trillingsronde.”',
      recall: [
        {
          q: 'Vorige maand werkte een team 1.200 uur, waarvan 300 uur ongepland storingswerk. Hoe groot was het geplande deel, vergeleken met de 85% die vaak voor goede fabrieken wordt genoemd?',
          options: ['Hoger: zo’n 95% van de uren was gepland', 'Lager: zo’n 75% van de uren was gepland', 'Gelijk: zo’n 85% van de uren was gepland', 'Dat is niet te vergelijken zonder de kosten van de klussen'],
          answer: 'Lager: zo’n 75% van de uren was gepland',
          why: '(1.200 − 300) / 1.200 = 75% gepland, tien punten onder de 85% die vaak voor goede fabrieken wordt genoemd.',
        },
        {
          q: 'Welk onderdeel leent zich het best voor preventief vervangen op tijd?',
          options: [
            'Een elektronisch onderdeel, zoals een ingangskaart van de PLC in de besturingskast',
            'Een V-snaar die gelijkmatig slijt en rekt',
            'Een frequentieregelaar (het elektronische kastje dat het toerental van een motor regelt)',
            'Een lichtscherm (een rij lichtstralen die de machine stopt als iemand erin grijpt)',
          ],
          answer: 'Een V-snaar die gelijkmatig slijt en rekt',
          why: 'Preventief vervangen werkt als een onderdeel duidelijk slijt door gebruik. Elektronica faalt meestal willekeurig, hoe oud ook.',
        },
        {
          q: 'Wanneer is laten draaien tot het stuk gaat een verstandige keuze?',
          options: ['Als de asset op de bottleneck van de lijn zit', 'Als de storing iemand in de buurt ernstig kan verwonden', 'Als uitval goedkoop, veilig en snel te verhelpen is', 'Als reserveonderdelen maanden levertijd hebben'],
          answer: 'Als uitval goedkoop, veilig en snel te verhelpen is',
          why: 'Dan kost het voorkomen van de storing meer dan de storing zelf.',
        },
        {
          q: 'Wat is het verschil tussen toestandsafhankelijk en predictief onderhoud?',
          hint: 'Bij allebei meet je iets aan de machine. Wat kun je met een reeks metingen nog meer dan kijken of de grens al bereikt is?',
          options: ['Predictief voorspelt wanneer de grens bereikt wordt', 'Het zijn twee namen voor hetzelfde', 'Toestandsafhankelijk doen operators, predictief engineers', 'Predictief vervangt de onderdelen met een vast interval, hoe hun staat ook is'],
          answer: 'Predictief voorspelt wanneer de grens bereikt wordt',
          why: 'Toestandsafhankelijk grijpt in als de grens overschreden is; predictief voorspelt dat moment uit de trend, zodat je de reparatie in een stop kunt plannen.',
        },
      ],
      practice: [
        {
          q: 'Welke van deze zijn nadelen van preventief onderhoud met een vast interval? Selecteer alles wat past.',
          kind: 'all',
          options: ['Het vraagt sensoren op de lagers', 'Goede onderdelen worden weggegooid', 'Het wacht op de storing voordat er gewerkt wordt', 'Een machine openmaken kan een fout veroorzaken, zoals vuil'],
          answers: ['Goede onderdelen worden weggegooid', 'Een machine openmaken kan een fout veroorzaken, zoals vuil'],
          why: 'Vervangen op de kalender gooit onderdelen weg die nog goed waren, en elke keer openmaken geeft kans op een montagefout. Sensoren horen bij toestandsafhankelijk werk, en wachten op de storing is correctief onderhoud.',
        },
        {
          q: 'Koppel elke strategie aan wat het werk in gang zet.',
          kind: 'match',
          pairs: [
            ['Correctief', 'Een storing'],
            ['Preventief', 'De kalender of de draaiuren'],
            ['Toestandsafhankelijk', 'Een meting over een grens'],
            ['Predictief', 'Een voorspelling van wanneer de grens bereikt wordt'],
          ],
          why: 'Correctief wacht op de storing, preventief volgt tijd of gebruik, toestandsafhankelijk volgt een meting over een grenswaarde, en predictief voorspelt het moment uit de trend.',
        },
      ],
      situation: {
        scene: 'Je bent bij een voedingsmiddelenfabriek. De onderhoudsmanager wil draadloze trillingssensoren op alle 140 motoren, à €900 per sensor (€126.000) plus een softwareabonnement. “Predictief is de toekomst,” zegt hij.',
        ask: 'Wat vraag je voordat het budget naar de plantmanager gaat?',
        model: 'Welke van die 140 motoren doen ons echt pijn als ze uitvallen: welke zitten op de bottleneck, of hebben geen reserve? Wat veroorzaakte vorig jaar onze stilstand, en hoeveel daarvan waren überhaupt motoren? Ik zou beginnen met de 15 meest kritische assets, daar de waarde aantonen, en de goedkope motoren met een reserve gewoon laten draaien tot ze stuk gaan.',
        rubric: ['Vraagt naar kritikaliteit (criticality): welke assets doen er echt toe als ze uitvallen', 'Vraagt wat vorig jaar de stilstand werkelijk veroorzaakte', 'Stelt voor klein te beginnen op kritische assets en de waarde te bewijzen'],
      },
      sayIt: 'Leg een plantmanager in 60 seconden de vier onderhoudsstrategieën uit en waarom je er niet één kiest voor de hele fabriek.',
      terms: [
        {
          term: 'Correctief onderhoud',
          def: 'Run-to-failure: bewust pas repareren na een storing. Breder (EN 13306): elke reparatie nadat een fout is ontdekt.',
        },
        {
          term: 'Preventief onderhoud',
          def: 'Onderhouden of vervangen met een vast interval in tijd of gebruik, hoe de conditie ook is.',
        },
        {
          term: 'Toestandsafhankelijk onderhoud',
          def: 'Ingrijpen als een gemeten conditie over een grens gaat.',
        },
        {
          term: 'Predictief onderhoud',
          def: 'Met de trend van een meting voorspellen wanneer de grens bereikt wordt, en de reparatie inplannen.',
        },
        {
          term: 'RCM',
          def: 'Reliability-centred maintenance: per faalwijze een taak kiezen op basis van de gevolgen.',
        },
      ],
    },
    {
      id: 'eng.maintenance.failure',
      gist: "Slechts zo'n 11% van de componenten slijt met de leeftijd; wat willekeurig faalt op schema vervangen vermindert de storingen niet en kan ze verhogen.",
      title: 'Hoe machines echt falen',
      pre: [
        {
          q: 'In de klassieke luchtvaartstudie van Nowlan en Heap (United Airlines, 1978): welk deel van de vliegtuigcomponenten had een duidelijke slijtageleeftijd, een leeftijd waarna de storingen oplopen?',
          options: ['Zo’n 85–95%', 'Zo’n 10–20%', 'Zo’n 60%', 'Zo’n 40%'],
          answer: 'Zo’n 10–20%',
          why: 'Maar zo’n 11% faalde door ouderdom; de meeste faalden vroeg in hun leven of willekeurig.',
        },
      ],
      parts: [
        {
          id: 'bathtub',
          title: 'De badkuipkromme',
          teach: [
            'Het schoolboekplaatje is de badkuipkromme (bathtub curve): een grafiek van de faalkans tegen de leeftijd. Eerst veel storingen (vroege uitval, ook wel kindersterfte: storingen kort na montage, door montagefouten of slechte onderdelen), dan een lange vlakke periode met willekeurige storingen, dan oplopende slijtage als het onderdeel oud wordt.\n\nHet schoolboek suggereert dat alle apparatuur zo werkt. Dat klopt niet.',
          ],
          why: ['Een nieuw onderdeel kan verborgen gebreken hebben of slecht gemonteerd zijn, dus vroege storingen komen vaak voor; daarna nemen toeval en slijtage het over. Uitgezet tegen de leeftijd geeft dat een badkuipvorm.'],
          simpler: ['Denk aan een nieuw paar schoenen. In de beginperiode komt een slechte naad of een loszittende zool aan het licht. Daarna gaan ze lang goed, tot de zolen op het eind dun worden. Een levensduur kent dus vroeg gedoe, een rustige tijd en een versleten einde.'],
          model: { id: 'eng.maintenance.failure.bathtub', after: 0 },
          ask: ['r4'],
        },
        {
          id: 'patterns',
          title: 'Zes faalpatronen',
          teach: [
            'Nowlan en Heap (United Airlines, 1978) vonden zes patronen. Maar zo’n 11% van de componenten sleet met de leeftijd. De andere 89% niet: bij zo’n 68% vielen de meeste storingen vroeg, kort na montage of revisie, en bleef de kans daarna gelijk; bij het meeste van de rest zag je willekeurig falen: de kans was steeds gelijk, hoe oud ook.\n\nWat met de leeftijd slijt, is wat schuurt, snijdt of last draagt: banden, remblokken, snijgereedschap, riemen, slijtplaten. Elektronica, hydrauliek en complexe samenstellingen falen vooral willekeurig.',
          ],
          why: ['Onderdelen die schuren, snijden of last dragen verliezen gelijkmatig materiaal, dus de leeftijd voorspelt hun einde. Elektronica en complexe samenstellingen vallen uit door plotselinge oorzaken, dus een oud exemplaar heeft niet meer kans dan een jong.'],
          simpler: ['Denk aan een potlood en een keramische mok. Een potlood wordt bij elke lijn korter, dus de leeftijd zegt wanneer het op is. Een mok kan op elke dag barsten door een klap, nieuw of oud, dus de leeftijd zegt weinig.'],
          ask: ['r3', 'c0'],
        },
        {
          id: 'induced',
          title: 'Storingen door het werk',
          teach: [
            'Het gevolg: een onderdeel dat willekeurig faalt op schema vervangen, vermindert de storingen niet. Het kan ze zelfs verhogen, want elke ingreep geeft kans op kindersterfte: een verkeerd gemonteerde afdichting, vuil in de hydrauliek, een slecht uitgelijnde koppeling (de twee assen niet precies in lijn).\n\nDat heet een storing door onderhoud. Je ziet het in de data als een cluster storingen in de eerste dagen of weken na een onderhoudsbeurt.',
          ],
          why: ['Elke keer dat je een machine opent, is er nieuwe kans op een montagefout of vuil. Had het onderdeel geen slijtagepatroon, dan haal je met vervangen vooral extra risico binnen in plaats van risico weg.'],
          simpler: ['Denk aan een horloge dat het goed deed en toch wordt opengemaakt. Bij het openen kan stof binnenkomen of een onderdeeltje krom terugkomen. Een horloge dat werkte kan zo slechter worden dan het was voordat je eraan zat.'],
          ask: ['r2'],
        },
        {
          id: 'weibull',
          title: 'Weibull: de vorm lezen',
          teach: [
            'Engineers checken het patroon met een Weibull-analyse: een statistische fit op de leeftijden waarop onderdelen faalden. De belangrijkste uitkomst is de Weibull β (bèta), de vormfactor (shape factor).\n\nβ onder de 1: vroege uitval; pak montage en kwaliteit aan. β rond de 1: willekeurig; gebruik conditiemonitoring of ontwerp het eruit. β boven de 1, en zeker boven de 3: slijtage; vervangen op tijd heeft zin, met een interval uit de data.',
          ],
          why: ['Weibull legt een curve door de leeftijden waarop onderdelen faalden. De vormfactor laat zien of de faalkans daalt, gelijk blijft of stijgt met de leeftijd, en dus of leeftijd bruikbaar is voor de planning.'],
          simpler: ['Denk aan wanneer mensen tijdens een film de bioscoopzaal verlaten. Lopen er veel weg in de eerste minuten, dan was er van het begin af iets mis. Een gestage stroom de hele film door heeft geen bijzondere oorzaak. Een stroom vlak voor het einde is het natuurlijke slot. De vormfactor leest de leeftijden bij uitval op dezelfde manier.'],
          pictures: [
            {
              id: 'eng.maintenance.failure.beta',
              alt: 'Tabel: Weibull β onder, rond en boven 1 betekent vroege uitval, willekeurig falen of slijtage, elk met een eigen aanpak.',
            },
          ],
          ask: ['r1'],
        },
        {
          id: 'thin',
          title: 'Dunne data en een scherpe vraag',
          teach: [
            'Experts discussiëren of resultaten uit de luchtvaart ook in een fabriek gelden; latere studies bij marines en in de industrie gaven een vergelijkbaar beeld.\n\nDe valkuil in de praktijk is dunne data: een Weibull-fit heeft faalleeftijden nodig, en veel CMMS’en (de onderhoudsdatabase) leggen die niet vast. Met minder dan zo’n 5 tot 10 storingen is de β wankel. Een scherpe vraag: wanneer gebeurde elke storing, geteld vanaf de laatste keer dat het onderdeel vervangen is?',
          ],
          why: ['De fit heeft faalleeftijden nodig, en elke storing geteld vanaf de laatste vervanging is een datapunt. Met weinig data kan de curve van het ene uiterste naar het andere springen.'],
          simpler: ['Denk aan het opgooien van een munt. Met weinig worpen kun je een eerlijke munt niet onderscheiden van een valse, want de uitkomst schommelt. Pas met veel worpen komt er een rustig beeld.'],
          example: {
            kind: 'worked',
            text: 'Een verpakkingsbedrijf vervangt de lagers in alle 24 servo-assen (de door een motor aangedreven bewegende delen van de machines) elke 12 maanden: 24 × €750 = €18.000 per jaar. Vóór dat programma waren er 6 lagerstoringen per jaar. Erna 9, en 5 daarvan binnen twee weken na een vervanging.\n\nEen Weibull-fit op de oude data geeft β = 1,0: willekeurig falen, geen slijtage. Het bedrijf stopt de jaarlijkse wissel, zet de 6 kritische assen op een maandelijkse trillingsmeting en traint de monteurs in lagermontage. Volgend jaar: 3 storingen.',
          },
          ask: ['r0'],
        },
      ],
      said: 'Wat engineers zeggen: “De helft van onze storingen komt in de week na het preventief onderhoud. We voorkomen geen storingen, we veroorzaken ze.”',
      recall: [
        {
          q: 'In de jaren zeventig bleek uit de luchtvaart dat veel onderdelen niet op leeftijd stukgaan. Een manager van een voedselfabriek zegt dat dat niets over fabrieken zegt, en houdt de vaste vervangintervallen. Wat antwoord je het best?',
          options: ['De percentages uit de luchtvaart gelden hier ook, dus schrap de vaste intervallen', 'Akkoord: luchtvaart zegt weinig over fabrieken, dus de intervallen blijven zoals ze zijn', 'Later industrieonderzoek vond een vergelijkbaar beeld, dus toets het aan eigen data', 'Eerst is onderzoek in voedselfabrieken nodig; tot die tijd blijven de intervallen gelijk'],
          answer: 'Later industrieonderzoek vond een vergelijkbaar beeld, dus toets het aan eigen data',
          hint: 'Denk aan wat het voor deze fabriek kan beslissen.',
          why: 'Latere onderzoeken bij marine en industrie vonden een vergelijkbaar beeld, dus het resultaat uit de luchtvaart kun je niet zomaar afdoen of overnemen. De eigen uitvalleeftijden van de fabriek beslissen het.',
        },
        {
          q: 'Een Weibull-analyse van de storingen van een onderdeel geeft een vormfactor β = 3,5. Wat zegt dat?',
          options: ['Kindersterfte door slechte montage', 'Puur willekeurig falen op een willekeurige leeftijd', 'Slijtage: vervangen op tijd kan werken', 'De data is te dun voor welk besluit dan ook'],
          answer: 'Slijtage: vervangen op tijd kan werken',
          why: 'β ruim boven de 1 betekent dat de faalkans stijgt met de leeftijd, dus de leeftijd voorspelt de storing.',
        },
        {
          q: 'Wat veroorzaakt meestal kindersterfte (storingen kort nadat er gewerkt is) na onderhoud?',
          hint: 'Vóór het onderhoud draaide het nog goed. Wat is er veranderd doordat iemand eraan gesleuteld heeft?',
          options: ['Montagefouten: uitlijning, vuil', 'Het onderdeel dat gewoon oud wordt', 'Te veel conditiemonitoring op de asset', 'Operators die de machine na het onderhoud te langzaam laten draaien'],
          answer: 'Montagefouten: uitlijning, vuil',
          why: 'Een machine openmaken geeft kansen om iets verkeerd te monteren of vuil binnen te laten.',
        },
        {
          q: 'Wat geldt voor een onderdeel dat willekeurig faalt?',
          options: ['Je moet het vaker vervangen dan nu', 'De faalkans is gelijk op elke leeftijd', 'Het geeft een duidelijke waarschuwing vooraf', 'Het faalt rond zijn nominale levensduur'],
          answer: 'De faalkans is gelijk op elke leeftijd',
          why: 'Willekeurige storingen hangen niet af van leeftijd, dus eerder vervangen levert niets op.',
        },
        {
          q: 'Zet de fasen van de badkuipkromme op volgorde van de leeftijd van het onderdeel, jong eerst.',
          kind: 'order',
          items: ['Vroege uitval', 'Willekeurig falen', 'Slijtage'],
          why: 'Eerst komen er storingen kort na montage (vroege uitval), dan volgt een lange vlakke periode met willekeurige storingen, en uiteindelijk slijt het onderdeel.',
        },
      ],
      practice: [
        {
          lintOk: 'Veel mensen denken dat elektronica ook met de jaren slijt; de les zegt dat die meestal willekeurig faalt.',
          q: 'Welke van deze onderdelen slijten meestal met de leeftijd, zodat de leeftijd helpt voorspellen wanneer ze falen? Selecteer alles wat past.',
          kind: 'all',
          options: ['Een remblok', 'Een elektronische besturingskaart', 'Een snijgereedschap', 'Een riem die slijt'],
          answers: ['Een remblok', 'Een snijgereedschap', 'Een riem die slijt'],
          why: 'Wat schuurt of snijdt verliest gelijkmatig materiaal, dus de leeftijd voorspelt het einde. Elektronica faalt meestal willekeurig.',
        },
      ],
      situation: {
        scene: 'Je bent bij een waterbedrijf. Het onderhoudsplan reviseert (helemaal uit elkaar en opnieuw opbouwen) elke pomp elke twee jaar. De pompstoringen zijn in vijf jaar niet gedaald, en het revisiebudget is €400.000 per jaar.',
        ask: 'Wat vraag je de assetmanager?',
        model: 'Wanneer gebeuren de storingen ten opzichte van de laatste revisie: vroeg, willekeurig, of tegen het eind van de twee jaar? Als ze vlak na een revisie clusteren, brengen we fouten in. Als ze gelijk verdeeld zijn, levert dat interval van twee jaar ons niets op. Kunnen we de storingsdata van de laatste vijf jaar naast de revisiedata leggen?',
        rubric: ['Vraagt wanneer storingen optreden ten opzichte van de laatste revisie', 'Benoemt de mogelijkheid van storingen door onderhoud', 'Stelt voor de storingshistorie naast de ingreepdata te analyseren'],
      },
      sayIt: 'Leg een onderhoudsmanager in 60 seconden uit waarom onderdelen op schema vervangen niet altijd minder storingen geeft.',
      terms: [
        {
          term: 'Badkuipkromme',
          def: 'Vroege uitval, dan een vlakke willekeurige periode, dan slijtage; geldt maar voor een deel van de apparatuur.',
        },
        {
          term: 'Vroege uitval',
          def: 'Storingen kort na montage of onderhoud, door productiefouten, montage- of onderhoudsfouten, met een dalende faalkans (bèta onder 1); ook wel kindersterfte.',
        },
        {
          term: 'Willekeurig falen',
          def: 'Falen met ongeveer dezelfde kans op elke leeftijd.',
        },
        {
          term: 'Slijtage',
          def: 'Storingen die rond een leeftijd clusteren, met een stijgende faalkans (bèta boven 1); alleen hier kan vast vervangen helpen. Als faalmechanisme: materiaal dat door gebruik wegslijt.',
        },
        {
          term: 'Storing door onderhoud',
          def: 'Een storing die het onderhoudswerk zelf veroorzaakt, zoals een slecht gemonteerde afdichting.',
        },
        {
          term: 'Weibull β',
          def: 'Vormfactor: onder 1 vroege uitval, rond 1 willekeurig, boven 1 slijtage.',
        },
      ],
    },
    {
      id: 'eng.maintenance.condition',
      gist: 'Het P-F-interval loopt van meetbare beginnende storing tot functioneel falen; houd je inspectie-interval korter, meestal de helft ervan, anders mis je het venster.',
      film: 'eng.maintenance.condition',
      figure: 'eng.maintenance.pf',
      title: 'Conditiemonitoring',
      pre: [
        {
          q: 'Welke van deze methoden ziet een beginnend defect in een kogellager meestal het eerst?',
          options: ['Het lagerhuis voelen of het warm is', 'Een nieuw geluid horen', 'Trillingsanalyse', 'Rook zien opstijgen'],
          answer: 'Trillingsanalyse',
          why: 'Trillingen laten lagerschade weken tot maanden eerder zien dan warmte of hoorbaar geluid.',
        },
      ],
      parts: [
        {
          id: 'pf',
          title: 'Het P-F-interval',
          teach: [
            'Het P-F-interval is het kernidee van conditiemonitoring (condition monitoring). P is het punt waarop een beginnende storing meetbaar wordt; F is het functioneel falen, als de machine zijn werk niet meer doet.\n\nJe inspectie-interval moet korter zijn dan het P-F-interval, meestal de helft ervan, anders mis je het venster. Bij een P-F-interval van 10 weken meet je minstens elke 5 weken.',
            'Elke methode ziet hetzelfde defect op een eigen moment. In de figuur is de typische volgorde voor een motorlager: ultrasoon 12 weken voor F, trilling 10, olie 6, thermografie 4, een hand op het lagerhuis 1.\n\nHet P-F-interval hangt dus af van de methode. Met trilling (10 weken) en een ronde elke 12 weken valt een inspectie zo’n 10 / 12 = 83% van de keren binnen het venster. Eén lager op de zes valt dan nog steeds uit.',
          ],
          why: [
            'Een fout groeit van het eerste meetbare teken tot een functionele storing, en de machine valt niet ineens uit. De tijd ertussen is je venster, dus je moet er binnen kijken.',
            'Een lager dat kapotgaat verandert na elkaar: eerst geluid boven het gehoor, dan trilling, dan slijtagedeeltjes in de olie, dan warmte. Elke methode ziet haar eigen verandering, dus op een andere afstand van de storing.',
          ],
          simpler: [
            'Denk aan een rivier die stijgt na hevige regen. Vanaf het moment dat het water begint te stijgen tot het de weg overspoelt, zit er een venster van uren. Kijk je minder vaak naar de waterstand dan dat venster duurt, dan kun je het missen.',
            'Denk aan een slechte kies. Een röntgenfoto bij de tandarts ziet het probleem lang voordat het pijn doet, een koude drank waarschuwt later, en hevige pijn komt pas op het eind. Elke manier van controleren merkt hetzelfde probleem op een eigen moment.',
          ],
          ask: ['r0', 'c1'],
        },
        {
          id: 'vibration',
          title: 'Trilling, warmte en olie',
          teach: [
            'Trillingsanalyse: een sensor op de lagerhuizen. Die vindt onbalans, uitlijnfouten, losheid, lagerschade en tandwielslijtage, elk op een eigen frequentie in het spectrum (de trilling uitgesplitst naar frequentie). Niveaus zijn in mm/s RMS, een soort gemiddelde trillingssnelheid.\n\nVoor een middelgrote machine (15 tot 300 kW) op een stijve fundatie legt ISO 10816-3 (nu ISO 20816-3) de grens voor langdurig draaien op 2,8 mm/s, een waarschuwing, en het niveau waarop schade waarschijnlijk wordt op 4,5 mm/s, een actiegrens.',
            'Thermografie: een warmtebeeldcamera laat hotspots zien: losse elektrische verbindingen, overbelaste kabels, ongelijk belaste fasen, verstopte koelers. Kasten scan je onder belasting, minstens 40% van de normale stroom. Een verbinding die meer dan 15 °C warmer is dan dezelfde op de andere fasen, vraagt snel actie.\n\nOlieanalyse: een lab test een monster uit een tandwielkast of hydraulisch aggregaat op slijtagemetalen (ijzer, koper), deeltjes, water en viscositeit. Bij langzame tandwielkasten ziet het slijtage vaak eerder dan trillingsmeting.',
          ],
          why: [
            'Een gezonde machine trilt gelijkmatig. Een beschadigd lager, losse bout of kromme as voegt pulsen toe met een tempo dat bij het deel hoort; splits je de trilling naar frequentie, dan zie je welk deel het is.',
            'Een losse verbinding heeft meer weerstand, dus ze zet meer stroom om in warmte dan haar buren. Slijtage in een tandwielkast laat metaal in de olie achter, dus een monster vertelt wat er heeft geschuurd.',
          ],
          simpler: [
            'Denk aan een orkest. Speelt een instrument vals, dan hoor je tussen alle andere de toon van dat instrument. Splits je trilling naar frequentie, dan hoor je de toon van het onderdeel dat het begeeft.',
            'Denk aan een stekker die slecht in het stopcontact zit. De stekker wordt warm waar het contact slecht is, en een warmtecamera laat dat zien. Olie werkt als het stof in een stofzuigerzak: wat je erin vindt, vertelt wat er is weggesleten.',
          ],
          film: true,
          ask: ['r1'],
        },
        {
          id: 'ultrasound',
          title: 'Ultrasoon en scherpe vragen',
          teach: [
            'Ultrasoon: een detector luistert op 20 tot 100 kHz, ver boven het menselijk gehoor. Die vindt persluchtlekken, te weinig gesmeerde lagers en partiële ontladingen (kleine vonkjes in de isolatie) in middenspanningsinstallaties.\n\nEén lek van 3 mm op 7 bar kost zo’n 4 kW compressorvermogen: €2.000 tot €5.000 per jaar als het dag en nacht lekt, bij 6 tot 14 cent per kWh. Een scherpe vraag: wie leest de metingen, en hoeveel alarmen leidden vorige maand tot een werkorder?',
          ],
          why: ['Ontsnappende lucht, een droog lager en elektrische vonken sissen of knetteren met een zeer hoge toon. Ultrasoon gaat in een smalle bundel, dus een detector vindt de bron ook in een lawaaiige hal.'],
          simpler: ['Denk aan een hondenfluitje. Jij hoort niets, maar een hond wel. Een ultrasoondetector hoort het hoge sissen van een lekkende persluchtslang ver boven ons gehoor, ook als de hal luid is.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'trend',
          title: 'Een stijgende pomp',
          example: {
            kind: 'faded',
            text: 'Maandelijkse trillingsronde, koelwaterpomp op de bottleneck: januari 1,8 mm/s, februari 1,9, maart 2,6, april 3,4, en in het spectrum verschijnt een lagerdefectfrequentie. De actiegrens is 4,5 mm/s. Een nieuw lager kost €350 met een week levertijd; de volgende geplande stop is half mei.',
            ask: 'Hoe snel stijgt het niveau, wanneer gaat het ongeveer door de 4,5 mm/s, en wat doe je nu?',
            reveal: 'Van februari tot april steeg het 1,5 mm/s in twee maanden: zo’n 0,8 per maand. (4,5 − 3,4) / 0,8 = 1,4 maand, dus over ongeveer zes weken.\n\nDe planner bestelt het lager nu en reserveert vier uur in de stop half mei. Vergelijk dat met een storing: de pomp loopt op vrijdagnacht vast en de lijn staat het grootste deel van het weekend stil. Versnelt de trend, meet deze pomp dan elke twee weken.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat engineers zeggen: “Van 1,9 naar 3,4 in twee maanden en je ziet de buitenringfrequentie. Bestel het lager, we wisselen hem in de stop van mei.”',
      recall: [
        {
          q: 'Een koelwaterpomp draait nog en klinkt normaal, maar geeft te weinig water voor het proces, waardoor het product warm wordt. Is de pomp al defect?',
          options: ['Nee, want de pomp blijft gewoon draaien', 'Ze begint net, want nu is er voor het eerst iets te merken', 'Dat is nog niet te zeggen, want er is geen fout aangetoond', 'Ja, ze is al defect: ze doet haar werk niet meer'],
          answer: 'Ja, ze is al defect: ze doet haar werk niet meer',
          hint: 'Kijk naar wat het proces van de pomp nodig heeft.',
          why: 'Het falen is er zodra de machine haar werk niet meer doet, ook als ze nog draait. In de P-F-lijn heet dat punt F. Daarvóór, bij P, was een beginnende fout al te meten geweest.',
        },
        {
          q: 'Welke methode vindt een losse verbinding op één fase van een vermogensschakelaar in een elektrische kast?',
          options: ['Olieanalyse', 'Thermografie onder belasting', 'Trillingsanalyse', 'Visuele inspectie met de spanning eraf'],
          answer: 'Thermografie onder belasting',
          why: 'Een losse verbinding wordt warm als er stroom loopt, en dat ziet de warmtebeeldcamera.',
        },
        {
          q: 'Welke methode is de standaard om persluchtlekken in een lawaaiige hal te vinden?',
          options: ['Thermografie', 'Olieanalyse', 'Trillingsanalyse', 'Ultrasoon'],
          answer: 'Ultrasoon',
          why: 'Ontsnappende lucht maakt hoogfrequent geluid dat een ultrasoondetector oppikt, ook in een lawaaiige hal.',
        },
        {
          q: 'Oliemonsters van een trage tandwielkast laten drie maanden lang meer slijtagemetaal zien, terwijl de trilling nog normaal is. Wat wijst dat aan?',
          options: ['De trillingsmeting klopt, dus het olieresultaat is een vergissing', 'Er is slijtage begonnen: plan een inspectie en volg de trend', 'Nog niets: grijp in als de trilling boven 4,5 mm/s komt', 'De tandwielkast moet meteen vervangen worden'],
          answer: 'Er is slijtage begonnen: plan een inspectie en volg de trend',
          why: 'Op trage tandwielkasten ziet olie slijtage vaak eerder dan trilling, dus oplopend slijtagemetaal is een vroeg teken waar je omheen kunt plannen.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke methode aan de fout die ze het best vindt.',
          kind: 'match',
          pairs: [
            ['Trillingsanalyse', 'Lagerschade en uitlijnfouten'],
            ['Thermografie', 'Een losse, hete verbinding in een kast'],
            ['Olieanalyse', 'Slijtagemetaal in een tandwielkast'],
            ['Ultrasoon', 'Een persluchtlek'],
          ],
          why: 'Trilling laat draaiende fouten zien, thermografie warmte in elektrische delen, olieanalyse slijtagedeeltjes en ultrasoon hoort lekken en droge lagers.',
        },
        {
          q: 'Een lager in een motor begint kapot te gaan. Zet de manieren om dat te merken op volgorde: welke ziet het meestal het eerst?',
          kind: 'order',
          items: ['Ultrasoon', 'Trillingsanalyse', 'Olieanalyse', 'Thermografie', 'Een hand op het huis'],
          why: 'In de figuur is de gebruikelijke volgorde ultrasoon 12 weken voor de storing, trilling 10, olie 6, thermografie 4 en een hand op het huis 1.',
        },
      ],
      situation: {
        scene: 'Je bent bij een fabriek na een brand in een laagspanningsverdeelkast (de kast die de stroom over de machines verdeelt). De plantmanager zegt: “We hebben vorig jaar nog een thermografiescan gedaan, er is niks gevonden.”',
        ask: 'Wat vraag je over die scan?',
        model: 'Is de scan gedaan onder normale belasting, of in een rustige periode of tijdens een stop? Een losse verbinding wordt pas warm als er stroom loopt. Waren de kastdeuren open, zodat de camera de verbindingen echt kon zien? En wie heeft de beelden beoordeeld, en met welke actiegrenzen?',
        rubric: ['Vraagt of de scan onder belasting is gedaan', 'Vraagt of de verbindingen echt zichtbaar waren voor de camera', 'Vraagt wie de resultaten beoordeelde en met welke criteria'],
      },
      sayIt: 'Leg een monteur in 60 seconden uit wat het P-F-interval is en waarom dat bepaalt hoe vaak je meet.',
      terms: [
        {
          term: 'P-F-interval',
          def: 'De tijd tussen het eerste meetbare teken van falen (P) en de storing zelf (F).',
        },
        {
          term: 'Trillingsanalyse',
          def: 'Trillingen meten om onbalans, uitlijnfouten, losheid en lager- of tandwielschade te vinden.',
        },
        {
          term: 'Thermografie',
          def: 'Warmtebeelden om hotspots te vinden, vooral elektrisch.',
        },
        {
          term: 'Olieanalyse',
          def: 'Labonderzoek van een oliemonster op slijtagemetalen, deeltjes, water en viscositeit.',
        },
        {
          term: 'Ultrasoon',
          def: 'Luisteren boven het menselijk gehoor (20–100 kHz) naar luchtlekken, droge lagers en elektrische ontladingen.',
        },
      ],
    },
    {
      id: 'eng.maintenance.pmreview',
      gist: 'Licht je PM-plan taak voor taak door: welke faalwijze pakt de taak aan? Houd hem, schrap hem, pas het interval aan of zet hem om.',
      title: 'Een PM-plan doorlichten',
      pre: [
        {
          q: 'In de lijst met preventieve taken van een fabriek staat: “Tandwielkast inspecteren, maandelijks.” Wat is het grootste probleem met deze regel?',
          options: ['Maandelijks is veel te vaak voor een tandwielkast', 'Tandwielkasten horen olieanalyse te krijgen in plaats daarvan', 'Operators moeten het doen in plaats van monteurs', 'Er staat niet welk defect je zoekt en bij welke grens je ingrijpt'],
          answer: 'Er staat niet welk defect je zoekt en bij welke grens je ingrijpt',
          why: 'Zonder te zeggen welk defect je zoekt (de faalwijze) en welke grens telt, doen twee monteurs twee verschillende klussen, en niemand kan zien of de taak werkt.',
        },
      ],
      parts: [
        {
          id: 'review',
          title: 'Het plan dat je hebt doorlichten',
          teach: [
            'PM-optimalisatie (PM optimisation, PMO) licht het PM-plan dat je al hebt taak voor taak door. De eerste vraag per taak: welke faalwijze (failure mode) voorkomt of ontdekt deze taak?\n\nDe meeste plannen zijn gegroeid uit de handleidingen van de OEM (original equipment manufacturer, de machinebouwer) plus een taak na elk incident. OEM-intervallen zijn geschreven voor een gemiddelde klant en beschermen ook de bouwer. Een doorlichting vindt vaak taken zonder geloofwaardige faalwijze, of dubbel met een andere taak.',
          ],
          why: ['De meeste PM-plannen groeien door erbij te zetten: een taak uit de handleiding, een taak na elk incident. Niemand vraagt wat die voorkomt. De vraag welke faalwijze een taak aanpakt legt taken bloot die niets voorkomen of dubbel zijn.'],
          simpler: ['Denk aan een la vol oude kabels en opladers. Veel zijn gekocht voor een bepaald apparaat en daarna vergeten. Pak je elke kabel op en vraag je bij welk apparaat die hoort, dan zie je welke weg kunnen.'],
          ask: ['r0'],
        },
        {
          id: 'outcomes',
          title: 'Houden, schrappen, aanpassen, omzetten',
          teach: [
            'Elke taak krijgt een van vier uitkomsten: houden, schrappen, interval aanpassen of omzetten. Omzetten betekent dat een vervanging op tijd een conditiecheck wordt, of dat een eenvoudige controle naar de CILT-ronde van de operators gaat.\n\nHet interval volgt uit hoe het onderdeel faalt: een conditiecheck op ongeveer de helft van het P-F-interval (de tijd van een meetbare fout tot de storing), vast vervangen alleen bij slijtage. Beveiligingen die onzichtbaar falen hebben een test nodig, geen inspectie: een failure-finding-taak.',
          ],
          why: ['Hoe een onderdeel faalt bepaalt welke check het kan vangen: slijtage zie je na verloop van tijd, een verborgen fout vraagt een test. Het juiste interval volgt dus uit de storing, niet uit gewoonte.'],
          simpler: ['Denk aan de abonnementen op je telefoon. Je bekijkt ze stuk voor stuk en houdt sommige, zegt andere op, zet een deel op een goedkoper pakket, of ruilt ze in voor een app die het beter doet.'],
          ask: ['r1'],
        },
        {
          id: 'goodtask',
          title: 'Een taak die je kunt beoordelen',
          teach: [
            'Een goede taak is specifiek: wat meet je, waar, met welk gereedschap, en het acceptatiecriterium, de waarde die zegt of de uitkomst goed is. “Trilling meten op beide motorlagers, actie boven 4,5 mm/s” is een taak. “Pomp inspecteren” niet.\n\nLet op het bevindingspercentage (find rate): het deel van de uitvoeringen dat iets te repareren vond. Een slijtagecheck die in 50 rondes niets vond, is misschien te vaak. Een test op een beveiliging mag terecht jarenlang niets vinden.',
          ],
          why: ['Een taak die noemt wat je meet, waar, met welk gereedschap en welke waarde slecht is, kan door iedereen op dezelfde manier worden gedaan en achteraf worden beoordeeld. Het bevindingspercentage laat zien of ze ooit iets vangt.'],
          simpler: ['Denk aan de opdracht “ruim de kamer op” tegenover “zet de boeken op de plank boven het bureau”. Bij de opruimopdracht kan alles en niemand ziet of het gelukt is. De plankopdracht controleer je in een oogopslag.'],
          ask: ['r4'],
        },
        {
          id: 'pmo',
          title: 'PMO of volledige RCM',
          teach: [
            'PMO en een volledige RCM verschillen in waar ze beginnen. RCM begint bij de functies van de asset en werkt naar de faalwijzen, de route die de norm SAE JA1011 vastlegt; grondig maar traag. PMO begint bij de taken die je hebt: sneller, maar het kan faalwijzen missen waarvoor nooit iemand een taak schreef.\n\nVeel fabrieken gebruiken RCM voor de paar A-assets of voor een nieuwe lijn, en PMO voor de rest.',
          ],
          why: ['RCM werkt van boven naar beneden vanuit wat de asset moet doen, en vindt dus faalwijzen waar niemand aan dacht, maar kost veel tijd. PMO start bij bestaande taken: snel, maar het kan missen wat geen taak dekt.'],
          simpler: ['Denk aan het nalezen van een lang rapport. Je kunt elke pagina woord voor woord lezen, dat kost veel tijd maar mist niets, of je leest alleen de hoofdstukken opnieuw waarvan je al weet dat ze zwak zijn, dat gaat snel maar kan een tikfout laten staan in een hoofdstuk dat je vertrouwde.'],
          ask: ['r3'],
        },
        {
          id: 'statutory',
          title: 'Taken die moeten blijven',
          teach: [
            'Sommige taken mogen nooit weg: een wettelijke keuring, een controle die de wet verplicht, zoals op hijsmiddelen of drukvaten. Ook garantievoorwaarden kunnen je een tijd binden.\n\nTaken schrappen voelt riskant, en niemand krijgt de schuld van te veel PM. Leg dus per taak vast waarom hij veranderde, en volg de storingen op die assets een paar maanden. Een scherpe vraag: welke faalwijze pakt deze taak aan, en wat vonden de laatste tien uitvoeringen?',
          ],
          why: ['Sommige taken bestaan door de wet of een garantie, dus een laag bevindingspercentage zegt niets over hun waarde. Vastleggen waarom een taak veranderde maakt een fout zichtbaar voordat die duur wordt.'],
          simpler: ['Denk aan de brandblusser aan de muur van een gang. Die kan jaren hangen zonder gebruikt te worden. De regels eisen dat de blusser er hangt, en niemand haalt de blusser weg omdat er nog nooit een brand mee is geblust.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'example',
          title: 'Een doorlichting van een verpakkingslijn',
          example: {
            kind: 'faded',
            text: 'Een verpakkingslijn heeft 420 PM-taken die samen 1.600 uur per jaar kosten. De doorlichting vindt 90 taken (380 uur) zonder faalwijze of dubbel met een andere taak. Nog 60 taken (300 uur) vervangen willekeurig falende onderdelen op een vast schema; als conditiecheck zouden ze 100 uur per jaar kosten. 30 taken zijn wettelijke keuringen.',
            ask: 'Hoeveel uur per jaar maakt de doorlichting vrij, welk deel van het plan is dat, en wat gebeurt er met de 30 wettelijke taken?',
            reveal: 'Geschrapt: 380 uur. Omgezet: 300 − 100 = 200 uur bespaard. Samen 580 uur, 580 / 1.600 = 36% van het plan.\n\nDe 30 wettelijke keuringen blijven, wat hun bevindingspercentage ook is. De vrijgekomen uren gaan eerst naar de PM-taken die achterliepen en naar oorzaakanalyse op de slechtste assets, niet meteen uit het budget.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “De helft van die taken komt uit de handleiding van 2009, en niemand heeft ooit gevraagd wat ze voorkomen.”',
      recall: [
        {
          q: 'Een fabriek heeft 250 preventieve taken. Je vindt 40 taken die geen enkel defect voorkomen of ontdekken, en 15 die dubbel zijn met een andere taak. Welk deel kan er ongeveer weg?',
          options: ['Zo’n 6%', 'Zo’n 16%', 'Zo’n 22%', 'Zo’n 55%'],
          answer: 'Zo’n 22%',
          why: '(40 + 15) / 250 = 22%: beide groepen kunnen weg. De 55 is een aantal taken, geen percentage.',
        },
        {
          q: 'Een PM-taak van 2 uur loopt maandelijks op 30 pompen. Na de doorlichting wordt het per kwartaal. Hoe veranderen de PM-uren op deze pompen?',
          options: ['De PM-uren blijven gelijk, maar anders verdeeld', 'De PM-uren dalen met een kwart', 'De PM-uren dalen met de helft', 'De PM-uren dalen met twee derde'],
          answer: 'De PM-uren dalen met twee derde',
          why: 'Twaalf keer per jaar wordt vier keer, dus twee derde van de uren komt vrij: 480 van de 720 uur.',
        },
        {
          lintOk: 'Een vaste jaarlijkse wissel klinkt als iets dat je laat staan; de les zet zo’n vervanging bij een doorlichting juist ter discussie.',
          q: 'Een fabriek ruimt haar lijst met preventieve taken op. Welke taak blijft erin staan, ook als ze al jaren niets vindt?',
          options: ['De wettelijke keuring van de kraan', 'Een slijtagecheck uit de handleiding', 'Een jaarlijkse wissel van een ventilator', 'Een inspectie die na een storing is toegevoegd'],
          answer: 'De wettelijke keuring van de kraan',
          why: 'De wet verplicht hem, dus zijn bevindingspercentage bepaalt niet of hij blijft. Een taak uit een handleiding of van na een storing moet zich bij de doorlichting gewoon bewijzen.',
        },
        {
          q: 'Per machine uitzoeken hoe ze kan falen en welke taak daarbij past (RCM) kost veel tijd. De lijst met bestaande taken nalopen gaat sneller. Wanneer is de grondige methode haar prijs waard?',
          options: ['Voor de hele fabriek, als jaarlijkse routine', 'Zodra de lijst met preventieve taken boven de 100 uitkomt', 'Voor de paar meest kritische assets of een nieuwe lijn', 'Als de machinebouwer erom vraagt'],
          answer: 'Voor de paar meest kritische assets of een nieuwe lijn',
          why: 'RCM is grondig maar traag; het nalopen van bestaande taken (PMO) is snel. Dus loont RCM waar uitval het meest pijn doet of nog geen taken bestaan.',
        },
        {
          q: 'Welke van deze taakregels zijn specifiek genoeg om uit te voeren en te beoordelen? Selecteer alles wat past.',
          kind: 'all',
          options: ['Pomp inspecteren en bijzonderheden melden bij de ploegleider', 'Trilling meten op beide motorlagers, actie boven 4,5 mm/s', 'Tandwielkast regelmatig controleren op slijtage en lekkage', 'Lagertemperatuur meten met een warmtebeeldcamera op beide motorkanten, actie boven 80 °C', 'Transportband nalopen en zo nodig bijstellen'],
          answers: ['Trilling meten op beide motorlagers, actie boven 4,5 mm/s', 'Lagertemperatuur meten met een warmtebeeldcamera op beide motorkanten, actie boven 80 °C'],
          why: 'Een goede taak noemt wat je meet, waar, met welk gereedschap en de waarde die zegt dat je moet handelen. “Bijzonderheden melden” en de andere vage regels laten dat alles open.',
        },
        {
          lintOk: 'De winst meteen incasseren is wat een directie vaak vraagt; het laat niet zien of er een verkeerde taak is geschrapt.',
          q: 'Je hebt een flink aantal preventieve taken uit het plan van een fabriek geschrapt. Wat doe je om dat veilig te houden?',
          options: [
            'Per taak de reden vastleggen en de storingen op die machines een tijd volgen',
            'De vrijgekomen uren als besparing melden en het onderhoudsbudget meteen verlagen',
            'De machinebouwer per taak om akkoord vragen en het nieuwe plan daarna vastzetten',
            'De geschrapte taken naar de operators verplaatsen, zodat ze toch nog gebeuren',
          ],
          answer: 'Per taak de reden vastleggen en de storingen op die machines een tijd volgen',
          why: 'Schrappen voelt riskant en niemand krijgt de schuld van te veel onderhoud. Een vastgelegde reden per taak en een tijd storingen volgen maken een verkeerde keuze zichtbaar voordat die duur wordt. Akkoord van de machinebouwer laat dat niet zien.',
        },
      ],
      practice: [
        {
          q: 'Je loopt de lijst met preventieve taken van een fabriek na. Wat doe je met elk soort taak?',
          kind: 'match',
          pairs: [
            ['Een taak die geen enkel defect voorkomt of ontdekt', 'Schrappen'],
            ['Een vaste vervanging van een onderdeel dat op elke leeftijd even vaak stukgaat', 'Omzetten naar een conditiecheck'],
            ['Een slijtagecheck die in veel rondes niets vond', 'Het interval aanpassen'],
            ['Een taak met een duidelijk doel die steeds fouten vindt', 'Houden'],
          ],
          why: 'Een taak zonder defect om te voorkomen of te ontdekken heeft geen functie. Vast vervangen helpt niet bij een willekeurig falend onderdeel, een conditiecheck wel. Een check die nooit iets vindt komt misschien te vaak. Een taak die werkt blijft.',
        },
      ],
      situation: {
        scene: 'Bij een drankenfabrikant laat de onderhoudsmanager je een PM-plan van 1.100 taken zien. De PM-compliance is 61%, en hij wil twee extra monteurs om “de achterstand in te halen”.',
        ask: 'Wat stel je voor voordat er mensen bijkomen?',
        model: 'Voordat we mensen toevoegen, laten we checken of alle 1.100 taken hun uren waard zijn. Kunnen we eerst de bottlenecklijn nemen en de taken met een monteur doorlopen: welke faalwijze elke taak aanpakt, wat de laatste uitvoeringen vonden, en of hij moet blijven, weg, een ander interval of een conditiecheck worden? Wettelijke taken blijven. Dan zien we hoeveel uur er nog in te halen is.',
        rubric: ['Vraagt of de taken zelf de moeite waard zijn voordat er mensen bijkomen', 'Stelt een doorlichting per taak voor, gekoppeld aan faalwijzen, te beginnen op een kritische lijn', 'Houdt de wettelijke keuringen en controleert daarna het effect'],
      },
      sayIt: 'Leg een onderhoudsmanager in 60 seconden uit wat een PM-optimalisatie doet en waarom die uren vrijmaakt zonder meer storingen.',
      terms: [
        {
          term: 'PM-optimalisatie',
          def: 'Een bestaand PM-plan taak voor taak doorlichten: houden, schrappen, interval aanpassen of omzetten, op basis van de faalwijze die elke taak aanpakt. Kort: PMO.',
        },
        {
          term: 'OEM',
          def: 'Original equipment manufacturer: de bouwer van de machine, wiens handleiding de eerste onderhoudsintervallen geeft.',
        },
        {
          term: 'Acceptatiecriterium',
          def: 'De waarde of toestand die zegt of de uitkomst van een taak goed is of actie vraagt.',
        },
        {
          term: 'Bevindingspercentage',
          def: 'Het deel van de uitvoeringen van een taak dat iets te repareren vond.',
        },
        {
          term: 'Wettelijke keuring',
          def: 'Een keuring die de wet verplicht, zoals op hijsmiddelen of drukvaten; die mag bij een doorlichting niet vervallen.',
        },
      ],
    },
    // Topic: TPM en autonoom onderhoud
    {
      id: 'eng.maintenance.tpm',
      gist: 'Bij TPM zijn operators eigenaar van de basiszorg (CILT), zodat monteurs vakwerk doen; blijven labels maanden hangen, dan sterft autonoom onderhoud.',
      title: 'TPM en autonoom onderhoud',
      pre: [
        {
          lintOk: 'Fabrieken hebben vaak iemand die alle smeerpunten doet, dus het lijkt logisch; TPM legt het bij de operator.',
          q: 'Wie doet bij TPM (Total Productive Maintenance, een Japanse aanpak voor machinezorg) het dagelijkse schoonmaken, inspecteren, smeren en aandraaien van een machine?',
          options: ['De operator', 'De onderhoudsmonteur', 'Een vaste smeerploeg', 'De teamleider'],
          answer: 'De operator',
          why: 'Autonoom onderhoud legt de basiszorg bij de mensen die de machine elke dag bedienen.',
        },
      ],
      parts: [
        {
          id: 'idea',
          title: 'Wat TPM is',
          teach: [
            'TPM (Total Productive Maintenance) komt uit Japan, uit de jaren zeventig (Seiichi Nakajima, Japan Institute of Plant Maintenance). Het doel: nul storingen, nul defecten, nul ongevallen, door zorg voor de machines van iedereen te maken en niet alleen van onderhoud.\n\nJe meet de voortgang met OEE (overall equipment effectiveness): beschikbaarheid × performance × kwaliteit, grofweg het deel van de geplande tijd dat goed product op volle snelheid maakt. 85% is het bekende wereldklassegetal, en eerlijk meten komt vaak veel lager uit.',
          ],
          why: ['Storingen, defecten en ongevallen beginnen bij de machine, dus de mensen die er elke dag werken zien de eerste signalen. Zorg tot ieders taak maken verlegt de inspanning naar waar problemen ontstaan.'],
          simpler: ['Denk aan een camping waar elke kampeerder het eigen plekje netjes houdt. De beheerder hoeft niet achter iedereen aan te lopen en de camping blijft met veel minder moeite op orde.'],
          ask: ['r4'],
        },
        {
          id: 'pillars',
          title: 'Operators en CILT',
          teach: [
            'De meeste fabrieken werken met acht pijlers, waaronder autonoom onderhoud, gepland onderhoud, gericht verbeteren, kwaliteitsonderhoud en training.\n\nAutonoom onderhoud (AM): operators zijn eigenaar van de basiszorg. Ze maken schoon, inspecteren, smeren en draaien aan (CILT), en ze zien afwijkingen en hangen er een label aan. Schoonmaken is inspecteren: op een schone machine zie je het olielek, de losse bout, de scheur.',
          ],
          why: ['Een operator is de hele dag bij de machine en merkt wat verandert, terwijl een monteur af en toe langskomt. Schoonmaken, inspecteren, smeren en aandraaien zijn eenvoudig genoeg om over te dragen, en schoonmaken dwingt tot goed kijken.'],
          simpler: ['Denk aan een piloot die voor elke vlucht rond het vliegtuig loopt en naar de wielen, de vleugels en de brandstof kijkt. De werkplaats ziet het vliegtuig alleen bij de grote controle. De piloot merkt het losse of lekkende onderdeel dus op tijd.'],
          ask: ['r2'],
        },
        {
          id: 'clean',
          title: 'De eerste schoonmaak en labels',
          teach: [
            'Het begint met een eerste grote schoonmaak: het team maakt de machine van boven tot onder schoon, en elke afwijking krijgt een label (tag), een gekleurd kaartje dat zegt wat er mis is en wie het oplost.\n\nGepland onderhoud is de andere helft: nu het routinewerk bij operators ligt, besteden monteurs hun tijd aan vakwerk: conditiemonitoring, de oorzaak van terugkerende storingen, de MTBF omhoog krijgen. Een gangbare verdeling: operators doen 5 tot 10 minuten controles per ploeg; monteurs lossen op wat ze vinden.',
          ],
          why: ['Vuil verbergt lekken, scheuren en losse delen, dus een grondige schoonmaak brengt veel kleine fouten tegelijk aan het licht. Een label maakt van elke fout een klus met een eigenaar. Zonder routinewerk houden monteurs tijd over voor moeilijker problemen.'],
          simpler: ['Denk aan het afstoffen van een piano. Eronder vind je een losse toets en een barst in het deksel. Zet je elke vondst met een naam op een lijst, dan wordt de rommel een reeks klussen die echt gedaan worden.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'people',
          title: 'De mensenkant',
          teach: [
            'De mensenkant beslist. Operators horen “extra werk, niet mijn taak”. Monteurs zijn bang hun rol te verliezen, of vertrouwen operators niet met “hun” machine.\n\nHet werkt als monteurs de operators trainen, controles visueel zijn (merkstrepen over bout en moer geverfd, min/max op oliepeilglazen, groene zones op meters) en labels snel worden opgelost. Als labels maanden blijven hangen, sterft AM.',
          ],
          why: ['Operators vrezen extra werk en monteurs vrezen hun rol of hun machine kwijt te raken, dus de verandering houdt alleen als beide kanten winnen. Visuele checks maken het werk snel, en snel opgeloste labels laten operators zien dat melden loont.'],
          simpler: ['Denk aan een ideeënbus op het werk. Verdwijnen de briefjes en gebeurt er niets, dan stopt iedereen met schrijven. Worden de briefjes snel beantwoord, dan blijven mensen ze schrijven.'],
          ask: ['r3'],
        },
        {
          id: 'steps',
          title: 'Uitrollen in stappen',
          teach: [
            'AM wordt meestal in zeven stappen uitgerold, van de eerste schoonmaak tot operators die hun eigen standaarden beheren. Veel fabrieken blijven hangen bij stap 2 of 3, na het schoonmaken, als de bronnen van vuil en lekken echt opgelost moeten worden.\n\nExperts discussiëren of TPM een programma is of gewoon goede gewoontes; een programma met spandoeken en geen opgeloste labels mislukt hoe dan ook. Een scherpe vraag: hoeveel labels zijn er vorig kwartaal gehangen, en welk deel is gesloten?',
          ],
          why: ['Bronnen van vuil en lekken oplossen vraagt techniek en geld, niet alleen doeken, dus de uitrol vertraagt direct na de schoonmaak. Een stappenroute houdt de inspanning gaande tot de gewoonte van het team zelf is.'],
          simpler: ['Denk aan het leren van een taal. Je begint met losse woorden, dan korte zinnen, en pas na vele maanden een echt gesprek. Overslaan werkt niet, en vroeg stoppen laat je met weinig achter.'],
          example: {
            kind: 'worked',
            text: 'Pilot op één spuitgietmachine (een machine die gesmolten kunststof in een matrijs spuit). De eerste schoonmaak kost één ploeg en het team hangt 37 labels: 12 olielekken, 9 losse bouten, 6 ontbrekende afschermingen, 10 overig. Operators lossen er in de eerste week 21 zelf op; 16 gaan naar onderhoud, met de afspraak ze binnen 4 weken te sluiten.\n\nEen dagelijkse CILT-checklist van 8 punten kost 7 minuten bij de start van de ploeg. Na drie maanden zakken de storingen van 9 naar 4 per maand, en het bijvullen van hydraulische olie van 60 naar 15 liter per maand.',
          },
          ask: ['r5', 'r0'],
        },
      ],
      said: 'Wat engineers zeggen: “Als de operators hem elke dag schoonmaken, zien ze het lek in week één. Wij vinden het pas als de pomp drooggelopen is.”',
      recall: [
        {
          q: 'Een TPM-pilot verlaagde het aantal storingen op een spuitgietmachine. Hoe schat je de bespaarde stilstand per maand?',
          options: ['De gesloten labels maal de uren van de eerste schoonmaak', 'Het aantal getrainde operators maal de minuten CILT', 'Minder storingen maal de gemiddelde uren per storing', 'De daling van de OEE maal de uren in een maand'],
          answer: 'Minder storingen maal de gemiddelde uren per storing',
          why: 'Stilstand is het aantal storingen maal de duur van elke storing, dus de besparing is de afname van het aantal storingen maal de gemiddelde uren per storing.',
        },
        {
          lintOk: 'Engelse werkwoorden met dezelfde beginletters als CILT: wie de afkorting niet kent kan ze niet uitsluiten.',
          q: 'Waar staat CILT voor?',
          options: ['Check, Inform, Log, Track', 'Clean, Inspect, Lubricate, Tighten', 'Check, Isolate, Lubricate, Troubleshoot', 'Clean, Isolate, Lock, Test'],
          answer: 'Clean, Inspect, Lubricate, Tighten',
          why: 'Schoonmaken, inspecteren, smeren en aandraaien: de vier basistaken die operators bij autonoom onderhoud overnemen.',
        },
        {
          q: 'Waarom zegt TPM “schoonmaken is inspecteren”?',
          options: ['Schone machines scoren beter bij klantaudits', 'Vuil veroorzaakt de meeste machinestoringen', 'Schoonmaken bespaart de monteurs veel uren', 'Je ziet lekken, scheuren en losse delen'],
          answer: 'Je ziet lekken, scheuren en losse delen',
          why: 'Met aandacht schoonmaken brengt afwijkingen vroeg aan het licht.',
        },
        {
          q: 'Operators zijn net goed begonnen met zelf voor hun machine te zorgen. Wat breekt dat daarna het vaakst af?',
          options: ['Meldingen die maanden blijven liggen', 'Te veel operators die meedoen', 'Checklists die te kort zijn', 'Te veel visuele hulpmiddelen aan de lijn'],
          answer: 'Meldingen die maanden blijven liggen',
          why: 'Operators hangen bij een gebrek een kaartje (label). Als er maanden niets mee gebeurt, stoppen ze met melden.',
        },
        {
          q: 'Waar streeft TPM naar? Selecteer alles wat past.',
          kind: 'all',
          options: ['Nul storingen', 'Nul overuren', 'Nul defecten', 'Nul reserveonderdelen', 'Nul ongevallen'],
          answers: ['Nul storingen', 'Nul defecten', 'Nul ongevallen'],
          why: 'TPM streeft naar nul storingen, nul defecten en nul ongevallen. Overuren en reserveonderdelen zijn geen eigen doel.',
        },
        {
          q: 'Waar blijven veel fabrieken hangen bij de uitrol van autonoom onderhoud in stappen?',
          options: ['Direct aan het begin, als het team moet schoonmaken', 'In het midden, als de checklists geprint moeten worden', 'Tegen het eind, als operators hun eigen standaarden schrijven', 'Na het schoonmaken, als de bronnen van het vuil opgelost moeten worden'],
          answer: 'Na het schoonmaken, als de bronnen van het vuil opgelost moeten worden',
          why: 'Na het schoonmaken moeten de bronnen van vuil en lekken echt opgelost worden, en dat vraagt techniek en geld, niet alleen doeken.',
        },
      ],
      practice: [
        {
          q: 'Operators gaan zelf voor hun machine zorgen (autonoom onderhoud). Zet de eerste stappen in de goede volgorde.',
          kind: 'order',
          items: ['Het team maakt de machine grondig schoon', 'Wat daarbij mis blijkt, krijgt per gebrek een kaartje met een naam erop', 'Wie op het kaartje staat, lost het op en haalt het kaartje weg'],
          why: 'De eerste schoonmaak laat de afwijkingen zien, elke krijgt een label dat zegt wat er mis is en wie het oplost, en het label wordt gesloten als de oplossing klaar is.',
        },
      ],
      situation: {
        scene: 'Je bent bij een klant die met TPM begint. In de kick-off zegt de teamleider onderhoud: “Operators moeten van de machines afblijven. Die maken ze kapot, en dan is het weer ons probleem.”',
        ask: 'Hoe reageer je?',
        model: 'Terechte zorg, dus laten we het zo inrichten dat jij aan het stuur zit: jij bepaalt welke controles operators doen, jij traint ze, en alles buiten de checklist blijft bij jouw team. Wat zou je willen dat ze elke ploeg voor je zien? En kunnen we afspreken hoe snel jullie de labels oppakken die ze hangen, want daar staat of valt het mee.',
        rubric: ['Neemt de zorg serieus in plaats van eroverheen te walsen', 'Geeft onderhoud eigenaarschap over wat operators doen en over de training', 'Brengt de noodzaak van snelle opvolging van labels in'],
      },
      sayIt: 'Leg een operator in 60 seconden uit wat autonoom onderhoud betekent voor zijn dagelijkse werk en wat hij eraan heeft.',
      terms: [
        {
          term: 'TPM',
          def: 'Total Productive Maintenance: iedereen zorgt voor de machines, met nul storingen als doel.',
        },
        {
          term: 'OEE',
          def: 'Overall equipment effectiveness: beschikbaarheid × performance × kwaliteit.',
        },
        {
          term: 'Autonoom onderhoud',
          def: 'Operators doen de basiszorg en signaleren afwijkingen.',
        },
        {
          term: 'CILT',
          def: 'Clean, Inspect, Lubricate, Tighten: schoonmaken, inspecteren, smeren, aandraaien.',
        },
        {
          term: 'Label',
          def: 'Een kaartje aan een afwijking, zodat die wordt opgelost en gevolgd.',
        },
      ],
    },
    {
      id: 'eng.maintenance.cilt',
      gist: 'Een CILT-standaard maakt van basiszorg concrete controles waarvan je de afwijking in seconden ziet, met het juiste smeermiddel en de juiste hoeveelheid.',
      title: 'Een CILT-standaard schrijven',
      pre: [
        {
          q: 'Op een machine hangt een lijst met wat de operator elke dag zelf controleert. Welke regel kan hij uitvoeren zonder iemand iets te vragen?',
          options: ['Tandwielkast regelmatig controleren en eventuele problemen melden', 'Olie tandwielkast tussen min en max, dagelijks, 1 minuut', 'Zorgen dat de tandwielkast voldoende en schone olie heeft', 'Tandwielkast: inspecteren volgens de handleiding'],
          answer: 'Olie tandwielkast tussen min en max, dagelijks, 1 minuut',
          why: 'Er staat wat goed is, hoe vaak en hoe lang. Bij de andere moet de operator raden.',
        },
      ],
      parts: [
        {
          id: 'standard',
          title: 'Wat een CILT-standaard zegt',
          teach: [
            'Een CILT-standaard is het blad van één pagina bij de machine dat “zorg er goed voor” omzet in concrete controles. Per punt: wat je controleert, waar (een foto met een nummer), de methode en het gereedschap, hoe goed eruitziet, hoe vaak, hoe lang, en wie.\n\nOperators schrijven hem samen met de monteurs die de machine kennen. Een standaard die op kantoor is geschreven en op de afscherming geplakt, wordt zelden gelezen.',
          ],
          why: ['Een vage opdracht als “zorg ervoor” laat iedereen zelf bepalen wat dat betekent. Een blad dat de controle, de plek, de methode en de grens noemt, maakt het resultaat voor iedereen gelijk.'],
          simpler: ['Denk aan een breipatroon met het aantal steken, de stappen en een foto van de afgewerkte trui. Iedereen breit dezelfde trui, in plaats van te raden bij een vaag “brei iets warms”.'],
          ask: ['r4'],
        },
        {
          id: 'visual',
          title: 'Zie het in een oogopslag',
          teach: [
            'Maak afwijkend zichtbaar vanaf een meter of twee, in seconden. Een merkstreep (match mark) is een verfstreep over moer en bout: lopen de streepjes niet meer door, dan is de moer gedraaid. Een peilglas, het kijkglaasje op een tandwielkast of tank, krijgt een min- en maxstreep. Meters krijgen een groene zone.\n\nZo’n visuele controle laat ook een nieuwe operator de ronde op dag één lopen.',
          ],
          why: ['Een check die gereedschap of een getraind oog vraagt, wordt overgeslagen. Een streep, markering of gekleurde zone maakt normaal zichtbaar in een oogopslag, dus iedereen ziet wanneer er iets is veranderd.'],
          simpler: ['Denk aan een aquariumthermometer met een groene band. Je leest geen getal af. Je ziet in een oogopslag dat de naald de band verlaten heeft en het water te warm of te koud is.'],
          ask: ['r2'],
        },
        {
          id: 'lube',
          title: 'Het juiste vet, de juiste hoeveelheid',
          teach: [
            'Smeren vraagt het juiste smeermiddel, de juiste hoeveelheid, op het juiste moment en de juiste plek. Te veel vet is net zo slecht als te weinig: een overvol lager loopt warm en drukt zijn afdichtingen eruit. Twee vetten die niet samengaan mengen kan ze allebei bederven.\n\nElk smeerpunt krijgt daarom een kleurlabel voor zijn smeermiddel en een hoeveelheid in slagen van het vetpistool. Weeg wat één slag geeft; pistolen verschillen.',
          ],
          why: ['Vet houdt metalen oppervlakken uit elkaar, maar te veel geeft wrijving en warmte in het lager en duwt de afdichtingen eruit. Een ander vet kan reageren met het oude. Dus soort en hoeveelheid tellen even zwaar als het doen zelf.'],
          simpler: ['Denk aan het water geven van een plant. Te weinig en de plant droogt uit. Te veel en de wortels rotten terwijl het water over de rand van de pot loopt. De juiste hoeveelheid uit de juiste gieter houdt de plant gezond.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'round',
          title: 'Een korte ronde met eenpuntsles',
          teach: [
            'Leer elke controle aan met een one-point lesson (eenpuntsles): één blad over één onderwerp, vooral foto’s, in 5 tot 10 minuten bij de machine uitgelegd. “Zo lees je de verstoppingsindicator van het hydraulisch filter” is één les.\n\nHoud het totaal klein. Verdeel week- en maandpunten over de ploegen en tel ze bij de dagelijkse op; veel fabrieken mikken op zo’n 10 minuten per ploeg. Een langere ronde wordt overgeslagen als de lijn achterloopt.',
          ],
          why: ['Een les met een foto, geoefend aan de machine, beklijft veel beter dan een document dat je overhandigt. Een korte ronde overleeft een drukke ploeg, een lange wordt geschrapt als de lijn achterloopt.'],
          simpler: ['Denk aan de plattegrond op een enkel blad die je bij een museum krijgt: vooral plaatjes, in een minuut te lezen. Zo’n plattegrond wordt gebruikt, terwijl een dikke gids in de tas blijft.'],
          ask: ['r0'],
        },
        {
          id: 'whipping',
          title: 'Afvinken zonder te kijken',
          teach: [
            'De typische fout is blind afvinken (pencil whipping): de checklist aftekenen zonder te kijken. Je ziet het als elk vakje maandenlang OK zegt terwijl monteurs lekken blijven vinden.\n\nEen andere is punten die moeilijk bereikbaar zijn: achter een afscherming, onder de machine. Operators slaan ze over, en terecht; de oplossing is een verlengde smeerleiding of een inspectievenster, niet meer druk. Een scherpe vraag: laat me de laatste afwijking zien die deze checklist vond.',
          ],
          why: ['Een vakje afvinken is makkelijker dan controleren, en op papier is het verschil pas te zien als er een lek opduikt dat de lijst goed noemde. Slecht bereikbare punten maken overslaan begrijpelijk, dus de oplossing is toegang, niet druk.'],
          simpler: ['Denk aan een manager die declaratieformulieren tekent zonder ze te lezen. De handtekening ziet er elke dag goed uit, maar niemand leert iets. Een formulier waarvoor je ver naar een achterkantoor moet lopen blijft liggen, en een dichterbij gelegen inleverbak helpt meer dan berispen.'],
          example: {
            kind: 'worked',
            text: 'CILT-standaard voor een spuitgietmachine, drie ploegen, vijf dagen: 15 ploegen per week. Dagelijkse punten: 8 controles, 7 minuten per ploeg. Weekpunten: 4 controles van samen 20 minuten, één keer per week.\n\nVerdeeld over de week: 20 / 15 = 1,3 minuut per ploeg. Totaal: 7 + 1,3 = 8,3 minuten per ploeg, onder de 10 minuten.\n\nVet: het lager van de sluiteenheid heeft 6 gram per maand nodig. Het team weegt tien slagen van het pistool: 15 gram, dus 1,5 gram per slag. 6 / 1,5 = 4 slagen per maand, op het kleurlabel bij de smeernippel geschreven.',
          },
          ask: ['r3'],
        },
      ],
      said: 'Wat operators zeggen: “Voor de merkstrepen moest ik op elke bout een sleutel zetten. Nu zie ik een losse in het voorbijlopen.”',
      recall: [
        {
          q: 'Voor operators kosten de dagelijkse controles 6 minuten per ploeg en een wekelijkse ronde 25 minuten. Hoe houd je de tijd per ploeg kort?',
          options: ['De wekelijkse ronde maandagochtend in een keer doen', 'De dagelijkse punten laten vallen als de wekelijkse ronde klaar is', 'De wekelijkse punten verdelen over de ploegen van de week', 'Operators per ploeg laten kiezen wat ze controleren'],
          answer: 'De wekelijkse punten verdelen over de ploegen van de week',
          why: 'Als je de wekelijkse punten verdeelt, komt er per ploeg maar een beetje bij, zodat de ronde dicht bij de richtlijn van zo’n 10 minuten blijft. Een lange ronde wordt overgeslagen als de lijn achterloopt.',
        },
        {
          q: 'De ene vetspuit geeft per pompslag meer vet dan de andere. Je zet op de onderhoudslijst hoeveel vet een lager moet krijgen. Hoe schrijf je die hoeveelheid op?',
          options: ['Als een gevoel: tot er vet uit de afdichting komt', 'Als slagen, nadat je een slag van die spuit gewogen hebt', 'Als het volume van de smeernippel op het lager', 'Als een vast aantal slagen, welke spuit het ook is'],
          answer: 'Als slagen, nadat je een slag van die spuit gewogen hebt',
          why: 'Te veel vet is even slecht als te weinig, en pistolen verschillen, dus weeg je wat een slag geeft en schrijf je de hoeveelheid in slagen op.',
        },
        {
          q: 'Waar dient een merkstreep over moer en bout voor?',
          hint: 'Denk aan de dagelijkse ronde van een operator: wat wil die zonder gereedschap aan een bout kunnen controleren?',
          options: ['Hij laat zien met welk moment de moer is aangedraaid', 'Hij geeft aan welke bouten bij welke machine horen', 'Hij laat zien welke monteur de bout monteerde', 'Je ziet in één oogopslag of de moer gedraaid is'],
          answer: 'Je ziet in één oogopslag of de moer gedraaid is',
          why: 'Lopen de twee helften van de streep niet meer door, dan is de moer bewogen en raakt hij misschien los.',
        },
        {
          q: 'Op de dagelijkse controlelijst van een lijn staat al vier maanden in elk vakje OK, maar monteurs vinden daar steeds olielekken. Wat is waarschijnlijk het probleem?',
          options: ['Er wordt afgevinkt zonder te kijken', 'De checklist heeft veel te weinig punten', 'De olie op de lijn is van slechte kwaliteit', 'De monteurs melden lekken veel te vaak'],
          answer: 'Er wordt afgevinkt zonder te kijken',
          why: 'Dat is blind afvinken. Vraag waarom: een te lange ronde, slecht bereikbare punten, of niets dat gebeurt met wat operators melden.',
        },
        {
          q: 'Operators krijgen bij hun machine een lijst met dagelijkse controles. Wat hoort op één regel van die lijst? Kies alle juiste antwoorden.',
          kind: 'all',
          options: ['Hoe vaak het punt vorig jaar een storing gaf', 'Hoe een goede uitkomst eruitziet', 'Hoe vaak en hoe lang', 'Welke afwijking de vorige ronde vond'],
          answers: ['Hoe een goede uitkomst eruitziet', 'Hoe vaak en hoe lang'],
          why: 'Een CILT-regel noemt wat je controleert en waar, de methode, hoe een goede uitkomst eruitziet, hoe vaak, hoe lang en wie. Een gevonden afwijking komt op een label, een storing in het onderhoudssysteem.',
        },
      ],
      practice: [
        {
          q: 'Koppel elk visueel hulpmiddel aan wat je er in een oogopslag mee ziet.',
          kind: 'match',
          pairs: [
            ['Merkstreep', 'De moer is gedraaid'],
            ['Min- en maxmarkering op een kijkglas', 'Het oliepeil klopt'],
            ['Groene zone op een meter', 'De waarde is normaal'],
            ['Kleurlabel op een smeerpunt', 'Welk smeermiddel erin moet'],
          ],
          why: 'Elk hulpmiddel maakt van een controle een blik: de streep breekt als de moer draait, de olie staat tussen de markeringen, de naald staat in het groen en de kleur noemt het vet.',
        },
      ],
      situation: {
        scene: 'Bij een verpakkingsbedrijf heeft de CILT-checklist op lijn 2 46 punten en zou hij 35 minuten per ploeg moeten kosten. De teamleider zegt dat operators het “gewoon niet doen”.',
        ask: 'Waar kijk je met het team naar?',
        model: 'Vijfendertig minuten per ploeg is veel; geen wonder dat het wordt overgeslagen. Kunnen we de lijst lopen met twee operators en een monteur: welke punten vangen echt iets, welke kunnen naar wekelijks, welke maak je met een merkstreep of een streep op het peilglas een blik van twee seconden? En welke zijn slecht bereikbaar, zodat we de toegang oplossen? Daarna leren we de overgebleven controles aan met one-point lessons.',
        rubric: ['Ziet de lengte van de ronde als de waarschijnlijke oorzaak, niet de operators', 'Stelt voor te schrappen, anders te timen en visueel te maken, met operators en een monteur', 'Lost slecht bereikbare punten op en traint met one-point lessons'],
      },
      sayIt: 'Leg een teamleider in 60 seconden uit wat een CILT-standaard op de vloer laat werken.',
      terms: [
        {
          term: 'CILT-standaard',
          def: 'Eén blad bij de machine met elke controle: wat, waar, methode, hoe goed eruitziet, hoe vaak, hoe lang en wie.',
        },
        {
          term: 'Merkstreep',
          def: 'Een verfstreep over moer en bout die in één oogopslag laat zien of de moer gedraaid is.',
        },
        {
          term: 'Peilglas',
          def: 'Een kijkglaasje op een tandwielkast, tank of reservoir om het oliepeil te zien, met een min- en maxstreep.',
        },
        {
          term: 'One-point lesson',
          def: 'Eén blad over één onderwerp, vooral plaatjes, in een paar minuten bij de machine aangeleerd.',
        },
        {
          term: 'Blind afvinken',
          def: 'Een checklist aftekenen zonder de controles te doen.',
        },
      ],
    },
    {
      id: 'eng.maintenance.amsteps',
      gist: 'Autonoom onderhoud loopt in zeven stappen; een team gaat pas door na een stapaudit, en stap 2 pakt de bronnen van vuil aan.',
      title: 'De zeven AM-stappen en de stapaudit',
      pre: [
        {
          lintOk: 'Dat operators onderhoudswerk leren wordt vaak opgevat als reviseren; de stap gaat over begrijpen en controleren.',
          q: 'Wat leren operators in stap 4 van autonoom onderhoud, de algemene inspectie (general inspection)?',
          options: ['Hoe ze de tandwielkast en hoofdaandrijving reviseren', 'Hoe ze een nieuw product in de machine instellen', 'Hoe de systemen van de machine werken', 'Hoe ze zelf reservedelen in het CMMS boeken'],
          answer: 'Hoe de systemen van de machine werken',
          why: 'De algemene inspectie leert hydrauliek, pneumatiek, elektra en aandrijvingen op operatorniveau, zodat hun controles echte problemen vinden.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'De zeven stappen',
          teach: [
            'JIPM, het Japan Institute of Plant Maintenance, beschrijft autonoom onderhoud in zeven stappen; de namen verschillen wat per bron. 1 Eerste schoonmaak. 2 Maatregelen tegen vervuilingsbronnen en slecht bereikbare plekken. 3 Eerste schoonmaak- en smeerstandaarden. 4 Algemene inspectie: operators leren de systemen van de machine. 5 Autonome inspectie. 6 Standaardisatie. 7 Autonoom beheer.\n\nSommige trainers voegen een stap 0 toe: eerst de functies en veiligheidsrisico’s van de machine begrijpen.',
          ],
          why: ['Een grote verandering houdt beter in kleine, geordende stappen. Elke stap bouwt voort op de vorige: schoonmaken laat de fouten zien, dan worden de bronnen opgelost, dan komen de standaarden, dan wordt de inspectievaardigheid opgebouwd.'],
          simpler: ['Denk aan het beklimmen van een ladder. Je komt niet bij de hoogste sport zonder op de sporten eronder te staan, en elke sport draagt je pas als de sport eronder houdt.'],
          ask: ['r4'],
        },
        {
          id: 'sources',
          title: 'Stap 2: de bronnen aanpakken',
          teach: [
            'Bij stap 2 lopen velen vast. Een vervuilingsbron (source of contamination) is waar het vuil vandaan komt: lekkende afdichtingen, wegvliegende spanen, gemorst product. Een moeilijk bereikbare plek (hard-to-access area) is lastig schoon te maken, te controleren of te smeren.\n\nDe maatstaf is schoonmaaktijd per ploeg. Afschermingen, afdichtingen, spaanschermen en verlengde smeerleidingen moeten die flink omlaag brengen. Duurt schoonmaken nog even lang als in stap 1, dan zijn de bronnen er nog.',
          ],
          why: ['Schoonmaken bestrijdt het symptoom. Blijft er vuil komen uit een lekkende afdichting, dan is de machine de volgende ploeg weer vies. Alleen de bron oplossen, of een lastige plek bereikbaar maken, maakt schoonmaken korter.'],
          simpler: ['Denk aan het dweilen van een vloer onder een druppelende kraan. Je kunt elke dag dweilen en de plas komt terug. Pas als de kraan gemaakt is, wordt het dweilen korter.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'audit',
          title: 'De stapaudit',
          teach: [
            'Een team gaat pas naar de volgende stap na een stapaudit: een controle tegen vastgelegde criteria door de leidinggevende, daarna een manager of het TPM-bureau. Typische criteria: labels gesloten, schoonmaaktijd omlaag, de standaard in gebruik, operators die hun controles kunnen uitleggen.\n\nDe audit stopt voortgang op de kalender. Hij laat het management ook zien wat het team tegenhoudt.',
          ],
          why: ['Zonder schriftelijke criteria volgt de voortgang de kalender en kan een team doorgaan met onaf werk. Een audit door iemand buiten het team maakt van elke stap een resultaat dat je kunt controleren.'],
          simpler: ['Denk aan een judo-examen voor een nieuwe band. Je krijgt de band niet omdat er maanden voorbij zijn, maar omdat een examinator je techniek afzet tegen een lijst.'],
          ask: ['r3'],
        },
        {
          id: 'tags',
          title: 'Labels als stroom',
          teach: [
            'Volg labels als een stroom. Het sluitpercentage (tag closure rate) is het deel van de labels uit een periode dat nu gesloten is. Kijk ook naar de leeftijd van het oudste open label, en splits naar wie moet handelen: operators of onderhoud; veel fabrieken gebruiken voor elk een andere labelkleur.\n\nSorteer gesloten labels op soort. Veel olieleklabels wijzen op stap 2-werk: los de bron op, niet elke week het lek.',
          ],
          why: ['Een label is een belofte om iets op te lossen. Hoeveel er gesloten zijn, en hoe oud het oudste open label is, laat zien of beloftes worden nagekomen. Sorteren op soort toont de oorzaken die achter veel labels terugkeren.'],
          simpler: ['Denk aan een takenlijst op een prikbord. Het aantal doorgestreepte punten laat de voortgang zien, maar het oudste punt dat nog open staat laat zien wat wordt ontweken.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'model',
          title: 'Breed of diep',
          teach: [
            'Experts discussiëren over breed of diep. Breed: stap 1 op elke machine in één klap. Diep: één modelmachine, een pilot waar het team eerst stap 1 tot 3 goed doorloopt, waarna je kopieert wat werkte. Programma’s in JIPM-stijl kiezen de modelmachine.\n\nEnkele maanden per stap is gewoon. De bekende fout is een grote schoonmaak in de hele fabriek, en dan niets. Een scherpe vraag: op welke stap staat elke lijn, wie heeft geaudit, en wat hield de laatste afgekeurde audit tegen?',
          ],
          why: ['Een blitz op alle machines smeert het team uit, en het harde werk van bronnen oplossen komt nooit af. Met een modelmachine doet een team elke stap goed en zie je wat werkt voordat het gekopieerd wordt.'],
          simpler: ['Denk aan leren dansen. Je kunt van elke stijl een beetje proberen, of een wals oefenen tot het vloeit en wat je leerde daarna gebruiken voor de andere dansen.'],
          example: {
            kind: 'faded',
            text: 'Modelmachine, einde van stap 2. Drie ploegen, vijf dagen: 15 ploegen per week. Schoonmaken kostte na stap 1 45 minuten per ploeg; na kappen, nieuwe afdichtingen en een spaanscherm 18 minuten. In drie maanden hing het team 60 labels en sloot er 42; het oudste open label is 11 weken oud. De auditcriteria voor stap 3 zeggen: minstens 85% van de labels gesloten en geen label ouder dan 6 weken.',
            ask: 'Wat is het sluitpercentage, hoeveel schoonmaakuren per week heeft stap 2 opgeleverd, en haalt het team de audit?',
            reveal: 'Sluitpercentage: 42 / 60 = 70%. Schoonmaak bespaard: (45 − 18) × 15 = 405 minuten, 6,75 uur per week.\n\nHet schoonmaakresultaat is sterk, maar het team haalt de audit niet: 70% is onder 85%, en een label van 11 weken breekt de regel van 6 weken. Het auditrapport noemt de open onderhoudslabels en wie ze moet oplossen; het team blijft op stap 2 tot ze dicht zijn.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat een TPM-coördinator zegt: “In stap 1 maakten ze prachtig schoon. Toen kwamen de lekken terug, want niemand had de afdichtingen vervangen.”',
      recall: [
        {
          q: 'Operators hangen bij elk gebrek aan hun machine een kaartje (label). Het bord meldt dat 90% van de labels gesloten is, maar het oudste open label hangt er al 14 weken. Wat laat dat zien?',
          options: ['Het labelsysteem is stuk en moet door een nieuw systeem vervangen worden', 'Operators sluiten labels te snel om te kunnen controleren', 'Het percentage verbergt oude labels; kijk ook naar het oudste open label', 'Het percentage moet per ploeg opnieuw worden berekend om te kloppen'],
          answer: 'Het percentage verbergt oude labels; kijk ook naar het oudste open label',
          why: 'Een percentage telt hoeveel labels gesloten zijn, niet hoe lang de open labels wachten. De leeftijd van het oudste open label laat zien welke beloftes worden ontweken.',
        },
        {
          q: 'Operators zorgen sinds een paar maanden zelf voor hun machine. In het begin kostte schoonmaken veel tijd per ploeg, nu veel minder, en de machine blijft net zo schoon. Wat laat dat zien?',
          options: ['De operators maken minder zorgvuldig schoon', 'De bronnen van vuil en lekken zijn aangepakt', 'De machine draait minder ploegen', 'De stapaudit is overgeslagen'],
          answer: 'De bronnen van vuil en lekken zijn aangepakt',
          why: 'Als schoonmaken nog even lang duurde, waren de bronnen er nog. Een grote daling betekent dat afschermingen, afdichtingen en spaanschermen hun werk doen.',
        },
        {
          q: 'Een AM-team is klaar met de eerste schoonmaak en plant nu stap 2 van autonoom onderhoud. Waar gaat stap 2 over?',
          options: ['Vuilbronnen wegnemen en lastige plekken bereikbaar maken', 'De machine voor het eerst van boven tot onder schoonmaken', 'Operators leren hoe de hydrauliek en aandrijvingen van de machine werken', 'De eerste schoonmaak- en smeerstandaarden opschrijven'],
          answer: 'Vuilbronnen wegnemen en lastige plekken bereikbaar maken',
          why: 'Stap 1 maakt schoon, stap 2 zorgt dat het vuil niet terugkomt en dat schoonmaken en controleren makkelijker wordt, stap 3 schrijft de standaarden.',
        },
        {
          q: 'Een team operators werkt in stappen aan de zorg voor zijn eigen machine. De plantmanager vraagt wanneer het team door mag naar de volgende stap. Wat is het antwoord?',
          options: ['Als de geplande maanden voor de stap om zijn', 'Als de plantmanager de volgende stap aankondigt', 'Als de operators van het team de training een keer hebben gedaan', 'Als het een stapaudit haalt op vastgelegde criteria'],
          answer: 'Als het een stapaudit haalt op vastgelegde criteria',
          why: 'Bij zo’n audit kijkt iemand of aan de criteria van de stap is voldaan. Daarmee telt het resultaat en niet de kalender.',
        },
        {
          q: 'Operators die zelf voor hun machine zorgen, hebben al schoongemaakt en eigen standaarden gemaakt. Zet de latere stappen van hun programma in de goede volgorde.',
          kind: 'order',
          items: ['Leren hoe de systemen van de machine werken', 'Met die kennis zelf de hele machine inspecteren', 'Die eigen inspecties vastleggen in een vaste werkwijze voor de werkplek', 'Als team die werkwijze zelf sturen en verbeteren'],
          why: 'Na de algemene inspectie, waar operators de systemen leren kennen, volgen autonome inspectie, standaardisatie en ten slotte autonoom beheer.',
        },
        {
          q: 'Operators moeten zelf voor machines gaan zorgen. Een fabriek maakte daarvoor in een maand alle 30 machines schoon, en daarna gebeurde er niets meer. Wat ging er mis?',
          options: ['Ze ging eerst diep op één machine en pas daarna breed', 'Ze ging meteen breed en niet eerst diep op één machine', 'Ze kopieerde een modelmachine naar de andere machines', 'Ze keurde de stappen met een veel te strenge audit'],
          answer: 'Ze ging meteen breed en niet eerst diep op één machine',
          why: 'Een fabrieksbrede schoonmaak zonder modelmachine en zonder stappen erachter is de gebruikelijke mislukking: eerst breed in plaats van diep.',
        },
      ],
      practice: [
        {
          q: 'Operators gaan zelf voor hun machine zorgen, en op het teambord staan nieuwe woorden. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['Bron van vervuiling', 'Waar het vuil vandaan komt'],
            ['Moeilijk bereikbare plek', 'Een plek die lastig te reinigen, te controleren of te smeren is'],
            ['Stapaudit', 'Een controle tegen schriftelijke criteria voor de volgende stap'],
            ['Sluitingspercentage van labels', 'Het deel van de gehangen labels dat nu gesloten is'],
          ],
          why: 'Stap 2 pakt de bronnen van vuil en de moeilijke plekken aan, een stapaudit is de poort naar elke stap, en het sluitingspercentage telt hoeveel labels gesloten zijn.',
        },
      ],
      situation: {
        scene: 'Een voedingsmiddelenfabriek begon een jaar geleden met TPM. Alle 30 machines kregen in één maand een eerste schoonmaak. Sindsdien toont het labelbord 410 open labels, het oudste van afgelopen voorjaar. Het management vraagt je waarom “TPM niet meer werkt”.',
        ask: 'Wat raad je aan?',
        model: 'Volgens mij zijn we breed gegaan voordat we diep gingen. Ik zou voorlopig stoppen met nieuwe labels in de hele fabriek, één modelmachine op de bottleneck kiezen en die goed door stap 2 en 3 halen, met een wekelijkse labelreview en een stapaudit. Ondertussen verdelen onderhoud en operators de 410 labels, sluiten eerst de veiligheidslabels en zetten een doel voor de oudste. Daarna kopiëren we wat werkte naar de volgende machines.',
        rubric: ['Benoemt breed-voor-diep en de open labels als oorzaak', 'Stelt een modelmachine voor met stapaudits en een wekelijkse labelreview', 'Geeft een plan voor de open labels, veiligheid eerst, voordat het verder wordt uitgerold'],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom autonoom onderhoud in stappen met audits gaat in plaats van met één grote schoonmaak.',
      terms: [
        {
          term: 'Vervuilingsbron',
          def: 'Waar vuil, olie, spanen of product vandaan komen, zoals een lekkende afdichting; stap 2 neemt die weg.',
        },
        {
          term: 'Moeilijk bereikbare plek',
          def: 'Een plek die lastig schoon te maken, te controleren of te smeren is; stap 2 maakt hem bereikbaar.',
        },
        {
          term: 'Stapaudit',
          def: 'Een controle tegen vastgelegde criteria voordat een AM-team naar de volgende stap mag.',
        },
        {
          term: 'Sluitpercentage',
          def: 'Het deel van de labels uit een periode dat inmiddels gesloten is.',
        },
        {
          term: 'Modelmachine',
          def: 'Eén pilotmachine die de eerste AM-stappen goed doorloopt, zodat de rest van de fabriek kan kopiëren wat werkte.',
        },
      ],
    },
    {
      id: 'eng.maintenance.pillars',
      gist: "TPM begint bij verliezen, niet bij gereedschappen: elke pijler krijgt een verliesdoel in uren of euro's, want activiteiten tellen zegt niets over resultaat.",
      title: 'TPM als programma: pijlers en verliezen',
      pre: [
        {
          q: 'Welk verlies pakt de pijler kwaliteitsonderhoud (quality maintenance) van TPM aan?',
          hint: 'De pijler heet kwaliteit én onderhoud. Zoek het verlies waar die twee elkaar raken.',
          options: ['Defecten door de machineconditie', 'Verliezen door een slecht ontwerp van de verpakking', 'Fouten in de papieren van de kwaliteitsafdeling', 'Storingen door een gebrek aan smering'],
          answer: 'Defecten door de machineconditie',
          why: 'Kwaliteitsonderhoud legt de machinecondities vast en bewaakt ze, zodat defecten niet kunnen ontstaan.',
        },
      ],
      parts: [
        {
          id: 'pillars',
          title: 'Acht pijlers',
          teach: [
            'JIPM noemt acht pijlers: autonoom onderhoud, gericht verbeteren, gepland onderhoud, kwaliteitsonderhoud, opleiding en training, early equipment management, office-TPM en veiligheid, gezondheid en milieu. 5S, een opgeruimde en geordende werkplek, wordt vaak als fundament getekend.\n\nNakajima’s boeken in de jaren tachtig brachten TPM buiten Japan. Nippondenso, een toeleverancier van Toyota, wordt vaak genoemd onder de eerste fabrieken die rond 1971 de Japanse PM-prijs voor TPM wonnen; JIPM reikt nog steeds TPM-awards uit.',
          ],
          why: ['Elke pijler dekt een andere kant van het machineleven, van dagelijkse zorg tot ontwerp en training. Een nette werkplek eronder maakt problemen zichtbaar, zodat elke pijler iets stevigs heeft om op te bouwen.'],
          simpler: ['Denk aan een tafel. Het blad ligt alleen recht als alle poten er zijn en op een vlakke vloer staan, dus de poten en de vloer eronder tellen zwaarder dan het blad.'],
          ask: ['r4'],
        },
        {
          id: 'losses',
          title: 'Begin bij verliezen',
          teach: [
            'TPM begint bij verliezen, niet bij gereedschappen. Op machineniveau zijn dat de zes grote verliezen; dat zijn de verliezen die de OEE telt. JIPM breidde de lijst later uit tot 16 grote verliezen: 8 machineverliezen, 5 verliezen in mensuren en 3 in middelen (energie, gereedschap en materiaalrendement).\n\nEen verliesboom (loss tree) splitst het totale verlies uit naar lijn, machine en soort verlies, zodat elke pijler een verlies krijgt met uren of euro’s erop.',
          ],
          why: ['Gereedschappen laten alleen zien wat mensen deden. Een verlies in uren of euro’s laat zien wat de machine niet opleverde, zodat de inzet naar het grootste gat gaat en voortgang later te controleren is.'],
          simpler: ['Denk aan een emmer met gaten. Voordat je meer water erin giet, kijk je waar het eruit loopt en hoe snel. Zo stop je het grootste gat dicht en niet een onbelangrijk spleetje.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'improve',
          title: 'Drie pijlers aan het werk',
          teach: [
            'Gericht verbeteren (focused improvement) betekent kleine teams die één specifiek verlies aanpakken met oorzaakanalyse, zoals een omstelling of een terugkerende vastloper. Kwaliteitsonderhoud zoekt de machinecondities achter defecten (een versleten geleiding, een verlopende temperatuur) en zet ze op een controle.\n\nEarly equipment management brengt lessen van de huidige machines naar nieuwe: makkelijk schoon te maken, te inspecteren en om te stellen, voordat de inkooporder getekend is.',
          ],
          why: ['Een klein team met een duidelijk verlies kan doorgraven tot de echte oorzaak in plaats van symptomen te bestrijden. De condities achter defecten aanpakken en schoonmaakgemak in nieuwe machines ontwerpen voorkomt dat hetzelfde verlies terugkomt.'],
          simpler: ['Denk aan een vergrootglas in de zon. Uitgespreid verwarmt het licht het papier alleen, maar gebundeld op een klein plekje brandt het er doorheen.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'programme',
          title: 'Plan en modellijn',
          teach: [
            'Een programma heeft een masterplan voor een aantal jaren nodig, een pijlereigenaar per pijler (meestal een manager), een modellijn waar alle pijlers eerst samen werken, en een stuurgroep die maandelijks de verliezen bespreekt. Reken op jaren, niet maanden, tot een awardniveau.\n\nWorld Class Manufacturing, in de jaren 2000 bij Fiat ontwikkeld met Hajime Yamashina, groeide uit TPM en koppelt elk verlies aan kosten; dat heet daar cost deployment.',
          ],
          why: ['Pijlers draaien op veranderde gewoonten, niet op een aankoop, en gewoonten veranderen langzaam. Een masterplan, een eigenaar per pijler en een modellijn geven richting, terwijl een maandelijkse bespreking de verliezen in beeld houdt.'],
          simpler: ['Denk aan toewerken naar een hardloopwedstrijd over lange afstand. De afstand groeit over vele maanden, met elke week rust en een check van de voortgang, en de volle afstand loop je niet in de openingsweek.'],
          ask: ['r5'],
        },
        {
          id: 'pitfalls',
          title: 'Typische mislukkingen',
          teach: [
            'Experts discussiëren of TPM een eigen programma moet zijn of onderdeel van één leansysteem. Hoe dan ook keren dezelfde fouten terug: alle acht pijlers tegelijk gestart, pijlerteams met vergaderingen maar zonder verliesdoel, en AM zonder onderhoud erachter.\n\nEen scherpe vraag: welk verlies, in uren of euro’s, pakt elke pijler dit jaar aan, en hoeveel is het al gedaald?',
          ],
          why: ['Alles tegelijk starten smeert de aandacht uit, en zonder verliesdoel kan niemand zien of een vergadering iets veranderde. Zonder onderhoud erachter vinden operators fouten die niemand oplost, zodat de inzet wegzakt.'],
          simpler: ['Denk aan een puzzeldoos die je helemaal uitstort, waarna je aan elk deel van het plaatje tegelijk begint. Zonder het plaatje op het deksel om naar te kijken krijg je veel losse hoopjes en geen afgemaakte hoek.'],
          example: {
            kind: 'faded',
            text: 'De bottleneckvuller van een zuivelfabriek heeft 6.000 geplande uren per jaar. De verliesboom van vorig jaar toont: storingen 420 uur, omstellen 510 uur, microstops en langzaam draaien 600 uur, en kwaliteitsverlies (afkeur en herbewerking) 150 uur.',
            ask: 'Welk deel van de geplande tijd gaat in totaal verloren, en welke pijler trekt elk verlies?',
            reveal: 'Totaal: 420 + 510 + 600 + 150 = 1.680 uur, 1.680 / 6.000 = 28% van de geplande tijd.\n\nMicrostops en langzaam draaien (600 u): gericht verbeteren, met AM voor de vastlopers door vuil en slijtage. Omstellen (510 u): gericht verbeteren met een team voor snel omstellen (SMED, een methode om omstellen te verkorten). Storingen (420 u): gepland onderhoud met AM. Kwaliteit (150 u): kwaliteitsonderhoud. Elk verlies krijgt dan een eigenaar.',
          },
          ask: ['r3', 'r6', 'c1'],
        },
      ],
      said: 'Wat een plantmanager zegt: “We hadden acht pijlerborden en niemand kon me vertellen welk verlies omlaag was gegaan.”',
      recall: [
        {
          q: 'Een verbeterteam vraagt om een verliesboom van de lijn: een schema dat het totale verlies steeds verder uitsplitst. Wat krijgt het team daarmee in handen?',
          hint: 'Een boom begint bij het totaal en vertakt steeds verder. Wat heb je in handen aan het eind van een tak?',
          options: ['Een lijst met vergaderingen die de pijler moet houden', 'Een trainingscursus voor het pijlerteam', 'Een specifiek verlies met uren of euro’s erop', 'Een budget voor de nieuwe apparatuur van de pijler'],
          answer: 'Een specifiek verlies met uren of euro’s erop',
          why: 'Een verliesboom splitst het totale verlies uit naar lijn, machine en soort verlies. Zo krijgt een pijler een verlies met uren of euro’s erop om op te richten.',
        },
        {
          q: 'TPM kent zes grote verliezen aan machines, zoals storingen en omstellen. Het Japanse instituut JIPM maakte er later zestien van. Waar gaan de extra verliezen over?',
          options: ['Verliezen in de verkoopprognose en het orderboek', 'Mensuren en middelen zoals energie en gereedschap', 'Verliezen van de garantie en de restwaarde van de machine', 'Verliezen door papierwerk op de kwaliteitsafdeling'],
          answer: 'Mensuren en middelen zoals energie en gereedschap',
          why: 'De 16 grote verliezen voegen verliezen van mensuren en van middelen toe aan de machineverliezen.',
        },
        {
          q: 'TPM verdeelt het werk over acht teams (pijlers). Welke pijler zorgt dat nieuwe machines makkelijk schoon te maken, te inspecteren en om te stellen zijn?',
          options: ['Veiligheid, gezondheid en milieu', 'Kwaliteitsonderhoud', 'Office-TPM (TPM op kantoor)', 'Early equipment management'],
          answer: 'Early equipment management',
          why: 'Die brengt lessen van de huidige machines naar het ontwerp en de inkoop van nieuwe.',
        },
        {
          q: 'Een klant werkt aan TPM, een programma waarin acht teams (pijlers) de verliezen aan machines aanpakken. De directie wil weten of het echt werkt. Welke controle zegt het meest?',
          options: ['Hoeveel pijlervergaderingen er dit jaar zijn geweest', 'Of elke pijler een verliesdoel in uren of euro’s heeft', 'Hoeveel operators de TPM-training inmiddels hebben gevolgd', 'Of de pijlerborden netjes bijgewerkt aan de wand hangen'],
          answer: 'Of elke pijler een verliesdoel in uren of euro’s heeft',
          why: 'TPM gaat over verliezen verkleinen; activiteiten tellen zegt niets over resultaat.',
        },
        {
          q: 'Op een poster van TPM, een aanpak voor machinezorg met acht onderdelen (pijlers), staat 5S onder die pijlers getekend. Wat geeft 5S aan de pijlers?',
          options: ['Een lijst van de zes grote verliezen voor de pijlers', 'Een scoresysteem voor de pijlers bij award-audits', 'Een opgeruimde, geordende werkplek als basis', 'Een trainingsbudget voor de TPM-pijlers'],
          answer: 'Een opgeruimde, geordende werkplek als basis',
          why: '5S is de opgeruimde, geordende werkplek die vaak onder de pijlers wordt getekend als fundament.',
        },
        {
          q: 'Een plantmanager plant een TPM-programma en wil een modellijn. Waar dient die lijn voor?',
          options: ['Het is de lijn met de laagste verliezen, bewaard als showstuk', 'Het is de lijn waar de pijlerborden worden bewaard', 'Het is de lijn die de andere lijnen auditeert', 'De pijlers werken er eerst samen, zodat de fabriek ziet wat werkt'],
          answer: 'De pijlers werken er eerst samen, zodat de fabriek ziet wat werkt',
          why: 'Op een modellijn werken de pijlers samen op een klein deel van de fabriek, en de fabriek kopieert wat bewezen werkt.',
        },
        {
          q: 'Operators melden met kaartjes de gebreken aan hun machine, maar de onderhoudsdienst krijgt geen tijd om ze te verhelpen. Wat gebeurt er waarschijnlijk?',
          options: ['Operators gaan de fouten zelf repareren', 'De labels worden sneller gesloten dan eerst', 'Labels stapelen zich op en het vertrouwen daalt', 'Kwaliteitsonderhoud neemt de labels over'],
          answer: 'Labels stapelen zich op en het vertrouwen daalt',
          why: 'Zelf onderhoud door operators zonder onderhoudsdienst erachter laat gevonden gebreken liggen, en het team verliest het geloof erin.',
        },
      ],
      practice: [
        {
          q: 'TPM verdeelt het verbeteren van machines over teams met elk een eigen taak (pijlers). Wat doet elk van deze drie?',
          kind: 'match',
          pairs: [
            ['Gericht verbeteren', 'Een klein team pakt een specifiek verlies aan'],
            ['Kwaliteitsonderhoud', 'Controleert de machinecondities achter defecten'],
            ['Early equipment management', 'Brengt lessen van huidige machines in nieuwe'],
          ],
          why: 'Gericht verbeteren pakt een verlies aan, kwaliteitsonderhoud bewaakt de condities die defecten voorkomen, en early equipment management ontwerpt schoonmaak- en inspectiemakkelijkheid in nieuwe machines.',
        },
        {
          q: 'Een plantmanager zet een TPM-programma op. Welke dingen horen bij de opzet?',
          kind: 'all',
          options: ['Een masterplan voor meerdere jaren', 'Een pijlereigenaar per pijler', 'Acht pijlers die in dezelfde maand tegelijk starten', 'Een modellijn waar de pijlers eerst samen werken', 'Pijlerteams zonder verliesdoel'],
          answers: ['Een masterplan voor meerdere jaren', 'Een pijlereigenaar per pijler', 'Een modellijn waar de pijlers eerst samen werken'],
          why: 'Een programma heeft een meerjarenplan, een eigenaar per pijler en een modellijn nodig. Alles tegelijk starten en pijlers zonder verliesdoel zijn de gebruikelijke mislukkingen.',
        },
      ],
      situation: {
        scene: 'Een nieuwe plantmanager wil TPM “uitrollen” in een fabriek met 400 mensen, binnen een jaar, met alle acht pijlers vanaf januari. Ze vraagt je het plan mee te schrijven.',
        ask: 'Wat adviseer je?',
        model: 'Ik zou bij de verliezen beginnen: een verliesboom voor de bottlenecklijn, zodat we weten waar de uren heen gaan. Dan twee of drie pijlers waar de verliezen zitten, waarschijnlijk autonoom en gepland onderhoud plus gericht verbeteren, op één modellijn met pijlereigenaren en doelen in uren. De andere pijlers volgen als de modellijn werkt. En ik zou in jaren plannen, niet in één jaar.',
        rubric: ['Begint bij een verliesboom in plaats van bij de acht pijlers', 'Stelt een paar pijlers op een modellijn voor, elk met een eigenaar en een verliesdoel', 'Kiest een realistische horizon van meerdere jaren'],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een TPM-programma begint bij verliezen en een modellijn, niet bij acht pijlers tegelijk.',
      terms: [
        {
          term: 'Acht pijlers',
          def: 'De TPM-structuur van JIPM: autonoom onderhoud, gericht verbeteren, gepland onderhoud, kwaliteitsonderhoud, opleiding en training, early equipment management, office-TPM, en veiligheid, gezondheid en milieu.',
        },
        {
          term: 'Gericht verbeteren',
          def: 'Kleine teams die één specifiek verlies aanpakken met oorzaakanalyse.',
        },
        {
          term: 'Kwaliteitsonderhoud',
          def: 'De machinecondities vastleggen en controleren waaronder geen defecten kunnen ontstaan.',
        },
        {
          term: 'Early equipment management',
          def: 'Lessen van de huidige machines gebruiken, zodat nieuwe makkelijk schoon te maken, te inspecteren, om te stellen en te onderhouden zijn.',
        },
        {
          term: 'Verliesboom',
          def: 'Een uitsplitsing van alle verliezen naar lijn, machine en soort verlies, zodat elke verbeteractie een doel heeft.',
        },
      ],
    },
    // Topic: Werkvoorbereiding, planning en reservedelen
    {
      id: 'eng.maintenance.cmms',
      gist: 'Een backlog van twee tot vier weken is gezond en 90% PM-compliance is een gangbaar streven; zonder echte terugkoppeling is de storingshistorie bijna onbruikbaar.',
      title: 'Onderhoudssysteem, werkorders en backlog',
      pre: [
        {
          q: 'Een fabriek heeft 8 monteurs met een werkweek van 40 uur en een onderhoudsbacklog (goedgekeurd werk dat nog niet gedaan is) van 3.200 uur. Is dat gezond?',
          options: ['Ja, zo’n 2 weken werk', 'Ja, zo’n 4 weken werk', 'Niet te zeggen zonder de OEE', 'Nee, zo’n 10 weken werk'],
          answer: 'Nee, zo’n 10 weken werk',
          why: '3.200 / (8 × 40) = 10 weken. Twee tot vier weken is de gangbare gezonde bandbreedte.',
        },
      ],
      parts: [
        {
          id: 'register',
          title: 'Het CMMS en het register',
          teach: [
            'Een CMMS (computerised maintenance management system, een onderhoudsmanagementsysteem) is de onderhoudsdatabase: SAP PM, Maximo, en in Nederland vaak Ultimo.\n\nHet bevat het assetregister (elke machine in een boomstructuur: fabriek, lijn, machine, onderdeel), werkorders, preventieve plannen, reserveonderdelen en historie. De data is maar zo goed als wat monteurs erin typen.',
          ],
          why: ['Een systeem met opdrachten en historie is zo betrouwbaar als de invoer. De boomstructuur laat zien waar elk onderdeel in de fabriek zit, en de historie helpt alleen als monteurs die goed invullen.'],
          simpler: ['Denk aan de catalogus van een bibliotheek. Elk boek heeft een eigen nummer en een plek op de plank, en de catalogus helpt alleen als elk nieuw boek goed wordt ingevoerd. Een slordige invoer maakt het boek moeilijk te vinden.'],
          ask: ['r4'],
        },
        {
          id: 'flow',
          title: 'De loop van een werkorder',
          teach: [
            'Zo loopt een werkorder: melding (iemand meldt een probleem), goedgekeurd, gepland (taken, onderdelen, uren), ingepland (een datum), uitgevoerd, afgemeld met terugkoppeling (wat gevonden, wat gedaan, hoeveel tijd), gesloten.\n\nStoringsorders worden vaak achteraf aangemaakt. Terugkoppeling als “gemaakt” of “opgelost” maakt oorzaakanalyse (root cause analysis) onmogelijk. Goede fabrieken gebruiken storingscodes (failure codes): wat faalde, waarom, en wat is er gedaan, gekozen uit een korte lijst.\n\n“Gemaakt” als terugkoppeling is als “goed” op de vraag hoe je vakantie was: beleefd, en je weet nog niks.',
          ],
          why: ['Elke fase laat zien wie op wie wacht en waar klussen blijven hangen. Terugkoppeling en storingscodes maken van een gesloten klus data, zodat terugkerende storingen en hun oorzaken zichtbaar worden in plaats van te verdwijnen achter het woord gemaakt.'],
          simpler: ['Denk aan het volgen van een pakket. Elke fase wordt vastgelegd, van afgegeven tot bezorgd, en een notitie aan het eind over wat er gebeurde laat zien waar pakketten steeds weer misgaan.'],
          ask: ['r3', 'c0', 'c1'],
        },
        {
          id: 'criticality',
          title: 'Kritikaliteit rangschikken',
          teach: [
            'De kritikaliteit van elke asset scoor je op veiligheid, kwaliteit, impact op output (is het de bottleneck?), kosten en redundantie (is er een tweede machine?), meestal in A, B en C. A krijgt conditiemonitoring en kritische reservedelen; C draait tot hij stuk gaat. De score toont waar zorg en reservedelen het meest opleveren.\n\nEen tandwielkast van €12.000 met 14 weken levertijd leg je op voorraad als hij op de bottleneck zit. Veel magazijnen hebben miljoenen aan onderdelen liggen, waarvan vaak een groot deel al jaren niet bewogen heeft.',
          ],
          why: ['Zorg en reservedelen kosten geld, dus ze gaan naar waar uitval het zwaarst weegt: veiligheid, kwaliteit, output en geen tweede machine. Asset voor asset scoren vervangt de luidste stem door een rangorde die je kunt vergelijken.'],
          simpler: ['Denk aan triage op een spoedeisende hulp. De verpleegkundige sorteert binnenkomers op hoe ernstig het is en hoe snel het erger wordt, zodat de schaarse artsen naar de gevallen gaan waar wachten de meeste schade doet.'],
          ask: ['r2'],
        },
        {
          id: 'backlog',
          title: 'Backlog en PM-compliance',
          teach: [
            'Backlog: goedgekeurd werk dat nog niet gedaan is, in uren. Deel door de uren van de ploeg per week en je hebt weken.\n\nTwee tot vier weken is gezond. Onder de twee: misschien vind je het werk niet. Boven de zes: het werk stapelt zich op en preventieve taken schuiven.\n\nZet er de PM-compliance naast: het deel van de PM-taken (preventive maintenance, preventief onderhoud) dat op tijd gedaan is. Fabrieken streven vaak naar 90% of meer.',
          ],
          why: ['Delen door de uren van de ploeg per week maakt van een stapel uren de tijd die de ploeg nodig heeft om die weg te werken. PM-compliance voegt de andere helft toe: worden de geplande preventieve taken ook echt gedaan.'],
          simpler: ['Denk aan een wasmand. Een mand die altijd leeg is, betekent dat er kleren niet worden verzameld, en een mand die overloopt betekent dat het wassen het niet bijhoudt.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'struggling',
          title: 'Een fabriek in nood',
          teach: [
            'Wat je ziet in een fabriek die het moeilijk heeft: een backlog die elke maand groeit, PM-compliance onder de 70%, en storingswerk boven de 30% van de uren.\n\nExperts discussiëren over de tolerantie: is een maandtaak die 10 dagen te laat is nog “op tijd”? Sommige fabrieken verruimen die tolerantie stilletjes, en de score springt omhoog. Een scherpe vraag: laat me de PM-taken zien die vorige maand geschrapt of uitgesteld zijn, en wie dat besloot.',
          ],
          why: ['Storingen eten de uren op die preventief werk nodig heeft, zodat er weer meer storingen komen in een kringloop. Een ruimere tolerantie verhoogt de score zonder meer werk, daarom zegt de vraag naar uitgestelde taken meer.'],
          simpler: ['Denk aan het hozen van een roeiboot. Zolang er water blijft binnenkomen gaat al je tijd op aan scheppen en wordt het lek nooit gevonden. Pas als het lek gedicht is, stopt het hozen.'],
          example: {
            kind: 'worked',
            text: 'CMMS-rapport van een bakkerij, afgelopen kwartaal. Zes monteurs × 40 uur = 240 uur per week. Backlog 1.150 uur, dus 1.150 / 240 = 4,8 weken. PM-compliance 68%.\n\nStoringswerk is 42% van alle uren. Eén asset, de oventransportband, neemt 31% van de storingsuren.\n\nLezing: het team is brandjes aan het blussen, preventieve taken schuiven omdat storingen de uren opeten, en de backlog groeit. Twee acties: een oorzaakteam op de oventransportband, en vier beschermde PM-uren per monteur per week.',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat engineers zeggen: “Onze backlog is acht weken en de PM-compliance zestig procent. We onderhouden niet, we repareren alleen nog.”',
      recall: [
        {
          q: 'De onderhoudsbacklog, het goedgekeurde werk dat nog moet gebeuren, is gezakt tot ruim onder twee weken werk voor de ploeg. Wat kan dat betekenen?',
          options: ['Het werk stapelt zich op en preventieve taken schuiven', 'De machines in de fabriek zijn nu in goede conditie', 'De ploeg vindt misschien niet al het nodige werk', 'Het onderhoudssysteem telt goedgekeurd werk niet meer mee'],
          answer: 'De ploeg vindt misschien niet al het nodige werk',
          why: 'Een erg kleine backlog kan betekenen dat de ploeg geen bekend werk meer heeft, niet dat er niets hoeft. Werk dat niet gevonden wordt, wordt ook niet opgeschreven.',
        },
        {
          q: 'Een planner meldt de onderhoudsbacklog: de uren van al het goedgekeurde werk dat nog moet gebeuren. Welke post uit het onderhoudssysteem laat hij buiten die som?',
          options: ['Een pomprevisie die stilligt totdat haar reserveonderdelen binnen zijn', 'Een lek dat een operator vanochtend heeft gemeld, nog niet beoordeeld', 'Een lagerwissel die voor de stop van volgende week is ingepland', 'Een preventieve taak waarvan de vervaldatum inmiddels is verstreken'],
          answer: 'Een lek dat een operator vanochtend heeft gemeld, nog niet beoordeeld',
          hint: 'Kijk waar iedere post in de loop van een werkorder staat.',
          why: 'Een melding die niemand heeft beoordeeld is nog geen goedgekeurd werk, dus die telt pas na goedkeuring mee. Een taak die op onderdelen wacht, een klus die in een stilstand is ingepland en een te late preventieve taak zijn goedgekeurd en nog te doen, dus die tellen mee.',
        },
        {
          q: 'Een fabriek rangschikt haar assets op kritikaliteit. Welke van deze assets krijgt waarschijnlijk klasse A?',
          options: ['De koffieautomaat in de kantine van de fabriek', 'Een transportband met twee reservemotoren op voorraad', 'De bottleneckpers, 14 weken levertijd', 'De reserveheftruck van de fabriek bij de expeditie'],
          answer: 'De bottleneckpers, 14 weken levertijd',
          why: 'Uitval legt de output lang stil: grote impact en geen redundantie.',
        },
        {
          q: 'Maanden later bestudeert een betrouwbaarheidsteam de storingshistorie in het CMMS. Wat maakt die historie bijna onbruikbaar?',
          options: ['Terugkoppeling als “gemaakt” zonder oorzaak', 'Te veel werkorders in het onderhoudssysteem', 'Een assetboom gebruiken voor de machines in de fabriek', 'Werkorders op hun datum inplannen'],
          answer: 'Terugkoppeling als “gemaakt” zonder oorzaak',
          why: 'Zonder wat er gevonden en gedaan is, vind je terugkerende storingen en hun oorzaken niet.',
        },
        {
          q: 'Een fabriek richt het assetregister in van haar nieuwe CMMS. Hoe moeten de machines worden geordend?',
          hint: 'Later vraag je iets over één klein ding en over de hele fabriek. Wat moet het systeem dan over hun verband weten?',
          options: ['In een platte lijst van machines gesorteerd op aankoopdatum', 'In een boomstructuur van fabriek naar lijn, machine en onderdeel', 'Op de monteur die de machines het laatst repareerde', 'Op naam van de leverancier, met reservedelen en machines door elkaar'],
          answer: 'In een boomstructuur van fabriek naar lijn, machine en onderdeel',
          why: 'Een boomstructuur laat zien waar elk onderdeel in de fabriek zit, zodat werkorders en historie op de juiste plek komen.',
        },
        {
          q: 'Een preventieve taak mocht 3 dagen te laat zijn en nog als op tijd tellen. Een fabriek maakt daar 10 dagen van, en het percentage op tijd springt omhoog. Wat laat dat zien?',
          options: ['Monteurs doen de taken nu veel sneller', 'De backlog aan goedgekeurd werk is weggewerkt', 'De fabriek heeft minder preventieve taken in de plannen', 'De score steeg zonder dat er meer werk is gedaan'],
          answer: 'De score steeg zonder dat er meer werk is gedaan',
          why: 'Een ruimere marge (tolerantie) telt late taken als op tijd, dus de score verbetert terwijl hetzelfde werk wordt gedaan.',
        },
      ],
      practice: [
        {
          q: 'Een operator heeft een lek gemeld bij onderhoud. Zet wat daarna met die melding gebeurt in de goede volgorde.',
          kind: 'order',
          items: ['Iemand beslist dat de klus gedaan moet worden', 'De werkvoorbereider bepaalt welke onderdelen en uren de klus vraagt', 'Met die uren krijgt de klus een datum in de planning', 'Op die datum voert de monteur de klus uit', 'De monteur noteert wat hij vond en deed'],
          why: 'Een melding wordt eerst goedgekeurd. Daarna wordt de klus voorbereid met taken, onderdelen en uren, ingepland op een datum, uitgevoerd en afgemeld met terugkoppeling.',
        },
        {
          q: 'Een monteur rondt een klus af en vult de terugkoppeling op de werkorder in. Welke dingen horen daarin?',
          kind: 'all',
          options: ['Hoe de monteur de werkvoorbereider beoordeelt', 'Wat er op de machine gevonden is', 'De nieuwprijs van de machine', 'Wat er gedaan is om het te herstellen', 'De naam van de leverancier van het CMMS'],
          answers: ['Wat er op de machine gevonden is', 'Wat er gedaan is om het te herstellen'],
          why: 'De terugkoppeling legt vast wat gevonden en wat gedaan is, zodat latere analyse terugkerende storingen en hun oorzaken kan vinden.',
        },
      ],
      situation: {
        scene: 'Je hebt stilstanddata nodig voor een project bij een metaalbedrijf. In het CMMS staat bij 70% van de storingsorders van vorig jaar alleen “gerepareerd” of “OK”.',
        ask: 'Wat doe je?',
        model: 'Ik ga niet het hele jaar analyseren. Ik ga met de werkvoorbereider zitten, pak de drie assets met de meeste storingsuren, en loop die orders door met de monteurs die ze gedaan hebben, want die weten het meestal nog. Daarna stel ik een simpele set storingscodes voor: wat faalde, waarom, wat is er gedaan, zodat de data volgend kwartaal wél voor ons werkt.',
        rubric: ['Beperkt de scope tot de paar assets die het meest uitmaken', 'Gebruikt de kennis van monteurs om de gaten te vullen', 'Stelt een eenvoudige verbetering voor de datakwaliteit voor'],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit wat de onderhoudsbacklog zegt en wanneer die reden tot zorg is.',
      terms: [
        {
          term: 'CMMS',
          def: 'Onderhoudsdatabase met assets, werkorders, PM-plannen, reservedelen en historie.',
        },
        {
          term: 'Assetregister',
          def: 'De lijst van elke machine en elk onderdeel in een boomstructuur, elk met een eigen nummer.',
        },
        {
          term: 'Werkorder',
          def: 'Een klus met taken, onderdelen, uren en terugkoppeling, gevolgd van melding tot afsluiting.',
        },
        {
          term: 'Kritikaliteit',
          def: 'Hoe zwaar de uitval van een asset weegt: gevolg gecombineerd met kans.',
        },
        {
          term: 'Backlog',
          def: 'Goedgekeurd onderhoudswerk dat nog niet gedaan is, vaak in weken ploegtijd.',
        },
        {
          term: 'PM-compliance',
          def: 'Het aandeel geplande preventieve onderhoudstaken dat op tijd is uitgevoerd.',
        },
      ],
    },
    {
      id: 'eng.maintenance.planning',
      gist: 'Vul de beschikbare uren met voorbereide klussen; volgens Palmer wijst schedule compliance boven de 90% op een planning die te weinig vraagt.',
      title: 'Werkvoorbereiding en weekplanning',
      pre: [
        {
          q: 'Wat is in onderhoud het verschil tussen werkvoorbereiding (planning) en inplannen (scheduling)?',
          options: ['Werkvoorbereiding is voor storingen, inplannen voor PM-taken', 'Werkvoorbereiding en inplannen zijn hetzelfde; de woorden verschillen per land', 'Voorbereiden gebeurt wekelijks, inplannen jaarlijks', 'Voorbereiden regelt hoe; inplannen regelt wanneer en wie'],
          answer: 'Voorbereiden regelt hoe; inplannen regelt wanneer en wie',
          why: 'Werkvoorbereiding maakt de klus klaar: stappen, onderdelen, gereedschap, vergunningen, uren. Inplannen zet voorbereide klussen in een week en bij mensen.',
        },
      ],
      parts: [
        {
          id: 'prepare',
          title: 'Voorbereiden van de klus',
          teach: [
            'Werkvoorbereiding (planning) maakt een klus klaar voordat iemand een sleutel pakt. Het resultaat is een werkpakket (job plan): de stappen, de onderdelen met hun nummers, speciaal gereedschap, vergunningen en veiligheidsstappen, de benodigde vakmensen en de geschatte uren.\n\nDe werkvoorbereider, een vaste persoon in het onderhoudsteam, maakt werkpakketten en gebruikt ze opnieuw: een afdichting van een pomp die elk jaar gewisseld wordt, bereid je niet elk jaar opnieuw voor.',
          ],
          why: ['Een klus zonder voorbereiding stopt zodra een onderdeel, vergunning of gereedschap ontbreekt. Eenmaal voorbereiden en het plan bewaren voor volgende keer haalt dat zoeken uit de werktijd van de monteur.'],
          simpler: ['Denk aan een paklijst voor een vakantie. Als je vooraf opschrijft wat je nodig hebt, sta je niet bij de koffer te zoeken naar je paspoort. Een lijst van de vorige vakantie kun je hergebruiken.'],
          ask: ['r4'],
        },
        {
          id: 'wrench',
          title: 'Sleuteltijd en de planner',
          teach: [
            'Zonder plan loopt een monteur naar het magazijn, wacht op een vergunning, vindt het verkeerde onderdeel en loopt terug. Daar lekt de wrench time (sleuteltijd) weg, het deel van een dienst met echt handwerk.\n\nDoc Palmers Maintenance Planning and Scheduling Handbook wordt vaak aangehaald voor ongeveer één werkvoorbereider per 20 tot 30 monteurs, een vuistregel die uitgaat van veel eenvoudige klussen. Trek de werkvoorbereider in de storingen van vandaag, en niemand bereidt volgende week voor.',
          ],
          why: ['Tijd die opgaat aan halen, wachten en zoeken is geen tijd aan de machine. Een werkvoorbereider die die gaten dicht raakt de sleuteltijd omhoog, maar alleen als die uit de storingen van de dag blijft.'],
          simpler: ['Denk aan een tocht naar de bouwmarkt halverwege een klus. Elke ontbrekende schroef betekent heen en weer rijden, en de klus zelf schiet alleen op zolang je handen eraan werken.'],
          ask: ['r2'],
        },
        {
          id: 'schedule',
          title: 'De weekplanning',
          teach: [
            'Inplannen bepaalt wanneer en wie. Begin elke week bij de beschikbare uren per vak: de uren van de ploeg min verlof, training en overleg. Vul ze met voorbereide klussen op volgorde van prioriteit: de weekplanning (weekly schedule).\n\nPalmer pleit ervoor de volle beschikbare uren te vullen. Spoedwerk (break-in work), dringend werk dat de planning binnendringt, verdringt dan wat klussen; dat is normaal, en die schuiven door naar volgende week.',
          ],
          why: ['Beginnen bij de uren die mensen echt kunnen werken, niet bij de contracturen, houdt de planning eerlijk. Tot dat aantal vullen en dringend werk een paar klussen laten verdringen houdt de ploeg bezig zonder de overloop te verbergen.'],
          simpler: ['Denk aan een dienstregeling van treinen. De vervoerder weet hoeveel treinen en machinisten er zijn, vult de plekken met geplande ritten en verwacht dat vertragingen sommige ritten naar latere plekken duwen.'],
          ask: ['r0'],
        },
        {
          id: 'compliance',
          title: 'Schedule compliance',
          teach: [
            'Schedule compliance (planrealisatie) is het deel van de ingeplande uren, of klussen, dat echt volgens planning is gedaan. Een doel boven de 90% wordt vaak genoemd als best in class.\n\nPalmer ziet dat bij een volle planning anders: hij verwacht dat de meeste fabrieken tussen zo’n 40% en 90% uitkomen, en leest een score boven de 90% als teken dat de ploeg te weinig werk kreeg. Lees de score dus naast de uren die erin zaten.',
          ],
          why: ['Compliance betekent pas iets naast hoe vol de planning was. Een bijna perfecte score op een lichte planning zegt weinig, terwijl een lagere score op een volle planning met spoedwerk een gezond teken kan zijn.'],
          simpler: ['Denk aan een leerplan voor een tentamen. In een plan vol sessies schuiven er sommige weg als er iets tussenkomt, terwijl een plan waarin elke sessie altijd lukt waarschijnlijk te licht was.'],
          ask: ['r1', 'r3'],
        },
        {
          id: 'daily',
          title: 'Van dag tot dag',
          teach: [
            'Van dag tot dag maakt de leidinggevende van de week dagopdrachten, en dringend werk komt binnen via een korte lijst prioriteitscodes, zoals “nu”, “binnen 24 uur” en “deze week”.\n\nDe valkuilen: alles is prioriteit 1, de werkvoorbereider is de hele dag onderdelen aan het najagen, er wordt een planning gemaakt en dan genegeerd. Een scherpe vraag: welk deel van de ingeplande uren van vorige week is gedaan, en wat drong ertussen?',
          ],
          why: ['Prioriteitscodes helpen alleen als ze dringend van routine scheiden, en dat lukt alleen als weinig klussen de hoogste code krijgen. Een genegeerde planning, of een werkvoorbereider die onderdelen najaagt, maakt de voorbereiding ongedaan.'],
          simpler: ['Denk aan een markeerstift. Markeer je elke regel op een pagina, dan zegt de kleur niet meer wat belangrijk is en moet je alles opnieuw lezen.'],
          example: {
            kind: 'worked',
            text: 'Zes monteurs × 40 uur = 240 uur. Volgende week: verlof 16 uur, training 8 uur, het dagelijkse overleg 2 uur per monteur (12 uur). Beschikbaar: 240 − 16 − 8 − 12 = 204 uur.\n\nDe werkvoorbereider vult 204 uur met voorbereide klussen, de dringendste eerst. In de loop van de week komt er 38 uur spoedwerk bij, dus wat klussen met lage prioriteit schuiven door. Op vrijdag is 160 van de 204 ingeplande uren volgens planning gedaan.\n\nSchedule compliance: 160 / 204 = 78%. Voor een volle week met zoveel spoedwerk een redelijk resultaat; de doorgeschoven klussen staan bovenaan de volgende weekplanning.',
          },
          ask: ['r5', 'c1', 'c0'],
        },
      ],
      said: 'Wat een werkvoorbereider zegt: “Als ik in de fabriek achter een storing aan loop, bereidt niemand volgende week voor. Dan is volgende week ook weer alleen storingen.”',
      recall: [
        {
          q: 'Een werkvoorbereider begint de weekplanning bij de bruto uren van de ploeg. Welke uren gaan eraf om de beschikbare uren te krijgen?',
          options: ['Spoedwerk en overwerk', 'Verlof, training en overleg', 'Uren van klussen die vorige week zijn gedaan', 'De uren van de werkvoorbereider en de leidinggevende'],
          answer: 'Verlof, training en overleg',
          why: 'Beschikbare uren zijn de uren van de ploeg min verlof, training en overleg. Spoedwerk gaat niet vooraf eraf; het verdringt klussen tijdens de week.',
        },
        {
          q: 'De week zat vol met geplande klussen en er kwam veel spoed tussendoor. Van de geplande uren is 70% uitgevoerd zoals gepland. Een leidinggevende vraagt of dat slecht is. Wat antwoord je?',
          options: ['De ploeg heeft niet hard genoeg gewerkt', 'Het onderhoudssysteem heeft de score verkeerd berekend', 'Een planning die zo vol is hoort boven de 90% te scoren', 'Een normaal resultaat voor een volle planning met spoedwerk'],
          answer: 'Een normaal resultaat voor een volle planning met spoedwerk',
          why: 'Bij een volle planning waar spoed tussendoor komt is zo’n score normaal; dat verwacht ook Palmer, een bekende auteur over werkvoorbereiding. Een score dicht bij 100% wijst op een planning die te weinig vroeg.',
        },
        {
          q: 'Op een vast aantal monteurs komt meestal één werkvoorbereider, die hun klussen klaarzet. Een fabriek met vooral lange, ingewikkelde klussen vraagt of dat aantal bij haar past. Wat antwoord je?',
          options: [
            'Er zijn minder werkvoorbereiders nodig, want lange klussen bereid je één keer voor',
            'Meer werkvoorbereiders per monteur, want complexe klussen kosten meer voorbereiding',
            'De grootte van de fabriek bepaalt de verhouding, wat de klussen ook zijn',
            'Werkvoorbereiders zijn vooral nuttig bij het werk aan storingen',
          ],
          answer: 'Meer werkvoorbereiders per monteur, want complexe klussen kosten meer voorbereiding',
          why: 'De gangbare verhouding gaat uit van veel eenvoudige klussen. Complex werk kost meer voorbereiding, dus een werkvoorbereider kan minder monteurs bedienen.',
        },
        {
          q: 'Een onderhoudsploeg haalt elke week 98% van wat voor die week is ingepland, maar de stapel goedgekeurd werk blijft groeien. Wat is de waarschijnlijkste verklaring?',
          options: ['De monteurs werken veel te langzaam', 'Het onderhoudssysteem rekent dat percentage verkeerd uit', 'De planning vraagt te weinig van het team', 'Spoedwerk is helemaal verdwenen uit de fabriek'],
          answer: 'De planning vraagt te weinig van het team',
          why: 'Een bijna perfecte score bij een groeiende backlog betekent dat de planning weinig vraagt; vul haar tot de beschikbare uren.',
        },
        {
          q: 'Een afdichting van een pomp wordt elk jaar gewisseld, en elk jaar bereidt een monteur dat opnieuw voor. Wat moet de werkvoorbereider doen?',
          options: ['Eenmaal een werkpakket maken en dat elk jaar hergebruiken', 'De voorbereiding elke keer aan de monteur overlaten', 'De klus als spoedwerk markeren', 'De klus naar de volgende shutdown schuiven'],
          answer: 'Eenmaal een werkpakket maken en dat elk jaar hergebruiken',
          why: 'Een werkpakket bevat de stappen, onderdelen, gereedschap en uren, dus een terugkerende klus heeft weinig nieuwe voorbereiding nodig.',
        },
        {
          q: 'Wie bij onderhoud een klus aanvraagt, geeft er een prioriteit aan, en 1 is de hoogste. In een fabriek zet iedereen er 1 op. Wat is het gevolg voor het dringende werk?',
          options: ['De werkvoorbereider kan meer uren in de week plannen', 'Spoedwerk verdwijnt uit de weekplanning van het team', 'Er komt zonder extra werk meer van de planning af', 'De hoogste code scheidt noodgevallen niet meer van routine'],
          answer: 'De hoogste code scheidt noodgevallen niet meer van routine',
          why: 'Prioriteitscodes helpen alleen als weinig klussen de hoogste code krijgen. Als alle aanvragen die dragen, scheidt de code dringend werk niet meer van routine.',
        },
      ],
      practice: [
        {
          q: 'Een werkvoorbereider maakt van een aangevraagde klus werk voor een bepaalde dag. Zet zijn stappen in de goede volgorde.',
          kind: 'order',
          items: ['Uitwerken welke stappen, onderdelen en uren de klus vraagt', 'Nagaan of die uren nog passen in wat de ploeg volgende week vrij heeft', 'De passende klus op prioriteit in de weekplanning zetten', 'Die weekplanning verdelen in opdrachten per dag'],
          why: 'Eerst wordt de klus voorbereid, dan weet je hoeveel uren ze vraagt. Die leg je naast de uren die de ploeg beschikbaar heeft, na verlof, training en overleg. Wat past komt op prioriteit in de week, en de leidinggevende maakt daar dagwerk van.',
        },
        {
          q: 'Je kijkt een week mee met de werkvoorbereider van een onderhoudsploeg. Wat betekent elk begrip dat je daar hoort?',
          kind: 'match',
          pairs: [
            ['Werkpakket', 'De voorbereiding van een klus: stappen, onderdelen, gereedschap, uren'],
            ['Weekplanning', 'Voorbereide klussen gevuld tot de beschikbare uren'],
            ['Spoedwerk', 'Dringend werk dat geplande klussen verdringt'],
            ['Schedule compliance', 'Het deel van de ingeplande uren dat volgens planning is gedaan'],
          ],
          why: 'Een werkpakket bereidt de klus voor, de weekplanning vult tot de beschikbare uren, spoedwerk dringt binnen en verdringt klussen, en compliance telt wat volgens planning is gedaan.',
        },
      ],
      situation: {
        scene: 'Bij een chemiebedrijf is de enige werkvoorbereider het grootste deel van de dag onderdelen aan het halen voor storingen. Monteurs beginnen de meeste klussen zonder werkpakket, en de onderhoudsmanager zegt dat werkvoorbereiding hier “niet werkt, we zijn te reactief”.',
        ask: 'Wat stel je voor?',
        model: 'Volgens mij is het andersom: we zijn reactief, deels omdat niemand voorbereidt. Kunnen we de werkvoorbereider een paar weken weghouden bij storingen, die laten we bij de leidinggevende, en hem de belangrijkste klussen van volgende week laten voorbereiden met de onderdelen in kits? Dan vullen we een weekplanning tot de beschikbare uren en volgen we schedule compliance en spoedwerk. Werkt het, dan kijken we of één werkvoorbereider genoeg is voor deze ploeg.',
        rubric: ['Haalt de werkvoorbereider weg bij storingswerk', 'Stelt werkpakketten voor en een weekplanning gevuld tot de beschikbare uren', 'Meet schedule compliance en spoedwerk, en toetst de verhouding werkvoorbereiders'],
      },
      sayIt: 'Leg een onderhoudsmanager in 60 seconden het verschil uit tussen werkvoorbereiding en inplannen, en waarom de werkvoorbereider uit de storingen moet blijven.',
      terms: [
        {
          term: 'Werkpakket',
          def: 'De voorbereiding van een klus: stappen, onderdelen, gereedschap, vergunningen, veiligheidsstappen, vakmensen en geschatte uren.',
        },
        {
          term: 'Werkvoorbereider',
          def: 'De persoon die onderhoudsklussen voorbereidt en de weekplanning maakt; niet degene die storingen oplost.',
        },
        {
          term: 'Weekplanning',
          def: 'De voorbereide klussen voor volgende week, gevuld tot de beschikbare uren per vak, op volgorde van prioriteit.',
        },
        {
          term: 'Spoedwerk',
          def: 'Dringend werk dat de weekplanning binnendringt en voorbereide klussen verdringt.',
        },
        {
          term: 'Schedule compliance',
          def: 'Het deel van de ingeplande uren of klussen dat volgens planning is gedaan.',
        },
      ],
    },
    {
      id: 'eng.maintenance.stores',
      gist: 'Reservedelen werken alleen als je ze kunt vinden en erop kunt vertrouwen: een delenlijst per asset, kitting, een goede servicegraad en kloppende voorraad.',
      title: 'Reservedelen, kitting en het magazijn',
      pre: [
        {
          q: 'Wat is kitting in onderhoud?',
          hint: 'Denk aan een bouwpakket: wat is er al gedaan voordat je begint te schroeven?',
          options: ['Reservedelen in complete sets kopen bij de OEM', 'Een monteur een eigen gereedschapskist geven', 'De reservedelen van een machine in één krat stoppen', 'De delen van een werkorder vooraf verzamelen'],
          answer: 'De delen van een werkorder vooraf verzamelen',
          why: 'Het magazijn pakt de gereserveerde onderdelen in een kit met een label, zodat de monteur begint met alles bij de hand.',
        },
      ],
      parts: [
        {
          id: 'list',
          title: 'Een delenlijst per asset',
          teach: [
            'Welke delen je op voorraad legt, en hoeveel, is een risicobeslissing: leg op voorraad wat het meest kost als het ontbreekt, en weinig van de rest. Deze les gaat over de onderhoudskant: delen vinden, uitgeven en erop kunnen vertrouwen.\n\nHet begint met een reservedelenlijst per asset in het CMMS, ook wel de asset-BOM (bill of materials): elk reservedeel dat in deze machine past, met zijn artikelnummer. Zonder die lijst zoekt de werkvoorbereider in catalogi, en staat hetzelfde deel onder drie nummers.',
          ],
          why: ['Een machine heeft veel delen die op elkaar lijken, dus een artikelnummer is pas betrouwbaar als het aan de asset gekoppeld is. De lijst maakt een eind aan zoeken in catalogi en voorkomt dat hetzelfde deel onder meerdere nummers ontstaat.'],
          simpler: ['Denk aan een sleutelrekje met een gelabeld haakje voor elke sleutel. Zonder labels probeer je sleutels tot er een past, en kopieën krijgen verschillende namen.'],
          ask: ['r2'],
        },
        {
          id: 'kitting',
          title: 'Kitting',
          teach: [
            'Kitting: voor een voorbereide klus reserveert de werkvoorbereider de onderdelen, en het magazijn pakt ze in een kit, een doos of zak met het werkordernummer erop, voordat de klus begint. De kit staat op een vaste plek klaar of gaat naar de machine.\n\nKitting haalt de loop naar het magazijn en het zoeken uit de klus. Voor een shutdown is het onmisbaar, want honderden klussen beginnen op dezelfde ochtend.',
          ],
          why: ['Halen en zoeken eten de tijd van de monteur op. Dat werk naar het magazijn verplaatsen voordat de klus begint houdt de handen aan de machine, wat het meest telt als veel klussen op dezelfde ochtend beginnen.'],
          simpler: ['Denk aan een doos met zelfbouwmeubel. Alle schroeven en panelen zitten bij elkaar in het pak, dus je bouwt zonder het huis af te zoeken naar ontbrekende delen.'],
          ask: ['r4', 'c0'],
        },
        {
          id: 'service',
          title: 'Servicegraad',
          teach: [
            'De servicegraad (service level) van het magazijn is het deel van de aanvragen voor voorraadartikelen dat direct uit het schap geleverd wordt. Een misser betekent een wachtende monteur, een langere MTTR of een spoedbestelling. Veel fabrieken mikken op midden tot hoog in de 90% voor voorraadartikelen; dat is een vuistregel, per kritikaliteit bepaald.\n\nGoedkope verbruiksartikelen zoals tie-wraps en standaardbouten liggen vaak in vrije bakken op de werkplek, zonder boeking.',
          ],
          why: ['Een deel dat niet in het schap ligt kost wachttijd, een langere reparatie of een spoedbestelling. Het deel van de aanvragen dat direct gevuld wordt meet hoe vaak dat gebeurt, en goedkope artikelen kunnen zonder boeking.'],
          simpler: ['Denk aan een snoepautomaat. Het gaat om het deel van de keuzes dat meteen uit de automaat komt, en een leeg vak stuurt de klant weg of laat de klant wachten op bijvullen.'],
          ask: ['r0'],
        },
        {
          id: 'accuracy',
          title: 'Voorraadnauwkeurigheid',
          teach: [
            'Dit alles vraagt voorraadnauwkeurigheid (inventory accuracy): het deel van de locaties waar de telling in het schap klopt met het systeem. Gaan delen weg zonder boeking, dan denkt het systeem dat ze er zijn, gaat de bestelling nooit uit, en is het schap leeg in de nacht dat het ertoe doet.\n\nCyclisch tellen (cycle counting) controleert elke dag een paar locaties in plaats van één grote telling per jaar, en lost de oorzaak van elk verschil op.',
          ],
          why: ['Het systeem bestelt op wat het denkt dat er ligt. Als boekingen gemist worden, wijkt dat af van de waarheid, en elke dag een paar locaties tellen vindt de afwijking en de oorzaak voordat een schap leeg raakt.'],
          simpler: ['Denk aan je banksaldo. Als sommige betalingen nooit in de app worden ingevoerd, toont het scherm geld dat er niet is, en de rekening wordt geweigerd op de dag dat het ertoe doet.'],
          ask: ['r1'],
        },
        {
          id: 'trust',
          title: 'Vertrouwen in het magazijn',
          teach: [
            'Experts discussiëren over open magazijnen (snel, op vertrouwen) tegen gesloten magazijnen (met een magazijnmeester, nauwkeurig). Open werkt alleen met eenvoudig boeken, zoals scannen.\n\nEen veelzeggend teken zijn schaduwvoorraden (squirrel stores): privévoorraadjes in kluisjes en gereedschapskisten. Ze laten zien dat het magazijn niet vertrouwd wordt. Een scherpe vraag: als deze asset vannacht uitvalt, vindt de nachtploeg dan binnen 15 minuten het juiste deel, onder het juiste nummer?',
          ],
          why: ['Privévoorraadjes ontstaan als het magazijn leeg of traag was, en ze maken de telling onjuist. Vertrouwen komt terug als het juiste deel snel onder het juiste nummer te vinden is, wat de vraag over de nachtploeg toetst.'],
          simpler: ['Denk aan een kantoorkast met schrijfwaren die vaak leeg is. Mensen gaan hun eigen pennen in hun la bewaren, wat laat zien dat ze de kast niet vertrouwen en de echte voorraad moeilijker te tellen maakt.'],
          example: {
            kind: 'faded',
            text: 'Het magazijn van een fabriek kreeg afgelopen kwartaal 1.200 aanvragen voor voorraadartikelen; 1.104 werden direct uit het schap geleverd. Bij de 300 voorbereide klussen per maand besteden monteurs gemiddeld 25 minuten per klus aan onderdelen halen. Een kittingpilot moet dat terugbrengen naar 5 minuten per klus.',
            ask: 'Wat is de servicegraad van het magazijn, en hoeveel monteursuren per maand maakt kitting vrij?',
            reveal: 'Servicegraad: 1.104 / 1.200 = 92%, onder het midden van de 90% waar veel fabrieken op mikken; check welke delen misten en of ze kritisch zijn.\n\nKitting: (25 − 5) × 300 = 6.000 minuten = 100 uur per maand, meer dan een halve monteur. Die uren worden pas wrench time als de werkvoorbereider de klussen een dag vooraf laat kitten.',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat een monteur zegt: “Het systeem zegt dat er twee afdichtingen zijn. Die zijn er niet. Die zijn er nooit.”',
      recall: [
        {
          q: 'Een monteur bij een storing vraagt het magazijn om een voorraaddeel en het schap is leeg. Wat veroorzaakt zo’n misser waarschijnlijk?',
          options: ['Minder preventieve klussen in het jaarplan', 'Wachten op het deel, een langere reparatie of spoedbestelling', 'Een hogere voorraadtelling in het systeem', 'Een lagere prijs van het voorraaddeel bij de leverancier'],
          answer: 'Wachten op het deel, een langere reparatie of spoedbestelling',
          why: 'Een misser betekent een wachtende monteur, een langere MTTR of een spoedbestelling. De servicegraad meet hoe vaak aanvragen direct uit het schap komen.',
        },
        {
          q: 'Onderdelen verlaten het magazijn zonder dat ze in het systeem worden afgeboekt. Wat gebeurt er met de bestelling?',
          options: ['De bestelling gaat te vroeg uit en het schap loopt over', 'Het systeem telt de delen nog mee, dus er komt geen bestelling', 'De magazijnchef krijgt een waarschuwing over de boeking', 'Cyclisch tellen wordt overbodig voor het magazijn'],
          answer: 'Het systeem telt de delen nog mee, dus er komt geen bestelling',
          why: 'Het systeem bestelt op basis van wat het denkt dat er ligt. Niet-geboekte delen geven een verschil tussen systeem en schap, en het schap is leeg als het erop aankomt.',
        },
        {
          q: 'Een werkvoorbereider zet een klus aan een pomp klaar en opent in het onderhoudssysteem de lijst reservedelen van die pomp. Wat levert die lijst op?',
          options: ['Een lagere prijs voor reservedelen', 'Een automatische inkooporder voor het reservedeel bij een storing', 'Het bewijs dat de delen in het schap liggen', 'De juiste artikelnummers voor die machine'],
          answer: 'De juiste artikelnummers voor die machine',
          why: 'Die koppelt elk passend reservedeel aan de asset, zodat niemand in catalogi zoekt of dubbele nummers aanmaakt.',
        },
        {
          q: 'Je ziet dat monteurs privévoorraadjes reservedelen in hun kluisjes bewaren. Wat zegt dat je in de eerste plaats?',
          options: ['De monteurs stelen onderdelen', 'Ze vertrouwen het magazijn niet', 'Het magazijn heeft in totaal te veel voorraad', 'Ze lopen liever niet voor een boutje naar het magazijn'],
          answer: 'Ze vertrouwen het magazijn niet',
          why: 'Schaduwvoorraden groeien als het magazijn vaak leeg of traag is; ze maken de voorraad ook minder nauwkeurig. Loopafstand los je openlijk op, met geboekte voorraad bij het werk; verstoppen in een kluisje wijst op wantrouwen.',
        },
        {
          q: 'Voor een voorbereide klus reserveert de werkvoorbereider de onderdelen en pakt het magazijn ze in een zak met label voordat de klus begint. Wat haalt dit uit de klus?',
          options: ['De loop naar het magazijn en het zoeken naar onderdelen', 'De vergunning en de veiligheidsstappen van de klus', 'De noodzaak om de onderdelen uit voorraad te boeken', 'Het opzoeken van de artikelnummers door de werkvoorbereider'],
          answer: 'De loop naar het magazijn en het zoeken naar onderdelen',
          why: 'Kitting haalt de loop naar het magazijn en het zoeken uit de klus, zodat de monteur begint met alles bij de hand. De werkvoorbereider zoekt de artikelnummers nog steeds op, maar vooraf.',
        },
      ],
      practice: [
        {
          q: 'Zet de stappen van kitting op volgorde, van werkvoorbereider tot monteur.',
          kind: 'order',
          items: ['De werkvoorbereider reserveert de onderdelen', 'Het magazijn pakt de onderdelen in een kit met het werkordernummer', 'De kit staat op een vaste plek of gaat naar de machine', 'De monteur begint aan de klus'],
          why: 'De werkvoorbereider reserveert de onderdelen, het magazijn pakt ze in een kit met label, de kit wordt beschikbaar gemaakt, en dan begint de klus met alles bij de hand.',
        },
        {
          q: 'Je kijkt bij het magazijn voor reservedelen van een fabriek. Wat betekent elk begrip dat je daar hoort?',
          kind: 'match',
          pairs: [
            ['Reservedelenlijst', 'De reservedelen die in één asset passen, met artikelnummers'],
            ['Servicegraad', 'Het deel van de aanvragen dat direct uit het schap komt'],
            ['Voorraadnauwkeurigheid', 'Het deel van de locaties waar de telling met het systeem klopt'],
            ['Cyclisch tellen', 'Elke dag een paar locaties tellen'],
          ],
          why: 'De delenlijst koppelt delen aan een asset, de servicegraad telt vullingen uit het schap, voorraadnauwkeurigheid vergelijkt schap en systeem, en cyclisch tellen controleert dagelijks een paar locaties.',
        },
      ],
      situation: {
        scene: 'Bij een papierfabriek wachten storingsreparaties vaak uren op onderdelen, terwijl het magazijn voor €4 miljoen aan voorraad heeft. De magazijnchef zegt: “We hebben alles; onderhoud boekt gewoon de verkeerde nummers.”',
        ask: 'Hoe zoek je uit waar het misgaat?',
        model: 'Laten we de laatste tien vertragingen door onderdelen volgen: stond het deel niet in het systeem, wel in het systeem maar niet in het schap, of in het schap onder een ander nummer? Dan weten we of het de reservedelenlijsten zijn, de voorraadnauwkeurigheid of het boeken. Kunnen we ondertussen voor de kritische assets eerst de reservedelenlijsten checken en hun delen cyclisch tellen?',
        rubric: ['Volgt echte vertragingen in plaats van een van beide kanten te geloven', 'Scheidt ontbrekende reservedelenlijsten, onnauwkeurige voorraad en verkeerd boeken', 'Begint de verbetering bij de kritische assets'],
      },
      sayIt: 'Leg een magazijnchef in 60 seconden uit waarom kitting, een reservedelenlijst per asset en voorraadnauwkeurigheid ertoe doen voor onderhoud.',
      terms: [
        {
          term: 'Reservedelenlijst',
          def: 'De lijst met reservedelen die in één asset passen, met artikelnummers, in het CMMS; ook wel de asset-BOM.',
        },
        {
          term: 'Kitting',
          def: 'De gereserveerde onderdelen voor een werkorder vóór de klus in één kit met een label verzamelen.',
        },
        {
          term: 'Servicegraad',
          def: 'Het deel van de aanvragen voor voorraadartikelen dat direct uit het schap geleverd wordt.',
        },
        {
          term: 'Voorraadnauwkeurigheid',
          def: 'Het deel van de opslaglocaties waar de fysieke telling klopt met het systeem.',
        },
        {
          term: 'Cyclisch tellen',
          def: 'Elke dag een paar opslaglocaties tellen in plaats van één volledige telling per jaar.',
        },
      ],
    },
    {
      id: 'eng.maintenance.shutdown',
      gist: 'Bevries de scope op een vaste datum en plan een reserve voor discovery work; het kritiek pad bepaalt de einddatum.',
      title: 'Geplande stilstanden',
      pre: [
        {
          lintOk: 'Bevriezen klinkt als geld vastzetten; de les koppelt het aan delen, vergunningen en aannemers.',
          q: 'Waarom bevriezen shutdownplanners de scope (de lijst met klussen) weken of maanden voor de stilstand?',
          options: ['Zodat delen, vergunningen en aannemers bij een vaste lijst passen', 'Zodat monteurs tijdens de stop geen verlof kunnen opnemen', 'Zodat het onderhoudsbudget van dat jaar niet meer omhoog kan', 'Zodat productie al maanden vooraf weet wanneer de lijn herstart'],
          answer: 'Zodat delen, vergunningen en aannemers bij een vaste lijst passen',
          why: 'Delen met lange levertijd, aannemers en de gedetailleerde planning hebben allemaal een stabiele klussenlijst nodig; late klussen gaan via een wijzigingsprocedure.',
        },
      ],
      parts: [
        {
          id: 'scope',
          title: 'Wat een shutdown is',
          teach: [
            'Een shutdown, ook wel turnaround of revisiestop, legt een lijn of hele fabriek dagen tot weken stil voor werk dat niet kan terwijl hij draait: inwendige inspecties, grote revisies, wettelijke keuringen en aansluitingen van projecten (tie-ins).\n\nHij loopt in fasen: scope verzamelen en kritisch bekijken, plannen, voorbereiden, uitvoeren, opstarten en afsluiten met geleerde lessen. De kosten zijn gemiste output plus arbeid, aannemers en onderdelen, dus elk uur telt.',
          ],
          why: ['Output gaat verloren als een lijn stilstaat, dus werk dat alleen in een stop kan wordt in één geplande periode verzameld. Fasen dwingen af dat de klussenlijst kritisch bekeken en voorbereid wordt voordat de lijn stopt.'],
          simpler: ['Denk aan een winkel die dicht is voor verbouwing. Elke dag dicht kost de omzet en het loon van de bouwers, dus het werk wordt tot op het uur gepland.'],
          ask: ['r4', 'c0'],
        },
        {
          id: 'freeze',
          title: 'De scope freeze',
          teach: [
            'Elke klus op de lijst wordt kritisch bekeken: moet hij in de stop, of kan het tijdens bedrijf? Dan komt de scope freeze (het bevriezen van de scope), een vaste datum waarna de lijst dicht is en late klussen een wijzigingsprocedure met handtekening nodig hebben.\n\nScopegroei (scope growth) is het werk dat na de bevriezing bijkomt. AP-Networks, een benchmarkbureau, heeft een database van ruim 1.350 turnarounds, vooral in de procesindustrie; samenvattingen daarvan noemen een groei van scope freeze tot uitvoering van gemiddeld 19%, en 7% bij het beste kwart.',
          ],
          why: ['Onderdelen met lange levertijd, aannemers en vergunningen worden geregeld op basis van een klussenlijst. Verandert die lijst steeds, dan passen de afspraken niet meer bij het werk, dus late klussen hebben een handtekening nodig.'],
          simpler: ['Denk aan de gastenlijst van een bruiloft die op een vaste datum dichtgaat. Het eten en de stoelen worden op die lijst besteld, en een gast die later wordt toegevoegd betekent haastwerk.'],
          ask: ['r0'],
        },
        {
          id: 'growth',
          title: 'Discovery en kritiek pad',
          teach: [
            'Twee soorten groei. Emergent work: installaties die stukgaan tussen de scope freeze en de stop. Discovery work (werk uit inspectiebevindingen): wat je pas vindt als je installaties openmaakt, zoals een gescheurde as. Discovery work kun je niet wegbevriezen, dus je plant er een reserve (contingency) voor.\n\nDe duur volgt het kritiek pad (critical path): de langste keten van afhankelijk werk, die de einddatum bepaalt. Vertraging op het kritiek pad vertraagt de herstart; elders misschien niet.',
          ],
          why: ['Een deel van de groei kun je niet wegbevriezen: emergent work gaat eerder stuk en discovery work blijft verborgen tot installaties open zijn. Een reserve dekt dat af, en de langste keten van afhankelijke klussen bepaalt de einddatum.'],
          simpler: ['Denk aan een kleermaker die een oude jas vermaakt. Sommige mottengaten zie je pas als de voering open is, dus de offerte laat ruimte voor verrassingen.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'execution',
          title: 'Uitvoering en opstart',
          teach: [
            'De uitvoering is druk: ploegen dag en nacht, veel aannemers, veel vergunningen en vergrendelingen (de energiebronnen afschakelen en afsluiten voor het werk). Dagelijks overleg volgt de klussen op het kritiek pad.\n\nOpstarten is een risico apart: na zoveel openmaken en monteren komt kindersterfte als lekken en uitlijnfouten. Een restpuntenlijst (punch list), de open punten die nog af of gecontroleerd moeten, wordt voor de herstart gelopen.',
          ],
          why: ['Veel ploegen, vergunningen en afsluitingen lopen tegelijk, dus dagelijks volgen van de klussen op het kritiek pad houdt vertraging zichtbaar. Openmaken en monteren brengt ook eigen fouten mee, die een restpuntenlijst vangt voor volle belasting.'],
          simpler: ['Denk aan de première van een theaterstuk nadat het decor is verbouwd. Een grote ploeg werkt dag en nacht, en voordat het doek opgaat loopt iemand met een lijst langs wat nog gecontroleerd moet worden.'],
          ask: ['r3'],
        },
        {
          id: 'failures',
          title: 'Waarom shutdowns misgaan',
          teach: [
            'Experts discussiëren over de frequentie: minder, langere stops tegen meer, kortere. Inspecteren op basis van risico kan intervallen oprekken, maar blind oprekken verschuift storingen naar productietijd.\n\nDe bekende valkuilen: late materialen, scopegroei via de achterdeur, aannemers die op vergunningen wachten, en een moeizame opstart. Een scherpe vraag: wat is wanneer bevroren, en wat is er daarna bijgekomen?',
          ],
          why: ['Elke valkuil verzwakt de band tussen plan en resultaat: late materialen en late klussen breken de voorbereiding, en een opgerekt interval verbergt risico. Vragen wat wanneer bevroren is, en wat later kwam, laat zien welke schakel brak.'],
          simpler: ['Denk aan een congres waar steeds meer sessies worden toegevoegd nadat het programma vaststond. De zaalreserveringen en de catering passen niet meer, en niemand kan zeggen welke wijziging de vertraging veroorzaakte.'],
          example: {
            kind: 'faded',
            text: 'Een lijnstop van vijf dagen heeft een bevroren scope van 2.400 klusuren en een reserve voor discovery work van 10% (240 uur). Na de bevriezing komen er 300 uur klussen bij: een paar storingen vóór de stop, en verzoeken van het type “nu we er toch zijn”. Tijdens de stop laten geopende installaties 240 uur discovery work zien.',
            ask: 'Wat is de totale scopegroei, hoe verhoudt die zich tot de cijfers van AP-Networks, en welk deel had niet mogen gebeuren?',
            reveal: 'Groei: (300 + 240) / 2.400 = 22,5%, boven het gemiddelde van 19% en ver boven de 7% van het beste kwart.\n\nDe 240 uur discovery work gebruikte precies de reserve van 10%; daar was die voor. De 300 toegevoegde uren zijn het probleem: de echte storingen waren onvermijdelijk, maar de “nu we er toch zijn”-klussen hadden door de wijzigingsprocedure gemoeten. Les: rapporteer groei per bron.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat een shutdownmanager zegt: “De bevriezing was in maart. Bij de stop hadden we tweehonderd klussen waar niemand onderdelen voor had geregeld.”',
      recall: [
        {
          q: 'Voor een geplande stilstand is de klussenlijst op een vaste datum dichtgegaan. Daarna blijven er toch klussen binnenkomen, van het soort “nu we toch bezig zijn”. Wat moet ermee gebeuren?',
          hint: 'De lijst is dicht, maar een klus kan toch echt nodig zijn. Hoe laat je die toe zonder dat alles erin glipt?',
          options: ['De aannemer op de locatie voegt ze toe aan de lijst', 'Ze gaan door een wijzigingsprocedure met handtekening', 'De klussen worden eerst gedaan, omdat productie erom vroeg', 'De klussen worden geschrapt zonder dat de aanvrager het hoort'],
          answer: 'Ze gaan door een wijzigingsprocedure met handtekening',
          why: 'Na de bevriezing is de lijst dicht, dus late klussen hebben een wijzigingsprocedure met handtekening nodig. Anders passen onderdelen, vergunningen en aannemers niet meer bij het werk.',
        },
        {
          q: 'Tijdens een shutdown lopen twee ketens van klussen tegelijk, en een keten duurt langer. Welke keten bepaalt de einddatum van de shutdown?',
          options: ['De keten met de meeste aannemers', 'De keten die als laatste is gepland', 'De kortere keten, want die moet op hetzelfde moment klaar zijn', 'De langere keten, het kritiek pad'],
          answer: 'De langere keten, het kritiek pad',
          why: 'De langste keten van afhankelijk werk is het kritiek pad. Vertraging daar vertraagt de herstart, terwijl de kortere keten ruimte heeft om te schuiven.',
        },
        {
          q: 'Tijdens een geplande stilstand openen monteurs een installatie en zien dan pas een gescheurde as. Wat voor extra werk is dit?',
          options: ['Scopegroei door verzoeken na de bevriezing', 'Werk aan installaties die al vóór de stop stukgingen', 'Werk dat je vooraf niet kon weten, gedekt door een reserve', 'Een wettelijke keuring volgens een vaste cyclus'],
          answer: 'Werk dat je vooraf niet kon weten, gedekt door een reserve',
          why: 'Zulk werk (discovery work) zie je pas bij het openmaken, dus je kunt het niet vooraf op de lijst zetten. Daarom houd je er uren en geld voor achter de hand.',
        },
        {
          q: 'In de eerste dagen na een grote shutdown heeft de lijn meerdere lekken en twee lagerstoringen. Wat is de waarschijnlijkste oorzaak?',
          options: ['De installatie was voor de stop gewoon versleten', 'Productie laat de lijn na de stop te snel draaien', 'De shutdown is te lang van tevoren gepland', 'Montagefouten uit de shutdown zelf'],
          answer: 'Montagefouten uit de shutdown zelf',
          why: 'Zware ingrepen geven storingen door onderhoud; een restpuntenlijst en een gefaseerde opstart vangen een deel daarvan.',
        },
        {
          q: 'Een plantmanager vraagt waarom een uur van een shutdown zo duur is. Wat is het beste antwoord?',
          options: ['De licentiekosten van de shutdown-planningssoftware', 'Gemiste output plus arbeid, aannemers en onderdelen', 'De extra bebording tijdens de shutdown', 'De jaarlijkse training van de shutdown-planner'],
          answer: 'Gemiste output plus arbeid, aannemers en onderdelen',
          why: 'Output gaat verloren terwijl de lijn stilstaat, en arbeid, aannemers en onderdelen worden tegelijk betaald, dus elk uur telt.',
        },
        {
          q: 'Een fabriek rekt haar inspectie-intervallen op om minder stops te hebben, zonder het risico te toetsen. Wat is het waarschijnlijke effect?',
          options: ['Lekken en uitlijnfouten bij de opstart verdwijnen', 'Het kritiek pad wordt korter', 'Storingen verschuiven van de stop naar productietijd', 'De scope freeze kan vervallen'],
          answer: 'Storingen verschuiven van de stop naar productietijd',
          why: 'Blind oprekken van intervallen verschuift storingen van de geplande stop naar productietijd, waar ze meer kosten.',
        },
      ],
      practice: [
        {
          q: 'Een fabriek gaat een week stil voor groot onderhoud. Zet de fasen in de goede volgorde.',
          kind: 'order',
          items: ['Alle klussen verzamelen en schrappen wat niet nodig is', 'De overgebleven klussen in een tijdschema zetten', 'Onderdelen, vergunningen en aannemers regelen voor dat schema', 'De klussen doen terwijl de fabriek stilstaat', 'De fabriek weer op gang brengen'],
          why: 'Eerst staat vast welke klussen meegaan, dan komt het tijdschema (plannen), daarna wordt alles daarvoor geregeld (voorbereiden). Na uitvoeren en opstarten sluit je af met de geleerde lessen.',
        },
        {
          q: 'Je helpt een geplande stilstand van de fabriek voor groot onderhoud (een shutdown) voorbereiden. Wat betekent elk begrip dat je in het overleg hoort?',
          kind: 'match',
          pairs: [
            ['Scope freeze', 'De datum waarna de klussenlijst dicht is'],
            ['Scopegroei', 'Werk dat na de bevriezing bijkomt'],
            ['Discovery work', 'Werk dat je pas vindt als je installaties openmaakt'],
            ['Kritiek pad', 'De langste keten van afhankelijk werk'],
          ],
          why: 'De bevriezing sluit de lijst, groei is wat erna bijkomt, discovery work komt naar boven als je openmaakt, en het kritiek pad bepaalt de einddatum.',
        },
      ],
      situation: {
        scene: 'Bij een staalbedrijf liep de jaarlijkse shutdown vorig jaar drie dagen uit. De plantmanager wil de shutdown van dit jaar plannen “met 20% extra tijd, voor de zekerheid”.',
        ask: 'Wat vraag je voordat je instemt?',
        model: 'Waar kwamen die drie dagen van vorig jaar vandaan: werk dat na de bevriezing bijkwam, discovery work, late onderdelen of een trage opstart? Was het toegevoegd werk, dan helpen een strakkere bevriezing en wijzigingsprocedure meer dan extra dagen. Discovery work vraagt een reserve op basis van de bevindingen van vorig jaar, en alleen vertraging op het kritiek pad schuift het einde op. Kunnen we de klussenlijst van vorig jaar nemen en elke uitloop een oorzaak geven?',
        rubric: ['Vraagt naar de oorzaken van de uitloop van vorig jaar voordat er tijd bijkomt', 'Scheidt toegevoegd werk, discovery work en opstartproblemen', 'Koppelt extra tijd aan het kritiek pad en een reserve op basis van data'],
      },
      sayIt: 'Leg een plantmanager in 60 seconden uit waarom een shutdown uitloopt en wat een scope freeze en het kritiek pad daarmee te maken hebben.',
      terms: [
        {
          term: 'Scope freeze',
          def: 'De datum waarna de klussenlijst van de shutdown dicht is; latere klussen hebben een wijzigingsprocedure nodig.',
        },
        {
          term: 'Scopegroei',
          def: 'Werk dat na de scope freeze bijkomt, als deel van de bevroren scope.',
        },
        {
          term: 'Discovery work',
          def: 'Werk dat je pas vindt als installaties tijdens de shutdown open zijn.',
        },
        {
          term: 'Kritiek pad',
          def: 'De langste keten van afhankelijk werk; die bepaalt de einddatum.',
        },
        {
          term: 'Restpuntenlijst',
          def: 'De open punten die nog af of gecontroleerd moeten voor een herstart.',
        },
      ],
    },
    // Topic: Onderhoud meten
    {
      id: 'eng.maintenance.metrics',
      gist: 'MTBF is draaitijd gedeeld door storingen, MTTR reparatietijd gedeeld door storingen; beschikbaarheid is MTBF / (MTBF + MTTR).',
      title: 'MTBF, MTTR en beschikbaarheid',
      pre: [
        {
          q: 'Een machine draait 500 uur, reparatietijd niet meegeteld, en heeft 5 storingen met in totaal 10 uur reparatie. Wat is de MTBF (mean time between failures: draaiuren per storing)?',
          options: ['500 uur', '50 uur', '98 uur', '100 uur'],
          answer: '100 uur',
          why: 'MTBF = draaitijd / aantal storingen = 500 / 5 = 100 uur. Uit de reparatie-uren volgt juist de MTTR: 10 / 5 = 2 uur.',
        },
      ],
      parts: [
        {
          id: 'defs',
          title: 'MTBF en MTTR',
          teach: [
            'MTBF (mean time between failures) = totale draaitijd / aantal storingen. Het meet betrouwbaarheid (reliability): hoe vaak gaat de machine stuk. Een pers die 480 uur draait met 12 storingen heeft een MTBF van 40 uur.\n\nMTTR (mean time to repair) = totale reparatietijd / aantal storingen. Het meet onderhoudbaarheid (maintainability): hoe snel heb je de machine weer draaiend.',
          ],
          why: ['Tijd delen door het aantal storingen maakt van een lang logboek een typische tijd tussen storingen of een typische reparatie. Betrouwbaarheid en onderhoudbaarheid worden aparte getallen, zodat een team ziet welke van de twee beter moet.'],
          simpler: ['Denk aan een kantoorprinter die af en toe vastloopt. De printtijd gedeeld door het aantal keer vastlopen zegt hoe lang de printer gewoonlijk draait tussen storingen, en de gemiddelde tijd om een storing te verhelpen is de andere maat.'],
          ask: ['r0'],
        },
        {
          id: 'repair',
          title: 'Wat er in de MTTR zit',
          teach: [
            'MTTR omvat alles van stilstand tot herstart: merken dat hij stilstaat, de monteur bellen, ernaartoe lopen, diagnose, het onderdeel zoeken, de reparatie zelf, testen en opstarten.\n\nDe wrench time (sleuteltijd), de minuten dat een monteur echt met gereedschap aan de machine werkt, is vaak het kleinste stuk; vaak genoemde cijfers liggen rond 25 tot 35% van de dag van een ploeg, en fabrieken verschillen sterk. Wachten op mensen, vergunningen en onderdelen is het grootste stuk. Daar zitten de snelle winsten.',
          ],
          why: ['Reparatietijd is meer dan de reparatie zelf: de klok loopt terwijl mensen merken, bellen, lopen, wachten en testen. Het grootste deel is meestal wachten, dus het wachten verkorten wint vaak van sneller werken.'],
          simpler: ['Denk aan een ambulance-oproep. Van de hele tijd vanaf de oproep tot de patiënt behandeld wordt, is maar een klein deel de behandeling zelf; de rest is rijden, het adres vinden en binnenkomen.'],
          ask: ['r2', 'c0'],
        },
        {
          id: 'avail',
          title: 'Beschikbaarheid',
          teach: [
            'De beschikbaarheid volgt uit de twee: MTBF / (MTBF + MTTR), het deel van de tijd dat de machine kan draaien. Met een MTBF van 40 uur en een MTTR van 2 uur is de beschikbaarheid 40 / 42 = 95,2%.\n\nJe verhoogt hem door storingen zeldzamer (MTBF omhoog) of korter (MTTR omlaag) te maken. Let op: de beschikbaarheid in de OEE (een maat voor verloren lijntijd) telt ook omstellingen en wachten op materiaal mee, dus die is meestal lager.',
          ],
          why: ['Een machine verliest beschikbaarheid zowel door vaak falen als door lang herstellen. De formule vergelijkt draaitijd met draaitijd plus reparatietijd, en de OEE voegt meer soorten verloren tijd toe.'],
          simpler: ['Denk aan een zwembad dat op papier de hele dag open is, maar af en toe dicht gaat voor schoonmaak en een kapotte pomp. Het deel van de dag dat mensen echt kunnen zwemmen, is de beschikbaarheid.'],
          ask: ['r1'],
        },
        {
          id: 'stoplist',
          title: 'De storingslijst',
          teach: [
            'Alles begint bij de storingslijst: het overzicht van elke stop met begintijd, duur en oorzaak, uit de besturing van de machine of door operators genoteerd.\n\nVraag altijd naar de definities. Telt een vastloper van 3 minuten als storing, of alleen stops boven de 10 minuten? Tel je draaitijd in productie-uren of kalenderuren? Micro-stops meetellen, korte vastlopers van seconden tot minuten, kan een MTBF van 40 uur veranderen in een van 2.',
          ],
          why: ['Zonder logboek van stops valt er niets te delen. De cijfers schommelen met de definitie van een storing, dus de definities bepalen wat het resultaat betekent en moeten opgevraagd worden.'],
          simpler: ['Denk aan een labjournaal waarin elk experiment met tijd en reden wordt opgeschreven, zodat je later kunt tellen en vergelijken, maar alleen als iedereen dezelfde soort gebeurtenis opschrijft.'],
          ask: ['r4'],
        },
        {
          id: 'caveats',
          title: 'Gemiddelden en sjoemelen',
          teach: [
            'MTBF is geen levensduur: een MTBF van 10.000 uur betekent niet dat elk onderdeel 10.000 uur meegaat. Het is een gemiddelde over veel onderdelen en storingen. Voor onderdelen die je weggooit in plaats van repareert, zeggen engineers MTTF (mean time to failure).\n\nEen bekende valkuil is sjoemelen: een lange storing geboekt als “gepland”, of één stop in tweeën geknipt. Een scherpe vraag: laat me de vijf langste stops van vorige maand zien, en hoe de klok bij elk liep.',
          ],
          why: ['Een gemiddelde verbergt de spreiding: sommige onderdelen falen vroeg en andere gaan veel langer mee. Cijfers nodigen ook uit tot sjoemelen, dus nakijken hoe de langste stops zijn geboekt laat zien of de cijfers te vertrouwen zijn.'],
          simpler: ['Denk aan de gemiddelde leeftijd van de mensen in een stad. Die zegt niets over de persoon die je straks tegenkomt: sommigen zijn kinderen, anderen zijn heel oud.'],
          example: {
            kind: 'worked',
            text: 'Een vulmachine, vier weken, twee ploegen van 8 uur, vijf dagen per week: 4 × 5 × 16 = 320 geplande uren. De storingslijst toont 8 storingen boven de 10 minuten: 0,5, 1,5, 3, 0,75, 2, 0,25, 4 en 0,5 uur, samen 12,5 uur.\n\nDraaitijd 320 − 12,5 = 307,5 uur. MTBF = 307,5 / 8 = 38,4 uur. MTTR = 12,5 / 8 = 1,56 uur. Beschikbaarheid = 38,4 / (38,4 + 1,56) = 96,1%.\n\nDe twee langste stops, 3 en 4 uur, waren allebei wachten op een onderdeel: 7 van de 12,5 uur, 56% van de stilstand (downtime).',
          },
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat engineers zeggen: “De MTTR ziet er slecht uit, maar de reparatie zelf is twintig minuten. De rest is wachten op het onderdeel uit het magazijn op de andere locatie.”',
      recall: [
        {
          q: 'Na een lange storing op een vulmachine boekt de ploegleider die in de storingslijst als twee aparte stops. Welk cijfer ziet er door die boeking beter uit?',
          options: ['De MTTR: dezelfde stilstand telt nu mee als twee kortere stops', 'De MTBF: de vulmachine lijkt nu langer te draaien tussen twee stops', 'De beschikbaarheid: twee korte stops kosten minder dan één lange', 'Geen cijfer: de lijn verloor hoe dan ook evenveel productie-uren'],
          answer: 'De MTTR: dezelfde stilstand telt nu mee als twee kortere stops',
          hint: 'Stel je het rapport van deze vulmachine voor, vóór en na de boeking.',
          why: 'MTTR is reparatietijd gedeeld door het aantal storingen. Eén storing als twee boeken laat de uren gelijk maar verhoogt het aantal, dus de MTTR daalt en ziet er beter uit. De MTBF daalt ook en de beschikbaarheid blijft gelijk; daarom loont het om de langste stops na te lopen.',
        },
        {
          q: 'Waarom is de beschikbaarheid in de OEE meestal lager dan de beschikbaarheid uit MTBF / (MTBF + MTTR)?',
          hint: 'De formule kijkt alleen naar storingen en reparaties. Waarom kan een machine nog meer stilstaan?',
          options: ['De OEE gebruikt een kortere MTTR dan de storingslijst laat zien', 'De OEE telt ook omstellingen en wachten op materiaal mee', 'De OEE laat storingen van minder dan een uur weg', 'De OEE telt kalenderuren in plaats van draaiuren'],
          answer: 'De OEE telt ook omstellingen en wachten op materiaal mee',
          why: 'MTBF en MTTR gaan alleen over storingen. De beschikbaarheid in de OEE telt ook omstellingen en wachten op materiaal mee, dus die is meestal lager.',
        },
        {
          lintOk: 'Vaker vervangen verlaagt het aantal storingen, dus de MTBF; het verwarren met de MTTR is wat deze vraag test.',
          q: 'Een fabriek wil kortere reparaties aan een kritische machine. Welke actie verlaagt de MTTR het meest direct?',
          options: ['Een langere garantie op de machine van de bouwer', 'De machine langzamer laten draaien dan zijn nominale snelheid', 'Kritische reservedelen bij de machine', 'De slijtdelen vaker vervangen'],
          answer: 'Kritische reservedelen bij de machine',
          why: 'Wachten op onderdelen is vaak het grootste deel van de reparatietijd; een set reservedelen bij de machine haalt dat wachten weg.',
        },
        {
          q: 'Een lagerleverancier noemt een MTBF van 10.000 uur. Wat betekent dat NIET?',
          options: ['Gemiddeld zitten er 10.000 draaiuren tussen storingen', 'Het is een maat voor hoe betrouwbaar het lager is', 'Het hangt af van hoe je een storing definieert', 'Elk lager gaat minstens 10.000 uur mee'],
          answer: 'Elk lager gaat minstens 10.000 uur mee',
          why: 'MTBF is een gemiddelde over storingen, geen gegarandeerde levensduur: sommige lagers falen na 500 uur, andere draaien er 30.000.',
        },
        {
          q: 'Twee fabrieken melden een MTBF voor hetzelfde type machine, maar slechts een van de twee telt microstops mee. Wat volgt daaruit?',
          options: ['De fabriek die microstops meetelt heeft de betrouwbaardere machine', 'De cijfers zijn niet te vergelijken zolang de definities niet gelijk zijn', 'De twee MTBF-cijfers moeten gemiddeld worden voor de waarheid', 'De fabriek zonder microstops moet haar MTTR verlagen'],
          answer: 'De cijfers zijn niet te vergelijken zolang de definities niet gelijk zijn',
          why: 'Korte vastlopers als storing tellen kan een MTBF van 40 uur terugbrengen tot 2. Zonder dezelfde definitie zeggen de cijfers niets over de machines.',
        },
      ],
      practice: [
        {
          q: 'Zet deze delen van een reparatie op volgorde, van stilstand tot reparatie.',
          kind: 'order',
          items: ['Merken dat de machine stilstaat', 'De monteur bellen', 'Diagnose', 'Het onderdeel zoeken', 'De reparatie zelf'],
          why: 'De MTTR loopt vanaf de stilstand: merken, de monteur bellen, diagnose, het onderdeel zoeken en dan de reparatie zelf.',
        },
        {
          q: 'Je leest een rapport over hoe vaak machines stukgaan en hoe lang dat dan duurt. Wat betekent elke term daarin?',
          kind: 'match',
          pairs: [
            ['MTBF', 'Draaitijd gedeeld door het aantal storingen'],
            ['MTTR', 'Reparatietijd gedeeld door het aantal storingen'],
            ['MTTF', 'Voor onderdelen die je weggooit, niet repareert'],
            ['Storingslijst', 'Het logboek van elke stop met start, duur en reden'],
          ],
          why: 'MTBF telt draaitijd per storing, MTTR reparatietijd per storing, MTTF is de term voor onderdelen die je weggooit, en de storingslijst is het logboek waar alles mee begint.',
        },
      ],
      situation: {
        scene: 'Je bent bij een klant in de verpakkingsindustrie. Het onderhouds-KPI-bord (het bord met de belangrijkste prestatiecijfers) toont een MTTR van 45 minuten, mooi groen. De operators vertellen je dat de lijn vaak uren stilstaat.',
        ask: 'Wat vraag je?',
        model: 'Wanneer start de MTTR-klok: als de machine stopt, of als de monteur er is? En wanneer stopt hij: reparatie klaar, of lijn weer goed product aan het maken? Als hij start bij aankomst, is de wachttijd onzichtbaar. Kunnen we de storingslijst van vorige maand pakken en vijf storingen meten van stop tot goed product?',
        rubric: ['Vraagt wanneer de MTTR-klok start en stopt', 'Benoemt dat wachttijd mogelijk verborgen blijft', 'Stelt voor een paar echte storingen van begin tot eind na te lopen'],
      },
      sayIt: 'Leg een productiemanager in 60 seconden uit wat MTBF en MTTR zijn en hoe je daar de beschikbaarheid uit haalt.',
      terms: [
        {
          term: 'MTBF',
          def: 'Mean time between failures: draaitijd gedeeld door het aantal storingen.',
        },
        {
          term: 'MTTR',
          def: 'Mean time to repair: van stilstand tot weer draaien, gedeeld door het aantal storingen.',
        },
        {
          term: 'Beschikbaarheid',
          def: 'MTBF / (MTBF + MTTR): het deel van de tijd dat de asset kan draaien. De beschikbaarheid in de OEE telt ook omstellen mee, dus die is meestal lager.',
        },
        {
          term: 'Storingslijst',
          def: 'Het overzicht van elke stop met begin, duur en oorzaak.',
        },
        {
          term: 'Wrench time',
          def: 'Het deel van een dienst dat een monteur echt aan handwerk besteedt.',
        },
      ],
    },
    {
      id: 'eng.maintenance.workmix',
      gist: 'Splits onderhoudsuren in gepland en ongepland werk, en kijk daarbinnen naar het reactieve aandeel: direct correctieve uren gedeeld door alle uren.',
      title: 'Waar de onderhoudsuren heen gaan',
      pre: [
        {
          q: 'De Europese norm EN 13306 heeft een naam voor onderhoud dat wordt uitgevoerd nadat een fout is ontdekt, om het item te herstellen. Welke?',
          options: ['Preventief onderhoud', 'Correctief onderhoud', 'Toestandsafhankelijk onderhoud', 'Predictief onderhoud'],
          answer: 'Correctief onderhoud',
          why: 'EN 13306 splitst onderhoud in preventief (voor het falen) en correctief (nadat een fout is ontdekt).',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Preventief en correctief',
          teach: [
            'EN 13306, de Europese norm voor onderhoudstermen, splitst al het werk in preventief onderhoud, gedaan voor een storing om de kans erop te verkleinen, en correctief onderhoud, gedaan nadat een fout is ontdekt.\n\nCorrectief werk is er in twee soorten. Direct correctief onderhoud (immediate) gebeurt meteen, omdat de fout niet kan wachten. Uitgesteld correctief onderhoud (deferred) wordt naar een later moment geschoven: de afscherming die maandag opvalt en donderdag gerepareerd wordt.',
          ],
          why: ['De norm splitst werk naar het moment ten opzichte van een fout, zodat iedereen dezelfde woorden gebruikt. Correctief werk splitsen naar urgentie scheidt de reparatie die niet kan wachten van die welke wel kan.'],
          simpler: ['Denk aan een lift in een kantoorgebouw. Een onderhoudsbeurt voordat de lift stukgaat is de ene soort werk, en een reparatie nadat de lift vastzit is een andere. Als de lift vastzit, repareert de monteur meteen, of blijft de lift tot het weekend buiten gebruik.'],
          ask: ['r6'],
        },
        {
          id: 'planned',
          title: 'Gepland tegen ongepland',
          teach: [
            'Gepland werk (planned work) is een andere as: werk dat een werkvoorbereider heeft klaargemaakt voordat het begint, met een werkpakket en onderdelen. Een uitgestelde correctieve reparatie kan gepland werk zijn; een preventieve klus die zonder voorbereiding begint, niet.\n\nDus “reactief” is niet hetzelfde als “correctief”. De nuttige splitsing voor een consultant is geplande tegen ongeplande uren, en daarbinnen hoeveel direct was.',
          ],
          why: ['Voorbereiding is een andere vraag dan timing. Werk kan correctief en toch voorbereid zijn, of preventief en toch niet voorbereid, dus geplande tegen ongeplande uren laten zien hoeveel brandjes blussen verborgen zit.'],
          simpler: ['Denk aan een gebarsten raam. Je kunt volgende week een glaszetter inplannen, die het glas opmeet en op de dag zelf meebrengt, of je plakt vanavond in de haast een plastic folie voor het raam. Beide zijn reparaties, maar alleen de eerste is voorbereid werk.'],
          ask: ['r2', 'r4'],
        },
        {
          id: 'reactive',
          title: 'Het reactieve aandeel',
          teach: [
            'In het CMMS maakt de werkordersoort (work order type), de categorie op de werkorder zoals PM, toestandsafhankelijk, correctief of project, dit zichtbaar.\n\nHet reactieve aandeel, hier uren direct correctief onderhoud gedeeld door alle onderhoudsuren, is het waarschuwingslampje; sommige fabrieken tellen in plaats daarvan het werk dat de weekplanning binnendringt. Praktijkmensen noemen onder zo’n 10 tot 15% vaak sterk; boven de 30%, zoals in een worstelende fabriek, is het team brandjes aan het blussen. Het overwerk stijgt mee.',
          ],
          why: ['Werkordersoorten maken de splitsing zichtbaar in het CMMS. Een groot reactief aandeel betekent dat uren naar alles gaan wat stukgaat, zodat preventieve klussen schuiven en overwerk stijgt, daarom werkt het als waarschuwingslampje.'],
          simpler: ['Denk aan een brandweerkazerne. Als de ploeg het grootste deel van de dag op uitruk is, is er geen tijd voor de brandveiligheidsbezoeken die branden zouden voorkomen.'],
          ask: ['r0', 'c0'],
        },
        {
          id: 'sampling',
          title: 'Multimomentopname',
          teach: [
            'Uren in het CMMS laten zien welk werk gedaan is, niet hoe de tijd verliep. Daarvoor doen fabrieken een multimomentopname (work sampling): een waarnemer noteert op willekeurige momenten wat elke monteur doet: handwerk, lopen, wachten op onderdelen, wachten op een vergunning, instructie, pauze.\n\nHet aandeel handwerk is de wrench time. Kondig de studie vooraf aan en laat namen weg: hij meet het systeem, niet de mensen.',
          ],
          why: ['Geboekte uren zeggen welk werk gedaan is, niet hoe de dag eruitzag. Willekeurige waarnemingen vangen wachten, reizen en zoeken in verhouding tot hoe lang ze duren, wat een werkorder nooit vastlegt.'],
          simpler: ['Denk aan een camera die op willekeurige momenten een parkbank fotografeert. Het deel van de foto’s waarop iemand op de bank zit laat zien hoeveel de bank wordt gebruikt, zonder dat iemand de hele dag kijkt.'],
          ask: ['r1', 'r3'],
        },
        {
          id: 'gaming',
          title: 'Als cijfers misleiden',
          teach: [
            'De bekende valkuilen: een storing geboekt als PM, zodat het reactieve aandeel er beter uitziet; kleine klussen zonder werkorder, zodat ze verdwijnen; en “gepland” dat alleen betekent dat iemand een datum intypte.\n\nEen scherpe vraag: als ik 20 werkorders pak die als gepland staan, hoeveel hadden er een werkpakket en gekitte onderdelen voor de start?',
          ],
          why: ['Elke truc verplaatst uren naar een gunstiger vakje: een noodreparatie als PM, een kleine klus zonder order, een datum ingetypt om als gepland te tellen. Een steekproef nakijken tegen echte voorbereiding laat zien wat het getal waard is.'],
          simpler: ['Denk aan de ranglijst van een voetbalcompetitie. Als een doelpunt voor de verkeerde ploeg wordt genoteerd, ziet de lijst er anders uit dan de werkelijkheid, hoewel de wedstrijd dezelfde was.'],
          example: {
            kind: 'worked',
            text: 'Een maand onderhoudsuren bij een voedingsmiddelenfabriek, 1.600 uur in totaal: PM 480, toestandsafhankelijke taken 160, uitgesteld correctief 400 (waarvan 360 met werkpakket en onderdelen), direct correctief 520, verbeterprojecten 40.\n\nGepland werk: 480 + 160 + 360 + 40 = 1.040 uur, 1.040 / 1.600 = 65%. Reactief aandeel: 520 / 1.600 = 32,5%. Preventief en toestandsafhankelijk samen: 640 / 1.600 = 40%.\n\nLezing: ver onder de 85% gepland die vaak voor goede fabrieken wordt genoemd, en een derde van alle uren is brandjes blussen.',
          },
          ask: ['r5', 'c1'],
        },
      ],
      said: 'Wat een onderhoudsleider zegt: “Op papier is de helft van ons werk gepland. In het echt betekent gepland dat iemand er een datum op zette.”',
      recall: [
        {
          q: 'Een plantmanager wil een getal dat laat zien of het onderhoudsteam brandjes aan het blussen is. Welk getal is dat?',
          options: ['Preventieve uren gedeeld door toestandsafhankelijke uren', 'Uren direct correctief gedeeld door alle onderhoudsuren', 'Het aantal gesloten werkorders in een maand', 'Geplande uren gedeeld door uren van aannemers'],
          answer: 'Uren direct correctief gedeeld door alle onderhoudsuren',
          why: 'Het reactieve aandeel, uren direct correctief gedeeld door alle onderhoudsuren, is het waarschuwingslampje. Boven zo’n 30% is het team brandjes aan het blussen.',
        },
        {
          q: 'Je noteert op willekeurige momenten wat elke monteur doet: handwerk, lopen, wachten. Een manager vraagt naar de “wrench time” van de ploeg. Welk cijfer uit je notities geef je hem?',
          options: ['De waarnemingen van handwerk gedeeld door alle waarnemingen', 'De waarnemingen van wachten gedeeld door die van handwerk', 'De uren geboekt op werkorders gedeeld door de betaalde uren', 'Het aantal monteurs dat tegelijk aan het werk wordt gezien'],
          answer: 'De waarnemingen van handwerk gedeeld door alle waarnemingen',
          why: 'Een multimomentopname noteert op willekeurige momenten wat elke monteur doet. Het aandeel handwerk in alle waarnemingen is de wrench time.',
        },
        {
          q: 'Een beschadigde afscherming valt maandag op en wordt donderdag gerepareerd, met werkpakket en onderdelen klaar. Hoe boek je dat?',
          options: ['Uitgesteld correctief onderhoud, gepland werk', 'Direct correctief onderhoud, ongepland storingswerk', 'Preventief onderhoud, gepland werk', 'Toestandsafhankelijk onderhoud, ongepland werk'],
          answer: 'Uitgesteld correctief onderhoud, gepland werk',
          why: 'Het herstelt een ontdekte fout, dus correctief; het is uitgesteld en voorbereid, dus uitgesteld en gepland.',
        },
        {
          q: 'Je gaat op willekeurige momenten noteren wat monteurs doen, om te zien waar hun tijd heen gaat. Waarom kondig je dat vooraf aan en schrijf je geen namen op?',
          options: ['De wet verbiedt namen in een studie', 'Monteurs worden tijdens de studie niet betaald', 'Je meet het systeem, dus mensen moeten niet anders gaan werken', 'Het onderhoudssysteem kan geen namen bij de waarnemingen opslaan'],
          answer: 'Je meet het systeem, dus mensen moeten niet anders gaan werken',
          why: 'Zo’n meting (multimomentopname) moet laten zien hoeveel tijd opgaat aan wachten op onderdelen, vergunningen en lopen. Angst voor een oordeel verandert gedrag en kost vertrouwen.',
        },
        {
          q: 'Een preventieve klus uit het plan wordt gestart zonder dat vooraf de stappen en onderdelen zijn klaargezet. Telt die als gepland of ongepland werk?',
          options: ['Als gepland werk, want de klus staat in het onderhoudsplan', 'Als ongepland werk, want niemand heeft de klus voorbereid', 'Als gepland werk, want preventief is vooraf bekend', 'Als geen van beide, want dat geldt voor storingen'],
          answer: 'Als ongepland werk, want niemand heeft de klus voorbereid',
          why: 'Gepland werk is voor de start voorbereid, met een werkpakket en onderdelen. Een preventieve klus zonder voorbereiding is preventief, maar niet gepland.',
        },
        {
          q: 'Een noodreparatie wordt in het onderhoudssysteem geboekt als preventief onderhoud. Wat doet dat met de cijfers over je ploeg?',
          options: ['Het geplande aandeel ziet er slechter uit dan het is', 'De wrench time stijgt met hetzelfde bedrag', 'De cijfers blijven kloppen, want het werk is gedaan', 'Het reactieve aandeel ziet er beter uit dan het is'],
          answer: 'Het reactieve aandeel ziet er beter uit dan het is',
          why: 'De reparatie was direct correctief werk, maar als PM geboekt valt ze uit het reactieve aandeel, dus het team lijkt minder reactief dan het is.',
        },
        {
          q: 'Een transportband staat stil door een gebroken ketting en de ploeg repareert hem meteen. Welke soort onderhoud is dit volgens EN 13306?',
          options: ['Uitgesteld correctief onderhoud', 'Preventief onderhoud', 'Direct correctief onderhoud', 'Toestandsafhankelijk onderhoud'],
          answer: 'Direct correctief onderhoud',
          why: 'De fout kan niet wachten en wordt meteen hersteld, dus het is direct correctief onderhoud. Uitgesteld correctief onderhoud wordt naar een later moment geschoven.',
        },
      ],
      practice: [
        {
          q: 'Een leidinggevende vraagt welke van deze dingen waarschuwingssignalen zijn dat het team brandjes blust. Wat antwoord je?',
          kind: 'all',
          options: [
            'Uren direct correctief boven 30% van de onderhoudsuren',
            'Preventieve onderhoudsklussen die op tijd gedaan worden',
            'Overwerk dat meestijgt met het reactieve aandeel',
            'Verbeterprojecten die meer onderhoudsuren kosten',
            'Een werkvoorbereider met tijd om het onderhoudswerk van volgende week voor te bereiden',
          ],
          answers: ['Uren direct correctief boven 30% van de onderhoudsuren', 'Overwerk dat meestijgt met het reactieve aandeel'],
          why: 'Een reactief aandeel boven 30% en stijgend overwerk zijn de tekenen van brandjes blussen. Preventieve klussen op tijd, projecten en een werkvoorbereider met tijd wijzen op het tegenovergestelde.',
        },
        {
          q: 'Je bespreekt met een onderhoudsteam hoe het zijn werk indeelt en meet. Wat betekent elk begrip?',
          kind: 'match',
          pairs: [
            ['Direct correctief', 'Reparatie die meteen gebeurt omdat de fout niet kan wachten'],
            ['Uitgesteld correctief', 'Reparatie van een ontdekte fout, naar later geschoven'],
            ['Gepland werk', 'Werk dat met werkpakket en onderdelen is voorbereid voor de start'],
            ['Multimomentopname', 'Monteurs op willekeurige momenten observeren'],
          ],
          why: 'EN 13306 scheidt direct en uitgesteld correctief werk; gepland werk is een andere as, en een multimomentopname laat zien hoe monteurs hun tijd besteden.',
        },
      ],
      situation: {
        scene: 'Bij een kunststoffabriek zegt het maandrapport dat 70% van de onderhoudsuren gepland is. Je ziet dat de meeste storingsorders aan het eind van de ploeg worden aangemaakt en dat er veel als PM geboekt zijn.',
        ask: 'Hoe toets je die 70%?',
        model: 'Ik zou een steekproef van 20 orders nemen die vorige maand als gepland staan en met de werkvoorbereider checken: was er een werkpakket en waren de onderdelen gekit voor de start? En kunnen we een week lang elke storing aan de lijn noteren en vergelijken met wat er geboekt wordt? Als veel storingen als PM geboekt staan, zetten we eerst de werkordersoorten recht; anders sturen we op een getal dat niet klopt.',
        rubric: ['Toetst “gepland” aan echte voorbereiding in een steekproef van orders', 'Vergelijkt storingen op de vloer met wat er geboekt wordt', 'Zet de werkordersoorten recht voordat het getal gebruikt wordt'],
      },
      sayIt: 'Leg een plantmanager in 60 seconden het verschil uit tussen correctief, reactief en gepland werk, en welk getal laat zien dat het team brandjes blust.',
      terms: [
        {
          term: 'Direct correctief onderhoud',
          def: 'Correctief werk dat meteen na het ontdekken van een fout gebeurt, omdat het niet kan wachten (EN 13306).',
        },
        {
          term: 'Uitgesteld correctief onderhoud',
          def: 'Correctief werk dat na het ontdekken van de fout naar een later moment wordt geschoven (EN 13306).',
        },
        {
          term: 'Gepland werk',
          def: 'Werk dat een werkvoorbereider met werkpakket en onderdelen heeft klaargemaakt voordat het begint.',
        },
        {
          term: 'Werkordersoort',
          def: 'De categorie op een werkorder, zoals PM, toestandsafhankelijk, correctief of project.',
        },
        {
          term: 'Multimomentopname',
          def: 'Monteurs op willekeurige momenten observeren om te zien hoe hun tijd besteed wordt.',
        },
      ],
    },
    {
      id: 'eng.maintenance.kpiset',
      gist: "Kies een kleine set voorlopende en achterlopende KPI's, leg de definitie vast, zoals de tolerantie van PM-compliance, en verander hem niet stilletjes.",
      title: 'Een set onderhouds-KPI’s die standhoudt',
      pre: [
        {
          q: 'Op een prestatiebord komt straks het percentage preventieve taken dat op tijd is gedaan. Wat moet je daarvoor eerst afspreken?',
          options: ['Welke kleur de taken op dat bord krijgen', 'Welke monteur de schuld krijgt als taken te laat zijn', 'Hoe laat een taak mag zijn en nog als op tijd telt', 'Of dit percentage het OEE-getal op het bord vervangt'],
          answer: 'Hoe laat een taak mag zijn en nog als op tijd telt',
          why: 'Die marge verandert het getal flink, voor hetzelfde werk.',
        },
      ],
      parts: [
        {
          id: 'standards',
          title: 'KPI’s hoef je niet te verzinnen',
          teach: [
            'Onderhouds-KPI’s hoef je niet te verzinnen. EN 15341 is de Europese norm voor kritieke prestatie-indicatoren van onderhoud; de editie van 2007 groepeerde ze als economisch, technisch en organisatorisch; de huidige editie (2019, aangepast in 2022) deelt ze in naar deelfunctie van onderhoud, zoals onderhoudsmanagement, onderhoudsengineering, en veiligheid, gezondheid en milieu. SMRP, de Amerikaanse vereniging van onderhoudsprofessionals, publiceert eigen metrics met formules.\n\nDe twee zijn voor veel indicatoren op elkaar afgestemd. Neem hun definities over en noteer welke je gebruikt.',
          ],
          why: ['Twee fabrieken zijn alleen te vergelijken als ze op dezelfde manier tellen. Kant-en-klare definities uit een norm halen de discussie over de berekening weg, en de bron noteren vertelt lezers welke regels zijn gebruikt.'],
          simpler: ['Denk aan het standaard papierformaat van kantoren. Elke map en enveloppe is gemaakt voor hetzelfde vel, dus een document past overal zonder dat iemand meet. Gedeelde definities doen hetzelfde voor cijfers.'],
          ask: ['r4'],
        },
        {
          id: 'set',
          title: 'Een kleine, evenwichtige set',
          teach: [
            'Houd de set klein en in balans. Voorlopende indicatoren (leading) die eerst bewegen: PM-compliance, schedule compliance, aandeel gepland werk, backlog in weken. Achterlopende indicatoren (lagging) die het resultaat tonen: MTBF op de kritische assets, stilstand, onderhoudskosten.\n\nElke KPI heeft een definitiekaart nodig waarop formule, venster, bron, eigenaar en trigger staan.',
          ],
          why: ['Maten die eerst bewegen laten een team bijsturen, terwijl maten die het resultaat tonen bewijzen of het sturen werkte. Een kleine set van beide, elk met een kaart, houdt de aandacht bij wat telt.'],
          simpler: ['Denk aan een wandelaar. Het kompas laat zien welke kant je nu op gaat, terwijl de stappenteller laat zien hoe ver je gekomen bent. Een goede set maten heeft beide soorten nodig.'],
          ask: ['r2', 'c1'],
        },
        {
          id: 'window',
          title: 'Het venster beslist',
          teach: [
            'Het venster laat zien waarom. De SMRP-metric voor PM-compliance laat, zoals secundaire bronnen die beschrijven, de fabriek kiezen: gedaan op de vervaldatum, of op de vervaldatum plus 20% van het interval, met een maximum van 28 dagen. SMRP-materiaal noemt ook een strengere “10%-regel”: binnen 10% van het interval. Die toegestane vertraging heet de tolerantie (grace period).\n\nVoor een maandelijkse PM van 30 dagen is dat 3 dagen tegen 6. Kies er één, zet hem op de kaart, en verander hem niet stilletjes.',
          ],
          why: ['De toegestane vertraging bepaalt welke klussen als op tijd tellen, dus hetzelfde werk geeft een andere score. Daarom hoort het venster op de kaart en moet een wijziging gemarkeerd worden.'],
          simpler: ['Denk aan een restaurant dat een gast nog op tijd noemt als de gast een beetje te laat komt. Wordt die marge ruimer, dan stijgt het aandeel gasten dat op tijd is, terwijl niemand eerder is gekomen.'],
          ask: ['r0', 'r1'],
        },
        {
          id: 'lag',
          title: 'Vertraging en bewakende paren',
          teach: [
            'Reken op vertraging (time lag): PM-compliance kan dit kwartaal stijgen terwijl de MTBF pas maanden later volgt, als de storingen die de PM voorkomt wegblijven.\n\nZet getallen naast elkaar die elkaar bewaken. PM-compliance met het bevindingspercentage van de PM’s, zodat PM’s niet ongelezen worden afgemeld. Aandeel gepland werk met het reactieve aandeel, zodat storingen niet als gepland geboekt worden.',
          ],
          why: ['Preventie toont zich als storingen die niet gebeuren, wat tijd kost om op te merken. Getallen koppelen voorkomt dat de een verbetert ten koste van de ander, zoals PM’s die ongelezen gesloten worden.'],
          simpler: ['Denk aan beginnen met een sportschoolroutine. De inspanning voel je meteen, terwijl de verandering in je lichaam pas na weken zichtbaar wordt.'],
          ask: ['r5'],
        },
        {
          id: 'badactors',
          title: 'Gemiddelden en te veel KPI’s',
          teach: [
            'Experts discussiëren over een MTBF voor de hele fabriek. Een pomp, een robot en een transportband middelen verbergt de bad actors, de paar assets die de meeste stilstand veroorzaken; per kritische asset zegt het veel meer.\n\nDe bekende valkuil: een bord met 15 KPI’s waar niemand op handelt. Een scherpe vraag bij elk getal op het bord: welke beslissing hangt eraan, en wie verandert wat als het rood wordt?',
          ],
          why: ['Een gemiddelde over ongelijke assets verbergt de paar die de meeste stilstand veroorzaken. Een bord met veel getallen verdunt de aandacht, dus elke KPI moet beantwoorden welke beslissing ze stuurt.'],
          simpler: ['Denk aan het gemiddelde cijfer van een klas. Dat kan er prima uitzien terwijl een leerling zakt, en alleen het eigen rapport laat zien wie hulp nodig heeft.'],
          example: {
            kind: 'faded',
            text: 'Bij een klant waren vorige maand 200 maandelijkse PM’s (interval 30 dagen) aan de beurt. Er werden 150 gedaan binnen 3 dagen na de vervaldatum, nog 20 tussen 4 en 6 dagen te laat, en 30 later of helemaal niet.',
            ask: 'Wat is de PM-compliance met het venster van 10%, en met het venster van 20% met het maximum van 28 dagen?',
            reveal: '10% van 30 dagen = 3 dagen: 150 / 200 = 75%. 20% van 30 = 6 dagen, ruim onder het maximum: (150 + 20) / 200 = 85%.\n\nHetzelfde werk scoort 10 punten verschil. Kies één venster, zet het op de KPI-definitiekaart, en als de fabriek wisselt, markeer de breuk in de grafiek, zodat niemand het als verbetering leest.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat een reliability engineer zegt: “Onze PM-compliance ging in een maand van 72 naar 91 procent. Toen ontdekte ik dat ze het venster hadden veranderd.”',
      recall: [
        {
          q: 'Een preventieve taak telt als op tijd binnen een marge rond haar datum. Een fabriek verruimt die marge van 10% naar 20% van het interval, en het percentage taken op tijd springt omhoog. Wat doet ze met haar grafiek?',
          options: ['De oude lijn doorzetten zodat de sprong op verbetering lijkt', 'De breuk markeren zodat niemand de sprong als verbetering leest', 'De grafiek schrappen omdat de marge is veranderd', 'De hogere score van de taken meteen aan de plantmanager sturen'],
          answer: 'De breuk markeren zodat niemand de sprong als verbetering leest',
          why: 'Hetzelfde werk scoort hoger bij een ruimer venster. De breuk markeren voorkomt dat een andere definitie als betere prestatie wordt gelezen.',
        },
        {
          q: 'Een jaarlijkse onderhoudstaak telt nog als op tijd tot haar datum plus 20% van het interval, met een maximum van 28 dagen. Wat doet dat maximum?',
          options: ['Het voorkomt dat een lang interval een heel lange marge krijgt', 'Het laat de jaarlijkse taak al na een enkele dag te laat zijn', 'Het haalt de taak dat jaar uit het cijfer voor op tijd', 'Het schakelt de regel over op een strengere marge van 10%'],
          answer: 'Het voorkomt dat een lang interval een heel lange marge krijgt',
          why: 'Twintig procent van een lang interval zou een erg lange wachttijd zijn. Het maximum houdt de toegestane vertraging op 28 dagen.',
        },
        {
          q: 'Een manager wil een voorlopende indicator voor onderhoudsresultaten op het bord. Welke van deze past?',
          options: ['MTBF van de kritische assets', 'Schedule compliance', 'Uren ongeplande stilstand', 'Jaarlijkse onderhoudskosten'],
          answer: 'Schedule compliance',
          why: 'Die laat zien of het geplande werk gebeurt, voordat het effect in MTBF, stilstand of kosten zichtbaar wordt.',
        },
        {
          q: 'Een klant geeft voor de hele fabriek één gemiddelde draaitijd tussen twee storingen op (MTBF). Waarom helpt dat getal weinig?',
          options: ['Het middelt ongelijke machines en verbergt de probleemgevallen', 'MTBF meet je voor elektrische installaties', 'De norm EN 15341 verbiedt je zo’n getal te rapporteren', 'De MTBF van de fabriek is hoger dan die van een asset'],
          answer: 'Het middelt ongelijke machines en verbergt de probleemgevallen',
          why: 'Een paar slechte machines (bad actors) veroorzaken de meeste stilstand. Een fabrieksgemiddelde smeert ze uit tot één getal waar niemand iets mee kan.',
        },
        {
          lintOk: 'Handleidingen geven wel onderhoudsgegevens, dus het lijkt een bron; definities voor KPI’s staan er niet in.',
          q: 'Een concern wil de onderhouds-KPI’s van haar fabrieken vergelijken. Waar vindt ze kant-en-klare definities?',
          options: ['In het CMMS van de grootste fabriek', 'In een nieuwe set onderhouds-KPI’s die de concerndirecteur zelf schrijft', 'In EN 15341 of SMRP, met een notitie welke is gebruikt', 'In de leveranciershandleidingen van de machines'],
          answer: 'In EN 15341 of SMRP, met een notitie welke is gebruikt',
          why: 'Onderhouds-KPI’s hoef je niet te verzinnen. EN 15341 en SMRP publiceren definities, en noteren welke je gebruikt houdt fabrieken vergelijkbaar.',
        },
        {
          q: 'Sinds twee maanden doet een fabriek veel meer preventieve taken op tijd. De draaitijd tussen storingen op de belangrijkste machines is nog niet veranderd. Wat is de waarschijnlijkste lezing?',
          options: ['Het percentage op tijd moet fout berekend zijn', 'Het effect komt later: de storingen nemen pas na maanden af', 'De draaitijd tussen storingen is hier geen bruikbare maat', 'Het preventieve werk voorkomt op die machines helemaal niets'],
          answer: 'Het effect komt later: de storingen nemen pas na maanden af',
          why: 'Het percentage op tijd loopt voor en de draaitijd tussen storingen (MTBF) loopt achter. Wat preventief werk voorkomt, blijft pas na verloop van tijd weg.',
        },
      ],
      practice: [
        {
          q: 'Een klant wil zijn onderhoudscijfers met die van anderen vergelijken. Wat betekent elk begrip dat daarbij langskomt?',
          kind: 'match',
          pairs: [
            ['EN 15341', 'De Europese norm voor onderhouds-KPI’s'],
            ['SMRP', 'Een Amerikaanse vereniging die onderhoudsmetrics met formules publiceert'],
            ['Tolerantie', 'Hoe laat een taak mag zijn en toch als op tijd telt'],
            ['Vertraging in effect', 'De tijd tussen een voorlopende maat en het effect op een achterlopende'],
          ],
          why: 'EN 15341 en SMRP leveren definities, de tolerantie bepaalt hoe laat nog op tijd is, en de vertraging in effect is de tijd voordat een voorlopende maat in een achterlopende zichtbaar wordt.',
        },
        {
          q: 'Een klant noemt meerdere onderhouds-KPI’s. Welke zijn achterlopende indicatoren die het resultaat tonen?',
          kind: 'all',
          options: ['MTBF op de kritische assets', 'PM-compliance', 'Uren stilstand', 'Backlog in weken', 'Onderhoudskosten'],
          answers: ['MTBF op de kritische assets', 'Uren stilstand', 'Onderhoudskosten'],
          why: 'Achterlopende indicatoren tonen het resultaat: MTBF, stilstand en kosten. PM-compliance en backlog in weken bewegen eerst.',
        },
      ],
      situation: {
        scene: 'Twee fabrieken van één concern melden een PM-compliance van 93% en 74%. De concerndirecteur wil dat de zwakkere fabriek “leert van de beste”.',
        ask: 'Wat check je eerst?',
        model: 'Voordat er iemand reist, check ik of beide dezelfde definitie gebruiken: welk venster telt als op tijd, of geschrapte PM’s uit de telling vallen, en of het om taken of uren gaat. Als de ene fabriek vervaldatum plus 20% gebruikt en de andere 10%, zit het verschil misschien vooral in de definitie. Dan stel ik één KPI-definitiekaart voor het concern voor, op basis van EN 15341 of SMRP, en markeer ik de breuk in beide grafieken.',
        rubric: ['Checkt venster, geschrapte PM’s en de eenheid voordat er vergeleken wordt', 'Ziet dat het verschil in de definitie kan zitten in plaats van in de prestatie', 'Stelt één gedeelde definitie uit een norm voor, met een gemarkeerde breuk'],
      },
      sayIt: 'Leg een concerndirecteur in 60 seconden uit waarom onderhouds-KPI’s van twee fabrieken alleen vergelijkbaar zijn met één vastgelegde definitie.',
      terms: [
        {
          term: 'EN 15341',
          def: 'De Europese norm voor kritieke prestatie-indicatoren van onderhoud, met definities en formules.',
        },
        {
          term: 'SMRP',
          def: 'Society for Maintenance & Reliability Professionals: een Amerikaanse vereniging die onderhoudsmetrics met formules publiceert.',
        },
        {
          term: 'Tolerantie',
          def: 'Hoe laat een PM gedaan mag worden en nog als op tijd telt, zoals 10% van zijn interval.',
        },
        {
          term: 'Vertraging',
          def: 'De tijd tussen een verandering in een voorlopende maatstaf en het effect op een achterlopende. Elders gewoon: later dan bedoeld.',
        },
      ],
    },
    {
      id: 'eng.maintenance.cost',
      gist: 'Onderhoudskosten deel je door de vervangingswaarde (RAV) om te vergelijken; een businesscase telt gemiste marge alleen als de output echt verloren is.',
      title: 'Onderhoudskosten en de businesscase',
      pre: [
        {
          q: 'Wat is de vervangingswaarde (replacement asset value, RAV) van een fabriek?',
          hint: 'Het woord vervangen zegt al veel. Gaat het om wat ooit betaald is, of om een bedrag van nu?',
          options: ['De prijs die de fabriek bij verkoop zou opbrengen', 'De boekwaarde van de assets zoals die op de balans staat', 'De kosten om de assets nu door nieuwe te vervangen', 'Het jaarbudget voor reservedelen, materialen en aannemers'],
          answer: 'De kosten om de assets nu door nieuwe te vervangen',
          why: 'De RAV is de basis om onderhoudskosten tussen fabrieken te vergelijken; boekwaarde en verkoopprijs zeggen weinig over hoeveel er te onderhouden is.',
        },
      ],
      parts: [
        {
          id: 'rav',
          title: 'Kosten tegenover RAV',
          teach: [
            'Onderhoudskosten zijn meestal eigen arbeid, materialen en reservedelen, en aannemers. Om fabrieken te vergelijken deel je ze door de vervangingswaarde (RAV): wat het vandaag kost om de assets van de fabriek door nieuwe te vervangen.\n\nSMRP definieert deze metric. Best-in-class wordt vaak genoemd onder zo’n 3% per jaar, en veel fabrieken geven meer uit; het verschilt per branche, en je kunt alleen vergelijken als RAV en kosten op dezelfde manier zijn bepaald.',
          ],
          why: ['Fabrieken van verschillende omvang zijn niet op kosten alleen te vergelijken. Delen door wat vervanging van de assets kost maakt de hoeveelheid om te onderhouden de gemeenschappelijke basis, maar alleen als beide cijfers gelijk gedefinieerd zijn.'],
          simpler: ['Denk aan het verzekeren van een laptop met een nieuwwaardedekking. De verzekerde som is wat een nieuwe vandaag kost, niet wat je jaren geleden betaalde en niet wat de oude zou opbrengen.'],
          ask: ['r0'],
        },
        {
          id: 'unreliability',
          title: 'Kosten van onbetrouwbaarheid',
          teach: [
            'Lage onderhoudskosten zijn geen doel op zich. Schrap dit jaar PM’s en volgend jaar komen de storingen, met het prijsverschil tussen gepland en ongepland werk.\n\nDe andere kant zijn de kosten van onbetrouwbaarheid (cost of unreliability): gemiste marge als de bottleneck stilstaat, plus spoedonderdelen, overwerk en afkeur. Verloren bottleneckuren maal de marge per uur rekenen OEE-punten om naar geld; levensduurkosten tellen op wat een asset kost over zijn hele leven.',
          ],
          why: ['Preventief werk schrappen bespaart nu geld en schuift de kosten door naar latere storingen, die komen met gemiste marge, spoedonderdelen en overwerk. Alleen naar onderhoudskosten kijken verbergt die ruil.'],
          simpler: ['Denk aan het overslaan van de onderhoudsbeurt van een ketel om geld te besparen, om daarna midden in de winter een noodreparatie te betalen.'],
          ask: ['r5', 'c1'],
        },
        {
          id: 'business',
          title: 'De businesscase',
          teach: [
            'Een businesscase voor een onderhoudsverbetering zet de jaarlijkse opbrengst tegen de jaarlijkse kosten. Opbrengst: minder verloren bottleneckuren maal de marge per uur, minder overwerk, minder spoedbestellingen. Kosten: mensen, sensoren, training, ondersteuning door aannemers.\n\nGemiste marge telt alleen als de output echt verloren is: op de bottleneck van een fabriek die alles verkoopt wat ze maakt. Elders is de echte besparing misschien alleen overwerk.',
          ],
          why: ['Een case zet jaarlijkse baten tegenover jaarlijkse kosten, dus alleen baten die echt komen mogen tellen. Marge is alleen een baat waar output echt verloren gaat, anders is de echte besparing kleiner.'],
          simpler: ['Denk aan het kopen van zonnepanelen. De jaarlijkse besparing telt tegen de jaarlijkse kosten, maar het is alleen een besparing als die stroom anders echt gekocht zou zijn.'],
          ask: ['r1', 'r2'],
        },
        {
          id: 'capex',
          title: 'Capex en opex',
          teach: [
            'Waar het geld geboekt wordt, telt ook. Capex (capital expenditure) zijn investeringsuitgaven: geld voor bezittingen die jaren meegaan, over de tijd afgeschreven. Opex (operating expenditure) zijn de lopende kosten, in het jaar waarin ze vallen.\n\nEen motorvervanging als capex boeken maakt het onderhoudsbudget kleiner, zonder dat er iets beter wordt. Check de regels voordat je fabrieken vergelijkt.',
          ],
          why: ['Dezelfde reparatie kan in verschillende boeken landen, en het onderhoudsbudget verandert mee. Zonder de boekingsregels kunnen twee fabrieken met identiek werk heel verschillende kostencijfers tonen.'],
          simpler: ['Denk aan het kopen van een koffiemachine tegenover elke dag koffie halen in een café. De machine wordt over de jaren van gebruik uitgesmeerd, terwijl de rekening van het café valt op de dag dat je betaalt.'],
          ask: ['r4'],
        },
        {
          id: 'benchmarks',
          title: 'Benchmarks als vraag',
          teach: [
            'Experts discussiëren over benchmarks: fabrieken verschillen in leeftijd, product en hoe hard ze draaien, dus een kostenpercentage is een beginvraag, geen oordeel.\n\nDe bekende valkuil: een bezuiniging zonder zicht op wat er stopt. Een scherpe vraag: als we 10% van het onderhoudsbudget schrappen, welke taken stoppen dan, en wat gebeurt er een jaar later met de stilstand?',
          ],
          why: ['Leeftijd, product en draaiuren verschillen tussen fabrieken, dus een percentage kan niet zeggen wie het goed doet. Een kostenbesparing zonder zicht op wat stopt schuift de rekening alleen naar een later jaar.'],
          simpler: ['Denk aan het vergelijken van de waterrekeningen van boerderijen. Grootte, het vee dat er staat en de regenval verschillen, dus een rekening is een beginvraag, geen oordeel.'],
          example: {
            kind: 'faded',
            text: 'Een fabriek heeft een RAV van €80 miljoen en geeft €3,2 miljoen per jaar uit aan onderhoud: arbeid €1,4 miljoen, materialen €1,1 miljoen, aannemers €0,7 miljoen. De bottleneck verliest 220 uur per jaar aan storingen, tegen €1.500 marge per uur; de fabriek verkoopt alles wat ze maakt. Een betrouwbaarheidsprogramma zou €250.000 per jaar kosten, de bottleneckstoringen met 40% verminderen en €60.000 per jaar aan spoedbestellingen besparen.',
            ask: 'Wat zijn de onderhoudskosten als deel van de RAV, en wat is het netto jaarvoordeel van het programma?',
            reveal: 'Kosten: 3,2 / 80 = 4% van de RAV, boven het vaak genoemde best-in-class-niveau, maar fabrieken verschillen.\n\nProgramma: 40% × 220 = 88 uur × €1.500 = €132.000, plus €60.000 = €192.000 per jaar, tegen €250.000. Netto: min €58.000. Op deze getallen verdient het zich niet terug. Zoek naar weggelaten opbrengsten (overwerk, afkeur) of een kleinere eerste scope op de slechtste assets, en zeg het eerlijk.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat een controller zegt: “Elk jaar vraagt onderhoud meer. Laat me zien welke stilstand verdwijnt, in uren, en wat een uur waard is.”',
      recall: [
        {
          q: 'Twee fabrieken geven evenveel uit aan onderhoud. In de ene zou alles nieuw kopen twee keer zo duur zijn als in de andere. Je drukt de onderhoudskosten uit als percentage van die nieuwprijs. Wat zie je?',
          options: ['De fabriek met de hogere nieuwprijs heeft het lagere percentage', 'De fabriek met de hogere nieuwprijs heeft het hogere percentage', 'De twee percentages zijn aan elkaar gelijk', 'De percentages zijn niet te vergelijken'],
          answer: 'De fabriek met de hogere nieuwprijs heeft het lagere percentage',
          why: 'Het percentage is onderhoudskosten gedeeld door de nieuwprijs, de vervangingswaarde (RAV). Bij gelijke kosten geeft een hogere waarde een kleiner percentage. Zo kun je fabrieken van verschillende grootte vergelijken.',
        },
        {
          q: 'Een businesscase voor een betrouwbaarheidsprogramma noemt baten en kosten. Welke van deze is een kostenpost, geen baat?',
          options: ['Minder overwerk voor de ploeg', 'Minder spoedbestellingen van delen', 'Minder verloren bottleneckuren', 'Sensoren en training voor het team'],
          answer: 'Sensoren en training voor het team',
          why: 'Baten zijn minder verloren bottleneckuren maal de marge, minder overwerk en minder spoedbestellingen. Kosten zijn mensen, sensoren, training en hulp van aannemers.',
        },
        {
          q: 'Een machine die normaal tijd over heeft, staat een halve dag stil. Op zaterdag maakt een extra ploeg de orders alsnog af, en de klant krijgt alles op tijd. Je schrijft een businesscase om zulke storingen te voorkomen. Hoe reken je de gemiste marge?',
          options: ['Voor de stilstaande uren tegen de volle marge per uur', 'Pas als de storing een volle ploeg of langer duurt', 'Niet: de productie komt er alsnog, wel kost het overwerk', 'Door er de kosten van de reparatie voor in te vullen'],
          answer: 'Niet: de productie komt er alsnog, wel kost het overwerk',
          why: 'Kan de output elders of later worden ingehaald, dan zijn de echte kosten overwerk, geen marge. Marge telt alleen waar output echt verloren gaat.',
        },
        {
          q: 'Een fabriek schrapt 15% van het onderhoudsbudget en de kosten dalen meteen. Waar kijk je het jaar daarna naar om te zien wat het echt doet?',
          options: ['Of de kosten op het lagere niveau blijven', 'Tijdige preventieve taken en storingsuren', 'Of de waarde van de reservedelenvoorraad ook daalt', 'Of het onderhoudsbudget nog eens 15% omlaag kan'],
          answer: 'Tijdige preventieve taken en storingsuren',
          why: 'Het effect van geschrapte PM’s zie je maanden later als storingen, vaak tegen een hogere prijs dan de besparing.',
        },
        {
          q: 'Een motorvervanging die vroeger als opex werd geboekt, wordt nu als capex geboekt. Wat doet dat met het onderhoudsbudget?',
          options: ['Het verlaagt het aantal storingen op de lijn', 'Het verhoogt de vervangingswaarde van de fabriek', 'Het laat de bottleneck sneller draaien', 'Het budget lijkt kleiner terwijl er niets beter wordt'],
          answer: 'Het budget lijkt kleiner terwijl er niets beter wordt',
          why: 'Capex wordt over de jaren afgeschreven, dus het onderhoudsbudget toont minder terwijl hetzelfde werk wordt gedaan. Check de boekingsregels voordat je fabrieken vergelijkt.',
        },
        {
          q: 'Om geld te besparen slaat een fabriek een jaar lang het preventief onderhoud over. Wat gebeurt daarna meestal?',
          options: ['De onderhoudskosten blijven de komende jaren laag', 'Volgend jaar komen storingen, duurder dan de besparing', 'De kosten van onbetrouwbaarheid dalen meteen', 'De vervangingswaarde van de fabriek daalt'],
          answer: 'Volgend jaar komen storingen, duurder dan de besparing',
          why: 'Geschrapte PM’s komen later terug als storingen, met gemiste marge, spoedonderdelen, overwerk en afkeur bovenop de reparatie.',
        },
      ],
      practice: [
        {
          q: 'In een gesprek met de financiële afdeling over onderhoud vallen deze begrippen. Wat betekent elk?',
          kind: 'match',
          pairs: [
            ['RAV', 'Wat het vandaag kost om de assets door nieuwe te vervangen'],
            ['Kosten van onbetrouwbaarheid', 'Gemiste marge, spoedonderdelen, overwerk en afkeur'],
            ['Capex', 'Geld voor assets die jaren meegaan, over de tijd afgeschreven'],
            ['Opex', 'Dagelijkse kosten, geboekt in het jaar waarin ze ontstaan'],
          ],
          why: 'RAV is de basis voor vergelijking, onbetrouwbaarheid kost meer dan de reparatie, capex wordt over jaren afgeschreven, en opex wordt geboekt in het jaar dat het ontstaat.',
        },
        {
          q: 'Een financieel controller vraagt wat de kosten van onbetrouwbaarheid naast de reparatie omvatten. Wat noem je?',
          kind: 'all',
          options: ['Gemiste marge als de bottleneck stilstaat', 'De prijs van nieuwe machines', 'Spoedonderdelen en overwerk', 'De jaarlijkse verzekering van de fabriek', 'De jaarlijkse kosten van de licentie van het systeem'],
          answers: ['Gemiste marge als de bottleneck stilstaat', 'Spoedonderdelen en overwerk'],
          why: 'De kosten van onbetrouwbaarheid zijn wat storingen kosten naast de reparatie: gemiste marge op de bottleneck, spoedonderdelen, overwerk en afkeur.',
        },
      ],
      situation: {
        scene: 'Bij een verpakkingsconcern wil finance elke fabriek volgend jaar op “2% van de RAV”, omdat een benchmarkrapport dat zegt. Een plantmanager vertelt je dat dat een derde van het onderhoudsbudget betekent.',
        ask: 'Hoe adviseer je het concern?',
        model: 'Eerst zou ik checken of de benchmark dezelfde definitie van RAV en kosten gebruikt, ook hoe vervangingen over capex en opex verdeeld worden. Dan per fabriek: wat stopt er als we schrappen, en wat kost dat een jaar later in bottleneckuren? Ik zou liever doelen zetten op de oorzaken, zoals gepland werk en de bad actors, en de kosten laten volgen, met het percentage als vraag in plaats van oordeel.',
        rubric: ['Checkt of RAV, kosten en capex/opex op dezelfde manier zijn bepaald', 'Vraagt wat er stopt en wat dat later aan stilstand kost', 'Stelt doelen op de oorzaken voor, met de benchmark als beginvraag'],
      },
      sayIt: 'Leg een controller in 60 seconden uit waarom lagere onderhoudskosten niet vanzelf beter zijn, en hoe je in plaats daarvan een businesscase bouwt.',
      terms: [
        {
          term: 'Vervangingswaarde',
          def: 'Wat het vandaag kost om de assets van een fabriek door nieuwe te vervangen; de basis om onderhoudskosten te vergelijken. Kort: RAV.',
        },
        {
          term: 'Kosten van onbetrouwbaarheid',
          def: 'Wat storingen kosten bovenop de reparatie: gemiste marge op de bottleneck, spoedonderdelen, overwerk en afkeur.',
        },
        {
          term: 'Capex',
          def: 'Investeringsuitgaven: geld voor bezittingen die jaren meegaan, zoals machines en gebouwen.',
        },
        {
          term: 'Opex',
          def: 'Lopende kosten van de dagelijkse bedrijfsvoering, geboekt in het jaar waarin ze vallen.',
        },
      ],
    },
  ],
};
