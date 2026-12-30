// speak.structure, written by scripts/speakwire.mjs from docs/superpowers/content/drafts/speak.structure/: change it there and run the script.
export default {
 "lessons": [
  {
   "id": "speak.structure.first",
   "gist": "Geef in je eerste zin antwoord op wat de ander wil weten, dan één reden, en stop.",
   "title": "Je antwoord in de eerste zin",
   "pre": [
    {
     "q": "Op de trap vraagt je manager: “Halen we vrijdag?” Je weet dat het dinsdag wordt. Waarmee begin je?",
     "hint": "Ze is over tien treden boven. Wat wil ze dan weten?",
     "options": [
      "“De leverancier stuurt maandag pas, dus het wordt dinsdag.”",
      "“Vrijdag wordt krap, maar misschien lukt het nog.”",
      "“Nee, vrijdag lukt niet. Het wordt dinsdag.”",
      "“Bijna. We wachten nog op gegevens van de leverancier.”"
     ],
     "answer": "“Nee, vrijdag lukt niet. Het wordt dinsdag.”",
     "why": "Ze vroeg of het vrijdag wordt, en dat weet ze nu. Begin je bij de leverancier, dan hoort ze hetzelfde nieuws, maar pas achteraan. En “krap” of “bijna” klinkt alsof vrijdag nog kan."
    }
   ],
   "parts": [
    {
     "id": "sentence",
     "title": "Eerst ja of nee",
     "teach": [
      "“Halen we vrijdag?” Jij begint: “Nou, de leverancier zou gisteren sturen, en toen belde hij dat…” Je manager wacht. Is dat nu ja of nee?\n\nDraai het om: antwoord eerst, dan één reden. “Nee, het wordt dinsdag. De leverancier stuurt maandag pas.” Klaar. Wil ze meer weten, dan vraagt ze het.\n\nVoor een heel verhaal ken je dit al uit Projecten, uit “Communiceren met stakeholders”. Hier gaat het om die ene zin op de trap."
     ],
     "why": [
      "Lezers van een vage tekst onthielden meer als ze vooraf een titel of plaatje kregen (Long en Spooner, 2010). Dat was lezen, geen gesprek. Uit de praktijk: ken je het antwoord, dan snap je ook de reden sneller."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Ruud, hoofd planning, vraagt aan Iris: “Kan het nieuwe rooster maandag in?”\n\nEerste poging: “We hebben het met twee afdelingen getest, en bij inkoop zagen we…” Ruud weet nog niets.\nTweede poging: “Ja hoor.” Ruud plant het in, en bij inkoop loopt het vast.\nDerde poging: “Ja, voor twee van de drie afdelingen. Inkoop volgt een week later, want daar kloppen de werktijden nog niet.”\n\nRuud zegt: “Dan bel ik inkoop.”"
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "behind",
     "title": "De vraag achter de vraag",
     "model": {
      "id": "speak.structure.first.behind",
      "after": 0
     },
     "teach": [
      "“Heb je het druk?” Dat klinkt als belangstelling. Vaak wil je collega weten of er nog iets bij kan.\n\nHoor je zo’n vraag achter de vraag, geef dan daar antwoord op: “Deze week kan er nog één kleine klus bij.” Twijfel je, zeg dan wat je denkt te horen: “Bedoel je of ik iets kan overnemen?”\n\nGa niet te lang zitten raden. Vraagt iemand ja of nee, zeg dan eerst ja of nee."
     ],
     "why": [
      "Antwoord je netjes op de letterlijke woorden, dan moet hij alsnog met zijn echte vraag komen. Vraag je even wat hij bedoelt, dan kost dat één zin."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "unknown",
     "title": "Als je het nog niet weet",
     "teach": [
      "Je weet nog niet of vrijdag lukt. Dan is dat je antwoord: “Dat weet ik nog niet. Ik bel de leverancier om drie uur, daarna hoor je het.”\n\nZeg geen ja omdat ze dat graag hoort. Begin ook niet met alles wat je wél weet. Dan luistert ze een minuut lang naar een antwoord dat niet komt."
     ],
     "why": [
      "Met een tijdstip erbij kan ze verder: ze weet wanneer ze iets hoort en hoeft je niet achterna te lopen."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "say",
     "title": "Zeg het in vijftien seconden",
     "teach": [
      "Denk aan iets wat deze week af moet. Je manager vraagt: “Halen we vrijdag, ja of nee?”\n\nZeg ja, nee, of wanneer je het weet. Dan één reden. Stop.\n\nLuister terug en let op het stukje vóór je antwoord. Neem het daarna nog een keer op, zonder dat stukje."
     ],
     "why": [
      "“Nou”, “kijk”, “het zit zo”: tijdens het praten merk je zulke woorden amper. In je opname wel."
     ],
     "voice": {
      "kind": "free",
      "seconds": 15,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "coreFirst",
       "thenQuiet"
      ],
      "compare": "previous"
     },
     "ask": [
      "r3",
      "r4"
     ]
    }
   ],
   "said": "Wat je managers hoort zeggen: “Ja of nee? De rest hoor ik zo wel.”",
   "recall": [
    {
     "q": "Een collega van verkoop vraagt: “Kan mijn klant woensdag bij de lijn komen kijken?” Die dag is er onderhoud en mag er geen bezoek bij. Hij geeft jouw antwoord meteen door, en de klant mag niet voor niets komen. Wat zeg je?",
     "hint": "Hij heeft de klant aan de andere lijn. Wat kan hij na jouw eerste woorden doorgeven?",
     "options": [
      "“Nee, woensdag niet. Donderdag draait de lijn weer.”",
      "“Donderdag is beter, want woensdag is er onderhoud.”",
      "“Woensdag is er onderhoud, dus dan staat de lijn stil.”",
      "“Dat wordt lastig. Ik vraag het na bij het onderhoud.”"
     ],
     "answer": "“Nee, woensdag niet. Donderdag draait de lijn weer.”",
     "why": "Hij vroeg of het kan, en hij hoort meteen van niet. “Donderdag is beter” lijkt erop, maar klinkt als een voorkeur: dan zegt hij woensdag misschien toch toe. En navragen hoeft niet, want je weet het al."
    },
    {
     "q": "Je staat al een uur met een stopwatch aan de lijn. De ploegleider vraagt: “Hoe lang blijf je nog?” Je weet niet waarom hij dat vraagt. Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Er kunnen twee dingen spelen. Met welke zin kom je achter allebei?",
     "options": [
      "“Sta ik in de weg? Dan kom ik morgen terug met de stopwatch.”",
      "“Tot een uur of drie, dan heb ik genoeg metingen.”",
      "“Nog wel even. Ik wil aan deze lijn ook nog een wissel zien.”",
      "“Tot een uur of drie. Sta ik jullie hier in de weg?”"
     ],
     "answer": "“Tot een uur of drie. Sta ik jullie hier in de weg?”",
     "close": "“Tot een uur of drie, dan heb ik genoeg metingen.”",
     "why": "Hij krijgt zijn tijd, en hij kan zeggen wat er speelt. Met je metingen als reden is het ook goed, als hij alleen de tijd wil weten. Maar dat weet je hier niet. Vraag je eerst of je in de weg staat, dan wacht hij nog op zijn antwoord."
    },
    {
     "q": "Je manager belt: “Passen die nieuwe pallets in ons rek?” Je hebt het nog niet gemeten. Ze moet overmorgen beslissen of ze de pallets bestelt. Wat zeg je?",
     "hint": "Ze moet straks iets tegen de leverancier zeggen. Waar heeft ze dan iets aan?",
     "options": [
      "“Waarschijnlijk wel. Volgens de leverancier is het een gewone maat.”",
      "“Weet ik nog niet. Ik meet het morgen en bel je voor twaalf uur.”",
      "“Weet ik nog niet. Ik zoek het uit en laat het je snel weten.”",
      "“Ik denk het wel, maar ik meet het morgen voor de zekerheid na.”"
     ],
     "answer": "“Weet ik nog niet. Ik meet het morgen en bel je voor twaalf uur.”",
     "why": "Nu weet ze waar ze aan toe is, en wanneer ze meer hoort. “Ik laat het je snel weten” is net zo eerlijk, maar dan moet ze je straks zelf bellen. En “waarschijnlijk wel” geeft ze misschien door alsof het vaststaat."
    },
    {
     "q": "De klant vraagt: “Is de presentatie af?” In welke antwoorden hoort hij dat in de eerste zin? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Stel dat de verbinding na elke eerste zin wegvalt. Weet hij het dan?",
     "options": [
      "“Op één pagina na. Die krijg ik vanmiddag van Ruud.”",
      "“Ruud heeft er vanochtend naar gekeken. Hij is bijna af.”",
      "“Nee, de cijfers van mei ontbreken nog. Morgen wel.”",
      "“Ik was gisteravond nog met de presentatie bezig. Ja, hij is af.”",
      "“Ja, hij staat in de projectmap. Kijk maar even.”"
     ],
     "answers": [
      "“Op één pagina na. Die krijg ik vanmiddag van Ruud.”",
      "“Nee, de cijfers van mei ontbreken nog. Morgen wel.”",
      "“Ja, hij staat in de projectmap. Kijk maar even.”"
     ],
     "why": "Ja, nee en “op één pagina na” zijn alle drie een antwoord. Bij de andere twee staat het antwoord er ook, maar pas in de tweede zin. De eerste gaat over Ruud of over jouw avond."
    },
    {
     "q": "Je manager wil weten of jullie de datum halen. In je proefopname hoor je jezelf: “Nou, kijk, de laatste test is gelukt, dus we halen het.” Hoe zeg je het de tweede keer?",
     "hint": "Stel dat ze na vier woorden doorloopt. Met welke versie weet ze genoeg?",
     "options": [
      "“De laatste test is gelukt, dus we halen het.”",
      "“Het ziet er goed uit, de laatste test is gelukt.”",
      "“We halen het, want de laatste test is gelukt.”",
      "“De testen liepen eerst stroef, maar we halen het.”"
     ],
     "answer": "“We halen het, want de laatste test is gelukt.”",
     "why": "Nu begint je zin bij het antwoord. Haal je alleen “nou, kijk” weg, dan is het al korter, maar staat de reden nog vooraan. “Het ziet er goed uit” is minder dan je weet."
    }
   ],
   "practice": [
    {
     "q": "Je werkt als consultant bij een klant en iemand stelt je deze vragen. Wat wil diegene waarschijnlijk eigenlijk weten?",
     "kind": "match",
     "hint": "Denk bij elke vraag aan het moment waarop iemand hem stelt. Waar maakt hij zich zorgen over?",
     "pairs": [
      [
       "“Wat kost zo’n dag met jullie eigenlijk?”",
       "Krijg ik hier genoeg voor terug?"
      ],
      [
       "“Hebben jullie dit vaker gedaan?”",
       "Kan ik dit aan jullie overlaten?"
      ],
      [
       "“Hoe lang duurt jullie project nog?”",
       "Wie doet dit als jullie weg zijn?"
      ]
     ],
     "why": "Zeker weet je het niet. Geef dus eerst kort antwoord op de vraag zelf, en check dan wat je denkt te horen."
    }
   ],
   "situation": {
    "scene": "In de kantine vraagt de plantmanager: “Is dat onderzoek van jullie nou klaar?” Het rapport heeft ze woensdag, want twee grafieken kloppen nog niet. De uitkomst staat al vast. Ze praat vanmiddag met haar directeur.",
    "ask": "Wat zeg je?",
    "model": "“Nee, het rapport heb je woensdag, want twee grafieken kloppen nog niet. De uitkomst staat al wel vast. Heb je die vanmiddag nodig?”",
    "rubric": [
     "Je eerste zin zegt of het klaar is, of wanneer",
     "Je geeft hooguit één reden",
     "Je gaat in op haar gesprek van vanmiddag"
    ]
   },
   "sayIt": "Welke vraag kreeg je vandaag op je werk? Zeg je antwoord nog eens, nu in één zin met één reden.",
   "terms": [
    {
     "term": "antwoord eerst",
     "def": "Je eerste zin beantwoordt de vraag; je reden komt erachter."
    },
    {
     "term": "vraag achter de vraag",
     "def": "Wat iemand eigenlijk wil weten als hij iets anders vraagt."
    }
   ]
  },
  {
   "id": "speak.structure.prep",
   "gist": "Met PREP geef je een mening in vier stappen: punt, reden, een voorbeeld dat die reden laat zien, en weer je punt.",
   "title": "Dertig seconden met PREP",
   "pre": [
    {
     "q": "In een overleg vraagt iemand of nieuwe planners eerst een week op de vloer moeten meelopen. Jij zegt: “Ja, want dan leren ze de praktijk kennen.” Een collega twijfelt nog. Wat voeg je toe?",
     "hint": "Stel dat je het zelf hoort en je twijfelt. Wat zou je dan terugvragen?",
     "options": [
      "Een tweede reden, zodat je niet op één argument leunt",
      "Een keer dat je zag wat er zonder zo’n week misging",
      "Een voorbehoud, want bij jullie kan het anders liggen",
      "Een samenvatting, zodat hij je mening goed onthoudt"
     ],
     "answer": "Een keer dat je zag wat er zonder zo’n week misging",
     "why": "Je punt en je reden heeft hij al. Met iets wat echt gebeurd is, ziet hij waarom die reden telt. Een tweede reden lijkt sterker, maar dan heeft hij twee beweringen en nog niets om voor zich te zien."
    }
   ],
   "parts": [
    {
     "id": "steps",
     "title": "Punt, reden, voorbeeld, punt",
     "model": {
      "id": "speak.structure.prep.steps",
      "after": 0
     },
     "teach": [
      "“Moeten nieuwe planners eerst een week op de vloer meelopen?” Iedereen kijkt naar jou. Eén zin is nu wat weinig.\n\nPREP geeft je een volgorde: punt, reden, voorbeeld, punt (point, reason, example, point). Je zegt wat je vindt en waarom. Dan iets wat echt gebeurd is. En je eindigt waar je begon.\n\nDe stappen zelf noem je niet. Niemand zegt in een overleg: “En nu mijn reden.”"
     ],
     "why": [
      "Ligt de volgorde vast, dan hoef je onder het praten niet te bedenken wat er nu komt. Dat is ervaring van trainers, geen onderzoek. Wie PREP bedacht, is ons niet bekend."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Iris zegt in dat overleg:\n\n“Ja, laat ze eerst een week meelopen. (punt)\nDan snappen ze waarom een order soms niet kan. (reden)\nIn mijn eerste maand plande ik twee orders na elkaar die dezelfde mal nodig hadden. Op mijn scherm klopte het. Aan de lijn stond iedereen te wachten. (voorbeeld)\nDus: eerst een week de vloer op, dan pas plannen.” (punt)\n\nDat past ruim in dertig seconden."
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "proof",
     "title": "Laat je voorbeeld je reden zien?",
     "teach": [
      "Iris had ook dit kunnen zeggen: “Vorig jaar liep Ruud een week mee, en hij vond het hartstikke leuk.” Fijn voor Ruud, maar haar reden was dat planners dan snappen waarom een order niet kan.\n\nIn een passend voorbeeld zie je de reden gebeuren. Plak je reden er in gedachten achter: “…en toen snapte hij waarom die order niet kon.” Klinkt dat raar? Zoek dan een ander voorbeeld.\n\nMaak het ook niet groter dan het is. Eén keer is één keer."
     ],
     "why": [
      "Gaat je voorbeeld over iets anders, dan praat de ander daarop door. Voor je het weet, heeft het overleg het over Ruud."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "round",
     "title": "Een ronde PREP",
     "teach": [
      "Nu jij, in een ronde PREP. De vraag: moeten managers het grootste deel van hun tijd op de werkvloer zijn?\n\nKies een kant, ook als je twijfelt. Zoek dan eerst je voorbeeld: iets wat je bij een klant of op kantoor hebt gezien. Vaak weet je dan ook je reden."
     ],
     "why": [
      "Een reden zonder voorbeeld verzin je zo, en dan blijf je bij grote woorden. Begin je bij iets wat je zag, dan heb je al iets te vertellen."
     ],
     "drill": {
      "id": "prep",
      "promptId": "opinion:o03"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "thirty",
     "title": "Rond af met je punt",
     "teach": [
      "“Dus ja… dat is het een beetje.” Zo eindigen veel meningen. Zeg liever je punt nog een keer, in bijna dezelfde woorden, en wees dan stil.\n\nNeem jezelf op. De vraag: is een half uur genoeg voor de meeste overleggen? Je hebt dertig seconden.\n\nLuister terug. Hoor je in je laatste zin hetzelfde punt als in je eerste?"
     ],
     "why": [
      "Met je punt aan het eind hoort iedereen dat je klaar bent. Zonder die zin wachten ze nog op de rest, of blijft je voorbeeld hangen in plaats van je mening."
     ],
     "voice": {
      "kind": "free",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "coreFirst",
       "endPoint",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "Wat je in een overleg hoort: “Oké, dat vind je. Maar waar heb je dat dan gezien?”",
   "recall": [
    {
     "q": "Iemand vraagt: “Moeten we de klant echt elke week bellen?” Jij vindt van wel en wilt dat meteen zeggen. Zet je vier zinnen in een goede volgorde.",
     "kind": "order",
     "hint": "Zoek eerst de zin die ook zonder de andere een antwoord is.",
     "items": [
      "“Ja, bel hem elke week, ook als er niets speelt.”",
      "“Want dan hoort hij het van ons en niet van een ander.”",
      "“Neem april: toen las hij in een mail van de vervoerder dat zijn order later kwam.”",
      "“Dus: elke week bellen, al is het twee minuten.”"
     ],
     "why": "Eerst wat je vindt, dan waarom, dan de keer dat het misging. Met “dus” kom je terug bij je punt."
    },
    {
     "q": "Je vindt dat operators hun uitval zelf moeten tellen. Je reden: wie zelf telt, vertrouwt het cijfer. Welk voorbeeld past daarbij?",
     "hint": "Plak achter elk voorbeeld: “…en daarom vertrouwen ze het cijfer.”",
     "options": [
      "“Op lijn 2 tellen ze zelf. Dat kost ze vijf minuten per dienst.”",
      "“Op lijn 2 tellen ze zelf. Het cijfer hangt groot bij de machine.”",
      "“Op lijn 2 tellen ze zelf. De uitval is er flink gedaald.”",
      "“Op lijn 2 tellen ze zelf. Daar zegt niemand nog: dat klopt nooit.”"
     ],
     "answer": "“Op lijn 2 tellen ze zelf. Daar zegt niemand nog: dat klopt nooit.”",
     "why": "Hier zie je de reden gebeuren: ze tellen zelf, en de twijfel is weg. Minder uitval is het mooiste nieuws, maar het hoort bij een andere reden: dat tellen helpt. Of ze het cijfer vertrouwen, weet je dan nog niet."
    },
    {
     "q": "Je vertelt over een bestelling die twee keer was ingevoerd. Een collega zegt: “Ja, maar dat is één keer gebeurd. Gebeurt het vaker?” Je weet het niet. Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Hij heeft een punt. Wat weet je wel, en wat weet je nog niet?",
     "options": [
      "“Klopt. Je ziet hoe het misgaat; hoe vaak, ga ik na.”",
      "“Klopt, maar die ene keer kostte ons wel een halve dag.”",
      "“Klopt, maar wat één keer kan, gebeurt vast wel vaker.”",
      "“Klopt. Dan zoek ik een voorbeeld dat vaker voorkomt.”"
     ],
     "answer": "“Klopt. Je ziet hoe het misgaat; hoe vaak, ga ik na.”",
     "close": "“Klopt, maar die ene keer kostte ons wel een halve dag.”",
     "why": "Je geeft hem gelijk en zegt wat je voorbeeld wel laat zien. De halve dag is een sterk antwoord als één keer al te veel is. Hier wil hij weten of het vaker gebeurt. “Vast wel vaker” maakt het groter dan je weet."
    },
    {
     "q": "Je vindt dat managers vaker op de vloer moeten zijn. Je voorbeeld: een manager zag tijdens een rondje een plas water waar iedereen al een week omheen liep. Welke reden hoort daarbij?",
     "hint": "Wat deed de manager in dit voorbeeld, en wat deden de anderen?",
     "options": [
      "“Dan horen managers van de mensen zelf wat er speelt.”",
      "“Dan zien managers wat niemand nog meldt.”",
      "“Dan lossen managers kleine dingen meteen op.”",
      "“Dan merken mensen dat managers op veiligheid letten.”"
     ],
     "answer": "“Dan zien managers wat niemand nog meldt.”",
     "why": "Iedereen liep eromheen en niemand zei iets: dat is wat de plas laat zien. “Van de mensen zelf horen” ligt dichtbij, maar hier vertelde juist niemand iets. Voor die reden heb je een ander voorbeeld nodig."
    },
    {
     "q": "Je begon je korte betoog met: “Hang de instructie op de machine, niet in een map.” Aan het eind wil je dat punt nog eens zeggen. Welke zinnen doen dat? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Stel dat iemand pas bij je laatste zin binnenkomt. Weet hij dan wat je wilt?",
     "options": [
      "“Dus laten we eens goed kijken naar die instructie op de machine.”",
      "“Dus: ophangen, daar waar je hem nodig hebt.”",
      "“Zo hoeft niemand meer in een map te bladeren.”",
      "“Hoe zien jullie dat: op de machine of in de map?”",
      "“Daarom zou ik hem op de machine hangen.”"
     ],
     "answers": [
      "“Dus: ophangen, daar waar je hem nodig hebt.”",
      "“Daarom zou ik hem op de machine hangen.”"
     ],
     "why": "In deze twee hoor je weer wat je wilt. “Eens goed kijken” is minder dan je net vroeg, en niet meer bladeren is een reden. Meningen van anderen vraag je liever ná je punt, in een aparte zin."
    }
   ],
   "practice": [
    {
     "q": "Je neefje zegt tegen zijn vader: “Ik wil tot één uur op het feest blijven. Dan kan ik met de rest terugfietsen. Vorige keer moest ik om elf uur weg en fietste ik alleen.” Welke slotzin maakt zijn verhaal af?",
     "hint": "Zijn vader heeft zijn mond al open. Wat moet hij als laatste horen?",
     "options": [
      "“En om elf uur wordt het daar net een beetje leuk.”",
      "“Dus ik wil niet nog een keer in m’n eentje terugfietsen.”",
      "“Dus mag ik tot één uur? Dan fiets ik met de rest.”",
      "“Dus wat vind jij eigenlijk een normale tijd, pap?”"
     ],
     "answer": "“Dus mag ik tot één uur? Dan fiets ik met de rest.”",
     "why": "Hij komt terug bij wat hij wil. Eindigt hij bij het fietsen, dan zegt zijn vader: “Dan haal ik je om elf uur op.” Met “wat vind jij een normale tijd” geeft hij zijn punt weg."
    }
   ],
   "situation": {
    "scene": "In een teamoverleg vraagt je projectleider: “Moet er altijd een tweede naar een rapport kijken voordat het naar de klant gaat?” Vorige maand stond er 4,5 procent in je rapport waar 45 hoorde. Een collega zag het op tijd.",
    "ask": "Geef je mening in ongeveer dertig seconden, met PREP.",
    "model": "“Ja, laat er een tweede naar kijken. In je eigen tekst lees je makkelijk over een fout heen, omdat je weet wat er had moeten staan. Vorige maand stond er bij mij 4,5 procent waar 45 hoorde. Ik had het drie keer gelezen; een collega zag het meteen. Dus: eerst een tweede paar ogen, dan pas versturen.”",
    "rubric": [
     "Je mening zit in je eerste zin",
     "Je voorbeeld laat jouw reden zien, en niet iets anders",
     "In je laatste zin hoor je weer je punt"
    ]
   },
   "sayIt": "Waar was je het deze week op je werk mee eens of oneens? Zeg het in vier zinnen: punt, reden, voorbeeld, punt.",
   "terms": [
    {
     "term": "PREP",
     "def": "Een volgorde voor een mening: punt, reden, voorbeeld, punt."
    },
    {
     "term": "passend voorbeeld",
     "def": "Een voorbeeld waarin je de reden ziet gebeuren die je net gaf."
    }
   ]
  },
  {
   "id": "speak.structure.pick",
   "gist": "Kies de volgorde van je verhaal op wat de ander wil weten, en laat hem los als één zin genoeg is.",
   "title": "Welk raamwerk past?",
   "pre": [
    {
     "q": "Een teamleider vraagt: “Wat is er bij de poort aan de hand?” Met welke zin begin je?",
     "hint": "Leg zijn vraag naast elke zin. Wat wil hij straks weten?",
     "options": [
      "“Om zeven uur staan er vier wagens voor een dichte poort.”",
      "“Ik vind dat we bij de poort met vaste tijden moeten werken.”",
      "“Met vaste tijden kunnen we de rij bij de poort oplossen.”",
      "“Bij een vorige klant hadden ze ook zo’n rij bij de poort.”"
     ],
     "answer": "“Om zeven uur staan er vier wagens voor een dichte poort.”",
     "why": "Hij vraagt naar nieuws: wat gebeurt daar? Vaste tijden kunnen een goed idee zijn, maar dat kan hij pas wegen als hij weet wat er speelt. De vorige klant bewaar je tot hij vraagt of je dit vaker zag."
    }
   ],
   "parts": [
    {
     "id": "four",
     "title": "Wat wil de ander weten?",
     "model": {
      "id": "speak.structure.pick.four",
      "after": 0
     },
     "teach": [
      "PREP past als iemand vraagt wat je vindt. Vaak wil hij iets anders weten, en dan past een ander raamwerk (frame): een vaste volgorde voor je verhaal.\n\nWat heb je meegemaakt? STAR, uit “Vertel wat jij deed”: situatie, taak, actie, resultaat.\nWat is er aan de hand? Wat, dus wat, wat nu.\nWat stel je voor? Probleem, oplossing, voordeel.\n\nLuister dus eerst naar de vraag. Je favoriete volgorde komt daarna pas."
     ],
     "why": [
      "Matt Abrahams, docent aan Stanford, raadt zulke volgordes aan: je weet hoe je het gaat zeggen, en kunt nadenken over wat. Dat is zijn advies, geen proef."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "news",
     "title": "Wat, dus wat, wat nu",
     "model": {
      "id": "speak.structure.pick.news",
      "after": 0
     },
     "teach": [
      "“Er stonden vanochtend vier vrachtwagens voor de poort.” En dan? Met nieuws alleen kan niemand iets.\n\nDus wat: wat merkt deze luisteraar ervan? Voor het magazijn is het drukte om half acht. Voor de planner is het een rit die te laat vertrekt. Hier kies je, per persoon.\n\nWat nu: wat ga jij doen, of wat vraag je van hem?"
     ],
     "why": [
      "De drie vragen komen uit het onderwijs, van Terry Borton (1970), als hulp bij terugkijken op een ervaring. Voor een update op je werk gebruiken we ze omdat het handig is."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Al twee weken staan er om zeven uur vier vrachtwagens voor de poort. Het magazijn gaat om half acht open. De eerste rit vertrekt daardoor een half uur te laat. De receptie krijgt boze chauffeurs aan de telefoon.\n\nJe loopt Ruud tegen het lijf, het hoofd planning. Hij vraagt: “Is er iets bij de poort?”",
      "ask": "Wat zeg je tegen Ruud? En wat laat je weg?",
      "reveal": "“Ja, al twee weken staan er om zeven uur vier vrachtwagens te wachten tot het magazijn opengaat. Jouw eerste rit vertrekt daardoor een half uur te laat. Ik vraag het magazijn vandaag of er iemand om zeven uur kan beginnen. Je hoort het voor vier uur.”\n\nDe boze chauffeurs laat je weg: daar merkt Ruud niets van. Sta je bij de receptie, dan is dat juist je “dus wat”."
     },
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "same",
     "title": "Zelfde feiten, andere vraag",
     "teach": [
      "Over die vrachtwagens kun je vier verhalen vertellen. “Wat vind jij van vaste tijden?” “Heb je dit eerder opgelost?” “Wat is er aan de hand?” “Wat stel je voor?” De feiten zijn hetzelfde, je eerste zin niet.\n\nSoms passen er twee: in je nieuws zit ook een voorstel. Kijk dan wat hij hierna moet doen. Iets weten, of ja zeggen?",
      "En soms past er geen. “Staan ze er nu ook?” krijgt gewoon “ja, drie”. Een raamwerk maakt daar een toespraak van.\n\nIs er gevaar, dan roep je. Over de volgorde denk je dan niet na."
     ],
     "why": [
      "Je eerste zin volgt uit de vraag. Begin je met een ander soort verhaal, dan zoekt de ander naar het antwoord terwijl jij doorpraat.",
      "Een kort antwoord op een korte vraag kan zo klaar zijn. Dan heeft de ander tijd over voor wat hij verder nog wilde vragen."
     ],
     "ask": [
      "r3",
      "r4",
      "c0"
     ]
    },
    {
     "id": "round",
     "title": "Kies zelf, en praat",
     "teach": [
      "Nu een ronde Spreekstructuren, over een stand-up bij een klant. Als je al verder bent in die oefening, kies je zelf de volgorde. Bedenk eerst tegen wie je praat en wat die hierna wil weten.\n\nMerk je halverwege dat je de verkeerde koos? Begin niet opnieuw. Maak je zin af en ga naar het stuk dat de ander nodig heeft."
     ],
     "why": [
      "Een verkeerde keuze merk je vaak pas onder het praten: de volgende stap wil niet. Dat overkomt je beter hier dan bij de klant."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f03"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "Wat een ervaren collega je kan zeggen: “Mooi verhaal. Maar dat vroeg hij niet.”",
   "recall": [
    {
     "q": "Vier mensen vragen je iets. In welke volgorde bouw je elk antwoord op?",
     "kind": "match",
     "hint": "Zeg bij elke vraag eerst in één woord wat hij wil horen.",
     "pairs": [
      [
       "“Zou jij iedereen op vrijdag thuis laten werken?”",
       "Punt, reden, voorbeeld, punt"
      ],
      [
       "“Vertel eens over een klus die flink tegenzat.”",
       "Situatie, taak, actie, resultaat"
      ],
      [
       "“Ik zag een mail over de verhuizing. Wat speelt er?”",
       "Wat er is, wat het betekent, wat nu"
      ],
      [
       "“Jij had een idee voor dat volle archief?”",
       "Probleem, oplossing, voordeel"
      ]
     ],
     "why": "Bij een mening wil iemand eerst je punt horen en dan waarom. Een ervaring vertel je als verhaal, van begin tot uitkomst. Bij nieuws hoort hij eerst wat er is en dan wat hij ermee moet. Een idee snapt hij pas als hij het probleem kent."
    },
    {
     "q": "De zij-ingang gaat maandag drie weken dicht. Je vertelt het aan het hoofd van de receptie. Welke zin zegt wat zij daarvan gaat merken?",
     "hint": "Loop in gedachten maandagochtend een uur met haar mee.",
     "options": [
      "“Er komt een nieuwe vloer in, en die moet goed drogen.”",
      "“Kun jij maandag een bordje bij de ingang zetten?”",
      "“Het magazijn moet drie weken omrijden met de pallets.”",
      "“Bezoekers staan straks bij een deur die niet opengaat.”"
     ],
     "answer": "“Bezoekers staan straks bij een deur die niet opengaat.”",
     "why": "Dit is wat zij ervan merkt. Dat het magazijn moet omrijden is ook een gevolg, maar dan voor een ander. Het bordje is een goede volgende stap; zonder deze zin weet ze niet waarom."
    },
    {
     "q": "Je belt een collega van IT over de paslezer bij de ingang. Zet je drie zinnen zo dat hij meteen snapt waarom je iets van hem vraagt.",
     "kind": "order",
     "hint": "Welke zin kun je pas begrijpen als je de andere twee kent?",
     "items": [
      "“De paslezer bij de hoofdingang weigert vanochtend de helft van de pasjes.”",
      "“Daardoor staan er nu twintig mensen buiten in de rij.”",
      "“Kun jij hem opnieuw starten? Ik laat ze zolang via de receptie binnen.”"
     ],
     "why": "Eerst wat er is, dan wat het betekent, dan wat jij doet en wat hij kan doen. Begin je met de vraag, dan vraagt hij meteen: hoezo?"
    },
    {
     "q": "Bij de middagronde van de schoonmaak zijn de bakken nog leeg. Jij vindt dat die ronde eruit kan. Het hoofd facilitair vraagt: “Moet ik iets aan het rooster doen?” Welke eerste zin geeft hem het beste antwoord?",
     "kind": "best",
     "hint": "Welk soort vraag stelt hij: wat je zag, of wat je ervan vindt?",
     "options": [
      "“De bakken worden twee keer per dag geleegd, ook als ze leeg zijn.”",
      "“Ja, haal de middagronde eruit, want dan zijn de bakken nog leeg.”",
      "“Bij een andere klant ging de middagronde eruit, en dat liep goed.”",
      "“Dat ligt eraan: wil je tijd winnen, of moet het vooral schoner?”"
     ],
     "answer": "“Ja, haal de middagronde eruit, want dan zijn de bakken nog leeg.”",
     "close": "“De bakken worden twee keer per dag geleegd, ook als ze leeg zijn.”",
     "why": "Hij vraagt om jouw oordeel, dus daar begin je. De zin over twee keer legen is sterk als hij vraagt wat je hebt gezien. Nu moet hij zelf bedenken wat jij ervan vindt. De andere klant past goed als voorbeeld, ná je antwoord."
    },
    {
     "q": "De directeur steekt zijn hoofd om de deur: “Is dat gedoe bij de poort vandaag opgelost?” Vandaag niet; vanaf morgen begint er iemand om zeven uur. Wat zeg je?",
     "hint": "Hij houdt de deurklink nog vast.",
     "options": [
      "“Er stonden weer vier wagens, de rit was laat, en morgen is er iemand.”",
      "“Ja, zo goed als. Er is morgen iemand om zeven uur.”",
      "“Nee, morgen wel. Dan begint er iemand om zeven uur.”",
      "“De poort gaat te laat open. Ik stel voor dat er iemand eerder begint.”"
     ],
     "answer": "“Nee, morgen wel. Dan begint er iemand om zeven uur.”",
     "why": "Hij vroeg of het vandaag is opgelost, dus het eerste woord is nee, met erachter wanneer wel. Begin je bij de wagens en de late rit, dan moet hij zijn antwoord zelf zoeken. “Zo goed als” klopt niet: vandaag is het nog niet opgelost."
    },
    {
     "q": "Je vertelt Ruud hoe jullie bij een andere klant de wachtrij oplosten. Halverwege zegt hij: “Ja, maar wat wil je nu híér?” Wat zeg je?",
     "hint": "Welk stuk van je verhaal is nu nog nuttig voor hem?",
     "options": [
      "“Nog twee zinnen, dan snap je waarom ik dit vertel.”",
      "“Hier zou ik de vroege ritten een vaste tijd geven.”",
      "“Daar kregen de vroege ritten toen een vaste tijd.”",
      "“Dat hoor ik graag eerst van jou: wat wil je zelf?”"
     ],
     "answer": "“Hier zou ik de vroege ritten een vaste tijd geven.”",
     "why": "Zijn vraag is nu wat jij voorstelt, dus daar ga je heen. Twee zinnen klinkt weinig, maar hij heeft net gezegd dat hij genoeg over daar weet. Vraag je wat hij zelf wil, dan wacht hij nog steeds op jouw idee."
    }
   ],
   "practice": [
    {
     "q": "Je oma vraagt op haar verjaardag: “Wat doe jij nou eigenlijk de hele dag?” Je wilt dat ze het voor zich ziet en het aan de buurvrouw kan vertellen. Welk antwoord geef je?",
     "hint": "Ze wil het morgen aan de buurvrouw kunnen vertellen.",
     "options": [
      "“Ik kijk mee in fabrieken en zoek met de mensen daar wat handiger kan.”",
      "“Ik ben junior consultant. Ik help klanten met Lean.”",
      "“Ik help klanten om hun processen beter te laten lopen.”",
      "“De situatie was dat een klant zijn levertijd niet haalde, en mijn taak was…”"
     ],
     "answer": "“Ik kijk mee in fabrieken en zoek met de mensen daar wat handiger kan.”",
     "why": "Hier ziet ze iets voor zich, en ze kan het doorvertellen. “Processen” klinkt gewoon, maar dan vraagt de buurvrouw: welke processen? Een verhaal met situatie en taak past bij een sollicitatie, niet bij de taart."
    }
   ],
   "situation": {
    "scene": "Je loopt met de locatiemanager van een voedselfabriek naar buiten. Hij vraagt: “Nog iets gezien deze week?” De avondploeg gebruikt de nieuwe weegschaal niet, omdat hij te ver van de lijn staat. Ze wegen nog op de oude, en die geeft geen cijfers door. Jij wilt hem morgen met de ploegleider dichterbij zetten.",
    "ask": "Kies je volgorde en zeg het in hooguit vier zinnen.",
    "model": "“Ja, de avondploeg gebruikt de nieuwe weegschaal niet, want hij staat te ver van de lijn. Jij mist daardoor de cijfers van de avond. Ik wil hem morgen met de ploegleider dichterbij zetten. Vind je dat goed?”",
    "rubric": [
     "Je begint met wat er aan de hand is, niet met wat je vindt",
     "Je zegt wat hij er zelf van merkt",
     "Je eindigt met wat er nu gebeurt"
    ]
   },
   "sayIt": "Neem één ding van je werk van vandaag. Vertel het eerst als nieuws, en daarna als voorstel. Hoor je dat je eerste zin verandert?",
   "terms": [
    {
     "term": "raamwerk",
     "def": "Een vaste volgorde voor wat je gaat vertellen."
    },
    {
     "term": "dus wat",
     "def": "Het stukje van je nieuws waarin je zegt wat deze luisteraar ervan merkt."
    }
   ]
  },
  {
   "id": "speak.structure.mt",
   "gist": "Breng het MT in twee minuten naar één besluit, en laat je opbouw los zodra zij iets anders nodig hebben.",
   "title": "Twee minuten voor het MT",
   "pre": [
    {
     "q": "Je krijgt twee minuten in het MT en hebt een besluit nodig. Iedereen aan tafel kent je project. Waar gaat de meeste tijd naartoe?",
     "hint": "Wat weten zij nog niet als ze gaan zitten?",
     "options": [
      "Waarom het project begon, zodat iedereen er weer in zit",
      "Hoe je in het project hebt gemeten, zodat ze je cijfers vertrouwen",
      "Wat je sinds de vorige keer deed, zodat ze voortgang zien",
      "Wat er veranderd is, zodat ze zien waarom er iets te kiezen valt"
     ],
     "answer": "Wat er veranderd is, zodat ze zien waarom er iets te kiezen valt",
     "why": "Wat er veranderd is, is de reden dat je er vandaag zit. Vertellen wat je allemaal deed voelt netjes, maar daar hoeven ze niets over te besluiten. Over je metingen vragen ze vanzelf als ze twijfelen; heb dat antwoord dus klaar."
    }
   ],
   "parts": [
    {
     "id": "build",
     "title": "Van bekend naar besluit",
     "model": {
      "id": "speak.structure.mt.build",
      "after": 1
     },
     "teach": [
      "Voor een collega is wat, dus wat, wat nu genoeg. In het MT moet er ook gekozen worden, en dan helpt SCQA: situatie, complicatie, vraag, antwoord (situation, complication, question, answer).\n\nDe eerste drie zijn van Barbara Minto. Je kent ze uit Projecten, uit “Het voorstel schrijven”. Op papier leg je de situatie uit. Hier krijgt ze één zin, want ze weten het al.",
      "“In mei keurde het lab een partij binnen drie dagen goed. Met de nieuwe sauzen duurt het weer vijf dagen. Wachten we tot het lab eraan gewend is, of helpen we nu? Ik adviseer helpen: vier weken lang twee dagen een extra analist, vanaf maandag.”\n\nDe tweede zin is de complicatie: daardoor valt er vandaag iets te kiezen. In de laatste zin hoor je wie, hoeveel en vanaf wanneer. Daar kunnen ze ja op zeggen."
     ],
     "why": [
      "Een lange situatie voelt veilig, omdat niemand het ermee oneens is. Maar je twee minuten lopen gewoon door.",
      "Op “we moeten het lab beter helpen” knikt iedereen, en daarna gebeurt er niets. Pas bij een naam, een aantal en een datum kan iemand ja of nee zeggen."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "order",
     "title": "Het besluit eerst of laatst?",
     "model": {
      "id": "speak.structure.mt.order",
      "after": 0
     },
     "teach": [
      "Met SCQA komt je advies als laatste. In Projecten, in “Voor de directie”, begin je juist met het besluit. Wat doe je?\n\nWeten ze dat er iets te kiezen valt, begin dan met het besluit: “Ik heb vandaag een extra analist nodig, vier weken lang.” Daarna pas waarom.\n\nKomt je vraag uit de lucht vallen, geef dan eerst één zin situatie en één zin complicatie. Bij twijfel gaat het besluit voorop: wie de aanloop mist, vraagt ernaar."
     ],
     "why": [
      "Zonder aanleiding klinkt een besluit als een bestelling. Kennen ze de aanleiding al, dan zitten ze te wachten tot je zegt wat je wilt. Dit is een afweging uit de praktijk."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "round",
     "title": "Een ronde voor het MT",
     "teach": [
      "Nu een ronde Spreekstructuren: je praat een MT bij over de doorlooptijd.\n\nBedenk eerst je zin met het besluit: wat, hoeveel, vanaf wanneer. Dan de zin waarmee je begint. Wat ertussen moet, is minder dan je denkt."
     ],
     "why": [
      "Weet je waar je uitkomt, dan durf je onderweg te schrappen. Begin je bij het begin, dan is je tijd vaak op vóór je vraag."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f45"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "drop",
     "title": "Als ze je onderbreken",
     "teach": [
      "Je zit bij je tweede zin, en de directeur vraagt: “Wat kost die analist?” Geef het getal, nu. Dan één zin terug naar je besluit: “Ongeveer 3.000 euro. Mag ze maandag beginnen?”\n\nMet “daar kom ik zo op” red je je opbouw, niet je besluit. Hij zit op dat getal te wachten.",
      "Soms moet je hele verhaal weg. Zegt het hoofd van het lab: “Mijn mensen trekken dit niet meer”, dan is dat nu het onderwerp. Ga erop in en vraag wat ze nodig heeft. Je update kan op de mail.\n\nEen raamwerk helpt jou om te praten. Voor hen hoeft het niet af."
     ],
     "why": [
      "Wie je onderbreekt, laat horen waar hij over nadenkt. Dat is nuttiger dan de zin die je had voorbereid.",
      "Praat je door over cijfers als iemand vertelt dat het niet meer gaat, dan herinneren ze zich dat, en niet je cijfers."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Je vraagt het MT om zes weken vaste tijden te proberen voor de vier vroege vrachtwagens.\n\nNa twee zinnen zegt de directeur: “Vaste tijden? Dat hebben we drie jaar geleden geprobeerd. Dat werd niks.” Jij weet van Ruud dat het toen om alle ritten ging, de hele dag.",
      "ask": "Wat zeg je? En wat doe je met de rest van je verhaal?",
      "reveal": "“Klopt, en toen gold het voor alle ritten. Nu gaat het om de vier vroegste, zes weken lang. Mag ik maandag beginnen?”\n\nHij heeft gelijk, je noemt het verschil, en je vraagt je besluit. De rest van je verhaal laat je zitten.\n\nWist je niets van drie jaar geleden? Zeg dat dan, en vraag wat er toen misging. Doen alsof je het wist, merkt hij."
     },
     "ask": [
      "r4",
      "c0"
     ]
    },
    {
     "id": "reply",
     "title": "Twee minuten, met een onderbreking",
     "teach": [
      "Nu hardop. In het voorjaar zijn de lekken in de perslucht gerepareerd, en het verbruik daalde. Sinds de zomer stijgt het weer, want niemand zoekt nog naar nieuwe lekken.\n\nDit besluit wil je: een monteur zoekt elke maand een halve dag naar lekken, vanaf januari.\n\nDe feiten blijven straks in beeld. Praat het MT in hooguit een minuut bij en vraag dat besluit. Daarna komt er iemand tussen. Geef hem antwoord, en ga dan terug naar je besluit."
     ],
     "why": [
      "Een update oefenen lukt ook voor de spiegel. Terugkomen bij je besluit nadat iemand je uit je verhaal haalt, oefen je alleen zo."
     ],
     "voice": {
      "kind": "reply",
      "text": "Voorjaar: lekken gerepareerd, verbruik omlaag. Sinds de zomer: verbruik omhoog, niemand zoekt nog naar nieuwe lekken. Besluit: een monteur zoekt elke maand een halve dag, vanaf januari.",
      "lines": [
       "Jij had iets over de perslucht. De lekken zijn in het voorjaar gerepareerd, en toch stijgt het verbruik weer. Je hebt twee minuten.",
       "Wacht even. Elke maand een monteur die lekken zoekt? Ze waren toch gerepareerd? Waarom zitten we hier dan weer?"
      ],
      "seconds": 120,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "decisionSaid",
       "heldLine",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "Wat je een directeur kunt horen zeggen: “Prima verhaal. En wat wil je nu van ons?”",
   "recall": [
    {
     "q": "Je praat het MT bij over de helpdesk. Je geeft je advies pas als ze snappen waarom er iets te kiezen valt. Zet je zinnen in een volgorde die ze kunnen volgen.",
     "kind": "order",
     "hint": "Welke zin kunnen ze zelf al vertellen? Daar begin je.",
     "items": [
      "“In maart loste de helpdesk de meeste vragen dezelfde dag op.”",
      "“Sinds de nieuwe laptops blijven vragen drie dagen liggen.”",
      "“Wachten we tot het zakt, of zetten we er iemand bij?”",
      "“Ik adviseer één stagiair erbij, tot eind februari.”"
     ],
     "why": "Eerst iets wat ze al weten: de situatie. Dan wat er veranderde: de complicatie. Daardoor snappen ze waarom je een vraag stelt, en je advies is het antwoord op die vraag. Begin je met de stagiair, dan weten ze nog niet waar die voor nodig is."
    },
    {
     "q": "Je sluit je update over het lab af. Op welke zin kan het MT vandaag ja of nee zeggen?",
     "hint": "Stel dat ze ja zeggen. Wie doet er dan maandag iets anders?",
     "options": [
      "“Ik stel voor dat we het lab vanaf 1 maart extra gaan steunen.”",
      "“Ik stel voor dat Iris vanaf 1 maart één dag per week meehelpt.”",
      "“Ik stel voor dat Iris het lab een tijdje een handje gaat helpen.”",
      "“Ik stel voor dat het lab in mei weer binnen drie dagen goedkeurt.”"
     ],
     "answer": "“Ik stel voor dat Iris vanaf 1 maart één dag per week meehelpt.”",
     "why": "Wie, hoeveel en vanaf wanneer: daar kunnen ze over beslissen. Met een datum of een naam alleen moet de rest nog geregeld worden. Binnen drie dagen is een mooi doel, maar na hun ja weet nog niemand wat hij moet doen."
    },
    {
     "q": "Vorige maand vroeg het MT je om twee plekken voor het archief te vergelijken. Vandaag kom je terug, en iedereen van toen zit er weer. Je wilt dat ze een besluit nemen. Wat is de beste eerste zin?",
     "kind": "best",
     "hint": "Waar hebben ze een maand op gewacht?",
     "options": [
      "“Jullie vroegen me vorige maand om twee plekken te vergelijken.”",
      "“Van de twee plekken is Noord het goedkoopst, en dat telt voor mij.”",
      "“Ik adviseer Noord, en daar heb ik vandaag jullie akkoord voor nodig.”",
      "“Welke van de twee plekken heeft na een maand jullie voorkeur?”"
     ],
     "answer": "“Ik adviseer Noord, en daar heb ik vandaag jullie akkoord voor nodig.”",
     "close": "“Jullie vroegen me vorige maand om twee plekken te vergelijken.”",
     "why": "Ze weten al een maand dat er iets te kiezen valt, dus het advies kan voorop. De zin over vorige maand is beter als er nieuwe mensen aan tafel zitten: die missen anders de aanleiding. Goedkoper is een reden, en die komt na je advies. Vraag je naar hun voorkeur, dan begint het vergelijken opnieuw."
    },
    {
     "q": "In september keurde het MT een proef goed: ’s nachts een eigen monteur. Sindsdien hoorde het er niets meer over. Jij wilt dat ze de proef vandaag verlengen en je hebt twee minuten. Welke zinnen houd je? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Schrap een zin en kijk of ze nog kunnen kiezen.",
     "options": [
      "“Sinds september is er ’s nachts een eigen monteur.”",
      "“We hebben eerst drie manieren bekeken om dit te regelen.”",
      "“De dagploeg leent hem nu twee nachten per week.”",
      "“De ploegleiders hebben fijn meegewerkt aan de proef.”",
      "“Ik vraag jullie: houd hem tot maart in de nacht.”"
     ],
     "answers": [
      "“Sinds september is er ’s nachts een eigen monteur.”",
      "“De dagploeg leent hem nu twee nachten per week.”",
      "“Ik vraag jullie: houd hem tot maart in de nacht.”"
     ],
     "why": "Ze hebben er maanden niets over gehoord, dus je zegt eerst weer waar het over gaat. Daarna horen ze wat er misgaat: de dagploeg leent hem. Dan kunnen ze over je vraag beslissen. Hoe je tot de proef kwam en wie er hielp, verandert hun besluit niet."
    },
    {
     "q": "Bij je tweede zin vraagt de financieel directeur: “En wat gaat dat kosten?” Je hebt één offerte, van 8.000 euro. De tweede komt vrijdag, en je weet niet hoe hoog die wordt. Je wilt nu een antwoord geven zonder iets te verzinnen. Wat zeg je?",
     "hint": "Wat schrijft ze na jouw antwoord op haar blaadje?",
     "options": [
      "“Rond de 8.000 euro. Vrijdag heb ik de tweede offerte.”",
      "“Dat weet ik vrijdag zeker, dan heb ik twee offertes.”",
      "“Tussen de 6.000 en 10.000 euro, vrijdag weet ik meer.”",
      "“Dat is 8.000 euro. Mag ik het vandaag vastleggen?”"
     ],
     "answer": "“Rond de 8.000 euro. Vrijdag heb ik de tweede offerte.”",
     "why": "Ze krijgt het getal dat je hebt, en je zegt wat er nog ontbreekt. Meteen terug naar je besluit is een goede gewoonte, maar dan verzwijg je de tweede offerte. En die 6.000 tot 10.000 heb je zelf bedacht."
    },
    {
     "q": "Je vroeg het MT om een stagiair voor de helpdesk, tot maart. Iemand zegt: “Die laptops zijn toch allang uitgedeeld?” Welk antwoord brengt je terug bij je besluit?",
     "hint": "Hij krijgt antwoord. Waar eindigt jouw laatste zin?",
     "options": [
      "“Klopt, maar de helpdesk krijgt de vragen nu pas. Kijk maar in de cijfers.”",
      "“De meeste wel. De laatste tien gingen er vorige week pas uit.”",
      "“Klopt. De vragen komen nu pas, dus ik wil een stagiair tot maart.”",
      "“Klopt. We kunnen ook tot maart wachten en kijken of het zakt.”"
     ],
     "answer": "“Klopt. De vragen komen nu pas, dus ik wil een stagiair tot maart.”",
     "why": "Hij krijgt gelijk en een antwoord, en jij staat weer bij je vraag. Eindig je bij de cijfers, dan gaat het gesprek over cijfers. Met “we kunnen ook wachten” geef je je besluit weg, terwijl hij alleen iets vroeg."
    }
   ],
   "practice": [
    {
     "q": "Je praat het MT bij over de drukte in de expeditie. Het hoofd expeditie zegt zacht: “Er zitten al twee van mijn mensen ziek thuis.” Jouw besluit kan ook volgende week nog. Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Kijk even niet naar je papier, maar naar haar.",
     "options": [
      "“Juist daarom heb ik dit besluit vandaag van jullie nodig.”",
      "“Dat wist ik niet. Wat heb je deze week van ons nodig?”",
      "“Goed dat je het zegt. Dat verklaart ook de cijfers van mei.”",
      "“Wat vervelend. Ik houd mijn verhaal kort, dan is er tijd.”"
     ],
     "answer": "“Dat wist ik niet. Wat heb je deze week van ons nodig?”",
     "close": "“Wat vervelend. Ik houd mijn verhaal kort, dan is er tijd.”",
     "why": "Je legt je verhaal weg en vraagt door. Kort afmaken is goed als het besluit echt vandaag moet. Met “juist daarom” gebruik je haar zieke mensen als argument, en bij de cijfers van mei gaat het weer over jouw verhaal."
    }
   ],
   "situation": {
    "scene": "MT van een netbeheerder. Wie een nieuwe aansluiting aanvroeg, kreeg in mei binnen een week antwoord. Nu duurt het drie weken, door de vele aanvragen voor laadpalen. Jij wilt twee mensen van Beheer, één dag per week, vanaf maandag tot en met januari. Het MT weet dat je om hulp komt vragen. Halverwege vraagt de directeur: “Kan dat niet automatisch?” Dat kan, maar pas na de zomer.",
    "ask": "Geef je update in een paar zinnen, en antwoord op de onderbreking.",
    "model": "“Ik vraag jullie om twee mensen van Beheer, één dag per week, vanaf maandag tot en met januari. In mei kreeg een klant binnen een week antwoord. Nu duurt het drie weken, door de aanvragen voor laadpalen.” (de directeur vraagt) “Ja, dat kan, maar pas na de zomer. Tot die tijd liggen de aanvragen er. Mogen die twee maandag beginnen?”",
    "rubric": [
     "Je zegt welk besluit je nodig hebt: wie, hoeveel, tot wanneer",
     "Wat ze al weten, kost je hooguit één of twee zinnen",
     "Je geeft de directeur eerst antwoord en vraagt dan weer om je besluit"
    ]
   },
   "sayIt": "Voor welk besluit heb jij nu iemand boven je nodig? Zeg alleen die zin: wie, hoeveel, vanaf wanneer.",
   "terms": [
    {
     "term": "SCQA",
     "def": "Een volgorde naar een besluit: situatie, complicatie, vraag, antwoord."
    },
    {
     "term": "complicatie",
     "def": "Wat er veranderd is, waardoor er nu iets te kiezen valt."
    }
   ]
  },
  {
   "id": "speak.structure.picture",
   "gist": "Begin een uitleg bij iets wat de luisteraar al kent, en noem daarna pas de vakterm.",
   "title": "Eerst het beeld, dan de term",
   "pre": [
    {
     "q": "Aan de koffietafel vraagt Fatma van de administratie: “Wat bedoelen jullie toch met ‘first time right’?” Je wilt dat ze het meteen voor zich ziet, met iets uit haar eigen werk. Waarmee begin je?",
     "hint": "Waar is ze gisteren op haar eigen werk mee bezig geweest?",
     "options": [
      "“Dat is het deel van het werk dat goed gaat zonder dat er iets hersteld wordt.”",
      "“Stel je een lijn voor waar tien van de honderd producten terug moeten.”",
      "“Denk aan een formulier dat drie keer terugkomt. Wij willen: in één keer goed.”",
      "“Dat is een begrip uit Lean, het hoort bij kwaliteit en bij herstelwerk.”"
     ],
     "answer": "“Denk aan een formulier dat drie keer terugkomt. Wij willen: in één keer goed.”",
     "why": "Een formulier dat terugkomt kent ze van haar eigen bureau. De lijn met producten is ook een beeld, maar uit jouw wereld: die moet ze zich eerst voorstellen. En de gewone omschrijving klopt, maar daar ziet ze nog niets bij."
    }
   ],
   "parts": [
    {
     "id": "known",
     "title": "Begin bij iets bekends",
     "teach": [
      "Fatma vraagt waarom jullie in kleinere series willen werken. Jij zegt: “Dan daalt de doorlooptijd.” Ze knikt beleefd.\n\nBegin liever bij iets wat ze kent: “Stel je een pont voor die pas vaart als hij vol is. Wie als eerste oprijdt, wacht het langst. Bij ons wachten onderdelen zo op de rest van hun serie.”\n\nZo’n bekend plaatje noem je het beeld. Kies er een uit haar leven, niet uit het jouwe."
     ],
     "why": [
      "Iets nieuws onthoud je makkelijker als je het aan iets ouds kunt hangen."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "term",
     "title": "Noem daarna het woord",
     "model": {
      "id": "speak.structure.picture.term",
      "after": 0
     },
     "teach": [
      "Heeft ze de pont gezien, geef haar dan het woord erbij: “Die stukken die samen wachten, noemen we een serie.” Ze hoort het volgende week toch.\n\nHet woord uit je vak is de vakterm. Noem hem één keer en gebruik daarna steeds hetzelfde woord. Wissel je af met “batch” en “lot”, dan denkt ze dat het drie dingen zijn."
     ],
     "why": [
      "Met het woord erbij kan ze later meepraten en zelf vragen stellen. Zonder woord blijft het bij jullie gesprek aan de koffietafel."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Wouter, net begonnen bij verkoop, vraagt aan Iris: “Waarom duurt een offerte bij ons drie weken?”\n\nEerste poging: “Door de wachttijden tussen de afdelingen.” Wouter: “Aha.”\nTweede poging: “Stel je een wasmand voor die je pas wast als hij vol is. Je lievelingstrui wacht mee. Zo wacht jouw offerte op de andere in het bakje. Dat bakje met wachtend werk noemen we de voorraad in het proces.”\n\nWouter zegt: “Dus ik moet niet op de vrijdag wachten met inleveren.”"
     },
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "curse",
     "title": "Waarom kennis in de weg zit",
     "model": {
      "id": "speak.structure.picture.curse",
      "after": 0
     },
     "teach": [
      "Tik eens een bekend liedje op tafel. Jij hoort de melodie in je hoofd, de ander hoort alleen getik.\n\nElizabeth Newton liet dat in 1990 op Stanford doen: er werd 120 keer een liedje getikt, en de luisteraars raadden er 3. De tikkers dachten dat het de helft zou zijn.\n\nZo gaat het ook met “doorlooptijd”. Jij hoort er een heel proces bij, je collega hoort een woord. Dit heet de vloek van kennis."
     ],
     "why": [
      "Wat je weet, kun je niet even uitzetten. Daarom voelt je eigen uitleg duidelijk aan. Vraag liever iemand die het vak niet kent om hem te horen."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Leg het zelf uit",
     "teach": [
      "Nu een ronde Leg het uit. Je krijgt een begrip uit je vak en iemand die het moet snappen.\n\nZoek vóór de klok loopt iets wat die persoon al kent. Begin daarmee. Noem het woord pas als het plaatje staat, en houd het daarna bij dat woord."
     ],
     "why": [
      "Onder tijdsdruk grijp je naar de definitie uit het boek. Heb je je beeld al klaar, dan begin je daar."
     ],
     "drill": {
      "id": "explain",
      "promptId": "concept:c02"
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je na een uitleg vol vakwoorden hoort: “Ja, ja. En wat is dat nou in gewoon Nederlands?”",
   "recall": [
    {
     "q": "Een collega van de financiën vraagt waarom veel half afgemaakt werk een probleem is. Welke opening begint bij iets wat zij zelf al kent?",
     "hint": "Wat doet zij op haar eigen afdeling met geld?",
     "options": [
      "“Denk aan rekeningen die je hebt voorgeschoten en nog niet terug hebt.”",
      "“Denk aan een monteur met half werk aan vijf machines tegelijk.”",
      "“Dat is het werk waaraan we begonnen zijn en wat nog niet klaar is.”",
      "“Bij ons ligt voorraad in de hal: een stuk of veertig halve orders.”"
     ],
     "answer": "“Denk aan rekeningen die je hebt voorgeschoten en nog niet terug hebt.”",
     "why": "Voorschieten en wachten op je geld kent zij. De monteur is ook een beeld, maar uit de werkplaats, niet van haar bureau. De veertig orders zijn goed om daarna te noemen: ze zeggen nog niet waarom dat erg is."
    },
    {
     "q": "Je hebt met een pitstop uitgelegd waarom de lijn stilstaat tussen twee producten, en de ander knikt. Hij loopt vanaf morgen zelf mee op de vloer. Wat doe je nu met het woord “omstellen”?",
     "hint": "Waar komt deze collega dat woord deze week nog tegen?",
     "options": [
      "Je laat het weg, want het beeld van de pitstop was al genoeg",
      "Je noemt er ‘ombouwen’ bij, want dat zeggen ze op lijn 3",
      "Je legt eerst uit welke soorten omstellen er in je vak bestaan",
      "Je noemt het erbij en blijft daarna hetzelfde woord gebruiken"
     ],
     "answer": "Je noemt het erbij en blijft daarna hetzelfde woord gebruiken",
     "why": "Hij hoort het op de vloer toch, dus geef het hem. Laat je het weg, dan kan hij daar niet meepraten. ‘Ombouwen’ erbij lijkt behulpzaam, maar twee woorden voor één ding klinken als twee dingen. Al duurt jullie pitstop vast iets langer dan die in de Formule 1."
    },
    {
     "q": "Je hebt een schema van het proces gemaakt en vindt het glashelder. Je collega van HR snapt er weinig van. Hoe komt het dat jij dat niet zag aankomen?",
     "hint": "Denk aan wat jij hoort bij het tikken, en wat zij hoort.",
     "options": [
      "Je werkte zo lang aan het schema dat je foutjes niet meer ziet",
      "Je vult de gaten zelf in met dingen die je al weet",
      "Je maakte het schema voor je team en niet voor HR",
      "Je koos een schema, terwijl zij liever een tekst leest"
     ],
     "answer": "Je vult de gaten zelf in met dingen die je al weet",
     "why": "Bij jou hoort bij elk blokje een verhaal. Bij haar staat er een blokje met een naam. Dat het voor je team bedoeld was, verklaart waarom zij het niet snapt, maar niet waarom jij de gaten niet zag."
    },
    {
     "q": "Een nieuwe collega is zijn eerste dag binnen. Welke zinnen kan hij volgen zonder verdere uitleg? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Zit er een woord in dat je op je eerste dag nog niet kende?",
     "options": [
      "“We willen dat de doorlooptijd van een order omlaag gaat.”",
      "“We zoeken uit waarom deze onderdelen zijn afgekeurd.”",
      "“Hier ben je nu vaak tien minuten aan het zoeken.”",
      "“We brengen eerst de verspillingen op deze lijn in kaart.”",
      "“De klant wil dat het op de afgesproken dag aankomt.”"
     ],
     "answers": [
      "“We zoeken uit waarom deze onderdelen zijn afgekeurd.”",
      "“Hier ben je nu vaak tien minuten aan het zoeken.”",
      "“De klant wil dat het op de afgesproken dag aankomt.”"
     ],
     "why": "Afkeuren, zoeken en op tijd komen kent iedereen. ‘Doorlooptijd’ en ‘verspillingen’ klinken als gewone woorden, en juist daarom vallen ze jou niet meer op. Op zijn eerste dag weet hij nog niet wat jij ermee bedoelt."
    },
    {
     "q": "Je legt een nieuwe collega een vakwoord uit en neemt jezelf op. Je hoort dat je in je uitleg twee andere vakwoorden gebruikt. Wat doe je de tweede keer?",
     "hint": "Wat hoort de collega op het moment dat jij die woorden zegt?",
     "options": [
      "Je legt die twee termen er ook bij uit, een voor een",
      "Je zegt in plaats daarvan iets wat hij al kent",
      "Je zegt die vakwoorden langzamer, zodat hij kan meedenken",
      "Je zet de uitleg van die twee woorden helemaal vooraan"
     ],
     "answer": "Je zegt in plaats daarvan iets wat hij al kent",
     "why": "Hij kent die twee woorden ook niet, dus hij snapt je uitleg nog steeds niet. Met iets wat hij wel kent, heeft hij genoeg aan één zin. Leg je de twee woorden er ook bij uit, dan moet hij drie nieuwe dingen tegelijk onthouden."
    }
   ],
   "practice": [
    {
     "q": "Een vriend die nooit in een fabriek komt, vraagt wat drie woorden uit jouw werk betekenen. Je legt elk woord uit met iets wat hij van thuis kent. Welk beeld past bij welk woord?",
     "kind": "match",
     "hint": "Bedenk bij elk begrip wat er misgaat of wordt geteld.",
     "pairs": [
      [
       "Standaardwerk",
       "Een recept waar je iets aan mag verbeteren"
      ],
      [
       "Herstelwerk",
       "Een mail die je nog een keer moet sturen"
      ],
      [
       "Voorraad",
       "Een volle vriezer: betaald, nog niet gegeten"
      ]
     ],
     "why": "Standaardwerk is een vaste manier van werken, die je samen steeds beter maakt. Herstelwerk is iets overdoen wat de eerste keer niet goed was. Voorraad is betaald, maar levert nog niets op."
    }
   ],
   "situation": {
    "scene": "Fatma van de administratie vraagt waarom een order bij jullie twee weken duurt, terwijl het werk zelf een middag is. De rest van de tijd ligt de order te wachten op anderen. In je vak heet de hele tijd van begin tot eind de doorlooptijd.",
    "ask": "Leg het haar uit in een paar zinnen.",
    "model": "“Ken je de rij bij de kassa? Afrekenen kost een minuut, maar je staat er tien. Bij onze order is het ook zo: een middag werk, de rest is wachten op anderen. De tijd van begin tot eind noemen we de doorlooptijd.”",
    "rubric": [
     "Je begint bij iets wat zij zelf meemaakt",
     "Je noemt het vakwoord pas na het plaatje",
     "Er staat geen tweede vakwoord in je uitleg"
    ]
   },
   "sayIt": "Welk woord uit je werk gebruikte je deze week tegen iemand van buiten? Zeg hem nu eerst een beeld en dan het woord. Het begrip uit de ronde staat in Engineering, in “De bottleneck bepaalt de output”.",
   "terms": [
    {
     "term": "beeld",
     "def": "Iets wat de luisteraar al kent en waarmee je het nieuwe laat zien."
    },
    {
     "term": "vakterm",
     "def": "Een woord dat in je vak iets precies betekent en daarbuiten weinig zegt."
    }
   ]
  },
  {
   "id": "speak.structure.floor",
   "gist": "Aan de lijn zeg je in een minuut wat het is, waar de ander het ziet en wat er vandaag voor hem verandert.",
   "title": "Zestig seconden op de vloer",
   "pre": [
    {
     "q": "Aan de lijn bij een koffiebrander vraagt Wouter: “FIFO, wat is dat nou weer?” Waar heeft hij het meeste aan?",
     "hint": "Waar kan hij naar kijken terwijl jij praat?",
     "options": [
      "“First in, first out: wat er het eerst binnenkomt, gaat er het eerst uit.”",
      "“Wat er het eerst staat, gaat er het eerst uit. Kijk, die pallet hier.”",
      "“Het voorkomt dat bonen te lang liggen, want dan smaakt de koffie minder.”",
      "“Kijk, die pallet hier. Die moet straks als eerste de brander in.”"
     ],
     "answer": "“Wat er het eerst staat, gaat er het eerst uit. Kijk, die pallet hier.”",
     "why": "Hij weet nu wat het is en ziet het voor zich staan. De letters uitschrijven klopt ook, maar dan heeft hij nog niets om naar te kijken. Wijs je alleen de pallet aan, dan weet hij wat er moet gebeuren, maar niet wat FIFO is."
    }
   ],
   "parts": [
    {
     "id": "where",
     "title": "Wat het is en waar",
     "teach": [
      "Wouter staat bij het rek met groene bonen. Zeg eerst wat het is, in gewone woorden: “Wat er het eerst binnenkwam, gaat het eerst de brander in.”\n\nWijs dan iets aan dat hij vandaag ziet: “De pallet van maandag staat hier voor die van woensdag.”\n\nZijn rek, zijn pallets: dat is je eigen werk als voorbeeld nemen. Een voorbeeld uit een autofabriek zegt hem weinig."
     ],
     "why": [
      "Wat hij voor zich ziet, kan hij zelf controleren en tegenspreken. “Die staan niet zo, hoor” is een goed gesprek."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "today",
     "title": "Wat verandert er vandaag",
     "teach": [
      "Snapt hij het, dan komt de vraag die hij niet hardop zegt: en ik?\n\nZeg één ding dat hij vandaag doet: “Zet een nieuwe pallet achteraan, niet vooraan.”\n\nVerandert er niets voor hem, zeg dat dan ook gewoon: “Voor jou blijft alles gelijk, het magazijn zet ze anders neer.” Dan weet hij dat hij niets hoeft."
     ],
     "why": [
      "Een uitleg zonder gevolg hoor je als nieuws. Met één handeling erbij wordt het iets wat hij kan doen of weigeren."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Iris legt Wouter een vaste plek voor de schepmaten uit.\n\n“Elke maat krijgt een eigen haak met zijn gewicht erboven. (wat)\nKijk, die 250-grams maat lag vanochtend onder de weegschaal. (waar)\nVanaf vandaag hang je hem na je dienst terug op de haak. (vandaag)”\n\nWouter: “En als de haak vol is?” Iris: “Dan hebben we een maat te veel, en daar wil ik het over horen.”"
     },
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "length",
     "title": "Houd het bij een minuut",
     "model": {
      "id": "speak.structure.floor.length",
      "after": 0
     },
     "teach": [
      "Op de vloer staat de lijn niet stil voor jou. Drie korte stukjes passen in een minuut: wat, waar, vandaag.\n\nLaat weg wat niet helpt: waar de methode vandaan komt, de Japanse naam, je eigen project. Wil hij dat weten, dan vraagt hij het.\n\nMerk je dat je toch begint over de theorie? Zeg dan: “Kom, ik laat het je zien.”"
     ],
     "why": [
      "Achtergrond voelt als grondigheid. Voor hem is het tijd waarin hij aan zijn machine denkt."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Zeg het een operator",
     "teach": [
      "Nu een ronde Echte situaties: een operator vraagt je uit te leggen wat een begrip uit je vak voor hem betekent. Hij heeft er nog nooit van gehoord.\n\nBedenk eerst zijn lijn: wat maakt die, en wat ziet hij de hele dag? Dan je drie stukjes: wat, waar, vandaag."
     ],
     "why": [
      "Oefen je dit één keer hardop, dan weet je morgen welk stuk te lang wordt. Meestal is dat het eerste."
     ],
     "drill": {
      "id": "real",
      "promptId": "work:w02"
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "Wat een operator kan zeggen: “Mooi verhaal. Maar wat moet ik nu anders doen?”",
   "recall": [
    {
     "q": "Je legt een operator uit wat 5S is, terwijl hij net een sleutel zocht. Welke opening begint bij zijn eigen werk?",
     "hint": "Waar heeft hij net een paar minuten aan verspild?",
     "options": [
      "“Die sleutel waar je net naar zocht: die krijgt een vaste plek.”",
      "“Een vaste plek voor je spullen, dat is een van de vijf stappen.”",
      "“Op lijn 4 hebben de sleutels een vaste plek. Loop maar mee.”",
      "“Met 5S ben je straks veel minder tijd kwijt aan zoeken.”"
     ],
     "answer": "“Die sleutel waar je net naar zocht: die krijgt een vaste plek.”",
     "why": "Hij heeft het probleem net zelf gehad, dus hij hoeft niets te geloven. Lijn 4 laten zien is een goed idee voor later, maar daar werkt hij niet. En “met 5S” begint bij het woord dat hij juist niet kent."
    },
    {
     "q": "Je wilt van elke afgekeurde zak weten waarom hij is afgekeurd. Je vertelt dat aan Wouter, die de zakken aan de lijn controleert. Hij vraagt: “En wat moet ik daarmee?” Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Wat doet hij morgen anders als hij knikt?",
     "options": [
      "“Vrijdag laat ik je zien welke redenen het vaakst voorkomen.”",
      "“Het helpt ons om minder zakken weg te gooien, dat is het doel.”",
      "“Streep vanaf nu bij elke afgekeurde zak de reden op dit blad aan.”",
      "“Let er vanaf nu goed op waarom een zak wordt afgekeurd.”"
     ],
     "answer": "“Streep vanaf nu bij elke afgekeurde zak de reden op dit blad aan.”",
     "close": "“Het helpt ons om minder zakken weg te gooien, dat is het doel.”",
     "why": "Hij wil weten wat hij zelf moet doen, en nu kan hij bij de volgende zak beginnen. Het doel vertel je als hij vraagt waarom. “Let er goed op” klinkt ook als een taak, maar dan weet hij niet wat hij moet opschrijven."
    },
    {
     "q": "Vanaf maandag krijgt de planner de orders een dag eerder. Aan de lijn blijft het werk hetzelfde, ook later. Wouter, die daar werkt, heeft iets gehoord en vraagt: “Moet ik straks iets anders doen?” Wat zeg je?",
     "hint": "Wat wil hij na jouw zin weten: moet ik iets doen?",
     "options": [
      "“Nee, maar houd de orders de komende weken wel een beetje in de gaten.”",
      "“Nee, voor jou blijft alles gelijk. De planner krijgt de orders eerder.”",
      "“Vanaf maandag komen de orders een dag eerder binnen, dan weet je dat.”",
      "“Nee, voorlopig niet. Je hoort het van mij als dat straks verandert.”"
     ],
     "answer": "“Nee, voor jou blijft alles gelijk. De planner krijgt de orders eerder.”",
     "why": "Nu weet hij dat hij gewoon kan doorwerken, en wat er dan wel verandert. Vertel je alleen het nieuws over de orders, dan moet hij zelf bedenken wat dat voor hem betekent. En met “voorlopig niet” wacht hij op iets wat niet komt."
    },
    {
     "q": "Je wilt een operator filmen terwijl hij zijn machine ombouwt voor een ander product. In een minuut leg je uit wat omstellen is en wat er gaat gebeuren. Welke zinnen houd je? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Stel je hem voor aan zijn machine. Bij welke zinnen denkt hij: en wat heb ik daaraan?",
     "options": [
      "“Het idee komt uit autofabrieken, daar wisselen ze binnen tien minuten.”",
      "“Omstellen is de tijd tussen het laatste goede stuk en het eerste nieuwe.”",
      "“We filmen het omstellen op vier lijnen, voor mijn verslag in maart.”",
      "“Bij jou is dat het half uur dat je met de matrijs aan het sjouwen bent.”",
      "“Vandaag film ik jou één keer, en je werkt gewoon zoals altijd.”"
     ],
     "answers": [
      "“Omstellen is de tijd tussen het laatste goede stuk en het eerste nieuwe.”",
      "“Bij jou is dat het half uur dat je met de matrijs aan het sjouwen bent.”",
      "“Vandaag film ik jou één keer, en je werkt gewoon zoals altijd.”"
     ],
     "why": "Hij hoort wat het woord betekent, waar hij het in zijn eigen werk ziet en wat hij vandaag doet. De autofabrieken en je verslag zijn misschien interessant, maar daar kan hij nu niets mee. Als hij het wil weten, vraagt hij het wel."
    },
    {
     "q": "Je legt een nieuwe collega uit hoe je met een kaartje materiaal bijbestelt. Zet je drie zinnen in een goede volgorde.",
     "kind": "order",
     "hint": "Begin met de zin die uitlegt wat het ding is.",
     "items": [
      "“Met een kaartje bestellen we een nieuwe volle bak.”",
      "“Kijk, hier zit er zo een: dat gele, onder in de bak met de doppen.”",
      "“Komt dat gele bij jou tevoorschijn? Hang het dan op het bord.”"
     ],
     "why": "Eerst hoort hij waar een kaartje voor is, dan ziet hij er een, en dan weet hij wat hij ermee doet. Begin je met wat hij moet doen, dan weet hij nog niet waar je het over hebt."
    }
   ],
   "practice": [
    {
     "q": "Je hebt één minuut om een operator uit te leggen wat snel omstellen is en wat hij vandaag doet. Je verhaal is te lang. Welke twee stukken haal je eruit?",
     "hint": "Welke stukken gaan over zijn eigen machine of heeft hij nodig om die te begrijpen?",
     "options": [
      "Wat het is, en hoe het op lijn 4 ging",
      "Waar het vandaan komt, en zijn eigen omsteltijd nu",
      "Waar het vandaan komt, en hoe het op lijn 4 ging",
      "Wat het is, en zijn eigen omsteltijd nu"
     ],
     "answer": "Waar het vandaan komt, en hoe het op lijn 4 ging",
     "why": "Hij moet weten wat het is, wat hij er zelf van merkt en wat hij vandaag doet. Lijn 4 lijkt een mooi bewijs, maar daar werkt hij niet. Zijn eigen omsteltijd houd je juist: daaraan ziet hij waarom het over hem gaat."
    }
   ],
   "situation": {
    "scene": "Aan de vullijn van een koffiebrander vraagt een operator: “Takttijd, wat is dat?” Klanten willen samen elke halve minuut een zak. De vulmachine doet er 25 seconden over, er is weinig speling. Vandaag vraag je hem alleen om op te schrijven waarom de lijn stilstaat.",
    "ask": "Leg het uit in een minuut.",
    "model": "“Takttijd is om de hoeveel seconden een zak klaar moet zijn om de klanten bij te houden. Bij jou is dat een halve minuut. Jouw vulmachine doet 25 seconden over een zak, dus er is weinig speling. Vandaag vraag ik je één ding: als de lijn stilstaat, schrijf je op waarom.”",
    "rubric": [
     "Je zegt eerst wat het is, in gewone woorden",
     "Je gebruikt zijn eigen machine als voorbeeld",
     "Je eindigt met wat hij vandaag doet"
    ]
   },
   "sayIt": "Kies iets wat je deze week aan een collega op de vloer moet uitleggen. Zeg het in drie zinnen: wat, waar, vandaag. Wat takttijd is, staat ook in Engineering, in “Takt, cyclustijd en doorlooptijd”.",
   "terms": [
    {
     "term": "eigen werk als voorbeeld",
     "def": "Je legt uit met iets uit zijn dag: zijn machine, zijn rek of zijn dienst."
    },
    {
     "term": "wat, waar, vandaag",
     "def": "De drie stukjes van een korte uitleg op de vloer: wat het is, waar hij het ziet en wat hij vandaag doet."
    }
   ]
  },
  {
   "id": "speak.structure.check",
   "gist": "Vraag eerst wat de ander al weet, laat hem je uitleg gebruiken en zeg waar je beeld ophoudt.",
   "title": "Wat weet hij al?",
   "pre": [
    {
     "q": "Fatma, een engineer die je nog niet kent, wijst naar een grafiek met metingen die jij hebt gemaakt: “Wat zijn die twee lijnen? Ik wil het echt snappen.” Je wilt haar niet te veel of te weinig uitleggen. Wat zeg je het eerst?",
     "hint": "Stel dat ze er alles van weet. En stel dat ze er niets van weet. Welke zin past bij allebei?",
     "options": [
      "“Die lijnen liggen op drie standaardafwijkingen van het gemiddelde.”",
      "“Ik begin bij het begin: de ene meting is de andere niet.”",
      "“Heb je vaker met zo’n grafiek gewerkt, of is dit de eerste keer?”",
      "“Het zijn de grenzen waarbinnen het proces normaal gesproken blijft.”"
     ],
     "answer": "“Heb je vaker met zo’n grafiek gewerkt, of is dit de eerste keer?”",
     "why": "Je weet niet wat ze al kent, en haar antwoord bepaalt waar je begint. Zeggen dat het grenzen zijn is goed als ze een kort antwoord wil. Met standaardafwijkingen of een begin bij nul gok je hoeveel ze al weet."
    }
   ],
   "parts": [
    {
     "id": "ask",
     "title": "Vraag eerst",
     "teach": [
      "Fatma vraagt wat de lijnen op je regelkaart zijn. Wil ze alleen een antwoord, geef dat dan in je eerste zin. Wil ze het snappen, dan moet je weten wat ze al kent.\n\nStel dan eerst één vraag: “Heb je vaker met zo’n kaart gewerkt?” of “Wat lees jij er nu in?” Dit is de instapvraag.\n\nLuister echt naar het antwoord. Vraag je het alleen voor de vorm, dan vertel je toch weer je oude verhaal."
     ],
     "why": [
      "Met één vraag weet je of je kunt overslaan of moet opbouwen. Zonder vraag gok je, en dat gaat meestal richting je eigen niveau."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "depth",
     "title": "Kies hoe diep",
     "teach": [
      "“Statistiek doe ik elke dag, maar zo’n kaart ken ik niet.” Dan sla je de spreiding over en begin je bij het verschil: de lijnen komen uit wat het proces zelf doet, niet uit de tekening.\n\n“Nooit gezien”? Neem dan een beeld: “Je rit naar je werk duurt 25 tot 35 minuten. Duurt hij 55, dan is er iets aan de hand.” Daarna pas de lijnen."
     ],
     "why": [
      "Te diep verliest ze de draad, te ondiep voelt ze zich klein gemaakt. Haar antwoord op de instapvraag kiest voor je."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "breaks",
     "title": "Waar het beeld ophoudt",
     "teach": [
      "Elk beeld houdt ergens op. Bij de rit naar je werk zit niet hoe laat je er moet zijn. Op de kaart is het net zo: de lijnen laten zien wat gewoon is, niet wat de klant eist.\n\nZeg er dus zelf bij waar het ophoudt, voordat ze het verder trekt dan jij bedoelde: “Alleen: de tijd waarop je er moet zijn, staat er niet op.”"
     ],
     "why": [
      "Een beeld dat niet klopt op het belangrijkste punt, blijft ook hangen. Met één zin erbij voorkom je dat ze het verkeerd onthoudt."
     ],
     "ask": [
      "r4",
      "c0"
     ]
    },
    {
     "id": "apply",
     "title": "Laat haar het gebruiken",
     "model": {
      "id": "speak.structure.check.apply",
      "after": 0
     },
     "teach": [
      "“Is dat duidelijk?” Bijna iedereen zegt ja. Laat haar iets doen met wat je zei: “Stel dat morgen een punt boven de bovenste lijn ligt. Wat zou jij dan doen?” Zo’n vraag is een toepassingsvraag.\n\nDoet ze het verkeerd, dan is dat jouw signaal. Zeg: “Dan heb ik het niet goed gezegd”, en probeer het anders."
     ],
     "why": [
      "In de zorg heet dit teach-back: vraag iemand in eigen woorden terug te zeggen wat je uitlegde, zonder dat het als een overhoring voelt. Dat advies komt onder meer van NHS Scotland."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Je hebt Fatma de twee lijnen uitgelegd: ze komen uit de metingen van vorige maand. Ze knikt en zegt: “Oké, dus als een punt erbinnen ligt, voldoet het aan onze eis.”",
      "ask": "Wat zeg je? En welke vraag stel je haar daarna?",
      "reveal": "“Niet helemaal, dan heb ik iets te kort door de bocht gezegd. Binnen de lijnen betekent: het proces doet wat het gewoonlijk doet. De eis van de klant is een aparte grens. Stel dat alle punten binnen de lijnen liggen, maar de eis is strenger. Wat zeg je dan tegen verkoop?”\n\nJe zegt wat er misging, en ze mag het meteen gebruiken."
     },
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "reply",
     "title": "Zij vraagt, jij legt uit",
     "teach": [
      "Nu hardop. Op je grafiek staan het vulgewicht per zak en twee lijnen. Die lijnen zijn berekend uit de metingen van vorige maand. De klant eist ook iets, en dat is wat anders.\n\nWat je van de grafiek moet weten, blijft straks in beeld. Leg het haar uit en eindig met een vraag waarin ze het moet gebruiken. Daarna reageert ze nog een keer."
     ],
     "why": [
      "In je hoofd leg je dit vlot uit. Hardop merk je waar je zin begint te zweven, en of je nog een vraag over hebt."
     ],
     "voice": {
      "kind": "reply",
      "text": "Vulgewicht per zak. Twee lijnen, op 247 en 253 gram, berekend uit de metingen van vorige maand.",
      "lines": [
       "Je grafiek van het vulgewicht heeft twee lijnen, op 247 en 253 gram. Leg eens uit? Statistiek doe ik elke dag, maar zo’n kaart ken ik niet.",
       "Oké. Maar de klant eist 245 tot 255 gram. Dan zijn die lijnen toch gewoon de eis?"
      ],
      "seconds": 90,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "coreFirst",
       "heldLine",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "Wat je na “Is dat duidelijk?” vaak hoort: “Ja hoor.” En een week later dezelfde vraag.",
   "recall": [
    {
     "q": "Een teamleider wil weten wat een kanbanbord is. Met welke instapvraag hoor je het beste wat hij al weet?",
     "kind": "best",
     "hint": "Welke vraag levert een verhaal op in plaats van een ja of nee?",
     "options": [
      "“Hoe regel je nu zelf dat er op tijd wordt bijbesteld?”",
      "“Heb je weleens van een kanbanbord gehoord of niet?”",
      "“Wat wil je straks met zo’n kanbanbord kunnen doen?”",
      "“Weet je al hoe je met kaartjes kunt bijbestellen?”"
     ],
     "answer": "“Hoe regel je nu zelf dat er op tijd wordt bijbesteld?”",
     "close": "“Heb je weleens van een kanbanbord gehoord of niet?”",
     "why": "Zijn antwoord laat horen wat hij al doet en welke woorden hij gebruikt. Zegt hij ja op “heb je er weleens van gehoord”, dan weet je nog weinig; die vraag is genoeg als je alleen wilt weten of het woord nieuw is. Wat hij ermee wil is ook een goede vraag, maar dan hoor je zijn doel, niet zijn kennis."
    },
    {
     "q": "Je gaat Wouter uitleggen hoe bijbestellen met kaartjes werkt. Hij zegt: “Voorraad is mijn dagelijks werk, maar die kaartjes ken ik niet.” Waar begin je?",
     "hint": "Wat hoef je hem niet meer te leren?",
     "options": [
      "Bij wat voorraad kost, zodat hij ziet waarom het telt",
      "Bij de voorraadkast thuis, zodat hij er een beeld bij heeft",
      "Bij wat een kaartje anders doet dan zijn bestellijst",
      "Bij de regels van het bord, zodat hij er morgen mee kan werken"
     ],
     "answer": "Bij wat een kaartje anders doet dan zijn bestellijst",
     "why": "Voorraad kent hij beter dan jij. Nieuw is wat de kaartjes veranderen, dus begin je daar. De voorraadkast is een goed beeld voor wie nooit iets bijbestelt; hij doet dat elke dag. En regels zonder dat verschil leert hij uit zijn hoofd."
    },
    {
     "q": "Je hebt een collega uitgelegd hoe bijbestellen met kaartjes werkt. Met welke vragen merk je dat hij het zelf kan toepassen? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Kan hij erop antwoorden met alleen “ja”?",
     "options": [
      "“Stel dat deze bak leeg is. Wat doe jij dan?”",
      "“Heb je hier genoeg aan om morgen te beginnen?”",
      "“Welk kaartje hang jij morgen als eerste op?”",
      "“Welk stuk van mijn uitleg was nog lastig?”",
      "“Snap je nu waarom we dit zo doen?”"
     ],
     "answers": [
      "“Stel dat deze bak leeg is. Wat doe jij dan?”",
      "“Welk kaartje hang jij morgen als eerste op?”"
     ],
     "why": "Op deze twee kan hij alleen antwoorden door je uitleg te gebruiken. Op “heb je hier genoeg aan” is een beleefd ja genoeg. En bij “welk stuk was lastig” hoor je wat hij ervan vindt, niet wat hij ermee kan."
    },
    {
     "q": "Je legde Fatma een grafiek uit, met grenslijnen die uit het proces zelf komen. Ze zegt: “Dus bij een punt boven de lijn keur ik de partij af.” Je wilt dat ze hardop blijft meedenken. Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Wiens fout is het dat ze dit nu denkt, en wat heeft ze nodig?",
     "options": [
      "“Nee, dat klopt niet, de lijn en de eis zijn twee andere dingen.”",
      "“Dan zei ik het niet goed. Zal ik de kaart nog een keer uitleggen?”",
      "“Bijna. Doe dat pas bij twee punten achter elkaar boven de lijn.”",
      "“Dan zei ik het niet goed: de lijn zegt dat er iets veranderde.”"
     ],
     "answer": "“Dan zei ik het niet goed: de lijn zegt dat er iets veranderde.”",
     "close": "“Nee, dat klopt niet, de lijn en de eis zijn twee andere dingen.”",
     "why": "Je houdt het bij jouw uitleg en geeft haar de goede gedachte. “Nee, dat klopt niet” is ook waar, en past als ze zelf vraagt of het klopt. Nu hoort ze vooral dat ze het fout had. Leg je alles nog een keer uit, dan weet ze nog niet wat er misging."
    },
    {
     "q": "Een vriend die alleen voetbal kent vraagt langs de lijn wat een strafcorner is. Je zegt: “Zoiets als een corner, vanaf de achterlijn.” Wat voeg je toe, omdat het anders is dan bij voetbal?",
     "hint": "Bij welke zinnen knikt hij al, omdat hij dat van voetbal kent?",
     "options": [
      "“De anderen staan klaar om de bal op doel te schieten.”",
      "“Je mag pas scoren als de bal eerst buiten de cirkel is geweest.”",
      "“De verdedigers proberen de bal bij het doel weg te krijgen.”",
      "“Eén speler brengt de bal in, en dan begint het gedrang.”"
     ],
     "lintOk": "offtopic: the options are about hockey, the one question about his team",
     "answer": "“Je mag pas scoren als de bal eerst buiten de cirkel is geweest.”",
     "why": "Een voetbalcorner mag er direct in, deze niet: daar houdt je beeld op. De andere zinnen kloppen ook, maar zo gaat het bij voetbal net zo. Ze maken je uitleg langer en houden hem niet tegen bij wat hij verkeerd zou denken. Wees blij dat hij niet naar cricket vroeg."
    },
    {
     "q": "Je gaat een collega iets nieuws uitleggen. Dat doe je met een vergelijking, zoals “voorraad is een volle vriezer”. Zet de stappen in een goede volgorde.",
     "kind": "order",
     "hint": "Wat moet je weten voordat je een beeld kiest?",
     "items": [
      "Vraag wat ze er al van weet",
      "Leg het uit op het niveau dat bij haar antwoord past",
      "Zeg erbij wat er aan je vergelijking niet klopt",
      "Laat haar het toepassen op een nieuw geval"
     ],
     "why": "Wat ze al weet, bepaalt hoe je het uitlegt. Geen vergelijking klopt helemaal, dus zeg je daarna waar het verschil zit. Doe je dat pas nadat ze het heeft toegepast, dan heeft ze misschien al iets verkeerds geleerd."
    }
   ],
   "practice": [
    {
     "q": "Je legt iets uit met een vergelijking en zegt erbij waar die niet meer klopt. Welke zin hoort bij welke vergelijking?",
     "kind": "match",
     "hint": "Wat doe je in het echt wel, maar niet in je beeld?",
     "pairs": [
      [
       "“Een werkinstructie is als een recept.”",
       "“Stiekem iets anders doen mag niet, je stelt het voor.”"
      ],
      [
       "“Een dashboard is als in je auto.”",
       "“In de auto kijk je elke minuut, hier één keer per week.”"
      ],
      [
       "“Een bottleneck is als een smalle brug.”",
       "“De brug blijft op zijn plek, een bottleneck kan verschuiven.”"
      ]
     ],
     "why": "Een vergelijking helpt tot een bepaald punt. Zeg je niet waar ze ophoudt, dan denkt iemand misschien dat hij een werkinstructie naar smaak mag aanpassen, net als een recept."
    }
   ],
   "situation": {
    "scene": "Een R&D-engineer vraagt wat die lijnen op je grafiek van de vultijd zijn. Ze zegt dat ze veel met statistiek werkt. De lijnen komen uit de metingen van vorige week, de klant eist niets van de vultijd.",
    "ask": "Leg het uit en controleer of ze het kan gebruiken.",
    "model": "“Die lijnen komen uit de metingen zelf, niet uit een eis. Ze laten zien wat de vultijd gewoonlijk doet. Komt er een punt buiten, dan is er iets veranderd. Stel dat maandag drie punten ver boven de bovenste lijn liggen. Waar zou jij dan als eerste gaan kijken?”",
    "rubric": [
     "Je begint niet bij standaardafwijkingen, want die kent ze al",
     "Je zegt dat de lijnen geen eis zijn",
     "Je eindigt met een vraag waarin ze het moet gebruiken"
    ]
   },
   "sayIt": "Welke collega legde je deze week iets uit? Stel de volgende keer eerst een instapvraag, en eindig met een toepassingsvraag. Over het terugvertalen van vakwoorden van anderen gaat “Jargon terugvertalen” in Projecten.",
   "terms": [
    {
     "term": "instapvraag",
     "def": "Een vraag vóór je uitleg die laat horen wat de ander al weet."
    },
    {
     "term": "toepassingsvraag",
     "def": "Een vraag waarbij de ander je uitleg moet gebruiken op een nieuw geval."
    }
   ]
  },
  {
   "id": "speak.structure.tradeoff",
   "gist": "Zet twee of drie opties langs dezelfde maatstaven, noem wat elke optie kost en geef eerlijk je advies.",
   "title": "Een keuze uitleggen",
   "pre": [
    {
     "q": "Een directeur vraagt of er één gespecialiseerde ploeg of twee regionale ploegen moeten komen. Iemand zegt: “Eén ploeg kost 600.000 euro per jaar. Twee ploegen zijn in 40 minuten bij de storing.” Waarom kan de directeur hiermee nog niet kiezen?",
     "hint": "Leg de twee zinnen naast elkaar: waarover gaan ze?",
     "options": [
      "Elke optie wordt op een ander punt beoordeeld",
      "Er staat niet bij hoe zeker die kosten en die minuten zijn",
      "Er ontbreekt een derde optie om mee te vergelijken",
      "Er zit geen advies bij van iemand die het werk kent"
     ],
     "answer": "Elke optie wordt op een ander punt beoordeeld",
     "why": "Van de ene optie hoort hij de kosten, van de andere de rijtijd. Wat twee ploegen kosten en hoe snel die ene er is, weet hij niet. Hoe zeker de getallen zijn, is een goede vraag als er iets te vergelijken valt. Een advies komt pas ná die vergelijking."
    }
   ],
   "parts": [
    {
     "id": "measures",
     "title": "Zelfde maatstaven",
     "teach": [
      "Je netbeheerder moet kiezen: één gespecialiseerde ploeg voor kabelstoringen, of twee regionale ploegen. Kies eerst twee of drie punten waarop de directeur let: hoe lang klanten zonder stroom zitten, de kosten per jaar, hoe goed de monteurs het werk blijven kunnen.\n\nEen punt waarop je vergelijkt, noem je een maatstaf. Zet beide opties op elke maatstaf, in dezelfde volgorde."
     ],
     "why": [
      "Zonder gelijke punten wint elke optie haar eigen wedstrijd. Met dezelfde maatstaven ziet de directeur zelf waar de keuze om draait."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "fair",
     "title": "Eerlijk over de andere",
     "teach": [
      "Je wilt twee ploegen. Zeg dan ook waar één ploeg beter in is, zoals een voorstander het zou zeggen: “Die ploeg doet dit werk elke week en wordt er heel goed in.”\n\nEn zeg wat jouw keuze kost: dat is de prijs van een keuze. “Twee ploegen kosten twee monteurs meer.”\n\nToets: zou de voorstander van de andere optie knikken?"
     ],
     "why": [
      "Aan tafel zit vaak iemand die de andere optie steunt. Doe je die tekort, dan gaat het gesprek daarover en niet over de keuze."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "advice",
     "title": "Geef je advies",
     "model": {
      "id": "speak.structure.tradeoff.advice",
      "after": 0
     },
     "teach": [
      "Na de vergelijking komt je advies, in één zin met de reden en wat je ervoor inlevert: “Ik adviseer twee ploegen, omdat klanten dan eerder stroom hebben. Dat kost ons twee monteurs extra.”\n\nWeet de directeur al dat er gekozen moet worden, dan mag het advies voorop. Weet je iets nog niet, zeg dan wat je advies zou veranderen.\n\nDat je met opties én een advies komt, ken je uit “Besluiten voor elkaar krijgen” in Projecten."
     ],
     "why": [
      "Een lijst zonder advies legt het werk weer bij de directeur. Een advies zonder prijs voelt als verkopen."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Eén ploeg: 4 monteurs, gemiddeld 70 minuten rijden, doet dit werk elke week. Twee ploegen: samen 6 monteurs, 40 minuten rijden, elk doet het werk half zo vaak. De twee extra monteurs kosten ongeveer 150.000 euro per jaar. De directeur vroeg vorige week naar lange storingen.",
      "ask": "Wat zeg je? Begin met je advies.",
      "reveal": "“Ik adviseer twee regioploegen: we zijn dan gemiddeld een half uur eerder bij de kabel. Eén ploeg doet dit werk vaker en blijft er beter in, en kost 150.000 euro per jaar minder. Die prijs betalen we voor de kortere rit. Is een half uur u dat waard?”"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "round",
     "title": "Een ronde over een keuze",
     "teach": [
      "Nu een ronde Spreekstructuren. Je plantmanager legt je een keuze voor over de productie.\n\nBedenk vóór de klok loopt: waar let hij op, wat levert elke kant op, wat kost elke kant, en wat raad je aan? Dan pas praten."
     ],
     "why": [
      "Aan een keuze die je niet eerst hebt gewogen, begin je met het argument dat je het eerst te binnen schiet. Dat is zelden het zwaarste."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f51",
      "frameKnown": true
     },
     "ask": [
      "r5"
     ]
    },
    {
     "id": "take",
     "title": "Anderhalve minuut, een andere keuze",
     "teach": [
      "Kies een keuze die nu speelt op je werk. Heb je die niet? Neem dan de ploegen van hierboven en adviseer nu juist die ene ploeg.\n\nNeem negentig seconden op. Zeg welke maatstaven tellen, wat beide opties kosten, wat je adviseert en welk besluit je nodig hebt."
     ],
     "why": [
      "Een optie verdedigen die niet de jouwe is, laat je voelen of je eerlijk vergelijkt. Hoor je jezelf alleen voordelen noemen, dan is dat je huiswerk."
     ],
     "voice": {
      "kind": "free",
      "seconds": 90,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "coreFirst",
       "decisionSaid",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r6",
      "c0"
     ]
    }
   ],
   "said": "Wat een beslisser kan vragen: “En wat lever ik in als ik dit kies?”",
   "recall": [
    {
     "q": "Je vergelijkt twee onderhoudssystemen. De directeur let op kosten per jaar en op trainingstijd. Welke zin vergelijkt ze eerlijk?",
     "hint": "Krijgen beide systemen dezelfde twee vragen?",
     "options": [
      "“A kost 20.000 per jaar en twee dagen training, B 35.000 en is prettiger.”",
      "“A vraagt twee dagen training en B een halve dag, en B is ook betrouwbaar.”",
      "“A kost 20.000 per jaar en B 35.000, en B vraagt een halve dag training.”",
      "“A kost 20.000 per jaar en twee dagen training, B 35.000 en een halve dag.”"
     ],
     "answer": "“A kost 20.000 per jaar en twee dagen training, B 35.000 en een halve dag.”",
     "why": "Beide systemen krijgen dezelfde twee punten. In de andere zinnen klinkt het compleet, maar er ontbreekt er steeds een: de training van B, de kosten van allebei, of de training van A. Dat B prettiger of betrouwbaar is, zegt niets over A."
    },
    {
     "q": "De directeur zei: “Ik wil geen klant meer die vier uur zonder stroom zit.” Jij vergelijkt voor hem één ploeg storingsmonteurs met twee. Welk cijfer per optie zet je het beste voorop?",
     "kind": "best",
     "hint": "Welk getal beantwoordt precies zijn zorg?",
     "options": [
      "“Hoe vaak een storing langer dan vier uur duurt, per optie.”",
      "“De gemiddelde rijtijd van de ploeg naar een storing, per optie.”",
      "“De kosten per jaar aan monteurs en bussen, per optie.”",
      "“Hoeveel storingen een ploeg op een dag aankan, per optie.”"
     ],
     "answer": "“Hoe vaak een storing langer dan vier uur duurt, per optie.”",
     "close": "“De gemiddelde rijtijd van de ploeg naar een storing, per optie.”",
     "why": "Zijn zorg is de lange storing. De gemiddelde rijtijd is een goede tweede, en past als hij over de gewone storing was begonnen. Maar een gemiddelde verstopt juist de uitschieters waar hij van wakker ligt. Kosten horen er ook in, alleen begon hij daar niet over."
    },
    {
     "q": "Jij wilt twee ploegen monteurs, je collega wil er één. Voor je jouw advies geeft, vat je zijn voorstel samen. Welke zin zou hij herkennen als zijn eigen verhaal?",
     "hint": "Wat zegt de voorstander zelf als argument?",
     "options": [
      "“Die ploeg is goedkoper, al wachten klanten dan wel langer op stroom.”",
      "“Die ploeg doet dit werk elke week en ziet dus sneller wat er mis is.”",
      "“Die ploeg kennen we al jaren, en de monteurs zijn eraan gewend.”",
      "“Die ploeg is een prima keuze, zolang we de lange ritten accepteren.”"
     ],
     "answer": "“Die ploeg doet dit werk elke week en ziet dus sneller wat er mis is.”",
     "why": "Zo zou hij zijn eigen voorstel uitleggen. “Goedkoper” en “prima keuze” klinken eerlijk, maar in dezelfde zin zit jouw bezwaar er al aan vast. En gewenning is niet waarom hij die ploeg wil."
    },
    {
     "q": "Een netbeheerder kiest tussen één ploeg monteurs voor het hele land en twee ploegen met elk een eigen regio. Jij adviseert twee ploegen en wilt eerlijk zeggen wat daar het nadeel van is. Welke zinnen doen dat? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Welke zinnen gaan over wat je moet inleveren?",
     "options": [
      "“Dit kost ons twee monteurs extra.”",
      "“Elke monteur krijgt minder ervaring met zeldzame storingen.”",
      "“Klanten in het noorden wachten korter.”",
      "“We moeten twee roosters naast elkaar gaan maken.”",
      "“Met één ploeg zijn we een half uur langer onderweg.”"
     ],
     "answers": [
      "“Dit kost ons twee monteurs extra.”",
      "“Elke monteur krijgt minder ervaring met zeldzame storingen.”",
      "“We moeten twee roosters naast elkaar gaan maken.”"
     ],
     "why": "Meer monteurs, minder ervaring en dubbel roosterwerk: dat lever je in voor twee ploegen. Het half uur langer rijden is ook een nadeel, maar van de andere keuze. Noem je alleen dat, dan lijkt het alsof jouw advies niets kost."
    },
    {
     "q": "De directeur kiest zo tussen één en twee ploegen monteurs. Twee ploegen kosten meer, en dat weet hij nog niet. Hij heeft twee minuten en wil jouw advies. Wat is de beste eerste zin?",
     "kind": "best",
     "hint": "Wat wil hij horen voordat hij op de klok kijkt?",
     "options": [
      "“Ik adviseer twee ploegen: meer kosten, maar eerder bij de klant.”",
      "“Ik adviseer twee ploegen: dan hebben klanten eerder weer stroom.”",
      "“Eén ploeg is goedkoper, twee ploegen zijn eerder bij de klant.”",
      "“Er zijn twee opties, en beide hebben voor- en nadelen.”"
     ],
     "answer": "“Ik adviseer twee ploegen: meer kosten, maar eerder bij de klant.”",
     "close": "“Ik adviseer twee ploegen: dan hebben klanten eerder weer stroom.”",
     "why": "Hij krijgt je advies met de prijs erbij. Zonder die prijs is het ook een goed begin, als hij de kosten al kent. Nu hoort hij ze later alsnog, en dan voelt het als verkopen. De andere twee laten hem raden wat jij wilt."
    },
    {
     "q": "De directeur vraagt jouw advies over twee opties. Een voorstander van de andere optie zit erbij. Je oefent en luistert terug: je noemt drie voordelen van jouw optie en twee nadelen van de andere. Wat verander je?",
     "hint": "Hoe zou de voorstander van de andere optie dit horen?",
     "options": [
      "Je noemt van beide opties wat ze opleveren en wat ze kosten",
      "Je noemt van beide opties drie voordelen, dan is het gelijk",
      "Je laat je eigen voorkeur weg, dan kan de directeur kiezen",
      "Je begint met je advies, dan is meteen duidelijk wat je wilt"
     ],
     "answer": "Je noemt van beide opties wat ze opleveren en wat ze kosten",
     "why": "Nu hoort de directeur van beide hetzelfde en kan hij vergelijken. Met drie voordelen van elk weet hij nog niet wat jouw optie kost. Je voorkeur weglaten kan als hij alleen een overzicht wil, maar hij vroeg advies. Beginnen met je advies mag, maar maakt het nog niet eerlijk."
    },
    {
     "q": "De directeur moet vandaag kiezen: één ploeg monteurs of twee. Jij adviseert er twee en oefent wat je gaat zeggen. In je opname eindig je zo: “Dus ja, dat zijn zo’n beetje de twee kanten.” Hoe eindig je de tweede keer?",
     "hint": "Wat moet de beslisser na je laatste zin doen?",
     "options": [
      "“Dus: twee ploegen zijn duurder, maar klanten hebben eerder stroom.”",
      "“Zal ik de twee opties vanmiddag nog een keer op een rij mailen?”",
      "“Mag ik twee ploegen gaan inroosteren vanaf 1 maart?”",
      "“Wat denkt u, kunt u met deze twee opties uit de voeten?”"
     ],
     "answer": "“Mag ik twee ploegen gaan inroosteren vanaf 1 maart?”",
     "why": "Daar kan hij ja of nee op zeggen. De samenvatting met de prijs erbij is een goede voorlaatste zin, maar dan weet hij nog niet welk besluit je nodig hebt. En op “uit de voeten” kan hij ja zeggen zonder iets te kiezen."
    }
   ],
   "practice": [
    {
     "q": "Je geeft drie adviezen. Bij elk advies zeg je zelf wat het nadeel is, zodat niemand ernaar hoeft te vragen. Welk nadeel hoort bij welk advies?",
     "kind": "match",
     "hint": "Wat moet je inleveren om de keuze te krijgen?",
     "pairs": [
      [
       "Elke week de klant bellen",
       "Tijd van de planner"
      ],
      [
       "Een reservemachine kopen",
       "Geld dat stilstaat tot de storing"
      ],
      [
       "Onderhoud uitbesteden",
       "Kennis die het bedrijf verlaat"
      ]
     ],
     "why": "Elke week bellen moet iemand doen, en dat kost uren. Een reservemachine is betaald, maar doet niets tot er een andere uitvalt. Doet een ander bedrijf het onderhoud, dan leren je eigen mensen de machines niet meer kennen."
    }
   ],
   "situation": {
    "scene": "Een koffiebrander: de oude brander opknappen voor 40.000 euro, met een week stilstand en nog zo’n drie jaar levensduur, of een nieuwe voor 200.000 euro, met drie weken stilstand en vijftien jaar. De directeur wil in december kunnen leveren. Nu is het november.",
    "ask": "Leg de keuze uit en geef je advies.",
    "model": "“Ik adviseer nu opknappen en in het voorjaar over een nieuwe beslissen. Opknappen kost 40.000 euro en een week stil, en geeft zo’n drie jaar. Nieuw kost 200.000 euro en drie weken stil, maar gaat vijftien jaar mee. Met drie weken stil halen we december niet. Mag ik de week van opknappen inplannen?”",
    "rubric": [
     "Beide opties staan op geld, stilstand en levensduur",
     "Je zegt wat je advies kost",
     "Je vraagt om een besluit"
    ]
   },
   "sayIt": "Welke keuze ligt er bij jou? Zeg in drie zinnen: waar de beslisser op let, wat elke kant kost, en wat je aanraadt.",
   "terms": [
    {
     "term": "maatstaf",
     "def": "Een punt waarop je elke optie op dezelfde manier beoordeelt."
    },
    {
     "term": "prijs van een keuze",
     "def": "Wat je inlevert door deze keuze te maken in plaats van de andere."
    }
   ]
  },
  {
   "id": "speak.structure.turn",
   "gist": "Een verhaal heeft een moment waarop iets verandert en een reden om het te vertellen; kies die reden voor je begint.",
   "title": "Begin, draai, punt",
   "pre": [
    {
     "q": "Een collega vraagt hoe je eerste dag bij de nieuwe klant was. Je vertelt over de reistijd, je pasje, de rondleiding en de lunch. Na een minuut kijkt hij op zijn telefoon. Wat miste hij?",
     "hint": "Wat zou hij vanavond aan iemand kunnen doorvertellen?",
     "options": [
      "De sfeer: hoe de mensen daar met elkaar omgaan",
      "Een inleiding: waarom je juist bij deze klant begon",
      "Een moment waarop iets anders liep dan je had verwacht",
      "Een keuze: de rondleiding, en dan wat uitgebreider"
     ],
     "answer": "Een moment waarop iets anders liep dan je had verwacht",
     "why": "Hij hoorde een rij dingen die na elkaar kwamen. Er veranderde niets, dus hij kon niet raden waar het heen ging. Met de rondleiding wordt het al korter, maar dan krijgt hij nog steeds een rij, nu van afdelingen."
    }
   ],
   "parts": [
    {
     "id": "turn",
     "title": "Er moet iets veranderen",
     "teach": [
      "“En hoe was je eerste dag daar?” Je kunt alles op volgorde vertellen. Dat is een agenda.\n\nEen verhaal heeft een draai: een moment waarop iets anders loopt dan je dacht. “Ik dacht dat de rij voor de inpakmachine door de machine kwam. Toen zag ik de operator tien minuten zoeken naar de sleutel van de foliekast.”\n\nBij die tweede zin kijkt iemand op. Zoek dus eerst dat moment."
     ],
     "why": [
      "In onderzoeken begrepen en onthielden mensen een verhaal gemiddeld beter dan een uitleggende tekst (Mar en collega’s, 2021). Het ging om lezen en luisteren in een proef. Of dat na weken nog zo is, is nauwelijks onderzocht."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "point",
     "title": "Weet waarom je het vertelt",
     "teach": [
      "Een draai alleen is nog een anekdote. Er moet ook een punt bij: wat de ander ervan moet onthouden of ermee kan.\n\nTest het vóór je begint. Maak in je hoofd deze zin af: “Ik vertel dit omdat…”\n\nBij de sleutel: “…omdat we de wachttijd bij de verkeerde oorzaak zochten.” Komt er niets, of alleen “omdat het grappig was”? Dat mag aan de borreltafel. In een overleg wacht je er dan mee."
     ],
     "why": [
      "Weet je het punt niet, dan weet je ook niet wat eruit kan. Je vertelt dan maar alles en hoopt dat er onderweg een reden opduikt. Met het punt in je hoofd kies je onder het praten."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "start",
     "title": "Begin vlak voor de draai",
     "model": {
      "id": "speak.structure.turn.start",
      "after": 0
     },
     "teach": [
      "Begin niet bij hoe het project startte. Begin op een plek en een moment, vlak voor er iets gebeurt: “Dinsdag stond ik in het magazijn toen er een doos terugkwam.”\n\nDan de draai, en daarna je punt in één zin."
     ],
     "why": [
      "Met een plek en een moment ziet de ander iets voor zich. Bij een aanloop van vier zinnen weet hij nog niet of dit het verhaal al is."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Hanneke vertelt in het magazijnoverleg:\n\n“Dinsdag kwam er een doos retour. Bovenop lag een briefje van de klant: ‘Mooie lamp. Jammer dat de stekker ontbreekt.’ (begin)\nIk wilde al een nieuwe sturen. Toen vond ik de stekker, onder twee lagen karton. (draai)\nWij pakken in zodat niets breekt. De klant moet het ook kunnen vinden.” (punt)"
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "say",
     "title": "Houd je punt vast",
     "teach": [
      "Nu een ronde Verhalenketting. Je krijgt een beginzin, en om de paar seconden komt er iets geks bij. Hier mag je alles verzinnen.\n\nKijk eerst naar de beginzin en kies waar je wilt uitkomen. Komt er iets tussen, gebruik het als draai of als detail, en loop door naar je punt."
     ],
     "why": [
      "Op je werk komt er ook iets tussen: een vraag, een telefoon, iemand die binnenloopt. Weet je je punt, dan kun je een omweg maken en toch aankomen."
     ],
     "drill": {
      "id": "story",
      "promptId": "story:st02"
     },
     "ask": [
      "r3",
      "r4"
     ]
    }
   ],
   "said": "Wat een collega je kan zeggen na een lang verhaal: “Ja… en toen?”",
   "recall": [
    {
     "q": "Een verhaal heeft een draai als iets anders loopt dan de verteller dacht. Vier collega’s vertellen over hun ochtend. Wie vertelt zo’n verhaal? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Waar had de spreker zelf iets anders verwacht?",
     "options": [
      "“Ik stond een uur in de file, echt een ramp, en zoals ik al vreesde kwam ik te laat.”",
      "“Ik kwam klagen over te laat materiaal. Het lag er al sinds zes uur.”",
      "“We hadden een heel goede ochtend: drie metingen en nog tijd voor koffie.”",
      "“Ik ging melden dat de printer stuk was, en de receptionist zat hem al te repareren.”"
     ],
     "answers": [
      "“Ik kwam klagen over te laat materiaal. Het lag er al sinds zes uur.”",
      "“Ik ging melden dat de printer stuk was, en de receptionist zat hem al te repareren.”"
     ],
     "why": "Bij deze twee liep iets anders dan de spreker dacht. “Echt een ramp” klinkt spannend, maar de man in de file zag het al aankomen. En een goede ochtend is leuk voor de spreker, alleen verrast er niets."
    },
    {
     "q": "Dennis wachtte een uur bij de poort van een klant, omdat zijn naam niet op de bezoekerslijst stond. Hij vertelt het aan de planner van zijn eigen team. Welke zin is zijn punt?",
     "hint": "Wat kan de planner na het verhaal anders doen?",
     "options": [
      "“Meld bezoek een dag eerder aan, dan staat er niemand een uur te wachten.”",
      "“Ik moest daar om negen uur zijn, en ik kwam om tien uur pas binnen.”",
      "“De portier belde drie keer naar binnen, en er nam daar niemand op.”",
      "“Een uur in de auto voor een poort: ik vond het zo zonde van de tijd.”"
     ],
     "answer": "“Meld bezoek een dag eerder aan, dan staat er niemand een uur te wachten.”",
     "why": "Hier kan de planner iets mee. Dat Dennis een uur te laat was, is het gevolg voor hemzelf, en de portier is een detail. Ze horen allebei in het verhaal, maar de planner weet daarna nog niet waarom hij het hoort."
    },
    {
     "q": "Je wilt in een overleg vertellen hoe een klant belde over een pakket dat bij de buren lag. Je wilt dat iedereen meteen luistert en tot het eind benieuwd blijft. Wat is de beste eerste zin?",
     "kind": "best",
     "hint": "Met welke zin staat de ander meteen ergens?",
     "options": [
      "“Sinds vorig jaar werken we met een andere vervoerder, weet je nog?”",
      "“Ik heb iets grappigs meegemaakt, dat moet je echt even horen.”",
      "“Een klant miste zijn pakket, en dat bleek bij de buren te liggen.”",
      "“Vrijdag om vijf uur nam ik de telefoon op: een klant zocht zijn pakket.”"
     ],
     "answer": "“Vrijdag om vijf uur nam ik de telefoon op: een klant zocht zijn pakket.”",
     "close": "“Ik heb iets grappigs meegemaakt, dat moet je echt even horen.”",
     "why": "Tijd, plek en iemand die iets zoekt: je staat er meteen in. “Iets grappigs” werkt aan de keukentafel, maar belooft een lach in plaats van een punt. En met de buren in je eerste zin is de draai al weg."
    },
    {
     "q": "Je vertelt een collega kort iets wat je meemaakte bij een klant. Zet de drie zinnen in een goede volgorde.",
     "kind": "order",
     "hint": "Welke zin kun je pas zeggen als de andere twee gebeurd zijn?",
     "items": [
      "“Maandag stond ik bij de receptie te wachten op de teamleider.”",
      "“Toen bleek dat de bezoeker naast mij er al sinds acht uur zat, voor dezelfde man.”",
      "“Sindsdien stuur ik de ochtend zelf nog een berichtje dat ik kom.”"
     ],
     "why": "De collega moet eerst weten waar je was. Dan pas valt op dat het anders liep: een ander wachtte al veel langer. Dat je sindsdien een berichtje stuurt, begrijpt hij pas als hij dat heeft gehoord."
    },
    {
     "q": "Je vertelt op het werk over een gemiste levering, met als punt dat je de leverancier de dag ervoor belt. Halverwege vraagt iemand: “Was dat die met de blauwe vrachtwagen?” Wat doe je?",
     "hint": "Hij krijgt antwoord. Waar wil jij daarna uitkomen?",
     "options": [
      "“Ja, die. Ze hadden er toen twee, en die andere was groen.”",
      "“Ja, die. En daarom bel ik hem nu de dag ervoor.”",
      "“Ja, die. Maar goed, waar was ik? Het was dus op een dinsdag.”",
      "“Dat maakt niet zo veel uit, het gaat me om iets anders.”"
     ],
     "answer": "“Ja, die. En daarom bel ik hem nu de dag ervoor.”",
     "why": "Kort antwoord en door naar je punt. De groene vrachtwagen is een detail dat niemand nodig heeft, en met “het was dus op een dinsdag” begin je opnieuw. Dat het om iets anders gaat klopt, maar zeg dan meteen wat."
    }
   ],
   "practice": [
    {
     "q": "Je oom vertelt op een verjaardag over zijn caravanreis en is al bij de zevende “en toen”. Welke vraag helpt hem, vriendelijk, op weg?",
     "hint": "Hij weet zelf misschien ook niet meer waar hij heen ging.",
     "options": [
      "“Wacht, hoe oud was die caravan nou eigenlijk ongeveer?”",
      "“Wacht, via welke weg zijn jullie toen dan gereden?”",
      "“Wacht, wie wil er intussen nog een stukje taart?”",
      "“Wacht, wat was het moment dat je dacht: dit gaat mis?”"
     ],
     "answer": "“Wacht, wat was het moment dat je dacht: dit gaat mis?”",
     "why": "Daarmee spring je naar de draai, en het punt volgt vaak vanzelf. Vragen naar leeftijd of route leveren nog meer “en toen” op."
    }
   ],
   "situation": {
    "scene": "Bij de koffie vraagt een collega: “En, die eerste week bij die klant?” Dinsdag had je een afspraak met de manager. Die viel uit. Een operator nam je mee en liet een stuk karton zien waarop ze zelf de storingen bijhoudt. In het systeem staan die niet.",
    "ask": "Vertel het in een paar zinnen: begin, draai, punt.",
    "model": "“Dinsdag stond ik klaar voor de manager, en die kwam niet. Een operator nam me mee en liet een stuk karton zien: daarop houdt ze zelf de storingen bij, en die staan niet in het systeem. Dus voor ik daar cijfers uit haal, vraag ik eerst aan de lijn wat eraan ontbreekt.”",
    "rubric": [
     "Je begint op een moment, niet bij de aanleiding van het project",
     "Er is een moment waarop iets anders liep",
     "Je eindigt met één zin die zegt waarom je dit vertelt"
    ]
   },
   "sayIt": "Wat liep er deze week anders dan je dacht? Vertel het in drie zinnen: waar je was, wat er gebeurde, wat je ervan meeneemt.",
   "terms": [
    {
     "term": "draai",
     "def": "Het moment in je verhaal waarop iets anders loopt dan verwacht."
    },
    {
     "term": "punt",
     "def": "Wat de ander van je verhaal moet onthouden of ermee kan."
    }
   ]
  },
  {
   "id": "speak.structure.star",
   "gist": "Vertel over je eigen werk in vier stappen, zeg “ik” waar jij het deed en noem eerlijk wat het opleverde.",
   "title": "Vertel wat jij deed",
   "pre": [
    {
     "q": "Je manager wil bepalen welk werk ze jou hierna kan geven. Ze vraagt wat jij bij de laatste klant hebt gedaan. Jij zegt: “We hebben de planning aangepakt en we hebben veel met de mensen gepraat.” Wat mist ze het meest?",
     "hint": "Welk woord gebruik je twee keer, en wat hoort ze daardoor niet?",
     "options": [
      "Hoe jullie het hebben aangepakt en waarom op die manier",
      "Welk deel van dat werk van jou was, en wat het opleverde",
      "Hoe groot het team was en hoe lang jullie daar bezig waren",
      "Of de klant tevreden was en jullie nog eens terugvraagt"
     ],
     "answer": "Welk deel van dat werk van jou was, en wat het opleverde",
     "why": "Ze hoort dat er iets is gebeurd, maar niet wat jij kunt. De aanpak uitleggen lijkt een goed antwoord, maar zolang je “we” zegt, weet ze niet of jij hem bedacht. Een tevreden klant zegt iets over het team, niet over jou."
    }
   ],
   "parts": [
    {
     "id": "steps",
     "title": "Situatie, taak, actie, resultaat",
     "model": {
      "id": "speak.structure.star.steps",
      "after": "example"
     },
     "teach": [
      "“Wat heb jij daar gedaan?” Voor zo’n vraag is er STAR, vier stukken op een vaste volgorde.\n\nSituatie: waar en wat speelde er, in een of twee zinnen. Taak: wat jij moest doen. Actie: wat je deed, stap voor stap. Resultaat: wat er daarna anders was.\n\nDe meeste tijd gaat naar de actie. Daar hoort de ander hoe jij werkt."
     ],
     "why": [
      "Een lange situatie is makkelijk te vertellen, want die ken je goed. Alleen blijft er dan weinig tijd over voor het stuk waar de vraag over ging."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Dennis vertelt:\n\n“Bij een netbeheerder vulden monteurs na elke klus twee keer hetzelfde formulier in. (situatie)\nIk moest uitzoeken waarom. (taak)\nIk reed een dag mee en legde de twee formulieren naast elkaar. Het tweede was er voor de afdeling facturen. Ik heb daar gevraagd welke velden ze echt nodig hadden, en met twee monteurs één formulier gemaakt. (actie)\nDrie van de vier ploegen vullen het nu één keer in. De vierde volgt, hun tablets moeten nog vervangen worden.” (resultaat)"
     },
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "i",
     "title": "Ik of wij",
     "teach": [
      "“We hebben een nieuw formulier gemaakt.” Wie is we? Zeg “ik” waar jij het deed en “wij” waar het team het deed. Dus: “Ik heb de velden naast elkaar gelegd. De monteurs hebben getest wat overbleef.”\n\nDat is geen opscheppen. Je geeft de ander ook hun eigen werk terug."
     ],
     "why": [
      "DDI, een bureau dat STAR zegt te hebben bedacht, raadt interviewers aan te vragen wat de kandidaat zelf deed, en niet wat het team deed. Zeg je alleen “wij”, dan kan een luisteraar jouw deel niet vinden."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "result",
     "title": "Het resultaat, ook half",
     "teach": [
      "Eindig met wat er nu anders is. Heb je een getal dat je kunt uitleggen, noem het. Heb je dat niet, zeg wat je ziet.\n\nIs het half gelukt, zeg dat: “Twee lijnen doen het zo, de derde nog niet.” Of: “Of het zo blijft, weet ik nog niet.”"
     ],
     "why": [
      "Wie bij de klant navraagt, hoort hoe het echt zit. Een half resultaat dat klopt, overleeft die vraag. Een mooi afgerond verhaal niet."
     ],
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "say",
     "title": "Vertel het hardop",
     "teach": [
      "Nu een ronde Spreekstructuren, over een keer dat je iemand moest overtuigen. Kies iets wat echt gebeurd is, ook als het klein is. De vier stappen van deze les staan erbij.\n\nBedenk eerst je laatste zin: wat was er daarna anders? Houd het begin op twee zinnen."
     ],
     "why": [
      "Een klein verhaal dat echt is, kun je bij elke doorvraag aanvullen. Bij een opgepoetst verhaal moet je onder het praten onthouden wat je erbij deed."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f02",
      "frameKnown": true
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat je in een gesprek over je werk hoort: “Leuk project. Maar wat heb jíj nou gedaan?”",
   "recall": [
    {
     "q": "Je manager vraagt: “Vertel eens over een klus die je goed hebt gedaan.” Je antwoordt in vier zinnen. Zet ze in een volgorde die ze meteen kan volgen.",
     "kind": "order",
     "hint": "Zoek eerst de zin die de plek neerzet, en dan de zin over wat van jou werd gevraagd.",
     "items": [
      "“Bij een groothandel stonden bezoekers soms een kwartier te wachten bij de balie.”",
      "“Mij werd gevraagd uit te zoeken waar die wachttijd zat.”",
      "“Ik telde een week lang wie er kwam en zette een bel bij de tweede balie.”",
      "“Sindsdien springt er iemand bij, en de rij is korter.”"
     ],
     "why": "Eerst de situatie: ze weet waar het speelde. Dan je taak: wat er van jou werd gevraagd. Daardoor snapt ze wat je deed, het tellen en de bel. Het resultaat komt als laatste: de kortere rij laat zien dat het hielp."
    },
    {
     "q": "Je vertelt over een verhuizing van het archief in vier stukken: de situatie, jouw taak, wat je deed en het resultaat. Welke zin is je taak?",
     "hint": "Wat stond er op jouw bord voordat je ook maar iets had gedaan?",
     "options": [
      "“Ik moest zorgen dat niemand een dag zonder dossiers zat.”",
      "“Het oude archief moest voor de zomer helemaal leeg zijn.”",
      "“Ik heb met de afdelingen om de beurt een verhuisdag afgesproken.”",
      "“Er heeft daarna niemand een dag zonder dossiers gezeten.”"
     ],
     "answer": "“Ik moest zorgen dat niemand een dag zonder dossiers zat.”",
     "why": "Dit is wat van jou werd gevraagd. Dat het archief leeg moest, is de situatie: dat gold voor het hele bedrijf. Dat niemand zonder dossiers zat, lijkt er sterk op, maar dan ben je al bij het resultaat."
    },
    {
     "q": "In je beoordelingsgesprek komt een nieuw schoonmaakschema ter sprake. Jij schreef de eerste versie, de ploeg schrapte er vier regels uit. Je leidinggevende vraagt hoe het tot stand kwam. Wat zeg je het beste?",
     "kind": "best",
     "hint": "In welke zin kan ze jouw werk en dat van de ploeg uit elkaar houden?",
     "options": [
      "“We hebben met z’n allen een schema gemaakt dat nu goed werkt.”",
      "“Ik heb een nieuw schema gemaakt, en dat hangt nu aan de lijn.”",
      "“Ik schreef de eerste versie; de ploeg haalde er vier regels uit.”",
      "“De ploeg heeft het goed gemaakt; ik heb daar wat bij geholpen.”"
     ],
     "answer": "“Ik schreef de eerste versie; de ploeg haalde er vier regels uit.”",
     "close": "“We hebben met z’n allen een schema gemaakt dat nu goed werkt.”",
     "why": "Ze weet nu wat jij deed en wat de ploeg deed. “We” is een goed antwoord als iemand naar het project vraagt, maar hier gaat het gesprek over jou. Zeg je alleen “ik”, dan verzwijg je de ploeg, en dat komt een keer uit."
    },
    {
     "q": "Je hielp een team met het magazijn voor reserveonderdelen. Welke zinnen zijn een resultaat? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Stel dat iemand vraagt wat er nu anders is dan voor jij kwam.",
     "options": [
      "“We wilden dat monteurs minder tijd kwijt waren aan zoeken.”",
      "“Monteurs zien nu zelf of een onderdeel op voorraad is.”",
      "“Ik heb de rekken ingedeeld op wat monteurs vaak nodig hebben.”",
      "“Een onderdeel zoeken duurt nu vijf minuten; het was een half uur.”"
     ],
     "answers": [
      "“Monteurs zien nu zelf of een onderdeel op voorraad is.”",
      "“Een onderdeel zoeken duurt nu vijf minuten; het was een half uur.”"
     ],
     "why": "Deze twee zeggen wat er veranderd is, met of zonder getal. Minder zoeken was het doel, en of dat gelukt is, hoor je daar nog niet. De rekken indelen is jouw actie: nuttig, maar het is nog niet wat het opleverde."
    },
    {
     "q": "Je manager vraagt of je voorstel voor de orderintake werkt. Twee van de drie verkopers gebruiken het, de derde niet. Waarom hij het niet gebruikt, weet je nog niet. Wat zeg je?",
     "hint": "Ze komt die derde verkoper volgende week zelf tegen.",
     "options": [
      "“Ja, de meesten gebruiken het al. Het loopt goed.”",
      "“Bij twee van de drie wel. Met de derde zit ik maandag.”",
      "“Twee wel, een niet. Dat ligt denk ik aan de persoon.”",
      "“Nog niet, want er is een verkoper die niet wil meedoen.”"
     ],
     "answer": "“Bij twee van de drie wel. Met de derde zit ik maandag.”",
     "why": "Ze weet hoe ver het is en wat jij nog doet. “De meesten” klopt, maar volgende week ontdekt ze zelf dat er een ontbreekt. En of het aan de persoon ligt of dat hij niet wil, weet je nog niet: dat hoor je maandag."
    },
    {
     "q": "Iemand vraagt welk probleem jij voor een klant hebt opgelost. Je oefent je antwoord van een minuut. In de opname vertel je na veertig seconden nog steeds hoe de klant eraan toe was. Wat verander je?",
     "hint": "Lees nog eens wat er aan je werd gevraagd.",
     "options": [
      "Ik geef de situatie, mijn taak, mijn werk en het resultaat even veel tijd",
      "Ik vertel korter wat ik deed, want daar kan de ander naar doorvragen",
      "Ik praat iets sneller, zodat ook de rest nog binnen de minuut past",
      "Ik zeg in twee zinnen hoe het daar was en vertel vooral wat ik deed"
     ],
     "answer": "Ik zeg in twee zinnen hoe het daar was en vertel vooral wat ik deed",
     "why": "De vraag gaat over wat jij hebt opgelost, dus daar gaat de meeste tijd heen. Alles even lang klinkt netjes, maar dan krijgt de situatie net zo veel tijd als jouw werk. Laat je juist jouw werk weg, dan mist het antwoord op de vraag."
    }
   ],
   "practice": [
    {
     "q": "Je vertelt over je werk meestal in vier stukken: situatie, taak, actie en resultaat. Nu vraagt iemand: “Vertel eens over iets wat mislukte.” Kan dat met dezelfde vier stukken?",
     "hint": "Wat zou je als resultaat kunnen noemen als het niet lukte?",
     "options": [
      "Ja, maar dan stop je na de actie en laat je het resultaat weg",
      "Nee, want die vier stukken zijn voor iets wat uiteindelijk lukte",
      "Ja, met als resultaat wat er gebeurde en wat je nu anders doet",
      "Ja, als je vooral vertelt welke stukken wel goed gingen"
     ],
     "answer": "Ja, met als resultaat wat er gebeurde en wat je nu anders doet",
     "why": "Een resultaat is wat er daarna was, ook als dat tegenviel. Stop je na de actie, dan vraagt de ander meteen: en toen? Vertel je vooral wat goed ging, dan geef je antwoord op een andere vraag."
    }
   ],
   "situation": {
    "scene": "In een gesprek vraagt je manager: “Noem eens iets wat jij zelf hebt opgelost.” Bij een voedselfabriek lagen drie versies van dezelfde werkinstructie. Jij haalde ze op, koos met de teamleider de juiste en hing die aan de lijn. Na twee weken lag er nog één oude in een la.",
    "ask": "Antwoord in vier stappen, in ongeveer een halve minuut.",
    "model": "“Bij een voedselfabriek lagen er drie versies van dezelfde werkinstructie. Ik moest zorgen dat er één overbleef. Ik heb ze alle drie opgehaald, met de teamleider de juiste gekozen en die aan de lijn gehangen. Daar werkt iedereen nu mee, al vond ik na twee weken nog een oude in een la.”",
    "rubric": [
     "De situatie kost je hooguit twee zinnen",
     "Je zegt “ik” bij wat jij deed",
     "Je noemt het resultaat zoals het is, ook wat nog niet klopt"
    ]
   },
   "sayIt": "Wat heb jij deze week gedaan dat zonder jou niet was gebeurd? Zeg het in vier zinnen, een per stap.",
   "terms": [
    {
     "term": "STAR",
     "def": "Een volgorde voor iets wat je hebt meegemaakt: situatie, taak, actie, resultaat."
    },
    {
     "term": "taak",
     "def": "Wat jij in die situatie moest doen of voor elkaar moest krijgen."
    },
    {
     "term": "resultaat",
     "def": "Wat er daarna anders was, ook als dat maar half is."
    }
   ]
  },
  {
   "id": "speak.structure.detail",
   "gist": "Kies het ene detail dat je punt draagt voor deze luisteraar, schrap de rest, en geef een cijfer als hij dat nodig heeft.",
   "title": "Eén detail, één punt",
   "pre": [
    {
     "q": "In een kaaspakhuis stond ’s nachts de keermachine vier uur stil. De lamp die dat meldt, hangt bij de ingang; de nachtmedewerker werkt achterin. Je vertelt het de technische dienst. Welk detail moet erin?",
     "hint": "Wat moet hij weten om iets te kunnen veranderen?",
     "options": [
      "Dat de lamp bij de ingang hangt en de man achterin werkt",
      "Dat de kazen daardoor een halve dag te laat gekeerd werden",
      "Dat de medewerker daar ’s nachts al twintig jaar in z’n eentje werkt",
      "Dat hij het pas zag toen hij om zes uur koffie ging halen"
     ],
     "answer": "Dat de lamp bij de ingang hangt en de man achterin werkt",
     "why": "Daarin ziet de technische dienst het gat: de melding bereikt hem niet. De kazen zijn een goed detail voor wie over de kwaliteit gaat. De koffie maakt het verhaal levendig, maar daar kan een monteur niets aan veranderen."
    }
   ],
   "parts": [
    {
     "id": "choose",
     "title": "Kies het detail per luisteraar",
     "teach": [
      "In Projecten, in “Lessen die reizen”, vertel je een les als verhaal. Hier kies je wat erin blijft.\n\nEén verhaal heeft tien details. Je houdt het dragende detail: haal je het weg, dan valt je punt om.\n\nDat hangt af van wie luistert. De technische dienst hoort waar de lamp hangt. De plantmanager hoort dat niemand het vier uur lang wist."
     ],
     "why": [
      "Een luisteraar onthoudt niet alles. Geef je vijf details, dan kiest hij zelf, en misschien kiest hij de vorst in plaats van de lamp."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "cut",
     "title": "Wat kan eruit?",
     "model": {
      "id": "speak.structure.detail.cut",
      "after": 0
     },
     "teach": [
      "Doe de proef per detail: haal het weg en zeg je punt. Klopt het nog net zo goed, dan was het bijzaak.\n\nVaak sneuvelt juist wat jij het leukst vond, zoals wat jij zelf allemaal moest doen om het te ontdekken."
     ],
     "why": [
      "Wat jou de meeste moeite kostte, voelt belangrijk. De ander was er niet bij en heeft die moeite niet nodig om je punt te snappen."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Hanneke wil de plantmanager over die nacht vertellen:\n\n“Om twee uur stopte de machine. Het vroor, dus alle deuren zaten dicht. Kees werkt er al twintig jaar. De lamp ging aan bij de ingang. Ik ben er zelf om zes uur naartoe gefietst. Kees merkte het om zes uur.”",
      "ask": "Haar punt: een storing kan vier uur ongezien blijven. Wat houdt ze?",
      "reveal": "“Om twee uur stopte de keermachine. De lamp ging aan bij de ingang, Kees werkte achterin, en hij zag het om zes uur. Zo kan een storing bij ons vier uur ongezien blijven.”\n\nDe vorst, de twintig jaar en de fiets gaan eruit."
     },
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "figure",
     "title": "Wanneer een cijfer beter is",
     "teach": [
      "Een verhaal laat zien hoe het een keer ging. Vraagt iemand hoe vaak, hoeveel of wat het kost, geef dan het cijfer. “Vier keer sinds september” vertelt geen verhaal.\n\nHeb je allebei, dan kan dat samen: eerst het cijfer, dan die ene nacht, of andersom. Heb je het cijfer niet, zeg dat je het nog gaat tellen."
     ],
     "why": [
      "In onderzoek naar gezondheidscampagnes veranderden cijfers meer wat mensen geloofden en vonden, en verhalen meer wat ze van plan waren te doen (Zebregs en collega’s, 2015). Dat ging niet over werk."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "first",
     "title": "Zestig seconden, eerste keer",
     "teach": [
      "Kies iets wat je op je werk zag, en één luisteraar met zijn naam. Schrijf niets uit.\n\nVertel het in een minuut: waar je was, wat er veranderde, je punt. Kies vooraf het ene detail dat moet blijven. Luister terug en tel wat eromheen hing."
     ],
     "why": [
      "Terugluisteren laat zien wat je onder het praten niet merkte: een tweede voorbeeld, een uitleg die niemand vroeg, een punt dat twee keer van vorm veranderde."
     ],
     "voice": {
      "kind": "free",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "endPoint",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "again",
     "title": "Nog een keer, met minder",
     "teach": [
      "Vertel hetzelfde verhaal opnieuw, aan dezelfde persoon. Haal er één ding uit dat je de eerste keer noemde.\n\nJe mag korter uitkomen dan een minuut. Luister daarna: hoor je je punt aan het eind duidelijker?"
     ],
     "why": [
      "De tweede keer ken je de draai al. Dan durf je de aanloop los te laten, omdat je weet dat je er toch komt."
     ],
     "voice": {
      "kind": "free",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "endPoint",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "Wat je kunt horen na een verhaal vol details: “En wat wil je daar nou mee zeggen?”",
   "recall": [
    {
     "q": "Een monteur stond voor een leeg huis: de klant was in april verhuisd. Je vertelt het aan drie mensen, met voor ieder één detail. Welk detail past bij wie?",
     "kind": "match",
     "hint": "Wat kan ieder na het verhaal zelf doen?",
     "pairs": [
      [
       "De planner van de monteurs",
       "Hij reed anderhalf uur voor niets"
      ],
      [
       "De beheerder van het klantsysteem",
       "In het systeem stond nog het oude adres"
      ],
      [
       "Het hoofd van de klantenservice",
       "De klant had er een vrije dag voor genomen"
      ]
     ],
     "why": "De planner is de rit kwijt, de beheerder kan het adres laten bijwerken, en de klantenservice heeft iets goed te maken met de klant."
    },
    {
     "q": "In een kaaspakhuis liep het werk vanochtend uit. De plantmanager vraagt jou hoe dat kwam. Hij heeft één minuut. Welke eerste zin geeft hem het beste antwoord?",
     "kind": "best",
     "hint": "Welk detail raakt zijn vraag, en welk detail raakt de oplossing?",
     "options": [
      "“Vannacht stond de keermachine vier uur stil zonder dat iemand het wist.”",
      "“De storingslamp van de keermachine hangt bij de ingang van het pakhuis.”",
      "“Vannacht om twee uur ging er in een leeg pakhuis een lampje aan.”",
      "“De nachtmedewerker liep om zes uur naar voren en zag een lamp branden.”"
     ],
     "answer": "“Vannacht stond de keermachine vier uur stil zonder dat iemand het wist.”",
     "close": "“De storingslamp van de keermachine hangt bij de ingang van het pakhuis.”",
     "why": "Hij vraagt waarom de ochtend uitliep: vier uur stilstand is het antwoord. De lamp komt erachter; die zin past voorop als hij vraagt hoe je het voorkomt. Beginnen met een lampje in de nacht is mooi verteld, maar hij heeft één minuut."
    },
    {
     "q": "Je punt: de klant kan de handleiding niet vinden, omdat die onder in de doos ligt. Welke details kunnen eruit? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Haal er steeds één weg en zeg het punt opnieuw.",
     "options": [
      "Het briefje van de klant: “Waar is de handleiding?”",
      "Dat je die retour vlak voor de lunch openmaakte",
      "Dat de handleiding onder het vulkarton bleek te liggen",
      "Dat de doos met een andere vervoerder terugkwam",
      "Dat de handleiding in mei nog helemaal is vernieuwd"
     ],
     "answers": [
      "Dat je die retour vlak voor de lunch openmaakte",
      "Dat de doos met een andere vervoerder terugkwam",
      "Dat de handleiding in mei nog helemaal is vernieuwd"
     ],
     "why": "Het briefje en de plek van de handleiding dragen het punt. Dat hij in mei is vernieuwd, gaat ook over de handleiding, maar niet over waar hij ligt. Haal je dat weg, samen met de lunch en de vervoerder, dan valt er niets om. Die lunch was vast goed, alleen doet hij niets voor je punt."
    },
    {
     "q": "Je vertelt de plantmanager over een nacht waarin een machine vier uur stilstond. Hij vraagt: “Gebeurt dat vaker?” In het logboek vond je sinds september vier zulke storingen, waarvan drie in de nacht. Wat zeg je?",
     "hint": "Wat moet hij kunnen vergelijken met zijn andere problemen?",
     "options": [
      "“Ja. In november stond hij ook al zo lang stil, en toen…”",
      "“Ja, vaker dan je denkt. Daar moeten we echt iets aan doen.”",
      "“Vier keer sinds september, waarvan drie keer in de nacht.”",
      "“Het gebeurt vooral in de nacht. Overdag was het één keer.”"
     ],
     "answer": "“Vier keer sinds september, waarvan drie keer in de nacht.”",
     "why": "Hij vraagt hoe vaak. Met een aantal en een periode kan hij dit naast zijn andere problemen leggen. “Overdag was het één keer” klopt, maar het totaal moet hij dan raden. Een tweede verhaal is boeiend, maar zijn het er twee of twintig? En “vaker dan je denkt” is jouw oordeel; hij wil het zijne vormen."
    },
    {
     "q": "Je wilt dat er een bord bij de ingang komt. Daarom vertel je over een bezoeker die in de regen liep te zoeken. In je eerste opname noem je ook zijn dure auto en jouw drukke ochtend. Wat doe je in de tweede?",
     "hint": "Wat kun je weghalen zonder dat iemand iets mist?",
     "options": [
      "Het bord houden, en ook de auto, want die ziet hij voor zich",
      "Het bord houden en de rest tot een halve zin of niets terugbrengen",
      "Beginnen met het bord en daarna de rest vertellen zoals het was",
      "Je drukke ochtend houden, want zo hoort hij dat jij erbij was"
     ],
     "answer": "Het bord houden en de rest tot een halve zin of niets terugbrengen",
     "why": "Het bord is het dragende detail: daar gaat het je om, dus dat krijgt de ruimte. De auto ziet hij inderdaad voor zich, en daarom blijft die hangen in plaats van het bord. Begin je met het bord en volgt de rest alsnog, dan eindigt je verhaal bij jouw ochtend."
    },
    {
     "q": "Je luistert je twee opnames na elkaar terug. De tweede is twintig seconden korter. Hoe weet je of hij ook beter is?",
     "hint": "Waarvoor vertelde je het verhaal?",
     "options": [
      "Kijk of het detail dat je wilde schrappen er echt uit is",
      "Vraag iemand welke van de twee hij prettiger vond klinken",
      "Kijk of je er nu zonder haperen doorheen bent gekomen",
      "Speel hem voor iemand en vraag wat hij ervan onthoudt"
     ],
     "answer": "Speel hem voor iemand en vraag wat hij ervan onthoudt",
     "why": "Noemt hij jouw punt, dan werkt het. Vraag je wat hij prettiger vond, dan hoor je zijn smaak. En is het detail eruit, dan heb je geschrapt, maar weet je nog niet of je punt is blijven staan."
    }
   ],
   "practice": [
    {
     "q": "Je vriend vertelt over zijn vakantie en begint bij de wekker op dag één. Zijn punt is dat hij het lekkerst at bij een tankstation. Je helpt hem het verhaal korter te maken. Welke drie dingen houdt hij erin?",
     "hint": "Er zijn nog negen vakantiedagen onderweg. Red jezelf.",
     "options": [
      "De files, de honger en de prijs van de benzine daar",
      "De wekker, het tankstation en de camping aan zee",
      "De honger, het tankstation en de eerste hap daar",
      "Het tankstation, de rij voor de kassa en de terugweg"
     ],
     "answer": "De honger, het tankstation en de eerste hap daar",
     "why": "Die drie dragen het punt: je hebt honger, je verwacht niets van een tankstation, en dan die hap. Met de rij, de benzine of de camping erbij staat het tankstation er wel in, maar proef je niets."
    }
   ],
   "situation": {
    "scene": "Je wilt de IT-manager van een netbeheerder overtuigen om naar de werkbon te kijken. Een monteur, dertig jaar in dienst, vulde hem vorige week in een kelder in. Zonder bereik was alles weg, en in de bus tikte hij het opnieuw, twintig minuten. Zijn koffie was koud.",
    "ask": "Vertel het in drie zinnen, met één detail dat je punt draagt.",
    "model": "“Vorige week vulde een monteur zijn werkbon in een kelder in. Er was geen bereik, alles was weg, en in de bus tikte hij twintig minuten lang hetzelfde nog eens. Dus zonder bereik moet de bon bewaard blijven, en daar wil ik met je naar kijken.”",
    "rubric": [
     "Je houdt het detail waar de IT-manager iets mee kan",
     "Koffie en dienstjaren zijn eruit",
     "Je laatste zin zegt wat je van hem wilt"
    ]
   },
   "sayIt": "Neem een verhaal dat je vaker vertelt. Welk detail kan eruit? Vertel het eens zonder.",
   "terms": [
    {
     "term": "het dragende detail",
     "def": "Het detail waar je punt op rust: zonder dat detail valt het om."
    },
    {
     "term": "bijzaak",
     "def": "Iets in je verhaal dat je kunt weghalen zonder dat je punt verandert."
    }
   ]
  },
  {
   "id": "speak.structure.move",
   "gist": "Wil je dat een groep iets gaat doen, vertel dan een verhaal dat je mag vertellen, zonder opsmuk, en vraag één ding.",
   "title": "Een verhaal dat iets in beweging zet",
   "pre": [
    {
     "q": "Je teamgenoot Dennis stond zaterdag in zijn eentje een jeugdwedstrijd te fluiten. Hij mopperde er tegen jou over. Je wilt donderdag het team vragen om afzeggingen eerder te melden. Wat doe je eerst?",
     "hint": "Van wie is dit verhaal?",
     "options": [
      "Het donderdag zonder zijn naam vertellen, dan kan niemand klagen",
      "Dennis laten weten dat je het donderdag aan het team gaat vertellen",
      "Uitzoeken wie er zaterdag niet kwam, zodat je verhaal straks klopt",
      "Dennis vragen of je het mag vertellen, en met of zonder naam"
     ],
     "answer": "Dennis vragen of je het mag vertellen, en met of zonder naam",
     "why": "Hij vertelde het jou, niet het team. Het hem laten weten is netter dan niets zeggen, maar dan kan hij geen nee zeggen. Zonder naam lijkt veilig, maar in een team weet men snel wie zaterdag moest fluiten."
    }
   ],
   "parts": [
    {
     "id": "whose",
     "title": "Van wie is het verhaal?",
     "teach": [
      "Een verhaal over jezelf mag jij vertellen. Zit er iemand anders in, dan is het ook van hem.\n\nVraag je af: wie herkent zichzelf? Kan hij er last van hebben? Vertelde hij het jou in vertrouwen? In dat laatste geval geef je het niet door zonder te vragen.\n\nVaak kun je ook je eigen kant nemen: wat jij zag of zelf een keer deed."
     ],
     "why": [
      "In een team of op een afdeling is “iemand” zelden anoniem. Hoort hij zijn eigen dag terug zonder dat hij het wist, dan vertelt hij je de volgende keer minder."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "group",
     "title": "Wat moeten ze hierna doen?",
     "teach": [
      "Een verhaal voor een groep eindigt met een uitnodiging: één ding dat ze kunnen doen, wanneer, en waar.\n\n“Kun je niet fluiten? Zet het uiterlijk donderdagavond in de app, dan zoek ik een ander.”\n\n“We moeten er met z’n allen beter op letten” klinkt goed, en niemand weet wat hij zaterdag anders moet doen."
     ],
     "why": [
      "Na het verhaal is er even aandacht. Geef je dan iets kleins en duidelijks, dan kan iemand meteen ja zeggen. Een les over verantwoordelijkheid roept eerder verdediging op."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "ask",
     "title": "Vraag toestemming",
     "model": {
      "id": "speak.structure.move.ask",
      "after": 0
     },
     "teach": [
      "Vraag het vooraf en onder vier ogen: “Donderdag wil ik vertellen over zaterdag. Mag dat, met je naam? Nee is ook goed.”\n\nZeg er ook bij wat je gaat zeggen. Toestemming voor “iets over zaterdag” is geen toestemming voor zijn gemopper over een ander.\n\nBij nee vertel je het niet, ook niet half."
     ],
     "why": [
      "Zonder “nee is ook goed” zegt iemand al snel ja omdat jij aanvoerder bent of de consultant. Dan heb je een ja die hij niet meende."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Dennis zei zaterdag: “Twee helften alleen, en de coach van de tegenpartij had overal commentaar op.”\n\nJe wilt donderdag je team om hulp vragen. In je hoofd wordt het al: “Dennis werd uitgescholden en de kinderen stonden te huilen.”",
      "ask": "Wat vraag je Dennis, en wat zeg je donderdag?",
      "reveal": "Aan Dennis: “Mag ik donderdag zeggen dat je zaterdag alleen stond te fluiten?”\n\nDonderdag: “Zaterdag floot Dennis een jeugdwedstrijd alleen, twee helften lang. Kun je niet, zet het uiterlijk donderdag in de app.”\n\nGehuil en schelden heeft niemand verteld. Het commentaar van de coach had je niet nodig."
     },
     "ask": [
      "r2",
      "c0"
     ]
    },
    {
     "id": "say",
     "title": "Zeg het tegen het team",
     "teach": [
      "Nu een ronde Echte situaties: een korte toespraak voor je team, met veel nieuwe spelers. De kaart vraagt: wat, waarom, en één ding dat iedereen nu doet.\n\nJe waarom is een verhaal van jezelf: jouw eerste training hier. Eén moment, niet groter dan het was. Vertel het eerst. Eindig met je uitnodiging en wees stil."
     ],
     "why": [
      "Een groep merkt het als je er een schepje bovenop doet. Een gewoon moment dat klopt, met een datum en een plek erin, kun je later ook nog eens zeggen."
     ],
     "drill": {
      "id": "real",
      "promptId": "captain:c36"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "repair",
     "title": "Als het niet klopt",
     "teach": [
      "Ook op je werk vertel je zo’n verhaal. In de dagstart zei je dat een monteur drie keer terug moest naar het magazijn. Na afloop hoor je van hem dat het één keer was.\n\nZet het recht bij dezelfde mensen: “Ik zei drie keer. Het was er één. Mijn vraag blijft: kijk in je tas voor je wegrijdt.”\n\nGeen lang verhaal over hoe het kwam."
     ],
     "why": [
      "Komt een ander er eerst achter, dan gaat het gesprek over jouw verhaal in plaats van over je vraag. Zet je het zelf recht, dan kan je verzoek blijven staan."
     ],
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat een teamgenoot kan zeggen: “Had je mij dat niet even kunnen vragen?”",
   "recall": [
    {
     "q": "Donderdag wil je je sportteam iets vragen en daar een verhaal bij vertellen. Wat doe je eerst met elk van deze verhalen?",
     "kind": "match",
     "hint": "Kijk bij elk verhaal wie erin zit en wat die al heeft gezegd.",
     "pairs": [
      [
       "Jij vergat zelf de shirts",
       "Vertellen, het is jouw verhaal"
      ],
      [
       "Een teamgenoot mopperde tegen jou over zijn zaterdag",
       "Hem eerst vragen of het mag"
      ],
      [
       "Een speler zei nee toen je het vroeg",
       "Niet vertellen, ook niet zonder naam"
      ]
     ],
     "why": "Je eigen fout is van jou. Het gemopper is van hem, dus je vraagt het. Na een nee is zonder naam geen uitweg, want in een team herkennen ze hem."
    },
    {
     "q": "Je vertelde het team hoe er vorige week twee ballen op het veld bleven liggen, omdat jij ze niet had geteld. Wat is de beste laatste zin?",
     "kind": "best",
     "hint": "Bij welke zin weet iedereen wat hij zaterdag doet?",
     "options": [
      "“Wie zaterdag als laatste van het veld gaat, telt even de ballen.”",
      "“Laten we er met z’n allen wat beter op gaan letten dit seizoen.”",
      "“Vanaf zaterdag worden de ballen na de wedstrijd even geteld.”",
      "“Kijken jullie zaterdag allemaal of er geen ballen meer liggen?”"
     ],
     "answer": "“Wie zaterdag als laatste van het veld gaat, telt even de ballen.”",
     "close": "“Laten we er met z’n allen wat beter op gaan letten dit seizoen.”",
     "why": "Eén ding, met een moment en een persoon. “Worden geteld” heeft wel een moment, maar niemand weet door wie. Vraag je het aan iedereen, dan kijkt iedereen naar een ander. “Beter letten” kan als je de sfeer wilt zetten."
    },
    {
     "q": "Een operator vertelde jou dat ze een order verkeerd had ingevoerd. Jij wilt dat morgen aan haar team vertellen, zodat zij ervan leren. Met welke zinnen vraag je haar echt om toestemming? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Bij welke zin kan ze nee zeggen, en weet ze waar ze ja op zegt?",
     "options": [
      "“Mag ik morgen iets over die order vertellen? Het is zo leerzaam.”",
      "“Mag ik morgen vertellen hoe die order verkeerd ging, met je naam?”",
      "“Ik noem morgen die order, zonder je naam. Dan is het goed, toch?”",
      "“Zal ik die verkeerde order morgen noemen zonder je naam? Nee mag ook.”"
     ],
     "answers": [
      "“Mag ik morgen vertellen hoe die order verkeerd ging, met je naam?”",
      "“Zal ik die verkeerde order morgen noemen zonder je naam? Nee mag ook.”"
     ],
     "why": "In deze twee zinnen weet ze wat het team hoort, ook over haar naam, en ze kan nee zeggen. Bij “iets over die order” weet ze niet wat je gaat vertellen. “Dan is het goed, toch?” klinkt als een vraag, maar jij hebt al besloten."
    },
    {
     "q": "Je vertelt nieuwe collega’s hoe een levering misging. Dit weet je: één bestelling bleef een dag liggen, en de klant belde er twee keer over. Welke zin houd je?",
     "hint": "Stel dat de klant meeluistert. Bij welke zin zou hij niets verbeteren?",
     "options": [
      "“Een bestelling lag een dag stil, en de klant hing meteen boos aan de lijn.”",
      "“Een bestelling lag een dag stil, en de klant moest er twee keer over bellen.”",
      "“Een bestelling lag dagenlang stil, en de klant moest er zelf achteraan.”",
      "“Een bestelling lag een dag stil, en daar raakte de klant ons bijna om kwijt.”"
     ],
     "answer": "“Een bestelling lag een dag stil, en de klant moest er twee keer over bellen.”",
     "why": "Een dag en twee keer bellen: dat weet je. Of de klant boos was of bijna wegging, weet je niet, en één dag is geen “dagenlang”. Zulke kleine overdrijvingen maken je verhaal spannender, maar wie erbij was, gelooft de rest dan ook niet meer."
    },
    {
     "q": "In het overleg vertelde je over een kapotte lamp: de doos was te leeg, dus vul ze beter. Na afloop zegt Hanneke: “Die doos is gevallen bij de vervoerder.” Wat doe je?",
     "hint": "Wie heeft nu nog het verkeerde beeld?",
     "options": [
      "Hanneke vragen of zij het in het volgende overleg uitlegt",
      "Je verzoek herhalen, nu met een voorbeeld dat wel klopt",
      "De groep mailen dat ze niets aan de dozen hoeven te doen",
      "Tegen dezelfde mensen zeggen wat er niet klopte"
     ],
     "answer": "Tegen dezelfde mensen zeggen wat er niet klopte",
     "why": "Iedereen die het hoorde, denkt nu dat de doos slecht gevuld was. Een beter voorbeeld lost dat niet op: het oude beeld blijft staan. Hanneke weet hoe het zat, maar het was jouw verhaal. Of je verzoek blijft, bekijk je daarna."
    }
   ],
   "practice": [
    {
     "q": "Je wilt je team vragen eerder af te zeggen en daarbij vertellen dat Dennis zaterdag alleen moest fluiten. Dennis zegt: “Vertel het maar, maar niet met mijn naam.” Het hele team weet dat hij moest fluiten. Wat zeg je?",
     "hint": "Kun je beloven wat hij vraagt?",
     "options": [
      "“Ze weten dat jij floot. Zo nog goed, of laat ik het zitten?”",
      "“Prima, ik noem je niet, dan weet echt niemand dat jij het was.”",
      "“Prima. Dan zeg ik: ‘Iemand van ons stond er zaterdag in z’n eentje.’”",
      "“Dan zeg ik dat het bij een ander team is gebeurd, goed zo?”"
     ],
     "answer": "“Ze weten dat jij floot. Zo nog goed, of laat ik het zitten?”",
     "why": "Je belooft niet wat je niet kunt waarmaken en laat de keuze bij hem. “Iemand van ons” is precies wat hij vroeg, alleen weet het hele team dan toch wie het was. Een ander team verzinnen is geen waar verhaal meer."
    }
   ],
   "situation": {
    "scene": "Je wilt dat je team na de training zelf de doelen terugzet. Vorige week deed de terreinman dat alleen en kwam hij te laat thuis. Hij vertelde het je en vindt het goed dat je het noemt.",
    "ask": "Zeg het tegen je team, met het verhaal en je vraag.",
    "model": "“Vorige week sleepte de terreinman na onze training de doelen alleen terug, en daardoor was hij te laat thuis. Ik mag het van hem vertellen. Vanaf donderdag zetten we ze met z’n vieren terug voor we gaan douchen. Wie doet er deze week mee?”",
    "rubric": [
     "Je vertelt wat er gebeurde, zonder het groter te maken",
     "De ander in het verhaal heeft het goedgevonden",
     "Je eindigt met één ding, met een moment erbij"
    ]
   },
   "sayIt": "Van wie is het verhaal dat jij deze week wilde vertellen? Vraag het, voor je het doet.",
   "terms": [
    {
     "term": "toestemming",
     "def": "Ja van degene over wie het gaat, vooraf, op wat je echt gaat zeggen."
    },
    {
     "term": "uitnodiging",
     "def": "Het ene ding dat je de groep na je verhaal vraagt te doen."
    }
   ]
  },
  {
   "id": "speak.structure.shape",
   "gist": "Zeg eerst wat ze krijgen, geef hooguit drie punten en sluit met iets wat ze kunnen doen.",
   "title": "Openen, drie punten, sluiten",
   "pre": [
    {
     "q": "Aan het eind van een workshop op de facturatieafdeling krijg jij drie minuten om af te sluiten. Mensen zijn moe, en je wilt dat ze weten waarvoor ze nog even opletten. Met welke zin open je?",
     "hint": "Ze willen naar huis. Wat moeten ze na je eerste zin weten?",
     "options": [
      "“Voor ik begin: fijn dat jullie er de hele middag bij waren.”",
      "“We vonden zeven dingen, en die loop ik nu met jullie na.”",
      "“Ik vertel wat we vonden en wat ik van jullie nodig heb.”",
      "“Eerst nog even waarom we deze workshop ook alweer hielden.”"
     ],
     "answer": "“Ik vertel wat we vonden en wat ik van jullie nodig heb.”",
     "why": "Nu weten ze wat er komt en dat er iets van ze gevraagd wordt. Zeven dingen aankondigen is ook duidelijk, maar dan weet niemand waarvoor hij oplet, en iedereen telt mee tot zeven. Een bedankje mag later."
    }
   ],
   "parts": [
    {
     "id": "open",
     "title": "Zeg wat ze krijgen",
     "teach": [
      "Het is kwart voor vijf. De workshop op de facturatieafdeling zit erop, iemand kijkt op zijn telefoon, en jij krijgt drie minuten.\n\nBegin met wat ze krijgen: “Ik vertel wat we vonden, en daarna vraag ik jullie één ding.” Dat is je opening. Nu weten ze waarvoor ze nog even opletten.\n\nConclusie eerst ken je uit Projecten, uit “Eindrapport en eindpresentatie”. Hier sta je het zelf te zeggen."
     ],
     "why": [
      "Wie niet weet waar een verhaal heen gaat, moet elke zin vasthouden tot het duidelijk wordt."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Yvonne sluit de workshop af.\n\n“Drie dingen die we vonden, en dan een vraag. Eén: facturen zonder bestelnummer liggen het langst. Twee: niemand weet wie ze uitzoekt. Drie: op vrijdag stapelt het op. Mijn vraag: schrijf deze week op bij welke factuur je vastliep. Dinsdag leggen we de briefjes naast elkaar.”\n\nTom, het hoofd van de afdeling, knikt. Hij weet wat er van zijn mensen gevraagd wordt."
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "three",
     "title": "Hooguit drie punten",
     "teach": [
      "Op de flap staan zeven bevindingen. Noem je ze alle zeven, dan weet niemand welke telt.\n\nKies er hooguit drie: de punten die bij je vraag horen. De rest mag je gewoon noemen als rest: “De andere vier mail ik vrijdag.”\n\nDrie is een vuistregel uit de praktijk, geen wet. Heb je er twee, dan zijn het er twee."
     ],
     "why": [
      "Kiezen is jouw werk. Klinkt alles even zwaar, dan kiest de luisteraar zelf wat hij onthoudt, en dat is misschien het kleinste punt."
     ],
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "close",
     "title": "Een slot dat iets vraagt",
     "model": {
      "id": "speak.structure.shape.close",
      "after": 0
     },
     "teach": [
      "“Nou, dat was het wel. Nog vragen?” Zo loopt een presentatie leeg. Je slot zegt wat er nu gebeurt, wie iets doet en wanneer.\n\n“Schrijf deze week op waar je vastloopt. Dinsdag kijken we samen.”\n\nWil je vragen ophalen? Doe dat vóór je slot. Dan is de laatste zin van de middag van jou."
     ],
     "why": [
      "Na je laatste zin staan mensen op. Eindig je op een open rondje vragen, dan kan het kleinste detail mee de gang op gaan."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "read",
     "title": "Lees een toolbox voor",
     "teach": [
      "Nu hardop. Je leest een korte toolbox voor de monteurs van een netbeheerder. Bij elke streep ben je een tel stil.\n\nLuister terug en let op drie plekken. Weet je na de opening wat er komt? Kun je de drie punten meetellen? Hoor je aan het eind wat er van je gevraagd wordt, en wanneer?"
     ],
     "why": [
      "Met een tekst hoef je niets te bedenken. Zo hoor je hoe een opening, drie punten en een slot klinken als jij ze rustig zegt."
     ],
     "voice": {
      "kind": "read",
      "text": "Drie minuten over achteruitrijden op ons terrein. | Daarna vraag ik jullie één ding. | Eén: vorige week raakte een bus bijna een fietser. | Twee: dat was bij de poort, waar je fietsers slecht ziet. | Drie: vanaf maandag parkeren we met de neus naar buiten. | Mijn vraag: doe het vandaag al, | en zeg vrijdag waar het niet lukt.",
      "seconds": 45,
      "measure": [
       "pauses",
       "phrases",
       "pace"
      ],
      "check": [
       "pauseAtMarks",
       "calmPace",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je na een goede afsluiting hoort: “Duidelijk. Dinsdag dus.”",
   "recall": [
    {
     "q": "Je legt monteurs in vijf minuten een nieuw meldformulier uit. Welke eerste zin zegt wat ze krijgen?",
     "hint": "Een monteur met haast hoort de eerste zin. Wat kan hij daarna verwachten?",
     "options": [
      "“Dit formulier heeft vier velden minder dan het oude formulier.”",
      "“Ik neem jullie in vijf minuten mee in het nieuwe meldformulier.”",
      "“Het formulier kwam er na klachten van monteurs en planning.”",
      "“Twee dingen: wat er verandert, en wat je maandag anders doet.”"
     ],
     "answer": "“Twee dingen: wat er verandert, en wat je maandag anders doet.”",
     "why": "Ze weten nu wat er komt en wat het van ze vraagt. “Ik neem jullie mee” noemt het onderwerp, maar niet wat ze eraan hebben. Vier velden minder is goed nieuws: het eerste punt, ná je opening."
    },
    {
     "q": "Bezoekers gaan zo de sorteerhal in en jij hebt drie minuten. Wat hoort erin, omdat ze er straks in de hal iets mee moeten? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Stel je voor dat ze over een minuut binnen staan. Wat moet dan al bekend zijn?",
     "options": [
      "Waar ze mogen lopen en waar niet",
      "Hoeveel pakjes er per minuut door de sorteerhal gaan",
      "Dat de oordoppen in de hal in moeten",
      "Op welk uur het in de sorteerhal het drukst is",
      "Waar ze verzamelen als het alarm gaat",
      "Welk systeem in de sorteerhal de route kiest"
     ],
     "answers": [
      "Waar ze mogen lopen en waar niet",
      "Dat de oordoppen in de hal in moeten",
      "Waar ze verzamelen als het alarm gaat"
     ],
     "why": "Looproute, oordoppen en verzamelplek hebben ze binnen nodig. Aantallen, drukte en systeem zijn leuk om onderweg te vertellen, bij de machine zelf. Het bouwjaar van de sorteermachine kan ook later. Veel later."
    },
    {
     "q": "Je hebt monteurs drie punten over de digitale werkbon verteld. Welk slot kunnen ze deze week uitvoeren?",
     "hint": "Kies er een uit en vraag je af: wie doet er morgen iets anders?",
     "options": [
      "“Dus: met de digitale werkbon heb je minder papier en zoekwerk.”",
      "“Ga er deze week mee aan de slag, en bel me als het niet lukt.”",
      "“Dat waren mijn drie punten. Wie wil er nog iets over kwijt?”",
      "“Vul morgen je eerste bon op je telefoon in; vrijdag bel ik.”"
     ],
     "answer": "“Vul morgen je eerste bon op je telefoon in; vrijdag bel ik.”",
     "why": "Wie iets doet, wat en wanneer: dat kan morgen beginnen. “Ga ermee aan de slag” klinkt ook als een vraag, maar waarmee precies, en wanneer is het gelukt? De voordelen vatten je verhaal samen en vragen niets."
    },
    {
     "q": "Je geeft collega’s een korte presentatie over de ontvangstbalie. Je verzoek moet het laatste zijn wat ze horen. Zet de vier zinnen in een goede volgorde.",
     "kind": "order",
     "hint": "Welke zin kondigt aan, en na welke zin staat iedereen op?",
     "items": [
      "“Ik vertel wat ik aan de balie zag, en dan vraag ik iets.”",
      "“Tussen twaalf en één staat er een rij tot bij de deur.”",
      "“Is daar iets onduidelijk aan? Dan hoor ik het nu.”",
      "“Mijn vraag: probeer volgende week de pauzes te spreiden.”"
     ],
     "why": "Eerst wat ze krijgen, dan het punt, dan ruimte voor vragen en als laatste je vraag. Zo is de zin die blijft hangen de jouwe."
    },
    {
     "q": "Je oefent een praatje voor monteurs over een nieuwe checklist. In je opname hoor je na het derde punt: “Ja, eh, dus dat. Vragen?” Hoe eindig je de tweede keer het best?",
     "hint": "Waar gaan de monteurs straks mee naar buiten?",
     "options": [
      "Met je verzoek: gebruik de lijst vanaf maandag",
      "Met je drie punten, kort samengevat in één zin",
      "Met hun vragen, want dan is het goed besproken",
      "Met een bedankje aan de monteurs, voor hun aandacht"
     ],
     "answer": "Met je verzoek: gebruik de lijst vanaf maandag",
     "why": "Wat ze het laatst horen, nemen ze mee. Een samenvatting helpt onthouden, maar zegt niet wat ze maandag moeten doen. Vragen beantwoord je vlak vóór je slot, anders onthouden ze die laatste vraag en niet je verzoek."
    }
   ],
   "practice": [
    {
     "q": "Je presentatie over de ontvangstbalie bestaat onder meer uit deze zinnen. Wat doet elke zin in je verhaal?",
     "kind": "match",
     "hint": "Lees elke zin en bedenk of hij vooruitkijkt, iets vertelt, iets bewaart of iets vraagt.",
     "pairs": [
      [
       "“Ik laat zien waar bezoekers vastlopen, en vraag dan iets.”",
       "Opening"
      ],
      [
       "“Aan de balie staat maar één stoel voor wie wacht.”",
       "Een van de punten"
      ],
      [
       "“Wat ik op de parkeerplaats zag, mail ik vrijdag.”",
       "Wat je niet nu vertelt"
      ],
      [
       "“Stuur bezoekers maandag via de zij-ingang en meld hoe het ging.”",
       "Slot"
      ]
     ],
     "why": "De opening kondigt aan, een punt vertelt wat je vond, de rest gaat in de mail en het slot vraagt iets met een moment erbij."
    }
   ],
   "situation": {
    "scene": "Tien bezoekers staan bij de deur van een sorteerhal. Jij opent de rondleiding. Ze gaan de inpakstraat, de sorteerband en het laadperron zien. In de hal moeten oordoppen in en blijven ze binnen de gele lijnen.",
    "ask": "Open in ongeveer een halve minuut.",
    "model": "“Welkom. Ik laat jullie drie plekken zien: inpakken, sorteren en laden. In de hal is het hard, dus oordoppen in, en blijf binnen de gele lijnen. Vragen? Stel ze bij elke stop. Doe nu je oordoppen in, dan gaan we naar binnen.”",
    "rubric": [
     "Je eerste zinnen zeggen wat ze gaan zien",
     "Je noemt hooguit drie punten of regels tegelijk",
     "Je laatste zin zegt wat ze nu doen"
    ]
   },
   "sayIt": "Denk aan het eerstvolgende moment waarop je iets moet vertellen. Zeg hardop je openingszin en je laatste zin.",
   "terms": [
    {
     "term": "opening",
     "def": "Je eerste zin of twee, waarin je zegt wat de luisteraar krijgt."
    },
    {
     "term": "slot",
     "def": "Het einde van je praatje: wat er nu gebeurt, wie iets doet en wanneer."
    }
   ]
  },
  {
   "id": "speak.structure.bridge",
   "gist": "Zet tussen twee punten een brugzin die zegt wat je net had en wat er nu komt.",
   "title": "Van punt naar punt",
   "pre": [
    {
     "q": "Je leidt bezoekers rond en bent klaar met het verhaal bij de sorteerband. Nu loop je naar het laadperron. Je wilt dat ze de rondleiding als één verhaal volgen. Wat zeg je onderweg?",
     "hint": "Iemand loopt achteraan en heeft even niet geluisterd. Waaraan heeft hij het meest?",
     "options": [
      "“Goed, dan lopen we nu door naar het laadperron, volg mij maar.”",
      "“Dat was het sorteren. Nu zie je hoe een pakje de deur uit gaat.”",
      "“Dat was het sorteren. Heeft er iemand nog een vraag over de band?”",
      "“Over die sorteerband nog: hij draait ’s nachts ook gewoon door.”"
     ],
     "answer": "“Dat was het sorteren. Nu zie je hoe een pakje de deur uit gaat.”",
     "why": "Je sluit het vorige af en zegt wat er komt. “Door naar het laadperron” zegt waar ze heen lopen, niet wat ze daar gaan zien. En met een vraagrondje sluit je wel af, maar je opent nog niets."
    }
   ],
   "parts": [
    {
     "id": "sentence",
     "title": "De brugzin",
     "teach": [
      "Je hebt over de sorteerband verteld en je wilt naar het laadperron. “Eh, ja, en dan nog iets.” De bezoekers weten niet of het vorige klaar is.\n\nEen brugzin zegt twee dingen: wat was dit, en wat komt nu. “Dat was het sorteren. Nu zie je hoe een pakje de deur uit gaat.”\n\nEén zin is genoeg. Daarna begin je gewoon aan het nieuwe punt."
     ],
     "why": [
      "Een luisteraar kan niet terugbladeren. Aan de brugzin hoort hij dat er een nieuw stuk begint, en waar hij het moet opbergen."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Tom geeft een rondleiding.\n\nBij de inpaktafels vertelt hij hoe een doos gevuld wordt. Dan: “Nu is de doos dicht. De vraag is bij welke vrachtwagen hij hoort.” Bij de sorteerband legt hij dat uit. Dan: “Zo weet elke doos zijn deur. Kom mee, dan zie je die deuren.”\n\nEen bezoeker die even naar zijn telefoon keek, pikt de draad bij elke brug weer op."
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "why",
     "title": "Laat het verband horen",
     "model": {
      "id": "speak.structure.bridge.why",
      "after": 0
     },
     "teach": [
      "“En punt twee” mag, maar een brug met een verband zegt meer: “De dozen zijn dus gesorteerd. Alleen: hoe laat moeten ze weg?”\n\nZo houd je een rode draad: elk punt hangt aan het vorige of aan je opening.\n\nVind je geen verband tussen twee punten, kijk dan of het ene wel in dit praatje hoort."
     ],
     "why": [
      "Het verband zit in jouw hoofd. Zeg je het niet, dan moet de ander het zelf maken, of hij onthoudt twee losse feiten."
     ],
     "ask": [
      "r1",
      "r2",
      "c1"
     ]
    },
    {
     "id": "round",
     "title": "Een ronde Woordbrug",
     "teach": [
      "Nu een ronde Woordbrug. Je krijgt een onderwerp en drie woorden die weinig met elkaar te maken hebben. Doe alsof het je drie punten zijn. Zeg ertussen wat je net had en hoe je bij het volgende komt: “Dat was de koffie. En wie koffie haalt, komt langs de trap.”\n\nEen echte presentatie is dit niet, die komt hierna. Stokt het, wees dan even stil. Zeg daarna wat je net vertelde, dan wat er nu komt, en ga door."
     ],
     "why": [
      "Met zulke vreemde woorden kun je niet op de inhoud leunen. Wat je verhaal bij elkaar houdt is de zin ertussen, en die oefen je hier."
     ],
     "drill": {
      "id": "bridge",
      "promptId": "topic:t13"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Anderhalve minuut, drie punten",
     "teach": [
      "Neem jezelf anderhalve minuut op. Kies drie dingen die een nieuwe collega over jouw project moet weten. Noem ze in je opening en zet ertussen een brugzin.\n\nEen gat is niet erg: een stilte van een paar tellen, en dan de brug. Meer over stil durven zijn staat in “Stilte als instrument”."
     ],
     "why": [
      "Een pauze klinkt pas als verdwalen wanneer er daarna niets verbindends komt. De brugzin laat horen dat je weet waar je bent."
     ],
     "voice": {
      "kind": "free",
      "seconds": 90,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "wholePhrases",
       "fewFillers",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4",
      "c0"
     ]
    }
   ],
   "said": "Wat bezoekers na een goede rondleiding zeggen: “Ik wist steeds waar we waren.”",
   "recall": [
    {
     "q": "Je legt monteurs eerst uit hoe ze een nieuw formulier invullen en daarna wanneer het ingaat. Met welke zin ga je het beste van het eerste stuk naar het tweede?",
     "hint": "Zoek de zin die twee kanten op kijkt.",
     "options": [
      "“Zo vul je het formulier in. Is dat tot hier duidelijk?”",
      "“Zo vul je het in. Nu: wanneer het voor jouw ploeg begint.”",
      "“Dan nu iets anders: wanneer het voor jouw ploeg begint.”",
      "“Dat was mijn eerste punt. Dan kom ik nu bij het tweede.”"
     ],
     "answer": "“Zo vul je het in. Nu: wanneer het voor jouw ploeg begint.”",
     "why": "Deze zin sluit het invullen af en opent de startdatum. “Eerste punt, tweede punt” kijkt ook twee kanten op, maar noemt alleen nummers: wie even niet oplette, weet nog niet waar het over gaat."
    },
    {
     "q": "Welke brugzinnen laten horen wat het ene punt met het andere te maken heeft? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Kun je na de zin uitleggen waarom het tweede punt na het eerste komt?",
     "options": [
      "“Zo groot is de uitval dus. Alleen: wie pakt hem op?”",
      "“Dat was de uitval. Dan kijk ik nu naar de roosters.”",
      "“Dat wachten kost ons een rit. Daarom kijk ik nu naar de planning.”",
      "“Dat waren de wachttijden. Ook een interessant punt: de pauzes.”",
      "“Dat was punt twee, dan komt nu punt drie van mijn lijstje.”"
     ],
     "answers": [
      "“Zo groot is de uitval dus. Alleen: wie pakt hem op?”",
      "“Dat wachten kost ons een rit. Daarom kijk ik nu naar de planning.”"
     ],
     "why": "In deze twee volgt het tweede uit het eerste: “alleen” en “daarom” leggen het verband. “Dat was de uitval, dan nu de roosters” is een nette brugzin, maar je hoort niet wat die twee met elkaar te maken hebben."
    },
    {
     "q": "Je praatje begint met de rij bij de kassa van de kantine. Punt twee is de wachttijd, punt drie de nieuwe stoelen. Je krijgt geen goede overgangszin naar de stoelen. Wat is het beste wat je doet?",
     "kind": "best",
     "hint": "Leg je derde punt naast je eerste zin.",
     "options": [
      "Kijken of de stoelen bij je opening horen, en ze anders weglaten",
      "Zeggen: “Iets anders nog”, en kort over de stoelen vertellen",
      "Een langere brugzin maken die de twee toch aan elkaar knoopt",
      "De volgorde omdraaien, zodat de stoelen vooraan komen te staan"
     ],
     "answer": "Kijken of de stoelen bij je opening horen, en ze anders weglaten",
     "close": "Zeggen: “Iets anders nog”, en kort over de stoelen vertellen",
     "why": "Vind je geen overgang, dan hoort het punt er vaak niet bij. “Iets anders nog” is eerlijk en werkt als ze het echt vandaag moeten weten, maar kijk dat eerst na."
    },
    {
     "q": "Halverwege je praatje weet je even niet meer hoe het verder gaat. Zet in volgorde wat je doet.",
     "kind": "order",
     "hint": "Eerst tijd winnen, dan terugkijken, dan vooruit.",
     "items": [
      "Je bent even stil en kijkt de groep aan",
      "Je zegt in één zin wat je net vertelde",
      "Je zegt wat er nu komt",
      "Je begint aan dat punt"
     ],
     "why": "De stilte geeft je lucht, de terugblik brengt jou en hen op dezelfde plek, en de vooruitblik haalt het volgende punt terug. Ook een navigatie is even stil als hij herberekent, en niemand stapt daarom uit."
    },
    {
     "q": "In je opname hoor je na het eerste punt vier tellen stilte, en dan: “Dat was de aanmelding. Nu de wachtruimte.” Wat vind je ervan?",
     "hint": "Wat weet iemand die luistert na die tweede zin?",
     "options": [
      "Goed, maar vul zo’n stilte de volgende keer met “even kijken hoor”",
      "Goed, maar zeg er de volgende keer bij dat je de draad kwijt was",
      "Goed, maar houd zo’n stilte korter, anders haakt de luisteraar af",
      "Goed zo: na de stilte weet de luisteraar meteen waar je bent"
     ],
     "answer": "Goed zo: na de stilte weet de luisteraar meteen waar je bent",
     "why": "De brugzin vangt de stilte op. Vier tellen voelen voor jou lang, maar een luisteraar haakt pas af als er daarna niets verbindends komt. Zeg je dat je de draad kwijt was, dan let hij daarop."
    }
   ],
   "practice": [
    {
     "q": "In een presentatie wil je dat je publiek hoort wat er nu komt. Daarom zeg je een zinnetje tussen twee stukken. Welk zinnetje past bij welke overgang?",
     "kind": "match",
     "hint": "Welke zin kijkt terug naar iets wat je ziet, welke naar iets wat je weet?",
     "pairs": [
      [
       "Van het probleem naar de oorzaak",
       "“Zo ziet het eruit. Waar komt het door?”"
      ],
      [
       "Van de oorzaak naar je voorstel",
       "“Dat weten we nu. Wat doen we eraan?”"
      ],
      [
       "Van je laatste punt naar je slot",
       "“Dat waren de drie. Nu mijn vraag.”"
      ]
     ],
     "why": "Elk zinnetje sluit het vorige stuk af en opent het volgende. Na het probleem vraag je waar het door komt, na de oorzaak wat je eraan doet, en na je laatste punt zeg je wat je van je publiek wilt."
    },
    {
     "q": "Een vriend leidt jullie door zijn nieuwe huis. In de keuken zegt hij: “Hier wordt dus niet gekookt.” Daarna wil hij naar boven. Welke zin verbindt de keuken met boven?",
     "hint": "Een goede brug neemt iets mee van de ene kamer naar de andere.",
     "options": [
      "“Nou, dan gaan we de kamers boven zien, pas op het opstapje.”",
      "“Koken doe ik niet, slapen wel. Kom, dan zie je waar.”",
      "“Boven ligt trouwens nieuw laminaat, dat was nog een klus.”",
      "“Willen jullie koffie, of zal ik eerst de rest laten zien?”"
     ],
     "answer": "“Koken doe ik niet, slapen wel. Kom, dan zie je waar.”",
     "why": "Van niet koken naar wel slapen: het vorige en het volgende zitten in één zin. Het opstapje en het laminaat zijn nuttig om te weten, maar de draad is weg."
    }
   ],
   "situation": {
    "scene": "Je leidt bezoekers door een distributiecentrum. Bij de inpaktafels heb je verteld hoe een doos op maat wordt gemaakt. Nu loop je naar het laadperron, waar de dozen per regio de vrachtwagens in gaan.",
    "ask": "Wat zeg je onderweg?",
    "model": "“Zo krijgt elke bestelling zijn eigen doos. Alleen is een volle doos nog geen geleverde doos. Kom mee naar het perron, dan zie je hoe hij in de juiste vrachtwagen komt.”",
    "rubric": [
     "Je zegt wat er net was",
     "Je zegt wat er nu komt",
     "Je hoort waarom het een na het ander komt"
    ]
   },
   "sayIt": "Vertel vanavond aan iemand twee dingen over je dag, met een brugzin ertussen die het verband noemt.",
   "terms": [
    {
     "term": "brugzin",
     "def": "Een zin tussen twee punten: wat was dit, en wat komt nu."
    },
    {
     "term": "rode draad",
     "def": "Wat je punten met elkaar en met je opening verbindt."
    }
   ]
  },
  {
   "id": "speak.structure.pitch",
   "gist": "Zeg wat deze luisteraar moet horen om ja te zeggen: zijn probleem, jouw oplossing, wat het hem geeft en één stap.",
   "title": "Een voorstel pitchen",
   "pre": [
    {
     "q": "Kleine orders gaan in te grote dozen. Je wilt dat Tom, hoofd van de inpakafdeling, ja zegt op een kleiner formaat. Met welke zin begin je?",
     "hint": "Waar ergert Tom zich zelf aan, los van jouw idee?",
     "options": [
      "“Ik wil voor de kleine orders graag een kleinere doos proberen.”",
      "“Met een kleinere doos kopen we een stuk minder karton in.”",
      "“Je mensen proppen de halve dag papier in te grote dozen.”",
      "“Uit mijn meting blijkt dat veel dozen halfleeg weggaan.”"
     ],
     "answer": "“Je mensen proppen de halve dag papier in te grote dozen.”",
     "why": "Dit is zijn afdeling en zijn last. Halflege dozen zijn hetzelfde probleem, maar dan zoals jij het hebt gemeten; Tom ziet mensen proppen. Je idee komt meteen hierna, en minder karton is een voordeel voor de inkoper."
    }
   ],
   "parts": [
    {
     "id": "problem",
     "title": "Begin bij zijn probleem",
     "teach": [
      "Je loopt Tom tegen het lijf en begint over doosmaten. Hij knikt beleefd en kijkt over je schouder.\n\nBegin bij wat hij zelf lastig vindt, in zijn woorden: “Je mensen staan de halve dag papier in dozen te proppen.” Nu gaat het over zijn afdeling.\n\nDan pas komt jouw idee, en kort: “Voor kleine orders wil ik een kleinere maat.”"
     ],
     "why": [
      "Iemand zegt eerder ja op een oplossing voor iets wat hij zelf vervelend vindt. Jouw mooiste detail is dat zelden."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Tom is hoofd inpak. Kleine orders gaan in te grote dozen: zijn mensen vullen ze met papier, en de rol is steeds leeg. Jij wilt twee weken een kleinere maat proberen op tafel drie. Tom heeft twee minuten.",
      "ask": "Hoe begin je, en wat vraag je van hem?",
      "reveal": "“Je mensen vullen de halve doos met papier, en dan is de rol weer leeg. Met een kleinere maat hoeft dat bij kleine orders veel minder. Dan hoeft er minder vaak iemand een nieuwe rol te halen. Mag ik het twee weken op tafel drie proberen, vanaf maandag?”"
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "benefit",
     "title": "Wat merkt hij ervan?",
     "teach": [
      "“Een kleinere doos bespaart karton.” Fijn voor de inkoper. Maar wat merkt Tom?\n\nNoem het voordeel voor hem: wat hij straks anders ziet op zijn eigen vloer. “Er hoeft minder vaak iemand een rol papier te halen.”\n\nWeet je het niet zeker, zeg dan dat je het in de proef telt. Beloof geen getal dat je niet hebt."
     ],
     "why": [
      "Hetzelfde idee levert ieder iets anders op. Wie het voordeel van een ander hoort, moet zelf uitzoeken waarom het hem raakt."
     ],
     "ask": [
      "r1",
      "c0",
      "c1"
     ]
    },
    {
     "id": "step",
     "title": "Vraag één volgende stap",
     "model": {
      "id": "speak.structure.pitch.step",
      "after": 0
     },
     "teach": [
      "Tom zegt: “Interessant.” En er gebeurt niets, want je vroeg niets.\n\nVraag één volgende stap, klein genoeg om nu ja op te zeggen, met wat en wanneer: “Mag ik het twee weken op tafel drie proberen, vanaf maandag?”\n\nDe geschreven versie ken je uit Projecten, uit “Het voorstel schrijven”. Hier heb je twee minuten en geen papier."
     ],
     "why": [
      "Over een heel plan moet iemand eerst nadenken en rondvragen. Op een proef aan één tafel kan hij vaak meteen antwoorden."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "objection",
     "title": "Als hij tegenwerpt",
     "model": {
      "id": "speak.structure.pitch.objection",
      "after": 0
     },
     "teach": [
      "Tom zegt: “Nog een maat? Dan moeten mijn mensen weer kiezen.” Dat is nog geen nee. Het is wat hij moet horen voor hij ja zegt.\n\nGeef hem gelijk waar het klopt, zeg wat je ermee doet en vraag je stap opnieuw: “Klopt. Daarom proberen we één extra maat, op één tafel. Mag dat?”"
     ],
     "why": [
      "Een bezwaar laat zien waar hij mee zit. Praat je eroverheen, dan blijft het staan, en komt het later terug als nee."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "say",
     "title": "Jouw pitch, op de klok",
     "teach": [
      "Nu een ronde Spreekstructuren: je pitcht een verbetering op de werkvloer. De stappen staan erbij.\n\nBeslis vóór de klok loopt twee dingen: wie er tegenover je staat, en waar hij na afloop ja op zegt. De rest bouw je daartussen."
     ],
     "why": [
      "Weet je voor wie je praat en waar je wilt uitkomen, dan hoef je onder de klok alleen het stuk ertussen te maken."
     ],
     "drill": {
      "id": "frame",
      "promptId": "frame:f10",
      "frameKnown": true
     },
     "ask": [
      "r4"
     ]
    }
   ],
   "said": "Wat je na een goede pitch hoort: “Oké, en wat heb je van mij nodig?” Heb je het al gezegd, dan hoor je: “Doe maar.”",
   "recall": [
    {
     "q": "Je wilt bij een netbeheerder een digitale werkbon proberen. Bij het hoofd administratie loopt de maandafsluiting vaak uit, omdat de uren van de monteurs laat binnenkomen. Wat is de beste eerste zin om haar te laten luisteren?",
     "kind": "best",
     "hint": "Wie staat er tegenover je, en waar heeft zij last van?",
     "options": [
      "“Jij zit elke maand op de laatste uren te wachten.”",
      "“De monteurs vinden die papieren bon erg onhandig.”",
      "“Met een digitale bon is jouw maandafsluiting straks op tijd.”",
      "“Een digitale bon scheelt het hele bedrijf veel papier.”"
     ],
     "answer": "“Jij zit elke maand op de laatste uren te wachten.”",
     "close": "“De monteurs vinden die papieren bon erg onhandig.”",
     "why": "Zij herkent haar eigen maand, dus ze luistert. “Straks op tijd” klinkt sterker, maar dan verkoop je al een oplossing, en je belooft wat de proef nog moet laten zien. Het ongemak van de monteurs is een goede eerste zin tegen hun ploegleider. Van minder papier ligt zij niet wakker."
    },
    {
     "q": "Tom leidt de inpakafdeling. Je stelt hem voor om de dozen in het rek op maat te zetten. Welke zin noemt een voordeel voor hem?",
     "hint": "Tom loopt morgen over zijn eigen afdeling. Wat ziet hij?",
     "options": [
      "“Je mensen hoeven er niets voor te doen, ik plak de stickers.”",
      "“Je nieuwe mensen pakken dan minder vaak de verkeerde doos.”",
      "“De inkoper ziet dan sneller welke doos hij moet bijbestellen.”",
      "“De dozen staan dan netjes op maat, zoals bij 5S is afgesproken.”"
     ],
     "answer": "“Je nieuwe mensen pakken dan minder vaak de verkeerde doos.”",
     "why": "Dit raakt Toms mensen en zijn werk. Dat ze er niets voor hoeven te doen is fijn om te horen, maar dat neemt een bezwaar weg; het geeft hem nog geen reden om ja te zeggen. De inkoper heeft zijn eigen voordeel."
    },
    {
     "q": "Je wilt bij het laadperron een vast vak voor lege pallets. De chef daar vindt het wel wat. Welke laatste zin vraagt iets waar ze nu ja op kan zeggen?",
     "hint": "Stel dat ze ja zegt. Weet je dan allebei wat er dinsdag gebeurt?",
     "options": [
      "“Mag ik binnenkort bij een paar deuren zo’n vak gaan proberen?”",
      "“Als jij het ook wat vindt, werk ik eerst het plan voor het hele perron uit.”",
      "“Mag ik bij deur vier een week lang een vak afplakken, vanaf dinsdag?”",
      "“Kun jij vandaag voor het hele laadperron vakken goedkeuren?”"
     ],
     "answer": "“Mag ik bij deur vier een week lang een vak afplakken, vanaf dinsdag?”",
     "why": "Eén vak, een week, een startdag: dat is te overzien. “Binnenkort bij een paar deuren” klinkt net zo klein, maar na haar ja moeten jullie nog afspreken waar en wanneer. Vakken voor het hele perron zijn te groot voor een kort gesprek."
    },
    {
     "q": "Je wilt bij laaddeur vier een week lang een vak voor lege pallets afplakken. De chef van het laadperron is niet meteen voor. Ze zegt: “Zo’n vak kost me ruimte.” Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Ze krijgt eerst iets terug op haar zorg. Waar eindig je daarna?",
     "options": [
      "“Klopt. Daarom is het één vak, bij één deur. Mag het bij vier?”",
      "“Klopt, dat snap ik. Zal ik de ruimte eerst nog eens opmeten?”",
      "“Klopt, maar je mensen zijn dan wel minder tijd kwijt aan zoeken.”",
      "“Dat valt mee, het is maar één vak. Mag het bij deur vier?”"
     ],
     "answer": "“Klopt. Daarom is het één vak, bij één deur. Mag het bij vier?”",
     "close": "“Klopt, dat snap ik. Zal ik de ruimte eerst nog eens opmeten?”",
     "why": "Je neemt haar zorg serieus, maakt de proef klein en vraagt je stap. “Dat valt mee” heeft dezelfde vraag, maar begint met haar ongelijk. Eerst opmeten is netjes als je geen antwoord hebt, en hier heb je er een."
    },
    {
     "q": "Je hebt een minuut om iemand voor je idee te winnen. Na twintig seconden vertel je nog steeds hoe je alles hebt uitgezocht, en hij kijkt op zijn horloge. Wat doe je?",
     "hint": "Wat heeft hij nodig om straks ja of nee te kunnen zeggen?",
     "options": [
      "Je gaat door naar je oplossing en legt die stap voor stap uit",
      "Je noemt eerst het getal waar je het langst naar hebt gezocht",
      "Je zegt wat hij ervan merkt en daarna wat je van hem vraagt",
      "Je vraagt of hij liever op een ander moment verder praat"
     ],
     "answer": "Je zegt wat hij ervan merkt en daarna wat je van hem vraagt",
     "why": "Met wat hij ervan merkt heb je zijn aandacht terug, en met je vraag kan hij kiezen. Je oplossing stap voor stap is weer een lange uitleg. Een ander moment voorstellen is beleefd, maar dan weet hij nog niet wat je van hem wilt."
    }
   ],
   "practice": [
    {
     "q": "Je stelt voor om tussen twee vestigingen herbruikbare kratten te gebruiken. Welke zinnen zeggen wat de magazijnchef er zelf van merkt? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Waar staat de chef morgen bij, met zijn eigen mensen?",
     "options": [
      "“Je mensen hoeven minder lege dozen plat te maken.”",
      "“Onze CO2-cijfers zien er volgend jaar beter uit.”",
      "“Je kartoncontainer zit minder snel vol.”",
      "“De inkoper hoeft minder nieuwe dozen te bestellen.”"
     ],
     "answers": [
      "“Je mensen hoeven minder lege dozen plat te maken.”",
      "“Je kartoncontainer zit minder snel vol.”"
     ],
     "why": "Minder platmaken en een minder volle container ziet hij zelf. Minder dozen bestellen is ook winst, en de CO2-cijfers tellen ook, maar die merkt iemand anders."
    },
    {
     "q": "Je wilt voor kleine orders een kleinere doos invoeren en legt dat aan drie mensen voor. Wie krijgt welke eerste zin?",
     "kind": "match",
     "hint": "Denk bij elke persoon aan wat er deze week op zijn bureau ligt.",
     "pairs": [
      [
       "Het hoofd inpak",
       "“Je mensen halen de hele dag nieuwe rollen papier.”"
      ],
      [
       "De inkoper",
       "“Je bestelt vulpapier dat in de afvalbak eindigt.”"
      ],
      [
       "De klantenservice",
       "“Klanten mailen jou over halflege reuzendozen.”"
      ]
     ],
     "why": "Het idee is steeds hetzelfde: een kleinere doos. De eerste zin volgt uit waar deze persoon last van heeft."
    }
   ],
   "situation": {
    "scene": "Op de retourafdeling gaan hele dozen in de container, terwijl de inpaktafels er nieuwe pakken. Jij wilt een week proef: goede dozen apart stapelen. Fatma, de chef van retour, laat haar container twee keer per dag legen. Ze zegt meteen: “Dat is extra werk voor ons.”",
    "ask": "Pitch in een paar zinnen en geef antwoord op haar bezwaar.",
    "model": "“Je container zit twee keer per dag vol met dozen die nog goed zijn. Ik wil ze apart stapelen voor de inpaktafels, dan hoeft die container minder vaak geleegd. (bezwaar) Klopt, stapelen is extra. Daarom eerst één week, en we kijken of het minder of meer werk is. Mag dat vanaf maandag?”",
    "rubric": [
     "Je begint bij wat haar nu last geeft",
     "Je noemt wat zij ervan merkt, zonder getal dat je niet hebt",
     "Je geeft haar gelijk waar het klopt en vraagt één stap met een moment"
    ]
   },
   "sayIt": "Welk idee heb je nu op je werk? Zeg hardop wie ja moet zeggen, wat die ervan merkt en welke ene stap je vraagt.",
   "terms": [
    {
     "term": "voordeel voor hem",
     "def": "Wat de luisteraar zelf anders merkt als hij ja zegt."
    },
    {
     "term": "volgende stap",
     "def": "Iets kleins, met wat en wanneer, waar de ander nu ja op kan zeggen."
    }
   ]
  },
  {
   "id": "speak.structure.cut",
   "gist": "Krijg je minder tijd, houd dan je vraag en je sterkste reden, praat niet sneller en geef de rest mee.",
   "title": "Als je tijd gehalveerd wordt",
   "pre": [
    {
     "q": "De stuurgroep kent het probleem en moet vandaag ja of nee zeggen tegen jouw proef. Je zou tien minuten krijgen. De voorzitter zegt: “We lopen uit, je krijgt er drie.” Waarmee begin je?",
     "hint": "Wat moet er vandaag in die kamer gebeuren, ook als je niets anders haalt?",
     "options": [
      "Met het probleem, zodat ze weten waarom je er staat",
      "Met je drie oorzaken, want daar rust je voorstel op",
      "Met de vraag of je een andere dag tien minuten krijgt",
      "Met je voorstel, en de sterkste reden die je hebt"
     ],
     "answer": "Met je voorstel, en de sterkste reden die je hebt",
     "why": "Het ja of nee is waar je tijd voor was, dus dat komt eerst. Beginnen met het probleem past als ze het nog niet kennen, maar dat kennen ze hier al. Een andere dag vragen past als het besluit kan wachten, en dat kan hier niet. Met drie oorzaken zijn je drie minuten om."
    }
   ],
   "parts": [
    {
     "id": "stays",
     "title": "Wat blijft er staan",
     "model": {
      "id": "speak.structure.cut.stays",
      "after": 0
     },
     "teach": [
      "“We hebben uitloop: jij krijgt drie minuten in plaats van tien.” Je had acht slides.\n\nWat blijft: je vraag, de sterkste reden en het ene getal of voorbeeld dat die reden draagt. Dat is je kernversie. Maak die vooraf, op een half kaartje, ook als niemand erom vraagt.\n\nDe achtergrond, de meting en het tweede idee gaan niet mee."
     ],
     "why": [
      "Onder druk houd je makkelijk wat vooraan staat of waar je het meest aan werkte. Een keuze die je thuis maakte, hoef je dan alleen uit te voeren."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Je verhaal voor de stuurgroep: hoe je hebt gemeten, drie oorzaken van wachten bij het dock, een voorstel voor vaste laadtijden en de planning. Chauffeurs wachten nu vaak 40 minuten. De voorzitter: “Het loopt uit. Drie minuten.”",
      "ask": "Wat houd je, en wat zeg je als eerste?",
      "reveal": "“Ik vraag vandaag een proef met vaste laadtijden, vier weken lang. Chauffeurs wachten nu vaak 40 minuten bij het dock. De meting en de oorzaken krijgen jullie vanmiddag op één pagina. Mag de proef maandag beginnen?”"
     },
     "ask": [
      "r0"
     ]
    },
    {
     "id": "say",
     "title": "Niet sneller praten",
     "teach": [
      "Praat niet sneller. Tien minuten in drie persen geeft een verhaal dat niemand volgt en dat toch niet klaar komt.\n\nZeg ook niet drie keer dat je het kort houdt. Zeg één keer: “Dan geef ik de vraag en de reden.” En begin.\n\nSorry zeggen voor de agenda hoeft niet. Die heb je niet zelf gemaakt."
     ],
     "why": [
      "Elke zin over de tijd gaat van je tijd af. En wie hoort dat je haast hebt, let op je haast en minder op je punt."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "slot",
     "title": "De rest meegeven",
     "teach": [
      "Past het besluit niet in drie minuten, prop het er dan niet in. Geef wat je kunt en vraag een nieuw moment: “Dit vraagt tien minuten met vragen. Mag dat dinsdag?”\n\nStuur de rest vandaag mee: één pagina, met wie ze kunnen bellen.\n\nMeer daarover staat in Projecten, in “Voor de directie”."
     ],
     "why": [
      "Een ja uit haast kan later worden teruggedraaid. Een nieuw moment kost een week; een besluit dat over moet, kost meestal meer."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "long",
     "title": "Eerst de lange versie",
     "teach": [
      "Neem een voorstel van je eigen werk. Je hebt anderhalve minuut.\n\nZeg in je eerste zin wat je vraagt. Dan twee of drie redenen, met brugzinnen ertussen. Eindig met je vraag.\n\nOnthoud je eerste zin en je sterkste reden. Die heb je zo weer nodig, op de klok."
     ],
     "why": [
      "Staat je vraag in de eerste zin, dan mag iemand je overal afbreken zonder dat het belangrijkste ontbreekt."
     ],
     "voice": {
      "kind": "free",
      "seconds": 90,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "coreFirst",
       "endPoint",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "short",
     "title": "Kappen terwijl je praat",
     "teach": [
      "Zelfde voorstel, nu dertig seconden. Begin gewoon aan je lange versie.\n\nZodra je aan je derde zin begint, zegt de voorzitter in je hoofd: “Rond af.” Niet opnieuw beginnen. Maak je zin af en adem. Noem je sterkste reden, zeg wat je nastuurt en stel je vraag nog een keer. Daarna stil.\n\nLukt het niet? Nog een opname."
     ],
     "why": [
      "Thuis kort je in met een pen. In het overleg moet het midden in je verhaal, en dat gaat beter als je het een keer hardop hebt gedaan."
     ],
     "voice": {
      "kind": "free",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace",
       "phrases"
      ],
      "check": [
       "endPoint",
       "calmPace",
       "clearEnd"
      ],
      "compare": "previous"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat een voorzitter kan zeggen na een goede korte versie: “Helder. Stuur die pagina, dan beslissen we.”",
   "recall": [
    {
     "q": "Je had tien minuten om een proef met de retourritten van de vrachtwagens te vragen, en krijgt er nu drie. Wat houd je in je verhaal? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Wat moet iemand weten om ja te zeggen? De rest kan op papier.",
     "options": [
      "Dat je vier weken retourritten wilt combineren",
      "Hoe je die retourritten hebt uitgezocht",
      "Dat de wagens nu vaak halfleeg terugkomen",
      "Wie er aan de voorbereiding van de proef heeft gewerkt",
      "Hoeveel ritten dat vorige week waren",
      "Welke twee andere ideeën je hebt laten vallen"
     ],
     "answers": [
      "Dat je vier weken retourritten wilt combineren",
      "Dat de wagens nu vaak halfleeg terugkomen",
      "Hoeveel ritten dat vorige week waren"
     ],
     "why": "Vraag, reden en het ene getal. Hoe je aan de gegevens kwam en wie meehielp, is voor de pagina die je nastuurt, of voor als iemand ernaar vraagt."
    },
    {
     "q": "Je bent bij de tweede van drie oorzaken, en je vraag heb je nog niet gesteld. Dan zegt de voorzitter: “Nog een halve minuut.” Wat is het beste vervolg?",
     "kind": "best",
     "hint": "Wat moet er in die dertig seconden in elk geval gezegd zijn?",
     "options": [
      "“Dan mijn vraag: een proef van vier weken. De rest mail ik.”",
      "“Goed, ik maak deze oorzaak nog af en kom dan bij mijn vraag.”",
      "“Dan sla ik deze over en noem ik de derde, die weegt het zwaarst.”",
      "“Dan vat ik het samen: het wachten komt door drie dingen.”"
     ],
     "answer": "“Dan mijn vraag: een proef van vier weken. De rest mail ik.”",
     "close": "“Goed, ik maak deze oorzaak nog af en kom dan bij mijn vraag.”",
     "why": "Je vraag staat er, ook als je nu wordt afgebroken. Eerst de oorzaak afmaken kan als het een halve zin is, maar je loopt het risico je vraag te missen. De zwaarste oorzaak is een goede reden, alleen weet niemand nog waarvoor."
    },
    {
     "q": "Tom krijgt vijf minuten in plaats van tien. De directie moet vandaag beslissen, en zijn vraag staat op de laatste slide. Hij wil alles houden door sneller te praten. Wat raad je hem aan?",
     "hint": "Wat moet de directie vandaag gehoord hebben?",
     "options": [
      "Het probleem houden, met de grootste oorzaak en één getal",
      "De eerste helft houden, en de rest na afloop mailen",
      "Zijn vraag houden, met de sterkste reden en één getal",
      "Zijn verhaal houden, en vragen of het volgende week kan"
     ],
     "answer": "Zijn vraag houden, met de sterkste reden en één getal",
     "why": "Met de vraag, de reden en het getal kan de directie vandaag beslissen. Het probleem met een oorzaak past als ze alleen hoeven te begrijpen wat er speelt. De rest nasturen is goed, maar niet de helft waar zijn vraag in zit. Een nieuw moment vragen past als het besluit kan wachten."
    },
    {
     "q": "Je krijgt drie minuten voor een keuze tussen twee magazijnindelingen, waar nog veel vragen over zijn. Wat doe je?",
     "hint": "Kan iemand in drie minuten verantwoord kiezen? En zo niet, wat heb je dan nodig?",
     "options": [
      "Het besluit vandaag vragen en zeggen dat bijsturen later nog kan",
      "Je advies en de sterkste reden geven en een nieuw moment vragen",
      "Beide indelingen kort laten zien en vragen welke zij het beste vinden",
      "Je punt van de agenda halen tot er wel genoeg tijd voor is"
     ],
     "answer": "Je advies en de sterkste reden geven en een nieuw moment vragen",
     "why": "Ze horen waar je staat en krijgen de tijd om te kiezen. “Bijsturen kan later” haalt de druk eraf, maar een snel ja met veel open vragen komt vaak terug. Haal je alles van de agenda, dan gebruik je je drie minuten niet."
    },
    {
     "q": "Je praatje van tien minuten geeft eerst alle redenen en vraagt pas in de laatste zin iets. Halverwege zegt de voorzitter: “Rond af, je tijd is om.” Wat heeft de stuurgroep dan gehoord?",
     "hint": "Denk je verhaal in tweeën. Wat zit in de tweede helft?",
     "options": [
      "De redenen, en daaruit volgt vanzelf wat je van ze vraagt",
      "Een aanloop, maar nog niet wat je van ze nodig hebt",
      "Genoeg om ja te zeggen, want je sterkste reden kwam eerst",
      "Het begin, en de rest halen ze straks wel uit je stukken"
     ],
     "answer": "Een aanloop, maar nog niet wat je van ze nodig hebt",
     "why": "Staat de vraag achteraan, dan sneuvelt die als eerste. Voor jou volgt hij vanzelf uit je redenen, want jij weet waar je heen ging. De stuurgroep hoort redenen en moet raden: geld, mensen, een proef?"
    },
    {
     "q": "Je vraag zat al in je eerste zin. Midden in je verhaal hoor je: “Rond af.” Zet in volgorde wat je dan doet.",
     "kind": "order",
     "hint": "Eerst je lopende zin, als laatste de stilte.",
     "items": [
      "Je maakt je zin af en haalt adem",
      "Je noemt je sterkste reden",
      "Je zegt nog kort wat je vandaag nastuurt",
      "Je sluit af met je vraag en bent dan stil"
     ],
     "why": "Je reden komt vóór de rest, voor als ze je weer afbreken. Je vraag kennen ze al; nu is het je slot, en daarna zeg je niets meer."
    }
   ],
   "practice": [
    {
     "q": "Je staat zonder sleutel voor je eigen deur. De buren zijn weg en de reservesleutel ligt binnen. Je telefoon heeft nog 3 procent. Je belt je huisgenoot, die vlakbij zit. Wat zeg je?",
     "hint": "Stel dat de telefoon na je zin uitvalt. Wat gebeurt er dan?",
     "options": [
      "“Mijn telefoon valt zo uit. Kun je me bij de buren terugbellen?”",
      "“Ik sta buiten zonder sleutel. Hebben de buren er nog een van ons?”",
      "“Schrik niet, er is niets ergs. Heb je even tijd voor me?”",
      "“Ik sta buiten zonder sleutel. Kun je nu komen opendoen?”"
     ],
     "answer": "“Ik sta buiten zonder sleutel. Kun je nu komen opendoen?”",
     "why": "Valt de telefoon nu uit, dan weet je huisgenoot genoeg. “Schrik niet” is lief als je alle tijd hebt, maar hier kost het je laatste procent. Een sleutel bij de buren of daar terugbellen is slim, alleen is daar vandaag niemand."
    }
   ],
   "situation": {
    "scene": "Toolbox bij een netbeheerder. Je had tien minuten over drie dingen: vanaf maandag rijdt iedereen via de zijpoort, er is een nieuwe meldknop in de app, en de kerstpakketten komen. Er komt een storing binnen: de ploeg moet over twee minuten weg.",
    "ask": "Wat zeg je, en wat doe je met de rest?",
    "model": "“Eén ding voor nu: vanaf maandag rijd je via de zijpoort, de hoofdpoort gaat dicht. De meldknop en de kerstpakketten zet ik vanmiddag in de app. Vragen over de poort kunnen nu, de rest morgen. Dus maandag: zijpoort.”",
    "rubric": [
     "Je eerste zin is het ene ding dat niet kan wachten",
     "Je zegt waar de rest te vinden is",
     "Je laatste zin herhaalt wat ze moeten doen"
    ]
   },
   "sayIt": "Neem de eerstvolgende presentatie in je agenda en schrijf haar kernversie op een half kaartje: vraag, sterkste reden, één getal.",
   "terms": [
    {
     "term": "kernversie",
     "def": "De korte vorm die je vooraf klaar hebt: je vraag, je sterkste reden en het ene getal."
    },
    {
     "term": "uitloop",
     "def": "Een overleg duurt langer dan gepland, en daardoor krimpt jouw tijd."
    }
   ]
  }
 ],
 "setPiece": {
  "task": "Praat het MT in ongeveer anderhalve minuut bij over iets waar je nu aan werkt en waarvoor je een besluit nodig hebt. Ze weten al dat er iets te kiezen valt, dus begin met dat besluit. Vertel daarna alleen wat ze moeten weten om ja of nee te zeggen, en eindig met wat je van ze vraagt.",
  "voice": {
   "kind": "free",
   "seconds": 105,
   "measure": [
    "pauses",
    "pace",
    "phrases"
   ],
   "check": [
    "coreFirst",
    "decisionSaid",
    "clearEnd"
   ],
   "compare": "none"
  }
 }
};
