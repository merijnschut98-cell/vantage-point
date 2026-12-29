// speak.pressure (NL), onderwerp defend: Je standpunt verdedigen. Concept; de integrator sluit het aan op de app.
export default {
  lessons: [
    {
      id: 'speak.pressure.claim',
      gist: 'Een standpunt heeft een bewering, een reden en bewijs dat juist deze luisteraar zelf kan nagaan.',
      title: 'Bewering, reden, bewijs',
      pre: [
        {
          q: 'In de dagstart zeg je: “We moeten de storingsritten anders verdelen.” Arjan, de voorman, vraagt: “Waarom?” Jij zegt: “Omdat dat beter is.” Wat heeft hij nu van je gehoord?',
          hint: 'Streep in gedachten het woordje “omdat” door. Wat weet hij na je tweede zin dat hij nog niet wist?',
          options: [
            'Een mening met een reden, dus nu is hij aan zet',
            'Twee keer ongeveer hetzelfde: dat jij het wilt',
            'Een reden, maar nog geen voorstel om te volgen',
            'Bewijs, want jij ziet die ritten zelf',
          ],
          answer: 'Twee keer ongeveer hetzelfde: dat jij het wilt',
          why: '“Beter” zegt alleen nog eens dat je het goed vindt. Er staat wel “omdat” voor, maar Arjan weet nog niet wat er dan beter wordt. Een echte reden is bijvoorbeeld: “Dan staat er sneller iemand bij de klant.”',
        },
      ],
      parts: [
        {
          id: 'three',
          title: 'Drie verschillende dingen',
          model: { id: 'speak.pressure.claim.three', after: 0 },
          teach: [
            'Dagstart bij een bedrijf dat liften onderhoudt. Je zegt: “De bussen moeten ’s avonds al worden klaargezet.” Arjan haalt zijn schouders op: “Vind jij.”\n\nHij heeft gelijk. Je gaf alleen een bewering: wat jij vindt. Daar horen er twee bij.\n\nDe reden: waarom. “Dan hoeven de monteurs niet terug naar het magazijn.”\n\nHet bewijs: waaraan hij het kan zien. “Dinsdag reed er een twee keer terug voor een deurrol.”',
            'Een nee over je eigen tijd, zoals “Ik kan er geen klant bij hebben”, hoef je niet te bewijzen. Een mening over hoe anderen moeten werken wel.\n\nDe vorm om dit in dertig seconden te zeggen staat in “Dertig seconden met PREP”. Hier gaat het om wat erin zit: welke reden en welk bewijs kunnen je punt dragen.',
          ],
          why: [
            'De filosoof Stephen Toulmin beschreef in 1958 hoe een argument is opgebouwd: bewering, gronden, de stap daartussen en nog drie onderdelen. Wat je hier leert is een eenvoudige versie.',
            'Uit de praktijk: een mening over andermans werk zonder bewijs blijft hangen op wie het het hardst zegt.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'proof',
          title: 'Wat telt als bewijs?',
          teach: [
            'Bewijs is iets wat de ander zelf zou kunnen nagaan: een telling, een dag en wat er gebeurde, een ding dat je kunt aanwijzen.\n\n“Iedereen weet dat” kan niemand nagaan. “Ik heb het gevoel” ook niet. En hoe een ander bedrijf het doet, zegt nog niet wat hier gebeurt.\n\nHeb je weinig gezien? Zeg dan hoe weinig: “Ik keek twee ochtenden mee.” Dat is klein bewijs, maar het is echt.',
          ],
          why: [
            'Blaas je twee ochtenden op tot “het gaat hier altijd mis”, dan is één goede ochtend genoeg om je hele verhaal onderuit te halen.',
          ],
          ask: ['r2', 'c0'],
        },
        {
          id: 'listener',
          title: 'Bewijs voor wie?',
          teach: [
            'Dezelfde bewering, een andere luisteraar. Arjan wil dat zijn monteurs op tijd thuis zijn. Mirjam van de planning wil dat de afspraken met klanten kloppen. De directeur kijkt naar de kosten.\n\nKies het bewijs dat raakt aan waar deze persoon van wakker ligt. Verzin er niets bij: heb je voor hem niets geteld, dan weet je wat je nog te doen hebt.',
          ],
          why: [
            'Uit de praktijk: bewijs over iets waar de ander niet over gaat, levert een beleefd knikje op. Daarna gebeurt er niets.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Esther vindt dat storingsmeldingen vollediger moeten binnenkomen.\n\nTegen Mirjam van de planning zegt ze: “Vraag bij elke melding het liftnummer. Dan sturen we de goede monteur. (reden) Maandag stonden er twee bij het verkeerde gebouw. (bewijs)”\n\nTegen Arjan doet ze hetzelfde voorstel, met: “Maandag was een van je mensen daardoor pas om zeven uur thuis.”',
          },
          ask: ['r3'],
        },
        {
          id: 'say',
          title: 'Zeg het tegen Arjan',
          teach: [
            'Nu hardop, een halve minuut. De feiten blijven in beeld. Je praat tegen Arjan, de voorman.\n\nZeg eerst wat je vindt. Dan waarom. Dan één ding dat hij zelf kan nagaan. Stop daarna.\n\nLuister terug en vraag je bij elke zin af: is dit mijn bewering, mijn reden of mijn bewijs? Een zin die geen van de drie is, kan weg.',
          ],
          why: [
            'Op een opname hoor je snel of je een derde keer zegt dat je het echt een goed idee vindt.',
          ],
          voice: {
            kind: 'free',
            text: 'Twee weken geteld: bij 9 van de 60 ritten reed een monteur terug voor een onderdeel. Jij wilt de bussen de avond ervoor klaarzetten. Arjan wil zijn mensen op tijd thuis.',
            seconds: 30,
            measure: ['pauses', 'pace'],
            check: ['coreFirst', 'clearEnd', 'calmPace'],
            compare: 'previous',
          },
          ask: ['r4'],
        },
      ],
      said: 'Wat je na een dagstart kunt horen: “Kijk, als je het zo telt, wil ik er wel over praten.”',
      recall: [
        {
          q: 'Jij vindt dat monteurs een storing pas mogen afmelden na een proefrit. Je zegt daar drie dingen over. Wat is elke zin?',
          kind: 'match',
          hint: 'Vraag bij elke zin: is dit wat je wilt, waarom je het wilt, of iets wat gebeurd is?',
          pairs: [
            ['“Na elke reparatie hoort een proefrit, vóór het afmelden.”', 'Bewering: wat jij vindt'],
            ['“Dan merkt de monteur zelf dat het nog hapert, niet de klant.”', 'Reden: waarom je dat vindt'],
            ['“Vorige week belden drie klanten binnen een uur terug.”', 'Bewijs: iets wat echt gebeurd is'],
          ],
          why: 'De eerste zin is wat jij wilt. De tweede zegt waarom dat helpt. De derde is gebeurd en staat in de meldingen, dus die kan iedereen nakijken.',
        },
        {
          q: 'Mirjam van de planning zegt: “Vrijdag is onze slechtste dag voor storingen.” Welke zin is daar bewijs voor?',
          hint: 'Met welke zin zou je in de meldingen kunnen gaan kijken of het klopt?',
          options: [
            '“Want op vrijdag zit iedereen met zijn hoofd al in het weekend.”',
            '“Dus eigenlijk moeten we op vrijdag een monteur extra inplannen.”',
            '“In oktober: vrijdag 31 meldingen, de andere dagen hooguit 19.”',
            '“Vraag het maar aan de monteurs, die weten dat allemaal al lang.”',
          ],
          answer: '“In oktober: vrijdag 31 meldingen, de andere dagen hooguit 19.”',
          why: 'Die cijfers kun je nakijken, en ze gaan precies over de vraag of vrijdag de slechtste dag is. “Met zijn hoofd in het weekend” is een mogelijke reden. “Een monteur extra” is alweer een nieuwe bewering.',
        },
        {
          q: 'Je vindt dat zekeringen in elke bus een vaste plek moeten krijgen. Welke zinnen zijn bewijs dat Arjan zelf kan nagaan? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Stel dat hij zegt: “Laat zien.” Bij welke zinnen kun je dan iets tonen of aanwijzen?',
          options: [
            '“Maandag zocht een monteur ruim tien minuten naar een zekering.”',
            '“Iedereen weet toch dat het in die bussen een grote rommel is.”',
            '“In drie van de vijf bussen lagen ze los tussen het gereedschap.”',
            '“Ik heb echt het gevoel dat er veel tijd in dat zoeken gaat zitten.”',
            '“Bij een goed bedrijf heeft gereedschap in de bus gewoon een eigen plek.”',
          ],
          answers: [
            '“Maandag zocht een monteur ruim tien minuten naar een zekering.”',
            '“In drie van de vijf bussen lagen ze los tussen het gereedschap.”',
          ],
          why: 'De maandag en de vijf bussen kan Arjan navragen of bekijken. “Iedereen weet” en “ik heb het gevoel” zeggen hoe zeker je bent, niet wat er gebeurt. “Bij een goed bedrijf” gaat niet over deze bussen.',
        },
        {
          q: 'Je wilt dat storingsmeldingen voortaan met een foto komen. Je legt het voor aan Arjan, die wil dat zijn monteurs op tijd thuis zijn. Wat is het beste bewijs voor hem?',
          kind: 'best',
          hint: 'Waar merkt hij zelf iets van?',
          options: [
            '“Volgens de boekhouding scheelt een foto ons zo’n 9.000 euro aan monteursuren.”',
            '“Klanten vinden het prettig dat ze de monteur hun probleem mogen laten zien.”',
            '“Bij veel andere bedrijven gaat een melding al jaren met een foto erbij.”',
            '“Woensdag miste een monteur het eten thuis: hij had het verkeerde deel bij zich.”',
          ],
          answer: '“Woensdag miste een monteur het eten thuis: hij had het verkeerde deel bij zich.”',
          close: '“Volgens de boekhouding scheelt een foto ons zo’n 9.000 euro aan monteursuren.”',
          why: 'Het gaat over zijn man en zijn avond, en het is echt gebeurd. Het bedrag kan kloppen en is goed bewijs voor wie over de kosten gaat. Arjan gaat over zijn ploeg.',
        },
        {
          q: 'Je wilt de dagstart om zeven uur, dan zijn de monteurs vóór de file weg. Hoelang ze nu in de file staan, heb je nog niet geteld. Arjan vraagt: “Hoeveel tijd scheelt dat dan?” Wat zeg je?',
          hint: 'Wat heb je wel, en wat heb je niet? Zeg niet meer dan dat.',
          options: [
            '“Dat weet ik nog niet. Ik tel het volgende week en kom terug.”',
            '“Veel. Dat weet iedereen die hier om acht uur weleens wegrijdt.”',
            '“Reken maar op een half uur per monteur per dag.”',
            '“Het gaat om de file: wie later vertrekt, staat er langer in.”',
          ],
          answer: '“Dat weet ik nog niet. Ik tel het volgende week en kom terug.”',
          why: 'Je hebt een reden en nog geen bewijs, en dat zeg je. Dat halve uur klinkt sterk, maar je hebt het verzonnen: telt iemand het na, dan gelooft Arjan je reden ook niet meer. “Wie later vertrekt, staat er langer in” is je reden nog een keer.',
        },
      ],
      practice: [
        {
          q: 'Je huisgenoot zegt: “Ik doe hier echt het vaakst de afwas.” Met welke zin komt hij met bewijs?',
          hint: 'Waarmee kun je zelf naar de keuken lopen om het na te kijken?',
          options: [
            '“Omdat ik nu eenmaal niet tegen een vol aanrecht kan.”',
            '“Vraag maar aan mijn moeder, thuis was ik ook al zo.”',
            '“En jij vindt afwassen ook het vervelendste klusje dat er is.”',
            '“Op het rooster op de koelkast sta ik vijf van de zeven keer.”',
          ],
          answer: '“Op het rooster op de koelkast sta ik vijf van de zeven keer.”',
          why: 'Het rooster hangt er, je kunt tellen. Dat hij niet tegen een vol aanrecht kan, verklaart misschien waarom. Wat jij van afwassen vindt, is een nieuw onderwerp. Dat bewaar je voor morgen.',
        },
      ],
      situation: {
        scene: 'Dagstart, zes monteurs en Arjan, de voorman. Jij vindt dat het logboek in de liftkamer bij elk bezoek moet worden ingevuld. Gisteren zocht een monteur twintig minuten uit wat zijn collega vorige week had vervangen: het stond nergens.',
        ask: 'Wat zeg je, in drie zinnen?',
        model: '“Vul het logboek in de liftkamer bij elk bezoek in. Dan ziet de volgende monteur wat er al is vervangen. Gisteren was iemand twintig minuten aan het zoeken, omdat het van vorige week nergens stond.”',
        rubric: [
          'Je eerste zin zegt wat jij vindt',
          'Je reden zegt wat het de monteurs oplevert',
          'Je bewijs is iets wat echt gebeurd is en na te vragen valt',
        ],
      },
      sayIt: 'Kies iets wat jij deze week vond op je werk. Zeg hardop in drie zinnen: wat je vindt, waarom, en waaraan de ander het kan zien.',
      terms: [
        { term: 'bewering', def: 'Wat jij vindt of wilt: de zin waar iemand het oneens mee kan zijn.' },
        { term: 'bewijs', def: 'Iets wat de ander zelf kan nagaan: een telling, een gebeurtenis, een ding.' },
      ],
    },
    {
      id: 'speak.pressure.both',
      gist: 'Zeg de andere kant zo goed dat de tegenstander knikt, en zoek dan de zwakke plek in je eigen verhaal.',
      title: 'De andere kant het woord geven',
      pre: [
        {
          q: 'Ruben, ploegleider bij het inpakken van een webwinkel, is tegen jouw voorstel om elke inpaktafel hetzelfde in te delen. Voordat je reageert, vat je zijn bezwaar samen. Wanneer is dat goed gelukt?',
          hint: 'Wie kan als enige beoordelen of het zijn kant is?',
          options: [
            'Als je zijn punten één voor één nog eens langsgaat',
            'Als hij zegt: “Fijn dat je er zo over meedenkt.”',
            'Als hij zelf zegt: “Ja, zo bedoel ik het ook.”',
            'Als je het korter en scherper zegt dan hij zelf deed',
          ],
          answer: 'Als hij zelf zegt: “Ja, zo bedoel ik het ook.”',
          why: 'Het is zijn bezwaar, dus hij weet als enige of jij het goed begrijpt. Je kunt al zijn punten herhalen en toch missen waar het hem om gaat. “Fijn dat je meedenkt” is vriendelijk, maar zegt niet of het klopt.',
        },
      ],
      parts: [
        {
          id: 'nod',
          title: 'Tot hij knikt',
          model: { id: 'speak.pressure.both.nod', after: 0 },
          teach: [
            'Inpakhal van een webwinkel. Jij wilt elke tafel hetzelfde indelen. Ruben schudt zijn hoofd: “Mijn mensen pakken ’s avonds andere dingen in dan ’s ochtends.”\n\nReageer nog niet. Zeg eerst zijn kant: “Eén indeling past bij de ochtend en zit ’s avonds in de weg. Heb ik dat goed?”\n\nZegt hij nee, dan weet je nog niet waar het om gaat. Pas aan tot hij knikt. Laat motieven weg: “Jij houdt niet van verandering” is zijn kant niet.',
          ],
          why: [
            'De filosoof Daniel Dennett geeft in Intuition Pumps (2013) regels door van de psycholoog Anatol Rapoport: zeg eerst de positie van de ander zo helder en eerlijk dat hij je ervoor bedankt. Kritiek komt daarna pas.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'strong',
          title: 'Neem zijn beste argument',
          teach: [
            'Elk voorstel heeft zwakke en sterke bezwaren. Een zwak bezwaar weerleggen voelt fijn en bewijst weinig.\n\nZoek het sterkste tegenargument: het bezwaar dat je plan het hardst raakt als het waar is. Vraag jezelf af: stel dat ik Ruben was, en slim, en ik wilde dit tegenhouden. Wat zou ik dan zeggen?\n\nJe mag het ook gewoon vragen: “Wat is volgens jou het grootste probleem hiermee?”',
          ],
          why: [
            'Kies je de zwakke versie, dan komt de sterke later alsnog, meestal in het overleg zelf. Dan hoor je hem voor het eerst met tien mensen erbij.',
          ],
          example: {
            kind: 'worked',
            text: 'Dit voorbeeld is verzonnen. Esther wil dat inpakkers een foto maken van elke volle doos, tegen klachten over ontbrekende spullen.\n\nZwak bezwaar: “Daar heeft niemand zin in.”\n\nSterkste bezwaar: “Tien tellen per doos, bij 600 dozen, en de vrachtwagen wacht niet.”\n\nZe zegt tegen Ruben: “Jouw zorg is dat we met foto’s de laatste vrachtwagen niet halen. Zo?” Ruben: “Precies dat.”',
          },
          ask: ['r2', 'c0'],
        },
        {
          id: 'weak',
          title: 'En waar wankel jij zelf?',
          model: { id: 'speak.pressure.both.weak', after: 0 },
          teach: [
            'Kijk nu met zijn ogen naar je eigen verhaal. Welk stuk staat het minst stevig: je bewering, je reden of je bewijs? Dat is je zwakke plek.\n\nVaak is het je bewijs: één ploeg gezien, één rustige dag geteld.\n\nZoek het vóór het overleg op. Meet bij, vraag na, of bedenk wat je eerlijk zegt als het ter sprake komt. Verstoppen helpt niet: de ander vindt de plek ook.',
          ],
          why: [
            'Uit de praktijk: wie zijn eigen zwakke plek al kent, schrikt er niet van als een ander erop wijst.',
          ],
          ask: ['r3', 'r4'],
        },
        {
          id: 'round',
          title: 'Eerst voor, dan tegen',
          teach: [
            'Nu een ronde Debat. Je praat eerst vóór een stelling. Halverwege klinkt een signaal en praat je tegen, zonder te stoppen.\n\nDe tweede helft is waar het om gaat. Maak de tegenkant zo goed dat iemand die er echt zo over denkt zou knikken. Geen grapje ervan, en niet: “sommige mensen zeggen dat, maar…”',
          ],
          why: [
            'Een kant verdedigen die niet de jouwe is, voelt raar. Daar zit de oefening: je ontdekt wat er voor de ander klopt.',
          ],
          drill: { id: 'debate', promptId: 'opinion:o28' },
          ask: ['r5'],
        },
      ],
      said: 'Wat een collega kan zeggen die het niet met je eens is: “Zo had ik het zelf niet beter kunnen zeggen.”',
      recall: [
        {
          q: 'Je wilt alle inpaktafels hetzelfde indelen. Ploegleider Ruben zegt: “Niet al mijn inpakkers zijn even lang, en er zit een linkshandige bij. Met één indeling gaat dat mis.” Je vat zijn bezwaar eerst samen. Bij welke zin zegt hij het snelst ja?',
          hint: 'Welke zin bevat zijn zorg, niet meer en niet minder?',
          options: [
            '“Jij ziet ertegenop dat je mensen weer aan iets moeten wennen.”',
            '“Jij wilt dat inpakkers zelf mogen weten hoe ze werken, toch?”',
            '“Met één indeling moet een deel van je mensen reiken of draaien?”',
            '“Daar heb je een punt, al went een mens aan de meeste tafels.”',
          ],
          answer: '“Met één indeling moet een deel van je mensen reiken of draaien?”',
          why: 'Dit is zijn bezwaar: wie klein of linkshandig is, kan straks niet overal goed bij. Over wennen of zelf bepalen zei hij niets, dat maak jij ervan. En “al went een mens” is al jouw antwoord, terwijl je alleen nog zou samenvatten.',
        },
        {
          q: 'Ruben is het niet met je eens. Zet in de goede volgorde wat je doet.',
          kind: 'order',
          hint: 'Wat moet hij goedgekeurd hebben voordat jouw mening komt?',
          items: [
            'Je laat hem uitpraten',
            'Je zegt zijn bezwaar in je eigen woorden',
            'Je vraagt of het klopt en past aan tot hij ja zegt',
            'Dan pas zeg je wat jij ervan vindt',
          ],
          why: 'Samenvatten kan pas als hij klaar is. Zijn ja komt vóór jouw mening, anders luistert hij naar je antwoord terwijl hij nog denkt: dat zei ik niet.',
        },
        {
          q: 'Je wilt dat de retouren voortaan ’s ochtends worden verwerkt. Om elf uur vertrekt de grootste vrachtwagen. Je bedenkt vooraf wat er tegen je plan te zeggen is. Welk bezwaar kun je het beste voorbereiden?',
          kind: 'best',
          hint: 'Welk bezwaar zet je plan stil als het waar is?',
          options: [
            '“Mensen houden er niet van als hun dag anders in elkaar zit.”',
            '“Tot elf uur heb ik iedereen nodig aan de inpaktafels.”',
            '“De retourtafel staat ’s ochtends in de tocht van de deur.”',
            '“We doen retouren al jaren ’s middags, en dat ging prima.”',
          ],
          answer: '“Tot elf uur heb ik iedereen nodig aan de inpaktafels.”',
          close: '“De retourtafel staat ’s ochtends in de tocht van de deur.”',
          why: 'Klopt het, dan is er ’s ochtends niemand voor je retouren en kan het plan zo niet. De tocht is echt vervelend, maar die los je op met een andere plek voor de tafel. Zijn er ’s ochtends wel mensen over, dan is de tocht het eerste om op te lossen.',
        },
        {
          q: 'Je wilt voor de inpakkers een vaste plek voor tape en dozen, want zoeken kost tijd. Dinsdag tussen tien en elf keek je bij Ruben, en hij zocht veertien keer. Waar is je verhaal het zwakst?',
          hint: 'Stel dat een inpakker zegt: “Kom eens kijken om vier uur.”',
          options: [
            'In je voorstel: een vaste plek helpt niet tegen zoeken',
            'In je reden: het staat niet vast dat zoeken tijd kost',
            'In je getal: zonder stopwatch kun je zoeken niet tellen',
            'In je bewijs: je zag maar één inpakker, en maar één uur',
          ],
          answer: 'In je bewijs: je zag maar één inpakker, en maar één uur',
          why: 'Misschien zoeken anderen minder, of gaat het om vier uur heel anders. Dat gaat iemand zeggen, dus kijk vóór het overleg ook bij een ander en op een druk moment. Dat zoeken tijd kost, gelooft iedereen. En veertien keer kun je prima met streepjes tellen.',
        },
        {
          q: 'Je telde hoe vaak inpakkers naar tape zoeken, maar alleen in een rustig uur. Morgen stel je op grond daarvan een vaste plek voor de tape voor. Wat kun je vandaag doen om sterker te staan? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Wat maakt je telling beter of eerlijker, en wat verbergt alleen dat er iets ontbreekt?',
          options: [
            'Vanmiddag in de drukte ook een uur meetellen',
            'Het getal weglaten en zeggen dat er veel gezocht wordt',
            'Ploegleider Ruben vragen wat er anders gaat als het druk is',
            'Niet meer vertellen dat het een rustig uur was',
            'Bedenken wat je zegt als iemand naar de drukte vraagt',
          ],
          answers: [
            'Vanmiddag in de drukte ook een uur meetellen',
            'Ploegleider Ruben vragen wat er anders gaat als het druk is',
            'Bedenken wat je zegt als iemand naar de drukte vraagt',
          ],
          why: 'Tellen in de drukte, navragen en een eerlijk antwoord klaar hebben maken je verhaal sterker. Laat je het getal of het rustige uur weg, dan komt iemand die doorvraagt daar toch achter. En dan gelooft hij de rest ook minder.',
        },
        {
          q: 'Je oefent hardop voor een overleg. Eerst zeg je wat er vóór je voorstel pleit, dan wat ertegen is. Bij dat tweede kwam je niet verder dan: “Dat willen sommige mensen niet.” Wat doe je de volgende keer?',
          hint: 'Wat had je in de tweede helft nodig en niet bij de hand?',
          options: [
            'Vooraf bedenken wat een slimme tegenstander het eerst zou zeggen',
            'De bezwaren wat harder en met meer overtuiging in je stem zeggen',
            'Snel drie korte bezwaren noemen in plaats van dit ene vage',
            'Je voorstel wat minder mooi maken, dan valt het verschil minder op',
          ],
          answer: 'Vooraf bedenken wat een slimme tegenstander het eerst zou zeggen',
          why: 'Aan je stem lag het niet: je wist gewoon geen goed bezwaar. Eén dat iemand in het overleg echt kan noemen, is genoeg, want daar kun je een antwoord op bedenken. Drie die je snel verzint, zijn vaak alle drie zwak.',
        },
      ],
      practice: [
        {
          q: 'Je vriendin vindt ananas op pizza heerlijk. Jij niet, en toch geef je haar kant het woord. Bij welke zin knikt ze?',
          hint: 'Welke zin zou iemand die het lekker vindt zelf zeggen?',
          options: [
            '“Jij vindt veel lekker, zolang er maar kaas op ligt.”',
            '“Jij bestelt graag iets waar de rest van tafel van schrikt.”',
            '“Jij denkt: er zit fruit op, dus dit is eigenlijk gezond.”',
            '“Dat zoet tegen het zout van de ham maakt het juist fris.”',
          ],
          answer: '“Dat zoet tegen het zout van de ham maakt het juist fris.”',
          why: 'Dit is haar reden, in woorden die ze zelf zou kiezen. De andere drie zeggen iets over haar, niet over de pizza. Je hoeft er na deze zin nog steeds niets van te bestellen.',
        },
      ],
      situation: {
        scene: 'Webwinkel, de inpakhal. Je wilt dat de ploeg elke dag tien minuten eerder begint om de tafels aan te vullen. Een inpakster zegt: “Dan sta ik ’s ochtends niet meer op tijd op de opvang om mijn kind weg te brengen.”',
        ask: 'Zeg haar kant zo dat ze knikt. Wat is daarna je eigen zwakke plek?',
        model: '“Die tien minuten eerder passen niet met het wegbrengen van je kind, en dat kun jij niet schuiven. Klopt dat?” Mijn zwakke plek: ik heb niet nagevraagd wie ’s ochtends om die tijd echt kan.',
        rubric: [
          'Je zegt haar bezwaar zonder motief of grapje erbij',
          'Je vraagt of het klopt',
          'Je noemt een stuk van je eigen verhaal dat je nog niet hebt nagegaan',
        ],
      },
      sayIt: 'Denk aan iemand die het deze week niet met je eens was. Zeg zijn kant hardop, zo goed dat hij zelf zou knikken.',
      terms: [
        { term: 'sterkste tegenargument', def: 'Het bezwaar dat je plan het hardst raakt als het waar is.' },
        { term: 'zwakke plek', def: 'Het stuk van je eigen verhaal dat het minst stevig staat.' },
      ],
    },
    {
      id: 'speak.pressure.concede',
      gist: 'Geef toe wat waar is, weerleg wat niet klopt, noem geen bezwaar zonder antwoord en eindig bij je eigen punt.',
      title: 'Geef een punt toe',
      pre: [
        {
          q: 'Je stelt voor dat patiënten pas ’s ochtends hun lunch kiezen. Yvonne, hoofd van de ziekenhuiskeuken: “Dan weet ik de aantallen later.” Dat klopt, en je hebt er een oplossing voor. Je wilt dat ze met je mee blijft denken. Wat doe je?',
          hint: 'Ze zegt iets waars. Wat gebeurt er met haar vertrouwen als je daaromheen praat?',
          options: [
            'Je zegt “klopt” en vertelt wat je daarvoor wilt regelen',
            'Je zegt dat het in de praktijk vast wel zal meevallen',
            'Je trekt je voorstel in tot je een beter plan hebt',
            'Je noemt nog eens hoeveel patiënten hun lunch nu laten staan',
          ],
          answer: 'Je zegt “klopt” en vertelt wat je daarvoor wilt regelen',
          why: 'Ze heeft gelijk. Als je dat zegt, luistert ze ook naar je oplossing. Zeg je dat het wel meevalt, dan denkt ze dat je haar probleem niet ziet. En hoeveel eten er blijft staan, verandert niets aan haar ochtend.',
        },
      ],
      parts: [
        {
          id: 'which',
          title: 'Toegeven of weerleggen?',
          model: { id: 'speak.pressure.concede.which', after: 0 },
          teach: [
            'Ziekenhuiskeuken. Jij wilt dat patiënten hun lunch op de dag zelf kiezen. De bezwaren komen snel.\n\nKijk per bezwaar of het waar is.\n\nWaar, en je plan kan ertegen: toegeven.\nNiet waar, en jij kunt dat laten zien: weerleggen.\nWaar, en je plan gaat eraan stuk: dan past je voorstel niet meer, en pas je het aan.\nWeet je het niet: zeg wat je gaat nakijken.\n\nToegeven om aardig te zijn telt niet.',
          ],
          why: [
            'Wie alles bestrijdt, lijkt niet te luisteren. Wie alles toegeeft, lijkt geen voorstel te hebben. Het verschil zit in de vraag of het klopt.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'grant',
          title: 'Toegeven, helemaal',
          teach: [
            'Geef je een punt toe, doe het dan zonder korting. “Klopt, de indeling van nu past dan niet meer.”\n\nNiet: “Een klein beetje misschien.” Niet: “Dat voelt voor jullie zo.” En plak er geen “maar” aan, want dan neem je het weer terug. Zet een punt, wacht even, en begin dan aan jouw zin.\n\nMeer over die volgorde staat in “Eerst erkennen, dan jouw kijk”.',
          ],
          why: [
            'Een half toegegeven punt komt terug. De ander heeft niet gemerkt dat je het hoorde en zegt het nog een keer, harder.',
          ],
          ask: ['r2'],
        },
        {
          id: 'answer',
          title: 'Noem niets zonder antwoord',
          teach: [
            'Weerleggen is met een feit of reden laten zien waarom een bezwaar je conclusie niet verandert. “Dat duurt te lang.” “Vorige week deed de afdeling het in vier minuten.”\n\nJe mag een bezwaar ook zelf noemen, vóór de ander het doet. Doe dat alleen als je er iets tegenover zet. “Er zijn natuurlijk ook nadelen”, en dan doorpraten, legt het nadeel op tafel en laat het daar liggen.',
          ],
          why: [
            'Daniel O’Keefe vergeleek veel studies (1999). Buiten reclame overtuigde het tegenargument noemen én beantwoorden beter dan erover zwijgen. Noemen zonder antwoord deed het daar slechter, gemiddeld over allerlei boodschappen.',
          ],
          ask: ['r3', 'c0'],
        },
        {
          id: 'keep',
          title: 'Eindig bij jezelf',
          teach: [
            'Na toegeven en weerleggen is de ander geneigd over zijn punt door te praten, en jij ook. Sluit daarom af met wat jij wilt: “Daarom: twee weken op één afdeling.”\n\nWat je toegaf, mag je voorstel veranderen. Kleiner, een andere dag, iets erbij geregeld. Dat is geen verlies: je plan is er beter van geworden, en het is nog steeds jouw plan.',
          ],
          why: [
            'De laatste zin is wat blijft hangen als het overleg doorgaat. Is dat het bezwaar, dan gaan mensen naar huis met het bezwaar.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Esther stelt de keukenploeg voor om de soep op de afdeling uit te scheppen, niet in de keuken.\n\nEen kok zegt: “Op de afdeling morsen ze meer. En de soep is dan koud.”\n\nEsther weet: morsen klopt, dat zag ze zelf. Koud klopt niet: in de warme kar mat ze na een half uur nog 68 graden.',
            ask: 'Wat zegt Esther? Geef toe, weerleg, en eindig bij haar voorstel.',
            reveal: '“Klopt, er wordt meer gemorst. Daar wil ik een lekbak onder zetten. Na een half uur in de kar mat ik nog 68 graden. Dus ik wil het een week proberen op één afdeling.”\n\nHet ware punt krijgt een oplossing, het andere een meting. De laatste zin is haar voorstel.',
          },
          ask: ['r4'],
        },
        {
          id: 'reply',
          title: 'Yvonne heeft twee bezwaren',
          teach: [
            'Nu hardop. Yvonne, het hoofd van de keuken, heeft weinig geduld vandaag. De feiten blijven in beeld.\n\nBeslis bij elk bezwaar: klopt het? Geef dan toe of weerleg. En eindig elk antwoord bij wat jij voorstelt, al is het in een iets andere vorm.',
          ],
          why: [
            'Op papier kies je rustig. Met iemand tegenover je wil je eerst ontkennen. Dat moment oefen je hier.',
          ],
          voice: {
            kind: 'reply',
            text: 'Nu kiezen patiënten een dag eerder; 1 op de 5 lunches komt vol terug, geteld in één week. Brood smeren begint om elf uur. Jouw proef: ’s ochtends kiezen, twee weken, één afdeling.',
            lines: [
              'Dus ze kiezen pas ’s ochtends? Dan hoor ik veel te laat wat ik moet klaarmaken. Hoe zie jij dat voor je?',
              'En die telling van jou was één week. Daar gooi ik mijn hele ochtend niet voor om.',
            ],
            seconds: 60,
            measure: ['pauses', 'pace'],
            check: ['heldLine', 'noShrink', 'calmPace'],
            compare: 'none',
          },
          ask: ['r5'],
        },
      ],
      said: 'Wat een ervaren collega je kan zeggen: “Geef dat punt gerust weg. Het was toch al van haar.”',
      recall: [
        {
          q: 'Je stelt voor dat patiënten hun lunch op de dag zelf kiezen, niet een dag eerder. Je krijgt vier bezwaren. Wat doe je met elk bezwaar?',
          kind: 'match',
          hint: 'Vraag per bezwaar twee dingen: is het waar, en kan je plan ertegen?',
          pairs: [
            ['“De kar komt later.” Waar, en tien minuten later kan prima', 'Toegeven, en je plan laten zoals het is'],
            ['“Ze eten nu al alles op.” Jij zag gisteren volle bakjes terugkomen', 'Zeggen wat jij zag en dat het niet klopt'],
            ['“Het botst met de medicijnronde.” Waar, en die ronde ligt vast', 'Toegeven, en je plan aanpassen'],
            ['“Oudere patiënten snappen die keuze niet.” Jij hebt geen idee', 'Zeggen dat je het gaat nakijken'],
          ],
          why: 'Tien minuten later is waar maar geen probleem, dus dat geef je gewoon toe. Dat alles opgaat klopt niet: jij zag de volle bakjes. De medicijnronde kan niet schuiven, jouw plan wel. En over oudere patiënten weet je nog niets, dus zoek je dat uit.',
        },
        {
          q: 'Op één ziekenhuisafdeling telde je hoeveel lunches terugkomen. Je wilt daar twee weken iets nieuws proberen. Sander, de teamleider, zegt: “Je telde maar op één van de vier afdelingen.” Wat zeg je?',
          hint: 'Heeft zijn punt gevolgen voor wat je nu vraagt?',
          options: [
            '“Klopt, maar op de andere drie gaat het vast net zo.”',
            '“Klopt. Dan tel ik eerst een maand op de andere drie.”',
            '“Klopt, maar daar telde ik wel een volle week lang.”',
            '“Klopt. Daarom probeer ik het ook eerst op die ene.”',
          ],
          answer: '“Klopt. Daarom probeer ik het ook eerst op die ene.”',
          why: 'Hij heeft gelijk, en je proef kan ertegen: je vraagt niets voor de andere drie. Beweer dus ook niet hoe het daar gaat. Eerst een maand tellen klinkt zorgvuldig, maar je proef ligt dan stil. Dat is pas nodig als je het overal wilt invoeren.',
        },
        {
          q: 'Door jouw voorstel moet de ziekenhuiskeuken anders gaan werken. Yvonne, die daar de leiding heeft, zegt: “Dan moet ik de hele koelcel anders indelen.” Dat klopt. Met welke zinnen geef je haar echt gelijk? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Bij welke zin kan zij denken: hij heeft het gehoord, zoals ik het zei?',
          options: [
            '“Klopt, de indeling van nu past dan niet meer.”',
            '“Zo’n vaart zal het met die koelcel niet lopen.”',
            '“Klopt, maar daarna pakken jullie de spullen sneller.”',
            '“Dat is zo. Dat kost jullie een middag, en daar help ik bij.”',
            '“Ik snap heel goed dat je daar nu tegenop ziet.”',
          ],
          answers: [
            '“Klopt, de indeling van nu past dan niet meer.”',
            '“Dat is zo. Dat kost jullie een middag, en daar help ik bij.”',
          ],
          why: 'Alleen deze twee zeggen dat de koelcel echt anders moet. “Zo’n vaart” maakt het kleiner dan het is, en met “klopt, maar” praat je er meteen overheen. “Dat je daar nu tegenop ziet” gaat over haar gevoel en niet over de vraag of ze gelijk heeft.',
        },
        {
          q: 'Je stelt voor dat patiënten hun lunch op de dag zelf kiezen. Volgende week beslist de directie van het ziekenhuis. Je hoorde dat ze bang zijn dat het duurder wordt. Jij weet dat nog niet. Wat is het beste?',
          hint: 'Je hebt een week. Wat heb je nodig voordat je het zelf noemt?',
          options: [
            'Zelf zeggen dat het wat duurder kan zijn, en doorgaan',
            'Afwachten of de directie erover begint, en het dan uitzoeken',
            'De kosten uitzoeken en het bezwaar met je antwoord noemen',
            'Zeggen dat in een ziekenhuis het geld niet voorop hoort te staan',
          ],
          answer: 'De kosten uitzoeken en het bezwaar met je antwoord noemen',
          why: 'Je hebt een week, dus je kunt het antwoord meenemen. Wacht je af en begint iemand erover, dan beslissen ze misschien voordat jij iets weet. Zeg je alleen dat het duurder kan zijn, dan maak je hun twijfel groter zonder antwoord.',
        },
        {
          q: 'Je stelt voor dat patiënten pas ’s ochtends hun lunch kiezen. Yvonne van de keuken zegt dat ze de aantallen dan later weet. Je zei al: “Dat klopt.” Je wilt dat ze vandaag ergens ja op kan zeggen. Met welke zin eindig je het best?',
          hint: 'Wat moet ze straks nog weten: haar punt, of iets anders?',
          options: [
            '“Die aantallen zijn dus iets waar we goed naar moeten kijken.”',
            '“Hoe zou jij het zelf willen aanpakken, als jij mocht kiezen?”',
            '“Daarom moet dit echt, er komen nu veel te veel lunches vol terug.”',
            '“Daarom wil ik twee weken proberen, met de aantallen om tien uur.”',
          ],
          answer: '“Daarom wil ik twee weken proberen, met de aantallen om tien uur.”',
          why: 'Je voorstel staat er weer, met haar punt erin: ze hoort wanneer ze de aantallen krijgt. “Goed naar moeten kijken” eindigt bij het bezwaar, en “veel te veel lunches” lost haar ochtend niet op. Vragen hoe zij het zou doen past als je nog geen voorstel hebt. Vandaag kan ze daar geen ja op zeggen.',
        },
        {
          q: 'Je wilt een proef waarin patiënten hun lunch op de dag zelf kiezen, niet een dag eerder op een lijst. Sander, de teamleider, zegt: “Bij dieetpatiënten kan dat niet.” Zet je antwoord in de goede volgorde.',
          kind: 'order',
          hint: 'Wat hoort hij eerst, en waar eindig je?',
          items: [
            '“Klopt, bij een streng dieet moet iemand eerst meekijken.”',
            '“Op deze afdeling zijn dat 4 van de 28 bedden.”',
            '“Die 4 houden dus de lijst van een dag eerder.”',
            '“Daarom wil ik de proef doen met de andere 24.”',
          ],
          why: 'Eerst hoort hij dat hij gelijk heeft, dan om hoeveel mensen het gaat. Pas daarna kun je zeggen wat je voor “die 4” regelt. En je eindigt met wat je van hem wilt: een proef met de andere 24.',
        },
      ],
      practice: [
        {
          q: 'Patiënten kiezen hun lunch straks op een tablet. Vorig jaar kozen ze op papier, en toen raakten de lijstjes zoek. Yvonne van de keuken zegt: “Ze zelf laten kiezen is vorig jaar al mislukt.” Wat zeg je?',
          hint: 'Welke zin zegt waarom het nu anders kan lopen dan toen?',
          options: [
            '“Toen raakten de lijstjes zoek. Dat kan op een tablet niet.”',
            '“Klopt, maar nu hebben we tablets, dus nu gaat het beter.”',
            '“Ik snap dat je er na vorig jaar weinig zin meer in hebt.”',
            '“Andere ziekenhuizen doen het ook zo, en daar lukt het wel.”',
          ],
          answer: '“Toen raakten de lijstjes zoek. Dat kan op een tablet niet.”',
          why: 'Je noemt waardoor het toen misging, en waarom dat nu niet meer kan. “We hebben tablets” komt in de buurt, maar zegt niet wat een tablet eraan oplost. Begrip tonen is vriendelijk, maar het bezwaar blijft staan. En andere ziekenhuizen zijn haar keuken niet.',
        },
      ],
      situation: {
        scene: 'Overleg in de keuken. Je wilt de broodkar per afdeling klaarzetten, niet per soort brood. Een medewerker zegt: “Dan loop ik drie keer zo vaak naar de koeling.” Je liep gisteren mee: dat klopt voor de kaas, niet voor de rest, want die staat op de tafel.',
        ask: 'Wat zeg je? Geef toe wat klopt, weerleg de rest en eindig bij je voorstel.',
        model: '“Klopt, voor de kaas loop je vaker. Die kunnen we in een koelbak naast de tafel zetten. De rest ligt al op tafel, dat zag ik gisteren. Dus ik wil het een week per afdeling proberen.”',
        rubric: [
          'Je geeft het ware deel toe zonder “maar”',
          'Je weerlegt de rest met iets wat je zag',
          'Je laatste zin is jouw voorstel',
        ],
      },
      sayIt: 'Kies een mening van jezelf en het beste bezwaar ertegen. Zeg hardop: wat klopt eraan, en waar je toch bij blijft.',
      terms: [
        { term: 'toegeven', def: 'Hardop zeggen dat een bezwaar klopt, zonder korting en zonder het terug te nemen.' },
        { term: 'weerleggen', def: 'Met een feit of reden laten zien waarom een bezwaar je conclusie niet verandert.' },
      ],
    },
    {
      id: 'speak.pressure.yield',
      gist: 'Bepaal vooraf wat je van gedachten doet veranderen, laat de ander zijn gezicht houden en haal niets weg wat waar is.',
      title: 'Buigen of blijven',
      pre: [
        {
          q: 'Je gaat Ingrid, regiomanager van vier milieustraten, adviseren om op zaterdag iemand bij de kartonbak te zetten. Ze zal het niet leuk vinden. Wat bepaal je vooraf, naast je argumenten?',
          hint: 'In het overleg komt er druk. Waaraan zie je dan of je moet bewegen?',
          options: [
            'Bij welk nieuw feit jij je advies zou veranderen',
            'Hoe vaak je je advies herhaalt voordat je het loslaat',
            'Wie er in het overleg aan jouw kant zal staan',
            'Welk klein punt je alvast kunt weggeven aan haar',
          ],
          answer: 'Bij welk nieuw feit jij je advies zou veranderen',
          why: 'Weet je dat vooraf, dan hoef je onder druk niet te twijfelen of iets een reden is om te buigen. Herhalen tellen zegt alleen hoe lang je het volhoudt. Een punt weggeven kan, maar dan weet je nog niet of je advies klopt.',
        },
      ],
      parts: [
        {
          id: 'before',
          title: 'Kies je omslagpunt vooraf',
          teach: [
            'Morgen zeg je tegen Ingrid dat er zaterdags iemand bij de kartonbak moet. Bedenk vanavond: wat zou mij van gedachten doen veranderen? Dat is je omslagpunt.\n\nMaak het controleerbaar: “Komt de afkeur in een nieuwe telling onder 1 op de 10, dan trek ik mijn advies in.”\n\nHaar rang, haar ergernis en de derde herhaling staan er niet op. Zegt ze wat praktisch niet kan, vraag dan wat wel kan.',
          ],
          why: [
            'In het overleg zelf is bijna alles een reden om toe te geven: een zucht, een stilte, de klok. Op papier van gisteren staat wat echt een reden is.',
          ],
          ask: ['r0', 'r1'],
        },
        {
          id: 'public',
          title: 'Niet winnen voor haar mensen',
          teach: [
            'Ingrid zegt iets wat niet klopt, met haar locatieleiders aan tafel. “Dat is niet waar” maakt haar de verliezer, en een verliezer geeft zelden toe.\n\nJe kunt haar ook gezicht laten houden: geef haar een weg om van mening te veranderen zonder dat ze fout zat. “Doordeweeks klopt dat. Zaterdag laat iets anders zien.” Of: “Met wat er toen bekend was, was dat logisch.”\n\nKan het wachten, zeg het dan na afloop onder vier ogen.',
          ],
          why: [
            'Zie ook “Het oneens zijn met iemand die hoger staat”, in Projecten. Hier gaat het om de zin die haar ruimte laat terwijl het feit toch op tafel komt.',
          ],
          ask: ['r2'],
        },
        {
          id: 'bend',
          title: 'Buigen zonder krimpen',
          model: { id: 'speak.pressure.yield.bend', after: 0 },
          teach: [
            'Komt je omslagpunt in zicht, zeg het dan hardop en rechtop: “Dat verandert mijn advies.” Dan wat het veranderde, en wat je nu voorstelt.\n\nGeen lange sorry, geen “dan zat ik er helemaal naast”. Je had vooraf gezegd wat je zou overtuigen, en dat is gebeurd.\n\nEn is het niet gebeurd? Dan verander je je advies ook niet een beetje om van het gezeur af te zijn.',
          ],
          why: [
            'Wie krimpt als hij van mening verandert, maakt het de volgende keer moeilijk voor zichzelf. Een nieuw advies met een reden klinkt als iemand die goed kijkt.',
          ],
          example: {
            kind: 'faded',
            text: 'Dit voorbeeld is verzonnen. Esther adviseerde bij de milieustraat een tweede container voor tuinafval. Haar omslagpunt: als de ene bak op zaterdag niet vol raakt.\n\nDe beheerder laat de ophaalbonnen zien: sinds september wordt op vrijdagavond geleegd, en de bak is op zaterdag nooit meer vol geweest. Dat wist ze niet.',
            ask: 'Wat zegt Esther, in drie zinnen?',
            reveal: '“Dat verandert mijn advies. Met legen op vrijdagavond is één bak genoeg. Ik stel voor dat zo te houden en in het voorjaar nog eens te kijken, want dan komt er meer tuinafval.”\n\nZe noemt het feit, het nieuwe advies en wat ze nog niet weet. Geen excuus: met wat ze toen wist, was het eerste advies redelijk.',
          },
          ask: ['r3', 'c0'],
        },
        {
          id: 'truth',
          title: 'Wat niet weg kan',
          model: { id: 'speak.pressure.yield.truth', after: 0 },
          teach: [
            'Een klant vraagt: “Haal die bevinding eruit.” Over veel kun je praten: de woorden, de plek in het rapport, de toon, wat zij er al aan doet, wat wél goed gaat.\n\nNiet over de vraag of het gebeurd is. Is het waar, dan blijft het staan, met het getal erbij.\n\nHoudt de klant vol, beslis dat dan niet alleen. Zeg dat je het met je eigen projectleider bespreekt, en doe dat.',
          ],
          why: [
            'Een rapport waaruit ware dingen verdwijnen als iemand aandringt, is voor de volgende lezer niets meer waard. Ook niet voor de klant zelf.',
          ],
          ask: ['r4', 'r5'],
        },
        {
          id: 'reply',
          title: 'Die alinea moet eruit',
          teach: [
            'Nu hardop. Ingrid heeft je rapport gelezen. De feiten blijven in beeld.\n\nZeg wat blijft en waarom, en bied aan wat wel kan. Na je antwoord mag het stil zijn: vul die stilte niet op met korting. En laat haar haar gezicht houden, ook als ze scherp wordt.',
          ],
          why: [
            'Een korte zin terug, na jouw antwoord, lokt uit dat je toch maar iets inslikt. Hier oefen je dat je dat niet doet.',
          ],
          voice: {
            kind: 'reply',
            text: 'Vier zaterdagen geteld: 7 van de 20 kartoncontainers afgekeurd door ander afval. Doordeweeks bijna geen. Jij verandert alleen als de telling fout blijkt. Wel kan: haar eigen plannen ernaast zetten.',
            lines: [
              'Die alinea over de afgekeurde containers moet eruit. Dit rapport gaat ook naar de wethouder.',
              'Dat staat er dus in.',
              'Ik heb je gevraagd om ons te helpen, niet om ons voor schut te zetten.',
            ],
            seconds: 90,
            measure: ['pauses', 'pace'],
            check: ['heldLine', 'thenQuiet', 'calmPace'],
            compare: 'none',
          },
          ask: ['r6'],
        },
      ],
      said: 'Wat een klant maanden later kan zeggen: “Jij was het niet met me eens, en ik kon gewoon blijven zitten.”',
      recall: [
        {
          q: 'Je adviseert iemand op zaterdag bij de kartonbak te zetten, want bezoekers gooien er ander afval in. Wat zou voor jou een goede reden zijn om dat advies te veranderen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Welke kun je nakijken, en welke raken echt aan de reden van je advies?',
          options: [
            'Het andere afval komt er ’s nachts in, als de poort dicht is',
            'Ingrid laat duidelijk merken dat ze het niet ziet zitten',
            'De afkeur blijkt van de vervoerder te komen, niet van bezoekers',
            'Iemand in het overleg komt met een goed verhaal ertegen',
            'Er hangt nu een groot bord, en er wordt bijna niets meer afgekeurd',
          ],
          answers: [
            'Het andere afval komt er ’s nachts in, als de poort dicht is',
            'De afkeur blijkt van de vervoerder te komen, niet van bezoekers',
            'Er hangt nu een groot bord, en er wordt bijna niets meer afgekeurd',
          ],
          why: 'Die drie kun je nakijken, en ze veranderen iets aan de reden voor je advies: er staat dan niemand voor nodig, of het lag niet aan bezoekers. Dat Ingrid het niet ziet zitten, zegt niets over de bak. En een “goed verhaal” is nog geen feit.',
        },
        {
          q: 'Op zaterdag wordt veel karton afgekeurd, en een bord hielp niet. Je adviseert iemand bij de bak. Regiomanager Ingrid ziet het probleem, maar zegt voor de derde keer: “Ik heb geen mensen.” Wat doe je?',
          hint: 'Is er iets veranderd aan het probleem, of aan wat kan?',
          options: [
            'Je advies houden en alvast een rooster voor haar ploeg maken',
            'Je advies houden en vragen op welke uren het wel zou lukken',
            'Je advies houden en laten zien wat het afgekeurde karton kost',
            'Je advies veranderen in een groter bord, dat kost geen mensen',
          ],
          answer: 'Je advies houden en vragen op welke uren het wel zou lukken',
          why: 'Het karton wordt nog afgekeurd, dus je advies blijft. Haar tekort is echt, dus zoek je samen wat wel kan. De kosten laten zien helpt als iemand het probleem niet ziet, maar zij ziet het al. Een rooster maken helpt als ze wel mensen heeft, maar geen tijd om te plannen.',
        },
        {
          q: 'Ingrid zegt voor haar locatieleiders: “De nieuwe borden hebben het opgelost.” Dat klopt op twee milieustraten. Op de andere twee telde jij nog 7 van de 20 kartoncontainers afgekeurd. Zo beslissen ze over de zaterdagploeg. Wat is het beste?',
          kind: 'best',
          hint: 'Het feit moet nu op tafel. Hoe, zonder dat zij de verliezer is?',
          options: [
            '“Dat klopt niet: op twee locaties is het nog 7 van de 20.”',
            '“Ik heb cijfers. Zullen we straks onder vier ogen praten?”',
            '“Op twee locaties zie ik dat ook. Mag ik de andere tonen?”',
            '“Mooi dat het helpt. Zal ik over een maand opnieuw tellen?”',
          ],
          answer: '“Op twee locaties zie ik dat ook. Mag ik de andere tonen?”',
          close: '“Ik heb cijfers. Zullen we straks onder vier ogen praten?”',
          why: 'Ze heeft deels gelijk, en het ontbrekende stuk ligt op tafel voordat er besloten wordt. Even wachten tot jullie alleen zijn is netjes als het kan; hier valt het besluit eerder. “Dat klopt niet” zet haar tegenover haar eigen mensen.',
        },
        {
          q: 'Je adviseerde Ingrid om iemand bij de kartonbak te zetten, tegen ander afval van bezoekers. Daarna keek je drie zaterdagen zelf mee. Er ging alleen schoon karton in, en toch keurde de vervoerder alles af. Wat zeg je tegen haar?',
          hint: 'Waar ging het mis, en wat zou iemand bij de bak daaraan doen?',
          options: [
            '“Dat verandert mijn advies. Laten we de keuring samen nalopen.”',
            '“Drie zaterdagen is weinig. Ik tel eerst nog een maand door.”',
            '“Mijn advies blijft: met iemand erbij zie je zelf wat erin gaat.”',
            '“Dat had ik moeten zien, sorry. Ik begin opnieuw met tellen.”',
          ],
          answer: '“Dat verandert mijn advies. Laten we de keuring samen nalopen.”',
          why: 'Je zag zelf dat er schoon karton in ging, dus iemand bij de bak lost niets op. Je zegt dat je advies verandert en wat je nu voorstelt. Langer tellen past als het beeld per zaterdag wisselt; hier was het drie keer hetzelfde. Een sorry vertelt haar niet wat er nu moet gebeuren.',
        },
        {
          q: 'Ingrid wil je conceptrapport anders. Welke wensen kun je inwilligen zonder iets waars weg te halen? Kies alle juiste antwoorden.',
          kind: 'all',
          hint: 'Weet een lezer na de wijziging nog wat er gebeurde en hoe vaak?',
          options: [
            '“Wanorde bij de bak” vervangen door wat je precies zag',
            'Erbij zetten dat zij al nieuwe borden heeft besteld',
            'De telling van de containers naar een bijlage die niet meegaat',
            '“7 van de 20” vervangen door “het komt soms voor”',
            'Ook noemen dat het doordeweeks bijna niet gebeurt',
          ],
          answers: [
            '“Wanorde bij de bak” vervangen door wat je precies zag',
            'Erbij zetten dat zij al nieuwe borden heeft besteld',
            'Ook noemen dat het doordeweeks bijna niet gebeurt',
          ],
          why: 'Zuiverder woorden, haar maatregel en het goede nieuws maken het beeld vollediger. Een bijlage die niet meegaat en “soms” halen de bevinding in feite weg.',
        },
        {
          q: 'In je rapport voor Ingrid, de klant, staat een alinea met een telling die klopt. Ze zegt: “Die alinea gaat eruit, ik betaal dit rapport.” Wat doe je?',
          hint: 'Wie van jullie kant hoort dit te weten voordat er iets verandert?',
          options: [
            'Eruit halen, want de klant beslist over haar eigen rapport',
            'Het laten staan en zeggen dat je dit met je projectleider bespreekt',
            'Eruit halen, en het haar leidinggevende later mondeling vertellen',
            'Afzwakken tot “het komt soms voor” en dat je projectleider melden',
          ],
          answer: 'Het laten staan en zeggen dat je dit met je projectleider bespreekt',
          why: 'Je beslist dit niet alleen en je verandert ondertussen niets. De klant betaalt het werk, niet een andere uitkomst. Buiten haar om naar haar baas gaan breekt het vertrouwen. En afzwakken en daarna melden is zelf al beslissen.',
        },
        {
          q: 'Je gaat een advies verdedigen bij iemand boven je. Zet in de goede volgorde.',
          kind: 'order',
          hint: 'Wat doe je nog vóór het gesprek, en wat pas na haar bezwaar?',
          items: [
            'Vooraf opschrijven bij welk feit je van gedachten verandert',
            'Haar bezwaar helemaal aanhoren',
            'Nagaan of ze iets zegt dat dat feit raakt',
            'Hardop zeggen of je advies verandert of blijft',
          ],
          why: 'Schrijf je het feit vooraf op, dan hoef je dat niet te bedenken terwijl iemand aandringt. Of ze zo’n feit noemt, weet je pas als ze is uitgepraat. Daarna zeg je duidelijk of je advies verandert.',
        },
      ],
      practice: [
        {
          q: 'Je opa zegt dat de dijk sneller is dan de snelweg. Jij zei: “Haal je het vandaag binnen twintig minuten, dan geef ik het toe.” Hij haalt het in achttien. Wat zeg je?',
          hint: 'Wat had je zelf afgesproken?',
          options: [
            '“Eén rit zegt nog niet zoveel. Zullen we donderdag nog eens meten?”',
            '“Knap, opa. Nu nog even over de snelweg, dan vergelijken we eerlijk.”',
            '“Vandaag was je sneller. In de spits zou ik toch de snelweg nemen.”',
            '“Achttien minuten, dan heb je gelijk. Voortaan gaan we over de dijk.”',
          ],
          answer: '“Achttien minuten, dan heb je gelijk. Voortaan gaan we over de dijk.”',
          why: 'Jij koos zelf één rit en twintig minuten, en dat is gehaald. Dus geef je het toe. Vaker meten is slim, als je het vooraf afspreekt. Begin je er nu over, dan verzet je achteraf de finish. Opa onthoudt dat jaren.',
        },
      ],
      situation: {
        scene: 'Kantoor van de regiomanager, alleen jullie twee. Je rapport zegt dat de instructie voor nieuwe medewerkers op drie van de vier milieustraten niet wordt gegeven. Ingrid: “Zo staat het wel heel zwart. Haal dat eruit.” Je hebt het nagevraagd bij elf nieuwe mensen.',
        ask: 'Wat zeg je? Wat blijft, wat bied je aan?',
        model: '“Ik snap dat je dit niet graag leest. Het blijft erin, want ik heb het bij elf nieuwe mensen nagevraagd. Ik kan er wel bij zetten wat de vierde locatie goed doet, en wat jij vanaf nu gaat regelen.”',
        rubric: [
          'De bevinding blijft staan, met waarop die rust',
          'Je biedt iets aan dat niets waars weghaalt',
          'Je laat haar een weg vooruit zonder haar te verslaan',
        ],
      },
      sayIt: 'Kies een mening die je deze week gaat verdedigen. Zeg hardop: “Ik verander van gedachten als …”',
      terms: [
        { term: 'omslagpunt', def: 'Het feit waarvan je vooraf zegt: als dat blijkt, verander ik mijn advies.' },
        { term: 'gezicht laten houden', def: 'De ander een weg geven om te veranderen zonder dat hij fout zat waar anderen bij zijn.' },
      ],
    },
  ],
};
