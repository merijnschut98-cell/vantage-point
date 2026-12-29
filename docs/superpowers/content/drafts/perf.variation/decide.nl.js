// perf.variation (Nederlands, concept): onderwerp V3 Van cijfer naar besluit, vier niveaus: ingrijpen, uitzoeken of laten; heb je nog een cijfer nodig; waar leg je de actiegrens; beslissen onder druk.
// Ruis, signaal en de regel voor rood komen uit V1, eerlijk vergelijken uit V2; die worden hier niet opnieuw uitgelegd. Alle voorbeelden en cijfers zijn verzonnen; de ene studie staat met haar grenzen in de les.
export default {
  lessons: [
    {
      id: 'perf.variation.react',
      gist: 'Bij een cijfer kun je ingrijpen, uitzoeken of laten; ook laten is een keuze, en die zeg je hardop.',
      title: 'Ingrijpen, uitzoeken of laten',
      pre: [
        {
          q: 'Een weekcijfer valt tegen en iedereen in het overleg kijkt naar de teamleider. Welke keuzes heeft hij?',
          options: [
            'Ingrijpen, omdat een tegenvaller nu eenmaal actie vraagt',
            'Ingrijpen of wachten tot iemand anders erover begint',
            'Ingrijpen, eerst uitzoeken of bewust niets veranderen',
            'Uitzoeken door wie het komt, en die persoon aanspreken',
          ],
          answer: 'Ingrijpen, eerst uitzoeken of bewust niets veranderen',
          why: 'Er zijn drie reacties. Niets veranderen hoort daar ook bij, als je het bewust kiest en zegt.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie reacties',
          model: { id: 'perf.variation.react.three', after: 1 },
          teach: [
            'Ligt er een cijfer op tafel, dan kun je drie dingen doen.\n\nIngrijpen: je verandert nu iets in het werk. Dat past als je weet wat er mis is en wat helpt.\n\nUitzoeken: je vraagt eerst wat er speelt, met een naam en een datum. Dat past als er iets lijkt te zijn, maar je weet niet wat.\n\nBewust laten: je verandert niets. Dat past als je niets bijzonders ziet en het niveau goed genoeg is.',
            'Dit gaat over gewone cijfers. Eén ernstig geval, zoals een veiligheidsincident, wordt altijd uitgezocht, rood of niet.',
          ],
          why: [
            'Wie alleen “actie of geen actie” kent, grijpt in voor hij weet waarin, of schuift het cijfer stil opzij.',
            'Een ernstig geval vraagt niet om tellen of afwachten, omdat er iemand gewond kan raken.',
          ],
          simpler: [
            'Denk aan een piepje in je auto. Je kunt nu stoppen en iets doen, je kunt de garage laten kijken, of je rijdt door omdat je het geluid kent.',
            null,
          ],
          ask: ['r0'],
        },
        {
          id: 'wrong',
          title: 'Twee manieren om je te vergissen',
          teach: [
            'Je kunt je op twee manieren vergissen. Gereageerd op ruis: er was niets bijzonders en je reageert toch. Mensen verdoen tijd en het werk kan er onrustiger van worden. Iets echts gemist: er is wel iets veranderd en je laat het liggen. Het probleem loopt door.\n\nIn de tabel staat “iets bijzonders” of “niets bijzonders” tegenover “je reageert” of “je reageert niet”. Je ziet ook de goede uitkomsten: terecht gereageerd en terecht gelaten. Ook uitzoeken is reageren. In “Waar regelgrenzen vandaan komen” heten de vergissingen de twee fouten van Deming.',
          ],
          why: ['Geen enkele keuze is zonder risico. Wie nooit iets wil missen, gaat vanzelf vaker op ruis reageren.'],
          simpler: ['Denk aan een rookmelder. Gaat hij af bij elke snee brood, dan is dat lastig. Blijft hij stil bij een echte brand, dan is dat erger. Beide kunnen gebeuren.'],
          pictures: [{ id: 'perf.variation.react.ways', alt: 'Tabel met iets bijzonders of niets bijzonders tegen reageren of niet: twee goede uitkomsten en twee vergissingen.' }],
          ask: ['r1', 'r2'],
        },
        {
          id: 'leave',
          title: 'Laten is ook kiezen',
          model: { id: 'perf.variation.react.leave', after: 1 },
          teach: [
            'Niets veranderen kan een goed besluit zijn. Dan zeg je het ook. Zeg vier dingen: wat je ziet, dat je niets verandert, wanneer je weer kijkt en wat voor jou reden is om het toch uit te zoeken.\n\n“Levering op tijd is 83. De laatste twintig weken lag het tussen 82 en 88. We veranderen niets. Maandag kijk ik weer. Zakt het onder de 82, dan zoek ik het uit.”',
            'Zeg je niets, dan denkt de een dat het geregeld is en de ander dat het niemand kan schelen. Is er nog geen grafiek met grenzen, die laat zien hoe ver het cijfer normaal beweegt? Noteer dan “nog te vroeg om te zeggen”, en wie die grafiek regelt.\n\nIs het cijfer al lang niet goed genoeg, laat het dan niet: dat hoort in een verbeterproject.',
          ],
          why: ['Een uitgesproken keuze kan iemand tegenspreken of aanvullen. Wie zwijgt, geeft de anderen niets om op te reageren.', 'Mensen vullen stilte zelf in, en ieder doet dat anders.'],
          simpler: ['Denk aan een arts die zegt: “We geven nu geen medicijn. Komt u over twee weken terug.” Je weet dat er is gekeken. Loopt de arts zonder woord de kamer uit, dan weet je niets.', null],
          ask: ['r3', 'c0'],
        },
        {
          id: 'example',
          title: 'Een voorbeeld: klachten',
          teach: [
            'Een teamleider ziet tien klachten deze week, na zeven vorige week. Voor hij iets verandert, kijkt hij naar de weken ervoor en leest hij de klachten.',
          ],
          why: ['Twee weken naast elkaar laten niet zien of tien veel is. De weken ervoor en de klachten zelf wel.'],
          simpler: ['Denk aan een winkelier met een drukke dag. Voor hij extra personeel belt, kijkt hij hoe druk zijn andere dagen waren en wie er nu in de rij staat.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Bij een installatiebedrijf kwamen in de twaalf weken hiervoor 7, 9, 6, 8, 11, 7, 9, 8, 6, 9, 8 en 7 klachten binnen. Deze week zijn het er 10.\n\nWat zie je? Tien past bij wat eerder gebeurde. De klachten gaan over verschillende dingen en er zit geen ernstig geval bij.\n\nHet bedrijf wil gemiddeld op hoogstens negen uitkomen, en dat lukt.\n\nKeuze: laten. Je zegt: “Ik zie nog niets ongewoons, maar het is te vroeg om het zeker te zeggen. We veranderen niets. Ik vraag de analist om een grafiek met grenzen en kijk maandag weer. Gaan meer klachten over hetzelfde, dan zoek ik dat uit.”',
          },
          ask: ['r4', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Er moet nu wel iets gebeuren.”',
      recall: [
        {
          q: 'Offertes duren deze week twee keer zo lang als in elke week van het afgelopen half jaar. Niemand weet waardoor. Welke reactie past?',
          options: [
            'Uitzoeken: iemand kijkt voor vrijdag wat er speelt',
            'Ingrijpen: vanaf morgen een extra controle op offertes',
            'Laten: een hogere week hoort er nu eenmaal bij',
            'Ingrijpen: de planning van de offertes omgooien',
          ],
          answer: 'Uitzoeken: iemand kijkt voor vrijdag wat er speelt',
          why: 'Dit is niet gewoon, maar je weet niet wat er speelt. Ingrijpen is dan gokken, en laten mist misschien iets echts.',
        },
        {
          q: 'Een ploeg maakte de laatste vijftien weken tussen de 5 en 14 fouten per week. Deze week zijn het er 12, en de ploeg gooit meteen de werkvolgorde om. Hoe beoordeel je die reactie?',
          options: [
            'Iets echts gemist, want 12 is bijna het hoogste aantal',
            'Geen vergissing, want een nieuwe werkvolgorde kan geen kwaad',
            'Terecht gereageerd, want 12 fouten zijn er te veel',
            'Gereageerd op gewoon op en neer, want 12 valt tussen 5 en 14',
          ],
          answer: 'Gereageerd op gewoon op en neer, want 12 valt tussen 5 en 14',
          why: 'Twaalf past bij de weken ervoor. De verandering kost tijd en kan het werk onrustiger maken. Is het niveau te hoog, dan hoort dat in een verbeterproject, niet in een reactie op één week.',
        },
        {
          kind: 'match',
          q: 'Koppel elk geval uit een magazijn aan het oordeel dat erbij past.',
          pairs: [
            ['Een week als alle andere, en toch een nieuwe werkwijze ingevoerd', 'Gereageerd terwijl er niets bijzonders was'],
            ['Een nieuwe leverancier levert steeds later en niemand kijkt ernaar', 'Iets echts gemist'],
            ['Een gewone week, genoteerd en verder niets', 'Terecht niets gedaan'],
            ['Een kapotte printer op de inpaktafel, dezelfde dag vervangen', 'Terecht gereageerd'],
          ],
          why: 'Kijk bij elk geval naar twee dingen: was er iets bijzonders, en is er gereageerd? Reageren op gewoon op en neer kost tijd; iets echts laten liggen laat het probleem doorlopen.',
        },
        {
          kind: 'all',
          q: 'Een weekcijfer valt tegen. Je hebt ernaar gekeken en besluit er nu niet op te reageren. Wat zeg je daarbij tegen je team? Kies alle juiste antwoorden.',
          options: [
            'Wat je in de weken ervoor ziet',
            'Welke oorzaak je achter het cijfer vermoedt',
            'Dat je nu niets verandert',
            'Wanneer je weer kijkt',
            'Dat het volgende week vast beter gaat',
            'Wat reden is om het toch uit te zoeken',
          ],
          answers: ['Wat je in de weken ervoor ziet', 'Dat je nu niets verandert', 'Wanneer je weer kijkt', 'Wat reden is om het toch uit te zoeken'],
          why: 'Zo weet iedereen dat er is gekeken en wat er volgt. Een oorzaak zoek je niet als je niets bijzonders ziet, en of het volgende week beter gaat, weet je niet.',
        },
        {
          q: 'Een magazijn had deze week 9 verkeerde leveringen; de twaalf weken ervoor waren het er 6 tot 12. Zeven van de negen komen van de nieuwe inpaktafel. Welke reactie past?',
          options: [
            'Laten: negen past gewoon bij de weken ervoor',
            'Uitzoeken: iemand gaat deze week bij die tafel kijken',
            'Ingrijpen: de nieuwe tafel vandaag nog weghalen',
            'Laten: pas boven de twaalf is er reden om te kijken',
          ],
          answer: 'Uitzoeken: iemand gaat deze week bij die tafel kijken',
          why: 'Het aantal is gewoon, maar de fouten wijzen naar één plek. Daarom lees je ook de gevallen zelf. De tafel weghalen is gokken zolang je niet weet wat er misgaat.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Er komt een tegenvallend cijfer op tafel. Zet je stappen in volgorde.',
          items: ['Leg de weken ervoor ernaast', 'Kies: ingrijpen, uitzoeken of laten', 'Zeg hardop wat je kiest en wanneer je weer kijkt'],
          why: 'Eerst zien wat gewoon is, dan kiezen, dan zorgen dat anderen de keuze kennen.',
        },
        {
          kind: 'best',
          q: 'De teamleider zegt: “Zeven klachten, gewoon een normale week. Ik zeg er niets over.” Wat is het beste antwoord?',
          options: [
            '“Zeg het kort: we laten het, en maandag kijken we weer.”',
            '“Goed, dan hoeft het overleg er ook niets van te weten.”',
            '“Grijp toch maar iets aan, anders lijkt het alsof het niet telt.”',
            '“Zet er een verbeterplan op, één klacht is al te veel.”',
          ],
          answer: '“Zeg het kort: we laten het, en maandag kijken we weer.”',
          close: '“Goed, dan hoeft het overleg er ook niets van te weten.”',
          why: 'Zijn oordeel kan kloppen, maar een keuze die niemand hoort, lijkt op vergeten. Eén zin is genoeg.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. In het weekoverleg van een groothandel zegt de teamleider expeditie: “Twaalf klachten, vorige week waren het er negen. Vanaf maandag controleren we elke doos twee keer.” Jij hebt de tien weken ervoor gezien: tussen 8 en 13, en dat niveau is goed genoeg. De klachten zijn gelezen; er zit geen ernstig geval bij. Er is nog geen grafiek met grenzen, maar een analist kan die maken.',
        ask: 'Wat zeg je?',
        model: 'Ik snap dat je iets wilt doen. In de tien weken ervoor zaten we tussen de 8 en 13, dus twaalf is niet nieuw. Twee keer controleren kost elke dag tijd. Ik zou nu niets veranderen. Ik vraag de analist om een grafiek met grenzen, en maandag kijken we weer. Gaan er dan meer klachten over hetzelfde, dan zoeken we dat uit.',
        rubric: ['Vergelijkt met de weken ervoor', 'Kiest hardop een van de drie reacties', 'Zegt wanneer er weer wordt gekeken'],
        pushback: {
          lines: ['Niets doen is toch geen antwoord aan een klant?', 'Als het volgende week weer twaalf is, zeg je zeker weer niets.'],
          model: 'Een klant met een klacht krijgt gewoon antwoord, dat staat hier los van. De vraag is of we de werkwijze veranderen. Volgende week kijken we opnieuw. Blijft het hoger dan we gewend zijn, dan zoek ik uit waar het over gaat en kom ik daarmee terug.',
          rubric: ['Scheidt de klant helpen van de werkwijze veranderen', 'Houdt vast dat er nu niets verandert', 'Noemt wanneer hij wel gaat uitzoeken'],
        },
      },
      sayIt: 'Leg in 45 seconden de drie reacties op een cijfer uit, met de twee vergissingen.',
      terms: [
        { term: 'Ingrijpen', def: 'Nu iets veranderen in het werk.' },
        { term: 'Uitzoeken', def: 'Eerst nagaan wat er speelt, met een naam en een datum.' },
        { term: 'Bewust laten', def: 'Niets veranderen, als keuze, en zeggen wanneer je weer kijkt.' },
      ],
    },
    {
      id: 'perf.variation.nextdata',
      gist: 'Vraag een extra cijfer alleen als een uitkomst je besluit verandert, en schrijf de regel op voor het cijfer er is.',
      title: 'Heb je nog een cijfer nodig?',
      pre: [
        {
          q: 'Een manager wil eerst nog een uitsplitsing voor hij beslist. Wanneer is dat zinvol?',
          options: [
            'Als de uitsplitsing binnen een week te maken is',
            'Als het overleg dit cijfer nog niet eerder zag',
            'Als een mogelijke uitkomst zijn keuze anders maakt',
            'Als meer cijfers het besluit beter te verdedigen maken',
          ],
          answer: 'Als een mogelijke uitkomst zijn keuze anders maakt',
          why: 'Een cijfer dat bij elke uitkomst tot dezelfde keuze leidt, kost tijd en verandert niets.',
        },
      ],
      parts: [
        {
          id: 'decision',
          title: 'Welk besluit hangt eraan?',
          teach: [
            '“Kun je dit ook per klant uitsplitsen?” Zo’n vraag klinkt redelijk en kost al snel een dag werk. Vraag eerst: welk besluit hangt eraan? Een besluit is een keuze die iemand moet maken, zoals: zetten we maandag een tweede bus in, ja of nee. Noem ook wie kiest en wanneer.\n\nKun je geen besluit noemen, dan is de vraag nieuwsgierigheid. Dat mag, maar het hoeft niemand op te houden. Of een cijfer blijvend op het bord hoort, is een andere vraag: zie “Kiezen en schrappen”.',
          ],
          why: ['Zonder besluit weet niemand wanneer er genoeg is uitgezocht. Dan volgt op elke uitsplitsing de volgende.'],
          simpler: ['Denk aan het weerbericht. Je kijkt ernaar om te kiezen: fiets of auto. Heb je al besloten thuis te blijven, dan hoef je niet te weten hoe laat de bui komt.'],
          ask: ['r0'],
        },
        {
          id: 'change',
          title: 'Welke uitkomst verandert het?',
          teach: [
            'Schrijf de uitkomsten op die je kunt krijgen, en zet erachter wat je dan doet. Vraag dan: “Verandert een uitkomst het besluit?” Nee: beslis nu. Ja: weeg wat wachten kost.\n\nDe vraag “Wat zou je moeten zien om te beslissen?” uit “Besluiten voor elkaar krijgen” helpt hier. Jij toetst daarnaast het verzoek zelf, ook als het van jou komt.',
          ],
          why: ['Vooraf de uitkomsten langslopen laat zien of het cijfer iets kan doen. Achteraf lijkt elk cijfer nuttig.'],
          simpler: ['Stel dat je twijfelt over een jas. Koop je hem toch, ongeacht wat een vriend vindt, dan hoef je het niet te vragen. Zou zijn “nee” je tegenhouden, vraag het dan wel.'],
          pictures: [{ id: 'perf.variation.nextdata.route', alt: 'Stappen: het besluit, de uitkomsten, verandert er een het besluit, en dan nu beslissen of wegen wat wachten kost.' }],
          ask: ['r1', 'c1'],
        },
        {
          id: 'wait',
          title: 'Wat wachten kost',
          model: { id: 'perf.variation.nextdata.wait', after: 0 },
          teach: [
            'Wachten op een cijfer is niet gratis. Tel wat er intussen gebeurt: te late orders die erbij komen, een aanbod dat vervalt, mensen die niet weten waar ze aan toe zijn. Tel ook het werk voor het cijfer.\n\nZet de prijs van wachten naast wat een verkeerde keuze kost. Is de keuze klein en makkelijk terug te draaien, dan is nu beslissen vaak beter. Kost wachten minder, vraag het cijfer dan. Zie “Handelen onder onzekerheid”. Hoeveel bewijs een grote keuze vraagt, staat in “De analyse verdedigen aan de fasepoort”.',
          ],
          why: ['Wie alleen de prijs van een fout ziet, vindt wachten altijd veilig. Intussen loopt de schade van niet kiezen gewoon door.'],
          simpler: ['Denk aan een lekkende kraan. Je kunt een maand meten hoeveel er lekt voor je een rubbertje koopt. Dan heb je een mooi getal, en een maand water door de gootsteen.'],
          ask: ['r2'],
        },
        {
          id: 'rule',
          title: 'Eerst de regel, dan het cijfer',
          model: { id: 'perf.variation.nextdata.rule', after: 0 },
          teach: [
            'Schrijf voor het cijfer binnen is een als-danregel op: komt er dit uit, dan doen we dat, anders dat. Zet erbij wie het cijfer levert, wanneer, en wat je doet als het er tussenin valt of niet op tijd is.\n\nHoe je het verzamelt, staat in “Met de hand, uit het systeem of een steekproef?”.\n\nBij een proef spreek je vooraf een stopcriterium af. Dit is hetzelfde idee voor één cijfer: de uitkomst wijst de keuze aan.',
          ],
          why: ['Na het cijfer leest iedereen het in de richting van wat hij al wilde. Vooraf heeft nog niemand iets te verdedigen.'],
          simpler: ['Denk aan twee broers die om het laatste stuk taart dobbelen. Ze spreken eerst af wat vier of hoger betekent. Na de worp afspreken geeft ruzie.'],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een onderhoudsbedrijf wil weten of er maandag een tweede bus nodig is. Iemand vraagt de te late klussen per weekdag.\n\nBesluit: tweede bus op maandag, ja of nee. Uitkomsten: vooral maandag, of verspreid over de week. Verandert dat de keuze? Ja. Wat kost wachten? De gegevens staan in het planningssysteem, dus een paar dagen.\n\nRegel vooraf: valt de helft of meer van de te late klussen op maandag, dan de tweede bus. Anders niet, en dan kijken we naar de planning. De planner levert de telling donderdag. Is ze er dan niet, dan beslist de manager vrijdag zonder.',
          },
          ask: ['r3', 'c0'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Laten we dat eerst nog even per productgroep bekijken.”',
      recall: [
        {
          q: 'Een manager vraagt: “Kun je de klachten ook per regio uitsplitsen?” Wat vraag je als eerste terug?',
          options: [
            '“Over hoeveel maanden wil je de uitsplitsing?”',
            '“Welke keuze wil je met die uitsplitsing maken?”',
            '“Wil je het liever als tabel of als grafiek zien?”',
            '“Heb je al bij de klantenservice gevraagd wat zij zien?”',
          ],
          answer: '“Welke keuze wil je met die uitsplitsing maken?”',
          why: 'Zonder besluit weet je niet wat de uitsplitsing moet laten zien, en ook niet wanneer ze klaar is. Periode en vorm volgen daarna.',
        },
        {
          q: 'De oude printer gaat hoe dan ook weg, omdat er geen onderdelen meer te koop zijn. Iemand wil eerst drie weken de storingen tellen. Wat adviseer je?',
          options: [
            'Eerst drie weken verzamelen, dan staat het besluit sterker',
            'Eén week tellen, dat kost minder en geeft ook een beeld',
            'Nu vervangen, en de storingen later als bewijs tellen',
            'Nu vervangen, want geen cijfer verandert de keuze',
          ],
          answer: 'Nu vervangen, want geen cijfer verandert de keuze',
          why: 'Als elke uitkomst tot dezelfde keuze leidt, voegt het cijfer voor dit besluit niets toe. Het kost alleen tijd.',
        },
        {
          kind: 'all',
          q: 'Je baas moet kiezen of hij extra mensen inhuurt. Hij kan eerst de te late orders per klant laten uitsplitsen, maar dat kost twee weken. Welke kosten komen erbij als hij daarop wacht? Kies alle juiste antwoorden.',
          options: [
            'Wat een verkeerde keuze zou kosten',
            'Te late orders die er intussen bij komen',
            'Een aanbod van een uitzendbureau dat vrijdag vervalt',
            'De uren die al in eerdere cijfers zijn gestoken',
            'De uren om de uitsplitsing te maken',
          ],
          answers: ['Te late orders die er intussen bij komen', 'Een aanbod van een uitzendbureau dat vrijdag vervalt', 'De uren om de uitsplitsing te maken'],
          why: 'De te late orders, het aanbod dat vervalt en de uren voor de uitsplitsing komen erbij doordat je wacht. Wat een verkeerde keuze kost, zet je daar juist naast. Uren van eerder ben je al kwijt, of je nu wacht of niet.',
        },
        {
          q: 'Er komen ook ’s avonds storingen binnen. Om te kiezen of er ’s avonds een extra monteur bij moet, laat je tellen wanneer de storingen vallen. Welke afspraak schrijf je vooraf op?',
          options: [
            '“Vallen er veel in de avond, dan praten we over een extra monteur.”',
            '“Is de telling er, dan kiest de manager samen met de monteurs.”',
            '“Valt de helft of meer in de avond, dan tellen we nog vier weken.”',
            '“Tien of meer avondstoringen in vier weken: een monteur, anders niet.”',
          ],
          answer: '“Tien of meer avondstoringen in vier weken: een monteur, anders niet.”',
          why: 'Alleen deze regel wijst bij elke uitkomst de keuze aan. Bij “veel” of “dan kiest de manager” begint de discussie pas als het cijfer er is, en nog eens tellen kiest niets. Zet er nog bij wie telt.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Iemand vraagt je om een extra cijfer, bijvoorbeeld de te late orders per klant. Dat kost een dag werk. Zet de stappen in volgorde.',
          items: ['Vraag welke keuze eraan vastzit en wie die maakt', 'Ga na of een uitkomst van dat cijfer die keuze zou veranderen', 'Zo ja, zet wat wachten kost naast wat fout kiezen kost', 'Is wachten het waard, schrijf dan op wat je bij welke uitkomst doet', 'Vraag het cijfer aan'],
          why: 'Na elk van de eerste drie stappen kan blijken dat je het cijfer niet nodig hebt. Wat je bij welke uitkomst doet, spreek je af voor de aanvraag, als niemand de uitkomst nog kent.',
        },
        {
          kind: 'best',
          q: 'Een manager moet beslissen of er een vierde ploeg komt. Hij zegt: “Ik beslis niets zonder nog een rapport.” Wat is het beste antwoord?',
          options: [
            '“Prima, ik maak een zo volledig mogelijk rapport voor u.”',
            '“Welke uitkomst in dat rapport zou uw keuze veranderen?”',
            '“Meer cijfers helpen niet, u kunt nu gewoon beslissen.”',
            '“Zal ik uw leidinggevende vragen of zij wil beslissen?”',
          ],
          answer: '“Welke uitkomst in dat rapport zou uw keuze veranderen?”',
          close: '“Prima, ik maak een zo volledig mogelijk rapport voor u.”',
          why: 'Zo wordt duidelijk wat het rapport moet laten zien, of dat er geen rapport nodig is. Een zo volledig mogelijk rapport kost veel tijd, en niemand weet dan of het de keuze verder helpt.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een groothandel moet de operationeel manager vrijdag kiezen: een uitzendkracht voor de avonddienst, die om vijf uur begint, ja of nee. Hij mailt jou op maandag: “Geef me eerst de achterstand per klant, per product en per chauffeur van het hele jaar.” Dat is ongeveer een week werk. In het systeem staat ook hoe laat orders bleven liggen; dat overzicht heb je in twee dagen.',
        ask: 'Wat stuur je terug?',
        model: 'Dat kan, maar het kost een week en u wilt vrijdag kiezen. Als de achterstand vooral ’s avonds ontstaat, helpt de uitzendkracht; ontstaat ze overdag, dan niet. Dat kan ik woensdag uit het systeem halen. Ontstaat de helft of meer na vijf uur, dan zou ik de uitzendkracht nemen. Akkoord met die regel?',
        rubric: ['Koppelt het cijfer aan het besluit van vrijdag', 'Vraagt minder, wat wel de keuze kan veranderen', 'Stelt vooraf een als-danregel voor'],
        pushback: {
          lines: ['Ik wil gewoon het hele plaatje hebben.', 'En als de directeur vraagt waarom ik niet per klant heb gekeken?'],
          model: 'Het hele plaatje kan later, als u er een volgend besluit mee wilt nemen. Voor vrijdag zegt de verdeling per klant niets over de avonddienst. Vraagt de directeur ernaar, dan kunt u de regel laten zien: dit hebben we nagekeken, en dit was de afspraak.',
          rubric: ['Wijst het verzoek niet botweg af', 'Houdt vast dat per klant de keuze niet verandert', 'Geeft de manager iets om uit te leggen'],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je toetst of je nog een cijfer nodig hebt.',
      terms: [
        { term: 'Als-danregel', def: 'Een vooraf opgeschreven afspraak: komt er dit uit, dan doen we dat.' },
        { term: 'Prijs van wachten', def: 'Wat er misgaat of verloren gaat zolang er niet gekozen is, plus het werk voor het cijfer.' },
      ],
    },
    {
      id: 'perf.variation.threshold',
      gist: 'Begin je actiegrens bij de normale spreiding, leg hem eerder of later naar wat missen en loos alarm kosten, en spreek af wie wat doet.',
      title: 'Waar leg je de actiegrens?',
      pre: [
        {
          q: 'Voor een weekcijfer dat hoog moet zijn, spreek je een waarde af waaronder iemand gaat kijken. Een gemist probleem kost hier heel veel, even nakijken bijna niets. Waar leg je die waarde?',
          options: [
            'Dicht bij het gemiddelde, ook al kijk je dan vaker voor niets',
            'Op het doel, want daaronder is de week niet goed genoeg',
            'Ver van het gemiddelde, zodat een alarm ook echt raak is',
            'Op de slechtste week van vorig jaar, want erger is zeldzaam',
          ],
          answer: 'Dicht bij het gemiddelde, ook al kijk je dan vaker voor niets',
          why: 'Voor niets kijken kost hier weinig, iets missen veel, dus je kijkt liever te vroeg. Een doel zegt wat je wilt, niet wanneer er iets mis is.',
        },
      ],
      parts: [
        {
          id: 'start',
          title: 'Begin bij de normale spreiding',
          teach: [
            'Een actiegrens is de afgesproken waarde waarbij iemand iets doet. Voor een cijfer dat hoog moet zijn, ligt hij onder het gemiddelde; voor klachten erboven.\n\nBegin bij de normale spreiding: de ondergrens uit de grafiek. Daaronder komt een week door toeval zelden. “Alerts zonder alertmoeheid” legt uit waarom een melding daar hoort, met één eigenaar.\n\nEen actiegrens is geen doel. Hoe je die twee uit elkaar houdt, staat in “Doelen waar mensen in geloven”.',
          ],
          why: ['Ligt de grens midden in de ruis, dan gaat hij vaak af zonder reden en leert het team hem te negeren.'],
          simpler: ['Denk aan de temperatuur van een kind. Die schommelt over de dag. Je belt de huisarts niet bij elk tiende graadje, wel bij een waarde die niet bij het gewone schommelen past.'],
          ask: ['r0'],
        },
        {
          id: 'move',
          title: 'Eerder of later',
          teach: [
            'Soms verleg je de lijn. Eerder, dichter bij het gemiddelde: als een gemist probleem veel meer kost dan een loos alarm. Je vangt meer en krijgt vaker alarm om niets. Later, verder weg: als elk alarm duur is, bijvoorbeeld omdat er iemand van buiten moet komen. Je krijgt minder alarmen en ziet sommige problemen later.\n\nDit is redeneren over twee soorten fouten, geen onderzocht recept met een vaste uitkomst.',
            'In de grafiek staan twintig weken levering op tijd. De lange streepjeslijn is het gemiddelde, de stippellijn de ondergrens: 85 en 77, uit de eerste twaalf weken en dus voorlopig. De streep-stiplijn is de actiegrens. Een ring is een week onder de actiegrens. De as begint bij 70, niet bij nul.\n\nBoven, op 80, gaat hij vier keer af, ook in twee gewone weken. Onder, op 74, alleen in week 15. Week 19 geeft daar geen alarm, maar is wel een signaal.',
          ],
          why: [
            'Elke plek voor de lijn ruilt de ene vergissing voor de andere. Welke duurder is, verschilt per cijfer.',
            'Met dezelfde weken onder twee lijnen zie je wat je wint en wat je ervoor terugkrijgt aan alarmen.',
          ],
          simpler: [
            'Denk aan de wekker voor een trein. Is te laat komen heel erg, dan zet je hem vroeg en sta je soms voor niets te wachten. Is vroeg opstaan zwaar, dan stel je hem later.',
            null,
          ],
          pictures: [{ id: 'perf.variation.threshold.lines', alt: 'Twintig weken, twee keer. Met de actiegrens op 80 liggen week 13, 15, 17 en 19 eronder, met 74 alleen week 15. Week 15 en 19 liggen onder de ondergrens.' }],
          ask: ['r1', 'c0'],
        },
        {
          id: 'who',
          title: 'Wie doet wat bij de grens',
          model: { id: 'perf.variation.threshold.who', after: 0 },
          teach: [
            'Een lijn zonder afspraak doet niets. Schrijf erbij: wie kijkt, wat hij eerst doet, voor wanneer, en aan wie hij het meldt. Bij een vroege lijn is de eerste stap klein, zoals de telling controleren, want veel alarmen zijn ruis.\n\nWordt de actiegrens overschreden, dan doe je wat is afgesproken. Wordt hij niet overschreden, dan vraag je nog steeds of er een signaal is. Een late lijn stelt alleen de dure stap uit, niet het zoeken naar de oorzaak.\n\nVoor een projectbudget met toleranties: zie “Sturen op uitzondering”.',
          ],
          why: ['Zonder naam en eerste stap overlegt het team pas bij het alarm wie aan zet is, en is de tijdwinst weg.'],
          simpler: ['Denk aan een brandoefening. Niet alleen het alarm is afgesproken, ook wie de deur opent en wie telt bij de verzamelplaats. Anders staat iedereen naar elkaar te kijken.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een leverancier stuurt reserveonderdelen dezelfde dag, gemiddeld bij 92 procent van de orders; de ondergrens is 84. Komt een onderdeel niet, dan staat bij de klant een machine stil. Nakijken kost de planner een half uur.',
            ask: 'Waar leg je de actiegrens, en wie doet wat?',
            reveal: 'Missen kost hier veel meer dan een half uur voor niets, dus leg de lijn eerder, bijvoorbeeld op 88. Spreek af: de planner controleert maandag de telling en de open orders, en meldt dinsdag aan de teamleider. Zeg erbij dat er vaker alarm om niets komt. Een grote zoektocht start pas als de planner iets vindt of als er een signaal is.',
          },
          ask: ['r2', 'c1'],
        },
        {
          id: 'one',
          title: 'Als één geval genoeg is',
          teach: [
            'Voor een ernstig veiligheidsincident is er geen actiegrens. Ernstig is het ook als het net goed afliep: iemand had zwaargewond kunnen raken. Je zoekt het uit, hoe gewoon de telling van de maand ook is.\n\nKan er nu iemand gewond raken, ga dan meteen naar de leidinggevende op de vloer.',
          ],
          why: ['Een grens telt hoe vaak iets gebeurt. Bij gevaar voor mensen wacht je niet tot het vaak genoeg is gebeurd.'],
          simpler: ['Denk aan een trapleuning die loslaat. Je wacht niet tot er drie mensen aan hebben getrokken. De eerste keer is al reden om hem af te zetten en te laten maken.'],
          ask: ['r3'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Zet er maar een alarm op zodra we onder het doel komen.”',
      recall: [
        {
          q: 'Een cijfer dat hoog moet zijn, is gemiddeld 90 en zakt gewoonlijk niet onder de 82. Het team wil een alarm zodra een week onder het doel van 93 komt. Wat gebeurt er dan?',
          options: [
            'Het alarm gaat pas af als het echt heel slecht gaat',
            'Het alarm gaat af in de weken waarin echt iets is veranderd',
            'Het alarm gaat af bij de meeste gewone weken',
            'Het alarm blijft stil, omdat 93 boven het gemiddelde ligt',
          ],
          answer: 'Het alarm gaat af bij de meeste gewone weken',
          why: 'Het doel ligt boven het gemiddelde, dus een gewone week zit er meestal onder: het alarm gaat steeds om niets af. Leg de lijn bij de gewone ondergrens en breng het te lage niveau naar een verbeterproject.',
        },
        {
          q: 'Een team spreekt een actiegrens af: de waarde waarbij iemand ingrijpt. Een gemist probleem kost hier weinig, maar elk alarm legt de productie een uur stil. Waar leg je die grens?',
          options: [
            'Dichter bij het gemiddelde, zodat niets erdoor glipt',
            'Verder van het gemiddelde, en je blijft de grafiek lezen',
            'Op het doel, zodat het team scherp blijft op het cijfer',
            'Nergens, want een duur alarm levert te weinig op',
          ],
          answer: 'Verder van het gemiddelde, en je blijft de grafiek lezen',
          why: 'Bij dure alarmen en goedkope missers leg je de lijn later. Een week die dan net geen alarm geeft, kan toch afwijken van wat gewoon is. Daarom blijf je de grafiek lezen.',
        },
        {
          kind: 'all',
          q: 'Je spreekt met een team een actiegrens af: de waarde waarbij iemand iets moet doen. Wat schrijf je naast die waarde op? Kies alle juiste antwoorden.',
          options: [
            'Wie er kijkt als de lijn wordt overschreden',
            'Welke oorzaak er waarschijnlijk achter zit',
            'Wat die persoon als eerste doet en voor wanneer',
            'Aan wie hij meldt wat hij heeft gevonden',
            'Welk doel het team dit jaar wil halen',
          ],
          answers: ['Wie er kijkt als de lijn wordt overschreden', 'Wat die persoon als eerste doet en voor wanneer', 'Aan wie hij meldt wat hij heeft gevonden'],
          why: 'Met naam, eerste stap en melding kan iemand meteen beginnen. De oorzaak weet je vooraf niet; die zoek je pas als er iets is. Het doel hoort bij het verbeteren, niet bij het alarm.',
        },
        {
          q: 'Een magazijn had deze maand één incident, minder dan in elke andere maand. Er viel een stelling om, vlak naast een collega. De plek is afgezet. De manager wil het noteren en doorgaan. Wat zeg je?',
          options: [
            '“Akkoord, met één incident is dit juist een goede maand.”',
            '“Noteer het, en kijk of het volgende maand weer gebeurt.”',
            '“Het liep goed af, dus meetellen in het cijfer is genoeg.”',
            '“Dit zoeken we uit, ook al is het aantal nog zo laag.”',
          ],
          answer: '“Dit zoeken we uit, ook al is het aantal nog zo laag.”',
          why: 'Iemand had zwaargewond kunnen raken. De telling zegt hoe vaak iets gebeurt, niet hoe erg het is.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Een actiegrens is de waarde waarbij iemand iets doet. Koppel elk geval aan de plek waar je die lijn legt.',
          pairs: [
            ['Een probleem missen is duur, nakijken is goedkoop', 'Eerder, dichter bij het gemiddelde'],
            ['Elk alarm is duur, een gemiste week is weinig erg', 'Later, verder van het gemiddelde'],
            ['Missen en vals alarm verschillen weinig in kosten', 'Waar het gewone op en neer van het cijfer ophoudt'],
          ],
          why: 'Waar het gewone op en neer ophoudt, is het vertrekpunt. Alleen een duidelijk verschil tussen de kosten van missen en van vals alarm is een reden om te schuiven.',
        },
        {
          kind: 'order',
          q: 'Een team wil afspreken bij welke waarde van een weekcijfer iemand iets gaat doen. Zet de stappen in volgorde.',
          items: ['Laat berekenen tot hoe laag het cijfer gewoonlijk zakt', 'Ga na of de kosten een reden zijn om daarvan af te wijken', 'Kies na die afweging de waarde waarbij iemand moet gaan kijken', 'Spreek af wie wat doet als het cijfer die waarde passeert'],
          why: 'Wat gewoon is, is je vertrekpunt. De kosten van missen en vals alarm bepalen of je schuift, en de afspraak hoort bij de waarde die je kiest.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Een teamleider klantenservice zegt: “Het doel is 95 procent binnen een dag beantwoord. Zet daar de actiegrens, dan zitten we er bovenop.” De grafiek van twintig weken heeft een gemiddelde van 92 en een ondergrens van 85.',
        ask: 'Wat zeg je?',
        model: 'Met de lijn op 95 gaat het alarm bijna elke week, want je zit gemiddeld op 92. Dan kijkt niemand er meer naar. Ik zou beginnen bij 85, of iets hoger als een late reactie je veel kost, en opschrijven wie dan wat doet. Dat je naar 95 wilt, is een verbeterproject.',
        rubric: ['Legt uit dat de lijn op het doel bij ruis afgaat', 'Begint bij de spreiding en noemt wanneer eerder', 'Scheidt de actiegrens van het verbeteren naar het doel'],
        pushback: {
          lines: ['Met 85 accepteer je dus dat we onder de 95 zitten.', 'Liever tien keer te vaak gebeld dan een keer te laat.'],
          model: 'Nee, 95 blijft het doel en daar werken we aan met een verbeterproject. De actiegrens zegt alleen wanneer we vandaag iets bijzonders doen. Wil je eerder gebeld worden, dan kan 88. Reken er dan op dat een paar alarmen niets opleveren. Zullen we afspreken wie ze nakijkt?',
          rubric: ['Houdt doel en actiegrens uit elkaar', 'Neemt de wens om eerder te weten serieus', 'Noemt de prijs in loze alarmen'],
        },
      },
      sayIt: 'Leg in 60 seconden uit wanneer je een actiegrens eerder of later legt dan de ondergrens.',
      terms: [
        { term: 'Actiegrens', def: 'De afgesproken waarde waarbij iemand iets doet, los van het doel.' },
        { term: 'Gemist probleem', def: 'Een echte verandering waarbij niemand in actie komt.' },
      ],
    },
    {
      id: 'perf.variation.pressure',
      gist: 'Spreek vooraf af wat er bij de grens gebeurt, en beoordeel een besluit later op wat toen bekend was.',
      title: 'Beslissen onder druk',
      pre: [
        {
          q: 'Een sponsor koos op goede gronden, maar het liep slecht af. Hoe beoordelen mensen zo’n keuze vaak?',
          options: [
            'Milder dan bij een goede afloop, uit medelijden met hem',
            'Hetzelfde, als ze de gronden van toen maar kennen',
            'Strenger dan dezelfde keuze met een goede afloop',
            'Nauwelijks, want over een slechte afloop praat men liever niet',
          ],
          answer: 'Strenger dan dezelfde keuze met een goede afloop',
          why: 'De afloop kleurt het oordeel over de keuze, ook als iemand weet wat de ander toen wist.',
        },
      ],
      parts: [
        {
          id: 'before',
          title: 'Afspreken voordat het misgaat',
          teach: [
            'Onder druk kiest iemand vaak anders dan op een rustig moment. Leg daarom voor het overleg vast wat hij doet als het cijfer de actiegrens overschrijdt of een signaal geeft, en wat hij dan laat liggen. Een alinea met datum is genoeg.\n\nBespreek eerst met je projectleider wie dit aan de sponsor vraagt. De pagina en de besluitenlijst ken je uit “Besluiten voor elkaar krijgen”; hier staat de reactie er al voor het cijfer komt.',
          ],
          why: ['Vooraf kan de sponsor rustig wegen. In het overleg, met een rood cijfer en toehoorders, wil hij vooral laten zien dat hij handelt.'],
          simpler: ['Denk aan boodschappen met een lijstje. Met honger in de winkel koop je van alles. Het lijstje dat je na het eten schreef, houdt je bij wat je wilde.'],
          ask: ['r0'],
        },
        {
          id: 'mind',
          title: 'Wanneer denkt u er anders over?',
          teach: [
            'Houdt iemand vast aan zijn mening terwijl de grafiek iets anders laat zien, vraag dan: “Wanneer zou u er anders over denken?” Vraag het nieuwsgierig, niet als val.\n\nNoemt hij iets dat je kunt nakijken, spreek dan af wie dat doet en wanneer. Zegt hij “nooit”, dan gaat het gesprek niet over de cijfers. Duw dan niet door in de zaal. Bespreek na afloop met je projectleider wat jullie doen.',
          ],
          why: ['Meer bewijs stapelen helpt niet zolang onduidelijk is welk bewijs telt. De vraag laat hem dat zelf noemen.'],
          simpler: ['Stel dat een vriend zegt dat zijn oude auto prima is. Argumenten ketsen af. Vraag je wanneer hij hem wel zou wegdoen, dan noemt hij misschien de keuring. Daar kun je samen op wachten.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Vorige maand is vastgelegd: bij levering op tijd onder 80 procent huurt de sponsor een extra chauffeur in. Deze week is het 83, binnen de grenzen en zonder lange reeks. Een grote klant heeft gemopperd, en de sponsor zegt: “Ik huur er toch een in, mijn gevoel zegt dat het misgaat.”',
            ask: 'Wat doen jij en je projectleider?',
            reveal: 'Laat rustig de afspraak zien: de lijn is 80, we zitten op 83 en er is geen signaal. Je projectleider of jij vraagt: “Wanneer zou u er anders over denken? En ziet u iets dat niet in het cijfer zit?” Misschien weet hij iets nieuws, zoals een order die eraan komt. Kiest hij er toch voor, dan is dat zijn besluit: noteer wat hij koos en waarom, zonder verwijt.',
          },
          ask: ['r1'],
        },
        {
          id: 'outcome',
          title: 'Goed besluit, slechte afloop',
          teach: [
            'Een goed besluit kan slecht aflopen en een slecht besluit goed. De afloop hangt ook af van wat niemand kon weten. De tabel zet “goed besluit” en “slecht besluit” tegenover “goede afloop” en “slechte afloop”. Stel dat er veel extra orders zijn aangekondigd. Het goede besluit is dan een extra bus: “extra bus, op tijd” of “extra bus, toch te laat”. Het slechte is op de gok niets regelen: “niets geregeld, toch op tijd” of “niets geregeld, te laat”.',
            'Baron en Hershey (1988) lieten studenten beschreven keuzes over medische zaken en gokken om geld beoordelen. Ze wisten alles wat degene die koos ook wist. Toch vonden ze bij een goede afloop dat er beter was nagedacht. Dat heet uitkomstvertekening (outcome bias). Het waren studenten en papieren gevallen, geen managers.',
          ],
          why: ['Een afloop hangt voor een deel van toeval af. Daarom zegt hij te weinig over de keuze zelf.', 'Wie op de afloop oordeelt, beloont geluk en straft pech. Mensen leren dan vooral zich in te dekken.'],
          simpler: ['Denk aan iemand die met drank op rijdt en veilig thuiskomt. Niemand noemt dat slim. En wie nuchter rijdt en toch wordt aangereden, heeft niet verkeerd gekozen.', null],
          pictures: [{ id: 'perf.variation.pressure.four', alt: 'Tabel met goed of slecht besluit tegen goede of slechte afloop, met in elk vak een voorbeeld over een extra bus.' }],
          ask: ['r2'],
        },
        {
          id: 'lookback',
          title: 'Eerlijk terugkijken',
          model: { id: 'perf.variation.pressure.lookback', after: 0 },
          teach: [
            'Doe de terugblik in deze volgorde. Eerst: wat wist men toen, wat was er afgesproken en welke keuzes waren er? Pas daarna de afloop. Tot slot: moet de lijn of de afspraak anders voor de volgende keer?\n\nDaarvoor heb je de notitie van toen nodig. Uit het geheugen lijkt het achteraf alsof je het had kunnen zien aankomen. Vooraf afspreken en zo terugkijken komen uit de praktijk; een studie ervoor vonden we niet.',
          ],
          why: ['De volgorde houdt de afloop even uit beeld, zodat die niet herschrijft wat men destijds redelijk kon denken.'],
          simpler: ['Denk aan een scheidsrechter die een beslissing terugkijkt. Hij kijkt wat hij op dat moment kon zien, vanaf zijn plek, niet wat de camera achter het doel later liet zien.'],
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de directie: “Dat hadden we kunnen zien aankomen.”',
      recall: [
        {
          q: 'Je wilt dat de sponsor straks niet op gevoel reageert op een rood cijfer. Wat regel je met je projectleider vooraf?',
          options: [
            'Een afspraak met datum over wat hij dan doet en wat niet',
            'Een uitleg over ruis en signaal aan het begin van het overleg',
            'Een tweede grafiek die de sponsor zelf mag samenstellen',
            'Een belofte dat hij jullie eerst belt voor hij iets besluit',
          ],
          answer: 'Een afspraak met datum over wat hij dan doet en wat niet',
          why: 'Vooraf afgesproken en opgeschreven kun je er straks samen op terugvallen. Een uitleg, een eigen grafiek of een telefoontje legt niet vast wat hij doet.',
        },
        {
          q: 'De sponsor wil een extra chauffeur, maar de grafiek van levering op tijd laat geen verandering zien. Je vraagt wanneer hij er anders over zou denken. Hij zegt: “Als de klachten niet oplopen.” Wat doe je?',
          options: [
            'De grafiek nog eens tonen, want die laat geen verandering zien',
            'Uitleggen dat klachten iets anders zijn dan levering op tijd',
            'Afspreken wie de klachten nakijkt en wanneer hij het hoort',
            'De chauffeur laten komen, want zijn mening staat toch al vast',
          ],
          answer: 'Afspreken wie de klachten nakijkt en wanneer hij het hoort',
          why: 'Hij noemt zelf wat voor hem telt, en dat kun je nakijken. Nog eens dezelfde grafiek of een uitleg gaat daaraan voorbij. Zijn mening staat dus niet vast.',
        },
        {
          kind: 'all',
          q: 'Een planner huurde geen extra vrachtwagen in, en toevallig kwam alles toch op tijd. Nu kijk je terug. Wat hoort bij een eerlijk oordeel over zijn keuze? Kies alle juiste antwoorden.',
          options: [
            'Wat de planner op dat moment wist over de orders',
            'Dat het op tijd kwam, dus was de keuze goed',
            'Welke afspraak er gold over wanneer hij moest inhuren',
            'Dat zijn collega het achteraf anders had gedaan',
            'Welke andere keuzes hij toen had',
          ],
          answers: ['Wat de planner op dat moment wist over de orders', 'Welke afspraak er gold over wanneer hij moest inhuren', 'Welke andere keuzes hij toen had'],
          why: 'Een keuze weeg je op kennis, afspraak en mogelijkheden van dat moment. De goede afloop en de wijsheid achteraf horen daar niet bij.',
        },
        {
          q: 'Een besluit van drie maanden terug liep slecht af. Je leidt met je projectleider de terugblik. Waarmee begin je?',
          options: [
            'Met de notitie van toen: wat was bekend en afgesproken',
            'Met wat de afloop heeft gekost aan tijd en geld',
            'Met wie destijds over dit besluit ging',
            'Met wat ieder nog weet van dat besluit',
          ],
          answer: 'Met de notitie van toen: wat was bekend en afgesproken',
          why: 'Zo staat vast wat men redelijk kon weten voordat de afloop het beeld kleurt. Herinneringen schuiven mee met wat er daarna gebeurde.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Een sponsor moet af en toe kiezen wat hij doet als een cijfer slecht wordt. Met je projectleider help je hem daarbij. Zet de momenten in volgorde.',
          items: ['Opschrijven bij welke waarde hij iets doet, en wat', 'In het overleg die afspraak naast het nieuwe cijfer leggen', 'Noteren wat hij koos en waarom', 'Weken later eerst teruglezen wat hij toen wist, zonder nog naar de afloop te kijken', 'Dan pas de afloop bekijken en de afspraak zo nodig bijstellen'],
          why: 'Wat je vooraf en op het moment zelf vastlegt, is later het enige dat niet door de afloop is gekleurd.',
        },
        {
          kind: 'best',
          q: 'Na een tegenvaller zegt de sponsor: “Die planner heeft gewoon slecht gekozen.” Wat is het beste antwoord?',
          options: [
            '“Klopt, het ging mis, dus de keuze was niet goed.”',
            '“Niemand kon dit weten, dus het was gewoon pech.”',
            '“Laten we het erbij laten, anders voelt hij zich aangevallen.”',
            '“Zullen we eerst teruglezen wat hij toen wist?”',
          ],
          answer: '“Zullen we eerst teruglezen wat hij toen wist?”',
          close: '“Niemand kon dit weten, dus het was gewoon pech.”',
          why: 'Of het pech was of een zwakke keuze, weet je pas als je ziet wat toen bekend was. De andere antwoorden kiezen al voor je kijkt.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Vorige maand bleef de levering op tijd boven de actiegrens, zonder signaal in de grafiek, en huurde de planner geen extra chauffeur in, zoals afgesproken. Daarna liep een grote order te laat. De sponsor zegt tegen jou en je projectleider: “Dat had hij moeten zien aankomen.” Je projectleider vraagt jou te reageren.',
        ask: 'Wat zeg je tegen de sponsor?',
        model: 'Ik snap dat die order pijn doet. Mag ik eerst de afspraak erbij pakken? De lijn was niet overschreden, er was geen signaal en de planner deed wat was afgesproken. Zullen we nagaan wat hij toen over die order wist? Had hij het kunnen weten, dan leren we daarvan. Zo niet, dan kijken we of de lijn anders moet.',
        rubric: ['Erkent de tegenvaller', 'Scheidt wat toen bekend was van de afloop', 'Stelt voor de afspraak te bekijken in plaats van een schuldige te zoeken'],
        pushback: {
          lines: ['Het resultaat telt, daar worden wij op afgerekend.', 'Dus die lijn was fout en niemand heeft iets verkeerd gedaan?'],
          model: 'Het resultaat telt zeker, daarom willen we weten wat we volgende keer anders doen. Of de lijn fout lag, weet ik nog niet. Eén late order kan ook bij een goede lijn gebeuren. Laten we kijken wat toen bekend was en daarna beslissen of de grens eerder moet.',
          rubric: ['Neemt de druk op het resultaat serieus', 'Trekt geen conclusie uit één afloop', 'Noemt een concrete volgende stap'],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom je een besluit niet op de afloop beoordeelt.',
      terms: [
        { term: 'Uitkomstvertekening', def: 'Een keuze beter of slechter vinden door hoe het afliep (outcome bias).' },
        { term: 'Terugblik', def: 'Na afloop nagaan wat bekend en afgesproken was, en wat je de volgende keer anders doet.' },
      ],
    },
  ],
};
