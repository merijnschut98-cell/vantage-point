// speak.pressure, written by scripts/speakwire.mjs from docs/superpowers/content/drafts/speak.pressure/: change it there and run the script.
export default {
 "lessons": [
  {
   "id": "speak.pressure.visible",
   "gist": "Je voelt je zenuwen sterker dan een ander ze ziet, dus je kunt beginnen terwijl ze er nog zijn.",
   "title": "Ze zien het minder dan jij denkt",
   "pre": [
    {
     "q": "Na je eerste update zeg je tegen een collega: “Iedereen zag hoe zenuwachtig ik was.” Zij zat erbij. Wat zal ze waarschijnlijk zeggen?",
     "hint": "Wat kon jij voelen dat zij vanaf haar stoel niet kon meekrijgen?",
     "options": [
      "“Ja, en ik zag het al voordat je begon te praten.”",
      "“Ik zag wel iets, maar veel minder dan jij nu denkt.”",
      "“Nee, daar was echt helemaal niets van te zien.”",
      "“Ja, en je handen trilden van begin tot eind.”"
     ],
     "answer": "“Ik zag wel iets, maar veel minder dan jij nu denkt.”",
     "why": "Zo gaat het meestal: anderen zien minder dan jij denkt, maar wel iets. Jij voelt je hart en je handen, zij zien alleen de buitenkant. “Helemaal niets” is aardig bedoeld, maar vaak net te mooi."
    }
   ],
   "parts": [
    {
     "id": "inside",
     "title": "Van binnen harder dan van buiten",
     "model": {
      "id": "speak.pressure.visible.inside",
      "after": 0
     },
     "teach": [
      "Je eerste update voor het MT van een grote wasserij. Je hart bonst, je mond is droog, en je denkt: dit ziet iedereen.\n\nDat valt mee. Jij voelt je hart. Zij zien alleen wat naar buiten komt: een snelle zin, een hand die beweegt. Dat jij denkt dat ze alles zien, heet de transparantie-illusie.\n\nMinder zichtbaar is niet onzichtbaar. Soms ziet iemand het wel. Je nieuws over de lakens blijft daarmee hetzelfde."
     ],
     "why": [
      "In een cursus spreken dachten 93 studenten dat het publiek hen zenuwachtiger vond dan het publiek zelf aangaf (MacInnis en collega’s, 2010). Dat is een gemiddelde, en het waren studenten onder elkaar, geen MT."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "wait",
     "title": "Ze hoeven niet eerst weg",
     "teach": [
      "“Als ik me wat zekerder voel, zeg ik iets.” Ondertussen is het overleg twee punten verder.\n\nJe kunt praten terwijl je hart bonst. Zeg het nuchter in jezelf: “Ik ben zenuwachtig, en ik begin.” Let op dat woordje ‘en’. Met ‘maar’ ga je eerst nog met jezelf in discussie.\n\nWil je je lijf een beetje helpen, dan doe je dat met je adem. Hoe, staat in “Adem onder spanning”, bij Hoe je het zegt."
     ],
     "why": [
      "Uit de praktijk: wachten op rust voelt verstandig, maar het moment wacht niet mee. En na je eerste zin heb je iets te doen, namelijk de tweede."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "them",
     "title": "Van jezelf naar de ander",
     "model": {
      "id": "speak.pressure.visible.them",
      "after": 0
     },
     "teach": [
      "“Hoe kom ik over?” Zolang je dat denkt, luister je met een half oor naar jezelf. Geef je hoofd een andere vraag: wat moet de ander nu van mij weten?\n\nDat heet je aandacht verleggen. Kies één persoon en maak je zin voor hem. Theo van de expeditie wil weten hoe laat zijn wagens klaarstaan. Daar heb je een antwoord op."
     ],
     "why": [
      "Op “zie ik er rustig uit?” komt midden in een zin geen antwoord. Op “wat wil Theo weten?” wel, en dat antwoord kun je meteen uitspreken."
     ],
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "excuse",
     "title": "Begin niet met een bekentenis",
     "teach": [
      "“Sorry, ik vind dit best spannend.” Het is eerlijk en het lucht even op. Maar nu gaat iedereen erop letten, ook wie nog niets had gemerkt.\n\nBegin met je nieuws. Vertel het van tevoren aan iemand die je vertrouwt, of erna. En vraagt iemand ernaar, ontken het dan niet: “Een beetje, ja.” Punt. En dan je eerste zin."
     ],
     "why": [
      "Je eerste zin vertelt mensen waar ze op moeten letten. Dat kun je weggeven aan je zenuwen, of aan het linnen."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Esther geeft haar eerste update bij de wasserij. Haar handen zijn koud.\n\nWat ze eerst wilde zeggen: “Sorry, ik doe dit voor het eerst, dus het is een beetje spannend.”\n\nWat ze zegt: “Het hotellinnen komt weer op tijd terug. Alleen op zaterdag niet.”\n\nTheo vraagt: “Waarom op zaterdag niet?” Ze weet het antwoord en ze geeft het.\n\nIn de gang zegt ze: “Ik stond te trillen.” Theo denkt na. “O ja? Ik zat met die zaterdag in mijn hoofd.”"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Eerst raden, dan luisteren",
     "teach": [
      "Het MT vraagt: “Hoe zit het met die verdwenen handdoeken?” De cijfers blijven straks in beeld.\n\nGeef jezelf vooraf een cijfer: hoe zenuwachtig ga je klinken, van 1 tot 10? Zeg dan je update, met het nieuws in je eerste zin.\n\nLuister terug alsof het een collega is, en geef weer een cijfer. Misschien is het lager. Is het hoger, kies dan één ding om te veranderen, bijvoorbeeld een tragere eerste zin."
     ],
     "why": [
      "Jij bent de zaal niet. Maar op een opname hoor je je stem zonder je hartslag erbij, en dat komt aardig in de buurt."
     ],
     "voice": {
      "kind": "free",
      "text": "In oktober raakten er 300 handdoeken per week zoek. Nu nog 120. Ze blijven achter bij sportscholen. Volgende week tellen we mee bij de grootste klant.",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "calmerThanFelt",
       "coreFirst"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je na een spannend overleg kunt horen: “Zenuwachtig? O. Dat had ik niet gezien.”",
   "recall": [
    {
     "q": "Een stagiair komt uit zijn eerste presentatie. “Iedereen zag dat ik het warm had.” Jij zat in de zaal en zag een rode vlek in zijn hals, meer niet. Hij wil het eerlijk horen. Wat zeg je?",
     "hint": "Wat zag jij echt, en wat vult hij er zelf bij in?",
     "options": [
      "“Ik zag een vlek in je hals. De rest voelde je zelf.”",
      "“Welnee, je stond daar alsof je dit al jaren doet.”",
      "“Dat zag iedereen wel, maar niemand vindt dat erg.”",
      "“Een beetje. Drink de volgende keer eerst wat water.”"
     ],
     "answer": "“Ik zag een vlek in je hals. De rest voelde je zelf.”",
     "why": "Zo hoort hij wat er te zien was, en ook hoeveel er binnen bleef. “Niemand vindt dat erg” is vriendelijk, maar het bevestigt wat niet klopt: dat iedereen het zag. Water lost iets op waar hij niet naar vroeg."
    },
    {
     "q": "Jouw punt is aan de beurt: de lift voor de wagens hapert. Je hart bonst en je zin ligt klaar. De voorzitter kijkt rond en wil bijna door. Die lift moet deze week nog gemaakt worden. Wat doe je?",
     "hint": "Wat is er over een halve minuut nog mogelijk, en wat niet meer?",
     "options": [
      "Je ademt uit tot je hart rustiger klopt, en steekt dan je hand op",
      "Je mailt je punt vanmiddag, want op papier zeg je het beter",
      "Je zegt je zin over de lift, met een hart dat nog bonst",
      "Je zegt dat je er volgende week graag op terugkomt"
     ],
     "answer": "Je zegt je zin over de lift, met een hart dat nog bonst",
     "why": "Je zin ligt klaar, en je hart hoeft daar niet eerst voor te bedaren. Rustig uitademen is een goed idee vóór het overleg. Nu kost het je de beurt, en dan praat er deze week niemand meer over die lift."
    },
    {
     "q": "Je staat voor zes chauffeurs en denkt: ik praat vast te snel. Je wilt met je aandacht bij hen zijn, en niet bij hoe jij overkomt. Welke gedachten helpen daarbij? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Welke vragen kun je beantwoorden met iets wat je straks hardop zegt?",
     "options": [
      "“Kijkt er iemand alsof hij dit saai vindt?”",
      "“Wat moeten zij weten voordat ze wegrijden?”",
      "“Als ik trager praat, kom ik dan zekerder over?”",
      "“Wie van hen rijdt vandaag langs het hotel?”",
      "“Wat wil de man vooraan over zijn rit weten?”"
     ],
     "answers": [
      "“Wat moeten zij weten voordat ze wegrijden?”",
      "“Wie van hen rijdt vandaag langs het hotel?”",
      "“Wat wil de man vooraan over zijn rit weten?”"
     ],
     "why": "Op deze drie heb je een antwoord, en dat is meteen iets om te zeggen. “Kijkt er iemand alsof hij dit saai vindt?” lijkt ook over hen te gaan. Maar je zoekt dan nog steeds naar wat ze van jou vinden."
    },
    {
     "q": "Over een minuut geef je een update over de drukte van afgelopen zaterdag. Je buurvrouw fluistert: “Zenuwachtig?” Dat ben je. Je wilt niet liegen, en je wilt straks met je nieuws beginnen, niet met je zenuwen. Wat zeg je?",
     "hint": "Eén van de antwoorden doet allebei.",
     "options": [
      "“Een beetje, ja. Ik begin zo met zaterdag.”",
      "“Valt wel mee. Ik begin zo met zaterdag.”",
      "“Best wel. Kun je het aan mijn gezicht zien?”",
      "“Ja. Ik zeg het straks maar even, dan is het eruit.”"
     ],
     "answer": "“Een beetje, ja. Ik begin zo met zaterdag.”",
     "why": "Het is eerlijk, en je denkt meteen weer aan wat je gaat vertellen. Vraag je of ze het aan je gezicht ziet, dan sta je daar straks nog aan te denken. En vertel je het aan iedereen, dan begin je juist met je zenuwen."
    },
    {
     "q": "Je nam een korte update op. Vooraf dacht je dat je zenuwen als een 8 van 10 zouden klinken; bij het terugluisteren hoor je een 5. Alleen je eerste zin gaat veel te snel. Wat doe je bij de tweede opname?",
     "hint": "Eén ding viel op. Hoeveel moet je dan veranderen?",
     "options": [
      "Je begint pas met opnemen als je je rustiger voelt",
      "Je zegt de hele update trager en let op je woorden",
      "Je zegt je eerste zin trager en laat de rest zo",
      "Je zegt er eerst bij dat je dit nog spannend vindt"
     ],
     "answer": "Je zegt je eerste zin trager en laat de rest zo",
     "why": "De rest was goed, dus dat laat je staan. De hele update trager klinkt grondig, maar dan luister je tijdens het praten weer naar jezelf. En wachten tot je rustig bent, kan in het echt ook niet. In een onderzoek dacht wie een gênant T-shirt droeg dat de halve zaal het zag. Het was hooguit een kwart."
    }
   ],
   "practice": [
    {
     "q": "Je oom houdt een toespraak op een bruiloft. Wat voelt hij, en wat zie jij vanaf tafel zes? Koppel.",
     "kind": "match",
     "hint": "Zoek bij elk gevoel het kleine dingetje dat ervan naar buiten komt.",
     "pairs": [
      [
       "Zijn mond is zo droog als karton",
       "Hij neemt een slokje water"
      ],
      [
       "Zijn knieën knikken achter de tafel",
       "Je ziet een tafel met een bloemstuk"
      ],
      [
       "Hij wil dat het voorbij is",
       "Hij leest het laatste stukje wat sneller"
      ]
     ],
     "why": "Wat voor hem heel groot is, is voor jou een slokje water en een bloemstuk. Aan tafel zes vraagt iemand zich ondertussen af wanneer de taart komt."
    }
   ],
   "situation": {
    "scene": "Je zit voor het eerst bij de directie van een wasserij. Je handen zijn koud. De directeur zegt: “Ga je gang.” Je nieuws: de machine die de lakens vouwt, loopt sinds maandag niet meer vast. De ploeg haalt nu elke middag het stof eruit.",
    "ask": "Wat zijn je eerste twee zinnen?",
    "model": "“De vouwmachine loopt sinds maandag niet meer vast. De ploeg haalt er nu elke middag het stof uit.”",
    "rubric": [
     "Je begint met het nieuws",
     "Je zegt niets over je zenuwen of over je eerste keer",
     "Je tweede zin vertelt iets wat de directeur wil weten"
    ]
   },
   "sayIt": "Wanneer voelde je deze week spanning tijdens het praten? Zeg in twee zinnen wat jij voelde, en wat een ander daarvan kon zien.",
   "terms": [
    {
     "term": "transparantie-illusie",
     "def": "Het idee dat anderen aan je zien wat je voelt, terwijl ze er minder van zien dan je denkt."
    },
    {
     "term": "aandacht verleggen",
     "def": "Van “hoe kom ik over?” naar “wat moet de ander nu weten?”"
    }
   ]
  },
  {
   "id": "speak.pressure.start",
   "gist": "Leg je eerste twee zinnen woord voor woord klaar, en begin met sta stil, adem uit, kijk iemand aan, praat.",
   "title": "Je eerste dertig seconden",
   "pre": [
    {
     "q": "Over tien minuten open je een workshop. De inhoud zit goed, maar het begin vind je altijd het spannendst. Wat doe je met die tien minuten?",
     "hint": "Wanneer heb je straks het minste ruimte in je hoofd om iets te bedenken?",
     "options": [
      "Je leest al je slides nog één keer rustig door",
      "Je zegt je eerste twee zinnen een paar keer hardop",
      "Je schrijft je hele opening uit en leest die straks voor",
      "Je bedenkt antwoorden op de lastigste vragen"
     ],
     "answer": "Je zegt je eerste twee zinnen een paar keer hardop",
     "why": "Het begin vind je het spannendst, dus juist dat stukje wil je niet meer hoeven zoeken. Je hele opening voorlezen lijkt nog veiliger, maar dan kijk je naar je blad en niet naar de groep."
    }
   ],
   "parts": [
    {
     "id": "sentence",
     "title": "Je eerste zin ligt klaar",
     "teach": [
      "Je opent een workshop voor acht planners van een busbedrijf. Ze zijn allemaal ouder dan jij. En nu moet je ook nog een zin verzinnen.\n\nDoe dat dus vooraf. In Projecten, bij “Jezelf leiden”, las je dat je de start woord voor woord voorbereidt. Schrijf twee zinnen op en zeg ze hardop, tot het lukt terwijl je uit het raam kijkt. Voor de rest zijn een paar woorden op een kaartje genoeg.",
      "Schrijf in spreektaal. “Het doel van deze sessie is het inventariseren van knelpunten” staat goed in een mail. Hardop struikel je erover.\n\n“Na vanochtend weten we welke ritten elke week schuiven.” Die zin zeg je ook met een droge mond."
     ],
     "why": [
      "Ralph Behnke deed onderzoek naar spreekangst. Volgens hem is de spanning in je lijf het hoogst op het moment dat je begint (interview, 1999). Een zin die klaarligt, hoef je dan niet te zoeken.",
      "Een zin met veel lange woorden vraagt om precies te onthouden. Een zin die je ook aan de keukentafel zou zeggen, komt vanzelf terug."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "stand",
     "title": "Eerst staan, dan praten",
     "model": {
      "id": "speak.pressure.start.stand",
      "after": 0
     },
     "teach": [
      "Veel mensen beginnen al onderweg: ze praten tegen de kabel van de beamer. Neem liever elke keer dezelfde vaste start:\n\n1. Ga op je plek staan, met je handen leeg.\n2. Adem rustig uit.\n3. Kijk één iemand aan, het liefst iemand die vriendelijk kijkt.\n4. Zeg je eerste zin.\n\nHet duurt een paar tellen. Voor jou voelt dat lang. Voor hen begint er iemand."
     ],
     "why": [
      "Uit de praktijk: als de volgorde vastligt, hoef je op het spannendste moment niets te kiezen. Meer over die uitademing staat in “Adem onder spanning”."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "wobble",
     "title": "Als het begin tegenzit",
     "teach": [
      "De beamer blijft zwart. Iemand komt te laat binnen. Of je struikelt over je eigen eerste zin. Dat hoort erbij, en je antwoord is steeds hetzelfde: stop, wacht tot het rustig is, en zeg je eerste zin nog een keer. Uitleg is niet nodig.\n\nLaat je begin ook nooit van het scherm afhangen. Je eerste zin moet kunnen terwijl de beamer nog opstart."
     ],
     "why": [
      "Als je uitlegt wat er misging, gaat het begin van je workshop over een kabel. Zeg je de zin gewoon opnieuw, dan begint daar je verhaal."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Esther staat voor de acht planners. Ze heeft haar eerste zin half gezegd, en dan gaat de deur open. “Sorry, file.” Een stoel schuift over de vloer.\n\nEsther wacht. Ze knikt naar de man. Als hij zit, ademt ze uit, kijkt naar Theo, die vooraan zit, en zegt de hele zin: “Na vanochtend weten we welke ritten elke week schuiven.”\n\nTheo zegt: “Lijn 12. Dat kan ik je nu al vertellen.”\n\n“Mooi,” zegt Esther. “Dan is dat de eerste op het bord.”"
     },
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Een ronde met stiltes",
     "teach": [
      "Nu een ronde Pauze, geen eh. Je praat over een onderwerp, en waar je ‘eh’ zou zeggen, ben je even stil.\n\nHet onderwerp: waarom mensen zich verzetten tegen verandering. Bedenk vooraf alleen je eerste zin. Ga staan, adem uit, kijk naar één punt in de kamer en zeg hem. De rest verzin je onderweg."
     ],
     "why": [
      "Na je vaste zin komt altijd een stuk dat niet vastligt. Hier oefen je die overgang: een stilte aan het eind van een zin, en dan pas de volgende."
     ],
     "drill": {
      "id": "pause",
      "promptId": "topic:t22"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "say",
     "title": "Openen, en dan een vraag",
     "teach": [
      "Nu het echte werk. Acht planners kijken je aan. Doe je vaste start en zeg twee of drie zinnen: wat er na vanochtend klaar is, en wat jullie eerst gaan doen.\n\nDaarna onderbreekt iemand je, en hij heeft weinig zin. Geef hem een kort antwoord. Ga dan weer naar je eerste zin of naar de eerste stap."
     ],
     "why": [
      "Een opening oefenen lukt ook onder de douche. Daar zegt alleen nooit iemand dat hij het druk heeft."
     ],
     "voice": {
      "kind": "reply",
      "text": "Tot elf uur. Dan ligt er een lijst van de ritten die elke week schuiven, en kiezen we er twee om aan te pakken. Eerste stap: iedereen schrijft drie ritten op.",
      "lines": [
       "Goedemorgen. Volgens mij zijn we compleet. Begin maar.",
       "Even hoor. Hoe lang gaat dit duren? Mijn telefoon staat roodgloeiend, en over die ritten hebben we het al vaker gehad."
      ],
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "coreFirst",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat een ervaren trainer je kan zeggen: “Leer je eerste zin. De rest weet je al.”",
   "recall": [
    {
     "q": "Je vraagt twaalf chauffeurs om samen een plek te kiezen voor gevonden voorwerpen. Je wilt een eerste zin die makkelijk te zeggen is, en waarin ze horen wat er straks anders is. Welke kunnen? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Zeg ze hardop, in één adem. Wat zie je dan voor je?",
     "options": [
      "“Het doel is het centraliseren van gevonden voorwerpen.”",
      "“Straks heeft een verloren paraplu altijd dezelfde plek.”",
      "“We gaan het vandaag hebben over gevonden voorwerpen.”",
      "“Fijn dat jullie er zijn. Ik zal eerst vertellen wie ik ben.”",
      "“Vanaf morgen hoef je met die ene want niet meer rond te rijden.”"
     ],
     "answers": [
      "“Straks heeft een verloren paraplu altijd dezelfde plek.”",
      "“Vanaf morgen hoef je met die ene want niet meer rond te rijden.”"
     ],
     "why": "De paraplu en de want zie je voor je, en je zegt ze zonder struikelen. “Het doel is het centraliseren” zegt hetzelfde in schrijftaal. En “we gaan het hebben over” noemt het onderwerp, niet wat er verandert."
    },
    {
     "q": "Je gaat een overleg openen. Je tas staat nog op tafel en je hebt een kabel in je hand. Acht mensen worden stil. Zet je stappen in de goede volgorde.",
     "kind": "order",
     "hint": "Wat moet klaar zijn voordat je iemand aankijkt? En wat komt pas als je iemand hebt?",
     "items": [
      "Je legt de kabel weg en gaat stilstaan",
      "Je ademt rustig uit, je kijkt nog naar niemand",
      "Je kijkt de vrouw bij het raam aan, zij kijkt terug",
      "“Om elf uur weten we waar het vastloopt.”"
     ],
     "why": "Eerst je handen leeg en je voeten stil. Je ademt uit vóór je iemand aankijkt, want daarna volgt meteen je zin. Kijk je haar eerst aan en adem je dan nog rustig uit, dan vraagt ze zich af of er iets is."
    },
    {
     "q": "Je eerste zin moest zijn: “Om vier uur hangt het nieuwe rooster er.” Het werd: “Om vier uur hebben we… hangen we…” Iedereen kijkt je aan. Wat zeg je nu?",
     "hint": "Welke zin willen ze eigenlijk horen?",
     "options": [
      "“Sorry, ik begin opnieuw. Ik moet er even in komen.”",
      "“Het rooster dus. Dat is nieuw, en het hangt er zo.”",
      "“Om vier uur hangt het nieuwe rooster er.”",
      "“Afijn, jullie snappen vast wat ik bedoel.”"
     ],
     "answer": "“Om vier uur hangt het nieuwe rooster er.”",
     "why": "Even stil, en dan de hele zin. Meer hebben ze niet nodig. Sorry zeggen is netjes, maar dan gaat je tweede begin over wat er misging. Met “het hangt er zo” vertel je verder, maar vier uur heeft dan niemand goed gehoord."
    },
    {
     "q": "Je bent net twee zinnen op weg in je opening. Er komt iemand binnen die zijn stoel over de vloer sleept. Niemand kan je nog verstaan. Je wilt dat de hele groep je begin hoort. Wat doe je?",
     "hint": "Wat hebben de anderen van je eerste zin meegekregen?",
     "options": [
      "Je praat harder door, want de anderen waren wel op tijd",
      "Je wacht tot hij zit en zegt dan je eerste zin opnieuw",
      "Je wacht tot hij zit en vat samen wat hij heeft gemist",
      "Je maakt een grapje over de file en gaat dan verder"
     ],
     "answer": "Je wacht tot hij zit en zegt dan je eerste zin opnieuw",
     "why": "Het lawaai is dan weg, en iedereen hoort je begin in één keer goed. Samenvatten voor de laatkomer is vriendelijk, maar na twee zinnen valt er weinig samen te vatten, en de rest wacht op jou. Een grapje kan, als je daarna toch weer bij je eerste zin begint."
    },
    {
     "q": "Je oefende hardop een praatje van een minuut. In de opname hoor je vijf keer ‘eh’, telkens vlak vóór een nieuwe zin. Morgen open je een overleg. Wat doe je dan anders?",
     "hint": "Op welke plek zit het? Wat zou daar kunnen staan?",
     "options": [
      "Je leert je hele opening uit je hoofd, dan valt er geen gat",
      "Je praat iets sneller door van de ene zin in de andere",
      "Je knoopt je zinnen aan elkaar met ‘en’ of met ‘dus’",
      "Je maakt je zin af en bent stil tot je de volgende hebt"
     ],
     "answer": "Je maakt je zin af en bent stil tot je de volgende hebt",
     "why": "Het gat tussen twee zinnen mag er gewoon zijn; het hoeft alleen geen geluid te maken. Alles uit je hoofd leren lijkt de veilige weg, maar dan heb je geen zin meer over als je er één vergeet."
    },
    {
     "q": "Je opent een overleg. Vlak na je eerste zin vraagt een planner: “Hoe lang gaat dit duren?” Het duurt tot elf uur, dat stond ook in de uitnodiging. Je wilt hem antwoord geven en meteen aan het werk. Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Hij wil iets weten, en jij wilt verder. Waar eindigt jouw antwoord?",
     "options": [
      "“Tot elf uur. Pak een stift, we beginnen met jouw ritten.”",
      "“Tot elf uur. Komt dat uit, of moet je eerder weg?”",
      "“Dat hangt van ons af. Als we doorwerken, gaat het snel.”",
      "“Ik snap dat je het druk hebt, dus ik houd het kort.”"
     ],
     "answer": "“Tot elf uur. Pak een stift, we beginnen met jouw ritten.”",
     "close": "“Tot elf uur. Komt dat uit, of moet je eerder weg?”",
     "why": "Hij weet hoe laat het klaar is, en jullie zijn begonnen. Vragen of het uitkomt is goed als hij de tijd nog niet kon weten. Hier stond die in de uitnodiging, en praat je eerst nog over de duur. Met “ik houd het kort” weet hij nog geen tijd."
    }
   ],
   "practice": [
    {
     "q": "Je zus houdt een toespraak op het feest van jullie ouders. Ze heeft vier eerste zinnen geprobeerd. Met welke is iedereen meteen bij je ouders?",
     "hint": "Over wie gaat de zin?",
     "options": [
      "“Ik ben hier echt niet goed in, maar ik ga het proberen.”",
      "“Kan iedereen mij horen? Ook achterin, bij de bar?”",
      "“Papa kon niet dansen, en mama zei toch ja.”",
      "“Ik ben gevraagd om iets te zeggen, dus bij dezen.”"
     ],
     "answer": "“Papa kon niet dansen, en mama zei toch ja.”",
     "why": "Hier zie je ze meteen staan, dertig jaar geleden, op elkaars tenen. De andere drie gaan over je zus, het geluid of de uitnodiging. Of iedereen haar hoort, vraagt ze vóór ze begint aan iemand bij de bar."
    }
   ],
   "situation": {
    "scene": "Vrijdagmiddag, de kantine van een busbedrijf. Je hebt vijf minuten met twaalf chauffeurs. Het koffieapparaat maalt en je collega zoekt nog een stopcontact. Je nieuws: maandag start het nieuwe rooster, twee weken op proef. Daarna mogen zij zeggen of het blijft.",
    "ask": "Wat doe je voordat je praat? En wat zijn je eerste twee zinnen?",
    "model": "Ik ga staan waar iedereen me ziet, wacht tot het apparaat klaar is en adem uit. Dan kijk ik de chauffeur vooraan aan: “Maandag start het nieuwe rooster, twee weken op proef. Daarna zeggen jullie of het blijft.”",
    "rubric": [
     "Je staat stil en het is stil voordat je begint",
     "Je wacht niet op het scherm",
     "Je twee zinnen zijn spreektaal, met het nieuws voorop"
    ]
   },
   "sayIt": "Welk overleg open jij binnenkort, of waar zeg je als eerste iets? Zeg je eerste zin drie keer hardop, de laatste keer staand.",
   "terms": [
    {
     "term": "vaste start",
     "def": "Elke keer dezelfde vier dingen: staan, uitademen, iemand aankijken, je eerste zin."
    },
    {
     "term": "spreektaal",
     "def": "Zinnen zoals je ze aan tafel zou zeggen, niet zoals je ze in een mail zet."
    }
   ]
  },
  {
   "id": "speak.pressure.blank",
   "gist": "Ben je de draad kwijt, zeg dan je laatste punt opnieuw, spring naar je kernzin of zeg het gewoon.",
   "title": "Als je de draad kwijt bent",
   "pre": [
    {
     "q": "Halverwege je update is je hoofd leeg. Je weet nog wat je net vertelde, maar niet wat er nu komt. Wat probeer je als eerste?",
     "hint": "Wat heb je nog wel, en wat is er weg?",
     "options": [
      "Je zoekt in je hoofd naar de zin die nu had moeten komen",
      "Je begint opnieuw bij het begin, dan kom je er vanzelf",
      "Je gaat door met een later punt dat je nog wel weet",
      "Je zegt in andere woorden nog eens wat je net vertelde"
     ],
     "answer": "Je zegt in andere woorden nog eens wat je net vertelde",
     "why": "Je laatste punt heb je nog, en vaak komt het volgende daar vanzelf achteraan. Zoeken naar de zin die weg is, doet bijna iedereen. Maar dat is nu juist de zin die je niet hebt."
    }
   ],
   "parts": [
    {
     "id": "back",
     "title": "Kijk achterom",
     "teach": [
      "Stuurgroep van een meubelfabriek. Je zegt: “In de spuiterij gaat één op de zes kasten twee keer door de cabine.” En dan niets meer. Vijf gezichten.\n\nZoek niet naar de volgende zin. Pak je laatste punt en zeg het in andere woorden: “Dus elke dag doen ze daar werk dubbel.” Dat heet hier terugpakken. Terwijl jij praat, komt het vervolg vaak vanzelf: o ja, het stof."
     ],
     "why": [
      "Matt Abrahams, docent aan Stanford, raadt dit aan: richt je op wat je net zei, niet op wat er nog moet komen. Dat is zijn advies, geen proef. De zaal hoort alleen een samenvatting."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "core",
     "title": "Of spring naar je kernzin",
     "teach": [
      "Soms is ook je laatste punt weg. Dan heb je nog je kernzin, uit “Je kernzin” bij Wat je zegt: die ene zin die ze moeten onthouden.\n\n“Waar het om gaat: er moet een deur komen tussen de zagerij en de spuiterij.” Je hebt een stuk overgeslagen, en dat weet alleen jij.\n\nWas dat stuk belangrijk, zeg het dan zodra het terugkomt: “Eén ding sloeg ik over.” Risico’s en kosten horen daar altijd bij."
     ],
     "why": [
      "Je kernzin heb je het vaakst geoefend, dus de kans is groot dat je die nog weet. En als je tijd nu op was, hadden ze het belangrijkste gehoord."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "open",
     "title": "Of zeg het gewoon",
     "teach": [
      "“Ik ben even kwijt waar ik was. Een moment.” Je kijkt op je blad, en je gaat verder. Dat is je noodzin. Bedenk hem vooraf, dan hoef je hem niet te verzinnen als je hoofd leeg is.\n\nEén keer zeggen is genoeg. Drie keer sorry duurt langer dan de stilte zelf.\n\nBen je een getal kwijt, gok dan niet. “Dat zoek ik even op” is altijd beter dan een getal dat je later moet terugnemen."
     ],
     "why": [
      "Uit de praktijk: een zaal schrikt minder van de stilte dan van een spreker die ervan schrikt. Met een gewone zin weet iedereen dat het zo verdergaat."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "choose",
     "title": "Welke past bij deze zaal?",
     "model": {
      "id": "speak.pressure.blank.choose",
      "after": 0
     },
     "teach": [
      "Kijk eerst wat je nog hebt, en dan wie er zit.\n\nJe weet je laatste punt nog: terugpakken. Dat kan overal.\nJe weet niets meer, en ze moeten zo iets beslissen: je kernzin.\nHet is al een poos stil en iedereen ziet het: je noodzin. Doen alsof kost dan meer dan één eerlijke zin.\n\nMet drie collega’s kun je ook vragen: “Waar was ik?” In een directiekamer pak je liever eerst je eigen blad."
     ],
     "why": [
      "Een redding die niet bij de zaal past, trekt meer aandacht dan het gat zelf. Mensen vergeten een stilte. Een spreker die van alles probeert, onthouden ze."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Esther praat de directie van de meubelfabriek bij. Ze heeft nog twee minuten, en daarna kiezen ze.\n\nZe heeft verteld dat er stof uit de zagerij op de natte lak komt. Nu wil ze iets zeggen over hoelang de verbouwing duurt, maar ze weet het niet meer: twee dagen of vier? Het staat in haar map. Ze weet nog wel dat ze om 4.000 euro voor een deur komt vragen.",
      "ask": "Wat zegt ze, en wat doet ze met die twee of vier dagen?",
      "reveal": "“Dus het stof komt van hiernaast. Daarom vraag ik jullie vandaag om 4.000 euro voor een deur. Hoelang de verbouwing duurt, zoek ik nu even op, want dan staat de spuiterij stil.”\n\nZe pakt terug, springt naar haar vraag en gokt niet. Het aantal dagen laat ze niet weg: dat willen ze weten voordat ze kiezen.\n\nHad ze een half uur gehad, dan was eerst opzoeken prima geweest."
     },
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Uit je verhaal gehaald",
     "teach": [
      "Nu hardop. Je praat de stuurgroep bij over de spuiterij. De feiten blijven in beeld.\n\nPraat gewoon door. Ergens rond je tweede zin haalt iemand je uit je verhaal. Laat hem uitpraten en kom dan terug: pak je laatste punt op, of ga naar je kernzin. Daarna stelt hij nog één vraag.\n\nNeem je niet op? Tik dan zelf op “Volgende zin”, midden in een zin."
     ],
     "why": [
      "Vaak ben je de draad niet zomaar kwijt. Er gaat een telefoon, er komt koffie. De weg terug oefen je dus het best als je er echt even uit bent, en niet zelf hebt gekozen waar."
     ],
     "voice": {
      "kind": "reply",
      "text": "Eén op de zes kasten gaat twee keer door de spuitcabine. Oorzaak: stof uit de zagerij op natte lak. Voorstel: een deur ertussen, 4.000 euro, in februari. De spuiterij ligt dan twee dagen stil.",
      "lines": [
       "Jullie hebben in de spuiterij meegekeken. Vertel, wat is er aan de hand?",
       "Sorry, mijn telefoon. Dat was de directeur van Zuid. Zo. Waar was je?",
       "Oké. En wat heb je nu van ons nodig?"
      ],
      "cutIn": 15,
      "seconds": 90,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "cameBack",
       "decisionSaid",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat je na een update kunt horen: “Je was even stil, en toen vatte je het samen. Dat was handig.”",
   "recall": [
    {
     "q": "Je legt uit waarom kasten blijven liggen: “’s Ochtends is de lak te koud.” Dan is het leeg in je hoofd. Welke zin helpt je het best weer op gang?",
     "hint": "Welke zin gebruikt iets wat je nog hebt?",
     "options": [
      "“Dus de eerste uren werkt de ploeg met lak die te dik is.”",
      "“Goed, dan ga ik nu door met het tweede onderdeel.”",
      "“Tot zover. Zijn er al vragen over de lak of de kasten?”",
      "“Sorry, gisteren zat dit nog helemaal goed in mijn hoofd.”"
     ],
     "answer": "“Dus de eerste uren werkt de ploeg met lak die te dik is.”",
     "why": "Je zegt hetzelfde punt nog eens, en van dikke lak kom je vanzelf op wat de ploeg dan doet. Vragen stellen geeft je tijd. Blijft het stil, dan sta je er weer net zo, maar nu wacht iedereen ook nog op jou."
    },
    {
     "q": "Je vraagt de directie om een maand proef met nieuwe lak. Halverwege ben je de draad helemaal kwijt. De voorzitter zegt: “Nog één minuut, dan kiezen we.” Wat zeg je?",
     "hint": "Stel dat dit je laatste zin is. Wat moeten ze gehoord hebben?",
     "options": [
      "“Een moment, dan zoek ik even op waar ik gebleven was.”",
      "“Waar het om gaat: ik wil een maand proef met deze lak.”",
      "“Kort nog hoe het begon: de oude lak liet vaak los, en dus…”",
      "“Dan houd ik het hierbij. De rest van de proef mail ik jullie.”"
     ],
     "answer": "“Waar het om gaat: ik wil een maand proef met deze lak.”",
     "why": "Nu kunnen ze kiezen, ook al misten ze een stuk van je verhaal. Opzoeken waar je was is prima als er tijd is, maar hier gaat je laatste minuut dan op aan bladeren. En met het begin van het verhaal weten ze nog niet wat je vraagt."
    },
    {
     "q": "De financieel directeur vraagt hoeveel kasten er per week twee keer door de lakspuiterij gaan. Vanochtend wist je het nog. Het staat ergens in de map die voor je ligt. Ze schrijft mee en heeft het nu nodig. Wat zeg je?",
     "hint": "Wat schrijft ze op, en klopt dat straks nog?",
     "options": [
      "“Ik dacht een stuk of veertig. Het kan er een paar schelen.”",
      "“Dat mail ik je vanmiddag. Dan weet je zeker dat het klopt.”",
      "“Een momentje, dan geef ik je zo meteen het goede getal.”",
      "“Het gaat me nu vooral om de oorzaak, niet om het aantal.”"
     ],
     "answer": "“Een momentje, dan geef ik je zo meteen het goede getal.”",
     "why": "Tien tellen bladeren, en ze heeft het goede getal. Mailen is zorgvuldig, maar waarom wachten op iets wat voor je ligt? “Een stuk of veertig” klinkt voorzichtig, en toch schrijft ze 40 op."
    },
    {
     "q": "Je bent de draad kwijt. Wat past het best bij welk moment? Koppel.",
     "kind": "match",
     "hint": "Vraag je steeds af: wat heb ik nog, en wat ziet de zaal?",
     "pairs": [
      [
       "Je laatste zin weet je nog. Niemand heeft iets gemerkt",
       "Die zin in andere woorden zeggen"
      ],
      [
       "Je weet niets meer, en over een minuut stemmen ze",
       "Meteen naar je kernzin gaan"
      ],
      [
       "Het is al tien tellen stil. Er kijkt iemand bezorgd",
       "“Ik ben het even kwijt” zeggen"
      ]
     ],
     "why": "Heb je je laatste zin nog, dan is die de kortste weg. Is de tijd bijna op, dan gaat de kern voor. En als iedereen het al ziet, is een gewone zin rustiger dan doen alsof."
    },
    {
     "q": "De stuurgroep staat op het punt ja te zeggen tegen je plan. Dan schiet je te binnen wat je oversloeg: de spuiterij ligt er twee dagen door stil. Er is nog één minuut. Wat zeg je?",
     "hint": "Waar zeggen ze nu eigenlijk ja tegen?",
     "options": [
      "“Fijn. Ik mail jullie vandaag nog wat het voor de spuiterij betekent.”",
      "“Voor jullie kiezen, loop ik het hele plan nog een keer met jullie na.”",
      "“Voor de spuiterij heeft het nog wel wat gevolgen, maar dat regel ik.”",
      "“Eén ding sloeg ik over: de spuiterij ligt dan twee dagen stil.”"
     ],
     "answer": "“Eén ding sloeg ik over: de spuiterij ligt dan twee dagen stil.”",
     "why": "Ze horen het voordat ze ja zeggen, in één zin. Mail je het achteraf, dan zeiden ze ja tegen iets wat ze niet wisten. “Wat gevolgen” klinkt eerlijk, maar laat hen raden hoe groot het is, en komen ze er later achter, dan ben je hun vertrouwen kwijt."
    },
    {
     "q": "Er kwam koffie binnen, en je bent uit je verhaal. De voorzitter vraagt: “Waar was je?” Je weet nog dat je het over stof uit de zagerij had. Je was nog niet klaar. Wat zeg je?",
     "hint": "Je hoeft niet het precieze woord te weten waar je stopte.",
     "options": [
      "“Goeie vraag. Weet iemand van jullie dat misschien nog?”",
      "“Bij het stof uit de zagerij. Dat valt hier op de natte lak.”",
      "“Ik was eigenlijk bijna klaar, dus ik laat het hierbij.”",
      "“Ik begin voor de zekerheid nog even bij de zagerij zelf.”"
     ],
     "answer": "“Bij het stof uit de zagerij. Dat valt hier op de natte lak.”",
     "why": "Je pakt je laatste punt op, en je loopt alweer. De zaal om hulp vragen kan prima met een paar collega’s. Maar hier wist je het nog. “Ik laat het hierbij” scheelt een lastige minuut, maar dan hoort niemand wat je nog wilde zeggen."
    }
   ],
   "practice": [
    {
     "q": "Een vriend vertelt een mop: “Loopt een pinguïn een café binnen, gaat aan de bar zitten, en…” Dan is hij even de rest van de mop kwijt. Hoe vertelt hij het best verder?",
     "hint": "Wat was het laatste wat de pinguïn deed?",
     "options": [
      "“Dus die pinguïn zit daar, aan de bar, met zijn korte pootjes…”",
      "“Nou ja, de rest van de mop was heel grappig, geloof me maar.”",
      "“Wacht, ik begin opnieuw. Loopt een pinguïn een café binnen…”",
      "“O, maar ken je die andere al, van die twee politieagenten?”"
     ],
     "answer": "“Dus die pinguïn zit daar, aan de bar, met zijn korte pootjes…”",
     "why": "Hij houdt de pinguïn aan de bar, en ondertussen zoekt hij de clou. Helemaal opnieuw beginnen helpt soms ook, maar dan staat hij straks op precies dezelfde plek stil. De clou is nooit gevonden."
    },
    {
     "q": "Een paar collega’s bedenken vooraf een zin voor als ze tijdens een presentatie de draad kwijt zijn. Met welke zinnen kunnen ze goed verder? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Zeg de zin hardop. Weet de zaal daarna dat het zo verdergaat?",
     "options": [
      "“Even mijn blad erbij, dan ga ik verder.”",
      "“Sorry, wat vervelend. Sorry. Dit heb ik anders niet, echt sorry.”",
      "“Mijn verhaal ging harder dan ik. Een tel, ik haal het in.”",
      "“Goed, het belangrijkste punt hebben jullie nu wel gehoord.”",
      "“Ik kijk even waar ik was. Zo, daar zijn we weer.”"
     ],
     "answers": [
      "“Even mijn blad erbij, dan ga ik verder.”",
      "“Mijn verhaal ging harder dan ik. Een tel, ik haal het in.”",
      "“Ik kijk even waar ik was. Zo, daar zijn we weer.”"
     ],
     "why": "Deze drie zeggen kort wat er is, en dat je verdergaat. Een beetje humor mag, als het bij je past. Drie keer sorry maakt het gat groter. En met “het belangrijkste hebben jullie wel gehoord” stop je, terwijl je alleen even moest zoeken."
    }
   ],
   "situation": {
    "scene": "Stuurgroep van de meubelfabriek, vijf mensen. Je zei net: “Op donderdag wacht de vrachtwagen op de laatste kast.” Nu weet je niets meer. Wat je komt vragen, weet je wel: vanaf maart op donderdag een uur eerder stoppen met zagen. Er zijn nog vijf minuten, en niemand heeft iets gemerkt.",
    "ask": "Wat zeg je, in drie zinnen?",
    "model": "“Dus elke donderdag staat er een chauffeur te wachten tot wij klaar zijn. Daarom vraag ik jullie om op donderdag een uur eerder te stoppen met zagen. Dat kan vanaf maart.”",
    "rubric": [
     "Je eerste zin herhaalt je laatste punt in andere woorden",
     "Je komt uit bij wat je vraagt, met de datum erbij",
     "Je zegt geen sorry: niemand had iets gemerkt"
    ]
   },
   "sayIt": "Verzin je eigen noodzin, eentje die bij je past. Zeg hem drie keer hardop, zo gewoon mogelijk.",
   "terms": [
    {
     "term": "terugpakken",
     "def": "Je laatste punt in andere woorden zeggen, tot het volgende weer komt."
    },
    {
     "term": "noodzin",
     "def": "Een zin die je vooraf bedenkt voor als je niets meer weet."
    }
   ]
  },
  {
   "id": "speak.pressure.longday",
   "gist": "Geef je voorbereiding aan het moment dat je niet kunt overdoen, en sluit elk moment af voor het volgende begint.",
   "title": "Een dag met drie grote momenten",
   "pre": [
    {
     "q": "Je MT-update ging slecht. Over een kwartier zit je bij een nieuwe klant. In je hoofd speel je het MT nog eens af. Je wilt straks met je aandacht bij de klant zijn. Wat doe je met dat kwartier?",
     "hint": "Wat kun je in een kwartier afmaken, en wat niet?",
     "options": [
      "Je gaat na waar het misging, zodat je er straks van leert",
      "Je belt je projectleider om te vragen hoe het overkwam",
      "Je schrijft op wat je nog moet doen, en leest je eerste zin",
      "Je zet het uit je hoofd, want de klant weet er niets van"
     ],
     "answer": "Je schrijft op wat je nog moet doen, en leest je eerste zin",
     "why": "Dat past in een kwartier: het MT staat op papier, en je bent al een beetje bij de klant. Leren van wat misging is waardevol, vanavond. En “uit je hoofd zetten” lukt beter als het ergens anders staat."
    }
   ],
   "parts": [
    {
     "id": "weigh",
     "title": "Welk moment telt het zwaarst?",
     "teach": [
      "Morgen: negen uur het MT, twaalf uur een kennismaking bij een chocoladefabriek, half acht je hockeyteam. Vanavond heb je één uur om je voor te bereiden.\n\nHet MT voelt het grootst, want daar zitten de hoogste mensen. Vraag iets anders: wat kan ik later niet meer overdoen? Het MT zie je over twee weken weer. De fabriek kiest morgen of ze met je verdergaat. Dat is je zwaarste moment, en daar gaat het meeste van je uur heen.",
      "Staan er twee zware momenten op één dag, kijk dan of er een weg kan. Een update kan een collega soms doen. Een gesprek kan soms een dag later.\n\nVraag dat de dag ervoor, met een reden: “Ik wil bij allebei scherp zijn.” Om elf uur op de dag zelf is het een afzegging."
     ],
     "why": [
      "Een zaal met directeuren voelt zwaar, ook als er weinig op het spel staat. Zonder die vraag gaat je uur naar de mensen voor wie je het meest gespannen bent.",
      "Uit de praktijk: wie alles zelf wil doen op een volle dag, doet meestal het laatste half. En het laatste is niet altijd het minst belangrijk."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "fixed",
     "title": "Wat ligt vast, wat blijft los?",
     "model": {
      "id": "speak.pressure.longday.fixed",
      "after": 0
     },
     "teach": [
      "Drie verhalen woord voor woord leren lukt niet in een uur. Het hoeft ook niet.\n\nSchrijf per moment twee zinnen uit: je eerste, en de zin waarin je om iets vraagt. Daartussen zijn een paar woorden genoeg.\n\nLaat los wat van de ander afhangt. Antwoorden op vragen die nog niemand heeft gesteld, klinken als een band. En een praatje voor je team mag best kraken."
     ],
     "why": [
      "De eerste zin zeg je als de spanning hoog is. De vraag is de zin waar het om draait. Daartussen vind je je woorden wel, want je kent de inhoud."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "close",
     "title": "Zet er een punt achter",
     "model": {
      "id": "speak.pressure.longday.close",
      "after": 0
     },
     "teach": [
      "Het MT is voorbij, maar in je hoofd loopt het nog door. Had ik dat anders moeten zeggen? Straks zit je bij de klant met een half hoofd.\n\nPak een minuut en schrijf een sluitbriefje, drie regels:\n1. Wat moet ik hier nog doen?\n2. Wanneer doe ik dat?\n3. Waar begin ik dan?\n\nVouw het op, stop het weg, en lees de eerste zin van het volgende moment."
     ],
     "why": [
      "In twee proeven schreven studenten bij een onderbreking kort op hoe ze straks verder zouden gaan. Hun volgende taak ging daarna beter (Leroy en Glomb, 2018). Dat was bureauwerk, geen spreken."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "repair",
     "title": "Moet dit nu, of vanavond?",
     "model": {
      "id": "speak.pressure.longday.repair",
      "after": 0
     },
     "teach": [
      "Een slecht moment vraagt twee dingen, en die haal je makkelijk door elkaar.\n\nIets rechtzetten voor een ander kan haast hebben. Rekent er vandaag iemand met jouw foute getal, dan bel je nu: één zin, het goede getal, klaar.\n\nIets rechtzetten voor jezelf kan wachten: hoe je overkwam, wat je had willen zeggen. Doe dat vanavond of morgen. Hoe, staat in Projecten, in “Jezelf leiden”."
     ],
     "why": [
      "Vlak na een slecht moment voelt alles dringend. De vraag “wie heeft hier vandaag last van?” haalt de twee uit elkaar."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Esther werkt voor een verhuurder van zorgbedden. Om negen uur zei ze in het MT dat er 14 bedden terugkomen. Een directeur lachte: “Dat zei je vorige maand ook.” Ze werd rood en praatte te snel door.\n\nOm kwart over tien ziet ze in haar map dat het er 40 zijn. Theo, de planner, regelt om twaalf uur de vrachtwagens. Om elf uur heeft ze een klant.",
      "ask": "Wat doet ze vóór elf uur, en wat bewaart ze?",
      "reveal": "Nu: ze belt Theo. “Het zijn er 40, niet 14. Kun je daar de wagens op regelen?” Ze stuurt het MT dezelfde zin.\n\nVoor vanavond: de opmerking van de directeur, het rode hoofd, en hoe die 14 in haar verhaal kwam. Dat staat op haar sluitbriefje.\n\nWat ze niet doet: in dat bericht aan het MT ook nog uitleggen waarom ze zo snel praatte. Daar rijdt geen vrachtwagen anders van."
     },
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "switch",
     "title": "Van het ene naar het andere",
     "teach": [
      "Nu hardop, twee gesprekken achter elkaar. Eerst je collega in de gang: hij begint over je slechte MT. Houd het kort en eerlijk, en rond het af.\n\nTik dan verder. Je zit meteen bij de klant. Neem een adem, en begin bij hen, niet bij je ochtend."
     ],
     "why": [
      "De klant krijgt anders de spreker die je tegen het MT had willen zijn: te fel, of te voorzichtig. Hij weet van niets, en dat is prettig voor jullie allebei."
     ],
     "voice": {
      "kind": "reply",
      "text": "Het MT: je noemde een fout getal. De planner heeft het goede getal al. De klant: een chocoladefabriek. De ene ploeg haalt meer dan de andere, en niemand weet waarom. Jij wilt eerst twee dagen meekijken.",
      "lines": [
       "Zo, dat was geen lekker MT, hè? Wat gebeurde er nou met dat getal?",
       "Welkom! Wij kennen jou nog niet. Vertel eens, wat zou je hier als eerste doen?"
      ],
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "thenQuiet",
       "coreFirst",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "three",
     "title": "Drie keer beginnen",
     "teach": [
      "Neem je drie openingen achter elkaar op, elk één of twee zinnen. Laat er steeds een paar tellen stilte tussen, en doe dan iets kleins: ga anders staan, of draai je om.\n\nLuister terug. Klinkt elke opening alsof hij voor díé mensen is? Of hoor je drie keer het MT?"
     ],
     "why": [
      "Op een lange dag schuiven je zinnen in elkaar: aan het eind praat je tegen je team over ‘drie punten’. In een opname hoor je dat meteen."
     ],
     "voice": {
      "kind": "free",
      "text": "Negen uur, het MT: er komen 40 bedden terug, en je wilt een extra wagen. Twaalf uur, de fabriek: je wilt eerst twee dagen meekijken. Half acht, je team: vanavond oefenen jullie de strafcorner.",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "coreFirst",
       "clearEnd",
       "calmPace"
      ],
      "compare": "previous"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat een ervaren collega je kan zeggen: “Je volgende klant was niet bij je vorige overleg.”",
   "recall": [
    {
     "q": "Vanavond heb je één uur. Morgen geef je het MT je tweewekelijkse update, spreek je een klant die daarna een bureau kiest, en stel je een collega voor. Het MT maakt je het zenuwachtigst. Waar gaat je meeste tijd heen?",
     "hint": "Stel dat het tegenvalt. Welk moment krijg je later weer?",
     "options": [
      "Naar de cijfers voor het MT en de vragen die ze gaan stellen",
      "Naar je eerste zin bij de klant en wat je hem wilt vragen",
      "Naar drie blokken van twintig minuten, één per moment",
      "Naar het voorstellen van je collega, want dat moet uit je hoofd"
     ],
     "answer": "Naar je eerste zin bij de klant en wat je hem wilt vragen",
     "why": "Het MT zie je over twee weken weer, de klant heeft dan al gekozen. Zenuwen zeggen hoe spannend iets voelt, niet wat er op het spel staat. Gelijk verdelen past als de drie momenten even zwaar wegen, en dat is hier niet zo."
    },
    {
     "q": "Over twintig minuten spreek je een nieuwe klant. Je wilt vragen of je een ochtend mag komen meekijken. Alleen zinnen waarvan je zeker weet dat je ze zo gaat zeggen, schrijf je woord voor woord op. Welke zijn dat? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Bij welke zinnen mag je niet hoeven zoeken?",
     "options": [
      "Je uitleg over wat je tijdens zo’n ochtend doet",
      "De zin waarmee je begint",
      "De grap over de vrachtwagens op de weg hierheen",
      "Je antwoord als hij misschien naar de prijs vraagt",
      "De zin waarin je vraagt of je mag komen meekijken"
     ],
     "answers": [
      "De zin waarmee je begint",
      "De zin waarin je vraagt of je mag komen meekijken"
     ],
     "why": "Je eerste zin en je vraag komen er zeker, en juist daar wil je niet zoeken. Of en hoe hij naar de prijs vraagt weet je niet, dus onthoud alleen het bedrag. Je uitleg hangt af van wat hij wil weten. En een grap die je opleest, is niet leuk meer."
    },
    {
     "q": "Over acht minuten heb je een klant. Vóór vijf uur moet je de directeur een getal sturen. Dat uitzoeken kost een half uur. Het blijft door je hoofd gaan, maar straks heeft de klant je aandacht nodig. Wat doe je?",
     "hint": "Wat past er in acht minuten, en wat raakt je hoofd kwijt?",
     "options": [
      "Je begint vast met uitzoeken, dan is het straks minder werk",
      "Je vraagt de klant om een half uur later te beginnen",
      "Je onthoudt het goed en leest alvast je eerste zin door",
      "Je schrijft op dat je het om drie uur uitzoekt"
     ],
     "answer": "Je schrijft op dat je het om drie uur uitzoekt",
     "why": "Met een tijd en een begin op papier hoef je het niet meer vast te houden, en je haalt vijf uur ruim. Vast beginnen voelt nuttig, maar dan loop je halverwege een som bij de klant naar binnen. Onthouden is juist wat je hoofd al de hele tijd doet."
    },
    {
     "q": "Tien uur. Je noemde in het MT 6 pallets waar het er 60 zijn. De inkoper bestelt om elf uur. Je schaamt je ook, want je praatte veel te snel. Je hebt nu vijf minuten. Wat doe je?",
     "hint": "Wie heeft hier om elf uur last van?",
     "options": [
      "Je belt de inkoper: “Het zijn er 60, niet 6.”",
      "Je mailt de inkoper dat er een getal niet klopte",
      "Je zoekt eerst uit hoe die 6 in je verhaal kwam",
      "Je belt je projectleider om samen te kijken wat nu slim is"
     ],
     "answer": "Je belt de inkoper: “Het zijn er 60, niet 6.”",
     "why": "Om elf uur gaat er anders een foute bestelling uit. Uitzoeken hoe het kwam is nodig, maar dat kan na elf uur ook. Met “er klopte een getal niet” weet de inkoper nog niet wat hij moet bestellen. Je projectleider bel je hierna."
    },
    {
     "q": "Je komt net van een slecht MT. De nieuwe klant vraagt bij de deur: “Drukke ochtend gehad?” Je wilt niet liegen, en je wilt het over hen hebben. Wat zeg je?",
     "hint": "Waar gaat het gesprek over na jouw zin?",
     "options": [
      "“Pittig. Ik noemde in het MT een paar foute getallen.”",
      "“Nee hoor, heel rustig. Ik was vanochtend al vroeg klaar.”",
      "“Best vol, ja. Ik ben vooral benieuwd naar jullie ploegen.”",
      "“Ja, dus vergeef me als ik na dat MT nog wat moe ben.”"
     ],
     "answer": "“Best vol, ja. Ik ben vooral benieuwd naar jullie ploegen.”",
     "why": "Het klopt, en je bent meteen bij hen. “Pittig” is ook waar, maar dan vraagt hij door en begint jullie eerste gesprek met jouw getallen. En wie zegt dat hij moe is, laat de klant een uur lang opletten of dat te merken is."
    },
    {
     "q": "Je luistert je drie openingen terug. Bij het MT en bij de klant klinkt het goed. Tegen je hockeyteam zeg je: “Ik neem jullie mee in drie punten.” Wat verander je?",
     "hint": "Wat gaan zij over vijf minuten doen?",
     "options": [
      "Je schrijft ook deze opening woord voor woord uit",
      "Je begint bij wat jullie zo op het veld gaan doen",
      "Je maakt er twee punten van, want het is al laat",
      "Je zegt dat je een lange dag had en het kort houdt"
     ],
     "answer": "Je begint bij wat jullie zo op het veld gaan doen",
     "why": "“We oefenen de strafcorner” is van hen. “Drie punten” is van het MT, en twee punten ook. Dat je een lange dag had, begrijpt iedereen, maar dan opent de avond met jouw dag en niet met hun training."
    }
   ],
   "practice": [
    {
     "q": "Een ober laat bij tafel vier een kom soep vallen. Het is opgeruimd. Dan loopt hij naar tafel vijf, waar ze alles zagen. Hij wil dat hun avond niet over de soep gaat. Waarmee begint hij?",
     "hint": "Waarvoor zijn de mensen aan tafel vijf gekomen?",
     "options": [
      "“Sorry van daarnet. Ik schrok er zelf ook behoorlijk van.”",
      "“Eén momentje nog, ik moet hier even van bijkomen.”",
      "“Jullie nemen zeker geen soep? Dat zou ik begrijpen.”",
      "“Goedenavond. Hebben jullie al iets lekkers gezien?”"
     ],
     "answer": "“Goedenavond. Hebben jullie al iets lekkers gezien?”",
     "why": "Tafel vijf heeft honger. Voor hen begint de avond nu. Het grapje over soep is leuk als zij erover beginnen; opent hij ermee, dan neemt hij tafel vier mee naar tafel vijf."
    },
    {
     "q": "Het is elf uur, en je had een rommelige ochtend. Om kwart over elf begint je volgende afspraak. Drie dingen zitten nog in je hoofd. Wat doe je met elk ervan?",
     "kind": "match",
     "hint": "Vraag bij elk ding: wie heeft hier last van, en wanneer?",
     "pairs": [
      [
       "Een monteur rijdt om twaalf uur naar het adres dat jij fout doorgaf",
       "Nu bellen"
      ],
      [
       "Je beloofde de directeur een lijst vóór vijf uur",
       "Opschrijven, met een tijd erbij"
      ],
      [
       "Iemand zuchtte toen jij begon te praten",
       "Tot vanavond laten liggen, als je het dan nog weet"
      ]
     ],
     "why": "De monteur staat straks voor de verkeerde deur, dus die bel je nu. De lijst kan nog even wachten, als je maar opschrijft wanneer je hem maakt. En die zucht? Misschien had zijn trein vertraging. Daar hoef je nu niets mee."
    }
   ],
   "situation": {
    "scene": "Half twaalf. In het MT van de beddenverhuurder viel de directeur je drie keer in de rede, en je sloeg de vraag om een extra wagen over. Die wagen is pas voor volgende maand. Om twaalf uur zit je bij de chocoladefabriek. Je collega vraagt in de lift: “Ga je hem nu nog bellen over die wagen?”",
    "ask": "Wat zeg je tegen je collega? En wat is je eerste zin bij de fabriek?",
    "model": "“Nee, dat kan morgen. Ik heb opgeschreven dat ik hem om negen uur bel.” En bij de fabriek: “Fijn dat ik mag komen kijken. Ik wil graag eerst weten wat jullie zelf al hebben gezien bij de twee ploegen.”",
    "rubric": [
     "Je ziet dat de wagen niet vandaag hoeft",
     "Er staat een tijd bij wat je nog moet doen",
     "Je eerste zin bij de fabriek gaat over hen"
    ]
   },
   "sayIt": "Kijk naar je agenda van deze week. Welk moment kun je niet overdoen? Zeg hardop de eerste zin die je daar wilt zeggen.",
   "terms": [
    {
     "term": "zwaarste moment",
     "def": "Het moment van de dag dat je later niet kunt overdoen. Daar gaat de meeste voorbereiding heen."
    },
    {
     "term": "sluitbriefje",
     "def": "Drie regels om een moment af te sluiten: wat nog, wanneer, en waar begin ik dan."
    }
   ]
  },
  {
   "id": "speak.pressure.choice",
   "gist": "Heb je nog geen mening, kies dan toch: eerst je keuze, dan één reden, en stop.",
   "title": "Begin met je keuze",
   "pre": [
    {
     "q": "Bij de koffie vraagt een collega: “Teams-gesprek of even langslopen, voor die vraag aan inkoop?” Het maakt je eigenlijk niet uit, en je collega wil nu door. Wat zeg je?",
     "hint": "Wat heeft je collega na jouw antwoord nog te doen?",
     "options": [
      "“Daar moet ik even over nadenken, goed?”",
      "“Allebei kan, wat vind jij zelf handig?”",
      "“Een gesprek is snel, maar langs is persoonlijk.”",
      "“Langslopen, dan heb je meteen antwoord.”"
     ],
     "answer": "“Langslopen, dan heb je meteen antwoord.”",
     "why": "Je collega kan nu opstaan. “Wat vind jij zelf handig?” klinkt vriendelijk, maar de keuze ligt weer bij hem. Twee voordelen naast elkaar zetten is nadenken dat hij moet afwachten."
    }
   ],
   "parts": [
    {
     "id": "choose",
     "title": "Kies, ook zonder mening",
     "teach": [
      "In de lift vraagt de locatiemanager: “Morgen rondlopen, of donderdag?” Je hebt geen voorkeur, en op de derde stapt hij uit.\n\nKies toch. “Donderdag.” Dat is je eerste keuze: wat je nu kiest als beide goed zijn. Geen “maakt mij niet uit” en geen rondje voor en tegen. Hij heeft iets aan een dag, niet aan je twijfel.\n\nKlopt het later niet, dan verzet je hem gewoon."
     ],
     "why": [
      "Matt Abrahams, docent aan Stanford, geeft zijn studenten een raad die vreemd klinkt: mik op gewoon, dan wordt het beter (masterclass, Stanford GSB). Wie de beste zin zoekt, zegt er vaak geen."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "reason",
     "title": "Eén reden, en stop",
     "teach": [
      "Na je keuze komt één reden, in één adem. Kies een reden die de ander merkt.\n\n“Donderdag, dan staat de nachtploeg er ook.”\n\nDaarna hou je je mond. Een tweede reden klinkt als een verdediging, en een derde als twijfel. Wil hij meer weten, dan vraagt hij het.\n\nDeze volgorde ken je van “Je antwoord in de eerste zin”, bij Structuren. Nieuw is dat je hier kiest voordat je het zeker weet."
     ],
     "why": [
      "Uit de praktijk: wie drie redenen geeft, krijgt een reactie op de zwakste. Met één reden weet de ander precies waar hij op in kan gaan."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "enough",
     "title": "Goed genoeg, of niet",
     "model": {
      "id": "speak.pressure.choice.enough",
      "after": 0
     },
     "teach": [
      "Voor een rondleiding, een dag of een lettertype is goed genoeg echt genoeg. Je kunt het morgen nog omdraaien.\n\nAnders is het bij geld of iemands baan. Dan kies je niet uit je hoofd. Zeg wel wanneer je kiest: “Dat wil ik eerst narekenen. Vrijdag om tien uur hoor je het.”\n\nZiet iemand gevaar, dan is er niets te kiezen: je meldt het meteen aan de ploegchef."
     ],
     "why": [
      "De toets is simpel: kun je het morgen nog terugdraaien, en wie betaalt als het fout gaat? Is het terug te draaien en kost een fout bijna niets, kies dan nu."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Een collega van inkoop steekt haar hoofd om de deur: “Dozen van de oude of de nieuwe leverancier, voor de proefzending van vijftig stuks?”\n\nJij: “De nieuwe, dan zien we meteen of zijn dozen de rit overleven.”\n\nTien minuten later vraagt ze: “En voor het hele jaarcontract?”\n\n“Dat kies ik niet hier in de deuropening. Donderdag na de proef geef ik je mijn advies.”\n\nDe eerste keuze kost vijftig dozen. De tweede kost een jaar."
     },
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Snelvuur: vijf vragen",
     "teach": [
      "Nu een ronde Snelvuur: vijf vragen, tien seconden per vraag. Begin steeds met je antwoord of je keuze, geef als er tijd is één reden, en stop. Een half antwoord dat op tijd komt, telt. Een mooi antwoord dat niet komt, telt niet.\n\nMaak elk antwoord af, ook als je halverwege een beter antwoord bedenkt."
     ],
     "why": [
      "Tien seconden is te kort om te twijfelen. Precies daarom oefen je ermee: in de lift krijg je ook niet meer."
     ],
     "drill": {
      "id": "rapid",
      "promptId": "rapid:r02"
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "Wat een drukke manager je kan zeggen: “Fijn. Een antwoord. Nu kan ik verder.”",
   "recall": [
    {
     "q": "De locatiemanager vraagt in de gang: “Zet je de resultaten op het bord of in een mail?” Je hebt er niet over nagedacht. Je kunt het morgen nog veranderen. Hij heeft haast. Wat zeg je?",
     "hint": "Wat hoort hij in je eerste woorden?",
     "options": [
      "“Dat hangt ervan af wie de resultaten leest.”",
      "“Op het bord. Daar loopt de ploeg elke dag langs.”",
      "“Goed punt, daar kom ik morgenochtend op terug.”",
      "“Wat jij handig vindt. Ik kan allebei prima doen.”"
     ],
     "answer": "“Op het bord. Daar loopt de ploeg elke dag langs.”",
     "why": "Je kiest eerst en geeft één reden. “Dat hangt ervan af wie de resultaten leest” is verstandig, maar hij hoort niets waar hij mee verder kan. Uitstellen past niet: je kunt het morgen nog omdraaien."
    },
    {
     "q": "Een collega regelt het eten voor een training en vraagt: “Broodjes of soep?” Jij kiest soep. Ze wil het nu bestellen, zonder er nog over door te praten. Welk antwoord geef je het best?",
     "hint": "Hoeveel heeft iemand nodig om hierover te gaan twijfelen?",
     "options": [
      "“Soep. Ik heb er even over nagedacht en afgewogen.”",
      "“Soep. Warm, goedkoop en sneller te regelen.”",
      "“Soep. Al kan broodjes ook, als jij dat liever hebt.”",
      "“Soep. Iedereen komt koud van de vloer.”"
     ],
     "answer": "“Soep. Iedereen komt koud van de vloer.”",
     "why": "Eén reden die ze meteen herkent, en ze kan bestellen. Met drie redenen geef je haar drie dingen om over te praten: is soep wel goedkoper? Dat past als ze nog twijfelt. En met “broodjes kan ook” moet ze toch weer zelf kiezen."
    },
    {
     "q": "Sommige dingen kun je op het werk meteen kiezen, omdat je het morgen nog kunt veranderen. Voor andere neem je eerst tijd. Voor welke keuzes neem je eerst tijd? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Wat is morgen nog makkelijk terug te draaien, en wie betaalt als het fout gaat?",
     "options": [
      "Je keuze voor de kleur van de rekstickers",
      "Of de tijdelijke kracht na januari mag blijven",
      "Een dag voor de rondleiding door de hal",
      "Een nieuwe machine van 200.000 euro laten bestellen",
      "Welke van de twee koffiezaken voor het ontbijt"
     ],
     "answers": [
      "Of de tijdelijke kracht na januari mag blijven",
      "Een nieuwe machine van 200.000 euro laten bestellen"
     ],
     "why": "Daar gaat het om iemands baan en om veel geld. Bij de stickers, de rondleiding en het ontbijt kun je morgen anders kiezen. Kiezen uit je hoofd scheelt daar tijd."
    },
    {
     "q": "Drie vragen op het werk. Wat zeg je bij elk ervan op dat moment?",
     "kind": "match",
     "hint": "Vraag je steeds af: kan ik dit morgen nog omdraaien?",
     "pairs": [
      [
       "“Zaal A of zaal B voor de kick-off?”",
       "“Zaal B, dichter bij de koffie.”"
      ],
      [
       "“Schrap je die functie in het nieuwe plan?”",
       "“Dat hoor je maandag, met de cijfers erbij.”"
      ],
      [
       "“Ik zie een losse kabel over het looppad.”",
       "“Loop eromheen. Ik haal nu de ploegchef.”"
      ]
     ],
     "why": "De zaal is klein en omkeerbaar. Een functie raakt iemands baan. Een losse kabel over een looppad is gevaar: daar valt niets te kiezen, dat meld je meteen."
    },
    {
     "q": "Je oefent met collega’s om snel te antwoorden: je krijgt een vraag en hebt tien seconden. De vraag is: “Wat zou je veranderen aan je werkplek?” Na vier seconden heb je nog niets. Wat doe je?",
     "hint": "Wat kun je wél zeggen met zes seconden over?",
     "options": [
      "Je wacht tot je het beste antwoord weet",
      "Je zegt: “Lastig, daar zou ik lang over kunnen praten”",
      "Je noemt het eerste wat je ziet, met één reden",
      "Je vraagt of je die vraag mag overslaan"
     ],
     "answer": "Je noemt het eerste wat je ziet, met één reden",
     "why": "Je oefent hier om op tijd iets te kiezen, en een klein antwoord is ook een antwoord. Zeggen dat het lastig is kost je de seconden die je nog had. Wachten op het beste antwoord ook, en dan is je tijd om."
    }
   ],
   "practice": [
    {
     "q": "Een vriend wil een nieuwe fiets en vraagt: “Zwart of groen?” Jij vindt ze allebei best. Hij twijfelt al een half uur en wil weten wat jij zou doen. Wat zeg je?",
     "hint": "Waar heeft hij na je antwoord iets aan?",
     "options": [
      "“Allebei mooi, wat staat jou beter?”",
      "“Zwart is rustig, groen valt meer op, dus tja.”",
      "“Groen, dan zie je hem terug in de stalling.”",
      "“Dat is persoonlijk, daar kan ik niets over zeggen.”"
     ],
     "answer": "“Groen, dan zie je hem terug in de stalling.”",
     "why": "Een fiets vraagt om een keuze die je snel geeft, met één reden. Twee eigenschappen naast elkaar leggen laat hem met dezelfde vraag staan."
    }
   ],
   "situation": {
    "scene": "De teamleider vraagt op de gang: “Die uitleg van morgen, doe je die in de kantine of aan de lijn?” Het gaat om tien minuten. Jij hebt er nog niet over nagedacht.",
    "ask": "Wat zeg je? Twee zinnen.",
    "model": "“Aan de lijn. Dan kan ik aanwijzen wat ik bedoel.”",
    "rubric": [
     "Je begint met je keuze",
     "Je geeft precies één reden",
     "Je stopt, zonder je keuze in te trekken"
    ]
   },
   "sayIt": "Welke kleine vraag krijg je deze week vaker dan eens? Zeg hardop je keuze en je reden, in één adem.",
   "terms": [
    {
     "term": "eerste keuze",
     "def": "De keuze die je nu maakt als twee opties allebei goed zijn, zodat de ander verder kan."
    },
    {
     "term": "goed genoeg",
     "def": "Kiezen zonder lang afwegen, als je het morgen nog kunt omdraaien."
    }
   ]
  },
  {
   "id": "speak.pressure.holding",
   "gist": "Koop eerlijk tijd met een korte stilte of de kern van de vraag in je eigen woorden, en niet met een compliment.",
   "title": "Drie seconden, dan een zin",
   "pre": [
    {
     "q": "Een planner vraagt: “Kunnen we die levering toch op vrijdag krijgen?” Je hebt een paar tellen nodig om het na te gaan. Wat doe je eerst?",
     "hint": "Wat geeft jou tijd en haar ook iets?",
     "options": [
      "Je zegt: “Wat een goede vraag, daar ben ik blij mee”",
      "Je zegt: “Of het vrijdag nog lukt. Even kijken, hoor”",
      "Je begint te praten en ziet wel waar je uitkomt",
      "Je zegt: “Vrijdag? Je hoort het morgen van mij”"
     ],
     "answer": "Je zegt: “Of het vrijdag nog lukt. Even kijken, hoor”",
     "why": "Zij hoort dat je haar vraag snapt, en jij hebt een paar tellen. Een compliment over de vraag zegt niets, en tot morgen wachten is lang voor een paar tellen denken. Meteen beginnen levert vaak een antwoord op dat je moet terugnemen."
    }
   ],
   "parts": [
    {
     "id": "silence",
     "title": "Stil mag, maar niet leeg",
     "teach": [
      "Twee tellen stil na een vraag kende je al van “Stilte als instrument”. Nu komt de zin erachter. Stilte alleen kan op vastlopen lijken, zeker als iedereen kijkt.\n\nKijk de vrager aan, adem uit, en zeg een wachtzin: een korte, eerlijke zin waarmee je zegt wat je doet. “Even kijken waar ik begin.” Of: “Daar denk ik even over na.”\n\nMeer is het niet. Een wachtzin die lang duurt, is zelf een antwoord zonder inhoud."
     ],
     "why": [
      "Mensen antwoorden snel. Bij ja-neevragen in tien talen begon het antwoord gemiddeld na ongeveer een vijfde seconde (Stivers en collega’s, 2009). Daardoor voelt drie seconden als een eeuw, vooral voor jou."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "core",
     "title": "Zeg de kern terug",
     "teach": [
      "Je kunt de vraag ook zelf herhalen, in je eigen woorden en korter: “Of we vrijdag nog kunnen afvullen, bedoel je dat?” Dat heet hier de vraag teruggeven.\n\nJe wint een paar tellen, en je controleert meteen of je het goed begreep. Daarna antwoord je op die vraag, niet op een makkelijkere.\n\nBij een vraag die je al helder is, sla je dit over. Terugzeggen wat overduidelijk was, klinkt als rekken."
     ],
     "why": [
      "Abrahams vertelt dat hij terugzegt wat een ander zei om te checken of hij het goed heeft, en dat dat niet hetzelfde is als het ermee eens zijn (masterclass, Stanford GSB)."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "praise",
     "title": "Geen compliment voor de vraag",
     "model": {
      "id": "speak.pressure.holding.praise",
      "after": 0
     },
     "teach": [
      "“Goede vraag.” Iedereen kent die zin, en de ander weet dat je tijd koopt. Na de derde keer klinkt hij als een tic. En wie de vraag eerst goed noemt, kan de volgende vraag moeilijk anders noemen.\n\nZeg liever wat je doet: “Ik zoek even het juiste voorbeeld.” Of noem de kern. Is de vraag echt iets nieuws voor je, zeg dan waarom: “Daar had ik nog niet aan gedacht.”"
     ],
     "why": [
      "Uit de praktijk: “Daar had ik nog niet aan gedacht” is wel eerlijk, want het zegt iets over jou. “Goede vraag” zegt iets over de vraag, en dat had niemand gevraagd."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Planner Marleen van een brouwerij vraagt in het overleg: “En wat vindt onze adviseur?”\n\nJij kijkt haar aan en ademt uit. “Jullie vraag is of de afvulplanning op vrijdag vast kan liggen. Ik denk even na.”\n\nTwee tellen. Dan: “Vast tot donderdag twaalf uur, daarna alleen nog bij storing. Dat probeer ik eerst twee weken.”\n\nGeen lof, wel de kern, en daarna een antwoord."
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "theirs",
     "title": "Als de ander niets zegt",
     "teach": [
      "Jij gaf antwoord. De directeur zegt: “Hm.” En dan niets.\n\nDe neiging is om door te praten. Doe dat niet. Wacht een paar tellen. Komt er niets, stel dan één open vraag: “Waar twijfel je aan?” Daarna ben je weer stil.\n\nEen stilte van de ander kan betekenen dat hij het er niet mee eens is, maar ook dat hij rekent. Dat weet je pas als je het vraagt."
     ],
     "why": [
      "In een proef keken mensen naar een video van een gesprek met vier seconden stilte erin. Zonder de stilte te merken voelden ze zich meer afgewezen (Koudenburg, Postmes en Gordijn, 2011). Dat gevoel is dus geen bewijs."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "reply",
     "title": "Aan de brouwtafel",
     "teach": [
      "Nu hardop. Je praat met de planner van de brouwerij, en de feiten blijven in beeld. Wacht na elke zin van de ander twee tellen, en begin dan met een wachtzin of met de kern van de vraag.\n\nDe laatste zin van de ander is geen vraag. Wacht, en stel er zelf een.\n\nDe app laat daarna zien hoe lang je telkens wachtte."
     ],
     "why": [
      "Drie seconden wachten voelt pas normaal als je het een keer hebt gehoord. Uit de opname blijkt meestal dat het korter klonk dan het voelde."
     ],
     "voice": {
      "kind": "reply",
      "text": "Je keek twee dagen mee bij de brouwerij. De afvulplanning verandert vaak op vrijdagmiddag. De mensen aan de lijn horen dat pas maandag.",
      "lines": [
       "Jij hebt naar onze planning gekeken. Wat valt je op?",
       "En hoeveel uur kost ons dat per maand, denk je?",
       "Hm."
      ],
      "seconds": 90,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "twoCounts",
       "thenQuiet",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "Wat je na een overleg kunt horen: “Je wachtte even, en toen was het ook raak.”",
   "recall": [
    {
     "q": "De productiechef vraagt ineens: “Waarom liep de lijn gisteren zo lang stil?” Jij weet de oorzaak wel, maar niet hoe je het kort zegt. Wat doe je?",
     "hint": "Wat hoort hij in de tijd dat jij nadenkt?",
     "options": [
      "Je zegt: “Ik zet de oorzaak even op een rij”",
      "Je zegt: “Dat is een hele goede en lastige vraag”",
      "Je zegt niets tot je de oorzaak perfect kunt zeggen",
      "Je zegt: “Nou, eh, dat heeft meerdere kanten”"
     ],
     "answer": "Je zegt: “Ik zet de oorzaak even op een rij”",
     "why": "Een wachtzin zegt wat je doet en kost een paar tellen. Stil wachten op de perfecte zin lijkt al snel op vastlopen. “Meerdere kanten” klinkt als ontwijken, en een lofzin over de vraag zegt niets."
    },
    {
     "q": "Een inkoper vraagt: “Die dozen, als we over zouden stappen, merk ik dat dan in mijn voorraad?” Je wilt eerst checken wat hij bedoelt. Welke zin past?",
     "hint": "Welke zin gaat over zijn vraag, en niet over de jouwe?",
     "options": [
      "“Daar ga ik zo op in, eerst even het geheel.”",
      "“Ik zal je eerst uitleggen wat die nieuwe doos is.”",
      "“Wat vind jij zelf, merk je dat denk je al?”",
      "“Bedoel je of je meer op voorraad moet leggen?”"
     ],
     "answer": "“Bedoel je of je meer op voorraad moet leggen?”",
     "why": "Je geeft de kern terug in je eigen woorden en checkt het meteen. Zijn vraag terugkaatsen laat hem het werk doen. De andere twee zinnen gaan over iets anders dan hij vroeg."
    },
    {
     "q": "Je krijgt een lastige vraag en hebt een paar tellen nodig om na te denken. Welke zinnen laten horen dat je echt met de vraag bezig bent? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Weet de ander na de zin iets over jou of over zijn vraag?",
     "options": [
      "“Daar had ik nog niet aan gedacht, momentje.”",
      "“Wat een scherpe vraag stel je daar weer.”",
      "“Ik zoek even het voorbeeld dat bij je vraag past.”",
      "“Goed dat je dat vraagt, heel goed zelfs.”",
      "“Je vraagt dus of het voor de zomer kan?”"
     ],
     "answers": [
      "“Daar had ik nog niet aan gedacht, momentje.”",
      "“Ik zoek even het voorbeeld dat bij je vraag past.”",
      "“Je vraagt dus of het voor de zomer kan?”"
     ],
     "why": "Deze drie zeggen wat je aan het doen bent of wat je hebt begrepen. Zo weet de ander dat er een antwoord komt. Een compliment over de vraag klinkt aardig, maar daar heeft hij niets aan, en vaak merkt hij dat je tijd rekt."
    },
    {
     "q": "Je legde net je voorstel uit. De manager zegt “Hm” en kijkt naar haar papier. Zet je stappen in volgorde.",
     "kind": "order",
     "hint": "Wat doe je voordat je weet waarom ze stil is?",
     "items": [
      "Je blijft een paar tellen stil",
      "Je vraagt: “Waar twijfel je aan?”",
      "Je wacht op haar antwoord",
      "Je antwoordt op dat ene punt"
     ],
     "why": "Eerst geef je haar ruimte, want ze kan aan het rekenen zijn. Pas als er niets komt, vraag je. Dan wacht je weer, zodat je geen antwoord invult dat ze niet gaf."
    },
    {
     "q": "Na jouw advies blijft de klant vijf tellen stil. Je voelt je afgewezen en wilt je advies afzwakken. Waarom hij stil is, weet je niet. Wat is nu het beste?",
     "hint": "Wat weet je nu over zijn mening?",
     "options": [
      "Je zegt: “Of we kunnen het natuurlijk ook kleiner doen”",
      "Je zegt: “Wat zie jij als grootste bezwaar?”",
      "Je legt je advies nog eens rustig en uitgebreid uit",
      "Je zegt niets en sluit het overleg snel af"
     ],
     "answer": "Je zegt: “Wat zie jij als grootste bezwaar?”",
     "why": "Je weet nog niet of hij nee denkt. Eén open vraag levert dat op. Nog eens uitleggen klinkt zorgvuldig, maar je antwoordt op een bezwaar dat niemand noemde. Kleiner maken geeft iets weg zonder reden."
    }
   ],
   "practice": [
    {
     "q": "Een kind van zes vraagt aan tafel: “Waarom is de lucht blauw?” Je weet het half. Welke zin koopt eerlijk tijd?",
     "hint": "Welke zin vertelt wat je nu gaat doen?",
     "options": [
      "“Goede vraag! Die stellen veel mensen.”",
      "“Even denken. Hoe leg ik je dat uit?”",
      "“Dat vertel ik je later wel een keer.”",
      "“Omdat de zee blauw is, denk ik.”"
     ],
     "answer": "“Even denken. Hoe leg ik je dat uit?”",
     "why": "Het kind hoort dat je ermee bezig bent. “Omdat de zee blauw is” is een gok, en hij klopt niet. Een compliment is aardig, maar brengt het antwoord niet dichterbij."
    }
   ],
   "situation": {
    "scene": "Je zit met de planner van de brouwerij. Ze vraagt: “Waarom komen de lege kratten op maandag zo laat?” Jij weet de oorzaak niet precies. Wel weet je dat de vrachtwagen later vertrekt dan vroeger.",
    "ask": "Wat zeg je, van je eerste zin tot je antwoord?",
    "model": "“Waarom de kratten zo laat komen. Even denken. De vrachtwagen vertrekt later dan vroeger, dat weet ik. Of het alleen daardoor komt, zoek ik uit.”",
    "rubric": [
     "Je begint met de kern van de vraag of een wachtzin",
     "Je geeft geen compliment over de vraag",
     "Je zegt wat je weet en wat je nog uitzoekt"
    ]
   },
   "sayIt": "Bedenk je eigen wachtzin. Zeg hem drie keer, de laatste keer na twee tellen stilte.",
   "terms": [
    {
     "term": "wachtzin",
     "def": "Een korte, eerlijke zin die zegt wat je doet, zodat je een paar tellen hebt."
    },
    {
     "term": "vraag teruggeven",
     "def": "De kern van de vraag in je eigen woorden terugzeggen, om te checken en tijd te winnen."
    }
   ]
  },
  {
   "id": "speak.pressure.hanger",
   "gist": "Kies in een paar tellen een kapstok bij één woord in de vraag, en laat hem halverwege los als hij niet past.",
   "title": "Een kapstok in vijf seconden",
   "pre": [
    {
     "q": "Iemand vraagt je onverwacht: “Hoe ging die proef met de nieuwe planning?” Je hebt vijf seconden. Je wilt een kort antwoord dat de ander goed kan volgen. Wat doe je?",
     "hint": "Welk antwoord zegt je wat je na je eerste zin gaat vertellen?",
     "options": [
      "Je noemt wat je nog weet, zoals het in je opkomt",
      "Je vertelt hoe het was, hoe het nu is en wat er nog komt",
      "Je vraagt of je het morgen rustig mag komen vertellen",
      "Je zegt eerst dat het best een ingewikkeld verhaal is"
     ],
     "answer": "Je vertelt hoe het was, hoe het nu is en wat er nog komt",
     "why": "Met drie vaste stappen weet je na elke zin wat er komt, en de ander kan je volgen. Noemen wat in je opkomt geeft een rommelig verhaal. En zeg je dat het ingewikkeld is of tot morgen moet wachten, dan weet hij nog niets."
    }
   ],
   "parts": [
    {
     "id": "word",
     "title": "Eén woord kiest je kapstok",
     "model": {
      "id": "speak.pressure.hanger.word",
      "after": 0
     },
     "teach": [
      "Een kapstok is een vaste volgorde om je woorden aan op te hangen. Je kent er al een paar van Structuren. Onder druk kies je er een aan één woord in de vraag.\n\n“Waarom” vraagt om een reden: punt, reden, voorbeeld. “Hoe is het gegaan” of “sinds” vraagt om tijd: toen, nu, straks. “Wat betekent dat voor ons” vraagt om wat, dus wat, wat nu. “Of” vraagt om twee opties naast elkaar."
     ],
     "why": [
      "Toen, nu, straks staat als techniek in het blad van de spreekclubs van Toastmasters (Peggy Beach, 2020). Wat, dus wat, wat nu raadt Matt Abrahams van Stanford aan (2017)."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "two",
     "title": "Twee die altijd meekunnen",
     "model": {
      "id": "speak.pressure.hanger.two",
      "after": 0
     },
     "teach": [
      "Zes kapstokken onthouden lukt niet als je hart bonst. Zet er twee klaar, die bijna altijd passen.\n\nToen, nu, straks: voor alles wat verandert. “Vorige maand stond het karton bij de deur, nu bij de tafels, volgende week meten we of dat scheelt.”\n\nTwee kanten: voor alles waar iemand over twijfelt. “Aan de ene kant scheelt het lopen, aan de andere kost het ruimte.” Sluit af met wat jij zou doen."
     ],
     "why": [
      "Uit de praktijk: twee kapstokken die je kunt dromen werken beter dan zes die je nog moet opzoeken. De rest leer je erbij als deze twee vanzelf gaan."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "leave",
     "title": "Past hij niet? Laat los",
     "teach": [
      "Halverwege merk je dat toen en straks er niet zijn. Niemand weet welke kapstok je koos, dus je mag hem gewoon loslaten.\n\nDat heet omschakelen: “Eigenlijk is er maar één ding dat telt.” En dan zeg je dat. Geen uitleg over je verhaal, geen “ik begin even opnieuw”.\n\nWeet je ook dat niet, dan is je laatste woord een vraag: “Waar wil je meer over weten?”"
     ],
     "why": [
      "Wie zijn vorm toch volmaakt, praat door lege vakjes heen. De luisteraar merkt dat eerder dan het omschakelen."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. In een vakpodcast vraagt de presentator: “Wat doet die digitale checklist sinds de zomer?”\n\nJe begint met toen: “Vroeger liep iedereen met papier.” Dan bij nu weet je weinig, want je hebt nog geen cijfers.",
      "ask": "Wat zeg je in plaats van de rest van je drie haken?",
      "reveal": "“Eigenlijk is er één ding: sinds de zomer zie je ’s middags wie wat heeft gedaan. Of dat fouten scheelt, weten we pas na drie maanden.”\n\nJe laat toen, nu, straks los, zegt wat je wel weet en zegt eerlijk wat je nog niet weet. Niemand miste de kapstok."
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Expert in iets geks",
     "teach": [
      "Nu het Expertinterview: vijf vragen, twaalf seconden per vraag. Jij bent de grootste expert op een raar onderwerp en mag alles verzinnen.\n\nLuister bij elke vraag naar het eerste woord dat iets zegt: waarom, hoe, wat. Kies daarbij je kapstok en hang er meteen iets aan. Onzin mag, haperen niet."
     ],
     "why": [
      "Over iets waar niets van te weten valt, kun je niet leunen op kennis. Wat overblijft, is de vorm, en die oefen je hier."
     ],
     "drill": {
      "id": "expert",
      "promptId": "expert:x11"
     },
     "ask": [
      "r4",
      "c0"
     ]
    },
    {
     "id": "again",
     "title": "De podcast",
     "teach": [
      "Nu iets echts. De vraag staat op het scherm, en je hebt een halve minuut. Kies bij het lezen je kapstok, zeg je eerste zin en ga. Merk je dat een haak leeg blijft, schakel dan om.\n\nZeg aan het eind nog één keer wat jij denkt."
     ],
     "why": [
      "Bij een podcast kun je niet terugspoelen terwijl je praat. Een half minuutje met een vaste vorm is genoeg."
     ],
     "voice": {
      "kind": "free",
      "text": "Vakpodcast: “Hoe gaat het met zo’n verbeterbord na een half jaar?” Jij zag: eerst vol, na twee maanden leeg, nu bespreekt de ploeg elke week één punt.",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "coreFirst",
       "clearEnd",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c1"
     ]
    }
   ],
   "said": "Wat een presentator na afloop kan zeggen: “Dat had je voorbereid, of niet?” En jij weet dat je het niet had.",
   "recall": [
    {
     "q": "De planner vraagt ineens: “Waarom wil je die tafels verplaatsen?” Welke opbouw voor je antwoord past het best?",
     "lintOk": "offtopic: the options are names of frames, the tables stand in the question",
     "hint": "Wat wil zij van je horen?",
     "options": [
      "Toen, nu en straks",
      "Punt, reden en voorbeeld",
      "Twee opties naast elkaar",
      "Situatie, taak, actie, resultaat"
     ],
     "answer": "Punt, reden en voorbeeld",
     "why": "“Waarom” vraagt om een reden, en een voorbeeld laat die reden zien. Toen, nu, straks past bij hoe iets verandert. “Situatie, taak, actie, resultaat” is voor iets wat jij al gedaan hebt, en dat vroeg ze niet."
    },
    {
     "q": "Een collega vraagt wat je ervan vindt: “Ik twijfel: bestellen we nu of wachten we tot januari?” Welk antwoord is het handigst opgebouwd voor zo’n keuze?",
     "hint": "Wat staat er naast elkaar in zijn vraag?",
     "options": [
      "“Er valt veel over te zeggen, dus laten we er een keer over zitten.”",
      "“Vroeger bestelden we laat, nu vroeg, straks zien we wel weer.”",
      "“Bestellen is nodig, want de voorraad is laag, kijk maar in de kast.”",
      "“Nu scheelt wachttijd, januari scheelt geld. Ik zou nu bestellen.”"
     ],
     "answer": "“Nu scheelt wachttijd, januari scheelt geld. Ik zou nu bestellen.”",
     "why": "Twee kanten, en dan wat jij zou doen. De reden over de voorraad is goed, maar kiest al voor hij de andere kant hoorde. Toen, nu, straks past niet bij een keuze."
    },
    {
     "q": "Voor een onverwachte vraag kun je je antwoord op een vaste manier opbouwen. Welke opbouw past bij welke vraag?",
     "kind": "match",
     "hint": "Zoek in elke vraag het woord dat iets zegt over de soort antwoord.",
     "pairs": [
      [
       "“Hoe is de ploeg veranderd sinds mei?”",
       "Hoe het was, hoe het nu is, wat er komt"
      ],
      [
       "“Die melding van net, wat moeten wij daarmee?”",
       "Wat er is, wat dat betekent, wat je nu doet"
      ],
      [
       "“Eén grote training of drie kleine?”",
       "Wat voor het een en het ander pleit, dan je advies"
      ]
     ],
     "why": "“Sinds mei” vraagt hoe iets in de tijd veranderde. “Wat moeten wij daarmee” vraagt wat de melding voor hen betekent en wat ze moeten doen. En bij “één of drie” wil iemand kiezen, dus zet je beide naast elkaar en zeg je wat jij zou doen."
    },
    {
     "q": "Iemand vraagt naar de starttijd van de lijn. Je antwoordt in drie stappen: hoe het was, hoe het nu is en wat er straks komt. Bij de derde stap merk je dat je niets te vertellen hebt. Welke zin helpt je het best?",
     "hint": "Wat wil de ander eigenlijk weten, en wat heb je nog wel?",
     "options": [
      "“Eigenlijk draait het om één ding: dat de lijn nu eerder start.”",
      "“En straks, ja, straks, dat is natuurlijk nog even de vraag hoe.”",
      "“Sorry, ik was aan het verdwalen, ik begin even opnieuw.”",
      "“En straks komt er een plan, dat krijgen jullie volgende week.”"
     ],
     "answer": "“Eigenlijk draait het om één ding: dat de lijn nu eerder start.”",
     "why": "Je sluit af met wat je zeker weet, en niemand merkt dat er nog een derde stap had moeten komen. Beloof je een plan dat er niet is, dan moet je dat volgende week waarmaken. En met sorry zeggen vestig je de aandacht op iets wat niemand zag."
    },
    {
     "q": "Je doet een spreekoefening: je wordt geïnterviewd als expert in het verzonnen vak ‘wachten in de rij’. De vraag is: “Welke regel volgt iedereen in jouw vak?” Je oefent om meteen te beginnen met praten. Wat doe je het eerst?",
     "hint": "Wat heb je binnen twee tellen nodig om verder te kunnen?",
     "options": [
      "Je zoekt eerst naar een regel die ook echt bestaat",
      "Je legt uit dat wachten een vreemd vak is",
      "Je noemt meteen een regel en hangt er een reden aan",
      "Je vraagt de interviewer wat hij bedoelt"
     ],
     "answer": "Je noemt meteen een regel en hangt er een reden aan",
     "why": "Het vak bestaat niet, dus een echte regel is er ook niet. Noem je er meteen een, met een reden, dan ben je begonnen en komt de rest vanzelf. Vragen wat iemand bedoelt is in een echt gesprek vaak slim, maar hier is de vraag duidelijk."
    },
    {
     "q": "Een collega vraagt: “Wat moeten we met die kapotte scanner bij dock twee?” Zet je antwoord in volgorde.",
     "kind": "order",
     "hint": "Wat moet hij eerst weten voordat de gevolgen ergens op slaan?",
     "items": [
      "“De scanner bij dock twee doet het sinds vanochtend niet.”",
      "“Daardoor weten we niet welke pallets al geladen zijn.”",
      "“Vandaag schrijft de chauffeur ze op papier, IT komt om twee uur.”"
     ],
     "why": "Eerst wat er is, dan wat het betekent, dan wat er nu gebeurt. Begin je bij de oplossing, dan weet hij niet welk probleem die oplost. “En dat zeg ik al weken” is geen vierde zin."
    }
   ],
   "practice": [
    {
     "q": "Op een verjaardag vraagt een oom: “Hoe was jullie vakantie?” Je wilt antwoorden in drie stappen: wat er toen was, hoe het nu is en wat straks komt. Met welke zin begin je?",
     "hint": "Welke zin kan er nog twee achter zich aan krijgen?",
     "options": [
      "“Waar begin ik met die vakantie, er was zoveel.”",
      "“Eerst regende het drie dagen aan een stuk.”",
      "“Zo’n vakantie is meestal te kort, hè?”",
      "“Leuk dat je het vraagt, echt een leuke vraag.”"
     ],
     "answer": "“Eerst regende het drie dagen aan een stuk.”",
     "why": "Die zin is “toen”, en dan komt vanzelf wat daarna kwam en wat je volgend jaar doet. De andere zinnen geven je geen volgende stap."
    },
    {
     "q": "Iemand vraagt onverwacht wat je van een plan vindt. Je noemt je punt en je reden, en je wilt afsluiten met een voorbeeld. Dan merk je dat je er geen hebt. Wat doe je?",
     "hint": "Wie weet dat er nog een voorbeeld zou komen?",
     "options": [
      "Je zegt je punt nog een keer en stopt daar",
      "Je verzint snel een voorbeeld dat er niet was",
      "Je zegt dat je het voorbeeld kwijt bent geraakt",
      "Je blijft zoeken tot het voorbeeld toch komt"
     ],
     "answer": "Je zegt je punt nog een keer en stopt daar",
     "why": "De ander weet niet dat je een voorbeeld wilde geven, dus hij mist niets. Zo eindig je met wat je wilde zeggen. Verzin je iets, dan kan iemand erop doorvragen. Zeggen dat je het kwijt bent, of blijven zoeken, maakt van iets kleins een probleem."
    }
   ],
   "situation": {
    "scene": "Een vakpodcast over lean. De presentator vraagt je ineens: “Is een dagstart bij jullie klant korter geworden sinds het voorjaar, en waarom?” Je weet dat hij van twintig naar tien minuten ging, omdat ze de cijfers vooraf invullen. Na de zomer gaat lijn 2 dat ook doen.",
    "ask": "Welke kapstok kies je, en hoe begin je?",
    "model": "“Ja. In het voorjaar duurde hij twintig minuten. Nu tien, want de cijfers staan al op het bord. Na de zomer gaat lijn 2 het ook zo doen.”",
    "rubric": [
     "Je koos een kapstok bij een woord in de vraag",
     "Je eerste zin is meteen een antwoord",
     "Je voegt geen feiten toe die je niet hebt"
    ]
   },
   "sayIt": "Kijk om je heen en noem een voorwerp. Zeg er in vijftien seconden iets over met toen, nu en straks.",
   "terms": [
    {
     "term": "kapstok",
     "def": "Een vaste volgorde waar je je woorden aan ophangt, zoals toen, nu en straks."
    },
    {
     "term": "omschakelen",
     "def": "Halverwege je kapstok loslaten en zeggen wat het belangrijkste is."
    }
   ]
  },
  {
   "id": "speak.pressure.impromptu",
   "gist": "Vraag je eerst af of het jouw moment is; zeg dan één persoon, één moment en één wens, en stop.",
   "title": "“Zeg jij ook even iets”",
   "pre": [
    {
     "q": "Op een afscheidsborrel hebben de oudste vrienden van de vertrekkende collega al gesproken. Dan roept iemand: “Zeg jij ook iets!” Jij kent hem drie weken. Je wilt dat hij je woorden onthoudt. Wat doe je?",
     "hint": "Wat heb je in die drie weken dat niemand anders heeft gezien?",
     "options": [
      "Je vertelt één ding dat hij in je eerste week deed, met een wens",
      "Je vertelt wat collega’s je over zijn dertig jaar hebben verteld",
      "Je geeft het woord aan iemand die hem veel beter kent dan jij",
      "Je noemt drie goede eigenschappen die je in die weken bij hem zag"
     ],
     "answer": "Je vertelt één ding dat hij in je eerste week deed, met een wens",
     "why": "Eén moment dat jij zelf zag, zie je voor je, en niemand anders kan het vertellen. Een lijst goede eigenschappen is snel vergeten. Doorgeven is mooi als een goede vriend nog niets zei, maar die waren al aan de beurt."
    }
   ],
   "parts": [
    {
     "id": "yours",
     "title": "Is dit jouw moment?",
     "model": {
      "id": "speak.pressure.impromptu.yours",
      "after": 0
     },
     "teach": [
      "Iemand roept je naam. Eén vraag, heel kort: heb ik hier iets te zeggen wat klopt?\n\nWas je erbij, of ken je iets wat niemand anders heeft gezien? Dan ja. Staat er iemand die veel dichter bij hem staat en nog niets zei? Dan geef je het door: “Marleen kent hem langer, zij eerst.” Je hoeft niet te weigeren.\n\nPast het niet, omdat je er niets van weet, zeg dan alleen: “Proost op Wim.”"
     ],
     "why": [
      "Een praatje dat iedereen had kunnen geven, haalt de aandacht van degene om wie het gaat. Daarom is doorgeven soms het aardigste."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "person",
     "title": "Eén persoon, één moment",
     "teach": [
      "Praat over één persoon, en neem één moment dat je zelf zag. Niet zijn loopbaan, niet “altijd zo behulpzaam”.\n\n“In mijn eerste week wees Wim niet, hij liet me kijken. Pas daarna zei hij wat hij zag.”\n\nDat is een moment: iemand doet iets, ergens, op een dag. Kies iets waar hij zich niet voor schaamt. Een grap over zijn slechtste dag hoort thuis aan de bar, niet in een toost."
     ],
     "why": [
      "Een kleine gebeurtenis zie je voor je. Een lijst goede eigenschappen is meteen vergeten, ook door degene zelf."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "wish",
     "title": "Eén wens",
     "model": {
      "id": "speak.pressure.impromptu.wish",
      "after": 0
     },
     "teach": [
      "Sluit af met één wens die bij het moment past. Niet drie, niet “het allerbeste”.\n\n“Wim, ik wens je kleinzoon zo’n leraar in de schuur.” Of simpeler: “Ik hoop dat ze je op je nieuwe werk ook eerst laten kijken.”\n\nEen wens kijkt vooruit en is de laatste zin. Daarna hef je je glas of je stapt terug. Geen “nou ja, dat wilde ik even zeggen”."
     ],
     "why": [
      "Een wens laat horen dat je praatje afgelopen is. De zaal weet dan wanneer er geklapt of gedronken wordt."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Ria van de receptie bij een klant gaat met pensioen. Iemand roept: “Zeg jij ook iets!” Jij zag haar een keer een verdwaalde chauffeur zelf naar het juiste dock brengen, door de regen.",
      "ask": "Wat zeg je, in drie zinnen?",
      "reveal": "“In oktober liep Ria in de regen met een verdwaalde chauffeur mee tot aan dock drie. Zelf kwam ze doorweekt terug. Ria, ik wens je dat nu iemand met jou meeloopt.”\n\nEén persoon, één moment, één wens, en klaar. Niemand hoorde haar dienstjaren."
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "stop",
     "title": "Stop terwijl ze luisteren",
     "teach": [
      "Je praatje hoort kort: onder de minuut is ruim. Na je wens stop je, ook als er een tweede verhaal opkomt. Dat bewaar je voor aan de tafel.\n\nMerk je dat mensen hun glas neerzetten of rondkijken, dan ben je al te lang bezig. Ga dan meteen naar je wens.\n\nStop je op je wens, dan klinkt het alsof je het zo bedacht had."
     ],
     "why": [
      "Uit de praktijk: niemand klaagt dat een toost te kort was. Het tweede verhaal maakt het eerste vaak kleiner."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Hardop, zonder voorbereiding",
     "teach": [
      "Nu het echte werk. De situatie staat op het scherm. Kies terwijl je leest: welk moment neem je, en wat wens je hem? Daarna begin je meteen, zonder op te schrijven.\n\nOp één minuut gezet, maar je bent eerder klaar. Dat is goed."
     ],
     "why": [
      "In het echt krijg je niet meer dan een paar tellen. Door het meteen te doen merk je dat je genoeg hebt."
     ],
     "voice": {
      "kind": "free",
      "text": "Afscheidsborrel bij de brouwerij. Ploegchef Harm gaat weg. Jij kende hem drie weken. Op je tweede dag liep hij in zijn pauze met je langs alle ketels. “Zeg jij ook even iets!”",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "clearEnd",
       "thenQuiet",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "Wat iemand na een toost kan zeggen: “Dat van die regen wist ik niet. Mooi dat je dat onthield.”",
   "recall": [
    {
     "q": "Op een borrel neemt een monteur afscheid. Iemand wijst naar jou: “Zeg jij iets?” Jij werkte nooit met hem. Zijn ploegchef staat naast je. Je wilt dat de monteur iets hoort wat echt over hem gaat. Wat zeg je?",
     "lintOk": "absolute: spoken praise, the exaggeration is what people say at drinks",
     "hint": "Wie heeft hier iets te vertellen?",
     "options": [
      "“Hij heeft hier jarenlang voor iedereen klaargestaan.”",
      "“Ik ken hem niet zo goed, maar ik doe mijn best.”",
      "“Jij bent zijn ploegchef, jij kent hem. Begin jij?”",
      "“Ik hoorde dat hij een heel fijne collega was. Proost!”"
     ],
     "answer": "“Jij bent zijn ploegchef, jij kent hem. Begin jij?”",
     "why": "De ploegchef heeft de momenten die jij mist, en hij staat er. Dat de monteur voor iedereen klaarstond, heb jij niet gezien. En “een fijne collega” kun je van iedereen zeggen, dus dat gaat niet echt over hem. Je best doen is aardig, maar je hebt niets om te vertellen."
    },
    {
     "q": "Je collega Wim neemt afscheid en jij zegt iets over hem. Je wilt vertellen over een moment dat je zelf met hem meemaakte. Welke zinnen doen dat? Kies alle juiste antwoorden.",
     "lintOk": "absolute and offtopic: a quality is what people say at a farewell, and the lesson is that it is no moment",
     "kind": "all",
     "hint": "Kun je er een plaatje van maken: wie, waar, wat deed hij?",
     "options": [
      "“Wim blijft altijd rustig, wat er ook gebeurt.”",
      "“Vorige dinsdag bleef Wim bij de machine staan tot ik het snapte.”",
      "“Wim heeft in zijn jaren heel veel kennis opgebouwd.”",
      "“Op vrijdag liet Wim mij de oven zelf opstarten.”",
      "“Wim is iemand op wie je kunt bouwen.”"
     ],
     "answers": [
      "“Vorige dinsdag bleef Wim bij de machine staan tot ik het snapte.”",
      "“Op vrijdag liet Wim mij de oven zelf opstarten.”"
     ],
     "why": "Deze twee gaan over één dag en over iets wat Wim toen deed. Dat zien de anderen voor zich. De andere drie zeggen hoe hij is: dat klinkt aardig, maar je kunt het over bijna iedereen zeggen."
    },
    {
     "q": "Je houdt een korte toost op iemand, drie zinnen lang, en heft dan je glas. Zet in de goede volgorde.",
     "kind": "order",
     "hint": "Wat moet iemand weten voordat hij het moment snapt, en wat sluit af?",
     "items": [
      "Over wie je praat",
      "Wat je hem zag doen",
      "Wat je hem wenst",
      "Glas omhoog en stoppen"
     ],
     "why": "Eerst wie, dan het moment, dan de wens. Na de wens hef je het glas: zo weet iedereen dat het klaar is."
    },
    {
     "q": "Je bent halverwege je toost. Twee mensen kijken op hun telefoon, en er komt een tweede verhaal op. Je wilt dat het goed afloopt. Wat doe je?",
     "hint": "Welke zin kan er nog komen voordat ze weg zijn?",
     "options": [
      "Je vertelt het tweede verhaal, want dat is nog leuker",
      "Je praat harder, zodat ze weer opkijken",
      "Je zegt dat je bijna klaar bent en gaat door",
      "Je gaat meteen naar je wens en heft je glas"
     ],
     "answer": "Je gaat meteen naar je wens en heft je glas",
     "why": "Ze zijn aan het afhaken, dus de wens nu, niet later. Harder praten houdt niemand vast. “Bijna klaar” belooft een einde dat je niet geeft."
    },
    {
     "q": "Op een afscheidsborrel sluit je je praatje af met: “Ik wens je een baas die net zo goed luistert als jij.” Het wordt stil, en iedereen kijkt naar je. Wat doe je?",
     "hint": "Welke zin wil je dat ze onthouden?",
     "options": [
      "Je zegt nog: “Nou ja, dat wilde ik even kwijt.”",
      "Je heft je glas en zegt niets meer",
      "Je geeft nog een voorbeeld van hoe goed hij luistert",
      "Je vraagt wie er ook iets wil zeggen"
     ],
     "answer": "Je heft je glas en zegt niets meer",
     "why": "Wat je als laatste zegt, blijft hangen, en dit was een mooie wens. De stilte betekent dat hij aankomt. Vul je die op, dan eindig je met iets kleiners: een zinnetje over jezelf, of een voorbeeld dat eigenlijk vóór de wens hoorde."
    }
   ],
   "practice": [
    {
     "q": "Op een trouwfeest vraagt iemand je iets te zeggen over de bruidegom. Je wilt beginnen met één ding dat je zelf zag gebeuren. Welke eerste zin doet dat?",
     "hint": "Waar is hij, en wat doet hij?",
     "options": [
      "“De bruidegom is de trouwste vriend die ik ken.”",
      "“Ik ken de bruidegom al sinds school.”",
      "“In de regen duwde hij mijn auto een kilometer.”",
      "“Ik ben niet zo’n spreker, dus dit wordt kort.”"
     ],
     "answer": "“In de regen duwde hij mijn auto een kilometer.”",
     "why": "Je ziet hem duwen. De andere drie vertellen over zijn karakter, over de duur van jullie vriendschap of over jou."
    }
   ],
   "situation": {
    "scene": "Teamfeest aan het eind van het seizoen. Iemand roept: “Zeg jij ook iets over onze trainer!” Jij zag haar een keer na een verloren wedstrijd alle ballen alleen opruimen, terwijl de rest al weg was.",
    "ask": "Wat zeg je, in drie zinnen?",
    "model": "“Na de verloren wedstrijd in oktober stond onze trainer nog alleen de ballen te rapen. Wij waren al weg. Ik wens je een seizoen waarin er altijd iemand meehelpt rapen.”",
    "rubric": [
     "Eén persoon en één moment dat je zelf zag",
     "Eén wens als laatste zin",
     "Geen excuus vooraf en geen nazin"
    ]
   },
   "sayIt": "Denk aan een collega. Zeg in twintig seconden één moment dat je van hem zag, en één wens.",
   "terms": [
    {
     "term": "één moment",
     "def": "Een kleine gebeurtenis die je zelf zag: wie deed wat, waar."
    },
    {
     "term": "wens",
     "def": "De laatste zin van je praatje: wat je de ander gunt, vooruit gekeken."
    }
   ]
  },
  {
   "id": "speak.pressure.abc",
   "gist": "Word je onderbroken, laat dan horen dat het aankwam, geef eerst antwoord en vraag of het genoeg is.",
   "title": "Erken, antwoord, check",
   "pre": [
    {
     "q": "Je bent halverwege je verhaal en de directeur vraagt: “En wat kost dat?” Je weet het: ongeveer 6.000 euro. Je wilt dat hij daarna weer meeluistert. Wat doe je?",
     "hint": "Waar zit hij met zijn hoofd op het moment dat hij het vraagt?",
     "options": [
      "Je zegt dat je er op het eind op terugkomt, en gaat door",
      "Je noemt de 6.000 euro en vraagt of dat zo genoeg is",
      "Je legt eerst rustig uit waar dat bedrag uit bestaat",
      "Je zegt dat het een goede vraag is en maakt je verhaal af"
     ],
     "answer": "Je noemt de 6.000 euro en vraagt of dat zo genoeg is",
     "why": "Hij wil nu een getal, dus dat krijgt hij. Daarna hoor je of hij verder wil. “Ik kom erop terug” redt je opbouw, maar hij zit de rest van je verhaal op dat bedrag te wachten."
    }
   ],
   "parts": [
    {
     "id": "hear",
     "title": "Laat horen dat het aankwam",
     "teach": [
      "Je vertelt bij een groothandel in medicijnen over de retouren: dozen die apotheken terugsturen. Carla praat erdoorheen: “Ligt dat niet aan de vrijdag?”\n\nGa je meteen verdedigen, dan lijkt het of je haar niet hoorde. Zeg eerst een woord of twee: “Snap ik.” Of noem het ding zelf: “De vrijdag, ja.” Dat heet erkennen in één woord.\n\n“Klopt” zeg je pas als het klopt. Horen is iets anders dan gelijk geven."
     ],
     "why": [
      "Wie onderbreekt, wil eerst weten of zijn punt is aangekomen. Merkt hij dat niet, dan zegt hij het vaak nog een keer, en harder."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "answer",
     "title": "Dan meteen het antwoord",
     "teach": [
      "Na je woord komt het antwoord, in de eerstvolgende zin. Niet de aanloop, niet hoe je het hebt gemeten. In “Je antwoord in de eerste zin” heb je dat geoefend; midden in een verhaal telt het nog zwaarder.\n\nCarla: “Ligt dat niet aan de vrijdag?” Jij: “De vrijdag, ja. Nee, ook op dinsdag liggen ze vier dagen.”\n\nWeet je het niet, dan is dat je antwoord: “Dat weet ik niet, ik kijk het na.”"
     ],
     "why": [
      "Begin je met uitleg, dan hoort de ander pas aan het eind of het ja of nee is. Tot dan luistert hij half."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "check",
     "title": "Vraag of het genoeg is",
     "model": {
      "id": "speak.pressure.abc.check",
      "after": 0
     },
     "teach": [
      "Na je antwoord weet je niet of je haar vraag had. Dus vraag je het: “Is dat genoeg voor nu?” of “Helpt dat?” Dan ben je stil.\n\nZegt ze ja, dan ga je met één zin terug: “Goed, de tweede tafel dus.” Zegt ze nee, dan hoor je wat er nog ontbreekt.\n\nDit heet checken. “Snap je?” doet het niet: dat klinkt alsof jij haar overhoort."
     ],
     "why": [
      "Zonder die vraag raad je. Misschien praat je door terwijl zij nog bij haar punt zit, en dan komt de onderbreking terug."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Je zegt: “Retouren liggen nu vier dagen voor ze zijn gecontroleerd.”\n\nGijs, de ploegleider van het magazijn, valt in: “Wij hebben ’s ochtends geen tijd voor die retouren, hoor.”\n\nJij: “De ochtend, ja. Daarom staat de tweede controletafel ’s middags. Helpt dat?”\n\nGijs: “En waar moet die tafel komen te staan?”\n\nJij: “Naast de laaddeur, daar is plek. Is dat genoeg voor nu?”\n\nHij knikt. “Goed,” zeg je. “Dan wat het oplevert.”"
     },
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Een ronde met een onderbreking",
     "teach": [
      "Nu een ronde Onder druk. De app stelt je een vraag over een proef, je begint te antwoorden, en onderweg komt iemand ertussen.\n\nOnthoud deze feiten, want de app geeft er geen: omstellen duurde 40 minuten en in de proef 28. Jij wilt door met een tweede machine. Komt de onderbreking, maak dan je verhaal niet af. Ga eerst naar hem: je woord, je antwoord, je vraag."
     ],
     "why": [
      "Op papier lijken drie stappen makkelijk. Met iemand die door je zin heen praat, moet je ze een paar keer gedaan hebben."
     ],
     "drill": {
      "id": "pressure",
      "promptId": "pressure:p01"
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "Wat een directeur na een overleg kan zeggen: “Fijn dat ik gewoon even iets kon vragen.”",
   "recall": [
    {
     "q": "Je stelt een tweede controletafel voor de retouren voor. Gijs, de ploegleider, valt in: “Daar hebben wij geen mensen voor.” Jij denkt dat het met de ploeg van nu wel kan. Met welk begin laat je horen dat het aankwam, zonder hem gelijk te geven?",
     "hint": "Welk begin noemt zijn zorg, en zegt nog niet wie er gelijk heeft?",
     "options": [
      "“De mensen, ja. Volgens mij kan het met wie er nu is.”",
      "“Klopt, Gijs. Al denk ik dat het met deze ploeg wel kan.”",
      "“Volgens het rooster zijn er ’s middags mensen genoeg.”",
      "“Daar heb ik over nagedacht, laat me even verder gaan.”"
     ],
     "answer": "“De mensen, ja. Volgens mij kan het met wie er nu is.”",
     "why": "“De mensen, ja” laat horen wat je hoorde, zonder te zeggen dat hij gelijk heeft. Met “Klopt” zeg je eerst ja en daarna het tegendeel. Het rooster is een antwoord, maar hij merkt niet dat zijn zorg is aangekomen."
    },
    {
     "q": "Carla vraagt midden in je verhaal: “Geldt dit ook voor de dozen uit de koeling?” Die zaten niet in de proef, en je weet niet hoe het daar uitpakt. In maart wil je ze testen. Welke reacties geven haar meteen antwoord? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Weet ze na de tweede zin waar ze aan toe is?",
     "options": [
      "“Snap ik. Dat bewijst deze proef niet, die ging om de gewone dozen.”",
      "“De koeling, ja. Daar zitten weer heel eigen regels aan.”",
      "“De koeling, ja. Nog niet, die testen we in maart apart.”",
      "“Snap ik. Eerst even hoe we die proef hebben opgezet.”",
      "“De koeling, ja. Dat weet ik niet, die zat niet in de proef.”"
     ],
     "answers": [
      "“Snap ik. Dat bewijst deze proef niet, die ging om de gewone dozen.”",
      "“De koeling, ja. Nog niet, die testen we in maart apart.”",
      "“De koeling, ja. Dat weet ik niet, die zat niet in de proef.”"
     ],
     "why": "Niet bewezen, nog niet en weet ik niet zijn alle drie een antwoord. “Daar zitten eigen regels aan” klinkt deskundig, maar ze weet nog niet of het nu geldt. Hoe de proef was opgezet, komt pas als ze ernaar vraagt."
    },
    {
     "q": "Gijs vroeg wat de tweede tafel kost. Je zei: “Twee uur werk per middag.” Hij kijkt nog even bedenkelijk. Waarover hij twijfelt, weet je niet. Wat zeg je?",
     "hint": "Wie moet zeggen of het antwoord genoeg was?",
     "options": [
      "“Duidelijk zo? Mooi, dan ga ik door met de retouren.”",
      "“Snap je wat ik bedoel met die twee uur per middag?”",
      "“Heb je zo je antwoord, of zit je nog ergens mee?”",
      "“Ik leg die twee uur per middag nog eens uitgebreider uit.”"
     ],
     "answer": "“Heb je zo je antwoord, of zit je nog ergens mee?”",
     "why": "Hij mag zeggen wat er nog zit. “Duidelijk zo? Mooi” beantwoordt zichzelf, en “Snap je” legt het bij hem. Nog meer uitleg kan verkeerd gokken: je weet niet wat hem dwarszit."
    },
    {
     "q": "Carla onderbreekt: “Vier dagen? Vorige maand zei je drie.” Die drie ging over één rustige week, de vier over de hele maand. Ze kijkt je fronsend aan. Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Wat weet je na je antwoord nog niet over haar?",
     "options": [
      "“Nee hoor, ik zei toen ongeveer drie. Dat is wel iets anders.”",
      "“Snap ik. Na afloop stuur ik je de cijfers van beide weken.”",
      "“Klopt, drie was een rustige week. De maand is vier. Dan nu de kosten.”",
      "“Klopt, drie was een rustige week. De maand is vier. Helpt dat?”"
     ],
     "answer": "“Klopt, drie was een rustige week. De maand is vier. Helpt dat?”",
     "close": "“Klopt, drie was een rustige week. De maand is vier. Dan nu de kosten.”",
     "why": "Beide goede antwoorden leggen het verschil uit. Maar ze fronst: met “Helpt dat?” hoor je of haar punt weg is. Ga je meteen naar de kosten, dan zit zij misschien nog bij die drie dagen en onderbreekt ze je weer. Doorgaan is prima als je haar al ziet knikken."
    },
    {
     "q": "Je stelt een tweede controletafel voor de retouren voor. Carla onderbreekt: “Is zo’n tweede tafel niet een dure grap?” De tafel kost twee uur per dag en scheelt twee dagen wachten. Zet je reactie in de goede volgorde.",
     "kind": "order",
     "hint": "Wat moet ze eerst merken, voordat cijfers zin hebben?",
     "items": [
      "“De kosten, ja.”",
      "“Twee uur per dag, en retouren liggen twee dagen korter.”",
      "“Is dat genoeg voor nu?”",
      "“Goed. Dan de planning.”"
     ],
     "why": "Eerst merkt ze dat het aankwam, dan krijgt ze antwoord, dan mag ze zeggen of er nog iets zit. Pas na haar ja ga je terug naar je verhaal."
    }
   ],
   "practice": [
    {
     "q": "Aan de keukentafel vertel je over je vakantie. Je moeder valt in: “Hebben jullie daar wel goed gegeten?” Koppel elke stap aan de zin.",
     "kind": "match",
     "hint": "Zoek eerst de zin die niets anders doet dan laten horen dat je haar hoorde.",
     "pairs": [
      [
       "Laten horen dat het aankwam",
       "“Het eten, ja.”"
      ],
      [
       "Antwoord geven",
       "“Elke avond vis, mam.”"
      ],
      [
       "Checken",
       "“Ben je nu gerust?”"
      ],
      [
       "Terug naar je verhaal",
       "“Goed, die veerboot dus.”"
      ]
     ],
     "why": "Zo krijgt je moeder haar antwoord en jij je veerboot. Sla je het checken over, dan komt halverwege de overtocht de vraag of je ook groente at."
    }
   ],
   "situation": {
    "scene": "Je praat het MT van de groothandel bij over de retouren. Bij je tweede zin zegt de directeur: “Wat levert zo’n tweede tafel nou op?” Je weet uit de proef: retouren liggen dan twee dagen in plaats van vier.",
    "ask": "Wat zeg je, in drie korte zinnen?",
    "model": "“De opbrengst, ja. Retouren liggen dan twee dagen in plaats van vier. Is dat genoeg voor nu?”",
    "rubric": [
     "Je laat eerst in een paar woorden horen dat het aankwam",
     "Het antwoord zit in de zin die daarop volgt",
     "Je eindigt met een vraag of het genoeg is, en bent dan stil"
    ]
   },
   "sayIt": "Welke onderbreking verwacht je deze week? Zeg hardop je paar woorden, je antwoord en je vraag of het genoeg is.",
   "terms": [
    {
     "term": "erkennen in één woord",
     "def": "Met een woord of twee laten horen dat de onderbreking aankwam, zonder al gelijk te geven."
    },
    {
     "term": "checken",
     "def": "Na je antwoord vragen of het genoeg is, en dan wachten."
    }
   ]
  },
  {
   "id": "speak.pressure.floor",
   "gist": "Houd het woord met één rustige zin, of geef het bewust weg en neem het daarna terug.",
   "title": "Je zin afmaken",
   "pre": [
    {
     "q": "In een overleg bij een drukkerij praat de planner door je zin heen met een kleine aanvulling. Je zin is bijna af. Je wilt je punt maken en hem niet voor het hoofd stoten. Wat probeer je?",
     "hint": "Hoeveel heb je nog nodig, en wat mag hij daarna?",
     "options": [
      "Je praat wat harder door, tot hij vanzelf ophoudt",
      "Je stopt, luistert en begint daarna je zin opnieuw",
      "Je zegt rustig dat je je zin afmaakt, en doet dat",
      "Je wacht tot hij klaar is en laat jouw zin zitten"
     ],
     "answer": "Je zegt rustig dat je je zin afmaakt, en doet dat",
     "why": "Eén gewone zin, en iedereen weet dat hij zo aan de beurt is. Harder praten werkt even, maar dan verstaat niemand nog iets. Stoppen is goed als hij iets belangrijks weet, maar dit is klein en je zin is bijna af."
    }
   ],
   "parts": [
    {
     "id": "finish",
     "title": "Eén rustige zin",
     "teach": [
      "Je legt Petra, de directeur van een drukkerij, uit waarom orders vrijdag te laat weggaan. Niels, de planner, praat erdoorheen.\n\nZeg, op dezelfde toon en niet harder: “Ik maak mijn zin even af, dan hoor ik je.” Maak daarna die ene zin af, niet je hele verhaal. Kijk dan naar Niels: nu is hij.\n\nDat heet het woord houden. Het past als zijn punt kan wachten."
     ],
     "why": [
      "Je vraagt weinig: een paar tellen. Juist omdat het zo weinig is, gunnen mensen het je. Houd je daarna toch door, dan geloven ze de zin de volgende keer niet."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "give",
     "title": "Geef het woord bewust weg",
     "teach": [
      "Soms is stoppen slimmer. Geef het woord als hij iets weet wat jij niet weet, als het niet kan wachten, als de directeur iets vraagt, of als iemand zichtbaar boos is.\n\nZeg hardop “Ga maar”, en zet op je blad één woord: waar jij was.\n\nDan heb jij gekozen. Stilvallen omdat een ander harder praat, is iets anders."
     ],
     "why": [
      "Praat je door terwijl de ander iets weet wat je verhaal verandert, dan leg je netjes iets uit dat niet meer klopt."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "back",
     "title": "Neem het daarna terug",
     "model": {
      "id": "speak.pressure.floor.back",
      "after": 0
     },
     "teach": [
      "Niels is klaar. Wacht je nu, dan gaat het gesprek zijn kant op.\n\nZeg zijn punt in een paar woorden terug, en dan waar je was: “De inkt neem ik mee. Ik was bij de tweede oorzaak.” Dat heet het woord terugnemen.\n\nGeen “zoals ik al zei” en geen “mag ik nu”. Het eerste klinkt als een verwijt, het tweede als een leerling."
     ],
     "why": [
      "Zijn punt terugzeggen kost vier woorden. Hij weet dat het niet verdwijnt, en hoeft het niet te blijven herhalen."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Je zegt: “De eerste oorzaak: de platen voor de pers worden aan het eind van de dag gemaakt, in…”\n\nGijs: “Ja, en die plaatmachine hapert sinds maandag ook nog.”\n\nDat wist je niet. “Ga maar,” zeg je, en je schrijft op: platen.\n\nGijs vertelt over de machine. Als hij ademhaalt, zeg je: “Die haperende machine neem ik mee. Ik was bij de platen: die worden in één keer gemaakt, aan het eind van de dag.”"
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "third",
     "title": "De derde keer",
     "teach": [
      "Niels komt voor de derde keer. Nog een keer dezelfde zin, of harder praten, helpt nu weinig.\n\nZeg hardop dat je merkt dat het hem hoog zit, zonder verwijt. Stel voor dat hij eerst alles vertelt en dat jij daarna je verhaal afmaakt. Is er een voorzitter, dan kun je haar ook vragen om jou twee minuten te geven.\n\nEn zoek hem na afloop even op."
     ],
     "why": [
      "Drie keer hetzelfde punt betekent meestal dat hij denkt dat niemand het meeneemt. Dat los je niet op door je zin beter te verdedigen."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Een ronde: de derde keer",
     "teach": [
      "Nu een ronde Echte situaties. Iemand onderbreekt je voor de derde keer en jij pakt het woord terug.\n\nLees de opdracht, ga staan en kijk naar een lege stoel: daar zit hij. Zeg je zin tegen die stoel, rustig en niet harder dan je praat. Houd het kort: hij moet na jouw zin nog aan de beurt kunnen komen."
     ],
     "why": [
      "Vlak na de derde keer is de neiging om te snauwen groot. Heb je de zin al eens hardop gezegd, dan ligt er iets rustigers klaar."
     ],
     "drill": {
      "id": "real",
      "promptId": "work:w21"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Twee mensen, één verhaal",
     "teach": [
      "Nu hardop. Petra vraagt waarom de vrijdagorders te laat weggaan. De feiten blijven in beeld.\n\nPraat gewoon door: onderweg komt Niels ertussen. Kies zelf: je zin afmaken, of het woord geven en terugnemen. Eindig bij je voorstel.\n\nNeem je niet op? Tik dan zelf op “Volgende zin”, midden in een zin."
     ],
     "why": [
      "Je weet dat hij komt, maar niet bij welk woord. Zo gaat het in een overleg ook, en dan wil je al snel harder of sneller gaan praten."
     ],
     "voice": {
      "kind": "reply",
      "text": "Oorzaak één: klanten sturen bestanden laat. Twee: drukplaten worden in één ronde gemaakt, aan het eind van de dag. Voorstel: twee rondes, elf en drie uur, twee weken proef.",
      "lines": [
       "Vertel. Waarom gaan onze vrijdagorders steeds te laat de deur uit?",
       "Ho, wacht even. Mijn mensen treuzelen niet met die platen. Wij krijgen de bestanden soms pas om vier uur binnen."
      ],
      "cutIn": 15,
      "seconds": 90,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "cameBack",
       "decisionSaid",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "Wat een collega in de gang kan zeggen: “Knap. Je liet hem uitpraten en toch kreeg je je voorstel erdoor.”",
   "recall": [
    {
     "q": "Je zegt net dat de platen te laat klaar zijn, en Niels roept: “En de inkt dan!” Je zin is bijna af. Je wilt die zin afmaken en het rustig houden. Wat zeg je?",
     "hint": "Wat krijgt hij met jouw zin te horen over wat er zo gaat gebeuren?",
     "options": [
      "“Nog vijf woorden, Niels, en dan de inkt.”",
      "“Niels, nu praat je door mij heen. Dat is lastig.”",
      "“Ik vertel eerst mijn verhaal, daarna de vragen.”",
      "“Sorry, de inkt. Zeg maar, ik wacht wel even.”"
     ],
     "answer": "“Nog vijf woorden, Niels, en dan de inkt.”",
     "why": "Hij weet dat jij nog even praat en dat de inkt daarna komt. Zeggen dat hij door je heen praat klopt, maar dan gaat het over hem. “Eerst mijn verhaal” vraagt veel meer dan een zin, en hij wacht dat niet af."
    },
    {
     "q": "Je legt Petra, de directeur, uit waarom vrijdagorders te laat weggaan, en er komt steeds iemand tussen. In welke gevallen geef je het woord bewust weg? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Stel bij elk geval: kan dit wachten tot je zin af is?",
     "options": [
      "Niels zegt dat de nieuwe inkt sinds gisteren niet droogt, nieuw voor jou",
      "Niels wil even kwijt dat het dinsdag ook erg druk was",
      "Petra vraagt of dit de klant van aanstaande vrijdag raakt",
      "Een collega maakt een grapje over de koffie uit de automaat",
      "Een drukker zegt fel dat zijn ploeg de schuld krijgt"
     ],
     "answers": [
      "Niels zegt dat de nieuwe inkt sinds gisteren niet droogt, nieuw voor jou",
      "Petra vraagt of dit de klant van aanstaande vrijdag raakt",
      "Een drukker zegt fel dat zijn ploeg de schuld krijgt"
     ],
     "why": "Een nieuw feit en een vraag van de directeur gaan voor. Wie fel zegt dat zijn ploeg de schuld krijgt, hoort je uitleg pas als hij zelf is gehoord. De drukke dinsdag kan na je zin, en een grapje over de koffie vraagt hooguit een glimlach."
    },
    {
     "q": "Niels is klaar over de pers die vlekken geeft. Jij was bij de tweede oorzaak: de bestanden komen laat. Met welke zin ga je daar verder, zonder dat Niels zich weggezet voelt?",
     "hint": "Wat hoort Niels over zijn punt, en wat hoort de rest over waar je bent?",
     "options": [
      "“Zoals ik al aan het zeggen was: de bestanden komen laat.”",
      "“De pers noteer ik. Terug naar oorzaak twee: de bestanden.”",
      "“Ben je klaar? Dan kan ik nu eindelijk naar de bestanden.”",
      "“Sterk punt. Misschien moeten we daar maar eerst over praten.”"
     ],
     "answer": "“De pers noteer ik. Terug naar oorzaak twee: de bestanden.”",
     "why": "Zijn punt blijft staan en jij bent weer bij het jouwe. “Zoals ik al aan het zeggen was” klinkt als een tik op de vingers. En wie voorstelt eerst over de pers te praten, geeft het hele verhaal weg."
    },
    {
     "q": "Je legt de ploeg iets uit en hebt geen haast. Niels onderbreekt je voor de derde keer, weer over de machine. Twee keer zei je al: “Straks ben jij.” Hij wordt er alleen maar feller van. Wat is nu het beste?",
     "kind": "best",
     "hint": "Wat heb je de vorige twee keer al geprobeerd?",
     "options": [
      "“Ik maak mijn zin even af, Niels. Daarna ben jij.”",
      "“Niels, dit is de derde keer. Zo werkt dit niet, hoor.”",
      "“Prima, vertel jij het verder maar, jij weet dit beter.”",
      "“Niels, dit zit je hoog. Vertel alles, dan rond ik af.”"
     ],
     "answer": "“Niels, dit zit je hoog. Vertel alles, dan rond ik af.”",
     "close": "“Ik maak mijn zin even af, Niels. Daarna ben jij.”",
     "why": "Wachten hielp twee keer niet: de machine zit hem dwars, en zolang hij dat niet kwijt kan, komt hij terug. Laat hem dus vertellen, en spreek af dat jij daarna verdergaat. De eerste keer was “ik maak mijn zin even af” wel goed. Tellen hoe vaak hij het deed, geeft ruzie."
    },
    {
     "q": "Niels valt in met iets wat jij niet wist, over de nieuwe lijm. Jij zegt “Ga maar”. Zet het vervolg in de goede volgorde.",
     "kind": "order",
     "hint": "Wat kun je pas terugzeggen als je het helemaal gehoord hebt?",
     "items": [
      "Je zet één woord op je blad: waar jij was",
      "Je luistert tot hij klaar is",
      "Je zegt zijn punt in een paar woorden terug",
      "Je zegt waar je was en gaat verder"
     ],
     "why": "Het woord op je blad zet je meteen, want na zijn verhaal ben je het kwijt. Dan luister je, zeg je zijn punt terug en pak je je eigen draad."
    },
    {
     "q": "Je bent net aan je voorstel begonnen en Niels valt in: “Twee plaatrondes, dat trekt mijn ploeg niet!” Jij kent zijn rooster niet. Zonder zijn ploeg kan je plan niet doorgaan. Wat doe je?",
     "hint": "Wie van jullie weet hier het meest van?",
     "options": [
      "Je geeft hem het woord, want hij weet iets wat jij niet weet",
      "Je maakt eerst je hele voorstel af, dan snapt hij het verband",
      "Je zegt dat twee rondes in een proef best te doen moeten zijn",
      "Je belooft het later uit te zoeken en praat verder over je plan"
     ],
     "answer": "Je geeft hem het woord, want hij weet iets wat jij niet weet",
     "why": "Of de ploeg het trekt, beslist over je voorstel. Praat je eerst af, dan leg je iets uit dat misschien niet kan. “Best te doen” zeg je zonder het rooster te kennen."
    }
   ],
   "practice": [
    {
     "q": "Je neefje van zes komt voor de derde keer door je verhaal met een dinosaurus. Twee keer zei je “zo meteen”. Wat werkt nu?",
     "hint": "Wat wil hij eigenlijk, en wat wil jij daarna nog?",
     "options": [
      "“Nu even niet!” en dan iets harder verder vertellen",
      "“Vertel alles over die T. rex, daarna mag ik weer.”",
      "“Zo meteen, zei ik al,” en doorpraten alsof hij weg is",
      "“Jij wint,” en je eigen verhaal dan maar laten zitten"
     ],
     "answer": "“Vertel alles over die T. rex, daarna mag ik weer.”",
     "why": "Een derde “zo meteen” gelooft hij niet meer. Laat hem dus eerst vertellen, en spreek af dat jij daarna aan de beurt bent. Met een collega die steeds over hetzelfde begint, werkt het net zo."
    },
    {
     "q": "Je vertelt iets in een overleg en een collega praat door je heen. Wat doe je op elk van deze vier momenten?",
     "kind": "match",
     "hint": "Kijk per moment: wie heeft nu iets wat de zaal nodig heeft?",
     "pairs": [
      [
       "Hij vult iets kleins aan en je zin is bijna af",
       "Je zin afmaken"
      ],
      [
       "Hij weet iets wat jouw verhaal verandert",
       "Stoppen en hem laten vertellen"
      ],
      [
       "Hij is uitgesproken en iedereen kijkt rond",
       "Zijn punt kort herhalen en zelf verdergaan"
      ],
      [
       "Hij komt voor de derde keer met hetzelfde",
       "Zeggen dat je merkt dat het hem dwarszit"
      ]
     ],
     "why": "Is het klein, dan kan het wachten tot na je zin. Is het nieuw en belangrijk, dan moet iedereen het horen. Is hij klaar, ga dan zelf verder, anders begint iemand anders. En komt hij steeds terug, dan helpt alleen vragen wat er speelt."
    }
   ],
   "situation": {
    "scene": "Werkoverleg bij de drukkerij. Je zegt: “Vorige week gingen zes orders te laat weg, en vier daarvan…” De chef verkoop valt in: “Maar die klanten leverden zelf te laat aan.” Je weet dat dat voor twee orders klopt. Je zin is nog niet af, en zijn punt kan even wachten.",
    "ask": "Wat zeg je, en wat doe je daarna?",
    "model": "“Ik maak mijn zin even af. Vier daarvan wachtten op platen.” Dan kijk ik hem aan: “Jij zei: klanten leveren laat aan. Dat klopt voor twee.”",
    "rubric": [
     "Je houdt het woord met één rustige zin, zonder verwijt",
     "Je maakt alleen die zin af, niet je hele verhaal",
     "Daarna krijgt zijn punt de beurt"
    ]
   },
   "sayIt": "Zeg hardop, staand: je zin om het woord te houden, en je zin om het terug te nemen. Drie keer, steeds even rustig.",
   "terms": [
    {
     "term": "het woord houden",
     "def": "Terwijl iemand je in de rede valt: met één rustige zin zeggen dat je je zin afmaakt, en alleen dat doen."
    },
    {
     "term": "het woord terugnemen",
     "def": "Nadat de ander is uitgepraat: zijn punt kort terugzeggen en dan zeggen waar je was."
    }
   ]
  },
  {
   "id": "speak.pressure.loaded",
   "gist": "Hoor wat een vraag voor waar aanneemt, geef toe wat klopt, benoem de aanname en geef antwoord.",
   "title": "Een vraag met een addertje",
   "pre": [
    {
     "q": "Op een bloemenveiling vraagt een teamleider: “Waarom maken jullie alles ingewikkelder?” Jullie voerden één extra scan in. Wat valt je op?",
     "hint": "Wat moet al waar zijn voordat je op “waarom” kunt antwoorden?",
     "options": [
      "Hij neemt al aan dat het ingewikkelder is",
      "Hij wil weten hoe lang die scan duurt",
      "Hij is tegen de scan en wil er niet aan",
      "Hij vraagt om uitleg van het hele plan"
     ],
     "answer": "Hij neemt al aan dat het ingewikkelder is",
     "why": "Leg je meteen uit waarom, dan zeg je eigenlijk dat het ingewikkelder is. Dat staat nog niet vast. Of hij tegen de scan is, weet je ook niet: hij kan best een punt hebben. Vraag dus eerst wat er voor hem lastiger werd."
    }
   ],
   "parts": [
    {
     "id": "spot",
     "title": "Wat neemt de vraag aan?",
     "teach": [
      "Op de veiling vraagt Ronald, ploegleider: “Waarom duurt die nieuwe scan van jullie zo lang?” Wie begint met uitleggen, heeft al toegegeven dat hij lang duurt. Misschien is dat niet eens gemeten.\n\nWat een vraag stilletjes voor waar houdt, heet hier de aanname. Zit er iets in waar je last van krijgt, dan zit er een addertje onder.\n\nNiet elke scherpe vraag heeft er een. “Waar staat de scanner?” is gewoon een vraag."
     ],
     "why": [
      "Een aanname hoor je slecht, omdat ze niet als bewering klinkt. Zet er in je hoofd “is dat zo?” achter, en ze komt boven."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "fair",
     "title": "Geef toe wat klopt",
     "teach": [
      "Nog eens Ronald: “Waarom duurt die scan van jullie zo lang?” Drie stappen. Eerst wat terecht is: “Vanochtend stond er een rij bij de poort, dat klopt.” Dan de aanname, rustig en zonder zijn woord te herhalen: “Of dat door de scan komt, weet ik nog niet.” Dan antwoord: “Morgen klok ik met en zonder.”\n\nZeg niet “hij duurt niet lang”. Dan hangt het woord ‘lang’ nog een keer in de zaal, nu met jouw stem."
     ],
     "why": [
      "Een handleiding voor presentaties van Northern Illinois University raadt aan niet terug aan te vallen: haal de terechte kritiek uit de aanval en geef daar antwoord op. Dat is advies, geen proef."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "dodge",
     "title": "Niet ontwijken",
     "model": {
      "id": "speak.pressure.loaded.dodge",
      "after": 0
     },
     "teach": [
      "Na de aanname komt er een antwoord. Ontwijken kan op drie manieren: over iets anders beginnen, een vraag terugwerpen, of alleen zeggen dat de aanname niet klopt en dan stoppen.\n\n“Zo zit het niet” is geen antwoord. “Zo zit het niet: de oude scanner blijft er tot april naast staan” wel.\n\nKlopt de aanname gewoon? Sla het rechtzetten dan over en antwoord."
     ],
     "why": [
      "Wie iets vraagt en niets terugkrijgt, denkt al snel dat er iets te verbergen is. De mensen eromheen denken dat ook."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. In de kantine van de veiling vraagt Ronald, met zijn ploeg erbij: “Jullie hebben zeker al besloten dat mijn nachtploeg te duur is?”\n\nJe weet: er is niets besloten. De nacht draait wel de meeste overuren, en die ga je volgende week meten.",
      "ask": "Wat is terecht, wat is de aanname, en wat antwoord je?",
      "reveal": "“Ik kijk naar de nacht, dat klopt: daar zitten de meeste overuren. Besloten is er niets. Volgende week meet ik waar die uren aan opgaan, en ik wil dat jij meekijkt.”\n\nEr staat nergens “te duur”. Hij hoort wat waar is, wat niet, en wat er nu gebeurt."
     },
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Een ronde met een directeur",
     "teach": [
      "Nu een ronde Spreekstructuren. Een directeur stelt je een vraag met een addertje. De app laat de drie stappen zien, dus kiezen hoef je niet.\n\nNeem een paar tellen. Zoek eerst wat de vraag voor waar houdt, en daarna wat eraan klopt. Begin dan pas met praten, en eindig bij je antwoord."
     ],
     "why": [
      "Bij zo’n vraag wil je lijf meteen verdedigen. Twee tellen zoeken naar de aanname haalt de scherpte uit je eerste zin."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f67",
      "frameKnown": true
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "“Hoe oud ben jij eigenlijk?”",
     "teach": [
      "Nu hardop. Een man van de veiling twijfelt aan jou: je leeftijd, je ervaring. De feiten blijven in beeld.\n\nGeef toe wat klopt, zonder jezelf kleiner te maken. Zeg wat je wel komt doen. En beweer niets wat je niet hebt gezien.\n\nHij wacht misschien niet tot je klaar bent."
     ],
     "why": [
      "Over je leeftijd win je geen discussie, en dat hoeft ook niet. Wel over wat je hebt gezien en wat je daarna doet."
     ],
     "voice": {
      "kind": "reply",
      "text": "Je bent 28, drie jaar consultant, nooit op een veiling gewerkt. Je liep twee dagen mee: karren wachten het langst bij de uitgang van de koeling.",
      "lines": [
       "Hoe oud ben jij eigenlijk? Wij doen dit al twintig jaar, en nu komt iemand zonder ervaring ons vertellen dat het fout gaat?",
       "En wat heb jij in twee dagen gezien dat wij nog niet wisten?"
      ],
      "cutIn": 20,
      "seconds": 90,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "namedAssumption",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "Wat een ploegleider later kan zeggen: “Ik zat je te pesten met die vraag, en je gaf gewoon antwoord.”",
   "recall": [
    {
     "q": "Je staat bij de ochtendploeg van de veiling. In sommige vragen zit al een bewering verstopt die je niet zomaar moet slikken. In welke vragen? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Zet achter elke vraag “is dat zo?” en kijk bij welke dat iets betekent.",
     "options": [
      "“Hoeveel karren gaan er op een ochtend door de poort?”",
      "“Sinds wanneer mogen consultants onze planning overhoop gooien?”",
      "“Wie van jullie is er morgenochtend om zes uur bij?”",
      "“Waarom moet mijn ploeg jullie fouten weer oplossen?”",
      "“Stoppen jullie er straks ook weer halverwege mee?”"
     ],
     "answers": [
      "“Sinds wanneer mogen consultants onze planning overhoop gooien?”",
      "“Waarom moet mijn ploeg jullie fouten weer oplossen?”",
      "“Stoppen jullie er straks ook weer halverwege mee?”"
     ],
     "why": "Overhoop gooien, jullie fouten en weer halverwege stoppen staan al vast in de vraag. Hoeveel karren er gaan en wie er om zes uur is, vraagt gewoon om een antwoord."
    },
    {
     "q": "Ronald zegt: “Die route van jullie heeft dinsdag alles vertraagd.” Dinsdag liep het traag, maar er stond ook een lift stil. Je wilt eerlijk zijn, zonder meer te beweren dan je weet. Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Er zijn twee dingen in zijn zin. Welke daarvan staat vast?",
     "options": [
      "“Dinsdag liep het traag. Woensdag meet ik opnieuw, dan weten we meer.”",
      "“Dinsdag liep het traag. Of het de route was, weet ik niet: de lift stond stil.”",
      "“De route heeft niets vertraagd. Dat was de lift, dat zag je zelf.”",
      "“Ik snap dat je baalt. Een nieuwe route vraagt gewoon wat gewenning.”"
     ],
     "answer": "“Dinsdag liep het traag. Of het de route was, weet ik niet: de lift stond stil.”",
     "close": "“Dinsdag liep het traag. Woensdag meet ik opnieuw, dan weten we meer.”",
     "why": "Hij krijgt gelijk over dinsdag, en hoort dat de oorzaak nog open is. Alleen opnieuw meten is netjes, en genoeg als je niets van een andere oorzaak weet. Maar jij weet van de lift, en zonder die zin blijft “het was de route” staan. Dat het de lift was, weet je ook niet."
    },
    {
     "q": "Je wilt dat karren in het magazijn minder lang wachten. De mensen blijven. Marit, hoofd logistiek, vraagt voor de hele groep: “Hoeveel banen kost dit grapje?” Wat antwoord je?",
     "hint": "Wat wil de groep na jouw zin weten?",
     "options": [
      "“Geen. We pakken het wachten aan, en iedereen blijft.”",
      "“Daar gaat het niet om. We pakken karren aan die wachten.”",
      "“Maak je geen zorgen over banen. Zo is dit niet bedoeld.”",
      "“Wie heeft jou verteld dat er banen weg zouden gaan?”"
     ],
     "answer": "“Geen. We pakken het wachten aan, en iedereen blijft.”",
     "why": "Ze vraagt hoeveel, dus begin met het getal. “Daar gaat het niet om” is waar, maar de groep hoort dat je de vraag ontwijkt. Geruststellen zonder getal maakt mensen juist ongerust, en met een vraag terug krijgt Marit een verhoor."
    },
    {
     "q": "Jullie proef werd duurder, omdat je extra karren moest huren. De financieel directeur vraagt scherp: “Waarom kostte die proef meer dan gepland?” Wat zeg je?",
     "hint": "Is wat de vraag aanneemt waar of niet?",
     "options": [
      "“Duurder was hij wel, maar of hij té duur was, zie je later pas.”",
      "“Dat klopt, maar de proef verdient zich straks snel terug.”",
      "“Dat klopt, en dat spijt me. De volgende keer reken ik beter.”",
      "“Door de huur van extra karren. Die had ik niet meegerekend.”"
     ],
     "answer": "“Door de huur van extra karren. Die had ik niet meegerekend.”",
     "why": "De toon is scherp, maar de vraag klopt en je weet het antwoord. Er valt niets recht te zetten, dus geef je de reden. Na “dat spijt me” of “verdient zich terug” weet hij nog steeds niet waaróm het duurder werd, en vraagt hij het nog een keer."
    },
    {
     "q": "Jullie nieuwe planbord hangt er een maand. De dag- en de avondploeg gebruiken het, de nachtploeg niet. De teamleider van de nacht vraagt: “Dat bord is toch al mislukt?” Je wilt eerlijk zijn én het bord verdedigen. Wat zeg je?",
     "hint": "Welk deel van “mislukt” kun je bevestigen?",
     "options": [
      "“Mislukt is het niet. Twee van de drie ploegen gebruiken het.”",
      "“In de nacht loopt het nog niet, dat klopt. De andere ploegen gebruiken het.”",
      "“Zoiets heeft tijd nodig. De nacht gaat het vanzelf ook gebruiken.”",
      "“Tja, het loopt niet. We kijken of we er beter mee kunnen stoppen.”"
     ],
     "answer": "“In de nacht loopt het nog niet, dat klopt. De andere ploegen gebruiken het.”",
     "why": "Je geeft toe wat klopt, en zet daarna het beeld recht met een feit. “Twee van de drie” is ook een feit, maar je verzwijgt zijn eigen ploeg. Dan gelooft hij de rest ook minder. Stoppen geeft meer toe dan waar is."
    },
    {
     "q": "Ronald vraagt voor zijn ploeg: “Jij bent toch 28? Wat weet jij nou van bloemen?” Je komt meten hoe lang de karren wachten. Je wilt dat ze straks met je meewerken. Wat antwoord je?",
     "hint": "Waar heb je hem voor nodig, en wat kom jij brengen?",
     "options": [
      "“Mijn leeftijd doet er niet toe, ik heb dit vaker gedaan dan je denkt.”",
      "“28, ja. Maar bloemen of niet, mijn bureau heeft dit vaker gedaan.”",
      "“Van bloemen weinig, klopt. Ik meet de wachttijd, en daarvoor heb ik jullie nodig.”",
      "“Klopt, ik weet er weinig van. Ik hoop dat jullie wat geduld met me hebben.”"
     ],
     "answer": "“Van bloemen weinig, klopt. Ik meet de wachttijd, en daarvoor heb ik jullie nodig.”",
     "why": "Je geeft toe wat waar is en zegt wat jij wel komt doen. Je leeftijd of je bureau verdedigen gaat over jou. Om geduld vragen maakt je kleiner en beantwoordt niets."
    }
   ],
   "practice": [
    {
     "q": "In sommige vragen zit al iets verstopt dat de vrager voor waar houdt. Wat is dat bij elk van deze vragen?",
     "kind": "match",
     "hint": "Welke zin moet al kloppen voordat de vraag zin heeft?",
     "pairs": [
      [
       "“Wanneer halen jullie dat bord weer weg?”",
       "Het bord gaat verdwijnen"
      ],
      [
       "“Waarom wil niemand meer in de nacht werken?”",
       "De nacht is niet gewild"
      ],
      [
       "“Hoe lossen jullie je eigen rommel op?”",
       "De rommel komt van jullie"
      ]
     ],
     "why": "Elke vraag doet alsof er al iets vaststaat. Wie meteen uitlegt wanneer, waarom of hoe, zegt daarmee ongemerkt dat het klopt. Kijk dus eerst of het wel waar is."
    },
    {
     "q": "Ronald zegt: “Door jullie staat mijn ploeg te wachten.” Ze wachtten dinsdag echt, bij de koeling. Zet je antwoord in de goede volgorde.",
     "kind": "order",
     "hint": "Wat mag hij eerst horen: waar je het mee eens bent, of waar niet?",
     "items": [
      "“Dinsdag stonden ze te wachten, dat klopt.”",
      "“Dat het door ons komt, is niet gemeten.”",
      "“Morgen meet ik bij de koeling.”"
     ],
     "why": "Eerst het deel dat waar is, dan de aanname, dan wat er nu gebeurt. Begin je met wat niet klopt, dan hoort hij de rest niet meer."
    }
   ],
   "situation": {
    "scene": "Overleg bij de bloemenveiling. De chef van de koeling zegt hardop: “Jullie komen zeker vertellen dat wij te langzaam werken?” Je hebt gemeten dat karren het langst bij de uitgang van de koeling wachten. Waarom, weet je nog niet.",
    "ask": "Wat zeg je, in drie zinnen?",
    "model": "“Ik kijk naar de koeling, dat klopt: daar wachten de karren het langst. Dat het aan jullie tempo ligt, heb ik niet gezien. Dinsdag wil ik met jou uitzoeken waarop ze wachten.”",
    "rubric": [
     "Je geeft toe wat klopt",
     "Je benoemt de aanname zonder ‘te langzaam’ te herhalen",
     "Je eindigt met wat jij nu gaat doen"
    ]
   },
   "sayIt": "Welke vraag met een addertje kun jij deze week krijgen? Zeg hardop wat klopt, wat de aanname is en wat je antwoordt.",
   "terms": [
    {
     "term": "aanname",
     "def": "Wat een vraag voor waar houdt zonder het te zeggen."
    },
    {
     "term": "addertje",
     "def": "Het stuk in een vraag dat je bijt als je gewoon antwoordt."
    }
   ]
  },
  {
   "id": "speak.pressure.dontknow",
   "gist": "Zeg bij elke vraag wat je weet, wat je denkt en wat niet, hoor wanneer het om vertrouwen gaat en beloof klein.",
   "title": "“Dat weet ik niet” in een volle zaal",
   "pre": [
    {
     "q": "Volle zaal bij een waterbedrijf. De manager vraagt waarom het nachtverbruik in wijk West stijgt. Je vermoedt een lek. Onderzocht is dat nog niet. Wat zeg je?",
     "hint": "Wat heb je gemeten, en wat heb je erbij bedacht?",
     "options": [
      "“Het is een lek, dat zie je aan het verbruik ’s nachts.”",
      "“Dat het stijgt, zien we. Een lek is mijn vermoeden.”",
      "“Daar kan ik op dit moment nog niets over zeggen.”",
      "“Dat kan aan de zomer of aan een lek liggen, geen idee.”"
     ],
     "answer": "“Dat het stijgt, zien we. Een lek is mijn vermoeden.”",
     "why": "Zo geef je wat je hebt en zegt je erbij hoe zeker het is. “Het is een lek” maakt van je vermoeden een feit. Niets zeggen is veilig, maar dan gaat de zaal zelf raden."
    }
   ],
   "parts": [
    {
     "id": "split",
     "title": "Weten, denken, niet weten",
     "model": {
      "id": "speak.pressure.dontknow.split",
      "after": 0
     },
     "teach": [
      "Jaap, de lekexpert van het waterbedrijf, vraagt wat er in West speelt. Zet voor elke zin het label: “We zien dat de meter drie nachten meer aangeeft. Ik denk aan een lek. Waar, weet ik niet.”\n\nWeten en denken zeg je met verschillende woorden, zodat niemand ze hoeft te raden. In “Professioneel tijd kopen”, bij Projecten, zag je dat voor één vraag. Hier zit een zaal mee te luisteren."
     ],
     "why": [
      "Klinkt alles even zeker, dan onthoudt de zaal je vermoeden als feit. Volgende week krijg je dat terug."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "row",
     "title": "Drie vragen achter elkaar",
     "teach": [
      "Waar zit het lek? Hoeveel water? Hoe oud is de leiding? Drie keer moet je zeggen dat je het niet weet, en het voelt alsof je verhaal wegloopt.\n\nGa niet sneller praten, en vul de derde niet met een gok om er toch één te hebben. Zeg kort dat je dit ook niet weet, en zet dan neer wat wel overeind staat: “Drie nachten meer in West, de andere wijken gelijk.”"
     ],
     "why": [
      "Na drie gaten onthoudt de zaal de gaten. Eén zin met wat wel vaststaat, geeft ze weer iets om aan vast te houden."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "trust",
     "title": "Gaat het nog om het lek?",
     "model": {
      "id": "speak.pressure.dontknow.trust",
      "after": 0
     },
     "teach": [
      "Soms is de vraag geen vraag naar een feit: “Hebben jullie dit wel goed gemeten?” Of dezelfde twijfel komt terug in andere woorden. Dan is het een vertrouwensvraag.\n\nEen getal erbij helpt dan weinig. Laat zien hoe je weet wat je weet: wie mat, waarmee, wat er mis kan zijn. En vraag hun expert mee te kijken. Neemt de vraag iets aan wat niet klopt, zeg dat rustig."
     ],
     "why": [
      "Jaap kent die leidingen al jaren. Zegt een buitenstaander dat de meting goed is, dan gelooft hij dat minder snel dan zijn eigen ogen."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "promise",
     "title": "Wat je voor iedereen belooft",
     "teach": [
      "In een volle zaal belooft het snel. Beloof alleen wat jij zelf kunt leveren, met een dag, en noem wie je erbij nodig hebt.\n\nNiet: “Voor de zomer zijn de oude leidingen vervangen.” Wel: “Woensdag heb je van mij een lijst van de oudste leidingen. Daar heb ik iemand van het archief bij nodig.”\n\nWat je niet in de hand hebt, beloof je niet. Zeg wel wat de volgende stap is."
     ],
     "why": [
      "Een belofte voor twintig mensen onthoudt iedereen. Haal je haar niet, dan twijfelen ze ook aan de meting die wel klopte."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Aan het eind vraagt Heleen, directeur bij het waterbedrijf: “Dus wanneer is dat lek dicht?”\n\nJe hebt drie nachten meting. De meter is niet getest; dat kan Jaap donderdag doen. Zoeken en graven plant een andere afdeling, en die planning ken je niet.",
      "ask": "Wat weet je, wat beloof je, en wie noem je?",
      "reveal": "“Dat weet ik niet, want eerst moet vaststaan dat er een lek is en waar. Donderdag test Jaap de meter. Vrijdag hoor je van mij de uitkomst en wie dan gaat zoeken.”\n\nGeen datum voor het dichten. Wel een dag, een naam en een volgende stap die je zelf kunt halen."
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "reply",
     "title": "Drie vragen, hardop",
     "teach": [
      "Nu hardop. De zaal zit vol en de vragen komen achter elkaar. De feiten blijven in beeld.\n\nZeg bij elk antwoord in welk vakje het zit: we zien, ik denk, weet ik niet. Luister bij de derde goed: gaat het nog om het water?"
     ],
     "why": [
      "Eén keer “weet ik niet” zeggen lukt wel. De derde keer, met dezelfde rustige stem, moet je geoefend hebben."
     ],
     "voice": {
      "kind": "reply",
      "text": "Drie nachten: wijk West 12 procent meer, andere wijken gelijk. Vermoeden: lek. Plek onbekend. Meter niet getest; hun expert Jaap kan dat donderdag doen.",
      "lines": [
       "Oké, waar zit dat lek dan precies?",
       "En hoeveel water zijn we daar per dag aan kwijt?",
       "Hebben jullie dit eigenlijk wel goed gemeten? Wanneer weten we het nou zeker?"
      ],
      "seconds": 120,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "knowThink",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r4",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "Wat hun eigen expert na afloop kan zeggen: “Je zei drie keer dat je iets niet wist. Daarom geloof ik de rest.”",
   "recall": [
    {
     "q": "Je las drie nachten lang de meters van alle wijken uit. Alleen die van West gaf steeds 12 procent meer aan. In West liggen ook de oudste leidingen. Welke zinnen mag je met “we zien” beginnen? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Wat stond er echt op de meters, en wat heeft iemand erbij gedacht?",
     "options": [
      "“…dat er die nachten in West een leiding heeft gelekt.”",
      "“…dat de meter van West drie nachten hoger stond.”",
      "“…dat de oude leidingen voor de stijging zorgen.”",
      "“…dat de andere wijken in die nachten gelijk bleven.”",
      "“…dat het volgende week weer zo zal zijn.”"
     ],
     "answers": [
      "“…dat de meter van West drie nachten hoger stond.”",
      "“…dat de andere wijken in die nachten gelijk bleven.”"
     ],
     "why": "Alleen de meterstanden zijn gezien. Een lek en de oude leidingen zijn verklaringen, en volgende week is een verwachting. Die kun je noemen, met “ik denk” ervoor."
    },
    {
     "q": "Je onderzoekt waarom wijk West zoveel water verbruikt. Jaap vraagt waar het lek zit, hoeveel water het is en hoe oud de leiding is. Je weet het alle drie niet. Hij moet je ook volgende week nog geloven. Wat zeg je op de derde vraag?",
     "hint": "Waar moet de zaal na deze beurt aan kunnen vasthouden?",
     "options": [
      "“Die leiding is een jaar of veertig, schat ik zo.”",
      "“Sorry, ik weet weinig vandaag. Ik kwam misschien te vroeg.”",
      "“Ook niet. Wat vaststaat: ’s nachts vraagt West meer water.”",
      "“Ook niet. Zullen we de vragen bewaren tot na het overleg?”"
     ],
     "answer": "“Ook niet. Wat vaststaat: ’s nachts vraagt West meer water.”",
     "why": "Je bent eerlijk, en de mensen horen ook wat je wel weet. “Een jaar of veertig” is een gok, die ze zullen onthouden als feit. Sorry zeggen hoeft niet: dat je drie dingen nog niet weet, maakt je bezoek niet mislukt."
    },
    {
     "q": "In de zaal vraagt lekexpert Jaap voor de derde keer: “Hoe weet je dat die watermeter klopt?” Je gaf al twee keer meetcijfers. Hij kent de meters hier al jaren, jij las ze alleen uit. Wat is het beste antwoord?",
     "hint": "Hij kreeg al cijfers. Waarom vraagt hij het dan nog eens?",
     "options": [
      "“Drie nachten gaven hetzelfde beeld. Ik stuur je straks de hele reeks.”",
      "“Goede vraag. Dat zoek ik uit, en vrijdag krijg je van mij antwoord.”",
      "“Dat weet ik niet. Wat wel vaststaat: de andere wijken bleven gelijk.”",
      "“Dat weet ik niet zeker. Wil jij hem donderdag samen met mij testen?”"
     ],
     "answer": "“Dat weet ik niet zeker. Wil jij hem donderdag samen met mij testen?”",
     "why": "Vraagt een kenner iets voor de derde keer, dan gaat het om vertrouwen. Bij een test ziet hij het zelf. Zeggen wat wel vaststaat, werkt goed als je feiten mist. Maar cijfers gaf je al twee keer, en een meter die fout staat, staat ook drie nachten fout."
    },
    {
     "q": "Heleen vraagt voor iedereen: “Wanneer weten we hoeveel water we kwijt zijn?” Jaap kan maandag twee meters vergelijken. Het rekenwerk plant een andere afdeling. Wat beloof je?",
     "hint": "Wat heb jij zelf in de hand, en wanneer?",
     "options": [
      "“Dinsdag weten we hoeveel er weglekt. Daar zorg ik voor.”",
      "“Dinsdag hoor je wat de twee meters zeggen. Jaap, doe jij mee?”",
      "“Zo snel als het kan. We gaan er hard mee aan de slag.”",
      "“Jaap kijkt maandag. Zodra er nieuws is, hoor je het.”"
     ],
     "answer": "“Dinsdag hoor je wat de twee meters zeggen. Jaap, doe jij mee?”",
     "why": "Een dag, iets wat je kunt leveren, en de naam van wie je nodig hebt. Het aantal liters heb je niet in de hand. “Zodra er nieuws is” heeft geen dag, dus niemand weet wanneer hij mag vragen."
    },
    {
     "q": "Je onderzoekt het waterverbruik in wijk West. Je hebt de meterstanden, een vermoeden van een lek en donderdag een test. Na drie vragen zegt Heleen: “Dus eigenlijk weten jullie niks.” Je wilt dat ze een eerlijk beeld krijgt. Wat zeg je?",
     "hint": "Wat neemt haar zin aan, en wat daarvan is waar?",
     "options": [
      "“West gebruikt meer, dat staat vast. De plek weet ik nog niet.”",
      "“Dat is te sterk. We weten intussen best veel van die wijk.”",
      "“Klopt, er is nu weinig zeker. Donderdag weten we meer.”",
      "“We weten dat West lekt. De plek zoeken we nog even op.”"
     ],
     "answer": "“West gebruikt meer, dat staat vast. De plek weet ik nog niet.”",
     "why": "Je laat met één feit zien dat “niks” niet klopt, en je bent eerlijk over de rest. “Best veel” zegt niet wat je dan weet. Met “er is weinig zeker” doe je alsof je meting niet telt. En dat West lekt, is nog maar een vermoeden."
    }
   ],
   "practice": [
    {
     "q": "De weerman op de radio doet het goed. Koppel elke zin aan wat hij ermee zegt.",
     "kind": "match",
     "hint": "Welke zin gaat over iets wat al gebeurd is?",
     "pairs": [
      [
       "“Vannacht viel er twaalf millimeter.”",
       "Dat weet hij"
      ],
      [
       "“Morgenmiddag komt er waarschijnlijk een bui.”",
       "Dat denkt hij"
      ],
      [
       "“Of je barbecue over drie weken droog blijft? Geen idee.”",
       "Dat weet hij niet"
      ]
     ],
     "why": "Niemand zet de radio uit omdat de weerman over drie weken niets weet. Juist omdat hij dat zegt, neem je zijn bui van morgen serieus."
    },
    {
     "q": "Je onderzoekt een mogelijk waterlek in wijk West. Je hebt al twee keer “weet ik niet” gezegd en daar komt de derde vraag, weer iets wat je niet weet. Zet je antwoord in volgorde.",
     "kind": "order",
     "hint": "Waar vroeg diegene naar, en waarmee wil je eindigen?",
     "items": [
      "“Ook dat weet ik niet.”",
      "“Wat wel vaststaat: West gebruikt ’s nachts meer.”",
      "“Dinsdag hoor je van mij wat de meting zegt.”"
     ],
     "why": "Eerst een eerlijk antwoord op de vraag, dan wat je wel weet, dan wanneer ze meer horen. Eindig je met “weet ik niet”, dan is dat wat de mensen onthouden."
    }
   ],
   "situation": {
    "scene": "Bewonersavond van het waterbedrijf, volle zaal. Een raadslid vraagt: “Kunt u garanderen dat de druk morgen weer goed is?” Je weet dat de ploeg om zeven uur begint aan de leiding. Hoe lang het duurt, weet niemand.",
    "ask": "Wat zeg je, en wat beloof je?",
    "model": "“Dat kan ik niet garanderen: we weten niet hoe lang het herstel duurt. Om zeven uur begint de ploeg. Om twaalf uur staat er op onze website hoe het gaat, daar zorg ik zelf voor.”",
    "rubric": [
     "Je zegt eerlijk wat je niet weet",
     "Je zegt wat er wel vaststaat",
     "Je belooft iets met een tijd dat jij zelf kunt leveren"
    ]
   },
   "sayIt": "Neem een onderwerp van je werk. Zeg hardop één zin met “we zien”, één met “ik denk” en één met “dat weet ik niet”.",
   "terms": [
    {
     "term": "weten en denken",
     "def": "Hardop uit elkaar houden wat gemeten of gezien is en wat jij erbij vermoedt."
    },
    {
     "term": "vertrouwensvraag",
     "def": "Een vraag die niet om een feit gaat, maar om of ze jou en je meting geloven."
    }
   ]
  },
  {
   "id": "speak.pressure.claim",
   "gist": "Een standpunt heeft een bewering, een reden en bewijs dat juist deze luisteraar zelf kan nagaan.",
   "title": "Bewering, reden, bewijs",
   "pre": [
    {
     "q": "In de dagstart zeg je: “We moeten de storingsritten anders verdelen.” Arjan, de voorman, vraagt: “Waarom?” Jij zegt: “Omdat dat beter is.” Wat heeft hij nu van je gehoord?",
     "hint": "Streep in gedachten het woordje “omdat” door. Wat weet hij na je tweede zin dat hij nog niet wist?",
     "options": [
      "Een mening met een reden, dus nu is hij aan zet",
      "Twee keer ongeveer hetzelfde: dat jij het wilt",
      "Een reden, maar nog geen voorstel om te volgen",
      "Bewijs, want jij ziet die ritten zelf"
     ],
     "answer": "Twee keer ongeveer hetzelfde: dat jij het wilt",
     "why": "“Beter” zegt alleen nog eens dat je het goed vindt. Er staat wel “omdat” voor, maar Arjan weet nog niet wat er dan beter wordt. Een echte reden is bijvoorbeeld: “Dan staat er sneller iemand bij de klant.”"
    }
   ],
   "parts": [
    {
     "id": "three",
     "title": "Drie verschillende dingen",
     "model": {
      "id": "speak.pressure.claim.three",
      "after": 0
     },
     "teach": [
      "Dagstart bij een bedrijf dat liften onderhoudt. Je zegt: “De bussen moeten ’s avonds al worden klaargezet.” Arjan haalt zijn schouders op: “Vind jij.”\n\nHij heeft gelijk. Je gaf alleen een bewering: wat jij vindt. Daar horen er twee bij.\n\nDe reden: waarom. “Dan hoeven de monteurs niet terug naar het magazijn.”\n\nHet bewijs: waaraan hij het kan zien. “Dinsdag reed er een twee keer terug voor een deurrol.”",
      "Een nee over je eigen tijd, zoals “Ik kan er geen klant bij hebben”, hoef je niet te bewijzen. Een mening over hoe anderen moeten werken wel.\n\nDe vorm om dit in dertig seconden te zeggen staat in “Dertig seconden met PREP”. Hier gaat het om wat erin zit: welke reden en welk bewijs kunnen je punt dragen."
     ],
     "why": [
      "De filosoof Stephen Toulmin beschreef in 1958 hoe een argument is opgebouwd: bewering, gronden, de stap daartussen en nog drie onderdelen. Wat je hier leert is een eenvoudige versie.",
      "Uit de praktijk: een mening over andermans werk zonder bewijs blijft hangen op wie het het hardst zegt."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "proof",
     "title": "Wat telt als bewijs?",
     "teach": [
      "Bewijs is iets wat de ander zelf zou kunnen nagaan: een telling, een dag en wat er gebeurde, een ding dat je kunt aanwijzen.\n\n“Iedereen weet dat” kan niemand nagaan. “Ik heb het gevoel” ook niet. En hoe een ander bedrijf het doet, zegt nog niet wat hier gebeurt.\n\nHeb je weinig gezien? Zeg dan hoe weinig: “Ik keek twee ochtenden mee.” Dat is klein bewijs, maar het is echt."
     ],
     "why": [
      "Blaas je twee ochtenden op tot “het gaat hier altijd mis”, dan is één goede ochtend genoeg om je hele verhaal onderuit te halen."
     ],
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "listener",
     "title": "Bewijs voor wie?",
     "teach": [
      "Dezelfde bewering, een andere luisteraar. Arjan wil dat zijn monteurs op tijd thuis zijn. Mirjam van de planning wil dat de afspraken met klanten kloppen. De directeur kijkt naar de kosten.\n\nKies het bewijs dat raakt aan waar deze persoon van wakker ligt. Verzin er niets bij: heb je voor hem niets geteld, dan weet je wat je nog te doen hebt."
     ],
     "why": [
      "Uit de praktijk: bewijs over iets waar de ander niet over gaat, levert een beleefd knikje op. Daarna gebeurt er niets."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Esther vindt dat storingsmeldingen vollediger moeten binnenkomen.\n\nTegen Mirjam van de planning zegt ze: “Vraag bij elke melding het liftnummer. Dan sturen we de goede monteur. (reden) Maandag stonden er twee bij het verkeerde gebouw. (bewijs)”\n\nTegen Arjan doet ze hetzelfde voorstel, met: “Maandag was een van je mensen daardoor pas om zeven uur thuis.”"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Zeg het tegen Arjan",
     "teach": [
      "Nu hardop, een halve minuut. De feiten blijven in beeld. Je praat tegen Arjan, de voorman.\n\nZeg eerst wat je vindt. Dan waarom. Dan één ding dat hij zelf kan nagaan. Stop daarna.\n\nLuister terug en vraag je bij elke zin af: is dit mijn bewering, mijn reden of mijn bewijs? Een zin die geen van de drie is, kan weg."
     ],
     "why": [
      "Op een opname hoor je snel of je een derde keer zegt dat je het echt een goed idee vindt."
     ],
     "voice": {
      "kind": "free",
      "text": "Twee weken geteld: bij 9 van de 60 ritten reed een monteur terug voor een onderdeel. Jij wilt de bussen de avond ervoor klaarzetten. Arjan wil zijn mensen op tijd thuis.",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "coreFirst",
       "clearEnd",
       "calmPace"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je na een dagstart kunt horen: “Kijk, als je het zo telt, wil ik er wel over praten.”",
   "recall": [
    {
     "q": "Jij vindt dat monteurs een storing pas mogen afmelden na een proefrit. Je zegt daar drie dingen over. Wat is elke zin?",
     "kind": "match",
     "hint": "Vraag bij elke zin: is dit wat je wilt, waarom je het wilt, of iets wat gebeurd is?",
     "pairs": [
      [
       "“Na elke reparatie hoort een proefrit, vóór het afmelden.”",
       "Bewering: wat jij vindt"
      ],
      [
       "“Dan merkt de monteur zelf dat het nog hapert, niet de klant.”",
       "Reden: waarom je dat vindt"
      ],
      [
       "“Vorige week belden drie klanten binnen een uur terug.”",
       "Bewijs: iets wat echt gebeurd is"
      ]
     ],
     "why": "De eerste zin is wat jij wilt. De tweede zegt waarom dat helpt. De derde is gebeurd en staat in de meldingen, dus die kan iedereen nakijken."
    },
    {
     "q": "Mirjam van de planning zegt: “Vrijdag is onze slechtste dag voor storingen.” Welke zin is daar bewijs voor?",
     "hint": "Met welke zin zou je in de meldingen kunnen gaan kijken of het klopt?",
     "options": [
      "“Want op vrijdag zit iedereen met zijn hoofd al in het weekend.”",
      "“Dus eigenlijk moeten we op vrijdag een monteur extra inplannen.”",
      "“In oktober: vrijdag 31 meldingen, de andere dagen hooguit 19.”",
      "“Vraag het maar aan de monteurs, die weten dat allemaal al lang.”"
     ],
     "answer": "“In oktober: vrijdag 31 meldingen, de andere dagen hooguit 19.”",
     "why": "Die cijfers kun je nakijken, en ze gaan precies over de vraag of vrijdag de slechtste dag is. “Met zijn hoofd in het weekend” is een mogelijke reden. “Een monteur extra” is alweer een nieuwe bewering."
    },
    {
     "q": "Je vindt dat zekeringen in elke bus een vaste plek moeten krijgen. Welke zinnen zijn bewijs dat Arjan zelf kan nagaan? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Stel dat hij zegt: “Laat zien.” Bij welke zinnen kun je dan iets tonen of aanwijzen?",
     "options": [
      "“Maandag zocht een monteur ruim tien minuten naar een zekering.”",
      "“Iedereen weet toch dat het in die bussen een grote rommel is.”",
      "“In drie van de vijf bussen lagen ze los tussen het gereedschap.”",
      "“Ik heb echt het gevoel dat er veel tijd in dat zoeken gaat zitten.”",
      "“Bij een goed bedrijf heeft gereedschap in de bus gewoon een eigen plek.”"
     ],
     "answers": [
      "“Maandag zocht een monteur ruim tien minuten naar een zekering.”",
      "“In drie van de vijf bussen lagen ze los tussen het gereedschap.”"
     ],
     "why": "De maandag en de vijf bussen kan Arjan navragen of bekijken. “Iedereen weet” en “ik heb het gevoel” zeggen hoe zeker je bent, niet wat er gebeurt. “Bij een goed bedrijf” gaat niet over deze bussen."
    },
    {
     "q": "Je wilt dat storingsmeldingen voortaan met een foto komen. Je legt het voor aan Arjan, die wil dat zijn monteurs op tijd thuis zijn. Wat is het beste bewijs voor hem?",
     "kind": "best",
     "hint": "Waar merkt hij zelf iets van?",
     "options": [
      "“Volgens de boekhouding scheelt een foto ons zo’n 9.000 euro aan monteursuren.”",
      "“Klanten vinden het prettig dat ze de monteur hun probleem mogen laten zien.”",
      "“Bij veel andere bedrijven gaat een melding al jaren met een foto erbij.”",
      "“Woensdag miste een monteur het eten thuis: hij had het verkeerde deel bij zich.”"
     ],
     "answer": "“Woensdag miste een monteur het eten thuis: hij had het verkeerde deel bij zich.”",
     "close": "“Volgens de boekhouding scheelt een foto ons zo’n 9.000 euro aan monteursuren.”",
     "why": "Het gaat over zijn man en zijn avond, en het is echt gebeurd. Het bedrag kan kloppen en is goed bewijs voor wie over de kosten gaat. Arjan gaat over zijn ploeg."
    },
    {
     "q": "Je wilt de dagstart om zeven uur, dan zijn de monteurs vóór de file weg. Hoelang ze nu in de file staan, heb je nog niet geteld. Arjan vraagt: “Hoeveel tijd scheelt dat dan?” Wat zeg je?",
     "hint": "Wat heb je wel, en wat heb je niet? Zeg niet meer dan dat.",
     "options": [
      "“Dat weet ik nog niet. Ik tel het volgende week en kom terug.”",
      "“Veel. Dat weet iedereen die hier om acht uur weleens wegrijdt.”",
      "“Reken maar op een half uur per monteur per dag.”",
      "“Het gaat om de file: wie later vertrekt, staat er langer in.”"
     ],
     "answer": "“Dat weet ik nog niet. Ik tel het volgende week en kom terug.”",
     "why": "Je hebt een reden en nog geen bewijs, en dat zeg je. Dat halve uur klinkt sterk, maar je hebt het verzonnen: telt iemand het na, dan gelooft Arjan je reden ook niet meer. “Wie later vertrekt, staat er langer in” is je reden nog een keer."
    }
   ],
   "practice": [
    {
     "q": "Je huisgenoot zegt: “Ik doe hier echt het vaakst de afwas.” Met welke zin komt hij met bewijs?",
     "hint": "Waarmee kun je zelf naar de keuken lopen om het na te kijken?",
     "options": [
      "“Omdat ik nu eenmaal niet tegen een vol aanrecht kan.”",
      "“Vraag maar aan mijn moeder, thuis was ik ook al zo.”",
      "“En jij vindt afwassen ook het vervelendste klusje dat er is.”",
      "“Op het rooster op de koelkast sta ik vijf van de zeven keer.”"
     ],
     "answer": "“Op het rooster op de koelkast sta ik vijf van de zeven keer.”",
     "why": "Het rooster hangt er, je kunt tellen. Dat hij niet tegen een vol aanrecht kan, verklaart misschien waarom. Wat jij van afwassen vindt, is een nieuw onderwerp. Dat bewaar je voor morgen."
    }
   ],
   "situation": {
    "scene": "Dagstart, zes monteurs en Arjan, de voorman. Jij vindt dat het logboek in de liftkamer bij elk bezoek moet worden ingevuld. Gisteren zocht een monteur twintig minuten uit wat zijn collega vorige week had vervangen: het stond nergens.",
    "ask": "Wat zeg je, in drie zinnen?",
    "model": "“Vul het logboek in de liftkamer bij elk bezoek in. Dan ziet de volgende monteur wat er al is vervangen. Gisteren was iemand twintig minuten aan het zoeken, omdat het van vorige week nergens stond.”",
    "rubric": [
     "Je eerste zin zegt wat jij vindt",
     "Je reden zegt wat het de monteurs oplevert",
     "Je bewijs is iets wat echt gebeurd is en na te vragen valt"
    ]
   },
   "sayIt": "Kies iets wat jij deze week vond op je werk. Zeg hardop in drie zinnen: wat je vindt, waarom, en waaraan de ander het kan zien.",
   "terms": [
    {
     "term": "bewering",
     "def": "Wat jij vindt of wilt: de zin waar iemand het oneens mee kan zijn."
    },
    {
     "term": "bewijs",
     "def": "Iets wat de ander zelf kan nagaan: een telling, een gebeurtenis, een ding."
    }
   ]
  },
  {
   "id": "speak.pressure.both",
   "gist": "Zeg de andere kant zo goed dat de tegenstander knikt, en zoek dan de zwakke plek in je eigen verhaal.",
   "title": "De andere kant het woord geven",
   "pre": [
    {
     "q": "Ruben, ploegleider bij het inpakken van een webwinkel, is tegen jouw voorstel om elke inpaktafel hetzelfde in te delen. Voordat je reageert, vat je zijn bezwaar samen. Wanneer is dat goed gelukt?",
     "hint": "Wie kan als enige beoordelen of het zijn kant is?",
     "options": [
      "Als je zijn punten één voor één nog eens langsgaat",
      "Als hij zegt: “Fijn dat je er zo over meedenkt.”",
      "Als hij zelf zegt: “Ja, zo bedoel ik het ook.”",
      "Als je het korter en scherper zegt dan hij zelf deed"
     ],
     "answer": "Als hij zelf zegt: “Ja, zo bedoel ik het ook.”",
     "why": "Het is zijn bezwaar, dus hij weet als enige of jij het goed begrijpt. Je kunt al zijn punten herhalen en toch missen waar het hem om gaat. “Fijn dat je meedenkt” is vriendelijk, maar zegt niet of het klopt."
    }
   ],
   "parts": [
    {
     "id": "nod",
     "title": "Tot hij knikt",
     "model": {
      "id": "speak.pressure.both.nod",
      "after": 0
     },
     "teach": [
      "Inpakhal van een webwinkel. Jij wilt elke tafel hetzelfde indelen. Ruben schudt zijn hoofd: “Mijn mensen pakken ’s avonds andere dingen in dan ’s ochtends.”\n\nReageer nog niet. Zeg eerst zijn kant: “Eén indeling past bij de ochtend en zit ’s avonds in de weg. Heb ik dat goed?”\n\nZegt hij nee, dan weet je nog niet waar het om gaat. Pas aan tot hij knikt. Laat motieven weg: “Jij houdt niet van verandering” is zijn kant niet."
     ],
     "why": [
      "De filosoof Daniel Dennett geeft in Intuition Pumps (2013) regels door van de psycholoog Anatol Rapoport: zeg eerst de positie van de ander zo helder en eerlijk dat hij je ervoor bedankt. Kritiek komt daarna pas."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "strong",
     "title": "Neem zijn beste argument",
     "teach": [
      "Elk voorstel heeft zwakke en sterke bezwaren. Een zwak bezwaar weerleggen voelt fijn en bewijst weinig.\n\nZoek het sterkste tegenargument: het bezwaar dat je plan het hardst raakt als het waar is. Vraag jezelf af: stel dat ik Ruben was, en slim, en ik wilde dit tegenhouden. Wat zou ik dan zeggen?\n\nJe mag het ook gewoon vragen: “Wat is volgens jou het grootste probleem hiermee?”"
     ],
     "why": [
      "Kies je de zwakke versie, dan komt de sterke later alsnog, meestal in het overleg zelf. Dan hoor je hem voor het eerst met tien mensen erbij."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Esther wil dat inpakkers een foto maken van elke volle doos, tegen klachten over ontbrekende spullen.\n\nZwak bezwaar: “Daar heeft niemand zin in.”\n\nSterkste bezwaar: “Tien tellen per doos, bij 600 dozen, en de vrachtwagen wacht niet.”\n\nZe zegt tegen Ruben: “Jouw zorg is dat we met foto’s de laatste vrachtwagen niet halen. Zo?” Ruben: “Precies dat.”"
     },
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "weak",
     "title": "En waar wankel jij zelf?",
     "model": {
      "id": "speak.pressure.both.weak",
      "after": 0
     },
     "teach": [
      "Kijk nu met zijn ogen naar je eigen verhaal. Welk stuk staat het minst stevig: je bewering, je reden of je bewijs? Dat is je zwakke plek.\n\nVaak is het je bewijs: één ploeg gezien, één rustige dag geteld.\n\nZoek het vóór het overleg op. Meet bij, vraag na, of bedenk wat je eerlijk zegt als het ter sprake komt. Verstoppen helpt niet: de ander vindt de plek ook."
     ],
     "why": [
      "Uit de praktijk: wie zijn eigen zwakke plek al kent, schrikt er niet van als een ander erop wijst."
     ],
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "round",
     "title": "Eerst voor, dan tegen",
     "teach": [
      "Nu een ronde Debat. Je praat eerst vóór een stelling. Halverwege klinkt een signaal en praat je tegen, zonder te stoppen.\n\nDe tweede helft is waar het om gaat. Maak de tegenkant zo goed dat iemand die er echt zo over denkt zou knikken. Geen grapje ervan, en niet: “sommige mensen zeggen dat, maar…”"
     ],
     "why": [
      "Een kant verdedigen die niet de jouwe is, voelt raar. Daar zit de oefening: je ontdekt wat er voor de ander klopt."
     ],
     "drill": {
      "id": "debate",
      "promptId": "opinion:o28"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "Wat een collega kan zeggen die het niet met je eens is: “Zo had ik het zelf niet beter kunnen zeggen.”",
   "recall": [
    {
     "q": "Je wilt alle inpaktafels hetzelfde indelen. Ploegleider Ruben zegt: “Niet al mijn inpakkers zijn even lang, en er zit een linkshandige bij. Met één indeling gaat dat mis.” Je vat zijn bezwaar eerst samen. Bij welke zin zegt hij het snelst ja?",
     "hint": "Welke zin bevat zijn zorg, niet meer en niet minder?",
     "options": [
      "“Jij ziet ertegenop dat je mensen weer aan iets moeten wennen.”",
      "“Jij wilt dat inpakkers zelf mogen weten hoe ze werken, toch?”",
      "“Met één indeling moet een deel van je mensen reiken of draaien?”",
      "“Daar heb je een punt, al went een mens aan de meeste tafels.”"
     ],
     "answer": "“Met één indeling moet een deel van je mensen reiken of draaien?”",
     "why": "Dit is zijn bezwaar: wie klein of linkshandig is, kan straks niet overal goed bij. Over wennen of zelf bepalen zei hij niets, dat maak jij ervan. En “al went een mens” is al jouw antwoord, terwijl je alleen nog zou samenvatten."
    },
    {
     "q": "Ruben is het niet met je eens. Zet in de goede volgorde wat je doet.",
     "kind": "order",
     "hint": "Wat moet hij goedgekeurd hebben voordat jouw mening komt?",
     "items": [
      "Je laat hem uitpraten",
      "Je zegt zijn bezwaar in je eigen woorden",
      "Je vraagt of het klopt en past aan tot hij ja zegt",
      "Dan pas zeg je wat jij ervan vindt"
     ],
     "why": "Samenvatten kan pas als hij klaar is. Zijn ja komt vóór jouw mening, anders luistert hij naar je antwoord terwijl hij nog denkt: dat zei ik niet."
    },
    {
     "q": "Je wilt dat de retouren voortaan ’s ochtends worden verwerkt. Om elf uur vertrekt de grootste vrachtwagen. Je bedenkt vooraf wat er tegen je plan te zeggen is. Welk bezwaar kun je het beste voorbereiden?",
     "kind": "best",
     "hint": "Welk bezwaar zet je plan stil als het waar is?",
     "options": [
      "“Mensen houden er niet van als hun dag anders in elkaar zit.”",
      "“Tot elf uur heb ik iedereen nodig aan de inpaktafels.”",
      "“De retourtafel staat ’s ochtends in de tocht van de deur.”",
      "“We doen retouren al jaren ’s middags, en dat ging prima.”"
     ],
     "answer": "“Tot elf uur heb ik iedereen nodig aan de inpaktafels.”",
     "close": "“De retourtafel staat ’s ochtends in de tocht van de deur.”",
     "why": "Klopt het, dan is er ’s ochtends niemand voor je retouren en kan het plan zo niet. De tocht is echt vervelend, maar die los je op met een andere plek voor de tafel. Zijn er ’s ochtends wel mensen over, dan is de tocht het eerste om op te lossen."
    },
    {
     "q": "Je wilt voor de inpakkers een vaste plek voor tape en dozen, want zoeken kost tijd. Dinsdag tussen tien en elf keek je bij Ruben, en hij zocht veertien keer. Waar is je verhaal het zwakst?",
     "hint": "Stel dat een inpakker zegt: “Kom eens kijken om vier uur.”",
     "options": [
      "In je voorstel: een vaste plek helpt niet tegen zoeken",
      "In je reden: het staat niet vast dat zoeken tijd kost",
      "In je getal: zonder stopwatch kun je zoeken niet tellen",
      "In je bewijs: je zag maar één inpakker, en maar één uur"
     ],
     "answer": "In je bewijs: je zag maar één inpakker, en maar één uur",
     "why": "Misschien zoeken anderen minder, of gaat het om vier uur heel anders. Dat gaat iemand zeggen, dus kijk vóór het overleg ook bij een ander en op een druk moment. Dat zoeken tijd kost, gelooft iedereen. En veertien keer kun je prima met streepjes tellen."
    },
    {
     "q": "Je telde hoe vaak inpakkers naar tape zoeken, maar alleen in een rustig uur. Morgen stel je op grond daarvan een vaste plek voor de tape voor. Wat kun je vandaag doen om sterker te staan? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Wat maakt je telling beter of eerlijker, en wat verbergt alleen dat er iets ontbreekt?",
     "options": [
      "Vanmiddag in de drukte ook een uur meetellen",
      "Het getal weglaten en zeggen dat er veel gezocht wordt",
      "Ploegleider Ruben vragen wat er anders gaat als het druk is",
      "Niet meer vertellen dat het een rustig uur was",
      "Bedenken wat je zegt als iemand naar de drukte vraagt"
     ],
     "answers": [
      "Vanmiddag in de drukte ook een uur meetellen",
      "Ploegleider Ruben vragen wat er anders gaat als het druk is",
      "Bedenken wat je zegt als iemand naar de drukte vraagt"
     ],
     "why": "Tellen in de drukte, navragen en een eerlijk antwoord klaar hebben maken je verhaal sterker. Laat je het getal of het rustige uur weg, dan komt iemand die doorvraagt daar toch achter. En dan gelooft hij de rest ook minder."
    },
    {
     "q": "Je oefent hardop voor een overleg. Eerst zeg je wat er vóór je voorstel pleit, dan wat ertegen is. Bij dat tweede kwam je niet verder dan: “Dat willen sommige mensen niet.” Wat doe je de volgende keer?",
     "hint": "Wat had je in de tweede helft nodig en niet bij de hand?",
     "options": [
      "Vooraf bedenken wat een slimme tegenstander het eerst zou zeggen",
      "De bezwaren wat harder en met meer overtuiging in je stem zeggen",
      "Snel drie korte bezwaren noemen in plaats van dit ene vage",
      "Je voorstel wat minder mooi maken, dan valt het verschil minder op"
     ],
     "answer": "Vooraf bedenken wat een slimme tegenstander het eerst zou zeggen",
     "why": "Aan je stem lag het niet: je wist gewoon geen goed bezwaar. Eén dat iemand in het overleg echt kan noemen, is genoeg, want daar kun je een antwoord op bedenken. Drie die je snel verzint, zijn vaak alle drie zwak."
    }
   ],
   "practice": [
    {
     "q": "Je vriendin vindt ananas op pizza heerlijk. Jij niet, en toch geef je haar kant het woord. Bij welke zin knikt ze?",
     "hint": "Welke zin zou iemand die het lekker vindt zelf zeggen?",
     "options": [
      "“Jij vindt veel lekker, zolang er maar kaas op ligt.”",
      "“Jij bestelt graag iets waar de rest van tafel van schrikt.”",
      "“Jij denkt: er zit fruit op, dus dit is eigenlijk gezond.”",
      "“Dat zoet tegen het zout van de ham maakt het juist fris.”"
     ],
     "answer": "“Dat zoet tegen het zout van de ham maakt het juist fris.”",
     "why": "Dit is haar reden, in woorden die ze zelf zou kiezen. De andere drie zeggen iets over haar, niet over de pizza. Je hoeft er na deze zin nog steeds niets van te bestellen."
    }
   ],
   "situation": {
    "scene": "Webwinkel, de inpakhal. Je wilt dat de ploeg elke dag tien minuten eerder begint om de tafels aan te vullen. Een inpakster zegt: “Dan sta ik ’s ochtends niet meer op tijd op de opvang om mijn kind weg te brengen.”",
    "ask": "Zeg haar kant zo dat ze knikt. Wat is daarna je eigen zwakke plek?",
    "model": "“Die tien minuten eerder passen niet met het wegbrengen van je kind, en dat kun jij niet schuiven. Klopt dat?” Mijn zwakke plek: ik heb niet nagevraagd wie ’s ochtends om die tijd echt kan.",
    "rubric": [
     "Je zegt haar bezwaar zonder motief of grapje erbij",
     "Je vraagt of het klopt",
     "Je noemt een stuk van je eigen verhaal dat je nog niet hebt nagegaan"
    ]
   },
   "sayIt": "Denk aan iemand die het deze week niet met je eens was. Zeg zijn kant hardop, zo goed dat hij zelf zou knikken.",
   "terms": [
    {
     "term": "sterkste tegenargument",
     "def": "Het bezwaar dat je plan het hardst raakt als het waar is."
    },
    {
     "term": "zwakke plek",
     "def": "Het stuk van je eigen verhaal dat het minst stevig staat."
    }
   ]
  },
  {
   "id": "speak.pressure.concede",
   "gist": "Geef toe wat waar is, weerleg wat niet klopt, noem geen bezwaar zonder antwoord en eindig bij je eigen punt.",
   "title": "Geef een punt toe",
   "pre": [
    {
     "q": "Je stelt voor dat patiënten pas ’s ochtends hun lunch kiezen. Yvonne, hoofd van de ziekenhuiskeuken: “Dan weet ik de aantallen later.” Dat klopt, en je hebt er een oplossing voor. Je wilt dat ze met je mee blijft denken. Wat doe je?",
     "hint": "Ze zegt iets waars. Wat gebeurt er met haar vertrouwen als je daaromheen praat?",
     "options": [
      "Je zegt “klopt” en vertelt wat je daarvoor wilt regelen",
      "Je zegt dat het in de praktijk vast wel zal meevallen",
      "Je trekt je voorstel in tot je een beter plan hebt",
      "Je noemt nog eens hoeveel patiënten hun lunch nu laten staan"
     ],
     "answer": "Je zegt “klopt” en vertelt wat je daarvoor wilt regelen",
     "why": "Ze heeft gelijk. Als je dat zegt, luistert ze ook naar je oplossing. Zeg je dat het wel meevalt, dan denkt ze dat je haar probleem niet ziet. En hoeveel eten er blijft staan, verandert niets aan haar ochtend."
    }
   ],
   "parts": [
    {
     "id": "which",
     "title": "Toegeven of weerleggen?",
     "model": {
      "id": "speak.pressure.concede.which",
      "after": 0
     },
     "teach": [
      "Ziekenhuiskeuken. Jij wilt dat patiënten hun lunch op de dag zelf kiezen. De bezwaren komen snel.\n\nKijk per bezwaar of het waar is.\n\nWaar, en je plan kan ertegen: toegeven.\nNiet waar, en jij kunt dat laten zien: weerleggen.\nWaar, en je plan gaat eraan stuk: dan past je voorstel niet meer, en pas je het aan.\nWeet je het niet: zeg wat je gaat nakijken.\n\nToegeven om aardig te zijn telt niet."
     ],
     "why": [
      "Wie alles bestrijdt, lijkt niet te luisteren. Wie alles toegeeft, lijkt geen voorstel te hebben. Het verschil zit in de vraag of het klopt."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "grant",
     "title": "Toegeven, helemaal",
     "teach": [
      "Geef je een punt toe, doe het dan zonder korting. “Klopt, de indeling van nu past dan niet meer.”\n\nNiet: “Een klein beetje misschien.” Niet: “Dat voelt voor jullie zo.” En plak er geen “maar” aan, want dan neem je het weer terug. Zet een punt, wacht even, en begin dan aan jouw zin.\n\nMeer over die volgorde staat in “Eerst erkennen, dan jouw kijk”."
     ],
     "why": [
      "Een half toegegeven punt komt terug. De ander heeft niet gemerkt dat je het hoorde en zegt het nog een keer, harder."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "answer",
     "title": "Noem niets zonder antwoord",
     "teach": [
      "Weerleggen is met een feit of reden laten zien waarom een bezwaar je conclusie niet verandert. “Dat duurt te lang.” “Vorige week deed de afdeling het in vier minuten.”\n\nJe mag een bezwaar ook zelf noemen, vóór de ander het doet. Doe dat alleen als je er iets tegenover zet. “Er zijn natuurlijk ook nadelen”, en dan doorpraten, legt het nadeel op tafel en laat het daar liggen."
     ],
     "why": [
      "Daniel O’Keefe vergeleek veel studies (1999). Buiten reclame overtuigde het tegenargument noemen én beantwoorden beter dan erover zwijgen. Noemen zonder antwoord deed het daar slechter, gemiddeld over allerlei boodschappen."
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "keep",
     "title": "Eindig bij jezelf",
     "teach": [
      "Na toegeven en weerleggen is de ander geneigd over zijn punt door te praten, en jij ook. Sluit daarom af met wat jij wilt: “Daarom: twee weken op één afdeling.”\n\nWat je toegaf, mag je voorstel veranderen. Kleiner, een andere dag, iets erbij geregeld. Dat is geen verlies: je plan is er beter van geworden, en het is nog steeds jouw plan."
     ],
     "why": [
      "De laatste zin is wat blijft hangen als het overleg doorgaat. Is dat het bezwaar, dan gaan mensen naar huis met het bezwaar."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Esther stelt de keukenploeg voor om de soep op de afdeling uit te scheppen, niet in de keuken.\n\nEen kok zegt: “Op de afdeling morsen ze meer. En de soep is dan koud.”\n\nEsther weet: morsen klopt, dat zag ze zelf. Koud klopt niet: in de warme kar mat ze na een half uur nog 68 graden.",
      "ask": "Wat zegt Esther? Geef toe, weerleg, en eindig bij haar voorstel.",
      "reveal": "“Klopt, er wordt meer gemorst. Daar wil ik een lekbak onder zetten. Na een half uur in de kar mat ik nog 68 graden. Dus ik wil het een week proberen op één afdeling.”\n\nHet ware punt krijgt een oplossing, het andere een meting. De laatste zin is haar voorstel."
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Yvonne heeft twee bezwaren",
     "teach": [
      "Nu hardop. Yvonne, het hoofd van de keuken, heeft weinig geduld vandaag. De feiten blijven in beeld.\n\nBeslis bij elk bezwaar: klopt het? Geef dan toe of weerleg. En eindig elk antwoord bij wat jij voorstelt, al is het in een iets andere vorm."
     ],
     "why": [
      "Op papier kies je rustig. Met iemand tegenover je wil je eerst ontkennen. Dat moment oefen je hier."
     ],
     "voice": {
      "kind": "reply",
      "text": "Nu kiezen patiënten een dag eerder; 1 op de 5 lunches komt vol terug, geteld in één week. Brood smeren begint om elf uur. Jouw proef: ’s ochtends kiezen, twee weken, één afdeling.",
      "lines": [
       "Dus ze kiezen pas ’s ochtends? Dan hoor ik veel te laat wat ik moet klaarmaken. Hoe zie jij dat voor je?",
       "En die telling van jou was één week. Daar gooi ik mijn hele ochtend niet voor om."
      ],
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "heldLine",
       "noShrink",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "Wat een ervaren collega je kan zeggen: “Geef dat punt gerust weg. Het was toch al van haar.”",
   "recall": [
    {
     "q": "Je stelt voor dat patiënten hun lunch op de dag zelf kiezen, niet een dag eerder. Je krijgt vier bezwaren. Wat doe je met elk bezwaar?",
     "kind": "match",
     "hint": "Vraag per bezwaar twee dingen: is het waar, en kan je plan ertegen?",
     "pairs": [
      [
       "“De kar komt later.” Waar, en tien minuten later kan prima",
       "Toegeven, en je plan laten zoals het is"
      ],
      [
       "“Ze eten nu al alles op.” Jij zag gisteren volle bakjes terugkomen",
       "Zeggen wat jij zag en dat het niet klopt"
      ],
      [
       "“Het botst met de medicijnronde.” Waar, en die ronde ligt vast",
       "Toegeven, en je plan aanpassen"
      ],
      [
       "“Oudere patiënten snappen die keuze niet.” Jij hebt geen idee",
       "Zeggen dat je het gaat nakijken"
      ]
     ],
     "why": "Tien minuten later is waar maar geen probleem, dus dat geef je gewoon toe. Dat alles opgaat klopt niet: jij zag de volle bakjes. De medicijnronde kan niet schuiven, jouw plan wel. En over oudere patiënten weet je nog niets, dus zoek je dat uit."
    },
    {
     "q": "Op één ziekenhuisafdeling telde je hoeveel lunches terugkomen. Je wilt daar twee weken iets nieuws proberen. Sander, de teamleider, zegt: “Je telde maar op één van de vier afdelingen.” Wat zeg je?",
     "hint": "Heeft zijn punt gevolgen voor wat je nu vraagt?",
     "options": [
      "“Klopt, maar op de andere drie gaat het vast net zo.”",
      "“Klopt. Dan tel ik eerst een maand op de andere drie.”",
      "“Klopt, maar daar telde ik wel een volle week lang.”",
      "“Klopt. Daarom probeer ik het ook eerst op die ene.”"
     ],
     "answer": "“Klopt. Daarom probeer ik het ook eerst op die ene.”",
     "why": "Hij heeft gelijk, en je proef kan ertegen: je vraagt niets voor de andere drie. Beweer dus ook niet hoe het daar gaat. Eerst een maand tellen klinkt zorgvuldig, maar je proef ligt dan stil. Dat is pas nodig als je het overal wilt invoeren."
    },
    {
     "q": "Door jouw voorstel moet de ziekenhuiskeuken anders gaan werken. Yvonne, die daar de leiding heeft, zegt: “Dan moet ik de hele koelcel anders indelen.” Dat klopt. Met welke zinnen geef je haar echt gelijk? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Bij welke zin kan zij denken: hij heeft het gehoord, zoals ik het zei?",
     "options": [
      "“Klopt, de indeling van nu past dan niet meer.”",
      "“Zo’n vaart zal het met die koelcel niet lopen.”",
      "“Klopt, maar daarna pakken jullie de spullen sneller.”",
      "“Dat is zo. Dat kost jullie een middag, en daar help ik bij.”",
      "“Ik snap heel goed dat je daar nu tegenop ziet.”"
     ],
     "answers": [
      "“Klopt, de indeling van nu past dan niet meer.”",
      "“Dat is zo. Dat kost jullie een middag, en daar help ik bij.”"
     ],
     "why": "Alleen deze twee zeggen dat de koelcel echt anders moet. “Zo’n vaart” maakt het kleiner dan het is, en met “klopt, maar” praat je er meteen overheen. “Dat je daar nu tegenop ziet” gaat over haar gevoel en niet over de vraag of ze gelijk heeft."
    },
    {
     "q": "Je stelt voor dat patiënten hun lunch op de dag zelf kiezen. Volgende week beslist de directie van het ziekenhuis. Je hoorde dat ze bang zijn dat het duurder wordt. Jij weet dat nog niet. Wat is het beste?",
     "hint": "Je hebt een week. Wat heb je nodig voordat je het zelf noemt?",
     "options": [
      "Zelf zeggen dat het wat duurder kan zijn, en doorgaan",
      "Afwachten of de directie erover begint, en het dan uitzoeken",
      "De kosten uitzoeken en het bezwaar met je antwoord noemen",
      "Zeggen dat in een ziekenhuis het geld niet voorop hoort te staan"
     ],
     "answer": "De kosten uitzoeken en het bezwaar met je antwoord noemen",
     "why": "Je hebt een week, dus je kunt het antwoord meenemen. Wacht je af en begint iemand erover, dan beslissen ze misschien voordat jij iets weet. Zeg je alleen dat het duurder kan zijn, dan maak je hun twijfel groter zonder antwoord."
    },
    {
     "q": "Je stelt voor dat patiënten pas ’s ochtends hun lunch kiezen. Yvonne van de keuken zegt dat ze de aantallen dan later weet. Je zei al: “Dat klopt.” Je wilt dat ze vandaag ergens ja op kan zeggen. Met welke zin eindig je het best?",
     "hint": "Wat moet ze straks nog weten: haar punt, of iets anders?",
     "options": [
      "“Die aantallen zijn dus iets waar we goed naar moeten kijken.”",
      "“Hoe zou jij het zelf willen aanpakken, als jij mocht kiezen?”",
      "“Daarom moet dit echt, er komen nu veel te veel lunches vol terug.”",
      "“Daarom wil ik twee weken proberen, met de aantallen om tien uur.”"
     ],
     "answer": "“Daarom wil ik twee weken proberen, met de aantallen om tien uur.”",
     "why": "Je voorstel staat er weer, met haar punt erin: ze hoort wanneer ze de aantallen krijgt. “Goed naar moeten kijken” eindigt bij het bezwaar, en “veel te veel lunches” lost haar ochtend niet op. Vragen hoe zij het zou doen past als je nog geen voorstel hebt. Vandaag kan ze daar geen ja op zeggen."
    },
    {
     "q": "Je wilt een proef waarin patiënten hun lunch op de dag zelf kiezen, niet een dag eerder op een lijst. Sander, de teamleider, zegt: “Bij dieetpatiënten kan dat niet.” Zet je antwoord in de goede volgorde.",
     "kind": "order",
     "hint": "Wat hoort hij eerst, en waar eindig je?",
     "items": [
      "“Klopt, bij een streng dieet moet iemand eerst meekijken.”",
      "“Op deze afdeling zijn dat 4 van de 28 bedden.”",
      "“Die 4 houden dus de lijst van een dag eerder.”",
      "“Daarom wil ik de proef doen met de andere 24.”"
     ],
     "why": "Eerst hoort hij dat hij gelijk heeft, dan om hoeveel mensen het gaat. Pas daarna kun je zeggen wat je voor “die 4” regelt. En je eindigt met wat je van hem wilt: een proef met de andere 24."
    }
   ],
   "practice": [
    {
     "q": "Patiënten kiezen hun lunch straks op een tablet. Vorig jaar kozen ze op papier, en toen raakten de lijstjes zoek. Yvonne van de keuken zegt: “Ze zelf laten kiezen is vorig jaar al mislukt.” Wat zeg je?",
     "hint": "Welke zin zegt waarom het nu anders kan lopen dan toen?",
     "options": [
      "“Toen raakten de lijstjes zoek. Dat kan op een tablet niet.”",
      "“Klopt, maar nu hebben we tablets, dus nu gaat het beter.”",
      "“Ik snap dat je er na vorig jaar weinig zin meer in hebt.”",
      "“Andere ziekenhuizen doen het ook zo, en daar lukt het wel.”"
     ],
     "answer": "“Toen raakten de lijstjes zoek. Dat kan op een tablet niet.”",
     "why": "Je noemt waardoor het toen misging, en waarom dat nu niet meer kan. “We hebben tablets” komt in de buurt, maar zegt niet wat een tablet eraan oplost. Begrip tonen is vriendelijk, maar het bezwaar blijft staan. En andere ziekenhuizen zijn haar keuken niet."
    }
   ],
   "situation": {
    "scene": "Overleg in de keuken. Je wilt de broodkar per afdeling klaarzetten, niet per soort brood. Een medewerker zegt: “Dan loop ik drie keer zo vaak naar de koeling.” Je liep gisteren mee: dat klopt voor de kaas, niet voor de rest, want die staat op de tafel.",
    "ask": "Wat zeg je? Geef toe wat klopt, weerleg de rest en eindig bij je voorstel.",
    "model": "“Klopt, voor de kaas loop je vaker. Die kunnen we in een koelbak naast de tafel zetten. De rest ligt al op tafel, dat zag ik gisteren. Dus ik wil het een week per afdeling proberen.”",
    "rubric": [
     "Je geeft het ware deel toe zonder “maar”",
     "Je weerlegt de rest met iets wat je zag",
     "Je laatste zin is jouw voorstel"
    ]
   },
   "sayIt": "Kies een mening van jezelf en het beste bezwaar ertegen. Zeg hardop: wat klopt eraan, en waar je toch bij blijft.",
   "terms": [
    {
     "term": "toegeven",
     "def": "Hardop zeggen dat een bezwaar klopt, zonder korting en zonder het terug te nemen."
    },
    {
     "term": "weerleggen",
     "def": "Met een feit of reden laten zien waarom een bezwaar je conclusie niet verandert."
    }
   ]
  },
  {
   "id": "speak.pressure.yield",
   "gist": "Bepaal vooraf wat je van gedachten doet veranderen, laat de ander zijn gezicht houden en haal niets weg wat waar is.",
   "title": "Buigen of blijven",
   "pre": [
    {
     "q": "Je gaat Ingrid, regiomanager van vier milieustraten, adviseren om op zaterdag iemand bij de kartonbak te zetten. Ze zal het niet leuk vinden. Wat bepaal je vooraf, naast je argumenten?",
     "hint": "In het overleg komt er druk. Waaraan zie je dan of je moet bewegen?",
     "options": [
      "Bij welk nieuw feit jij je advies zou veranderen",
      "Hoe vaak je je advies herhaalt voordat je het loslaat",
      "Wie er in het overleg aan jouw kant zal staan",
      "Welk klein punt je alvast kunt weggeven aan haar"
     ],
     "answer": "Bij welk nieuw feit jij je advies zou veranderen",
     "why": "Weet je dat vooraf, dan hoef je onder druk niet te twijfelen of iets een reden is om te buigen. Herhalen tellen zegt alleen hoe lang je het volhoudt. Een punt weggeven kan, maar dan weet je nog niet of je advies klopt."
    }
   ],
   "parts": [
    {
     "id": "before",
     "title": "Kies je omslagpunt vooraf",
     "teach": [
      "Morgen zeg je tegen Ingrid dat er zaterdags iemand bij de kartonbak moet. Bedenk vanavond: wat zou mij van gedachten doen veranderen? Dat is je omslagpunt.\n\nMaak het controleerbaar: “Komt de afkeur in een nieuwe telling onder 1 op de 10, dan trek ik mijn advies in.”\n\nHaar rang, haar ergernis en de derde herhaling staan er niet op. Zegt ze wat praktisch niet kan, vraag dan wat wel kan."
     ],
     "why": [
      "In het overleg zelf is bijna alles een reden om toe te geven: een zucht, een stilte, de klok. Op papier van gisteren staat wat echt een reden is."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "public",
     "title": "Niet winnen voor haar mensen",
     "teach": [
      "Ingrid zegt iets wat niet klopt, met haar locatieleiders aan tafel. “Dat is niet waar” maakt haar de verliezer, en een verliezer geeft zelden toe.\n\nJe kunt haar ook gezicht laten houden: geef haar een weg om van mening te veranderen zonder dat ze fout zat. “Doordeweeks klopt dat. Zaterdag laat iets anders zien.” Of: “Met wat er toen bekend was, was dat logisch.”\n\nKan het wachten, zeg het dan na afloop onder vier ogen."
     ],
     "why": [
      "Zie ook “Het oneens zijn met iemand die hoger staat”, in Projecten. Hier gaat het om de zin die haar ruimte laat terwijl het feit toch op tafel komt."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "bend",
     "title": "Buigen zonder krimpen",
     "model": {
      "id": "speak.pressure.yield.bend",
      "after": 0
     },
     "teach": [
      "Komt je omslagpunt in zicht, zeg het dan hardop en rechtop: “Dat verandert mijn advies.” Dan wat het veranderde, en wat je nu voorstelt.\n\nGeen lange sorry, geen “dan zat ik er helemaal naast”. Je had vooraf gezegd wat je zou overtuigen, en dat is gebeurd.\n\nEn is het niet gebeurd? Dan verander je je advies ook niet een beetje om van het gezeur af te zijn."
     ],
     "why": [
      "Wie krimpt als hij van mening verandert, maakt het de volgende keer moeilijk voor zichzelf. Een nieuw advies met een reden klinkt als iemand die goed kijkt."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Esther adviseerde bij de milieustraat een tweede container voor tuinafval. Haar omslagpunt: als de ene bak op zaterdag niet vol raakt.\n\nDe beheerder laat de ophaalbonnen zien: sinds september wordt op vrijdagavond geleegd, en de bak is op zaterdag nooit meer vol geweest. Dat wist ze niet.",
      "ask": "Wat zegt Esther, in drie zinnen?",
      "reveal": "“Dat verandert mijn advies. Met legen op vrijdagavond is één bak genoeg. Ik stel voor dat zo te houden en in het voorjaar nog eens te kijken, want dan komt er meer tuinafval.”\n\nZe noemt het feit, het nieuwe advies en wat ze nog niet weet. Geen excuus: met wat ze toen wist, was het eerste advies redelijk."
     },
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "truth",
     "title": "Wat niet weg kan",
     "model": {
      "id": "speak.pressure.yield.truth",
      "after": 0
     },
     "teach": [
      "Een klant vraagt: “Haal die bevinding eruit.” Over veel kun je praten: de woorden, de plek in het rapport, de toon, wat zij er al aan doet, wat wél goed gaat.\n\nNiet over de vraag of het gebeurd is. Is het waar, dan blijft het staan, met het getal erbij.\n\nHoudt de klant vol, beslis dat dan niet alleen. Zeg dat je het met je eigen projectleider bespreekt, en doe dat."
     ],
     "why": [
      "Een rapport waaruit ware dingen verdwijnen als iemand aandringt, is voor de volgende lezer niets meer waard. Ook niet voor de klant zelf."
     ],
     "ask": [
      "r4",
      "r5"
     ]
    },
    {
     "id": "reply",
     "title": "Die alinea moet eruit",
     "teach": [
      "Nu hardop. Ingrid heeft je rapport gelezen. De feiten blijven in beeld.\n\nZeg wat blijft en waarom, en bied aan wat wel kan. Na je antwoord mag het stil zijn: vul die stilte niet op met korting. En laat haar haar gezicht houden, ook als ze scherp wordt."
     ],
     "why": [
      "Een korte zin terug, na jouw antwoord, lokt uit dat je toch maar iets inslikt. Hier oefen je dat je dat niet doet."
     ],
     "voice": {
      "kind": "reply",
      "text": "Vier zaterdagen geteld: 7 van de 20 kartoncontainers afgekeurd door ander afval. Doordeweeks bijna geen. Jij verandert alleen als de telling fout blijkt. Wel kan: haar eigen plannen ernaast zetten.",
      "lines": [
       "Die alinea over de afgekeurde containers moet eruit. Dit rapport gaat ook naar de wethouder.",
       "Dat staat er dus in.",
       "Ik heb je gevraagd om ons te helpen, niet om ons voor schut te zetten."
      ],
      "seconds": 90,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "heldLine",
       "thenQuiet",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r6"
     ]
    }
   ],
   "said": "Wat een klant maanden later kan zeggen: “Jij was het niet met me eens, en ik kon gewoon blijven zitten.”",
   "recall": [
    {
     "q": "Je adviseert iemand op zaterdag bij de kartonbak te zetten, want bezoekers gooien er ander afval in. Wat zou voor jou een goede reden zijn om dat advies te veranderen? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Welke kun je nakijken, en welke raken echt aan de reden van je advies?",
     "options": [
      "Het andere afval komt er ’s nachts in, als de poort dicht is",
      "Ingrid laat duidelijk merken dat ze het niet ziet zitten",
      "De afkeur blijkt van de vervoerder te komen, niet van bezoekers",
      "Iemand in het overleg komt met een goed verhaal ertegen",
      "Er hangt nu een groot bord, en er wordt bijna niets meer afgekeurd"
     ],
     "answers": [
      "Het andere afval komt er ’s nachts in, als de poort dicht is",
      "De afkeur blijkt van de vervoerder te komen, niet van bezoekers",
      "Er hangt nu een groot bord, en er wordt bijna niets meer afgekeurd"
     ],
     "why": "Die drie kun je nakijken, en ze veranderen iets aan de reden voor je advies: er staat dan niemand voor nodig, of het lag niet aan bezoekers. Dat Ingrid het niet ziet zitten, zegt niets over de bak. En een “goed verhaal” is nog geen feit."
    },
    {
     "q": "Op zaterdag wordt veel karton afgekeurd, en een bord hielp niet. Je adviseert iemand bij de bak. Regiomanager Ingrid ziet het probleem, maar zegt voor de derde keer: “Ik heb geen mensen.” Wat doe je?",
     "hint": "Is er iets veranderd aan het probleem, of aan wat kan?",
     "options": [
      "Je advies houden en alvast een rooster voor haar ploeg maken",
      "Je advies houden en vragen op welke uren het wel zou lukken",
      "Je advies houden en laten zien wat het afgekeurde karton kost",
      "Je advies veranderen in een groter bord, dat kost geen mensen"
     ],
     "answer": "Je advies houden en vragen op welke uren het wel zou lukken",
     "why": "Het karton wordt nog afgekeurd, dus je advies blijft. Haar tekort is echt, dus zoek je samen wat wel kan. De kosten laten zien helpt als iemand het probleem niet ziet, maar zij ziet het al. Een rooster maken helpt als ze wel mensen heeft, maar geen tijd om te plannen."
    },
    {
     "q": "Ingrid zegt voor haar locatieleiders: “De nieuwe borden hebben het opgelost.” Dat klopt op twee milieustraten. Op de andere twee telde jij nog 7 van de 20 kartoncontainers afgekeurd. Zo beslissen ze over de zaterdagploeg. Wat is het beste?",
     "kind": "best",
     "hint": "Het feit moet nu op tafel. Hoe, zonder dat zij de verliezer is?",
     "options": [
      "“Dat klopt niet: op twee locaties is het nog 7 van de 20.”",
      "“Ik heb cijfers. Zullen we straks onder vier ogen praten?”",
      "“Op twee locaties zie ik dat ook. Mag ik de andere tonen?”",
      "“Mooi dat het helpt. Zal ik over een maand opnieuw tellen?”"
     ],
     "answer": "“Op twee locaties zie ik dat ook. Mag ik de andere tonen?”",
     "close": "“Ik heb cijfers. Zullen we straks onder vier ogen praten?”",
     "why": "Ze heeft deels gelijk, en het ontbrekende stuk ligt op tafel voordat er besloten wordt. Even wachten tot jullie alleen zijn is netjes als het kan; hier valt het besluit eerder. “Dat klopt niet” zet haar tegenover haar eigen mensen."
    },
    {
     "q": "Je adviseerde Ingrid om iemand bij de kartonbak te zetten, tegen ander afval van bezoekers. Daarna keek je drie zaterdagen zelf mee. Er ging alleen schoon karton in, en toch keurde de vervoerder alles af. Wat zeg je tegen haar?",
     "hint": "Waar ging het mis, en wat zou iemand bij de bak daaraan doen?",
     "options": [
      "“Dat verandert mijn advies. Laten we de keuring samen nalopen.”",
      "“Drie zaterdagen is weinig. Ik tel eerst nog een maand door.”",
      "“Mijn advies blijft: met iemand erbij zie je zelf wat erin gaat.”",
      "“Dat had ik moeten zien, sorry. Ik begin opnieuw met tellen.”"
     ],
     "answer": "“Dat verandert mijn advies. Laten we de keuring samen nalopen.”",
     "why": "Je zag zelf dat er schoon karton in ging, dus iemand bij de bak lost niets op. Je zegt dat je advies verandert en wat je nu voorstelt. Langer tellen past als het beeld per zaterdag wisselt; hier was het drie keer hetzelfde. Een sorry vertelt haar niet wat er nu moet gebeuren."
    },
    {
     "q": "Ingrid wil je conceptrapport anders. Welke wensen kun je inwilligen zonder iets waars weg te halen? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Weet een lezer na de wijziging nog wat er gebeurde en hoe vaak?",
     "options": [
      "“Wanorde bij de bak” vervangen door wat je precies zag",
      "Erbij zetten dat zij al nieuwe borden heeft besteld",
      "De telling van de containers naar een bijlage die niet meegaat",
      "“7 van de 20” vervangen door “het komt soms voor”",
      "Ook noemen dat het doordeweeks bijna niet gebeurt"
     ],
     "answers": [
      "“Wanorde bij de bak” vervangen door wat je precies zag",
      "Erbij zetten dat zij al nieuwe borden heeft besteld",
      "Ook noemen dat het doordeweeks bijna niet gebeurt"
     ],
     "why": "Zuiverder woorden, haar maatregel en het goede nieuws maken het beeld vollediger. Een bijlage die niet meegaat en “soms” halen de bevinding in feite weg."
    },
    {
     "q": "In je rapport voor Ingrid, de klant, staat een alinea met een telling die klopt. Ze zegt: “Die alinea gaat eruit, ik betaal dit rapport.” Wat doe je?",
     "hint": "Wie van jullie kant hoort dit te weten voordat er iets verandert?",
     "options": [
      "Eruit halen, want de klant beslist over haar eigen rapport",
      "Het laten staan en zeggen dat je dit met je projectleider bespreekt",
      "Eruit halen, en het haar leidinggevende later mondeling vertellen",
      "Afzwakken tot “het komt soms voor” en dat je projectleider melden"
     ],
     "answer": "Het laten staan en zeggen dat je dit met je projectleider bespreekt",
     "why": "Je beslist dit niet alleen en je verandert ondertussen niets. De klant betaalt het werk, niet een andere uitkomst. Buiten haar om naar haar baas gaan breekt het vertrouwen. En afzwakken en daarna melden is zelf al beslissen."
    },
    {
     "q": "Je gaat een advies verdedigen bij iemand boven je. Zet in de goede volgorde.",
     "kind": "order",
     "hint": "Wat doe je nog vóór het gesprek, en wat pas na haar bezwaar?",
     "items": [
      "Vooraf opschrijven bij welk feit je van gedachten verandert",
      "Haar bezwaar helemaal aanhoren",
      "Nagaan of ze iets zegt dat dat feit raakt",
      "Hardop zeggen of je advies verandert of blijft"
     ],
     "why": "Schrijf je het feit vooraf op, dan hoef je dat niet te bedenken terwijl iemand aandringt. Of ze zo’n feit noemt, weet je pas als ze is uitgepraat. Daarna zeg je duidelijk of je advies verandert."
    }
   ],
   "practice": [
    {
     "q": "Je opa zegt dat de dijk sneller is dan de snelweg. Jij zei: “Haal je het vandaag binnen twintig minuten, dan geef ik het toe.” Hij haalt het in achttien. Wat zeg je?",
     "hint": "Wat had je zelf afgesproken?",
     "options": [
      "“Eén rit zegt nog niet zoveel. Zullen we donderdag nog eens meten?”",
      "“Knap, opa. Nu nog even over de snelweg, dan vergelijken we eerlijk.”",
      "“Vandaag was je sneller. In de spits zou ik toch de snelweg nemen.”",
      "“Achttien minuten, dan heb je gelijk. Voortaan gaan we over de dijk.”"
     ],
     "answer": "“Achttien minuten, dan heb je gelijk. Voortaan gaan we over de dijk.”",
     "why": "Jij koos zelf één rit en twintig minuten, en dat is gehaald. Dus geef je het toe. Vaker meten is slim, als je het vooraf afspreekt. Begin je er nu over, dan verzet je achteraf de finish. Opa onthoudt dat jaren."
    }
   ],
   "situation": {
    "scene": "Kantoor van de regiomanager, alleen jullie twee. Je rapport zegt dat de instructie voor nieuwe medewerkers op drie van de vier milieustraten niet wordt gegeven. Ingrid: “Zo staat het wel heel zwart. Haal dat eruit.” Je hebt het nagevraagd bij elf nieuwe mensen.",
    "ask": "Wat zeg je? Wat blijft, wat bied je aan?",
    "model": "“Ik snap dat je dit niet graag leest. Het blijft erin, want ik heb het bij elf nieuwe mensen nagevraagd. Ik kan er wel bij zetten wat de vierde locatie goed doet, en wat jij vanaf nu gaat regelen.”",
    "rubric": [
     "De bevinding blijft staan, met waarop die rust",
     "Je biedt iets aan dat niets waars weghaalt",
     "Je laat haar een weg vooruit zonder haar te verslaan"
    ]
   },
   "sayIt": "Kies een mening die je deze week gaat verdedigen. Zeg hardop: “Ik verander van gedachten als …”",
   "terms": [
    {
     "term": "omslagpunt",
     "def": "Het feit waarvan je vooraf zegt: als dat blijkt, verander ik mijn advies."
    },
    {
     "term": "gezicht laten houden",
     "def": "De ander een weg geven om te veranderen zonder dat hij fout zat waar anderen bij zijn."
    }
   ]
  }
 ],
 "setPiece": {
  "task": "Een fabriek voor kozijnen. Jij stelt voor dat elke ploeg vijf minuten overdraagt aan de volgende. Je telde vier weken: elf keer ging er iets mis omdat de nieuwe ploeg iets niet wist. Of vijf minuten genoeg is, weet je niet. In de volle kantine roept de directeur: “Nog meer gepraat, terwijl mijn zagen stilstaan?” Antwoord hem in ongeveer een minuut. Geef toe wat klopt, zeg wat je weet en wat je denkt, en eindig bij je voorstel.",
  "voice": {
   "kind": "free",
   "seconds": 75,
   "measure": [
    "pauses",
    "pace"
   ],
   "check": [
    "calmerThanFelt",
    "knowThink",
    "endPoint"
   ],
   "compare": "none"
  }
 }
};
