// perf.conversation (Nederlands, concept): onderwerp C2 Feedback op resultaat, vier niveaus.
// Basis (task): één zin over het werk, niet over de persoon. Werkkennis (teamnumbers): een team zijn eigen cijfers teruggeven.
// Gevorderd (nohelp): als feedback niet helpt. Expert (coach, uit pm.perform.coach): de leidinggevende coachen in het overleg.
export default {
  lessons: [
    {
      id: 'perf.conversation.task',
      gist: 'Feedback kan helpen en kan schaden: praat over het werk en wat je zag, ook bij goed nieuws.',
      title: 'Over het werk, niet over de persoon',
      pre: [
        {
          q: 'Onderzoekers legden veel metingen bij elkaar: wat doet feedback met hoe goed mensen presteren?',
          options: ['Gemiddeld helpt het, maar vaak gaan mensen er juist slechter van presteren', 'Het helpt vrijwel zonder uitzondering, zolang het eerlijk en rustig bedoeld is', 'Het doet gemiddeld niets, want mensen vergeten het binnen een dag', 'Het helpt bij lof, en kritiek maakt de prestaties juist slechter'],
          answer: 'Gemiddeld helpt het, maar vaak gaan mensen er juist slechter van presteren',
          why: 'In een grote samenvatting van onderzoek ging de prestatie gemiddeld omhoog, maar in meer dan een derde van de metingen omlaag. Of het lof of kritiek was, verklaarde dat niet.',
        },
      ],
      parts: [
        {
          id: 'harm',
          title: 'Feedback kan ook schaden',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. Je ziet werk en cijfers; de mensen werken niet voor jou.\n\nFeedback is zeggen wat je van iemands werk of resultaat ziet. Kluger en DeNisi (1996) legden veel onderzoek bij elkaar: gemiddeld werd de prestatie beter.',
            'Maar in meer dan een derde van de metingen werd ze slechter. Dat lag niet aan lof of kritiek. Volgens de onderzoekers helpt feedback minder naarmate de aandacht van de taak naar de persoon zelf gaat.',
          ],
          why: [
            'Veel mensen denken dat feedback vanzelf helpt. Weet je dat het ook verkeerd kan uitpakken, dan kies je je woorden en let je op wat er daarna gebeurt.',
            'Een mens heeft maar zoveel aandacht. Gaat die naar de vraag wat jij van hem denkt, dan blijft er minder over voor het werk zelf.',
          ],
          simpler: [
            'Denk aan koken voor vrienden. Zegt iemand dat de soep te zout is, dan pas je het recept aan. Zegt hij dat je niet kunt koken, dan denk je aan jezelf en vergeet je het zout.',
            'Denk aan rijles. Een aanwijzing over de koppeling helpt. Een zucht over jouw rijden maakt dat je op de instructeur gaat letten en de weg vergeet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'work',
          title: 'Het werk of de persoon',
          teach: [
            '“Je bent slordig” gaat over de persoon. “Van de tien labels ontbraken er drie” gaat over het werk. Het tweede kun je samen nakijken, en de ander ziet waar hij kan beginnen.',
            'Een bruikbare zin noemt wat je zag, waar en wanneer, en eindigt met een vraag. Een vaste opbouw daarvoor, met situatie, gedrag en effect, staat in Mensen leiden (Feedback die aankomt). Die leer je hier niet opnieuw.',
          ],
          why: [
            'Een woord als slordig zegt niet wat er anders moet. De ander kan er alleen tegenin gaan of het slikken, en de labels blijven ontbreken.',
            'Met een vraag erachter hoeft hij zich niet te verdedigen. Hij weet ook meer van het werk dan jij, dus zijn antwoord levert iets op.',
          ],
          simpler: [
            'Denk aan een fiets bij de reparateur. “Je gaat slecht met je spullen om” helpt niet. “Je ketting is droog en roestig” wel, want dan pak je de olie.',
            'Denk aan een thuisgekookte maaltijd. Over de maaltijd kun je praten en iets veranderen. Over hoe goed iemand als kok is, ga je vooral ruzie maken.',
          ],
          ask: ['r1'],
          model: { id: 'perf.conversation.task.work', after: 1 },
        },
        {
          id: 'praise',
          title: 'Ook een compliment over het werk',
          teach: [
            'Goed nieuws telt ook. “Goed gedaan, jullie zijn toppers” zegt niet wat ze moeten herhalen. “Deze week had elke pallet een label, ook bij de spoedorder” zegt dat wel.\n\nEen compliment dat je niet kunt nakijken, is een oordeel met een vriendelijk gezicht.',
            'Geef bij goed nieuws een concreet compliment, net zo precies als je bij slecht nieuws bent. Kijk eerst of het meer is dan toeval: één goede dag zegt weinig. Noem dan wat je zag en vraag wat ze anders deden.',
          ],
          why: [
            'Wie weet wat er goed ging, kan het nog eens doen. Bij een vaag compliment blijft hij raden, of denkt hij dat je maar wat zegt.',
            'Prijs je toeval, dan moet je volgende week uitleggen waarom het weer minder is. Dan gelooft niemand je goede nieuws meer.',
          ],
          simpler: [
            'Denk aan een tekening van een kind. “Mooi” is zo vergeten. “Wat heb je die wielen rond gemaakt” onthoudt het, en de volgende tekening heeft weer ronde wielen.',
            'Denk aan een gelukte taart. Vraag je wat er anders was, dan blijkt het de oventemperatuur. Zeg je alleen dat hij lekker is, dan is de volgende weer een gok.',
          ],
          ask: ['r2', 'c2'],
        },
        {
          id: 'example',
          title: 'Voorbeeld: vijf zinnen herschrijven',
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Een magazijn. Je herschrijft vijf zinnen.\n\n“Jullie zijn slordig.” wordt: “Drie van de tien labels ontbraken.”\n“Jij let ook nooit op.” wordt: “Order 12 ging met het verkeerde adres weg.”\n“Die ploeg is lui.” wordt: “Om twee uur stond de laatste kar nog vol.”\n“Super, jullie zijn de besten.” wordt: “Vandaag stond elke kar voor drie uur klaar.”\n“Dat moet echt beter.” wordt: “Van de 20 dozen waren er 4 open. Weten jullie hoe dat kwam?”\n\nIn elke nieuwe zin staat iets dat je kunt nakijken. Over de mensen zegt hij niets.',
          },
          ask: ['r3', 'c0', 'c1'],
        },
      ],
      said: 'Wat je hoort in projecten: “Zeg maar gewoon wat je zag, dan kan ik er iets mee.”',
      recall: [
        {
          q: 'Een collega wil na elke dienst feedback gaan geven. Wat zeg je over wat onderzoek daarvan laat zien?',
          options: ['“Doe maar, het werkt vrijwel zonder uitzondering, zolang je vriendelijk blijft.”', '“Laat het zitten: het schaadt vaker dan het helpt, dus het risico is te groot.”', '“Het helpt gemiddeld, maar het kan ook schaden. Kijk wat er daarna gebeurt.”', '“Geef lof en geen kritiek, dan kan het met de prestaties niet misgaan.”'],
          answer: '“Het helpt gemiddeld, maar het kan ook schaden. Kijk wat er daarna gebeurt.”',
          why: 'Wie denkt dat het vanzelf werkt, merkt niet dat mensen dichtklappen. Ook lof die over de persoon gaat, kan de aandacht van het werk halen.',
        },
        {
          q: 'Een monteur liet twee van de vijf meetpunten leeg op het formulier. Welke zin past het best?',
          options: ['“Je neemt het formulier de laatste tijd niet zo serieus, hè?”', '“Jij bent iemand die het papierwerk liever overslaat, klopt dat?”', '“Twee van de vijf zijn leeg gelaten. Papierwerk is niet echt jouw ding, hè?”', '“Twee van de vijf meetpunten zijn leeg. Wat maakte het invullen lastig?”'],
          answer: '“Twee van de vijf meetpunten zijn leeg. Wat maakte het invullen lastig?”',
          why: 'De andere zinnen gaan over wat voor iemand hij is. Dan verdedigt hij zich of haalt zijn schouders op, en het formulier blijft half leeg.',
        },
        {
          q: 'De avondploeg had drie weken na elkaar minder afkeur, en dat is nagekeken. Welke zin helpt hen het meest?',
          options: ['“Geweldig, zo weinig afkeur, jullie zijn gewoon de beste ploeg die hier rondloopt!”', '“Minder afkeur, drie weken lang. Wat doen jullie nu anders bij het instellen?”', '“Mooi, maar ga niet denken dat het werk nu klaar is, het kan zo omslaan.”', '“Goed bezig, ga vooral zo door met waar jullie nu mee bezig zijn.”'],
          answer: '“Minder afkeur, drie weken lang. Wat doen jullie nu anders bij het instellen?”',
          why: 'Lof over wie ze zijn, of “ga vooral zo door”, zegt niet wat ze moeten vasthouden. Een waarschuwing erachteraan haalt het goede nieuws weg.',
        },
        {
          q: 'Welke zinnen gaan over het werk en kun je samen nakijken? Kies alles wat klopt.',
          kind: 'all',
          options: ['“De wissel voor de spoedorder duurde 50 minuten.”', '“Jullie zijn niet zo van het opruimen.”', '“Bij station 4 lag het gereedschap voor de spoedorder op de vloer.”', '“Sara is bij een spoedorder een echte doorzetter.”', '“Drie pallets gingen zonder pakbon weg.”'],
          answers: ['“De wissel voor de spoedorder duurde 50 minuten.”', '“Bij station 4 lag het gereedschap voor de spoedorder op de vloer.”', '“Drie pallets gingen zonder pakbon weg.”'],
          why: 'De andere twee zeggen wat voor mensen het zijn, en dat kun je niet nakijken. Ook “doorzetter” is een oordeel, al klinkt het aardig.',
        },
      ],
      practice: [
        {
          q: 'Je wilt iemand iets teruggeven over zijn werk, niet over wat voor mens hij is. Koppel elke zin over de persoon aan de zin over wat er gebeurde.',
          kind: 'match',
          pairs: [
            ['“Je bent traag.”', '“De order stond twee uur langer open.”'],
            ['“Je bent slordig.”', '“Bij drie dozen zat de bon er niet bij.”'],
            ['“Jij bent een topper.”', '“Je belde de klant voordat hij zelf belde.”'],
            ['“Je denkt niet vooruit.”', '“Om tien uur was het materiaal op.”'],
          ],
          why: 'De zin over het werk noemt iets dat is gebeurd. Ook het compliment wordt zo iets dat hij kan herhalen.',
        },
        {
          q: 'Ahmed laat je zijn planning zien en zegt: “En, ben ik er goed in?” Wat zeg je?',
          options: ['“Ja joh, jij hebt echt gevoel voor plannen, dat zie ik meteen aan hoe je dit aanpakt.”', '“Nog niet helemaal, dit werk krijg je pas langzaam in de vingers.”', '“Je doet het in ieder geval beter dan de vorige werkvoorbereider, dat scheelt.”', '“Kijk even naar het werk: vier van de vijf klussen pasten. Hoe koos je die?”'],
          answer: '“Kijk even naar het werk: vier van de vijf klussen pasten. Hoe koos je die?”',
          why: 'Met een oordeel over zijn aanleg, goed of slecht, weet hij niet wat hij moet doen. Een vergelijking met zijn voorganger zegt dat ook niet.',
        },
        {
          q: 'Een teamleider zegt over een collega: “Die is gewoon niet precies.” Hij vraagt of jij dat ook vindt. Wat zeg je?',
          options: ['“Wat ging er mis, en hoe vaak? Dan kunnen we naar dat werk kijken.”', '“Een beetje wel, al wil ik over zijn werk niet te hard zijn.”', '“Nee hoor, volgens mij is dat een prima vent die hard werkt.”', '“Ik houd me er liever buiten, want dat is echt iets tussen jullie tweeën.”'],
          answer: '“Wat ging er mis, en hoe vaak? Dan kunnen we naar dat werk kijken.”',
          why: 'Meepraten of tegenspreken houdt het gesprek bij de man. De vraag brengt de teamleider terug bij het werk, waar iets te veranderen is.',
        },
      ],
      situation: {
        scene: 'Je loopt als junior consultant door een werkplaats. Teamleider Sara heeft gezien dat de bakken van haar ploeg weer vol verkeerde onderdelen liggen. Ze vraagt: “Zeg jij ze even dat ze niet zo slordig moeten doen?”',
        ask: 'Wat zeg je tegen Sara, en wat zou de ploeg kunnen horen?',
        model: '“Zullen we het niet slordig noemen? Daar gaan ze tegenin. Vanochtend lagen er in drie van de acht bakken verkeerde onderdelen. Wil jij ze dat zelf vertellen en vragen hoe het komt? Dan sta ik erbij.” Zo gaat het over de bakken en blijft het van haar.',
        rubric: [
          'Noemt wat er te zien was, zonder het woord slordig over te nemen',
          'Laat Sara het zelf tegen haar ploeg zeggen',
          'Eindigt met een vraag over hoe het komt',
        ],
        pushback: {
          lines: [
            'Ze zijn toch ook slordig? Dat ziet iedereen.',
            'Die vragen kosten tijd. Gewoon zeggen dat het beter moet, is sneller.',
          ],
          model: 'Het kan goed zijn dat je je eraan ergert. Alleen weten ze met dat woord niet wat ze morgen anders moeten doen. Noem de drie bakken en vraag hoe het komt. Dat kost vijf minuten, en je hoort misschien dat de labels op de stelling niet kloppen.',
          rubric: [
            'Erkent haar ergernis zonder het oordeel over te nemen',
            'Legt uit wat de ploeg met een feit wel kan',
            'Blijft bij de bakken en niet bij de mensen',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit waarom feedback over het werk vaker helpt dan feedback over de persoon.',
      terms: [
        { term: 'Feedback', def: 'Zeggen wat je van iemands werk of resultaat ziet.' },
        { term: 'Concreet compliment', def: 'Lof die noemt wat er goed ging, zodat iemand het kan herhalen.' },
      ],
    },
    {
      id: 'perf.conversation.teamnumbers',
      gist: 'Geef een team zijn eigen cijfers terug: hun eigen verleden, eerst hun kijk, en één ding om te proberen.',
      title: 'Een team zijn eigen cijfers teruggeven',
      pre: [
        {
          q: 'Je laat een ploeg de grafiek van hun eigen weken zien. Waar begin je het gesprek mee?',
          options: ['Met je eigen uitleg van wat er in de grafiek te zien is', 'Met de stand van de beste ploeg van het bedrijf ernaast', 'Met de vraag wat zij zelf in de grafiek zien veranderen', 'Met het doel per week dat de directie heeft vastgesteld'],
          answer: 'Met de vraag wat zij zelf in de grafiek zien veranderen',
          why: 'Zij kennen de weken achter de punten. Begin je met jouw uitleg, dan gaan ze daarop reageren en hoor je hun kennis niet.',
        },
      ],
      parts: [
        {
          id: 'chart',
          title: 'Eén grafiek, tien minuten',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. Je laat een ploeg zien hoe hun eigen werk loopt; niemand van hen werkt voor jou.\n\nNeem tien minuten en één grafiek, bijvoorbeeld: klussen gestart op de geplande dag, per week. Meer cijfers komen later.',
            'Vraag de teamleider vooraf of het uitkomt, wie erbij is en of hij zelf meedoet: het is zijn ploeg, en wat ze willen proberen, moet hij goedvinden. Print de grafiek groot of zet hem op het scherm, en zeg in één zin wat erop staat.\n\nIn onderzoek bij zorgverleners hielp cijfers teruggeven meestal een beetje tot matig. Verwacht geen wonder.',
          ],
          why: [
            'Een ploeg die vijf grafieken krijgt, kiest er zelf één uit of haakt af. Met één grafiek en een korte tijd weet iedereen waar het over gaat.',
            'Wie een groot effect belooft en een klein effect ziet, stopt ermee. Weet je vooraf dat het bescheiden is, dan houd je het vol en blijf je eerlijk.',
          ],
          simpler: [
            'Denk aan een stappenteller. Eén getal per dag kun je volgen. Kreeg je er twintig grafieken bij, dan keek je na een week niet meer.',
            'Denk aan een dieet. Wie een wonder verwacht, geeft het op. Wie weet dat het langzaam gaat, kijkt over een maand nog eens op de weegschaal.',
          ],
          ask: ['r0'],
        },
        {
          id: 'past',
          title: 'Hun eigen verleden ernaast',
          teach: [
            'Vergelijk de ploeg eerst met zichzelf: deze weken naast de weken ervoor. Dat is onze keuze, geen bewezen regel. Hun eigen verleden kennen ze, en niemand hoeft te winnen van een andere ploeg.',
            'Kijk voor het gesprek of er iets veranderd is of dat het een gewone week is (de les “Signaal en ruis in het overleg”). Eén slechte week vraagt geen oorzaak. Gaat het echt beter, zeg dat dan net zo duidelijk als wanneer het slechter gaat. Heb je geen grafiek met grenzen, of staan er minder dan ongeveer tien weken of maanden in, dan is het te vroeg om iets te zeggen: spreek af wie de grafiek regelt en wanneer je kijkt.',
          ],
          why: [
            'Een andere ploeg heeft ander werk, dus daar valt altijd iets tegen in te brengen. Over hun eigen weken kunnen ze zelf vertellen wat er anders was.',
            'Vraag je een oorzaak voor gewoon toeval, dan verzint iemand er een. Praat je alleen bij tegenslag met ze, dan betekent de grafiek voor hen slecht nieuws.',
          ],
          simpler: [
            'Denk aan hardlopen. Je tijd naast die van vorige maand zegt iets over jou. Je tijd naast die van een prof zegt vooral dat hij prof is.',
            'Denk aan de energierekening. Je legt dit jaar naast vorig jaar. Een koude week verklaart weinig, een heel jaar lager wel.',
          ],
          pictures: [
            {
              id: 'perf.conversation.teamnumbers.weeks',
              alt: 'Lijngrafiek van twaalf weken: de eerste zes rond 71 procent, de laatste zes rond 80 procent gestart op de geplande dag.',
            },
          ],
          ask: ['r1'],
          model: { id: 'perf.conversation.teamnumbers.past', after: 1 },
        },
        {
          id: 'see',
          title: '“Wat zien jullie?”',
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. De ploeg van Mark, twaalf weken, klussen gestart op de geplande dag. De eerste zes weken rond 71%, de laatste zes rond 80%. Je hebt nagekeken dat dit een echte verandering is.\n\nJij: “Dit zijn jullie eigen weken. Wat zien jullie?” Dan wacht je.\n\nSara: “Sinds we de bus de avond ervoor laden, gaan we op tijd weg.” Mark: “En het magazijn zet de spullen nu klaar.”\n\nJij zegt daarna pas wat jij ziet: “Ik zie ook dat het sinds week 7 hoger ligt. Dat avondladen wil ik onthouden.”',
          },
          ask: ['r2', 'c0', 'c4'],
        },
        {
          id: 'doubt',
          title: 'Als ze het cijfer niet geloven',
          teach: [
            '“Dat cijfer klopt niet.” Ga er niet tegenin. Vraag welke week of welke klus volgens hen fout is, en zoek die samen op. Vaak is er iets anders geteld dan zij denken, soms is de telling echt fout.',
            'Klopt de telling niet, dan zeg je dat hardop, herstel je het en kom je terug. Klopt ze wel, dan laat je zien hoe er geteld is. In beide gevallen praat je daarna pas verder over het werk.',
          ],
          why: [
            'Wie niet in het cijfer gelooft, gaat er niets mee doen. Een discussie over wie gelijk heeft, win je niet; samen nakijken wel.',
            'Geef je een fout toe, dan zien ze dat de grafiek van hen is en niet van jou. De volgende keer melden ze een fout eerder.',
          ],
          simpler: [
            'Denk aan een kassabon die volgens jou niet klopt. Je ruziet niet over het totaal, je loopt samen de regels na tot je het verschil ziet.',
            'Denk aan een weegschaal die vreemd doet. Eerst leg je er iets op dat je kent. Daarna pas praat je over je gewicht.',
          ],
          ask: ['r3', 'c2'],
        },
        {
          id: 'try',
          title: 'Eén ding om te proberen',
          teach: [
            'Sluit af met één ding om te proberen, door henzelf gekozen en in hun eigen woorden. Vraag: “Wat willen jullie de komende weken proberen?” Schrijf het op zoals ze het zeggen, met een naam en een dag waarop jullie weer kijken.',
            'Komen ze met niets, dwing dan niets af. Zeg wanneer je terugkomt. Verzin je zelf de actie, dan is het jouw plan en wachten ze af.',
          ],
          why: [
            'Een actie die zij bedachten, past bij hun werk en voelen ze als van henzelf. Een lijst van vijf acties blijft meestal liggen.',
            'Vul je zelf in wat ze moeten doen, dan zijn zij de uitvoerders van jouw idee. Valt het tegen, dan was het jouw fout.',
          ],
          simpler: [
            'Denk aan een voornemen met vrienden. Eén plan dat jullie zelf noemen, zoals samen op vrijdag koken, houd je langer vol dan een lijstje van iemand anders.',
            'Denk aan een tuin. Wil iemand één bed zelf proberen, dan verzorgt hij het. Geef je hem een heel schema, dan blijft het bij kijken.',
          ],
          ask: ['r4', 'c1', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Leuk zo’n grafiek, maar wat moeten wij ermee?”',
      recall: [
        {
          q: 'Je wilt een ploeg hun cijfers laten zien. Wat neem je mee?',
          options: ['Vijf grafieken, zodat ze zelf kunnen kiezen wat belangrijk is', 'Eén grafiek van hun eigen weken, en tien minuten de tijd', 'Een ranglijst van de ploegen, met hen erop omcirkeld', 'Een rapport met je eigen verklaring per week uitgeschreven'],
          answer: 'Eén grafiek van hun eigen weken, en tien minuten de tijd',
          why: 'Bij vijf grafieken haakt een ploeg af. Een ranglijst roept verdediging op, en een uitgeschreven verklaring laat voor hen niets te zeggen over.',
        },
        {
          q: 'De ploeg van Kees had deze week minder klussen op tijd. Het past binnen wat zij gewoonlijk halen. Wat zeg je?',
          options: ['“Een mindere week. Wie kan uitleggen wat er deze keer is misgegaan?”', '“De ploeg van Mark haalde meer. Wat doen zij dat jullie niet doen?”', '“Dit is een gewone week voor jullie. We zoeken er geen oorzaak bij.”', '“Jullie zakken weg, dus ik wil vandaag een actie horen.”'],
          answer: '“Dit is een gewone week voor jullie. We zoeken er geen oorzaak bij.”',
          why: 'Vraag je toch om een uitleg, dan verzint iemand er een. Een vergelijking met Mark of een eis om actie maakt de grafiek iets om tegen te vechten.',
        },
        {
          q: 'Je legt een ploeg de grafiek van hun eigen weken voor. Niemand zegt iets. Wat zeg je?',
          options: ['“Ik leg het even uit: vanaf week 7 gaat het duidelijk beter.”', '“Kom op, iemand moet toch iets van deze weken vinden?”', '“Geen vragen? Dan hang ik de grafiek nu gewoon op.”', '“Neem even de tijd. Wat zien jullie in deze weken gebeuren?”'],
          answer: '“Neem even de tijd. Wat zien jullie in deze weken gebeuren?”',
          why: 'Leg je het uit, dan knikken ze. Aandringen voelt als een overhoring en ophangen zegt dat het niet telt. Een open vraag en even wachten geeft hun de eerste zin.',
        },
        {
          q: 'Je bekijkt met een ploeg een grafiek van het percentage klussen op tijd per week. Monteur Ahmed zegt: “Die 70% in week 4 klopt niet, toen waren we met een man minder.” Wat zeg je?',
          options: ['“Zullen we de klussen van week 4 samen nalopen, om te zien wat er geteld is?”', '“Het systeem telt dit automatisch, dus aan het cijfer zelf kan het eigenlijk niet liggen.”', '“Een man minder is geen excuus, de klussen stonden gewoon gepland.”', '“Oké, dan halen we week 4 uit de grafiek en zijn we klaar.”'],
          answer: '“Zullen we de klussen van week 4 samen nalopen, om te zien wat er geteld is?”',
          why: 'Een man minder maakt het cijfer niet fout, maar dat hoort hij pas als jullie kijken. Verdedig je het systeem of schrap je de week, dan gelooft niemand de grafiek nog.',
        },
        {
          q: 'Je bekijkt met een ploeg de grafiek van hun eigen weken. Aan het eind zegt de ploeg: “Zeg jij maar wat we moeten doen.” Wat zeg je?',
          options: ['“Prima. Laad vanaf morgen de bus de avond ervoor en meld je om zeven uur.”', '“Jullie kennen het werk. Welk ding zou de ochtend het meest schelen?”', '“Dan maak ik een actielijst en die bespreken we volgende week samen.”', '“Als jullie niets weten, laten we de grafiek voorlopig maar zitten.”'],
          answer: '“Jullie kennen het werk. Welk ding zou de ochtend het meest schelen?”',
          why: 'Noem jij de actie, dan is het jouw plan. Een lijst van jou wacht op jou, en opgeven zegt dat hun kennis er niet toe deed.',
        },
      ],
      practice: [
        {
          q: 'Je bekijkt met een ploeg hun grafiek van vrachten die op tijd vertrokken. Sara zegt: “Mooi, die laatste weken. Dat komt door het avondladen.” Wat zeg je?',
          options: ['“Dat klinkt logisch. Wat doen jullie bij het avondladen precies anders?”', '“Dat weet je niet zeker, die weken kunnen net zo goed toeval zijn geweest.”', '“Klasse, jullie zijn er, dit hoeven we niet meer te bespreken.”', '“Volgens mij komt het door het magazijn, dat heb ik zelf gezien.”'],
          answer: '“Dat klinkt logisch. Wat doen jullie bij het avondladen precies anders?”',
          why: 'Wuif je haar weg of zet je jouw oorzaak ertegenover, dan houdt ze haar kennis voor zich. Sluit je af, dan weet niemand wat ze moeten vasthouden.',
        },
        {
          q: 'De grafiek van een ploeg is beter geworden. Je vroeg Sara wat ze nu anders doen. Ze antwoordt: “We zetten de spullen per klus klaar, met de bon erop.” Wat zeg je nu?',
          options: ['“Mooi. Dan schrijf ik op dat jullie dat vanaf nu moeten doen.”', '“Goed om te horen. Ik zal het tegen de andere ploegen doorvertellen.”', '“Wat willen jullie ervan vasthouden, en wanneer kijken we weer?”', '“Prima. Dan is dit punt klaar en kan ik de grafiek weghalen.”'],
          answer: '“Wat willen jullie ervan vasthouden, en wanneer kijken we weer?”',
          why: 'Maak je er een opdracht van, dan is het niet meer van hen. Vertel je het rond zonder te vragen, dan voelen ze zich gebruikt als voorbeeld.',
        },
        {
          q: 'Kees zegt: “Die grafiek is er om ons op de vingers te tikken.” Wat zeg je?',
          options: ['“Nee joh, daar hoef je niet bang voor te zijn, echt niet.”', '“Als jullie goed presteren, heb je van zo’n grafiek echt niets te vrezen.”', '“De directie wil hem zien, dus we moeten er toch mee werken.”', '“Dat snap ik. Wat moet er met de grafiek gebeuren om jullie te helpen?”'],
          answer: '“Dat snap ik. Wat moet er met de grafiek gebeuren om jullie te helpen?”',
          why: 'Geruststellen gelooft hij niet, en de andere twee bevestigen zijn angst. De vraag geeft hem iets te zeggen over hoe de grafiek gebruikt wordt.',
        },
        {
          q: 'Je hebt tien minuten om met een ploeg de grafiek van hun eigen weken te bekijken. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['De grafiek neerleggen en zeggen wat erop staat', 'Vragen wat zij erin zien', 'Hen laten uitpraten en dan zeggen wat jij ziet', 'Vragen wat ze na dit gesprek willen proberen'],
          why: 'Zonder te weten wat erop staat kunnen ze niet kijken. Hun kijk komt voor die van jou, en het proberen komt uit dat gesprek voort.',
        },
        {
          q: 'Je bekijkt met een ploeg de grafiek van hun eigen weken. Welke zinnen laten hen zelf praten, zonder dat jij het antwoord al invult? Kies alles wat klopt.',
          kind: 'all',
          options: ['“Zien jullie ook dat het na de zomer beter gaat?”', '“Wat zien jullie over al deze weken heen?”', '“Het komt door het nieuwe rooster van de ploeg, toch?”', '“Wat valt jullie op als je deze weken naast het voorjaar legt?”', '“Zal ik eerst uitleggen wat de grafiek betekent?”'],
          answers: ['“Wat zien jullie over al deze weken heen?”', '“Wat valt jullie op als je deze weken naast het voorjaar legt?”'],
          why: 'Met “zien jullie ook” of “toch” hoeven ze alleen te knikken. Ga je eerst uitleggen, dan wachten ze jouw verhaal af.',
        },
      ],
      situation: {
        scene: 'Nu ben je niet de consultant: je bent aanvoerder van je hockeyteam. Jij telt de tegendoelpunten uit strafcorners. In de laatste zes wedstrijden waren het er 3, in de zes ervoor 7. Een grafiek met grenzen heb je niet. Na de training heb je tien minuten.',
        ask: 'Wat zeg je tegen het team?',
        model: '“Ik tel onze tegengoals uit strafcorners: 3 in de laatste zes wedstrijden, 7 in de zes ervoor. Dat zijn er weinig, dus het kan toeval zijn. Is jullie bij de corner iets opgevallen?” Ik wacht en laat de verdedigers eerst. Dan zeg ik: “Ik blijf tellen, en na de volgende zes wedstrijden kijken we weer.”',
        rubric: [
          'Vergelijkt met het eigen verleden',
          'Zegt dat het nog te vroeg is om van een verbetering te spreken',
          'Spreekt af wie telt en wanneer jullie weer kijken',
        ],
        pushback: {
          lines: [
            'Ga je nu ook statistieken bijhouden? Het is maar hockey.',
            'Zes wedstrijden zegt niks, we hadden makkelijke tegenstanders.',
          ],
          model: 'Daar heb je een punt: zes is weinig en de tegenstanders kunnen meespelen. Daarom noem ik het nog geen verbetering. Het kost niemand iets dat ik blijf tellen, en over zes wedstrijden weten we meer. Wat voelen jullie zelf bij de corner?',
          rubric: [
            'Houdt het klein en eerlijk',
            'Geeft toe dat het toeval kan zijn',
            'Vraagt terug naar wat het team zelf merkt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een ploeg in tien minuten zijn eigen cijfers teruggeeft.',
      terms: [
        { term: 'Eigen verleden', def: 'De eerdere weken van dezelfde ploeg, als vergelijking in plaats van een andere ploeg.' },
        { term: 'Ding om te proberen', def: 'Eén kleine verandering die het team zelf noemt, met een moment om te kijken.' },
      ],
    },
    {
      id: 'perf.conversation.nohelp',
      gist: 'Verandert er niets, zoek dan eerst waarom, en durf voor te stellen te stoppen of het werk te veranderen.',
      title: 'Als feedback niet helpt',
      pre: [
        {
          q: 'Een ploeg ziet al maanden elke week zijn levertijd, en er verandert niets. Wat doe je eerst?',
          options: ['De cijfers vaker laten zien, zodat het beter doordringt', 'Uitzoeken of ze er iets aan kunnen doen, en of ze weten wat', 'De grafiek groter maken en bij de ploeg ophangen', 'Een beloning uitloven voor de ploeg die het snelst verbetert'],
          answer: 'Uitzoeken of ze er iets aan kunnen doen, en of ze weten wat',
          why: 'Meer van hetzelfde verandert niets als de oorzaak niet bij het zien ligt. Eerst vraag je wat er tussen het cijfer en het werk in zit.',
        },
      ],
      parts: [
        {
          id: 'reasons',
          title: 'Vier redenen',
          teach: [
            'In deze les ben je junior Lean-consultant bij een klant. Een ploeg krijgt al maanden zijn cijfers en er verandert niets.\n\nVraag dan niet om meer inzet. Zoek eerst welke van vier redenen speelt. Dit is ervaring uit de praktijk, geen bewezen indeling.',
            'Ze hebben geen invloed op het cijfer, want de oorzaak ligt ergens anders. Het komt te laat, als niemand meer weet wat er toen gebeurde. Ze weten niet wat ze anders moeten doen. Of het voelt als een ranglijst, en dan beschermen ze zich.',
          ],
          why: [
            'Elke reden vraagt iets anders. Kies je zomaar een middel, zoals een extra overleg, dan kost het tijd en blijft de oorzaak staan.',
            'Een ploeg die niets verandert, is niet vanzelf onwillig. Wie dat denkt, gaat duwen en hoort de echte reden niet meer.',
          ],
          simpler: [
            'Denk aan een plant die slap hangt. Meer kijken helpt niet. Je voelt of hij te droog staat, te donker of in een te kleine pot, en doet dan iets anders.',
            'Denk aan een lamp die niet brandt. Harder op de knop drukken helpt niet. Eerst kijk je of het de lamp, de zekering of de stroom is.',
          ],
          ask: ['r0'],
          model: { id: 'perf.conversation.nohelp.reasons', after: 1 },
        },
        {
          id: 'influence',
          title: 'Kunnen ze er iets aan doen?',
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Een verpakkingsafdeling ziet al vijf maanden elke maandag het aantal orders dat te laat de deur uit ging. Er verandert niets. Jij loopt een week mee: de meeste late orders komen pas na drie uur van de productie binnen. De ploeg zelf pakt ze binnen een uur in.',
            ask: 'Welke reden speelt hier, en wat stel je voor?',
            reveal: 'De ploeg kan er niet bij: de orders komen te laat bij hen aan. Vaker tonen helpt niet. Je stelt de plantmanager voor het cijfer te bespreken met productie erbij, of de ploeg een cijfer te geven dat zij wel raken, zoals de tijd van binnenkomst tot vertrek. De plantmanager beslist.',
          },
          ask: ['r1', 'c0'],
        },
        {
          id: 'unit',
          title: 'Per persoon of per team?',
          teach: [
            'In onderzoek bij zorgprofessionals leek feedback over iemands eigen werk beter te werken dan over een team. In een werkplaats is dat lastiger: een cijfer per naam is een gegeven over een persoon, en daar gelden wettelijke regels voor.',
            'Begin daarom per ploeg of per dienst. Wil de klant per persoon meten, vraag dan eerst wie dat regelt, meestal HR, voordat je iets telt. Iemand kan ook zijn eigen cijfer zelf bijhouden en voor zich houden.',
          ],
          why: [
            'Een teamcijfer zegt een lid weinig over zijn eigen aandeel. Een naam erbij zegt veel, maar wordt snel een personeelszaak.',
            'Meet je ongevraagd per naam, dan vertrouwt niemand je meer, ook als je het goed bedoelt. Dan krijg je cijfers die kloppend gemaakt zijn.',
          ],
          simpler: [
            'Denk aan de gezamenlijke keuken. Zegt een briefje dat de afwas blijft staan, dan kijkt iedereen om zich heen. Een lijst met namen aan de muur maakt het meteen persoonlijk.',
            'Denk aan een sportteam. De stand zegt een speler weinig over zijn eigen spel. Zijn eigen telling bijhouden kan hij zelf, zonder dat die op het bord hangt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'compare',
          title: 'Vergelijken met anderen',
          teach: [
            'Vergelijken kan helpen. In het onderzoek in de zorg leek het beter te werken als er een vergelijking was met de besten of een norm, en als er concreet advies bij zat.',
            'Een ranglijst is iets anders. Die vraagt aandacht voor wie bovenaan staat, en dan gaat het waarschijnlijk minder over het werk. Vraag liever: “Wat doet die ploeg anders?” en ga het samen bekijken. Controleer eerst of het werk vergelijkbaar is.',
          ],
          why: [
            'Een goed voorbeeld laat zien dat het kan en hoe. Een plek onderaan laat alleen zien dat je verliest, zonder een stap om te zetten.',
            'Ploegen met ander werk verliezen of winnen door het werk, niet door hun aanpak. Vergelijk je toch, dan gaat het gesprek over eerlijkheid.',
          ],
          simpler: [
            'Denk aan leren zwemmen. Kijken hoe een goede zwemmer zijn armen beweegt, helpt. Horen dat je laatste bent van de groep, helpt weinig.',
            'Denk aan twee bakkers, een met een grote en een met een kleine oven. Wie meer broden bakt, zegt dan weinig over wie beter bakt.',
          ],
          ask: ['r3', 'c1'],
        },
        {
          id: 'stop',
          title: 'Stoppen, het werk veranderen',
          teach: [
            'Feedback is een middel. Past het niet, dan stel je iets anders voor: een ander cijfer, een kleinere groep, minder vaak, of helemaal stoppen. Blijft het niveau te laag en lukt het niet in het gewone werk, dan hoort het in een verbeterproject.',
            'Stoppen is een goed antwoord als de ploeg er niet bij kan of het al weet. Zeg dat tegen wie over het bord gaat: “Dit cijfer bespreken helpt niet. Mijn voorstel: van het bord halen en de overdracht veranderen.” Hij beslist. Spreek af wie het doet en wanneer jullie kijken. Beloof er niet meer van dan je weet.',
          ],
          why: [
            'Blijf je iets bespreken dat niemand kan veranderen, dan leert de ploeg dat het overleg een ritueel is. Dat slaat over op de andere cijfers.',
            'Wie stopt zonder te zeggen waarom, lijkt op te geven. Met een reden en een nieuwe stap ziet de ploeg dat je hun tijd serieus neemt.',
          ],
          simpler: [
            'Denk aan een kind dat elke dag hoort dat zijn jas op de grond ligt. Werkt dat niet, dan hang je een haak op kindhoogte.',
            'Denk aan een deur die steeds openwaait. Je kunt elke keer zeggen dat hij dicht moet, of je zet er een dranger op.',
          ],
          ask: ['r4', 'c2', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Ze zien het elke week en doen er niks mee.”',
      recall: [
        {
          q: 'Een teamleider zegt: “Ze zien het cijfer elke week, ze willen gewoon niet.” Wat zeg je?',
          options: ['“Dan moet er druk op, anders verandert er de komende maand ook niets.”', '“Dan kunnen we de grafiek beter vaker laten zien, ’s ochtends.”', '“Daar heb je gelijk in, motivatie is bij die ploeg het punt.”', '“Misschien. Kunnen ze er iets aan doen, en weten ze dan wat?”'],
          answer: '“Misschien. Kunnen ze er iets aan doen, en weten ze dan wat?”',
          why: 'Meepraten of druk zetten maakt de ploeg het probleem voordat iemand gekeken heeft. Vaker tonen is meer van wat niet werkte.',
        },
        {
          q: 'Een ploeg krijgt op de twintigste van de maand de cijfers over de maand ervoor. Niemand herinnert zich de weken. Wat stel je voor?',
          options: ['De cijfers eerder bespreken, kort na het werk waar ze over gaan', 'De cijfers in een dikker rapport zetten met meer toelichting', 'De ploeg vragen om beter te onthouden wat er toen speelde', 'De cijfers groter afdrukken en bij de koffie ophangen'],
          answer: 'De cijfers eerder bespreken, kort na het werk waar ze over gaan',
          why: 'Als niemand nog weet wat er gebeurde, kan niemand er iets van leren. Toelichting of een groter vel maakt de weken niet verser.',
        },
        {
          q: 'De klant vraagt jou om vanaf maandag per monteur bij te houden hoeveel klussen hij afmaakt. Wat zeg je?',
          options: ['“Prima, ik zet de namen van de monteurs in een lijst en houd die voor mezelf.”', '“Goed, dan hang ik de lijst zonder namen maar met nummers op.”', '“Eerst wil ik weten wie dat regelt, meestal HR. Tot dan tel ik per ploeg.”', '“Dat doe ik niet, want meten per persoon is sowieso verboden.”'],
          answer: '“Eerst wil ik weten wie dat regelt, meestal HR. Tot dan tel ik per ploeg.”',
          why: 'Een eigen lijst of nummers in plaats van namen zijn nog steeds gegevens over personen. Zeggen dat het verboden is, weet je niet, en de klant haakt af.',
        },
        {
          q: 'De directie wil een ranglijst van de drie ploegen op het bord. Het werk van de drie ploegen verschilt sterk. Wat stel je voor?',
          options: ['Een ranglijst met medailles, zodat de ploegen elkaar willen inhalen', 'Per ploeg hun eigen verloop, en samen kijken wat een ander anders doet', 'De ranglijst naar de teamleiders sturen, zonder dat de ploegen hem zien', 'De ranglijst maken met een correctie die jij zelf in de cijfers rekent'],
          answer: 'Per ploeg hun eigen verloop, en samen kijken wat een ander anders doet',
          why: 'Bij ongelijk werk zegt een plek op de lijst weinig. Een stille lijst lekt uit, en een eigen correctie maakt van jou de scheidsrechter.',
        },
        {
          q: 'Na vijf maanden blijkt: de ploeg kan met haar eigen werk niets veranderen aan het cijfer op haar bord. Wat is de beste stap?',
          options: ['Het cijfer op het bord houden, want weghalen lijkt op opgeven bij de ploeg', 'Voorstellen dat de ploeg wekelijks toch een actie verzint', 'Voorstellen met het cijfer te stoppen, met de reden, en het werk te veranderen', 'Het cijfer een andere kleur geven, zodat het minder pijn doet'],
          answer: 'Voorstellen met het cijfer te stoppen, met de reden, en het werk te veranderen',
          why: 'Verzonnen acties kosten tijd en leren dat toneel loont. Wat de ploeg niet raakt, hoort bij wie het wel kan veranderen.',
        },
      ],
      practice: [
        {
          q: 'Je laat een ploeg de grafiek van te late orders zien. Kees zegt: “Weer die grafiek. Wij kunnen er toch niks aan doen.” Wat zeg je?',
          options: ['“Als jullie willen, kun je er vast wel iets aan veranderen.”', '“Dat hoor ik vaker, maar we bespreken hem toch gewoon door.”', '“Oké, dan hoef je niet meer bij dit overleg over de cijfers te zitten.”', '“Wat maakt dat jullie er niet bij kunnen? Wijs me een late order aan.”'],
          answer: '“Wat maakt dat jullie er niet bij kunnen? Wijs me een late order aan.”',
          why: 'Zeg je dat het met willen te maken heeft, dan haakt hij af. Doorpraten of wegsturen leert hem dat zijn punt er niet toe doet.',
        },
        {
          q: 'Een teamleider zegt: “Hang maar een ranglijst met namen op, dan komt er beweging.” Wat zeg je?',
          options: ['“Met namen erbij moet HR eerst meekijken. Wat wil je dat er verandert?”', '“Dat zou kunnen werken, ik maak er deze week eentje voor je.”', '“Liever niet, mensen worden daar volgens mij verdrietig van.”', '“Dan wel een ranglijst zonder laatste plek, dat is wat vriendelijker voor ze.”'],
          answer: '“Met namen erbij moet HR eerst meekijken. Wat wil je dat er verandert?”',
          why: 'Meewerken of verzachten houdt de namen op de lijst. “Mensen worden daar volgens mij verdrietig van” wuift hij weg. HR noemen en naar het doel vragen houdt het gesprek open.',
        },
        {
          q: 'Een ploeg ziet elke week haar cijfers, maar werkt niet anders. Welke redenen kunnen dat verklaren? Kies alles wat klopt.',
          kind: 'all',
          options: ['De oorzaak ligt buiten het bereik van de ploeg', 'Er staat nog geen beloning tegenover', 'De cijfers komen weken na het werk', 'Niemand weet wat hij anders zou moeten doen', 'De grafiek van de ploeg hangt te klein aan de muur'],
          answers: ['De oorzaak ligt buiten het bereik van de ploeg', 'De cijfers komen weken na het werk', 'Niemand weet wat hij anders zou moeten doen'],
          why: 'Een beloning of een groter vel verandert niet wat iemand kan, weet of nog herinnert. De andere drie wel.',
        },
        {
          q: 'Een ploeg ziet haar cijfer, maar er verandert niets. Koppel elke reden aan wat je dan doet.',
          kind: 'match',
          pairs: [
            ['Ze kunnen er niets aan veranderen', 'Bespreken met wie er wel over gaat'],
            ['Het cijfer komt te laat', 'Korter na het werk bespreken'],
            ['Ze weten niet wat ze moeten doen', 'Samen op de werkplek een aanpak zoeken'],
            ['Het voelt als een ranglijst', 'Vergelijken met hun eigen verleden'],
          ],
          why: 'Elke reden heeft zijn eigen stap. Een stap bij de verkeerde reden kost tijd zonder dat er iets schuift.',
        },
      ],
      situation: {
        scene: 'Je begeleidt als junior consultant een verpakkingsafdeling. Plantmanager Ingrid zegt: “Vijf maanden hetzelfde cijfer op dat bord. Laat jij ze dat voortaan elke dag zien?” Je weet dat de orders te laat uit de productie komen.',
        ask: 'Wat zeg je tegen Ingrid?',
        model: '“Ik stel voor het niet vaker te tonen. De meeste late orders komen na drie uur bij de ploeg aan, daar kunnen ze niets aan doen. Mijn voorstel is om het met productie erbij te bespreken en van dit bord te halen. Wil je dat zo doen? Dan houd ik bij wanneer de orders binnenkomen en laat ik je dat over vier weken zien.”',
        rubric: [
          'Noemt waarom vaker tonen niet helpt',
          'Stelt een andere stap voor die bij de reden past',
          'Spreekt een moment af om te kijken',
        ],
        pushback: {
          lines: [
            'Dus je wilt het cijfer verstoppen?',
            'Productie zegt dat het aan de planning ligt. Dan zijn we rond.',
          ],
          model: 'Verstoppen niet: mijn voorstel is dat het cijfer blijft, maar in het overleg met productie komt, waar iemand er iets aan kan doen. En zegt productie dat het de planning is, dan stel ik voor met hen en de planner één late order na te lopen. Zo zien we waar het blijft liggen in plaats van te raden.',
          rubric: [
            'Zegt waar het cijfer dan wel besproken wordt',
            'Stelt voor één geval samen na te lopen',
            'Geeft niemand de schuld',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit wanneer stoppen met feedback het beste antwoord is.',
      terms: [
        { term: 'Invloed', def: 'Wat een ploeg zelf kan veranderen aan een cijfer.' },
        { term: 'Ranglijst', def: 'Een lijst die ploegen of mensen op volgorde zet van best naar slechtst.' },
      ],
    },
    {
      id: 'perf.conversation.coach',
      gist: 'De eerste reactie van de leidinggevende op rood bepaalt of mensen blijven melden; observeer als coach eerst, geef dan onder vier ogen feedback.',
      title: 'De leidinggevende coachen in het overleg',
      pre: [
        {
          q: 'Twee afdelingen van een ziekenhuis hebben even zware patiënten en even ervaren verpleegkundigen. Afdeling A werkt beter samen, maar meldt veel meer fouten met medicijnen dan afdeling B. Wat is de waarschijnlijkste verklaring, als je onderzoeker Amy Edmondson volgt?',
          options: ['Op A is het vertrouwen groter, dus let men minder op fouten', 'Op A is de leiding strenger, dus telt ze meer fouten mee', 'Op A is het drukker, dus gaat er ook meer mis', 'Op A is het veiliger om te praten, dus hoor je meer'],
          answer: 'Op A is het veiliger om te praten, dus hoor je meer',
          why: 'Waarschijnlijk maakt B evenveel fouten, maar blijven ze daar onder tafel. In Edmondsons onderzoek meldden juist de betere teams er meer. Een strenge leiding werkt vaak andersom: dan melden mensen minder. Wees dus niet meteen blij met een afdeling die niets meldt.',
        },
      ],
      parts: [
        {
          id: 'look',
          title: 'Eerst kijken',
          teach: [
            'In deze les ben je junior Lean-consultant en coach je een plantmanager, die niet jouw baas is. Zijn eerste reactie op rood bepaalt of mensen rood blijven laten zien.\n\nPsychologische veiligheid is de gedeelde overtuiging dat het team veilig is om interpersoonlijk risico te nemen (Edmondson, 1999). Meer staat in Mensen leiden (Psychologische veiligheid opbouwen).',
            'Coach niet meteen. Kijk eerst een heel overleg, met een observatieformulier erbij: wie praat het meest, wat zegt hij als eerste bij rood, en komt iemand met een probleem dat nog niet op het bord staat?',
          ],
          why: [
            'Durven melden is wat het overleg nodig heeft: zonder meldingen stuurt de manager op een mooier beeld dan het is.',
            'Wie meteen advies geeft, raadt. Met wat je zag kun je laten zien wat zijn woorden deden.',
          ],
          simpler: [
            'Denk aan een gezin waar een gebroken vaas een preek oplevert. Na een paar keer hoor je niets meer over vazen, ook al vallen ze wel.',
            'Denk aan een trainer die eerst een hele wedstrijd kijkt voordat hij iets zegt over het verdedigen. Dan weet hij wat hij bedoelt.',
          ],
          ask: ['r1'],
          model: { id: 'perf.conversation.coach.look', after: 1 },
        },
        {
          id: 'count',
          title: 'Tellen: vragen en uitspraken',
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Je zit bij het weekoverleg van de plantmanager van een kunststoffabriek met zijn afdelingshoofden. In 30 minuten turf je 42 uitspraken en 6 vragen van hem. Bij beide rode cijfers zijn zijn eerste woorden: “Wie zat er in die dienst?” Geen hoofd brengt iets in dat nog niet op het bord staat. Na afloop vraagt hij: “Goed overleg, toch?”',
            ask: 'Wat vraag je hem eerst, en welke cijfers leg je dan naast elkaar?',
            reveal: 'Vraag hoe hij het zelf zag. Daarna, onder vier ogen: “Ik telde 42 uitspraken en 6 vragen. Bij beide rode cijfers was je eerste vraag wie er in de dienst zat. Daarna bracht niemand iets nieuws in.” Vraag wat hij van het overleg wil.',
          },
          ask: ['r0', 'c0'],
        },
        {
          id: 'private',
          title: 'Onder vier ogen, en snel',
          teach: [
            'Geef feedback onder vier ogen en kort erna, over specifiek gedrag en het effect ervan. Dus: wat hij deed, wat er daarna gebeurde. Vraag wat hij wilde bereiken.',
            'De opbouw daarvoor ken je uit Mensen leiden (Feedback die aankomt). Iemand die hoger staat tegenspreken staat in Onderhandelen en voet bij stuk houden (Het oneens zijn met iemand die hoger staat).\n\nGaat het goed, zeg dat ook: “Bij lijn 4 vroeg je eerst wat er gebeurd was. Toen kwam Peter met een tweede probleem.”',
          ],
          why: [
            'Onder vier ogen hoeft hij zijn gezicht niet te redden voor zijn mensen. Kort erna weet hij het moment nog.',
            'Een compliment over een gezien moment leert hem wat hij moet herhalen. Alleen kritiek maakt van jou de man die klaagt.',
          ],
          simpler: [
            'Denk aan een collega die na een vergadering zegt: je onderbrak Sam, daarna zei hij niets meer. Dat kun je horen, zeker zonder publiek.',
            'Denk aan een koorleider die na het zingen zegt welke inzet goed was. De zanger weet dan wat hij morgen weer moet doen.',
          ],
          ask: ['r2', 'c1', 'c4'],
        },
        {
          id: 'try',
          title: 'Eén ding om te proberen',
          teach: [
            'Spreek één gedrag af, niet vijf. Vaak is dat de eerste vraag bij rood: “Wat weten we tot nu toe?” haalt meer op dan “Wie had er dienst?”. Is er geen signaal, dan is de notitie “binnen de gewone schommeling, deze week geen actie” genoeg. Een ernstig geval of een overschreden afgesproken grens bespreek je wel. Spreek een klein teken af dat jij mag geven en kijk na twee weken samen terug.',
            'Wat misgaat: je wordt de lijfwacht of de criticus van de leidinggevende, je geeft feedback waar zijn team bij staat, of je coacht alleen de junioren.\n\nSommigen zeggen dat veiligheid lagere normen betekent. Edmondson is het daar niet mee eens: zij combineert veel veiligheid met hoge normen.\n\nZet het overleg in zijn vaste rondes: zie Landen (Leiderstandaardwerk en de gembawalk).',
          ],
          why: [
            'Eén gedrag kan hij in het overleg onthouden. Bij vijf tegelijk valt hij terug in zijn oude reactie zodra het spannend wordt.',
            'Neem je het woord van hem over of val je hem af, dan leert zijn team dat jij de baas van het overleg bent.',
          ],
          simpler: [
            'Denk aan tennisles. Wie tegelijk op grip, voeten en blik moet letten, slaat mis. Eén aanwijzing per week blijft hangen.',
            'Denk aan een vriend die je helpt stoppen met nagelbijten. Jullie spreken een tikje op tafel af, geen preek waar anderen bij zijn.',
          ],
          ask: ['r3', 'c2', 'c3'],
        },
      ],
      said: 'Wat je hoort in projecten: “Mijn deur staat altijd open. Er komt nooit iemand met problemen, dus het gaat kennelijk goed.”',
      recall: [
        {
          q: 'Je coacht een plantmanager en turft 30 minuten mee in zijn overleg: 42 uitspraken en 6 vragen van hem. Welk deel van alles wat hij zei waren vragen, in %?',
          number: 12.5,
          tolerance: 0.5,
          unit: '%',
          hint: 'Lees in de laatste zin waarvan je een deel zoekt. Welke dingen die je turfde horen daarbij?',
          why: '42 + 6 = 48 bijdragen; 6 / 48 = 0,125, dus 12,5% waren vragen.',
        },
        {
          q: 'Je bezoekt vier teams en wilt weten waar het “psychologisch veilig” is: waar mensen durven zeggen wat er misgaat. In welk overleg zie je dat het duidelijkst?',
          options: ['Het overleg waar mensen het snel met elkaar eens zijn', 'Het overleg waar een fout wordt vergeven en men doorgaat', 'Het overleg waar iemand een eigen fout op tafel legt', 'Het overleg waar de sfeer goed is en men veel lacht'],
          answer: 'Het overleg waar iemand een eigen fout op tafel legt',
          why: 'Een eigen fout noemen kost moed, en doe je alleen als het je niet wordt nagedragen. Een goede sfeer of snel eens zijn kan juist betekenen dat niemand iets lastigs durft te zeggen. Een fout vergeven is mooi, maar wie meteen doorgaat, leert er niets van. Veilig is iets anders dan makkelijk.',
        },
        {
          q: 'Een plantmanager liet teamleider Jan tot drie keer toe zijn zin niet afmaken. Daarna zei niemand meer iets, terwijl hij juist wil dat mensen problemen melden. Een uur later spreek je hem onder vier ogen. Hoe begin je?',
          options: ['“Je viel Jan drie keer in de rede. Daarna werd het stil.”', '“Je overleg voelde vandaag niet veilig voor de mensen.”', '“Een paar teamleiders vinden dat je slecht luistert.”', '“Laat je mensen de volgende keer eerst uitpraten.”'],
          answer: '“Je viel Jan drie keer in de rede. Daarna werd het stil.”',
          why: 'Dit is wat je zag en wat er daarna gebeurde, en daar valt niet over te twisten. Vraag dan wat hij met het overleg wilde bereiken. Een tip geven kan daarna: komt die eerst, dan weet hij niet waarom. Bij een oordeel, of wat anderen vinden, gaat hij zich verdedigen.',
        },
        {
          q: 'Je helpt een plantmanager om bij een rood cijfer anders te beginnen, zodat mensen problemen blijven melden. Welke eerste vraag helpt daarbij?',
          options: ['“Wie stond er op die dienst?”', '“Waarom heeft niemand dit probleem gezien?”', '“Wie lost dit rode cijfer voor vrijdag op?”', '“Wat weten we tot nu toe?”'],
          answer: '“Wat weten we tot nu toe?”',
          why: 'Een vraag naar feiten nodigt uit tot informatie. “Wie?” en “waarom heeft niemand?” leren mensen het volgende rood te verbergen.',
        },
      ],
      practice: [
        {
          q: 'Je coacht een plantmanager. In zijn overleg telde je veel uitspraken en weinig vragen van hem. Na afloop vraagt hij: “Goed overleg, toch?” Wat zeg je eerst?',
          options: ['“Ja hoor, prima overleg, er kwam veel langs in een half uur.”', '“Hoe zag jij het zelf? Daarna vertel ik graag wat mij opviel.”', '“Eerlijk gezegd niet, je was bijna de enige die aan het woord was.”', '“Dat laat ik in het midden, daar zijn jouw mensen beter in.”'],
          answer: '“Hoe zag jij het zelf? Daarna vertel ik graag wat mij opviel.”',
          why: 'Met een ja denkt hij dat het zo moet blijven. Een kaal nee zet hem in de verdediging, en ontwijken maakt jou nutteloos als coach.',
        },
        {
          q: 'Na zijn overleg zegt de plantmanager die jij coacht: “Ik zag een strak overleg.” Jij zag dat na zijn vraag wie er dienst had niemand meer iets inbracht. Wat zeg je?',
          options: ['“Na je vraag wie er in de dienst zat, kwam er niets nieuws. Wat wilde je bereiken?”', '“Strak was het, al zou het wat mij betreft wat gezelliger mogen.”', '“Ik denk dat je mensen een beetje bang voor je zijn, dat zag ik het hele overleg aan hun gezichten.”', '“Laat maar, als het voor jou goed ging, is het ook goed.”'],
          answer: '“Na je vraag wie er in de dienst zat, kwam er niets nieuws. Wat wilde je bereiken?”',
          why: '“Gezelliger” zegt niet wat hij moet doen en “bang” is een oordeel dat hij zal bestrijden. Terugtrekken laat alles zoals het was.',
        },
        {
          q: 'Je coacht een plantmanager op hoe hij zijn overleg leidt. Hij zegt: “Geef me maar vijf dingen om te verbeteren, ik kan wel wat hebben.” Wat zeg je?',
          options: ['“Mooi, dan mail ik je vanavond mijn lijstje van vijf punten.”', '“Laten we er drie doen, dan blijft het voor jou goed te overzien en mis je niets.”', '“Eén is genoeg: een andere eerste vraag bij een rood cijfer. Zullen we die twee weken proberen?”', '“Vraag het je afdelingshoofden, zij weten beter wat er nodig is.”'],
          answer: '“Eén is genoeg: een andere eerste vraag bij een rood cijfer. Zullen we die twee weken proberen?”',
          why: 'Een lijst van vijf of drie punten verdwijnt in de drukte. Hem naar zijn mensen sturen zet hen in een lastige positie.',
        },
        {
          q: 'Je gaat een plantmanager coachen op hoe hij zijn overleg leidt. Zet de stappen in de goede volgorde.',
          kind: 'order',
          items: ['Een heel overleg meekijken en turven wat hij doet', 'Na afloop vragen hoe hij het zelf zag', 'Naast zijn beeld leggen wat hij deed en wat er daarna gebeurde', 'Uit dat gesprek één gedrag afspreken om te proberen', 'Na twee weken samen op dat gedrag terugkijken'],
          why: 'Zonder kijken heb je niets te zeggen. Zijn kijk komt voor die van jou, en terugkijken kan pas als er iets geprobeerd is.',
        },
        {
          q: 'Je keek mee in het overleg van een plantmanager. Koppel wat je hem zag doen aan de zin die je hem daarna teruggeeft.',
          kind: 'match',
          pairs: [
            ['Hij vraagt door bij een afdelingshoofd', '“Je vroeg door bij Peter, en toen kwam er meer.”'],
            ['Zijn eerste vraag is wie er dienst had', '“Na je vraag naar de dienst werd het stil.”'],
            ['Hij is zelf het meest aan het woord', '“Ik telde veel meer uitspraken dan vragen.”'],
            ['Hij zegt tegen een teamleider: “We moeten het over je functie hebben.”', '“Na die zin zei de teamleider niets meer.”'],
          ],
          why: 'Elke zin noemt iets wat hij deed en wat er daarna gebeurde. Daar kan hij mee aan de slag, ook bij het goede moment.',
        },
      ],
      situation: {
        scene: 'Je begeleidt als junior consultant het maandoverleg bij een metaalbedrijf. Als het uitvalcijfer van de perserij voor de derde maand rood is, zegt de plantmanager waar iedereen bij is tegen de teamleider: “Als dit nog een keer gebeurt, moeten we het over je functie hebben.” Na het overleg vraagt hij je: “Hoe deed ik het?”',
        ask: 'Wat antwoord je?',
        model: 'Eerlijk? Je maakte duidelijk dat het dringend is. Na die opmerking zei niemand meer iets, ook de teamleider niet, en hij weet misschien waarom de uitval omhoog is. Wat wilde je bereiken? Mijn voorstel: open volgende maand de rode regel met “Wat heb je tot nu toe gevonden?”, en praat deze week onder vier ogen met je teamleider over wat hij nodig heeft.',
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
        { term: 'Psychologische veiligheid', def: 'De gedeelde overtuiging dat het team veilig is voor interpersoonlijk risico, zoals een fout toegeven (Edmondson, 1999).' },
        { term: 'Observatieformulier', def: 'Een simpele turflijst van wat een leidinggevende in een overleg doet, zoals vragen tegenover uitspraken en eerste woorden bij een rood cijfer.' },
        { term: 'Interpersoonlijk risico', def: 'Iets doen in een team waardoor je dom, onkundig of negatief kunt overkomen, zoals een fout toegeven of met een rood cijfer komen.' },
      ],
    },
  ],
};
