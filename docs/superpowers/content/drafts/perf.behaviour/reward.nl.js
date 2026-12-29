// perf.behaviour (Nederlands, concept): onderwerp H2 Belonen en waarderen, vier niveaus: een boete is een prijs, een bonusregeling lezen, een beloning, compliment of niets, meepraten over beloning.
// De lezer is consultant bij een klant; loon beslissen de klant en HR. Alle voorbeelden zijn verzonnen; studies staan met hun grenzen in de les.
export default {
  lessons: [
    {
      id: 'perf.behaviour.fine',
      gist: 'Een boete of bonus kan ook veranderen hoe mensen de afspraak zien; kijk eerst wat er nu gebeurt voor je er geld aan hangt.',
      title: 'Een boete is een prijs',
      pre: [
        {
          q: 'Een sportschool wil vijf euro vragen aan wie een les te laat afzegt. Wat kun je vooraf het beste zeggen?',
          options: [
            'Het kan minder worden, en erger dan nu wordt het te laat afzeggen niet',
            'Het kan minder worden, maar ook meer, als het te koop gaat lijken',
            'Het wordt vast meer, want boetes werken meestal averechts',
            'Het wordt vast minder, want niemand betaalt graag voor niets',
          ],
          answer: 'Het kan minder worden, maar ook meer, als het te koop gaat lijken',
          why: 'Een bedrag kan het gedrag verminderen, maar ook tot iets maken wat je mag kopen. Welke van de twee het wordt, weet je niet vooraf.',
        },
      ],
      parts: [
        {
          id: 'daycare',
          title: 'De crèche',
          teach: [
            'In Haifa haalden ouders hun kind soms te laat van de crèche. Dan moest een leidster blijven. Onderzoekers lieten zes van tien crèches een boete invoeren: een klein bedrag bij tien minuten te laat of meer.\n\nToen kwamen er juist meer ouders te laat, op den duur bijna twee keer zoveel. De boete werd weer afgeschaft, maar in de vier weken daarna bleef het zo.',
            'Dit is één studie in één stad. Latere onderzoekers legden de situatie voor in een vragenlijst. Daar zeiden mensen juist dat ze door een boete minder vaak te laat zouden komen. Een vragenlijst is geen proef in het echt, maar maak van de crèche geen wet.',
          ],
          why: [
            'Je verwacht dat een straf het gedrag vermindert. Dat het hier andersom liep, laat zien dat een boete meer doet dan iets duurder maken.',
            'Zo kun je het verhaal aan een klant vertellen zonder meer te beloven dan erin zit.',
          ],
          simpler: [
            'Denk aan een vriend die je vaak laat wachten. Zolang het een gunst is, voelt hij zich bezwaard. Spreek je een euro per keer af, dan kan hij gaan denken dat wachten gewoon te koop is.',
            null,
          ],
          ask: ['r0'],
        },
        {
          id: 'price',
          title: 'Wat een boete vertelt',
          model: { id: 'perf.behaviour.fine.price', after: 1 },
          teach: [
            'De onderzoekers geven twee mogelijke verklaringen en kiezen er niet tussen. De eerste: een boete vertelt wat voor afspraak dit is. Te laat komen was vervelend tegenover een leidster. Met de boete leek het een extra dienst met een prijs: je betaalt en het mag.\n\nDe tweede: ouders leerden dat een boete het ergste was dat kon gebeuren. Geen van beide is bewezen.',
            'Vraag daarom bij een boete of bonus: wat zegt dit over wat wij van elkaar verwachten?',
          ],
          why: [
            'Wie betaalt, voelt zich misschien niet meer bezwaard. Dan remt dat gevoel ook niemand meer.',
            'Die vraag zie je niet op de regeling zelf staan, en toch bepaalt ze wat mensen doen.',
          ],
          simpler: ['Denk aan parkeren. Een bord met “hier niet” voelt als een verbod. Een automaat die een uur verkoopt, voelt als een aanbod. Hetzelfde plekje, een andere boodschap.', null],
          ask: ['r1'],
        },
        {
          id: 'bonus',
          title: 'Wat een bonus wel doet',
          teach: [
            'Een bonus kan zorgen voor meer van het werk waarvoor hij betaalt. Een Amerikaans bedrijf dat autoruiten vervangt, ging van uurloon naar betaling per ruit. De productie per monteur steeg met 44 procent. Ongeveer de helft daarvan kwam doordat er bekwamere mensen kwamen en bleven.',
            'Dat was werk dat goed te tellen is, en wie een ruit fout plaatste, moest hem in eigen tijd overdoen. Waar kwaliteit of samenwerking moeilijk te zien is, is zo’n uitkomst niet vanzelfsprekend.\n\nWat er gebeurt met wat niet geteld wordt, staat in Gedrag en prikkels (Wat je meet, krijgt aandacht).',
          ],
          why: ['Het laat de andere kant van de crèche zien: geld kan echt meer werk opleveren.', 'Anders neem je een uitkomst van het ene soort werk mee naar een soort werk waar ze niet past.'],
          simpler: ['Denk aan appels plukken per kist. Meer kisten, meer geld, dus mensen plukken sneller. Voor het verzorgen van een zieke boom zegt dat weinig.', null],
          ask: ['r2'],
        },
        {
          id: 'timesheets',
          title: 'Een voorbeeld: urenbriefjes',
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Bij een ingenieursbureau komen urenbriefjes te laat binnen. De manager wil vijf euro boete per te laat briefje.\n\nJij vraagt eerst wat er nu gebeurt. De planner belt na, en mensen voelen zich een beetje bezwaard. Met een boete kan dat gevoel verdwijnen: wie betaalt, heeft zijn uitstel gekocht.\n\nDan vraag je waarom het briefje laat komt. Invullen blijkt twintig minuten te kosten. Dat los je eerst op.\n\nOf de werkgever geld mag innen, is een vraag voor HR, de personeelsafdeling. Daar ga jij niet over.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Zet er een boete op, dan is het zo opgelost.”',
      recall: [
        {
          q: 'Een collega zegt: “Boetes werken averechts. Bij een crèche kwamen na een boete juist meer ouders te laat.” Wat zeg je?',
          options: [
            '“Nee, bij volwassenen op het werk is juist het omgekeerde bewezen.”',
            '“Klopt, dus bij onze klant moeten we de boete zeker niet invoeren.”',
            '“Nee, die studie is weerlegd, een boete werkt gewoon zoals je denkt.”',
            '“Dat was één studie in één stad; het kan gebeuren, het hoeft niet.”',
          ],
          answer: '“Dat was één studie in één stad; het kan gebeuren, het hoeft niet.”',
          why: 'De studie is echt, maar smal. In een latere vragenlijst over die situatie zeiden mensen juist dat een boete hen vaker op tijd zou brengen. Dat weerlegt de studie niet en bewijst ook het omgekeerde niet.',
        },
        {
          q: 'Voor een onderzoek ging een crèche een kleine boete vragen aan ouders die hun kind te laat ophaalden. Daarna kwamen juist meer ouders te laat. Wat was volgens de onderzoekers een mogelijke reden?',
          options: [
            'Te laat komen leek nu iets wat je gewoon kon kopen',
            'De ouders waren boos en wilden de crèche dwarszitten',
            'Het bedrag was zo hoog dat ouders geen keuze meer zagen',
            'De leidsters letten daarna minder goed op de klok',
          ],
          answer: 'Te laat komen leek nu iets wat je gewoon kon kopen',
          why: 'De boete maakte van vervelend gedrag een dienst met een prijs. Dit is een van hun twee verklaringen; geen van beide is apart bewezen.',
        },
        {
          q: 'Een klant wil zijn monteurs per geplaatste autoruit gaan betalen in plaats van per uur. Wat mag hij daarvan verwachten, volgens onderzoek bij een ruitenbedrijf?',
          options: [
            'Op den duur levert het niets op, want mensen wennen eraan',
            'De kwaliteit gaat omhoog omdat mensen meer verdienen',
            'Er kan meer werk uitkomen als het goed te tellen is',
            'Het werkt vooral in teams die al goed samenwerken',
          ],
          answer: 'Er kan meer werk uitkomen als het goed te tellen is',
          why: 'Bij een Amerikaans ruitenbedrijf steeg de productie met 44 procent, deels doordat er andere mensen kwamen. Ruiten zijn goed te tellen, en een fout deed de monteur in eigen tijd over. Dat meer verdienen de kwaliteit verhoogt, volgt daar niet uit.',
        },
        {
          kind: 'all',
          q: 'Een manager wil een boete op te late urenbriefjes. Wat wil je eerst weten? Kies alle juiste antwoorden.',
          options: [
            'Wat er nu gebeurt als een briefje te laat is',
            'Waarom de briefjes te laat worden ingeleverd',
            'Welk bedrag andere bureaus in de stad vragen',
            'Of HR zegt dat de werkgever geld mag innen',
            'Hoe je de boete zo streng mogelijk kunt maken',
          ],
          answers: ['Wat er nu gebeurt als een briefje te laat is', 'Waarom de briefjes te laat worden ingeleverd', 'Of HR zegt dat de werkgever geld mag innen'],
          why: 'Eerst wat er nu werkt, dan de oorzaak, en de vraag of het mag. Een bedrag van elders of meer strengheid helpt niet om te begrijpen waarom het laat komt.',
        },
      ],
      practice: [
        {
          kind: 'match',
          q: 'Koppel elke maatregel aan de vraag die je er als eerste bij stelt.',
          pairs: [
            ['Boete voor een te laat urenbriefje', 'Wat gebeurt er nu al als het te laat is?'],
            ['Bedrag per geplaatste autoruit', 'Is dit werk goed te tellen?'],
            ['Een boete die later weer weg kan', 'Gaat het gedrag daarna weer terug?'],
          ],
          why: 'Bij een boete op urenbriefjes kan het schuldgevoel dat nu nog werkt verdwijnen. Betalen per stuk vraagt goed te tellen werk. En bij een crèche bleven ouders te laat komen nadat de boete weer was afgeschaft.',
        },
        {
          kind: 'best',
          q: 'De manager wil morgen een boete op te late urenbriefjes aankondigen. Wat is het beste antwoord?',
          options: [
            '“Voer de boete een maand in, dan zien we of het helpt.”',
            '“Wacht even: eerst vragen waarom ze laat zijn, dan pas kiezen.”',
            '“Vraag eerst wat de ploeg een eerlijk bedrag vindt, en voer hem dan in.”',
            '“Niet doen, want de crèche liet zien dat boetes averechts werken.”',
          ],
          answer: '“Wacht even: eerst vragen waarom ze laat zijn, dan pas kiezen.”',
          close: '“Voer de boete een maand in, dan zien we of het helpt.”',
          why: 'Een maand proberen klinkt voorzichtig, maar bij een crèche bleven ouders te laat komen, ook nadat de boete weg was. Eerst naar de oorzaak vragen kost weinig.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderhoudsbedrijf zegt de teamleider: “Wie zijn werkbon te laat invult, doet tien euro in de pot. Dan is het zo geregeld.”',
        ask: 'Wat zeg je?',
        model: 'Ik snap dat je ervan af wilt. Weet je waarom de bonnen laat komen? Een boete kan juist zeggen dat te laat mag, als je maar betaalt. Zullen we eerst twee monteurs vragen wat het lastig maakt? En of je geld mag innen, vraag dat even aan HR.',
        rubric: ['Vraagt naar de oorzaak voordat er een boete komt', 'Legt uit dat een boete te laat komen te koop kan maken', 'Verwijst voor het innen van geld naar HR'],
        pushback: {
          lines: ['Het is maar tien euro, daar doet niemand moeilijk over.', 'Die crèche zat in een ander land, en dat was heel ander werk.'],
          model: 'Juist een klein bedrag kan klinken als een prijs. En je hebt gelijk: het was één studie ergens anders, dus hier hoeft het niet zo te gaan. Daarom wil ik eerst weten waarom de bonnen laat zijn. Dat kost een kwartier.',
          rubric: ['Geeft toe dat de studie smal is', 'Houdt vast aan eerst de oorzaak uitzoeken', 'Maakt de stap klein en concreet'],
        },
      },
      sayIt: 'Vertel in 60 seconden het verhaal van de crèche en wat je er wel en niet uit mag halen.',
      terms: [
        { term: 'Boete', def: 'Geld dat iemand betaalt omdat hij een afspraak of regel niet haalt.' },
        { term: 'Bonus', def: 'Extra geld dat iemand krijgt als een afgesproken uitkomst wordt gehaald.' },
      ],
    },
    {
      id: 'perf.behaviour.bonusread',
      gist: 'Lees een bonusregeling met vijf vragen en voorspel hardop wat mensen in de laatste week van de periode doen.',
      title: 'Een bonusregeling lezen',
      pre: [
        {
          q: 'Een ploeg krijgt een bonus bij 95 procent op tijd. In de laatste week staat ze op 94,8. Wat verwacht je?',
          options: [
            'Ze vragen de manager om de grens iets te verlagen',
            'Ze werken net zo als in de andere weken van de maand',
            'Ze geven het op omdat de grens toch niet haalbaar is',
            'Ze pakken nu eerst de orders die het snelst af zijn',
          ],
          answer: 'Ze pakken nu eerst de orders die het snelst af zijn',
          why: 'Vlak onder de grens kan elke extra order het verschil maken. Dan loont het om te kiezen wat snel telt.',
        },
      ],
      parts: [
        {
          id: 'five',
          title: 'Vijf vragen',
          model: { id: 'perf.behaviour.bonusread.five', after: 1 },
          teach: [
            'Een bonusregeling is de afspraak wie extra geld krijgt, en waarvoor. Lees hem met vijf vragen:\n1. Waarvoor betaalt de regeling?\n2. Vanaf welke grens?\n3. Over welke periode?\n4. Kunnen deze mensen er iets aan doen?\n5. Wat staat er niet in?',
            'Deze vijf vragen zijn een werkwijze uit de praktijk, geen uitkomst van onderzoek.\n\nHangt een klant geld aan OKR’s, een manier van doelen stellen, dan staat dat in Doelen en targets (OKR’s aan beloning koppelen).',
          ],
          why: [
            'Met vaste vragen mis je niets, ook als de regeling ingewikkeld klinkt of als vanzelfsprekend wordt gebracht.',
            'Zo weet je wat de vragen waard zijn en waar een bijzonder geval al is uitgewerkt.',
          ],
          simpler: ['Denk aan een huurcontract. Je leest wat je krijgt, wat het kost, voor hoe lang, wat jij moet doen en wat er ontbreekt. Pas daarna teken je.', null],
          ask: ['r0'],
        },
        {
          id: 'threshold',
          title: 'Vanaf welke grens?',
          model: { id: 'perf.behaviour.bonusread.threshold', after: 1 },
          teach: [
            'De uitbetaalgrens is het punt waarboven geld komt. Vaak is het alles of niets, bijvoorbeeld bij 95 procent. Dan telt voor een ploeg die er net onder staat elke extra order. Voor een ploeg die er al ruim boven zit niet.',
            'Staat een ploeg ver onder de grens, dan kan ze het opgeven. Dit volgt uit de regel zelf. Wat mensen echt doen, moet je op de vloer nakijken.',
          ],
          why: [
            'Het geld zit niet gelijk verdeeld over de scores. Daarom verandert gedrag vooral rond de grens.',
            'Een voorspelling uit een regeling is een vermoeden. Kijken op de vloer maakt er kennis van.',
          ],
          simpler: ['Denk aan een stempelkaart voor koffie. Bij negen stempels ren je langs voor de tiende. Bij één stempel denk je er niet aan.', null],
          ask: ['r1'],
        },
        {
          id: 'influence',
          title: 'Kunnen zij er iets aan doen?',
          teach: [
            'Een monteur kan zijn eigen werk beïnvloeden, maar niet de levertijd van een leverancier. Geld voor iets buiten hun bereik kan voelen als een loterij.',
            'Vraag het de mensen zelf: “Wat bepaalt dit cijfer in een gewone week?” Zijn het vooral dingen van buiten, zeg dat dan tegen wie over de regeling beslist: de manager en HR, de personeelsafdeling.',
          ],
          why: ['Een beloning stuurt alleen gedrag als gedrag het resultaat kan veranderen.', 'Jij kent het werk en zij het besluit. Zo komt wat je weet bij de goede persoon.'],
          simpler: ['Denk aan een bonus voor mooi weer op het schoolreisje. De juf kan er niets aan doen, dus niemand gaat er beter van opletten.', null],
          ask: ['r2'],
        },
        {
          id: 'lastweek',
          title: 'De laatste week voorspellen',
          teach: [
            'Kijk vooruit naar de laatste week van de periode. Stel: de grens is 95 procent en de ploeg staat op 93. Dan kunnen ze de makkelijke orders eerst doen, of lastig werk naar de volgende periode schuiven.',
            'Zeg je voorspelling als een vraag: “Wat gaan ze doen als ze net onder de grens staan?”\n\nAls een cijfer bespeeld wordt, lees dan Gedrag en prikkels (Als het cijfer het doel wordt).',
          ],
          why: [
            'In de laatste week is het verschil tussen wel en geen geld het scherpst. Daar zie je wat de regeling uitlokt.',
            'Een vraag nodigt de manager uit mee te denken. Een stelling roept sneller verweer op.',
          ],
          simpler: ['Denk aan de laatste avond voor een tentamen. Dan leer je vooral wat punten oplevert, niet wat het meest nuttig is.', null],
          ask: ['r3'],
        },
        {
          id: 'page',
          title: 'Een regeling van één pagina',
          teach: [
            'Zet per vraag één antwoord op één pagina, met je voorspelling eronder. Laat je projectleider meelezen en geef de pagina aan de manager, voor HR. Over loon beslis jij niet. Jij laat zien wat de regeling waarschijnlijk doet.',
          ],
          why: ['Op één pagina zien zij in een minuut wat jij ziet, en kunnen ze erop reageren.'],
          simpler: ['Denk aan een bijsluiter. Niet jij schrijft het recept, maar je kunt wel op een rij zetten wat er kan gebeuren.'],
          pictures: [
            {
              id: 'perf.behaviour.bonusread.scheme',
              alt: 'Tabel met de vijf vragen en de antwoorden voor de verzonnen regeling van een magazijnploeg.',
            },
          ],
          example: {
            kind: 'worked',
            text: 'Verzonnen voorbeeld. Een magazijnploeg krijgt 100 euro per persoon als in een kwartaal 96 procent van de orders op tijd vertrekt.\n\nVraag en antwoord:\n• Waarvoor? Orders die op tijd vertrekken.\n• Grens? 96 procent, alles of niets.\n• Periode? Een kwartaal.\n• Invloed? Deels: op late aanvoer hebben ze geen invloed.\n• Niet in de regeling? Fouten in de order.\n\nVoorspelling: in de laatste week gaan kleine orders voor.',
          },
          ask: ['r4', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Het is een simpele regeling: haal je het, dan krijg je geld.”',
      recall: [
        {
          kind: 'all',
          q: 'Een manager laat je zijn bonusregeling voor monteurs zien. Je wilt uit de regeling zelf aflezen welk gedrag ze kan uitlokken. Welke vragen helpen daarbij? Kies alle juiste antwoorden.',
          options: [
            'Waarvoor betaalt de regeling?',
            'Over welke periode wordt gemeten?',
            'Hoeveel loon heeft de monteur nu?',
            'Wat staat er niet in de regeling?',
            'Wie heeft de regeling ooit bedacht?',
          ],
          answers: ['Waarvoor betaalt de regeling?', 'Over welke periode wordt gemeten?', 'Wat staat er niet in de regeling?'],
          why: 'Kijk waarvoor hij betaalt, vanaf welke grens, over welke periode, of mensen er iets aan kunnen doen en wat er niet in staat. Het huidige loon en de bedenker zeggen niets over welk gedrag de regeling beloont.',
        },
        {
          q: 'Een ploeg krijgt het hele bedrag bij 95 procent en niets eronder. Halverwege staat ze op 78. Wat ligt voor de hand?',
          options: [
            'Hoe lager de stand, hoe harder de regeling werkt',
            'De ploeg werkt extra hard, juist omdat de grens ver weg is',
            'De bonus doet weinig meer, want 95 lijkt buiten bereik',
            'De ploeg vraagt dan vanzelf de planner om hulp erbij',
          ],
          answer: 'De bonus doet weinig meer, want 95 lijkt buiten bereik',
          why: 'Als de grens niet meer haalbaar lijkt, levert extra moeite geen geld op. Dan kan de ploeg het opgeven.',
        },
        {
          q: 'Monteurs krijgen een bonus voor elke afspraak die doorgaat, maar vaak is de klant niet thuis. Wat zeg je tegen de manager?',
          options: [
            '“Dit geld hangt vooral aan iets wat zij niet in de hand hebben.”',
            '“Prima, dan voelen ze zich ook voor de klant verantwoordelijk.”',
            '“Maak de bonus wat hoger, dan vinden ze zelf wel een oplossing.”',
            '“Meet het per dag, dan wordt hun invloed vanzelf een stuk groter.”',
          ],
          answer: '“Dit geld hangt vooral aan iets wat zij niet in de hand hebben.”',
          why: 'Als het resultaat van buiten komt, stuurt de bonus geen gedrag. Een hoger bedrag of vaker meten verandert daar niets aan.',
        },
        {
          q: 'Een ploeg krijgt een bonus als dit kwartaal genoeg orders op tijd de deur uit zijn. Het is de laatste week en ze zitten net onder die grens. Je wilt weten wat de bonus met hun werk doet. Wat vraag je?',
          options: [
            '“Hoeveel orders moeten deze week nog op tijd de deur uit?”',
            '“Wie kan er deze week bijspringen, zodat de ploeg de grens toch nog haalt?”',
            '“Hoe stond de ploeg er vorig kwartaal in dezelfde week voor?”',
            '“Welke orders halen ze nu naar voren, en wat blijft dan liggen?”',
          ],
          answer: '“Welke orders halen ze nu naar voren, en wat blijft dan liggen?”',
          why: 'Vragen wat voorgaat en wat blijft liggen, laat zien welk gedrag de regeling uitlokt. De andere vragen gaan over de stand en over het halen van de grens.',
        },
        {
          kind: 'match',
          q: 'Een magazijnploeg krijgt een bonus voor orders die op tijd vertrekken. Koppel elk gegeven aan de vraag over de regeling die het beantwoordt.',
          pairs: [
            ['Geld pas vanaf 96 procent op tijd', 'Vanaf welke grens?'],
            ['Het resultaat wordt over drie maanden gemeten', 'Over welke periode?'],
            ['Fouten in de order tellen niet mee', 'Wat staat er niet in?'],
            ['De onderdelen komen van een leverancier die soms laat is', 'Kunnen de mensen er zelf iets aan doen?'],
          ],
          why: 'Grens, periode, wat ontbreekt en invloed. Met de vraag waarvoor betaald wordt erbij zie je wat de regeling waarschijnlijk met gedrag doet.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Je hebt als consultant voor een manager een bonusregeling op één pagina bekeken. Nu vraagt hij: “Moet de regeling door of niet?” Wat is het beste antwoord?',
          options: [
            '“Ik zou het doen, en na een kwartaal kijken of het heeft gewerkt.”',
            '“Dat beslis jij met HR. Dit is wat ik verwacht dat mensen doen.”',
            '“Niet doen, want een bonus leidt tot spel met de cijfers.”',
            '“Daar kan ik niets over zeggen, beloning is niet mijn vakgebied.”',
          ],
          answer: '“Dat beslis jij met HR. Dit is wat ik verwacht dat mensen doen.”',
          close: '“Ik zou het doen, en na een kwartaal kijken of het heeft gewerkt.”',
          why: 'Na een kwartaal kijken is verstandig, maar “ik zou het doen” neemt het besluit over. Niets zeggen houdt achter wat jij ziet. Geef je verwachting en laat het besluit waar het hoort.',
        },
        {
          q: 'De manager vraagt of de bonus beter in december kan worden uitbetaald, voor de belasting. Wat doe je?',
          options: [
            'Online opzoeken welke maand fiscaal beter is en die aanraden',
            'Uitleggen hoe de belasting op bonussen meestal werkt',
            'Zeggen dat HR dat weet en de vraag daar neerleggen',
            'De vraag bewaren tot de regeling helemaal klaar is',
          ],
          answer: 'Zeggen dat HR dat weet en de vraag daar neerleggen',
          why: 'Belasting op loon is niet jouw vak, ook niet via een omweg. Wie het antwoord kent, hoort de vraag nu te krijgen.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een onderdelenfabrikant zegt de productiemanager: “Elke operator krijgt 200 euro als de uitval in een maand onder 2 procent blijft. Wat vind je?”',
        ask: 'Wat zeg je?',
        model: 'Mag ik eerst iets navragen? Hoeveel van de uitval komt door het materiaal, en wat kunnen operators daar zelf aan doen? Wat gebeurt er de laatste week als ze op 2,1 staan? Ik verwacht dat twijfelstukken dan pas in de volgende maand worden afgekeurd. Het besluit is aan jou en HR.',
        rubric: ['Vraagt of de operators de uitval kunnen beïnvloeden', 'Voorspelt wat er vlak bij de grens gebeurt', 'Laat het besluit bij de manager en HR'],
        pushback: {
          lines: ['Het is een simpele regeling, je maakt het ingewikkeld.', 'Andere fabrieken doen dit ook, daar werkt het prima.'],
          model: 'Simpel is goed, en dit kost een kwartier. Dat het ergens anders werkt, zegt niet wat het hier doet. Als we nakijken hoeveel uitval van het materiaal komt, weet je of je operators betaalt voor iets wat ze kunnen sturen.',
          rubric: ['Zegt dat het weinig tijd kost', 'Legt uit waarom een ander bedrijf geen bewijs is', 'Stelt een concrete controle voor'],
        },
      },
      sayIt: 'Leg in 60 seconden uit met welke vijf vragen je een bonusregeling leest en wat je daarna voorspelt.',
      terms: [
        { term: 'Bonusregeling', def: 'De afspraak wie extra geld krijgt, waarvoor en wanneer.' },
        { term: 'Uitbetaalgrens', def: 'Het punt vanaf waar er geld wordt uitbetaald.' },
        { term: 'Periode', def: 'De tijd waarover het resultaat wordt gemeten.' },
      ],
    },
    {
      id: 'perf.behaviour.recognise',
      gist: 'Kies tussen geld, een compliment, iets oplossen of niets door te kijken naar het werk en naar wat mensen vragen.',
      title: 'Een beloning, een compliment of niets',
      pre: [
        {
          q: 'Een monteur heeft een lastige storing opgelost. De chef wil hem 25 euro geven. Wat wil je eerst weten?',
          options: [
            'Wat voor werk het is en waar de monteur zelf om vraagt',
            'Of de monteur zulke storingen al eerder heeft opgelost',
            'Of de chef dat bedrag uit zijn eigen budget kan halen',
            'Of de andere monteurs dan ook 25 euro moeten krijgen',
          ],
          answer: 'Wat voor werk het is en waar de monteur zelf om vraagt',
          why: 'Het soort werk en de wens van de persoon bepalen wat past. De andere vragen gaan over het geld of de storing, niet over wat een beloning hier doet.',
        },
      ],
      parts: [
        {
          id: 'work',
          title: 'Wat voor werk is het?',
          model: { id: 'perf.behaviour.recognise.work', after: 1 },
          teach: [
            'Kijk eerst naar het werk. Is het goed te tellen, zoals ingetypte orders? Of zit de waarde in hoe goed het is, zoals een storing echt verhelpen?',
            'Een overzicht van 183 studies uit school, werk en sport vond een patroon. Een beloning voorspelt vooral hoeveel iemand doet. Plezier in het werk voorspelt vooral hoe goed hij het doet. De twee hoeven elkaar niet te bijten.',
          ],
          why: [
            'Geld hangt vooral samen met hoeveel. Een bedrag per stuk zegt dus niet dat het werk ook beter wordt.',
            'Het is een patroon over veel studies, geen belofte voor één ploeg. Zo breng je het ook.',
          ],
          simpler: ['Denk aan koken. Borden afwassen kun je per stuk belonen. Een lekkere saus krijg je niet door per lepel te betalen; daar heb je iemand voor nodig die het graag goed doet.', null],
          ask: ['r0'],
        },
        {
          id: 'money',
          title: 'Wat geld doet',
          teach: [
            'Geld dat vooraf is beloofd, kan het plezier in leuk werk verminderen. Daarover zijn onderzoekers het oneens: het ene overzicht van studies vindt dat, een ander zegt dat het meestal meevalt.',
            'Let ook op het stoppen. In een fabriek konden medewerkers één dag lang iets verdienen: een geldbonus, een maaltijdbon of een compliment. Die dag lag de productie hoger. Daarna zakte de productie na het geld zelfs onder het oude niveau, na het compliment niet. Het was één fabriek, over korte tijd.',
          ],
          why: [
            'Als deskundigen het oneens zijn, beloof je een klant niets in een van beide richtingen.',
            'Na een tijdelijke geldbonus kan er minder werk uitkomen dan vóór de bonus.',
          ],
          simpler: [null, 'Denk aan zakgeld voor de afwas. Stop je ermee, dan kan de afwas zomaar blijven staan. Een dankjewel had dat misschien niet gedaan.'],
          ask: ['r1', 'c0'],
        },
        {
          id: 'praise',
          title: 'Wanneer een compliment genoeg is',
          teach: [
            'In een proef voerden ruim 300 mensen, vooral studenten, drie uur gegevens in. Sommige groepen kregen onverwacht bedankkaartjes. Die groepen presteerden daarna beter, ook als iedereen er een kreeg. Kaartjes voor alleen de besten leken iets meer te doen, maar dat verschil was niet zeker. In die groep ging vooral vooruit wie geen kaartje kreeg. Het was een eenmalig klusje; voor een vast team is het niet bewezen.',
            'Hoe je een compliment zegt, staat in Mensen leiden (Feedback die aankomt).\n\nUit de praktijk: steeds dezelfde lof voor iedereen zegt weinig. En een compliment voelt goedkoop als mensen al lang om iets anders vragen.',
          ],
          why: [
            'Onverwachte erkenning kost weinig en kan iets doen, maar de proef lijkt niet op een jarenlange ploeg.',
            'Een compliment zegt pas iets als het over iets bepaalds gaat en niet in de plaats komt van wat iemand nodig heeft.',
          ],
          simpler: ['Denk aan een juf die de hele klas elke dag “goed gedaan” zegt. Na een week hoort niemand het meer.', null],
          ask: ['r2', 'c1'],
        },
        {
          id: 'remove',
          title: 'Wat mensen dwarszit weghalen',
          teach: [
            'Soms is de beste beloning dat de ergernis weggaat: het kapotte gereedschap, de dubbele invoer. Vraag: “Wat kost je het meeste ergernis?” Los je iets op, zeg dan dat het door hun melding komt. Ook dat is erkenning. Dit is advies uit de praktijk.',
            'Zien mensen zelf kleine vooruitgang, dan helpt dat ook. Dat staat in Als je vastzit (Weer in beweging: kleine successen).',
          ],
          why: ['Een opgelost probleem merkt iemand elke werkdag, een bedankje maar even.', 'Zo verbind je erkenning aan iets wat mensen dagelijks ervaren.'],
          simpler: ['Denk aan een huisgenoot die vaak klaagt over een piepende deur. Smeer de scharnieren. Dat zegt meer dan een bos bloemen.', null],
          ask: ['r3'],
        },
        {
          id: 'choose',
          title: 'Kiezen in vier situaties',
          model: { id: 'perf.behaviour.recognise.choose', after: 0 },
          teach: ['Je hebt vier keuzes: geld, een compliment, iets oplossen, of niets. Niets is soms goed: gewoon werk dat goed gaat, vraagt geen extraatje. De manager kiest; jij adviseert.'],
          why: ['Wie alles beloont, maakt van gewoon werk iets wat apart betaald lijkt te moeten worden.'],
          simpler: ['Denk aan een vriend die helpt verhuizen, iets repareert of gewoon op bezoek komt. Je reageert op elk anders, en soms is er niets nodig.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Vier dingen in één week:\nA. Een team voert bonnen in en de achterstand moet weg.\nB. Een monteur zocht twee dagen en vond een lastige storing.\nC. Een ploeg klaagt al maanden over een kapotte gereedschapskar.\nD. Iemand hielp uit zichzelf een nieuwe collega.',
            ask: 'Wat adviseer je bij A, B, C en D?',
            reveal: '• A: goed te tellen, dus geld kan de hoeveelheid verhogen; let op de fouten en op wat er gebeurt als het stopt.\n• B: een concreet compliment over wat hij deed.\n• C: de kar repareren; een compliment voelt hier goedkoop.\n• D: een kort, persoonlijk bedankje; een bedrag kan van helpen iets te koop maken.',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Geef ze een bon, dan voelen ze zich gezien.”',
      recall: [
        {
          q: 'Een klant wil een bonus voor één van twee soorten werk: gegevens intypen of storingen uitzoeken. Waar past een bonus beter?',
          options: [
            'Bij geen van beide, want geld verpest het plezier in werk',
            'Bij de storingen, want geld maakt mensen daar een stuk zorgvuldiger',
            'Bij beide evenveel, want geld werkt op ieder soort werk gelijk',
            'Bij het intypen, want daar is de hoeveelheid goed te tellen',
          ],
          answer: 'Bij het intypen, want daar is de hoeveelheid goed te tellen',
          why: 'Beloning hangt sterker samen met hoeveelheid. Bij uitzoeken telt de kwaliteit. Dat geld elk plezier verpest, is niet aangetoond.',
        },
        {
          kind: 'all',
          q: 'Een manager vraagt wat geld met motivatie doet. Wat kun je eerlijk zeggen? Kies alle juiste antwoorden.',
          options: [
            '“Onderzoekers zijn het oneens of beloning het plezier aantast.”',
            '“Geld maakt de motivatie van mensen kapot, dat is bewezen.”',
            '“In een fabriek zakte de productie na een geldbonus onder het oude niveau.”',
            '“Beloning en plezier in werk hoeven elkaar niet te bijten.”',
            '“Een compliment kost niets en werkt dus beter dan geld.”',
          ],
          answers: [
            '“Onderzoekers zijn het oneens of beloning het plezier aantast.”',
            '“In een fabriek zakte de productie na een geldbonus onder het oude niveau.”',
            '“Beloning en plezier in werk hoeven elkaar niet te bijten.”',
          ],
          why: 'Dat onderzoekers het oneens zijn, dat de productie in een fabriek zakte en dat beloning en plezier elkaar niet hoeven te bijten, staat zo in het onderzoek, met zijn grenzen. Dat geld motivatie kapotmaakt of dat een compliment beter werkt, weet niemand zo zeker.',
        },
        {
          q: 'In een proef voerden mensen drie uur lang gegevens in. Groepen die onverwacht bedankkaartjes kregen, deden het daarna beter. Een manager zegt: “Dus elke maand een kaartje voor mijn beste monteurs.” Wat zeg je?',
          options: [
            '“Goed plan, de proef liet zien dat dit bij een vast team blijft werken.”',
            '“Geef liever iedereen een kaartje, dat werkte in de proef het best.”',
            '“Dat is getest bij één kort klusje. Voor een vast team is het niet bewezen.”',
            '“Dat kan, maar verwacht vooral winst bij de monteurs die zelf een kaartje krijgen.”',
          ],
          answer: '“Dat is getest bij één kort klusje. Voor een vast team is het niet bewezen.”',
          why: 'Het was drie uur werk met een onverwacht kaartje. Of het elke maand in een ploeg werkt, weet je niet. En kregen alleen de besten er een, dan ging vooral vooruit wie geen kaartje had.',
        },
        {
          q: 'Een ploeg vraagt al maanden om een tweede scanner. De manager wil nu taart en een bedankje. Wat zeg je?',
          options: [
            '“Prima, met taart laat je zien dat je de ploeg echt ziet.”',
            '“Regel eerst de scanner, anders voelt de taart als afkopen.”',
            '“Geef de monteurs liever een cadeaubon, dat is persoonlijker.”',
            '“Doe de taart nu, en bekijk die scanner bij de begroting van volgend jaar.”',
          ],
          answer: '“Regel eerst de scanner, anders voelt de taart als afkopen.”',
          why: 'Zolang de ergernis blijft, leest de ploeg het gebaar als een doekje voor het bloeden. De scanner naar volgend jaar schuiven of een bon geven lost niets op.',
        },
        {
          kind: 'match',
          q: 'Je adviseert een manager. Hij kan geld geven, een compliment maken, een ergernis oplossen of niets doen. Wat past bij welke situatie?',
          pairs: [
            ['Dozen inpakken, met een achterstand die weg moet', 'Geld per stuk kan de hoeveelheid verhogen'],
            ['Een collega vond onverwacht een slimme oplossing', 'Een concreet compliment'],
            ['De printer op de werkplaats loopt al weken vast', 'De ergernis oplossen'],
            ['De planning liep vandaag zoals altijd', 'Niets extra’s'],
          ],
          why: 'Telbaar werk, bijzonder werk, een ergernis en gewoon werk vragen elk iets anders.',
        },
      ],
      practice: [
        {
          kind: 'best',
          q: 'Een klant wil een tijdelijke geldbonus om een achterstand weg te werken. Wat is het beste om erbij te zeggen?',
          options: [
            '“Houd er rekening mee dat de productie kan zakken als het geld stopt.”',
            '“Houd de bonus kort, dan merkt de ploeg er nauwelijks iets van als hij stopt.”',
            '“Maak de bonus blijvend, dan hoeft hij ook niet te stoppen.”',
            '“Geef liever niets, want een geldbonus werkt op de vloer niet.”',
          ],
          answer: '“Houd er rekening mee dat de productie kan zakken als het geld stopt.”',
          close: '“Houd de bonus kort, dan merkt de ploeg er nauwelijks iets van als hij stopt.”',
          why: 'Kort houden klinkt veilig, maar in één fabriek zakte de productie al na een geldbonus van één dag, onder het oude niveau. Zeg dat vooraf, dan kiest de manager met open ogen.',
        },
        {
          q: 'Een teamleider zegt: “Ik geef ieder hetzelfde compliment, dan is niemand jaloers.” Wat antwoord je?',
          options: [
            '“Schrap de complimenten, dan valt er niets om jaloers op te zijn.”',
            '“Goed idee, gelijke lof houdt de sfeer in de ploeg lekker rustig.”',
            '“Geef dan de beste een prijs, waar de rest bij staat.”',
            '“Dan zegt het niets over wat goed ging. Noem wat iemand deed.”',
          ],
          answer: '“Dan zegt het niets over wat goed ging. Noem wat iemand deed.”',
          why: 'Steeds dezelfde lof zegt niet wat goed ging. Een prijs voor één persoon of niets meer zeggen lost dat niet op.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een netbeheerder zegt de teamleider: “De monteurs zijn mat. Ik wil een bonus per afgeronde klus, dan komt de energie terug.”',
        ask: 'Wat zeg je?',
        model: 'Voor we over een bonus praten: wat is er de laatste tijd lastig voor ze? Een klus telt hier pas als hij goed is. Geld per klus kan de aantallen omhoog brengen, en de herhaalbezoeken ook. Zullen we twee monteurs vragen wat hen het meest dwarszit? Of er een bonus komt, is aan jou en HR.',
        rubric: ['Vraagt eerst wat de monteurs dwarszit', 'Noemt dat kwaliteit bij dit werk meetelt', 'Laat het besluit over geld bij de teamleider en HR'],
        pushback: {
          lines: ['Praten helpt niet, ze willen gewoon geld zien.', 'Van een compliment koop je geen boodschappen.'],
          model: 'Als zij dat zelf zeggen, is het een gesprek over loon, en dat hoort bij jou en HR, niet bij mij. Een compliment vervangt geen loon, daar heb je gelijk in. Maar een bonus per klus haalt niet weg wat ze in het werk tegenkomt. Laten we eerst horen wat er speelt.',
          rubric: ['Erkent dat loon iets anders is dan een compliment', 'Verwijst het loongesprek naar de juiste persoon', 'Komt terug op wat de monteurs in het werk dwarszit'],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je kiest tussen geld, een compliment, iets oplossen en niets.',
      terms: [
        { term: 'Erkenning', def: 'Laten merken dat je ziet wat iemand deed.' },
        { term: 'Geldbonus', def: 'Een beloning in geld bovenop het loon.' },
        { term: 'Overzicht van studies', def: 'Onderzoek dat de uitkomsten van veel eerdere studies bij elkaar neemt.' },
      ],
    },
    {
      id: 'perf.behaviour.payround',
      gist: 'Wil een klant geld aan jouw cijfer hangen, vertel dan hoe sterk het cijfer is en laat het besluit bij de werkgever en HR.',
      title: 'Meepraten over beloning',
      pre: [
        {
          q: 'Een klant wil een bonus koppelen aan het cijfer dat jij hebt ingevoerd. Wat is jouw eigen bijdrage?',
          options: [
            'Een bedrag voorstellen dat eerlijk is voor de monteurs',
            'Zeggen hoe sterk het cijfer is en wat jij verwacht',
            'Nagaan of de regeling volgens de wet is toegestaan',
            'De regeling uitschrijven en aan de ploeg uitleggen',
          ],
          answer: 'Zeggen hoe sterk het cijfer is en wat jij verwacht',
          why: 'Jij weet hoe het cijfer tot stand komt. Bedrag, wet en invoering horen bij de werkgever en HR.',
        },
      ],
      parts: [
        {
          id: 'notyours',
          title: 'Wat niet van jou is',
          teach: [
            'Over loon gaan de werkgever en HR. De cao en de ondernemingsraad kunnen daar grenzen aan stellen. Een cao is een afspraak met vakbonden over loon en voorwaarden. De ondernemingsraad is de gekozen vertegenwoordiging van het personeel.\n\nWat een eerlijk loon is, zeg jij niet.',
            'Dit is geen juridisch advies. Vraag HR of de ondernemingsraad iets te zeggen heeft, voordat iemand het aankondigt. Twijfel je of dit bij jouw opdracht hoort, vraag het je projectleider.',
          ],
          why: ['Wie buiten zijn rol een bedrag noemt, wekt verwachtingen die anderen moeten waarmaken.', 'Een aankondiging die later terug moet, kost vertrouwen dat moeilijk terugkomt.'],
          simpler: ['Denk aan een monteur die bij je thuis de ketel nakijkt. Hij zegt wat de ketel aankan. Wat jij aan stroom mag betalen, bepaalt hij niet.', null],
          ask: ['r0', 'c1'],
        },
        {
          id: 'yours',
          title: 'Wat jij wél weet',
          model: { id: 'perf.behaviour.payround.yours', after: 0 },
          teach: [
            'Jij weet hoe het cijfer tot stand komt. Vertel drie dingen:\n• Hoe sterk het cijfer is: wie het invult, wat er ontbreekt en wie het kan beïnvloeden.\n• Wat je verwacht dat mensen gaan doen.\n• Wat je niet weet.\n\nZeg het als verwachting, niet als zekerheid.',
          ],
          why: ['Niemand anders aan tafel kent de zwakke plekken van het cijfer zo goed. Met dat overzicht kunnen zij kiezen.'],
          simpler: ['Denk aan iemand die een tweedehands auto met je bekijkt. Hij zegt wat hij ziet, wat hij verwacht en wat hij niet kan zien. Kopen doe jij.'],
          ask: ['r1'],
        },
        {
          id: 'existing',
          title: 'Een bonus die er al is',
          model: { id: 'perf.behaviour.payround.existing', after: 1 },
          teach: [
            'Een bestaande bonus haal je niet zomaar weg. Mensen rekenen erop. In een fabriek zakte de productie na een geldbonus van één dag onder het oude niveau. Over een bonus die al jaren loopt, zegt die studie niets.',
            'Stel stappen voor, bijvoorbeeld: eerst het cijfer op orde, dan een klein deel verschuiven, en op een vaste datum samen terugkijken. Of en hoe de regeling mag veranderen, is aan de werkgever en HR. Ook bij wijzigen of stoppen kan de ondernemingsraad iets te zeggen hebben.',
          ],
          why: [
            'Plotseling schrappen voelt als loon afpakken, en de reactie daarop kun je niet voorzien.',
            'Met stappen kan men bijsturen, en blijft jouw advies iets wat de ander nog kan wegen.',
          ],
          simpler: ['Denk aan het weghalen van een vaste vrijdagmiddagtraktatie. Ook al was hij ooit een extraatje, na een jaar voelt hij als van jou.', null],
          ask: ['r2', 'r3'],
        },
        {
          id: 'trial',
          title: 'Proef in plaats van een regeling',
          teach: [
            'Stel eerst een goedkope proef voor: een paar maanden het cijfer op het bord, zonder geld. Kijk of het klopt en wat mensen ermee doen. Spreek vooraf een einddatum af.\n\nHoe je dat opzet, staat in Gedrag en prikkels (Een cijfer invoeren dat niet ontspoort).',
            'Een proef zonder geld laat niet zien wat mensen met geld gaan doen. Zeg dat erbij. Zodra er geld aan hangt, is het een regeling en loopt het via HR.',
          ],
          why: ['Een fout in het cijfer vind je goedkoper voordat er geld aan vastzit.', 'Zo verkoop je de proef niet als bewijs van iets wat ze niet kan laten zien.'],
          simpler: ['Denk aan een nieuw recept eerst zelf koken voor je er gasten voor uitnodigt. Je weet dan of het lukt, nog niet of zij het lekker vinden.', null],
          ask: ['r4'],
        },
        {
          id: 'halfpage',
          title: 'Een half A4 advies',
          teach: [
            'Vraag wat de klant met de bonus wil bereiken. Kijk dan of het cijfer dat doel laat zien. Schrijf een half A4: de vraag, hoe sterk het cijfer is, wat je verwacht, een proef en wat je niet weet. Laat je projectleider meelezen en geef het aan je contactpersoon bij de klant, voor HR en de directie. Daar valt het besluit.',
          ],
          why: ['Een half A4 wordt gelezen. Het laat zien wat vaststaat, wat je vermoedt en wie verder moet kijken.'],
          simpler: ['Denk aan een briefje voor de huisarts: wat je wilt, wat je merkt, wat je niet weet. De arts beslist, jij zorgt dat hij genoeg heeft.'],
          example: {
            kind: 'faded',
            text: 'Verzonnen voorbeeld. Een operationeel directeur wil een teambonus op “first time right”, het deel van de klussen dat zonder herstelwerk klaar is. Monteurs vullen het zelf in. Herstelwerk na oplevering telt niet mee. Sommige ploegen krijgen veel lastiger klussen dan andere.',
            ask: 'Wat zet je op je half A4?',
            reveal: '• De vraag: minder herstelwerk.\n• Het cijfer nu: zelf ingevuld, herstel na oplevering ontbreekt, ploegen zijn niet te vergelijken.\n• Verwachting: meer klussen als goed afgevinkt, lastige klussen worden gemeden.\n• Proef: drie maanden zonder geld, met herstel na oplevering erbij.\n• Niet bekend: wat geld met het gedrag doet; HR gaat na of de ondernemingsraad iets te zeggen heeft.',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat je hoort bij de klant: “Jij hebt dat cijfer bedacht, dus zet de bonus er maar even aan vast.”',
      recall: [
        {
          q: 'De directeur zegt: “Jij kent de cijfers, dus zeg jij maar hoe hoog de bonus wordt.” Wat antwoord je?',
          options: [
            '“Het bedrag is aan jou en HR. Ik zeg wel hoe sterk het cijfer is.”',
            '“Goed, ik denk aan een paar honderd euro per kwartaal, als dat past.”',
            '“Daar ga ik niet over, dus over die bonus wil ik het niet hebben.”',
            '“Ik vraag de ondernemingsraad wat mag en kom dan met een bedrag.”',
          ],
          answer: '“Het bedrag is aan jou en HR. Ik zeg wel hoe sterk het cijfer is.”',
          why: 'Hij hoort dat je helpt en waar je grens ligt. Noem je een bedrag, dan houdt hij je eraan. Weiger je het gesprek, dan beslist hij zonder wat jij weet. Regel je het zelf, dan zit je in de rol van HR.',
        },
        {
          q: 'Een directeur wil een bonus op “first time right”, het deel van de klussen dat zonder herstelwerk klaar is. De monteurs vullen dat zelf in, en herstelwerk na oplevering telt niet mee. Hij vraagt: “Kan daar een bonus aan?” Wat zeg je?',
          options: [
            '“Dat kan niemand vooraf weten, dus daar durf ik niets over te zeggen.”',
            '“Ja, dat kan, zolang de bonus klein blijft en jullie na een jaar terugkijken.”',
            '“Nu nog niet: wie het invult, heeft er belang bij en later herstelwerk telt niet mee.”',
            '“Laat mij het een half jaar zelf bijhouden, dan krijg je van mij een ja.”',
          ],
          answer: '“Nu nog niet: wie het invult, heeft er belang bij en later herstelwerk telt niet mee.”',
          why: 'Met de reden erbij kan hij vragen wat er nodig is. Een ja, ook met een kleine bonus, neemt hij mee naar de invoering. Zeg je dat niemand het weet, dan haakt hij af. Zelf bijhouden maakt het cijfer afhankelijk van jou.',
        },
        {
          q: 'Een teamleider zegt over een stukbonus die al jaren loopt: “Die deugt niet, schrap hem volgende maand.” Wat zeg je?',
          options: [
            '“Meet eerst een maand wat hij oplevert, en schrap hem dan in één keer.”',
            '“Goed plan, hoe sneller hij verdwenen is, hoe beter voor de cijfers.”',
            '“Laat hem maar gewoon staan, aan een bestaande bonus valt niet meer te tornen.”',
            '“Dat kan productie en vertrouwen kosten. Zullen we met HR stappen bedenken?”',
          ],
          answer: '“Dat kan productie en vertrouwen kosten. Zullen we met HR stappen bedenken?”',
          why: 'Hij hoort het risico en een weg vooruit. In één keer schrappen blijft in één keer, ook na een maand meten. Meegaan of blokkeren sluit het gesprek.',
        },
        {
          q: 'Een bedrijf betaalt al jaren een bonus op een zwak cijfer. Jij stelt voor die in stappen te veranderen. De manager zegt: “Stappen? Dan ben ik een jaar verder.” Wat antwoord je?',
          options: [
            '“De eerste stap kan meteen: we kijken of het cijfer wel echt klopt.”',
            '“Een jaar is bij loon heel gewoon, reken daar maar op.”',
            '“Dan verschuiven we in januari de hele bonus, en het cijfer herstellen we later.”',
            '“Dan slaan we het terugkijken over, dat scheelt je al gauw een paar maanden.”',
          ],
          answer: '“De eerste stap kan meteen: we kijken of het cijfer wel echt klopt.”',
          why: 'Een kleine eerste stap laat zien dat het niet hoeft te slepen. De hele bonus ineens verschuiven of niet terugkijken maakt een fout duur, en “een jaar is gewoon” bevestigt zijn zorg.',
        },
        {
          q: 'Je stelt voor een nieuw cijfer eerst een paar maanden op het bord te zetten, zonder bonus. De manager zegt: “Een proef zonder geld bewijst helemaal niets.” Wat antwoord je?',
          options: [
            '“Jawel hoor, wat zonder geld goed gaat, gaat met geld ook goed.”',
            '“Niet wat geld doet. Wel of het cijfer klopt, en dat wil je eerst weten.”',
            '“Dan starten we meteen met een kleine bonus, dan zie je het echte gedrag.”',
            '“Klopt, dus laat de proef maar zitten en voer de bonus in januari in.”',
          ],
          answer: '“Niet wat geld doet. Wel of het cijfer klopt, en dat wil je eerst weten.”',
          why: 'Je geeft toe wat de proef niet kan en houdt vast wat ze wel kan. Met geld beginnen, hoe klein ook, maakt een fout in het cijfer duur.',
        },
        {
          kind: 'all',
          q: 'Een klant overweegt een bonus en jij schrijft er een advies van een half A4 over. Welke punten horen erop? Kies alle juiste antwoorden.',
          options: [
            'Wat je verwacht dat mensen met de bonus gaan doen',
            'Wat je niet weet en wie dat kan uitzoeken',
            'Welk bedrag volgens jou een eerlijk loon is',
            'Hoe sterk het cijfer is en wat eraan ontbreekt',
            'Jouw oordeel of de regeling wettelijk mag',
            'Een proef die je eerst voorstelt',
          ],
          answers: ['Wat je verwacht dat mensen met de bonus gaan doen', 'Wat je niet weet en wie dat kan uitzoeken', 'Hoe sterk het cijfer is en wat eraan ontbreekt', 'Een proef die je eerst voorstelt'],
          why: 'Verwachting, onzekerheid, de sterkte van het cijfer en een proef zijn jouw bijdrage. Een loonbedrag en een oordeel over de wet horen er niet op.',
        },
      ],
      practice: [
        {
          kind: 'order',
          q: 'Een klant vraagt je om advies over een bonus op een cijfer. Zet de stappen in volgorde.',
          items: [
            'Vraag de klant wat hij met de bonus wil bereiken',
            'Kijk of het cijfer dat doel echt laat zien',
            'Schrijf een half A4 met je verwachting en een proef',
            'Geef het aan je contactpersoon bij de klant',
            'HR en de directie nemen het besluit',
          ],
          why: 'Eerst het doel, dan het cijfer, dan je advies. Het besluit komt als laatste en ligt niet bij jou.',
        },
        {
          q: 'De directeur wil de nieuwe bonus maandag in het teamoverleg aankondigen. Wat zeg je?',
          options: [
            '“Niet doen, de ondernemingsraad zal hier zeker op tegen zijn.”',
            '“Prima, als de ondernemingsraad bezwaar heeft, horen we dat daarna vanzelf.”',
            '“Vraag eerst HR of de ondernemingsraad hier iets over te zeggen heeft.”',
            '“Noem het maandag een proef, dan hoef je niets na te vragen.”',
          ],
          answer: '“Vraag eerst HR of de ondernemingsraad hier iets over te zeggen heeft.”',
          why: 'Een aankondiging is moeilijk terug te nemen. Jij weet niet wat hier geldt, HR wel.',
        },
      ],
      situation: {
        scene: 'Verzonnen situatie. Bij een netbeheerder zegt de operationeel directeur: “Volgend jaar hangt er een bonus aan jouw first time right. Zet jij de regeling even op?”',
        ask: 'Wat zeg je?',
        model: 'Ik denk graag mee, maar de regeling is aan jou en HR. Wat ik kan doen: een half A4 over hoe sterk dit cijfer is. Nu vullen monteurs het zelf in en later herstelwerk telt niet mee. Ik zou eerst drie maanden zonder geld proberen. Vraag HR ook of de ondernemingsraad iets te zeggen heeft. En ik stem dit af met mijn projectleider.',
        rubric: ['Zegt dat de regeling niet van de consultant is', 'Noemt een zwakke plek van het cijfer', 'Biedt een concrete, kleinere stap aan'],
        pushback: {
          lines: ['Een half A4 is leuk, maar ik heb in januari een regeling nodig.', 'HR weet niets van dit cijfer, jij wel.'],
          model: 'Januari kan krap worden, dat zeg ik liever nu. Daarom krijg je het halve A4 deze week, dan kan HR erop verder. Juist omdat ik het cijfer ken, weet ik dat het nog niet klaar is voor geld. Ik ga graag met HR om tafel.',
          rubric: ['Is eerlijk over de tijd', 'Legt uit waarom kennis van het cijfer voorzichtig maakt', 'Biedt aan met HR samen te werken'],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat jij wel en niet bijdraagt als een klant een bonus aan een cijfer wil hangen.',
      terms: [
        { term: 'Cao', def: 'Afspraak tussen werkgevers en vakbonden over loon en arbeidsvoorwaarden.' },
        { term: 'Ondernemingsraad', def: 'De gekozen vertegenwoordiging van het personeel in een bedrijf.' },
      ],
    },
  ],
};
