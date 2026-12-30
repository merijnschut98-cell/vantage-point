// perf.conversation (Nederlands, concept): onderwerp C1 Het prestatiegesprek, vier niveaus.
// Niveaus: Basis (purpose) leert welk soort gesprek je voert en feit, verklaring en oordeel uit elkaar houden.
// Werkkennis (dialogue, uit pm.perform.dialogue) leert het gesprek van begin tot eind: feiten, oorzaak, afspraak.
// Gevorderd (stuck) leert kiezen als het vastloopt. Expert (person) leert waar het een personeelszaak wordt en daar netjes stoppen.
export default {
  lessons: [
    {
      id: 'perf.conversation.purpose',
      gist: 'Weet welk soort gesprek je voert, en houd feit, verklaring en oordeel uit elkaar.',
      title: 'Een gesprek over een cijfer',
      pre: [
        {
          q: 'Een teamleider zegt tegen een monteur: “Je loopt weer achter.” Wat is het eerste probleem met die zin?',
          options: ['Hij is te kort en te direct voor een gesprek over orders', 'Hij mengt wat er gebeurde met wat de teamleider ervan vindt', 'Hij had per mail gemoeten, zodat de monteur er rustig over kan denken', 'Hij komt te laat, want achterlopen zie je al halverwege de week'],
          answer: 'Hij mengt wat er gebeurde met wat de teamleider ervan vindt',
          why: 'De monteur hoort een oordeel en weet niet eens om welk cijfer het gaat. Lengte, mail of timing lossen dat niet op.',
        },
      ],
      parts: [
        {
          id: 'kinds',
          title: 'Vier soorten gesprekken',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. De mensen met wie je praat, werken niet voor jou.\n\nEen gesprek over een cijfer kan vier dingen zijn: horen hoe het staat, een resultaat verbeteren, iemand beoordelen, of iemand helpen leren.',
            'Horen hoe het staat: “Hoe ver zijn jullie?” Een resultaat verbeteren: “Wat hield de orders tegen?” Beoordelen is een oordeel over iemand zelf, vaak met gevolgen voor zijn baan of loon. Helpen leren: “Wat zou je de volgende keer anders doen?”\n\nBeoordelen is de taak van zijn leidinggevende, niet van jou.',
          ],
          why: [
            'Wie niet weet wat voor gesprek dit is, gaat uit van het ergste. Dan kiest hij zijn woorden voorzichtig en hoor jij minder.',
            'Elk gesprek vraagt iets anders van de ander: een stand, een uitleg, een oordeel ondergaan of nadenken. Zeg je welk van de vier het is, dan weet hij wat hij kan doen.',
          ],
          simpler: [
            'Denk aan een bezoek bij de dokter. Een controle, een klacht en een keuring voelen heel verschillend, ook al zit je in dezelfde stoel. Weet je niet welk van de drie het is, dan houd je je mond.',
            'Denk aan sport. Vragen hoe de stand is, een oefening verbeteren, een speler beoordelen en iemand iets leren zijn vier soorten aandacht. Een trainer die ze door elkaar haalt, brengt zijn spelers in de war.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'split',
          title: 'Feit, verklaring, oordeel',
          teach: [
            'Houd drie dingen uit elkaar. Het feit is wat het cijfer zegt, bijvoorbeeld “7 van de 10 orders gingen op de geplande dag weg”. De verklaring is wat jij denkt dat erachter zit. Het oordeel is wat jij ervan vindt.',
            '• Een feit kun je samen nakijken.\n• Een verklaring is een vermoeden: dat moet je nog controleren, dus vraag ernaar.\n• Een oordeel is jouw mening over goed of slecht.\n\nZeg in het gesprek eerst het feit.',
          ],
          why: [
            'De ander kan het met een getal eens zijn en met jouw uitleg niet. Haal je ze door elkaar, dan verwerpt hij het hele verhaal tegelijk.',
            'Over een feit hoeft niemand zich te verdedigen: het staat in het systeem. Begin je met jouw mening, dan gaat het gesprek over jou en hem.',
          ],
          simpler: [
            'Denk aan een natte vloer. Dat de vloer nat is, zie je. Dat de kraan lekt, vermoed je. Dat iemand slordig is, vind je. Alleen het eerste kun je meteen samen controleren.',
            'Denk aan een scheidsrechter die kijkt waar de bal neerkwam. Dat kun je op de beelden terugzien. Waarom de speler zo schoot, weet hij niet. Of het een slechte actie was, is zijn mening.',
          ],
          ask: ['r1'],
          model: { id: 'perf.conversation.purpose.split', after: 1 },
        },
        {
          id: 'mix',
          title: 'Wat er misgaat bij mengen',
          teach: [
            'Stel: je zegt tegen ploegleider Ron “Jullie plannen slecht”, terwijl je alleen een cijfer hebt gezien. Dat is een oordeel met een verklaring erin. Ron gaat zich verdedigen of valt stil. In beide gevallen hoor je niet wat er speelt.',
            'Het gaat ook mis als je twee soorten gesprekken mengt. Vraag je hoe het staat en geef je er een oordeel bij, dan wordt de volgende stand vaak mooier gemaakt dan hij is.\n\nKies dus vooraf wat voor gesprek het is, en zeg dat.',
          ],
          why: [
            'Wie zich aangevallen voelt, beschermt zichzelf. Dat kost aandacht die anders naar het werk zou gaan.',
            'Mensen merken snel wat er gebeurt na een eerlijk antwoord. Volgt er kritiek op, dan kun je de volgende keer een voorzichtiger antwoord verwachten.',
          ],
          simpler: [
            'Denk aan een vriend die vraagt hoe je weekend was en daarna zegt dat je het verkeerd hebt besteed. De volgende keer zeg je alleen nog dat het prima was.',
            'Denk aan een kind dat een gebroken glas opbiecht en meteen straf krijgt. De volgende keer liggen de scherven stilletjes onder de bank. Wat je na een eerlijk antwoord doet, bepaalt het volgende antwoord.',
          ],
          ask: ['r2'],
        },
        {
          id: 'example',
          title: 'Voorbeeld: “Je loopt weer achter”',
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Je helpt een fabriek met keukenkasten. Bij het dagbord hoor je jezelf bijna tegen ploegleider Ron zeggen: “Je loopt weer achter.” Haal die zin uit elkaar. In de tabel staat per soort wat je kunt zeggen.\n\nFeit: vorige week gingen 7 van de 10 orders op de geplande dag weg.\nVerklaring: het plaatmateriaal komt te laat.\nOordeel: Ron plant slecht.\n\nHet woord “weer” klinkt als een oordeel over Ron, en “loopt achter” zegt niet hoeveel.\n\nVoor je met Ron praat, heb je nagekeken dat 7 van de 10 orders op tijd geen gewone week is. Hoe je dat doet, komt in de volgende les.\n\nWelk soort gesprek is dit? Je wilt het resultaat verbeteren, niet Ron beoordelen. Dan klinkt het zo: “Ron, vorige week gingen 7 van de 10 orders op de geplande dag weg. Ik wil met je kijken wat de andere 3 tegenhield. Heb je nu tien minuten?”',
            split: 'Voor je met Ron praat, heb',
          },
          pictures: [
            {
              id: 'perf.conversation.purpose.split',
              alt: 'Tabel met drie rijen: feit, verklaring en oordeel, elk met een zin die erbij hoort.',
            },
          ],
          ask: ['r3', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Wacht even, is dit een update of gaan we iets oplossen?”',
      recall: [
        {
          q: 'Je wilt van een werkvoorbereider alleen weten hoe het ervoor staat met zijn dossiers. Welke zin past bij dat gesprek?',
          options: ['“Even tussendoor: waarom lig je toch zo ver achter met de dossiers?”', '“Even tussendoor: hoeveel van de dossiers zijn vandaag al klaar?”', '“Even tussendoor: wat wil je bij deze dossiers nog leren?”', '“Even tussendoor: vind je zelf dat je genoeg dossiers afkrijgt?”'],
          answer: '“Even tussendoor: hoeveel van de dossiers zijn vandaag al klaar?”',
          why: 'Bij “waarom lig je toch zo ver achter” gaat hij zich verdedigen, bij “wat wil je bij deze dossiers nog leren” denkt hij dat er iets mis is met zijn werk, en bij “vind je zelf” voelt hij zich beoordeeld. Alleen de vraag naar het aantal vraagt een stand.',
        },
        {
          q: 'Je bereidt een gesprek voor. Welke van deze zinnen zijn feiten die je samen kunt nakijken? Kies alles wat klopt.',
          kind: 'all',
          options: ['De orders zijn te laat door het plaatmateriaal', 'Dinsdag stond lijn 3 vier uur stil', 'Van de 20 pallets gingen er 16 op tijd weg', 'Die ploeg neemt de orders niet serieus genoeg', 'Donderdag duurde het omstellen 50 minuten'],
          answers: ['Dinsdag stond lijn 3 vier uur stil', 'Van de 20 pallets gingen er 16 op tijd weg', 'Donderdag duurde het omstellen 50 minuten'],
          why: 'Een feit kun je terugzoeken. “Door het plaatmateriaal” is een verklaring die nog niemand heeft gecontroleerd, en “niet serieus genoeg” is een oordeel. Noem je die als feit, dan gaat de ander ertegen vechten.',
        },
        {
          q: 'Je vraagt een medewerker elke ochtend hoe zijn werk ervoor staat, en na elk antwoord zeg je wat je ervan vindt. Wat gebeurt er waarschijnlijk met zijn antwoorden?',
          options: ['Ze worden korter en eerlijker, omdat mensen weten wat jij wilt horen', 'Ze blijven hetzelfde, zolang je oordeel rustig klinkt', 'Ze worden voorzichtiger, en slecht nieuws hoor je pas veel later', 'Ze worden uitgebreider en eerlijker, omdat mensen merken dat je goed luistert'],
          answer: 'Ze worden voorzichtiger, en slecht nieuws hoor je pas veel later',
          why: 'Wie na zijn antwoord een oordeel krijgt, gaat zich indekken. Ook een vriendelijk oordeel is een oordeel.',
        },
        {
          q: 'Een collega zag dat 3 van de 8 dozen zonder label weggingen. Welke zin houdt feit en oordeel uit elkaar?',
          options: ['“Jullie doen je best, maar met de labels gaat het nog niet helemaal goed.”', '“Er gingen vandaag weer dozen zonder label weg, kunnen jullie daar op letten?”', '“Het lijkt erop dat de instructie niet gelezen is, want er missen labels.”', '“Vandaag gingen 3 van de 8 dozen zonder label weg. Weten jullie hoe dat kwam?”'],
          answer: '“Vandaag gingen 3 van de 8 dozen zonder label weg. Weten jullie hoe dat kwam?”',
          why: '“Niet helemaal goed” is een oordeel zonder getal. “Weer” maakt er een verwijt van. “Niet gelezen” is een verklaring die de ander eerst moet ontkennen. De juiste zin noemt het getal en vraagt ernaar.',
        },
      ],
      practice: [
        {
          q: 'Koppel elke zin aan het soort gesprek waar hij bij hoort.',
          kind: 'match',
          pairs: [
            ['Horen hoe het staat', '“Staat de nieuwe kraan al?”'],
            ['Een resultaat verbeteren', '“Waar liep de levering op vast?”'],
            ['Iemand beoordelen', '“Ik vind je dit kwartaal niet goed genoeg.”'],
            ['Iemand helpen leren', '“Hoe zou jij die meting nu aanpakken?”'],
          ],
          why: 'Een stand vraag je kort, bij verbeteren zoek je wat tegenhield, een beoordeling is een oordeel over de persoon, en leren begint bij zijn eigen aanpak.',
        },
        {
          q: 'Je kijkt met planner Ron naar de tien klussen die hij vorige week inplande. Hij vraagt: “Zeg het maar gewoon: vind je dat ik slecht plan?” Wat zeg je?',
          options: ['“Dat weet ik niet. Ik zag 7 van de 10 op tijd en wil de rest begrijpen.”', '“Nee hoor, je doet het prima, het was gewoon een lastige week voor iedereen.”', '“Een beetje wel, maar met een beter schema kunnen we dat oplossen.”', '“Over jouw plannen wil ik het nu niet hebben, laten we doorgaan.”'],
          answer: '“Dat weet ik niet. Ik zag 7 van de 10 op tijd en wil de rest begrijpen.”',
          why: 'Bij “je doet het prima” denkt Ron dat er niets te bespreken is. Bij “een beetje wel” gaat hij zijn planning verdedigen. Zeg je dat je het er nu niet over wilt hebben, dan vermoedt hij dat je wel een oordeel hebt en het achterhoudt. Het eerlijke antwoord brengt hem terug bij het werk.',
        },
      ],
      situation: {
        scene: 'Nu ben je niet de consultant: je bent aanvoerder van je eigen hockeyteam. Bram heeft drie van de laatste zes trainingen gemist. De trainer zegt tegen jou: “Zeg hem dat hij er met de pet naar gooit.” Na de wedstrijd sta je naast Bram.',
        ask: 'Wat zeg je tegen Bram?',
        model: '“Bram, heb je even? Je was er drie van de laatste zes trainingen niet. Ik wil snappen wat er speelt en kijken wat wel lukt. Wat zit er in de weg?” Daarna houd ik mijn mond en laat ik hem praten. De woorden van de trainer gebruik ik niet: dat is een oordeel, en ik weet de reden nog niet.',
        rubric: [
          'Noemt het feit: drie van de laatste zes trainingen gemist',
          'Laat het oordeel van de trainer weg',
          'Vraagt wat er speelt in plaats van een verklaring in te vullen',
        ],
        pushback: {
          lines: [
            'Heeft de trainer je soms gestuurd?',
            'Anderen missen ook trainingen. Waarom krijg ik dit praatje?',
          ],
          model: 'Hij begon erover, dat klopt. Maar ik vraag het ook voor mezelf: je was er drie van de zes keer niet en we missen je. Anderen spreek ik ook aan als ze vaak weg zijn. Hoe zit het bij jou, en welke trainingen lukken wel?',
          rubric: [
            'Is eerlijk over de trainer, maar herhaalt zijn oordeel niet',
            'Blijft bij het aantal gemiste trainingen',
            'Vraagt wat wel lukt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden het verschil uit tussen een feit, een verklaring en een oordeel, met één cijfer als voorbeeld.',
      terms: [
        { term: 'Feit', def: 'Wat je samen kunt nakijken, zoals “7 van de 10 orders gingen op de geplande dag weg”.' },
        { term: 'Verklaring', def: 'Wat jij vermoedt dat erachter zit; je weet het pas als je het hebt gecontroleerd.' },
        { term: 'Oordeel', def: 'Jouw mening over goed of slecht, vaak over de persoon.' },
      ],
    },
    {
      id: 'perf.conversation.dialogue',
      gist: 'Een prestatiegesprek heeft drie stappen: feiten, oorzaak, afspraak; spring niet van een rood cijfer naar “beter je best doen”.',
      title: 'Feiten, oorzaak, afspraak',
      pre: [
        {
          q: 'Het weekcijfer van een team is rood geworden, onder het doel op het bord. Waar hoort de eerste vraag in een goed prestatiegesprek over te gaan?',
          options: ['Wie verantwoordelijk is voor het cijfer en waarom het gemist is', 'Hoe het cijfer zo snel mogelijk weer groen kan', 'Waarom niemand de daling de weken ervoor zag aankomen', 'Wat de data zegt: echte verandering of gewone week'],
          answer: 'Wat de data zegt: echte verandering of gewone week',
          why: 'Eerst eens worden over de feiten. Over oorzaken of schuld praten voordat je weet of er echt iets veranderd is, verspilt het overleg.',
        },
      ],
      parts: [
        {
          id: 'facts',
          title: 'Eerst de feiten',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. Je helpt bij het weekgesprek; niemand daar werkt voor jou.\n\nEen prestatiegesprek is een kort, vast gesprek over de cijfers met wie er eigenaar van is. Het heeft drie stappen: feiten, oorzaak, afspraak.',
            'Feiten eerst. Wat laat het cijfer zien? Over welke periode, tegen welk doel? Is het een echte verandering of een gewone week? Dat zie je aan een grafiek met grenzen (de les “Signaal en ruis in het overleg”). Is er een signaal, controleer dan eerst of er goed geteld is.\n\nWordt de data betwist, los dan eerst de data op, anders wordt het overleg een discussie over de data.',
          ],
          why: [
            'Zonder vaste volgorde springt een overleg van een rood cijfer naar “beter je best doen”. Dan verandert er niets aan het werk.',
            'Over een oorzaak praten heeft weinig zin zolang niet vaststaat dat er iets veranderd is. Anders zoekt iemand een verklaring voor gewoon toeval.',
          ],
          simpler: [
            'Denk aan een lekke band. Je kijkt eerst of hij echt lek is, dan waar het gat zit, en daarna spreek je af wie hem plakt. Plakken zonder te kijken helpt niet.',
            'Denk aan de weegschaal. Een dag zwaarder zegt weinig, want dat schommelt. Pas als het buiten het gewone valt, ga je nadenken over wat er anders is. Zo werkt een grafiek met grenzen ook.',
          ],
          pictures: [
            {
              id: 'perf.conversation.dialogue.flow',
              alt: 'Stroomschema met drie stappen: feiten, oorzaak en afspraak, met bij elke stap een vraag die je kunt stellen.',
            },
          ],
          ask: ['r0'],
        },
        {
          id: 'owner',
          title: 'De eigenaar praat eerst',
          teach: [
            'Na de feiten komt de oorzaak. Laat de eigenaar van het cijfer eerst praten en praat zelf als laatste. Stel een open vraag, een vraag waar je geen ja of nee op kunt zeggen: “Wat gebeurde er in de weken die goed gingen?” “Waar bleven de klussen hangen?”',
            'Is het antwoord kort, wacht dan even. Vraag daarna door op zijn woorden: “Je zegt dat het materiaal laat was. Bij welke klussen?” Ga kijken als dat kan.\n\nBeantwoord je eigen vraag niet, ook niet als je denkt dat je de oorzaak al weet.',
          ],
          why: [
            'Wie het werk doet, ziet wat jij niet ziet. Spreek jij eerst, dan reageert hij op jouw idee in plaats van te vertellen wat hij zag.',
            'Een stilte voelt lang, maar de ander is vaak aan het nadenken. Vul je die, dan neem je zijn beurt over.',
          ],
          simpler: [
            'Denk aan een monteur die bij je thuis komt. Een goede vraagt eerst wat jij hoorde en zag, en zegt nog niet wat er kapot is. Anders ga je hem alleen nog napraten.',
            'Denk aan een gesprek met een vriend die iets moeilijks vertelt. Als jij de stiltes vult, komt het verhaal niet. Wacht even, en vraag door op de woorden die hij zelf koos.',
          ],
          ask: ['r4', 'c0', 'c1'],
        },
        {
          id: 'nosignal',
          title: 'Geen signaal: wat zeg je dan?',
          teach: [
            'Is er geen signaal, zeg dat dan: “Binnen de gewone schommeling, deze week geen actie.” Vraag niet naar een oorzaak. Stop daar, of kijk naar het niveau: waar het cijfer in gewone weken ligt.\n\nIs dat niveau niet goed genoeg, spreek dan af wie het meeneemt naar een verbeterproject. Is er vooraf een grens afgesproken waarbij je iets doet, en is die overschreden, begin dan bij die afspraak.',
            'Zijn er te weinig weken voor een grafiek met grenzen, minder dan ongeveer tien, spreek dan af wie de grafiek regelt en wanneer jullie weer kijken: “Dit is nog te vroeg om te zeggen. Sara maakt de grafiek, begin maart kijken we weer.”\n\nEén ernstig geval, zoals een veiligheidsincident, bespreek je altijd, ook zonder signaal. Over de notitie bij een rood cijfer gaat de les “Een prestatiebord dat stuurt”.',
          ],
          why: [
            'Een stabiel proces heeft geen aparte oorzaak voor een mindere week. Vraag je er toch naar, dan verzint iemand er een of voelt hij zich verdacht.',
            'Een paar weken zeggen niet of iets veranderd is. En een ernstig incident wacht niet op een grafiek, want de schade is er al.',
          ],
          simpler: [
            'Denk aan de bus. Komt hij twee minuten later, dan zoek je geen reden: dat hoort erbij. Is hij elke dag te laat, dan klaag je over de dienstregeling, niet over vandaag.',
            'Denk aan een nieuwe plant in huis. Na een paar dagen weet je nog niet of hij groeit, dus je spreekt af later te kijken. Breekt er een tak, dan kijk je meteen.',
          ],
          ask: ['r5', 'c2', 'c3'],
        },
        {
          id: 'cause',
          title: 'Eenmalig, patroon of buiten bereik',
          teach: [
            'Houd een eenmalige oorzaak, die niet terugkomt, zoals een storm, apart van een patroon, een oorzaak die steeds terugkomt, zoals materiaal dat elke maandag te laat is.\n\nOp een patroon maak je een afspraak. Een eenmalige oorzaak noteer je en laat je los.',
            'Ligt de eerste verklaring buiten de invloed van het team, accepteer dat deel. Vraag daarna welk deel er wel binnen lag: “Dat van het weer geloof ik. Welke klussen liepen op iets anders vast?”',
          ],
          why: [
            'Voor iets wat niet terugkomt, levert een actie weinig op. Een oorzaak die terugkomt, kost volgende week weer klussen als niemand er iets aan doet.',
            'Ontken je een oorzaak die klopt, dan verlies je vertrouwen. Laat je het erbij, dan blijft het deel liggen dat het team wel kan veranderen.',
          ],
          simpler: [
            'Denk aan te laat op werk komen. Eén keer een omgevallen boom op de weg, daar verander je niets aan. Elke maandag dezelfde file, daar wel: je vertrekt eerder.',
            'Denk aan een wedstrijd in de regen. Aan het weer doe je niets, en dat geef je toe. Aan de verkeerde schoenen kun je wel iets doen, dus daarover praat je verder.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Een netbeheerder, weekgesprek met ploegleider Mark. Je hebt 24 weken van “klussen gestart op de geplande dag” in een grafiek met grenzen: gemiddeld 84%, grenzen ongeveer 76 en 92%. Vorige week: 70%, 28 van de 40 klussen. Dat ligt onder de ondergrens, dus er is een signaal. De telling klopt, dat heb je nagekeken.\n\nMark begint: “Dat was het weer. Daar konden we niks aan doen.”\n\nJij: “Dat kan. Hoe zijn de 12 gemiste klussen verdeeld?” Mark zoekt het uit: 5 door de storm, 7 doordat het materiaal niet klaar was.\n\nDe storm accepteer je als eenmalig. Het materiaal ligt wel binnen zijn bereik. Dat neem je mee naar de afspraak.',
          },
          ask: ['r2', 'r3'],
          model: { id: 'perf.conversation.dialogue.cause', after: 1 },
        },
        {
          id: 'agreement',
          title: 'De afspraak',
          teach: [
            'Sluit af met één of twee acties. Elke actie heeft een naam, een dag en een manier om te zien of het werkt. Vraag: “Wie doet wat, op welke dag?” Het antwoord klinkt bijvoorbeeld zo: “Ahmed zet maandag twee reservepompen klaar. Volgende week kijken we of er nog klussen op stilvielen.” Begin het volgende gesprek met die acties.',
            'De toon: hard op de cijfers, zacht op de mensen. Het doel is leren wat je moet doen, niet uitzoeken wie de schuld heeft.\n\nKomt iemand zijn afspraak niet na, dan is dat een ander gesprek (de les “Als een afspraak niet is nagekomen”).',
          ],
          why: [
            'Zonder naam denkt iedereen dat een ander het doet. Zonder dag is niemand te laat, en schuift het werk door.',
            'Wie bang is voor schuld, verdedigt zich of verzwijgt iets. Over het cijfer mag je scherp zijn zonder dat de persoon eronder lijdt.',
          ],
          simpler: [
            'Denk aan samen een etentje regelen. “Iemand neemt wat mee” eindigt met zes zakken chips. “Sara haalt vrijdag het brood” werkt, en je ziet vrijdag of het er ligt.',
            'Denk aan een kapot fietslicht. Je praat over het lampje dat het niet doet, niet over wat voor slordig mens de eigenaar is. Dan wordt het lampje ook echt gemaakt.',
          ],
          ask: ['r1', 'c4'],
          model: { id: 'perf.conversation.dialogue.agreement', after: 0 },
        },
      ],
      said: 'Wat je hoort in projecten: “Voordat we het over het waarom hebben: zijn we het eens over wat de cijfers zeggen?”',
      recall: [
        {
          q: 'Een teamleider heeft zijn doel niet gehaald. In het gesprek bespreken jullie de feiten, de oorzaak en een afspraak. Welke volgorde werkt het best?',
          options: ['Oorzaak, feiten, afspraak', 'Feiten, oorzaak, afspraak', 'Afspraak, feiten, oorzaak', 'Feiten, afspraak, oorzaak'],
          answer: 'Feiten, oorzaak, afspraak',
          why: 'Je wordt het eens over wat er gebeurde, dan waarom, dan wat je gaat doen. Sla je de oorzaak over, dan krijg je acties die niks oplossen.',
        },
        {
          q: 'Welke van deze is een goede afspraak aan het eind van een prestatiegesprek?',
          options: ['“We gaan volgende week allemaal beter ons best doen en letten goed op de planning”', '“Mark checkt op donderdag het materiaal met het magazijn; volgende week evalueren we”', '“Iedereen let vanaf de dienst van morgen beter op de planning van de klussen”', '“We hebben het er in het maandoverleg weer over, met het hele team erbij”'],
          answer: '“Mark checkt op donderdag het materiaal met het magazijn; volgende week evalueren we”',
          why: 'Je weet wie iets doet, wat hij doet en wanneer, en volgende week zie je of het hielp. “Iedereen let beter op” klinkt goed, maar niemand voelt zich aangesproken. En “volgende maand weer over hebben” is geen actie.',
        },
        {
          q: 'Een teamleider schuift een gemist doel helemaal af op iets buiten de invloed van zijn team. Wat is de beste reactie?',
          options: ['Het accepteren, want hij kan er zelf niets aan doen', 'Vragen of het team de volgende keer harder kan werken', 'Het deel van buiten accepteren, en vragen welk deel het team kon beïnvloeden', 'Samen een lager doel afspreken voor de komende weken'],
          answer: 'Het deel van buiten accepteren, en vragen welk deel het team kon beïnvloeden',
          why: 'Kwam het materiaal echt te laat, dan is het oneerlijk om dat weg te wuiven. Maar misschien had het team het eerder kunnen melden. Daarover praat je dan, want dat kunnen ze zelf anders doen. Accepteer je alles of verlaag je het doel, dan gebeurt het volgende week weer.',
        },
        {
          q: 'Vorige week stonden er 40 klussen gepland en startten er 30 op de geplande dag. Van de 10 klussen die dat niet deden, werden er 4 opgehouden door het weer en 6 door ontbrekend materiaal. Welk deel van de gemiste klussen kwam door ontbrekend materiaal, in %?',
          number: 60,
          tolerance: 0.5,
          unit: '%',
          hint: 'Niet elk getal uit de opgave heb je nodig. Over welke groep klussen gaat de laatste zin?',
          why: '6 van de 10 gemiste klussen: 6 / 10 = 60%.',
        },
        {
          q: 'Je bespreekt met een ploegleider waarom klussen niet op de geplande dag starten. Jij denkt aan de planning. Hij kijkt je afwachtend aan. Wat zeg je?',
          options: ['“Volgens mij zit het in de planning. Herken je dat, of zie ik het verkeerd?”', '“Jij ziet het werk van dichtbij. Waar bleven de klussen vorige week hangen?”', '“Zal ik de planning deze week eens nakijken, dan hoef jij dat niet te doen?”', '“Het was een zware week, dat snap ik. Volgende week gaat het vast beter.”'],
          answer: '“Jij ziet het werk van dichtbij. Waar bleven de klussen vorige week hangen?”',
          why: 'Noem jij de planning, dan gaat hij op jouw idee reageren. Kijk jij het na, dan wordt het jouw probleem en denkt hij dat hij klaar is. Troost je hem, dan neemt hij aan dat er niets hoeft te gebeuren.',
        },
        {
          q: 'Van de klussen startte 81% op tijd, onder het doel van 85%. Gemiddeld is het 84%, gewone weken vallen tussen ongeveer 76 en 92% en er is geen lange daling. De plantmanager wil een verklaring. Wat zeg je?',
          options: ['“De teamleider zoekt uit wat er deze week anders ging dan in de andere weken.”', '“Laten we gewoon tot volgende week wachten, dan is het weekcijfer vast wel weer groen.”', '“Dit is een gewone week. Gemiddeld zitten we net onder de 85%: wie pakt dat op?”', '“We zetten een extra controle op de klussen, dan komt het vanzelf wel weer goed.”'],
          answer: '“Dit is een gewone week. Gemiddeld zitten we net onder de 85%: wie pakt dat op?”',
          why: 'Vraag je om uit te zoeken wat anders ging, dan gaat de teamleider iets verzinnen. Wacht je op groen, dan denkt de manager dat je het wegwuift. Een extra controle kost het team werk voor iets wat toeval is.',
        },
      ],
      practice: [
        {
          q: 'Klussen starten vaak niet op de geplande dag. Je vraagt ploegleider Mark naar de oorzaak. Hij zegt: “Geen idee, het liep gewoon niet.” Wat zeg je?',
          options: ['“Dan stel ik voor dat we vanaf nu samen de planning van de ochtend nalopen.”', '“Geeft niet, we zien wel hoe het volgende week gaat.”', '“Als eigenaar van dit cijfer zou je dat toch eigenlijk moeten weten.”', '“Snap ik. Neem de klus die het langst bleef liggen: wat gebeurde daar?”'],
          answer: '“Snap ik. Neem de klus die het langst bleef liggen: wat gebeurde daar?”',
          why: 'Met een ochtendronde neem jij het over en wacht hij op jou. Bij “geeft niet” denkt hij dat het klaar is. Zeg je dat hij het eigenlijk moet weten, dan gaat hij zich verdedigen. Eén klus is klein genoeg om over te vertellen.',
        },
        {
          q: 'Je praat met ploegleider Mark over één klus die te laat begon. Hij zegt: “Die aan de Dorpsstraat? Daar stonden we zonder kabel.” Wat zeg je nu?',
          options: ['“Waar had die kabel vandaan moeten komen, en wanneer wist je dat hij er niet was?”', '“Dus het is de fout van het magazijn. Ik bel ze vanmiddag nog wel even.”', '“Oké, duidelijk. Dan weten we genoeg over die klus en kunnen we door naar de volgende.”', '“Had je die kabel de dag ervoor niet even kunnen controleren met het magazijn?”'],
          answer: '“Waar had die kabel vandaan moeten komen, en wanneer wist je dat hij er niet was?”',
          why: 'Geef je het magazijn de schuld en bel je zelf, dan doet Mark niets meer. Stop je nu, dan komt de kabel volgende week weer niet. Vraag je of hij dat niet had kunnen controleren, dan gaat hij zich verweren in plaats van vertellen.',
        },
        {
          q: 'Een teamleider zegt: “Ik sta deze week op rood, onder het doel. Moet ik nu uitleggen wat er mis was?” In de grafiek valt het cijfer binnen de grenzen van gewone schommeling. Wat zeg je?',
          options: ['“Nee, dit past bij wat jullie normaal halen. We zoeken geen oorzaak voor deze week.”', '“Ja, noem kort wat er deze week speelde, dan staat het in ieder geval bij het cijfer genoteerd.”', '“Nee, een rood vakje zegt niets, dus die kleur kunnen we net zo goed van het bord halen.”', '“Maak er maar een actie van, dan zien ze dat je ermee bezig bent.”'],
          answer: '“Nee, dit past bij wat jullie normaal halen. We zoeken geen oorzaak voor deze week.”',
          why: 'Vraag je toch een oorzaak, dan leert hij die te verzinnen. Haal je rood van het bord, dan denkt hij dat het doel er niet meer toe doet. Een actie voor de show kost tijd en leert hem dat toneel loont.',
        },
        {
          q: 'Je bespreekt met een team een cijfer in een grafiek. Koppel wat je ziet aan wat je doet.',
          kind: 'match',
          pairs: [
            ['Geen echte verandering, en het cijfer ligt meestal hoog genoeg', 'Zeg dat het een gewone week is en stop'],
            ['Geen echte verandering, maar het cijfer ligt meestal te laag', 'Spreek af wie het als verbetering oppakt'],
            ['Te weinig weken voor een grafiek met grenzen', 'Zeg dat het nog te vroeg is, en spreek af wie de grafiek maakt'],
            ['Eén veiligheidsincident', 'Bespreek het, ook al is het maar één keer'],
          ],
          why: 'Rood vraagt altijd een actie of een korte notitie. Welke, hangt af van wat de grafiek zegt en hoe ernstig het geval is.',
        },
        {
          q: 'Welke afspraken kun je volgende week nakijken? Kies alles wat klopt.',
          kind: 'all',
          options: ['“We gaan de afspraken beter bewaken”', '“Mark belt dinsdag het magazijn over de kabels”', '“Mark gaat er binnenkort achteraan”', '“Sara zet vrijdag het ontbrekende materiaal op het bord”', '“Het materiaal krijgt wat meer aandacht”'],
          answers: ['“Mark belt dinsdag het magazijn over de kabels”', '“Sara zet vrijdag het ontbrekende materiaal op het bord”'],
          why: 'Een nakijkbare afspraak heeft een naam, een dag en iets wat je kunt zien. “Binnenkort” en “wat meer aandacht” kun je niet controleren, dus daar komt niemand op terug.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant en begeleidt het maandgesprek bij een onderdelenfabrikant. De leverbetrouwbaarheid van één waardestroom (value stream: alle stappen die één productfamilie doorloopt, van order tot verzending) is gezakt van 92% naar 81%. De plantmanager draait zich waar iedereen bij is naar de teamleider: “Dit is onacceptabel. Wat ga je eraan doen?” De teamleider valt stil.',
        ask: 'Wat zeg je als begeleider?',
        model: 'Ik zou rustig ingrijpen: “Zullen we eerst kijken wat de data laat zien? Dan komen we daarna bij de acties.” Ik pak de grafiek met grenzen erbij om te zien of dit een echte verandering is. Is het een signaal, dan stel ik de teamleider open vragen over waar orders bleven hangen. Zo niet, dan vraag ik wie het niveau als verbetering oppakt. En ik sluit af met een of twee acties, elk met een naam en een dag, die we volgende maand als eerste bespreken.',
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
        { term: 'Patroon', def: 'Iets wat keer op keer terugkomt, zoals materiaal dat elke maandag te laat is.' },
        { term: 'Afspraak', def: 'Een actie met een eigenaar, een datum en een manier om te checken of het gewerkt heeft.' },
        { term: 'Signaal', def: 'Een teken dat er iets veranderd is, zoals een punt buiten de grenzen van de grafiek.' },
      ],
    },
    {
      id: 'perf.conversation.stuck',
      gist: 'Loopt het gesprek vast, kies dan hardop: doorgaan, samen gaan kijken, stoppen met een tijd, of verder met z’n tweeën.',
      title: 'Als het gesprek vastloopt',
      pre: [
        {
          q: 'Je bespreekt met een teamleider waarom zijn weekcijfer daalde. Voor de derde keer zegt hij: “Ik weet het echt niet.” Wat is nu verstandig?',
          options: ['Doorvragen tot hij een oorzaak noemt, anders heeft het gesprek niets opgeleverd', 'Zelf de waarschijnlijkste oorzaak noemen en hem vragen daar een actie op te zetten', 'Voorstellen om samen op de werkplek te gaan kijken waar het werk blijft liggen', 'Het gesprek afsluiten en het cijfer volgende week opnieuw agenderen'],
          answer: 'Voorstellen om samen op de werkplek te gaan kijken waar het werk blijft liggen',
          why: 'Wie het niet weet, kan aan tafel alleen raden. Doorvragen of zelf invullen levert een gok op, en afsluiten zonder afspraak verandert niets.',
        },
      ],
      parts: [
        {
          id: 'ways',
          title: 'Vier manieren om vast te lopen',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. Het gesprek is van een teamleider; jij helpt hem erdoorheen.\n\nBij een vastgelopen gesprek speelt vaak een van vier dingen: niemand weet de oorzaak, het ligt aan een andere afdeling, hij verdedigt elk punt, of zijn baas valt aan.',
            'Je hebt dan vier keuzes: doorgaan, samen gaan kijken, stoppen en een tijd prikken, of verder met z’n tweeën. Zeg hardop wat je kiest en waarom: “We komen er zo niet uit. Ik stel voor dat we samen gaan kijken.”\n\nDit is vakmanschap, geen bewezen methode.',
          ],
          why: [
            'Wie niet merkt dat het vastzit, blijft dezelfde vraag stellen. De ander raakt dan moe of boos en geeft steeds minder.',
            'Een keuze die je uitspreekt, voelt als samen werken. Verander je stilletjes van aanpak, dan denkt hij dat hij iets fout deed.',
          ],
          simpler: [
            'Denk aan een auto in de modder. Harder gas geven graaft je dieper in. Je stopt, stapt uit en kiest iets anders: duwen, een plank eronder of hulp halen.',
            'Denk aan een wandeling met een vriend als je verdwaald bent. Zeg je “ik denk dat we terug moeten, want dit pad loopt dood”, dan loopt hij mee. Draai je zomaar om, dan snapt hij niet waarom.',
          ],
          ask: ['r0', 'c0'],
        },
        {
          id: 'unknown',
          title: 'Niemand weet het: ga kijken',
          teach: [
            '“Ik weet het niet” is vaak gewoon waar. Kijk eerst of er wel een signaal was: zo niet, dan is er misschien geen aparte oorzaak. Is dat er wel, stop dan met vragen aan tafel en ga samen kijken, op de plek waar het werk gebeurt. Spreek af wat je wilt zien: “Laten we een order volgen van aanvraag tot verzending.”',
            'Kan dat nu niet, stop dan en prik een moment: “Woensdag om negen uur bij de inpaktafel.” Zo blijft het onderwerp open zonder dat iemand een oorzaak verzint.',
          ],
          why: [
            'Aan tafel kan iemand alleen raden naar wat hij niet gezien heeft. Bij het werk zie je waar iets blijft liggen.',
            'Dwing je toch een antwoord af, dan krijg je een gok die klinkt als een feit. Op die gok bouwt iemand daarna een actie.',
          ],
          simpler: [
            'Denk aan een lekkage thuis. Aan de keukentafel kun je lang raden waar het water vandaan komt. Onder de gootsteen kijken duurt een minuut en dan weet je het.',
            'Denk aan een zoekgeraakte sleutel. Als niemand weet waar hij ligt, helpt aandringen niet. Je spreekt af wanneer je samen de auto en de jassen nakijkt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'other',
          title: '“Dat ligt aan inkoop”',
          teach: [
            'Zegt hij “Dat ligt aan inkoop”, dan kan dat kloppen. Neem het niet zomaar aan en wijs het niet af: vraag om een voorbeeld. “Welke order, welk onderdeel, wanneer wist je het?”',
            'Dan kies je. Kun je met dat voorbeeld verder, praat dan door over zijn eigen deel. Moet inkoop iets veranderen, praat dan niet over hen zonder hen: stop hier en plan een gesprek met inkoop erbij. Spreek af wie dat regelt.',
          ],
          why: [
            'Met een voorbeeld praat je over iets wat je kunt nakijken. Een hele afdeling kun je niet aanspreken en niet helpen.',
            'Wie er niet bij is, kan niets uitleggen. Besluit je toch over hen, dan horen ze het later en verdedigen ze zich.',
          ],
          simpler: [
            'Denk aan ruzie over de afwas. “Jij doet ook nooit iets” leidt nergens toe. “Dinsdag stond de pan er nog” kun je nakijken, en dan weet je wat er moet veranderen.',
            'Denk aan een klacht over de buren. Je kunt lang over hen praten aan je eigen tafel, maar de heg wordt pas korter als zij erbij zitten.',
          ],
          ask: ['r2', 'c1'],
        },
        {
          id: 'defend',
          title: 'Hij verdedigt alles',
          teach: [
            'Verdedigt hij elk punt, dan gaat het gesprek over gelijk krijgen. Stop met argumenten en haal de schuld van tafel: “Volgens mij klinkt het alsof ik jou de schuld geef. Dat bedoel ik niet.”',
            'Zeg wat je wel wilt: “Ik wil weten hoe we volgende week minder orders missen.” Helpt dat niet, stop dan en prik een tijd.\n\nWat er onder zo’n gesprek speelt, staat in de les “Moeilijke gesprekken” van Mensen leiden.',
          ],
          why: [
            'Elk tegenargument van jou vraagt een nieuwe verdediging. Zo graaft iemand zich dieper in, ook als hij het diep vanbinnen met je eens is.',
            'Een doel dat jullie delen, geeft hem een uitweg zonder gezichtsverlies. Hij hoeft niet toe te geven om mee te doen.',
          ],
          simpler: [
            'Denk aan touwtrekken. Hoe harder jij trekt, hoe harder de ander terugtrekt. Laat je het touw los en zeg je dat je eigenlijk samen iets wilde tillen, dan is er niets meer om tegen te trekken.',
            'Denk aan twee mensen die ruzie maken over de route. Zeggen ze weer waar ze heen willen, dan hoeft niemand zijn oude gelijk te halen en kunnen ze gewoon verder rijden.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'boss',
          title: 'Als de baas aanvalt',
          teach: [
            'Valt zijn baas aan, bijvoorbeeld met “Dit kan echt niet, wat ga je doen?”, dan klapt de teamleider dicht. Bescherm het gesprek: “Mogen we eerst kijken wat er gebeurde?” Blijft de baas aanvallen, stel dan voor te stoppen en een tijd te prikken, of later met z’n tweeën verder te gaan.',
            'Jij bent er niet om de baas in het bijzijn van het team te corrigeren. Wil je iets zeggen over zijn reactie, doe dat later onder vier ogen. Hoe, leer je in de les “De leidinggevende coachen in het overleg”.',
          ],
          why: [
            'Zolang zijn baas aanvalt, zoekt de teamleider vooral dekking. Dan komt er geen informatie meer over het werk.',
            'Wie voor zijn mensen terechtgewezen wordt, zet zich schrap. Onder vier ogen kan hij luisteren zonder zich te hoeven verweren.',
          ],
          simpler: [
            'Denk aan een ouder die langs de lijn tegen een speler schreeuwt. De speler kijkt naar zijn voeten en hoort niets meer. Eerst moet het rustig worden, anders leert niemand iets.',
            'Denk aan een vriend die te hard is voor zijn hond waar anderen bij zijn. Roep je dat in de groep, dan gaat hij terugbijten. Zeg je het op de terugweg, dan luistert hij.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Een pompenfabriek. Teamleider Kees en jij praten over de levertijd. Eerst zegt Kees “Dat ligt aan inkoop”, en je vraagt om een voorbeeld. Dan komt plantmanager Ingrid binnen: “Alweer te laat? Kees, dit is de zoveelste keer.” Kees zegt niets meer.',
            ask: 'Wat kies je: doorgaan, samen gaan kijken, stoppen met een tijd, of verder met z’n tweeën? En wat zeg je tegen Ingrid en Kees?',
            reveal: 'Eerst een korte poging: “Ingrid, we zaten net bij een voorbeeld. Geef ons tien minuten, dan weten we meer.” Laat ze dat niet toe, dan stop je: “Dan stoppen we hier. Kees, morgen om half negen verder met z’n tweeën?” Je zegt waarom: zo komen we weer bij het werk. Over Ingrids reactie praat je later met haar, niet nu.',
          },
          ask: ['r4', 'c3'],
          model: { id: 'perf.conversation.stuck.boss', after: 'example' },
        },
      ],
      said: 'Wat je hoort in projecten: “We draaien rondjes. Gaan we kijken, of stoppen we en prikken we een tijd?”',
      recall: [
        {
          q: 'Je merkt dat het gesprek rondjes draait en besluit te stoppen. Wat hoort daarbij?',
          options: ['Zeggen waarom je stopt en een moment afspreken waarop je verdergaat', 'Snel naar het volgende cijfer gaan, zodat niemand zich ongemakkelijk voelt', 'De teamleider vragen om er zelf nog eens over na te denken en het te mailen', 'Zelf een actie opschrijven, zodat het gesprek toch iets oplevert'],
          answer: 'Zeggen waarom je stopt en een moment afspreken waarop je verdergaat',
          why: 'Ga je zomaar door, dan denkt hij dat het onderwerp weg is. Een mail na laten sturen schuift het naar hem alleen, en een eigen actie is een gok die hij niet heeft gekozen.',
        },
        {
          q: 'Teamleider Kees zegt: “Echt, ik zou het niet weten. Het is gewoon een rotmaand geweest.” Wat zeg je?',
          options: ['“Denk nog eens goed na, er moet toch wel iets anders zijn gegaan dan anders.”', '“Dat snap ik. Zullen we het laten rusten en volgende maand verder kijken?”', '“Volgens mij komt het door de spoedorders. Zullen we daar een actie op zetten?”', '“Dan raden we niet. Loop je morgen om tien uur met mij een late order na?”'],
          answer: '“Dan raden we niet. Loop je morgen om tien uur met mij een late order na?”',
          why: 'Bij “denk nog eens” gaat hij iets verzinnen om ervan af te zijn. Bij “laten rusten” leert hij dat niets hoeft. Noem je de spoedorders, dan knikt hij en is het jouw oorzaak, niet de zijne.',
        },
        {
          q: 'Kees zegt: “Inkoop bestelt gewoon te laat, keer op keer.” Wat zeg je?',
          options: ['“Laat inkoop nu even zitten. Wat kun je aan jouw eigen kant voortaan beter doen?”', '“Noem eens de laatste keer. Welk onderdeel was het, en wanneer hoorde je dat?”', '“Dat hoor ik vaker. Ik mail vanmiddag het hoofd inkoop wel even over dit punt.”', '“Vervelend. Dan kunnen we hier weinig aan doen en gaan we gauw door.”'],
          answer: '“Noem eens de laatste keer. Welk onderdeel was het, en wanneer hoorde je dat?”',
          why: 'Wuif je inkoop weg, dan voelt hij zich niet geloofd. Mail je zelf, dan hoort inkoop het als een klacht achter hun rug. Ga je door, dan weet hij dat de klacht genoeg was.',
        },
        {
          q: 'Je noemt drie late orders. Kees heeft bij elke order een reden waarom het niet aan hem lag. Wat zeg je?',
          options: ['“Ik heb de orders zelf nagekeken. Die redenen houden volgens mij geen stand.”', '“Oké, dan laten we die orders zitten en kijken we volgende maand nog eens of het beter gaat.”', '“Het gaat me niet om schuld. Wat helpt om er volgende week minder te laten liggen?”', '“Zal ik de orders voortaan zelf nalopen, dan heb jij dit gedoe niet meer?”'],
          answer: '“Het gaat me niet om schuld. Wat helpt om er volgende week minder te laten liggen?”',
          why: 'Met een tegenbewijs gaat hij harder verdedigen. Laat je het zitten, dan weet hij dat lang genoeg tegenhouden werkt. Loop je de orders zelf na, dan hoort hij dat je hem niet vertrouwt.',
        },
        {
          q: 'Ingrid is de baas van teamleider Kees. In het overleg roept ze: “Kees, dit is onacceptabel!” Kees zwijgt. Wat zeg jij eerst?',
          options: ['“Ingrid, zo praat je niet tegen je mensen. Daar schiet niemand iets mee op.”', '“Kees, leg jij even uit wat er deze week allemaal is misgegaan?”', '“Hier komen we later nog wel op terug, laten we nu naar het volgende punt gaan.”', '“Mogen we eerst kijken wat er gebeurde? Daarna komen we bij wat we doen.”'],
          answer: '“Mogen we eerst kijken wat er gebeurde? Daarna komen we bij wat we doen.”',
          why: 'Wijs je Ingrid voor het team terecht, dan zet ze zich schrap. Vraag je Kees om uitleg, dan sta je aan haar kant. Schuif je het door zonder tijd, dan denkt Kees dat de aanval het laatste woord was.',
        },
      ],
      practice: [
        {
          q: 'Een gesprek over te late orders loopt vast. Je gaat iets anders doen en wilt hardop zeggen wat en waarom. Welke zinnen doen dat? Kies alles wat klopt.',
          kind: 'all',
          options: ['“We komen aan tafel niet verder. Laten we samen gaan kijken.”', '“Oké, dan het volgende punt van de agenda.”', '“We kijken nog wel hoe de orders lopen.”', '“We praten nu over wie gelijk heeft. Ik stop even: morgen om tien verder.”', '“Hier is inkoop bij nodig, dus ik wil dit met hen erbij bespreken.”'],
          answers: ['“We komen aan tafel niet verder. Laten we samen gaan kijken.”', '“We praten nu over wie gelijk heeft. Ik stop even: morgen om tien verder.”', '“Hier is inkoop bij nodig, dus ik wil dit met hen erbij bespreken.”'],
          why: 'De juiste zinnen noemen wat je gaat doen en waarom. “Het volgende punt” en “we kijken nog wel” zeggen niet of het onderwerp is afgevoerd, en niemand komt erop terug.',
        },
        {
          q: 'Teamleider Kees en jij bespreken late onderdelen. Zijn voorbeeld: een onderdeel kwam twee weken na de afgesproken dag. Alleen de afdeling inkoop kan daar iets aan veranderen. Wat doe je?',
          options: ['Nu al een actie voor inkoop op het bord zetten', 'Doorvragen tot Kees zelf een oplossing voor de levertijd heeft bedacht', 'Stoppen en een gesprek met inkoop erbij plannen, dat Kees regelt', 'Het punt naar de directie sturen, die inkoop tot actie kan dwingen'],
          answer: 'Stoppen en een gesprek met inkoop erbij plannen, dat Kees regelt',
          why: 'Een actie voor inkoop zonder inkoop voelt voor hen als een opdracht van buiten. Kees een levertijd laten oplossen die niet van hem is, frustreert hem. Meteen de directie inschakelen maakt van een vraag een verwijt.',
        },
        {
          q: 'Kees zegt: “Ik verdedig me omdat ik hier steeds de schuld krijg.” Wat zeg je?',
          options: ['“Niemand geeft jou de schuld, dat beeld je je volgens mij een beetje in.”', '“Dat wil ik niet. Ik zoek waar orders blijven liggen, niet wie. Welke eerst?”', '“Dat gevoel ken ik goed. Laten we het dan maar over iets anders hebben.”', '“Als je gewoon met mij meekijkt naar de cijfers van de orders, komt dat vanzelf wel goed.”'],
          answer: '“Dat wil ik niet. Ik zoek waar orders blijven liggen, niet wie. Welke eerst?”',
          why: 'Zeg je dat hij zich iets inbeeldt, dan bevestig je dat je tegenover hem staat. Van onderwerp wisselen laat zien dat het te gevaarlijk was. Zeg je dat het vanzelf goed komt, dan gaat zijn zorg niet weg.',
        },
        {
          q: 'Een gesprek met een teamleider over zijn cijfer loopt vast. Koppel wat er gebeurt aan wat je dan doet.',
          kind: 'match',
          pairs: [
            ['Niemand weet de oorzaak', 'Samen op de werkplek gaan kijken'],
            ['Alleen een andere afdeling kan het veranderen', 'Stoppen en een moment prikken met de mensen die erover gaan'],
            ['Hij verweert zich bij elk punt', 'Het gezamenlijke doel hardop noemen'],
            ['Zijn baas valt hem aan', 'Eerst samen kijken wat er gebeurde'],
          ],
          why: 'Niet weten vraagt kijken, een andere afdeling vraagt een gesprek met hen, verdedigen vraagt een gezamenlijk doel en een aanval van zijn baas vraagt eerst de feiten.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een fabrikant van pompen. Je bespreekt met teamleider Kees dat orders te laat vertrekken. Kees zegt: “Dat ligt aan inkoop, en verder weet ik het ook niet.” Hij kijkt op zijn telefoon.',
        ask: 'Hoe help je het gesprek weer op gang?',
        model: 'Ik zou zeggen: “Dat kan aan inkoop liggen. Noem eens de laatste order waar je op wachtte: welk onderdeel, en wanneer wist je het?” Komt er niets, dan kies ik hardop: “Aan tafel komen we er niet uit. Loop je morgen om tien uur met mij een late order na?” Moet inkoop iets veranderen, dan plannen we een gesprek met hen erbij.',
        rubric: [
          'Neemt de klacht over inkoop serieus en vraagt om een voorbeeld',
          'Kiest hardop een volgende stap en zegt waarom',
          'Praat niet over inkoop zonder hen',
        ],
        pushback: {
          lines: [
            'Ik heb hier al drie keer over gepraat. Het verandert toch niks.',
            'Ga jij maar met inkoop praten, jij bent de consultant.',
          ],
          model: 'Drie keer praten zonder verandering, dan snap ik dat je er klaar mee bent. Ik ga niet zonder jou over inkoop praten. Vraag jij ze voor een halfuur, dan zit ik erbij. Neem een late order mee als voorbeeld. Lukt donderdag om tien uur?',
          rubric: [
            'Erkent zijn vermoeidheid zonder mee te klagen',
            'Neemt het probleem niet van hem over',
            'Stelt een concreet moment voor met een voorbeeld',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit welke vier keuzes je hebt als een gesprek vastloopt, en hoe je er een kiest.',
      terms: [
        { term: 'Vastgelopen gesprek', def: 'Een gesprek dat niets nieuws meer oplevert, hoe lang je ook doorgaat.' },
        { term: 'Samen gaan kijken', def: 'Op de plek van het werk met eigen ogen zien wat er gebeurt.' },
      ],
    },
    {
      id: 'perf.conversation.person',
      gist: 'Kijk eerst of het aan het werk ligt; wordt het een personeelszaak, draag dan over en stop.',
      title: 'Gaat dit over het werk of over de persoon?',
      pre: [
        {
          q: 'Een manager zegt tegen je: “Het probleem is Hans.” Wat doe je als eerste?',
          options: ['Nagaan of een ander in hetzelfde werk hetzelfde resultaat zou halen', 'Met Hans gaan praten om te horen of het privé wel goed met hem gaat', 'De cijfers van Hans een maand bijhouden, zodat de manager iets in handen heeft', 'De manager aanraden Hans een andere taak te geven en het dan te bekijken'],
          answer: 'Nagaan of een ander in hetzelfde werk hetzelfde resultaat zou halen',
          why: 'Zolang je niet weet of het aan het werk ligt, is “het probleem is Hans” een vermoeden. Naar zijn privé vragen of een dossier opbouwen hoort niet bij jouw rol.',
        },
      ],
      parts: [
        {
          id: 'work',
          title: 'Zou een ander het wél halen?',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. Plantmanager Sandra zegt: “Het probleem is Hans.” Hans werkt niet voor jou.\n\nKijk eerst naar het werk: zou een ander op die plek, op dat moment, hetzelfde resultaat hebben gehaald?',
            'Vergelijk de omstandigheden: dezelfde machine, dezelfde orders, dezelfde hulp en hetzelfde materiaal? Kijk per dienst of per soort order, niet per naam. Gaat het onder die omstandigheden bij anderen ook mis, dan ligt het waarschijnlijk aan het werk. Zeg dat tegen Sandra, met wat je gezien hebt.',
          ],
          why: [
            'Een naam is sneller gevonden dan een oorzaak in het werk. Ligt het aan het werk, dan verandert er niets als je Hans vervangt.',
            'Het cijfer van één persoon hangt sterk af van wat hij voorgeschoteld krijgt. Zonder die vergelijking kun je niet zeggen dat het door hem komt.',
          ],
          simpler: [
            'Denk aan een kok die trage borden uitgeeft. Voor je hem de schuld geeft, kijk je of zijn fornuis het doet en of hij de moeilijkste gerechten krijgt.',
            'Denk aan twee fietsers. De een rijdt tegen de wind in, de ander met de wind mee. Hun tijden zeggen niets over wie het beste fietst, tot je de wind erbij betrekt.',
          ],
          ask: ['r0'],
        },
        {
          id: 'questions',
          title: 'Drie vragen voor zijn manager',
          teach: [
            'Blijft er iets over dat bij Hans lijkt te liggen, dan is dat een gesprek tussen Hans en zijn leidinggevende. Geef haar drie vragen om Hans zelf te stellen: Weet je hoe het moet? Heb je wat je nodig hebt? Wat zit er in de weg?',
            'Beantwoord die vragen niet voor Hans, ook niet als Sandra aandringt. Jij weet niet wat hij zou zeggen. Hoe je iemand met vragen verder helpt, staat in Mensen leiden (Coachen met Toyota Kata).',
          ],
          why: [
            'Een oordeel over iemand zonder zijn kant is een gok. Die drie vragen gaan over dingen waar een manager iets aan kan doen: uitleg, middelen en hindernissen.',
            'Antwoord je voor hem, dan komt jouw vermoeden in zijn dossier terecht. Sandra hoort dan niet wat Hans weet en jij niet.',
          ],
          simpler: [
            'Denk aan een kind dat een slecht cijfer haalt. Voor je “lui” zegt, vraag je: snap je de stof, heb je het boek, wat zit je dwars? De antwoorden geef je niet zelf.',
            'Denk aan een vriend die vraagt wat jouw zus van een cadeau vindt. Je kunt gokken, maar beter vraagt hij het haar. Jouw gok gaat anders een eigen leven leiden.',
          ],
          ask: ['r1', 'c0', 'c1'],
        },
        {
          id: 'role',
          title: 'Waar jouw rol ophoudt',
          teach: [
            'Jouw rol is het werk en de cijfers. Je houdt geen dossier over Hans bij en je zegt niet wie er weg moet. Blijft Sandra aandringen, bel dan je eigen projectleider voordat je iets opschrijft. Vraagt een klant wie van zijn mensen weg kan, dan is dat een apart dilemma (de les “Ethische dilemma’s midden in een opdracht”).',
            'Cijfers per persoon raken aan privacy en soms aan de ondernemingsraad. Vraag vooraf bij de klant wie dat regelt, meestal HR. Meer staat in de les “Meten aan het werk van mensen”.',
          ],
          why: [
            'Een consultant die notities over een medewerker bewaart, wordt deel van een personeelszaak. Dan praten mensen niet meer vrij met je over het werk.',
            'Voor gegevens over personen gelden wettelijke regels, ook voor jou. Je hoeft ze niet uit je hoofd te kennen, wel te weten wie je vraagt voordat je begint.',
          ],
          simpler: [
            'Denk aan een loodgieter die bij je thuis een lek zoekt. Hij houdt niet bij wie van het gezin te lang doucht. Doet hij dat wel, dan laat je hem de volgende keer niet meer binnen.',
            'Denk aan een sleutel van het clubhuis. Je mag niet zomaar iedereen binnenlaten; de beheerder weet de regels. Jij hoeft alleen te weten wie de beheerder is.',
          ],
          ask: ['r2'],
        },
        {
          id: 'health',
          title: 'Ziekte: nooit vragen, niet opschrijven',
          teach: [
            'Vraag nooit naar iemands gezondheid. “Hoe gaat het?” mag natuurlijk. Wat iemand heeft, vraag je niet, ook niet als je denkt dat het helpt. Vertelt Hans er zelf over, luister dan. Schrijf het niet op en geef het niet door.',
            'Moet zijn leidinggevende het weten, dan vertelt hij het zelf. Voor hulp kan hij naar de bedrijfsarts.\n\nGevaar gaat voor. Wordt iemand onwel, roep dan de bhv’er. Zit iemand duizelig op de heftruck, laat hem stoppen en haal de leidinggevende op de vloer. Zeg dat het nu niet veilig is, niet wat hij heeft. Alleen hulpverleners vertel je meer.\n\nBij pesten of intimidatie wijs je op de vertrouwenspersoon, of HR als die er niet is. Bij twijfel vraag je je projectleider, zonder naam. Dit is geen juridisch advies.',
          ],
          why: [
            'Gezondheid is van hemzelf. In Nederland mag ook zijn werkgever bij een ziekmelding niet vragen wat hij heeft, en jij staat nog verder van hem af.',
            'Wat je doorvertelt, kun je niet terughalen. En wie merkt dat zijn verhaal verder gaat, vertelt de volgende keer niets meer.',
          ],
          simpler: [
            'Denk aan een buurman die zegt dat hij bij de dokter was. Je knikt en leeft mee, maar je vraagt niet naar de uitslag en je vertelt het niet aan de straat.',
            'Denk aan een brief die niet aan jou gericht is. Je maakt hem niet open en je leest hem niet voor. Wil de eigenaar dat anderen het weten, dan vertelt hij het zelf.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'handover',
          title: 'Netjes overdragen',
          teach: [
            'Wordt het een personeelszaak, draag dan over aan zijn leidinggevende of HR. Een tabel die je voor het proces maakte, stuur je niet zomaar mee: vraag HR eerst of dat mag. Zeg wat jouw gegevens laten zien en wat niet: “In deze zes weken haalde de nachtdienst minder stuks. Waarom, zie ik er niet aan.”',
            'Bij het overdragen zeg je ook dat jij niet verder gaat: “Vanaf hier is het voor jou en HR. Ik werk door aan het proces.” Zodra het om iemands baan kan gaan, gelden er regels. Die kent HR. Dit is geen juridisch advies.',
          ],
          why: [
            'Cijfers die zonder uitleg verder gaan, worden snel als bewijs gebruikt. Zeg je erbij wat ze niet tonen, dan is dat lastiger.',
            'Een half overgedragen zaak blijft aan jou hangen. Met een duidelijke stap weet iedereen wie er nu over gaat en wie niet.',
          ],
          simpler: [
            'Denk aan een foto die je doorstuurt. Zonder bijschrift maakt iedereen er zijn eigen verhaal van. Schrijf je erbij wat er niet op te zien is, dan kan dat minder snel.',
            'Denk aan een EHBO’er die iemand overdraagt aan de ambulance. Hij zegt wat hij zag, niet wat hij vermoedt, en doet daarna een stap terug.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Sandra stuurt je een tabel: Hans haalde in de nachtdienst zes weken lang minder stuks dan zijn collega overdag. Jij ziet dat de nachtdienst vaker de kleine series krijgt. Sandra schrijft: “Zet even op papier dat het aan Hans ligt, dan kan HR verder.”',
            ask: 'Wat antwoord je, en wat lever je wel?',
            reveal: 'Je schrijft dat niet op. Je antwoordt: “Deze tabel vergelijkt niet hetzelfde werk, want ’s nachts zijn de series kleiner. Ik kan er niet uit opmaken dat het aan Hans ligt.” Je biedt een vergelijking per soort serie aan, over de diensten, niet over Hans. Gaat het om Hans zelf, dan is het voor haar en HR, met de drie vragen voor haar gesprek met hem.',
          },
          ask: ['r4', 'c3'],
          model: { id: 'perf.conversation.person.handover', after: 1 },
        },
      ],
      said: 'Wat je hoort in projecten: “Voor we zeggen dat het aan hem ligt: zou een ander het onder dezelfde omstandigheden wel halen?”',
      recall: [
        {
          q: 'Hans haalt in de nachtdienst minder stuks dan zijn collega overdag. Wat wil je weten voor je dat aan Hans toeschrijft?',
          options: ['Hoe lang Hans al in dienst is en of hij eerder zulke cijfers haalde', 'Wat Sandra de laatste weken aan zijn houding opviel', 'Of nacht en dag met dezelfde orders, machine en hulp werken', 'Of de collega van overdag bereid is Hans een tijdje te begeleiden'],
          answer: 'Of nacht en dag met dezelfde orders, machine en hulp werken',
          why: 'Zolang de omstandigheden verschillen, vergelijk je het werk en niet de man. Zijn dienstjaren, zijn houding of een begeleider zeggen daar niets over en zetten hem alvast als probleem neer.',
        },
        {
          q: 'Monteur Hans haalt minder stuks dan zijn collega. Zijn leidinggevende Sandra gaat met hem praten. Welke vragen kan ze stellen zonder het antwoord of een oordeel al in te vullen? Kies alles wat klopt.',
          kind: 'all',
          options: ['“Zal ik je een training aan de machine geven, zodat het sneller gaat?”', '“Weet je hoe deze stap moet?”', '“Komt het door je tempo dat de kleine series blijven liggen?”', '“Wat heb je nodig om het te halen?”', '“Wat zit er in de weg bij deze order?”'],
          answers: ['“Weet je hoe deze stap moet?”', '“Wat heb je nodig om het te halen?”', '“Wat zit er in de weg bij deze order?”'],
          why: 'De open vragen laten Hans vertellen. Met de training is al besloten dat hij het niet kan, en bij “je tempo” hoort hij een oordeel. Dan zegt hij ja om ervan af te zijn, of hij verdedigt zich.',
        },
        {
          q: 'Jij werkt als consultant aan het onderhoud. Sandra, leidinggevende van monteur Hans, vraagt: “Houd jij deze maand bij wanneer Hans te laat begint?” Wat is het beste antwoord?',
          kind: 'best',
          options: ['“Goed, ik bewaar zijn cijfers in mijn eigen notities en deel ze niet.”', '“Ik kan het voor het hele team meten, dan valt het een stuk minder op.”', '“Dat houd ik niet bij. Maak je je zorgen, dan hoort dat bij jou en HR.”', '“Prima, dan heb je straks harde cijfers over Hans voor jullie gesprek.”'],
          answer: '“Dat houd ik niet bij. Maak je je zorgen, dan hoort dat bij jou en HR.”',
          close: '“Ik kan het voor het hele team meten, dan valt het een stuk minder op.”',
          why: 'Eigen notities zijn ook een dossier. Het hele team meten om Hans te volgen is meten met een verborgen doel: als het uitkomt, vertrouwt niemand je meer. Harde cijfers leveren maakt jou deel van de zaak.',
        },
        {
          q: 'Jij doet als consultant onderzoek naar de nachtdienst van monteur Hans. Sandra is zijn leidinggevende. Bij de koffie zegt Hans: “Eerlijk gezegd gaat het niet zo goed. Ik loop in het ziekenhuis.” Wat zeg je?',
          options: ['“Wat vervelend voor je. Wat zeggen de artsen ervan, en mag je dan eigenlijk wel werken?”', '“Dat is niet niks. Ik schrijf het niet op, en of Sandra het hoort, bepaal jij.”', '“Wat naar. Ik zeg het even tegen Sandra, dan kan ze rekening met je houden.”', '“Daar ga ik niet over. Zullen we het weer over de nachtdienst hebben?”'],
          answer: '“Dat is niet niks. Ik schrijf het niet op, en of Sandra het hoort, bepaal jij.”',
          why: 'Vraag je naar de artsen, dan moet hij over zijn ziekte praten terwijl hij dat misschien niet wil. Geef je het door, dan vertelt hij je nooit meer iets. Kap je het af, dan voelt hij zich weggezet op een moment dat hij iets deelde.',
        },
        {
          q: 'Jouw tabel laat zien hoeveel stuks de dagdienst en de nachtdienst van monteur Hans maken. HR vindt het goed dat de tabel wordt meegestuurd. Welke zin zet je erbij?',
          options: ['“De cijfers laten zien dat Hans duidelijk achterblijft bij zijn collega.”', '“’s Nachts zijn er meer storingen, dus aan Hans kan het niet liggen.”', '“De nachtdienst haalde minder stuks, maar de tabel zegt niet waardoor dat komt.”', '“Hans doet in de nachtdienst zijn best, dat wil ik er als consultant wel bij zeggen.”'],
          answer: '“De nachtdienst haalde minder stuks, maar de tabel zegt niet waardoor dat komt.”',
          why: 'Schrijf je dat Hans achterblijft, dan leest HR jouw mening als bewijs. “Meer storingen” is een verklaring die niet in de tabel staat, dus HR trekt een conclusie die niemand heeft nagekeken. Voor hem instaan is ook een oordeel, en dat kun je niet hard maken.',
        },
      ],
      practice: [
        {
          q: 'Monteur Hans haalt minder stuks dan zijn collega. Zijn leidinggevende Sandra vraagt jou: “Jij hebt hem zien werken. Weet hij eigenlijk wel hoe het moet?” Wat zeg je?',
          options: ['“Vraag het hem zelf. Dan hoor je wat hij nodig heeft en wat in de weg zit.”', '“Volgens mij weet hij nog niet helemaal hoe het moet. Een training zou hem goed doen.”', '“Ik denk dat hij wel weet hoe het moet, maak je er niet druk om.”', '“Dat hangt ervan af. Ik houd het deze week wel even voor je bij.”'],
          answer: '“Vraag het hem zelf. Dan hoor je wat hij nodig heeft en wat in de weg zit.”',
          why: 'Na “niet helemaal” gaat Sandra een training regelen op jouw gok. Bij “maak je er niet druk om” voelt ze zich niet serieus genomen. Zeg je dat je het bijhoudt, dan wacht ze op jouw dossier.',
        },
        {
          q: 'Monteur Hans haalt minder stuks. Zijn leidinggevende Sandra dringt bij jou, de consultant, aan: “Kom op, jij bent de expert. Ligt het aan hem, ja of nee?” Wat zeg je?',
          options: ['“Nou, als je het zo vraagt: ik heb wel wat twijfels over zijn aanpak.”', '“Dat oordeel geef ik niet. Ik kan wel laten zien wat de cijfers zeggen en wat niet.”', '“Over hoe hij werkt wil ik me liever niet uitlaten, succes ermee.”', '“Laten we het meten: ik volg Hans drie dagen aan de machine en geef je dan mijn antwoord.”'],
          answer: '“Dat oordeel geef ik niet. Ik kan wel laten zien wat de cijfers zeggen en wat niet.”',
          why: 'Twijfels uitspreken geeft haar een citaat van een expert. Met “succes ermee” staat ze er alleen voor en gaat ze gokken. Hem drie dagen volgen maakt van jou de controleur, en Hans merkt dat.',
        },
        {
          q: 'Monteur Hans vertelde je dat hij in het ziekenhuis loopt. Daarna zegt hij: “Zeg jij het maar tegen Sandra, mijn leidinggevende. Ik durf niet.” Wat zeg je?',
          options: ['“Goed, ik vertel Sandra je verhaal vanmiddag wel, dan hoef jij het niet te doen.”', '“Dan laten we het zo, je hoeft er met niemand over te praten.”', '“Oké, ik zeg dat je het zwaar hebt, zonder verder de details.”', '“Dat vertel je beter zelf. Zal ik vragen of ze vandaag tijd voor je heeft?”'],
          answer: '“Dat vertel je beter zelf. Zal ik vragen of ze vandaag tijd voor je heeft?”',
          why: 'Vertel jij het, dan bepaalt hij niet meer wat ze hoort. Zeg je dat hij met niemand hoeft te praten, dan blijft hij ermee zitten. Ook alleen zeggen dat hij het zwaar heeft, is doorgeven, en Sandra gaat dan raden.',
        },
        {
          q: 'Een manager zegt tegen jou als consultant: “Het probleem is monteur Hans.” Zet wat je doet in de goede volgorde.',
          kind: 'order',
          items: ['Kijk of anderen in hetzelfde werk het wel halen', 'Halen zij het wel, geef de manager dan vragen voor Hans, zoals: wat zit er in de weg?', 'Zeg erbij wat jouw cijfers over die vragen wel en niet laten zien', 'Laat het gesprek met Hans aan de manager en werk verder aan het proces'],
          why: 'Eerst het werk, dan zijn kant, dan de grens van je gegevens, en daarna stap je terug. Begin je bij de overdracht, dan is het al een personeelszaak voor iemand naar het werk heeft gekeken.',
        },
      ],
      situation: {
        scene: 'Je bent junior Lean-consultant bij een metaalbedrijf. Na het overleg houdt plantmanager Sandra je aan: “Jij ziet het toch ook? Het probleem is Hans. Zet dat even in je verslag.”',
        ask: 'Wat zeg je tegen haar?',
        model: 'Ik zou zeggen: “Dat zet ik er niet in. Ik kan wel zeggen wat ik zie in het werk, en wat ik niet weet. Hebben de anderen dezelfde orders en machine? Dat zoek ik uit. En blijft er iets bij Hans liggen, vraag hem dan zelf: weet je hoe het moet, heb je wat je nodig hebt, wat zit er in de weg?”',
        rubric: [
          'Weigert Hans als probleem op te schrijven en zegt wat hij wel kan leveren',
          'Stelt de vergelijking van het werk voor',
          'Legt het gesprek met Hans bij zijn leidinggevende, met open vragen',
        ],
        pushback: {
          lines: [
            'Ik betaal je om problemen te benoemen, niet om eromheen te draaien.',
            'Volgens mij is hij niet gezond. Kun jij dat niet eens voorzichtig uitvragen?',
          ],
          model: 'Ik benoem wat het werk laat zien en wat niet. Over zijn gezondheid vraag ik niets, ook niet voorzichtig. Maak je je zorgen, vraag dan HR hoe je dat goed aanpakt, eventueel met de bedrijfsarts. Donderdag kan ik het werk van dag en nacht eerlijk naast elkaar leggen.',
          rubric: [
            'Blijft bij wat het werk laat zien zonder boos te worden',
            'Vraagt niets over zijn gezondheid',
            'Verwijst voor de zorgen naar HR en biedt wel iets concreets',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waar jouw rol ophoudt als een gesprek over cijfers over een persoon gaat.',
      terms: [
        { term: 'Personeelszaak', def: 'Een kwestie over iemands functioneren of baan; die is van zijn leidinggevende en HR.' },
        { term: 'Overdragen', def: 'Zeggen wat je weet en niet weet, aan wie het verder gaat, en zelf stoppen.' },
      ],
    },
  ],
};
