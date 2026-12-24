// speak.talk (NL), onderwerp ask: Doorvragen. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.talk.open',
      gist: 'Begin je vraag met wat of hoe, stel er één tegelijk, en stop je eigen antwoord er niet in.',
      title: 'Vragen die openen',
      pre: [
        {
          q: 'Een planner zegt: “De hele ochtend ging op aan één levering.” Je wilt weten wat er gebeurde. Welke vraag levert het meeste verhaal op?',
          hint: 'Met welke vraag kan hij niet in één woord klaar zijn?',
          options: [
            '“Was de chauffeur soms te laat vertrokken?”',
            '“Hoe is die ochtend voor jou verlopen?”',
            '“Ging het om de levering voor de grote bouw?”',
            '“Heb je de klant al kunnen bellen?”',
          ],
          answer: '“Hoe is die ochtend voor jou verlopen?”',
          why: 'Op de andere drie kan hij met ja of nee antwoorden, en dan is het gesprek weer van jou. In deze les leer je dat horen aan je eigen vraag, voordat je hem stelt.',
        },
      ],
      parts: [
        {
          id: 'closed',
          title: 'Hoor je eigen vraag',
          teach: [
            'Bilal, planner bij een steigerverhuur, zegt: “De vrachtwagen was weer te laat terug.” Jij vraagt: “Was het druk onderweg?” “Ja.” Stilte.\n\nEen gesloten vraag begint vaak met een werkwoord (was, heb, ga, is) en is klaar met ja of nee. Een open vraag begint met wat of hoe: “Hoe liep die rit?” Nu vertelt hij, en je hoort dingen die je niet had bedacht.\n\nOpen vragen is de O uit MORE PIES. Alle letters staan in “Luisteren onder druk”, bij Projecten.',
          ],
          why: [
            'Bij een gesloten vraag doe jij het denkwerk: je kiest zelf het onderwerp en hij hoeft alleen te knikken. Bij een open vraag kiest hij wat belangrijk is.',
          ],
          simpler: [
            'Denk aan een deur. “Heb je goed gegeten?” is een deur op een kier: ja, en dicht. “Wat heb je gegeten?” is een open deur: er komt iets binnen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'make',
          title: 'Ombouwen met wat of hoe',
          teach: [
            'Je hebt de gesloten vraag al in je hoofd. Bouw hem om: haal het antwoord eruit en zet wat of hoe ervoor.\n\n“Kwam het door de file?” wordt: “Wat hield hem op?”\n\nVaak kan het zo: “Ben je er tevreden over?” wordt “Wat vind je ervan?”\n\nNiet elke vraag hoeft open. Wil je iets controleren of beslissen, dan is gesloten goed: “Zijn de koppelingen geteld?” of “Laden we om zeven of om acht?”',
          ],
          why: [
            '“Waarom” is ook open, maar klinkt in een heet gesprek als een verwijt. “Wat maakte dat…” vraagt hetzelfde en laat de ander met rust.',
          ],
          ask: ['r1', 'r2'],
        },
        {
          id: 'fake',
          title: 'De nepvraag',
          teach: [
            '“Is het niet handiger als jij de route een dag eerder maakt?” Dat klinkt als een vraag, maar je antwoord zit er al in. Zo’n vraag is een nepvraag.\n\nBilal hoort wat je wilt. Hij zegt “ja, misschien” en doet het niet.\n\nTwee eerlijke uitwegen. Weet jij iets, zeg het dan: “Ik denk dat een dag eerder plannen helpt.” Weet je het niet, vraag dan echt: “Wanneer maak je de route nu?” In “Vragen of zeggen” oefen je die keuze verder.',
          ],
          why: [
            'Een nepvraag stuurt. Je krijgt je eigen idee terug en denkt dat hij het ermee eens is.',
          ],
          ask: ['r3'],
        },
        {
          id: 'one',
          title: 'Eén vraag tegelijk',
          teach: [
            '“Hoe laat was hij weg, en wist de klant het, en heb je het doorgegeven aan de werkplaats?”\n\nBilal pakt de makkelijkste en laat de rest liggen. Vaak is dat de laatste.\n\nStel er één. Daarna ben jij stil. Komt er niets in twee tellen, wacht dan nog even. Een tweede vraag in de stilte haalt de eerste weg.',
          ],
          why: [
            'Met drie vragen tegelijk kiest de ander welke hij beantwoordt, en hij houdt ze niet alle drie vast. Met één vraag weet hij wat je wilt weten.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Bilal staat bij de balie. “Die bouwer belt steeds op het laatste moment.”\n\nJe eerste idee: “Kun je niet een uiterste tijd afspreken?” Dat is je antwoord met een vraagteken.\n\nWat je vraagt: “Hoe gaat zo’n belletje?”\n\nHij denkt even. “Hij belt om vier uur. En dan wil hij de steiger om zeven uur hebben, omdat zijn metselaars anders niks kunnen.”\n\nJe wacht. “En ik zeg altijd ja.”\n\nZijn steiger en zijn ja: dat had je met een gesloten vraag niet gehoord.',
          },
          ask: ['r4'],
        },
        {
          id: 'say',
          title: 'Hardop ombouwen',
          teach: [
            'Op je scherm staan drie gesloten vragen. Zeg elk opnieuw, als open vraag met wat of hoe. Wacht na elke vraag twee tellen, alsof de ander nadenkt.',
          ],
          why: [
            'Hardop klinkt het anders dan in je hoofd. Zo merk je waar je nog met een werkwoord begint.',
          ],
          voice: {
            kind: 'free',
            text: 'Was de levering weer te laat? Ben je tevreden over de nieuwe planning? Heeft de klant al geklaagd?',
            seconds: 30,
            measure: ['pauses', 'pace'],
            check: ['oneOpen', 'calmPace'],
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat je na een open vraag kunt horen: “Nou, eigenlijk zit het zo.”',
      recall: [
        {
          q: 'Een monteur zegt: “Ik heb de stelling maar half opgebouwd gekregen.” Welke vraag is open?',
          hint: 'Welke zin kun je niet met ja of nee afdoen?',
          options: [
            '“Kwam dat doordat er onderdelen ontbraken?”',
            '“Ging het vanmiddag beter dan vanochtend?”',
            '“Wat liep er bij het opbouwen anders dan gepland?”',
            '“Heb je het al doorgegeven aan de planning?”',
          ],
          answer: '“Wat liep er bij het opbouwen anders dan gepland?”',
          why: '“Wat liep er anders” kan hij niet met ja beantwoorden. “Door onderdelen” is jouw verklaring, en daar kan hij alleen ja of nee op zeggen. Zo hoor je misschien nooit dat het de regen was.',
        },
        {
          q: 'Een collega vertelt dat een inspectie streng was. Welke van deze vragen zijn gesloten? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Welke zinnen kun je met één woord beantwoorden?',
          options: [
            '“Vond je de inspecteur streng?”',
            '“Waar lette hij het meeste op?”',
            '“Heb je alles kunnen laten zien?”',
            '“Hoe reageerde de werkplaats?”',
            '“Ging het ook om de leuningen?”',
          ],
          answers: ['“Vond je de inspecteur streng?”', '“Heb je alles kunnen laten zien?”', '“Ging het ook om de leuningen?”'],
          why: 'Vond, heb en ging beginnen met een werkwoord: ja of nee is genoeg. “Waar lette hij op” en “Hoe reageerde de werkplaats” vragen om een verhaal.',
        },
        {
          q: 'Bilal en jij staan met de bon in de hand. De vrachtwagen vertrekt over tien minuten. Je moet weten of de klossen mee zijn. Wat zeg je?',
          hint: 'Wil je een verhaal of een antwoord?',
          options: [
            '“Liggen de klossen op de wagen, Bilal?”',
            '“Hoe loopt dat tegenwoordig met de klossen?”',
            '“Wat vind jij van de manier waarop we laden?”',
            '“Hoe zorgen we dat we ze niet vergeten?”',
          ],
          answer: '“Liggen de klossen op de wagen, Bilal?”',
          why: 'Je controleert iets en hebt tien minuten: dan is een gesloten vraag goed. “Hoe zorgen we dat we ze niet vergeten” is een mooie vraag voor na vertrek, als er tijd is om na te denken.',
        },
        {
          q: 'Je denkt dat de voorman de werkbrief te laat krijgt. Je wilt eerlijk zijn over wat je denkt, en weten hoe het zit. Wat zeg je?',
          hint: 'In welke zin staat jouw mening als mening, niet als vraag?',
          options: [
            '“Zou het niet fijner zijn als je de werkbrief eerder kreeg?”',
            '“Ben je het met me eens dat de werkbrief te laat komt?”',
            '“Komt die werkbrief niet altijd op het laatste moment bij jou?”',
            '“Ik denk dat de werkbrief laat komt. Wanneer krijg jij hem?”',
          ],
          answer: '“Ik denk dat de werkbrief laat komt. Wanneer krijg jij hem?”',
          why: 'Je zegt wat je denkt en vraagt daarna echt. De drie andere zinnen hebben jouw antwoord al in zich: de voorman hoort wat je wilt, en zegt het na.',
        },
        {
          q: 'Een collega zegt: “De nieuwe planner neemt de telefoon niet op.” Wat zeg je?',
          hint: 'Hoeveel vragen kan hij in zijn hoofd houden?',
          options: [
            '“Wanneer belde je hem, hoe vaak al, en heb je het gezegd?”',
            '“Wat gebeurt er als je hem belt?”',
            '“Belt hij je niet terug, of neemt hij nooit op?”',
            '“Hoe vaak is het, en denk je dat hij het expres doet?”',
          ],
          answer: '“Wat gebeurt er als je hem belt?”',
          why: 'Eén vraag, open, en over wat er gebeurt. Bij drie vragen tegelijk antwoordt hij op de makkelijkste, en “belt hij niet terug, of neemt hij nooit op” biedt alleen jouw twee mogelijkheden aan.',
        },
        {
          q: 'Zet “Heb je al gebeld met de bouwer?” om in een open vraag. Vul aan met één woord.',
          kind: 'gap',
          text: '___ heb je met de bouwer besproken?',
          accept: ['wat'],
          choices: ['Wat', 'Of', 'Heb', 'Dus'],
          hint: 'Welk woord laat hem kiezen wat hij vertelt?',
          why: 'Met “Wat” kan hij niet ja of nee zeggen. Met “Heb” of “Of” blijft het een gesloten vraag.',
        },
      ],
      practice: [
        {
          q: 'Aan de keukentafel. Je vraagt: “Was het leuk bij je ouders?” “Ja.” Je vraagt: “Hebben jullie gegeten?” “Ja.” Welke vraag krijgt je avond weer op gang?',
          hint: 'Met welke vraag moet er meer dan één woord komen?',
          options: [
            '“Vond je het wel gezellig, zo met z’n allen?”',
            '“Wat was het gekste dat je moeder zei?”',
            '“Ging je vader weer over de tuin beginnen?”',
            '“Was het eten dan toch nog een beetje lekker?”',
          ],
          answer: '“Wat was het gekste dat je moeder zei?”',
          lintOk: 'luchtig geval buiten het werk; de andere vragen zijn allemaal gesloten',
          why: 'Nu moet er een verhaal komen. Na drie keer “ja” kun je beter een wat-vraag proberen dan een vierde controle. Je moeder heeft vast iets gezegd over je kapsel.',
        },
      ],
      situation: {
        scene: 'De steigerverhuur, vier uur. Bilal zet zijn kopje neer. “Die retour van vandaag klopt niet. Er missen planken.”',
        ask: 'Welke ene vraag stel je?',
        model: '“Wat kwam er vandaag terug?” Daarna wacht ik twee tellen. Ik begin niet over de klant of over wie het had moeten tellen.',
        rubric: [
          'Je vraag begint met wat of hoe',
          'Je stelde er maar één',
          'Je verklaring zit niet in de vraag',
        ],
      },
      sayIt: 'Denk aan je laatste gesloten vraag op het werk. Zeg hem hardop opnieuw, met wat of hoe.',
      terms: [
        { term: 'open vraag', def: 'Een vraag die je niet met ja of nee kunt beantwoorden; hij begint vaak met wat of hoe.' },
        { term: 'nepvraag', def: 'Een vraag met je eigen antwoord erin. De ander hoort wat je wilt.' },
      ],
    },
    {
      id: 'speak.talk.hook',
      gist: 'Maak je volgende vraag van een woord dat de ander net zei, en kies het woord met het meeste erin.',
      title: 'Haak in op zijn woorden',
      pre: [
        {
          q: 'Vera, van een naaiatelier, zegt: “Die nieuwe stof is een ramp onder de naald.” Jij hebt een lijst met vijf vragen. Wat vraag je?',
          hint: 'Welk woord van haar vraagt om uitleg?',
          options: [
            '“Wat maakt die stof zo’n ramp?”',
            '“Hoeveel mensen werken hier in het atelier?”',
            '“Hoe ziet een gewone week er bij jullie uit?”',
            '“Zou een andere naald daarvoor iets helpen?”',
          ],
          answer: '“Wat maakt die stof zo’n ramp?”',
          why: 'Haar woord “ramp” wil uitgepakt worden. De andere vragen komen van jouw lijst of jouw idee. In deze les leer je zo een haak te kiezen.',
        },
      ],
      parts: [
        {
          id: 'list',
          title: 'Je lijst, of zijn zin',
          teach: [
            'Vera zegt: “De brandweerjasjes gaan goed. Alleen de ritsen…” Jij kijkt op je lijst en vraagt: “Hoeveel mensen werken hier?” Vera zegt een getal en stopt. De ritsen zijn weg.\n\nJe lijst met vragen is er voor als het stilvalt. Zolang de ander praat, komt de volgende vraag uit haar laatste zin: “Wat is er met de ritsen?”\n\nDat is dezelfde stap als de I uit MORE PIES: één laag dieper.',
          ],
          why: [
            'Een vraag van je lijst zegt: mijn volgorde gaat voor jouw verhaal. Na twee keer vertelt de ander alleen nog wat er gevraagd wordt. In “Een interviewronde houden” staat die lijst, met vijf open vragen.',
          ],
          ask: ['r0'],
        },
        {
          id: 'word',
          title: 'Neem haar woord over',
          teach: [
            'Vera: “Die reflectiestrepen zijn een gepriegel.” Jij vraagt: “Wat is het probleem met de kwaliteit?”\n\nNu gaat het over kwaliteit, en daar had zij het niet over. Misschien bedoelt ze dat het veel tijd kost, of dat haar ogen er moe van worden.\n\nVraag met haar woord: “Wat maakt ze gepriegel?” Dat woord, waarmee je verder vraagt, noemen we je haakwoord.',
          ],
          why: [
            'Elk ander woord is jouw uitleg. Met haar woord kan zij zelf zeggen wat erin zit.',
          ],
          ask: ['r1'],
        },
        {
          id: 'which',
          title: 'Welk woord heeft het meest',
          teach: [
            'In één zin zitten vaak meerdere haken. Kies het woord waar nog iets achter zit.\n\nLet op: een oordeel (ramp, gedoe), een herhaling (alweer, steeds), of iets dat niet af is (eigenlijk, eerlijk gezegd, als het maar…).\n\nGetallen en namen zijn meestal minder. Die kun je later nog vragen.',
          ],
          why: [
            '“Alweer” zegt dat er een verhaal vóór dit verhaal is. “Eigenlijk” zegt dat er iets anders volgt dan wat je denkt. Daar zit meer in dan in een aantal.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Vera zegt: “We hebben alweer twintig jassen terug van de ziekenhuisdienst, de naden eigenlijk.”\n\nHaken: twintig, alweer, ziekenhuisdienst, eigenlijk, naden.\n\nWat je kiest: “alweer”. Daar zit een geschiedenis.\n\nJe vraagt: “Alweer, zei je. Wat gebeurde de vorige keer?”\n\nZij legt de schaar neer. “Toen hebben we ze voor niks overgedaan. Niemand had gezegd dat ze in de droger gaan.”\n\nOver de twintig vraag je straks, als je dat nog nodig hebt.',
          },
          ask: ['r2'],
        },
        {
          id: 'round',
          title: 'Eén vraag na één zin',
          teach: [
            'Nu een ronde Doorvragen. Je hoort of leest één zin van een ander en stelt daarna één vervolgvraag.\n\nKies eerst je haakwoord. Stel dan een open vraag met dat woord erin. Eén vraag, dan stil.',
          ],
          why: [
            'In een ronde heb je geen lijst. Alleen wat er gezegd is, telt.',
          ],
          drill: { id: 'followUp', promptId: 'followUp:u02' },
          ask: ['r3'],
        },
        {
          id: 'reply',
          title: 'Twee haken in elke zin',
          teach: [
            'Vera praat met je. Tik op “Laat horen”, kijk weg en luister. In haar zinnen zitten twee haken. Kies er één en vraag erop door, met haar woord. Daarna komt nog een zin.',
          ],
          why: [
            'Je hoeft niet de beste haak te raden. Elke haak uit haar zin is beter dan een vraag uit je hoofd.',
          ],
          voice: {
            kind: 'reply',
            lines: [
              'Die broeken van de ambulancedienst komen terug, vrijdag al. En alleen de oudste naaister snapt het oude patroon nog.',
              'Ja, dat ook. Al zit ik eigenlijk meer met augustus. Dan is zij drie weken weg, en de chef denkt dat de nieuwe het wel doet.',
            ],
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['hisWord', 'oneOpen'],
            compare: 'none',
          },
          ask: ['r4', 'r5', 'c0'],
        },
      ],
      said: 'Wat je na een goede haak kunt horen: “Ja, dat bedoel ik dus.”',
      recall: [
        {
          q: 'Een kleermaker vertelt: “De nieuwe jassen zijn prima. Alleen de knopen, daar ben ik klaar mee.” Jij hebt op je lijst staan: “Wat gaat goed?” Wat vraag je?',
          hint: 'Waar zit haar stem, en waar die van je lijst?',
          options: [
            '“Wat gaat er goed aan de nieuwe jassen?”',
            '“Waar ben je klaar mee bij die knopen?”',
            '“Hoeveel jassen zijn er vorige week gemaakt?”',
            '“Hoe lang werk je al aan deze jassen?”',
          ],
          answer: '“Waar ben je klaar mee bij die knopen?”',
          why: 'Zij gaf de knopen zelf als haak. “Wat gaat goed” staat op je lijst en kan later nog; nu vertelt zij over iets anders.',
        },
        {
          q: 'Een naaister zegt: “De levering van de stof is steeds een drama.” Welke vraag houdt haar woord vast?',
          hint: 'Welke zin gebruikt niets van jezelf?',
          options: [
            '“Wat is het risico voor de planning?”',
            '“Hoe groot is de achterstand bij de leverancier?”',
            '“Is de kwaliteit van de stof dan niet goed?”',
            '“Wat maakt het voor jou zo’n drama?”',
          ],
          answer: '“Wat maakt het voor jou zo’n drama?”',
          why: '“Risico”, “achterstand” en “kwaliteit” zijn jouw woorden. Zij zei drama, en alleen zij weet wat erin zit: wachten, uitleggen aan de klant, of overwerken.',
        },
        {
          q: 'Vera zegt: “Gisteren gingen er weer zes broeken terug naar de klant, met eerlijk gezegd een andere maat.” Welke woorden zijn goede haken? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Zoek een herhaling, een iets dat niet af is, of een oordeel.',
          options: ['weer', 'gisteren', 'eerlijk gezegd', 'zes', 'terug'],
          answers: ['weer', 'eerlijk gezegd', 'terug'],
          why: '“Weer” wijst op een geschiedenis, “eerlijk gezegd” op iets dat volgt, en “terug” op wat er misging. “Gisteren” en “zes” kun je later vragen.',
        },
        {
          q: 'Je hoort één zin: “Ik heb de hele cursus gedaan en eigenlijk weet ik nog niet of ik het ga gebruiken.” Welke vraag pakt het woord met het meeste erin?',
          hint: 'Welk woord kondigt iets aan dat nog niet gezegd is?',
          options: [
            '“Hoe lang duurde die hele cursus precies?”',
            '“Wie heeft je voor die cursus aangemeld?”',
            '“Eigenlijk, zei je. Wat houdt je tegen?”',
            '“Ga je hem in je werk aan iemand uitleggen?”',
          ],
          answer: '“Eigenlijk, zei je. Wat houdt je tegen?”',
          why: '“Eigenlijk weet ik het niet” is het stuk dat openstaat. De duur en de aanmelding zijn feiten, en uitleggen aan iemand anders is jouw plan.',
        },
        {
          q: 'Zet in de goede volgorde hoe je doorvraagt op Vera.',
          kind: 'order',
          hint: 'Wat moet je eerst hebben gehoord, voordat je iets kunt kiezen?',
          items: [
            'Luister tot ze uitgepraat is',
            'Kies het woord waar iets achter zit',
            'Vraag met dat woord wat erachter zit',
            'Wees stil en laat haar antwoorden',
          ],
          why: 'Eerst luisteren, dan kiezen, dan vragen, dan stil. Kies je al terwijl ze praat, dan mis je het einde van haar zin, en daar zit vaak de beste haak.',
        },
        {
          q: 'Koppel elke zin aan de haak waar de meeste informatie achter zit.',
          kind: 'match',
          hint: 'Waar klinkt iets dat niet af is of dat terugkomt?',
          pairs: [
            ['“Het ging weer mis bij het inpakken.”', 'weer'],
            ['“Eerlijk gezegd vertrouw ik de maten niet.”', 'vertrouw ik niet'],
            ['“De klant was drie keer aan de lijn, als het maar niet om de prijs gaat.”', 'als het maar'],
          ],
          why: '“Weer” wijst op een eerdere keer, “vertrouw ik niet” op een zorg, en “als het maar” op iets waar ze bang voor is. De inpakafdeling en het aantal telefoontjes kunnen wachten.',
        },
      ],
      practice: [
        {
          q: 'Op een verjaardag zegt een oom: “Ik heb een caravan gekocht. Uit 1978.” Je hebt geen idee wat je met een caravan moet. Wat vraag je?',
          hint: 'Welk deel van zijn zin klinkt het meest trots?',
          options: [
            '“Is zo’n oude caravan niet heel duur in onderhoud?”',
            '“Uit 1978! Wat heeft hij dat een nieuwe niet heeft?”',
            '“Ga je dit jaar ook nog met de caravan naar Frankrijk?”',
            '“Ik ken iemand met een nieuwe caravan, ken je die merken?”',
          ],
          answer: '“Uit 1978! Wat heeft hij dat een nieuwe niet heeft?”',
          lintOk: 'luchtig geval; de sleutel herhaalt zijn jaartal met opzet, dat is de haak',
          why: 'Zijn jaartal is de haak, want daar is hij trots op. Binnen een minuut hoor je over een oranje gordijn en een kacheltje dat nog werkt. Vooral het kacheltje.',
        },
      ],
      situation: {
        scene: 'Het naaiatelier, voor de pauze. Vera houdt een mouw omhoog. “Weer een half uur kwijt aan deze naad. Als de brandweer maar niet voor maandag belt.”',
        ask: 'Welke haak kies je, en hoe vraag je?',
        model: '“Als de brandweer maar niet belt, zei je. Wat is er dan maandag?” Daarna wacht ik.',
        rubric: [
          'Je vraag gebruikt een woord van haar',
          'Je koos een haak waar iets achter zit',
          'Je stelde één vraag en was daarna stil',
        ],
      },
      sayIt: 'Zet een podcast aan, stop na een zin en zeg welk woord je zou pakken en welke vraag je ermee stelt.',
      terms: [
        { term: 'haakwoord', def: 'Een woord uit de zin van de ander waar je je volgende vraag aan vastmaakt.' },
        { term: 'eigen lijst', def: 'De vragen die je vooraf bedacht; goed voor als het stilvalt, niet voor als de ander praat.' },
      ],
    },
    {
      id: 'speak.talk.funnel',
      gist: 'Vraag eerst breed, dan precies, dan controleer je; bij gevaar of haast begin je meteen precies.',
      title: 'Van breed naar precies',
      pre: [
        {
          q: 'Stefan werkt in de keuken van een dierentuin. “Er klopt iets niet met het voer van vanochtend.” Er is geen haast, je weet verder niets. Wat vraag je eerst?',
          hint: 'Hoeveel weet je al van het verhaal?',
          options: [
            '“Klopte het gewicht in de bak van de flamingo’s?”',
            '“Wat viel je vanochtend op aan het voer?”',
            '“Was het de kok die de verkeerde zak pakte?”',
            '“Dus het ging fout bij het wegen, klopt dat?”',
          ],
          answer: '“Wat viel je vanochtend op aan het voer?”',
          why: 'Je weet nog niets. Begin breed, dan vertelt hij wat hij zag. De andere drie vragen over één ding waar je zelf op gokt. In deze les zie je de volgorde.',
        },
      ],
      parts: [
        {
          id: 'broad',
          title: 'Begin breed',
          teach: [
            'Stefan, verzorger in de dierentuinkeuken: “Het voer voor de vogels klopt niet.” Jij denkt: de weegschaal.\n\nVraag eerst breed: “Wat gebeurde er vanochtend?” Laat hem uitpraten.\n\nHij zegt: “De zakken stonden door elkaar, en de nieuwe had geen lijstje.” Het was niet de weegschaal.\n\nBreed vraag je om te horen wat hij belangrijk vindt, voordat je kiest waar je in gaat.',
          ],
          why: [
            'Begin je precies, dan krijg je antwoord op jouw gok, en de rest blijft liggen. Interviewers noemen dit breed-naar-smal een trechter.',
          ],
          ask: ['r0'],
        },
        {
          id: 'precise',
          title: 'Precies, en dan controleren',
          teach: [
            'Nu kies je één stuk: “Welk lijstje miste er?” Dat is precies.\n\n“Dat van de flamingo’s. En de nieuwe collega gaf ze wat van de pinguïns.”\n\nTot slot controleer je: zeg in één zin wat je hoorde en vraag of het klopt. “Dus de flamingo’s kregen vanochtend pinguïnvoer, omdat het lijstje er niet was. Klopt dat?”\n\nBreed, precies, controle: zo ziet de trechter eruit.',
          ],
          why: [
            'Na de brede vraag heb je veel, maar niet zeker. De precieze vraag maakt het scherp, en de controle vangt wat je verkeerd verstond voordat je iets gaat doen.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Stefan: “Die bezorger van de vis is een probleem.” Jij: “Wat gebeurt er met de vis?” Hij: “Hij komt te laat, en dan moet ik de zeehonden uitstellen.”',
            ask: 'Wat vraag je nu precies, en wat controleer je daarna?',
            reveal: 'Precies: “Hoe laat komt hij meestal?” of “Welke voedertijd schuift dan op?” Eén van de twee, niet allebei tegelijk.\n\nControle: “Dus hij komt na tienen, en dan schuift de voeding van de zeehonden. Klopt dat?”\n\nWat je niet deed: meteen een andere leverancier voorstellen.',
          },
          ask: ['r1'],
        },
        {
          id: 'aim',
          title: 'Weten, of laten nadenken',
          teach: [
            'Soms wil je iets weten: “Wie vult de kar?” Soms wil je dat hij zelf nadenkt: “Wat zou morgen voor jou anders moeten gaan?” Dat is een denkvraag.\n\nKies voordat je praat. Weet je het antwoord al en wil je dat hij het zegt, dan is het geen denkvraag maar een vraag met je antwoord erin.\n\nIn “Coachen, instrueren of delegeren” leer je GROW: doel, stand van zaken, opties, wat ga je doen.',
          ],
          why: [
            'Wie zelf nadenkt, houdt vaak meer van het plan. Wie iets moet raden, zoekt jouw antwoord en leert niets.',
          ],
          ask: ['r2', 'r3'],
        },
        {
          id: 'start',
          title: 'Soms begin je precies',
          teach: [
            'Een verzorger roept: “Het hek van het apenverblijf staat open!”\n\nGeen breed begin. Vraag precies en kort: “Welk hek? Zit er iemand binnen?” En meld het meteen aan de leidinggevende die er is. Gevaar gaat voor elke volgorde.\n\nOok bij weinig tijd begin je precies: de vrachtwagen rijdt over vijf minuten weg.',
          ],
          why: [
            'Een brede vraag kost tijd. Als iemand gewond kan raken, is die tijd er niet, en heb je eerst de plaats en de mensen nodig.',
          ],
          ask: ['r4'],
        },
        {
          id: 'round',
          title: 'Zelf een trechter',
          teach: [
            'Nu een ronde op de werkvloer. Stel de vragen in de volgorde: breed, één precieze, controle. Zeg ze hardop, met een korte stilte ertussen.',
          ],
          why: [
            'De volgorde moet in je mond zitten voordat je hem in een echt gesprek nodig hebt.',
          ],
          drill: { id: 'real', promptId: 'work:w05' },
          ask: ['r5'],
        },
        {
          id: 'coach',
          title: 'Laat hem nadenken',
          teach: [
            'Een nieuwe verzorger zegt: “Ik weet nooit of ik de portie goed heb.” Stel hem hardop drie vragen die hem laten nadenken, van breed naar precies. Wacht na elke vraag. Geef geen oplossing.',
          ],
          why: [
            'Je kent het antwoord misschien. Als hij het zelf vindt, weet hij het morgen ook nog.',
          ],
          voice: {
            kind: 'free',
            text: 'Een nieuwe verzorger zegt: “Ik weet nooit of ik de portie goed heb.” Vraag door, breed naar precies.',
            seconds: 30,
            measure: ['pauses', 'pace'],
            check: ['noFix', 'oneOpen'],
          },
          ask: ['c0'],
        },
      ],
      said: 'Wat je na een goede trechter kunt horen: “Ja, precies, dat is het.”',
      recall: [
        {
          q: 'Stefan zegt: “Sinds de verbouwing loopt de keuken niet lekker.” Er is geen haast. Wat is je eerste vraag?',
          hint: 'Wat weet je al, en wat nog niet?',
          options: [
            '“Is de koelcel nu te ver weg van het snijblok?”',
            '“Wat gaat er sinds de verbouwing anders?”',
            '“Dus het komt door de indeling, klopt dat?”',
            '“Hoeveel meter loop je nu met een volle kar?”',
          ],
          answer: '“Wat gaat er sinds de verbouwing anders?”',
          why: 'Breed eerst. Koelcel, indeling en meters zijn jouw gok, en de controlevraag komt pas als je iets gehoord hebt om te controleren.',
        },
        {
          q: 'Zet deze vier stappen van de trechter in de goede volgorde.',
          kind: 'order',
          hint: 'Waarmee eindig je, en waarom niet daarmee beginnen?',
          items: [
            '“Wat gebeurde er vanochtend?”',
            '“Welke bak stond er bij de flamingo’s?”',
            '“Dus de verkeerde bak stond op de kar. Klopt dat?”',
            '“Goed, dan weet ik wat ik ga uitzoeken.”',
          ],
          why: 'Breed, precies, controle, en pas daarna wat jij gaat doen. Controleer je vóór de precieze vraag, dan controleer je je gok.',
        },
        {
          q: 'Stefan wil beter worden in het plannen van de voerrondes. Welke vraag laat hem nadenken?',
          hint: 'Welke vraag kan alleen hij zelf beantwoorden?',
          options: [
            '“Hoe laat begint de eerste ronde bij jullie?”',
            '“Zou het niet handiger zijn om eerder te beginnen?”',
            '“Wat wil jij dat er na een goede ronde anders is?”',
            '“Wie heeft de verkeerde kar de vorige keer gevuld?”',
          ],
          answer: '“Wat wil jij dat er na een goede ronde anders is?”',
          why: 'Een begintijd of wie de kar vulde zijn feiten. “Zou het niet handiger zijn” heeft je antwoord al in zich. Alleen de vraag naar wat hij anders wil, laat hem zelf denken.',
        },
        {
          q: 'Je leidinggevende vraagt: “Hoeveel kilo vis ging er vandaag doorheen?” Je weet het niet, Stefan wel. Welke vraag aan Stefan past?',
          hint: 'Wil je dat hij leert, of wil je een getal?',
          options: [
            '“Hoeveel kilo vis is er vandaag gebruikt?”',
            '“Wat denk je dat er beter kan aan de vis?”',
            '“Hoe kijk jij tegen de voorraad aan?”',
            '“Wat maakt de vis vandaag zo lastig voor je?”',
          ],
          answer: '“Hoeveel kilo vis is er vandaag gebruikt?”',
          why: 'Je wilt een feit, en dat weet hij. Een denkvraag kost hier tijd en klinkt als een toets. Bij de vis die er beter kan, vraag je naar iets anders.',
        },
        {
          q: 'Een collega komt binnenrennen: “Er ligt ammoniak op de vloer bij de koelcel!” Wat doe je als eerste?',
          hint: 'Kan er iemand gewond raken?',
          options: [
            'Je vraagt breed wat er vanochtend bij de koelcel gebeurde',
            'Je vraagt precies waar, of er iemand bij staat, en waarschuwt de leiding',
            'Je vat samen wat je hoorde en vraagt of dat klopt',
            'Je vraagt wat hij zou willen dat er nu gebeurt',
          ],
          answer: 'Je vraagt precies waar, of er iemand bij staat, en waarschuwt de leiding',
          why: 'Iemand kan gewond raken: plaats, mensen en melden. Een brede vraag, een samenvatting of een denkvraag kost tijd die er niet is.',
        },
        {
          q: 'Koppel elke vraag aan zijn plek in de trechter.',
          kind: 'match',
          hint: 'Welke vraag laat alles open, welke maar één ding?',
          pairs: [
            ['“Hoe loopt het sinds de nieuwe lijsten?”', 'breed'],
            ['“Welk lijstje miste vanochtend?”', 'precies'],
            ['“Dus alleen de vogels, niet de vissen. Klopt dat?”', 'controle'],
          ],
          why: 'Breed laat hem kiezen, precies wijst één ding aan, en de controle herhaalt wat je hoorde en laat hem verbeteren.',
        },
      ],
      practice: [
        {
          q: 'De dierentuin heeft een pinguïn die ’s ochtends alleen haring uit de linkerbak eet. Stefan klaagt. Welke brede vraag stel je?',
          hint: 'Begint die vraag bij zijn verhaal of bij de bak?',
          options: [
            '“Heeft de rechterbak soms een andere soort haring?”',
            '“Wat gebeurt er als je hem ’s ochtends voert?”',
            '“Eet hij de rechterbak ook op als de linker leeg is?”',
            '“Dus hij wil alleen links, klopt dat precies zo?”',
          ],
          answer: '“Wat gebeurt er als je hem ’s ochtends voert?”',
          lintOk: 'luchtig geval; de sleutel is de enige brede vraag',
          why: 'Breed eerst. Misschien staat er ’s ochtends iemand naast de rechterbak die hij niet mag. Pinguïns hebben ook kantoorpolitiek.',
        },
      ],
      situation: {
        scene: 'De dierentuinkeuken, half negen. Stefan: “Het voer voor de reptielen is weer verkeerd.” Je hebt tien minuten en niemand loopt gevaar.',
        ask: 'Welke drie vragen stel je, en in welke volgorde?',
        model: '“Wat ging er vanochtend mis met het voer?” Dan: “Welke bak was het?” Dan: “Dus de schildpadden kregen het voer van de hagedissen. Klopt dat?”',
        rubric: [
          'Je begon breed, niet bij je eigen gok',
          'Je precieze vraag ging over één ding',
          'Je eindigde met een controle',
        ],
      },
      sayIt: 'Kies een klacht die je vandaag hoorde. Zeg hardop je brede vraag, je precieze vraag en je controle.',
      terms: [
        { term: 'trechter', def: 'De volgorde breed, precies, controle: eerst alles open, dan één ding, dan nagaan of je het goed hebt.' },
        { term: 'denkvraag', def: 'Een vraag die de ander zelf laat nadenken, zonder dat jij het antwoord er al in stopt.' },
      ],
    },
    {
      id: 'speak.talk.upward',
      gist: 'Zeg eerst kort waarom je vraagt, stel dan één vraag en wees stil; een half antwoord geef je terug.',
      title: 'Een lastige vraag naar boven',
      pre: [
        {
          q: 'De sponsor van jouw project heeft al drie weken niets gezegd over het budget. Het team vraagt het jou. Je hebt haar net alleen. Hoe begin je?',
          hint: 'Wat weet zij niet over waarom je dit vraagt?',
          options: [
            '“Is het budget nou geschrapt of niet?”',
            '“Ik vraag het omdat het team wil weten waar ze aan toe zijn: wat is er met het budget?”',
            '“Er zijn mensen die zich zorgen maken over geld.”',
            '“Zal ik het budget anders maar zelf even inschatten?”',
          ],
          answer: '“Ik vraag het omdat het team wil weten waar ze aan toe zijn: wat is er met het budget?”',
          why: 'Zij hoort waarom je vraagt, en dan de vraag zelf. In deze les leer je wat je daarna doet, ook als ze niet antwoordt.',
        },
      ],
      parts: [
        {
          id: 'reason',
          title: 'Eerst de reden',
          teach: [
            'Margriet is sponsor bij een woningcorporatie. Jij wilt weten of het geld voor fase twee er komt. Vraag je dat kaal, dan denkt ze: wie heeft hier gelekt?\n\nGeef je reden vooraf, in één zin en waar: “De aannemer moet vrijdag materiaal bestellen.” Daarna de vraag: “Komt het geld voor fase twee?”\n\nIn “Nederig adviseren: een relatie op niveau 2” staat nog meer over echt vragen.',
          ],
          why: [
            'Zonder reden vult zij de reden zelf in, vaak een slechtere dan de echte. Met een ware reden weet ze wat je met het antwoord doet.',
          ],
          ask: ['r0'],
        },
        {
          id: 'place',
          title: 'Alleen of in het overleg',
          teach: [
            'Kies de plek op het doel.\n\nHebben allen aan tafel het antwoord nodig, en kan zij het daar geven? Dan in het overleg.\n\nGaat het over iets wat ze zelf nog moet beslissen, of kan ze er voor anderen lastig van staan? Dan onder vier ogen.\n\nHeeft ze je net iets in vertrouwen verteld, dan breng je het niet zelf in de groep.',
          ],
          why: [
            'Voor een publiek moet iemand zijn gezicht houden. Dan krijg je het antwoord dat veilig is, niet dat klopt.',
          ],
          ask: ['r1'],
        },
        {
          id: 'quiet',
          title: 'Eén vraag, en dan niets',
          teach: [
            'Je hebt het gevraagd. Nu komt de moeilijkste tel.\n\nVul de stilte niet op met: “…of misschien is het nog te vroeg, dat snap ik ook.” Daarmee geef je haar de uitweg die ze niet hoefde.\n\nKijk haar aan en wacht. In “Stilte als instrument” oefen je die stilte met je stem.',
          ],
          why: [
            'Wie zelf de vraag kleiner maakt, hoort meestal het kleine antwoord. Zij denkt na, en haar denktijd is niet jouw ongemak.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Margriet loopt met je naar de parkeerplaats. Jij: “De bewoners horen vrijdag de planning. Wat zeg ik over de balkons?” Ze blijft staan bij haar auto en kijkt naar de grond. Drie tellen. Vier.',
            ask: 'Wat doe je nu, en wat doe je niet?',
            reveal: 'Je wacht. Je zegt niet “Laat maar” en je noemt geen eigen voorstel.\n\nNa zes tellen zegt ze: “De balkons zitten er nog niet in. Dat wil ik zelf vertellen.”\n\nJe geeft terug: “Dus niet in de planning van vrijdag, en u vertelt het zelf. Klopt dat?”\n\n“Ja. En dank je dat je het eerst vroeg.”',
          },
          ask: ['r2'],
        },
        {
          id: 'noanswer',
          title: 'Als ze niet antwoordt',
          teach: [
            'Ze zegt: “Daar loop ik niet op vooruit.” Vraag één keer kleiner: “Wanneer weet u het wel?” Daarna is het klaar voor nu.\n\nOf ze geeft een half antwoord: “Tot de zomer loopt het door.” Zeg wat je hebt en vraag de rest: “Tot de zomer, dus. Wie besluit wat erna komt?”\n\nNiet drie keer drukken in een zaal. Spreek een moment af.',
          ],
          why: [
            'Een half antwoord is geen nee. Geef je het niet terug, dan neem je straks het hele antwoord mee naar je team, met een gat erin.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'reply',
          title: 'Margriet antwoordt',
          teach: [
            'Jij vroeg net of het geld voor fase twee er is. Tik op “Laat horen” en kijk weg. Reageer op wat ze zegt: een half antwoord geef je terug en je vraagt de rest. Daarna zegt ze nog iets.',
          ],
          why: [
            'De eerste keer klinkt als een antwoord. De tweede is half. Je oefent om allebei te horen.',
          ],
          voice: {
            kind: 'reply',
            text: 'Je vroeg de sponsor net of het geld voor fase twee er is. Dit zegt ze.',
            lines: [
              'Goede vraag. We zitten in een drukke periode, dus daar wil ik nu niet op vooruitlopen.',
              'Kijk, tot de zomer loopt het gewoon door. Wat daarna komt, ligt bij het bestuur.',
            ],
            seconds: 45,
            measure: ['pauses', 'pace'],
            check: ['oneOpen', 'thenQuiet'],
            compare: 'none',
          },
          ask: ['r5', 'c0'],
        },
      ],
      said: 'Wat je na een goede vraag naar boven kunt horen: “Daar had ik zelf nog niet over nagedacht.”',
      recall: [
        {
          q: 'De directeur heeft een besluit genomen over de openingstijden en niet gezegd waarom. Jij moet het uitleggen aan bewoners. Welke zin past als eerste?',
          hint: 'Welke zin vertelt haar wat je met het antwoord doet?',
          options: [
            '“Waarom zijn die openingstijden eigenlijk zo veranderd?”',
            '“Ik moet het bewoners uitleggen. Wat is de reden?”',
            '“Veel mensen vinden de nieuwe tijden echt erg lastig.”',
            '“Kunnen we de openingstijden niet beter terugdraaien?”',
          ],
          answer: '“Ik moet het bewoners uitleggen. Wat is de reden?”',
          why: 'Eerst waarvoor je het nodig hebt, dan één vraag. “Waarom” zonder reden klinkt als kritiek, en wat mensen vinden of wat jij wilt terugdraaien is iets anders dan vragen.',
        },
        {
          q: 'Je weet dat de directeur gisteren in vertrouwen vertelde dat een team wordt samengevoegd. Vandaag is er teamoverleg met haar. Wat doe je met de vraag wanneer dat ingaat?',
          hint: 'Wie mag dit nog niet horen?',
          options: [
            'Je stelt de vraag in het overleg, want het team heeft recht op het antwoord',
            'Je vraagt het haar onder vier ogen, en neemt niets mee de groep in',
            'Je vraagt in het overleg naar “plannen voor teams”, zonder het te noemen',
            'Je zegt tegen een collega dat hij de vraag beter kan stellen',
          ],
          answer: 'Je vraagt het haar onder vier ogen, en neemt niets mee de groep in',
          why: 'Het is je in vertrouwen verteld, dus breng je het niet in de groep, ook niet verpakt of via iemand anders. Alleen met haar kun je vragen wanneer het team het mag horen.',
        },
        {
          q: 'Je vraagt: “Krijgen we de extra persoon in januari?” Ze kijkt uit het raam, vijf tellen stil. Wat doe je?',
          hint: 'Wiens denktijd is dit?',
          options: [
            'Je voegt toe dat februari eventueel ook nog zou kunnen',
            'Je zegt dat je het wel snapt als het nu niet kan zijn',
            'Je wacht en blijft haar aankijken tot ze iets zegt',
            'Je legt nog een keer uit waarom je die persoon nodig hebt',
          ],
          answer: 'Je wacht en blijft haar aankijken tot ze iets zegt',
          why: 'Ze denkt na. Februari en “ik snap het” geven haar een uitweg die je niet wilde geven. Nog eens uitleggen vult haar denktijd met jouw stem.',
        },
        {
          q: 'Je vraagt naar het budget. Antwoord: “Daar wil ik nu niet op vooruitlopen.” Wat is de beste volgende zin?',
          kind: 'best',
          hint: 'Wat kun je wél van haar krijgen?',
          options: [
            '“Wanneer weet u het wel, zodat ik het team iets kan zeggen?”',
            '“Ik begrijp het. Dan vraag ik het in het volgende overleg weer.”',
            '“Kom op, u weet toch wel of het doorgaat of niet?”',
            '“Geef dan maar aan of het vermoedelijk ja of nee wordt.”',
          ],
          answer: '“Wanneer weet u het wel, zodat ik het team iets kan zeggen?”',
          close: '“Ik begrijp het. Dan vraag ik het in het volgende overleg weer.”',
          why: 'Je vraagt kleiner: een moment in plaats van het antwoord. “Ik vraag het weer” is netjes, maar je weet dan nog niet wanneer, en je team ook niet. Drukken geeft een muur.',
        },
        {
          q: 'Antwoord: “Tot de zomer loopt het contract gewoon door.” Je vroeg of het na de zomer doorgaat. Welke zin neemt dit mee en vraagt de rest?',
          hint: 'Wat heeft ze wel gezegd, en wat niet?',
          options: [
            '“Fijn, dan kan ik het team vertellen dat het doorgaat.”',
            '“Tot de zomer dus. Wie besluit wat er daarna komt?”',
            '“Jammer, dan moeten we rekenen op stoppen in juli.”',
            '“Kunt u dan toch zeggen of u zelf voor doorgaan bent?”',
          ],
          answer: '“Tot de zomer dus. Wie besluit wat er daarna komt?”',
          why: 'Zij zei alleen tot de zomer. Doorgaan en stoppen heeft ze niet gezegd: dat vul jij in. Haar eigen mening is weer een andere vraag.',
        },
        {
          q: 'Zet een lastige vraag naar boven in de goede volgorde.',
          kind: 'order',
          hint: 'Wat moet zij weten, voordat de vraag komt?',
          items: [
            'Kies of je het alleen of in het overleg vraagt',
            'Zeg in één zin waarom je het vraagt',
            'Stel één vraag en wees dan stil',
            'Geef terug wat je kreeg en vraag de rest of een moment',
          ],
          why: 'Eerst de plek, want daar hangt het antwoord van af. Dan de reden, dan de vraag, en pas na de stilte wat je met haar antwoord doet.',
        },
      ],
      practice: [
        {
          q: 'De directeur heeft een koffiemachine besteld die alleen espresso maakt. Niemand weet waarom. Je staat naast haar in de rij. Wat vraag je?',
          hint: 'Wat wil je eigenlijk weten, en mag zij dat weten?',
          options: [
            '“Is deze machine nou echt de goedkoopste geworden?”',
            '“Ik moet hem uitleggen aan de ploeg. Hoe kwam u bij espresso?”',
            '“Weet u dat er mensen zijn die hier echt niet blij van worden?”',
            '“Zullen we hem dan maar terugsturen en filterkoffie kopen?”',
          ],
          answer: '“Ik moet hem uitleggen aan de ploeg. Hoe kwam u bij espresso?”',
          lintOk: 'luchtig geval; reden vooraf met een echte open vraag',
          why: 'Reden vooraf en dan één open vraag. Het blijkt dat ze op vakantie in Italië is geweest. Dat had je niet uit “de goedkoopste” gehaald.',
        },
      ],
      situation: {
        scene: 'Overleg met Margriet, de sponsor. De bewonersavond is donderdag, en niemand weet of de nieuwe liften doorgaan. Jullie zijn na het overleg samen.',
        ask: 'Wat zeg je, en wat doe je daarna?',
        model: '“Donderdag vragen de bewoners naar de liften, dus ik wil niets beloven wat niet klopt. Gaan ze door?” Dan wacht ik. Zegt ze: “Dat weet ik nog niet”, dan vraag ik wanneer wel.',
        rubric: [
          'Je reden staat in één zin voor je vraag',
          'Je stelt één vraag en bent daarna stil',
          'Je vraagt een moment als ze niet antwoordt',
        ],
      },
      sayIt: 'Welke vraag durf je je leidinggevende niet goed te stellen? Zeg hardop je reden en daarna de vraag.',
      terms: [
        { term: 'reden vooraf', def: 'In één zin zeggen waarom je het vraagt, voordat je de vraag stelt.' },
        { term: 'half antwoord', def: 'Een antwoord dat een deel van je vraag beantwoordt; je geeft het terug en vraagt de rest.' },
      ],
    },
  ],
};
