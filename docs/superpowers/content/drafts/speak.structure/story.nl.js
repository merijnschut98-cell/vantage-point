// speak.structure (NL), onderwerp story: Verhalen met een punt. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.structure.turn',
      gist: 'Een verhaal heeft een moment waarop iets verandert en een reden om het te vertellen; kies die reden voor je begint.',
      title: 'Begin, draai, punt',
      pre: [
        {
          q: 'Een collega vraagt hoe je eerste dag bij de nieuwe klant was. Je vertelt over de reistijd, je pasje, de rondleiding en de lunch. Na een minuut kijkt hij op zijn telefoon. Wat miste hij?',
          hint: 'Wat zou hij vanavond aan iemand kunnen doorvertellen?',
          options: [
            'De sfeer: hoe de mensen daar met elkaar omgaan',
            'Een inleiding: waarom je juist bij deze klant begon',
            'Een moment waarop iets anders liep dan je had verwacht',
            'Een keuze: de rondleiding, en dan wat uitgebreider',
          ],
          answer: 'Een moment waarop iets anders liep dan je had verwacht',
          why: 'Hij hoorde een rij dingen die na elkaar kwamen. Er veranderde niets, dus hij kon niet raden waar het heen ging. Met de rondleiding wordt het al korter, maar dan krijgt hij nog steeds een rij, nu van afdelingen.',
        },
      ],
      parts: [
        {
          id: 'turn',
          title: 'Er moet iets veranderen',
          teach: [
            '“En hoe was je eerste dag daar?” Je kunt alles op volgorde vertellen. Dat is een agenda.\n\nEen verhaal heeft een draai: een moment waarop iets anders loopt dan je dacht. “Ik dacht dat de rij voor de inpakmachine door de machine kwam. Toen zag ik de operator tien minuten zoeken naar de sleutel van de foliekast.”\n\nBij die tweede zin kijkt iemand op. Zoek dus eerst dat moment.',
          ],
          why: [
            'In onderzoeken begrepen en onthielden mensen een verhaal gemiddeld beter dan een uitleggende tekst (Mar en collega’s, 2021). Het ging om lezen en luisteren in een proef. Of dat na weken nog zo is, is nauwelijks onderzocht.',
          ],
          ask: ['r0'],
        },
        {
          id: 'point',
          title: 'Weet waarom je het vertelt',
          teach: [
            'Een draai alleen is nog een anekdote. Er moet ook een punt bij: wat de ander ervan moet onthouden of ermee kan.\n\nTest het vóór je begint. Maak in je hoofd deze zin af: “Ik vertel dit omdat…”\n\nBij de sleutel: “…omdat we de wachttijd bij de verkeerde oorzaak zochten.” Komt er niets, of alleen “omdat het grappig was”? Dat mag aan de borreltafel. In een overleg wacht je er dan mee.',
          ],
          why: [
            'Weet je het punt niet, dan weet je ook niet wat eruit kan. Je vertelt dan maar alles en hoopt dat er onderweg een reden opduikt. Met het punt in je hoofd kies je onder het praten.',
          ],
          ask: ['r1', 'c0'],
        },
        {
          id: 'start',
          title: 'Begin vlak voor de draai',
          model: { id: 'speak.structure.turn.start', after: 0 },
          teach: [
            'Begin niet bij hoe het project startte. Begin op een plek en een moment, vlak voor er iets gebeurt: “Dinsdag stond ik in het magazijn toen er een doos terugkwam.”\n\nDan de draai, en daarna je punt in één zin.',
          ],
          why: [
            'Met een plek en een moment ziet de ander iets voor zich. Bij een aanloop van vier zinnen weet hij nog niet of dit het verhaal al is.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Hanneke vertelt in het magazijnoverleg:\n\n“Dinsdag kwam er een doos retour. Bovenop lag een briefje van de klant: ‘Mooie lamp. Jammer dat de stekker ontbreekt.’ (begin)\nIk wilde al een nieuwe sturen. Toen vond ik de stekker, onder twee lagen karton. (draai)\nWij pakken in zodat niets breekt. De klant moet het ook kunnen vinden.” (punt)',
          },
          ask: ['r2'],
        },
        {
          id: 'say',
          title: 'Houd je punt vast',
          teach: [
            'Nu een ronde Verhalenketting. Je krijgt een beginzin, en om de paar seconden komt er iets geks bij. Hier mag je alles verzinnen.\n\nKijk eerst naar de beginzin en kies waar je wilt uitkomen. Komt er iets tussen, gebruik het als draai of als detail, en loop door naar je punt.',
          ],
          why: [
            'Op je werk komt er ook iets tussen: een vraag, een telefoon, iemand die binnenloopt. Weet je je punt, dan kun je een omweg maken en toch aankomen.',
          ],
          drill: { id: 'story', promptId: 'story:st02' },
          ask: ['r3', 'r4'],
        },
      ],
      said: 'Wat een collega je kan zeggen na een lang verhaal: “Ja… en toen?”',
      recall: [
        {
          q: 'Een verhaal heeft een draai als iets anders loopt dan de verteller dacht. Vier collega’s vertellen over hun ochtend. Wie vertelt zo’n verhaal? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Waar had de spreker zelf iets anders verwacht?',
          options: [
            '“Ik stond een uur in de file, echt een ramp, en zoals ik al vreesde kwam ik te laat.”',
            '“Ik kwam klagen over te laat materiaal. Het lag er al sinds zes uur.”',
            '“We hadden een heel goede ochtend: drie metingen en nog tijd voor koffie.”',
            '“Ik ging melden dat de printer stuk was, en de receptionist zat hem al te repareren.”',
          ],
          answers: [
            '“Ik kwam klagen over te laat materiaal. Het lag er al sinds zes uur.”',
            '“Ik ging melden dat de printer stuk was, en de receptionist zat hem al te repareren.”',
          ],
          why: 'Bij deze twee liep iets anders dan de spreker dacht. “Echt een ramp” klinkt spannend, maar de man in de file zag het al aankomen. En een goede ochtend is leuk voor de spreker, alleen verrast er niets.',
        },
        {
          q: 'Dennis wachtte een uur bij de poort van een klant, omdat zijn naam niet op de bezoekerslijst stond. Hij vertelt het aan de planner van zijn eigen team. Welke zin is zijn punt?',
          hint: 'Wat kan de planner na het verhaal anders doen?',
          options: [
            '“Meld bezoek een dag eerder aan, dan staat er niemand een uur te wachten.”',
            '“Ik moest daar om negen uur zijn, en ik kwam om tien uur pas binnen.”',
            '“De portier belde drie keer naar binnen, en er nam daar niemand op.”',
            '“Een uur in de auto voor een poort: ik vond het zo zonde van de tijd.”',
          ],
          answer: '“Meld bezoek een dag eerder aan, dan staat er niemand een uur te wachten.”',
          why: 'Hier kan de planner iets mee. Dat Dennis een uur te laat was, is het gevolg voor hemzelf, en de portier is een detail. Ze horen allebei in het verhaal, maar de planner weet daarna nog niet waarom hij het hoort.',
        },
        {
          q: 'Je wilt in een overleg vertellen hoe een klant belde over een pakket dat bij de buren lag. Je wilt dat iedereen meteen luistert en tot het eind benieuwd blijft. Wat is de beste eerste zin?',
          kind: 'best',
          hint: 'Met welke zin staat de ander meteen ergens?',
          options: [
            '“Sinds vorig jaar werken we met een andere vervoerder, weet je nog?”',
            '“Ik heb iets grappigs meegemaakt, dat moet je echt even horen.”',
            '“Een klant miste zijn pakket, en dat bleek bij de buren te liggen.”',
            '“Vrijdag om vijf uur nam ik de telefoon op: een klant zocht zijn pakket.”',
          ],
          answer: '“Vrijdag om vijf uur nam ik de telefoon op: een klant zocht zijn pakket.”',
          close: '“Ik heb iets grappigs meegemaakt, dat moet je echt even horen.”',
          why: 'Tijd, plek en iemand die iets zoekt: je staat er meteen in. “Iets grappigs” werkt aan de keukentafel, maar belooft een lach in plaats van een punt. En met de buren in je eerste zin is de draai al weg.',
        },
        {
          q: 'Je vertelt een collega kort iets wat je meemaakte bij een klant. Zet de drie zinnen in een goede volgorde.',
          kind: 'order',
          hint: 'Welke zin kun je pas zeggen als de andere twee gebeurd zijn?',
          items: [
            '“Maandag stond ik bij de receptie te wachten op de teamleider.”',
            '“Toen bleek dat de bezoeker naast mij er al sinds acht uur zat, voor dezelfde man.”',
            '“Sindsdien stuur ik de ochtend zelf nog een berichtje dat ik kom.”',
          ],
          why: 'De collega moet eerst weten waar je was. Dan pas valt op dat het anders liep: een ander wachtte al veel langer. Dat je sindsdien een berichtje stuurt, begrijpt hij pas als hij dat heeft gehoord.',
        },
        {
          q: 'Je vertelt op het werk over een gemiste levering, met als punt dat je de leverancier de dag ervoor belt. Halverwege vraagt iemand: “Was dat die met de blauwe vrachtwagen?” Wat doe je?',
          hint: 'Hij krijgt antwoord. Waar wil jij daarna uitkomen?',
          options: [
            '“Ja, die. Ze hadden er toen twee, en die andere was groen.”',
            '“Ja, die. En daarom bel ik hem nu de dag ervoor.”',
            '“Ja, die. Maar goed, waar was ik? Het was dus op een dinsdag.”',
            '“Dat maakt niet zo veel uit, het gaat me om iets anders.”',
          ],
          answer: '“Ja, die. En daarom bel ik hem nu de dag ervoor.”',
          why: 'Kort antwoord en door naar je punt. De groene vrachtwagen is een detail dat niemand nodig heeft, en met “het was dus op een dinsdag” begin je opnieuw. Dat het om iets anders gaat klopt, maar zeg dan meteen wat.',
        },
      ],
      practice: [
        {
          q: 'Je oom vertelt op een verjaardag over zijn caravanreis en is al bij de zevende “en toen”. Welke vraag helpt hem, vriendelijk, op weg?',
          hint: 'Hij weet zelf misschien ook niet meer waar hij heen ging.',
          options: [
            '“Wacht, hoe oud was die caravan nou eigenlijk ongeveer?”',
            '“Wacht, via welke weg zijn jullie toen dan gereden?”',
            '“Wacht, wie wil er intussen nog een stukje taart?”',
            '“Wacht, wat was het moment dat je dacht: dit gaat mis?”',
          ],
          answer: '“Wacht, wat was het moment dat je dacht: dit gaat mis?”',
          why: 'Daarmee spring je naar de draai, en het punt volgt vaak vanzelf. Vragen naar leeftijd of route leveren nog meer “en toen” op.',
        },
      ],
      situation: {
        scene: 'Bij de koffie vraagt een collega: “En, die eerste week bij die klant?” Dinsdag had je een afspraak met de manager. Die viel uit. Een operator nam je mee en liet een stuk karton zien waarop ze zelf de storingen bijhoudt. In het systeem staan die niet.',
        ask: 'Vertel het in een paar zinnen: begin, draai, punt.',
        model: '“Dinsdag stond ik klaar voor de manager, en die kwam niet. Een operator nam me mee en liet een stuk karton zien: daarop houdt ze zelf de storingen bij, en die staan niet in het systeem. Dus voor ik daar cijfers uit haal, vraag ik eerst aan de lijn wat eraan ontbreekt.”',
        rubric: [
          'Je begint op een moment, niet bij de aanleiding van het project',
          'Er is een moment waarop iets anders liep',
          'Je eindigt met één zin die zegt waarom je dit vertelt',
        ],
      },
      sayIt: 'Wat liep er deze week anders dan je dacht? Vertel het in drie zinnen: waar je was, wat er gebeurde, wat je ervan meeneemt.',
      terms: [
        { term: 'draai', def: 'Het moment in je verhaal waarop iets anders loopt dan verwacht.' },
        { term: 'punt', def: 'Wat de ander van je verhaal moet onthouden of ermee kan.' },
      ],
    },
    {
      id: 'speak.structure.star',
      gist: 'Vertel over je eigen werk in vier stappen, zeg “ik” waar jij het deed en noem eerlijk wat het opleverde.',
      title: 'Vertel wat jij deed',
      pre: [
        {
          q: 'Je manager wil bepalen welk werk ze jou hierna kan geven. Ze vraagt wat jij bij de laatste klant hebt gedaan. Jij zegt: “We hebben de planning aangepakt en we hebben veel met de mensen gepraat.” Wat mist ze het meest?',
          hint: 'Welk woord gebruik je twee keer, en wat hoort ze daardoor niet?',
          options: [
            'Hoe jullie het hebben aangepakt en waarom op die manier',
            'Welk deel van dat werk van jou was, en wat het opleverde',
            'Hoe groot het team was en hoe lang jullie daar bezig waren',
            'Of de klant tevreden was en jullie nog eens terugvraagt',
          ],
          answer: 'Welk deel van dat werk van jou was, en wat het opleverde',
          why: 'Ze hoort dat er iets is gebeurd, maar niet wat jij kunt. De aanpak uitleggen lijkt een goed antwoord, maar zolang je “we” zegt, weet ze niet of jij hem bedacht. Een tevreden klant zegt iets over het team, niet over jou.',
        },
      ],
      parts: [
        {
          id: 'steps',
          title: 'Situatie, taak, actie, resultaat',
          model: { id: 'speak.structure.star.steps', after: 'example' },
          teach: [
            '“Wat heb jij daar gedaan?” Voor zo’n vraag is er STAR, vier stukken op een vaste volgorde.\n\nSituatie: waar en wat speelde er, in een of twee zinnen. Taak: wat jij moest doen. Actie: wat je deed, stap voor stap. Resultaat: wat er daarna anders was.\n\nDe meeste tijd gaat naar de actie. Daar hoort de ander hoe jij werkt.',
          ],
          why: [
            'Een lange situatie is makkelijk te vertellen, want die ken je goed. Alleen blijft er dan weinig tijd over voor het stuk waar de vraag over ging.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Dennis vertelt:\n\n“Bij een netbeheerder vulden monteurs na elke klus twee keer hetzelfde formulier in. (situatie)\nIk moest uitzoeken waarom. (taak)\nIk reed een dag mee en legde de twee formulieren naast elkaar. Het tweede was er voor de afdeling facturen. Ik heb daar gevraagd welke velden ze echt nodig hadden, en met twee monteurs één formulier gemaakt. (actie)\nDrie van de vier ploegen vullen het nu één keer in. De vierde volgt, hun tablets moeten nog vervangen worden.” (resultaat)',
          },
          ask: ['r0', 'r1'],
        },
        {
          id: 'i',
          title: 'Ik of wij',
          teach: [
            '“We hebben een nieuw formulier gemaakt.” Wie is we? Zeg “ik” waar jij het deed en “wij” waar het team het deed. Dus: “Ik heb de velden naast elkaar gelegd. De monteurs hebben getest wat overbleef.”\n\nDat is geen opscheppen. Je geeft de ander ook hun eigen werk terug.',
          ],
          why: [
            'DDI, een bureau dat STAR zegt te hebben bedacht, raadt interviewers aan te vragen wat de kandidaat zelf deed, en niet wat het team deed. Zeg je alleen “wij”, dan kan een luisteraar jouw deel niet vinden.',
          ],
          ask: ['r2'],
        },
        {
          id: 'result',
          title: 'Het resultaat, ook half',
          teach: [
            'Eindig met wat er nu anders is. Heb je een getal dat je kunt uitleggen, noem het. Heb je dat niet, zeg wat je ziet.\n\nIs het half gelukt, zeg dat: “Twee lijnen doen het zo, de derde nog niet.” Of: “Of het zo blijft, weet ik nog niet.”',
          ],
          why: [
            'Wie bij de klant navraagt, hoort hoe het echt zit. Een half resultaat dat klopt, overleeft die vraag. Een mooi afgerond verhaal niet.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'say',
          title: 'Vertel het hardop',
          teach: [
            'Nu een ronde Spreekstructuren, over een keer dat je iemand moest overtuigen. Kies iets wat echt gebeurd is, ook als het klein is. De vier stappen van deze les staan erbij.\n\nBedenk eerst je laatste zin: wat was er daarna anders? Houd het begin op twee zinnen.',
          ],
          why: [
            'Een klein verhaal dat echt is, kun je bij elke doorvraag aanvullen. Bij een opgepoetst verhaal moet je onder het praten onthouden wat je erbij deed.',
          ],
          drill: { id: 'frame', promptId: 'frame:f02', frameKnown: true },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat je in een gesprek over je werk hoort: “Leuk project. Maar wat heb jíj nou gedaan?”',
      recall: [
        {
          q: 'Je manager vraagt: “Vertel eens over een klus die je goed hebt gedaan.” Je antwoordt in vier zinnen. Zet ze in een volgorde die ze meteen kan volgen.',
          kind: 'order',
          hint: 'Zoek eerst de zin die de plek neerzet, en dan de zin over wat van jou werd gevraagd.',
          items: [
            '“Bij een groothandel stonden bezoekers soms een kwartier te wachten bij de balie.”',
            '“Mij werd gevraagd uit te zoeken waar die wachttijd zat.”',
            '“Ik telde een week lang wie er kwam en zette een bel bij de tweede balie.”',
            '“Sindsdien springt er iemand bij, en de rij is korter.”',
          ],
          why: 'Eerst de situatie: ze weet waar het speelde. Dan je taak: wat er van jou werd gevraagd. Daardoor snapt ze wat je deed, het tellen en de bel. Het resultaat komt als laatste: de kortere rij laat zien dat het hielp.',
        },
        {
          q: 'Je vertelt over een verhuizing van het archief in vier stukken: de situatie, jouw taak, wat je deed en het resultaat. Welke zin is je taak?',
          hint: 'Wat stond er op jouw bord voordat je ook maar iets had gedaan?',
          options: [
            '“Ik moest zorgen dat niemand een dag zonder dossiers zat.”',
            '“Het oude archief moest voor de zomer helemaal leeg zijn.”',
            '“Ik heb met de afdelingen om de beurt een verhuisdag afgesproken.”',
            '“Er heeft daarna niemand een dag zonder dossiers gezeten.”',
          ],
          answer: '“Ik moest zorgen dat niemand een dag zonder dossiers zat.”',
          why: 'Dit is wat van jou werd gevraagd. Dat het archief leeg moest, is de situatie: dat gold voor het hele bedrijf. Dat niemand zonder dossiers zat, lijkt er sterk op, maar dan ben je al bij het resultaat.',
        },
        {
          q: 'In je beoordelingsgesprek komt een nieuw schoonmaakschema ter sprake. Jij schreef de eerste versie, de ploeg schrapte er vier regels uit. Je leidinggevende vraagt hoe het tot stand kwam. Wat zeg je het beste?',
          kind: 'best',
          hint: 'In welke zin kan ze jouw werk en dat van de ploeg uit elkaar houden?',
          options: [
            '“We hebben met z’n allen een schema gemaakt dat nu goed werkt.”',
            '“Ik heb een nieuw schema gemaakt, en dat hangt nu aan de lijn.”',
            '“Ik schreef de eerste versie; de ploeg haalde er vier regels uit.”',
            '“De ploeg heeft het goed gemaakt; ik heb daar wat bij geholpen.”',
          ],
          answer: '“Ik schreef de eerste versie; de ploeg haalde er vier regels uit.”',
          close: '“We hebben met z’n allen een schema gemaakt dat nu goed werkt.”',
          why: 'Ze weet nu wat jij deed en wat de ploeg deed. “We” is een goed antwoord als iemand naar het project vraagt, maar hier gaat het gesprek over jou. Zeg je alleen “ik”, dan verzwijg je de ploeg, en dat komt een keer uit.',
        },
        {
          q: 'Je hielp een team met het magazijn voor reserveonderdelen. Welke zinnen zijn een resultaat? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel dat iemand vraagt wat er nu anders is dan voor jij kwam.',
          options: [
            '“We wilden dat monteurs minder tijd kwijt waren aan zoeken.”',
            '“Monteurs zien nu zelf of een onderdeel op voorraad is.”',
            '“Ik heb de rekken ingedeeld op wat monteurs vaak nodig hebben.”',
            '“Een onderdeel zoeken duurt nu vijf minuten; het was een half uur.”',
          ],
          answers: [
            '“Monteurs zien nu zelf of een onderdeel op voorraad is.”',
            '“Een onderdeel zoeken duurt nu vijf minuten; het was een half uur.”',
          ],
          why: 'Deze twee zeggen wat er veranderd is, met of zonder getal. Minder zoeken was het doel, en of dat gelukt is, hoor je daar nog niet. De rekken indelen is jouw actie: nuttig, maar het is nog niet wat het opleverde.',
        },
        {
          q: 'Je manager vraagt of je voorstel voor de orderintake werkt. Twee van de drie verkopers gebruiken het, de derde niet. Waarom hij het niet gebruikt, weet je nog niet. Wat zeg je?',
          hint: 'Ze komt die derde verkoper volgende week zelf tegen.',
          options: [
            '“Ja, de meesten gebruiken het al. Het loopt goed.”',
            '“Bij twee van de drie wel. Met de derde zit ik maandag.”',
            '“Twee wel, een niet. Dat ligt denk ik aan de persoon.”',
            '“Nog niet, want er is een verkoper die niet wil meedoen.”',
          ],
          answer: '“Bij twee van de drie wel. Met de derde zit ik maandag.”',
          why: 'Ze weet hoe ver het is en wat jij nog doet. “De meesten” klopt, maar volgende week ontdekt ze zelf dat er een ontbreekt. En of het aan de persoon ligt of dat hij niet wil, weet je nog niet: dat hoor je maandag.',
        },
        {
          q: 'Iemand vraagt welk probleem jij voor een klant hebt opgelost. Je oefent je antwoord van een minuut. In de opname vertel je na veertig seconden nog steeds hoe de klant eraan toe was. Wat verander je?',
          hint: 'Lees nog eens wat er aan je werd gevraagd.',
          options: [
            'Ik geef de situatie, mijn taak, mijn werk en het resultaat even veel tijd',
            'Ik vertel korter wat ik deed, want daar kan de ander naar doorvragen',
            'Ik praat iets sneller, zodat ook de rest nog binnen de minuut past',
            'Ik zeg in twee zinnen hoe het daar was en vertel vooral wat ik deed',
          ],
          answer: 'Ik zeg in twee zinnen hoe het daar was en vertel vooral wat ik deed',
          why: 'De vraag gaat over wat jij hebt opgelost, dus daar gaat de meeste tijd heen. Alles even lang klinkt netjes, maar dan krijgt de situatie net zo veel tijd als jouw werk. Laat je juist jouw werk weg, dan mist het antwoord op de vraag.',
        },
      ],
      practice: [
        {
          q: 'Je vertelt over je werk meestal in vier stukken: situatie, taak, actie en resultaat. Nu vraagt iemand: “Vertel eens over iets wat mislukte.” Kan dat met dezelfde vier stukken?',
          hint: 'Wat zou je als resultaat kunnen noemen als het niet lukte?',
          options: [
            'Ja, maar dan stop je na de actie en laat je het resultaat weg',
            'Nee, want die vier stukken zijn voor iets wat uiteindelijk lukte',
            'Ja, met als resultaat wat er gebeurde en wat je nu anders doet',
            'Ja, als je vooral vertelt welke stukken wel goed gingen',
          ],
          answer: 'Ja, met als resultaat wat er gebeurde en wat je nu anders doet',
          why: 'Een resultaat is wat er daarna was, ook als dat tegenviel. Stop je na de actie, dan vraagt de ander meteen: en toen? Vertel je vooral wat goed ging, dan geef je antwoord op een andere vraag.',
        },
      ],
      situation: {
        scene: 'In een gesprek vraagt je manager: “Noem eens iets wat jij zelf hebt opgelost.” Bij een voedselfabriek lagen drie versies van dezelfde werkinstructie. Jij haalde ze op, koos met de teamleider de juiste en hing die aan de lijn. Na twee weken lag er nog één oude in een la.',
        ask: 'Antwoord in vier stappen, in ongeveer een halve minuut.',
        model: '“Bij een voedselfabriek lagen er drie versies van dezelfde werkinstructie. Ik moest zorgen dat er één overbleef. Ik heb ze alle drie opgehaald, met de teamleider de juiste gekozen en die aan de lijn gehangen. Daar werkt iedereen nu mee, al vond ik na twee weken nog een oude in een la.”',
        rubric: [
          'De situatie kost je hooguit twee zinnen',
          'Je zegt “ik” bij wat jij deed',
          'Je noemt het resultaat zoals het is, ook wat nog niet klopt',
        ],
      },
      sayIt: 'Wat heb jij deze week gedaan dat zonder jou niet was gebeurd? Zeg het in vier zinnen, een per stap.',
      terms: [
        { term: 'STAR', def: 'Een volgorde voor iets wat je hebt meegemaakt: situatie, taak, actie, resultaat.' },
        { term: 'taak', def: 'Wat jij in die situatie moest doen of voor elkaar moest krijgen.' },
        { term: 'resultaat', def: 'Wat er daarna anders was, ook als dat maar half is.' },
      ],
    },
    {
      id: 'speak.structure.detail',
      gist: 'Kies het ene detail dat je punt draagt voor deze luisteraar, schrap de rest, en geef een cijfer als hij dat nodig heeft.',
      title: 'Eén detail, één punt',
      pre: [
        {
          q: 'In een kaaspakhuis stond ’s nachts de keermachine vier uur stil. De lamp die dat meldt, hangt bij de ingang; de nachtmedewerker werkt achterin. Je vertelt het de technische dienst. Welk detail moet erin?',
          hint: 'Wat moet hij weten om iets te kunnen veranderen?',
          options: [
            'Dat de lamp bij de ingang hangt en de man achterin werkt',
            'Dat de kazen daardoor een halve dag te laat gekeerd werden',
            'Dat de medewerker daar ’s nachts al twintig jaar in z’n eentje werkt',
            'Dat hij het pas zag toen hij om zes uur koffie ging halen',
          ],
          answer: 'Dat de lamp bij de ingang hangt en de man achterin werkt',
          why: 'Daarin ziet de technische dienst het gat: de melding bereikt hem niet. De kazen zijn een goed detail voor wie over de kwaliteit gaat. De koffie maakt het verhaal levendig, maar daar kan een monteur niets aan veranderen.',
        },
      ],
      parts: [
        {
          id: 'choose',
          title: 'Kies het detail per luisteraar',
          teach: [
            'In Projecten, in “Lessen die reizen”, vertel je een les als verhaal. Hier kies je wat erin blijft.\n\nEén verhaal heeft tien details. Je houdt het dragende detail: haal je het weg, dan valt je punt om.\n\nDat hangt af van wie luistert. De technische dienst hoort waar de lamp hangt. De plantmanager hoort dat niemand het vier uur lang wist.',
          ],
          why: [
            'Een luisteraar onthoudt niet alles. Geef je vijf details, dan kiest hij zelf, en misschien kiest hij de vorst in plaats van de lamp.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'cut',
          title: 'Wat kan eruit?',
          model: { id: 'speak.structure.detail.cut', after: 0 },
          teach: [
            'Doe de proef per detail: haal het weg en zeg je punt. Klopt het nog net zo goed, dan was het bijzaak.\n\nVaak sneuvelt juist wat jij het leukst vond, zoals wat jij zelf allemaal moest doen om het te ontdekken.',
          ],
          why: [
            'Wat jou de meeste moeite kostte, voelt belangrijk. De ander was er niet bij en heeft die moeite niet nodig om je punt te snappen.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Hanneke wil de plantmanager over die nacht vertellen:\n\n“Om twee uur stopte de machine. Het vroor, dus alle deuren zaten dicht. Kees werkt er al twintig jaar. De lamp ging aan bij de ingang. Ik ben er zelf om zes uur naartoe gefietst. Kees merkte het om zes uur.”',
            ask: 'Haar punt: een storing kan vier uur ongezien blijven. Wat houdt ze?',
            reveal: '“Om twee uur stopte de keermachine. De lamp ging aan bij de ingang, Kees werkte achterin, en hij zag het om zes uur. Zo kan een storing bij ons vier uur ongezien blijven.”\n\nDe vorst, de twintig jaar en de fiets gaan eruit.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'figure',
          title: 'Wanneer een cijfer beter is',
          teach: [
            'Een verhaal laat zien hoe het een keer ging. Vraagt iemand hoe vaak, hoeveel of wat het kost, geef dan het cijfer. “Vier keer sinds september” vertelt geen verhaal.\n\nHeb je allebei, dan kan dat samen: eerst het cijfer, dan die ene nacht, of andersom. Heb je het cijfer niet, zeg dat je het nog gaat tellen.',
          ],
          why: [
            'In onderzoek naar gezondheidscampagnes veranderden cijfers meer wat mensen geloofden en vonden, en verhalen meer wat ze van plan waren te doen (Zebregs en collega’s, 2015). Dat ging niet over werk.',
          ],
          ask: ['r3'],
        },
        {
          id: 'first',
          title: 'Zestig seconden, eerste keer',
          teach: [
            'Kies iets wat je op je werk zag, en één luisteraar met zijn naam. Schrijf niets uit.\n\nVertel het in een minuut: waar je was, wat er veranderde, je punt. Kies vooraf het ene detail dat moet blijven. Luister terug en tel wat eromheen hing.',
          ],
          why: [
            'Terugluisteren laat zien wat je onder het praten niet merkte: een tweede voorbeeld, een uitleg die niemand vroeg, een punt dat twee keer van vorm veranderde.',
          ],
          voice: {
            kind: 'free',
            seconds: 60,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['endPoint', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
        {
          id: 'again',
          title: 'Nog een keer, met minder',
          teach: [
            'Vertel hetzelfde verhaal opnieuw, aan dezelfde persoon. Haal er één ding uit dat je de eerste keer noemde.\n\nJe mag korter uitkomen dan een minuut. Luister daarna: hoor je je punt aan het eind duidelijker?',
          ],
          why: [
            'De tweede keer ken je de draai al. Dan durf je de aanloop los te laten, omdat je weet dat je er toch komt.',
          ],
          voice: {
            kind: 'free',
            seconds: 60,
            measure: ['pauses', 'pace', 'phrases'],
            check: ['endPoint', 'clearEnd'],
            compare: 'previous',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat je kunt horen na een verhaal vol details: “En wat wil je daar nou mee zeggen?”',
      recall: [
        {
          q: 'Een monteur stond voor een leeg huis: de klant was in april verhuisd. Je vertelt het aan drie mensen, met voor ieder één detail. Welk detail past bij wie?',
          kind: 'match',
          hint: 'Wat kan ieder na het verhaal zelf doen?',
          pairs: [
            ['De planner van de monteurs', 'Hij reed anderhalf uur voor niets'],
            ['De beheerder van het klantsysteem', 'In het systeem stond nog het oude adres'],
            ['Het hoofd van de klantenservice', 'De klant had er een vrije dag voor genomen'],
          ],
          why: 'De planner is de rit kwijt, de beheerder kan het adres laten bijwerken, en de klantenservice heeft iets goed te maken met de klant.',
        },
        {
          q: 'In een kaaspakhuis liep het werk vanochtend uit. De plantmanager vraagt jou hoe dat kwam. Hij heeft één minuut. Welke eerste zin geeft hem het beste antwoord?',
          kind: 'best',
          hint: 'Welk detail raakt zijn vraag, en welk detail raakt de oplossing?',
          options: [
            '“Vannacht stond de keermachine vier uur stil zonder dat iemand het wist.”',
            '“De storingslamp van de keermachine hangt bij de ingang van het pakhuis.”',
            '“Vannacht om twee uur ging er in een leeg pakhuis een lampje aan.”',
            '“De nachtmedewerker liep om zes uur naar voren en zag een lamp branden.”',
          ],
          answer: '“Vannacht stond de keermachine vier uur stil zonder dat iemand het wist.”',
          close: '“De storingslamp van de keermachine hangt bij de ingang van het pakhuis.”',
          why: 'Hij vraagt waarom de ochtend uitliep: vier uur stilstand is het antwoord. De lamp komt erachter; die zin past voorop als hij vraagt hoe je het voorkomt. Beginnen met een lampje in de nacht is mooi verteld, maar hij heeft één minuut.',
        },
        {
          q: 'Je punt: de klant kan de handleiding niet vinden, omdat die onder in de doos ligt. Welke details kunnen eruit? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Haal er steeds één weg en zeg het punt opnieuw.',
          options: [
            'Het briefje van de klant: “Waar is de handleiding?”',
            'Dat je die retour vlak voor de lunch openmaakte',
            'Dat de handleiding onder het vulkarton bleek te liggen',
            'Dat de doos met een andere vervoerder terugkwam',
            'Dat de handleiding in mei nog helemaal is vernieuwd',
          ],
          answers: [
            'Dat je die retour vlak voor de lunch openmaakte',
            'Dat de doos met een andere vervoerder terugkwam',
            'Dat de handleiding in mei nog helemaal is vernieuwd',
          ],
          why: 'Het briefje en de plek van de handleiding dragen het punt. Dat hij in mei is vernieuwd, gaat ook over de handleiding, maar niet over waar hij ligt. Haal je dat weg, samen met de lunch en de vervoerder, dan valt er niets om. Die lunch was vast goed, alleen doet hij niets voor je punt.',
        },
        {
          q: 'Je vertelt de plantmanager over een nacht waarin een machine vier uur stilstond. Hij vraagt: “Gebeurt dat vaker?” In het logboek vond je sinds september vier zulke storingen, waarvan drie in de nacht. Wat zeg je?',
          hint: 'Wat moet hij kunnen vergelijken met zijn andere problemen?',
          options: [
            '“Ja. In november stond hij ook al zo lang stil, en toen…”',
            '“Ja, vaker dan je denkt. Daar moeten we echt iets aan doen.”',
            '“Vier keer sinds september, waarvan drie keer in de nacht.”',
            '“Het gebeurt vooral in de nacht. Overdag was het één keer.”',
          ],
          answer: '“Vier keer sinds september, waarvan drie keer in de nacht.”',
          why: 'Hij vraagt hoe vaak. Met een aantal en een periode kan hij dit naast zijn andere problemen leggen. “Overdag was het één keer” klopt, maar het totaal moet hij dan raden. Een tweede verhaal is boeiend, maar zijn het er twee of twintig? En “vaker dan je denkt” is jouw oordeel; hij wil het zijne vormen.',
        },
        {
          q: 'Je wilt dat er een bord bij de ingang komt. Daarom vertel je over een bezoeker die in de regen liep te zoeken. In je eerste opname noem je ook zijn dure auto en jouw drukke ochtend. Wat doe je in de tweede?',
          hint: 'Wat kun je weghalen zonder dat iemand iets mist?',
          options: [
            'Het bord houden, en ook de auto, want die ziet hij voor zich',
            'Het bord houden en de rest tot een halve zin of niets terugbrengen',
            'Beginnen met het bord en daarna de rest vertellen zoals het was',
            'Je drukke ochtend houden, want zo hoort hij dat jij erbij was',
          ],
          answer: 'Het bord houden en de rest tot een halve zin of niets terugbrengen',
          why: 'Het bord is het dragende detail: daar gaat het je om, dus dat krijgt de ruimte. De auto ziet hij inderdaad voor zich, en daarom blijft die hangen in plaats van het bord. Begin je met het bord en volgt de rest alsnog, dan eindigt je verhaal bij jouw ochtend.',
        },
        {
          q: 'Je luistert je twee opnames na elkaar terug. De tweede is twintig seconden korter. Hoe weet je of hij ook beter is?',
          hint: 'Waarvoor vertelde je het verhaal?',
          options: [
            'Kijk of het detail dat je wilde schrappen er echt uit is',
            'Vraag iemand welke van de twee hij prettiger vond klinken',
            'Kijk of je er nu zonder haperen doorheen bent gekomen',
            'Speel hem voor iemand en vraag wat hij ervan onthoudt',
          ],
          answer: 'Speel hem voor iemand en vraag wat hij ervan onthoudt',
          why: 'Noemt hij jouw punt, dan werkt het. Vraag je wat hij prettiger vond, dan hoor je zijn smaak. En is het detail eruit, dan heb je geschrapt, maar weet je nog niet of je punt is blijven staan.',
        },
      ],
      practice: [
        {
          q: 'Je vriend vertelt over zijn vakantie en begint bij de wekker op dag één. Zijn punt is dat hij het lekkerst at bij een tankstation. Je helpt hem het verhaal korter te maken. Welke drie dingen houdt hij erin?',
          hint: 'Er zijn nog negen vakantiedagen onderweg. Red jezelf.',
          options: [
            'De files, de honger en de prijs van de benzine daar',
            'De wekker, het tankstation en de camping aan zee',
            'De honger, het tankstation en de eerste hap daar',
            'Het tankstation, de rij voor de kassa en de terugweg',
          ],
          answer: 'De honger, het tankstation en de eerste hap daar',
          why: 'Die drie dragen het punt: je hebt honger, je verwacht niets van een tankstation, en dan die hap. Met de rij, de benzine of de camping erbij staat het tankstation er wel in, maar proef je niets.',
        },
      ],
      situation: {
        scene: 'Je wilt de IT-manager van een netbeheerder overtuigen om naar de werkbon te kijken. Een monteur, dertig jaar in dienst, vulde hem vorige week in een kelder in. Zonder bereik was alles weg, en in de bus tikte hij het opnieuw, twintig minuten. Zijn koffie was koud.',
        ask: 'Vertel het in drie zinnen, met één detail dat je punt draagt.',
        model: '“Vorige week vulde een monteur zijn werkbon in een kelder in. Er was geen bereik, alles was weg, en in de bus tikte hij twintig minuten lang hetzelfde nog eens. Dus zonder bereik moet de bon bewaard blijven, en daar wil ik met je naar kijken.”',
        rubric: [
          'Je houdt het detail waar de IT-manager iets mee kan',
          'Koffie en dienstjaren zijn eruit',
          'Je laatste zin zegt wat je van hem wilt',
        ],
      },
      sayIt: 'Neem een verhaal dat je vaker vertelt. Welk detail kan eruit? Vertel het eens zonder.',
      terms: [
        { term: 'het dragende detail', def: 'Het detail waar je punt op rust: zonder dat detail valt het om.' },
        { term: 'bijzaak', def: 'Iets in je verhaal dat je kunt weghalen zonder dat je punt verandert.' },
      ],
    },
    {
      id: 'speak.structure.move',
      gist: 'Wil je dat een groep iets gaat doen, vertel dan een verhaal dat je mag vertellen, zonder opsmuk, en vraag één ding.',
      title: 'Een verhaal dat iets in beweging zet',
      pre: [
        {
          q: 'Je teamgenoot Dennis stond zaterdag in zijn eentje een jeugdwedstrijd te fluiten. Hij mopperde er tegen jou over. Je wilt donderdag het team vragen om afzeggingen eerder te melden. Wat doe je eerst?',
          hint: 'Van wie is dit verhaal?',
          options: [
            'Het donderdag zonder zijn naam vertellen, dan kan niemand klagen',
            'Dennis laten weten dat je het donderdag aan het team gaat vertellen',
            'Uitzoeken wie er zaterdag niet kwam, zodat je verhaal straks klopt',
            'Dennis vragen of je het mag vertellen, en met of zonder naam',
          ],
          answer: 'Dennis vragen of je het mag vertellen, en met of zonder naam',
          why: 'Hij vertelde het jou, niet het team. Het hem laten weten is netter dan niets zeggen, maar dan kan hij geen nee zeggen. Zonder naam lijkt veilig, maar in een team weet men snel wie zaterdag moest fluiten.',
        },
      ],
      parts: [
        {
          id: 'whose',
          title: 'Van wie is het verhaal?',
          teach: [
            'Een verhaal over jezelf mag jij vertellen. Zit er iemand anders in, dan is het ook van hem.\n\nVraag je af: wie herkent zichzelf? Kan hij er last van hebben? Vertelde hij het jou in vertrouwen? In dat laatste geval geef je het niet door zonder te vragen.\n\nVaak kun je ook je eigen kant nemen: wat jij zag of zelf een keer deed.',
          ],
          why: [
            'In een team of op een afdeling is “iemand” zelden anoniem. Hoort hij zijn eigen dag terug zonder dat hij het wist, dan vertelt hij je de volgende keer minder.',
          ],
          ask: ['r0'],
        },
        {
          id: 'group',
          title: 'Wat moeten ze hierna doen?',
          teach: [
            'Een verhaal voor een groep eindigt met een uitnodiging: één ding dat ze kunnen doen, wanneer, en waar.\n\n“Kun je niet fluiten? Zet het uiterlijk donderdagavond in de app, dan zoek ik een ander.”\n\n“We moeten er met z’n allen beter op letten” klinkt goed, en niemand weet wat hij zaterdag anders moet doen.',
          ],
          why: [
            'Na het verhaal is er even aandacht. Geef je dan iets kleins en duidelijks, dan kan iemand meteen ja zeggen. Een les over verantwoordelijkheid roept eerder verdediging op.',
          ],
          ask: ['r1'],
        },
        {
          id: 'ask',
          title: 'Vraag toestemming',
          model: { id: 'speak.structure.move.ask', after: 0 },
          teach: [
            'Vraag het vooraf en onder vier ogen: “Donderdag wil ik vertellen over zaterdag. Mag dat, met je naam? Nee is ook goed.”\n\nZeg er ook bij wat je gaat zeggen. Toestemming voor “iets over zaterdag” is geen toestemming voor zijn gemopper over een ander.\n\nBij nee vertel je het niet, ook niet half.',
          ],
          why: [
            'Zonder “nee is ook goed” zegt iemand al snel ja omdat jij aanvoerder bent of de consultant. Dan heb je een ja die hij niet meende.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Dennis zei zaterdag: “Twee helften alleen, en de coach van de tegenpartij had overal commentaar op.”\n\nJe wilt donderdag je team om hulp vragen. In je hoofd wordt het al: “Dennis werd uitgescholden en de kinderen stonden te huilen.”',
            ask: 'Wat vraag je Dennis, en wat zeg je donderdag?',
            reveal: 'Aan Dennis: “Mag ik donderdag zeggen dat je zaterdag alleen stond te fluiten?”\n\nDonderdag: “Zaterdag floot Dennis een jeugdwedstrijd alleen, twee helften lang. Kun je niet, zet het uiterlijk donderdag in de app.”\n\nGehuil en schelden heeft niemand verteld. Het commentaar van de coach had je niet nodig.',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'say',
          title: 'Zeg het tegen het team',
          teach: [
            'Nu een ronde Echte situaties: een korte toespraak voor je team, met veel nieuwe spelers. De kaart vraagt: wat, waarom, en één ding dat iedereen nu doet.\n\nJe waarom is een verhaal van jezelf: jouw eerste training hier. Eén moment, niet groter dan het was. Vertel het eerst. Eindig met je uitnodiging en wees stil.',
          ],
          why: [
            'Een groep merkt het als je er een schepje bovenop doet. Een gewoon moment dat klopt, met een datum en een plek erin, kun je later ook nog eens zeggen.',
          ],
          drill: { id: 'real', promptId: 'captain:c36' },
          ask: ['r3'],
        },
        {
          id: 'repair',
          title: 'Als het niet klopt',
          teach: [
            'Ook op je werk vertel je zo’n verhaal. In de dagstart zei je dat een monteur drie keer terug moest naar het magazijn. Na afloop hoor je van hem dat het één keer was.\n\nZet het recht bij dezelfde mensen: “Ik zei drie keer. Het was er één. Mijn vraag blijft: kijk in je tas voor je wegrijdt.”\n\nGeen lang verhaal over hoe het kwam.',
          ],
          why: [
            'Komt een ander er eerst achter, dan gaat het gesprek over jouw verhaal in plaats van over je vraag. Zet je het zelf recht, dan kan je verzoek blijven staan.',
          ],
          ask: ['r4'],
        },
      ],
      said: 'Wat een teamgenoot kan zeggen: “Had je mij dat niet even kunnen vragen?”',
      recall: [
        {
          q: 'Donderdag wil je je sportteam iets vragen en daar een verhaal bij vertellen. Wat doe je eerst met elk van deze verhalen?',
          kind: 'match',
          hint: 'Kijk bij elk verhaal wie erin zit en wat die al heeft gezegd.',
          pairs: [
            ['Jij vergat zelf de shirts', 'Vertellen, het is jouw verhaal'],
            ['Een teamgenoot mopperde tegen jou over zijn zaterdag', 'Hem eerst vragen of het mag'],
            ['Een speler zei nee toen je het vroeg', 'Niet vertellen, ook niet zonder naam'],
          ],
          why: 'Je eigen fout is van jou. Het gemopper is van hem, dus je vraagt het. Na een nee is zonder naam geen uitweg, want in een team herkennen ze hem.',
        },
        {
          q: 'Je vertelde het team hoe er vorige week twee ballen op het veld bleven liggen, omdat jij ze niet had geteld. Wat is de beste laatste zin?',
          kind: 'best',
          hint: 'Bij welke zin weet iedereen wat hij zaterdag doet?',
          options: [
            '“Wie zaterdag als laatste van het veld gaat, telt even de ballen.”',
            '“Laten we er met z’n allen wat beter op gaan letten dit seizoen.”',
            '“Vanaf zaterdag worden de ballen na de wedstrijd even geteld.”',
            '“Kijken jullie zaterdag allemaal of er geen ballen meer liggen?”',
          ],
          answer: '“Wie zaterdag als laatste van het veld gaat, telt even de ballen.”',
          close: '“Laten we er met z’n allen wat beter op gaan letten dit seizoen.”',
          why: 'Eén ding, met een moment en een persoon. “Worden geteld” heeft wel een moment, maar niemand weet door wie. Vraag je het aan iedereen, dan kijkt iedereen naar een ander. “Beter letten” kan als je de sfeer wilt zetten.',
        },
        {
          q: 'Een operator vertelde jou dat ze een order verkeerd had ingevoerd. Jij wilt dat morgen aan haar team vertellen, zodat zij ervan leren. Met welke zinnen vraag je haar echt om toestemming? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Bij welke zin kan ze nee zeggen, en weet ze waar ze ja op zegt?',
          options: [
            '“Mag ik morgen iets over die order vertellen? Het is zo leerzaam.”',
            '“Mag ik morgen vertellen hoe die order verkeerd ging, met je naam?”',
            '“Ik noem morgen die order, zonder je naam. Dan is het goed, toch?”',
            '“Zal ik die verkeerde order morgen noemen zonder je naam? Nee mag ook.”',
          ],
          answers: [
            '“Mag ik morgen vertellen hoe die order verkeerd ging, met je naam?”',
            '“Zal ik die verkeerde order morgen noemen zonder je naam? Nee mag ook.”',
          ],
          why: 'In deze twee zinnen weet ze wat het team hoort, ook over haar naam, en ze kan nee zeggen. Bij “iets over die order” weet ze niet wat je gaat vertellen. “Dan is het goed, toch?” klinkt als een vraag, maar jij hebt al besloten.',
        },
        {
          q: 'Je vertelt nieuwe collega’s hoe een levering misging. Dit weet je: één bestelling bleef een dag liggen, en de klant belde er twee keer over. Welke zin houd je?',
          hint: 'Stel dat de klant meeluistert. Bij welke zin zou hij niets verbeteren?',
          options: [
            '“Een bestelling lag een dag stil, en de klant hing meteen boos aan de lijn.”',
            '“Een bestelling lag een dag stil, en de klant moest er twee keer over bellen.”',
            '“Een bestelling lag dagenlang stil, en de klant moest er zelf achteraan.”',
            '“Een bestelling lag een dag stil, en daar raakte de klant ons bijna om kwijt.”',
          ],
          answer: '“Een bestelling lag een dag stil, en de klant moest er twee keer over bellen.”',
          why: 'Een dag en twee keer bellen: dat weet je. Of de klant boos was of bijna wegging, weet je niet, en één dag is geen “dagenlang”. Zulke kleine overdrijvingen maken je verhaal spannender, maar wie erbij was, gelooft de rest dan ook niet meer.',
        },
        {
          q: 'In het overleg vertelde je over een kapotte lamp: de doos was te leeg, dus vul ze beter. Na afloop zegt Hanneke: “Die doos is gevallen bij de vervoerder.” Wat doe je?',
          hint: 'Wie heeft nu nog het verkeerde beeld?',
          options: [
            'Hanneke vragen of zij het in het volgende overleg uitlegt',
            'Je verzoek herhalen, nu met een voorbeeld dat wel klopt',
            'De groep mailen dat ze niets aan de dozen hoeven te doen',
            'Tegen dezelfde mensen zeggen wat er niet klopte',
          ],
          answer: 'Tegen dezelfde mensen zeggen wat er niet klopte',
          why: 'Iedereen die het hoorde, denkt nu dat de doos slecht gevuld was. Een beter voorbeeld lost dat niet op: het oude beeld blijft staan. Hanneke weet hoe het zat, maar het was jouw verhaal. Of je verzoek blijft, bekijk je daarna.',
        },
      ],
      practice: [
        {
          q: 'Je wilt je team vragen eerder af te zeggen en daarbij vertellen dat Dennis zaterdag alleen moest fluiten. Dennis zegt: “Vertel het maar, maar niet met mijn naam.” Het hele team weet dat hij moest fluiten. Wat zeg je?',
          hint: 'Kun je beloven wat hij vraagt?',
          options: [
            '“Ze weten dat jij floot. Zo nog goed, of laat ik het zitten?”',
            '“Prima, ik noem je niet, dan weet echt niemand dat jij het was.”',
            '“Prima. Dan zeg ik: ‘Iemand van ons stond er zaterdag in z’n eentje.’”',
            '“Dan zeg ik dat het bij een ander team is gebeurd, goed zo?”',
          ],
          answer: '“Ze weten dat jij floot. Zo nog goed, of laat ik het zitten?”',
          why: 'Je belooft niet wat je niet kunt waarmaken en laat de keuze bij hem. “Iemand van ons” is precies wat hij vroeg, alleen weet het hele team dan toch wie het was. Een ander team verzinnen is geen waar verhaal meer.',
        },
      ],
      situation: {
        scene: 'Je wilt dat je team na de training zelf de doelen terugzet. Vorige week deed de terreinman dat alleen en kwam hij te laat thuis. Hij vertelde het je en vindt het goed dat je het noemt.',
        ask: 'Zeg het tegen je team, met het verhaal en je vraag.',
        model: '“Vorige week sleepte de terreinman na onze training de doelen alleen terug, en daardoor was hij te laat thuis. Ik mag het van hem vertellen. Vanaf donderdag zetten we ze met z’n vieren terug voor we gaan douchen. Wie doet er deze week mee?”',
        rubric: [
          'Je vertelt wat er gebeurde, zonder het groter te maken',
          'De ander in het verhaal heeft het goedgevonden',
          'Je eindigt met één ding, met een moment erbij',
        ],
      },
      sayIt: 'Van wie is het verhaal dat jij deze week wilde vertellen? Vraag het, voor je het doet.',
      terms: [
        { term: 'toestemming', def: 'Ja van degene over wie het gaat, vooraf, op wat je echt gaat zeggen.' },
        { term: 'uitnodiging', def: 'Het ene ding dat je de groep na je verhaal vraagt te doen.' },
      ],
    },
  ],
};
