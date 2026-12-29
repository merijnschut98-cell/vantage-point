// pm.formats (Nederlands): werkvormen en overleggen: welk overleg wanneer, een werksessie ontwerpen en leiden, ideeën en besluiten in de groep en werkvormen op de vloer.
export default {
  lessons: [
    {
      id: 'pm.formats.catalogue',
      gist: 'Elk overleg heeft een doel, deelnemers, een duur en een opbrengst; kun je de opbrengst niet noemen, schrap het overleg.',
      title: 'De overleggen van een project',
      pre: [
        {
          q: 'Een sponsor wil elke week een overleg van een uur met alle twaalf teamleden, om hen betrokken te houden. Welke vraag stel je jezelf eerst?',
          options: [
            'Welke dag het minst botst met de agenda’s van het team',
            'Of twaalf mensen een uur lang in dezelfde zaal passen',
            'Wat dit overleg oplevert dat een bericht niet geeft',
            'Wie de besluiten vastlegt en de afspraken bijhoudt',
          ],
          answer: 'Wat dit overleg oplevert dat een bericht niet geeft',
          why: 'Een overleg bestaat bij gratie van wat het oplevert. Dagen, zalen en notulen zijn praktisch, maar zonder opbrengst is een bericht goedkoper.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Overleg of werksessie',
          teach: [
            'Een project kent verschillende overlegvormen (meeting formats). Elke vorm heeft een doel, deelnemers, een duur en een opbrengst (output). Een overleg is bedoeld om te delen of te besluiten; een werksessie (workshop) is bedoeld om samen iets te maken, zoals een lijst, een kaart of een plan.\n\nHet verschil zie je aan het eind: na een overleg liggen er besluiten en afspraken, na een werksessie ligt er iets dat de groep gemaakt heeft.',
          ],
          why: [
            'Praten en besluiten verplaatst informatie tussen mensen, dus de uitkomst zit in hun hoofd en in afspraken. Samen iets maken bouwt een voorwerp, dus de uitkomst ligt er na afloop.',
          ],
          simpler: [
            'Denk aan een gezin aan tafel. Bespreken wie de boodschappen doet, is overleggen. Samen een muurschildering maken tot er een geschilderde muur staat die je kunt aanwijzen, is een werksessie.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'regular',
          title: 'De vaste overleggen',
          teach: [
            'Kick-off: het project start, 60 tot 90 minuten, met doel, rollen en eerste stappen als opbrengst. De stand-up is de dagelijkse afstemming: 15 minuten bij het bord, waar het werk zichtbaar hangt, zodat iedereen ziet wie waaraan werkt en waar iemand vastzit.',
            'Het weekoverleg duurt 30 tot 60 minuten en behandelt de voortgang en problemen van het team. De stuurgroep komt elke paar weken bij elkaar. Daar zit de sponsor, de manager die het project betaalt, en de sponsor neemt besluiten die het team zelf niet kan nemen, zoals over extra geld of een andere scope.',
          ],
          why: [
            'Hoe vaker het werk verandert, hoe vaker je moet afstemmen. Werk verschuift elke dag, dus die afstemming is kort en dagelijks. Een start gebeurt één keer, dus die mag langer duren.',
            'Het team lost kleine problemen zelf op, maar sommige besluiten zijn niet van het team: geld, scope, mensen. Die moeten naar wie erover gaat, op vaste momenten, zodat ze niet blijven liggen.',
          ],
          simpler: [
            'Denk aan een voetbalteam. Voor het seizoen spreek je af wie waar speelt en hoe je samenwerkt: dat is de start. Tijdens elke wedstrijd roep je elkaar langs de lijn kort iets toe: dat is de dagelijkse afstemming.',
            'Denk aan een ploeg die een weg herstraatt. De voorman bespreekt op vaste momenten met de ploeg wat klaar is en wat tegenzit. Wil de ploeg de hele route veranderen, dan beslist de gemeente dat, op een vast moment.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'planned',
          title: 'Laten zien en terugkijken',
          teach: [
            'Een review of demo laat het werkende resultaat zien aan de mensen die het gaan gebruiken, zodra er iets te laten zien is. Een terugblik (retrospective) kijkt niet naar het resultaat maar naar de manier van werken: wat ging goed, en wat doen we de volgende keer anders?',
            'Een sponsorgesprek (sponsor check-in) is een kort, vast gesprek tussen jou en de sponsor: 20 tot 30 minuten, om de twee tot vier weken. Je bespreekt wat goed gaat, waar het vastzit en wat je nodig hebt. Zo hoort de sponsor tegenvallers van jou, niet van iemand anders.',
          ],
          why: [
            'Gebruikers merken pas of iets in hun werk past als ze het zien of proberen. Terugkijken op de werkwijze helpt alleen als het team zelf vertelt wat er speelde.',
            'Een sponsor die regelmatig wordt bijgepraat, kent het project en kan snel helpen. Wordt hij pas na maanden verrast, dan is de tegenvaller groot en zijn de opties weg.',
          ],
          simpler: [
            'Denk aan een brouwer die vaste klanten een proefbrouwsel laat proeven voor hij het bottelt. Na afloop praat de brouwploeg over hoe de brouwdag verliep, niet over het bier.',
            'Denk aan een ouder die geregeld met de mentor van zijn kind praat. Hij hoort vroeg dat het wat minder gaat en kan nog bijsturen, in plaats van pas bij het rapport.',
          ],
          pictures: [
            {
              id: 'pm.formats.catalogue.meetings',
              alt: 'Tabel van vijf overleggen met hun duur en wat ze opleveren: kick-off, stand-up, weekoverleg, stuurgroep en sponsorgesprek.',
            },
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'workshop',
          title: 'De werksessie',
          teach: [
            'De werksessie is de vorm die het meest wordt onderschat. Ze duurt twee tot drie uur, heeft één doel en levert één zichtbare uitkomst op. Kun je de uitkomst aanwijzen, dan zie je meteen of de sessie gelukt is.',
          ],
          why: [
            'De aandacht van een groep is beperkt. Met meer doelen komt er geen enkel af. Eén doel met een zichtbare uitkomst geeft de groep iets om naartoe te werken en jou iets om achteraf aan te toetsen.',
          ],
          simpler: [
            'Denk aan vrienden die samen een puzzel leggen. Ze hebben één plaatje voor ogen en na een middag ligt het er. Beginnen ze er ook nog andere puzzels bij, dan is aan het eind geen plaatje af.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'output',
          model: { id: 'pm.formats.catalogue.output', after: 0 },
          title: 'Elk overleg een opbrengst',
          teach: [
            'Elk overleg heeft een opbrengst van een overleg (meeting output) die je kunt aanwijzen: een besluit, een lijst, een kaart of een afspraak. Kun je de opbrengst niet noemen, dan is het overleg een kandidaat om te schrappen of te vervangen door een bericht.',
          ],
          why: [
            'Een overleg kost de tijd van alle aanwezigen tegelijk. Levert het niets op wat een bericht ook geeft, dan betaal je die tijd voor niets.',
          ],
          simpler: [
            'Denk aan een abonnement waar je voor betaalt maar dat je nooit gebruikt. Zolang niemand kijkt wat het oplevert, loopt het door. Zeg je het op, dan houd je geld over zonder iets te missen.',
          ],
          example: {
            kind: 'worked',
            text: 'Een project van zes maanden (24 weken) bij een maakbedrijf: de werkvoorbereiding van een assemblagelijn verbeteren. De overlegkalender per maand.\n\nMaand 1: kick-off in week 1 (60 minuten, opbrengst: doel, rollen, eerste stappen), werksessie over de huidige situatie in week 3 (3 uur, opbrengst: een kaart), vanaf week 1 elke week een weekoverleg van 30 minuten en om de twee weken een sponsorgesprek.\nMaand 2 en 3: eerste stuurgroep in week 8, demo van de pilot in week 10.\nDe rest van de kalender van zes maanden. Maand 4 en 5: stuurgroep in week 16, tweede demo in week 18, werksessie over de overdracht aan de beheerder in week 19.\nMaand 6: terugblik in week 23, laatste stuurgroep in week 24.\nElke regel heeft een opbrengst; het weekoverleg en het sponsorgesprek lopen door.',
            split: 'De rest van de kalender',
          },
          ask: [
            'r3',
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Zullen we gewoon even een overleg plannen?”',
      recall: [
        {
          q: 'Een collega noemt een middag met de planners “een werksessie”. Waaraan merk je dat het er echt een is?',
          hint: 'Vergelijk met een presentatie of een voortgangsoverleg: wat doen de deelnemers in een werksessie anders?',
          options: [
            'De sponsor neemt in de zaal de besluiten over de planning',
            'De groep maakt samen iets dat na afloop zichtbaar is',
            'De middag duurt langer dan twee uur en heeft meer dan tien mensen',
            'Het team deelt de voortgang van de week met de teamleider',
          ],
          answer: 'De groep maakt samen iets dat na afloop zichtbaar is',
          why: 'Na afloop hangt er iets wat er eerst niet was, bijvoorbeeld een nieuwe weekplanning die de planners samen maakten. Besluit alleen de sponsor of vertelt iedereen hoe het gaat, dan is het een overleg, hoe lang het ook duurt.',
        },
        {
          q: 'Het team heeft een werkend prototype van de nieuwe planningstool. Welke overlegvorm gebruik je om het te laten zien aan de planners die ermee gaan werken?',
          options: [
            'Een kick-off met het hele team',
            'Een sponsorgesprek met de opdrachtgever',
            'Een stuurgroep met het management',
            'Een demo of review met de gebruikers',
          ],
          answer: 'Een demo of review met de gebruikers',
          why: 'Een demo of review laat het werkende resultaat zien aan wie het gaat gebruiken. Sponsorgesprek en stuurgroep zijn voor besluiten, en daar zitten de planners niet bij.',
        },
        {
          q: 'In het weekoverleg komen vier problemen op tafel. Welk probleem neem je mee naar de stuurgroep?',
          options: [
            'Een taak loopt twee weken uit, en het team kan dat inlopen door het werk te herschikken',
            'Een tweede afdeling vraagt of haar eigen proces ook in de nieuwe tool mag',
            'Twee teamleden zijn het oneens over hoe je een telkens terugkerende fout oplost',
            'Een tester in het team wacht tot een collega zijn deel af heeft',
          ],
          answer: 'Een tweede afdeling vraagt of haar eigen proces ook in de nieuwe tool mag',
          why: 'Doet er een afdeling bij mee, dan kost het project meer tijd en geld. Daar gaat de sponsor over, niet jij. De andere drie problemen kan het team zelf oplossen. Leg je die ook voor, dan komt de stuurgroep aan het echte besluit niet toe.',
        },
        {
          q: 'Na vier weken kun je bij het weekoverleg nog steeds geen besluit, lijst of afspraak aanwijzen die het heeft opgeleverd. Wat doe je?',
          options: [
            'Het overleg schrappen, en een korte update rondsturen',
            'Het overleg inkorten naar een half uur per week',
            'De sponsor erbij vragen, zodat er meer besluiten vallen',
            'Een vaste agenda maken met een voorzitter en een notulist',
          ],
          answer: 'Het overleg schrappen, en een korte update rondsturen',
          why: 'Levert het in vier weken niets op, dan mist waarschijnlijk niemand het. Willen mensen weten hoe het gaat, dan is een bericht genoeg. Een agenda of een sponsor helpt als er iets te besluiten valt, en dat bleek niet zo. Een half uur zonder opbrengst is nog steeds een half uur.',
        },
        {
          q: 'In je project komen vier dingen voor. Je wilt voor elk het overleg gebruiken dat ervoor bedoeld is. Welk overleg past waarbij?',
          kind: 'match',
          pairs: [
            [
              'Kick-off',
              'Morgen begint het project; ieder moet zijn doel en rol kennen',
            ],
            [
              'Stand-up',
              'Dagelijks kort horen wie vastzit en wat er vandaag gebeurt',
            ],
            [
              'Stuurgroep',
              'Er is meer geld nodig, en dat mag het team niet zelf beslissen',
            ],
            [
              'Terugblik',
              'Het team werkt langs elkaar heen en wil dat voortaan anders',
            ],
          ],
          why: 'Ieder overleg beantwoordt een andere vraag: wat gaan we doen, wat doe jij vandaag, mag dit, en hoe werken we samen? Stop je alles in één overleg, dan wint het dagelijkse werk en komt de samenwerking nooit aan bod.',
        },
        {
          q: 'Je wilt met een team het nieuwe planproces op papier zetten en plant daarvoor een werksessie. Hoe ziet een goede werksessie eruit? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Ze draait vooral om voortgang melden aan de sponsor',
            'Ze heeft één doel',
            'Ze levert een uitkomst op die je kunt fotograferen',
            'Ze eindigt met besluiten die de sponsor namens de groep neemt',
            'Ze duurt zo’n twee tot drie uur',
          ],
          answers: [
            'Ze heeft één doel',
            'Ze levert een uitkomst op die je kunt fotograferen',
            'Ze duurt zo’n twee tot drie uur',
          ],
          why: 'In een werksessie maken mensen samen iets, zoals een kaart, een lijst of een plan. Dat lukt met één doel en genoeg tijd, en aan het eind kun je het op de foto zetten. Gaat het over voortgang, of beslist de sponsor voor de groep, dan is het een gewoon overleg.',
        },
      ],
      practice: [
        {
          q: 'Je team van acht wil elke ochtend vijf minuten afstemmen over wie waaraan werkt en waar iemand vastzit. Welke vorm past het best?',
          options: [
            'Een weekoverleg van een uur',
            'Een stand-up bij het bord',
            'Een stuurgroep met de sponsor',
            'Een kick-off met het hele team',
          ],
          answer: 'Een stand-up bij het bord',
          why: 'Je staat bij het bord, dus je ziet meteen wie wat doet en het blijft kort. Wie vandaag vastzit, wordt vandaag geholpen. Bij een weekoverleg moet hij daar dagen op wachten, en de sponsor hoeft er niet bij te zijn.',
        },
      ],
      situation: {
        scene: 'Je start een project bij een netbeheerder. De sponsor zegt: “Plan maar een wekelijks overleg met het hele team van twaalf mensen, anders voelen ze zich niet betrokken.”',
        ask: 'Wat stel je voor?',
        model: '“Betrokkenheid vind ik ook belangrijk. Ik stel een weekoverleg van 30 minuten voor met het kernteam, een stuurgroep elke vier weken voor u en een korte maandelijkse sessie met iedereen waarin we de resultaten laten zien. Zo hoort iedereen wat er gebeurt en blijft het overleg kort.”',
        rubric: [
          'Erkent het belang van betrokkenheid',
          'Stelt verschillende vormen voor met een eigen doel',
          'Houdt de tijdskosten voor het team beperkt',
        ],
        pushback: {
          lines: [
            '“Als ik niet elke week iedereen zie, weet ik niet hoe het gaat.”',
            '“Een maandelijkse sessie is te weinig, dan horen mensen het te laat.”',
          ],
          model: '“Ik begrijp dat u het wilt zien. U krijgt elke week een korte schriftelijke update en elke twee weken een sponsorgesprek van een half uur. Als de sessie na twee maanden te weinig blijkt, maken we haar vaker. We toetsen het na de eerste stuurgroep.”',
          rubric: [
            'Neemt de zorg om zicht serieus',
            'Biedt een alternatief met minder vergadertijd',
            'Stelt een moment voor om bij te sturen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke overleggen een project nodig heeft en wat elk oplevert.',
      terms: [
        {
          term: 'Overlegvorm',
          def: 'Een soort overleg met een eigen doel, deelnemers, duur en opbrengst.',
        },
        {
          term: 'Kick-off',
          def: 'Het overleg waarmee het project officieel start: doel, scope, rollen en eerste stappen.',
        },
        {
          term: 'Sponsorgesprek',
          def: 'Een kort, vast gesprek met de sponsor, bijvoorbeeld twintig minuten om de twee weken: wat gaat goed, waar zit het vast, wat is nodig.',
        },
        {
          term: 'Werksessie',
          def: 'Een bijeenkomst waarin een groep samen één zichtbare uitkomst maakt, zoals een lijst, een kaart of een plan.',
        },
        {
          term: 'Opbrengst van een overleg',
          def: 'Wat er na afloop ligt dat er daarvoor niet was: een besluit, een lijst, een kaart of een afspraak.',
        },
      ],
    },
    {
      id: 'pm.formats.kickoff',
      gist: 'Een kick-off van zo’n 60 minuten in vijf blokken, met een voorleesstuk vooraf, legt doel, rollen, ritme, werkafspraken en eerste acties vast.',
      title: 'Een kick-off voorbereiden en leiden',
      pre: [
        {
          q: 'Je organiseert een kick-off voor tien mensen. De agenda is 90 minuten omdat dat zo gebruikelijk is. Wat is de betere ontwerpvraag?',
          options: [
            'Hoe krijgen we de presentaties in negentig minuten zonder te schrappen',
            'Wat moet iedereen aan het eind weten en met elkaar afgesproken hebben',
            'Welke zaal is negentig minuten vrij en groot genoeg voor tien mensen',
            'Hoe houden we de deelnemers wakker tijdens een agenda van anderhalf uur',
          ],
          answer: 'Wat moet iedereen aan het eind weten en met elkaar afgesproken hebben',
          why: 'De duur volgt uit wat er aan het eind afgesproken moet zijn, niet andersom. Presentaties, zaal en energie zijn uitvoering van een agenda die nog niet is ontworpen.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Twee soorten kick-off',
          teach: [
            'Er zijn twee soorten kick-off. De stakeholderkick-off (stakeholder kick-off) is voor de sponsor en de belangrijkste belanghebbenden: mensen die het project raakt of beïnvloeden. De teamkick-off (team kick-off) is voor de mensen die het werk doen. Bij grotere projecten doe je eerst de eerste en daarna de tweede.',
          ],
          why: [
            'Stakeholders beslissen of het project doorgaat en geven steun. Het team moet nog uitzoeken hoe het gaat samenwerken. Dat zijn twee vragen met andere mensen en een andere agenda.',
          ],
          simpler: [
            'Denk aan een bruiloft. Eerst praten de families over wat er gevierd wordt en wie wat betaalt. Daarna komen de vrienden die het feest regelen bij elkaar om af te spreken wie wat doet.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'agenda',
          title: 'De agenda en wie spreekt',
          teach: [
            'Een agenda van 60 minuten in vijf blokken. Waarom, door de sponsor: 10 minuten. Doel en scope, door jou: 15. Rollen: 10. Hoe werken we samen: 10. Eerste stappen: 15.\n\nElk blok beantwoordt één vraag: waarom doen we dit, wat leveren we wel en niet op (de scope), wie doet wat, hoe gaan we met elkaar om en wat gebeurt er morgen?',
            'De uitnodiging gaat naar wie moet instemmen of meedoen, niet naar iedereen die het leuk vindt. Wie spreekt, staat vooraf vast: de sponsor opent, jij leidt, de anderen reageren kort.',
          ],
          why: [
            'In een uur gaat de groep van niet weten naar weten. Elk blok bouwt voort op het vorige: waarom, wat, wie, hoe, wat nu. Mist er een, dan blijft er een gat.',
            'Elke extra deelnemer kost een uur van zijn tijd en maakt het gesprek trager. Staat vooraf vast wie spreekt, dan hoeft niemand te raden wie het woord heeft.',
          ],
          simpler: [
            'Denk aan de checklist van een piloot voor het opstijgen: waarheen de vlucht gaat, wat er aan boord is, wie wat doet en in welke volgorde. Sla je een stap over, dan loopt de vlucht niet zoals gepland.',
            'Denk aan een theatervoorstelling. De regisseur bepaalt wie wanneer op het podium staat en wie spreekt. Een toeschouwer die ook wil meespelen, maakt het alleen maar rommeliger.',
          ],
          pictures: [
            {
              id: 'pm.formats.kickoff.agenda',
              alt: 'Tabel van de kick-off van 60 minuten in vijf blokken, met de minuten per blok: waarom, doel en scope, rollen, hoe werken we samen en eerste stappen.',
            },
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'preread',
          model: { id: 'pm.formats.kickoff.preread', after: 0 },
          title: 'Het voorleesstuk',
          teach: [
            'Stuur twee dagen vooraf een voorleesstuk (pre-read) van één pagina: het doel in één zin, de scope, wie er is uitgenodigd en waarom, en de agenda. Wie het leest, hoeft in de zaal niet meer te horen wat er al staat. Zo kun je blokken korter maken: het voorleesstuk vervangt de uitleg, de kick-off is voor afspraken.',
          ],
          why: [
            'Lezen gaat sneller dan luisteren, en iedereen leest in zijn eigen tempo zonder dat de groep wacht. De tijd in de zaal is dan vrij voor wat alleen samen kan: afspreken.',
          ],
          simpler: [
            'Denk aan een restaurant dat de menukaart vooraf op de website zet. Gasten komen binnen en weten al wat ze willen, zodat de avond over het eten en het gesprek gaat in plaats van over het uitleggen van gerechten.',
          ],
          ask: [
            'r0',
            'r2',
            'c0',
          ],
        },
        {
          id: 'result',
          model: { id: 'pm.formats.kickoff.result', after: 1 },
          title: 'Wat er aan het eind ligt',
          teach: [
            'Aan het eind liggen er vijf dingen vast. Een doelzin waar iedereen het mee eens is. De rollen. Het overlegritme. De werkafspraken (working agreements): een paar afspraken over samenwerken, zoals binnen een dag reageren en besluiten in één lijst zetten. De eerste drie acties, elk met een eigenaar en een datum.',
            'Stuur dit verslag binnen 24 uur naar iedereen, in dezelfde woorden als in de zaal. Het is het eerste bewijs dat de kick-off iets heeft opgeleverd, en het voorkomt dat iedereen het anders onthoudt.',
          ],
          why: [
            'Een kick-off is geslaagd als mensen de volgende dag weten wat ze moeten doen. Elk van deze vijf haalt een reden weg om te blijven wachten: wat, wie, wanneer, hoe en wat nu.',
            'Mensen vergeten snel en onthouden elk een eigen versie. Een verslag op dezelfde dag legt vast wat echt is afgesproken, voordat de versies uit elkaar lopen.',
          ],
          simpler: [
            'Denk aan een verhuisdag. Pas als iedereen weet naar welke kamer de dozen gaan, wie wat draagt en wanneer de bus terugkomt, kun je beginnen. Ontbreekt zo’n afspraak, dan staat iemand rond te kijken.',
            'Denk aan een koor na de repetitie waarin iedereen een andere datum voor het concert onthoudt. Een appje dezelfde avond met de afspraken voorkomt discussie over wat er gezegd is.',
          ],
          example: {
            kind: 'worked',
            text: 'Een kick-off voor een project dat de werkvoorbereiding bij een netbeheerder verbetert. Tien mensen, oorspronkelijk gepland voor 90 minuten: 10 × 1,5 = 15 uur.\n\nJe ontwerpt opnieuw. Het voorleesstuk (doel, scope, wie en waarom) gaat twee dagen vooraf; daardoor vervalt het uitlegblok. Agenda van 60 minuten: waarom (sponsor) 10, doel en scope 10, rollen 10, werkafspraken 10, eerste stappen 15, afronden 5. Tien mensen × 1 uur = 10 uur: 5 uur bespaard.\n\nEinde: een doelzin, vijf rollen, wekelijks overleg op dinsdag, twee werkafspraken, drie acties met naam en datum. Dezelfde dag verstuurd.',
          },
          ask: [
            'r1',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “De kick-off was prima, maar daarna wist niemand wat er nou was afgesproken.”',
      recall: [
        {
          q: 'Je stuurt twee dagen voor de kick-off één pagina rond met het doel, de scope, wie er komt en waarom, en de agenda. Wat is daarvan het belangrijkste doel?',
          options: [
            'Deelnemers kunnen vooraf bezwaar maken tegen het doel en de scope',
            'De sponsor hoeft in de zaal niets meer over het waarom te zeggen',
            'De zaal besteedt de tijd aan afspraken in plaats van aan uitleg',
            'Het verslag van de kick-off is daardoor na afloop niet meer nodig',
          ],
          answer: 'De zaal besteedt de tijd aan afspraken in plaats van aan uitleg',
          why: 'Het voorleesstuk neemt de uitleg over, zodat de kick-off tijd heeft voor afspraken. De sponsor opent nog steeds, en het verslag met afspraken gaat binnen 24 uur de deur uit.',
        },
        {
          q: 'Je houdt de eerste bijeenkomst van je project, de kick-off. Je hebt een uur, en morgen moet het team aan de slag kunnen. Wat moet aan het eind van dat uur zijn afgesproken?',
          hint: 'Kijk per lijstje wat de mensen in de zaal zelf in een uur kunnen afspreken.',
          options: [
            'Het doel in één zin, wie wat doet, wanneer jullie overleggen, hoe jullie samenwerken en de eerste drie acties',
            'Het projectplan, de planning, de begroting, de lijst met risico’s en wat er in het eerste rapport komt',
            'De grenzen van het project, de mijlpalen, de leden van de stuurgroep, het budget en de communicatie',
            'Het doel, de kosten, de eisen aan de kwaliteit, de planning en een eindrapport voor de sponsor',
          ],
          answer: 'Het doel in één zin, wie wat doet, wanneer jullie overleggen, hoe jullie samenwerken en de eerste drie acties',
          why: 'Met deze vijf weet iedereen wat hij morgen doet en met wie. Een begroting of planning maak je niet met de hele groep in een uur. Dat werk doe je erna, en over budget en stuurgroep gaat de sponsor.',
        },
        {
          q: 'Twee dagen voor de start van je project heb je één pagina gestuurd met het doel, de scope, wie er komt en waarom, en de agenda. In de startbijeenkomst gebruik je de tijd voor wat jullie nog samen moeten afspreken. Wat hoort daarbij?',
          options: [
            'Doornemen in welke volgorde de agenda de blokken opsomt',
            'Doornemen waarom ieder van hen is uitgenodigd',
            'Doornemen wie het werk overneemt als een teamlid ziek is',
            'Doornemen wat volgens de pagina buiten het project valt',
          ],
          answer: 'Doornemen wie het werk overneemt als een teamlid ziek is',
          why: 'Het doel, de scope, wie er komt en waarom, en de agenda kun je vooraf lezen. Wie voor wie invalt is een werkafspraak: die bestaat pas als de mensen in de zaal het erover eens zijn.',
        },
        {
          q: 'De sponsor en de afdelingshoofden zijn bij elkaar geweest voor de start van je project. Zij steunen het doel. Wanneer heb je daarnaast nog een aparte startbijeenkomst met je team nodig?',
          options: [
            'Als de afdelingshoofden nog niet akkoord zijn met wat er bij het project hoort',
            'Als de afdelingshoofden vooraf geen stuk hadden gekregen om te lezen',
            'Als de sponsor niet goed kon uitleggen waarom het project er is',
            'Als de uitvoerders nog moeten afspreken wie wat doet en hoe ze samenwerken',
          ],
          answer: 'Als de uitvoerders nog moeten afspreken wie wat doet en hoe ze samenwerken',
          why: 'Afdelingshoofden bepalen of het project er komt, maar niet hoe het werk wordt verdeeld. Dat moeten de uitvoerders zelf regelen. Zijn de hoofden nog niet akkoord of is het waarom onduidelijk, dan ga je terug naar hen. Je team kan dat niet oplossen.',
        },
        {
          q: 'Je bereidt de eerste bijeenkomst van een project voor: de kick-off. Iedereen komt binnen met vragen. In welk blok beantwoord je welke vraag?',
          kind: 'match',
          pairs: [
            [
              'Opening, door de sponsor',
              'Waarom doen we dit?',
            ],
            [
              'Doel en scope, door jou',
              'Wat leveren we wel en niet op?',
            ],
            [
              'Rollen',
              'Wie doet wat?',
            ],
            [
              'Eerste stappen',
              'Wat moet ik deze week al doen?',
            ],
          ],
          why: 'Mensen willen eerst weten waarom ze hieraan beginnen. Van de sponsor klinkt dat het sterkst, want die wilde het project. Jij vertelt wat er wel en niet bij hoort. Daarna weet ieder wat zijn taak is. Zonder eerste stappen gaat de groep naar huis en gebeurt er morgen niets.',
        },
        {
          q: 'De eerste bijeenkomst van je project is voorbij. Binnen 24 uur stuur je rond wat jullie samen hebben afgesproken. Wat staat erin? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het doel van het project, in één zin',
            'De volledige begroting van het project',
            'De afspraken over hoe jullie samenwerken',
            'De eerste drie acties, met een naam en een datum',
            'Hoe vaak en wanneer jullie overleggen',
          ],
          answers: [
            'Het doel van het project, in één zin',
            'De afspraken over hoe jullie samenwerken',
            'De eerste drie acties, met een naam en een datum',
            'Hoe vaak en wanneer jullie overleggen',
          ],
          why: 'Wat je snel rondstuurt, kunnen mensen nog verbeteren zolang ze het zich herinneren. Over een week weet ieder het weer anders. Een volledige begroting heeft de groep niet in een uur gemaakt, dus die hoort niet bij wat jullie samen hebben afgesproken.',
        },
      ],
      practice: [
        {
          q: 'Je wilt dat iedereen in de kick-off alleen nog hoeft af te spreken en niets meer hoeft te horen wat er al op papier staat. Wat doe je?',
          options: [
            'De kick-off verlengen zodat de uitleg erbij past',
            'De sponsor de uitleg aan het eind van de kick-off laten herhalen',
            'Het doel pas in de zaal uitschrijven',
            'Twee dagen vooraf een voorleesstuk van één pagina sturen',
          ],
          answer: 'Twee dagen vooraf een voorleesstuk van één pagina sturen',
          why: 'Lezen kan ieder vooraf alleen doen, afspraken maken niet. Heeft iedereen dat ene blad gelezen, dan kun je in de kick-off meteen beginnen met de vragen en de rolverdeling. Vraag wel aan het begin of iets op het blad onduidelijk was.',
        },
      ],
      situation: {
        scene: 'Je bereidt een kick-off voor bij een maakbedrijf. De sponsor wil dat alle vijf afdelingshoofden elk een kwartier presenteren. Daarmee is de kick-off al 75 minuten voordat jij iets hebt gezegd.',
        ask: 'Wat zeg je tegen de sponsor?',
        model: '“Ik snap dat u alle afdelingen wilt laten horen. Wat als elk hoofd één pagina schrijft die we vooraf rondsturen, en we in de kick-off alleen bespreken waar het elkaar raakt? Dan houden we 60 minuten voor doel, rollen en afspraken en iedereen heeft zijn zegje gedaan.”',
        rubric: [
          'Erkent de wens dat elke afdeling gehoord wordt',
          'Stelt een voorleesstuk voor in plaats van presentaties',
          'Houdt tijd voor afspraken vrij',
        ],
        pushback: {
          lines: [
            '“Een pagina lezen doet niemand. Ze moeten het horen.”',
            '“Als ik het zelf niet mag zeggen, voelt mijn afdeling zich genegeerd.”',
          ],
          model: '“Dat kan ook: elk hoofd krijgt twee minuten om het belangrijkste punt van de pagina te noemen. Dat is tien minuten in plaats van 75. Wie het wil lezen, heeft het; wie het wil horen, hoort het. U opent en zegt waarom dit voor iedereen telt.”',
          rubric: [
            'Neemt het gevoel genegeerd te worden serieus',
            'Biedt een korte spreektijd als alternatief',
            'Geeft de sponsor een zichtbare rol',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een kick-off van een uur indeelt en wat er aan het eind vastligt.',
      terms: [
        {
          term: 'Werkafspraken',
          def: 'Een paar afspraken over hoe het team samenwerkt, zoals reactietijd en waar besluiten staan.',
        },
        {
          term: 'Voorleesstuk',
          def: 'Een korte tekst die deelnemers vóór het overleg lezen, zodat de tijd in de zaal naar afspraken gaat.',
        },
        {
          term: 'Teamkick-off',
          def: 'De kick-off voor de mensen die het werk doen: rollen, werkafspraken en eerste stappen.',
        },
        {
          term: 'Stakeholderkick-off',
          def: 'De kick-off voor de sponsor en belangrijkste belanghebbenden: waarom het project er is en wat ze ervan verwachten.',
        },
      ],
    },
    {
      id: 'pm.formats.system',
      gist: 'Bouw een overlegsysteem dat besluit, afstemt en leert, met een cadans die de snelheid van het werk volgt.',
      title: 'Het overlegsysteem van één project',
      pre: [
        {
          kind: 'best',
          q: 'Een project heeft negen vaste overleggen en niemand komt meer toe aan werken. Wat is de beste eerste stap?',
          options: [
            'De overleggen een kwartier korter maken, zodat er in de week tijd vrijkomt',
            'De overleggen bundelen op twee vaste dagen, zodat de rest van de week vrij blijft',
            'Het team laten stemmen welk overleg het minst nuttig is en dat schrappen',
            'Per overleg nagaan of het een besluit, een afstemming of een les oplevert',
          ],
          answer: 'Per overleg nagaan of het een besluit, een afstemming of een les oplevert',
          close: 'De overleggen bundelen op twee vaste dagen, zodat de rest van de week vrij blijft',
          why: 'Pas als je weet wat elk overleg oplevert, zie je wat dubbel is of ontbreekt. Bundelen is een goede tweede stap, maar je bundelt dan nog overleggen waarvan je de opbrengst niet kent.',
        },
      ],
      parts: [
        {
          id: 'jobs',
          title: 'Drie taken, geen dubbelingen',
          teach: [
            'Een project heeft een overlegsysteem: de verzameling overleggen die samen drie dingen moeten doen. Besluiten (stuurgroep, sponsorgesprek), afstemmen (stand-up, weekoverleg) en leren (demo, terugblik). Elke taak moet door minstens één overleg gedekt zijn en bij voorkeur niet door drie.',
            'Lijst per overleg op wat het oplevert. Wat dubbel is, voeg je samen. Wat ontbreekt, voeg je toe. Zo wordt het systeem kleiner of vuller, zonder dat een taak onbedekt blijft.',
          ],
          why: [
            'Een taak zonder overleg blijft liggen: niemand besluit, stemt af of leert. Een taak met te veel overleggen kost tijd zonder dat er iets bij komt. Dekking en zuinigheid trekken zo allebei aan het systeem.',
            'Alleen als je per overleg de opbrengst naast de taak legt, zie je waar twee dezelfde taak doen en waar een taak niemand heeft. Dat vind je niet door te kijken naar de agenda.',
          ],
          simpler: [
            'Denk aan een huishouden. Boodschappen doen, koken en afwassen moeten alle drie gebeuren. Als drie mensen alle drie tegelijk koken, is de keuken vol en blijft de afwas liggen.',
            'Denk aan een kast die je opruimt. Eerst haal je alles eruit en leg je het op groepen: wat is dubbel, wat is kapot, wat mis je. Pas daarna weet je wat erin hoort.',
          ],
          pictures: [
            {
              id: 'pm.formats.system.tasks',
              alt: 'Boomoverzicht van het overlegsysteem met drie taken: besluiten (stuurgroep, sponsorgesprek), afstemmen (stand-up, weekoverleg) en leren (demo, terugblik).',
            },
          ],
          ask: [
            'r0',
            'r2',
            'r4',
          ],
        },
        {
          id: 'cadence',
          model: { id: 'pm.formats.system.cadence', after: 0 },
          title: 'Het ritme van elk overleg',
          teach: [
            'De cadans (cadence) is het ritme van een overleg. Als vuistregel volgt hij de snelheid waarmee het werk verandert: dagelijks of wekelijks voor afstemming, maandelijks voor besluiten, bij mijlpalen voor leren. Een mijlpaal is een controlepunt met een datum, zoals “pilot klaar”.',
          ],
          why: [
            'Afstemming raakt snel verouderd, want het werk verschuift elke dag. Besluiten komen pas als er iets is om over te beslissen. Leren heeft een afgerond stuk werk nodig om op terug te kijken.',
          ],
          simpler: [
            'Denk aan een auto. Tanken doe je vaak, onderhoud laat je er af en toe aan doen, en pas als hij op is, vervang je hem. Elk onderdeel slijt in zijn eigen tempo en krijgt daarom zijn eigen ritme.',
          ],
          ask: [
            'r7',
          ],
        },
        {
          id: 'replace',
          title: 'Soms is een bericht genoeg',
          teach: [
            'Niet elk overleg hoeft een overleg te blijven. Een schriftelijke update (written update) van één pagina vervangt een statusrondje. Een asynchroon overleg (asynchronous update) laat mensen binnen een afgesproken termijn, bijvoorbeeld 48 uur, reageren in hun eigen tijd. Het werkt voor informatie en eenvoudige keuzes, niet voor een conflict.',
          ],
          why: [
            'Informatie hoeft niet tegelijk bij iedereen aan te komen. Een bericht kan iedereen op een eigen moment lezen. Een conflict leeft van toon en reactie, en die vang je niet op met tekst die dagen onderweg is.',
          ],
          simpler: [
            'Denk aan een bord in de gang waar je een mededeling ophangt. Iedereen leest het als hij langskomt, zonder dat het werk stopt. Een ruzie los je niet op met een briefje op een bord.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'hybrid',
          title: 'Hybride, zaal of scherm',
          teach: [
            'Eén regel voor een hybride overleg (hybrid meeting): als één persoon op afstand zit, gaat iedereen op een eigen scherm in het gesprek, ook als ze samen in een zaal zitten. Dan is niemand tweederangs, en de kamermicrofoon maakt geen onderscheid.',
            'Kies voor een overleg met een gesprek of conflict liever de zaal; voor afstemming volstaat een scherm. In de zaal zie je toon en reacties direct, en dat heb je nodig als het schuurt.',
          ],
          why: [
            'In een zaal praten mensen onderling, en wie op afstand zit hoort de helft en reageert te laat. Op een eigen scherm horen en zien alle mensen hetzelfde en krijgen ze even makkelijk het woord.',
            'Bij een conflict gaat het om wat mensen voelen, en dat zie je aan gezicht en houding. Op een scherm zie je dat deels, in de zaal helemaal. Voor het bijpraten over taken is die rijkdom niet nodig.',
          ],
          simpler: [
            'Denk aan een telefoongesprek waarbij één persoon belt en de rest samen aan tafel zit en elkaar hoort praten. Wie aan de lijn zit, mist de blikken en de gemurmelde opmerkingen. Als iedereen belt, zit niemand in het voordeel.',
            'Denk aan een lastig gesprek met een vriend: dat voer je liever aan tafel dan via berichtjes. Een afspraak voor het weekend regel je prima met een appje.',
          ],
          ask: [
            'r1',
            'r3',
          ],
        },
        {
          id: 'exceptions',
          title: 'Als het niet past',
          teach: [
            'Drie uitzonderingen. De sponsor die steeds afzegt: maak er een vast kwartier en een schriftelijke update van, en leg besluiten vast in een lijst. Een klantcultuur van lange overleggen: spreek een eindtijd af en een agenda vooraf. Ploegendienst: een korte stand-up bij de overdracht tussen ploegen en een schriftelijke update, in plaats van een overleg waar de nachtploeg nooit bij kan.',
          ],
          why: [
            'Een goed systeem past zich aan wie er niet kan, niet andersom. Een sponsor met weinig tijd krijgt een korter moment, een ploeg die ’s nachts werkt krijgt iets op papier. Het doel, besluiten en afstemmen, blijft hetzelfde.',
          ],
          simpler: [
            'Denk aan een bus die niet bij iedereen langskomt. Voor wie ver weg woont, hangt een briefje met de dienstregeling op de halte. De bestemming blijft hetzelfde, alleen de manier om er te komen verschilt.',
          ],
          example: {
            kind: 'faded',
            text: 'Een project bij een maakbedrijf heeft negen vaste overleggen:\n1. dagelijks stand-up, 15 minuten\n2. wekelijks teamoverleg, 60 minuten\n3. wekelijks planningsoverleg, 60 minuten\n4. wekelijks statusoverleg met de manager, 45 minuten\n5. wekelijks klantgesprek, 30 minuten\n6. maandelijks stuurgroep, 90 minuten\n7. maandelijks sponsorgesprek, 45 minuten\n8. om de week demo, 60 minuten\n9. om de week terugblik, 60 minuten\nEen maand telt vier weken en twintig werkdagen. Samen is dat ongeveer 24 uur overleg per maand.',
            ask: 'Welke voeg je samen, welke vervang je door een schriftelijke update en welke houd je? Controleer dat besluiten, afstemmen en leren gedekt blijven.',
            reveal: 'Teamoverleg en planningsoverleg worden één wekelijks overleg van 60 minuten. Het statusoverleg met de manager wordt een schriftelijke update uit hetzelfde bord. Het klantgesprek en de demo wisselen elkaar af in plaats van beide te lopen. De terugblik wordt maandelijks. De stand-up, het sponsorgesprek en de stuurgroep blijven.\n\nBesluiten: stuurgroep en sponsorgesprek. Afstemmen: stand-up en wekelijks overleg plus de update. Leren: demo en terugblik. Alles is nog gedekt. Het totaal gaat van ongeveer 24 naar ongeveer 15 uur per maand.',
          },
          ask: [
            'r6',
            'c0',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Ik zit de hele dag in overleg en kom niet toe aan mijn werk.”',
      recall: [
        {
          q: 'Je controleert het overlegsysteem van een project: stuurgroep, sponsorgesprekken, stand-up en weekoverleg, maar geen demo of terugblik. Welke taak is niet gedekt?',
          options: [
            'Besluiten: nergens kiest de sponsor tussen opties',
            'Leren: niets kijkt terug op het resultaat of op de werkwijze',
            'Afstemmen: niemand stemt het dagelijkse werk met collega’s af',
            'Rapporteren: er gaat geen voortgang naar de sponsor',
          ],
          answer: 'Leren: niets kijkt terug op het resultaat of op de werkwijze',
          why: 'Een demo laat zien of het resultaat bevalt, een terugblik of de samenwerking beter kan. Zonder die twee maak je dezelfde fouten opnieuw. Besluiten en voortgang lopen via de stuurgroep en de sponsorgesprekken. Het dagelijkse werk stem je af in de stand-up en het weekoverleg.',
        },
        {
          q: 'Bij een weekoverleg zitten vijf mensen samen in een zaal en doet één collega online mee. Je wilt dat iedereen op gelijke voet meedoet. Wat doe je?',
          options: [
            'Wie op afstand zit, krijgt als eerste het woord bij het openen van een agendapunt',
            'De zaal gebruikt één camera en één microfoon, zodat de collega het gesprek volgt',
            'Ook de mensen in de zaal sluiten aan op een eigen scherm in het gesprek',
            'De collega op afstand krijgt achteraf de besluiten en kan dan reageren',
          ],
          answer: 'Ook de mensen in de zaal sluiten aan op een eigen scherm in het gesprek',
          why: 'Dan is iedereen even groot in beeld en even goed te verstaan. Met één camera ziet de collega een tafel met vijf ruggen en mist hij wat mensen zacht tegen elkaar zeggen. Hem eerst laten praten helpt, maar daarna valt hij weer weg.',
        },
        {
          q: 'Je zet op een rij wat vier overleggen opleveren. Na de statusronde weet ieder welke taak van hem is. Na het planningsoverleg staan er namen achter de klussen van deze week. De projectreview eindigt met een keuze van de sponsor tussen opties. De weekreview eindigt met een verandering in hoe het team werkt. Welke twee voeg je samen?',
          options: [
            'De statusronde en het planningsoverleg',
            'De projectreview en de weekreview',
            'De statusronde en de weekreview',
            'Het planningsoverleg en de projectreview',
          ],
          answer: 'De statusronde en het planningsoverleg',
          why: 'De statusronde en het planningsoverleg leveren hetzelfde op: wie welk werk doet. Dat is één keer afstemmen te veel. De keuze van de sponsor is besluiten en de verandering in de werkwijze is leren.',
        },
        {
          kind: 'best',
          q: 'Twee teamleiders zijn het oneens over wie de overdracht tussen ploegen betaalt en het gesprek wordt scherp. Welke vorm is de beste om dit op te lossen?',
          options: [
            'Een overleg in de zaal, waar je toon en reacties direct ziet',
            'Asynchroon overleg: een ronde via berichten met 48 uur reactietijd',
            'Een schriftelijke update aan beiden met jouw oordeel erin',
            'Een hybride overleg waarin iedereen thuis op een eigen scherm zit',
          ],
          answer: 'Een overleg in de zaal, waar je toon en reacties direct ziet',
          close: 'Een hybride overleg waarin iedereen thuis op een eigen scherm zit',
          why: 'Het gesprek is al scherp, dus toon en gezicht tellen. In de zaal zie je meteen dat iemand dichtklapt en kun je ingrijpen; op een scherm mis je dat snel. Een schermoverleg is de beste keuze als de twee niet bij elkaar kunnen komen. Schrijven werkt voor informatie en eenvoudige keuzes, niet voor een conflict.',
        },
        {
          q: 'Een project heeft vaste overleggen. Koppel elk overleg aan wat het voor het project doet.',
          kind: 'match',
          pairs: [
            [
              'Stuurgroep',
              'Besluiten die het team niet zelf kan nemen',
            ],
            [
              'Stand-up',
              'Dagelijks afstemmen',
            ],
            [
              'Demo',
              'Leren van het resultaat',
            ],
            [
              'Sponsorgesprek',
              'Kort bijpraten en vroeg tegenvallers melden',
            ],
          ],
          why: 'Haal je deze doelen door elkaar, dan gaat het mis. Een stuurgroep waarin alleen wordt bijgepraat, neemt geen besluit. En hoort je sponsor een tegenvaller pas in de stuurgroep, dan is hij verrast waar iedereen bij zit.',
        },
        {
          q: 'Je team heeft weinig tijd om bij elkaar te komen. Sommige dingen zet je daarom in een bericht, en mensen antwoorden binnen 48 uur, wanneer het hun uitkomt. Waarvoor werkt dat goed? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Nieuws over het project dat geen haast heeft',
            'Een scherpe ruzie tussen twee teamleiders',
            'Een gesprek met iemand die slecht nieuws krijgt',
            'Een eenvoudige keuze tussen twee opties',
          ],
          answers: [
            'Nieuws over het project dat geen haast heeft',
            'Een eenvoudige keuze tussen twee opties',
          ],
          why: 'Nieuws en een simpele keuze kun je lezen en beantwoorden wanneer het past. Dat heet asynchroon overleg. Bij ruzie of slecht nieuws moet je iemands gezicht zien en meteen kunnen reageren. In een bericht leest de ander al snel iets wat je niet bedoelde.',
        },
        {
          q: 'Je sponsor zegt steeds af voor de stuurgroep, het overleg waarin hij besluiten over je project neemt. Wat is de beste aanpak?',
          options: [
            'Een vast kwartier, met vooraf een update en een besluitenlijst',
            'Zelf de besluiten nemen, en hem achteraf een mail sturen',
            'De stuurgroep verplaatsen tot hij weer tijd heeft',
            'Een vervanger van zijn afdeling laten besluiten',
          ],
          answer: 'Een vast kwartier, met vooraf een update en een besluitenlijst',
          why: 'Een kwartier past vaak nog wel in een volle agenda. Leest hij vooraf hoe het gaat, dan hoeft hij alleen nog te kiezen. Stel je uit, dan wacht het team op zijn besluit. En jij of een vervanger mag vaak niet beslissen over geld of planning.',
        },
        {
          q: 'Een projectteam wisselt elke dag van taken, maar bespreekt maar één keer per maand wie wat doet. Waarom gaat dat niet goed?',
          hint: 'Vergelijk hoe snel het werk verschuift met hoe vaak het team erover praat.',
          options: [
            'Besluiten horen dagelijks, dus de stuurgroep moet vaker bijeenkomen',
            'Leren hoort maandelijks, dus de demo ontbreekt',
            'Afstemming kan niet vaker dan maandelijks zonder dat er veel tijd verloren gaat',
            'Afstemming veroudert snel en past bij een dagelijks of wekelijks ritme',
          ],
          answer: 'Afstemming veroudert snel en past bij een dagelijks of wekelijks ritme',
          why: 'Wat je op de eerste van de maand afspreekt, klopt op de derde al niet meer. Dan doen twee mensen hetzelfde, of niemand doet het. Een kwartier per dag is dan genoeg. Over besluiten en verbeteringen kun je wel minder vaak praten.',
        },
      ],
      practice: [
        {
          q: 'Een nachtploeg kan nooit bij het weekoverleg van de dagploeg zijn. Je wilt dat beide ploegen weten wat er speelt en erop kunnen reageren. Wat past het best?',
          options: [
            'Een korte stand-up bij de overdracht en een schriftelijke update',
            'Het weekoverleg om de week in de nacht houden',
            'Iemand van de nachtploeg laten inbellen, die het doorvertelt',
            'De nachtploeg na het overleg de besluiten mailen',
          ],
          answer: 'Een korte stand-up bij de overdracht en een schriftelijke update',
          why: 'Bij de overdracht zijn beide ploegen er toch al, dus daar kunnen ze even met elkaar praten. De rest lezen ze na. Komen de besluiten per mail achteraf, dan kan de nachtploeg er niets meer over zeggen. En om de week in de nacht mist steeds de andere ploeg het.',
        },
      ],
      situation: {
        scene: 'De sponsor van je project annuleert voor de derde keer in een maand de stuurgroep. Er liggen twee besluiten klaar die het team niet zelf kan nemen.',
        ask: 'Wat stel je voor?',
        model: '“Ik weet dat uw agenda vol zit. Wat als de stuurgroep voortaan 30 minuten duurt, met het besluitstuk twee dagen vooraf, en we een besluit dat u niet in de zaal wilt nemen schriftelijk kunnen afdoen? Dan staat de lijst van besluiten altijd bij u en blijft het project in beweging.”',
        rubric: [
          'Erkent de volle agenda van de sponsor',
          'Stelt een lichtere vorm voor met een schriftelijk alternatief',
          'Koppelt het aan de besluiten die wachten',
        ],
        pushback: {
          lines: [
            '“Ik heb jullie vertrouwen, besluiten kunnen gewoon zonder mij.”',
            '“Stuur me maar een mail, ik zie wel.”',
          ],
          model: '“Dank voor het vertrouwen. Bij deze twee besluiten gaat het om budget en om een afspraak met de klant; dat kan ik niet zelf beslissen en ik wil niet dat u het later anders had gewild. Een mail met de twee opties en mijn advies kost u vijf minuten. Wilt u uiterlijk vrijdag antwoorden?”',
          rubric: [
            'Dankt voor het vertrouwen en blijft rustig',
            'Legt uit waarom deze besluiten niet bij het team liggen',
            'Vraagt om een concreet antwoord met een datum',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je de overleggen van één project snoeit zonder de besluiten, afstemming en lessen te verliezen.',
      terms: [
        {
          term: 'Cadans',
          def: 'Het ritme waarin een overleg terugkomt, passend bij hoe snel het werk verandert.',
        },
        {
          term: 'Schriftelijke update',
          def: 'Een korte tekst op een vast moment die een overleg vervangt als niemand hoeft te praten.',
        },
        {
          term: 'Asynchroon overleg',
          def: 'Overleg waarin mensen binnen een afgesproken termijn in hun eigen tijd reageren.',
        },
        {
          term: 'Hybride overleg',
          def: 'Een overleg waarin sommigen samen in een zaal zitten en anderen op afstand meedoen.',
        },
      ],
    },
    {
      id: 'pm.formats.governance',
      gist: 'De uitnodigingslijst is een machtsbesluit, besluiten bereid je vooraf voor, en elk overleg dat je toevoegt kost schaarse tijd; draag het voorzitterschap over.',
      title: 'Het overleg als governance',
      pre: [
        {
          kind: 'best',
          q: 'Een besluit over een nieuwe lijnindeling staat donderdag op de stuurgroep, en twee leden hebben er groot belang bij. Wat is de beste manier om hen het voorstel te laten zien?',
          options: [
            'In de stuurgroep zelf, zodat de bespreking vers en open begint',
            'Via de sponsor, die het voorstel namens jou bij beide leden toelicht',
            'Een paar dagen eerder, één-op-één, en open zeggen dat je dit doet',
            'In het stuurgroepstuk dat twee dagen vooraf naar de leden gaat',
          ],
          answer: 'Een paar dagen eerder, één-op-één, en open zeggen dat je dit doet',
          close: 'In het stuurgroepstuk dat twee dagen vooraf naar de leden gaat',
          why: 'Bezwaren hoor je liever vooraf en rustig. Het stuk aan alle leden is goed en genoeg als niemand groot belang heeft, maar het geeft geen gesprek; de sponsor als tussenpersoon haalt je zelf uit het gesprek met mensen die er belang bij hebben.',
        },
      ],
      parts: [
        {
          id: 'invite',
          model: { id: 'pm.formats.governance.invite', after: 0 },
          title: 'De uitnodigingslijst is macht',
          teach: [
            'Wie er in de zaal zit, bepaalt het besluit. Een uitnodigingslijst is een machtsbesluit: wie erbij zit telt, wie er niet bij zit kan het later blokkeren. Vraag bij elk overleg: wie moet erbij zitten, wie zit er nu, en wie had er moeten zitten?\n\nZo’n overleg is dan governance: de afspraak wie wat besluit en hoe dat wordt afgedaan.',
          ],
          why: [
            'Wie bij een besluit niet gehoord is, voelt zich er niet aan gebonden. Hij kan het later heropenen, ook als het formeel klopte. Wie erbij zat, heeft het meegemaakt en staat er dus achter.',
          ],
          simpler: [
            'Denk aan een buurt die vergadert over een nieuwe speeltuin zonder de bewoners die er naast wonen. Zij tekenen later bezwaar aan, ook als het plan netjes is goedgekeurd.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'prewire',
          title: 'Besluiten vooraf voorbereiden',
          teach: [
            'Besluiten bereid je vooraf voor, ze vallen niet in de zaal. Dat heet voorsorteren (pre-wiring): je loopt voor het overleg langs de sleutelfiguren, laat ze je voorstel zien en hoort hun bezwaren. Zo zit je voorstel al aangepast in de zaal en verrast niemand iemand.',
            'Voorsorteren kost tijd en kan eruitzien als achterkamertjespolitiek. Doe het open: zeg dat je met sleutelfiguren apart spreekt en waarom. Verrassingen in de zaal kosten vertrouwen. Een besluit dat de zaal verrast, wordt vaak later heropend.',
          ],
          why: [
            'Bezwaren komen minder hard aan als iemand ze onder vier ogen kan uiten. Iemand die zich in de zaal publiekelijk moet verdedigen, houdt vast aan zijn eerste standpunt.',
            'Mensen die iets verborgen vermoeden, gaan zoeken naar de reden en vertrouwen het resultaat minder. Zeg je het zelf, dan valt er niets te ontdekken.',
          ],
          simpler: [
            'Denk aan een burgemeester die een plan eerst met de fractievoorzitters bespreekt, voordat de raad vergadert. Zo hoort niemand het voor het eerst tijdens de raadsvergadering.',
            'Denk aan een buurman die zegt: ik heb alvast met de rest van de straat gepraat over de boom. Dat klinkt eerlijk. Hoor je het pas van een ander, dan voelt het alsof het achter je rug is gebeurd.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'load',
          title: 'Overleglast',
          teach: [
            'Overleglast (meeting load) is de tijd die overleggen vragen van de mensen die ze het minst missen kunnen. Elk overleg dat jij toevoegt, kost uren schaarse tijd van drukke klantmensen. Vraag daarom bij elk nieuw overleg wat het vervangt.',
          ],
          why: [
            'Tijd is niet uit te rekken. Wat je toevoegt, gaat af van werk, en bij mensen met een volle agenda is dat meestal het stille denkwerk. Dat valt niet op, tot het project achterloopt.',
          ],
          simpler: [
            'Denk aan een volle koffer. Wat erbij moet, past alleen als er iets uit gaat. Wie steeds iets toevoegt, kan het slot straks niet meer dichtkrijgen.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'audit',
          model: { id: 'pm.formats.governance.audit', after: 0 },
          title: 'De overlegaudit',
          teach: [
            'Vragen voor een overlegaudit (meeting audit): hoeveel uur per week zit dit team in overleg, wat levert elk overleg op, wie zit erin zonder rol, en wat gebeurt er als het vier weken stopt? Voeg toe: wie is de eigenaar?',
          ],
          why: [
            'Wat er gebeurt als het overleg stopt, toetst het aan de werkelijkheid. Gebeurt er niets, dan was het niet nodig. Gebeurt er wel iets, dan weet je precies wat het overleg echt doet.',
          ],
          simpler: [
            'Denk aan een lamp in de gang die je een tijdje uitlaat. Merkt niemand het, dan hoefde hij niet te branden. Struikelt iemand over een trap, dan weet je waarom hij er hing.',
          ],
          example: {
            kind: 'faded',
            text: 'Het managementteam van een maakbedrijf (acht mensen) zit elk 22 uur per week in overleg, van een werkweek van 40 uur. Je ziet: een dagelijks productieoverleg, een wekelijks afdelingsoverleg, een wekelijks statusoverleg over een verbeterprogramma, en twee overleggen waar niemand weet wie ze begonnen is. De directeur zegt: “Het is druk, maar we hebben het nodig.”',
            ask: 'Schrijf de vragen voor een overlegaudit en doe een eerste voorstel. Wie zit voor, en wat meet je?',
            reveal: 'Vragen per overleg: wat is de opbrengst in de laatste vier weken (welke besluiten), wie zit erin zonder rol, wie is de eigenaar, wat gebeurt er als het vier weken stopt, en wat ligt er dubbel? Eerste voorstel voor een proef van vier weken: de twee overleggen zonder eigenaar of opbrengst stoppen, het statusoverleg vervangen door een schriftelijke update, en een middag per week zonder overleg.\n\nDe directeur kiest een voorzitter en een eigenaar van de proef; jij coacht. Je meet vergaderuren per week en het aantal besluiten. Als de besluiten niet dalen, is het overleg blijkbaar niet nodig geweest.',
          },
          ask: [
            'r5',
          ],
        },
        {
          id: 'chair',
          title: 'Het voorzitterschap overdragen',
          teach: [
            'Het voorzitterschap (chairing) houdt het ritme vast, maar het overleg sterft als jij weggaat. Geef na twee of drie keer het voorzitterschap aan een eigenaar bij de klant, met jou als coach. Het besluitenlijstje blijft bij de klant: dat is het teken dat het ritme jouw vertrek overleeft.',
            'Houd het voorzitterschap zelf bij een conflict of als de eigenaar zelf partij is. Een partij kan geen neutraal voorzitter zijn. Neem het dus tijdelijk terug en geef het daarna weer terug.',
          ],
          why: [
            'Een ritme dat aan één persoon hangt, valt weg als die persoon verdwijnt. Door het over te dragen, heeft de klant er zelf iets aan en zit het in de organisatie.',
            'Een voorzitter die zelf belang heeft bij de uitkomst, stuurt zonder het te merken, en de ander ziet dat. Dan gelooft niemand het proces meer.',
          ],
          simpler: [
            'Denk aan een fietsles. Je houdt het zadel vast tot het kind zelf trapt. Dan laat je los en loop je alleen nog naast hem.',
            'Denk aan een scheidsrechter die ook meespeelt voor een van de teams. Zelfs als hij eerlijk fluit, gelooft de tegenstander hem niet meer.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dit overleg bestaat al jaren. Niemand weet meer waarom, maar je kunt er niet uit.”',
      recall: [
        {
          q: 'Je richt een vast overleg in waarin besluiten vallen. De sponsor wil de lijst genodigden klein houden en laat twee afdelingshoofden weg. Wat is daarvan het risico?',
          options: [
            'Het overleg wordt te kort en levert daardoor minder besluiten op',
            'De twee hoofden kunnen het besluit later blokkeren, want ze zaten er niet bij',
            'De twee hoofden verliezen hun rol zodra de lijst formeel is vastgesteld',
            'Een kleine lijst maakt het besluit zwakker, want er staan minder stemmen onder',
          ],
          answer: 'De twee hoofden kunnen het besluit later blokkeren, want ze zaten er niet bij',
          why: 'Een uitnodigingslijst is een machtsbesluit: wie er niet bij zit, kan het later blokkeren. Het gaat niet om stemmen tellen of om de duur van het overleg.',
        },
        {
          q: 'Je spreekt voor de stuurgroep apart met drie sleutelfiguren over je voorstel. Hoe voorkom je dat dit op achterkamertjespolitiek lijkt?',
          options: [
            'Je beperkt de gesprekken tot de sponsor, zodat niemand een voorsprong krijgt',
            'Je deelt na de stuurgroep een verslag van die gesprekken met de andere leden',
            'Je laat die gesprekken achterwege en brengt het voorstel pas in de zaal',
            'Je zegt open dat je met een paar sleutelfiguren apart spreekt, en ook waarom',
          ],
          answer: 'Je zegt open dat je met een paar sleutelfiguren apart spreekt, en ook waarom',
          why: 'Open zijn over het voorbespreken neemt de achterkamerschijn weg. Een verslag achteraf komt te laat, en pas in de zaal beginnen levert de verrassing op die later het besluit heropent.',
        },
        {
          q: 'Je wilt niet dat overleg mensen van hun werk houdt. Er zijn vier wekelijkse overleggen voorgesteld. Welk daarvan belast de deelnemers het meest?',
          options: [
            'Twee uur met zes stagiairs die nog wachten op hun allereerste opdracht',
            'Een uur met acht mensen die weinig te doen hebben tot het systeem er is',
            'Een uur met de twee planners dat hun oude overleg van een uur vervangt',
            'Een uur met de enige twee planners, die al achterlopen op hun weekschema',
          ],
          answer: 'Een uur met de enige twee planners, die al achterlopen op hun weekschema',
          why: 'Overleglast drukt het zwaarst op wie de tijd het minst kan missen. Het aantal uren zegt dat niet, en een uur dat een ander uur vervangt voegt niets toe.',
        },
        {
          kind: 'best',
          q: 'Bij een klant is een teamleider nu de eigenaar van het weekoverleg: na drie keer nam hij het voorzitten van je over, en jij coacht hem. Nu loopt het overleg vast op een ruzie tussen hem en een collega. Wat is de beste reactie?',
          options: [
            'Je laat de eigenaar voorzitten en coacht hem achteraf, zodat het ritme bij de klant blijft',
            'Je stopt het overleg en plant een apart gesprek, het ritme van de week vervalt',
            'Je neemt het voorzitterschap voor dit punt zelf terug, want de eigenaar is partij',
            'Je laat de sponsor voorzitten, want een conflict vraagt gezag van boven',
          ],
          answer: 'Je neemt het voorzitterschap voor dit punt zelf terug, want de eigenaar is partij',
          close: 'Je laat de eigenaar voorzitten en coacht hem achteraf, zodat het ritme bij de klant blijft',
          why: 'Een partij kan geen neutraal voorzitter zijn, dus bij een conflict waar de eigenaar partij is houd jij het even. De eigenaar laten voorzitten en achteraf coachen wint zodra hij zelf geen partij is, maar nu zit hij midden in het conflict; de sponsor erbij halen maakt het conflict groter.',
        },
        {
          q: 'Je leidt een project met veel overleggen. Koppel elke situatie aan wat je het beste kunt doen.',
          kind: 'match',
          pairs: [
            [
              'Volgende week beslist de stuurgroep over iets gevoeligs',
              'Je praat vooraf met wie er veel invloed op heeft, en zegt dat erbij',
            ],
            [
              'Na een overleg weet niemand waar het goed voor was',
              'Je gaat na wat het oplevert, wie erbij zit en of het kan stoppen',
            ],
            [
              'Het weekoverleg liep twee keer goed zonder jou',
              'Je laat iemand uit het team het voortaan leiden',
            ],
            [
              'De voorzitter heeft zelf ruzie met een deelnemer',
              'Je leidt het overleg een tijdje zelf',
            ],
          ],
          why: 'Wie in de zaal wordt verrast, zegt eerder nee. Een overleg zonder nut kost iedere week uren. Loopt het zonder jou, dan heb jij je handen vrij. En wie zelf partij is, kan een ruzie niet eerlijk leiden: de ander vertrouwt hem dan niet.',
        },
        {
          q: 'Een managementteam klaagt over te veel overleg. Jij zoekt uit wat al dat overleg kost en wat het team zou missen als er iets van wegvalt. Welke vragen helpen daarbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Hoe tevreden is het team over de voorzitter?',
            'Wie zit erbij zonder dat hij iets bijdraagt?',
            'Wat gaat er mis als het overleg vier weken stopt?',
            'Wie was in het laatste overleg het langst aan het woord?',
            'Hoeveel uur per week zit het team in overleg?',
          ],
          answers: [
            'Wie zit erbij zonder dat hij iets bijdraagt?',
            'Wat gaat er mis als het overleg vier weken stopt?',
            'Hoeveel uur per week zit het team in overleg?',
          ],
          why: 'Zo’n onderzoek heet een overlegaudit. De uren laten zien wat het overleg kost, en wie er zonder rol bij zit, kan die tijd beter gebruiken. Stopt een overleg vier weken en mist niemand iets, dan kan het weg. Een goede voorzitter of een lange spreker zegt niet of het overleg nodig is.',
        },
      ],
      practice: [
        {
          q: 'De sponsor wil een extra wekelijks overleg met het team van de klant toevoegen. Wat vraag je als eerste?',
          options: [
            'Welke dag het minst botst met de agenda’s voor dit overleg',
            'Wie het overleg gaat voorzitten en notuleren',
            'Welk bestaand overleg dit vervangt',
            'Of de zaal groot genoeg is voor dit overleg',
          ],
          answer: 'Welk bestaand overleg dit vervangt',
          why: 'Een uur per week met zes mensen kost zes uur, elke week weer. Zegt de sponsor dat er niets af kan, dan vraag je wat dit overleg oplevert dat de andere niet geven. Dag, zaal en voorzitter regel je pas als dat duidelijk is.',
        },
      ],
      situation: {
        scene: 'Je leidt een project bij een maakbedrijf. Het managementteam zit zo vol overleg dat besluiten blijven liggen. De directeur zegt: “Voeg jij een extra wekelijks projectoverleg toe? Dan weet ik tenminste wat er speelt.”',
        ask: 'Wat zeg je?',
        model: '“Ik kan dat doen, maar dan vraag ik u eerst welk overleg ervoor in de plaats komt, want de agenda’s zitten vol. Mijn voorstel is om het statusoverleg over het verbeterprogramma te vervangen door een schriftelijke update en daar een kwartier projectoverleg voor in de plaats te zetten.”',
        rubric: [
          'Vraagt welk overleg vervangen wordt',
          'Stelt een concrete vervanging voor',
          'Maakt de overleglast van de klant bespreekbaar',
        ],
        pushback: {
          lines: [
            '“Mijn mensen zijn het gewend. Ik ga geen overleg schrappen.”',
            '“Ik wil gewoon een extra moment waarop ik jou kan spreken.”',
          ],
          model: '“Prima, dan houden we het bij het bestaande statusoverleg. Mag ik dan de eerste tien minuten voor het project? Dan krijgt u mij wekelijks te spreken zonder dat er een overleg bijkomt. Over twee maanden kijken we of het volstaat.”',
          rubric: [
            'Respecteert de bestaande gewoonte',
            'Biedt een oplossing zonder extra overleg',
            'Plant een moment om te toetsen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom een overleg macht is en hoe je de overleglast van een klant onderzoekt.',
      terms: [
        {
          term: 'Voorzitterschap',
          def: 'De rol van wie een overleg leidt, het ritme bewaakt en zorgt dat het besluiten oplevert.',
        },
        {
          term: 'Voorsorteren',
          def: 'Sleutelfiguren vóór het overleg één-op-één door een voorstel heen nemen.',
        },
        {
          term: 'Overleglast',
          def: 'De tijd die overleggen vragen van de mensen die ze het minst kunnen missen.',
        },
        {
          term: 'Overlegaudit',
          def: 'Een korte reeks vragen waarmee je nagaat wat de overleggen van een team kosten en opleveren.',
        },
      ],
    },
    {
      id: 'pm.formats.workshop',
      gist: 'Een werksessie heeft één doel, levert een zichtbare uitkomst op en haalt de juiste mensen erbij; je ontwerpt haar met doel, uitkomst, deelnemers en agenda.',
      title: 'Wat een werksessie is',
      pre: [
        {
          q: 'Een manager wil “een sessie” met twaalf mensen om de planning te verbeteren. Welke vraag heb je eerst nodig?',
          options: [
            'Hoe lang de sessie mag duren en of ze in de zaal of online is',
            'Welke werkvorm het best past: brainstorm, brown paper of een stemronde',
            'Wat er aan het eind moet liggen en wie dat kan maken',
            'Wie van de twaalf de sessie gaat voorzitten',
          ],
          answer: 'Wat er aan het eind moet liggen en wie dat kan maken',
          why: 'Moet er een nieuwe weekplanning liggen, dan heb je de planners nodig. Moet er een lijst met oorzaken liggen, dan ook de mensen van de vloer. Pas als je dat weet, kun je een werkvorm, een voorzitter en een tijd kiezen.',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie kenmerken van een werksessie',
          teach: [
            'Een werksessie (workshop) verschilt van een overleg op drie punten. Ze heeft één doel, ze levert een zichtbare uitkomst op die je kunt fotograferen, en ze haalt de mensen erbij die de kennis hebben. Ligt er na afloop niets zichtbaars, dan was het een overleg.\n\nUitkomsten zijn bijvoorbeeld een lijst met problemen, een kaart van een proces, een plan of een gekozen volgorde.',
          ],
          why: [
            'Eén doel houdt de aandacht bij één vraag. Een zichtbare uitkomst dwingt de groep iets af te maken. En wie de kennis heeft, kan iets maken dat klopt; zonder hen komt er iets uit waar de praktijk later aan voorbijgaat.',
          ],
          simpler: [
            'Denk aan een buurtklus: je wilt een bankje bouwen, je vraagt de buren die kunnen timmeren, en na de middag staat er een bankje dat je kunt aanraken. Iedereen kan zien dat er iets is gebeurd.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'design',
          model: { id: 'pm.formats.workshop.design', after: 0 },
          title: 'Vier vragen voor het ontwerp',
          teach: [
            'Een sessie ontwerp je met vier vragen. Doel: waarom nu, en wat verandert er door de sessie? Uitkomst: wat ligt er aan het eind? Deelnemers: wie heeft de kennis of moet het straks accepteren? Agenda: blokken met minuten.\n\nBeantwoord ze in die volgorde. Wie met de agenda begint, kiest werkvormen zonder te weten waarvoor.',
          ],
          why: [
            'De vragen sluiten op elkaar aan. Het doel bepaalt de uitkomst, de uitkomst bepaalt wie nodig is, en pas dan weet je hoeveel tijd waarvoor nodig is. Draai je de volgorde om, dan vul je tijd zonder reden.',
          ],
          simpler: [
            'Denk aan een reis plannen. Eerst weet je waar je heen wilt, dan wie er meegaat, en pas dan boek je het vervoer. Boek je eerst de trein, dan reis je misschien naar de verkeerde plek.',
          ],
          ask: [
            'r0',
            'c0',
          ],
        },
        {
          id: 'arc',
          title: 'De boog van elke sessie',
          teach: [
            'Elke sessie heeft dezelfde boog.\n\nOpenen: doel, regels en een korte check-in.\n\nDivergeren (diverge): breed verzamelen zonder te oordelen.\n\nConvergeren (converge): ordenen, kiezen en uitwerken.\n\nAfsluiten: wie doet wat voor wanneer, en een slotronde.',
          ],
          why: [
            'Een groep kan niet tegelijk breed denken en kiezen: oordelen remt nieuwe ideeën. Daarom komt eerst breed verzamelen en dan pas kiezen, met openen en afsluiten eromheen om het te omlijsten.',
          ],
          simpler: [
            'Denk aan koken voor gasten. Eerst leg je alle ingrediënten op het aanrecht zonder te kiezen. Dan bepaal je wat in het gerecht gaat. Aan het eind dek je de tafel en vertel je wie wat doet.',
          ],
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'roles',
          model: { id: 'pm.formats.workshop.roles', after: 1 },
          title: 'Drie rollen in de zaal',
          teach: [
            'Drie rollen. De facilitator leidt het proces en stuurt niet op de inhoud. De eigenaar van de uitkomst (outcome owner) is wie de uitkomst straks gebruikt en erover beslist; die is bij de opening en het slot aanwezig. De scribent (scribe) schrijft zichtbaar op en fotografeert het resultaat.',
            'Eén persoon kan de rollen van facilitator en scribent combineren bij een kleine groep. Facilitator en eigenaar zijn nooit dezelfde persoon.',
          ],
          why: [
            'Wie het proces leidt en wie het resultaat gebruikt, willen iets anders: de een wil vooruitgang, de ander een bruikbaar antwoord. Door de rollen te scheiden blijft het proces eerlijk en de uitkomst bruikbaar.',
            'Leiden en opschrijven kan één persoon aan als de groep klein is. Maar wie leidt én beslist, kan het proces naar zijn eigen antwoord buigen, dus die twee rollen blijven gescheiden.',
          ],
          simpler: [
            'Denk aan een bandrepetitie. De drummer houdt iedereen in de maat, maar kiest niet welk nummer het wordt. De bandleider beslist dat, en iemand neemt de repetitie op zodat de ideeën niet verloren gaan.',
            'Denk aan een klein café waar een medewerker koffie zet en ook afrekent. Dat gaat goed. Maar de eigenaar die ook de gasten laat stemmen op de menukaart, krijgt vanzelf zijn zin.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'agenda',
          title: 'De agenda met minuten',
          model: { id: 'pm.formats.workshop.agenda', after: 0 },
          teach: [
            'De agenda maak je als laatste: blokken met minuten die samen de lengte van de sessie vormen. Tel ze op en vergeet de pauze niet. Laat ruimte voor afsluiten, want daar spreek je eigenaren en data af.',
          ],
          why: [
            'Afsluiten is het blok dat het eerst sneuvelt als divergeren uitloopt. Zonder tijd voor eigenaren en data verdwijnt de uitkomst, dus je rekent het afsluiten vooraf in.',
          ],
          simpler: [
            'Denk aan een uitje plannen met de laatste trein terug. Je rekent van achteren: eerst de terugreis, dan wat er overblijft voor het uitje. Zo voorkom je dat je de trein mist.',
          ],
          example: {
            kind: 'worked',
            text: 'Een werksessie van twee uur bij een netbeheerder over een nieuwe weekroutine voor de werkvoorbereiding.\n\nDoel: een routine afspreken voor de planning van de week. Uitkomst: één pagina met de stappen en per stap een eigenaar. Deelnemers: zes, vier planners, de teamleider en iemand uit het veld. Eigenaar van de uitkomst: de teamleider.\n\nAgenda: 10 minuten openen (doel, regels, check-in); 35 minuten divergeren (wat heeft een goede planningsweek nodig, stil schrijven); 5 minuten pauze; 40 minuten convergeren (clusteren, stappen kiezen en ordenen); 15 minuten afsluiten (een eigenaar per stap, de eerste week afspreken); 15 minuten slotronde. Samen 120 minuten.',
          },
          ask: [
            'r2',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “We houden een sessie. Wat precies, dat zien we dan wel.”',
      recall: [
        {
          q: 'Je gaat een werksessie voorbereiden en moet vier dingen bepalen. In welke volgorde doe je dat?',
          options: [
            'Agenda, deelnemers, doel en uitkomst',
            'Deelnemers, agenda, uitkomst en doel',
            'Doel, uitkomst, deelnemers en agenda',
            'Datum, zaal, deelnemers en agenda',
          ],
          answer: 'Doel, uitkomst, deelnemers en agenda',
          why: 'Je weet eerst waarom je bij elkaar komt en wat er aan het eind moet liggen. Dan zie je wie dat kan maken, en daarna pas hoe je de middag indeelt. Nodig je eerst mensen uit, dan zit misschien de verkeerde groep klaar.',
        },
        {
          q: 'In een werksessie maken planners een nieuwe weekroutine. De teamleider gaat er straks mee werken en beslist erover. Wat vraag je hem in de sessie te doen?',
          options: [
            'De sessie leiden en op de tijd letten',
            'Opschrijven wat de groep bedenkt',
            'Meepraten en de groep laten beslissen',
            'Bij de opening en bij het slot zijn',
          ],
          answer: 'Bij de opening en bij het slot zijn',
          why: 'De teamleider is de eigenaar van de uitkomst. Bij de opening zegt hij wat hij nodig heeft, bij het slot beslist hij. Leidt hij de sessie zelf, dan zegt de groep al snel wat hij wil horen. De begeleider en de eigenaar zijn daarom nooit dezelfde persoon.',
        },
        {
          q: 'Een sessie van drie uur heeft 15 minuten openen, 55 minuten divergeren, 65 minuten convergeren en 20 minuten pauze. Hoeveel tijd blijft er over voor afsluiten?',
          options: [
            '45 minuten',
            '25 minuten',
            '80 minuten',
            '90 minuten',
          ],
          answer: '25 minuten',
          why: '15 + 55 + 65 + 20 = 155 minuten, en 180 − 155 = 25 minuten. Ook de pauze is een blok.',
        },
        {
          q: 'In een werksessie schrijft elk van de zes deelnemers vijf minuten stil ideeën op geeltjes, zonder dat iemand ze beoordeelt. In welk deel van de sessie zit je?',
          options: [
            'Convergeren: de ideeën rangschikken en er dan een kiezen',
            'Divergeren: breed verzamelen, zonder meteen te oordelen',
            'Openen: doel, regels en een korte check-in',
            'Afsluiten: wie doet wat voor wanneer',
          ],
          answer: 'Divergeren: breed verzamelen, zonder meteen te oordelen',
          why: 'Breed verzamelen zonder te oordelen is divergeren; het vergroot het aanbod. Pas daarna ordenen en kiezen (convergeren), en afsluiten met eigenaren en data.',
        },
        {
          q: 'Een werksessie heeft vier delen, van begin tot eind. Koppel elk deel aan wat er dan gebeurt.',
          kind: 'match',
          pairs: [
            [
              'Openen',
              'Doel, regels en een korte check-in',
            ],
            [
              'Divergeren',
              'Breed verzamelen zonder te oordelen',
            ],
            [
              'Convergeren',
              'Ordenen, kiezen en uitwerken',
            ],
            [
              'Afsluiten',
              'Wie doet wat voor wanneer',
            ],
          ],
          why: 'Eerst zorg je dat iedereen weet waarom hij er zit, dan verzamel je breed, dan kies je en tot slot spreek je af wie wat doet. Elk deel heeft een eigen taak.',
        },
        {
          q: 'Een collega noemt zijn weekoverleg een “workshop”. Welke drie dingen moeten kloppen voordat het echt een werksessie is? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Ze draait om het delen van de voortgang van de week',
            'Ze levert een zichtbare uitkomst op die je kunt fotograferen',
            'Ze haalt de mensen erbij die de kennis hebben',
            'Ze eindigt met een agenda voor het volgende overleg',
            'Ze heeft één duidelijk doel',
          ],
          answers: [
            'Ze levert een zichtbare uitkomst op die je kunt fotograferen',
            'Ze haalt de mensen erbij die de kennis hebben',
            'Ze heeft één duidelijk doel',
          ],
          why: 'De mensen die het werk kennen, maken samen iets af. Zonder hen moet je gokken, en met twee doelen komt vaak geen van beide af. Voortgang delen kan in een kort overleg of een bericht. Daar hoef je geen werksessie voor te houden.',
        },
      ],
      practice: [
        {
          q: 'Een collega begint het ontwerp van een sessie met de agenda: welke werkvorm in welk blok. Wat zeg je?',
          options: [
            'Begin bij de zaal; de rest past daar wel in',
            'Begin bij de deelnemers; het doel stellen ze zelf',
            'Begin bij het doel en de uitkomst; daaruit volgt de rest',
            'Begin bij de agenda, dat is het meest praktisch',
          ],
          answer: 'Begin bij het doel en de uitkomst; daaruit volgt de rest',
          why: 'Een leuke werkvorm levert niets op als je niet weet wat er aan het eind moet liggen. Weet je dat wel, dan volgt de rest vanzelf: wie erbij moet zijn, en in welke stappen je er komt.',
        },
      ],
      situation: {
        scene: 'Je werkt bij een maakbedrijf. De afdelingsmanager zegt: “Plan een sessie van twee uur met de hele afdeling, twintig mensen, om het te hebben over de planning.” Je hebt geen doel, geen uitkomst en geen eigenaar.',
        ask: 'Wat zeg je?',
        model: '“Graag. Om er een goede sessie van te maken, wil ik eerst weten wat er na afloop moet liggen, zodat we de goede mensen vragen. Als het een gekozen routine is, passen zes tot acht mensen beter dan twintig. Kunnen we een kwartier bellen om doel en uitkomst op te schrijven?”',
        rubric: [
          'Zegt ja en houdt de vaart erin',
          'Vraagt naar doel en uitkomst voor de deelnemerslijst',
          'Stelt een korte, concrete volgende stap voor',
        ],
        pushback: {
          lines: [
            '“Iedereen moet erbij zijn, anders voelt een deel zich buitengesloten.”',
            '“Ik wil niet dat jij het straks voor mij bepaalt.”',
          ],
          model: '“Dat begrijp ik. We kunnen de uitkomst vooraf aan de hele afdeling sturen en na afloop terugkoppelen, zodat niemand buitengesloten is. U blijft de eigenaar van de uitkomst en beslist erover; ik leid alleen het proces. Zullen we dat zo noteren?”',
          rubric: [
            'Erkent de zorg om buitensluiting',
            'Legt de rolverdeling tussen eigenaar en facilitator uit',
            'Stelt voor dit vast te leggen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een werksessie is, welke vier ontwerpvragen je stelt en welke rollen er zijn.',
      terms: [
        {
          term: 'Facilitator',
          def: 'Degene die een sessie leidt en het proces bewaakt, zonder de inhoud te sturen.',
        },
        {
          term: 'Eigenaar van de uitkomst',
          def: 'Wie de uitkomst van de sessie straks gebruikt en erover beslist.',
        },
        {
          term: 'Scribent',
          def: 'Degene die tijdens de sessie zichtbaar opschrijft en het resultaat fotografeert.',
        },
        {
          term: 'Divergeren',
          def: 'Breed verzamelen van ideeën of punten, zonder ze al te beoordelen.',
        },
        {
          term: 'Convergeren',
          def: 'Ordenen, kiezen en uitwerken van wat bij het divergeren is verzameld.',
        },
      ],
    },
    {
      id: 'pm.formats.brownpaper',
      gist: 'Op een brown paper tekent een groep van zes tot twaalf het proces van links naar rechts, met een zwembaan per rol.',
      title: 'Een brown-papersessie houden',
      pre: [
        {
          q: 'Je wilt met een groep een proces in kaart brengen. Wie nodig je uit?',
          options: [
            'De managers van de betrokken afdelingen, die kennen het proces het best',
            'Iedereen die iets met het proces te maken heeft, ook van andere afdelingen',
            'Eén persoon per rol die het werk in het proces doet, ook wie overdraagt',
            'De planners, want zij voeren het grootste deel van de stappen uit',
          ],
          answer: 'Eén persoon per rol die het werk in het proces doet, ook wie overdraagt',
          why: 'Wie het werk doet, weet hoe het echt gaat. Met één persoon per rol mis je geen stap, en past de groep nog voor de muur. Managers kennen vaak alleen hoe het hoort. Laat je iedereen komen, dan staat de helft te kijken.',
        },
      ],
      parts: [
        {
          id: 'what',
          title: 'Een brown paper',
          teach: [
            'Een brown paper is een lang vel papier van drie tot vijf meter op de muur. De groep tekent met geeltjes het proces van links naar rechts. Eerst de huidige situatie (as-is), later pas de gewenste situatie (to-be). Het is een gangbare werkwijze; er bestaat geen enkele norm voor.',
          ],
          why: [
            'Niemand kent het hele proces, iedereen alleen zijn eigen stuk. Pas als alle stukken op de muur hangen, zie je het geheel. En de gewenste situatie ontwerp je daarna, anders verbeter je een proces dat je nog niet kent.',
          ],
          simpler: [
            'Denk aan een plattegrond van een stad op de muur met stickers. Pas als iedereen zijn eigen buurt erop heeft gezet, zie je hoe de straten samenhangen. Daarna kun je nadenken over een snellere route.',
          ],
          ask: [
            'r5',
            'c0',
          ],
        },
        {
          id: 'bounds',
          title: 'Begin en eind vastleggen',
          teach: [
            'Een proces loopt in het echt door in een ander proces. Daarom leg je vooraf vast waar het begint en eindigt, bijvoorbeeld met de grenzen uit Grenzen trekken met SIPOC in Intake. SIPOC is een tabel die laat zien wat er het proces in- en uitgaat.',
          ],
          why: [
            'Zonder vaste grenzen volgt iedere deelnemer zijn eigen grens. De een plakt stappen van het proces ervoor, de ander van het proces erna, en de kaart wordt eindeloos.',
          ],
          simpler: [
            'Denk aan een bos op papier tekenen zonder af te spreken waar het bos ophoudt. De een tekent de weide erbij, de ander het dorp. Pas met een grens weet iedereen wat erop hoort.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'prep',
          title: 'De voorbereiding',
          teach: [
            'Nodig één persoon per rol uit, bij elkaar zes tot twaalf mensen, ook degene die het werk krijgt en wie het overdraagt. Zorg voor drie tot vijf meter papier, geeltjes in afgesproken kleuren, stiften en tape, en een lege muur. Reserveer drie uur.',
            'Leg uit: we tekenen hoe het nu echt gaat, niet hoe het volgens de procedure hoort.',
          ],
          why: [
            'Elke rol kent alleen zijn eigen stap. Alleen als alle rollen er zijn, sluit de kaart aan op de werkelijkheid; mist een rol, dan blijft er een wit gat. Boven twaalf mensen bereikt niet iedereen meer de muur.',
            'Mensen beschrijven uit gewoonte de procedure, omdat die goed klinkt. Zeg je vooraf dat je de werkelijkheid wilt zien, dan krijgen ze de ruimte om te laten zien wat er echt gebeurt.',
          ],
          simpler: [
            'Denk aan een groep die samen een lange feesttafel dekt: iemand van de keuken, iemand van de zaal, iemand van de bar. Mist een van hen, dan ontbreken de glazen of het bestek.',
            'Denk aan een fotograaf die zegt: lach niet, doe gewoon zoals je normaal doet. Dan zie je hoe iemand er echt uitziet in plaats van hoe hij erbij hoort te staan.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'draw',
          title: 'Het proces tekenen',
          teach: [
            'Loop het proces van links naar rechts. Eén kleur voor stappen, een andere voor problemen en vragen. Geef elke rol een eigen zwembaan (swim lane): een rij per afdeling of rol, onder elkaar. Laat de groep praten en de stappen zelf plakken; jij bewaakt het proces en de volgorde.',
            'Markeer elke overdracht (handover) en elke wachttijd (waiting time), want daar zit vaak het verlies. Een overdracht is het moment waarop werk van de ene rol naar de andere gaat. Een wachttijd is de tijd dat het werk stilligt tot iemand het oppakt.',
          ],
          why: [
            'Met een eigen baan per rol zie je meteen waar het werk de grens tussen twee mensen oversteekt. Kleuren scheiden wat er gebeurt van wat er misgaat, zodat problemen niet tussen de stappen verdwijnen.',
            'Bij een overdracht weet de ontvanger niet alles wat de afzender weet, en het werk ligt stil tot iemand het oppakt. Daar ontstaan fouten en wachttijd, terwijl de stap zelf weinig tijd kost.',
          ],
          simpler: [
            'Denk aan een zwembad met banen: iedereen zwemt in een eigen baan, dus je ziet in één oogopslag wie waar is. Zet je een boei in een andere kleur neer, dan valt meteen op waar het rommelig is.',
            'Denk aan een estafette: het stokje wisselt van hand, en bij de wissel gaat tijd verloren of valt het stokje. De lopers zelf rennen prima. Wie sneller wil, kijkt naar de wissel.',
          ],
          ask: [
            'r0',
            'r2',
            'r4',
          ],
        },
        {
          id: 'validate',
          title: 'Controleren en vastleggen',
          teach: [
            'Valideer met de groep door de hele kaart nog een keer van links naar rechts te lopen: klopt het, mist er iets? Fotografeer de kaart.',
            'Teken de kaart de volgende dag schoon en stuur haar rond; de gewenste situatie volgt in een tweede sessie. Heb je cijfers nodig over doorlooptijd en voorraden, dan komt daarna een waardestroomanalyse: een kaart met meetgetallen per stap.',
          ],
          why: [
            'Wie zijn eigen stap ziet, merkt vaak dat een ander een stap anders beschrijft. Een tweede doorloop laat die verschillen zien zolang iedereen er nog is.',
            'De kaart op de muur is rommelig en blijft in de zaal. Een schone, gedeelde versie maakt van de sessie een bron die ook mensen buiten de zaal kunnen lezen, en je ontwerpt de gewenste situatie met een frisse blik.',
          ],
          simpler: [
            'Denk aan een schrijver die een proefdruk door de redactie laat lezen voor het boek naar de drukker gaat. Iedereen leest het van voor naar achter, en opeens valt een fout of een gat op.',
            'Denk aan een kladblok vol aantekeningen na een bespreking. Pas als je ze overtypt en rondstuurt, kan ook de collega die er niet bij was ermee verder.',
          ],
          example: {
            kind: 'worked',
            text: 'Een brown-papersessie bij een netbeheerder over de werkvoorbereiding van storingsherstel. Tien mensen: vier planners, twee monteurs, een werkvoorbereider, een inkoper, de teamleider en iemand van de klantenservice. Vier meter papier, gele geeltjes voor stappen, roze voor problemen.\n\nAgenda van 180 minuten: 15 openen, 15 grenzen en regels, 70 stappen plakken, 10 pauze, 30 problemen en vragen, 25 valideren, 15 afsluiten.\n\nResultaat: 23 stappen, 7 overdrachten en 4 plekken waar het werk wacht op een handtekening. Je tekent het de volgende dag schoon, stuurt het rond, en plant de sessie over de gewenste situatie.',
          },
          ask: [
            'r1',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Zo gaat het nooit in de praktijk. Dit is hoe het in de procedure staat.”',
      recall: [
        {
          q: 'Een groep heeft haar werk met geeltjes op een groot vel papier gezet, met een eigen strook per afdeling. Er hangen 24 stappen. Waar kijk je extra goed, omdat werk daar vaak vastloopt zonder dat iemand het opschrijft?',
          options: [
            'Bij de stappen aan het begin en het eind van het proces',
            'Waar werk naar een andere strook gaat, en waar het blijft liggen',
            'Bij de stappen waar iemand het langst mee bezig is',
            'Bij de stappen waar de groep al problemen bij heeft geplakt',
          ],
          answer: 'Waar werk naar een andere strook gaat, en waar het blijft liggen',
          why: 'Tussen twee afdelingen denkt ieder dat de ander aan zet is, en dan ligt het werk stil. Omdat niemand er iets doet, vergeet de groep het op te schrijven. Een lange stap kan gewoon nodig zijn, en geplakte problemen zie je al.',
        },
        {
          q: 'Je brown-papersessie van drie uur loopt af en de huidige situatie hangt op de muur. Wat doe je als laatste, nog in de sessie zelf?',
          hint: 'Bedenk wat alleen nog kan zolang deze mensen in de zaal zijn.',
          options: [
            'De kaart van links naar rechts samen nog eens doorlopen en daarna fotograferen',
            'Meteen de gewenste situatie tekenen, terwijl iedereen er nog is',
            'De kaart schoontekenen en direct aan de sponsor laten zien',
            'De kaart opgerold meegeven aan de teamleider als vaste eigenaar van het proces',
          ],
          answer: 'De kaart van links naar rechts samen nog eens doorlopen en daarna fotograferen',
          why: 'Zolang iedereen er is, kan iemand zeggen: “Deze stap klopt niet.” Morgen moet je daarvoor weer iedereen bellen. Met de foto teken je de kaart later netjes over. Hoe het beter kan, bespreek je in een volgende sessie.',
        },
        {
          q: 'Een groep zet haar werkproces met briefjes op een groot vel papier aan de muur, een briefje per stap. Een monteur zegt: “Bij deze stap gaat het vaak mis, het formulier is onduidelijk.” Hoe zet je dat op het papier?',
          options: [
            'Een briefje in de stappenkleur, als volgende stap in dezelfde baan',
            'Een briefje in de probleemkleur, geplakt in een lijst aan het eind van het proces',
            'Een briefje in de probleemkleur, geplakt naast de stap waar het om gaat',
            'Een briefje in de probleemkleur, geplakt over de stap die vaak misgaat',
          ],
          answer: 'Een briefje in de probleemkleur, geplakt naast de stap waar het om gaat',
          why: 'Stappen krijgen één kleur, problemen en vragen een andere. Naast zijn stap blijft het probleem zichtbaar en het proces zelf leesbaar. In een aparte lijst raakt de koppeling met de stap weg; eroverheen verdwijnt de stap.',
        },
        {
          q: 'Je wilt met een groep aan de muur tekenen hoe een aanvraag nu door het bedrijf loopt. Zeven functies werken eraan mee. Wie nodig je uit?',
          options: [
            'Van elke functie de teamleider, want die heeft het overzicht',
            'Van elke functie drie mensen, zodat je niets over het hoofd ziet',
            'De twee mensen die het hele proces het langst kennen',
            'Van elke functie iemand die het werk zelf doet',
          ],
          answer: 'Van elke functie iemand die het werk zelf doet',
          why: 'Teamleiders weten vaak hoe het hoort, maar niet hoe het vandaag echt gaat. Twee oude rotten kennen hun eigen stuk goed, en van de andere functies missen er dan vijf. Met drie per functie heb je er 21: de helft staat achteraan te praten. Een groep van zes tot twaalf past rond de muur.',
        },
        {
          q: 'Een groep tekent haar werkproces op een groot vel papier aan de muur (brown paper). Koppel elk woord dat je daarbij gebruikt aan wat het betekent.',
          kind: 'match',
          pairs: [
            [
              'Zwembaan',
              'Een rij op de kaart per afdeling of rol',
            ],
            [
              'Overdracht',
              'Het moment waarop werk van de ene rol naar de andere gaat',
            ],
            [
              'Wachttijd',
              'De tijd dat het werk stilligt tot iemand het oppakt',
            ],
            [
              'Huidige situatie',
              'Hoe het proces nu echt verloopt',
            ],
          ],
          why: 'Met een rij per rol zie je meteen waar het werk van de een naar de ander gaat. Juist daar blijft het vaak liggen, dus schrijf je de wachttijd erbij. Teken je hoe het zou moeten gaan in plaats van hoe het nu gaat, dan verdwijnt dat wachten uit beeld.',
        },
        {
          q: 'Je begeleidt een groep die op een lang vel aan de muur haar eigen werkproces plakt: een brown paper. De manager doet vijf voorstellen. Welke neem je over? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            '“Eerst hoe het nu gaat, daarna pas hoe het moet worden”',
            '“Begin met het ideaal, dan is de groep gemotiveerd”',
            '“Pas de aanpak aan als dat beter is voor deze groep”',
            '“Plak de stappen van links naar rechts”',
            '“Plak jij de stappen, dan blijft het tempo erin”',
          ],
          answers: [
            '“Eerst hoe het nu gaat, daarna pas hoe het moet worden”',
            '“Pas de aanpak aan als dat beter is voor deze groep”',
            '“Plak de stappen van links naar rechts”',
          ],
          why: 'Plakt de groep eerst hoe het nu gaat, dan ziet ze zelf waar het hapert. Van links naar rechts volg je het werk in de tijd. Laat de groep zelf plakken, want dan verbeteren mensen elkaar. Er is geen officiële norm, dus aanpassen mag.',
        },
        {
          q: 'Een groep tekent op de muur hoe een aanvraag loopt. Na een uur hangt er ook werk van Verkoop en van Inkoop, en de tekening groeit nog steeds. Wat had je het best anders gedaan?',
          options: [
            'De eerste en de laatste stap vooraf opgehangen',
            'Een hele dag uitgetrokken in plaats van een paar uur',
            'Een kleinere groep gevraagd, dan is er minder discussie',
            'De procedure erbij gepakt en die samen nagetekend',
          ],
          answer: 'De eerste en de laatste stap vooraf opgehangen',
          why: 'Een proces loopt in het echt gewoon door in het volgende. Geef je geen grens, dan kiest ieder zijn eigen. Met meer tijd wordt de tekening dan alleen maar groter. Natekenen van de procedure houdt het klein, maar dan zie je niet hoe het echt gaat.',
        },
      ],
      practice: [
        {
          q: 'Een groep plakt op de muur hoe hun werk loopt. Een deelnemer zegt: “Zo werkt het niet goed. Laten we meteen plakken hoe we het willen hebben.” Wat zeg je?',
          options: [
            '“Goed idee, dan kan de groep daar vandaag al mee aan de slag gaan.”',
            '“We plakken ze naast elkaar, op twee muren. Dat scheelt ons een hoop tijd.”',
            '“Eerst hoe het nu echt gaat. Hoe het moet worden, komt een andere keer.”',
            '“Akkoord, want hoe het nu gaat weten we hier met elkaar wel zo ongeveer.”',
          ],
          answer: '“Eerst hoe het nu echt gaat. Hoe het moet worden, komt een andere keer.”',
          why: 'Vaak kent ieder alleen zijn eigen stuk en verrast het geheel de groep. Pas dan zie je wat er beter moet. Teken je meteen het ideaal, dan los je misschien een probleem op dat er niet is, en blijft het echte probleem bestaan.',
        },
      ],
      situation: {
        scene: 'Je leidt een brown-papersessie bij een maakbedrijf. Na een uur zegt de teamleider: “Zo gaat het niet echt. Dat stuk van de planning wordt anders gedaan.” Een planner antwoordt dat het wel zo gaat.',
        ask: 'Wat doe je op dat moment?',
        model: '“Het lijkt erop dat jullie het verschillend zien. Mag ik beide versies op de kaart zetten, de ene met geel en de andere met een tweede kleur, met erbij wie het zo doet? Dan kijken we straks hoe vaak elk voorkomt, en waar het verschil zit.”',
        rubric: [
          'Maakt het verschil zichtbaar zonder te kiezen',
          'Zet beide versies op de kaart',
          'Stelt voor te kijken hoe vaak elk voorkomt',
        ],
        pushback: {
          lines: [
            '“Dit kost tijd. Wij moeten gewoon één versie hebben.”',
            '“Als het niet klopt, is dat jullie fout, niet de mijne.”',
          ],
          model: '“Ik neem dat serieus. We werken de twee versies nu niet uit; ze erop zetten kost twee minuten. Het gaat niet om schuld, maar om zien wat er echt gebeurt. Als we één versie kiezen terwijl er twee zijn, mist de verbetering later de helft van het werk.”',
          rubric: [
            'Neemt de tijdsdruk serieus',
            'Haalt de schuldvraag weg',
            'Legt het risico uit van één versie kiezen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een brown-papersessie voorbereidt en leidt.',
      terms: [
        {
          term: 'Brown paper',
          def: 'Een lang vel papier op de muur waarop een groep met geeltjes een proces van links naar rechts tekent.',
        },
        {
          term: 'Huidige situatie',
          def: 'Hoe het proces nu echt loopt, ook waar dat afwijkt van de procedure.',
        },
        {
          term: 'Gewenste situatie',
          def: 'Hoe het proces na de verbetering moet lopen; volgt na de huidige situatie.',
        },
        {
          term: 'Overdracht',
          def: 'Het moment waarop werk van de ene afdeling of persoon naar de andere gaat.',
        },
        {
          term: 'Zwembaan',
          def: 'Een rij op de kaart voor één afdeling of rol, zodat je ziet wie wat doet.',
        },
        {
          term: 'Wachttijd',
          def: 'De tijd dat werk ligt te wachten tot iemand het oppakt, bijvoorbeeld op een handtekening.',
        },
      ],
    },
    {
      id: 'pm.formats.design',
      gist: 'Een sessie ontwerp je met afwegingen over groepsgrootte, duur en zaal of online, en je lost het tweerollenprobleem op door iemand anders te laten faciliteren.',
      title: 'Ontwerpkeuzes voor een sessie',
      pre: [
        {
          q: 'Een proces wordt door 18 mensen op drie vestigingen uitgevoerd, twee uur reizen van elkaar. De sponsor wil dat ze het samen in één zaal op een groot vel aan de muur tekenen. Wat is het grootste probleem?',
          hint: 'Leg de getallen uit de vraag naast wat een groep aan één muur aankan.',
          options: [
            'Het papier van drie tot vijf meter is te kort voor drie vestigingen',
            'Eén muur trekt zes tot twaalf mensen en de groep moet ervoor reizen',
            'De sponsor kan bij één vestiging de opening doen, niet bij de rest',
            'Er is te weinig tijd om de kaart dezelfde dag schoon te tekenen',
          ],
          answer: 'Eén muur trekt zes tot twaalf mensen en de groep moet ervoor reizen',
          why: 'Eén muur trekt zes tot twaalf mensen; een grotere groep valt in subgroepen of in stilte, en de reistijd komt erbij. Papierlengte en schoontekenen zijn geen knelpunt.',
        },
      ],
      parts: [
        {
          id: 'size',
          title: 'Groepsgrootte, duur en voorwerk',
          teach: [
            'Een sessie is een reeks afwegingen. Groepsgrootte: zes tot twaalf werkt rond één muur; meer mensen betekent subgroepen of twee sessies. Duur: houd één blok tot ongeveer drie uur; beter twee korte sessies dan één van zes uur. De kosten reken je in persoonsuren: deelnemers maal uren.',
            'Voorwerk (pre-work): een korte taak vooraf, bijvoorbeeld elk de eigen stappen op geeltjes, scheelt tijd in de zaal maar wordt niet door iedereen gedaan.',
          ],
          why: [
            'Rond een muur bereikt iedereen het papier en hoort iedereen elkaar. Bij een grotere groep praten sommigen niet meer mee. Na enkele uren neemt de concentratie af, en werk dat dan nog volgt, wordt minder goed.',
            'Wat iedereen alleen kan, hoeft niet in de zaal. Maar voorwerk dat niet iedereen doet, geeft een ongelijk startpunt, dus reken er in je planning niet blind op.',
          ],
          simpler: [
            'Denk aan een gezelschapsspel: aan een gewone tafel doet iedereen mee, bij een veel te grote groep zwijgen sommigen. En na een hele dag spelen is iedereen moe, twee kortere avonden werken beter.',
            'Denk aan een leesclub waar iedereen het hoofdstuk thuis leest. Op de avond kan het gesprek meteen beginnen. Maar heeft een deel het niet gelezen, dan moet er toch iets worden uitgelegd.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'remote',
          title: 'Zaal, online of hybride',
          teach: [
            'Een online sessie (remote session) draait op een digitaal whiteboard met timer en stemmen, bijvoorbeeld Miro of Mural (geen aanbeveling), in blokken van hooguit 90 minuten. Je hebt dan iemand nodig die de tool bedient. Bij een hybride sessie zit iedereen op een eigen scherm.',
            'De sponsor in de zaal toont belang en versnelt besluiten; erbuiten praten mensen vrijer. Laat de sponsor openen en bij het slot terugkomen.',
          ],
          why: [
            'Achter een scherm verslapt de aandacht sneller dan in een zaal, en een tool bedienen vraagt zelf aandacht. Korte blokken en een aparte bediener houden de sessie op gang.',
            'Een sponsor die aanwezig is, laat zien dat het ertoe doet en kan meteen beslissen. Maar mensen zwijgen vaak over wat de baas niet wil horen, dus zijn aanwezigheid kan de eerlijkheid dempen.',
          ],
          simpler: [
            'Denk aan een online les van een hele dag: na een tijdje kijkt iedereen weg. Een korte les met een hulpje dat het scherm deelt en de chat bijhoudt, houdt de groep erbij.',
            'Denk aan een familiediner waar opa een toost uitbrengt en dan weggaat. Iedereen weet dat het ertoe doet, en praat daarna vrijer zonder dat hij meeluistert.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'tworole',
          title: 'Facilitator en deskundige tegelijk',
          teach: [
            'Het tweerollenprobleem (two-role problem): je bent facilitator én inhoudelijk deskundige, en stuurt dan zonder het te merken. Los het op door iemand anders te laten faciliteren, of door hardop te zeggen wanneer je even uit de rol stapt om inhoud in te brengen. Gebruik het niet om je eigen antwoord door te drukken.',
          ],
          why: [
            'Wie veel weet, heeft een mening en laat die ongemerkt doorklinken in vragen en volgorde. De groep volgt een deskundige dan eerder dan het eigen idee. Hardop benoemen maakt zichtbaar wanneer je als deskundige spreekt.',
          ],
          simpler: [
            'Denk aan een gids die ook zelf wil kiezen waar de wandeling heen gaat. Hij stuurt de groep naar zijn favoriete pad zonder dat iemand het ziet. Zegt hij: nu loop ik even als gewone wandelaar mee, dan weet iedereen waar hij staat.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'format',
          title: 'Het juiste sessieformat',
          teach: [
            'Het sessieformat (session format) kies je voor de situatie. Brown paper past niet bij te veel mensen, een proces van vijf stappen, een groep die alleen online kan, of gevoelige gegevens over personen. Gebruik dan een digitaal bord, een gesprek of anonieme cijfers.',
            'Beschrijven twee mensen een ander proces? Kies niet wie gelijk heeft. Zet beide versies op de kaart in twee kleuren, vraag hoe vaak elke voorkomt en ga zo nodig kijken op de vloer.',
          ],
          why: [
            'Een brown paper werkt dankzij de muur, de geeltjes en een groep van het juiste formaat. Ontbreekt een van die voorwaarden, dan werkt het middel niet en kies je een ander.',
            'Wie kiest, maakt de verliezer onzichtbaar en de kaart armer. Beide versies tonen en tellen hoe vaak ze voorkomen laat de werkelijkheid beslissen, niet de hoogste of de luidste stem.',
          ],
          simpler: [
            'Denk aan een klusser die niet elke klus met een hamer doet. Voor een kleine schroef pakt hij de schroevendraaier. Past het gereedschap niet bij het werk, dan gaat er iets stuk.',
            'Denk aan twee strandwachten die het oneens zijn over welk stuk strand het drukst is. Je kiest niet wie gelijk heeft: je telt de badgasten per stuk en loopt zo nodig zelf over het strand.',
          ],
          example: {
            kind: 'faded',
            text: 'Een proces voor het plannen van onderhoud wordt uitgevoerd door 18 mensen op drie vestigingen, zes per vestiging. De sponsor wil “een sessie waarin we het proces vastleggen en verbeteren”. Reistijd tussen de vestigingen is twee uur. Een van de vestigingen werkt in ploegen. Je bent zelf ook deskundige over het systeem waarin het onderhoud wordt vastgelegd.',
            ask: 'Kies groepsgrootte, vorm, aantal sessies en rollen. Wat doe je met jezelf als deskundige?',
            reveal: 'Niet één grote sessie. Drie lokale brown-papersessies van zes mensen op de eigen vestiging, op een tijdstip dat bij de ploegen past, elk drie uur. Daarna één online sessie van 90 minuten met twee of drie vertegenwoordigers per vestiging om de drie kaarten op een digitaal bord naast elkaar te leggen en de verschillen te bespreken.\n\nRollen: iemand van elke vestiging scribent; jij faciliteert de online sessie en laat de lokale sessies door de teamleiders leiden na een korte instructie, zodat je niet je eigen antwoord stuurt. De sponsor opent de online sessie en komt voor het slot terug.',
          },
          ask: [
            'r3',
            'r4',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dan houden we gewoon één grote sessie met iedereen.”',
      recall: [
        {
          q: 'Je faciliteert een sessie over het onderhoudsproces en kent het systeem daarvan beter dan iedereen in de zaal. Waar loop je risico op?',
          options: [
            'Dat de deelnemers jou als neutraal ervaren en daardoor te weinig zeggen',
            'Dat de sponsor en jij een eigen doel met de sessie hebben',
            'Dat je de groep naar jouw antwoord stuurt, zonder het te merken',
            'Dat twee deelnemers tegelijk het woord willen en de rest zwijgt',
          ],
          answer: 'Dat je de groep naar jouw antwoord stuurt, zonder het te merken',
          why: 'Wie facilitator en deskundige is, voegt onbedoeld eigen antwoorden toe in plaats van het proces te leiden: het tweerollenprobleem. Laat iemand anders faciliteren of zeg hardop wanneer je uit de rol stapt.',
        },
        {
          q: 'Tien collega’s werken in drie landen en kunnen alleen online samenkomen. Hoe breng je het proces van hun werk het best in kaart?',
          options: [
            'Op een digitaal bord, in online blokken van hooguit 90 minuten',
            'Op papier in één zaal, waarbij de online collega’s via een camera meekijken',
            'Met een vragenlijst per afdeling, waarna jij zelf de kaart tekent',
            'Met tien losse interviews, waarna jij één kaart opstelt',
          ],
          answer: 'Op een digitaal bord, in online blokken van hooguit 90 minuten',
          why: 'Op een digitaal bord kan iedereen zelf stappen plakken en verschuiven, in welk land ook. Je houdt het kort, want online raakt de aandacht sneller op. Met een camera kijken de anderen vooral toe. Teken jij de kaart zelf, dan ontdekt de groep niet samen waar het misgaat.',
        },
        {
          q: 'Je hebt deelnemers gevraagd vooraf hun eigen processtappen op te schrijven. Hoe plan je het begin van de sessie?',
          options: [
            'Houd een kort schrijfmoment, zodat wie zonder briefjes komt ook mee kan doen',
            'Begin direct met plakken, zodat wie de taak deed niet hoeft te wachten',
            'Laat de voorbereiders beginnen, zodat de rest bij hen kan afkijken',
            'Neem de meegebrachte briefjes als de volledige lijst en begin meteen met ordenen',
          ],
          answer: 'Houd een kort schrijfmoment, zodat wie zonder briefjes komt ook mee kan doen',
          why: 'Er is altijd iemand die er niet aan toe kwam. Schrijft iedereen eerst een paar minuten, dan heeft ook hij iets om op te plakken, en vullen de anderen hun briefjes aan. Begin je meteen, dan mis je zijn stappen.',
        },
        {
          q: 'In de brown-papersessie beschrijven een planner en een werkvoorbereider dezelfde stap verschillend en geen van beiden geeft toe. Wat doe je?',
          options: [
            'Je laat de hoogste in rang kiezen, dan is het meteen duidelijk',
            'Je laat de groep stemmen en volgt de meerderheid',
            'Je stopt de sessie tot die twee collega’s het onderling eens zijn',
            'Je zet beide versies op de kaart en vraagt hoe vaak elke voorkomt',
          ],
          answer: 'Je zet beide versies op de kaart en vraagt hoe vaak elke voorkomt',
          why: 'Beide versies zichtbaar maken laat zien waar het verschil zit, zonder dat iemand gezichtsverlies lijdt. Kies je zelf een winnaar, dan beslis je over inhoud die jij niet kent.',
        },
        {
          q: 'Je wilt een groep samen met geeltjes op een groot vel aan de muur laten plakken hoe hun werk loopt. In welke situaties kies je beter iets anders? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'De sponsor wil de sessie openen met een kort verhaal',
            'Er komen dertig mensen naar één muur',
            'Het werk bestaat uit vijf simpele stappen die de groep al kent',
            'Er werken zeven verschillende functies aan mee',
            'De groep zit thuis en komt online bij elkaar',
          ],
          answers: [
            'Er komen dertig mensen naar één muur',
            'Het werk bestaat uit vijf simpele stappen die de groep al kent',
            'De groep zit thuis en komt online bij elkaar',
          ],
          why: 'Met dertig mensen kan de helft niet bij de muur. Vijf bekende stappen schrijf je in tien minuten zelf op, dus dan is een sessie zonde van de tijd. En wie thuis zit, kan niets plakken: daarvoor is er een digitaal bord.',
        },
        {
          q: 'Je bereidt een werksessie voor en loopt tegen iets aan. Koppel elke situatie aan de aanpassing die helpt.',
          kind: 'match',
          pairs: [
            [
              'Een groep van veertien mensen',
              'Laat ze in kleine groepjes werken',
            ],
            [
              'Een sessie die zes uur zou duren',
              'Verdeel het programma over twee dagen',
            ],
            [
              'Deelnemers in drie landen',
              'Werk online, op een digitaal bord',
            ],
            [
              'Jij bent ook de deskundige',
              'Vraag een ander om de sessie te leiden',
            ],
          ],
          why: 'In een groep van veertien zegt een deel niets, en na een paar uur is de aandacht weg. Weet je zelf veel van het onderwerp, dan ga je al snel antwoorden geven. Dan kun je beter meedoen dan de sessie leiden.',
        },
      ],
      practice: [
        {
          q: 'Je plant een online sessie van vier uur voor tien mensen op een digitaal bord. Wat doe je het best?',
          options: [
            'Je laat hem in één blok lopen met een korte pauze',
            'Je doet de sessie zelf en bedient ook de tool, zonder iemand erbij',
            'Je kort hem in tot twee blokken zonder pauze',
            'Je knipt hem in blokken van hooguit 90 minuten met iemand voor de tool',
          ],
          answer: 'Je knipt hem in blokken van hooguit 90 minuten met iemand voor de tool',
          why: 'Vier uur naar een scherm kijken houdt niemand vol. Hoort iemand anders waar de knoppen zitten, dan kun jij naar de groep luisteren. Doe je alles zelf, dan mis je wie er afhaakt.',
        },
      ],
      situation: {
        scene: 'Je wordt gevraagd een proces te laten vastleggen waarbij de sponsor zelf in de zaal wil zitten. Je weet dat de medewerkers dan minder vrij praten, omdat hun afdeling vaak de schuld krijgt van vertragingen.',
        ask: 'Wat stel je de sponsor voor?',
        model: '“Uw aanwezigheid laat zien dat dit belangrijk is. Mag ik voorstellen dat u de sessie opent met wat u wilt bereiken en daarna vertrekt? U komt terug voor het slot, als de groep laat zien wat ze gevonden heeft. Dan praten de mensen vrij en hoort u het resultaat meteen.”',
        rubric: [
          'Erkent de waarde van de aanwezigheid van de sponsor',
          'Stelt een rol voor bij opening en slot',
          'Beschermt de openheid van de groep',
        ],
        pushback: {
          lines: [
            '“Ik wil weten wat ze echt zeggen. Ik ga niet weg.”',
            '“Als ze iets te verbergen hebben, wil ik dat weten.”',
          ],
          model: '“Dat begrijp ik. Wat ze zeggen laat ik u zien als geordende kaart, zonder namen; dat is meer dan u hoort als u erbij zit, want dan houden ze zich in. Als u toch wilt blijven, zou ik u vragen alleen te luisteren en niet te reageren. Welke van de twee wilt u?”',
          rubric: [
            'Neemt de behoefte aan inzicht serieus',
            'Biedt twee concrete opties',
            'Legt het effect op openheid uit',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je voor een situatie de groepsgrootte, de vorm en de rollen van een sessie kiest.',
      terms: [
        {
          term: 'Tweerollenprobleem',
          def: 'Facilitator en inhoudelijk deskundige tegelijk zijn, waardoor je de groep onbedoeld stuurt.',
        },
        {
          term: 'Voorwerk',
          def: 'Een korte taak die deelnemers vóór de sessie doen, zodat er in de zaal tijd overblijft.',
        },
        {
          term: 'Online sessie',
          def: 'Een sessie op afstand, meestal op een digitaal bord met timer en stemfunctie.',
        },
        {
          term: 'Sessieformat',
          def: 'De vorm van een sessie die je kiest voor de situatie, zoals brown paper, digitaal bord of gesprek.',
        },
      ],
    },
    {
      id: 'pm.formats.facilitation',
      gist: 'Faciliteren begint met het contracteren van de uitkomst met de sponsor; je blijft neutraal over het antwoord en zorgt dat de uitkomst een eigenaar heeft.',
      title: 'Faciliteren als vak',
      pre: [
        {
          lintOk: 'Naar bezwaren vragen is een goede voorbereiding; hier komt het voor de vraag wat open is.',
          q: 'Een sponsor vraagt: “Kun je een sessie leiden waarin iedereen het eens wordt met mijn plan?” Je weet nog niet of zijn plan al helemaal vaststaat. Wat vraag je hem eerst?',
          options: [
            '“Welke bezwaren verwacht u, zodat ik me kan voorbereiden?”',
            '“Wie is er het meest op tegen, zodat ik die eerst spreek?”',
            '“Hoeveel tijd is er, zodat ik er vragen bij kan plannen?”',
            '“Wat kan er in het plan nog veranderen door de sessie?”',
          ],
          answer: '“Wat kan er in het plan nog veranderen door de sessie?”',
          why: 'Staat alles vast, dan is het een presentatie en noem je het zo. Mag de groep nog kiezen hoe het ingevoerd wordt, dan is een sessie nuttig. Bezwaren en tegenstanders verkennen helpt daarna, maar begin je daarmee, dan help je een plan verkopen en voelt de groep zich voor de gek gehouden.',
        },
      ],
      parts: [
        {
          id: 'contract',
          model: { id: 'pm.formats.facilitation.contract', after: 0 },
          title: 'Eerst een contract',
          teach: [
            'Faciliteren begint voor de sessie met een contract. Spreek met de sponsor af waar de sessie over gaat; dat heet uitkomst contracteren (contracting the outcome): wat staat vast, wat is open, wat gebeurt er met de uitkomst en wie beslist. Leg het op een pagina vast. Staat alles vast, dan is het geen werksessie maar een presentatie, en noem je het zo.',
          ],
          why: [
            'Een groep die denkt mee te beslissen terwijl alles al vaststaat, voelt zich bedrogen en haakt af. Vooraf vastleggen wat open is, geeft de sponsor en de groep dezelfde verwachting.',
          ],
          simpler: [
            'Denk aan een stel dat de keuken laat verbouwen en de kinderen om hun mening vraagt. Zijn de kastjes al besteld, zeg dat dan. Mogen ze nog de kleur kiezen, vraag dat dan, en zeg wie het laatste woord heeft.',
          ],
          ask: [
            'r0',
            'r5',
          ],
        },
        {
          id: 'neutral',
          title: 'Neutraal blijven',
          teach: [
            'Neutraliteit (neutrality) betekent dat je het proces leidt en het antwoord niet stuurt. Je kunt dat breken met een sturende vraag, een eigen geeltje, of de volgorde waarin je mensen aan het woord laat. Heb je een belang, zeg het of draag de sessie over.',
          ],
          why: [
            'Een groep leest elk signaal van de leider. Een vraag met een voorkeur erin of de volgorde van de sprekers geeft het antwoord weg, en dan volgt de groep jou in plaats van het eigen idee.',
          ],
          simpler: [
            'Denk aan een quizmaster die bij een vraag net iets te lang naar het juiste antwoord kijkt. De kandidaten merken het en kiezen dat antwoord. Het spel is niet meer eerlijk, zonder dat iemand het zegt.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'iaf',
          title: 'Een kader voor je vak',
          teach: [
            'De IAF-competenties van de International Association of Facilitators noemen zes gebieden: samenwerkende klantrelaties opbouwen, passende groepsprocessen plannen, een deelnemende omgeving scheppen en vasthouden, de groep naar passende en bruikbare uitkomsten leiden, vakkennis opbouwen en onderhouden, en een positieve professionele houding voorleven. Gebruik ze als checklist voor je eigen praktijk.',
          ],
          why: [
            'Met een lijst gebieden kun je per gebied nagaan of je het doet, in plaats van op gevoel te oordelen. Zo zie je ook waar je zelf blinde vlekken hebt, zonder dat een ander je beoordeelt.',
          ],
          simpler: [
            'Denk aan een rij-instructeur met een lijst waarop staat wat je moet kunnen: invoegen, parkeren, remmen. Aan zo’n lijst controleer je jezelf, ook als de examinator niet naast je zit.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'safety',
          title: 'Veiligheid bij een eerlijke kaart',
          teach: [
            'Een eerlijke procesbeschrijving maakt teams kwetsbaar: overdrachten, wachttijden en omwegen wijzen snel naar mensen. Weeg wie voor de eerlijkheid betaalt. Zorg voor psychologische veiligheid (psychological safety): het gevoel dat je risico mag nemen zonder afgestraft te worden. Dat doe je met regels: het gaat over het proces, niet over personen, er staan geen namen in de uitkomst en vooraf is afgesproken wie het papier straks ziet.',
          ],
          why: [
            'Wie vreest dat een fout aan zijn naam blijft hangen, laat die liever weg. Regels die personen buiten de kaart houden, halen die angst weg, en dan komt het echte proces op tafel.',
          ],
          simpler: [
            'Denk aan een klas waar niemand durft te vertellen wat er misgaat, omdat de namen in het verslag komen. Zeg je vooraf dat het over de klas gaat en niet over wie, dan komt er opeens veel op tafel.',
          ],
          ask: [
            'r6',
          ],
        },
        {
          id: 'owner',
          title: 'Wie bezit de uitkomst',
          teach: [
            'Wie bezit de uitkomst erna? Een uitkomst zonder eigenaar sterft. Noem de eigenaar vooraf en spreek af wanneer die terugkomt met een antwoord.',
            'Wanneer haal je een externe facilitator? Als jij zelf deel van het probleem bent, als je de inhoud te goed kent om neutraal te blijven, of als de hiërarchie of de spanning (een reorganisatie, een conflict) te hoog is. Dan is een buitenstaander veiliger voor iedereen.',
          ],
          why: [
            'Een uitkomst is pas klaar als iemand er iets mee doet. Zonder eigenaar is niemand verantwoordelijk, en verwatert elk idee in de drukte van het werk.',
            'Wie zelf bij het probleem hoort of de inhoud te goed kent, kan niet neutraal blijven, hoe goed hij het ook bedoelt. Een buitenstaander heeft geen belang en wordt makkelijker vertrouwd.',
          ],
          simpler: [
            'Denk aan een plant die je bij je buren achterlaat tijdens de vakantie. Zonder duidelijke afspraak wie hem water geeft, staat hij straks dor in de zon.',
            'Denk aan een ruzie tussen buren waar je zelf ook belang bij hebt. Hoe eerlijk je ook bent, ze vertrouwen je niet. Een buitenstaander zonder belang kan wel de ruzie beoordelen.',
          ],
          example: {
            kind: 'faded',
            text: 'Een sponsor bij een maakbedrijf vraagt je een workshop te leiden die “het nieuwe organogram bevestigt”. De directie heeft het organogram al vastgesteld. Er zijn 25 medewerkers uitgenodigd. De sponsor zegt: “Het moet vooral het gevoel geven dat ze er deel van waren.”',
            ask: 'Wat spreek je af voordat je ja zegt?',
            reveal: 'Vraag wat nog open is. Het organogram staat vast; dat noem je dan ook zo. Wat wel open kan zijn is de invoering: de overgang, de taakverdeling in de teams, wat mensen nodig hebben. Voorstel: een sessie over “hoe voeren we de nieuwe indeling in”, met een uitkomst en een eigenaar, in plaats van een workshop die bevestigt.\n\nLeg vast wat er met de uitkomst gebeurt, wie beslist en wanneer de sponsor terugkoppelt. Als de sponsor volhoudt dat alleen bevestiging gewenst is, bied je een informatiebijeenkomst aan en weiger je de naam workshop. Zo voorkom je schijninspraak: mensen om meningen vragen terwijl de uitkomst al vaststaat.',
          },
          ask: [
            'r2',
            'r4',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Doe maar een sessie, dan komt er vanzelf draagvlak.”',
      recall: [
        {
          q: 'Een sponsor vraagt je een sessie met 25 medewerkers te leiden, “vooral zodat ze zich betrokken voelen”. Na zijn vorige sessie hoorde niemand meer iets over de ideeën. Wat spreek je dit keer af voordat je ja zegt?',
          options: [
            'Waar de groep over meedenkt, en wie met de uitkomst iets beslist',
            'Welke werkvormen passen, en wie de kleine groepen begeleidt',
            'Wie er wordt uitgenodigd, en hoeveel tijd ze ervoor krijgen',
            'Welke ideeën hij zelf al heeft, en waar jij die laat terugkomen',
          ],
          answer: 'Waar de groep over meedenkt, en wie met de uitkomst iets beslist',
          why: 'Betrokken voelt iemand zich pas als zijn idee ergens terechtkomt. Dus moet vooraf vaststaan wat open is, wie beslist en wat er met de uitkomst gebeurt. De deelnemers en werkvormen kies je daarna: die hangen af van wat er te kiezen valt.',
        },
        {
          q: 'Je begeleidt een sessie waarin een groep uit drie opties kiest. Bij optie B krijgt jouw bureau een vervolgopdracht. De groep weet dat niet. Wat doe je?',
          options: [
            'Je houdt het voor je en vraagt op de drie opties even lang door',
            'Je plakt je eigen voorkeur als geeltje tussen die van de groep',
            'Je zegt het vooraf en vraagt of de groep jou als leider wil',
            'Je laat de groep eerst kiezen en vertelt het daarna meteen',
          ],
          answer: 'Je zegt het vooraf en vraagt of de groep jou als leider wil',
          why: 'Je hebt een belang, en dan kan elke vraag die je stelt sturend lijken. Zeg het vooraf of laat een ander leiden. Even lang doorvragen is genoeg als je er niets aan verdient. Vertel je het pas na de keuze, dan twijfelt iedereen achteraf aan de uitslag.',
        },
        {
          kind: 'best',
          q: 'Bij een reorganisatie moeten twee teams in één sessie elkaars beslissingen vertrouwen, en jij schreef het ontwerp van de nieuwe indeling zelf. Wat is de beste keuze?',
          options: [
            'Zelf faciliteren en de rollen vooraf hardop benoemen',
            'Een externe facilitator vragen, want je bent deel van het probleem',
            'De sponsor laten faciliteren, want zijn gezag houdt de spanning laag',
            'Een collega-projectleider laten faciliteren die het project ook kent',
          ],
          answer: 'Een externe facilitator vragen, want je bent deel van het probleem',
          close: 'Zelf faciliteren en de rollen vooraf hardop benoemen',
          why: 'Ben je zelf deel van het probleem en is de spanning hoog, dan is een buitenstaander veiliger voor iedereen. Zelf faciliteren met hardop benoemde rollen kan bij lagere spanning, maar niet hier.',
        },
        {
          q: 'Je leidt vaak werksessies. Je wilt weten wat je daarin al goed kunt en wat je nog moet leren, ook als niemand meekijkt. Wat gebruik je daarvoor?',
          options: [
            'De afspraken met de sponsor over wat een sessie moet opleveren',
            'Het onderzoek van Edmondson naar hoe veilig mensen zich in een team voelen',
            'De verdeling van een sessie in begeleider, eigenaar en schrijver',
            'De lijst van een beroepsvereniging met wat je moet kunnen',
          ],
          answer: 'De lijst van een beroepsvereniging met wat je moet kunnen',
          why: 'De IAF, de beroepsvereniging van begeleiders, beschrijft zes gebieden waarin een begeleider goed moet zijn. Daarmee kun je jezelf langslopen. De afspraken met de sponsor zeggen of één sessie is gelukt, niet waar jij beter in kunt worden.',
        },
        {
          q: 'Je gaat een groep begeleiden en ziet vooraf iets dat lastig kan worden. Koppel elke situatie aan wat je doet.',
          kind: 'match',
          pairs: [
            [
              'De uitkomst staat al vast',
              'Je noemt het een presentatie',
            ],
            [
              'Je hebt zelf een voorkeur voor een optie',
              'Je zegt het hardop of draagt de sessie over',
            ],
            [
              'Jij bent deel van het probleem',
              'Je haalt een externe facilitator',
            ],
            [
              'Wat jullie tekenen laat snel zien wie fouten maakt',
              'Je spreekt regels voor veiligheid af',
            ],
          ],
          why: 'Staat de uitkomst vast, dan is meedenken schijn, dus zeg dat eerlijk. Een voorkeur die je verzwijgt, merkt de groep vaak toch. Hoor je zelf bij het probleem, dan durven mensen minder te zeggen. En wordt zichtbaar wie fouten maakt, dan praten ze pas als dat veilig is.',
        },
        {
          q: 'Je gaat een sessie begeleiden voor een sponsor. Vooraf maken jullie samen een paar afspraken, zodat de groep straks weet waar ze aan toe is. Wat spreken jullie af? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Wat al vaststaat en waarover de groep nog mag meedenken',
            'Welke geeltjes de groep gebruikt',
            'Wat er met de uitkomst gebeurt',
            'Wie er beslist',
            'Hoe laat de pauze begint en hoe lang die duurt',
          ],
          answers: [
            'Wat al vaststaat en waarover de groep nog mag meedenken',
            'Wat er met de uitkomst gebeurt',
            'Wie er beslist',
          ],
          why: 'Denkt een groep mee over iets wat al besloten is, dan voelen mensen zich niet serieus genomen. Daarom moet vooraf duidelijk zijn wat nog open is, wie er beslist en wat er met de ideeën gebeurt. Dit heet wel het contract voor een sessie. De geeltjes en de pauze regel je zelf.',
        },
        {
          q: 'Je gaat met een team tekenen hoe hun werk loopt. In dit team krijgen mensen snel de schuld van fouten. Wat spreek je vooraf af?',
          options: [
            'We tekenen eerst hoe het zou moeten, en dan hoe het gaat',
            'De manager zit erbij, zodat hij het van het team zelf hoort',
            'Bij een fout schrijven we de afdeling op, en niet de persoon',
            'Er komen geen namen op het papier, en we spreken af wie het ziet',
          ],
          answer: 'Er komen geen namen op het papier, en we spreken af wie het ziet',
          why: 'Weten mensen dat er geen namen op komen en wie het papier ziet, dan durven ze te tekenen hoe het echt gaat. Een afdeling opschrijven wijst nog steeds een schuldige aan. Zit de manager erbij, of begin je met hoe het hoort, dan tekenen ze het mooier dan het is.',
        },
      ],
      practice: [
        {
          q: 'Je leidt een sessie en zegt halverwege: “Ik denk dat optie B het sterkst is, wat vinden jullie?” Wat gaat hier vooral mis?',
          options: [
            'Je stelt een gesloten vraag, dus je krijgt een ja of een nee',
            'Mensen gaan je napraten, want jij leidt de sessie',
            'Je vergelijkt de opties niet op dezelfde punten',
            'Je vraagt om een besluit terwijl er nog ideeën komen',
          ],
          answer: 'Mensen gaan je napraten, want jij leidt de sessie',
          why: 'Wie twijfelt aan B, houdt nu zijn mond: jij leidt de sessie en jij weet het blijkbaar al. Je vraag is open en vraagt nog geen besluit, maar het antwoord staat ervoor. Vraag liever: “Wat zien jullie bij A, B en C?” Heb je echt een sterke mening, laat dan iemand anders de sessie leiden.',
        },
      ],
      situation: {
        scene: 'Een directeur bij een netbeheerder vraagt je een sessie te leiden over “ideeën voor de nieuwe werkwijze”. Je vermoedt dat de nieuwe werkwijze al is gekozen en dat de sessie vooral draagvlak moet scheppen.',
        ask: 'Wat zeg je tegen de directeur?',
        model: '“Graag. Om het goed te doen, wil ik weten welk deel nog open is, zodat we de mensen alleen over dat deel om ideeën vragen. Wat is al besloten, en wat gebeurt er met wat zij zeggen? Als de keuze vaststaat, noemen we het een toelichting met ruimte voor vragen, en laten we de sessie over de invoering gaan.”',
        rubric: [
          'Vraagt wat open is en wat vaststaat',
          'Vraagt wat er met de uitkomst gebeurt',
          'Biedt een eerlijke naam en inhoud voor de sessie',
        ],
        pushback: {
          lines: [
            '“Laat de naam maar. Ik wil gewoon dat ze meepraten.”',
            '“Dit gaat te veel gedoe worden. Ik wil het eenvoudig.”',
          ],
          model: '“Meepraten werkt alleen als ze merken dat het telt. Als we vragen om ideeën over iets dat al vaststaat, merken ze dat en haken ze af, ook voor een volgende keer. Een duidelijke naam en één open vraag kost een kwartier voorbereiding en voorkomt dat u het vertrouwen kwijtraakt.”',
          rubric: [
            'Erkent het doel van meepraten',
            'Legt het effect op vertrouwen uit',
            'Houdt de extra inspanning klein',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat je met een sponsor afspreekt voordat je een sessie accepteert en wanneer je een externe facilitator inschakelt.',
      terms: [
        {
          term: 'Uitkomst contracteren',
          def: 'Met de sponsor vooraf afspreken wat vaststaat, wat open is, wat er met de uitkomst gebeurt en wie beslist.',
        },
        {
          term: 'Neutraliteit',
          def: 'Het proces leiden zonder het antwoord te sturen; een belang meld je of draag je over.',
        },
        {
          term: 'IAF-competenties',
          def: 'De zes competentiegebieden van de International Association of Facilitators, bruikbaar als checklist.',
        },
        {
          term: 'Psychologische veiligheid',
          def: 'Het gedeelde gevoel dat je fouten kunt toegeven en het oneens kunt zijn zonder daarvoor gestraft te worden (Edmondson).',
        },
      ],
    },
    {
      id: 'pm.formats.diverge',
      gist: 'Houd verzamelen en kiezen gescheiden: schrijf eerst stil om productieblokkade te voorkomen, kies daarna, of laat de eigenaar beslissen als het antwoord bekend is.',
      title: 'Eerst veel ideeën, dan kiezen',
      pre: [
        {
          q: 'Een team van acht zoekt ideeën om de wachttijd aan een klantenbalie te verkorten. Wat werkt vaak beter dan iedereen om de beurt een idee laten noemen?',
          options: [
            'Eén ervaren collega laten opschrijven wat hij denkt dat werkt',
            'Eerst een paar minuten ieder voor zich opschrijven, dan delen',
            'De groep een uur laten discussiëren over de beste oplossing',
            'Een idee beoordelen zodra het is genoemd, zodat zwakke ideeën snel afvallen',
          ],
          answer: 'Eerst een paar minuten ieder voor zich opschrijven, dan delen',
          why: 'Eerst alleen schrijven houdt ideeën vast die anders tijdens het wachten op je beurt verdwijnen. Meteen beoordelen snijdt ideeën af voordat ze zijn uitgewerkt.',
        },
      ],
      parts: [
        {
          id: 'two',
          title: 'Eerst verzamelen, dan kiezen',
          teach: [
            'Creatief groepswerk heeft twee slagen, die je gescheiden houdt: eerst divergeren (breed verzamelen), dan convergeren (kiezen). Wie al tijdens het verzamelen oordeelt, snijdt ideeën af voordat ze zijn uitgewerkt. Osborn (Applied Imagination, 1953) gaf twee principes: oordeel uitstellen (deferring judgment) en streven naar veel ideeën. Soms zie je een lijst van vier regels; die wordt verschillend verwoord, dus houd het bij deze twee.',
          ],
          why: [
            'Een half uitgewerkt idee overleeft een oordeel zelden: de bedenker houdt het dan voor zich. Hoe meer ideeën er liggen, hoe groter de kans dat er een sterk idee tussen zit.',
          ],
          simpler: [
            'Denk aan een tuinman die eerst zaait en pas later wiedt. Wie al tijdens het zaaien elk zaadje beoordeelt en weggooit, houdt bijna niets over dat kan groeien. Zaai dus ruim, en kies pas daarna welke planten blijven staan.',
          ],
          ask: [
            'r1',
            'c0',
          ],
        },
        {
          id: 'blocking',
          model: { id: 'pm.formats.diverge.blocking', after: 0 },
          title: 'Waarom een open ronde faalt',
          teach: [
            'Een open brainstorm heeft een probleem: er praat er maar één tegelijk. De anderen wachten op hun beurt, houden hun idee vast, vergeten het of laten het varen. Dat heet productieblokkade (production blocking). Diehl en Stroebe (1987) vonden in hun experimenten dat dit het grootste deel verklaarde van waarom groepen minder ideeën opleveren dan even veel mensen die apart werken. Angst voor een oordeel en meeliften speelden een kleinere rol. Zeg toch “vaak” en niet “altijd”: het hangt af van de groep en de taak.',
          ],
          why: [
            'Praten kan maar één voor één. Een idee dat moet wachten, is bij de beurt vergeten of lijkt niet meer de moeite waard.',
          ],
          simpler: [
            'Denk aan een winkel met één kassa. Alle klanten staan klaar met hun mandje, maar er kan er maar één tegelijk afrekenen. De rest staat te wachten, ook al waren ze zo klaar.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'silent',
          model: { id: 'pm.formats.diverge.silent', after: 0 },
          title: 'Stil schrijven en clusteren',
          teach: [
            'Stil schrijven (silent writing, ook brainwriting) lost dat op. Iedereen schrijft vijf minuten alleen ideeën op geeltjes. Daarna deel je ze, groepeer je gelijke ideeën en geef je de groepen een naam: clusteren (affinity grouping). Stille mensen tellen mee en een hoge functie stuurt minder.',
          ],
          why: [
            'Omdat iedereen tegelijk schrijft, hoeft niemand op een beurt te wachten. De ideeën staan op papier voordat iemand praat, dus een hoge functie kan ze niet meer sturen.',
          ],
          simpler: [
            'Denk aan een groepsuitje waar iedereen eerst zijn eigen wens op een briefje zet, voordat de groep gaat kiezen. Het briefje ligt er dan al, ook van wie zacht praat. Daarna leg je gelijke wensen bij elkaar.',
          ],
          example: {
            kind: 'worked',
            text: 'Een team van acht bij een netbeheerder zoekt ideeën om de wachttijd aan de klantenbalie te verkorten. De cijfers zijn voorbeeldcijfers.\n\nEerst een open ronde van 20 minuten: iedereen noemt om de beurt een idee, de manager zit erbij. Resultaat: 11 ideeën, vooral van drie mensen. Twee ideeën worden meteen afgeschoten.\n\nDaarna stil schrijven: 5 minuten, ieder alleen. Resultaat: 32 geeltjes, van alle acht mensen. Je clustert ze in zes groepen. Wat anders is: meer ideeën in minder tijd, ook van de stille mensen, en geen oordeel tijdens het verzamelen.',
          },
          ask: [
            'r2',
            'r4',
          ],
        },
        {
          id: 'when',
          title: 'Wanneer een groep, wanneer niet',
          teach: [
            'Een groepsmethode helpt als je veel invalshoeken of kennis nodig hebt, of als mensen het resultaat moeten dragen. Laat één persoon gewoon beslissen als het antwoord al bekend is, het besluit van die persoon is, of de vraag eenvoudig of dringend is. Vraag je een groep om ideeën terwijl het besluit al genomen is, dan is dat nep: mensen merken het.',
          ],
          why: [
            'Een groep kost de tijd van veel mensen tegelijk. Dat loont als de groep iets toevoegt: kennis, of steun die een besluit van één persoon niet geeft.',
          ],
          simpler: [
            'Denk aan een huisbaas die de huurders vraagt welke kleur de hal moet krijgen, terwijl de verf al op de muur zit. De huurders voelen dat meteen. Een vraag is alleen eerlijk als het antwoord nog open ligt.',
          ],
          ask: [
            'r3',
            'r5',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Laten we even brainstormen, roep maar wat.”',
      recall: [
        {
          q: 'Acht mensen die apart ideeën opschrijven, bedenken er meer dan dezelfde acht die om de beurt praten. Wat verklaart dat volgens onderzoek van Diehl en Stroebe het grootste deel?',
          options: [
            'Angst voor een oordeel: mensen houden ideeën in uit vrees voor kritiek',
            'Meeliften: sommigen laten het denken aan anderen over',
            'Te veel ideeën tegelijk: de groep kan ze niet meer verwerken',
            'Productieblokkade: wie wacht op zijn beurt raakt zijn idee kwijt',
          ],
          answer: 'Productieblokkade: wie wacht op zijn beurt raakt zijn idee kwijt',
          why: 'In een open ronde praat er één tegelijk; wie wacht, vergeet of laat zijn idee vallen. Angst voor een oordeel en meeliften speelden een kleinere rol.',
        },
        {
          q: 'Alex Osborn, de bedenker van brainstormen, gaf twee principes voor het verzamelen van ideeën. Welke twee zijn dat?',
          options: [
            'Oordeel uitstellen en streven naar zo veel mogelijk ideeën',
            'Ideeën meteen beoordelen en de zwakste direct schrappen',
            'Eerst stemmen op de beste ideeën en daarna uitwerken',
            'Eén idee tegelijk bespreken en de groep laten reageren voor het volgende',
          ],
          answer: 'Oordeel uitstellen en streven naar zo veel mogelijk ideeën',
          why: 'Oordeel uitstellen en veel ideeën nastreven houden de verzamelfase open. Direct beoordelen sluit die juist af. De vier regels die je soms ziet worden verschillend verwoord, dus houd het bij deze twee. Osborn kwam uit de reclame: hij is de O van het bureau BBDO, waar ideeën het product waren.',
        },
        {
          q: 'Dertig briefjes uit het stille schrijven hangen aan de muur. Een manager stelt voor eerst vier kopjes te schrijven en de briefjes daaronder te sorteren. Wat is het grootste nadeel?',
          options: [
            'De schrijvers raken uit beeld, zodat stille mensen minder meetellen',
            'Het sorteren duurt langer, omdat je ieder briefje naast vier kopjes moet leggen',
            'Er is weinig nadeel, omdat kopjes sturen waar een briefje hangt, niet wat erop staat',
            'De kopjes sturen het sorteren, zodat een nieuw thema verborgen kan blijven',
          ],
          answer: 'De kopjes sturen het sorteren, zodat een nieuw thema verborgen kan blijven',
          why: 'Bij clusteren leg je eerst gelijke briefjes bij elkaar en geef je de groepen daarna een naam. Kopjes vooraf brengen de blik van één persoon terug, net nadat stil schrijven die buiten hield.',
        },
        {
          q: 'De afdelingsmanager vraagt of hij een sessie moet houden om te kiezen op welke dag het weekoverleg is. Het is zijn besluit en het antwoord ligt voor de hand. Wat zeg je?',
          options: [
            'Ja, om de betrokkenheid van het team te vergroten',
            'Ja, want zonder groepssessie draagt niemand het besluit',
            'Nee: het antwoord ligt voor de hand en het besluit is van hem',
            'Nee, want een groep levert slechtere besluiten dan één ervaren persoon',
          ],
          answer: 'Nee: het antwoord ligt voor de hand en het besluit is van hem',
          why: 'Een sessie kost de tijd van het hele team, en hier valt weinig uit te zoeken. De manager kiest een dag en legt kort uit waarom. Een groep is wel zinvol als je de kennis van meer mensen nodig hebt. Groepen beslissen dus niet slechter: hier zijn ze gewoon niet nodig.',
        },
        {
          q: 'Een groep verzamelt ideeën om minder pakketten kwijt te raken. Koppel elk begrip aan wat je dan in de zaal ziet gebeuren.',
          kind: 'match',
          pairs: [
            [
              'Productieblokkade',
              'Iemand wacht op zijn beurt en is zijn idee intussen vergeten',
            ],
            [
              'Stil schrijven',
              'Het is vijf minuten stil en ieder vult eigen geeltjes',
            ],
            [
              'Clusteren',
              'Drie geeltjes over adreslabels komen onder één kopje te hangen',
            ],
            [
              'Oordeel uitstellen',
              '“Te duur” mag je pas zeggen als alle ideeën er hangen',
            ],
          ],
          why: 'Praat er één tegelijk, dan gaan ideeën verloren. Daarom laat je mensen eerst schrijven. Kritiek bewaar je voor later, want na één “te duur” houden anderen hun idee voor zich. Daarna orden je, zodat je niet drie keer over hetzelfde stemt.',
        },
        {
          q: 'Je kunt een vraag zelf beantwoorden, of een groep bij elkaar halen om samen ideeën te bedenken. Wanneer is zo’n groep de tijd waard? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Het antwoord is al bekend bij de eigenaar',
            'Je hebt veel invalshoeken of veel kennis nodig',
            'Mensen moeten het resultaat straks zelf dragen',
            'De vraag is eenvoudig of dringend',
            'Het besluit is nog niet genomen en de uitkomst ligt open',
          ],
          answers: [
            'Je hebt veel invalshoeken of veel kennis nodig',
            'Mensen moeten het resultaat straks zelf dragen',
            'Het besluit is nog niet genomen en de uitkomst ligt open',
          ],
          why: 'Een groep kost veel uren. Die verdien je terug als je kennis van meer mensen nodig hebt, of als zij straks met de uitkomst moeten werken. Is het antwoord al bekend of heeft de vraag haast, dan kan één persoon beslissen. En staat het besluit al vast, dan vraag je voor niets om ideeën.',
        },
      ],
      practice: [
        {
          q: 'Tijdens het verzamelen van ideeën zegt een manager bij elk voorstel: “Dat werkt hier nooit.” Wat doe je als facilitator?',
          options: [
            'Je laat de kritiek staan, want een idee dat dit niet overleeft is toch zwak',
            'Je vraagt de manager het oordeel te bewaren tot het kiezen, en je verzamelt verder',
            'Je sluit het verzamelen af en gaat meteen kiezen',
            'Je bespreekt het idee eerst met de manager voor het volgende aan bod komt',
          ],
          answer: 'Je vraagt de manager het oordeel te bewaren tot het kiezen, en je verzamelt verder',
          why: 'Na drie keer “dat werkt hier nooit” zegt niemand meer iets. Soms leidt een gek idee juist naar een goed idee. Zijn ervaring is wel nuttig, maar pas bij het kiezen. Beloof hem dus dat zijn beurt dan komt.',
        },
      ],
      situation: {
        scene: 'Je leidt een korte ideeënsessie bij een maakbedrijf. De afdelingsmanager begint al na twee minuten commentaar te geven: “Dat hebben we geprobeerd, dat werkt niet.” De anderen worden stil.',
        ask: 'Wat doe je?',
        model: '“Dank voor uw ervaring; die heb ik straks nodig. Voor nu vraag ik iedereen om vijf minuten stil ideeën op te schrijven, zonder ze te beoordelen. Daarna kiezen we samen en kijken we naar wat al geprobeerd is. Zo verliezen we geen ideeën die misschien met een kleine wijziging wel werken.”',
        rubric: [
          'Erkent de ervaring van de manager',
          'Zet de twee slagen van divergeren en convergeren in',
          'Biedt een concrete werkwijze met tijd',
        ],
        pushback: {
          lines: [
            '“We hebben hier geen tijd voor geeltjes. Zeg maar wat je wilt weten.”',
            '“Jullie verspillen mijn tijd met dit gedoe.”',
          ],
          model: '“Ik begrijp dat u weinig tijd hebt. Vijf minuten stil schrijven kost minder dan een open ronde, en u krijgt meer ideeën. Daarna hoort u alles in een kwartier, geordend op thema. U hoeft alleen straks te kiezen.”',
          rubric: [
            'Erkent de tijdsdruk',
            'Laat zien dat de methode tijd bespaart',
            'Geeft de manager een duidelijke taak',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom je ideeën eerst stil laat schrijven en pas daarna kiest.',
      terms: [
        {
          term: 'Brainstorm',
          def: 'Een groepsronde om veel ideeën te verzamelen, zonder ze meteen te beoordelen.',
        },
        {
          term: 'Stil schrijven',
          def: 'Ideeën eerst alleen opschrijven en pas daarna delen, ook wel brainwriting genoemd.',
        },
        {
          term: 'Clusteren',
          def: 'Gelijke ideeën bij elkaar leggen en de groepen een naam geven.',
        },
        {
          term: 'Oordeel uitstellen',
          def: 'Ideeën niet beoordelen terwijl je ze nog verzamelt, zodat ze kunnen groeien.',
        },
        {
          term: 'Productieblokkade',
          def: 'Het verlies aan ideeën doordat mensen in een open ronde op hun beurt wachten.',
        },
      ],
    },
    {
      id: 'pm.formats.session',
      gist: 'Een ideeënsessie op een digitaal bord loopt van stil schrijven in verborgen modus naar stemmen; de top drie komt binnen een dag in het plan.',
      title: 'Een ideeënsessie op een digitaal bord',
      pre: [
        {
          q: 'Je leidt morgen een ideeënsessie van een half uur op een digitaal whiteboard met acht mensen. Wat bereid je vooraf voor?',
          options: [
            'Een presentatie van tien minuten over wat de afdeling al geprobeerd heeft',
            'Een lijst met eigen ideeën, voor als de groep vastloopt',
            'Eén vraag, een kader met vakken en de check dat iedereen kan bewerken',
            'Een agenda van een uur, omdat een online sessie meestal uitloopt',
          ],
          answer: 'Eén vraag, een kader met vakken en de check dat iedereen kan bewerken',
          why: 'Een half uur is kort. Staat de vraag er al en werkt het bord bij iedereen, dan kan de groep meteen schrijven. Ben je tien minuten aan het vertellen of laat je je eigen ideeën zien, dan blijft er minder over van henzelf.',
        },
      ],
      parts: [
        {
          id: 'board',
          title: 'Het digitale bord klaarzetten',
          teach: [
            'Een digitaal whiteboard (online whiteboard) is een gedeeld bord waarop iedereen tegelijk geeltjes plakt. Veel tools, zoals Miro en Mural (geen aanbeveling), hebben een timer die de tijd per stap laat zien, een verborgen modus (private mode) die geeltjes voor de anderen verbergt en een stemfunctie die de stippen telt; de namen verschillen per tool.',
            'Voorbereiding: één vraag in de vorm “hoe kunnen we...?”, een kader met een vak per stap en korte instructies, en de dag van tevoren testen of iedereen kan bewerken en niet alleen kijken.',
          ],
          why: [
            'Alle geeltjes staan op één bord, dus niemand hoeft te wachten of door elkaar te praten. De timer houdt de tijd voor iedereen gelijk, en de verborgen modus bepaalt wanneer anderen jouw geeltjes zien.',
            'Een vak per stap en korte instructies geven iedereen dezelfde weg over het bord. Wie niet kan bewerken, merkt dat pas als de timer loopt en verliest dan zijn schrijftijd.',
          ],
          simpler: [
            'Denk aan een grote muurkrant in een klaslokaal waar iedereen tegelijk iets op plakt. Een wekker boven de deur laat iedereen zien hoe lang er nog is, en een scherm houdt een stukje verborgen tot de wekker gaat.',
            'Denk aan een vlieger oplaten met een groep kinderen. Je controleert vooraf of de touwtjes aan alle vliegers zitten en niet verward zijn. Dan kunnen de kinderen meteen rennen, en hoeft niemand te wachten terwijl jij knopen losmaakt.',
          ],
          ask: [
            'r4',
            'c0',
          ],
        },
        {
          id: 'steps',
          title: 'De sessie stap voor stap',
          teach: [
            'Een sessie van 30 minuten, stap voor stap. Welkom en regels, 3 minuten. Stil schrijven, 5 minuten, met de verborgen modus (private mode) aan: niemand ziet elkaars geeltjes tot de timer afloopt, zodat een eerste idee de rest niet stuurt. Lezen, 5. Clusteren, 7. Stemronde (voting round) met drie stippen per persoon, 3. De top drie krijgen een eigenaar en een datum, 5. Afsluiten, 2.',
          ],
          why: [
            'Elke stap is kort en heeft één taak, zodat de groep in beweging blijft. Het schrijven staat voor het lezen en stemmen, dus de ideeën zijn er voordat iemand ze kan sturen.',
          ],
          simpler: [
            'Denk aan een bakkerij die in een vaste volgorde werkt: kneden, laten rijzen, bakken, verpakken. Elke stap heeft zijn eigen tijd, en pas als de ene klaar is, begint de volgende.',
          ],
          example: {
            kind: 'worked',
            text: 'Een ideeënsessie van 30 minuten bij een maakbedrijf: “hoe kunnen we de omsteltijd van lijn 3 verkorten?” Acht mensen, een digitaal bord.\n\nMinuut 0 tot 3: welkom, vraag, regels. 3 tot 8: stil schrijven met verborgen modus, 46 geeltjes. 8 tot 13: ieder leest zijn eigen geeltjes voor. 13 tot 20: clusteren in 9 groepen. 20 tot 23: stemronde, 8 × 3 = 24 stippen. 23 tot 28: de top drie krijgt een eigenaar en een datum. 28 tot 30: slotronde.\n\nNa de sessie gaan de top drie als acties in het plan.',
          },
          pictures: [
            {
              id: 'pm.formats.session.steps',
              alt: 'Tabel van een ideeënsessie van 30 minuten in zeven stappen, van welkom en regels tot afsluiten, met de minuten per stap.',
            },
          ],
          ask: [
            'r0',
            'r1',
            'r5',
          ],
        },
        {
          id: 'after',
          title: 'Binnen een dag in het plan',
          teach: [
            'Na afloop zet je de uitkomst binnen een dag in het plan: de top drie als acties met eigenaar en datum, de rest als lijst voor later. Bewaar een afbeelding van het bord. Een idee zonder eigenaar of datum raakt snel vergeten.',
          ],
          why: [
            'Een idee blijft leven zolang iemand er verantwoordelijk voor is. Een eigenaar en een datum zetten het in een agenda, terwijl de sessie nog vers is.',
          ],
          simpler: [
            'Denk aan een boodschappenlijstje op de koelkast. Staat er niet bij wie het haalt en wanneer, dan blijft het hangen. Zet je er een naam en een dag bij, dan komt het in iemands week.',
          ],
          ask: [
            'r2',
          ],
        },
        {
          id: 'room',
          title: 'Zonder tool: 1-2-4-All',
          model: { id: 'pm.formats.session.room', after: 0 },
          teach: [
            'Als je geen tool hebt, werkt 1-2-4-All uit Liberating Structures in een zaal: eerst alleen, dan in tweetallen, in viertallen en met de hele groep. Dat duurt ongeveer een kwartier: 1 minuut uitleg, 1 minuut alleen, 2 in tweetallen, 5 in viertallen en 7 met de hele groep.\n\nIn een klein groepje zegt iemand sneller iets dan voor een volle zaal. Zo hoor je ook ideeën die mensen anders voor zich houden.',
          ],
          why: [
            'Eerst denkt ieder alleen, dan wisselen twee mensen uit, dan vier, dan de hele groep. Zo groeit elk idee mee in steeds grotere groepen voordat één stem de rest kan sturen.',
          ],
          simpler: [
            'Denk aan een sneeuwbal die je door de sneeuw rolt: hij begint klein en wordt bij elke ronde groter. Zo groeit een idee mee, van één persoon tot de hele groep.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Na de sessie hadden we een mooi bord, maar niemand deed er iets mee.”',
      recall: [
        {
          q: 'In een online sessie schrijft iedereen vijf minuten ideeën op een digitaal bord, maar niemand ziet intussen elkaars briefjes. Wat voorkom je daarmee?',
          hint: 'Het verbergen verandert alleen wie wat ziet, en wanneer. Toets elke optie daaraan.',
          options: [
            'Dat een deelnemer per ongeluk het geeltje van een ander verwijdert',
            'Dat een eerste zichtbaar idee de ideeën van de anderen stuurt',
            'Dat de facilitator de geeltjes beoordeelt voordat de groep ze leest',
            'Dat de sponsor ziet wie de meeste ideeën heeft ingebracht',
          ],
          answer: 'Dat een eerste zichtbaar idee de ideeën van de anderen stuurt',
          why: 'Zonder verborgen modus kopieert of stuurt een eerste zichtbaar idee de anderen. De modus gaat niet over rang, maar over de volgorde van denken.',
        },
        {
          q: 'Een groep heeft ideeën op briefjes geschreven. Om tijd te winnen laat de begeleider meteen stemmen met stippen, voordat briefjes over hetzelfde idee bij elkaar zijn gelegd. Wat gaat er mis?',
          options: [
            'Stille mensen zijn nog niet aan bod geweest, zodat stippen naar de drukste prater gaan',
            'Stippen versnipperen over bijna gelijke briefjes, zodat een geliefd idee kan afvallen',
            'Deelnemers hebben meer stippen nodig, zodat de ronde niet meer in drie minuten past',
            'Er gaat weinig mis, omdat je de top drie na het stemmen nog kunt clusteren',
          ],
          answer: 'Stippen versnipperen over bijna gelijke briefjes, zodat een geliefd idee kan afvallen',
          why: 'Eerst clusteren legt briefjes over hetzelfde idee bij elkaar. Zonder dat is de steun voor één idee over meerdere briefjes verdeeld en lijkt elk daarvan zwak.',
        },
        {
          q: 'De sessie is om half drie afgelopen en de top drie staat op het bord. Wat gebeurt er daarna met die drie?',
          options: [
            'Ze blijven als lijst op het bord staan en het team kiest in de volgende sessie wie ze oppakt',
            'Ze krijgen in de sessie een eigenaar, maar het plan wordt na de volgende stuurgroep bijgewerkt',
            'Ze worden eerst in een tweede sessie uitgewerkt en gaan daarna naar het plan',
            'Ze komen binnen een dag in het plan, met eigenaar en datum',
          ],
          answer: 'Ze komen binnen een dag in het plan, met eigenaar en datum',
          why: 'Binnen een dag gaat de top drie als acties met eigenaar en datum in het plan; de rest wordt een lijst voor later. Een idee zonder eigenaar of datum raakt snel vergeten.',
        },
        {
          q: 'Je gebruikt 1-2-4-All: twaalf mensen denken eerst alleen na, praten dan in tweetallen, dan in viertallen en dan met de hele groep. Een collega wil de tweetallen en viertallen schrappen. Wat verlies je daarmee?',
          options: [
            'Ideeën die iemand niet voor de hele groep durft te noemen',
            'De stille tijd waarin mensen zelf een idee bedenken',
            'De stemming waarin de hele groep het beste idee kiest',
            'Het moment waarop de hele groep ideeën van anderen hoort',
          ],
          answer: 'Ideeën die iemand niet voor de hele groep durft te noemen',
          why: 'Voor elf anderen houdt een stille collega zijn idee vaak voor zich. Tegen één ander vertelt hij het wel, en die denkt erover mee. Zo komt het toch in de groep. De stille tijd en het gesprek met iedereen schrap je niet. En een stemming hoort niet bij deze werkvorm: je bent aan het verzamelen.',
        },
        {
          q: 'Je begeleidt een groep op afstand, met een digitaal bord vol geeltjes. Wat doet elke functie van zo’n bord?',
          kind: 'match',
          pairs: [
            [
              'Timer',
              'Laat voor iedereen zien hoeveel tijd een stap duurt',
            ],
            [
              'Verborgen modus',
              'Houdt geeltjes onzichtbaar voor de anderen',
            ],
            [
              'Stemfunctie',
              'Telt de stippen van de deelnemers',
            ],
            [
              'Kader met vakken',
              'Geeft elke stap een eigen plek op het bord',
            ],
          ],
          why: 'Een digitaal bord vervangt wat jij in een zaal met je stem en handen doet. De verborgen modus is de belangrijkste: zien mensen elkaars ideeën al, dan schrijven ze die over. Kijk vooraf waar de knoppen zitten, want tijdens de sessie zoek je ze niet.',
        },
        {
          q: 'Je leidt een sessie om ideeën te verzamelen en er de beste drie uit te kiezen. Iedereen is welkom geheten. Zet de stappen die volgen in de goede volgorde.',
          kind: 'order',
          items: [
            'Stil schrijven',
            'Elkaars briefjes lezen',
            'Clusteren',
            'Stemronde',
            'De top drie krijgen een eigenaar en een datum',
          ],
          why: 'Je kunt elkaars briefjes pas lezen als ze er hangen, en gelijke ideeën pas bij elkaar leggen als je ze kent. Stem je vóór het clusteren, dan verdelen de stemmen zich over dubbele briefjes. En een eigenaar zoek je pas als je weet wat er gekozen is.',
        },
      ],
      practice: [
        {
          q: 'De dag voor de sessie blijkt dat een deelnemer het bord kan zien maar er niets op kan plakken. Wat doe je?',
          options: [
            'Je laat hem in de sessie meekijken en zijn ideeën achteraf mailen',
            'Je schrapt hem van de uitnodiging, want het bord is voor bewerkers',
            'Je wacht tot de sessie begint, want de timer geeft hem de tijd er wel bij',
            'Je laat zijn rechten aanpassen en test het opnieuw met hem',
          ],
          answer: 'Je laat zijn rechten aanpassen en test het opnieuw met hem',
          why: 'Nu heb je nog een dag om het op te lossen. Kijkt hij alleen mee, dan zien de anderen zijn ideeën niet en kunnen ze er niet op verdergaan. Je hebt hem uitgenodigd omdat je hem nodig hebt.',
        },
      ],
      situation: {
        scene: 'Je leidt een online ideeënsessie. Na de stemronde staan er twee ideeën bovenaan die door een senior manager zijn bedacht. Een van de deelnemers zegt in de chat: “Natuurlijk, die kozen ze al.”',
        ask: 'Wat doe je?',
        model: '“Dank voor die opmerking. Dit zijn de uitkomsten van de stemronde, anoniem. Ik laat nu zien hoeveel stippen elk idee kreeg en welke ideeën uit het stille schrijven kwamen. Als iemand vindt dat iets onderbelicht blijft, zet ik het nu terug op het bord voordat we eigenaren kiezen.”',
        rubric: [
          'Neemt de opmerking serieus zonder defensief te worden',
          'Maakt de stemuitslag transparant',
          'Biedt ruimte om te herstellen voor de keuze',
        ],
        pushback: {
          lines: [
            '“De stemming is toch niet anoniem; je ziet wie waar stemt.”',
            '“Ik stem niet meer mee als het toch al vaststaat.”',
          ],
          model: '“Goed dat je dit zegt. Ik zet de stemmen om naar een anonieme weergave en doe de ronde opnieuw als je dat wilt. Er staat niets vast; de top drie krijgen vandaag eigenaren, maar de sponsor besluit pas na deze sessie wat ze met de uitkomst doen.”',
          rubric: [
            'Erkent de zorg over anonimiteit',
            'Biedt een oplossing in de tool',
            'Is eerlijk over wat vaststaat en wat niet',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een ideeënsessie van 30 minuten op een digitaal bord inricht.',
      terms: [
        {
          term: 'Digitaal whiteboard',
          def: 'Een gedeeld online bord waarop meerdere mensen tegelijk geeltjes plakken en groeperen.',
        },
        {
          term: 'Verborgen modus',
          def: 'Een stand waarin je eigen geeltjes voor anderen verborgen blijven tot de facilitator ze toont.',
        },
        {
          term: 'Timer',
          def: 'Een zichtbare klok op het bord die elk blok begrenst, zodat de sessie op tempo blijft.',
        },
        {
          term: 'Stemronde',
          def: 'Een ronde waarin iedereen een vast aantal stippen krijgt om de beste ideeën te kiezen.',
        },
        {
          term: '1-2-4-All',
          def: 'Een werkvorm uit Liberating Structures: alleen, in tweetallen, in viertallen en met de hele groep, in ongeveer een kwartier.',
        },
      ],
    },
    {
      id: 'pm.formats.decide',
      gist: 'Kies het besluitformat naar wie het besluit bezit, en naar gewicht en tempo; vraag niet om ideeën als de keuze al vaststaat.',
      title: 'Wie beslist, en hoe',
      pre: [
        {
          q: 'Een groep van negen heeft met stippen tien ideeën gerangschikt. Wie beslist welk idee wordt uitgevoerd?',
          options: [
            'De groep, want de meeste stippen laten zien wat de groep wil',
            'De facilitator, omdat die de sessie leidde en de stippen telde',
            'De besluiteigenaar, volgens de besluitvorm die vooraf is afgesproken',
            'Het idee met de meeste stippen, anders was stemmen niet nodig geweest',
          ],
          answer: 'De besluiteigenaar, volgens de besluitvorm die vooraf is afgesproken',
          why: 'Stippen laten zien wat de groep leuk of goed vindt. Misschien weet de eigenaar dat er geen geld voor is, of dat het niet mag. Zeg daarom vóór het stemmen: “Dit is een advies, zij beslist.” Dan is achteraf niemand teleurgesteld.',
        },
      ],
      parts: [
        {
          id: 'forms',
          title: 'Vier besluitvormen',
          teach: [
            'Kies het besluitformat naar wie het besluit bezit. Er zijn vier vormen.\n\nAdviesbesluit (advice process): de eigenaar vraagt advies aan wie het raakt en wie er verstand van heeft, en besluit dan zelf; de eigenaar moet luisteren, niet volgen.\n\nConsent: het besluit gaat door als niemand een beargumenteerd bezwaar heeft; de term komt uit de sociocratie.\n\nMeerderheid (majority): meer dan de helft kiest.\n\nConsensus: iedereen kan ermee leven.',
          ],
          why: [
            'Elke vorm legt het besluit ergens anders neer: bij de eigenaar, bij de groep zonder bezwaar, bij meer dan de helft of bij iedereen. Hoe breder de steun die je eist, hoe meer tijd het kost.',
          ],
          simpler: [
            'Denk aan een groep die een pizza bestelt. Degene die de bestelling doet, luistert naar ieders smaak en kiest zelf. Of de pizza wordt besteld als niemand echt bezwaar heeft. Of de meeste stemmen winnen. Of ze praten door tot iedereen blij is.',
          ],
          ask: [
            'r0',
            'r1',
            'c0',
          ],
        },
        {
          id: 'weight',
          title: 'Kiezen naar gewicht en tempo',
          model: { id: 'pm.formats.decide.weight', after: 0 },
          teach: [
            'Kies naar gewicht en tempo. Klein en terug te draaien: de eigenaar beslist na een snelle vraag. Groter, maar nog terug te draaien: consent of een meerderheid. Moeilijk terug te draaien en raakt veel mensen: consent van wie het raakt, of een adviesbesluit met echte inbreng. Consensus is het traagst; reserveer het voor besluiten waar steun echt nodig is. Een besluitvorm (decision rule) zeg je vóór het gesprek, niet erna.',
          ],
          why: [
            'Een besluit kost meer naarmate het moeilijker terug te draaien is en meer mensen raakt, dus eis je dan meer inbreng. De regel vooraf voorkomt dat de groep achteraf ruzie krijgt over de regel zelf.',
          ],
          simpler: [
            'Denk aan een pen kiezen en een auto kopen. Een pen kies je zelf, snel, want een verkeerde keuze kost weinig. Een auto kies je pas na overleg met wie erin gaat rijden.',
          ],
          example: {
            kind: 'faded',
            text: 'Vier besluiten in één project bij een maakbedrijf:\n1. Op welke dag houdt het team het weekoverleg?\n2. Welke kleuren krijgt het planbord?\n3. Welke werkinstructie gebruikt het team voor het verpakken van orders, die elke maand kan worden bijgesteld?\n4. Gaat een afdeling over op ploegendienst?',
            ask: 'Kies per besluit een besluitformat en zeg wie in de zaal moet zitten.',
            reveal: '1. De teamleider beslist na een snelle peiling in de chat; klein en terug te draaien. 2. Een meerderheid via stippen door het team, twee minuten; het raakt hun dagelijks werk en is makkelijk te herzien. 3. Consent van het team: de teamleider legt een voorstel voor en vraagt wie een beargumenteerd bezwaar heeft. Het raakt ieders dagelijks werk, maar de instructie is goed bij te stellen. 4. Dit besluit ligt niet bij de groep: de directie beslist, na inbreng van de medewerkers, en de ondernemingsraad heeft bij werktijden een formele rol; vraag na wat wettelijk geldt.',
          },
          ask: [
            'r3',
            'r4',
          ],
        },
        {
          id: 'crowd',
          model: { id: 'pm.formats.decide.crowd', after: 1 },
          title: 'Dominante stemmen en besluitnotities',
          teach: [
            'Een dominante stem en hiërarchie in de zaal vragen om een aanpak. Laat eerst stil schrijven en simultaan stemmen, zodat niemand de anderen volgt. Laat de hoogste in rang als laatste spreken. Nodig stille mensen bij naam uit. Anonieme stemmen helpen als mensen afhankelijk zijn van elkaars oordeel.',
            'Neem een besluit buiten de zaal in een besluitnotitie: een korte tekst met wat er is besloten, door wie en waarom.',
          ],
          why: [
            'Wie als laatste spreekt, kan niet meer sturen wat de anderen zeggen. En stemmen op hetzelfde moment haalt het kijken naar de ander weg: wat je kiest, kies je zelf.',
            'Een opgeschreven besluit staat vast, ook als mensen zich het gesprek anders herinneren. Zo kan niemand later zeggen dat het anders was besproken.',
          ],
          simpler: [
            'Denk aan een spel waarbij iedereen op een signaal tegelijk naar iemand wijst. Niemand kan nog afkijken naar de luidste of belangrijkste in de zaal.',
            'Denk aan het logboek van een schip. De kapitein schrijft kort op wat er is besloten en waarom. Later kan iedereen teruglezen wat er is gekozen.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'fixed',
          title: 'Als het besluit al vaststaat',
          teach: [
            'Houd geen sessie als het besluit al genomen is. Om ideeën vragen terwijl de keuze vaststaat, is nep: mensen merken het. Zeg dan wat vaststaat en wat open is, en maak het een toelichting of een vraag over de invoering. Als je advies vraagt, zeg dan ook dat het advies is en wie beslist. Zo houd je het vertrouwen.',
          ],
          why: [
            'Mensen vergelijken de uitkomst met wat ze zelf zagen aankomen. Zien ze dat hun inbreng niets veranderde, dan geloven ze een volgende vraag niet meer.',
          ],
          simpler: [
            'Denk aan een kind dat mag kiezen tussen broccoli en spruitjes, terwijl het gerecht al op tafel staat. Het kind merkt dat de keuze nep is. Zeg liever wat vaststaat en vraag alleen naar wat nog open ligt.',
          ],
          ask: [
            'r2',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “We stemmen er gewoon over, dan is het eerlijk.”',
      recall: [
        {
          q: 'Een team van zeven kiest tussen twee roosters. Eén collega zegt: “Ik zou het niet kiezen, maar ik heb geen bezwaar dat het werk hindert.” Telt dat bij consent als instemming?',
          options: [
            'Nee: bij consent moet iedereen het voorstel zijn eerste keus noemen',
            'Ja: consent vraagt geen beargumenteerd bezwaar, geen enthousiasme',
            'Nee: bij consent moeten twee derde van de aanwezigen het voorstel steunen',
            'Ja, maar dan beslist de eigenaar zelf, want consent is een adviesbesluit',
          ],
          answer: 'Ja: consent vraagt geen beargumenteerd bezwaar, geen enthousiasme',
          why: 'Bij consent is de vraag niet “vind je dit het beste?” maar “heb je een bezwaar dat het werk schaadt?”. Deze collega heeft dat niet, dus jullie kunnen verder. Dat scheelt lang praten over smaak. Stemmen of de eigenaar laten beslissen, zijn andere manieren.',
        },
        {
          q: 'Negen planners kiezen tussen drie indelingen. De afspraak: de meerderheid beslist. A krijgt 4 stemmen, B 3 en C 2. Iedereen kijkt naar jou, de gespreksleider. Wat doe je?',
          options: [
            'Indeling A invoeren, want die kreeg de meeste stemmen',
            'Doorpraten tot iedereen met één indeling kan leven',
            'Nog een keer laten stemmen, nu tussen A en B',
            'Indeling A laten vervallen, want vijf van de negen kozen iets anders',
          ],
          answer: 'Nog een keer laten stemmen, nu tussen A en B',
          why: 'Een meerderheid is meer dan de helft, dus minstens 5 van de 9. A heeft de meeste stemmen, maar nog geen meerderheid. Met twee keuzes over komt die er wel. Doorpraten tot iedereen ermee kan leven is een andere regel, consensus, en die is hier niet afgesproken.',
        },
        {
          q: 'De directie heeft de verhuizing van de afdeling al besloten, maar wil de medewerkers laten meedenken over de invoering. Wat zeg je aan het begin van de sessie?',
          options: [
            'Dat het nog bespreekbaar is, zodat mensen vrij durven te denken',
            'Niets over het besluit, zodat de sessie over ideeën kan gaan',
            'Dat hun ideeën in de notulen komen, zodat er niets verloren gaat',
            'Wat vaststaat, wat open is en wie over de invoering beslist',
          ],
          answer: 'Wat vaststaat, wat open is en wie over de invoering beslist',
          why: 'Zegt iemand: “Kunnen we niet gewoon blijven?”, dan is het antwoord nee, en dat hoort hij liever nu. Over de invoering kan hij wel iets zeggen dat telt. Doe je alsof alles nog kan, dan gelooft hij je de volgende keer niet meer.',
        },
        {
          kind: 'best',
          q: 'Als directeur beslis je over de leverancier van een machine die tien jaar meegaat. Onderhoud, inkoop, financiën en operators raken het allemaal. Welke besluitvorm is hier de beste?',
          options: [
            'Een adviesbesluit: je vraagt de vier afdelingen om advies en besluit zelf',
            'Een meerderheid onder de vier afdelingen, zodat het snel is afgehandeld',
            'Een eigen besluit na een snelle vraag in de chat, zoals bij het weekoverleg',
            'Consensus: het besluit wacht tot de vier afdelingen erachter staan',
          ],
          answer: 'Een adviesbesluit: je vraagt de vier afdelingen om advies en besluit zelf',
          close: 'Consensus: het besluit wacht tot de vier afdelingen erachter staan',
          why: 'Moeilijk terug te draaien en met veel betrokkenen vraagt echte inbreng, en jij bent de eigenaar: een adviesbesluit waarbij je luistert en dan zelf beslist. Consensus is het traagst en bewaar je voor besluiten waar steun van iedereen echt nodig is; hier beslist de directeur, dus past een adviesbesluit beter. Een meerderheid of een snelle vraag is te licht.',
        },
        {
          q: 'Een team moet verschillende besluiten nemen. Koppel elke situatie aan een manier van beslissen die erbij past.',
          kind: 'match',
          pairs: [
            [
              'Klein, en morgen weer terug te draaien',
              'De eigenaar vraagt even rond en hakt de knoop door',
            ],
            [
              'Groter, maar na een proef nog terug te draaien',
              'Jullie proberen het, tenzij iemand een bezwaar heeft dat het werk schaadt',
            ],
            [
              'Moeilijk terug te draaien, en het raakt veel mensen',
              'De eigenaar vraagt eerst advies aan de betrokkenen en beslist dan',
            ],
            [
              'Het mislukt als ook maar één teamlid niet meedoet',
              'Jullie praten door tot iedereen ermee kan leven',
            ],
          ],
          why: 'Een klein besluit is geen lang overleg waard. Kun je na een proef terug, dan is het genoeg dat niemand een zwaar bezwaar heeft: consent. Kun je niet meer terug, dan wil je eerst horen wat je over het hoofd ziet: een adviesbesluit. Doorpraten tot iedereen het steunt, consensus, kost de meeste tijd.',
        },
        {
          q: 'In een overleg praat één collega veel en hard, en de rest praat hem na. Wat helpt om ook de anderen te horen? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Laat eerst stil schrijven',
            'Laat de dominante stem het gesprek openen',
            'Laat de hoogste in rang als laatste spreken',
            'Nodig stille mensen bij naam uit',
            'Vraag om handopsteken, zodat iedereen kan zien wie wat kiest',
          ],
          answers: [
            'Laat eerst stil schrijven',
            'Laat de hoogste in rang als laatste spreken',
            'Nodig stille mensen bij naam uit',
          ],
          why: 'Schrijven mensen eerst stil, dan staat hun eigen idee al op papier voordat ze de luide stem horen. Spreekt de hoogste in rang eerst, dan praten anderen die vaak na. Bij handopsteken gebeurt hetzelfde: mensen kijken eerst wat de rest doet.',
        },
      ],
      practice: [
        {
          q: 'Een afdelingshoofd vraagt het team om advies over een nieuwe opstelling en zegt: “Ik hoor jullie, en daarna besluit ik.” Wat voor besluitvorm is dat?',
          options: [
            'Een adviesbesluit: ze moet het advies van de meerderheid van het team volgen',
            'Een adviesbesluit: ze luistert, maar hoeft het advies niet te volgen',
            'Consent: het besluit gaat door als niemand een bezwaar heeft',
            'Consensus: het besluit gaat door als iedereen het eens is',
          ],
          answer: 'Een adviesbesluit: ze luistert, maar hoeft het advies niet te volgen',
          why: 'Bij een adviesbesluit vraagt de eigenaar advies en besluit zelf. Luisteren is verplicht, volgen niet.',
        },
      ],
      situation: {
        scene: 'Je werkt met een team bij een netbeheerder aan een keuze tussen twee systemen. Na een uur discussie dringt een senior engineer aan op een stemming. Twee teamleden zijn nog niet overtuigd.',
        ask: 'Wat stel je voor?',
        model: '“Voordat we stemmen, wil ik weten wie dit besluit mag nemen en hoe. Als het een besluit van de teamleider is, doen we een adviesronde en besluit hij. Als het de groep is, vraag ik de twee die nog twijfelen wat hun bezwaar is en of dat beargumenteerd is. Dan weten we of consent kan.”',
        rubric: [
          'Vraagt eerst wie beslist',
          'Biedt twee besluitvormen aan',
          'Neemt het bezwaar van de twijfelaars serieus',
        ],
        pushback: {
          lines: [
            '“Dit duurt te lang. Stemmen is eerlijk, een meerderheid beslist.”',
            '“Als we niet snel kiezen, kost het de planning.”',
          ],
          model: '“Een meerderheid kan prima, maar dan wel met een besluitvorm die we vooraf afspreken. Dat kost twee minuten. Als de twee twijfelaars straks de uitvoering moeten dragen, kost een afgedwongen keuze later meer tijd dan nu twee minuten naar hun bezwaar luisteren.”',
          rubric: [
            'Erkent de tijdsdruk',
            'Houdt de meerderheid als optie open',
            'Koppelt het bezwaar aan de uitvoering',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je het besluitformat kiest naar wie het besluit bezit en hoe zwaar het is.',
      terms: [
        {
          term: 'Consent',
          def: 'Een besluit gaat door als niemand een beargumenteerd bezwaar heeft; de term komt uit de sociocratie.',
        },
        {
          term: 'Consensus',
          def: 'Een besluit waar iedereen mee kan leven, ook wie het niet de eerste keus vindt.',
        },
        {
          term: 'Adviesbesluit',
          def: 'De eigenaar vraagt advies aan wie het raakt en wie ervan weet, en besluit dan zelf.',
        },
        {
          term: 'Meerderheid',
          def: 'Meer dan de helft van de stemmen kiest; snel, maar de minderheid kan zich niet gehoord voelen.',
        },
        {
          term: 'Besluitvorm',
          def: 'De regel waarmee een groep besluit, vooraf afgesproken: eigenaar, consent, meerderheid of consensus.',
        },
      ],
    },
    {
      id: 'pm.formats.legitimacy',
      gist: 'Vermijd schijninspraak met een mandaat in de uitnodiging en terugkoppeling aan de groep; vraag steeds: wie beslist, en heeft die dat in deze zaal gezegd?',
      title: 'Legitimiteit en schijninspraak',
      pre: [
        {
          q: 'De directie heeft de nieuwe organisatie al gekozen. Toch vraagt ze het team een middag om ideeën. Een maand later heeft ze voor iets anders echt advies van het team nodig. Wat is dan het grootste risico?',
          options: [
            'Dat het team dezelfde ideeën nog een keer inbrengt',
            'Dat het team wegblijft of er weinig meer over zegt',
            'Dat het team nu zelf over het onderwerp wil beslissen',
            'Dat het team veel meer tijd vraagt om mee te denken',
          ],
          answer: 'Dat het team wegblijft of er weinig meer over zegt',
          why: 'Mensen zien snel dat hun inbreng de vorige keer niets deed. Dan is meedenken verspilde moeite, ook als het nu wel telt. Dat vertrouwen verspeel je ook voor de volgende projectleider. Vragen terwijl de uitkomst vaststaat, heet schijninspraak.',
        },
      ],
      parts: [
        {
          id: 'theatre',
          title: 'Wat schijninspraak is',
          teach: [
            'Schijninspraak (consultation theatre) is om meningen vragen terwijl de uitkomst vaststaat. Mensen merken het: de uitkomst komt overeen met het plan van vóór de sessie en hun inbreng is nergens terug te zien. De prijs is groot. Ze gaan minder bijdragen en geloven een volgende uitnodiging niet meer. Vertrouwen is kapitaal; elke nepsessie neemt er een stuk van weg, ook voor de volgende projectleider.',
          ],
          why: [
            'Mensen leggen de uitkomst naast hun eigen inbreng. Komt er niets van terug, dan trekken ze de conclusie dat meepraten geen zin heeft, en dat nemen ze mee naar de volgende keer.',
          ],
          simpler: [
            'Denk aan een rechter die het vonnis al heeft opgeschreven terwijl de getuigen nog praten. De getuigen merken dat hun verhaal niets verandert, en komen een volgende keer niet meer.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'mandate',
          title: 'Het mandaat in de uitnodiging',
          teach: [
            'Voorkom het met een mandaat van de sessie (session mandate): wat de groep mag besluiten, adviseren of alleen horen. Zet dat in de uitnodiging: “advies aan X”, “besluit door de groep” of “informatie”.',
          ],
          why: [
            'Het mandaat zegt vooraf waar de inbreng van de groep terechtkomt. Wie dat weet, kan zelf inschatten hoeveel moeite het waard is, en voelt zich later niet bedrogen.',
          ],
          simpler: [
            'Denk aan een polsbandje bij een festival waarop staat wat je mag: in de zaal komen, ook backstage of zelfs de show regelen. Zo weet iedereen vooraf wat hij mag.',
          ],
          pictures: [
            {
              id: 'pm.formats.legitimacy.mandate',
              alt: 'Tabel van drie mandaten voor een sessie: informatie, advies aan X en besluit door de groep, met wat de groep dan mag.',
            },
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'prewire',
          title: 'De besluiteigenaar voorsorteren',
          teach: [
            'Sorteer de besluiteigenaar voor: spreek vooraf met die persoon af wat er met de uitkomst gebeurt, en laat die persoon de opening bijwonen. Voorsorteren is een belangrijke persoon vooraf bijpraten, zodat niemand in de zaal wordt verrast. Zeker bij een senior geldt: de eigenaar moet het in de zaal zelf zeggen, niet jij namens die persoon.',
          ],
          why: [
            'Zegt de eigenaar het zelf in de zaal, dan hoort de groep het van de enige die het kan beloven. Een boodschap van jou is een belofte van iemand anders, en die weegt minder.',
          ],
          simpler: [
            'Denk aan een gastheer die een belangrijke gast vooraf belt om te vragen wat die van de avond verwacht, en hem vraagt de avond zelf kort te openen. Zo weet iedereen wie er namens wie spreekt.',
          ],
          ask: [
            'r5',
          ],
        },
        {
          id: 'loop',
          model: { id: 'pm.formats.legitimacy.loop', after: 0 },
          title: 'Terugkoppeling na de sessie',
          teach: [
            'Zorg voor terugkoppeling (closing the loop): de uitkomst bereikt de eigenaar binnen een afgesproken tijd en die komt binnen bijvoorbeeld twee weken terug met een antwoord. Wat is overgenomen, wat niet en waarom? Niet overnemen mag, mits uitgelegd. Zonder terugkoppeling heeft de sessie wel veel tijd gekost en geen vertrouwen opgeleverd.',
          ],
          why: [
            'Een uitleg laat zien dat de inbreng is gelezen en gewogen, ook als het antwoord nee is. Zonder die uitleg lijkt de inbreng verdwenen en vullen mensen zelf in waarom.',
          ],
          simpler: [
            'Denk aan een bestelling bij een webshop. Pas als je bericht krijgt dat het pakket onderweg is, weet je dat je bestelling gelezen is. Blijft het stil, dan vertrouw je de winkel de volgende keer minder.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'question',
          title: 'De vraag voor elke sessie',
          teach: [
            'De geloofwaardige vraag voor elke sessie: “Wie beslist, en heeft die dat in deze zaal gezegd?” Stel haar zelf, en laat haar stellen door wie je adviseert.',
            'Een formele rol voor medezeggenschap, zoals een ondernemingsraad, is iets anders dan een sessie; vraag na wat voor jouw situatie wettelijk geldt en reken sessies niet als vervanging.',
          ],
          why: [
            'Als je niet weet wie beslist, weet je ook niet wat de sessie kan opleveren. Wie het in de zaal heeft gezegd, heeft het ook echt toegezegd.',
            'Een formele rol rust op de wet en heeft eigen rechten en procedures. Een sessie geeft die rechten niet, dus kan ze ze ook niet vervangen.',
          ],
          simpler: [
            'Denk aan een timmerman die vraagt: wie bepaalt waar de kast komt te hangen, en heeft die dat hier gezegd? Zonder dat antwoord boor je gaten op de verkeerde plek.',
            'Denk aan een klachtenbrief naar de gemeente en een officiële bezwaarprocedure. Een brief kan waardevol zijn, maar vervangt de procedure niet die haar eigen rechten heeft.',
          ],
          example: {
            kind: 'faded',
            text: 'Een ondernemingsraad hoort dat een reorganisatie bij een maakbedrijf “samen met medewerkers is bedacht” in vier sessies. De raad ontdekt dat de directie de nieuwe indeling al had gekozen vóór de eerste sessie. Medewerkers die hebben meegedaan voelen zich gebruikt. Jij leidde de sessies.',
            ask: 'Wat had de projectleider moeten doen? En wat doe je nu?',
            reveal: 'Vooraf had je gevraagd wat nog open was. Stond de indeling vast, dan had je de sessies geen co-creatie genoemd maar informatie en invoering, en alleen open delen, zoals de overgang en de taakverdeling in de teams, aan de groep voorgelegd. Je had het mandaat in de uitnodiging gezet, de directie bij de opening laten zeggen wat er met de uitkomst gebeurt en binnen twee weken terugkoppelen.\n\nNu: erken het, leg feitelijk uit wat vast stond en wat open was, corrigeer het woord co-creatie en vraag wat nu nog open is. Meld het eerst aan de ondernemingsraad en aan de medewerkers die meededen, voordat zij het van anderen horen.',
          },
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Ze vragen onze mening, maar het is toch al besloten.”',
      recall: [
        {
          kind: 'best',
          q: 'De eisen van de brandweer leggen de indeling van een hal vast; alleen de plek van de werkbanken is vrij. Dertig medewerkers geven een middag ideeën over de hele hal en zijn daarna boos. Wat had dat het beste voorkomen?',
          options: [
            'De middag houden voordat de indeling van de hal werd gekozen',
            'De middag laten leiden door een ervaren iemand van buiten',
            'In de uitnodiging zetten dat het om de werkbanken gaat',
            'Na de middag per idee uitleggen waarom het niet kon',
          ],
          answer: 'In de uitnodiging zetten dat het om de werkbanken gaat',
          close: 'Na de middag per idee uitleggen waarom het niet kon',
          why: 'Dan bedenkt niemand ideeën voor iets wat al vastligt. Achteraf uitleggen moet ook, en is het beste als alles echt nog open was en je een deel niet overneemt. Hier komt de uitleg te laat. Eerder vragen helpt niet: de eisen van de brandweer liggen toch vast.',
        },
        {
          q: 'Je nodigt 20 medewerkers uit om mee te denken over een nieuw rooster. De directie leest wat eruit komt en neemt daarna zelf het besluit. Wat schrijf je daarover in de uitnodiging?',
          options: [
            'Dat zij adviseren en dat de directie daarna beslist',
            'Dat zij samen beslissen, zodat ze zich serieus genomen voelen',
            'Dat het onderwerp het rooster is, en dat er een agenda volgt',
            'Dat zij worden bijgepraat, zodat de directie niets hoeft te beloven',
          ],
          answer: 'Dat zij adviseren en dat de directie daarna beslist',
          why: 'Wie weet dat hij advies geeft, is niet boos als de directie iets anders kiest. Beloof je dat de groep beslist, dan voelen mensen zich later bedrogen. Noem je het bijpraten, dan denkt niemand mee. Dit heet het mandaat van de sessie.',
        },
        {
          q: 'Na een sessie met medewerkers neemt de directeur 12 van de 30 ideeën over. Hij wil dat mensen de volgende keer weer meedenken. Wat kan hij het best doen?',
          options: [
            'De lijst met de 12 gekozen ideeën rondsturen, met een planning',
            'De andere 18 ideeën bewaren voor een volgende sessie',
            'De bedenkers van de 12 gekozen ideeën in het zonnetje zetten',
            'Vertellen welke ideeën hij wel en niet gebruikt, en waarom',
          ],
          answer: 'Vertellen welke ideeën hij wel en niet gebruikt, en waarom',
          why: 'De bedenkers van de andere 18 ideeën willen weten wat ermee gebeurde. Niet overnemen mag, als je het uitlegt. Een lijst met de 12 lijkt genoeg, maar dan hoort meer dan de helft van de ideeën geen antwoord. De volgende keer houden die mensen hun mond.',
        },
        {
          q: 'Een collega vraagt je een “meedenksessie” te leiden over een nieuwe indeling van het magazijn. Welke vraag stel je als eerste, voordat je de uitnodiging schrijft?',
          options: [
            'Hoeveel mensen komen er en past de sessie in de agenda’s van het team?',
            'Wie beslist hierover, en heeft die dat in deze zaal gezegd?',
            'Welk mandaat past, advies of besluit door de groep?',
            'Welke ideeën zijn al bedacht, zodat we daarop kunnen voortbouwen?',
          ],
          answer: 'Wie beslist hierover, en heeft die dat in deze zaal gezegd?',
          why: 'Deze vraag toetst of de sessie echt invloed heeft op een besluit; het besluitformat kiezen kan pas als je weet wie beslist. Opkomst en eerdere ideeën zijn uitvoering.',
        },
        {
          q: 'In drie uitnodigingen voor een sessie staat wat de groep mag. Koppel elke soort sessie aan de zin die in de uitnodiging past.',
          kind: 'match',
          pairs: [
            [
              'Informatie',
              '“Het rooster ligt vast. We leggen uit wat er verandert.”',
            ],
            [
              'Advies aan X',
              '“Zeg wat je vindt. Daarna kiest de directie.”',
            ],
            [
              'Besluit door de groep',
              '“Jullie kiezen samen, en dat rooster voeren we in.”',
            ],
          ],
          why: 'Mensen vinden het minder erg dat iets vaststaat dan dat ze voor niets hebben meegedacht. Zeg dus vooraf eerlijk hoeveel ze te zeggen hebben. Dan weten ze ook of het zin heeft om ideeën mee te nemen.',
        },
        {
          q: 'Een groep gaat in een sessie ideeën uitwerken, en één manager beslist wat ermee gebeurt. Wat doe je vooraf met die manager? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Afspreken wat er met de uitkomst gebeurt',
            'Vooraf al laten instemmen met de uitkomst',
            'Vragen de opening bij te wonen',
            'Vragen om zelf in de zaal te zeggen wat de groep mag beslissen',
            'In de zaal namens die persoon vertellen wat die besluit',
          ],
          answers: [
            'Afspreken wat er met de uitkomst gebeurt',
            'Vragen de opening bij te wonen',
            'Vragen om zelf in de zaal te zeggen wat de groep mag beslissen',
          ],
          why: 'Als vooraf vaststaat wat er met de uitkomst gebeurt en de manager het zelf zegt, weet de groep waar ze aan toe is. De uitkomst vooraf laten goedkeuren is juist doen alsof mensen meebeslissen.',
        },
      ],
      practice: [
        {
          q: 'Medewerkers hebben een middag lang ideeën bedacht voor hun manager. Na goed nadenken gebruikt hij er geen een. Hij vraagt jou hoe hij dit het best kan afsluiten. Wat raad je hem aan?',
          options: [
            'Zeggen dat hij de ideeën bewaart voor later',
            'Een bedankje sturen en de ideeën waardevol noemen',
            'Vertellen dat hij niets overneemt, en waarom',
            'Eén klein idee toch uitvoeren, dan is er iets te melden',
          ],
          answer: 'Vertellen dat hij niets overneemt, en waarom',
          why: 'Een manager hoeft ideeën niet over te nemen, maar mensen willen weten waarom niet. Zegt hij dat hij ze bewaart, dan wachten ze op iets wat niet komt. Een bedankje zonder uitleg voelt al snel als een smoes. Eén klein idee voor de vorm ook, want de grote vraag blijft open.',
        },
      ],
      situation: {
        scene: 'Een directeur bij een netbeheerder vraagt je een sessie te leiden over “de nieuwe werkplekindeling”. Je hoort van de facilitymanager dat de indeling al is besteld. De directeur zegt: “Ik wil vooral dat het draagvlak krijgt.”',
        ask: 'Wat zeg je tegen de directeur?',
        model: '“Ik begrijp dat u draagvlak wilt, en dat maken we het best niet met een sessie waarvan de uitkomst al vaststaat; mensen merken dat. Wat is nog open, zoals de inrichting per afdeling of de overgang? Daarover vragen we hun advies. De rest leggen we uit. Wilt u zelf bij de opening zeggen wat er met hun inbreng gebeurt?”',
        rubric: [
          'Erkent het doel van draagvlak',
          'Scheidt wat vaststaat van wat open is',
          'Vraagt de eigenaar om het zelf te zeggen',
        ],
        pushback: {
          lines: [
            '“Als ik zeg dat het vaststaat, haken ze af.”',
            '“Doe maar gewoon een sessie, dan voelen ze zich gehoord.”',
          ],
          model: '“Eerlijk zeggen wat vaststaat kost u kortetermijnenthousiasme, maar wie later ontdekt dat het nep was, haakt voorgoed af. Als ik de open delen aan ze voorleg en binnen twee weken laat zien wat u ermee gedaan hebt, voelen ze zich echt gehoord. Mag ik dat zo opzetten?”',
          rubric: [
            'Neemt de angst voor afhaken serieus',
            'Zet kortetermijn tegenover langetermijnvertrouwen',
            'Stelt een concrete opzet voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat schijninspraak kost en hoe je een sessie een eerlijk mandaat geeft.',
      terms: [
        {
          term: 'Schijninspraak',
          def: 'Om meningen vragen terwijl de uitkomst al vaststaat, zodat mensen merken dat hun inbreng niet telt.',
        },
        {
          term: 'Terugkoppeling',
          def: 'De eigenaar komt binnen een afgesproken tijd terug met wat is overgenomen en wat niet, en waarom.',
        },
        {
          term: 'Mandaat van de sessie',
          def: 'Wat de groep mag besluiten, adviseren of alleen horen, vooraf in de uitnodiging gezet.',
        },
        {
          term: 'Besluiteigenaar',
          def: 'De persoon die het besluit neemt waar de sessie input voor levert.',
        },
      ],
    },
    {
      id: 'pm.formats.floor',
      gist: 'Buiten de vergaderzaal zie je wat er gebeurt: gembawalk en interviews in Define en Measure, demo in Improve, kaizen-event voor één gebied.',
      title: 'Vier werkvormen buiten de vergaderzaal',
      pre: [
        {
          q: 'Je start een verbeterproject op een productieafdeling die je niet kent. Wat helpt het meest om te zien wat er echt gebeurt?',
          options: [
            'Meelopen op de vloer, goed kijken naar het werk en daar vragen stellen',
            'De rapporten van het afgelopen jaar doornemen met de afdelingsmanager',
            'Een overleg met de medewerkers beleggen en laten vertellen wat er misgaat',
            'De afdelingsmanager in de vergaderzaal zijn knelpunten laten presenteren',
          ],
          answer: 'Meelopen op de vloer, goed kijken naar het werk en daar vragen stellen',
          why: 'Mensen vertellen je niet dat ze elke ochtend tien minuten naar een kar zoeken, want dat vinden ze gewoon. Loop je mee, dan zie je het. Een overleg is een goed begin, maar daar hoor je alleen wat iemand zelf al opviel.',
        },
      ],
      parts: [
        {
          id: 'walk',
          title: 'De vloer en de gembawalk',
          teach: [
            'Rapporten en overleg laten zien wat mensen zeggen; de werkvloer laat zien wat er gebeurt. Een projectleider heeft vier werkvormen buiten de vergaderzaal: de gembawalk, de interviewronde, de demo en het kaizen-event. Elk heeft een doel, deelnemers, een duur en een opbrengst, en elk past bij een ander moment in de route.',
            'De gembawalk (gemba walk) is de vaste ronde van een leidinggevende over de vloer. Als projectleider loop je er een mee: kijken en vragen waar het werk gebeurt, voordat je iets doet. Het Lean Enterprise Institute omschrijft het als direct kijken en vragen om de huidige situatie te begrijpen vóór je handelt. Duur: 30 tot 60 minuten. Opbrengst: notities en een lijst vragen.',
          ],
          why: [
            'Wat mensen zeggen komt uit hun geheugen en gewoontes, en daar zitten gaten in. Op de vloer zie je het werk zelf, met alle omwegen die niemand meer noemt.',
            'Je ziet het werk zoals het is, voordat iemand het voor jou netjes maakt. Een vraag ter plekke krijgt meteen een antwoord waar je naar kunt wijzen.',
          ],
          simpler: [
            'Denk aan een routebeschrijving naar een huis en daarna zelf de straat inlopen. De beschrijving zegt rechtsaf, maar op straat zie je dat de weg is opengebroken. Alleen lopen laat dat zien.',
            'Denk aan een conservator die een museum beoordeelt door zelf door de zalen te lopen en bezoekers vragen te stellen, voordat een zaal wordt verbouwd. Eerst kijken, dan pas iets veranderen.',
          ],
          ask: [
            'r0',
            'c0',
          ],
        },
        {
          id: 'talk',
          title: 'Gesprekken en de demo',
          teach: [
            'De interviewronde (interview round): losse gesprekken met mensen uit verschillende lagen. Acht tot tien gesprekken van 45 minuten; opbrengst: thema’s en citaten.',
            'De demo: het werkende resultaat laten zien aan de mensen die ermee gaan werken, op de plek waar ze het gebruiken; 30 tot 45 minuten; opbrengst: een lijst met reacties.',
          ],
          why: [
            'In een apart gesprek zegt iemand dingen die hij in een groep inslikt. Door verschillende lagen te spreken zie je waar het beeld van de een afwijkt van dat van de ander.',
            'Op de plek zie je meteen of iets werkt in de echte omstandigheden: de ruimte, het tempo en de handen die het gebruiken. Mensen reageren dan op het echte ding in plaats van op een plaatje.',
          ],
          simpler: [
            'Denk aan een journalist die voor een artikel losse mensen spreekt: een bakker, een leraar, een agent. Elk vertelt hetzelfde stuk straat anders, en samen krijg je het hele verhaal.',
            'Denk aan een pianostemmer die een piano in de concertzaal uitprobeert in plaats van in de werkplaats. In de werkplaats klinkt hij prima; in de zaal blijkt het geluid dun.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'event',
          title: 'Het kaizen-event en de opbrengsten',
          teach: [
            'Het kaizen-event: een team verbetert een paar dagen, vaak drie tot vijf, één gebied; opbrengst: een veranderd gebied en een opvolglijst. Het team probeert dingen ter plekke uit en past het gebied direct aan. Wat aan het eind nog niet af is, komt als actie op de opvolglijst.',
          ],
          why: [
            'Alle mensen die het gebied kennen en kunnen veranderen zijn erbij. Zo probeer je een idee ter plekke en stel je het bij, zonder op een volgende overlegronde te wachten. Wat niet af komt, krijgt op de opvolglijst een eigenaar.',
          ],
          simpler: [
            'Denk aan een verbouwdag in een buurthuis: een paar dagen lang werkt iedereen aan één kamer. Op het eind ziet de kamer er anders uit, en er hangt een lijstje met wat nog moet.',
          ],
          pictures: [
            {
              id: 'pm.formats.floor.four',
              alt: 'Tabel van de vier werkvormen buiten de vergaderzaal, gembawalk, interviewronde, demo en kaizen-event, met wat elk oplevert.',
            },
          ],
          ask: [
            'r2',
            'r4',
            'r5',
          ],
        },
        {
          id: 'when',
          title: 'Welke werkvorm wanneer',
          teach: [
            'Wanneer past welke werkvorm? Gembawalk en interviewronde aan het begin, in Define en Measure: leren wat er is. De demo in Improve: laten zien wat er gebouwd is. Het kaizen-event als een gebied begrepen is en een team het kan veranderen. Ze vullen elkaar aan: eerst kijken, dan vragen, dan bouwen en laten zien, dan met een team verbeteren.',
          ],
          why: [
            'Je kunt pas iets laten zien als het gebouwd is, en pas iets verbeteren als je het gebied begrijpt. Dus leer je eerst, dan bouw je, dan verbeter je met een team.',
          ],
          simpler: [
            'Denk aan een reisgids schrijven: je loopt eerst door de stad en praat met mensen, dan schrijf je een hoofdstuk, dan laat je het lezers lezen, en pas daarna verbeter je het samen met de redactie.',
          ],
          example: {
            kind: 'worked',
            text: 'De eerste tien weken van een verbeterproject bij een maakbedrijf met de vier werkvormen in volgorde.\n\nWeek 1: gembawalk van 45 minuten op twee ploegen met de ploegleider; opbrengst: een lijst met negen vragen. Week 2 en 3: interviewronde, negen gesprekken van 45 minuten. Week 4: de thema’s teruggeven aan het team. Week 6 en 8: demo van het nieuwe planbord bij de lijn, voor de operators en de ploegleider; opbrengst: twaalf reacties, vijf aanpassingen. Week 9 en 10: een kaizen-event van vier dagen op de verpakkingsafdeling; opbrengst: een nieuwe opstelling en een opvolglijst van elf acties.',
          },
          ask: [
            'r1',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Kom het zelf eens kijken, dan snap je het.”',
      recall: [
        {
          q: 'In je eerste week loop je 45 minuten met de ploegleider over de vloer, je bekijkt het proces ter plekke, praat even met mensen en noteert zonder iets te veranderen. Welke werkvorm is dit?',
          options: [
            'Een demo: het werkende resultaat laten zien aan gebruikers',
            'Een gembawalk: ter plekke kijken en vragen waar het werk gebeurt',
            'Een interviewronde: losse gesprekken met mensen uit meerdere lagen',
            'Een kaizen-event: een team verbetert een paar dagen één gebied',
          ],
          answer: 'Een gembawalk: ter plekke kijken en vragen waar het werk gebeurt',
          why: 'Kijken en vragen waar het werk gebeurt, vóór je iets doet, is de gembawalk. Een interviewronde bestaat uit gesprekken en een demo of kaizen-event verandert al iets.',
        },
        {
          q: 'Je start op een afdeling die je niet kent en je weet nog niet wat de mensen vinden. Wanneer plan je de interviewronde?',
          hint: 'Denk aan wat je met de antwoorden wilt gaan doen.',
          options: [
            'Na de demo, om de reacties van de gebruikers te verzamelen',
            'Aan het eind, om te toetsen of het resultaat is overgekomen',
            'Vlak voor het kaizen-event, om het gebied te kiezen',
            'Aan het begin, om te leren wat er speelt',
          ],
          answer: 'Aan het begin, om te leren wat er speelt',
          why: 'Hoor je pas aan het eind wat mensen dwarszit, dan heb je misschien het verkeerde opgelost. Wil je weten wat ze van een resultaat vinden, dan laat je het ze uitproberen: dat is een demo.',
        },
        {
          q: 'Een kaizen-event van vier dagen is afgelopen. Wat mag de sponsor verwachten dat er ligt?',
          options: [
            'Een rapport met aanbevelingen, dat de directie nog moet beoordelen',
            'Een nieuwe werkprocedure voor het hele bedrijf, die meteen geldt',
            'Een veranderd gebied en een opvolglijst met acties',
            'Een verbeterplan voor het volgende kwartaal, dat het team nog uitvoert',
          ],
          answer: 'Een veranderd gebied en een opvolglijst met acties',
          why: 'Het team zet dingen meteen anders neer en probeert dat uit. Na vier dagen kan de sponsor er dus naartoe lopen en het zien. Wat nog niet af is, staat op een lijst met een naam en een datum erbij.',
        },
        {
          q: 'Een nieuw planbord voor de operators is klaar om te testen. Je wilt weten of het in hun werk past. Waar laat je het hun het eerst zien?',
          options: [
            'Op de werkvloer, waar ze het bord straks gebruiken',
            'In de vergaderzaal op kantoor, met beamer en dia’s',
            'In de kantine tijdens de lunch, met een presentatie van het planbord',
            'Bij de sponsor op de afdeling, voordat de operators het zien',
          ],
          answer: 'Op de werkvloer, waar ze het bord straks gebruiken',
          why: 'Op de plek zie je meteen of het werkt voor de mensen die het gebruiken. Op kantoor of in de kantine reageren mensen op een plaatje, niet op het bord.',
        },
        {
          q: 'In je project heb je vier doelen waarvoor een vergadering niet werkt. Welke werkvorm past bij welk doel?',
          kind: 'match',
          pairs: [
            [
              'Gembawalk',
              'Zien hoe het werk echt gaat, voordat je iets verandert',
            ],
            [
              'Interviewronde',
              'Horen wat mensen uit verschillende lagen vinden, los van elkaar',
            ],
            [
              'Demo',
              'Gebruikers laten proberen wat er al werkt',
            ],
            [
              'Kaizen-event',
              'Met een team in een paar dagen één gebied verbeteren',
            ],
          ],
          why: 'Kies je de verkeerde vorm, dan mis je wat je zoekt. In een gesprek zie je niet hoe het werk loopt, en van kijken hoor je niet wat mensen dwarszit. Verander pas iets als je beide kent.',
        },
        {
          q: 'Een plantmanager hoort dat er een kaizen-event komt en vraagt wat hij dan te zien krijgt. Wat hoort erbij? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Een team verbetert een paar dagen één gebied',
            'Het bestaat uit losse gesprekken met mensen uit verschillende lagen',
            'Het levert een veranderd gebied op',
            'Het levert een opvolglijst op',
            'Het laat een werkend resultaat zien aan gebruikers',
          ],
          answers: [
            'Een team verbetert een paar dagen één gebied',
            'Het levert een veranderd gebied op',
            'Het levert een opvolglijst op',
          ],
          why: 'Een team werkt een paar dagen aan één stuk van de werkvloer. Daarna ziet dat stuk er anders uit, en staat op een lijst wat er nog moet gebeuren. Losse gesprekken zijn een interviewronde. Laat je iets aan gebruikers zien, dan is dat een demo.',
        },
      ],
      practice: [
        {
          q: 'Volgens het rapport heeft een lijn weinig storingen. Jij wilt er toch gaan kijken. Een collega zegt: “Dat voegt niets toe, de cijfers zijn duidelijk.” Wat antwoord je?',
          hint: 'Volg een cijfer terug: wie noteert wat, en wanneer, voordat het in een rapport staat?',
          options: [
            '“Je hebt gelijk, een rapport is nauwkeuriger dan zelf kijken.”',
            '“In het rapport staat wat mensen opschrijven. Ik wil zien wat ze vergeten.”',
            '“Zo’n ronde is meer iets voor de directeur, dus ik vraag of hij gaat.”',
            '“Het geeft hetzelfde beeld, maar de mensen vinden het prettig.”',
          ],
          answer: '“In het rapport staat wat mensen opschrijven. Ik wil zien wat ze vergeten.”',
          why: 'Lost een operator een storing in twee minuten zelf op, dan schrijft hij die vaak niet op. Het rapport klopt dan met de briefjes, maar niet met de werkelijkheid. Gaan kijken waar het werk gebeurt, heet een gembawalk. Ook een projectleider doet dat.',
        },
      ],
      situation: {
        scene: 'Je start een project bij een maakbedrijf. De manager zegt: “Ik regel een zaal voor een kick-off en een workshop. Op de vloer heb je niets te zoeken, daar werken ze hard.”',
        ask: 'Wat zeg je?',
        model: '“Die twee bijeenkomsten zijn goed. Mag ik daarnaast een uur met de ploegleider meelopen, zonder iets te veranderen? Dan weet ik wat er echt gebeurt en maak ik de workshop beter. Ik kom buiten de piektijden en zeg tegen de operators dat ik leer, niet beoordeel.”',
        rubric: [
          'Erkent de geplande bijeenkomsten',
          'Vraagt een kleine, concrete tijd op de vloer',
          'Beperkt de verstoring voor de operators',
        ],
        pushback: {
          lines: [
            '“Als jij rondloopt, denken ze dat ze beoordeeld worden.”',
            '“We hebben net veiligheidsregels aangescherpt; je mag niet zomaar de lijn op.”',
          ],
          model: '“Dat is een goed punt. Ik kom met de ploegleider mee, die kan uitleggen waarvoor ik er ben. Ik volg de veiligheidsregels, haal de juiste beschermingsmiddelen en blijf op de looppaden. Kunnen we samen een tijd afspreken en de operators vooraf informeren?”',
          rubric: [
            'Erkent de zorg om beoordeling',
            'Neemt de veiligheidsregels serieus',
            'Stelt een afspraak en voorinformatie voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke vier werkvormen buiten de vergaderzaal een projectleider kan organiseren en wanneer elk past.',
      terms: [
        {
          term: 'Gembawalk',
          def: 'Een vaste ronde van een leidinggevende over de vloer om het proces te zien en vragen te stellen.',
        },
        {
          term: 'Interviewronde',
          def: 'Losse gesprekken met mensen uit verschillende lagen om vroeg te leren wat er speelt.',
        },
        {
          term: 'Demo',
          def: 'Het werkende resultaat laten zien aan de mensen die ermee gaan werken, op de plek waar ze het gebruiken.',
        },
        {
          term: 'Kaizen-event',
          def: 'Een team dat een paar dagen fulltime, vaak drie tot vijf, aan één gebied werkt; ook kaizen blitz genoemd.',
        },
      ],
    },
    {
      id: 'pm.formats.interviews',
      gist: 'Houd acht tot tien interviews over alle lagen met vijf open vragen, schrijf op in de woorden van de ander en maak er thema’s van.',
      title: 'Een interviewronde houden',
      pre: [
        {
          q: 'Je gaat negen mensen van een planningsafdeling interviewen over hun werk. Hoe kies je wie?',
          options: [
            'De negen met de meeste jaren ervaring, want zij kennen het werk het best',
            'De negen op de lijst van de manager, want die weet wie wat doet',
            'Mensen uit verschillende rollen, en twee die je er zelf bij zoekt',
            'Mensen die zichzelf melden, want die praten het vrijst',
          ],
          answer: 'Mensen uit verschillende rollen, en twee die je er zelf bij zoekt',
          why: 'Een planner ziet andere problemen dan een teamleider, en een nieuweling andere dan iemand die er al twintig jaar werkt. De manager noemt misschien vooral mensen die het met hem eens zijn. Daarom kies je er zelf ook twee.',
        },
      ],
      parts: [
        {
          id: 'who',
          model: { id: 'pm.formats.interviews.who', after: 0 },
          title: 'Wie je interviewt',
          teach: [
            'Een interviewronde aan het begin van een project levert thema’s op die je nergens in documenten vindt. Kies acht tot tien mensen over lagen en rollen heen, een steekproef over lagen (sample across levels): uitvoerders, planners, een teamleider, een manager, iemand uit het proces ervoor of erna. Vraag de sponsor om een lijst en voeg er twee zelf aan toe. Een gangbare werkwijze in adviesopdrachten; er is geen vaste norm. Een interviewronde hoort in Define en Measure.',
          ],
          why: [
            'Een lijst van de sponsor laat vooral zien wie die kent. Door er zelf namen en andere lagen aan toe te voegen, hoor je ook wat de sponsor niet te zien krijgt.',
          ],
          simpler: [
            'Denk aan een pan soep proeven: je roert eerst goed door en neemt dan een lepel uit het midden, niet alleen van de rand. Zo proef je wat er echt in zit.',
          ],
          ask: [
            'r4',
          ],
        },
        {
          id: 'guide',
          model: { id: 'pm.formats.interviews.guide', after: 0 },
          title: 'De interviewleidraad',
          teach: [
            'Maak een interviewleidraad (interview guide) met vijf open vragen. Bijvoorbeeld: Hoe ziet een gewone week eruit? Waar loop je tegenaan? Wat gaat goed en moet blijven? Wat zou je als eerste veranderen? Met wie moet ik nog praten? Duur: 45 minuten. Luister, stel vervolgvragen en stel zelf geen oplossingen voor.',
          ],
          why: [
            'Een open vraag laat de ander bepalen wat er gezegd wordt. Een eigen oplossing stuurt het gesprek naar jouw idee, terwijl je juist wilt horen wat zij zien.',
          ],
          simpler: [
            'Denk aan een sollicitatiegesprek waarin de interviewer vijf vragen klaar heeft, maar daarna nieuwsgierig doorvraagt op wat de kandidaat zegt. De vragen geven houvast, het doorvragen levert het verhaal.',
          ],
          ask: [
            'r5',
            'c0',
          ],
        },
        {
          id: 'notes',
          title: 'Opschrijven en anonimiteit',
          teach: [
            'Schrijf op in de woorden van de ander, niet in je eigen interpretatie. Spreek vooraf af hoe anoniem het is: je rapporteert thema’s en citaten zonder namen, en alleen jij leest de notities. Plan na elk gesprek 30 minuten om de notities af te maken.',
            'Zeg het eerlijk als je iets niet kunt beloven, bijvoorbeeld dat je bij strafbare feiten of een veiligheidsrisico iets moet melden.',
          ],
          why: [
            'Een interpretatie is jouw conclusie, en die kun je later niet meer terugbrengen naar wat er echt is gezegd. De woorden zelf blijven controleerbaar, en direct afmaken voorkomt dat de details vervagen.',
            'Een belofte die je later breekt, kost meer vertrouwen dan een grens die je vooraf noemt. Wie vooraf weet waar de vertrouwelijkheid ophoudt, kan zelf kiezen wat hij vertelt.',
          ],
          simpler: [
            'Denk aan een secretaresse die een dictee opschrijft: ze schrijft de woorden op, niet wat ze er zelf van vindt. Pas als alles op papier staat, kan iemand nalezen of het klopt.',
            'Denk aan een huisarts die vertrouwelijkheid belooft, maar vooraf zegt dat ze bij acuut gevaar toch hulp moet inschakelen. Zo weet de patiënt vooraf waar het vertrouwen ophoudt.',
          ],
          ask: [
            'r0',
            'r2',
          ],
        },
        {
          id: 'theme',
          model: { id: 'pm.formats.interviews.theme', after: 0 },
          title: 'Thematiseren',
          teach: [
            'Daarna thematiseren (theming): zet elk punt op een geeltje, groepeer ze in ongeveer vijf thema’s, tel hoeveel mensen elk thema noemden en kies bij elk thema één citaat.',
          ],
          why: [
            'Groeperen maakt van losse punten een patroon. Het aantal mensen laat zien wat vaak voorkomt, en een citaat geeft het thema een stem die de groep herkent.',
          ],
          simpler: [
            'Denk aan wasgoed sorteren: eerst alles op de vloer, dan stapels per soort, dan tellen hoeveel er in elke stapel zit, en bij elke stapel pak je één sprekend stuk om te laten zien.',
          ],
          ask: [
            'r1',
          ],
        },
        {
          id: 'playback',
          title: 'De terugkoppelsessie',
          teach: [
            'Presenteer dit in één terugkoppelsessie (playback session) van een uur aan de hele groep: thema’s, aantallen, citaten. Vraag: wat herkennen jullie, wat missen jullie? Doe nog geen oplossingen.',
          ],
          why: [
            'Eerst herkennen houdt de groep bij wat er is gezegd, en laat zien of je het goed hebt begrepen. Een oplossing erbovenop zou de groep al laten kiezen voordat iedereen hetzelfde beeld heeft.',
          ],
          simpler: [
            'Denk aan een wijkavond waar het wijkteam laat zien wat het in de buurt heeft opgehaald en dan vraagt: herkennen jullie dit, missen jullie iets? Pas daarna wordt er over oplossingen gepraat.',
          ],
          example: {
            kind: 'worked',
            text: 'Een interviewronde bij de afdeling planning van een netbeheerder: negen interviews.\n\nSteekproef: twee planners, twee werkvoorbereiders, een monteur, een inkoper, een teamleider, een manager, een collega van klantenservice. Leidraad met vijf vragen, 45 minuten per gesprek. Tijd: 9 × 45 + 9 × 30 minuten notities = 675 minuten, ongeveer 11 uur.\n\nThematiseren geeft vijf thema’s. Het grootste: “we horen te laat over wijzigingen in de opdracht”, genoemd door 7 van de 9. De terugkoppelsessie duurt een uur; de groep herkent vier van de vijf thema’s en voegt er een toe.',
          },
          ask: [
            'r3',
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Dit hebben we nooit eerder aan iemand verteld.”',
      recall: [
        {
          q: 'In een interview zegt een planner: “De wijzigingen komen bij ons binnen als het werk al is ingepland.” Je noteert: “Slechte communicatie vanuit de opdrachtgever.” Wat is hier mis?',
          options: [
            'Je noteert je eigen interpretatie in plaats van de woorden van de planner',
            'Je noteert te kort: de volledige zin had er letterlijk bij gemoeten',
            'Je noteert te negatief: een interview hoort positieve punten voorop te zetten',
            'Je noteert iets dat de planner misschien niet gelezen wil hebben',
          ],
          answer: 'Je noteert je eigen interpretatie in plaats van de woorden van de planner',
          why: 'Schrijf op in de woorden van de ander: een interpretatie kleurt later het beeld en je kunt haar niet meer terugleggen bij de bron.',
        },
        {
          q: 'Na negen interviews liggen er 54 geeltjes. Wat doe je om er thema’s van te maken?',
          options: [
            'Je sorteert ze op hoe vaak een woord voorkomt en rapporteert de top tien woorden',
            'Je kiest de punten die jij het belangrijkst vindt en werkt daar oplossingen voor uit',
            'Je typt de gesprekken woordelijk uit en bewaart de teksten in een eigen map om later te lezen',
            'Je groepeert ze in ongeveer vijf thema’s, telt hoeveel mensen elk noemden en kiest een citaat',
          ],
          answer: 'Je groepeert ze in ongeveer vijf thema’s, telt hoeveel mensen elk noemden en kiest een citaat',
          why: '“Zeven van de negen noemen de late wijzigingen” zegt een sponsor veel meer dan 54 losse briefjes. Met een citaat erbij hoort hij hoe het voelt. Kies je zelf wat belangrijk is, dan rapporteer je jouw mening.',
        },
        {
          q: 'Je beloofde citaten zonder namen. Een inkoper geeft je een sterk citaat; ze begint met: “Als enige inkoper op deze vestiging…”. Wat doe je ermee?',
          options: [
            'Gebruik het zoals het is, want er staat geen naam in en dus is het anoniem',
            'Zet je eigen samenvatting tussen aanhalingstekens, zodat haar manier van praten wegvalt',
            'Stuur het apart aan de sponsor, zodat het buiten het verslag voor de groep blijft',
            'Schrap de woorden die naar haar wijzen en laat de rest staan zoals ze het zei',
          ],
          answer: 'Schrap de woorden die naar haar wijzen en laat de rest staan zoals ze het zei',
          why: 'Een naam weglaten is niet genoeg als de woorden zelf laten zien wie het zei. Haal weg wat haar herkenbaar maakt, of vraag haar toestemming, en laat de rest in haar eigen woorden staan.',
        },
        {
          q: 'Je sprak twaalf collega’s over hun werk. Nu laat je de hele groep in een uur zien wat je hoorde. Een manager wil de drie grootste problemen meteen oplossen. Wat doe je?',
          options: [
            'Meegaan in het voorstel, want de groep is nu toch bij elkaar',
            'Zijn idee opschrijven en eerst vragen wat de groep herkent en mist',
            'De manager vragen zijn voorstel op papier naar de sponsor te sturen',
            'De groep laten stemmen over welk probleem als eerste aan de beurt is',
          ],
          answer: 'Zijn idee opschrijven en eerst vragen wat de groep herkent en mist',
          why: 'Twaalf gesprekken geven een beeld, maar misschien heb je iets verkeerd begrepen. Klopt het niet, dan los je iets op wat er niet is. Stemmen is ook al kiezen. Zo’n bijeenkomst heet een terugkoppelsessie. Met oplossingen begin je pas daarna.',
        },
        {
          q: 'Je wilt weten waarom orders in het magazijn te laat klaar zijn, en gaat met een paar mensen praten. Met wie? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Orderpickers die het werk zelf doen',
            'Een teamleider en een manager',
            'De mensen die de sponsor noemt, en daar laat je het bij',
            'Iemand van Verkoop, waar de orders vandaan komen',
            'Twintig orderpickers van dezelfde ploeg, want dat gaat snel',
          ],
          answers: [
            'Orderpickers die het werk zelf doen',
            'Een teamleider en een manager',
            'Iemand van Verkoop, waar de orders vandaan komen',
          ],
          why: 'Ieder ziet een ander stuk: de orderpicker het zoeken, de manager de cijfers, Verkoop de late wijzigingen. Twintig mensen uit één ploeg vertellen je vooral twintig keer hetzelfde. De namen van de sponsor zijn een goed begin, maar hij kiest misschien wie het met hem eens is.',
        },
        {
          q: 'Je gaat tien planners interviewen en wilt horen wat jij zelf nog niet bedacht hebt. Met welke vraag begin je het best?',
          options: [
            'Waar loop je in je werk tegenaan?',
            'Vind je dat de planning beter moet?',
            'Zou een andere indeling van de week jou helpen?',
            'Ben je tevreden over de planning?',
          ],
          answer: 'Waar loop je in je werk tegenaan?',
          why: 'Hierop kan iemand niet met ja of nee antwoorden, dus hij gaat vertellen. Misschien noemt hij iets waar jij nooit aan dacht. In de andere drie vragen zit het onderwerp of jouw oplossing er al in.',
        },
        {
          q: 'Je hebt twaalf mensen gesproken over late orders en laat de groep zien wat je hoorde. Koppel elk onderdeel van je verhaal aan een voorbeeld.',
          kind: 'match',
          pairs: [
            [
              'Thema’s',
              '“Het ging vooral over zoeken en over late wijzigingen.”',
            ],
            [
              'Aantallen',
              '“Negen van de twaalf begonnen over het zoeken.”',
            ],
            [
              'Citaten',
              '“Ik loop meer dan ik inpak”, zei een orderpicker.',
            ],
          ],
          why: 'Vertel je alleen waar het over ging, dan weet niemand of het één klacht was of negen. Het aantal maakt dat duidelijk. En de eigen woorden van een collega blijven beter hangen dan jouw samenvatting. Haal wel weg waaraan je iemand herkent.',
        },
      ],
      practice: [
        {
          q: 'Een planner zegt halverwege het gesprek dat de planning gewoon moet worden vervangen. Wat doe je als interviewer?',
          options: [
            'Je valt de planner bij en noteert dat de planning moet worden vervangen',
            'Je vraagt door waar de planner nu tegenaan loopt en wat die ervan merkt',
            'Je legt uit waarom de planning niet zomaar vervangen kan worden',
            'Je gaat door naar de volgende vraag uit de leidraad',
          ],
          answer: 'Je vraagt door waar de planner nu tegenaan loopt en wat die ervan merkt',
          why: '“Vervangen” is zijn oplossing, en je weet nog niet waarvoor. Vraag bijvoorbeeld: “Wanneer had je er vorige week last van?” Val je hem bij of spreek je hem tegen, dan praten jullie over jouw mening en hoor je zijn probleem niet.',
        },
      ],
      situation: {
        scene: 'Je doet een interviewronde bij een maakbedrijf. Een operator zegt halverwege: “Ik vertel het je, maar zeg het alsjeblieft niet tegen mijn teamleider.” Je weet dat de teamleider de lijst met namen van de geïnterviewden heeft.',
        ask: 'Wat doe je?',
        model: '“Goed dat je het zegt. Ik rapporteer alleen thema’s en citaten zonder namen, en ik laat niets bij je teamleider achter dat naar jou terug te leiden is. Als een citaat te herkenbaar zou zijn, laat ik het weg of vraag ik eerst je toestemming. Is dat goed zo?”',
        rubric: [
          'Erkent de zorg over vertrouwelijkheid',
          'Legt uit hoe je anoniem rapporteert',
          'Biedt controle over te herkenbare citaten',
        ],
        pushback: {
          lines: [
            '“Maar je laat toch wel zien wie wat zei als de manager erom vraagt?”',
            '“Anonimiteit is nep, want iedereen kent elkaars woorden.”',
          ],
          model: '“Nee, dat heb ik vooraf met de manager afgesproken: alleen thema’s en citaten zonder namen. Is een citaat te herkenbaar, dan laat ik het weg of vraag ik toestemming. Mocht de manager erop aandringen, dan zeg ik dat ik het niet kan geven, en ik vertel jou dat.”',
          rubric: [
            'Maakt de afspraak met de manager duidelijk',
            'Erkent dat citaten herkenbaar kunnen zijn',
            'Belooft transparant te zijn over druk',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een interviewronde van negen gesprekken opzet en terugkoppelt.',
      terms: [
        {
          term: 'Interviewleidraad',
          def: 'Een korte lijst open vragen die je in elk gesprek gebruikt, zodat de gesprekken vergelijkbaar zijn.',
        },
        {
          term: 'Steekproef over lagen',
          def: 'Een keuze van mensen uit verschillende niveaus en rollen, zodat je niet één kant van het verhaal hoort.',
        },
        {
          term: 'Thematiseren',
          def: 'Punten uit gesprekken groeperen in thema’s en tellen hoeveel mensen elk thema noemden.',
        },
        {
          term: 'Terugkoppelsessie',
          def: 'Eén sessie waarin je de thema’s, aantallen en citaten teruggeeft aan de groep, zonder oplossingen.',
        },
      ],
    },
    {
      id: 'pm.formats.demo',
      gist: 'Laat een demo op de vloer zien waar het gebruikt wordt, vraag om feedback in plaats van goedkeuring, en kies de werkvorm naar de vraag.',
      title: 'Een demo op de vloer en de juiste werkvorm kiezen',
      pre: [
        {
          q: 'Het nieuwe planbord hangt sinds een week in een pilotcel waar twee ploegen werken. Wat is de beste manier om het aan de operators te laten zien?',
          options: [
            'Een presentatie in de kantine, waar beide ploegen tijdens de lunch kunnen komen',
            'Bij het bord zelf, tijdens de ploegwissel, met de operators aan het bord',
            'Een e-mail met een beschrijving van het bord, zodat de operators het zelf kunnen lezen',
            'Een demonstratie door de projectleider aan de dagploeg, de nachtploeg hoort het later',
          ],
          answer: 'Bij het bord zelf, tijdens de ploegwissel, met de operators aan het bord',
          why: 'Op de plek en met de handen aan het bord merk je wat werkt en wat niet, en bij de ploegwissel bereik je beide ploegen. Een presentatie, een mail of één ploeg laat het gebruik buiten beeld.',
        },
      ],
      parts: [
        {
          id: 'review',
          title: 'Een review buiten software',
          teach: [
            'Een review buiten software laat een werkend resultaat zien waar het gebruikt wordt, bijvoorbeeld een pilotcel, een nieuw bord of een nieuw formulier. Nodig de gebruikers en de beslisser uit, 30 tot 45 minuten, en laat een gebruiker het echt proberen. Opbrengst: een lijst met reacties. De Scrum Guide (2020) zegt dat de Sprint Review een werksessie is en nooit een poort om waarde vrij te geven; dat uitgangspunt geldt ook hier.',
          ],
          why: [
            'Een gebruiker die het echt probeert, loopt tegen dingen aan die geen plaatje laat zien. Is de review een werksessie, dan levert ze aanpassingen op; is ze een poort, dan levert ze alleen een ja of nee.',
          ],
          simpler: [
            'Denk aan schoenen kopen: op de foto zien ze er goed uit, maar pas als je erop loopt merk je dat ze knellen. Een foto zegt dat niet.',
          ],
          ask: [
            'r3',
          ],
        },
        {
          id: 'feedback',
          title: 'Feedback versus goedkeuring',
          teach: [
            'Het verschil is feedback versus goedkeuring (feedback versus approval). Vraag om feedback, niet om goedkeuring. “Wat zou je tegenhouden dit te gebruiken?” levert meer op dan “Is dit goed?”. Goedkeuring is een beslissing die ergens anders valt, bij de sponsor of een gate. De demo vraagt wat er beter kan. Schrijf binnen een week op wat je aanpast en wat niet, en waarom, en stuur het terug aan de deelnemers.',
          ],
          why: [
            'Op “Is dit goed?” kun je ja knikken zonder iets te zeggen. “Wat zou je tegenhouden?” vraagt om een concrete drempel, en die kun je weghalen.',
          ],
          simpler: [
            'Denk aan een kapper die vraagt: “Zit het goed?” Iedereen zegt ja. Vraagt hij: “Wat zou je anders willen?”, dan hoort hij dat de pony te kort is.',
          ],
          ask: [
            'r0',
            'r4',
            'c0',
          ],
        },
        {
          id: 'choose',
          title: 'De werkvorm kiezen naar de vraag',
          teach: [
            'Kies de werkvorm naar de vraag en de fase. Wat gebeurt hier eigenlijk? Gembawalk. Wat vinden en missen mensen? Interviewronde. Werkt dit voor jou? Demo. Kan dit gebied nu door een team beter worden? Kaizen-event. In de vroege fase leer je (gembawalk, interviews), in het midden laat je zien (demo), als een gebied begrepen is verbeter je met een team.',
          ],
          why: [
            'Elke vraag heeft een eigen bron van antwoord: je ogen, de mensen zelf, een proefversie of een team dat het gebied verandert. Een werkvorm die bij een andere vraag hoort, geeft een antwoord op de verkeerde vraag.',
          ],
          simpler: [
            'Denk aan een bibliotheek waar je bij elke vraag naar een andere afdeling gaat: de kaartenzaal voor een route, het archief voor een jaartal, de kookboeken voor een recept. De afdeling volgt de vraag.',
          ],
          example: {
            kind: 'faded',
            text: 'Drie momenten in één project bij een maakbedrijf.\n\nA. Week 2: je weet niet wat de planners, ploegleiders en operators van het huidige overleg vinden en missen.\nB. Week 7: een nieuw formulier voor storingsmeldingen wordt in een pilotcel van lijn 3 gebruikt door één ploeg.\nC. Week 12: de verpakkingsafdeling is vol wachttijd en het team wil dat zelf verbeteren.',
            ask: 'Kies voor elk moment de werkvorm en ontwerp de demo voor B: waar, wie, hoe lang en wat laat je de gebruiker doen?',
            reveal: 'A: een interviewronde: losse gesprekken met mensen uit verschillende lagen; de vraag is wat mensen vinden en missen. B: een demo bij het formulier in de pilotcel, voor de operators, de ploegleider en de productiemanager, 30 minuten. Je laat een operator het formulier echt invullen en schrijft de reacties op. Je meldt het vooraf aan de ondernemingsraad als het de meting van mensen raakt. C: een kaizen-event, mits er een eigenaar is voor de verbeteringen; zonder eigenaar eerst die afspraak maken.',
          },
          ask: [
            'r1',
            'r5',
          ],
        },
        {
          id: 'floor',
          title: 'Uitzonderingen op de vloer',
          teach: [
            'Uitzonderingen op de vloer. Ploegendienst: doe de demo bij elke ploeg of bij de ploegwissel; één keer is niet genoeg en de nachtploeg telt mee. Veiligheidsregels: spreek met de leidinggevende wat mag en wat niet, zoals beschermingsmiddelen en verboden zones.',
            'Een ondernemingsraad die geïnformeerd moet worden: meld het vooraf als iets het werk of de meting van mensen verandert. Locaties op afstand: laat een lokale leider de demo doen of doe haar via beeld met iemand ter plekke.',
          ],
          why: [
            'Elke ploeg gebruikt het resultaat, dus elke ploeg moet erop kunnen reageren. De leidinggevende kent de gevaren van de plek en kan zeggen wat er veilig kan.',
            'Wie vooraf niet hoort dat zijn werk of meting verandert, voelt zich overvallen. En iemand ter plekke kan het ding aanwijzen en laten gebruiken, wat via beeld alleen niet lukt.',
          ],
          simpler: [
            'Denk aan een ontruimingsoefening in een kantoor: je houdt haar voor de vroege én de late dienst, en je overlegt met de conciërge welke trappen veilig zijn.',
            'Denk aan een brief aan huurders: je laat vooraf weten dat de lift tijdelijk uitvalt en wat dat voor hen betekent. Woont de eigenaar in het buitenland, dan laat je een buurman de sleutel overhandigen.',
          ],
          ask: [
            'r2',
            'r6',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Mooi dat jullie het laten zien. Maar nu mogen we het niet meer veranderen?”',
      recall: [
        {
          q: 'Je sluit de demo bij het planbord af met “Is dit goed?” De operators knikken, maar een week later gebruikt niemand het bord. Welke vraag had meer opgeleverd?',
          options: [
            'Hoe tevreden ben je over het bord, op een schaal van een tot tien?',
            'Kunnen we dit bord definitief invoeren voor beide ploegen?',
            'Wat zou jou nog tegenhouden om dit bord echt te gebruiken?',
            'Wie van jullie heeft het bord het vaakst gebruikt?',
          ],
          answer: 'Wat zou jou nog tegenhouden om dit bord echt te gebruiken?',
          why: 'Feedback vraagt wat er beter kan; “Is dit goed?” en “kunnen we invoeren?” vragen om goedkeuring, en die beslissing valt elders. Een cijfer zegt niet wat mensen tegenhoudt.',
        },
        {
          kind: 'best',
          q: 'Op lijn 3 gaan steeds meer producten stuk. Iedereen heeft een mening over de oorzaak, maar niemand heeft gezien wat daar misgaat. Wat is de beste eerste stap?',
          options: [
            'Bij beide ploegen langs de lijn lopen en goed kijken',
            'De operators en ploegleiders één voor één interviewen',
            'Met een team vier dagen lang verbeteringen maken op lijn 3',
            'Een mogelijke oplossing bij de lijn laten zien en reacties vragen',
          ],
          answer: 'Bij beide ploegen langs de lijn lopen en goed kijken',
          close: 'De operators en ploegleiders één voor één interviewen',
          why: 'Meningen heb je al genoeg, dus ga kijken: dat heet een gembawalk. Interviewen is beter als je juist wilt weten wat mensen vinden of missen. Hier kan het erna goed helpen. Verbeteren of een oplossing laten zien kan pas als je weet wat er misgaat.',
        },
        {
          q: 'Het nieuwe bord wordt gebruikt door een dag-, avond- en nachtploeg. Je hebt één demo van 30 minuten gepland in de ochtend. Wat doe je?',
          options: [
            'Je laat de dagploeg de demo bijwonen en vraagt hen de rest te informeren',
            'Je stuurt de avond- en nachtploeg een opname van de demo met de vraag om reacties',
            'Je vraagt de ploegleiders de demo namens jou te doen en de reacties door te geven',
            'Je herhaalt de demo bij elke ploeg, bijvoorbeeld bij de ploegwissel',
          ],
          answer: 'Je herhaalt de demo bij elke ploeg, bijvoorbeeld bij de ploegwissel',
          why: '’s Nachts is er misschien minder licht of staat er niemand van de planning klaar. Dat merk je alleen als de nachtploeg het bord zelf uitprobeert. In een filmpje kan niemand iets aanraken, en wat de dagploeg doorvertelt is haar eigen mening.',
        },
        {
          q: 'Een manager wil dat de sponsor bij de demo aan het planbord het werk goedkeurt, “zoals bij de review in Scrum”. Wat zegt de officiële Scrum-gids over zo’n review?',
          options: [
            'Dat een review een poort is, waarin de sponsor het resultaat vrijgeeft',
            'Dat het een werksessie is en geen poort waar het werk eerst nog door moet',
            'Dat een review voor software geldt en niet op de vloer',
            'Dat een review in een vaste zaal moet met de belanghebbenden erbij',
          ],
          answer: 'Dat het een werksessie is en geen poort waar het werk eerst nog door moet',
          why: 'De Scrum-gids van 2020 wil dat mensen samen naar het werk kijken en bespreken wat er daarna moet gebeuren. Moet de sponsor eerst goedkeuren, dan ligt het werk stil tot de demo. Een planbord is geen Scrum, maar het idee helpt hier ook: haal reacties op en ga door.',
        },
        {
          q: 'Aan het eind van een demo stel je de gebruikers een vraag. Koppel elke vraag aan wat je daarmee van hen vraagt.',
          kind: 'match',
          pairs: [
            [
              'Wat zou je tegenhouden dit te gebruiken?',
              'Feedback: wat kan er beter?',
            ],
            [
              'Is dit goed?',
              'Alleen een ja of nee, waar je weinig van leert',
            ],
            [
              'Kunnen we dit invoeren?',
              'Een besluit over invoeren, dat elders valt',
            ],
          ],
          why: '“Wat houdt je tegen” levert op wat beter kan. Op “Is dit goed?” krijg je alleen ja of nee. Of het wordt ingevoerd, beslist de sponsor of een fasepoort, niet de demo.',
        },
        {
          q: 'Je wilt iets te weten komen of verbeteren op de werkvloer. Koppel elke vraag aan de werkvorm die erbij past.',
          kind: 'match',
          pairs: [
            [
              'Wat gebeurt hier eigenlijk?',
              'Gembawalk',
            ],
            [
              'Wat vinden en missen mensen?',
              'Interviewronde',
            ],
            [
              'Werkt dit voor jou?',
              'Demo',
            ],
            [
              'Kan dit gebied nu door een team beter worden?',
              'Kaizen-event',
            ],
          ],
          why: 'Wat er gebeurt zie je met eigen ogen: een gembawalk. Wat iemand mist, moet hij je vertellen: een interview. Of iets werkt, merkt de gebruiker pas als hij het probeert: een demo. En samen verbeteren kost dagen: een kaizen-event.',
        },
        {
          q: 'Je gaat gebruikers op de werkvloer iets nieuws laten uitproberen: een demo. Wat regel je vooraf? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Met de leidinggevende afspreken welke beschermingsmiddelen verplicht zijn',
            'De demo één keer houden, want de nachtploeg leest de uitkomst wel',
            'De ondernemingsraad melden als de demo de meting van mensen verandert',
            'Bij een locatie op afstand een lokale leider laten helpen',
            'Het veiligheidsgesprek overslaan, want een demo is maar een kort bezoek',
          ],
          answers: [
            'Met de leidinggevende afspreken welke beschermingsmiddelen verplicht zijn',
            'De ondernemingsraad melden als de demo de meting van mensen verandert',
            'Bij een locatie op afstand een lokale leider laten helpen',
          ],
          why: 'Ook wie tien minuten op bezoek is, kan een ongeluk krijgen. De ondernemingsraad moet iets kunnen zeggen als mensen anders gemeten worden. En op een andere locatie helpt iemand die de mensen kent. De nachtploeg krijgt een eigen demo.',
        },
      ],
      practice: [
        {
          q: 'Een sponsor wil de demo laten eindigen met een handtekening voor akkoord van de gebruikers. Wat zeg je?',
          options: [
            'Prima, een handtekening laat zien dat het resultaat is aanvaard',
            'Dat kan als de gebruikers ook de reacties tekenen',
            'De demo vraagt om feedback; goedkeuring is een besluit dat elders valt',
            'Een handtekening is niet nodig omdat een demo geen resultaat oplevert',
          ],
          answer: 'De demo vraagt om feedback; goedkeuring is een besluit dat elders valt',
          why: 'Moet iemand tekenen, dan noemt hij kleine problemen niet meer, terwijl je die juist wilt horen. De gebruikers zeggen wat er beter kan. Of het zo wordt ingevoerd, beslist daarna de sponsor.',
        },
      ],
      situation: {
        scene: 'Je organiseert een demo van een nieuw bord in een pilotcel. De productiemanager komt kijken en zegt tegen de operators: “Dit gaat het worden, jullie moeten het gewoon gebruiken.” De operators zeggen niets meer.',
        ask: 'Wat doe je?',
        model: '“Dank u wel dat u erbij bent. Ik zou graag willen horen wat de operators ervan vinden voordat we het uitrollen. Mag ik hen vragen wat hen zou tegenhouden het te gebruiken? Wat zij zeggen gebruiken we om het aan te passen, en over een week laat ik zien wat we hebben veranderd.”',
        rubric: [
          'Dankt de manager voor zijn aanwezigheid',
          'Draait de vraag om naar wat gebruik zou tegenhouden',
          'Belooft binnen een week te laten zien wat er veranderd is',
        ],
        pushback: {
          lines: [
            '“Ik wil niet dat ze denken dat ze mogen kiezen. Het is besloten.”',
            '“Als ik hier commentaar toelaat, krijg ik straks weerstand.”',
          ],
          model: '“Dat begrijp ik. Ik zeg dan duidelijk dat het bord blijft maar dat de inrichting nog kan veranderen. Dat is eerlijker dan vragen of het goed is. Reacties nu voorkomen weerstand later, want we passen dingen aan voor de uitrol, niet erna.”',
          rubric: [
            'Erkent dat het besluit genomen is',
            'Scheidt wat vaststaat van wat open is',
            'Koppelt reacties aan minder weerstand later',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een demo op de vloer ontwerpt en hoe je kiest tussen de vier werkvormen.',
      terms: [
        {
          term: 'Review',
          def: 'Een sessie waarin je het werkende resultaat laat zien aan de gebruikers en de beslisser, om te horen wat er beter kan.',
        },
        {
          term: 'Werkend resultaat',
          def: 'Iets dat gebruikers echt kunnen proberen, geen plan of presentatie.',
        },
        {
          term: 'Feedback versus goedkeuring',
          def: 'Feedback vraagt wat er beter kan; goedkeuring is een beslissing die elders valt.',
        },
        {
          term: 'Pilotcel',
          def: 'Eén afgebakend deel van de vloer waar een nieuwe werkwijze eerst wordt uitgeprobeerd.',
        },
      ],
    },
    {
      id: 'pm.formats.kaizenevent',
      gist: 'Een kaizen-event slaagt als de eigenaar van het gebied mensen vrijmaakt, de sponsor de week beschermt en een opvolglijst de acties borgt.',
      title: 'Een kaizen-event laten doen',
      pre: [
        {
          q: 'Een productiemanager wil dat een team volgende maand een hele week lijn 2 verbetert. De producten voor die week liggen al klaar. Wat moet je eerst weten, omdat de week anders na afloop niets oplevert?',
          options: [
            'Hoeveel geld de verbetering aan het eind van de week moet besparen',
            'Wie de week gaat begeleiden en of die persoon dan tijd heeft',
            'In welke ruimte het team werkt en hoe de dagen eruitzien',
            'Wie mensen vrijgeeft, en wie de losse punten afmaakt',
          ],
          answer: 'Wie mensen vrijgeeft, en wie de losse punten afmaakt',
          why: 'Na een week is er altijd iets niet af. Zonder iemand die dat overneemt, werkt de lijn binnen een maand weer op de oude manier. En geeft niemand de mensen vrij, dan lopen ze halverwege weg. Een doel, begeleider en zaal regel je daarna.',
        },
      ],
      parts: [
        {
          id: 'cost',
          title: 'Wat een event kost',
          teach: [
            'Een kaizen-event is een korte, gerichte verbeterweek van een team voor één gebied. Hier gaat het om het kaizen-event laten doen (commissioning an event): de beslissing erover. Kosten bij een gangbaar event: zes tot tien mensen, drie tot vijf dagen, gemiste productie, overwerk en vervanging. Reken in persoonsuren: 8 mensen × 4 dagen × 8 uur = 256 uur, nog zonder productieverlies. In DMAIC perst een kaizen-event Analyse en Improve in één week samen, voor één gebied.',
          ],
          why: [
            'Elke persoon telt voor elke dag mee, dus de uren groeien met mensen én dagen. Verlies aan productie en overwerk komen daar nog bij, dus de rekening is groter dan de uren alleen.',
          ],
          simpler: [
            'Denk aan vrijwilligers die een rivieroever schoonmaken: meer mensen en meer dagen betekent meer uren. Wat ze elders hadden kunnen doen, blijft liggen en telt ook mee.',
          ],
          ask: [
            'r0',
          ],
        },
        {
          id: 'sponsor',
          title: 'De rol van eigenaar en sponsor',
          teach: [
            'Wie maakt de mensen vrij? Dat is de eigenaar van het gebied, meestal de productiemanager. De sponsor opent het event, beschermt de week (geen telefoontjes naar het team) en is bij de afsluitpresentatie (close-out report-out) om te horen wat het team vond en voorstelde. De sponsor besluit daar zoveel mogelijk meteen. Zonder zo’n rol wordt de afsluiting een toelichting zonder gevolgen.',
          ],
          why: [
            'Alleen de eigenaar van het gebied kan mensen en tijd vrijmaken. En een voorstel dat meteen een besluit krijgt, wordt uitgevoerd; een voorstel dat naar een volgend overleg gaat, koelt af.',
          ],
          simpler: [
            'Denk aan een ziekenhuisafdeling die een nieuwe werkwijze test: het afdelingshoofd maakt de mensen vrij, de directeur geeft het startsein en houdt de proef rustig, en luistert aan het eind en beslist meteen wat blijft.',
          ],
          ask: [
            'r1',
            'r4',
          ],
        },
        {
          id: 'follow',
          model: { id: 'pm.formats.kaizenevent.follow', after: 0 },
          title: 'De opvolglijst',
          teach: [
            'De opvolglijst (follow-up list) maakt of breekt het event: elke actie met eigenaar en datum, in de eerste 30 dagen elke week een kwartier bij elkaar. Eén persoon bezit de lijst na afloop. Geen eigenaar, dan blijven de verbeteringen liggen en leert de afdeling dat events een hoop moeite zonder resultaat zijn.',
          ],
          why: [
            'Na het event valt iedereen terug in het gewone werk. Een actie met een eigenaar en een datum staat dan op iemands lijst, en de wekelijkse korte afspraak houdt haar zichtbaar.',
          ],
          simpler: [
            'Denk aan een nieuwe sportschool: na de eerste enthousiaste week verdwijnt het voornemen. Met een vaste trainingsmaat en een weekschema blijf je gaan, want iemand rekent op je.',
          ],
          example: {
            kind: 'faded',
            text: 'De productiemanager van een maakbedrijf wil “volgende maand een kaizenweek” op een lijn waar zeven mensen werken. De lijnleider wil wel meedoen, maar heeft na afloop nauwelijks tijd voor de verbeteringen en de manager zegt: “Het team regelt dat zelf wel.” De lijn draait op volle orde en de ploegleider vreest voor de levering.',
            ask: 'Wat spreek je af over de opvolging voordat het event plaatsvindt? Wat kost het en wie betaalt dat?',
            reveal: 'Eerst een eigenaar met mandaat en tijd, bijvoorbeeld de lijnleider met twee uur per week voor 30 dagen, en één probleem in één getal (de omsteltijd). De opvolglijst gaat naar één persoon, met een eigenaar en een datum per actie. Kosten: 7 mensen × 4 dagen × 8 uur = 224 persoonsuren, plus productie die in die dagen wegvalt; spreek af wie dat betaalt en welke levering ze eerst naar voren halen.',
          },
          ask: [
            'r5',
          ],
        },
        {
          id: 'no',
          title: 'Wanneer geen event',
          teach: [
            'Wanneer geen event? Als er geen eigenaar na afloop is, als het probleem metingen over maanden nodig heeft (zeldzame storingen, variatie) of als het gebied binnenkort reorganiseert. Kies dan dagelijkse kaizen of een kleiner event.',
          ],
          why: [
            'Een event duurt een paar dagen, dus het ziet alleen wat in die dagen gebeurt. Zonder eigenaar, bij een probleem dat maanden metingen nodig heeft of in een gebied dat verandert, verdwijnt het resultaat of past het niet.',
          ],
          simpler: [
            'Denk aan een weerbericht maken na een regenachtige middag. Een middag laat het klimaat niet zien. Een event van een paar dagen ziet ook maar een klein stuk van een probleem dat maanden loopt.',
          ],
          ask: [
            'r2',
            'c0',
          ],
        },
        {
          id: 'inspection',
          title: 'De gembawalk van directeuren',
          teach: [
            'Ook de gembawalk van directeuren is een valkuil: die wordt snel een inspectieronde (inspection tour) waarbij mensen opruimen en zwijgen. Spreek af dat de ronde om te leren is, loop mee met de lijnleider, stel vragen in plaats van oordelen, geef ter plekke geen opdrachten behalve bij veiligheid en vertel achteraf wat je leerde.',
          ],
          why: [
            'Mensen letten op wat een bezoek van de directie voor hen kan betekenen. Lijkt de ronde op een controle, dan tonen ze het nette en zwijgen ze. Vragen in plaats van oordelen laat zien dat leren het doel is.',
          ],
          simpler: [
            'Denk aan een verhuurder die een inspectie van een huurflat aankondigt. De huurder ruimt op en laat alleen het nette zien. Een buurman die belangstellend vraagt hoe het woont, hoort veel meer.',
          ],
          ask: [
            'r3',
          ],
        },
      ],
      said: 'Wat je hoort in projecten: “Het event was geweldig, maar daarna is er niets meer gebeurd.”',
      recall: [
        {
          q: 'Een manager wil acht operators vier dagen vrijmaken voor een kaizen-event, een korte verbeterweek. Hij zegt: “Dat kost niets extra, ze staan toch op de loonlijst.” Met welke vraag laat je hem zien wat het wel kost?',
          options: [
            '“Wie doet die vier dagen hun gewone werk?”',
            '“Wat verdienen deze acht mensen per uur?”',
            '“Wat kosten de zaal en de lunches die week?”',
            '“Wat levert de verbetering ons per jaar op?”',
          ],
          answer: '“Wie doet die vier dagen hun gewone werk?”',
          why: 'Hun loon loopt inderdaad door, dus met het uurloon overtuig je hem niet. Maar hun werk blijft liggen, komt terug als overwerk of gaat naar een vervanger. Dat zijn de echte kosten. De opbrengst heb je pas daarna nodig, om te zien of het de moeite waard is.',
        },
        {
          q: 'De sponsor van een kaizen-event van vier dagen vraagt wat hij zelf moet doen. Wat zeg je?',
          options: [
            'De week openen, mensen vrijhouden en op de laatste dag beslissen',
            'De week zelf leiden, zodat het team ziet dat het belangrijk is',
            'Weg blijven tot het verslag er is, zodat het team vrij kan denken',
            '’s Middags langskomen en zeggen welke ideeën van het team goed zijn',
          ],
          answer: 'De week openen, mensen vrijhouden en op de laatste dag beslissen',
          why: 'Opent hij de week, dan weet iedereen dat het belangrijk is en haalt niemand mensen weg. Zegt hij op de laatste dag ja of nee, dan kan het team meteen door. Leidt hij de week of keurt hij elke middag ideeën, dan wacht het team op zijn mening.',
        },
        {
          q: 'Een manager wil dat een team een week lang zijn afdeling verbetert. Over twee maanden wordt de afdeling opgesplitst, en niemand wil na die week de open punten afmaken. Wat stel je voor?',
          options: [
            'De week laten doorgaan, en op de laatste dag iemand voor de open punten zoeken',
            'De week drie maanden uitstellen en dan met hetzelfde plan houden',
            'De week niet doen, maar kleine verbeteringen tijdens het gewone werk',
            'De week laten leiden door iemand van buiten, die de open punten bijhoudt',
          ],
          answer: 'De week niet doen, maar kleine verbeteringen tijdens het gewone werk',
          why: 'Over twee maanden ziet de afdeling er anders uit, dus een grote verbetering is dan weggegooid. Kleine verbeteringen leveren meteen iets op. Iemand van buiten kan de punten bijhouden, maar niet de mensen aansturen die ze moeten afmaken. Na de splitsing past het oude plan niet meer.',
        },
        {
          q: 'Twee directeuren liepen maandag een ronde over de werkvloer om te zien hoe het werk gaat (gembawalk). De ploegleider zegt: “Alles was ineens brandschoon en niemand vertelde iets.” Wat had vooraf afgesproken moeten worden?',
          options: [
            'Dat de directeuren ter plekke opdrachten geven, zodat de ronde iets oplevert',
            'Dat ze komen om te leren: wel vragen, geen oordeel',
            'Dat de ploegleider de vloer rustig mag voorbereiden',
            'Dat er één directeur komt, zodat het minder druk is',
          ],
          answer: 'Dat ze komen om te leren: wel vragen, geen oordeel',
          why: 'Een gembawalk van directeuren wordt snel een inspectieronde waarbij mensen opruimen en zwijgen. Afspraken: de ronde is om te leren, loop mee met de lijnleider, stel vragen in plaats van oordelen en geef ter plekke geen opdrachten behalve bij veiligheid.',
        },
        {
          q: 'Een team verbetert vier dagen lang een productielijn. Koppel elke persoon en elk moment aan wat er dan van hem nodig is.',
          kind: 'match',
          pairs: [
            [
              'De chef van de lijn, vooraf',
              'Regelt dat de teamleden die dagen geen ander werk hebben',
            ],
            [
              'De sponsor, op de eerste ochtend',
              'Zegt waarom dit belangrijk is en dat het team met rust wordt gelaten',
            ],
            [
              'De sponsor, op de laatste middag',
              'Hoort de voorstellen en zegt waar mogelijk meteen ja of nee',
            ],
          ],
          why: 'Worden teamleden tussendoor weggeroepen, dan komt er niets af. Zegt de sponsor dat het telt, dan durft niemand ze te storen. En krijgt het team aan het eind geen antwoord, dan blijven de voorstellen op een lijst staan en was het werk voor niets.',
        },
        {
          q: 'Een team heeft in vier dagen een werkplek verbeterd: een kaizen-event. Er zijn nog twaalf acties open. De vorige keer bleef zo’n lijst liggen. Wat spreek je nu af? Kies alle juiste antwoorden.',
          kind: 'all',
          options: [
            'Elke actie krijgt een eigenaar en een datum',
            'Eén persoon bewaakt de lijst na afloop',
            'De begeleider van het event werkt de open acties zelf af',
            'Het team komt de eerste 30 dagen elke week kort bij elkaar',
            'De lijst komt over drie maanden terug in het managementoverleg',
          ],
          answers: [
            'Elke actie krijgt een eigenaar en een datum',
            'Eén persoon bewaakt de lijst na afloop',
            'Het team komt de eerste 30 dagen elke week kort bij elkaar',
          ],
          why: 'Na het event gaat ieder terug naar zijn gewone werk, en dan blijft de rest snel liggen. Vraagt één iemand elke week hoe het staat, dan gebeurt het wel. Na drie maanden is de vaart eruit. En doet de begeleider het werk, dan is de werkplek niet meer van het team.',
        },
      ],
      practice: [
        {
          q: 'Een machine valt ongeveer twee keer per jaar uit, op onverwachte momenten. Niemand weet waardoor. De afdeling wil er een team een week op zetten: een kaizen-event. Wat raad je aan?',
          options: [
            'Doen, in de maand waarin de laatste storing was',
            'Doen, met de leverancier van de machine in het team',
            'Niet doen, maar het dagelijks in het teamoverleg bespreken',
            'Niet doen, maar maandenlang bijhouden wat er gebeurt',
          ],
          answer: 'Niet doen, maar maandenlang bijhouden wat er gebeurt',
          why: 'De kans is klein dat de storing net in die week komt, en dan valt er niets te zien. Schrijf dus maandenlang op wat er rond de machine gebeurt. Een event met de leverancier past als je het probleem elke dag ziet. Dagelijks bespreken levert zonder gegevens vooral meningen op.',
        },
      ],
      situation: {
        scene: 'Een directeur bij een netbeheerder wil “een kaizenweek” bij een planafdeling. Hij laat je de datum van volgende maand zien en zegt dat hij zelf de eerste dag komt kijken. Er is nog niet gesproken met de teamleider.',
        ask: 'Wat zeg je?',
        model: '“Dank u voor het initiatief. Voordat we de datum vastleggen, wil ik met de teamleider praten: wie neemt de verbeteringen over, wie maakt het team vrij en waar valt het werk dan? Als u op de eerste dag komt, kunt u het beste openen en vertellen wat u wilt leren, en de laatste dag terugkomen om te horen wat het team heeft gevonden.”',
        rubric: [
          'Dankt voor het initiatief',
          'Vraagt naar eigenaar en vrijmaken van mensen',
          'Geeft de directeur een nuttige rol',
        ],
        pushback: {
          lines: [
            '“Ik heb geen tijd om dat allemaal te regelen. Regel jij dat maar.”',
            '“Het gaat om de resultaten. De rest vinden ze zelf wel uit.”',
          ],
          model: '“Ik regel de voorbereiding, maar twee dingen kan alleen u: de teamleider vrijmaken en besluiten wie de opvolging doet. Dat kost u een kwartier. Als dat ontbreekt, krijgt u een week met enthousiasme en daarna niets. Zullen we dat kwartier deze week plannen?”',
          rubric: [
            'Neemt de voorbereiding op zich',
            'Maakt duidelijk wat alleen de directeur kan',
            'Stelt een kort moment voor deze week voor',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wat een kaizen-event kost, wat je vooraf afspreekt en wanneer je nee zegt.',
      terms: [
        {
          term: 'Kaizen-event laten doen',
          def: 'De beslissing een kaizen-event te laten plaatsvinden: kosten, wie vrijmaakt en wie opvolgt.',
        },
        {
          term: 'Afsluitpresentatie',
          def: 'De presentatie aan het eind van het event waarin het team laat zien wat het vond en voorstelt, en de sponsor besluit.',
        },
        {
          term: 'Opvolglijst',
          def: 'De acties die na het event openstaan, elk met eigenaar en datum, bij één persoon in beheer.',
        },
        {
          term: 'Inspectieronde',
          def: 'Een ronde over de vloer waarbij mensen zich beoordeeld voelen, opruimen en zwijgen, in plaats van vertellen.',
        },
      ],
    },
  ],
};
