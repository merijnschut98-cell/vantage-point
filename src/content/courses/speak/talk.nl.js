// speak.talk, written by scripts/speakwire.mjs from docs/superpowers/content/drafts/speak.talk/: change it there and run the script.
export default {
 "lessons": [
  {
   "id": "speak.talk.summary",
   "gist": "Laat de ander uitpraten, geef in één zin terug wat hij zei en vraag of het klopt.",
   "title": "Eerst stil, dan samenvatten",
   "pre": [
    {
     "q": "Een collega vertelt in twee zinnen over een bestelling die misging, en is dan stil. Jij hebt al een idee, maar je weet niet of het past. Je wilt eerst horen wat hij er zelf belangrijk aan vindt. Wat doe je?",
     "hint": "Hoeveel van zijn verhaal heb je nu gehoord?",
     "options": [
      "Je geeft je idee, dan is hij er meteen van af",
      "Je vertelt dat jou vorige week hetzelfde gebeurde",
      "Je vraagt op welk moment de bestelling is binnengekomen",
      "Je wacht een paar tellen, misschien komt er nog iets"
     ],
     "answer": "Je wacht een paar tellen, misschien komt er nog iets",
     "why": "Twee zinnen zijn vaak nog maar het begin. Wacht je even, dan vertelt hij vaak uit zichzelf verder, en hoor je wat hem dwarszit. Vraag je meteen naar het moment van de bestelling, dan kies jij waar het gesprek over gaat. Je idee kan daarna nog steeds."
    }
   ],
   "parts": [
    {
     "id": "wait",
     "title": "Wacht op het tweede stuk",
     "teach": [
      "Freek, timmerman op een jachtwerf, komt naast je staan. “Dat luik past weer niet.” Hij is stil. Jij denkt: opnieuw meten.\n\nZeg het nog niet. Kijk hem aan en tel tot twee. “Het is al het derde. En ik zaag ze zelf bij, in mijn pauze.” Dat is een ander verhaal dan een scheef luik.\n\nStilte is de S uit MORE PIES. Alle letters staan in “Luisteren onder druk”, bij Projecten."
     ],
     "why": [
      "In “Stilte als instrument” zweeg je na je eigen punt. Hier maak je plaats voor het zijne. Wie de eerste zin al beantwoordt, lost soms een luik op terwijl het over een pauze ging."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "back",
     "title": "Zijn verhaal in één zin",
     "teach": [
      "Nu ben jij aan de beurt. Zeg in je eigen woorden wat je hoorde: “Er past nu al drie keer een luik niet, en jij werkt het weg in je pauze. Klopt dat?”\n\nDat is samenvatten: één zin, met zijn punt erin. De maat van het luik mag weg.\n\nMORE PIES noemt het parafraseren. In het Nederlands hoor je ook LSD: luisteren, samenvatten, doorvragen. De eerste twee doe je hier."
     ],
     "why": [
      "In vijf proeven konden sprekers slecht merken of de ander echt luisterde, en ze dachten te vaak van wel (Collins en collega’s, 2023). Aan een knik heeft Freek dus weinig. Aan jouw zin hoort hij wat er is aangekomen."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "wrong",
     "model": {
      "id": "speak.talk.summary.wrong",
      "after": 0
     },
     "title": "Ernaast zitten mag",
     "teach": [
      "“Nee, dat zagen vind ik niet erg. Maar niemand vertelt me waarom ze niet passen.”\n\nJe zat ernaast, en nu weet je het. Geef ook dit terug: “Ah, je wilt weten hoe het komt.” Sorry zeggen hoeft niet.\n\nHier gaat het vaker mis:\n1. Je zegt iets wat hij niet zei. “Dus de tekening deugt niet.” Dat is jouw conclusie.\n2. Je herhaalt alles letterlijk, als een papegaai.\n3. Je vraagt “klopt dat?” en praat zelf door."
     ],
     "why": [
      "Een samenvatting die niet klopt, kan hij verbeteren. Bij een knik die niet klopt, loopt hij weg, en niemand weet dat je hem verkeerd begreep."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Wilma doet de inkoop op de werf. “Het zeildoek komt drie weken later.”\n\nJe eerste idee: “Kun je geen andere zeilmaker bellen?”\n\nWat je doet: je wacht. Wilma schuift met haar telefoon. “En ik moet het de klant vertellen. Alweer.”\n\nNu vat je samen: “Het doek is te laat, en jij brengt voor de tweede keer slecht nieuws. Klopt dat?”\n\n“De derde keer,” zegt Wilma. “Mag ik het gesprek even op jou oefenen?”\n\nEen andere zeilmaker had ze vanochtend al gebeld, blijkt later."
     },
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Eén keer horen",
     "teach": [
      "Nu een ronde Luister en antwoord. Je hoort een paar zinnen en daarna een vraag. De tekst blijft verborgen, dus kijk gerust weg van je scherm.\n\nGeef eerst antwoord op de vraag. Vat daarna in één zin samen wat je hoorde, alsof de spreker tegenover je zit. Sluit af met “Klopt dat?”"
     ],
     "why": [
      "Je krijgt de zinnen één keer, net als bij het koffieapparaat. Miste je een stuk, zeg dat dan gewoon: “Het laatste heb ik gemist. Wat zei je?” Dat is beter dan een samenvatting die je erbij verzint."
     ],
     "drill": {
      "id": "listen",
      "promptId": "listen:l03"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Freek heeft iets te vertellen",
     "teach": [
      "Tik op “Laat horen” en kijk weg, zodat je moet luisteren in plaats van lezen. Wacht twee tellen. Geef dan in één zin terug wat Freek zei, en vraag of het klopt. Geen oplossing, geen eigen verhaal.\n\nDaarna zegt hij nog iets. Geef ook dat terug, in een nieuwe zin."
     ],
     "why": [
      "De tweede keer is de moeilijkste. Je had net een mooie zin, en nu moet je opnieuw luisteren."
     ],
     "voice": {
      "kind": "reply",
      "lines": [
       "Ik heb een uur voor de lijmkamer gestaan. Deur op slot, en de sleutel lag bij iemand thuis.",
       "Ja, zoiets. Al kan dat uur me niet zoveel schelen. Maar de lijm was al aangemaakt, en die kon zo de bak in."
      ],
      "earFirst": true,
      "after": "Eerst een uur wachten voor een dichte deur, met de sleutel bij iemand thuis. Daarna zijn echte punt: niet dat uur, maar de lijm die al was aangemaakt en weg kon.",
      "seconds": 45,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "twoCounts"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat je na een goede samenvatting kunt horen: “Ja. En weet je wat ook nog is?”",
   "recall": [
    {
     "q": "Wilma van de botenwerf komt bij je binnen. “De lak is afgekeurd.” Ze bladert in haar papieren, op zoek naar iets wat ze je wil laten zien. Je wilt eerst haar hele verhaal kennen. Wat doe je nu?",
     "hint": "Kijk naar wat ze met die papieren doet.",
     "options": [
      "Je zegt wie er over de lak gaat, dan kan ze die bellen",
      "Je vraagt hoeveel boten er met die lak zijn gedaan",
      "Je kijkt haar aan en wacht tot ze het gevonden heeft",
      "Je vat het samen: “De lak is afgekeurd. Klopt dat?”"
     ],
     "answer": "Je kijkt haar aan en wacht tot ze het gevonden heeft",
     "why": "Ze zoekt nog iets, dus haar verhaal is niet af. Als jij nu praat, hoor je misschien nooit wat ze wilde laten zien. Vragen hoeveel boten het zijn en samenvatten zijn goed voor straks. Met een naam om te bellen los je iets op wat je nog maar half kent."
    },
    {
     "q": "Een zeilmaker vertelt: “Ik krijg de maten per mail, per app en op een briefje. Gisteren sneed ik een zeil op de oude maat.” Welke samenvatting geeft terug wat hij zei?",
     "hint": "Leg elke zin naast zijn woorden. Mis je iets, of staat er iets te veel?",
     "options": [
      "“Je krijgt de maten op drie manieren, en nu ging er een zeil mis. Klopt dat?”",
      "“Je wilt de maten voortaan op één vaste plek kunnen vinden. Klopt dat?”",
      "“Gisteren is er een zeil gesneden op een maat die niet meer gold. Klopt dat?”",
      "“Ze sturen je maten zonder na te gaan of het de goede zijn. Klopt dat?”"
     ],
     "answer": "“Je krijgt de maten op drie manieren, en nu ging er een zeil mis. Klopt dat?”",
     "why": "De drie manieren en het zeil horen bij elkaar: dat is zijn punt. “Op één vaste plek” is een goed idee, maar het is jouw idee. Met alleen het verkeerde zeil ben je kwijt hoe het zover kwam."
    },
    {
     "q": "Een schilder zegt: “De nieuwe kwasten zijn prima. Alleen verliezen ze na een dag haren, en die pluk ik dan uit de lak.” Welke samenvattingen zeggen iets wat hij níét zei? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Zoek bij elke zin de woorden van de schilder waar hij op steunt.",
     "options": [
      "“Na een dag sta je haren uit de lak te plukken.”",
      "“Je wilt de oude kwasten terug.”",
      "“De kwasten werken goed, maar niet langer dan een dag.”",
      "“De inkoper heeft op de prijs gelet.”",
      "“Je komt tijd tekort voor het lakwerk.”"
     ],
     "answers": [
      "“Je wilt de oude kwasten terug.”",
      "“De inkoper heeft op de prijs gelet.”",
      "“Je komt tijd tekort voor het lakwerk.”"
     ],
     "why": "Deze drie kunnen best waar zijn, maar je hebt ze er zelf bij bedacht. Misschien wil hij helemaal geen oude kwasten, en vindt hij plukken rustgevend. Wil je het weten, vraag het hem dan."
    },
    {
     "q": "Je vat samen: “Je vindt het overleg te lang. Klopt dat?” Freek schudt zijn hoofd. “De tijd is goed. Ik hoor alleen nooit wat ermee gebeurt.” Hoe hij het wel wil, zei hij niet. Wat zeg je?",
     "hint": "Hij heeft je net iets nieuws verteld. Wat doe je met zo’n stuk?",
     "options": [
      "“Sorry, verkeerd begrepen. Vertel het nog eens vanaf het begin.”",
      "“Dus er wordt genoeg besproken, en daarna hoor jij niets meer.”",
      "“Goed punt. Ik kan na het overleg best een kort verslag sturen.”",
      "“Toch hoor ik van anderen dat het best wat korter zou mogen.”"
     ],
     "answer": "“Dus er wordt genoeg besproken, en daarna hoor jij niets meer.”",
     "why": "Hij verbeterde je, en jij laat horen dat het nu wel binnen is. Een verslag kan een prima oplossing zijn, maar je weet nog niet of hij papier wil of een antwoord. Opnieuw beginnen hoeft niet: het belangrijkste heb je net gehoord."
    },
    {
     "q": "Een collega vertelt over een klant. Halverwege dacht jij aan je eigen planning, dus het laatste stuk heb je niet gehoord. Hij kijkt je aan. Je wilt hem straks met die klant kunnen helpen. Wat zeg je?",
     "hint": "Welke zin kun je zeggen zonder te gokken of te doen alsof?",
     "options": [
      "“Heel herkenbaar. En hoe is het daarna verdergegaan?”",
      "“Je hebt een lastige klant, zo te horen. Klopt dat?”",
      "“Wat een verhaal. Daar moet ik zo nog even over nadenken.”",
      "“Ik was het laatste stuk even kwijt. Wat deed die klant?”"
     ],
     "answer": "“Ik was het laatste stuk even kwijt. Wat deed die klant?”",
     "why": "Het kost je één eerlijke zin, en je krijgt het stuk dat je mist. Een samenvatting op goed geluk lijkt op luisteren. Maar zegt hij “ja hoor”, dan weet jij nog steeds niet wat er gebeurde."
    },
    {
     "q": "Freek vertelt vijf minuten over één klant: eerst wilde die eiken, toen teak, nu toch weer eiken. “En vrijdag moet het gewoon af.” Je wilt laten horen dat je zijn hele probleem hebt begrepen. Wat is de beste samenvatting?",
     "kind": "best",
     "hint": "Welke zin zou Freek zelf op een briefje zetten?",
     "options": [
      "“Het hout is twee keer veranderd, maar het moet nog steeds vrijdag af. Klopt dat?”",
      "“De klant koos eerst eiken, daarna teak en nu weer eiken hout. Klopt dat?”",
      "“Je hebt een klant die zelf niet goed weet welk hout hij wil. Klopt dat?”",
      "“Je denkt dat je het vrijdag niet meer gaat redden. Klopt dat?”"
     ],
     "answer": "“Het hout is twee keer veranderd, maar het moet nog steeds vrijdag af. Klopt dat?”",
     "close": "“De klant koos eerst eiken, daarna teak en nu weer eiken hout. Klopt dat?”",
     "why": "Zijn probleem is dat het hout wisselt en de datum niet, en deze zin noemt allebei. De houtsoorten op een rij zijn handig als je de bestelling wilt nalopen, maar dan mist de vrijdag. Dat hij het niet redt of dat de klant niets weet, zei hij niet."
    }
   ],
   "practice": [
    {
     "q": "De bakker moppert: “Die kassa weer.” Zet het gesprek dat volgt in de goede volgorde.",
     "kind": "order",
     "hint": "Waar hoor je iets verbeteren, en wat moet daar dus voor zitten?",
     "items": [
      "Je luistert tot hij klaar is met mopperen",
      "“Je kassa is kapot, en nu reken je alles uit je hoofd. Klopt dat?”",
      "“Rekenen doet hij nog. Alleen de bon komt er niet meer uit.”",
      "“Ah, en wie een bon wil, krijgt hem van jou met de pen.”"
     ],
     "why": "Eerst luisteren, dan samenvatten. Je zat er half naast, de bakker verbetert je, en je geeft het nieuwe stuk terug. Zo kom je achter de pen. En achter een croissant, als je geluk hebt."
    }
   ],
   "situation": {
    "scene": "De jachtwerf, vijf uur. Wilma leunt tegen je tafel. “De mast ligt nog in Harlingen. De vrachtwagen is te kort.” Ze kijkt naar buiten, waar de boot staat. Dan zegt ze: “En morgen komt de klant kijken.”",
    "ask": "Wat doe je na haar eerste twee zinnen? En wat zeg je na de laatste?",
    "model": "Na haar eerste twee zinnen wacht ik, want ze kijkt naar de boot en is nog niet klaar. Daarna: “De mast kan niet op tijd hierheen, en morgen staat de klant voor een boot zonder mast. Klopt dat?”",
    "rubric": [
     "Je wachtte in plaats van over de vrachtwagen te beginnen",
     "De mast en de klant zitten allebei in je zin",
     "Je oplossing en je oordeel zitten er niet in"
    ]
   },
   "sayIt": "Zet een podcast of een interview op en luister één minuut. Zet hem op pauze en zeg in één zin wat de spreker bedoelde. Speel de minuut nog eens af: klopte het?",
   "terms": [
    {
     "term": "samenvatten",
     "def": "In één zin en in je eigen woorden teruggeven wat de ander zei, en vragen of het klopt."
    },
    {
     "term": "LSD",
     "def": "Luisteren, samenvatten, doorvragen. Een geheugensteun uit Nederlandse trainingen."
    }
   ]
  },
  {
   "id": "speak.talk.feeling",
   "gist": "Hoor ook wat het met iemand doet, en zeg dat in een paar woorden die hij kan verbeteren.",
   "title": "Het gevoel teruggeven",
   "pre": [
    {
     "q": "Een operator zegt: “Zo. Eindelijk doet dat rotding het weer.” Je hebt goed nieuws gehoord. Wat heb je nog meer gehoord?",
     "hint": "Haal het nieuws uit zijn zin. Welke woorden blijven er over?",
     "options": [
      "Dat hij een andere machine wil",
      "Dat het hem moeite heeft gekost",
      "Dat hij niet weet wat er stuk was",
      "Dat hij boos is op jou om de machine"
     ],
     "answer": "Dat het hem moeite heeft gekost",
     "why": "“Eindelijk” en “rotding” zeg je niet over iets wat vanzelf ging. Of hij een andere machine wil of boos op jou is, weet je niet: daar zei hij niets over."
    }
   ],
   "parts": [
    {
     "id": "two",
     "model": {
      "id": "speak.talk.feeling.two",
      "after": 0
     },
     "title": "Twee boodschappen in één zin",
     "teach": [
      "Gerrit, operator in een chipsfabriek, zegt: “De snijmachine is gemaakt.” Of hij zegt: “Nou, die ellendige snijmachine is dan toch gemaakt.”\n\nHet nieuws is hetzelfde. Toch weet je bij de tweede zin meer. Een boodschap heeft vaak twee helften, inhoud en gevoel: wat er gebeurde, en wat het met hem doet.\n\nZeg je alleen “Mooi, dan kunnen we door”, dan blijft de helft liggen waar hij net zijn best op deed."
     ],
     "why": [
      "Het idee is van Carl Rogers en Richard Farson, in hun tekst “Active Listening” uit 1957. Bij hen was het een draaibank, en “Blij dat het erop zit, hè?” was wat de baas kon zeggen."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "name",
     "title": "Zeg wat je hoort",
     "teach": [
      "Bij samenvatten geef je de inhoud terug. Nu doe je de andere helft: “Je klinkt er helemaal klaar mee.” “Dat was een lange nacht, zo te horen.”\n\nGevoel teruggeven doe je in een paar woorden, en daarna ben je stil. MORE PIES noemt het reflecteren.\n\nZeg het als iets wat jij hoort. “Je klinkt…” kan hij verbeteren. “Jij bent boos” kan hij alleen toegeven of ontkennen, en dat laatste is makkelijker."
     ],
     "why": [
      "In een proef met 115 studenten voelden mensen zich na actief luisteren beter begrepen dan na advies (Weger en collega’s, 2014), al waren ze over het gesprek niet tevredener. Advies mag dus best, alleen liever niet als eerste."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "size",
     "title": "Maak het niet kleiner",
     "teach": [
      "“Drie keer heb ik het gemeld. Drie keer!” Gerrit slaat met zijn hand op de band. Jij zegt: “Een beetje vervelend, hè?”\n\nHij hoort nu dat je er niets van snapt. Kies een woord dat even groot is als wat je hoort: “Je bent het zat.”\n\nOverdrijven kan ook. Wie “ik baal een beetje” zegt, zit niet te wachten op “wat vreselijk voor je”. Twijfel je, pak dan in elk geval niet het vrolijkste woord."
     ],
     "why": [
      "In zes studies kreeg wie een gevoel benoemde meer vertrouwen dan wie erover zweeg. Zag iemand een rot gevoel voor een goed gevoel aan, dan viel dat voordeel weg (Yu en collega’s, 2021). Het ging vooral om filmpjes met acteurs."
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "sense",
     "title": "Logisch, vanaf zijn plek",
     "teach": [
      "Daarna past er vaak nog één zin bij: waarom het hem raakt. “Logisch, jij staat er elke nacht naast.” Dat is empathie: je laat merken dat je het vanaf zijn plek kunt zien.\n\nGelijk geven is iets anders. Je mag de machine prima vinden en zijn ergernis toch snappen.\n\nLaat nog even weg: “Ik weet precies hoe je je voelt”, want dat weet je niet. En je oplossing. Die mag zodra hij erom vraagt, of als hij is uitgepraat."
     ],
     "why": [
      "Uit de praktijk: een oplossing is aardig bedoeld, maar zegt ook dat het gesprek klaar is. Wie nog midden in zijn verhaal zit, legt je dan uit waarom het niet werkt."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Je komt met je map de chipsfabriek in. Gerrit kijkt ernaar. “Weer een project. Over een jaar ben jij weg, en dan staat alles hier zoals het stond.”\n\nJe eerste idee: “Deze keer wordt het echt anders.”\n\nWat je zegt: “Je hebt dit vaker zien komen en gaan, en je bent er klaar mee.”\n\n“Vier keer. De vorige had ook zo’n map.”\n\n“Logisch dat je niet staat te juichen. Jij blijft hier, ik niet.”\n\nGerrit pakt een zak chips van de band en houdt hem je voor. “Nou, vraag maar.”"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Na de nachtdienst",
     "teach": [
      "Zeven uur ’s ochtends. Gerrit komt uit de nachtdienst en jij loopt hem tegen het lijf. Tik op “Laat horen”, kijk weg en luister.\n\nZeg in één of twee zinnen wat het met hem doet. Eventueel waarom je dat snapt. Dan ben je stil. Hij praat verder. Luister of je woord paste, en geef terug wat je nu hoort."
     ],
     "why": [
      "Je zult zin krijgen om te helpen, of om uit te leggen waarom iemand iets vroeg. Merk dat op, en laat het even zitten."
     ],
     "voice": {
      "kind": "reply",
      "lines": [
       "Twee zieken, de oven eruit, en ik in mijn eentje. En wat vragen ze vanochtend? Waarom de aantallen zo laag zijn.",
       "Ja, nou. Dat werk, daar red ik me wel mee. Maar er was niemand die vroeg hoe het ging. Alleen naar dat getal."
      ],
      "earFirst": true,
      "after": "Eerst: twee zieken, de oven eruit, alles alleen gedaan, en dan een vraag over de aantallen. Daarna wat het met hem deed: het werk lukte wel, maar niemand vroeg hoe het ging.",
      "seconds": 45,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "noFix"
      ],
      "compare": "none"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "Wat je kunt horen als je woord past: niets. En dan, na een tel: “Ja. Precies dat.”",
   "recall": [
    {
     "q": "Vier collega’s zeggen iets over hun werk. Wat hoor je erbij? Koppel.",
     "kind": "match",
     "hint": "Lees ze hardop, met de toon die erbij past.",
     "pairs": [
      [
       "“Hè hè. De oven doet het weer.”",
       "Opluchting"
      ],
      [
       "“Prima hoor. Regelen jullie het maar.”",
       "Hij haakt af"
      ],
      [
       "“Wie heeft dít nou weer bedacht?”",
       "Ergernis"
      ],
      [
       "“Morgen sta ik voor het eerst alleen aan de lijn.”",
       "Spanning"
      ]
     ],
     "why": "“Prima hoor” is de verraderlijke: de inhoud is ja, en de rest van de zin loopt de deur uit. Zeker weten doe je het nooit. Daarom zeg je straks wat je hoort, en niet wat hij voelt."
    },
    {
     "q": "Een inpakker zegt: “Vier keer heb ik die machine nu ingesteld. Vier keer. En nog scheurt elke zak.” Jij wilt teruggeven wat het met hem doet. Welke zin doet dat?",
     "hint": "Waar gaat elke zin over: de zakken, jou, of hem?",
     "options": [
      "“Dus vier keer ingesteld, en de zakken scheuren nog.”",
      "“Vervelend. Heb je al naar de temperatuur van de naad gekeken?”",
      "“Je klinkt alsof je dat ding het liefst uit het raam gooit.”",
      "“Dat had ik ook eens, met een printer. Je wordt gek van zo’n machine.”"
     ],
     "answer": "“Je klinkt alsof je dat ding het liefst uit het raam gooit.”",
     "why": "Deze gaat over hem, en is ongeveer zo groot als wat hij zei. “Dus vier keer ingesteld” vat keurig samen, maar dat is de inhoud. Bij de printer gaat het ineens over jou, hoe goed je het ook bedoelt."
    },
    {
     "q": "Een collega zegt: “Het MT koos het andere plan. Kan gebeuren.” Ze vouwt haar tekening heel klein op. Je denkt dat ze ervan baalt, maar zeker weet je het niet. Wat zeg je?",
     "hint": "Stel dat je ernaast zit. Bij welke zin kan ze dat makkelijk zeggen?",
     "options": [
      "“Fijn dat je er zo nuchter onder blijft. Dat kan niet iedereen.”",
      "“Je bent teleurgesteld. Dat zie ik aan hoe je die tekening opvouwt.”",
      "“Volgende keer kiezen ze vast voor jouw plan, dat was echt goed.”",
      "“Dat klinkt alsof je er echt op had gehoopt. Of valt het mee?”"
     ],
     "answer": "“Dat klinkt alsof je er echt op had gehoopt. Of valt het mee?”",
     "why": "Ze kan nu ja zeggen, of “nee hoor, ik zag het aankomen”. “Je bent teleurgesteld” is misschien raak, maar je vertelt haar wat ze voelt en hoe je haar betrapt hebt. Met “nuchter” geloof je haar woorden en mis je de tekening."
    },
    {
     "q": "Een collega werkte drie maanden aan een poster en zegt met trillende stem: “Mijn naam is er afgehaald.” Welk antwoord past bij hoe hard dit hem raakt?",
     "hint": "Leg de zinnen op volgorde van klein naar groot.",
     "options": [
      "“Dat is best wel jammer voor je, hè?”",
      "“Dat komt hard aan, zo te horen.”",
      "“Wat een ramp. Je bent er kapot van.”",
      "“Maar de poster zelf is mooi geworden, toch?”"
     ],
     "answer": "“Dat komt hard aan, zo te horen.”",
     "why": "Een trillende stem is meer dan “best wel jammer”. Van een ramp moet hij jou weer gaan geruststellen. En dat de poster mooi is, klopt vast, maar dan doe je alsof je die stem niet hoorde."
    },
    {
     "q": "Een chauffeur moppert: “Elf jaar rijd ik hier. En nu vertelt een schermpje me waar ik heen moet.” Jij vindt dat scherm een goed idee. Welke zinnen tonen begrip en zijn ook eerlijk? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Welke zinnen kun je menen, terwijl je dat scherm toch goed vindt?",
     "options": [
      "“Logisch dat dat steekt. Jij weet hier alles blind te vinden.”",
      "“Je hebt gelijk. Zo’n scherm is hier nergens voor nodig.”",
      "“Ik weet precies hoe je je nu voelt.”",
      "“Na elf jaar kan dat voelen alsof iemand je niet vertrouwt.”",
      "“Voor nieuwe chauffeurs is het anders wel heel handig.”"
     ],
     "answers": [
      "“Logisch dat dat steekt. Jij weet hier alles blind te vinden.”",
      "“Na elf jaar kan dat voelen alsof iemand je niet vertrouwt.”"
     ],
     "why": "Beide zinnen kijken vanaf zijn stoel, en over het scherm zeg je niets. “Je hebt gelijk” zou je niet menen. Dat het handig is voor nieuwe chauffeurs klopt wel, maar dan verdedig je het scherm al voordat hij is uitgepraat."
    },
    {
     "q": "Een collega gooit haar tas neer. “Ik had vrijdag vrij gevraagd, voor het diploma van mijn dochter. Sta ik toch op het rooster.” Jij maakt het rooster niet. Wat is de beste eerste zin om te tonen dat je haar snapt?",
     "kind": "best",
     "hint": "Eén zin zegt wat er gebeurde. Welke zegt ook waarom die tas zo hard neerkwam?",
     "options": [
      "“Je had vrij gevraagd, en toch sta je op het rooster. Klopt dat?”",
      "“Zal ik eens rondvragen wie er vrijdag met je zou kunnen ruilen?”",
      "“Daar wil je natuurlijk bij zijn. Je klinkt er goed kwaad over.”",
      "“Dat is hier vaker zo. Je moet het eigenlijk twee keer vragen.”"
     ],
     "answer": "“Daar wil je natuurlijk bij zijn. Je klinkt er goed kwaad over.”",
     "close": "“Je had vrij gevraagd, en toch sta je op het rooster. Klopt dat?”",
     "why": "De tas en het diploma zijn hier het verhaal, en die zitten erin. “Je had vrij gevraagd” is een nette samenvatting; had ze het rustig verteld, dan was die prima geweest. Rondvragen kan over twee minuten, als ze dat wil."
    }
   ],
   "practice": [
    {
     "q": "Je neefje van zes laat zijn ijsje vallen, na één hap. Zijn lip begint te trillen. Met welke zin geef je terug wat je ziet?",
     "hint": "Hoe groot is dit ijsje, als je zes bent?",
     "options": [
      "“O nee. En je was nog maar net begonnen.”",
      "“Kom maar, dan halen we een nieuwe voor je.”",
      "“Gelukkig was het maar een klein ijsje.”",
      "“Volgende keer met twee handen, hè?”"
     ],
     "answer": "“O nee. En je was nog maar net begonnen.”",
     "why": "Dat is precies het drama. Een nieuw ijsje is een uitstekende oplossing, zodra hij is uitgehuild. Bij “maar een klein ijsje” maak je het kleiner dan het voor hem is. En die twee handen onthoudt hij nu toch niet."
    }
   ],
   "situation": {
    "scene": "De kantine van de chipsfabriek. Een monteur gooit zijn handschoenen op tafel. “Om acht uur werd de nieuwe schilmachine gebracht. Om negen uur vroeg de eerste waarom hij nog niet draaide.”",
    "ask": "Wat zeg je, in twee zinnen?",
    "model": "“Een uur, en dan al vragen waar hij blijft. Je klinkt er flink pissig van, en dat snap ik: jij weet hoeveel er nog aan vastzit.”",
    "rubric": [
     "Je zegt wat het met hem doet, in een woord dat groot genoeg is",
     "Hij kan je verbeteren: het klinkt als iets wat jij hoort",
     "Je geeft geen raad en je verdedigt niemand"
    ]
   },
   "sayIt": "Denk aan iemand die deze week mopperde of juist straalde. Wat hoorde je onder zijn woorden? Zeg hardop de zin die je had kunnen teruggeven.",
   "terms": [
    {
     "term": "inhoud en gevoel",
     "def": "De twee helften van een boodschap: wat er gebeurde, en wat het met de spreker doet."
    },
    {
     "term": "gevoel teruggeven",
     "def": "In een paar woorden zeggen wat je bij de ander hoort, zo dat hij je kan verbeteren."
    }
   ]
  },
  {
   "id": "speak.talk.worry",
   "gist": "Kies of je op de inhoud, het gevoel of de zorg eronder antwoordt, en vraag naar die zorg in plaats van hem te raden.",
   "title": "De zorg achter het bezwaar",
   "pre": [
    {
     "q": "Je wilt een proef starten. Een teamleider heeft een bezwaar, en jij lost het op. Meteen komt er een nieuw bezwaar. Dat los je ook op. Nu komt het derde. Wat is het slimste om te doen?",
     "hint": "Wat leverde het oplossen je tot nu toe op?",
     "options": [
      "Je lost ook het derde op, dan zijn ze een keer op",
      "Je vraagt wat er voor hem niet mag misgaan bij deze proef",
      "Je zegt dat hij volgens jou gewoon niet wil meedoen",
      "Je noemt nog eens rustig wat de proef hem oplevert"
     ],
     "answer": "Je vraagt wat er voor hem niet mag misgaan bij deze proef",
     "why": "Twee goede antwoorden hielpen niet, dus het gaat waarschijnlijk om iets wat hij nog niet noemde. Met een open vraag kan hij dat alsnog zeggen. Dat hij niet wil meedoen, is een gok, en geen aardige."
    }
   ],
   "parts": [
    {
     "id": "mood",
     "title": "Hoe staat het gesprek ervoor?",
     "teach": [
      "Rianne leidt een werkplaats voor brandweerwagens. Vorige week praatte ze honderduit. Vandaag krijg je “Prima.” “Kan.” “Zie maar.”\n\nDat is de stemming: open, voorzichtig of verhit. De M van Mood in MORE PIES. Vergelijk haar met hoe ze anders is, niet met een lijstje uit een boek. Armen over elkaar? Misschien heeft ze het koud.\n\nMerk je verschil, zeg het dan luchtig: “Je bent korter dan vorige week. Zit er iets, of heb je haast?”"
     ],
     "why": [
      "Je hoort wel eens dat 93 procent van een boodschap lichaamstaal en toon is, en dat klopt niet. Onderzoeker Albert Mehrabian schrijft zelf dat zijn getallen alleen gelden bij praten over gevoelens of houdingen. Haar woorden tellen dus gewoon mee."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "choose",
     "title": "Drie dingen om op te antwoorden",
     "teach": [
      "Rianne zegt iets over je voorstel. Waar antwoord je op?\n\nZe wil iets weten en vraagt het rustig: geef antwoord. Niet achter elke vraag zit een drama.\nHet zit haar hoog: ze praat harder, of zegt het voor de derde keer. Geef eerst het gevoel terug.\nJe gaf een goed antwoord, en er komt een nieuw bezwaar. En nog een. Dan is er vaak een zorg eronder: iets wat ze kwijt kan raken, en wat ze nog niet noemde."
     ],
     "why": [
      "Uit de praktijk: wie op elk bezwaar een antwoord heeft, wint drie keer en krijgt toch geen ja. Wie bij elke vraag naar een zorg zoekt, is vermoeiend. Daarom kijk je eerst welke van de drie het is."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "under",
     "model": {
      "id": "speak.talk.worry.under",
      "after": 0
     },
     "title": "Vraag ernaar, raad niet",
     "teach": [
      "“Jij bent bang dat je monteurs worden afgerekend.” Misschien klopt het. Maar je vertelt Rianne nu wat zij denkt.\n\nVraag liever één laag dieper. MORE PIES noemt dat inquiry: “Stel dat het bord er hangt. Wat mag er dan niet gebeuren?” Heb je een vermoeden, leg het dan als vraag op tafel: “Speelt het mee dat iedereen de vertraging ziet?”\n\nEn dan stil. Wat er komt, geef je terug. Over je bord praat je daarna."
     ],
     "why": [
      "In 25 proeven werden mensen niet beter in raden door zich in de ander te verplaatsen. Wat wel hielp, in de laatste proef, met stellen: het de ander vragen (Eyal en collega’s, 2018)."
     ],
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "leave",
     "title": "Wanneer je het laat liggen",
     "teach": [
      "Vraag niet door als:\n1. er mensen bij staan die het niet hoeven te horen. “Zullen we hier straks samen op terugkomen?”\n2. het over thuis of gezondheid gaat. Vraag hoe het is, en laat haar bepalen hoeveel ze vertelt.\n3. ze nee zegt. “Daar wil ik het niet over hebben” is een antwoord.\n4. jij zo weg moet. Wie iets openmaakt, moet ook kunnen blijven zitten.\n\nSoms is geen tijd gewoon geen tijd. In “Als de klant zich verzet tegen je advies”, bij Projecten, lees je meer vormen."
     ],
     "why": [
      "Een zorg vertel je aan iemand die er netjes mee omgaat. Haal je hem eruit waar haar monteurs bij staan, dan hoor je er de volgende keer geen meer."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. De directeur wil elke donderdag een rondje door de werkplaats lopen. Rianne: “Donderdag? Dan staat alles hier overhoop.” Jij stelt vrijdag voor.\n\n“Vrijdag is ook niks. Dan halen ze de wagens op.” Maandag dan? “Hij loopt toch altijd zo snel door.”\n\nTwee monteurs staan ernaast een slang op te rollen. Heel langzaam.",
      "ask": "Wat maak je hieruit op? Wat zeg je nu, en wat straks?",
      "reveal": "Drie dagen, drie bezwaren: de dag is het punt niet. En die monteurs luisteren mee.\n\nNu: “We laten de dag even open. Loop je mee naar de koffie?”\n\nStraks: “Stel dat hij hier rondloopt. Wat mag er dan niet gebeuren?” Rianne roert lang. “Dat hij een monteur iets vraagt wat ik had moeten weten.”\n\n“Je wilt niet dat je het via hem hoort.” Ze knikt. Daar valt iets op te bedenken: hij stelt zijn vragen eerst aan haar.\n\nWat je niet deed: zeggen dat ze bang voor hem is."
     },
     "ask": [
      "r4",
      "c0"
     ]
    },
    {
     "id": "reply",
     "title": "Drie keer Rianne",
     "teach": [
      "Je legt Rianne een voorstel voor. De feiten blijven in beeld.\n\nZe zegt drie dingen, en ze vragen niet alle drie hetzelfde van je. Laat elke zin horen, wacht even en kies: antwoord geven, teruggeven wat je hoort, of één laag dieper vragen.\n\nHoor je iets waar jij niet over gaat, beloof dan niets. Teruggeven kan altijd."
     ],
     "why": [
      "De derde zin is de reden dat je de eerste twee niet wilde winnen."
     ],
     "voice": {
      "kind": "reply",
      "text": "Jouw voorstel: monteurs schrijven op één lijst wat ze aan een wagen deden. Kost twee minuten per wagen. De lijst hangt bij Rianne in de werkplaats.",
      "lines": [
       "Nog een lijst? Hoeveel tijd kost dat dan, per wagen?",
       "Ja, zo begint het altijd. Twee minuten hier, twee minuten daar. Vorige maand kwamen er ook al drie formulieren bij. Drie!",
       "Ja. En weet je wat het ook is? Als er straks iets mis is met een wagen, hangt daar een lijst. Met de naam van mijn monteur erop."
      ],
      "earFirst": true,
      "after": "Eén: een gewone vraag, met een gewoon antwoord. Twee: het gevoel dat er steeds iets bij komt. Drie: de zorg dat haar monteur straks de schuld krijgt, omdat zijn naam op de lijst staat.",
      "seconds": 75,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "noFix",
       "twoCounts"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c1"
     ]
    }
   ],
   "said": "Wat je kunt horen als je goed vroeg: “Nou, als je het zo vraagt…”",
   "recall": [
    {
     "q": "Een monteur maakt altijd overal grapjes over. Vandaag zegt hij alleen “oké” en “goed”. Zijn armen heeft hij over elkaar, zoals elke dag. Wat doe je?",
     "hint": "Wat is er vandaag anders dan gisteren?",
     "options": [
      "Je houdt het kort, want zijn armen zijn dicht",
      "Je gaat door met het plan, want hij zegt “oké”",
      "Je zegt sorry, want hij is boos op je",
      "Je vraagt of er iets is, want de grapjes zijn weg"
     ],
     "answer": "Je vraagt of er iets is, want de grapjes zijn weg",
     "why": "Zijn armen zitten altijd zo, dus daar valt niets aan af te lezen. De grapjes zijn wél anders. Wat het betekent, weet je nog niet: boos op jou is maar één van de mogelijkheden. Daarom vraag je het."
    },
    {
     "q": "Je vertelt een teamleider over je plan voor een gedeelde planning. Hij pakt een pen en vraagt: “Wie houdt die straks bij?” Dat gaat de planner doen, elke vrijdag. Wat zeg je?",
     "hint": "Wat hoor je hier, behalve een vraag?",
     "options": [
      "“De planner. Hij loopt hem elke vrijdag na.”",
      "“Ben je bang dat jij het straks moet doen?”",
      "“Goede vraag. Wat is je zorg bij zo’n planning?”",
      "“Daar kom ik zo op. Eerst nog even de planning.”"
     ],
     "answer": "“De planner. Hij loopt hem elke vrijdag na.”",
     "why": "Hij wil iets weten en pakt er een pen bij: geef hem het antwoord. Vragen naar zijn zorg klinkt belangstellend, maar zo wordt een gewone vraag een onderzoek. Komt er na elk antwoord een nieuw bezwaar, dan zit er waarschijnlijk wel iets onder en kun je het alsnog vragen."
    },
    {
     "q": "Een teamleider vindt je proef een goed idee. Toch schuift hij de start voor de derde keer op: eerst een vakantie, toen een audit, nu de verhuizing van een kast. Jullie zitten met z’n tweeën. Welke zin brengt je het verst?",
     "hint": "Heeft hij een probleem met de datum?",
     "options": [
      "“Welke week komt je wel uit? Dan zetten we hem nu meteen vast.”",
      "“Volgens mij durf je het nog niet goed aan. Dat is echt niet erg, hoor.”",
      "“Stel, we beginnen maandag. Wat zou er dan voor jou mis kunnen gaan?”",
      "“Die kast staat er in een uur. Daar hoeven we niet op te wachten.”"
     ],
     "answer": "“Stel, we beginnen maandag. Wat zou er dan voor jou mis kunnen gaan?”",
     "why": "Drie redenen in drie weken: de datum is het punt waarschijnlijk niet. Een week vastzetten klinkt daadkrachtig, en over een week hoor je reden vier. “Je durft het niet aan” kan kloppen, maar dan gaat hij uitleggen dat hij heus wel durft."
    },
    {
     "q": "In een magazijn krijgt elk onderdeel een vaste plek. “Mijn mensen vinden alles blind,” zegt de chef. Jij zegt dat een invaller het straks ook kan vinden. Hij wordt stil. “Tja. Twintig jaar.” Welke uitleg past daar het beste bij?",
     "kind": "best",
     "hint": "Op welk woord van jou werd hij stil?",
     "options": [
      "Dat de invaller onderdelen straks op de verkeerde plek legt",
      "Dat wat zij in twintig jaar leerden straks niet meer telt",
      "Dat het werk straks langer duurt, omdat iedereen moet wennen",
      "Dat jij vindt dat zijn mensen nu te lang moeten zoeken"
     ],
     "answer": "Dat wat zij in twintig jaar leerden straks niet meer telt",
     "close": "Dat het werk straks langer duurt, omdat iedereen moet wennen",
     "why": "Eerst de invaller, toen de stilte, toen “twintig jaar”. Is hij bang voor rommel of voor het wennen, dan hoeft hij niet over die twintig jaar te beginnen. En over zoeken zei jij niets. Het blijft een vermoeden. Vraag dus: “Speelt het mee dat iedereen het straks kan?”"
    },
    {
     "q": "Overleg met zes mensen. Je vraagt een collega naar haar deel van het plan. “Ik heb thuis even andere dingen aan mijn hoofd.” Ze kijkt naar haar handen. Haar deel kan tot morgen wachten. Je wilt haar niet in verlegenheid brengen. Wat zeg je?",
     "hint": "Wie zitten er allemaal aan tafel?",
     "options": [
      "“Dat klinkt zwaar. Wil je ons vertellen wat er bij jullie aan de hand is?”",
      "“Vervelend. Heb je misschien al wel een eerste idee voor ons?”",
      "“Iedereen heeft wel eens wat. Neem gerust even de tijd.”",
      "“Dan doen we jouw deel morgen. Ik loop straks even bij je langs.”"
     ],
     "answer": "“Dan doen we jouw deel morgen. Ik loop straks even bij je langs.”",
     "why": "Zij kan verder zonder iets uit te leggen, en straks kiest ze zelf wat ze vertelt. “Wil je ons vertellen wat er is?” is lief bedoeld, maar nu wachten er vijf anderen op het antwoord. Dan is nee zeggen best moeilijk."
    },
    {
     "q": "Jij wilt dat monteurs hun fouten opschrijven. Een monteur zegt: “Dan weet iedereen dat ik het was.” Wie dat mag lezen, beslis jij niet. Met welke zinnen neem je hem serieus en blijf je eerlijk? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Streep eerst weg wat je niet waar kunt maken.",
     "options": [
      "“Je wilt niet dat het later tegen je gebruikt wordt.”",
      "“Daar gebeurt niets mee. Dat beloof ik je.”",
      "“Wie mag het volgens jou niet lezen?”",
      "“Wat gebeurde er de vorige keer dat iemand iets opschreef?”",
      "“We maken toch allemaal wel eens een fout?”"
     ],
     "answers": [
      "“Je wilt niet dat het later tegen je gebruikt wordt.”",
      "“Wie mag het volgens jou niet lezen?”",
      "“Wat gebeurde er de vorige keer dat iemand iets opschreef?”"
     ],
     "why": "Je laat horen dat je zijn zorg begrijpt, of je vraagt waar die vandaan komt. Beloven dat er niets mee gebeurt klinkt het prettigst, maar jij beslist daar niet over. “We maken allemaal wel eens een fout” is waar, maar neemt zijn zorg niet weg."
    }
   ],
   "practice": [
    {
     "q": "Vier dingen die je op één dag kunt horen. Wat doe je als eerste? Koppel.",
     "kind": "match",
     "hint": "Wil hij iets weten, zit hem iets hoog, zit er iets onder, of is dit niet het moment?",
     "pairs": [
      [
       "“Geldt dit ook voor de reservewagens?”",
       "Antwoord geven op de vraag"
      ],
      [
       "“Alwéér een plan. Hou toch op!”",
       "Teruggeven wat het met hem doet"
      ],
      [
       "“Goed, dat is opgelost. Maar dan de verlichting…” Het is zijn vierde bezwaar",
       "Vragen wat er voor hem niet mag misgaan"
      ],
      [
       "“Daar praat ik niet over waar iedereen bij is”",
       "Een ander moment noemen"
      ]
     ],
     "why": "Eerst kijken wat het is, dan pas antwoorden. De meeste misverstanden hier zijn omgekeerd: een uitleg voor wie kwaad is, en een goed gesprek voor wie alleen iets over reservewagens wilde weten."
    },
    {
     "q": "Je vriend wil niet mee naar het strand. Het was te ver, maar jij rijdt. Hij had geen handdoek, maar jij hebt er twee. “En waar parkeren we?” Je wilt weten wat er echt achter zit. Wat zeg je?",
     "hint": "Hoeveel handdoeken moet je nog kopen?",
     "options": [
      "“Ik ken daar een straatje met genoeg plek.”",
      "“Geef maar toe dat je gewoon geen zin hebt.”",
      "“Dan pakken we de trein, die stopt er vlakbij.”",
      "“Stel, we liggen er al. Wat is er dan niet leuk?”"
     ],
     "answer": "“Stel, we liggen er al. Wat is er dan niet leuk?”",
     "lintOk": "een luchtig geval buiten het werk; de trein is zijn volgende bezwaar",
     "why": "Hij noemt steeds een nieuw bezwaar, dus het echte heb je nog niet gehoord. Denk je alle praktische dingen even weg, dan moet hij wel zeggen wat er overblijft. Misschien verbrandt hij binnen tien minuten. Misschien ligt zijn ex daar. Met de trein los je bezwaar drie op en krijg je bezwaar vier."
    }
   ],
   "situation": {
    "scene": "De werkplaats, na sluitingstijd. Jij en Rianne staan alleen bij de koffie. Je wilde haar beste monteur een ochtend laten meekijken bij een andere vestiging. Eerst was hij ziek geweest, toen was er te veel werk. Nu zegt ze: “En hij houdt niet van autorijden.” Ze lacht er zelf een beetje om.",
    "ask": "Wat zeg je tegen haar?",
    "model": "“Ik kan hem ophalen, maar volgens mij gaat het niet om het rijden. Stel dat hij die ochtend gaat. Wat mag er dan voor jou niet gebeuren?”",
    "rubric": [
     "Je blijft niet hangen bij het autorijden",
     "Je vraagt naar wat ze kan kwijtraken, met één vraag",
     "Je vertelt haar niet wat ze denkt of voelt"
    ]
   },
   "sayIt": "Wie bleef er laatst met bezwaren komen? Zeg hardop de vraag die je hem had kunnen stellen, en begin met “Stel dat…”",
   "terms": [
    {
     "term": "stemming",
     "def": "Hoe een gesprek ervoor staat: open, voorzichtig of verhit. Je merkt het aan wat anders is dan normaal."
    },
    {
     "term": "zorg eronder",
     "def": "Wat iemand kan kwijtraken en nog niet noemt, terwijl hij wel bezwaren geeft."
    }
   ]
  },
  {
   "id": "speak.talk.room",
   "gist": "Let op wie er zwijgt en wat niemand noemt, en nodig iemand uit op een manier waarop hij ook nee kan zeggen.",
   "title": "Luisteren naar een hele groep",
   "pre": [
    {
     "q": "De teamleider vraagt: “Iedereen akkoord?” Vijf mensen knikken. De zesde, die het meest met het plan moet werken, kijkt naar zijn papier en zegt niets. Wat weet je nu zeker over hem?",
     "hint": "Wat heb je gezien, en wat vul je in?",
     "options": [
      "Hij heeft bezwaren, maar noemt ze liever niet hier",
      "Hij vindt het goed, maar knikt niet zo snel mee",
      "Hij gaf als enige nog geen antwoord op de vraag",
      "Hij heeft meer tijd nodig om over de vraag te denken"
     ],
     "answer": "Hij gaf als enige nog geen antwoord op de vraag",
     "why": "Je zag alleen dat hij niet antwoordde. Bezwaren, instemming of twijfel kunnen er allemaal achter zitten, maar dat vul je zelf in. Juist hij moet ermee werken. Vraag het hem dus, liefst rustig met z’n tweeën."
    }
   ],
   "parts": [
    {
     "id": "who",
     "title": "Wie hoor je niet?",
     "teach": [
      "De dagstart in een magazijn vol speelgoed. Teamleider Loes vraagt of de nieuwe looproute goed is. Vier mensen knikken. Omar kijkt naar zijn schoenen.\n\nOmar is hier een stille stem. Misschien is hij het eens. Misschien is hij moe, vraagt niemand hem ooit iets, of liep het vorige keer slecht af toen hij iets zei.\n\nLet daarom op twee dingen: wie zei nog niets, en wie praat er anders wél?"
     ],
     "why": [
      "Een groep telt knikjes. Maar soms is de enige die zwijgt ook de enige die de nieuwe route al gelopen heeft, met een pallet voor zijn neus."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "unsaid",
     "title": "Wat noemt niemand?",
     "teach": [
      "Twintig minuten gaat het over de route. Dat de halve ploeg morgen uit nieuwe uitzendkrachten bestaat, zegt niemand.\n\nZeg wat je ziet, zonder oordeel en zonder naam: “We hadden het over de route. Over de uitzendkrachten hoorde ik nog niets.” Wacht dan.\n\nEén keer niet: als het over iemand gaat die erbij zit en hier de baas is. Was de route Loes haar eigen idee, vertel het dan eerst aan haar alleen."
     ],
     "why": [
      "Met “waarom zegt niemand iets over…?” is de hele groep fout. Met “ik hoorde nog niets over…” kan iemand het gewoon oppakken. En een leider die in zijn eigen overleg verrast wordt, gaat zich verdedigen."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "invite",
     "model": {
      "id": "speak.talk.room.invite",
      "after": 0
     },
     "title": "Een uitnodiging met een uitweg",
     "teach": [
      "“Omar, jij zegt niets. Wat vind jij?” Vijf hoofden draaien. Omar vindt het prima, zegt hij.\n\nDoe het zo: noem waarom je hem vraagt, vraag iets kleins, en geef hem een uitweg. “Omar, jij liep de route gisteren. Is er iets wat wij moeten weten? Mag ook straks bij de koffie.”\n\nZegt hij nee, dan is het nee. Loop later eens langs. Vertelt hij daar iets, vraag dan eerst: “Mag ik dat doorgeven, zonder je naam?”"
     ],
     "why": [
      "De reden vertelt hem dat hij iets weet wat de rest niet weet. De uitweg zorgt dat hij kan kiezen. Zonder uitweg is het een beurt, en bij een beurt zeg je wat veilig is."
     ],
     "ask": [
      "r3",
      "c0"
     ]
    },
    {
     "id": "bridge",
     "title": "Eén zin van jezelf",
     "teach": [
      "Soms zwijgt iedereen, omdat niemand de eerste wil zijn. Dan kun jij dat zijn. Dat is de E van Experience: je geeft één zin eigen ervaring, liefst een waarin je zelf niet schittert, en dan een vraag.\n\n“Ik heb in mijn eerste week een halve dag de verkeerde gang gevuld. Waar gaat het hier mis?”\n\nIn “Luisteren onder druk” las je waarom het bij één zin blijft. In een groep geldt dat dubbel. En het moet echt gebeurd zijn."
     ],
     "why": [
      "Uit de praktijk: een klein foutje van jou maakt de drempel lager. Een heel verhaal maakt hem weer hoger, want nu luistert iedereen naar jou, en dat was de bedoeling niet."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Een week met nieuwe handscanners. In de dagstart zegt iedereen: “Gaat prima.” Jij zag er vanochtend drie in een la liggen, uit.\n\nOmar haalt adem om iets te zeggen. Loes klapt in haar handen. “Dus iedereen blij. Mooi!” Omar doet zijn mond weer dicht.",
      "ask": "Wat zeg je in de groep? En wat doe je erna, bij Omar en bij Loes?",
      "reveal": "In de groep: “Mag ik nog één ding? Ik hoorde dat hij snel is. Ik hoorde nog niet wanneer je hem liever weglegt. Mag ook na afloop.” Over die la zeg je niets, want dan gaat het over wie.\n\nBij Omar: “Je wilde net iets zeggen.” “Met handschoenen aan doet hij het niet.” “Mag ik dat aan Loes vertellen, zonder je naam?” Hij knikt.\n\nBij Loes, alleen: “Toen jij ‘mooi’ zei, haalde er nog iemand adem.” Dat mag ze weten. Ze kan er morgen iets mee."
     },
     "ask": [
      "r4",
      "c1"
     ]
    },
    {
     "id": "reply",
     "title": "De kleedkamer",
     "teach": [
      "Nu ben je aanvoerder. Geen peptalk vandaag.\n\nZeg één zin: wat er in de kamer hangt, of iets van jezelf. Stel dan één vraag aan iedereen, een waarop ze geen ja of nee kunnen zeggen.\n\nDaarna praat er iemand die dat zelden doet. Wacht even. Geef terug wat hij zegt, en leg het bij de groep. Zorg dat het van iedereen wordt en niet van hem."
     ],
     "why": [
      "Wie eindelijk iets zegt, kijkt daarna wat ermee gebeurt. De rest van de kamer kijkt mee."
     ],
     "voice": {
      "kind": "reply",
      "text": "Met 3-4 verloren. De winnende viel in de laatste minuut. Iedereen trekt zwijgend zijn schoenen uit.",
      "lines": [
       "Nou. Dat was hem dan.",
       "Ik vond het zo stil op het veld, na die 3-3. Niemand riep nog iets. Maar goed, misschien ligt dat aan mij."
      ],
      "earFirst": true,
      "after": "Eerst alleen een zucht. Daarna iets wat nog niemand had genoemd: na de 3-3 riep niemand meer iets. En met “misschien ligt dat aan mij” hield hij het klein, bij zichzelf.",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "oneOpen",
       "gaveBack",
       "twoCounts"
      ],
      "compare": "none"
     },
     "ask": [
      "r5"
     ]
    }
   ],
   "said": "Wat je na afloop kunt horen, bij de koffie: “Wat ik daarnet niet zei…”",
   "recall": [
    {
     "q": "Loes vraagt of de nieuwe karren bevallen. Vijf mensen zeggen ja. Een orderpicker die anders als eerste praat, zegt niets en rolt zijn kar heen en weer. Jij wilt weten wat hij ervan vindt. Wat doe je?",
     "hint": "Wat is er bij hem anders dan anders?",
     "options": [
      "Je vraagt hem in de groep waarom hij vandaag zo stil is",
      "Je wacht tot hij er zelf over begint, want hij praat graag",
      "Je loopt langs en vraagt hem hoe die kar rijdt als hij vol is",
      "Je vraagt de hele groep of er toch nog klachten over de karren zijn"
     ],
     "answer": "Je loopt langs en vraagt hem hoe die kar rijdt als hij vol is",
     "why": "Juist omdat hij altijd praat, valt zijn stilte op. Wat het is, weet je nog niet. In de groep moet hij het zeggen waar iedereen bij is, en als enige die niet ja zei. Wachten werkt niet: Loes vroeg het net, en hij zei niets. Los van de groep, bij zijn kar, praat hij makkelijker."
    },
    {
     "q": "Een projectgroep praat een half uur over nieuwe stellingen in het magazijn. Niemand zegt dat ze worden geplaatst in de drukste week voor Sinterklaas. De directeur die de week koos, zit erbij. De datum kan tot volgende maand nog schuiven. Wat is het beste?",
     "hint": "Wie moet dit horen, en wie hoeft daar niet bij te zijn?",
     "options": [
      "Je zegt het nu, dan hoort iedereen het tegelijk",
      "Je loopt na afloop met hem mee en noemt de week",
      "Je schrijft het in het verslag, dan ziet hij de week zelf",
      "Je vraagt de groep of de datum voor iedereen goed is"
     ],
     "answer": "Je loopt na afloop met hem mee en noemt de week",
     "why": "Er is tijd, dus hij kan het rustig horen en zelf herstellen. Nu zeggen is goed als er vandaag besloten wordt. De groep vragen lijkt netjes, maar iedereen weet wie de week koos, dus je hoort vooral “ja hoor”. In een verslag leest hij eroverheen."
    },
    {
     "q": "Een ploeg bespreekt waarom pakketten te laat weggaan. Het gaat steeds over de lift. Jij zag dat de telling van vier uur elke dag een uur kost, en die noemt niemand. Je wilt dat ze er samen naar kijken, zonder verwijt. Wat zeg je?",
     "hint": "Bij welke zin kan iemand het gewoon oppakken?",
     "options": [
      "“Waarom begint er eigenlijk niemand over die telling van vier uur?”",
      "“De lift is het probleem niet. Dat is de telling van vier uur.”",
      "“Ik heb het gevoel dat jullie iets niet hardop durven te zeggen. Klopt dat?”",
      "“Ik hoorde veel over de lift, en nog niets over de telling van vier uur.”"
     ],
     "answer": "“Ik hoorde veel over de lift, en nog niets over de telling van vier uur.”",
     "why": "Je zegt wat je hoorde, en de telling ligt op tafel. “Waarom begint er niemand over” maakt er een verwijt van. Dat de lift het probleem niet is, weet je nog niet. Misschien kosten ze allebei tijd, en weet de ploeg dat."
    },
    {
     "q": "De groep zit bij elkaar en praat over een proef in gang 7. Eén orderpicker liep hem. Hij praat zelden en wordt rood als iedereen kijkt. Je wilt weten wat hij zag. Wat is de beste vraag?",
     "kind": "best",
     "hint": "Weet hij waarom je hem vraagt, en kan hij ook nog weg?",
     "options": [
      "“Jij liep gang 7. Wil je er iets over kwijt, nu of straks bij mij?”",
      "“We doen een rondje. Iedereen noemt één ding over de proef.”",
      "“Jij weet hier het meest van, dus vertel jij maar hoe het ging.”",
      "“Ik mis jou nog in dit gesprek. Wat vind jij er eigenlijk van?”"
     ],
     "answer": "“Jij liep gang 7. Wil je er iets over kwijt, nu of straks bij mij?”",
     "close": "“We doen een rondje. Iedereen noemt één ding over de proef.”",
     "why": "Hij hoort waarom je hem vraagt, en hij kan kiezen wanneer. Een rondje is een goed idee als niemand praat, want dan valt er niemand op. Maar de anderen liepen de proef niet, en hij ziet zijn beurt aankomen. “Vertel jij maar” geeft hem geen keus."
    },
    {
     "q": "Je vraagt een ploeg wat er misging bij de inpaktafel. Iedereen kijkt naar iedereen. Je wilt het ijs breken met iets van jezelf. Wat zeg je?",
     "hint": "Over wie gaat het als je klaar bent met praten?",
     "options": [
      "“Ik oordeel niet, hoor. Iedereen maakt fouten, dus zeg het maar.”",
      "“Ik plakte ooit een middag lang de verkeerde dozen dicht. En hier?”",
      "“Bij een ander magazijn heb ik dit ook gezien. Daar lag het aan de tape.”",
      "“Ik weet hoe moeilijk het is om als eerste te praten. Wie durft er?”"
     ],
     "answer": "“Ik plakte ooit een middag lang de verkeerde dozen dicht. En hier?”",
     "why": "Jij hebt de eerste fout al op tafel gelegd, en de vraag ligt weer bij hen. “Iedereen maakt fouten” klopt, maar niemand ziet er een van jou. Met die tape geef je zelf het antwoord. En “wie durft er?” maakt van praten een heldendaad."
    },
    {
     "q": "In een overleg met de hele ploeg zegt een uitzendkracht: “Ik weet vaak niet waar ik moet beginnen. Maar dat zal wel aan mij liggen.” Je wilt dat de anderen ook gaan praten, zodat niet iedereen naar hem kijkt. Wat zeg je?",
     "hint": "Waar kijken de anderen naar na jouw zin: naar hem, of naar het werk?",
     "options": [
      "“Dat ligt echt niet aan jou, joh. Je doet het hartstikke goed.”",
      "“Goed dat je het zegt. Waar loop je zoal op vast, vertel eens?”",
      "“Je weet vaak niet waar je moet beginnen. Wie had dat in het begin ook?”",
      "“Loes, kun jij hem straks na de dagstart nog even laten zien hoe het moet?”"
     ],
     "answer": "“Je weet vaak niet waar je moet beginnen. Wie had dat in het begin ook?”",
     "why": "Nu hoort hij dat het ook anderen overkwam, en kijkt de ploeg naar het werk in plaats van naar hem. Doorvragen waar hij op vastloopt is goed, maar doe dat straks met z’n tweeën. Als Loes hem apart moet helpen, lijkt het echt aan hem te liggen."
    }
   ],
   "practice": [
    {
     "q": "Je wilt iemand uitnodigen om iets te zeggen, en hem de ruimte geven om het niet te doen. Welke zinnen hebben een uitweg? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Stel dat hij niet wil. Wat kan hij dan doen, zonder dat het opvalt?",
     "options": [
      "“Je mag het ook op een briefje zetten, dan neem ik het mee.”",
      "“Zeg het maar gerust, we zijn hier onder elkaar.”",
      "“Jij was erbij, dus van jou horen we het graag.”",
      "“Wie nog iets heeft: ik sta tot half tien bij de koffie.”"
     ],
     "answers": [
      "“Je mag het ook op een briefje zetten, dan neem ik het mee.”",
      "“Wie nog iets heeft: ik sta tot half tien bij de koffie.”"
     ],
     "why": "Een briefje of de koffie kan iemand laten lopen, en niemand merkt het. “Zeg het maar gerust” klinkt warm, maar wie nu zwijgt, zegt eigenlijk dat hij zich niet op zijn gemak voelt. Dat is ook iets zeggen."
    },
    {
     "q": "Kerstavond. Iedereen prijst de soep van papa, naar het recept van oma. Alleen oma zegt niets, en jij wilt weten waarom. Zet in de goede volgorde wat er dan gebeurt.",
     "kind": "order",
     "hint": "Wat heb je van oma nodig voordat papa iets mag weten?",
     "items": [
      "“Oma, het is jouw recept. Is er iets wat we moeten weten? Mag ook straks.”",
      "“Er is niets, kind. Eet maar lekker door.”",
      "Later, in de keuken, fluistert ze: “Er zit geen foelie in.”",
      "“Mag ik dat aan papa vertellen?”",
      "Papa krijgt een potje foelie, en vraagt niet van wie"
     ],
     "why": "Eerst een uitnodiging met een uitweg, en oma neemt de uitweg. In de keuken komt het alsnog. Daarna vraag je of je het mag doorgeven, en dan pas gaat het naar papa. Volgend jaar is de soep van iedereen."
    }
   ],
   "situation": {
    "scene": "Dagstart in het magazijn. Loes wil de pauzes voortaan in twee groepen doen. “Goed plan toch?” Iedereen mompelt ja. De twee mensen van de retourtafel kijken elkaar aan en zeggen niets. Aan die tafel werken ze altijd samen. Het plan is van iemand op kantoor, niet van Loes.",
    "ask": "Wat zeg je in de groep?",
    "model": "“Ik hoorde nog niets over de retourtafel, waar je met z’n tweeën staat. Is er iets wat we moeten weten? Mag ook straks, ik loop zo die kant op.”",
    "rubric": [
     "Je noemt wat er ontbreekt, zonder verwijt",
     "De twee kunnen kiezen of ze nu iets zeggen",
     "Je vult hun bezwaar niet voor hen in"
    ]
   },
   "sayIt": "Let bij je volgende overleg op één ding: wie zegt er niets? Zeg nu alvast hardop hoe je hem uitnodigt, met een reden en een uitweg.",
   "terms": [
    {
     "term": "stille stem",
     "def": "Iemand in een groep die niets zegt, terwijl je niet weet waarom."
    },
    {
     "term": "uitweg",
     "def": "De ruimte om nee te zeggen of het later te vertellen, zonder dat het opvalt."
    }
   ]
  },
  {
   "id": "speak.talk.open",
   "gist": "Begin je vraag met wat of hoe, stel er één tegelijk, en stop je eigen antwoord er niet in.",
   "title": "Vragen die openen",
   "pre": [
    {
     "q": "Een planner zegt: “De hele ochtend ging op aan één levering.” Je wilt weten wat er gebeurde. Welke vraag levert het meeste verhaal op?",
     "hint": "Hoe lang wordt zijn antwoord bij elke vraag?",
     "options": [
      "“Was de chauffeur soms te laat vertrokken?”",
      "“Ging het om de levering voor de grote bouw?”",
      "“Hoe is die ochtend voor jou verlopen?”",
      "“Heb je de klant al kunnen bellen?”"
     ],
     "answer": "“Hoe is die ochtend voor jou verlopen?”",
     "why": "Op de andere drie kan hij met ja of nee antwoorden, en dan moet jij weer iets bedenken. Bij een vraag met “hoe” gaat hij vertellen, ook over dingen waar jij niet aan had gedacht."
    }
   ],
   "parts": [
    {
     "id": "closed",
     "title": "Hoor je eigen vraag",
     "teach": [
      "Bilal, planner bij een steigerverhuur, zegt: “De vrachtwagen was weer te laat terug.” Jij vraagt: “Was het druk onderweg?” “Ja.” Stilte.\n\nEen gesloten vraag begint vaak met een werkwoord (was, heb, ga, is) en is klaar met ja of nee. Een open vraag begint met wat of hoe: “Hoe liep die rit?” Nu vertelt hij, en je hoort dingen die je niet had bedacht.\n\nOpen vragen is de O uit MORE PIES. Alle letters staan in “Luisteren onder druk”, bij Projecten."
     ],
     "why": [
      "Bij een gesloten vraag doe jij het denkwerk: je kiest zelf het onderwerp en hij hoeft alleen te knikken. Bij een open vraag kiest hij wat belangrijk is."
     ],
     "simpler": [
      "Denk aan een deur. “Heb je goed gegeten?” is een deur op een kier: ja, en dicht. “Wat heb je gegeten?” is een open deur: er komt iets binnen."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "make",
     "model": {
      "id": "speak.talk.open.make",
      "after": 0
     },
     "title": "Ombouwen met wat of hoe",
     "teach": [
      "Je hebt de gesloten vraag al in je hoofd. Bouw hem om: haal het antwoord eruit en zet wat of hoe ervoor.\n\n“Kwam het door de file?” wordt: “Wat hield hem op?”\n\nOf zo: “Ben je er tevreden over?” wordt “Wat vind je ervan?”\n\nNiet elke vraag hoeft open. Wil je iets controleren of beslissen, dan is gesloten goed: “Zijn de koppelingen geteld?” of “Laden we om zeven of om acht?”"
     ],
     "why": [
      "“Waarom” is ook open, maar klinkt in een heet gesprek als een verwijt. “Wat maakte dat…” vraagt hetzelfde en laat de ander met rust."
     ],
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "fake",
     "title": "De nepvraag",
     "teach": [
      "“Is het niet handiger als jij de route een dag eerder maakt?” Dat klinkt als een vraag, maar je antwoord zit er al in. Zo’n vraag is een nepvraag.\n\nBilal hoort wat je wilt. Hij zegt “ja, misschien” en doet het niet.\n\nTwee eerlijke uitwegen. Weet jij iets, zeg het dan: “Ik denk dat een dag eerder plannen helpt.” Weet je het niet, vraag dan echt: “Wanneer maak je de route nu?” In “Vragen of zeggen” oefen je die keuze verder."
     ],
     "why": [
      "Een nepvraag stuurt. Je krijgt je eigen idee terug en denkt dat hij het ermee eens is."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "one",
     "title": "Eén vraag tegelijk",
     "teach": [
      "“Hoe laat was hij weg, en wist de klant het, en heb je het doorgegeven aan de werkplaats?”\n\nBilal pakt de makkelijkste en laat de rest liggen. Vaak is dat de laatste.\n\nStel er één. Daarna ben jij stil. Komt er niets in twee tellen, wacht dan nog even. Een tweede vraag in de stilte haalt de eerste weg."
     ],
     "why": [
      "Met drie vragen tegelijk kiest de ander welke hij beantwoordt, en hij houdt ze niet alle drie vast. Met één vraag weet hij wat je wilt weten."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Bilal staat bij de balie. “Die bouwer belt steeds op het laatste moment.”\n\nJe eerste idee: “Kun je niet een uiterste tijd afspreken?” Dat is je antwoord met een vraagteken.\n\nWat je vraagt: “Hoe gaat zo’n belletje?”\n\nHij denkt even. “Hij belt om vier uur. En dan wil hij de steiger om zeven uur hebben, omdat zijn metselaars anders niks kunnen.”\n\nJe wacht. “En ik zeg altijd ja.”\n\nZijn steiger en zijn ja: dat had je met een gesloten vraag niet gehoord."
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "say",
     "title": "Hardop ombouwen",
     "teach": [
      "Op je scherm staan drie gesloten vragen. Zeg elk opnieuw, als open vraag met wat of hoe. Wacht na elke vraag twee tellen, alsof de ander nadenkt."
     ],
     "why": [
      "Hardop klinkt het anders dan in je hoofd. Zo merk je waar je nog met een werkwoord begint."
     ],
     "voice": {
      "kind": "free",
      "text": "Was de levering weer te laat? Ben je tevreden over de nieuwe planning? Heeft de klant al geklaagd?",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "oneOpen",
       "calmPace"
      ]
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat je na een open vraag kunt horen: “Nou, eigenlijk zit het zo.”",
   "recall": [
    {
     "q": "Een monteur zegt: “Ik heb de stelling maar half opgebouwd gekregen.” Welke vraag is open?",
     "hint": "Bedenk bij elke vraag het kortste antwoord dat hij kan geven.",
     "options": [
      "“Wat liep er bij het opbouwen anders dan gepland?”",
      "“Kwam dat doordat er onderdelen ontbraken?”",
      "“Ging het met de stelling vanmiddag beter?”",
      "“Heb je het al doorgegeven aan de planning?”"
     ],
     "answer": "“Wat liep er bij het opbouwen anders dan gepland?”",
     "why": "“Wat liep er anders” kan hij niet met ja beantwoorden. “Door onderdelen” is jouw verklaring, en daar kan hij alleen ja of nee op zeggen. Zo hoor je misschien nooit dat het de regen was."
    },
    {
     "q": "Een collega vertelt dat een inspectie streng was. Welke van deze vragen zijn gesloten? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Kijk bij elke vraag naar het eerste woord.",
     "options": [
      "“Vond je de inspecteur streng?”",
      "“Waar lette de inspectie het meeste op?”",
      "“Heb je alles kunnen laten zien?”",
      "“Hoe reageerde de werkplaats?”",
      "“Ging het ook om de leuningen?”"
     ],
     "answers": [
      "“Vond je de inspecteur streng?”",
      "“Heb je alles kunnen laten zien?”",
      "“Ging het ook om de leuningen?”"
     ],
     "why": "Vond, heb en ging beginnen met een werkwoord: ja of nee is genoeg. “Waar lette hij op” en “Hoe reageerde de werkplaats” vragen om een verhaal."
    },
    {
     "q": "De vrachtwagen vertrekt over tien minuten. Zonder klossen mag hij niet weg, en Bilal heeft hem geladen. Wat vraag je hem?",
     "hint": "Wil je een verhaal of een antwoord?",
     "options": [
      "“Wat heb je allemaal op de wagen gezet, Bilal?”",
      "“Hoe ging het vandaag met de klossen, Bilal?”",
      "“Hoe zorgen we dat we de klossen niet vergeten, Bilal?”",
      "“Liggen de klossen op de wagen, Bilal?”"
     ],
     "answer": "“Liggen de klossen op de wagen, Bilal?”",
     "why": "Je controleert iets en er is haast: dan is een gesloten vraag goed. Op “wat heb je allemaal op de wagen gezet” krijg je een lijst, en moet je zelf horen of de klossen erbij zitten. “Hoe zorgen we dat we ze niet vergeten” is een mooie vraag voor na vertrek, als er tijd is."
    },
    {
     "q": "Je denkt dat de voorman de werkbrief te laat krijgt. Je wilt eerlijk zijn over wat je denkt, en weten hoe het zit. Wat zeg je?",
     "hint": "Wat kan de voorman op elke zin antwoorden?",
     "options": [
      "“Zou het niet fijner zijn als je de werkbrief eerder kreeg?”",
      "“Ik denk dat de werkbrief laat komt. Wanneer krijg jij hem?”",
      "“Ben je het met me eens dat de werkbrief te laat komt?”",
      "“Komt die werkbrief niet vaak pas op het laatste moment bij jou?”"
     ],
     "answer": "“Ik denk dat de werkbrief laat komt. Wanneer krijg jij hem?”",
     "why": "Je zegt wat je denkt en vraagt daarna echt. De drie andere zinnen hebben jouw antwoord al in zich: de voorman hoort wat je wilt, en zegt het na."
    },
    {
     "q": "Een collega zegt: “De nieuwe planner neemt de telefoon niet op.” Je weet verder niets en wilt horen wat er aan de hand is. Wat vraag je?",
     "hint": "Hoeveel vragen kan hij in zijn hoofd houden?",
     "options": [
      "“Wanneer belde je hem, hoe vaak al, en heb je het gezegd?”",
      "“Wat gebeurt er als je hem probeert te bellen?”",
      "“Belt hij niet terug, of neemt hij gewoon niet op?”",
      "“Hoe vaak is het, en denk je dat hij het expres doet?”"
     ],
     "answer": "“Wat gebeurt er als je hem probeert te bellen?”",
     "why": "Eén vraag, open, en over wat er gebeurt. Bij drie vragen tegelijk antwoordt hij op de makkelijkste, en “belt hij niet terug, of neemt hij niet op” biedt alleen jouw twee mogelijkheden aan."
    },
    {
     "q": "Zet “Heb je al gebeld met de bouwer?” om in een open vraag. Vul aan met één woord.",
     "kind": "gap",
     "text": "___ heb je met de bouwer besproken?",
     "accept": [
      "Wat"
     ],
     "choices": [
      "Wat",
      "Of",
      "Heb",
      "Dus"
     ],
     "hint": "Met welk beginwoord krijg je geen ja of nee terug?",
     "why": "Met “Wat” kan hij niet ja of nee zeggen. Met “Heb” of “Of” blijft het een gesloten vraag."
    }
   ],
   "practice": [
    {
     "q": "Een collega komt terug van een klantbezoek. Je vraagt: “Ging het goed?” “Ja.” “Hebben jullie de planning besproken?” “Ja.” Welke vraag krijgt het verhaal op gang?",
     "hint": "Wat kreeg je tot nu toe terug, en hoe kwam dat?",
     "options": [
      "“Vond de klant het ook een prettig bezoek?”",
      "“Waar bleef het gesprek het langst hangen?”",
      "“Is er nog iets afgesproken over de planning?”",
      "“Had je de planning ook op papier bij je?”"
     ],
     "answer": "“Waar bleef het gesprek het langst hangen?”",
     "why": "Na twee keer “ja” helpt een derde controle niet. Op “Waar bleef het gesprek het langst hangen” moet hij iets vertellen, en jij hoort wat er speelde."
    }
   ],
   "situation": {
    "scene": "De steigerverhuur, vier uur. Bilal zet zijn kopje neer. “Die retour van vandaag klopt niet. Er missen planken.”",
    "ask": "Welke ene vraag stel je?",
    "model": "“Wat kwam er vandaag terug?” Daarna wacht ik twee tellen. Ik begin niet over de klant of over wie het had moeten tellen.",
    "rubric": [
     "Je vraag begint met wat of hoe",
     "Je stelde er maar één",
     "Je verklaring zit niet in de vraag"
    ]
   },
   "sayIt": "Denk aan je laatste gesloten vraag op het werk. Zeg hem hardop opnieuw, met wat of hoe.",
   "terms": [
    {
     "term": "open vraag",
     "def": "Een vraag die je niet met ja of nee kunt beantwoorden; hij begint vaak met wat of hoe."
    },
    {
     "term": "nepvraag",
     "def": "Een vraag met je eigen antwoord erin. De ander hoort wat je wilt."
    }
   ]
  },
  {
   "id": "speak.talk.hook",
   "gist": "Maak je volgende vraag van een woord dat de ander net zei, en kies het woord met het meeste erin.",
   "title": "Haak in op zijn woorden",
   "pre": [
    {
     "q": "Vera, van een naaiatelier, zegt: “Die nieuwe stof is een ramp onder de naald.” Jij hebt een lijst met vijf vragen. Je wilt weten waar zij last van heeft. Wat vraag je?",
     "hint": "Welk woord van haar vraagt om uitleg?",
     "options": [
      "“Wat maakt die nieuwe stof zo’n ramp voor je?”",
      "“Hoeveel mensen werken hier in het atelier?”",
      "“Hoe ziet een gewone week met die stof eruit?”",
      "“Een ramp? Zou een andere naald daar iets aan doen?”"
     ],
     "answer": "“Wat maakt die nieuwe stof zo’n ramp voor je?”",
     "why": "“Ramp” is een sterk woord, en je weet nog niet wat ze ermee bedoelt. Met die andere naald geef je al een oplossing voordat je het probleem kent. De overige twee vragen komen van je lijst en gaan niet over wat haar dwarszit."
    }
   ],
   "parts": [
    {
     "id": "list",
     "title": "Je lijst, of zijn zin",
     "teach": [
      "Vera zegt: “De brandweerjasjes gaan goed. Alleen de ritsen…” Jij kijkt op je lijst en vraagt: “Hoeveel mensen werken hier?” Vera zegt een getal en stopt. De ritsen zijn weg.\n\nJe eigen lijst met vragen is er voor als het stilvalt. Zolang de ander praat, komt de volgende vraag uit haar laatste zin: “Wat is er met de ritsen?”\n\nDat is dezelfde stap als de I uit MORE PIES: één laag dieper."
     ],
     "why": [
      "Een vraag van je lijst zegt: mijn volgorde gaat voor jouw verhaal. Na een paar keer wacht ze vooral op je volgende vraag. In “Een interviewronde houden” staat die lijst, met vijf open vragen."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "word",
     "title": "Neem haar woord over",
     "teach": [
      "Vera: “Die reflectiestrepen zijn een gepriegel.” Jij vraagt: “Wat is het probleem met de kwaliteit?”\n\nNu gaat het over kwaliteit, en daar had zij het niet over. Misschien bedoelt ze dat het veel tijd kost, of dat haar ogen er moe van worden.\n\nVraag met haar woord: “Wat maakt ze gepriegel?” Dat woord, waarmee je verder vraagt, noemen we je haakwoord."
     ],
     "why": [
      "Elk ander woord is jouw uitleg. Met haar woord kan zij zelf zeggen wat erin zit."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "which",
     "model": {
      "id": "speak.talk.hook.which",
      "after": 0
     },
     "title": "Welk woord heeft het meest",
     "teach": [
      "In één zin zitten vaak meerdere haken. Kies het woord waar nog iets achter zit.\n\nLet op: een oordeel (ramp, gedoe), een herhaling (alweer, steeds), of iets dat niet af is (eigenlijk, eerlijk gezegd, als het maar…).\n\nGetallen en namen zijn meestal minder. Die kun je later nog vragen."
     ],
     "why": [
      "“Alweer” zegt dat er een verhaal vóór dit verhaal is. “Eigenlijk” zegt dat er iets anders volgt dan wat je denkt. Daar zit meer in dan in een aantal."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Vera zegt: “We hebben alweer twintig jassen terug van de ziekenhuisdienst, de naden eigenlijk.”\n\nHaken: twintig, alweer, ziekenhuisdienst, eigenlijk, naden.\n\nWat je kiest: “alweer”. Daar zit een geschiedenis.\n\nJe vraagt: “Alweer, zei je. Wat gebeurde de vorige keer?”\n\nZij legt de schaar neer. “Toen hebben we ze voor niks overgedaan. Niemand had gezegd dat ze in de droger gaan.”\n\nOver de twintig vraag je straks, als je dat nog nodig hebt."
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "round",
     "title": "Eén vraag na één zin",
     "teach": [
      "Nu een ronde Doorvragen. Je hoort of leest één zin van een ander en stelt daarna één vervolgvraag.\n\nKies eerst je haakwoord. Stel dan een open vraag met dat woord erin. Eén vraag, dan stil."
     ],
     "why": [
      "In een ronde heb je geen lijst. Alleen wat er gezegd is, telt."
     ],
     "drill": {
      "id": "followUp",
      "promptId": "followUp:u02"
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "reply",
     "title": "Twee haken in elke zin",
     "teach": [
      "Vera praat met je. Tik op “Laat horen”, kijk weg en luister. In haar zinnen zitten twee haken. Kies er één en vraag erop door, met haar woord. Daarna komt nog een zin."
     ],
     "why": [
      "Je hoeft niet de beste haak te raden. Elke haak uit haar zin is beter dan een vraag uit je hoofd."
     ],
     "voice": {
      "kind": "reply",
      "lines": [
       "Die broeken van de ambulancedienst komen terug, vrijdag al. En alleen de oudste naaister snapt het oude patroon nog.",
       "Ja, dat ook. Al zit ik eigenlijk meer met augustus. Dan is zij drie weken weg, en de chef denkt dat de nieuwe het wel doet."
      ],
      "earFirst": true,
      "after": "Zin één: de broeken die terugkomen, en het patroon dat alleen de oudste naaister snapt. Zin twee: augustus, als zij drie weken weg is, en de chef die denkt dat de nieuwe het wel doet.",
      "seconds": 45,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "hisWord",
       "oneOpen"
      ],
      "compare": "none"
     },
     "ask": [
      "r4",
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat je na een goede haak kunt horen: “Ja, dat bedoel ik dus.”",
   "recall": [
    {
     "q": "Een kleermaker vertelt: “De nieuwe jassen zijn prima. Alleen de knopen, daar ben ik klaar mee.” Op je lijst staat: “Wat gaat goed?” Welke vraag houdt hem het best aan de praat?",
     "hint": "Waar zit zijn stem, en waar die van je lijst?",
     "options": [
      "“Wat gaat er goed aan de nieuwe jassen?”",
      "“Hoeveel knopen zitten er op zo’n jas?”",
      "“Wat is er met die knopen aan de hand?”",
      "“Hoe lang werk je al aan deze jassen?”"
     ],
     "answer": "“Wat is er met die knopen aan de hand?”",
     "why": "De knopen houden hem bezig, dus daar heeft hij het meeste over te vertellen. Hoeveel het er zijn, is met één getal beantwoord. De vraag op je lijst en die over zijn werk kunnen later nog."
    },
    {
     "q": "Een naaister zegt: “De levering van de stof is steeds een drama.” Met welke vraag kan zij zelf zeggen wat er in dat woord zit?",
     "hint": "In welke zinnen heb jij al iets ingevuld?",
     "options": [
      "“Dus dat drama is een risico voor de planning?”",
      "“Hoe groot is de achterstand met de stof?”",
      "“Is dat drama erger dan bij de vorige leverancier?”",
      "“Wat maakt die levering voor jou zo’n drama?”"
     ],
     "answer": "“Wat maakt die levering voor jou zo’n drama?”",
     "why": "Drie zinnen vullen het al in: een risico, een achterstand, een vergelijking. Haar woord herhalen is dus niet genoeg. Alleen zij weet wat erin zit: wachten, uitleggen aan de klant, of overwerken."
    },
    {
     "q": "Vera zegt: “Gisteren kwamen er zes broeken terug van de klant. Nog steeds de zoom. Ik zeg er maar niks meer van.” Welke woorden laten horen dat er meer achter zit, om op door te vragen? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Bij welke woorden wil je weten wat eraan voorafging?",
     "options": [
      "nog steeds",
      "gisteren",
      "ik zeg er maar niks meer van",
      "zes",
      "de klant"
     ],
     "answers": [
      "nog steeds",
      "ik zeg er maar niks meer van"
     ],
     "why": "“Nog steeds” wijst op een geschiedenis, en bij “niks meer” heeft ze het dus eerder wel gezegd. “Gisteren”, “zes” en “de klant” zijn feiten die je later kunt vragen."
    },
    {
     "q": "Een collega zegt: “Ik heb de hele cursus gedaan, en eigenlijk weet ik nog niet of ik het ga gebruiken.” Je wilt weten wat erachter zit. Welke vraag brengt je het verst?",
     "hint": "Welk woord kondigt iets aan dat nog niet gezegd is?",
     "options": [
      "“De hele cursus, zei je. Hoeveel dagen was dat?”",
      "“Eigenlijk, zei je. Wat houdt je nog tegen?”",
      "“Gebruiken, zei je. Zal ik je daarmee helpen?”",
      "“Nog niet, zei je. Was de cursus niet goed?”"
     ],
     "answer": "“Eigenlijk, zei je. Wat houdt je nog tegen?”",
     "why": "Bij “eigenlijk” hoor je dat hij twijfelt, en met een open vraag kan hij zelf vertellen waarom. “Was de cursus niet goed?” gaat ook over de twijfel, maar daarmee vul je het antwoord al in. Hulp aanbieden kan straks, als je weet wat er is."
    },
    {
     "q": "Vera vertelt over een probleem in haar naaiatelier. Je wilt doorvragen op één woord dat opvalt. Zet je stappen in de goede volgorde.",
     "kind": "order",
     "hint": "Wat moet je eerst hebben gehoord, voordat je iets kunt kiezen?",
     "items": [
      "Luister tot ze uitgepraat is",
      "Kies het woord waar iets achter zit",
      "Vraag met dat woord wat erachter zit",
      "Wees stil en laat haar antwoorden"
     ],
     "why": "Eerst luisteren, dan kiezen, dan vragen, dan stil. Kies je al terwijl ze praat, dan mis je het einde van haar zin, en daar zit vaak de beste haak."
    },
    {
     "q": "Drie collega’s zeggen iets waar meer achter zit. Welke vraag stel je bij welke zin?",
     "kind": "match",
     "hint": "Zoek in elke zin wat terugkomt, wat niet klopt of wat eraan hangt.",
     "pairs": [
      [
       "“Het ging weer mis bij het inpakken.”",
       "“Wat gebeurde er de vorige keer?”"
      ],
      [
       "“Eerlijk gezegd vertrouw ik de maten niet.”",
       "“Wat maakt dat je ze niet vertrouwt?”"
      ],
      [
       "“Als de klant maar niet vroeg belt.”",
       "“Wat is er als hij wel vroeg belt?”"
      ]
     ],
     "why": "“Weer” wijst op een eerdere keer, “vertrouw ik niet” op een zorg, en “als de klant maar niet” op iets waar ze bang voor is. De inpakafdeling en de maten zelf kunnen wachten."
    }
   ],
   "practice": [
    {
     "q": "Op een verjaardag zegt een oom: “Ik heb een caravan gekocht. Uit 1978.” Je hebt geen idee wat je met een caravan moet. Je wilt hem lekker laten vertellen. Wat vraag je?",
     "hint": "Welk deel van zijn zin klinkt het meest trots?",
     "options": [
      "“Is zo’n oude caravan niet heel duur in onderhoud?”",
      "“Ga je dit jaar ook nog met de caravan naar Frankrijk?”",
      "“Uit 1978! Wat heeft hij dat een nieuwe niet heeft?”",
      "“Ik ken iemand met een nieuwe caravan, ken je die merken?”"
     ],
     "answer": "“Uit 1978! Wat heeft hij dat een nieuwe niet heeft?”",
     "lintOk": "luchtig geval; de sleutel herhaalt zijn jaartal met opzet, dat is de haak",
     "why": "Zijn jaartal is de haak, want daar is hij trots op. Binnen een minuut hoor je over een oranje gordijn en een kacheltje dat nog werkt. Vooral het kacheltje."
    }
   ],
   "situation": {
    "scene": "Het naaiatelier, voor de pauze. Vera houdt een mouw omhoog. “Weer een half uur kwijt aan deze naad. Als de brandweer maar niet voor maandag belt.”",
    "ask": "Welke haak kies je, en hoe vraag je?",
    "model": "“Als de brandweer maar niet belt, zei je. Wat is er dan maandag?” Daarna wacht ik.",
    "rubric": [
     "Je vraag gebruikt een woord van haar",
     "Je koos een haak waar iets achter zit",
     "Je stelde één vraag en was daarna stil"
    ]
   },
   "sayIt": "Zet een podcast aan, stop na een zin en zeg welk woord je zou pakken en welke vraag je ermee stelt.",
   "terms": [
    {
     "term": "haakwoord",
     "def": "Een woord uit de zin van de ander waar je je volgende vraag aan vastmaakt."
    },
    {
     "term": "eigen lijst",
     "def": "De vragen die je vooraf bedacht; goed voor als het stilvalt, niet voor als de ander praat."
    }
   ]
  },
  {
   "id": "speak.talk.funnel",
   "gist": "Vraag eerst breed, dan precies, dan controleer je; bij gevaar of haast begin je meteen precies.",
   "title": "Van breed naar precies",
   "pre": [
    {
     "q": "Stefan werkt in de keuken van een dierentuin. “Er klopt iets niet met het voer van vanochtend.” Er is geen haast, je weet verder niets. Wat vraag je eerst?",
     "hint": "Hoeveel weet je al van het verhaal?",
     "options": [
      "“Wat viel je vanochtend op aan het voer?”",
      "“Klopte het gewicht in de bak van de flamingo’s?”",
      "“Was het de kok die het verkeerde voer pakte?”",
      "“Dus het ging fout bij het wegen, klopt dat?”"
     ],
     "answer": "“Wat viel je vanochtend op aan het voer?”",
     "why": "Je weet nog niets, dus laat je hem eerst vertellen wat hij zag. De andere drie vragen gaan over één ding waar je zelf op gokt. Gok je mis, dan zegt hij nee, en weet je nog steeds bijna niets."
    }
   ],
   "parts": [
    {
     "id": "broad",
     "title": "Begin breed",
     "teach": [
      "Stefan, verzorger in de dierentuinkeuken: “Het voer voor de vogels klopt niet.” Jij denkt: de weegschaal.\n\nVraag eerst breed: “Wat gebeurde er vanochtend?” Laat hem uitpraten.\n\nHij zegt: “De zakken stonden door elkaar, en de nieuwe had geen lijstje.” Het was niet de weegschaal.\n\nBreed vraag je om te horen wat hij belangrijk vindt, voordat je kiest waar je in gaat."
     ],
     "why": [
      "Begin je precies, dan krijg je antwoord op jouw gok, en de rest blijft liggen. Interviewers noemen dit breed-naar-smal een trechter."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "precise",
     "model": {
      "id": "speak.talk.funnel.precise",
      "after": 0
     },
     "title": "Precies, en dan controleren",
     "teach": [
      "Nu kies je één stuk: “Welk lijstje miste er?” Dat is precies.\n\n“Dat van de flamingo’s. En de nieuwe collega gaf ze wat van de pinguïns.”\n\nTot slot controleer je: zeg in één zin wat je hoorde en vraag of het klopt. “Dus de flamingo’s kregen vanochtend pinguïnvoer, omdat het lijstje er niet was. Klopt dat?”\n\nBreed, precies, controle: zo ziet de trechter eruit."
     ],
     "why": [
      "Na de brede vraag heb je veel, maar niet zeker. De precieze vraag maakt het scherp, en de controle vangt wat je verkeerd verstond voordat je iets gaat doen."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Stefan: “Die bezorger van de vis is een probleem.” Jij: “Wat gebeurt er met de vis?” Hij: “Hij komt te laat, en dan moeten de zeehonden wachten.”",
      "ask": "Wat vraag je nu precies, en wat controleer je daarna?",
      "reveal": "Precies: “Hoe laat komt hij meestal?” of “Welke voedertijd schuift dan op?” Eén van de twee, niet allebei tegelijk.\n\nControle: “Dus hij komt na tienen, en dan schuift de voeding van de zeehonden. Klopt dat?”\n\nWat je niet deed: meteen een andere leverancier voorstellen."
     },
     "ask": [
      "r1"
     ]
    },
    {
     "id": "aim",
     "title": "Weten, of laten nadenken",
     "teach": [
      "Soms wil je iets weten: “Wie vult de kar?” Soms wil je dat hij zelf nadenkt: “Wat zou morgen voor jou anders moeten gaan?” Dat is een denkvraag.\n\nKies voordat je praat. Weet je het antwoord al en wil je dat hij het zegt, dan is het geen denkvraag maar een vraag met je antwoord erin.\n\nIn “Coachen, instrueren of delegeren” leer je GROW: doel, stand van zaken, opties, wat ga je doen."
     ],
     "why": [
      "Wie zelf nadenkt, komt met iets uit zijn eigen werk. Wie iets moet raden, zoekt jouw antwoord en leert niets."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "start",
     "title": "Soms begin je precies",
     "teach": [
      "Een verzorger roept: “Het hek van het apenverblijf staat open!”\n\nGeen breed begin. Vraag precies en kort: “Welk hek? Zit er iemand binnen?” En meld het meteen aan de leidinggevende die er is. Gevaar gaat voor elke volgorde.\n\nOok bij weinig tijd begin je precies: de vrachtwagen rijdt over vijf minuten weg."
     ],
     "why": [
      "Een brede vraag kost tijd. Als iemand gewond kan raken, is die tijd er niet, en heb je eerst de plaats en de mensen nodig."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "round",
     "title": "Zelf een trechter",
     "teach": [
      "Nu een ronde Echte situaties, op de werkvloer. Stel de vragen in de volgorde: breed, één precieze, controle. Zeg ze hardop, met een korte stilte ertussen."
     ],
     "why": [
      "De volgorde moet in je mond zitten voordat je hem in een echt gesprek nodig hebt."
     ],
     "drill": {
      "id": "real",
      "promptId": "work:w05"
     },
     "ask": [
      "r5"
     ]
    },
    {
     "id": "coach",
     "title": "Laat hem nadenken",
     "teach": [
      "Een nieuwe verzorger zegt: “Ik weet nooit of ik de portie goed heb.” Stel hem hardop drie vragen die hem laten nadenken, van breed naar precies. Wacht na elke vraag. Geef geen oplossing."
     ],
     "why": [
      "Je kent het antwoord misschien. Vindt hij het zelf, dan is het van hem."
     ],
     "voice": {
      "kind": "free",
      "text": "Een nieuwe verzorger zegt: “Ik weet nooit of ik de portie goed heb.” Vraag door, breed naar precies.",
      "seconds": 30,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "noFix",
       "oneOpen"
      ]
     },
     "ask": [
      "r2",
      "c0"
     ]
    }
   ],
   "said": "Wat je na een goede trechter kunt horen: “Ja, precies, dat is het.”",
   "recall": [
    {
     "q": "Stefan zegt: “Sinds de verbouwing loopt de keuken niet lekker.” Er is geen haast. Wat is je eerste vraag?",
     "hint": "Wat weet je al, en wat nog niet?",
     "options": [
      "“Wat gaat er sinds de verbouwing anders?”",
      "“Wat is er mis met de nieuwe indeling?”",
      "“Dus het komt door de verbouwing. Klopt dat?”",
      "“Hoe ver moet je nu lopen met een kar?”"
     ],
     "answer": "“Wat gaat er sinds de verbouwing anders?”",
     "why": "Breed eerst, zonder gok erin. “Wat is er mis met de indeling” begint ook met wat, maar over de indeling zei hij niets. Lopen is ook jouw idee. En controleren kan pas als je iets gehoord hebt."
    },
    {
     "q": "Stefan, dierenverzorger, komt bij je met een probleem over het voer. Zet jouw vier zinnen in een goede volgorde.",
     "kind": "order",
     "hint": "Waarmee eindig je, en waarom niet daarmee beginnen?",
     "items": [
      "“Wat gebeurde er vanochtend?”",
      "“Welke bak stond er bij de flamingo’s?”",
      "“Dus de verkeerde bak stond op de kar. Klopt dat?”",
      "“Goed, dan weet ik wat ik ga uitzoeken.”"
     ],
     "why": "Breed, precies, controle, en pas daarna wat jij gaat doen. Controleer je vóór de precieze vraag, dan controleer je je gok."
    },
    {
     "q": "Stefan wil beter worden in het plannen van de voerrondes. Welke vraag laat hem nadenken?",
     "hint": "Welke vraag kan alleen hij zelf beantwoorden?",
     "options": [
      "“Hoe laat begint de eerste ronde bij jullie?”",
      "“Wat vind je ervan om de rondes eerder te starten?”",
      "“Waaraan merk jij straks dat een ronde goed ging?”",
      "“Wie vult de kar voor de eerste ronde?”"
     ],
     "answer": "“Waaraan merk jij straks dat een ronde goed ging?”",
     "why": "De begintijd en wie de kar vult zijn feiten: handig voor jou, maar hij hoeft er niet bij na te denken. “Wat vind je ervan om eerder te starten” klinkt open, en jouw antwoord zit er al in."
    },
    {
     "q": "Je leert Stefan om zelf na te denken, en stelt hem dus vaak open vragen. Nu belt je leidinggevende: hoeveel vis ging er vandaag doorheen? Hij wacht aan de lijn, en Stefan weet het. Wat vraag je Stefan?",
     "hint": "Wil je dat hij leert, of wil je een getal?",
     "options": [
      "“Waar kun je opzoeken hoeveel vis er doorheen ging?”",
      "“Hoeveel kilo vis hebben jullie vandaag gebruikt?”",
      "“Vertel eens, hoe ging het vandaag met de vis?”",
      "“Ging er vandaag meer vis doorheen dan normaal?”"
     ],
     "answer": "“Hoeveel kilo vis hebben jullie vandaag gebruikt?”",
     "why": "Je wilt een getal, en dat weet hij. Een denkvraag kost hier tijd en klinkt als een toets. Vraag je of het meer was dan normaal, dan krijg je ja of nee en heb je nog geen getal. Laat hem een andere keer zelf zoeken, als er niemand aan de lijn wacht."
    },
    {
     "q": "Een collega komt binnenrennen: “Er ligt ammoniak op de vloer bij de koelcel!” Wat doe je als eerste?",
     "hint": "Kan er iemand gewond raken?",
     "options": [
      "Je vraagt breed wat er vanochtend bij de koelcel gebeurde",
      "Je vat samen wat je hoorde en vraagt of dat klopt",
      "Je vraagt wat hij zou willen dat er nu gebeurt",
      "Je vraagt waar en wie erbij is, en waarschuwt de leiding"
     ],
     "answer": "Je vraagt waar en wie erbij is, en waarschuwt de leiding",
     "why": "Iemand kan gewond raken: plaats, mensen en melden. Een brede vraag, een samenvatting of een denkvraag kost tijd die er niet is."
    },
    {
     "q": "Een dierverzorger vertelt: de koelcel is verplaatst, de karren botsen in de gang en de vogels krijgen hun voer te laat. Je wilt precies weten wat er bij de vogels misgaat. Welke vragen helpen? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Wat weet je nog niet precies over de vogels?",
     "options": [
      "“Wat speelt er naast de vogels nog in de keuken?”",
      "“Hoe laat kregen de vogels gisteren hun voer?”",
      "“Dus de koelcel moet terug naar zijn oude plek. Klopt dat?”",
      "“Welke kar komt als laatste bij de vogels aan?”",
      "“Zullen we voor de vogels een eigen kar regelen?”"
     ],
     "answers": [
      "“Hoe laat kregen de vogels gisteren hun voer?”",
      "“Welke kar komt als laatste bij de vogels aan?”"
     ],
     "why": "Je weet nu wat er allemaal speelt, dus vraag je door op één ding: hoe laat, of welke kar. Dat de koelcel terug moet, zei hij niet, dus dat kun je ook niet samenvatten. Een eigen kar is jouw oplossing, en je weet nog niet eens hoe laat “te laat” is."
    }
   ],
   "practice": [
    {
     "q": "Stefan, dierenverzorger, klaagt: een pinguïn eet ’s ochtends alleen haring uit de linkerbak. Je weet verder nog niets en wilt zijn hele verhaal horen. Welke vraag stel je?",
     "hint": "Begint die vraag bij zijn verhaal of bij de bak?",
     "options": [
      "“Heeft de rechterbak soms een andere soort haring?”",
      "“Eet hij de rechterbak ook op als de linker leeg is?”",
      "“Wat gebeurt er als je hem ’s ochtends voert?”",
      "“Dus hij wil alleen links, klopt dat precies zo?”"
     ],
     "answer": "“Wat gebeurt er als je hem ’s ochtends voert?”",
     "lintOk": "luchtig geval; de sleutel is de enige brede vraag",
     "why": "Breed eerst. Misschien staat er ’s ochtends iemand naast de rechterbak die hij niet mag. Pinguïns hebben ook kantoorpolitiek."
    }
   ],
   "situation": {
    "scene": "De dierentuinkeuken, half negen. Stefan: “Het voer voor de reptielen is weer verkeerd.” Je hebt tien minuten en niemand loopt gevaar.",
    "ask": "Welke drie vragen stel je, en in welke volgorde?",
    "model": "“Wat ging er vanochtend mis met het voer?” Dan: “Welke bak was het?” Dan: “Dus de schildpadden kregen het voer van de hagedissen. Klopt dat?”",
    "rubric": [
     "Je begon breed, niet bij je eigen gok",
     "Je precieze vraag ging over één ding",
     "Je eindigde met een controle"
    ]
   },
   "sayIt": "Kies een klacht die je vandaag hoorde. Zeg hardop je brede vraag, je precieze vraag en je controle.",
   "terms": [
    {
     "term": "trechter",
     "def": "De volgorde breed, precies, controle: eerst alles open, dan één ding, dan nagaan of je het goed hebt."
    },
    {
     "term": "denkvraag",
     "def": "Een vraag die de ander zelf laat nadenken, zonder dat jij het antwoord er al in stopt."
    }
   ]
  },
  {
   "id": "speak.talk.upward",
   "gist": "Zeg eerst kort waarom je vraagt, stel dan één vraag en wees stil; een half antwoord geef je terug.",
   "title": "Een lastige vraag naar boven",
   "pre": [
    {
     "q": "De sponsor van jouw project heeft al drie weken niets gezegd over het budget. Het team vraagt jou er steeds naar. Je hebt haar net alleen. Je wilt een duidelijk antwoord en geen ruzie. Hoe begin je?",
     "hint": "Wat weet zij niet over waarom je dit vraagt?",
     "options": [
      "“Is het budget nou geschrapt of niet?”",
      "“Er zijn mensen die zich zorgen maken over geld.”",
      "“Zal ik het budget anders maar zelf even inschatten?”",
      "“Het team vraagt het me: wat is er met het budget?”"
     ],
     "answer": "“Het team vraagt het me: wat is er met het budget?”",
     "why": "Ze hoort eerst waarom je het vraagt, en dan de vraag zelf. “Geschrapt of niet?” klinkt als een aanval. Zeg je dat mensen zich zorgen maken, dan vraag je niets, en krijg je misschien ook geen antwoord."
    }
   ],
   "parts": [
    {
     "id": "reason",
     "title": "Eerst de reden",
     "teach": [
      "Margriet is sponsor bij een woningcorporatie. Jij wilt weten of het geld voor fase twee er komt. Vraag je dat kaal, dan denkt ze: wie heeft hier gelekt?\n\nGeef je reden vooraf, in één zin en waar: “De aannemer moet vrijdag materiaal bestellen.” Daarna de vraag: “Komt het geld voor fase twee?”\n\nIn “Nederig adviseren: een relatie op niveau 2” staat nog meer over echt vragen."
     ],
     "why": [
      "Zonder reden vult zij de reden zelf in, vaak een slechtere dan de echte. Met een ware reden weet ze wat je met het antwoord doet."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "place",
     "title": "Alleen of in het overleg",
     "teach": [
      "Kies de plek naar wat je nodig hebt.\n\nHeeft iedereen aan tafel het antwoord nodig, en kan zij het daar geven? Dan in het overleg.\n\nGaat het over iets wat ze zelf nog moet beslissen, of brengt het haar in verlegenheid waar anderen bij zijn? Dan onder vier ogen.\n\nHeeft ze je net iets in vertrouwen verteld, dan breng je het niet zelf in de groep."
     ],
     "why": [
      "Voor een publiek moet iemand zijn gezicht houden. Dan krijg je eerder het veilige antwoord dan het echte."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "quiet",
     "model": {
      "id": "speak.talk.upward.quiet",
      "after": 0
     },
     "title": "Eén vraag, en dan niets",
     "teach": [
      "Je hebt het gevraagd. Nu komt de moeilijkste tel.\n\nVul de stilte niet op met: “…of misschien is het nog te vroeg, dat snap ik ook.” Daarmee geef je haar de uitweg die ze niet nodig had.\n\nKijk haar aan en wacht. In “Stilte als instrument” oefen je die stilte met je stem."
     ],
     "why": [
      "Wie zelf de vraag kleiner maakt, hoort meestal het kleine antwoord. Zij denkt na, en haar denktijd is niet jouw ongemak."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Margriet loopt met je naar de parkeerplaats. Jij: “De bewoners horen vrijdag de planning. Wat zeg ik over de balkons?” Ze blijft staan bij haar auto en kijkt naar de grond. Drie tellen. Vier.",
      "ask": "Wat doe je nu, en wat doe je niet?",
      "reveal": "Je wacht. Je zegt niet “Laat maar” en je noemt geen eigen voorstel.\n\nNa zes tellen zegt ze: “De balkons zitten er nog niet in. Dat wil ik zelf vertellen.”\n\nJe geeft terug: “Dus niet in de planning van vrijdag, en u vertelt het zelf. Klopt dat?”\n\n“Ja. En dank je dat je het eerst vroeg.”"
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "noanswer",
     "title": "Als ze niet antwoordt",
     "teach": [
      "Ze zegt: “Daar loop ik niet op vooruit.” Vraag één keer kleiner: “Wanneer weet u het wel?” Daarna is het klaar voor nu.\n\nOf ze geeft een half antwoord: “Tot de zomer loopt het door.” Zeg wat je hebt en vraag de rest: “Tot de zomer, dus. Wie besluit wat erna komt?”\n\nNiet drie keer drukken in een zaal. Spreek een moment af."
     ],
     "why": [
      "Een half antwoord is geen nee. Geef je het niet terug, dan neem je straks het hele antwoord mee naar je team, met een gat erin."
     ],
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Margriet antwoordt",
     "teach": [
      "Jij vroeg net of het geld voor fase twee er is. Tik op “Laat horen” en kijk weg. Reageer op wat ze zegt: een half antwoord geef je terug en je vraagt de rest. Daarna zegt ze nog iets."
     ],
     "why": [
      "De eerste keer klinkt als een antwoord. De tweede is half. Je oefent om allebei te horen."
     ],
     "voice": {
      "kind": "reply",
      "text": "Je vroeg de sponsor net of het geld voor fase twee er is. Dit zegt ze.",
      "lines": [
       "Goede vraag. We zitten in een drukke periode, dus daar wil ik nu niet op vooruitlopen.",
       "Kijk, de eerste twee flats kunnen we betalen. De rest ligt bij het bestuur."
      ],
      "earFirst": true,
      "after": "De eerste zin klonk als een antwoord, maar er zat er geen in. De tweede was half: voor twee flats is er geld. Open bleef hoe het met de rest gaat, en wanneer het bestuur dat beslist.",
      "seconds": 45,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "oneOpen",
       "thenQuiet"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat je na een goede vraag naar boven kunt horen: “Daar had ik zelf nog niet over nagedacht.”",
   "recall": [
    {
     "q": "De directeur heeft nieuwe openingstijden gekozen en niet gezegd waarom. Jij moet het uitleggen aan bewoners, dus je loopt bij haar binnen. Ze mag niet denken dat je kritiek hebt. Wat zeg je als eerste?",
     "hint": "Welke zin vertelt haar wat je met het antwoord doet?",
     "options": [
      "“Ik moet het bewoners uitleggen. Wat is de reden?”",
      "“Waarom zijn die openingstijden eigenlijk zo veranderd?”",
      "“Veel mensen vinden de nieuwe tijden echt erg lastig.”",
      "“Kunnen we de openingstijden niet beter terugdraaien?”"
     ],
     "answer": "“Ik moet het bewoners uitleggen. Wat is de reden?”",
     "why": "Eerst waarvoor je het nodig hebt, dan één vraag. “Waarom” zonder reden klinkt als kritiek, en wat mensen vinden of wat jij wilt terugdraaien is iets anders dan vragen."
    },
    {
     "q": "Jouw directeur zit vanmiddag in het teamoverleg. Welke vragen bewaar je voor onder vier ogen? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Wie mag het nog niet horen, en wie kan er lastig door komen te staan?",
     "options": [
      "Op welke dag de aannemer dit voorjaar begint",
      "Wanneer de samenvoeging ingaat die ze je gisteren in vertrouwen noemde",
      "Wie in de zomer de telefoon van het team aanneemt",
      "Waarom haar eigen budgetvoorstel is afgewezen",
      "Of het team vrij is op de dag na Hemelvaart"
     ],
     "answers": [
      "Wanneer de samenvoeging ingaat die ze je gisteren in vertrouwen noemde",
      "Waarom haar eigen budgetvoorstel is afgewezen"
     ],
     "lintOk": "een gewone teamvraag over een vrije dag; de woordlijst mist het verband",
     "why": "Wat in vertrouwen is verteld, breng je niet in de groep. Over een afgewezen voorstel praat ze liever niet waar iedereen bij is. De aannemer, de telefoon en de vrije dag zijn voor het hele team, en ze kan er gewoon antwoord op geven."
    },
    {
     "q": "Je vraagt je directeur: “Krijgen we de extra persoon in januari?” Ze kijkt uit het raam en zegt vijf tellen niets. Die persoon heb je in januari echt nodig. Wat doe je?",
     "hint": "Wat gebeurt er met haar antwoord als jij nu praat?",
     "options": [
      "Je voegt toe dat de persoon ook in februari kan komen",
      "Je wacht en blijft haar aankijken tot ze iets zegt",
      "Je zegt dat je het wel snapt als het nu niet kan zijn",
      "Je legt nog een keer uit waarom je die persoon nodig hebt"
     ],
     "answer": "Je wacht en blijft haar aankijken tot ze iets zegt",
     "why": "Waarschijnlijk denkt ze na over je vraag. Als je wacht, komt er een antwoord. Noem je zelf februari of zeg je dat je het snapt, dan geef je januari al weg voordat zij iets heeft gezegd. En met nog een uitleg stoor je haar bij het nadenken."
    },
    {
     "q": "Je vraagt de directeur naar het budget. Zij zegt: “Daar wil ik nu niet op vooruitlopen.” Je team wacht erop, dus je wilt niet met lege handen weggaan. Wat is de beste volgende zin?",
     "kind": "best",
     "hint": "Wat kun je wél van haar krijgen?",
     "options": [
      "“Ik begrijp het. Dan vraag ik het in het volgende overleg weer.”",
      "“Kom op, u weet toch wel of het doorgaat of niet?”",
      "“Geef dan maar aan of het vermoedelijk ja of nee wordt.”",
      "“Wanneer kan ik er bij u op terugkomen? Het team vraagt ernaar.”"
     ],
     "answer": "“Wanneer kan ik er bij u op terugkomen? Het team vraagt ernaar.”",
     "close": "“Ik begrijp het. Dan vraag ik het in het volgende overleg weer.”",
     "why": "Je vraagt kleiner: een moment in plaats van het antwoord, en zij kiest het. “Dan vraag ik het weer” is netjes, en genoeg als je weet dat het er dan ligt. Nu weet ze het dan misschien nog steeds niet. Aandringen maakt haar alleen voorzichtiger."
    },
    {
     "q": "Je vroeg de directeur of de extra monteur er in maart én in mei is. Antwoord: “Maart is geregeld.” Welke zin neemt dit mee en vraagt de rest?",
     "hint": "Wat heeft ze wel gezegd, en wat niet?",
     "options": [
      "“Maart staat dus. Wat is er nog nodig voor mei?”",
      "“Fijn, dan plan ik hem in voor maart en mei.”",
      "“Jammer, dan doen we mei zonder extra monteur.”",
      "“Duidelijk. Dan zeg ik het team dat het geregeld is.”"
     ],
     "answer": "“Maart staat dus. Wat is er nog nodig voor mei?”",
     "why": "Over mei zei ze niets: geen ja en geen nee. Wie een van de twee invult, belooft het team iets wat zij niet zei. En met “duidelijk” loop je weg met een half antwoord."
    },
    {
     "q": "Je wilt je directeur iets lastigs vragen, bijvoorbeeld of jullie afdeling verdwijnt. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "hint": "Wat moet zij weten, voordat de vraag komt?",
     "items": [
      "Kies of je het alleen of in het overleg vraagt",
      "Zeg in één zin waarom je het vraagt",
      "Stel één vraag en wees dan stil",
      "Herhaal wat je wel hoorde en vraag de rest of een moment"
     ],
     "why": "Eerst de plek, want daar hangt het antwoord van af. Dan de reden, dan de vraag, en pas na de stilte wat je met het antwoord doet."
    }
   ],
   "practice": [
    {
     "q": "Met kerst komt je schoonmoeder eten. Vorig jaar vond ze de kalkoen droog. Morgen doe je de boodschappen. Je wilt weten wat ze het liefst op haar bord heeft. Wat vraag je haar?",
     "hint": "Wat weet je na haar antwoord, en wat nog niet?",
     "options": [
      "“Ik maak dit jaar zalm. Dat vindt u toch ook wel lekker?”",
      "“Was de kalkoen vorig jaar te droog? U mag het zeggen, hoor.”",
      "“Ik doe morgen de boodschappen. Wat eet u graag met kerst?”",
      "“Ik verras u dit jaar. Is er ook iets wat u echt niet lust?”"
     ],
     "answer": "“Ik doe morgen de boodschappen. Wat eet u graag met kerst?”",
     "why": "Ze weet waarvoor je het vraagt, en ze kan van alles antwoorden. Vragen wat ze niet lust is handig als je wilt verrassen, maar dan weet je nog niet wat ze het liefst eet. Bij zalm heb je zelf al gekozen. Zegt ze “doe maar gewoon”? Dat is een half antwoord."
    }
   ],
   "situation": {
    "scene": "Overleg met Margriet, de sponsor. De bewonersavond is donderdag, en niemand weet of de nieuwe liften doorgaan. Jullie zijn na het overleg samen.",
    "ask": "Wat zeg je, en wat doe je daarna?",
    "model": "“Donderdag vragen de bewoners naar de liften, dus ik wil niets beloven wat niet klopt. Gaan ze door?” Dan wacht ik. Zegt ze: “Dat weet ik nog niet”, dan vraag ik wanneer wel.",
    "rubric": [
     "Je reden staat in één zin voor je vraag",
     "Je stelt één vraag en bent daarna stil",
     "Je vraagt een moment als ze niet antwoordt"
    ]
   },
   "sayIt": "Welke vraag durf je je leidinggevende niet goed te stellen? Zeg hardop je reden en daarna de vraag.",
   "terms": [
    {
     "term": "reden vooraf",
     "def": "In één zin zeggen waarom je het vraagt, voordat je de vraag stelt."
    },
    {
     "term": "half antwoord",
     "def": "Een antwoord dat een deel van je vraag beantwoordt; je geeft het terug en vraagt de rest."
    }
   ]
  },
  {
   "id": "speak.talk.opener",
   "gist": "Een praatje is een groet: begin bij wat jullie allebei zien, geef één ding van jezelf en stel één vraag terug.",
   "title": "Een eerste zin",
   "pre": [
    {
     "q": "Bij de koffie staat iemand die je één keer eerder hebt gezien. Je wilt iets zeggen, maar je weet niets slims. Wat doe je?",
     "hint": "Wat moet die eerste zin eigenlijk voor elkaar krijgen?",
     "options": [
      "Je wacht tot je iets te binnen schiet wat echt de moeite waard is",
      "Je zegt iets gewoons over wat jullie allebei zien, zoals de rij",
      "Je vraagt wat ze doet en hoe haar afdeling in elkaar zit",
      "Je knikt en pakt je telefoon, dan hoeft zij ook niets"
     ],
     "answer": "Je zegt iets gewoons over wat jullie allebei zien, zoals de rij",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Slim hoeft niet. Met een gewone zin over de rij laat je merken dat je haar ziet, en ze kan er makkelijk iets op terugzeggen. Vragen hoe haar hele afdeling in elkaar zit, is veel voor bij de koffie."
    }
   ],
   "parts": [
    {
     "id": "greeting",
     "title": "Een praatje is een groet",
     "teach": [
      "Je zit een paar weken bij een gemeente. In de koffiehoek staat Nel van de vergunningenbalie. “Hé, jij weer.”\n\nZe wil niet weten hoe lang je contract loopt. Ze zegt gedag, met een paar woorden extra. Jij zegt gedag terug.\n\nDie eerste zin heet je opener. Hij hoeft niets op te leveren: geen informatie, geen indruk, geen plan. Met “het regent” win je geen prijs, en dat hoeft ook niet."
     ],
     "why": [
      "In een studie onder 151 werkenden, vijftien werkdagen lang, gaven praatjes mensen een beter gevoel en leidden ze ook af (Methot en collega’s, 2021). Wel doen dus. Dat je het kort houdt, is ons advies."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "see",
     "title": "Begin bij wat jullie zien",
     "teach": [
      "Waar haal je die zin vandaan? Kijk om je heen. De rij, de regen, de printer, een doos koeken. Jullie zien het allebei, dus zij hoeft niets uit te leggen.\n\n“Die machine denkt er vandaag lang over na.”\n\nLiever over de dingen dan over haar. “Wat zie je er moe uit” is ook iets wat je ziet, maar nu moet zij zich verantwoorden bij iemand die ze niet kent."
     ],
     "why": [
      "Uit de praktijk: iets wat voor jullie neus gebeurt, vraagt geen voorkennis. De ander kan meedoen met drie woorden."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "detail",
     "model": {
      "id": "speak.talk.opener.detail",
      "after": 0
     },
     "title": "Eén ding van jezelf, dan terug",
     "teach": [
      "Na de opener geef je iets kleins van jezelf, je eigen detail: “Ik kwam op de fiets, dat was een vergissing.” Dan één vraag terug: “Jij ook nat geworden?”\n\nHet detail geeft haar iets om op te reageren. De vraag laat zien dat het niet alleen over jou gaat.\n\nHoud het klein. Eén detail is genoeg; je levensverhaal bewaar je voor een lange treinreis. En één vraag, geen rijtje."
     ],
     "why": [
      "Alleen vragen voelt al snel als een intake. Alleen vertellen voelt als zenden. Met een van elk kan zij kiezen hoeveel ze meedoet."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "short",
     "title": "Kort is geen nee",
     "teach": [
      "“Mm,” zegt Nel, en ze kijkt weer op haar scherm. Jij denkt: stom van mij.\n\nWaarschijnlijk niet. Misschien zit ze met een boze aanvrager in haar hoofd, of is het haar eerste kop. Een kort antwoord is geen afwijzing.\n\nLaat het dan zo: een knik, “succes”, en doorlopen. Morgen zeg je weer goedemorgen. Niet repareren met nog drie vragen, en niet vragen of je iets verkeerd deed."
     ],
     "why": [
      "Na een kennismaking denken mensen vaak dat de ander hen minder aardig vond dan het geval was (Boothby en collega’s, 2018). Je eigen oordeel achteraf is dus streng."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Koffiehoek, maandag. De bonen zijn op.\n\nJe eerste idee: niets zeggen, je kent Nel alleen van gezicht.\n\nWat je zegt: “Geen bonen. Ik had hier echt op gerekend. Is thee het veilige plan?”\n\n“Mm. Dinsdag komen ze,” zegt Nel, en ze loopt weg.\n\nJe loopt niet achter haar aan. Woensdag staat ze er weer. “En, bonen?” zegt ze. “Kom, ik weet een betere machine.”"
     },
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "round",
     "title": "Nu hardop",
     "teach": [
      "Een ronde Small talk. Er staat iemand bij het koffieapparaat die je nauwelijks kent, en die begint.\n\nGeef antwoord, doe er één ding van jezelf bij en eindig met één vraag. Zeg het zoals je het daar zou zeggen: met een beker in je hand, niet achter een spreekgestoelte."
     ],
     "why": [
      "In je hoofd is zo’n antwoord meteen af. Hardop merk je pas dat het drie keer zo lang wordt als je dacht."
     ],
     "drill": {
      "id": "smalltalk",
      "promptId": "scenario:s01"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat je kunt horen als het klikt: “O, jij ook?”",
   "recall": [
    {
     "q": "Nel zegt bij de koffie: “Hé, jij bent er ook weer.” Je wilt gewoon vriendelijk zijn. Welk antwoord past?",
     "hint": "Is dit een vraag die een antwoord nodig heeft?",
     "options": [
      "“Ja, ik zit hier volgens het contract nog tot eind maart, hoor.”",
      "“Goedemorgen! Ja, ik weer. De koffie hier begint me te bevallen.”",
      "“Ja! Hoeveel aanvragen liggen er nu eigenlijk bij jullie?”",
      "“Ja, om negen uur overleg, dan interviews, dan de stuurgroep.”"
     ],
     "answer": "“Goedemorgen! Ja, ik weer. De koffie hier begint me te bevallen.”",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Zij groet, jij groet terug. Met je einddatum beantwoord je een vraag die niemand stelde. Naar de aanvragen vragen kan in je interview. En je agenda is vooral voor jou spannend."
    },
    {
     "q": "Buiten giet het. Een medewerker die je niet kent heeft natte haren, en op tafel staat een taart. Welke zin begint bij wat jullie allebei zien, en gaat niet over haar?",
     "hint": "Waar kijken jullie allebei naar?",
     "options": [
      "“U bent flink nat geworden, zeg. Kwam u van ver op de fiets?”",
      "“Ik hoorde dat er een nieuw systeem komt. Werkt u daar al mee, toevallig?”",
      "“Die taart staat er vast niet voor niets. Weet u wie er jarig is?”",
      "“Goed dat ik u bij de taart tref. Ik ben hier voor de balies.”"
     ],
     "answer": "“Die taart staat er vast niet voor niets. Weet u wie er jarig is?”",
     "why": "De taart ligt voor jullie allebei op tafel. Haar natte haren zie je ook, maar die gaan over haar. Bij het nieuwe systeem en bij jouw balies gaat het over werk dat hier niet te zien is: daar moet ze eerst voor gaan nadenken. Taart is veilig. En lekker."
    },
    {
     "q": "Nel vraagt: “En, kun je het hier een beetje vinden?” Jullie staan te wachten op heet water. Welk antwoord maakt er een praatje van?",
     "hint": "Wat krijgt Nel in handen om mee verder te gaan?",
     "options": [
      "“Ja hoor, prima. Iedereen is hier heel aardig voor me.”",
      "“Ik zat eerst bij een bank, toen twee jaar in de zorg, en sinds mei hier.”",
      "“Gaat wel. Hoe lang werk jij hier, in welke functie en voor wie?”",
      "“Bijna. Gisteren zocht ik tien minuten naar de wc. Jij ook, in het begin?”"
     ],
     "answer": "“Bijna. Gisteren zocht ik tien minuten naar de wc. Jij ook, in het begin?”",
     "why": "Een klein verhaal van jezelf en één vraag. “Prima” is netjes en daarmee is het op. Je loopbaan is een lang verhaal voor een kopje thee. Drie vragen tegelijk klinken als een formulier."
    },
    {
     "q": "Je zegt tegen Nel dat de soep er goed uitziet. Ze zegt “Mm” en kijkt weer op haar telefoon. Je wilt de sfeer tussen jullie goed houden. Wat doe je?",
     "hint": "Wat weet je nu echt over wat ze van je vindt?",
     "options": [
      "Je laat het zo, en groet haar morgen weer net zo vrolijk",
      "Je vraagt nog iets, over haar weekend, om het goed te maken",
      "Je vraagt of je stoort, dan is dat meteen uit de lucht",
      "Je spreekt haar voortaan niet meer aan, ze wil het niet"
     ],
     "answer": "Je laat het zo, en groet haar morgen weer net zo vrolijk",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Eén “mm” zegt weinig: ze leest misschien iets vervelends. Nog een vraag kost haar nu moeite, en “stoor ik?” dwingt haar om jou gerust te stellen. Voor altijd zwijgen is veel gevolg voor één kom soep."
    },
    {
     "q": "Je vraagt Nel bij de lift hoe het gaat. “Druk,” zegt ze, zonder op te kijken. Je wilt vriendelijk blijven en haar niet ophouden. Wat doe je? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Bij welke reacties hoeft zij niets meer te doen?",
     "options": [
      "“Succes ermee” zeggen en doorlopen",
      "Uitleggen dat je gewoon even belangstelling wilde tonen",
      "Morgen gewoon weer goedemorgen zeggen",
      "Doorvragen waar het zo druk mee is, tot ze loskomt",
      "Aan haar buurman vragen wat ze tegen je heeft"
     ],
     "answers": [
      "“Succes ermee” zeggen en doorlopen",
      "Morgen gewoon weer goedemorgen zeggen"
     ],
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Zo blijft de deur open en kost het haar niets. Uitleggen, doorvragen en navragen maken van één druk moment iets waar ze op moet reageren."
    },
    {
     "q": "Aan de lunchtafel vraagt een man van de klant, die je nauwelijks kent: “Lekker weekend gehad?” Je wilt er een praatje van maken. Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Kijk bij elk antwoord wat hij ermee kan.",
     "options": [
      "“Ja, prima, niks bijzonders. En jij, waar ben je geweest en met wie?”",
      "“Ik heb zaterdag een kast in elkaar gezet en ik hield vier schroeven over.”",
      "“Ik zette een kast in elkaar en hield vier schroeven over. Jij nog geklust?”",
      "“Ja hoor. Heb jij de notulen van vrijdag al gezien? Daar stond nog iets in voor ons.”"
     ],
     "answer": "“Ik zette een kast in elkaar en hield vier schroeven over. Jij nog geklust?”",
     "close": "“Ik heb zaterdag een kast in elkaar gezet en ik hield vier schroeven over.”",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "De schroeven zijn iets om over te lachen, en de vraag geeft hem de beurt. Zonder vraag gaat het ook goed als jullie elkaar al kennen. Bij iemand van de klant moet hij dan zelf bedenken of hij mee mag doen."
    }
   ],
   "practice": [
    {
     "q": "Vier plekken, vier eerste zinnen. Welke zin begint bij wat jullie daar allebei zien? Koppel.",
     "kind": "match",
     "hint": "Zoek in elke zin het ding waar je naar kijkt.",
     "pairs": [
      [
       "De koffiemachine piept en doet niets",
       "“Hij wil eerst aandacht, geloof ik.”"
      ],
      [
       "De vergaderzaal zit nog op slot",
       "“Wie van ons heeft de sleutel níét?”"
      ],
      [
       "Er staat een doos gevulde koeken",
       "“Iemand heeft iets te vieren, of goed te maken.”"
      ],
      [
       "De printer knippert rood",
       "“Ik durf niet eens te kijken welke lade.”"
      ]
     ],
     "why": "Geen van de vier is geestig genoeg voor de televisie, en dat hoeft ook niet. Ze wijzen naar iets wat de ander al ziet, en daar kan iedereen iets op terugzeggen."
    }
   ],
   "situation": {
    "scene": "De koffiehoek, kwart over acht. Op de machine hangt een briefje: “Defect.” Een vrouw die je nog nooit hebt gesproken vult haar theeglas.",
    "ask": "Wat zeg je tegen haar?",
    "model": "“Dat briefje ken ik nu al, en ik ben hier pas een week. Is thee hier het vaste noodplan?”",
    "rubric": [
     "Je begint bij iets wat jullie allebei zien",
     "Er zit één klein ding van jezelf in",
     "Je sluit af met één vraag waar ze kort op mag antwoorden"
    ]
   },
   "sayIt": "Kies iemand die je morgen tegenkomt en nauwelijks kent. Kijk in gedachten om je heen en zeg hardop je eerste zin.",
   "terms": [
    {
     "term": "opener",
     "def": "Je eerste zin tegen iemand. Hij is een groet en hoeft niets op te leveren."
    },
    {
     "term": "eigen detail",
     "def": "Een klein, concreet ding over jezelf waar de ander op kan reageren."
    }
   ]
  },
  {
   "id": "speak.talk.exit",
   "gist": "Geef de ander iets om op door te gaan, pak op wat hij aanbiedt, en stop met een vriendelijke zin en een reden die klopt.",
   "title": "Doorpraten en netjes stoppen",
   "pre": [
    {
     "q": "Op een borrel praat je al tien minuten met iemand. Over een kwartier gaat je trein. Hoe rond je het gesprek het best af?",
     "hint": "Wat weet de ander na jouw actie over waarom je weggaat?",
     "options": [
      "Je wacht op een stilte en loopt dan rustig verder",
      "Je zegt dat je nog even een collega moet spreken",
      "Je zegt dat je trein zo gaat, en dat je het leuk vond",
      "Je zegt: “Nou, dan ga ik maar weer eens”"
     ],
     "answer": "Je zegt dat je trein zo gaat, en dat je het leuk vond",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Met één eerlijke zin weet hij waarom je gaat, en dat het niet aan hem ligt. “Dan ga ik maar weer eens” is netjes, maar misschien denkt hij dat je hem saai vond. En de collega is een smoes: even later ziet hij je met je jas aan naar buiten lopen."
    }
   ],
   "parts": [
    {
     "id": "offer",
     "title": "Gooi een haakje uit",
     "teach": [
      "Pieter werkt in het testlab van een kabelfabriek. Bij de lunch vraagt hij: “Goed weekend?” Zeg jij “prima”, dan moet hij zelf iets nieuws verzinnen.\n\nProbeer: “Prima, de keuken is eruit. Ik ben nog nooit zo blij geweest met een kantine.”\n\nNu kan hij kiezen: de keuken, het klussen, de kantine. Dat is een haakje uitgooien: iets in je antwoord stoppen waar de ander mee verder kan. Eén is genoeg. Een bouwverslag met foto’s is een lezing."
     ],
     "why": [
      "Een antwoord zonder inhoud legt al het werk bij de ander. Die moet de volgende vraag uit het niets halen, en houdt dat niet lang vol."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "take",
     "title": "Pak op wat hij aanbiedt",
     "teach": [
      "Pieter doet het ook: “Klussen, ja. Ik heb een caravan die elk voorjaar iets nieuws verzint.”\n\nDaar ga je op in: “Wat heeft hij dit jaar bedacht?”\n\nNiet terug naar je eigen keuken, en niet ineens over het testplan. Wat hij uit zichzelf noemt, daar wil hij meestal wel over praten. Jij hoeft dus niets slims te verzinnen: het onderwerp ligt al op tafel, naast zijn boterham."
     ],
     "why": [
      "Hij koos die caravan zelf. Een onderwerp uit jouw hoofd heeft hij niet gekozen, en misschien heeft hij er niets over te zeggen."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "stop",
     "model": {
      "id": "speak.talk.exit.stop",
      "after": 0
     },
     "title": "Eén slotzin, met een echte reden",
     "teach": [
      "Een praatje mag op. Sluit het zelf af met een slotzin: iets aardigs over wat hij vertelde, plus waarom je gaat. “Ik moet om één uur aan de testbank staan. Succes met je caravan.”\n\nNeem de echte reden. Wie “even koffie halen” zegt en aan zijn bureau gaat zitten, wordt gezien. Niets bijzonders te doen? “Ik ga weer aan de slag” is waar genoeg.\n\nEn dan ga je ook echt."
     ],
     "why": [
      "In een onderzoek naar 932 gesprekken stopte er bijna geen op het moment dat allebei dat wilden (Mastroianni en collega’s, 2021). Mensen wisten het ook niet van elkaar. Iemand moet het dus zeggen."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Vrijdag, de kantine. Pieter: “En, lukt het al een beetje, met al die kabels?”\n\nJe eerste idee: “Ja, goed.”\n\nWat je zegt: “Ik herken nu een haspel. Maandag nog niet.”\n\nPieter grijnst. “Wacht tot je er een met de hand hebt moeten terugrollen. Heb ik een hele zomer gedaan.”\n\nJe pakt het: “Een hele zomer? Waar was de motor?”\n\n“Die was ik.”\n\nTien minuten later: “Mijn trein gaat om half vijf. Ik kijk nu anders naar die haspels.”"
     },
     "ask": [
      "r2",
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Aan tafel",
     "teach": [
      "Een ronde Small talk, aan een klantdiner. De plantmanager zit naast je en begint.\n\nGeef antwoord met één haakje erin. Houd het kort genoeg voor iemand met een vork in zijn hand, en geef daarna hem de beurt."
     ],
     "why": [
      "Aan tafel kan hij niet weg. Na een kort antwoord kiest hij zelf of hij doorvraagt; na drie minuten kiest hij niets meer."
     ],
     "drill": {
      "id": "smalltalk",
      "promptId": "scenario:s02"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "say",
     "title": "Alleen de slotzin",
     "teach": [
      "Nu oefen je het einde. Pieter vertelt al een kwartier over zijn volkstuin en de slakken, en jij moet naar de trein.\n\nNeem je slotzin op: iets van hem erin, de echte reden, en dan niets meer. Geen “nou ja”, geen sorry, geen tweede afscheid."
     ],
     "why": [
      "Wie na zijn slotzin doorpraat, maakt het gesprek weer open. Dan moet je nog een keer afscheid nemen, en dat is lastiger."
     ],
     "voice": {
      "kind": "free",
      "text": "Pieter praat al een kwartier over zijn volkstuin en de slakken. Jouw trein gaat om kwart voor vijf.",
      "seconds": 15,
      "measure": [
       "pace",
       "endings"
      ],
      "check": [
       "hisWord",
       "thenQuiet"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c0"
     ]
    }
   ],
   "said": "Wat je na een goede slotzin kunt horen: “Ga maar gauw. Volgende week de rest.”",
   "recall": [
    {
     "q": "Een inkoper van de kabelfabriek vraagt: “En, hoe was je vakantie?” Met welk antwoord geef je hem iets waar hij op door kan vragen?",
     "hint": "Bij welk antwoord weet hij meteen wat hij kan vragen?",
     "options": [
      "“Heel goed, echt even bijgekomen. Lekker rustig gehad, dank je.”",
      "“Goed. We gingen kamperen en de eerste nacht dreef mijn matras weg.”",
      "“Goed. Maandag Lyon, dinsdag Avignon, woensdag de kust, toen Nice.”",
      "“Goed, dank je wel. Maar nu weer snel aan de slag, want er ligt genoeg.”"
     ],
     "answer": "“Goed. We gingen kamperen en de eerste nacht dreef mijn matras weg.”",
     "why": "Van één drijvend matras wil je meer weten. “Lekker rustig” is aardig en dood. De hele route is een reisverslag, daar zit geen plek in om in te springen. “Weer aan de slag” sluit af."
    },
    {
     "q": "Pieter zegt: “Rustig weekend. Alleen zaterdag met de kinderen in een stoomtrein gezeten.” Je wilt er een leuk praatje van maken. Wat zeg je?",
     "hint": "Welk woord van hem is het levendigst?",
     "options": [
      "“Wat leuk. Wij zijn zaterdag naar de bouwmarkt geweest.”",
      "“Fijn. Heb je nog naar de metingen van vrijdag kunnen kijken?”",
      "“Een echte stoomtrein? Wie vond dat het mooist, jij of zij?”",
      "“Leuk. En verder, nog iets anders gedaan dit weekend?”"
     ],
     "answer": "“Een echte stoomtrein? Wie vond dat het mooist, jij of zij?”",
     "why": "Je blijft bij wat hij zelf op tafel legde. De bouwmarkt haalt het naar jou, de metingen halen het naar werk. En met “nog iets anders” zeg je dat die trein niet genoeg was."
    },
    {
     "q": "Op een borrel praat je al twintig minuten met een man over zijn zeilboot. Niemand wacht op je, maar je wilt ook de rest van de zaal nog zien. Je wilt eerlijk zijn en hem niet beledigen. Welke zin zeg je?",
     "hint": "Welke zin kun je morgen nog waarmaken?",
     "options": [
      "“Mooie boot. Ik ga nog even de zaal rond. Behouden vaart!”",
      "“Ik haal even wat te drinken. Blijf staan, ik ben zo terug.”",
      "“Ik zie mijn collega zwaaien, die heeft me dringend nodig.”",
      "“Tja, zo zie je maar. Het is alweer bijna zes uur, hè.”"
     ],
     "answer": "“Mooie boot. Ik ga nog even de zaal rond. Behouden vaart!”",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Even de zaal rond mag gewoon, daar is een borrel voor. Het drankje en de zwaaiende collega zijn verzonnen, en hij kan het zien. Bij “bijna zes uur” moet hij raden wat je bedoelt."
    },
    {
     "q": "Je klant vertelt in de gang enthousiast over haar nieuwe keuken. Over drie minuten begint jouw overleg. Wat is het beste om te doen?",
     "kind": "best",
     "hint": "Wat weet zij na jouw zin, en wat niet?",
     "options": [
      "Je luistert tot ze klaar is, en loopt dan snel naar je overleg",
      "Je zegt: “Ik moet ervandoor, sorry!” en loopt door",
      "Je zegt: “Leuk! Hier moeten we het nog eens over hebben.”",
      "Je zegt: “Mijn overleg begint zo. Succes met de keuken!”"
     ],
     "answer": "Je zegt: “Mijn overleg begint zo. Succes met de keuken!”",
     "close": "Je zegt: “Ik moet ervandoor, sorry!” en loopt door",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Ze hoort waarom je gaat en dat je luisterde. “Sorry, ervandoor” is eerlijk, en genoeg als je al te laat bent, maar dan weet ze niet of je haar verhaal hoorde. “Nog eens over hebben” klinkt warm, maar het is een belofte, en ze weet niet dat je moet gaan."
    },
    {
     "q": "Iemand vraagt: “Nog iets leuks gedaan?” Bij welke antwoorden krijgt de ander iets in handen om op door te gaan? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Kun je bij dit antwoord een vraag bedenken die niet “wat dan?” is?",
     "options": [
      "“Gehockeyd. Wij stonden om half negen klaar en de scheids niet.”",
      "“Nee joh, niet veel bijzonders eigenlijk, het was wel rustig.”",
      "“De soep van mijn oma nagemaakt. Zij mag het nooit horen.”",
      "“Ja hoor, best wel, het was een prima weekend. En jij dan?”",
      "“Ach, gewoon een weekend, je kent het wel, zo weer voorbij.”"
     ],
     "answers": [
      "“Gehockeyd. Wij stonden om half negen klaar en de scheids niet.”",
      "“De soep van mijn oma nagemaakt. Zij mag het nooit horen.”"
     ],
     "why": "De scheidsrechter en de soep roepen vanzelf een vraag op. “En jij?” geeft de beurt terug zonder iets erbij, dus de ander begint weer van voren."
    },
    {
     "q": "Pieter vertelt je na het werk over de meervallen in zijn aquarium. Je fiets staat bij de fietsenmaker, en die sluit om vijf uur. Je wilt eerlijk zijn, en toch hartelijk. Wat zeg je?",
     "hint": "Leg elke zin naast de twee dingen die je weet.",
     "options": [
      "“Ik moet gaan, ik heb nog een hoop te doen. Tot gauw weer!”",
      "“De fietsenmaker sluit om vijf uur. Doe de meervallen de groeten.”",
      "“Leuk, dat aquarium! Ik moet even bellen, ik ben zo terug.”",
      "“Ik moet naar de fietsenmaker. Sorry dat ik je onderbreek.”"
     ],
     "answer": "“De fietsenmaker sluit om vijf uur. Doe de meervallen de groeten.”",
     "why": "Je noemt de echte reden, en iets van hem: zo weet hij dat je luisterde. “Sorry dat ik je onderbreek” is ook eerlijk, maar maakt van een gewoon afscheid iets vervelends. “Een hoop te doen” klinkt als een smoes, en “zo terug” is er een."
    }
   ],
   "practice": [
    {
     "q": "De plantmanager komt bij de poort naast je staan en vraagt of het een beetje lukt. Er volgt een kort praatje dat jij afsluit. Zet het in de goede volgorde.",
     "kind": "order",
     "hint": "Welke zin kan er niet zijn zonder de zin van een ander ervoor?",
     "items": [
      "“Aardig. Ik ben net wel verdwaald tussen de haspels.”",
      "“Verdwaald? Vorig jaar liep hier een koerier een halfuur rond.”",
      "“Een halfuur! Heeft dat pakje het nog gehaald?”",
      "“Ik moet door naar het testlab. Als ik het vind.”"
     ],
     "why": "Jij gooit het verdwalen uit, hij komt met de koerier, jij pakt die op, en je sluit af met iets uit het gesprek zelf. De koerier is voor zover bekend weer terecht."
    }
   ],
   "situation": {
    "scene": "Na je presentatie sta je met een productieleider bij de kapstok. Hij zegt: “Morgen ben ik vrij. Eindelijk de schuur.” Over twee minuten vertrekt je lift.",
    "ask": "Wat zeg je op zijn schuur, en hoe sluit je daarna af?",
    "model": "“Vrij, met een schuur. Is dat opruimen of afbreken?” En na zijn antwoord: “Mijn lift staat te wachten. Ik hoop dat je de vloer terugvindt.”",
    "rubric": [
     "Je eerste zin gaat op de schuur in",
     "Je noemt de echte reden waarom je gaat",
     "Je afscheid is kort en daarna ben je weg"
    ]
   },
   "sayIt": "Iemand vraagt morgen hoe je weekend was. Zeg nu hardop een antwoord van twee zinnen met één haakje erin.",
   "terms": [
    {
     "term": "haakje uitgooien",
     "def": "Iets in je antwoord stoppen waar de ander een vraag over kan stellen of op door kan gaan."
    },
    {
     "term": "slotzin",
     "def": "De zin waarmee je een praatje afsluit: iets vriendelijks en de echte reden dat je gaat."
    }
   ]
  },
  {
   "id": "speak.talk.floor",
   "gist": "Lees eerst de plek en de handen, vraag naar het werk dat je ziet, en blijf dezelfde op de vloer en boven.",
   "title": "Op de vloer en bij de directie",
   "pre": [
    {
     "q": "Eerste dag in een glasfabriek. Een operator pakt flessen van een lopende band en keurt ze. Hij kent je niet. Wanneer begin je een praatje?",
     "hint": "Kijk vanuit hem: wat kost jouw zin hem nu?",
     "options": [
      "Meteen, anders denkt hij dat je hem staat te controleren",
      "Als hij even opkijkt of de band stilstaat, en dan kort",
      "Aan het eind van zijn dienst, dan stoor je zeker niet",
      "Zodra je naast hem staat, hard genoeg om over de band te komen"
     ],
     "answer": "Als hij even opkijkt of de band stilstaat, en dan kort",
     "why": "Hij heeft zijn ogen en handen nodig voor de flessen, dus een gesprek stoort hem nu. Staat de band stil of kijkt hij op, dan heeft hij even tijd. Aan het eind van zijn dienst wil hij waarschijnlijk naar huis."
    }
   ],
   "parts": [
    {
     "id": "place",
     "title": "Lees eerst de plek",
     "teach": [
      "Op de vloer werkt een praatje anders dan bij de koffie. Kijk eerst. Hoe luid is het? Wat doet hij? Hoeveel tijd is er?\n\nEn wie komt naar wie? Jij loopt zijn werkplek in, dus jij bent de gast. Zeg wie je bent en wat je komt doen. Bij het koffieapparaat koos hij zelf om daar te staan en kan hij weglopen. Aan zijn machine niet."
     ],
     "why": [
      "Wie aan een lopende band werkt, kan niet weg als jij begint. Hij kan alleen ondergaan dat je er staat."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "hands",
     "title": "Kijk naar zijn handen",
     "teach": [
      "Aziz keurt flessen aan het eind van de koeloven. Elke paar tellen pakt hij er een. Nu geen vraag.\n\nEen goed moment: de band staat stil, hij kijkt zelf op, of hij heeft niets in zijn handen. Twijfel je: “Komt het uit?” Een nee is goed: “Dan kom ik later.”\n\nGevaar staat hier los van. Kan iemand zich bezeren, dan waarschuw je meteen, en haal je de leidinggevende op de vloer erbij."
     ],
     "why": [
      "Een fles die hij mist terwijl hij jou antwoordt, kan bij de klant belanden. Jouw vraag kan tien minuten wachten."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "curious",
     "model": {
      "id": "speak.talk.floor.curious",
      "after": 0
     },
     "title": "Nieuwsgierig, niet wroeten",
     "teach": [
      "Vraag naar wat voor je neus gebeurt: “Waar kijk je naar, bij zo’n fles?” Daar weet hij alles van en jij niets, en dat mag je laten merken.\n\nLaat nog weg: wie er slordig werkt, wat hij verdient, hoe het thuis is, en wat hij van zijn baas vindt. Schrijf je iets op, zeg dan waarvoor en of zijn naam erbij staat. Weet je dat niet, zeg dat ook, en zoek het uit."
     ],
     "why": [
      "Bij vragen over mensen gaat hij zich afvragen wat jij met het antwoord doet. Bij een vraag over de fles in zijn hand ziet hij dat meteen."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Je staat bij de keuring met een map onder je arm. Aziz houdt een fles tegen de lamp, en gooit hem in de schervenbak. Hij heeft oordoppen in. Jij wilt weten waarom die fles eruit moest, en of dat vaak gebeurt.",
      "ask": "Wat doe je nu, en wat zeg je straks?",
      "reveal": "Nu: een knik, meer niet. Zijn handen zijn bezig en hij hoort je slecht.\n\nAls de band stilstaat: “Ik kijk deze week mee, van het adviesbureau. Komt het uit? Waaraan zag je dat die fles niet goed was?”\n\nAziz pakt de volgende afkeur en houdt hem voor de lamp. “Belletje in de hals. Nee, daar. Je kijkt alsof je wijn gaat proeven.”\n\nHoe vaak het gebeurt, vraag je later. Met een pen in de aanslag klinkt dat als een telling van zijn fouten."
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "same",
     "title": "Boven en beneden dezelfde",
     "teach": [
      "Met de directeur heb je vaak een afspraak, een kamer en twintig minuten. Je zinnen gaan over andere dingen en komen sneller bij de kern.\n\nJij verandert niet: dezelfde jij. Geen nagedaan accent op de vloer, geen gespeelde liefde voor hun voetbalclub, en boven niet ineens deftige woorden. Zeg op de vloer niets over de directie dat je boven niet zou zeggen, en andersom."
     ],
     "why": [
      "De vloer en de directie spreken elkaar ook. Wie twee verhalen heeft, valt een keer door de mand, en is dan in beide kamers zijn krediet kwijt."
     ],
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "round",
     "title": "De eerste operator",
     "teach": [
      "Nu een ronde uit de echte wereld: je eerste dag bij een nieuwe klant, en je spreekt een operator aan.\n\nBedenk eerst waar ze staat en wat haar handen doen. Zeg dan hardop je eerste zinnen: wie je bent, waarom je er bent, en je vraag.\n\nDe opdracht vraagt wat haar stoort. Aan het werk mag dat, aan mensen niet. Begin bij iets wat je ziet, en houd je vraag klein. Zegt ze niets, dan is dat ook goed."
     ],
     "why": [
      "Zo’n eerste vraag klinkt op papier gewoon. Hardop hoor je of het een vraag is of een inspectie."
     ],
     "drill": {
      "id": "real",
      "promptId": "work:w22"
     },
     "ask": [
      "r5"
     ]
    },
    {
     "id": "say",
     "title": "Nu voor de directeur",
     "teach": [
      "Dezelfde ochtend, andere plek. De directeur staat naast je bij de lift en heeft twee minuten.\n\nNeem op wat je zegt: iets wat je vanochtend zag, en één vraag waarop meer kan komen dan ja of nee. Noem niemand bij naam. En praat zoals je beneden praatte, alleen over iets anders."
     ],
     "why": [
      "Bij een directeur is de verleiding groot om alles te melden wat je zag. Wat je van een operator hoorde, is nog geen bericht voor boven."
     ],
     "voice": {
      "kind": "free",
      "text": "De directeur van de glasfabriek, bij de lift, twee minuten. Jij stond vanochtend een uur bij de keuring van de flessen.",
      "seconds": 20,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "oneOpen",
       "calmPace"
      ],
      "compare": "none"
     },
     "ask": [
      "r6",
      "c0"
     ]
    }
   ],
   "said": "Wat je op de vloer kunt horen als het goed zat: “Kom, ik laat het je zien.”",
   "recall": [
    {
     "q": "In de vormhal dragen jullie oordoppen, zo luid is het. Een operator loopt heen en weer tussen twee machines. Jij hebt een vraag die vandaag of morgen beantwoord mag worden. Wat doe je?",
     "hint": "Wat doet jouw vraag met zijn looproute?",
     "options": [
      "Je stelt je vraag hard en kort, dan is het zo gebeurd",
      "Je wenkt hem even naar je toe, dan hoeft hij niet te zoeken",
      "Je vraagt het aan de ploegleider, dan heeft hij geen last",
      "Je knikt, gaat opzij en wacht op een rustig moment"
     ],
     "answer": "Je knikt, gaat opzij en wacht op een rustig moment",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Je vraag heeft geen haast en zijn machines wel. Wenken haalt hem van zijn werk. De ploegleider weet vast iets, maar dat is hoe hij denkt dat het gaat, niet hoe de operator het doet."
    },
    {
     "q": "De band loopt. Aziz kijkt even op en zegt: “Zeg het maar, maar ik kijk je niet aan.” Je hebt tien vragen over de keuring. Wat doe je?",
     "hint": "Waar gaf hij precies ruimte voor?",
     "options": [
      "Je stelt ze vlot achter elkaar, nu hij ja heeft gezegd",
      "Je stelt er één, en vraagt wanneer de rest wel kan",
      "Je zegt dat het niet hoeft en loopt verder zonder vraag",
      "Je wacht tot hij je wel aankijkt, al duurt dat de middag"
     ],
     "answer": "Je stelt er één, en vraagt wanneer de rest wel kan",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Hij biedt een klein beetje aandacht, met zijn ogen op de flessen. Tien vragen is veel meer dan dat. Weglopen weigert wat hij aanbood, en staan wachten kijkt hem op de vingers."
    },
    {
     "q": "Eerste dag aan de band, je kent niemand. Welke vragen zijn nieuwsgierig zonder te wroeten? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Bij welke vraag kan het antwoord iemand later last geven?",
     "options": [
      "“Waar let je op als je zo’n fles omhoog houdt?”",
      "“Wie van de andere ploeg maakt de meeste fouten?”",
      "“Wat doe je als de band opeens stilvalt?”",
      "“Is jullie ploegleider een beetje te doen?”",
      "“Hoe lang duurde het voor je dat zo snel zag?”"
     ],
     "answers": [
      "“Waar let je op als je zo’n fles omhoog houdt?”",
      "“Wat doe je als de band opeens stilvalt?”",
      "“Hoe lang duurde het voor je dat zo snel zag?”"
     ],
     "why": "Deze drie gaan over zijn werk en zijn vak. De andere twee vragen een oordeel over mensen die er niet bij zijn, aan iemand die niet weet waar dat terechtkomt."
    },
    {
     "q": "Een operator vroeg hoe je het hier vindt, en je zei: leuke mensen, sombere kantine. ’s Middags vraagt de directeur hetzelfde. Zij en de operators spreken elkaar geregeld. Wat is het beste antwoord?",
     "kind": "best",
     "hint": "Wat als zij en de operator elkaar straks spreken?",
     "options": [
      "Dat je onder de indruk bent van haar bedrijf en de koers",
      "Iets over de mensen; de kantine valt buiten je opdracht",
      "Leuke mensen, en eerlijk gezegd een wat sombere kantine",
      "Dat de operators de kantine somber vinden en anders willen"
     ],
     "answer": "Leuke mensen, en eerlijk gezegd een wat sombere kantine",
     "close": "Iets over de mensen; de kantine valt buiten je opdracht",
     "why": "Het is jouw eigen indruk, dus die kun je op beide plekken geven. De kantine weglaten is netjes, en prima als je er nog tegen niemand over begon. Hier zijn er dan twee verschillende antwoorden. En met “de operators vinden” leg je jouw woorden in hun mond."
    },
    {
     "q": "Een collega vloekt op de vloer mee en doet alsof hij fan is van de club van de ploeg. Hij houdt niet van voetbal. “Zo gaan ze praten,” zegt hij. Wat is het sterkste bezwaar?",
     "hint": "Wat gebeurt er bij de eerste vraag over de wedstrijd van zondag?",
     "options": [
      "Dat vloeken op het werk niet past bij een adviesbureau",
      "Dat hij zo meer tijd kwijt is aan voetbal dan aan het werk",
      "Dat ze het merken als het gespeeld is, en hem minder geloven",
      "Dat de directeur het kan horen en dan denkt dat hij partij kiest"
     ],
     "answer": "Dat ze het merken als het gespeeld is, en hem minder geloven",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Eén vraag over de opstelling en hij staat met zijn mond vol tanden. Vloeken en tijd zijn te bespreken, maar het echte risico is dat ze daarna ook zijn belangstelling voor het werk niet meer geloven."
    },
    {
     "q": "Een operator heeft net haar machine stilgezet en trekt haar handschoenen uit. Ze kent je niet en kijkt je aan. Jij wilt haar iets vragen over haar werk. Welke opening past?",
     "hint": "Wat wil zij eerst weten over iemand met een map?",
     "options": [
      "“Hoi, ik kijk hier deze week mee voor het bureau. Kom ik gelegen?”",
      "“Hoi! Mooie machine heb je zeg. Hoe oud is dat apparaat eigenlijk wel niet?”",
      "“Hoi, ik zoek hier verspilling. Waar verlies jij de meeste tijd?”",
      "“Hoi, niet schrikken hoor, ik kom hier echt niemand controleren.”"
     ],
     "answer": "“Hoi, ik kijk hier deze week mee voor het bureau. Kom ik gelegen?”",
     "why": "Ze weet wie je bent en mag nee zeggen. De machine is een aardig onderwerp, maar ze weet nog niet wie het vraagt. “Verspilling zoeken” klinkt als een controle, en “niet schrikken” ook, op zijn eigen manier."
    },
    {
     "q": "De directeur vraagt bij de lift: “En, wat zeggen ze beneden?” Je sprak pas één operator. Hij baalt van het nieuwe rooster en weet niet dat jij dit aan de directeur kunt vertellen. Wat kun je het best zeggen?",
     "hint": "Van wie is dat verhaal, en weet hij dat jij hier staat?",
     "options": [
      "“Eén van hen baalt van het nieuwe rooster, ik zeg niet wie.”",
      "“Ze lijken beneden best tevreden, niets bijzonders gehoord.”",
      "“Ik sprak er pas één. Wat wilt u zelf van hen weten?”",
      "“Het nieuwe rooster zit ze dwars, dat moet u echt weten.”"
     ],
     "answer": "“Ik sprak er pas één. Wat wilt u zelf van hen weten?”",
     "why": "Je bent eerlijk over hoe weinig je weet, en wat de operator je vertelde blijft tussen jullie. Zonder naam kan de directeur nog steeds raden wie het was. “Best tevreden” is niet waar, en “het zit ze dwars” maakt van één man een hele ploeg."
    }
   ],
   "practice": [
    {
     "q": "Je bent een ochtend in een fabriek en wilt een operator iets vragen over zijn werk. Je ziet hem op vier momenten. Wat doe je op elk moment?",
     "kind": "match",
     "hint": "Kijk per moment of hij kan, en of hij wil.",
     "pairs": [
      [
       "De band loopt en zijn handen zijn bezig",
       "Knikken en wachten"
      ],
      [
       "De band staat stil en hij kijkt je aan",
       "Zeggen wie je bent en vragen of het uitkomt"
      ],
      [
       "Hij zit in de pauzeruimte met zijn brood",
       "Een gewoon praatje, je vragen kunnen later"
      ],
      [
       "Hij zegt: “Nu even niet”",
       "“Prima, ik probeer het vanmiddag”"
      ]
     ],
     "why": "Heeft hij zijn handen vol, dan stoor je hem. Staat de band stil, dan heeft hij tijd, maar hij weet nog niet wie je bent. Zijn pauze is van hem, dus praat dan niet over je vragen. En zegt hij nee, dan kom je later terug."
    }
   ],
   "situation": {
    "scene": "De menghal van de glasfabriek. Een operator loopt met een emmer scherven naar de trechter. Jij wilt weten hoe hij bepaalt hoeveel scherven erbij gaan. Hij kent je niet.",
    "ask": "Wat doe je nu, en wat zeg je daarna?",
    "model": "Ik ga opzij en wacht tot de emmer leeg is. Dan: “Ik loop deze week mee van het adviesbureau. Heb je een minuut? Waaraan zie je hoeveel scherven erbij kunnen?”",
    "rubric": [
     "Je wacht tot zijn handen vrij zijn",
     "Je zegt wie je bent en laat hem nee kunnen zeggen",
     "Je vraagt naar het werk dat je voor je ziet"
    ]
   },
   "sayIt": "Zeg hardop hoe je jezelf in twee zinnen voorstelt aan iemand die staat te werken. Zeg ze daarna nog eens alsof het de directeur is.",
   "terms": [
    {
     "term": "goed moment",
     "def": "Een moment waarop de ander kan praten: de handen vrij, genoeg stilte, en hij mag nee zeggen."
    },
    {
     "term": "dezelfde jij",
     "def": "Op de vloer en bij de directie andere onderwerpen, maar geen ander mens en geen ander verhaal."
    }
   ]
  },
  {
   "id": "speak.talk.business",
   "gist": "Van praatje naar werk stap je openlijk of vandaag niet; zou je niet hardop zeggen waarom je iets vraagt, vraag het dan niet.",
   "title": "Van praatje naar werk",
   "pre": [
    {
     "q": "Op een receptie vertelt iemand van een ander bedrijf over een probleem waar jij veel van weet. Je wilt haar misschien helpen, maar het mag niet voelen als verkopen. Wat doe je als eerste?",
     "hint": "Zij is daar met een glas in haar hand. Wat weet je nog niet?",
     "options": [
      "Zeggen dat jullie dat doen, voor het moment voorbij is",
      "Uitzoeken of ze er hier en nu over verder wil praten",
      "Laten horen dat jij veel van zulke problemen weet",
      "Een richtprijs noemen, zodat ze weet waar ze aan toe is"
     ],
     "answer": "Uitzoeken of ze er hier en nu over verder wil praten",
     "why": "Wie een probleem noemt, vraagt nog niet om hulp. Misschien wil ze gewoon even klagen. Begin je meteen over wat jullie doen of wat het kost, dan voelt het voor haar alsof je iets wilt verkopen."
    }
   ],
   "parts": [
    {
     "id": "signal",
     "title": "Is dit al een vraag?",
     "teach": [
      "Op de receptie van een brancheorganisatie staat Jolanda, hoofd operations bij een verpakkingsbedrijf. “Die omstellingen. Ik word er gek van.”\n\nEen vraag is dat nog niet. Tekenen dat ze verder wil: ze vraagt hoe jij het zou doen, ze komt er zelf op terug, ze zoekt een rustiger plek.\n\nKijk ook wie meeluistert, en of jij hier iets te bieden hebt. Zo niet: gewoon meeleven, en haar haring laten eten."
     ],
     "why": [
      "Wie op elke zucht met een aanbod komt, krijgt op de volgende receptie alleen nog over het weer te horen."
     ],
     "ask": [
      "r0",
      "r1"
     ]
    },
    {
     "id": "open",
     "title": "Zeg dat je overstapt",
     "teach": [
      "Wil je over werk beginnen, zeg dat dan. Dat is openlijk overstappen: “Mag ik even over werk? Met omstellen helpen wij bedrijven. Zal ik je volgende week bellen?”\n\nZe ziet wat je doet en kan nee zeggen. Als junior beloof je geen prijs en geen resultaat. Zeg wie er meekomt: “Ik neem mijn projectleider mee.”\n\nHoe je bij een bestaande klant een probleem aankaart, lees je in “Een klant laten groeien”, bij Projecten."
     ],
     "why": [
      "Een aanbod dat als aanbod klinkt, kan ze wegen. Zit het verpakt in belangstelling, dan merkt ze pas later waar ze in zat."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "nottoday",
     "title": "Vandaag niet",
     "teach": [
      "Niet overstappen is ook een keuze. Laat het liggen als een concurrent meeluistert, als ze het in vertrouwen zegt, als ze klaar is met werk, of als jij het niet kunt waarmaken.\n\nJe mag dan wel een haakje uitgooien, iets waar zij op in kan gaan als ze wil: “Daar kan ik uren over praten, maar niet met een bitterbal in mijn hand.”\n\nPakt ze het niet op, dan is dat haar antwoord. Wat ze in vertrouwen zei, geef je niet door zonder het te vragen."
     ],
     "why": [
      "Ze vertelde het aan iemand bij een statafel, niet aan een bureau. Hoe jij ermee omgaat, bepaalt of ze je later nog iets vertelt."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Jolanda, zacht: “Tussen ons: ons nieuwe planpakket is een ramp. De directie weet het nog niet.” Naast jullie knikt iemand van een ander bureau mee. Jullie doen veel met planpakketten, en jij hebt in januari nog niets te doen.",
      "ask": "Stap je over? Wat zeg je nu, en wat doe je morgen?",
      "reveal": "Niet hier: ze zegt “tussen ons” en er luistert een ander mee.\n\nNu: “Dat klinkt als een hoop gedoe voor je.” En later, als jullie alleen staan: “Wil je er eens rustig over praten? Zeg het maar.”\n\nMorgen: niets doorgeven. Ook niet aan je projectleider, met haar naam erbij, zonder haar ja.\n\nDat jij in januari tijd hebt, doet hier niet toe."
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "tactic",
     "model": {
      "id": "speak.talk.business.tactic",
      "after": 0
     },
     "title": "Als gezelligheid een truc wordt",
     "teach": [
      "Belangstelling wordt een truc als er een bijbedoeling achter zit die je niet hardop zou zeggen.\n\nToets jezelf. Had je naar het examen van haar zoon gevraagd als er nooit een opdracht in zat? Zou je kunnen zeggen waarom je het vraagt?\n\nAlarmbellen: je onthoudt privézaken om ze te gebruiken, je bent het ineens met alles eens, of elk gezellig gesprek eindigt bij jullie diensten.\n\nBetrap je jezelf? Laat het aanbod vandaag zitten."
     ],
     "why": [
      "Je hoeft niet te doen alsof je nooit werk zoekt. Dat weet ze, jij staat daar met een naambordje. Het gaat om wat je verzwijgt."
     ],
     "ask": [
      "r4",
      "c0"
     ]
    },
    {
     "id": "reply",
     "title": "Jolanda bij de statafel",
     "teach": [
      "Nu jij. Tik op “Laat horen”, kijk weg en antwoord Jolanda. Daarna zegt ze nog iets, en antwoord je weer.\n\nGeef eerst terug wat je hoorde. Kies zelf of je over werk begint. Doe je het, doe het dan hoorbaar. Beloof niets wat je niet in de hand hebt."
     ],
     "why": [
      "Wat ze na je eerste antwoord zegt, kan veranderen wat er past. Luister dus opnieuw voor je verdergaat met je plan."
     ],
     "voice": {
      "kind": "reply",
      "text": "Receptie van een brancheorganisatie. Jolanda leidt de operatie bij een verpakkingsbedrijf. Jij bent junior: prijzen en de agenda van je collega’s ken je niet.",
      "lines": [
       "Ach, hou op. Elke dinsdag staan we stil omdat de verkeerde rollen folie klaarliggen. Ik droom er al van.",
       "Ja, dat. Zeg, jullie doen toch iets met dit soort dingen? Niet dat ik vanavond iets ga tekenen, hoor."
      ],
      "earFirst": true,
      "after": "Eerst een ergernis van elke dinsdag: stilstaan door de verkeerde rollen folie. Daarna een vraag naar jullie werk, met een grens erbij: vanavond tekent ze niets.",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "noShrink"
      ],
      "compare": "none"
     },
     "ask": [
      "r5",
      "c1"
     ]
    }
   ],
   "said": "Wat je na een open overstap kunt horen: “Ja, bel maar.” Of: “Vanavond niet.” Met allebei kun je verder.",
   "recall": [
    {
     "q": "Na een branchedag zegt een bedrijfsleider: “Bij ons loopt de planning elke week vast.” Hij kijkt intussen de zaal in en prikt een blokje kaas. Wat lees je hierin?",
     "hint": "Wat doet hij terwijl hij het zegt?",
     "options": [
      "Een opening: hij noemt zelf het probleem, dus je biedt hulp aan",
      "Een opmerking bij een glas: je leeft mee en wacht of er meer komt",
      "Een test: hij wil zien of jij durft te zeggen wat jullie kunnen",
      "Een grens: hij wil niet over werk, dus je begint over iets anders"
     ],
     "answer": "Een opmerking bij een glas: je leeft mee en wacht of er meer komt",
     "why": "Hij vraagt niets en kijkt al verder. Meteen hulp aanbieden maakt van een zucht een verkoopgesprek. Snel van onderwerp wisselen is ook raar: hij mag er best over doorgaan."
    },
    {
     "q": "Op een receptie klaagt een klant voor de derde keer over haar machine. Ze neemt je apart: “Hoe pakken jullie zoiets aan?” Jij deed zelf zo’n project. Over vijf minuten begint de toespraak. Wat doe je?",
     "hint": "Tel de tekenen die ze geeft.",
     "options": [
      "Je leeft met haar mee en laat het werk vanavond rusten",
      "Je legt de aanpak helemaal uit, nu ze er zelf naar vraagt",
      "Je vertelt kort hoe jullie beginnen en stelt een moment voor",
      "Je vraagt je projectleider om haar er morgen over te bellen"
     ],
     "answer": "Je vertelt kort hoe jullie beginnen en stelt een moment voor",
     "why": "Ze vraagt er zelf naar, op een rustige plek. Dus mag je antwoorden, en kort, want de toespraak begint zo. Alleen meeleven past als ze gewoon moppert, of als er een ander meeluistert. Doorsturen past als jij het antwoord niet weet, maar jij deed zo’n project."
    },
    {
     "q": "Een klant noemt bij de koffie een voorraadprobleem waar jullie veel aan doen. Jij bent junior en wilt er een vervolg aan geven. Welke zin is het beste?",
     "kind": "best",
     "hint": "Bij welke zin weet zij wat je wilt, en wat ze kan weigeren?",
     "options": [
      "“Grappig dat je dat zegt. Zullen we eens lunchen, gewoon gezellig?”",
      "“Dat lossen wij voor je op, reken maar op een derde minder voorraad.”",
      "“Als je ooit iets nodig hebt, dan weet je ons te vinden, hè.”",
      "“Mag ik over werk beginnen? Daar helpen wij mee. Zullen we bellen?”"
     ],
     "answer": "“Mag ik over werk beginnen? Daar helpen wij mee. Zullen we bellen?”",
     "close": "“Als je ooit iets nodig hebt, dan weet je ons te vinden, hè.”",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Zij ziet de stap en kan nee zeggen. “Weet ons te vinden” is netjes en kan bij een vluchtig contact genoeg zijn, maar er gebeurt niets. De lunch verbergt de bedoeling, en een derde minder kun je niet beloven."
    },
    {
     "q": "Op een receptie vertelt Jolanda over een probleem in haar bedrijf. Jouw bureau zou haar kunnen helpen. In welke situaties begin je daar vanavond toch niet over? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Kijk wie het kan horen, en wat zij zelf aangeeft.",
     "options": [
      "Ze zegt het zachtjes, en haar directie weet het nog niet",
      "Haar grootste concurrent staat aan dezelfde statafel",
      "Ze vraagt zelf hoe jullie dat aanpakken, en jullie staan apart",
      "Ze zegt dat ze vanavond geen woord over werk meer wil horen",
      "Haar bedrijf is nog geen klant van jullie bureau"
     ],
     "answers": [
      "Ze zegt het zachtjes, en haar directie weet het nog niet",
      "Haar grootste concurrent staat aan dezelfde statafel",
      "Ze zegt dat ze vanavond geen woord over werk meer wil horen"
     ],
     "why": "Je zou iets doorvertellen wat nog geheim is, een concurrent laten meeluisteren, of doen alsof je haar “geen werk vanavond” niet hoorde. Vraagt ze er zelf naar, dan mag het juist. En dat ze nog geen klant is, maakt niet uit als je eerlijk zegt dat het over werk gaat."
    },
    {
     "q": "Een collega noteert na elke borrel de kinderen en hobby’s van zijn contacten. Hij begint er de volgende keer over, vlak voor zijn aanbod. Wat is hier mis?",
     "hint": "Zou hij hardop kunnen zeggen waarom hij het opschrijft?",
     "options": [
      "Hun verhalen zijn voor hem een aanloop naar wat hij niet zegt",
      "Privézaken horen helemaal niet thuis in een werkgesprek",
      "Hij schrijft het op; uit zijn hoofd zou het oprecht zijn",
      "Hij komt te snel met zijn aanbod; na wat meer praten kan het wel"
     ],
     "answer": "Hun verhalen zijn voor hem een aanloop naar wat hij niet zegt",
     "why": "Onthouden is prima, ook met een briefje. Het gaat mis omdat de vraag naar de kinderen dient om zijn aanbod zachter te laten landen. Langer praten maakt de aanloop alleen langer."
    },
    {
     "q": "Op de receptie vraagt een klant: “Wat kost zoiets bij jullie? Ik wil het morgen in mijn begroting zetten.” Jij bent junior en kent de tarieven niet. Wat zeg je?",
     "hint": "Wat weet je zeker, en wie weet de rest?",
     "options": [
      "“Meestal een paar duizend euro. Dat is een schatting, hoor.”",
      "“Dat hangt af van de machines. Hoeveel heb je er staan?”",
      "“Dat weet ik niet. Ik vraag mijn projectleider je te bellen.”",
      "“Dat zoeken we netjes uit. Volgende week krijg je een offerte.”"
     ],
     "answer": "“Dat weet ik niet. Ik vraag mijn projectleider je te bellen.”",
     "lintOk": "de woordlijst mist het verband; elke optie is een zin die een collega echt zou zeggen",
     "why": "Je bent eerlijk, en ze hoort het van iemand die de tarieven kent. Een schatting staat morgen in haar begroting, ook als je zegt dat het een schatting is. Vragen hoeveel machines er staan is logisch als jij daarna een prijs kunt noemen, en dat kun je niet."
    }
   ],
   "practice": [
    {
     "q": "Je tante vraagt op een verjaardag uitgebreid naar je werk, je huis en je hockey. Dan haalt ze een folder van haar verzekeringen uit haar tas. Waarom voelt die folder zo vervelend?",
     "hint": "Wat denk je achteraf over die drie vragen?",
     "options": [
      "Drie vragen achter elkaar op een feestje is gewoon een verhoor",
      "De vragen blijken een aanloop, dus voelen ze niet meer gemeend",
      "Ze had die folder beter eerst per post kunnen sturen, met een kaartje",
      "Over verzekeringen begin je nooit op een verjaardag, zo simpel"
     ],
     "answer": "De vragen blijken een aanloop, dus voelen ze niet meer gemeend",
     "lintOk": "een luchtig geval buiten het werk; de andere opties zijn wat mensen aan tafel echt zeggen",
     "why": "Had ze gezegd “Mag ik het over je verzekering hebben?”, dan kon je ja of nee zeggen en bleef de rest gewoon belangstelling. Nu twijfel je zelfs aan de vraag over je hockey."
    },
    {
     "q": "Op een borrel vertelt Jolanda over een probleem dat jullie bureau kent, en ze wil er meer over horen. Je wilt eerlijk laten merken dat je nu over werk begint. Zet je zinnen in de goede volgorde.",
     "kind": "order",
     "hint": "Wat moet zij weten voor ze op een afspraak kan antwoorden?",
     "items": [
      "“Elke dinsdag stil, dat is zuur.”",
      "“Mag ik daar even serieus op ingaan?”",
      "“Wij zoeken met bedrijven uit waarom materiaal verkeerd klaarligt.”",
      "“Zal ik volgende week bellen? Nee mag ook.”"
     ],
     "why": "Eerst haar verhaal, dan de melding dat je overstapt, dan wat jullie doen, en als laatste een voorstel dat ze kan weigeren. Vraag je eerst een afspraak, dan weet ze niet waarvoor."
    }
   ],
   "situation": {
    "scene": "Nieuwjaarsreceptie van een brancheorganisatie. Jolanda: “Mijn beste teamleider gaat weg. Daar denk ik nu de hele tijd aan.” Jullie doen veel met teams, en jij zoekt werk voor januari.",
    "ask": "Wat zeg je, en begin je over jullie diensten?",
    "model": "“Dat is een klap, als het je beste is. Is het al rond?” Over ons werk begin ik niet. Vraagt ze later hoe wij zoiets aanpakken, dan zeg ik het openlijk en stel ik een belafspraak voor.",
    "rubric": [
     "Je reageert eerst op wat het voor haar is",
     "Je stapt niet ongemerkt over op jullie diensten",
     "Je zegt wanneer je wel openlijk over werk zou beginnen"
    ]
   },
   "sayIt": "Zeg hardop je eigen zin om openlijk over te stappen, met daarin wat jullie doen en een nee die mag.",
   "terms": [
    {
     "term": "openlijk overstappen",
     "def": "Zeggen dat je nu over werk begint, zodat de ander ja of nee kan zeggen."
    },
    {
     "term": "bijbedoeling",
     "def": "Wat je met een vraag of een aardigheid wilt bereiken en niet hardop zegt."
    }
   ]
  },
  {
   "id": "speak.talk.yesand",
   "gist": "Neem het idee serieus met “ja”, voeg met “en” iets van jezelf toe, en zeg niet meer toe dan je meent.",
   "title": "Ja, en",
   "pre": [
    {
     "q": "Aan de lunchtafel zegt een collega: “Laten we de hal eens opfrissen met planten.” Jij ziet meteen dat niemand ze water gaat geven. Met welke zin blijft het gesprek over zijn idee open?",
     "hint": "Na welke zin praat hij nog verder over planten?",
     "options": [
      "“Leuk, maar wie gaat ze dan water geven?”",
      "“Ja, en dan beginnen we bij de ingang, met een paar.”",
      "“Dat is al eens geprobeerd, en die gingen dood.”",
      "“Goed idee. Zet het maar even op de lijst.”"
     ],
     "answer": "“Ja, en dan beginnen we bij de ingang, met een paar.”",
     "why": "Met “ja, en” denk je mee, en praat hij verder over zijn planten. Wie ze water geeft is een goede vraag, maar stel je die als eerste, dan moet hij zijn idee meteen verdedigen. “Zet het op de lijst” sluit het gesprek af."
    }
   ],
   "parts": [
    {
     "id": "but",
     "title": "Wat “ja, maar” doet",
     "teach": [
      "Corrie staat aan de vullijn van een ijsfabriek. “Kunnen de ploegen niet om de beurt de smaak van de maand bedenken?” Jij zegt: “Ja, maar dan krijg je dropijs.”\n\nZij hoort: nee. De rest van het gesprek gaat over drop, of het is voorbij.\n\nIn “Eerst erkennen, dan jouw kijk” ging het om een mening die jij anders ziet. Hier ben je het niet oneens. Je hebt alleen meteen een beer op de weg gezien."
     ],
     "why": [
      "Uit de praktijk: wie drie keer “ja, maar” heeft gehoord, brengt het vierde idee naar de kantine in plaats van naar jou."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "and",
     "model": {
      "id": "speak.talk.yesand.and",
      "after": 0
     },
     "title": "Ja, en",
     "teach": [
      "“Ja, en” heeft twee helften. Met “ja” neem je haar idee serieus. Met “en” komt er iets van jou bij: een eerste stap, een persoon, een voorbeeld.\n\n“Ja, en de nachtploeg mag beginnen, die proeft toch al alles.”\n\nDat toevoegen heet aanvullen. Alleen “ja, leuk” is te weinig: dan moet zij het weer alleen dragen. Eén ding erbij is genoeg. Vijf dingen, en het is jouw plan geworden."
     ],
     "why": [
      "“Ja, en” komt uit het improvisatietheater. Wie het eerst zei, is niet duidelijk. Volgens de auteur Jeffrey Sweet vat het een uitgangspunt van theaterdocent Viola Spolin samen: ontken nooit de werkelijkheid van de ander."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Corrie: “We kunnen op de open dag een ijskar bij de poort zetten.”\n\nJe eerste gedachte: wie gaat daar de hele dag staan?\n\nWat je zegt: “Ja, en dan kan de vullijn er laten zien welke smaken ze die week draaien.”\n\nCorrie: “En de kinderen mogen kiezen.”\n\nPas later vraag je: “Wie zouden we bij de kar kunnen zetten?” Dat is nu een vraag over iets wat jullie samen maken. Ze noemt er twee."
     },
     "ask": [
      "r1",
      "r2"
     ]
    },
    {
     "id": "mean",
     "title": "Serieus nemen is geen toezegging",
     "teach": [
      "“Ja, en” betekent: ik neem je idee serieus. Het betekent niet: ik ben het ermee eens, of: we gaan het doen.\n\nMerk je dat Corrie al aan het bestellen slaat, zeg het dan: “Ik denk graag mee. Of het kan, weet ik nog niet.”\n\nHeb je echt een bezwaar, verstop het dan niet achter een “en”. En kan het idee iemand pijn doen, dan zeg je dat direct, zonder “ja” ervoor."
     ],
     "why": [
      "Een “ja” dat jij niet meent, merkt zij later. Dan is ook je volgende “ja” minder waard."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Drie ideeën op een rij",
     "teach": [
      "Nu een ronde Ja, en. Je hoort drie ideeën, soms vreemde. Begin elk antwoord met “Ja, en” en voeg één ding toe: een stap, een persoon of een voorbeeld.\n\nJe hoeft het idee niet goed te vinden. Je oefent alleen dat er iets bij komt voordat je oordeelt."
     ],
     "why": [
      "Je krijgt vijftien seconden. Dat is kort genoeg om niet eerst alle bezwaren te verzamelen."
     ],
     "drill": {
      "id": "yesAnd",
      "promptId": "yesAnd:y15"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "say",
     "title": "Op het werk",
     "teach": [
      "Nu met een idee van het werk. Corrie stelt voor om gezinnen van collega’s op een middag nieuwe smaken te laten proeven.\n\nJe hebt twintig seconden. Zeg “ja”, noem wat je eraan serieus neemt, en voeg met “en” één ding toe. Beloof niet dat het doorgaat."
     ],
     "why": [
      "Op het werk is de verleiding groot om meteen te zeggen wat het kost. Dat mag, straks."
     ],
     "voice": {
      "kind": "free",
      "text": "Idee van Corrie: een middag waarop de gezinnen van collega’s nieuwe smaken komen proeven.",
      "seconds": 20,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "noShrink",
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
   "said": "Wat je kunt horen als je “en” goed valt: “O, en dan kunnen we ook nog…”",
   "recall": [
    {
     "q": "Een operator zegt: “Laten we bij de wissel van smaak een bel luiden.” Jij denkt: in die herrie hoort niemand een bel. Wat doet “ja, maar een bel hoor je hier niet” met het gesprek?",
     "hint": "Wat blijft er na die zin over om over te praten?",
     "options": [
      "Hij weet nu wat er mis is en komt met een beter plan",
      "Hij hoort dat je meedenkt, dus hij praat gewoon door",
      "Het idee ligt even stil tot jullie de herrie hebben gemeten",
      "Het gaat over de herrie, en niet over wat hij wilde bereiken"
     ],
     "answer": "Het gaat over de herrie, en niet over wat hij wilde bereiken",
     "why": "Waarom hij een bel wilde, heb je nog niet gehoord. Misschien ging het om een seintje, en dat kan ook met een lamp. Soms komt iemand met iets beters, maar na een “maar” gaat hij vaker zijn bel verdedigen."
    },
    {
     "q": "Een collega zegt: “Zullen we nieuwe mensen een maatje geven?” Jij vindt het wat. Welk antwoord vult zijn idee aan?",
     "hint": "In welke zin staat iets wat er nog niet was?",
     "options": [
      "“Ja, een maatje. Dat is echt een hartstikke goed idee.”",
      "“Ja, en zo’n maatje kost wel flink wat uren per week.”",
      "“Ja, en het maatje eet de eerste week met ze mee.”",
      "“Ja, en wij redden het vroeger zonder maatje.”"
     ],
     "answer": "“Ja, en het maatje eet de eerste week met ze mee.”",
     "why": "Hier komt iets bij waar hij op verder kan. De uren zijn een eerlijk punt, maar na “en” is het nog steeds een rem. Alleen juichen voegt niets toe."
    },
    {
     "q": "Corrie zegt: “We kunnen de proefbekers met naam van de ploeg bedrukken.” De vijf reacties beginnen met “ja, en”. Welke bouwen ook echt verder op haar idee? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Kijk bij elke zin wat er na “en” gebeurt met haar idee.",
     "options": [
      "“Ja, en dan stemt de kantine op de beste beker.”",
      "“Ja, en wie gaat dat bedrukken dan betalen?”",
      "“Ja, en de eerste proef doen we met de nachtploeg.”",
      "“Ja, en eigenlijk vind ik stickers veel handiger.”",
      "“Ja, en de ploeg kiest zelf de kleur.”"
     ],
     "answers": [
      "“Ja, en dan stemt de kantine op de beste beker.”",
      "“Ja, en de eerste proef doen we met de nachtploeg.”",
      "“Ja, en de ploeg kiest zelf de kleur.”"
     ],
     "why": "Een stem, een proef en een kleur bouwen verder op de beker. De vraag wie betaalt is terecht, maar remt. Stickers zijn een ander idee, met “ja, en” ervoor. Zelden had een proefbekertje zo’n toekomst."
    },
    {
     "q": "Na jouw “ja, en” zegt Corrie blij: “Mooi, dan vertel ik de ploeg dat het doorgaat.” Jij gaat daar niet over. Je wilt eerlijk zijn, en ze mag haar plezier in het idee houden. Wat zeg je?",
     "hint": "Wat heb je wel gezegd, en wat niet?",
     "options": [
      "“Ja, en zeg er vooral bij dat ze zelf mogen kiezen.”",
      "“Ho, ik zei ja om je enthousiasme, niet om het plan.”",
      "“Wacht nog even. Ik denk graag mee, maar de chef beslist.”",
      "“Vertel het maar, dan zien we later wel of het lukt.”"
     ],
     "answer": "“Wacht nog even. Ik denk graag mee, maar de chef beslist.”",
     "why": "Je houdt je interesse vast en zegt eerlijk wat je niet kunt geven. Met “ik zei ja om je enthousiasme” neem je haar idee alsnog terug. Laten lopen lijkt aardig, tot de ploeg erop rekent."
    },
    {
     "q": "Een collega wil het weekoverleg voortaan staand op de trap houden, want dan duurt het minder lang. Je doet mee met “ja, en” en bouwt verder op zijn idee. Welke zin doet dat goed?",
     "hint": "Van wie is het idee na elke zin?",
     "options": [
      "“Ja, en dat lijkt me echt een heel leuk idee.”",
      "“Ja, en wie aan het woord is, staat een tree hoger.”",
      "“Ja, en dan houden we het op dinsdag, buiten, met koffie.”",
      "“Ja, en wie neemt er dan intussen de telefoon op?”"
     ],
     "answer": "“Ja, en wie aan het woord is, staat een tree hoger.”",
     "why": "Die tree is één ding erbij, en het blijft zijn trap. Dinsdag, buiten, koffie: dan is het jouw plan geworden. “Heel leuk” voegt niets toe, en de telefoon is een rem met “ja, en” ervoor."
    },
    {
     "q": "Een monteur stelt voor: “Laten we de afscherming van de vulmachine eraf laten, dan zijn we elke dag een half uur eerder klaar met schoonmaken.” Wat zeg je?",
     "hint": "Wat kan er gebeuren als dit idee groter wordt?",
     "options": [
      "“Ja, en dan hangen we er een duidelijk waarschuwingsbord bij.”",
      "“Ja, en dan proberen we het eerst een week op één lijn.”",
      "“Goed punt, dat half uur. Ik neem het mee naar het overleg.”",
      "“Nee, die kap blijft. Hoe winnen we dat half uur wel?”"
     ],
     "answer": "“Nee, die kap blijft. Hoe winnen we dat half uur wel?”",
     "why": "Zonder kap kan iemand met zijn hand in de machine komen. Dat is gevaarlijk, dus je zegt nee, direct. Een bord of een proefweek houdt geen hand tegen. Met “ik neem het mee” haalt iemand de kap er morgen misschien al af. Zijn doel, sneller schoonmaken, neem je wel mee.",
     "lintOk": "een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les"
    }
   ],
   "practice": [
    {
     "q": "Je nichtje van vijf zegt: “Wij nemen een draak als huisdier.” Met welke zin neem je haar serieus zonder een draak te beloven?",
     "hint": "Welke zin speelt mee en zegt nog niets toe?",
     "options": [
      "“Draken bestaan niet, lieverd, dat weet je toch?”",
      "“Ja, en waar slaapt hij? Ik teken alvast zijn bed.”",
      "“Ja, en zaterdag gaan we er samen een ophalen.”",
      "“Ja, maar van mama mag er niet eens een konijn.”"
     ],
     "answer": "“Ja, en waar slaapt hij? Ik teken alvast zijn bed.”",
     "why": "Een bed tekenen kost een stift. Een draak ophalen is een belofte waar je zaterdag op wordt aangesproken. En het konijn van mama bewaar je voor later."
    },
    {
     "q": "Een collega stelt een weekafsluiting met muziek voor. Zet je reactie in de goede volgorde.",
     "kind": "order",
     "hint": "Wat komt er na “ja”, en wat pas later?",
     "items": [
      "“Ja, muziek op vrijdag, daar wordt de week beter van.”",
      "“En de dagploeg mag het eerste nummer kiezen.”",
      "“Hoe we dat bij de machines hoorbaar krijgen, zoeken we nog uit.”"
     ],
     "why": "Eerst het serieus nemen, dan iets erbij, en de praktische vraag komt later als iets van jullie samen."
    }
   ],
   "situation": {
    "scene": "De ijsfabriek, koffiepauze. De heftruckchauffeur zegt: “Kunnen we de vriescel niet indelen op kleur? Dan hoef ik niet te zoeken.” Jij weet niet of dat past bij de regels voor de cel.",
    "ask": "Wat zeg je, in twee zinnen?",
    "model": "“Ja, en we zouden kunnen beginnen met de smaken die je het vaakst moet halen. Of het mag van de regels voor de cel, weet ik nog niet, dat vraag ik na.”",
    "rubric": [
     "Je nam zijn idee serieus voordat je iets over de regels zei",
     "Je voegde één ding van jezelf toe",
     "Je beloofde niet dat het doorgaat"
    ]
   },
   "sayIt": "Kies een idee dat je deze week hoorde. Zeg hardop: “Ja, en…” met één ding erbij.",
   "terms": [
    {
     "term": "ja, en",
     "def": "Een begin dat het idee van de ander serieus neemt en er iets aan toevoegt. Het is geen toezegging."
    },
    {
     "term": "aanvullen",
     "def": "Een stap, persoon of voorbeeld bij zijn idee zetten, zodat het verder kan."
    }
   ]
  },
  {
   "id": "speak.talk.build",
   "gist": "Zoek het bruikbare deel van een idee, zeg het, vul aan, en noem het probleem daarna als vraag voor jullie samen.",
   "title": "Voortbouwen op een idee van de vloer",
   "pre": [
    {
     "q": "Een medewerker stelt iets voor dat in deze vorm niet kan. Jij wilt dat hij volgende keer weer komt. Waar begin je mee?",
     "hint": "Wat wilde hij eigenlijk oplossen?",
     "options": [
      "Met de reden waarom het in deze vorm niet gaat lukken",
      "Met een dankwoord en de belofte dat je ernaar kijkt",
      "Met een beter plan dat hetzelfde doet, maar dan slimmer",
      "Met het deel van zijn idee waar je iets aan hebt"
     ],
     "answer": "Met het deel van zijn idee waar je iets aan hebt",
     "why": "In een idee dat niet kan, zit vaak iets wat wel klopt. Noem je dat eerst, dan merkt hij dat meedenken zin heeft. Begin je met waarom het niet kan, dan onthoudt hij vooral dat. De reden vertel je daarna, eerlijk.",
     "lintOk": "een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les"
    }
   ],
   "parts": [
    {
     "id": "useful",
     "title": "Zoek het bruikbare deel",
     "teach": [
      "Hugo is beheerder van een camping in een keten. “Laat gasten zelf inchecken met een code bij de slagboom.”\n\nJij denkt aan gasten zonder telefoon. Leg die gedachte even weg. Vraag je af: wat wil hij bereiken? Geen rij bij de balie op vrijdag.\n\nDat is het bruikbare deel. Zeg het hardop: “Die vrijdagrij kwijt, daar ben ik voor.” Dan weet hij dat je het snapt, ook als de code straks sneuvelt."
     ],
     "why": [
      "Een idee is een oplossing voor iets. Ken je dat iets, dan kun je het ook op een andere manier halen."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "add",
     "title": "Zet er iets bij",
     "teach": [
      "Nu “ja, en”: je neemt het idee serieus en doet er iets van jezelf bij, zonder al te beloven dat het gebeurt.\n\n“Ja, en de code kan meteen laten zien waar hun plek is.”\n\nKies iets wat aan zijn doel hangt. Een toevoeging die nergens aan raakt, zoals een vlaggetje bij de slagboom, klinkt als beleefd meepraten."
     ],
     "why": [
      "Pas na je toevoeging merkt Hugo dat je er echt over denkt. Dan kan hij het probleem straks van je hebben."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "problem",
     "model": {
      "id": "speak.talk.build.problem",
      "after": 0
     },
     "title": "Dan het probleem, als vraag",
     "teach": [
      "Nu mag het probleem. Zeg het als iets wat jullie samen moeten oplossen: “Een deel van de gasten heeft geen telefoon bij de hand. Hoe doen we het met hen?”\n\nDat heet samen oplossen. Vraag het echt: hij kent de camping beter dan jij.\n\n“Heb je daar wel over nagedacht?” is geen vraag maar een oordeel met een vraagteken."
     ],
     "why": [
      "Hij staat elke vrijdag aan die balie. Grote kans dat hij de gasten zonder telefoon al kent en er iets voor weet."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Hugo: “Zet de afvalbakken bij elk veld, dan loopt niemand meer door de hele camping.”\n\nJe eerste gedachte: wie leegt die allemaal?\n\nWat je zegt: “Minder rondlopen met vuilniszakken, dat wil ik ook. Ja, en op het verste veld zouden we kunnen beginnen.”\n\n“Daar klagen ze het meest.”\n\n“Dan is er nog het legen. Hoe krijgen we dat rond met jouw twee mensen?”\n\nHugo denkt even. “Om de dag, met de kar die toch al langs het sanitair gaat.”"
     },
     "ask": [
      "r2"
     ]
    },
    {
     "id": "honest",
     "title": "Zeg eerlijk als het niet kan",
     "teach": [
      "Soms kan het niet. Het boekingssysteem ligt tot volgend jaar vast, door het hoofdkantoor. Zeg dat, met de reden: “Zelf inchecken lukt dit seizoen niet, het systeem zit vast. Die rij wil ik wel aanpakken. Wat kan er zonder systeem?”\n\nZeg niet “ik neem het mee” als je weet dat er niets gebeurt. En kan het idee iemand pijn doen, dan komt dat als eerste, zonder aanloop."
     ],
     "why": [
      "Een nee met reden kan hij gebruiken voor zijn volgende idee. Op een “ik neem het mee” blijft hij wachten."
     ],
     "ask": [
      "r3",
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Hugo heeft iets bedacht",
     "teach": [
      "Nu hardop. Hugo komt bij je met zijn idee. Laat de eerste zin horen en antwoord: wat neem je eraan mee, en wat zet je erbij?\n\nDaarna praat hij verder. Luister wat er nu blijkt te knellen, en bouw daarop. Beloof niets waar je niet over gaat."
     ],
     "why": [
      "Vaak komt de echte reden pas in de tweede zin. Daar zit je beste toevoeging."
     ],
     "voice": {
      "kind": "reply",
      "lines": [
       "Ik heb iets bedacht. Gasten vinken bij vertrek zelf op een lijstje af of hun huisje heel is. Dan hoeven wij zaterdag niet overal langs.",
       "Ja, misschien. Al vind ik dat rondje niet erg. Ik hoor alleen pas om drie uur wat er kapot is, en dan staan de volgende gasten er al."
      ],
      "earFirst": true,
      "after": "Bruikbaar aan zijn idee: gasten melden zelf wat er kapot is. Daarna wat hem echt dwarszit: niet het rondje, maar dat hij het pas om drie uur hoort.",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "hisWord",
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
   "said": "Wat een beheerder kan zeggen na een goed gesprek: “Als jij die telefoons regelt, heb ik er nog een.”",
   "recall": [
    {
     "q": "Een receptionist zegt: “Geef elke gast een plattegrond op papier, dan bellen ze niet meer waar de winkel is.” Haar plan hoef je niet over te nemen, maar haar doel is bruikbaar. Wat is dat doel?",
     "hint": "Haal het papier uit haar zin. Wat wil ze nog steeds?",
     "options": [
      "Dat gasten de weg vinden zonder haar te bellen",
      "Dat de gasten iets op papier in handen krijgen",
      "Dat de winkel voortaan beter te zien moet zijn",
      "Dat zij minder met de gasten te maken wil hebben"
     ],
     "answer": "Dat gasten de weg vinden zonder haar te bellen",
     "why": "Het papier is haar oplossing, niet haar doel. Een bord bij de ingang doet misschien hetzelfde. Dat zij van gasten af wil, heeft ze niet gezegd."
    },
    {
     "q": "Een schoonmaker wil de douches op een ander uur poetsen, om niet tussen de gasten te staan. Je doet mee met “ja, en”. Welke aanvulling helpt haar dat doel te halen?",
     "hint": "Wat verandert er na elke zin voor haar?",
     "options": [
      "“Ja, en dan nemen we meteen de wc’s mee in dezelfde ronde.”",
      "“Ja, en we schrijven een week op wanneer er niemand staat.”",
      "“Ja, en dan proberen we ook een ander schoonmaakmiddel uit.”",
      "“Ja, en ik hang een bordje op dat de douches schoon zijn.”"
     ],
     "answer": "“Ja, en we schrijven een week op wanneer er niemand staat.”",
     "lintOk": "een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les",
     "why": "Na die week kan ze haar uur kiezen. De wc’s, het middel en het bordje zijn nuttig genoeg, maar ze staat nog steeds tussen de gasten te poetsen. Dan praat je beleefd langs haar heen."
    },
    {
     "q": "Een collega wil een slagboom met een code. Je zei wat je er goed aan vindt en vulde aan. Nu zie je een probleem: als de stroom uitvalt, werkt de code niet. Met welke zin lossen jullie dat samen op?",
     "hint": "Na welke zin kan hij zelf iets bedenken?",
     "options": [
      "“Weet je wel zeker dat dit werkt als de stroom een keer uitvalt?”",
      "“Maar bij stroomuitval werkt het niet, dus dat wordt lastig.”",
      "“Ik regel zelf wel iets voor bij stroomuitval, laat maar.”",
      "“Eén ding: zonder stroom komt niemand erin. Hoe vangen we dat op?”"
     ],
     "answer": "“Eén ding: zonder stroom komt niemand erin. Hoe vangen we dat op?”",
     "why": "Het probleem ligt op tafel en hij mag meedenken. “Weet je wel zeker” is een oordeel met een vraagteken. Zelf oplossen maakt van zijn idee jouw klus."
    },
    {
     "q": "Je werkt op een camping. Een medewerker wil bij elk veld een vuurplaats, voor de sfeer. De gemeente heeft open vuur deze zomer verboden. Wat zeg je?",
     "hint": "Wat kan hij doen met elk van deze antwoorden?",
     "options": [
      "“Mooi idee. Ik leg het boven neer, en dan horen we het wel.”",
      "“Kan niet, de gemeente heeft open vuur verboden. Jammer.”",
      "“Vuur mag niet van de gemeente. Hoe krijgen we die sfeer wel?”",
      "“Leuk! Dan noemen we het een barbecueplek, dat mag vast wel.”"
     ],
     "answer": "“Vuur mag niet van de gemeente. Hoe krijgen we die sfeer wel?”",
     "why": "Hij weet waarom het niet kan, en zijn wens blijft op tafel. “Kan niet, jammer” is eerlijk, maar daar houdt het gesprek op. “Ik leg het boven neer” laat hem wachten op iets wat niet komt. En een andere naam maakt het vuur niet minder gevaarlijk."
    },
    {
     "q": "Iemand wil een gaskachel in de tent van de kampwinkel zetten voor de kou. Dat kan koolmonoxide geven en mensen ziek maken. Wat doe je eerst?",
     "hint": "Kan dit wachten tot na het compliment?",
     "options": [
      "Je noemt eerst dat warmte in de winkel een goed punt is",
      "Je zegt meteen dat die kachel niet kan en waarom niet",
      "Je vult aan met een tweede kachel voor bij de kassa",
      "Je vraagt hoe koud het er op een gemiddelde avond wordt"
     ],
     "answer": "Je zegt meteen dat die kachel niet kan en waarom niet",
     "why": "Bij gevaar komt het probleem als eerste, zonder aanloop. Daarna kun je best praten over warmte in de winkel.",
     "lintOk": "een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les"
    },
    {
     "q": "Een receptionist stelde voor later open te gaan. Na je “ja, en” zegt ze: “Dat ook. Maar eigenlijk wil ik één keer per dag eten zonder balie.” Welk antwoord bouwt daarop?",
     "hint": "Wat is haar doel nu, en waar ging haar eerste voorstel over?",
     "options": [
      "“Een rustige pauze dus. Wie kan de balie dan een half uur doen?”",
      "“Als we later opengaan, heb je in de ochtend tijd om te eten.”",
      "“Eten aan de balie mag best, niemand die daar moeilijk over doet.”",
      "“Ik dacht dat je later open wilde. Wat wil je nu?”"
     ],
     "answer": "“Een rustige pauze dus. Wie kan de balie dan een half uur doen?”",
     "why": "Je geeft haar nieuwe doel terug en bouwt daarop voort. Met later opengaan houd je vast aan haar eerste voorstel. Eten achter de balie is precies wat ze niet meer wil."
    }
   ],
   "practice": [
    {
     "q": "Je vader wil met kerst voor veertien mensen zelf pasta draaien. Zet je reactie in de goede volgorde.",
     "kind": "order",
     "hint": "Wat moet hij horen voordat je over de klok begint?",
     "items": [
      "“Verse pasta aan tafel, dat lijkt me feest.”",
      "“Ja, en de kinderen mogen aan de molen draaien.”",
      "“Alleen is het veertien borden. Hoe krijgen we dat warm op tafel?”"
     ],
     "why": "Eerst wat goed is, dan iets erbij, dan de veertien borden als vraag voor jullie allebei. Anders is het een lasagne van de supermarkt en een beledigde vader."
    },
    {
     "q": "Een collega wil dat bezoekers zich voortaan met hun telefoon aanmelden, zodat ze minder lang wachten bij de balie. Jij praat erover mee. Wat doe je met elk van deze zinnen?",
     "kind": "match",
     "hint": "Zoek eerst de zin die iets bij het idee zet.",
     "pairs": [
      [
       "“Minder wachten bij de balie, daar ben ik voor.”",
       "Je noemt wat er goed is aan zijn idee"
      ],
      [
       "“Ja, en we kunnen op de drukke dagen beginnen.”",
       "Je voegt iets toe aan zijn idee"
      ],
      [
       "“Hoe doen we het met wie geen telefoon heeft?”",
       "Je noemt een probleem, als vraag"
      ],
      [
       "“Dit seizoen lukt het niet, het systeem ligt vast.”",
       "Je zegt eerlijk dat het nu niet kan"
      ]
     ],
     "why": "Met “daar ben ik voor” steun je wat hij wil bereiken. “Ja, en” voegt iets toe. Stel je een probleem als vraag, dan kan hij meedenken over een oplossing. En als het echt niet kan, zeg je dat gewoon, met de reden erbij."
    }
   ],
   "situation": {
    "scene": "De campingkantine. Een medewerker zegt: “Zet de ijsvriezer buiten bij het zwembad, dan verkopen we veel meer.” Jij weet dat er buiten geen stopcontact is.",
    "ask": "Wat zeg je, in drie zinnen?",
    "model": "“Meer verkopen bij het zwembad, daar zie ik wat in. Ja, en we kunnen op warme dagen beginnen. Alleen is daar geen stopcontact, hoe krijgen we stroom bij de vriezer?”",
    "rubric": [
     "Je noemde eerst wat er aan zijn idee bruikbaar is",
     "Je voegde iets toe dat bij zijn doel hoort",
     "Het probleem kwam daarna, als vraag voor jullie samen"
    ]
   },
   "sayIt": "Denk aan een idee dat je laatst snel afdeed. Zeg hardop wat er bruikbaar aan was.",
   "terms": [
    {
     "term": "bruikbare deel",
     "def": "Wat iemand met zijn idee wil bereiken, ook als zijn manier niet kan."
    },
    {
     "term": "samen oplossen",
     "def": "Het probleem noemen als vraag aan jullie allebei, niet als oordeel over zijn idee."
    }
   ]
  },
  {
   "id": "speak.talk.cool",
   "gist": "Kies wat deze minuut nodig heeft: vertragen, teruggeven wat je hoort, het gezamenlijke belang of schorsen, en stop bij dreiging of gevaar.",
   "title": "De spanning laten zakken",
   "pre": [
    {
     "q": "In jouw overleg beginnen twee collega’s sneller en harder door elkaar te praten. Niemand maakt een zin af. Wat doe jij als eerste?",
     "hint": "Wat moet er terug zijn voordat iemand iets kan horen?",
     "options": [
      "Je roept dat ze allebei rustig moeten doen",
      "Je kiest wie er gelijk heeft en zegt dat",
      "Je wacht tot een van de twee vanzelf stilvalt",
      "Je praat zelf langzamer en vraagt om de beurt"
     ],
     "answer": "Je praat zelf langzamer en vraagt om de beurt",
     "why": "Praat jij langzamer, dan gaan anderen vaak vanzelf mee. En om de beurt kunnen ze elkaar weer verstaan. “Rustig” roepen voegt een derde harde stem toe. Kies je een winnaar, dan luistert de ander niet meer."
    }
   ],
   "parts": [
    {
     "id": "slow",
     "title": "Eerst het tempo",
     "teach": [
      "Erik en Saskia leiden elk een afdeling. Ze willen allebei dezelfde vergaderkamer, elke maandag, een heel jaar. Jij zit het overleg voor. Ze praten door elkaar.\n\nWord niet harder. Praat trager en lager dan zij, en geef de beurt: “Saskia, maak je zin af. Erik, daarna jij.”\n\nZeg niet “nu even rustig”. Uit de praktijk: dat klinkt als een tik op de vingers."
     ],
     "why": [
      "Net als bij “Ik maak mijn zin even af”: een gewone zin op gewone toon. Wie harder praat om erbovenuit te komen, doet mee."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "name",
     "title": "Geef terug wat je hoort",
     "teach": [
      "Zeg in gewone woorden wat je van allebei hoort, ook wat het met ze doet: dat is het gevoel teruggeven. “Erik, jij voelt je overvallen, zo te horen. Saskia, jij wilt weten waar je aan toe bent. Klopt dat?”\n\nHerhaal de scherpe woorden niet. Zegt Erik “achterbaks”, dan laat je dat woord liggen. Anders klinkt het nu ook uit jouw mond."
     ],
     "why": [
      "Hetzelfde als bij een vraag met een aanname: noem het ding, niet het geladen woord. En één kant teruggeven en de andere vergeten is partij kiezen."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "aim",
     "title": "Wat ze allebei willen",
     "teach": [
      "Zoek onder de ruzie het gezamenlijk belang: iets wat ze allebei willen. “Volgens mij willen jullie allebei niet elke week opnieuw hierover praten. Toch?”\n\nVraag het, verklaar het niet. Zegt Erik nee, dan had je het mis en vraag je wat het bij hem wel is.\n\nHet werkt alleen als het waar is. “We willen allemaal het beste voor het bedrijf” zegt niets."
     ],
     "why": [
      "Onder een standpunt, die kamer voor mij, zit een zorg of een wens. Daarover valt vaak wel te praten."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "break",
     "title": "Soms: schorsen",
     "teach": [
      "Gaat het voor de derde keer rond, wordt het persoonlijk, of komt er niets nieuws, dan is doorpraten zonde. Schorsen is het overleg stilleggen met een afspraak: “We stoppen tien minuten. Om kwart voor gaan we verder, en ieder neemt mee wat er maandag per se nodig is.”\n\nNoem de tijd en de opdracht. Een pauze zonder die twee voelt als weglopen."
     ],
     "why": [
      "Uit de praktijk: tien minuten en een kop koffie doen soms meer dan een uur goede argumenten."
     ],
     "ask": [
      "r3"
     ]
    },
    {
     "id": "stop",
     "model": {
      "id": "speak.talk.cool.stop",
      "after": 0
     },
     "title": "Waar kalmeren stopt",
     "teach": [
      "Dreigt iemand, of kan iemand gewond raken, dan ga je niet bemiddelen. Stop het overleg, ga niet zelf tussen ze in staan, en haal direct de leidinggevende op de vloer. Is er direct gevaar, bel 112.\n\nIs iemand gepest of lastiggevallen, dan is dat geen ruzie om te sussen: de vertrouwenspersoon, of HR."
     ],
     "why": [
      "Jouw zinnen zijn bedoeld voor een verhit gesprek. Ze zijn er niet om iemand te beschermen tegen een klap."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Erik en Saskia zijn een kwartier bezig. Saskia zegt voor de derde keer dat haar ploeg de kamer nodig heeft. Erik zegt: “Jij regelt altijd alles achter mijn rug.” Een ander lid van het overleg kijkt op zijn telefoon.",
      "ask": "Wat heeft deze minuut nodig, en wat zeg je?",
      "reveal": "Het gaat rond en het wordt persoonlijk: schorsen.\n\n“We stoppen even. Om half elf verder. Neem allebei mee welke dagen je de kamer echt nodig hebt.”\n\nNiemand dreigt, niemand loopt gevaar, dus je belt niemand. Erik loop je na: “Dat ‘achter mijn rug’, daar wil ik straks met je over praten.”\n\nWat je niet deed: zeggen wie er gelijk heeft."
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Twee om de beurt",
     "teach": [
      "Nu hardop. Jij zit het overleg voor. Je hoort Erik, dan Saskia, dan Erik weer. Na elke zin antwoord je.\n\nKies steeds wat deze minuut nodig heeft: vertragen, teruggeven, het gezamenlijke belang of schorsen. Eén van de vier is genoeg."
     ],
     "why": [
      "De laatste zin is een aanbod om op te geven. Ga er niet te snel op in."
     ],
     "voice": {
      "kind": "reply",
      "text": "Jij zit voor. Erik en Saskia willen allebei dezelfde vergaderkamer, elke maandagochtend, een heel jaar.",
      "lines": [
       "Erik: Drie maandagen stonden wij in de gang. En jij zet die kamer gewoon voor een heel jaar vast.",
       "Saskia: Ja, gewoon. Bij jou zit er voor tien uur niemand. Moet mijn ploeg daarop wachten?",
       "Erik: Dus nu ligt het aan mijn mensen? Weet je wat, neem die kamer maar. Ik zeg al niks meer."
      ],
      "after": "Erik: drie maandagen in de gang, en nu ligt de kamer voor een jaar vast. Saskia: haar ploeg wil niet wachten op een lege kamer. Erik weer: hij voelt zijn mensen aangevallen, en haakt af.",
      "seconds": 90,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
       "calmPace",
       "thenQuiet"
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
   "said": "Wat iemand na een schorsing kan zeggen: “Oké. Eigenlijk heb ik alleen de ochtend nodig.”",
   "recall": [
    {
     "q": "Twee planners praten door elkaar over wie de enige bestelauto krijgt. Jij zit erbij als voorzitter. Met welke zin vertraag je het gesprek?",
     "hint": "Welke zin kun je zeggen op een lagere toon dan zij, zonder partij te kiezen?",
     "options": [
      "“Ik hoor twee goede punten, laten we ze allebei vasthouden.”",
      "“Eerst Rutger zijn zin, dan die van Lotte. Rutger, ga verder.”",
      "“Rutger heeft de auto vorige week ook al gehad, toch?”",
      "“Laten we stemmen, dan is het meteen beslist.”"
     ],
     "answer": "“Eerst Rutger zijn zin, dan die van Lotte. Rutger, ga verder.”",
     "why": "Zo praat er één tegelijk en wordt niemand op zijn kop gegeven. Twee punten prijzen is aardig, maar niemand weet wie er nu praat. Stemmen over een auto kan later, als je weet waarvoor die nodig is."
    },
    {
     "q": "Saskia zegt fel: “Jij pakt die kamer alsof hij van jou is!” Welke zinnen geven terug wat je hoort zonder het scherpe woord over te nemen? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "Welke woorden van haar laten de zinnen liggen?",
     "options": [
      "“Jij vindt dus dat Erik die kamer inpikt, klopt dat?”",
      "“Je wilt een eerlijke kans op die kamer. Klopt dat?”",
      "“Dat valt wel mee, die kamer is niet van hem.”",
      "“Het zit je hoog dat je erbuiten valt, zo te horen.”",
      "“Erik, wat vind jij ervan dat ze zoiets zegt?”"
     ],
     "answers": [
      "“Je wilt een eerlijke kans op die kamer. Klopt dat?”",
      "“Het zit je hoog dat je erbuiten valt, zo te horen.”"
     ],
     "why": "Deze twee houden haar punt en haar gevoel vast en laten de beschuldiging liggen. “Inpikt” zet jouw stem onder haar verwijt. Ontkennen kiest partij."
    },
    {
     "q": "Een inkoper en een verkoper ruziën over een levertijd die aan de klant is beloofd. Welke zin zoekt het gezamenlijk belang, zonder het te verzinnen?",
     "hint": "Kun je bij de zin nee zeggen, en heeft de zin inhoud?",
     "options": [
      "“Jullie willen allebei dat de klant niet voor niets wacht. Toch?”",
      "“Jullie willen toch allebei gewoon dat dit goed gaat?”",
      "“Jullie willen in wezen hetzelfde, dat weet ik wel zeker.”",
      "“Belangrijk is dat we als één team naar buiten gaan.”"
     ],
     "answer": "“Jullie willen allebei dat de klant niet voor niets wacht. Toch?”",
     "why": "Een concrete wens, als vraag, en ze kunnen nee zeggen. Dat het goed gaat wil iedereen, dus daar verandert niets door. Zeker weten dat ze hetzelfde willen, is gokken."
    },
    {
     "q": "Erik en Saskia ruziën over wie welke dagen vrij krijgt. Ze zeggen voor de derde keer hetzelfde en het wordt persoonlijk. Met welke zin schors je het overleg het best?",
     "hint": "Wat moet iemand weten om na de pauze verder te kunnen?",
     "options": [
      "“Zo gaat het niet, we houden ermee op en zien elkaar wel.”",
      "“Laten we even koffie halen, dan kijken we daarna wel.”",
      "“We gaan nog vijf minuten door, dan beslis ik het zelf.”",
      "“Tien minuten pauze. Om elf uur verder, met je lijstje dagen.”"
     ],
     "answer": "“Tien minuten pauze. Om elf uur verder, met je lijstje dagen.”",
     "why": "De tijd en de opdracht staan erin. Koffie zonder afspraak loopt vaak uit op niets. Met “we zien elkaar wel” hoeft niemand iets mee te nemen."
    },
    {
     "q": "Tijdens het overleg zegt de ene collega tegen de andere: “Als je dit doorzet, wacht ik je vanavond op de parkeerplaats op.” Wat doe je?",
     "hint": "Is dit nog een verhit gesprek?",
     "options": [
      "Je vertraagt het tempo en geeft terug dat hij boos klinkt",
      "Je zoekt wat ze allebei willen en vraagt of dat klopt",
      "Je stopt het overleg en meldt het direct bij de leidinggevende",
      "Je schorst het overleg en spreekt hem daarna in je eentje aan"
     ],
     "answer": "Je stopt het overleg en meldt het direct bij de leidinggevende",
     "why": "Dit is een dreiging, en dan is kalmeren niet meer jouw taak. Na een pauze van tien minuten staat de ander nog steeds op dezelfde parkeerplaats."
    },
    {
     "q": "Twee planners ruziën over het rooster. Ruben zegt: “Prima, maak jij het maar, ik bemoei me er niet meer mee.” Zijn collega wil al ja zeggen. Wat is de beste zin om tot een rooster voor allebei te komen?",
     "kind": "best",
     "hint": "Heeft Ruben iets opgelost, of is hij gestopt?",
     "options": [
      "“Mooi, dat lost het op. Dan maakt Iris het rooster voortaan.”",
      "“Ruben, dat klinkt niet als een ja. Wat moet er voor jou in staan?”",
      "“We stoppen hier even. Om twee uur verder, ieder met zijn wensen.”",
      "“Kom op Ruben, nog vijf minuten, dan zijn we eruit.”"
     ],
     "answer": "“Ruben, dat klinkt niet als een ja. Wat moet er voor jou in staan?”",
     "close": "“We stoppen hier even. Om twee uur verder, ieder met zijn wensen.”",
     "why": "Hij haakt af met zijn zorg nog open, dus vraag eerst wat hij nodig heeft. Schorsen is goed als het daarna weer rondgaat. “Mooi” neemt opgeven als akkoord, en na “nog vijf minuten” weet je nog steeds niet wat hem dwarszit."
    }
   ],
   "practice": [
    {
     "q": "Je leidt een overleg waarin twee collega’s steeds feller worden. Wat doe je op elk van deze vier momenten?",
     "kind": "match",
     "hint": "Praten ze door elkaar, herhaalt het zich, of kan er iemand gewond raken?",
     "pairs": [
      [
       "Ze praten door elkaar en niemand maakt een zin af",
       "Zelf trager praten en om de beurt laten praten"
      ],
      [
       "Een van de twee zegt: “Niemand luistert naar mij”",
       "In je eigen woorden herhalen wat diegene zegt"
      ],
      [
       "Ze zeggen voor de derde keer hetzelfde, en het wordt persoonlijk",
       "Een pauze geven, met een tijd en een opdracht"
      ],
      [
       "Iemand tilt een stoel op en dreigt ermee",
       "Stoppen en direct de leidinggevende halen"
      ]
     ],
     "why": "Praten ze door elkaar, dan helpt een beurt. Voelt iemand zich niet gehoord, dan laat je merken dat jij wel luistert. Draait het in een kring, dan helpt alleen afstand. En dreigt iemand met geweld, dan is het gesprek voorbij en gaat veiligheid voor."
    },
    {
     "q": "Je rijdt naar je vakantie. Op de achterbank ruziën twee kinderen over het raam. Na vijf minuten gaat het over wie er vorig jaar begon, en ze schreeuwen door jou heen. Je wilt dat de ruzie echt stopt. Wat zeg je?",
     "hint": "Komt er nog iets nieuws uit deze ronde?",
     "options": [
      "“Wie begon er vorig jaar eigenlijk? Vertel eens.”",
      "“Bij het volgende tankstation gaan we even stoppen.”",
      "“Als jullie zo doorgaan, gaan we gewoon terug.”",
      "“Jullie willen toch allebei lekker op vakantie?”"
     ],
     "answer": "“Bij het volgende tankstation gaan we even stoppen.”",
     "why": "De ruzie gaat allang niet meer over het raam, dus een antwoord lost niets op. Een korte stop haalt ze even uit elkaar. “Lekker op vakantie” is een goede zin als ze weer kunnen luisteren; nu schreeuwen ze eroverheen. En dat je teruggaat, geloven ze toch niet."
    }
   ],
   "situation": {
    "scene": "Een overleg op een uitgeverij. Twee afdelingshoofden willen allebei de enige grote printer op dinsdag. Zij zegt: “Ik heb dit nu drie keer gezegd!” Hij zegt: “En ik luister nu al drie keer.”",
    "ask": "Wat zeg je, als voorzitter?",
    "model": "“Jij hebt het drie keer gezegd en wilt merken dat het aankomt. En jij luistert al drie keer en bent het wachten zat, zo te horen. Klopt dat?”",
    "rubric": [
     "Je praatte niet harder dan zij",
     "Je gaf van allebei iets terug, zonder scherpe woorden",
     "Je koos één ding voor deze minuut"
    ]
   },
   "sayIt": "Zeg hardop, langzaam en laag: de zin waarmee jij een overleg zou schorsen, met een tijd en een opdracht.",
   "terms": [
    {
     "term": "gezamenlijk belang",
     "def": "Iets concreets dat beide kanten willen, gezegd als vraag die ze kunnen ontkennen."
    },
    {
     "term": "schorsen",
     "def": "Het gesprek stilleggen met een tijd om verder te gaan en iets wat ieder meeneemt."
    }
   ]
  },
  {
   "id": "speak.talk.steer",
   "gist": "Weeg of het zijspoor het echte onderwerp is, erken het punt, parkeer het met naam en dag, en noem de vraag van nu.",
   "title": "De groep terugbrengen",
   "pre": [
    {
     "q": "Een overleg over verhuiskisten gaat al tien minuten over de nieuwe werkkleding. Die regelt een andere afdeling. De verhuiswagen komt over een uur. Hoe breng je het gesprek terug, zonder dat iemand zich afgekapt voelt?",
     "hint": "Wat hebben ze nodig om de kleding los te laten?",
     "options": [
      "Je laat iedereen nog kort zeggen wat hij van de kleding vindt",
      "Je zegt wie de kleding daar navraagt en stelt de vraag van nu",
      "Je belooft dat je de kleding na dit overleg zelf gaat regelen",
      "Je noemt de agenda en vraagt iedereen om bij de kisten te blijven"
     ],
     "answer": "Je zegt wie de kleding daar navraagt en stelt de vraag van nu",
     "lintOk": "een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les",
     "why": "Weten ze wie het punt oppakt, dan kunnen ze het loslaten. Een rondje past als jullie zelf over de kleding gaan en er tijd is. Zelf regelen kun je niet beloven, want dat doet een andere afdeling. En alleen de agenda noemen voelt als afkappen."
    }
   ],
   "parts": [
    {
     "id": "weigh",
     "title": "Eerst wegen",
     "teach": [
      "Evelien beheert een museumdepot. Jullie bespreken waar de kisten van de zomertentoonstelling komen. Ze begint over de vochtige hoek achterin.\n\nWeeg eerst: is dit een zijspoor, of het echte onderwerp? Raakt het de vraag van nu, komt het steeds terug, of zwijgt de rest ineens? Dan kan het het ding zijn dat niemand noemt, en kap je het niet af.\n\nKan iemand gewond raken, dan stopt de agenda."
     ],
     "why": [
      "Komen de kisten in die vochtige hoek, dan is de hoek de vraag. Wie haar parkeert, verhuist straks schilderijen naar het verkeerde rek."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "honour",
     "title": "Erken het punt",
     "teach": [
      "Is het een zijspoor, onderbreek dan zo: eerst zijn naam, wacht op een ademhaling, en praat niet harder.\n\nErken daarna het punt zelf, niet in het algemeen: “Jeroen, die rolpoort die hapert, dat kost je elke dag tijd.” Niet “goed punt, maar”.\n\nWord je zelf onderbroken, dan wil je vooral je eigen zin afmaken. Hier geef je iemand eerst krediet voor wat hij zei, dan pas de grens."
     ],
     "why": [
      "Een erkenning met zijn eigen woorden kost je vijf tellen. Een algemeen “goed punt” hoort hij als: nu kap ik je af."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "park",
     "title": "Parkeer met naam en dag",
     "teach": [
      "Parkeren is het punt opzij zetten met een afspraak: wie pakt het op en wanneer. “Die rolpoort leg ik donderdag bij facilitair neer, ik kom er vrijdag op terug.”\n\n“We parkeren hem” zonder naam en dag is weggooien met een nettere naam. Schrijf het op waar iedereen het ziet.\n\nBeloof alleen wat je zelf kunt: neem je het mee naar iemand, zeg dan niet dat het geregeld wordt."
     ],
     "why": [
      "Een punt dat nergens staat, komt de volgende week terug. Vaak harder."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "question",
     "model": {
      "id": "speak.talk.steer.question",
      "after": 0
     },
     "title": "Noem de vraag van nu",
     "teach": [
      "Sluit af met de vraag waar het om ging, in één zin: “De vraag nu: welk rek krijgt de grootste kist?” Stel hem aan iemand, dan is er direct een beurt.\n\nZonder die zin blijft er stilte, en de eerste die daarin praat, begint weer over de rolpoort."
     ],
     "why": [
      "“Laten we verder gaan” zegt niet waarheen. Uit de vraag zelf hoort iedereen waar het antwoord over moet gaan."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. De vraag was welke kisten eerst uit de vrachtwagen komen. Na drie minuten praat iedereen over de nieuwe parkeerplekken voor het personeel. Evelien zwijgt en kijkt steeds naar de klimaatmeter aan de muur.",
      "ask": "Wat is hier een zijspoor, en wat zeg je? Wat doe je met Evelien?",
      "reveal": "De parkeerplekken zijn een zijspoor. “Fleur, die parkeerplek is elke ochtend gedoe. Ik zet het dinsdag bij facilitair op de lijst. Nu: welke kist gaat er als eerste uit?”\n\nDaarna kijk je naar Evelien: “Je keek naar de meter. Wat zie je?” Misschien is dat het echte onderwerp. De parkeerplekken waren het niet."
     },
     "ask": [
      "r3"
     ]
    },
    {
     "id": "round",
     "title": "Een ronde: in de kleedkamer",
     "teach": [
      "Nu een ronde Echte situaties, met je aanvoerdersband om. Iemand moet het gesprek terugbrengen.\n\nDe opdracht vraagt één zin. Zet er alle drie in, met een paar woorden per stap: wat eraan telt, op welke dag het terugkomt, en waar het nu over gaat. Wie het oppakt, mag er in een korte zin achteraan. Kies zelf die dag en die vraag. Zeg het staand en rustig."
     ],
     "why": [
      "Eén zin dwingt je te kiezen. Een alinea over waarom het nu niet kan, is zelf weer een zijspoor."
     ],
     "drill": {
      "id": "real",
      "promptId": "captain:c08"
     },
     "ask": [
      "r4"
     ]
    },
    {
     "id": "reply",
     "title": "Twee keer afdwalen",
     "teach": [
      "Nu hardop, weer op het werk. Jij leidt het overleg in het depot. De agenda en de afspraken blijven in beeld.\n\nNa de eerste zin: wegen, erkennen, parkeren, de vraag. Na de tweede: luister of er iets nieuws in zit en antwoord opnieuw, korter."
     ],
     "why": [
      "De tweede keer is het verleidelijk om bits te worden. Houd dezelfde toon."
     ],
     "voice": {
      "kind": "reply",
      "text": "Vraag van het overleg: welk rek krijgt de kisten van de zomer? Over de koffie gaat facilitair. Jij ziet facilitair donderdag.",
      "lines": [
       "Voor we over die rekken beginnen: die koffieautomaat in de gang is echt niet te doen. Elke ochtend weer.",
       "Ja, prima. Maar die automaat staat al sinds maart kapot en niemand die er iets mee doet."
      ],
      "after": "Eerst een zijspoor: de koffieautomaat. Daarna hetzelfde zijspoor, met iets nieuws erin: hij staat al sinds maart kapot, en niemand doet er iets mee.",
      "seconds": 60,
      "measure": [
       "pauses",
       "pace"
      ],
      "check": [
       "gaveBack",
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
   "said": "Wat je na een goede parkeeractie kunt horen: “Prima, als het maar niet weer in een la verdwijnt.”",
   "recall": [
    {
     "q": "In een overleg over nieuwe zaalteksten begint een collega over een lek boven het depot. Onder dat lek staan schilderijen. Wat doe je?",
     "hint": "Wat gebeurt er als dit tot vrijdag wacht?",
     "options": [
      "Je erkent het, parkeert het tot vrijdag en gaat door",
      "Je legt de zaalteksten stil en regelt eerst het lek",
      "Je zegt dat het een ander overleg is en houdt de agenda",
      "Je vraagt hoe lang het lek er al is en gaat dan verder"
     ],
     "answer": "Je legt de zaalteksten stil en regelt eerst het lek",
     "why": "Dit is geen zijspoor: het kan de collectie beschadigen en kan niet wachten. Parkeren is prima voor een klemmende deur, niet voor water boven een schilderij."
    },
    {
     "q": "Jullie plannen de zomer. Een collega praat al vijf minuten over de bordjes in de gang, die steeds loslaten. Je wilt terug naar de planning, maar hij moet eerst merken dat je zijn probleem begrijpt. Welke zinnen doen dat? Kies alle juiste antwoorden.",
     "kind": "all",
     "hint": "In welke zinnen herkent hij zijn eigen verhaal?",
     "options": [
      "“Ik hoor je, maar we moeten nu echt door met de zomer.”",
      "“Jij plakt die bordjes dus elke week opnieuw vast.”",
      "“Iedereen heeft hier wel eens zo’n klacht over iets.”",
      "“Vervelend, een bordje dat er de volgende dag weer ligt.”",
      "“Zo, dat was weer een heel verhaal over die bordjes.”"
     ],
     "answers": [
      "“Jij plakt die bordjes dus elke week opnieuw vast.”",
      "“Vervelend, een bordje dat er de volgende dag weer ligt.”"
     ],
     "why": "Hier hoort hij terug wat er misgaat en wat het hem kost. Na “ik hoor je, maar” onthoudt hij vooral dat hij moet ophouden. “Een heel verhaal” en “iedereen heeft wel eens een klacht” zeggen niets over de bordjes en laten hem zeuren lijken."
    },
    {
     "q": "Je leidt een overleg en een collega begint steeds weer over de trage handscanner. Die repareer jij niet, maar dinsdag spreek je de systeembeheerder. Met welke zin zet je het punt netjes opzij?",
     "hint": "Wie, wanneer, en wat kun jij echt doen?",
     "options": [
      "“Die scanner parkeren we even, daar kom ik ooit op terug.”",
      "“Die scanner is dinsdag weer snel, dat regel ik voor je.”",
      "“Dat is iets voor de beheerder, dus dat hoort niet hier.”",
      "“Dinsdag vraag ik het na, en woensdag hoor je het.”"
     ],
     "answer": "“Dinsdag vraag ik het na, en woensdag hoor je het.”",
     "why": "Er staat een dag, een actie van jou en wanneer hij antwoord krijgt. Een snelle scanner beloof je niet, daar ga je niet over. “Ooit” is weggooien. Een parkeerlijst waar nooit iets van wegrijdt, is een sloperij."
    },
    {
     "q": "Je overleg gaat over welke kisten het eerst weg moeten. Iemand begon over iets anders, en je zei wanneer dat aan de beurt komt. Nu is het stil. Je wilt dat het weer over de kisten gaat. Wat zeg je?",
     "hint": "Wie praat er als jij nu niets zegt?",
     "options": [
      "“Goed, laten we dan maar weer verder gaan met zijn allen.”",
      "“Zijn er nog andere punten die iemand kwijt wil?”",
      "“Evelien, welke kist moet er als eerste uit, en waarom?”",
      "“En dat andere punt, is dat zo voor iedereen goed geregeld?”"
     ],
     "answer": "“Evelien, welke kist moet er als eerste uit, en waarom?”",
     "why": "De vraag is terug en iemand heeft de beurt. “Verder gaan” zegt niet waarheen. Vraag je naar het andere punt, of naar nog meer punten, dan ben je weer weg van de kisten.",
     "lintOk": "een gewoon antwoord uit de praktijk; het deelt toevallig geen woord met de les"
    },
    {
     "q": "Je leidt een overleg over de voorraadtelling. Een collega is afgedwaald naar het kerstpakket. Welke ene zin brengt jullie het best terug?",
     "hint": "Wat wil hij horen voordat hij het kerstpakket loslaat?",
     "options": [
      "“Dat pakket leeft, ik vraag het vrijdag na. Nu: wie telt hal twee?”",
      "“Dat pakket leeft echt, zeg. Maar nu even: wie telt hal twee?”",
      "“Ik vraag het vrijdag na bij de directie. Nu: wie telt hal twee?”",
      "“Dat pakket leeft, ik vraag het vrijdag na. Goed, we gaan door.”"
     ],
     "answer": "“Dat pakket leeft, ik vraag het vrijdag na. Nu: wie telt hal twee?”",
     "why": "Hij hoort dat het telt, wanneer jij het navraagt en waar het nu over gaat. Zonder dag is het punt kwijt, zonder erkenning voelt hij zich afgekapt, en “we gaan door” geeft niemand de beurt."
    },
    {
     "q": "Jullie overleg gaat over de sleutels. De kapotte printer bespreek je donderdag, zei je net. Jeroen begint weer: “Maar hij doet het al twee weken niet.” Hij moet zich gehoord voelen. Wat is de beste reactie?",
     "kind": "best",
     "hint": "Wat is er nieuw in zijn tweede zin?",
     "options": [
      "“Jeroen, die had ik toch al geparkeerd? We gaan verder.”",
      "“Twee weken? Dat meld ik er donderdag bij. Nu de sleutels.”",
      "“Twee weken is lang. Laten we eerst de printer regelen.”",
      "“Vertel dan je hele verhaal maar, we hebben de tijd.”"
     ],
     "answer": "“Twee weken? Dat meld ik er donderdag bij. Nu de sleutels.”",
     "close": "“Vertel dan je hele verhaal maar, we hebben de tijd.”",
     "why": "Het nieuwe feit neem je mee naar donderdag, en de toon blijft. Hem laten uitpraten past als het echt hoog zit; hier is dat niet nodig. Het overleg omgooien is te veel."
    }
   ],
   "practice": [
    {
     "q": "Je leidt een overleg en een collega begint over iets wat niet op de agenda staat. Zet in de goede volgorde wat je doet.",
     "kind": "order",
     "hint": "Wat moet je weten voordat je iemand onderbreekt?",
     "items": [
      "Je gaat na of dit misschien belangrijker is dan de agenda",
      "Dat is het niet: je zegt zijn naam en dat je zijn punt snapt",
      "Je zegt wie zijn punt oppakt en op welke dag",
      "Je stelt iemand de vraag waar het overleg over ging"
     ],
     "why": "Soms is het andere punt dringender, dus dat bekijk je eerst. Zo niet, dan wil hij weten dat je hem hoorde en wanneer zijn punt aan de beurt komt. Pas dan kan hij het loslaten en luistert hij mee naar de volgende vraag."
    },
    {
     "q": "Aan tafel bij je ouders gaat het al een kwartier over ananas op pizza. De pizzeria sluit bijna, en je weet nog van niemand wat hij wil eten. Je wilt het gezellig houden. Wat zeg je?",
     "hint": "Welke zin houdt iedereen vriendelijk en komt bij de bestelling?",
     "options": [
      "“Ananas, groot onderwerp. Zondag verder. Nu: wat bestel ik?”",
      "“Zo komen we er niet uit. Ik bestel voor ons vier margherita’s.”",
      "“We stemmen erover. Wie is er voor ananas en wie is tegen?”",
      "“Ananas, groot onderwerp. Ik zoek even op wat Italianen vinden.”"
     ],
     "answer": "“Ananas, groot onderwerp. Zondag verder. Nu: wat bestel ik?”",
     "why": "Je geeft het onderwerp een plek, en iedereen weet wat je nu van hem wilt horen. Stemmen of opzoeken is leuk als er tijd is, maar dan gaat het weer over ananas. Zelf bestellen is snel als je weet wat ze lusten. Zondag heeft iedereen zijn argumenten klaar, en jij vanavond gewoon pizza."
    }
   ],
   "situation": {
    "scene": "Het museumdepot. De vraag is wie de sleutel van de nieuwe kast krijgt. Je collega Lieke begint over de vakantieplanning en blijft doorpraten.",
    "ask": "Wat zeg je?",
    "model": "“Lieke, die vakantieweken moeten rond, dat snap ik. Ik zet het woensdag op de lijst van het teamoverleg. Nu: wie krijgt de sleutel?”",
    "rubric": [
     "Je erkende haar punt met haar eigen woorden",
     "Je noemde een dag en wie het oppakt",
     "Je eindigde met de vraag van nu"
    ]
   },
   "sayIt": "Bedenk het zijspoor dat in jouw overleg het vaakst opduikt. Zeg hardop je zin: punt, dag, vraag.",
   "terms": [
    {
     "term": "zijspoor",
     "def": "Een onderwerp dat van de vraag van nu wegleidt, tenzij het het echte onderwerp blijkt."
    },
    {
     "term": "parkeren",
     "def": "Een punt opzij zetten met de naam van wie het oppakt en de dag."
    }
   ]
  }
 ],
 "setPiece": {
  "task": "Een tuincentrum. Yara van de kassa zegt: “Zaterdag stond de rij tot bij de vijver. En maandag hoor ik dat ik de mensen niet vriendelijk genoeg aankijk.” Geef hardop terug wat ze zei en wat het met haar doet, en stel één open vraag. Wacht twee tellen. Dan zegt ze: “Ik wil best lachen, hoor. Maar om drie uur had ik nog niet gegeten.” Geef ook dat terug, beloof niets waar je niet over gaat, en rond vriendelijk af. Samen duurt het ongeveer een minuut.",
  "voice": {
   "kind": "free",
   "seconds": 75,
   "measure": [
    "pauses",
    "pace"
   ],
   "check": [
    "gaveBack",
    "oneOpen",
    "hisWord"
   ],
   "compare": "none"
  }
 }
};
