export default {
 "lessons": [
  {
   "id": "perf.conversation.purpose",
   "gist": "Weet welk soort gesprek je voert, en houd feit, verklaring en oordeel uit elkaar.",
   "title": "Een gesprek over een cijfer",
   "pre": [
    {
     "q": "Een teamleider zegt tegen een monteur: “Je loopt weer achter.” Wat is het eerste probleem met die zin?",
     "options": [
      "Hij is te kort en te direct voor een gesprek over orders",
      "Hij mengt wat er gebeurde met wat de teamleider ervan vindt",
      "Hij had per mail gemoeten, zodat de monteur er rustig over kan denken",
      "Hij komt te laat, want achterlopen zie je al halverwege de week"
     ],
     "answer": "Hij mengt wat er gebeurde met wat de teamleider ervan vindt",
     "why": "De monteur hoort een oordeel en weet niet eens om welk cijfer het gaat. Lengte, mail of timing lossen dat niet op."
    }
   ],
   "parts": [
    {
     "id": "kinds",
     "title": "Vier soorten gesprekken",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. De mensen met wie je praat, werken niet voor jou.\n\nEen gesprek over een cijfer kan vier dingen zijn: horen hoe het staat, een resultaat verbeteren, iemand beoordelen, of iemand helpen leren.",
      "Horen hoe het staat: “Hoe ver zijn jullie?” Een resultaat verbeteren: “Wat hield de orders tegen?” Beoordelen is een oordeel over iemand zelf, vaak met gevolgen voor zijn baan of loon. Helpen leren: “Wat zou je de volgende keer anders doen?”\n\nBeoordelen is de taak van zijn leidinggevende, niet van jou."
     ],
     "why": [
      "Wie niet weet wat voor gesprek dit is, gaat uit van het ergste. Dan kiest hij zijn woorden voorzichtig en hoor jij minder.",
      "Elk gesprek vraagt iets anders van de ander: een stand, een uitleg, een oordeel ondergaan of nadenken. Zeg je welk van de vier het is, dan weet hij wat hij kan doen."
     ],
     "simpler": [
      "Denk aan een bezoek bij de dokter. Een controle, een klacht en een keuring voelen heel verschillend, ook al zit je in dezelfde stoel. Weet je niet welk van de drie het is, dan houd je je mond.",
      "Denk aan sport. Vragen hoe de stand is, een oefening verbeteren, een speler beoordelen en iemand iets leren zijn vier soorten aandacht. Een trainer die ze door elkaar haalt, brengt zijn spelers in de war."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "split",
     "title": "Feit, verklaring, oordeel",
     "teach": [
      "Houd drie dingen uit elkaar. Het feit is wat het cijfer zegt, bijvoorbeeld “7 van de 10 orders gingen op de geplande dag weg”. De verklaring is wat jij denkt dat erachter zit. Het oordeel is wat jij ervan vindt.",
      "• Een feit kun je samen nakijken.\n• Een verklaring is een vermoeden: dat moet je nog controleren, dus vraag ernaar.\n• Een oordeel is jouw mening over goed of slecht.\n\nZeg in het gesprek eerst het feit."
     ],
     "why": [
      "De ander kan het met een getal eens zijn en met jouw uitleg niet. Haal je ze door elkaar, dan verwerpt hij het hele verhaal tegelijk.",
      "Over een feit hoeft niemand zich te verdedigen: het staat in het systeem. Begin je met jouw mening, dan gaat het gesprek over jou en hem."
     ],
     "simpler": [
      "Denk aan een natte vloer. Dat de vloer nat is, zie je. Dat de kraan lekt, vermoed je. Dat iemand slordig is, vind je. Alleen het eerste kun je meteen samen controleren.",
      "Denk aan een scheidsrechter die kijkt waar de bal neerkwam. Dat kun je op de beelden terugzien. Waarom de speler zo schoot, weet hij niet. Of het een slechte actie was, is zijn mening."
     ],
     "ask": [
      "r1"
     ],
     "model": {
      "id": "perf.conversation.purpose.split",
      "after": 1
     }
    },
    {
     "id": "mix",
     "title": "Wat er misgaat bij mengen",
     "teach": [
      "Stel: je zegt tegen ploegleider Ron “Jullie plannen slecht”, terwijl je alleen een cijfer hebt gezien. Dat is een oordeel met een verklaring erin. Ron gaat zich verdedigen of valt stil. In beide gevallen hoor je niet wat er speelt.",
      "Het gaat ook mis als je twee soorten gesprekken mengt. Vraag je hoe het staat en geef je er een oordeel bij, dan wordt de volgende stand vaak mooier gemaakt dan hij is.\n\nKies dus vooraf wat voor gesprek het is, en zeg dat."
     ],
     "why": [
      "Wie zich aangevallen voelt, beschermt zichzelf. Dat kost aandacht die anders naar het werk zou gaan.",
      "Mensen merken snel wat er gebeurt na een eerlijk antwoord. Volgt er kritiek op, dan kun je de volgende keer een voorzichtiger antwoord verwachten."
     ],
     "simpler": [
      "Denk aan een vriend die vraagt hoe je weekend was en daarna zegt dat je het verkeerd hebt besteed. De volgende keer zeg je alleen nog dat het prima was.",
      "Denk aan een kind dat een gebroken glas opbiecht en meteen straf krijgt. De volgende keer liggen de scherven stilletjes onder de bank. Wat je na een eerlijk antwoord doet, bepaalt het volgende antwoord."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "example",
     "title": "Voorbeeld: “Je loopt weer achter”",
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Je helpt een fabriek met keukenkasten. Bij het dagbord hoor je jezelf bijna tegen ploegleider Ron zeggen: “Je loopt weer achter.” Haal die zin uit elkaar. In de tabel staat per soort wat je kunt zeggen.\n\nFeit: vorige week gingen 7 van de 10 orders op de geplande dag weg.\nVerklaring: het plaatmateriaal komt te laat.\nOordeel: Ron plant slecht.\n\nHet woord “weer” klinkt als een oordeel over Ron, en “loopt achter” zegt niet hoeveel.\n\nVoor je met Ron praat, heb je nagekeken dat 7 van de 10 orders op tijd geen gewone week is. Hoe je dat doet, komt in de volgende les.\n\nWelk soort gesprek is dit? Je wilt het resultaat verbeteren, niet Ron beoordelen. Dan klinkt het zo: “Ron, vorige week gingen 7 van de 10 orders op de geplande dag weg. Ik wil met je kijken wat de andere 3 tegenhield. Heb je nu tien minuten?”",
      "split": "Voor je met Ron praat, heb"
     },
     "pictures": [
      {
       "id": "perf.conversation.purpose.split",
       "alt": "Tabel met drie rijen: feit, verklaring en oordeel, elk met een zin die erbij hoort."
      }
     ],
     "ask": [
      "r3",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Wacht even, is dit een update of gaan we iets oplossen?”",
   "recall": [
    {
     "q": "Je wilt van een werkvoorbereider alleen weten hoe het ervoor staat met zijn dossiers. Welke zin past bij dat gesprek?",
     "options": [
      "“Even tussendoor: waarom lig je toch zo ver achter met de dossiers?”",
      "“Even tussendoor: hoeveel van de dossiers zijn vandaag al klaar?”",
      "“Even tussendoor: wat wil je bij deze dossiers nog leren?”",
      "“Even tussendoor: vind je zelf dat je genoeg dossiers afkrijgt?”"
     ],
     "answer": "“Even tussendoor: hoeveel van de dossiers zijn vandaag al klaar?”",
     "why": "Bij “waarom lig je toch zo ver achter” gaat hij zich verdedigen, bij “wat wil je bij deze dossiers nog leren” denkt hij dat er iets mis is met zijn werk, en bij “vind je zelf” voelt hij zich beoordeeld. Alleen de vraag naar het aantal vraagt een stand."
    },
    {
     "q": "Je bereidt een gesprek voor. Welke van deze zinnen zijn feiten die je samen kunt nakijken? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "De orders zijn te laat door het plaatmateriaal",
      "Dinsdag stond lijn 3 vier uur stil",
      "Van de 20 pallets gingen er 16 op tijd weg",
      "Die ploeg neemt de orders niet serieus genoeg",
      "Donderdag duurde het omstellen 50 minuten"
     ],
     "answers": [
      "Dinsdag stond lijn 3 vier uur stil",
      "Van de 20 pallets gingen er 16 op tijd weg",
      "Donderdag duurde het omstellen 50 minuten"
     ],
     "why": "Een feit kun je terugzoeken. “Door het plaatmateriaal” is een verklaring die nog niemand heeft gecontroleerd, en “niet serieus genoeg” is een oordeel. Noem je die als feit, dan gaat de ander ertegen vechten."
    },
    {
     "q": "Je vraagt een medewerker elke ochtend hoe zijn werk ervoor staat, en na elk antwoord zeg je wat je ervan vindt. Wat gebeurt er waarschijnlijk met zijn antwoorden?",
     "options": [
      "Ze worden korter en eerlijker, omdat mensen weten wat jij wilt horen",
      "Ze blijven hetzelfde, zolang je oordeel rustig klinkt",
      "Ze worden voorzichtiger, en slecht nieuws hoor je pas veel later",
      "Ze worden uitgebreider en eerlijker, omdat mensen merken dat je goed luistert"
     ],
     "answer": "Ze worden voorzichtiger, en slecht nieuws hoor je pas veel later",
     "why": "Wie na zijn antwoord een oordeel krijgt, gaat zich indekken. Ook een vriendelijk oordeel is een oordeel."
    },
    {
     "q": "Een collega zag dat 3 van de 8 dozen zonder label weggingen. Welke zin houdt feit en oordeel uit elkaar?",
     "options": [
      "“Jullie doen je best, maar met de labels gaat het nog niet helemaal goed.”",
      "“Er gingen vandaag weer dozen zonder label weg, kunnen jullie daar op letten?”",
      "“Het lijkt erop dat de instructie niet gelezen is, want er missen labels.”",
      "“Vandaag gingen 3 van de 8 dozen zonder label weg. Weten jullie hoe dat kwam?”"
     ],
     "answer": "“Vandaag gingen 3 van de 8 dozen zonder label weg. Weten jullie hoe dat kwam?”",
     "why": "“Niet helemaal goed” is een oordeel zonder getal. “Weer” maakt er een verwijt van. “Niet gelezen” is een verklaring die de ander eerst moet ontkennen. De juiste zin noemt het getal en vraagt ernaar."
    }
   ],
   "practice": [
    {
     "q": "Koppel elke zin aan het soort gesprek waar hij bij hoort.",
     "kind": "match",
     "pairs": [
      [
       "Horen hoe het staat",
       "“Staat de nieuwe kraan al?”"
      ],
      [
       "Een resultaat verbeteren",
       "“Waar liep de levering op vast?”"
      ],
      [
       "Iemand beoordelen",
       "“Ik vind je dit kwartaal niet goed genoeg.”"
      ],
      [
       "Iemand helpen leren",
       "“Hoe zou jij die meting nu aanpakken?”"
      ]
     ],
     "why": "Een stand vraag je kort, bij verbeteren zoek je wat tegenhield, een beoordeling is een oordeel over de persoon, en leren begint bij zijn eigen aanpak."
    },
    {
     "q": "Je kijkt met planner Ron naar de tien klussen die hij vorige week inplande. Hij vraagt: “Zeg het maar gewoon: vind je dat ik slecht plan?” Wat zeg je?",
     "options": [
      "“Dat weet ik niet. Ik zag 7 van de 10 op tijd en wil de rest begrijpen.”",
      "“Nee hoor, je doet het prima, het was gewoon een lastige week voor iedereen.”",
      "“Een beetje wel, maar met een beter schema kunnen we dat oplossen.”",
      "“Over jouw plannen wil ik het nu niet hebben, laten we doorgaan.”"
     ],
     "answer": "“Dat weet ik niet. Ik zag 7 van de 10 op tijd en wil de rest begrijpen.”",
     "why": "Bij “je doet het prima” denkt Ron dat er niets te bespreken is. Bij “een beetje wel” gaat hij zijn planning verdedigen. Zeg je dat je het er nu niet over wilt hebben, dan vermoedt hij dat je wel een oordeel hebt en het achterhoudt. Het eerlijke antwoord brengt hem terug bij het werk."
    }
   ],
   "situation": {
    "scene": "Nu ben je niet de consultant: je bent aanvoerder van je eigen hockeyteam. Bram heeft drie van de laatste zes trainingen gemist. De trainer zegt tegen jou: “Zeg hem dat hij er met de pet naar gooit.” Na de wedstrijd sta je naast Bram.",
    "ask": "Wat zeg je tegen Bram?",
    "model": "“Bram, heb je even? Je was er drie van de laatste zes trainingen niet. Ik wil snappen wat er speelt en kijken wat wel lukt. Wat zit er in de weg?” Daarna houd ik mijn mond en laat ik hem praten. De woorden van de trainer gebruik ik niet: dat is een oordeel, en ik weet de reden nog niet.",
    "rubric": [
     "Noemt het feit: drie van de laatste zes trainingen gemist",
     "Laat het oordeel van de trainer weg",
     "Vraagt wat er speelt in plaats van een verklaring in te vullen"
    ],
    "pushback": {
     "lines": [
      "Heeft de trainer je soms gestuurd?",
      "Anderen missen ook trainingen. Waarom krijg ik dit praatje?"
     ],
     "model": "Hij begon erover, dat klopt. Maar ik vraag het ook voor mezelf: je was er drie van de zes keer niet en we missen je. Anderen spreek ik ook aan als ze vaak weg zijn. Hoe zit het bij jou, en welke trainingen lukken wel?",
     "rubric": [
      "Is eerlijk over de trainer, maar herhaalt zijn oordeel niet",
      "Blijft bij het aantal gemiste trainingen",
      "Vraagt wat wel lukt"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden het verschil uit tussen een feit, een verklaring en een oordeel, met één cijfer als voorbeeld.",
   "terms": [
    {
     "term": "Feit",
     "def": "Wat je samen kunt nakijken, zoals “7 van de 10 orders gingen op de geplande dag weg”."
    },
    {
     "term": "Verklaring",
     "def": "Wat jij vermoedt dat erachter zit; je weet het pas als je het hebt gecontroleerd."
    },
    {
     "term": "Oordeel",
     "def": "Jouw mening over goed of slecht, vaak over de persoon."
    }
   ]
  },
  {
   "id": "perf.conversation.dialogue",
   "gist": "Een prestatiegesprek heeft drie stappen: feiten, oorzaak, afspraak; spring niet van een rood cijfer naar “beter je best doen”.",
   "title": "Feiten, oorzaak, afspraak",
   "pre": [
    {
     "q": "Het weekcijfer van een team is rood geworden, onder het doel op het bord. Waar hoort de eerste vraag in een goed prestatiegesprek over te gaan?",
     "options": [
      "Wie verantwoordelijk is voor het cijfer en waarom het gemist is",
      "Hoe het cijfer zo snel mogelijk weer groen kan",
      "Waarom niemand de daling de weken ervoor zag aankomen",
      "Wat de data zegt: echte verandering of gewone week"
     ],
     "answer": "Wat de data zegt: echte verandering of gewone week",
     "why": "Eerst eens worden over de feiten. Over oorzaken of schuld praten voordat je weet of er echt iets veranderd is, verspilt het overleg."
    }
   ],
   "parts": [
    {
     "id": "facts",
     "title": "Eerst de feiten",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. Je helpt bij het weekgesprek; niemand daar werkt voor jou.\n\nEen prestatiegesprek is een kort, vast gesprek over de cijfers met wie er eigenaar van is. Het heeft drie stappen: feiten, oorzaak, afspraak.",
      "Feiten eerst. Wat laat het cijfer zien? Over welke periode, tegen welk doel? Is het een echte verandering of een gewone week? Dat zie je aan een grafiek met grenzen (de les “Signaal en ruis in het overleg”). Is er een signaal, controleer dan eerst of er goed geteld is.\n\nWordt de data betwist, los dan eerst de data op, anders wordt het overleg een discussie over de data."
     ],
     "why": [
      "Zonder vaste volgorde springt een overleg van een rood cijfer naar “beter je best doen”. Dan verandert er niets aan het werk.",
      "Over een oorzaak praten heeft weinig zin zolang niet vaststaat dat er iets veranderd is. Anders zoekt iemand een verklaring voor gewoon toeval."
     ],
     "simpler": [
      "Denk aan een lekke band. Je kijkt eerst of hij echt lek is, dan waar het gat zit, en daarna spreek je af wie hem plakt. Plakken zonder te kijken helpt niet.",
      "Denk aan de weegschaal. Een dag zwaarder zegt weinig, want dat schommelt. Pas als het buiten het gewone valt, ga je nadenken over wat er anders is. Zo werkt een grafiek met grenzen ook."
     ],
     "pictures": [
      {
       "id": "perf.conversation.dialogue.flow",
       "alt": "Stroomschema met drie stappen: feiten, oorzaak en afspraak, met bij elke stap een vraag die je kunt stellen."
      }
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "owner",
     "title": "De eigenaar praat eerst",
     "teach": [
      "Na de feiten komt de oorzaak. Laat de eigenaar van het cijfer eerst praten en praat zelf als laatste. Stel een open vraag, een vraag waar je geen ja of nee op kunt zeggen: “Wat gebeurde er in de weken die goed gingen?” “Waar bleven de klussen hangen?”",
      "Is het antwoord kort, wacht dan even. Vraag daarna door op zijn woorden: “Je zegt dat het materiaal laat was. Bij welke klussen?” Ga kijken als dat kan.\n\nBeantwoord je eigen vraag niet, ook niet als je denkt dat je de oorzaak al weet."
     ],
     "why": [
      "Wie het werk doet, ziet wat jij niet ziet. Spreek jij eerst, dan reageert hij op jouw idee in plaats van te vertellen wat hij zag.",
      "Een stilte voelt lang, maar de ander is vaak aan het nadenken. Vul je die, dan neem je zijn beurt over."
     ],
     "simpler": [
      "Denk aan een monteur die bij je thuis komt. Een goede vraagt eerst wat jij hoorde en zag, en zegt nog niet wat er kapot is. Anders ga je hem alleen nog napraten.",
      "Denk aan een gesprek met een vriend die iets moeilijks vertelt. Als jij de stiltes vult, komt het verhaal niet. Wacht even, en vraag door op de woorden die hij zelf koos."
     ],
     "ask": [
      "r4",
      "c0",
      "c1"
     ]
    },
    {
     "id": "nosignal",
     "title": "Geen signaal: wat zeg je dan?",
     "teach": [
      "Is er geen signaal, zeg dat dan: “Binnen de gewone schommeling, deze week geen actie.” Vraag niet naar een oorzaak. Stop daar, of kijk naar het niveau: waar het cijfer in gewone weken ligt.\n\nIs dat niveau niet goed genoeg, spreek dan af wie het meeneemt naar een verbeterproject. Is er vooraf een grens afgesproken waarbij je iets doet, en is die overschreden, begin dan bij die afspraak.",
      "Zijn er te weinig weken voor een grafiek met grenzen, minder dan ongeveer tien, spreek dan af wie de grafiek regelt en wanneer jullie weer kijken: “Dit is nog te vroeg om te zeggen. Sara maakt de grafiek, begin maart kijken we weer.”\n\nEén ernstig geval, zoals een veiligheidsincident, bespreek je altijd, ook zonder signaal. Over de notitie bij een rood cijfer gaat de les “Een prestatiebord dat stuurt”."
     ],
     "why": [
      "Een stabiel proces heeft geen aparte oorzaak voor een mindere week. Vraag je er toch naar, dan verzint iemand er een of voelt hij zich verdacht.",
      "Een paar weken zeggen niet of iets veranderd is. En een ernstig incident wacht niet op een grafiek, want de schade is er al."
     ],
     "simpler": [
      "Denk aan de bus. Komt hij twee minuten later, dan zoek je geen reden: dat hoort erbij. Is hij elke dag te laat, dan klaag je over de dienstregeling, niet over vandaag.",
      "Denk aan een nieuwe plant in huis. Na een paar dagen weet je nog niet of hij groeit, dus je spreekt af later te kijken. Breekt er een tak, dan kijk je meteen."
     ],
     "ask": [
      "r5",
      "c2",
      "c3"
     ]
    },
    {
     "id": "cause",
     "title": "Eenmalig, patroon of buiten bereik",
     "teach": [
      "Houd een eenmalige oorzaak, die niet terugkomt, zoals een storm, apart van een patroon, een oorzaak die steeds terugkomt, zoals materiaal dat elke maandag te laat is.\n\nOp een patroon maak je een afspraak. Een eenmalige oorzaak noteer je en laat je los.",
      "Ligt de eerste verklaring buiten de invloed van het team, accepteer dat deel. Vraag daarna welk deel er wel binnen lag: “Dat van het weer geloof ik. Welke klussen liepen op iets anders vast?”"
     ],
     "why": [
      "Voor iets wat niet terugkomt, levert een actie weinig op. Een oorzaak die terugkomt, kost volgende week weer klussen als niemand er iets aan doet.",
      "Ontken je een oorzaak die klopt, dan verlies je vertrouwen. Laat je het erbij, dan blijft het deel liggen dat het team wel kan veranderen."
     ],
     "simpler": [
      "Denk aan te laat op werk komen. Eén keer een omgevallen boom op de weg, daar verander je niets aan. Elke maandag dezelfde file, daar wel: je vertrekt eerder.",
      "Denk aan een wedstrijd in de regen. Aan het weer doe je niets, en dat geef je toe. Aan de verkeerde schoenen kun je wel iets doen, dus daarover praat je verder."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Een netbeheerder, weekgesprek met ploegleider Mark. Je hebt 24 weken van “klussen gestart op de geplande dag” in een grafiek met grenzen: gemiddeld 84%, grenzen ongeveer 76 en 92%. Vorige week: 70%, 28 van de 40 klussen. Dat ligt onder de ondergrens, dus er is een signaal. De telling klopt, dat heb je nagekeken.\n\nMark begint: “Dat was het weer. Daar konden we niks aan doen.”\n\nJij: “Dat kan. Hoe zijn de 12 gemiste klussen verdeeld?” Mark zoekt het uit: 5 door de storm, 7 doordat het materiaal niet klaar was.\n\nDe storm accepteer je als eenmalig. Het materiaal ligt wel binnen zijn bereik. Dat neem je mee naar de afspraak."
     },
     "ask": [
      "r2",
      "r3"
     ],
     "model": {
      "id": "perf.conversation.dialogue.cause",
      "after": 1
     }
    },
    {
     "id": "agreement",
     "title": "De afspraak",
     "teach": [
      "Sluit af met één of twee acties. Elke actie heeft een naam, een dag en een manier om te zien of het werkt. Vraag: “Wie doet wat, op welke dag?” Het antwoord klinkt bijvoorbeeld zo: “Ahmed zet maandag twee reservepompen klaar. Volgende week kijken we of er nog klussen op stilvielen.” Begin het volgende gesprek met die acties.",
      "De toon: hard op de cijfers, zacht op de mensen. Het doel is leren wat je moet doen, niet uitzoeken wie de schuld heeft.\n\nKomt iemand zijn afspraak niet na, dan is dat een ander gesprek (de les “Als een afspraak niet is nagekomen”)."
     ],
     "why": [
      "Zonder naam denkt iedereen dat een ander het doet. Zonder dag is niemand te laat, en schuift het werk door.",
      "Wie bang is voor schuld, verdedigt zich of verzwijgt iets. Over het cijfer mag je scherp zijn zonder dat de persoon eronder lijdt."
     ],
     "simpler": [
      "Denk aan samen een etentje regelen. “Iemand neemt wat mee” eindigt met zes zakken chips. “Sara haalt vrijdag het brood” werkt, en je ziet vrijdag of het er ligt.",
      "Denk aan een kapot fietslicht. Je praat over het lampje dat het niet doet, niet over wat voor slordig mens de eigenaar is. Dan wordt het lampje ook echt gemaakt."
     ],
     "ask": [
      "r1",
      "c4"
     ],
     "model": {
      "id": "perf.conversation.dialogue.agreement",
      "after": 0
     }
    }
   ],
   "said": "Wat je hoort in projecten: “Voordat we het over het waarom hebben: zijn we het eens over wat de cijfers zeggen?”",
   "recall": [
    {
     "q": "Een teamleider heeft zijn doel niet gehaald. In het gesprek bespreken jullie de feiten, de oorzaak en een afspraak. Welke volgorde werkt het best?",
     "options": [
      "Oorzaak, feiten, afspraak",
      "Feiten, oorzaak, afspraak",
      "Afspraak, feiten, oorzaak",
      "Feiten, afspraak, oorzaak"
     ],
     "answer": "Feiten, oorzaak, afspraak",
     "why": "Je wordt het eens over wat er gebeurde, dan waarom, dan wat je gaat doen. Sla je de oorzaak over, dan krijg je acties die niks oplossen."
    },
    {
     "q": "Welke van deze is een goede afspraak aan het eind van een prestatiegesprek?",
     "options": [
      "“We gaan volgende week allemaal beter ons best doen en letten goed op de planning”",
      "“Mark checkt op donderdag het materiaal met het magazijn; volgende week evalueren we”",
      "“Iedereen let vanaf de dienst van morgen beter op de planning van de klussen”",
      "“We hebben het er in het maandoverleg weer over, met het hele team erbij”"
     ],
     "answer": "“Mark checkt op donderdag het materiaal met het magazijn; volgende week evalueren we”",
     "why": "Je weet wie iets doet, wat hij doet en wanneer, en volgende week zie je of het hielp. “Iedereen let beter op” klinkt goed, maar niemand voelt zich aangesproken. En “volgende maand weer over hebben” is geen actie."
    },
    {
     "q": "Een teamleider schuift een gemist doel helemaal af op iets buiten de invloed van zijn team. Wat is de beste reactie?",
     "options": [
      "Het accepteren, want hij kan er zelf niets aan doen",
      "Vragen of het team de volgende keer harder kan werken",
      "Het deel van buiten accepteren, en vragen welk deel het team kon beïnvloeden",
      "Samen een lager doel afspreken voor de komende weken"
     ],
     "answer": "Het deel van buiten accepteren, en vragen welk deel het team kon beïnvloeden",
     "why": "Kwam het materiaal echt te laat, dan is het oneerlijk om dat weg te wuiven. Maar misschien had het team het eerder kunnen melden. Daarover praat je dan, want dat kunnen ze zelf anders doen. Accepteer je alles of verlaag je het doel, dan gebeurt het volgende week weer."
    },
    {
     "q": "Vorige week stonden er 40 klussen gepland en startten er 30 op de geplande dag. Van de 10 klussen die dat niet deden, werden er 4 opgehouden door het weer en 6 door ontbrekend materiaal. Welk deel van de gemiste klussen kwam door ontbrekend materiaal, in %?",
     "number": 60,
     "tolerance": 0.5,
     "unit": "%",
     "hint": "Niet elk getal uit de opgave heb je nodig. Over welke groep klussen gaat de laatste zin?",
     "why": "6 van de 10 gemiste klussen: 6 / 10 = 60%."
    },
    {
     "q": "Je bespreekt met een ploegleider waarom klussen niet op de geplande dag starten. Jij denkt aan de planning. Hij kijkt je afwachtend aan. Wat zeg je?",
     "options": [
      "“Volgens mij zit het in de planning. Herken je dat, of zie ik het verkeerd?”",
      "“Jij ziet het werk van dichtbij. Waar bleven de klussen vorige week hangen?”",
      "“Zal ik de planning deze week eens nakijken, dan hoef jij dat niet te doen?”",
      "“Het was een zware week, dat snap ik. Volgende week gaat het vast beter.”"
     ],
     "answer": "“Jij ziet het werk van dichtbij. Waar bleven de klussen vorige week hangen?”",
     "why": "Noem jij de planning, dan gaat hij op jouw idee reageren. Kijk jij het na, dan wordt het jouw probleem en denkt hij dat hij klaar is. Troost je hem, dan neemt hij aan dat er niets hoeft te gebeuren."
    },
    {
     "q": "Van de klussen startte 81% op tijd, onder het doel van 85%. Gemiddeld is het 84%, gewone weken vallen tussen ongeveer 76 en 92% en er is geen lange daling. De plantmanager wil een verklaring. Wat zeg je?",
     "options": [
      "“De teamleider zoekt uit wat er deze week anders ging dan in de andere weken.”",
      "“Laten we gewoon tot volgende week wachten, dan is het weekcijfer vast wel weer groen.”",
      "“Dit is een gewone week. Gemiddeld zitten we net onder de 85%: wie pakt dat op?”",
      "“We zetten een extra controle op de klussen, dan komt het vanzelf wel weer goed.”"
     ],
     "answer": "“Dit is een gewone week. Gemiddeld zitten we net onder de 85%: wie pakt dat op?”",
     "why": "Vraag je om uit te zoeken wat anders ging, dan gaat de teamleider iets verzinnen. Wacht je op groen, dan denkt de manager dat je het wegwuift. Een extra controle kost het team werk voor iets wat toeval is."
    }
   ],
   "practice": [
    {
     "q": "Klussen starten vaak niet op de geplande dag. Je vraagt ploegleider Mark naar de oorzaak. Hij zegt: “Geen idee, het liep gewoon niet.” Wat zeg je?",
     "options": [
      "“Dan stel ik voor dat we vanaf nu samen de planning van de ochtend nalopen.”",
      "“Geeft niet, we zien wel hoe het volgende week gaat.”",
      "“Als eigenaar van dit cijfer zou je dat toch eigenlijk moeten weten.”",
      "“Snap ik. Neem de klus die het langst bleef liggen: wat gebeurde daar?”"
     ],
     "answer": "“Snap ik. Neem de klus die het langst bleef liggen: wat gebeurde daar?”",
     "why": "Met een ochtendronde neem jij het over en wacht hij op jou. Bij “geeft niet” denkt hij dat het klaar is. Zeg je dat hij het eigenlijk moet weten, dan gaat hij zich verdedigen. Eén klus is klein genoeg om over te vertellen."
    },
    {
     "q": "Je praat met ploegleider Mark over één klus die te laat begon. Hij zegt: “Die aan de Dorpsstraat? Daar stonden we zonder kabel.” Wat zeg je nu?",
     "options": [
      "“Waar had die kabel vandaan moeten komen, en wanneer wist je dat hij er niet was?”",
      "“Dus het is de fout van het magazijn. Ik bel ze vanmiddag nog wel even.”",
      "“Oké, duidelijk. Dan weten we genoeg over die klus en kunnen we door naar de volgende.”",
      "“Had je die kabel de dag ervoor niet even kunnen controleren met het magazijn?”"
     ],
     "answer": "“Waar had die kabel vandaan moeten komen, en wanneer wist je dat hij er niet was?”",
     "why": "Geef je het magazijn de schuld en bel je zelf, dan doet Mark niets meer. Stop je nu, dan komt de kabel volgende week weer niet. Vraag je of hij dat niet had kunnen controleren, dan gaat hij zich verweren in plaats van vertellen."
    },
    {
     "q": "Een teamleider zegt: “Ik sta deze week op rood, onder het doel. Moet ik nu uitleggen wat er mis was?” In de grafiek valt het cijfer binnen de grenzen van gewone schommeling. Wat zeg je?",
     "options": [
      "“Nee, dit past bij wat jullie normaal halen. We zoeken geen oorzaak voor deze week.”",
      "“Ja, noem kort wat er deze week speelde, dan staat het in ieder geval bij het cijfer genoteerd.”",
      "“Nee, een rood vakje zegt niets, dus die kleur kunnen we net zo goed van het bord halen.”",
      "“Maak er maar een actie van, dan zien ze dat je ermee bezig bent.”"
     ],
     "answer": "“Nee, dit past bij wat jullie normaal halen. We zoeken geen oorzaak voor deze week.”",
     "why": "Vraag je toch een oorzaak, dan leert hij die te verzinnen. Haal je rood van het bord, dan denkt hij dat het doel er niet meer toe doet. Een actie voor de show kost tijd en leert hem dat toneel loont."
    },
    {
     "q": "Je bespreekt met een team een cijfer in een grafiek. Koppel wat je ziet aan wat je doet.",
     "kind": "match",
     "pairs": [
      [
       "Geen echte verandering, en het cijfer ligt meestal hoog genoeg",
       "Zeg dat het een gewone week is en stop"
      ],
      [
       "Geen echte verandering, maar het cijfer ligt meestal te laag",
       "Spreek af wie het als verbetering oppakt"
      ],
      [
       "Te weinig weken voor een grafiek met grenzen",
       "Zeg dat het nog te vroeg is, en spreek af wie de grafiek maakt"
      ],
      [
       "Eén veiligheidsincident",
       "Bespreek het, ook al is het maar één keer"
      ]
     ],
     "why": "Rood vraagt altijd een actie of een korte notitie. Welke, hangt af van wat de grafiek zegt en hoe ernstig het geval is."
    },
    {
     "q": "Welke afspraken kun je volgende week nakijken? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "“We gaan de afspraken beter bewaken”",
      "“Mark belt dinsdag het magazijn over de kabels”",
      "“Mark gaat er binnenkort achteraan”",
      "“Sara zet vrijdag het ontbrekende materiaal op het bord”",
      "“Het materiaal krijgt wat meer aandacht”"
     ],
     "answers": [
      "“Mark belt dinsdag het magazijn over de kabels”",
      "“Sara zet vrijdag het ontbrekende materiaal op het bord”"
     ],
     "why": "Een nakijkbare afspraak heeft een naam, een dag en iets wat je kunt zien. “Binnenkort” en “wat meer aandacht” kun je niet controleren, dus daar komt niemand op terug."
    }
   ],
   "situation": {
    "scene": "Je bent junior Lean-consultant en begeleidt het maandgesprek bij een onderdelenfabrikant. De leverbetrouwbaarheid van één waardestroom (value stream: alle stappen die één productfamilie doorloopt, van order tot verzending) is gezakt van 92% naar 81%. De plantmanager draait zich waar iedereen bij is naar de teamleider: “Dit is onacceptabel. Wat ga je eraan doen?” De teamleider valt stil.",
    "ask": "Wat zeg je als begeleider?",
    "model": "Ik zou rustig ingrijpen: “Zullen we eerst kijken wat de data laat zien? Dan komen we daarna bij de acties.” Ik pak de grafiek met grenzen erbij om te zien of dit een echte verandering is. Is het een signaal, dan stel ik de teamleider open vragen over waar orders bleven hangen. Zo niet, dan vraag ik wie het niveau als verbetering oppakt. En ik sluit af met een of twee acties, elk met een naam en een dag, die we volgende maand als eerste bespreken.",
    "rubric": [
     "Brengt het overleg terug naar de feiten zonder de plantmanager aan te vallen",
     "Stelt open vragen over de oorzaak voordat het over acties gaat",
     "Sluit af met concrete acties met eigenaar en datum"
    ],
    "pushback": {
     "lines": [
      "Ik heb geen proceslesje nodig. Ik wil weten wie dit gaat oplossen.",
      "We kijken al maanden naar data. Het wordt tijd voor consequenties."
     ],
     "model": "Helder, je wilt een eigenaar, en die heb je voordat we deze kamer uitgaan. Geef ons tien minuten om te vinden waar de orders bleven hangen, zodat die eigenaar het goede oplost. Slaan we dat over, dan zitten we hier volgende maand met hetzelfde cijfer. Ik schrijf de actie, de eigenaar en de datum op, en daar openen we het volgende overleg mee.",
     "rubric": [
      "Erkent zijn behoefte aan een eigenaar en aan snelheid",
      "Herhaalt waarom tien minuten voor de oorzaak ertoe doen",
      "Zegt toe dat er in dit overleg een actie met eigenaar en datum komt"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je een goed prestatiegesprek voert als een cijfer rood is geworden.",
   "terms": [
    {
     "term": "Prestatiegesprek",
     "def": "Een kort, vast gesprek over de cijfers: feiten, oorzaak, afspraak."
    },
    {
     "term": "Open vraag",
     "def": "Een vraag waar je geen ja of nee op kunt zeggen, zoals “Waar bleven de klussen hangen?”"
    },
    {
     "term": "Eenmalige oorzaak",
     "def": "Een oorzaak die niet terugkomt, zoals een storm, in tegenstelling tot een patroon."
    },
    {
     "term": "Patroon",
     "def": "Iets wat keer op keer terugkomt, zoals materiaal dat elke maandag te laat is."
    },
    {
     "term": "Afspraak",
     "def": "Een actie met een eigenaar, een datum en een manier om te checken of het gewerkt heeft."
    },
    {
     "term": "Signaal",
     "def": "Een teken dat er iets veranderd is, zoals een punt buiten de grenzen van de grafiek."
    }
   ]
  },
  {
   "id": "perf.conversation.stuck",
   "gist": "Loopt het gesprek vast, kies dan hardop: doorgaan, samen gaan kijken, stoppen met een tijd, of verder met z’n tweeën.",
   "title": "Als het gesprek vastloopt",
   "pre": [
    {
     "q": "Je bespreekt met een teamleider waarom zijn weekcijfer daalde. Voor de derde keer zegt hij: “Ik weet het echt niet.” Wat is nu verstandig?",
     "options": [
      "Doorvragen tot hij een oorzaak noemt, anders heeft het gesprek niets opgeleverd",
      "Zelf de waarschijnlijkste oorzaak noemen en hem vragen daar een actie op te zetten",
      "Voorstellen om samen op de werkplek te gaan kijken waar het werk blijft liggen",
      "Het gesprek afsluiten en het cijfer volgende week opnieuw agenderen"
     ],
     "answer": "Voorstellen om samen op de werkplek te gaan kijken waar het werk blijft liggen",
     "why": "Wie het niet weet, kan aan tafel alleen raden. Doorvragen of zelf invullen levert een gok op, en afsluiten zonder afspraak verandert niets."
    }
   ],
   "parts": [
    {
     "id": "ways",
     "title": "Vier manieren om vast te lopen",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. Het gesprek is van een teamleider; jij helpt hem erdoorheen.\n\nBij een vastgelopen gesprek speelt vaak een van vier dingen: niemand weet de oorzaak, het ligt aan een andere afdeling, hij verdedigt elk punt, of zijn baas valt aan.",
      "Je hebt dan vier keuzes: doorgaan, samen gaan kijken, stoppen en een tijd prikken, of verder met z’n tweeën. Zeg hardop wat je kiest en waarom: “We komen er zo niet uit. Ik stel voor dat we samen gaan kijken.”\n\nDit is vakmanschap, geen bewezen methode."
     ],
     "why": [
      "Wie niet merkt dat het vastzit, blijft dezelfde vraag stellen. De ander raakt dan moe of boos en geeft steeds minder.",
      "Een keuze die je uitspreekt, voelt als samen werken. Verander je stilletjes van aanpak, dan denkt hij dat hij iets fout deed."
     ],
     "simpler": [
      "Denk aan een auto in de modder. Harder gas geven graaft je dieper in. Je stopt, stapt uit en kiest iets anders: duwen, een plank eronder of hulp halen.",
      "Denk aan een wandeling met een vriend als je verdwaald bent. Zeg je “ik denk dat we terug moeten, want dit pad loopt dood”, dan loopt hij mee. Draai je zomaar om, dan snapt hij niet waarom."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "unknown",
     "title": "Niemand weet het: ga kijken",
     "teach": [
      "“Ik weet het niet” is vaak gewoon waar. Kijk eerst of er wel een signaal was: zo niet, dan is er misschien geen aparte oorzaak. Is dat er wel, stop dan met vragen aan tafel en ga samen kijken, op de plek waar het werk gebeurt. Spreek af wat je wilt zien: “Laten we een order volgen van aanvraag tot verzending.”",
      "Kan dat nu niet, stop dan en prik een moment: “Woensdag om negen uur bij de inpaktafel.” Zo blijft het onderwerp open zonder dat iemand een oorzaak verzint."
     ],
     "why": [
      "Aan tafel kan iemand alleen raden naar wat hij niet gezien heeft. Bij het werk zie je waar iets blijft liggen.",
      "Dwing je toch een antwoord af, dan krijg je een gok die klinkt als een feit. Op die gok bouwt iemand daarna een actie."
     ],
     "simpler": [
      "Denk aan een lekkage thuis. Aan de keukentafel kun je lang raden waar het water vandaan komt. Onder de gootsteen kijken duurt een minuut en dan weet je het.",
      "Denk aan een zoekgeraakte sleutel. Als niemand weet waar hij ligt, helpt aandringen niet. Je spreekt af wanneer je samen de auto en de jassen nakijkt."
     ],
     "ask": [
      "r1"
     ]
    },
    {
     "id": "other",
     "title": "“Dat ligt aan inkoop”",
     "teach": [
      "Zegt hij “Dat ligt aan inkoop”, dan kan dat kloppen. Neem het niet zomaar aan en wijs het niet af: vraag om een voorbeeld. “Welke order, welk onderdeel, wanneer wist je het?”",
      "Dan kies je. Kun je met dat voorbeeld verder, praat dan door over zijn eigen deel. Moet inkoop iets veranderen, praat dan niet over hen zonder hen: stop hier en plan een gesprek met inkoop erbij. Spreek af wie dat regelt."
     ],
     "why": [
      "Met een voorbeeld praat je over iets wat je kunt nakijken. Een hele afdeling kun je niet aanspreken en niet helpen.",
      "Wie er niet bij is, kan niets uitleggen. Besluit je toch over hen, dan horen ze het later en verdedigen ze zich."
     ],
     "simpler": [
      "Denk aan ruzie over de afwas. “Jij doet ook nooit iets” leidt nergens toe. “Dinsdag stond de pan er nog” kun je nakijken, en dan weet je wat er moet veranderen.",
      "Denk aan een klacht over de buren. Je kunt lang over hen praten aan je eigen tafel, maar de heg wordt pas korter als zij erbij zitten."
     ],
     "ask": [
      "r2",
      "c1"
     ]
    },
    {
     "id": "defend",
     "title": "Hij verdedigt alles",
     "teach": [
      "Verdedigt hij elk punt, dan gaat het gesprek over gelijk krijgen. Stop met argumenten en haal de schuld van tafel: “Volgens mij klinkt het alsof ik jou de schuld geef. Dat bedoel ik niet.”",
      "Zeg wat je wel wilt: “Ik wil weten hoe we volgende week minder orders missen.” Helpt dat niet, stop dan en prik een tijd.\n\nWat er onder zo’n gesprek speelt, staat in de les “Moeilijke gesprekken” van Mensen leiden."
     ],
     "why": [
      "Elk tegenargument van jou vraagt een nieuwe verdediging. Zo graaft iemand zich dieper in, ook als hij het diep vanbinnen met je eens is.",
      "Een doel dat jullie delen, geeft hem een uitweg zonder gezichtsverlies. Hij hoeft niet toe te geven om mee te doen."
     ],
     "simpler": [
      "Denk aan touwtrekken. Hoe harder jij trekt, hoe harder de ander terugtrekt. Laat je het touw los en zeg je dat je eigenlijk samen iets wilde tillen, dan is er niets meer om tegen te trekken.",
      "Denk aan twee mensen die ruzie maken over de route. Zeggen ze weer waar ze heen willen, dan hoeft niemand zijn oude gelijk te halen en kunnen ze gewoon verder rijden."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "boss",
     "title": "Als de baas aanvalt",
     "teach": [
      "Valt zijn baas aan, bijvoorbeeld met “Dit kan echt niet, wat ga je doen?”, dan klapt de teamleider dicht. Bescherm het gesprek: “Mogen we eerst kijken wat er gebeurde?” Blijft de baas aanvallen, stel dan voor te stoppen en een tijd te prikken, of later met z’n tweeën verder te gaan.",
      "Jij bent er niet om de baas in het bijzijn van het team te corrigeren. Wil je iets zeggen over zijn reactie, doe dat later onder vier ogen. Hoe, leer je in de les “De leidinggevende coachen in het overleg”."
     ],
     "why": [
      "Zolang zijn baas aanvalt, zoekt de teamleider vooral dekking. Dan komt er geen informatie meer over het werk.",
      "Wie voor zijn mensen terechtgewezen wordt, zet zich schrap. Onder vier ogen kan hij luisteren zonder zich te hoeven verweren."
     ],
     "simpler": [
      "Denk aan een ouder die langs de lijn tegen een speler schreeuwt. De speler kijkt naar zijn voeten en hoort niets meer. Eerst moet het rustig worden, anders leert niemand iets.",
      "Denk aan een vriend die te hard is voor zijn hond waar anderen bij zijn. Roep je dat in de groep, dan gaat hij terugbijten. Zeg je het op de terugweg, dan luistert hij."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Een pompenfabriek. Teamleider Kees en jij praten over de levertijd. Eerst zegt Kees “Dat ligt aan inkoop”, en je vraagt om een voorbeeld. Dan komt plantmanager Ingrid binnen: “Alweer te laat? Kees, dit is de zoveelste keer.” Kees zegt niets meer.",
      "ask": "Wat kies je: doorgaan, samen gaan kijken, stoppen met een tijd, of verder met z’n tweeën? En wat zeg je tegen Ingrid en Kees?",
      "reveal": "Eerst een korte poging: “Ingrid, we zaten net bij een voorbeeld. Geef ons tien minuten, dan weten we meer.” Laat ze dat niet toe, dan stop je: “Dan stoppen we hier. Kees, morgen om half negen verder met z’n tweeën?” Je zegt waarom: zo komen we weer bij het werk. Over Ingrids reactie praat je later met haar, niet nu."
     },
     "ask": [
      "r4",
      "c3"
     ],
     "model": {
      "id": "perf.conversation.stuck.boss",
      "after": "example"
     }
    }
   ],
   "said": "Wat je hoort in projecten: “We draaien rondjes. Gaan we kijken, of stoppen we en prikken we een tijd?”",
   "recall": [
    {
     "q": "Je merkt dat het gesprek rondjes draait en besluit te stoppen. Wat hoort daarbij?",
     "options": [
      "Zeggen waarom je stopt en een moment afspreken waarop je verdergaat",
      "Snel naar het volgende cijfer gaan, zodat niemand zich ongemakkelijk voelt",
      "De teamleider vragen om er zelf nog eens over na te denken en het te mailen",
      "Zelf een actie opschrijven, zodat het gesprek toch iets oplevert"
     ],
     "answer": "Zeggen waarom je stopt en een moment afspreken waarop je verdergaat",
     "why": "Ga je zomaar door, dan denkt hij dat het onderwerp weg is. Een mail na laten sturen schuift het naar hem alleen, en een eigen actie is een gok die hij niet heeft gekozen."
    },
    {
     "q": "Teamleider Kees zegt: “Echt, ik zou het niet weten. Het is gewoon een rotmaand geweest.” Wat zeg je?",
     "options": [
      "“Denk nog eens goed na, er moet toch wel iets anders zijn gegaan dan anders.”",
      "“Dat snap ik. Zullen we het laten rusten en volgende maand verder kijken?”",
      "“Volgens mij komt het door de spoedorders. Zullen we daar een actie op zetten?”",
      "“Dan raden we niet. Loop je morgen om tien uur met mij een late order na?”"
     ],
     "answer": "“Dan raden we niet. Loop je morgen om tien uur met mij een late order na?”",
     "why": "Bij “denk nog eens” gaat hij iets verzinnen om ervan af te zijn. Bij “laten rusten” leert hij dat niets hoeft. Noem je de spoedorders, dan knikt hij en is het jouw oorzaak, niet de zijne."
    },
    {
     "q": "Kees zegt: “Inkoop bestelt gewoon te laat, keer op keer.” Wat zeg je?",
     "options": [
      "“Laat inkoop nu even zitten. Wat kun je aan jouw eigen kant voortaan beter doen?”",
      "“Noem eens de laatste keer. Welk onderdeel was het, en wanneer hoorde je dat?”",
      "“Dat hoor ik vaker. Ik mail vanmiddag het hoofd inkoop wel even over dit punt.”",
      "“Vervelend. Dan kunnen we hier weinig aan doen en gaan we gauw door.”"
     ],
     "answer": "“Noem eens de laatste keer. Welk onderdeel was het, en wanneer hoorde je dat?”",
     "why": "Wuif je inkoop weg, dan voelt hij zich niet geloofd. Mail je zelf, dan hoort inkoop het als een klacht achter hun rug. Ga je door, dan weet hij dat de klacht genoeg was."
    },
    {
     "q": "Je noemt drie late orders. Kees heeft bij elke order een reden waarom het niet aan hem lag. Wat zeg je?",
     "options": [
      "“Ik heb de orders zelf nagekeken. Die redenen houden volgens mij geen stand.”",
      "“Oké, dan laten we die orders zitten en kijken we volgende maand nog eens of het beter gaat.”",
      "“Het gaat me niet om schuld. Wat helpt om er volgende week minder te laten liggen?”",
      "“Zal ik de orders voortaan zelf nalopen, dan heb jij dit gedoe niet meer?”"
     ],
     "answer": "“Het gaat me niet om schuld. Wat helpt om er volgende week minder te laten liggen?”",
     "why": "Met een tegenbewijs gaat hij harder verdedigen. Laat je het zitten, dan weet hij dat lang genoeg tegenhouden werkt. Loop je de orders zelf na, dan hoort hij dat je hem niet vertrouwt."
    },
    {
     "q": "Ingrid is de baas van teamleider Kees. In het overleg roept ze: “Kees, dit is onacceptabel!” Kees zwijgt. Wat zeg jij eerst?",
     "options": [
      "“Ingrid, zo praat je niet tegen je mensen. Daar schiet niemand iets mee op.”",
      "“Kees, leg jij even uit wat er deze week allemaal is misgegaan?”",
      "“Hier komen we later nog wel op terug, laten we nu naar het volgende punt gaan.”",
      "“Mogen we eerst kijken wat er gebeurde? Daarna komen we bij wat we doen.”"
     ],
     "answer": "“Mogen we eerst kijken wat er gebeurde? Daarna komen we bij wat we doen.”",
     "why": "Wijs je Ingrid voor het team terecht, dan zet ze zich schrap. Vraag je Kees om uitleg, dan sta je aan haar kant. Schuif je het door zonder tijd, dan denkt Kees dat de aanval het laatste woord was."
    }
   ],
   "practice": [
    {
     "q": "Een gesprek over te late orders loopt vast. Je gaat iets anders doen en wilt hardop zeggen wat en waarom. Welke zinnen doen dat? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "“We komen aan tafel niet verder. Laten we samen gaan kijken.”",
      "“Oké, dan het volgende punt van de agenda.”",
      "“We kijken nog wel hoe de orders lopen.”",
      "“We praten nu over wie gelijk heeft. Ik stop even: morgen om tien verder.”",
      "“Hier is inkoop bij nodig, dus ik wil dit met hen erbij bespreken.”"
     ],
     "answers": [
      "“We komen aan tafel niet verder. Laten we samen gaan kijken.”",
      "“We praten nu over wie gelijk heeft. Ik stop even: morgen om tien verder.”",
      "“Hier is inkoop bij nodig, dus ik wil dit met hen erbij bespreken.”"
     ],
     "why": "De juiste zinnen noemen wat je gaat doen en waarom. “Het volgende punt” en “we kijken nog wel” zeggen niet of het onderwerp is afgevoerd, en niemand komt erop terug."
    },
    {
     "q": "Teamleider Kees en jij bespreken late onderdelen. Zijn voorbeeld: een onderdeel kwam twee weken na de afgesproken dag. Alleen de afdeling inkoop kan daar iets aan veranderen. Wat doe je?",
     "options": [
      "Nu al een actie voor inkoop op het bord zetten",
      "Doorvragen tot Kees zelf een oplossing voor de levertijd heeft bedacht",
      "Stoppen en een gesprek met inkoop erbij plannen, dat Kees regelt",
      "Het punt naar de directie sturen, die inkoop tot actie kan dwingen"
     ],
     "answer": "Stoppen en een gesprek met inkoop erbij plannen, dat Kees regelt",
     "why": "Een actie voor inkoop zonder inkoop voelt voor hen als een opdracht van buiten. Kees een levertijd laten oplossen die niet van hem is, frustreert hem. Meteen de directie inschakelen maakt van een vraag een verwijt."
    },
    {
     "q": "Kees zegt: “Ik verdedig me omdat ik hier steeds de schuld krijg.” Wat zeg je?",
     "options": [
      "“Niemand geeft jou de schuld, dat beeld je je volgens mij een beetje in.”",
      "“Dat wil ik niet. Ik zoek waar orders blijven liggen, niet wie. Welke eerst?”",
      "“Dat gevoel ken ik goed. Laten we het dan maar over iets anders hebben.”",
      "“Als je gewoon met mij meekijkt naar de cijfers van de orders, komt dat vanzelf wel goed.”"
     ],
     "answer": "“Dat wil ik niet. Ik zoek waar orders blijven liggen, niet wie. Welke eerst?”",
     "why": "Zeg je dat hij zich iets inbeeldt, dan bevestig je dat je tegenover hem staat. Van onderwerp wisselen laat zien dat het te gevaarlijk was. Zeg je dat het vanzelf goed komt, dan gaat zijn zorg niet weg."
    },
    {
     "q": "Een gesprek met een teamleider over zijn cijfer loopt vast. Koppel wat er gebeurt aan wat je dan doet.",
     "kind": "match",
     "pairs": [
      [
       "Niemand weet de oorzaak",
       "Samen op de werkplek gaan kijken"
      ],
      [
       "Alleen een andere afdeling kan het veranderen",
       "Stoppen en een moment prikken met de mensen die erover gaan"
      ],
      [
       "Hij verweert zich bij elk punt",
       "Het gezamenlijke doel hardop noemen"
      ],
      [
       "Zijn baas valt hem aan",
       "Eerst samen kijken wat er gebeurde"
      ]
     ],
     "why": "Niet weten vraagt kijken, een andere afdeling vraagt een gesprek met hen, verdedigen vraagt een gezamenlijk doel en een aanval van zijn baas vraagt eerst de feiten."
    }
   ],
   "situation": {
    "scene": "Je bent junior Lean-consultant bij een fabrikant van pompen. Je bespreekt met teamleider Kees dat orders te laat vertrekken. Kees zegt: “Dat ligt aan inkoop, en verder weet ik het ook niet.” Hij kijkt op zijn telefoon.",
    "ask": "Hoe help je het gesprek weer op gang?",
    "model": "Ik zou zeggen: “Dat kan aan inkoop liggen. Noem eens de laatste order waar je op wachtte: welk onderdeel, en wanneer wist je het?” Komt er niets, dan kies ik hardop: “Aan tafel komen we er niet uit. Loop je morgen om tien uur met mij een late order na?” Moet inkoop iets veranderen, dan plannen we een gesprek met hen erbij.",
    "rubric": [
     "Neemt de klacht over inkoop serieus en vraagt om een voorbeeld",
     "Kiest hardop een volgende stap en zegt waarom",
     "Praat niet over inkoop zonder hen"
    ],
    "pushback": {
     "lines": [
      "Ik heb hier al drie keer over gepraat. Het verandert toch niks.",
      "Ga jij maar met inkoop praten, jij bent de consultant."
     ],
     "model": "Drie keer praten zonder verandering, dan snap ik dat je er klaar mee bent. Ik ga niet zonder jou over inkoop praten. Vraag jij ze voor een halfuur, dan zit ik erbij. Neem een late order mee als voorbeeld. Lukt donderdag om tien uur?",
     "rubric": [
      "Erkent zijn vermoeidheid zonder mee te klagen",
      "Neemt het probleem niet van hem over",
      "Stelt een concreet moment voor met een voorbeeld"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit welke vier keuzes je hebt als een gesprek vastloopt, en hoe je er een kiest.",
   "terms": [
    {
     "term": "Vastgelopen gesprek",
     "def": "Een gesprek dat niets nieuws meer oplevert, hoe lang je ook doorgaat."
    },
    {
     "term": "Samen gaan kijken",
     "def": "Op de plek van het werk met eigen ogen zien wat er gebeurt."
    }
   ]
  },
  {
   "id": "perf.conversation.person",
   "gist": "Kijk eerst of het aan het werk ligt; wordt het een personeelszaak, draag dan over en stop.",
   "title": "Gaat dit over het werk of over de persoon?",
   "pre": [
    {
     "q": "Een manager zegt tegen je: “Het probleem is Hans.” Wat doe je als eerste?",
     "options": [
      "Nagaan of een ander in hetzelfde werk hetzelfde resultaat zou halen",
      "Met Hans gaan praten om te horen of het privé wel goed met hem gaat",
      "De cijfers van Hans een maand bijhouden, zodat de manager iets in handen heeft",
      "De manager aanraden Hans een andere taak te geven en het dan te bekijken"
     ],
     "answer": "Nagaan of een ander in hetzelfde werk hetzelfde resultaat zou halen",
     "why": "Zolang je niet weet of het aan het werk ligt, is “het probleem is Hans” een vermoeden. Naar zijn privé vragen of een dossier opbouwen hoort niet bij jouw rol."
    }
   ],
   "parts": [
    {
     "id": "work",
     "title": "Zou een ander het wél halen?",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. Plantmanager Sandra zegt: “Het probleem is Hans.” Hans werkt niet voor jou.\n\nKijk eerst naar het werk: zou een ander op die plek, op dat moment, hetzelfde resultaat hebben gehaald?",
      "Vergelijk de omstandigheden: dezelfde machine, dezelfde orders, dezelfde hulp en hetzelfde materiaal? Kijk per dienst of per soort order, niet per naam. Gaat het onder die omstandigheden bij anderen ook mis, dan ligt het waarschijnlijk aan het werk. Zeg dat tegen Sandra, met wat je gezien hebt."
     ],
     "why": [
      "Een naam is sneller gevonden dan een oorzaak in het werk. Ligt het aan het werk, dan verandert er niets als je Hans vervangt.",
      "Het cijfer van één persoon hangt sterk af van wat hij voorgeschoteld krijgt. Zonder die vergelijking kun je niet zeggen dat het door hem komt."
     ],
     "simpler": [
      "Denk aan een kok die trage borden uitgeeft. Voor je hem de schuld geeft, kijk je of zijn fornuis het doet en of hij de moeilijkste gerechten krijgt.",
      "Denk aan twee fietsers. De een rijdt tegen de wind in, de ander met de wind mee. Hun tijden zeggen niets over wie het beste fietst, tot je de wind erbij betrekt."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "questions",
     "title": "Drie vragen voor zijn manager",
     "teach": [
      "Blijft er iets over dat bij Hans lijkt te liggen, dan is dat een gesprek tussen Hans en zijn leidinggevende. Geef haar drie vragen om Hans zelf te stellen: Weet je hoe het moet? Heb je wat je nodig hebt? Wat zit er in de weg?",
      "Beantwoord die vragen niet voor Hans, ook niet als Sandra aandringt. Jij weet niet wat hij zou zeggen. Hoe je iemand met vragen verder helpt, staat in Mensen leiden (Coachen met Toyota Kata)."
     ],
     "why": [
      "Een oordeel over iemand zonder zijn kant is een gok. Die drie vragen gaan over dingen waar een manager iets aan kan doen: uitleg, middelen en hindernissen.",
      "Antwoord je voor hem, dan komt jouw vermoeden in zijn dossier terecht. Sandra hoort dan niet wat Hans weet en jij niet."
     ],
     "simpler": [
      "Denk aan een kind dat een slecht cijfer haalt. Voor je “lui” zegt, vraag je: snap je de stof, heb je het boek, wat zit je dwars? De antwoorden geef je niet zelf.",
      "Denk aan een vriend die vraagt wat jouw zus van een cadeau vindt. Je kunt gokken, maar beter vraagt hij het haar. Jouw gok gaat anders een eigen leven leiden."
     ],
     "ask": [
      "r1",
      "c0",
      "c1"
     ]
    },
    {
     "id": "role",
     "title": "Waar jouw rol ophoudt",
     "teach": [
      "Jouw rol is het werk en de cijfers. Je houdt geen dossier over Hans bij en je zegt niet wie er weg moet. Blijft Sandra aandringen, bel dan je eigen projectleider voordat je iets opschrijft. Vraagt een klant wie van zijn mensen weg kan, dan is dat een apart dilemma (de les “Ethische dilemma’s midden in een opdracht”).",
      "Cijfers per persoon raken aan privacy en soms aan de ondernemingsraad. Vraag vooraf bij de klant wie dat regelt, meestal HR. Meer staat in de les “Meten aan het werk van mensen”."
     ],
     "why": [
      "Een consultant die notities over een medewerker bewaart, wordt deel van een personeelszaak. Dan praten mensen niet meer vrij met je over het werk.",
      "Voor gegevens over personen gelden wettelijke regels, ook voor jou. Je hoeft ze niet uit je hoofd te kennen, wel te weten wie je vraagt voordat je begint."
     ],
     "simpler": [
      "Denk aan een loodgieter die bij je thuis een lek zoekt. Hij houdt niet bij wie van het gezin te lang doucht. Doet hij dat wel, dan laat je hem de volgende keer niet meer binnen.",
      "Denk aan een sleutel van het clubhuis. Je mag niet zomaar iedereen binnenlaten; de beheerder weet de regels. Jij hoeft alleen te weten wie de beheerder is."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "health",
     "title": "Ziekte: nooit vragen, niet opschrijven",
     "teach": [
      "Vraag nooit naar iemands gezondheid. “Hoe gaat het?” mag natuurlijk. Wat iemand heeft, vraag je niet, ook niet als je denkt dat het helpt. Vertelt Hans er zelf over, luister dan. Schrijf het niet op en geef het niet door.",
      "Moet zijn leidinggevende het weten, dan vertelt hij het zelf. Voor hulp kan hij naar de bedrijfsarts.\n\nGevaar gaat voor. Wordt iemand onwel, roep dan de bhv’er. Zit iemand duizelig op de heftruck, laat hem stoppen en haal de leidinggevende op de vloer. Zeg dat het nu niet veilig is, niet wat hij heeft. Alleen hulpverleners vertel je meer.\n\nBij pesten of intimidatie wijs je op de vertrouwenspersoon, of HR als die er niet is. Bij twijfel vraag je je projectleider, zonder naam. Dit is geen juridisch advies."
     ],
     "why": [
      "Gezondheid is van hemzelf. In Nederland mag ook zijn werkgever bij een ziekmelding niet vragen wat hij heeft, en jij staat nog verder van hem af.",
      "Wat je doorvertelt, kun je niet terughalen. En wie merkt dat zijn verhaal verder gaat, vertelt de volgende keer niets meer."
     ],
     "simpler": [
      "Denk aan een buurman die zegt dat hij bij de dokter was. Je knikt en leeft mee, maar je vraagt niet naar de uitslag en je vertelt het niet aan de straat.",
      "Denk aan een brief die niet aan jou gericht is. Je maakt hem niet open en je leest hem niet voor. Wil de eigenaar dat anderen het weten, dan vertelt hij het zelf."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "handover",
     "title": "Netjes overdragen",
     "teach": [
      "Wordt het een personeelszaak, draag dan over aan zijn leidinggevende of HR. Een tabel die je voor het proces maakte, stuur je niet zomaar mee: vraag HR eerst of dat mag. Zeg wat jouw gegevens laten zien en wat niet: “In deze zes weken haalde de nachtdienst minder stuks. Waarom, zie ik er niet aan.”",
      "Bij het overdragen zeg je ook dat jij niet verder gaat: “Vanaf hier is het voor jou en HR. Ik werk door aan het proces.” Zodra het om iemands baan kan gaan, gelden er regels. Die kent HR. Dit is geen juridisch advies."
     ],
     "why": [
      "Cijfers die zonder uitleg verder gaan, worden snel als bewijs gebruikt. Zeg je erbij wat ze niet tonen, dan is dat lastiger.",
      "Een half overgedragen zaak blijft aan jou hangen. Met een duidelijke stap weet iedereen wie er nu over gaat en wie niet."
     ],
     "simpler": [
      "Denk aan een foto die je doorstuurt. Zonder bijschrift maakt iedereen er zijn eigen verhaal van. Schrijf je erbij wat er niet op te zien is, dan kan dat minder snel.",
      "Denk aan een EHBO’er die iemand overdraagt aan de ambulance. Hij zegt wat hij zag, niet wat hij vermoedt, en doet daarna een stap terug."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Sandra stuurt je een tabel: Hans haalde in de nachtdienst zes weken lang minder stuks dan zijn collega overdag. Jij ziet dat de nachtdienst vaker de kleine series krijgt. Sandra schrijft: “Zet even op papier dat het aan Hans ligt, dan kan HR verder.”",
      "ask": "Wat antwoord je, en wat lever je wel?",
      "reveal": "Je schrijft dat niet op. Je antwoordt: “Deze tabel vergelijkt niet hetzelfde werk, want ’s nachts zijn de series kleiner. Ik kan er niet uit opmaken dat het aan Hans ligt.” Je biedt een vergelijking per soort serie aan, over de diensten, niet over Hans. Gaat het om Hans zelf, dan is het voor haar en HR, met de drie vragen voor haar gesprek met hem."
     },
     "ask": [
      "r4",
      "c3"
     ],
     "model": {
      "id": "perf.conversation.person.handover",
      "after": 1
     }
    }
   ],
   "said": "Wat je hoort in projecten: “Voor we zeggen dat het aan hem ligt: zou een ander het onder dezelfde omstandigheden wel halen?”",
   "recall": [
    {
     "q": "Hans haalt in de nachtdienst minder stuks dan zijn collega overdag. Wat wil je weten voor je dat aan Hans toeschrijft?",
     "options": [
      "Hoe lang Hans al in dienst is en of hij eerder zulke cijfers haalde",
      "Wat Sandra de laatste weken aan zijn houding opviel",
      "Of nacht en dag met dezelfde orders, machine en hulp werken",
      "Of de collega van overdag bereid is Hans een tijdje te begeleiden"
     ],
     "answer": "Of nacht en dag met dezelfde orders, machine en hulp werken",
     "why": "Zolang de omstandigheden verschillen, vergelijk je het werk en niet de man. Zijn dienstjaren, zijn houding of een begeleider zeggen daar niets over en zetten hem alvast als probleem neer."
    },
    {
     "q": "Monteur Hans haalt minder stuks dan zijn collega. Zijn leidinggevende Sandra gaat met hem praten. Welke vragen kan ze stellen zonder het antwoord of een oordeel al in te vullen? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "“Zal ik je een training aan de machine geven, zodat het sneller gaat?”",
      "“Weet je hoe deze stap moet?”",
      "“Komt het door je tempo dat de kleine series blijven liggen?”",
      "“Wat heb je nodig om het te halen?”",
      "“Wat zit er in de weg bij deze order?”"
     ],
     "answers": [
      "“Weet je hoe deze stap moet?”",
      "“Wat heb je nodig om het te halen?”",
      "“Wat zit er in de weg bij deze order?”"
     ],
     "why": "De open vragen laten Hans vertellen. Met de training is al besloten dat hij het niet kan, en bij “je tempo” hoort hij een oordeel. Dan zegt hij ja om ervan af te zijn, of hij verdedigt zich."
    },
    {
     "q": "Jij werkt als consultant aan het onderhoud. Sandra, leidinggevende van monteur Hans, vraagt: “Houd jij deze maand bij wanneer Hans te laat begint?” Wat is het beste antwoord?",
     "kind": "best",
     "options": [
      "“Goed, ik bewaar zijn cijfers in mijn eigen notities en deel ze niet.”",
      "“Ik kan het voor het hele team meten, dan valt het een stuk minder op.”",
      "“Dat houd ik niet bij. Maak je je zorgen, dan hoort dat bij jou en HR.”",
      "“Prima, dan heb je straks harde cijfers over Hans voor jullie gesprek.”"
     ],
     "answer": "“Dat houd ik niet bij. Maak je je zorgen, dan hoort dat bij jou en HR.”",
     "close": "“Ik kan het voor het hele team meten, dan valt het een stuk minder op.”",
     "why": "Eigen notities zijn ook een dossier. Het hele team meten om Hans te volgen is meten met een verborgen doel: als het uitkomt, vertrouwt niemand je meer. Harde cijfers leveren maakt jou deel van de zaak."
    },
    {
     "q": "Jij doet als consultant onderzoek naar de nachtdienst van monteur Hans. Sandra is zijn leidinggevende. Bij de koffie zegt Hans: “Eerlijk gezegd gaat het niet zo goed. Ik loop in het ziekenhuis.” Wat zeg je?",
     "options": [
      "“Wat vervelend voor je. Wat zeggen de artsen ervan, en mag je dan eigenlijk wel werken?”",
      "“Dat is niet niks. Ik schrijf het niet op, en of Sandra het hoort, bepaal jij.”",
      "“Wat naar. Ik zeg het even tegen Sandra, dan kan ze rekening met je houden.”",
      "“Daar ga ik niet over. Zullen we het weer over de nachtdienst hebben?”"
     ],
     "answer": "“Dat is niet niks. Ik schrijf het niet op, en of Sandra het hoort, bepaal jij.”",
     "why": "Vraag je naar de artsen, dan moet hij over zijn ziekte praten terwijl hij dat misschien niet wil. Geef je het door, dan vertelt hij je nooit meer iets. Kap je het af, dan voelt hij zich weggezet op een moment dat hij iets deelde."
    },
    {
     "q": "Jouw tabel laat zien hoeveel stuks de dagdienst en de nachtdienst van monteur Hans maken. HR vindt het goed dat de tabel wordt meegestuurd. Welke zin zet je erbij?",
     "options": [
      "“De cijfers laten zien dat Hans duidelijk achterblijft bij zijn collega.”",
      "“’s Nachts zijn er meer storingen, dus aan Hans kan het niet liggen.”",
      "“De nachtdienst haalde minder stuks, maar de tabel zegt niet waardoor dat komt.”",
      "“Hans doet in de nachtdienst zijn best, dat wil ik er als consultant wel bij zeggen.”"
     ],
     "answer": "“De nachtdienst haalde minder stuks, maar de tabel zegt niet waardoor dat komt.”",
     "why": "Schrijf je dat Hans achterblijft, dan leest HR jouw mening als bewijs. “Meer storingen” is een verklaring die niet in de tabel staat, dus HR trekt een conclusie die niemand heeft nagekeken. Voor hem instaan is ook een oordeel, en dat kun je niet hard maken."
    }
   ],
   "practice": [
    {
     "q": "Monteur Hans haalt minder stuks dan zijn collega. Zijn leidinggevende Sandra vraagt jou: “Jij hebt hem zien werken. Weet hij eigenlijk wel hoe het moet?” Wat zeg je?",
     "options": [
      "“Vraag het hem zelf. Dan hoor je wat hij nodig heeft en wat in de weg zit.”",
      "“Volgens mij weet hij nog niet helemaal hoe het moet. Een training zou hem goed doen.”",
      "“Ik denk dat hij wel weet hoe het moet, maak je er niet druk om.”",
      "“Dat hangt ervan af. Ik houd het deze week wel even voor je bij.”"
     ],
     "answer": "“Vraag het hem zelf. Dan hoor je wat hij nodig heeft en wat in de weg zit.”",
     "why": "Na “niet helemaal” gaat Sandra een training regelen op jouw gok. Bij “maak je er niet druk om” voelt ze zich niet serieus genomen. Zeg je dat je het bijhoudt, dan wacht ze op jouw dossier."
    },
    {
     "q": "Monteur Hans haalt minder stuks. Zijn leidinggevende Sandra dringt bij jou, de consultant, aan: “Kom op, jij bent de expert. Ligt het aan hem, ja of nee?” Wat zeg je?",
     "options": [
      "“Nou, als je het zo vraagt: ik heb wel wat twijfels over zijn aanpak.”",
      "“Dat oordeel geef ik niet. Ik kan wel laten zien wat de cijfers zeggen en wat niet.”",
      "“Over hoe hij werkt wil ik me liever niet uitlaten, succes ermee.”",
      "“Laten we het meten: ik volg Hans drie dagen aan de machine en geef je dan mijn antwoord.”"
     ],
     "answer": "“Dat oordeel geef ik niet. Ik kan wel laten zien wat de cijfers zeggen en wat niet.”",
     "why": "Twijfels uitspreken geeft haar een citaat van een expert. Met “succes ermee” staat ze er alleen voor en gaat ze gokken. Hem drie dagen volgen maakt van jou de controleur, en Hans merkt dat."
    },
    {
     "q": "Monteur Hans vertelde je dat hij in het ziekenhuis loopt. Daarna zegt hij: “Zeg jij het maar tegen Sandra, mijn leidinggevende. Ik durf niet.” Wat zeg je?",
     "options": [
      "“Goed, ik vertel Sandra je verhaal vanmiddag wel, dan hoef jij het niet te doen.”",
      "“Dan laten we het zo, je hoeft er met niemand over te praten.”",
      "“Oké, ik zeg dat je het zwaar hebt, zonder verder de details.”",
      "“Dat vertel je beter zelf. Zal ik vragen of ze vandaag tijd voor je heeft?”"
     ],
     "answer": "“Dat vertel je beter zelf. Zal ik vragen of ze vandaag tijd voor je heeft?”",
     "why": "Vertel jij het, dan bepaalt hij niet meer wat ze hoort. Zeg je dat hij met niemand hoeft te praten, dan blijft hij ermee zitten. Ook alleen zeggen dat hij het zwaar heeft, is doorgeven, en Sandra gaat dan raden."
    },
    {
     "q": "Een manager zegt tegen jou als consultant: “Het probleem is monteur Hans.” Zet wat je doet in de goede volgorde.",
     "kind": "order",
     "items": [
      "Kijk of anderen in hetzelfde werk het wel halen",
      "Halen zij het wel, geef de manager dan vragen voor Hans, zoals: wat zit er in de weg?",
      "Zeg erbij wat jouw cijfers over die vragen wel en niet laten zien",
      "Laat het gesprek met Hans aan de manager en werk verder aan het proces"
     ],
     "why": "Eerst het werk, dan zijn kant, dan de grens van je gegevens, en daarna stap je terug. Begin je bij de overdracht, dan is het al een personeelszaak voor iemand naar het werk heeft gekeken."
    }
   ],
   "situation": {
    "scene": "Je bent junior Lean-consultant bij een metaalbedrijf. Na het overleg houdt plantmanager Sandra je aan: “Jij ziet het toch ook? Het probleem is Hans. Zet dat even in je verslag.”",
    "ask": "Wat zeg je tegen haar?",
    "model": "Ik zou zeggen: “Dat zet ik er niet in. Ik kan wel zeggen wat ik zie in het werk, en wat ik niet weet. Hebben de anderen dezelfde orders en machine? Dat zoek ik uit. En blijft er iets bij Hans liggen, vraag hem dan zelf: weet je hoe het moet, heb je wat je nodig hebt, wat zit er in de weg?”",
    "rubric": [
     "Weigert Hans als probleem op te schrijven en zegt wat hij wel kan leveren",
     "Stelt de vergelijking van het werk voor",
     "Legt het gesprek met Hans bij zijn leidinggevende, met open vragen"
    ],
    "pushback": {
     "lines": [
      "Ik betaal je om problemen te benoemen, niet om eromheen te draaien.",
      "Volgens mij is hij niet gezond. Kun jij dat niet eens voorzichtig uitvragen?"
     ],
     "model": "Ik benoem wat het werk laat zien en wat niet. Over zijn gezondheid vraag ik niets, ook niet voorzichtig. Maak je je zorgen, vraag dan HR hoe je dat goed aanpakt, eventueel met de bedrijfsarts. Donderdag kan ik het werk van dag en nacht eerlijk naast elkaar leggen.",
     "rubric": [
      "Blijft bij wat het werk laat zien zonder boos te worden",
      "Vraagt niets over zijn gezondheid",
      "Verwijst voor de zorgen naar HR en biedt wel iets concreets"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waar jouw rol ophoudt als een gesprek over cijfers over een persoon gaat.",
   "terms": [
    {
     "term": "Personeelszaak",
     "def": "Een kwestie over iemands functioneren of baan; die is van zijn leidinggevende en HR."
    },
    {
     "term": "Overdragen",
     "def": "Zeggen wat je weet en niet weet, aan wie het verder gaat, en zelf stoppen."
    }
   ]
  },
  {
   "id": "perf.conversation.task",
   "gist": "Feedback kan helpen en kan schaden: praat over het werk en wat je zag, ook bij goed nieuws.",
   "title": "Over het werk, niet over de persoon",
   "pre": [
    {
     "q": "Onderzoekers legden veel metingen bij elkaar: wat doet feedback met hoe goed mensen presteren?",
     "options": [
      "Gemiddeld helpt het, maar vaak gaan mensen er juist slechter van presteren",
      "Het helpt vrijwel zonder uitzondering, zolang het eerlijk en rustig bedoeld is",
      "Het doet gemiddeld niets, want mensen vergeten het binnen een dag",
      "Het helpt bij lof, en kritiek maakt de prestaties juist slechter"
     ],
     "answer": "Gemiddeld helpt het, maar vaak gaan mensen er juist slechter van presteren",
     "why": "In een grote samenvatting van onderzoek ging de prestatie gemiddeld omhoog, maar in meer dan een derde van de metingen omlaag. Of het lof of kritiek was, verklaarde dat niet."
    }
   ],
   "parts": [
    {
     "id": "harm",
     "title": "Feedback kan ook schaden",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. Je ziet werk en cijfers; de mensen werken niet voor jou.\n\nFeedback is zeggen wat je van iemands werk of resultaat ziet. Kluger en DeNisi (1996) legden veel onderzoek bij elkaar: gemiddeld werd de prestatie beter.",
      "Maar in meer dan een derde van de metingen werd ze slechter. Dat lag niet aan lof of kritiek. Volgens de onderzoekers helpt feedback minder naarmate de aandacht van de taak naar de persoon zelf gaat."
     ],
     "why": [
      "Veel mensen denken dat feedback vanzelf helpt. Weet je dat het ook verkeerd kan uitpakken, dan kies je je woorden en let je op wat er daarna gebeurt.",
      "Een mens heeft maar zoveel aandacht. Gaat die naar de vraag wat jij van hem denkt, dan blijft er minder over voor het werk zelf."
     ],
     "simpler": [
      "Denk aan koken voor vrienden. Zegt iemand dat de soep te zout is, dan pas je het recept aan. Zegt hij dat je niet kunt koken, dan denk je aan jezelf en vergeet je het zout.",
      "Denk aan rijles. Een aanwijzing over de koppeling helpt. Een zucht over jouw rijden maakt dat je op de instructeur gaat letten en de weg vergeet."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "work",
     "title": "Het werk of de persoon",
     "teach": [
      "“Je bent slordig” gaat over de persoon. “Van de tien labels ontbraken er drie” gaat over het werk. Het tweede kun je samen nakijken, en de ander ziet waar hij kan beginnen.",
      "Een bruikbare zin noemt wat je zag, waar en wanneer, en eindigt met een vraag. Een vaste opbouw daarvoor, met situatie, gedrag en effect, staat in Mensen leiden (Feedback die aankomt). Die leer je hier niet opnieuw."
     ],
     "why": [
      "Een woord als slordig zegt niet wat er anders moet. De ander kan er alleen tegenin gaan of het slikken, en de labels blijven ontbreken.",
      "Met een vraag erachter hoeft hij zich niet te verdedigen. Hij weet ook meer van het werk dan jij, dus zijn antwoord levert iets op."
     ],
     "simpler": [
      "Denk aan een fiets bij de reparateur. “Je gaat slecht met je spullen om” helpt niet. “Je ketting is droog en roestig” wel, want dan pak je de olie.",
      "Denk aan een thuisgekookte maaltijd. Over de maaltijd kun je praten en iets veranderen. Over hoe goed iemand als kok is, ga je vooral ruzie maken."
     ],
     "ask": [
      "r1"
     ],
     "model": {
      "id": "perf.conversation.task.work",
      "after": 1
     }
    },
    {
     "id": "praise",
     "title": "Ook een compliment over het werk",
     "teach": [
      "Goed nieuws telt ook. “Goed gedaan, jullie zijn toppers” zegt niet wat ze moeten herhalen. “Deze week had elke pallet een label, ook bij de spoedorder” zegt dat wel.\n\nEen compliment dat je niet kunt nakijken, is een oordeel met een vriendelijk gezicht.",
      "Geef bij goed nieuws een concreet compliment, net zo precies als je bij slecht nieuws bent. Kijk eerst of het meer is dan toeval: één goede dag zegt weinig. Noem dan wat je zag en vraag wat ze anders deden."
     ],
     "why": [
      "Wie weet wat er goed ging, kan het nog eens doen. Bij een vaag compliment blijft hij raden, of denkt hij dat je maar wat zegt.",
      "Prijs je toeval, dan moet je volgende week uitleggen waarom het weer minder is. Dan gelooft niemand je goede nieuws meer."
     ],
     "simpler": [
      "Denk aan een tekening van een kind. “Mooi” is zo vergeten. “Wat heb je die wielen rond gemaakt” onthoudt het, en de volgende tekening heeft weer ronde wielen.",
      "Denk aan een gelukte taart. Vraag je wat er anders was, dan blijkt het de oventemperatuur. Zeg je alleen dat hij lekker is, dan is de volgende weer een gok."
     ],
     "ask": [
      "r2",
      "c2"
     ]
    },
    {
     "id": "example",
     "title": "Voorbeeld: vijf zinnen herschrijven",
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Een magazijn. Je herschrijft vijf zinnen.\n\n“Jullie zijn slordig.” wordt: “Drie van de tien labels ontbraken.”\n“Jij let ook nooit op.” wordt: “Order 12 ging met het verkeerde adres weg.”\n“Die ploeg is lui.” wordt: “Om twee uur stond de laatste kar nog vol.”\n“Super, jullie zijn de besten.” wordt: “Vandaag stond elke kar voor drie uur klaar.”\n“Dat moet echt beter.” wordt: “Van de 20 dozen waren er 4 open. Weten jullie hoe dat kwam?”\n\nIn elke nieuwe zin staat iets dat je kunt nakijken. Over de mensen zegt hij niets."
     },
     "ask": [
      "r3",
      "c0",
      "c1"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Zeg maar gewoon wat je zag, dan kan ik er iets mee.”",
   "recall": [
    {
     "q": "Een collega wil na elke dienst feedback gaan geven. Wat zeg je over wat onderzoek daarvan laat zien?",
     "options": [
      "“Doe maar, het werkt vrijwel zonder uitzondering, zolang je vriendelijk blijft.”",
      "“Laat het zitten: het schaadt vaker dan het helpt, dus het risico is te groot.”",
      "“Het helpt gemiddeld, maar het kan ook schaden. Kijk wat er daarna gebeurt.”",
      "“Geef lof en geen kritiek, dan kan het met de prestaties niet misgaan.”"
     ],
     "answer": "“Het helpt gemiddeld, maar het kan ook schaden. Kijk wat er daarna gebeurt.”",
     "why": "Wie denkt dat het vanzelf werkt, merkt niet dat mensen dichtklappen. Ook lof die over de persoon gaat, kan de aandacht van het werk halen."
    },
    {
     "q": "Een monteur liet twee van de vijf meetpunten leeg op het formulier. Welke zin past het best?",
     "options": [
      "“Je neemt het formulier de laatste tijd niet zo serieus, hè?”",
      "“Jij bent iemand die het papierwerk liever overslaat, klopt dat?”",
      "“Twee van de vijf zijn leeg gelaten. Papierwerk is niet echt jouw ding, hè?”",
      "“Twee van de vijf meetpunten zijn leeg. Wat maakte het invullen lastig?”"
     ],
     "answer": "“Twee van de vijf meetpunten zijn leeg. Wat maakte het invullen lastig?”",
     "why": "De andere zinnen gaan over wat voor iemand hij is. Dan verdedigt hij zich of haalt zijn schouders op, en het formulier blijft half leeg."
    },
    {
     "q": "De avondploeg had drie weken na elkaar minder afkeur, en dat is nagekeken. Welke zin helpt hen het meest?",
     "options": [
      "“Geweldig, zo weinig afkeur, jullie zijn gewoon de beste ploeg die hier rondloopt!”",
      "“Minder afkeur, drie weken lang. Wat doen jullie nu anders bij het instellen?”",
      "“Mooi, maar ga niet denken dat het werk nu klaar is, het kan zo omslaan.”",
      "“Goed bezig, ga vooral zo door met waar jullie nu mee bezig zijn.”"
     ],
     "answer": "“Minder afkeur, drie weken lang. Wat doen jullie nu anders bij het instellen?”",
     "why": "Lof over wie ze zijn, of “ga vooral zo door”, zegt niet wat ze moeten vasthouden. Een waarschuwing erachteraan haalt het goede nieuws weg."
    },
    {
     "q": "Welke zinnen gaan over het werk en kun je samen nakijken? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "“De wissel voor de spoedorder duurde 50 minuten.”",
      "“Jullie zijn niet zo van het opruimen.”",
      "“Bij station 4 lag het gereedschap voor de spoedorder op de vloer.”",
      "“Sara is bij een spoedorder een echte doorzetter.”",
      "“Drie pallets gingen zonder pakbon weg.”"
     ],
     "answers": [
      "“De wissel voor de spoedorder duurde 50 minuten.”",
      "“Bij station 4 lag het gereedschap voor de spoedorder op de vloer.”",
      "“Drie pallets gingen zonder pakbon weg.”"
     ],
     "why": "De andere twee zeggen wat voor mensen het zijn, en dat kun je niet nakijken. Ook “doorzetter” is een oordeel, al klinkt het aardig."
    }
   ],
   "practice": [
    {
     "q": "Je wilt iemand iets teruggeven over zijn werk, niet over wat voor mens hij is. Koppel elke zin over de persoon aan de zin over wat er gebeurde.",
     "kind": "match",
     "pairs": [
      [
       "“Je bent traag.”",
       "“De order stond twee uur langer open.”"
      ],
      [
       "“Je bent slordig.”",
       "“Bij drie dozen zat de bon er niet bij.”"
      ],
      [
       "“Jij bent een topper.”",
       "“Je belde de klant voordat hij zelf belde.”"
      ],
      [
       "“Je denkt niet vooruit.”",
       "“Om tien uur was het materiaal op.”"
      ]
     ],
     "why": "De zin over het werk noemt iets dat is gebeurd. Ook het compliment wordt zo iets dat hij kan herhalen."
    },
    {
     "q": "Ahmed laat je zijn planning zien en zegt: “En, ben ik er goed in?” Wat zeg je?",
     "options": [
      "“Ja joh, jij hebt echt gevoel voor plannen, dat zie ik meteen aan hoe je dit aanpakt.”",
      "“Nog niet helemaal, dit werk krijg je pas langzaam in de vingers.”",
      "“Je doet het in ieder geval beter dan de vorige werkvoorbereider, dat scheelt.”",
      "“Kijk even naar het werk: vier van de vijf klussen pasten. Hoe koos je die?”"
     ],
     "answer": "“Kijk even naar het werk: vier van de vijf klussen pasten. Hoe koos je die?”",
     "why": "Met een oordeel over zijn aanleg, goed of slecht, weet hij niet wat hij moet doen. Een vergelijking met zijn voorganger zegt dat ook niet."
    },
    {
     "q": "Een teamleider zegt over een collega: “Die is gewoon niet precies.” Hij vraagt of jij dat ook vindt. Wat zeg je?",
     "options": [
      "“Wat ging er mis, en hoe vaak? Dan kunnen we naar dat werk kijken.”",
      "“Een beetje wel, al wil ik over zijn werk niet te hard zijn.”",
      "“Nee hoor, volgens mij is dat een prima vent die hard werkt.”",
      "“Ik houd me er liever buiten, want dat is echt iets tussen jullie tweeën.”"
     ],
     "answer": "“Wat ging er mis, en hoe vaak? Dan kunnen we naar dat werk kijken.”",
     "why": "Meepraten of tegenspreken houdt het gesprek bij de man. De vraag brengt de teamleider terug bij het werk, waar iets te veranderen is."
    }
   ],
   "situation": {
    "scene": "Je loopt als junior consultant door een werkplaats. Teamleider Sara heeft gezien dat de bakken van haar ploeg weer vol verkeerde onderdelen liggen. Ze vraagt: “Zeg jij ze even dat ze niet zo slordig moeten doen?”",
    "ask": "Wat zeg je tegen Sara, en wat zou de ploeg kunnen horen?",
    "model": "“Zullen we het niet slordig noemen? Daar gaan ze tegenin. Vanochtend lagen er in drie van de acht bakken verkeerde onderdelen. Wil jij ze dat zelf vertellen en vragen hoe het komt? Dan sta ik erbij.” Zo gaat het over de bakken en blijft het van haar.",
    "rubric": [
     "Noemt wat er te zien was, zonder het woord slordig over te nemen",
     "Laat Sara het zelf tegen haar ploeg zeggen",
     "Eindigt met een vraag over hoe het komt"
    ],
    "pushback": {
     "lines": [
      "Ze zijn toch ook slordig? Dat ziet iedereen.",
      "Die vragen kosten tijd. Gewoon zeggen dat het beter moet, is sneller."
     ],
     "model": "Het kan goed zijn dat je je eraan ergert. Alleen weten ze met dat woord niet wat ze morgen anders moeten doen. Noem de drie bakken en vraag hoe het komt. Dat kost vijf minuten, en je hoort misschien dat de labels op de stelling niet kloppen.",
     "rubric": [
      "Erkent haar ergernis zonder het oordeel over te nemen",
      "Legt uit wat de ploeg met een feit wel kan",
      "Blijft bij de bakken en niet bij de mensen"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom feedback over het werk vaker helpt dan feedback over de persoon.",
   "terms": [
    {
     "term": "Feedback",
     "def": "Zeggen wat je van iemands werk of resultaat ziet."
    },
    {
     "term": "Concreet compliment",
     "def": "Lof die noemt wat er goed ging, zodat iemand het kan herhalen."
    }
   ]
  },
  {
   "id": "perf.conversation.teamnumbers",
   "gist": "Geef een team zijn eigen cijfers terug: hun eigen verleden, eerst hun kijk, en één ding om te proberen.",
   "title": "Een team zijn eigen cijfers teruggeven",
   "pre": [
    {
     "q": "Je laat een ploeg de grafiek van hun eigen weken zien. Waar begin je het gesprek mee?",
     "options": [
      "Met je eigen uitleg van wat er in de grafiek te zien is",
      "Met de stand van de beste ploeg van het bedrijf ernaast",
      "Met de vraag wat zij zelf in de grafiek zien veranderen",
      "Met het doel per week dat de directie heeft vastgesteld"
     ],
     "answer": "Met de vraag wat zij zelf in de grafiek zien veranderen",
     "why": "Zij kennen de weken achter de punten. Begin je met jouw uitleg, dan gaan ze daarop reageren en hoor je hun kennis niet."
    }
   ],
   "parts": [
    {
     "id": "chart",
     "title": "Eén grafiek, tien minuten",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. Je laat een ploeg zien hoe hun eigen werk loopt; niemand van hen werkt voor jou.\n\nNeem tien minuten en één grafiek, bijvoorbeeld: klussen gestart op de geplande dag, per week. Meer cijfers komen later.",
      "Vraag de teamleider vooraf of het uitkomt, wie erbij is en of hij zelf meedoet: het is zijn ploeg, en wat ze willen proberen, moet hij goedvinden. Print de grafiek groot of zet hem op het scherm, en zeg in één zin wat erop staat.\n\nIn onderzoek bij zorgverleners hielp cijfers teruggeven meestal een beetje tot matig. Verwacht geen wonder."
     ],
     "why": [
      "Een ploeg die vijf grafieken krijgt, kiest er zelf één uit of haakt af. Met één grafiek en een korte tijd weet iedereen waar het over gaat.",
      "Wie een groot effect belooft en een klein effect ziet, stopt ermee. Weet je vooraf dat het bescheiden is, dan houd je het vol en blijf je eerlijk."
     ],
     "simpler": [
      "Denk aan een stappenteller. Eén getal per dag kun je volgen. Kreeg je er twintig grafieken bij, dan keek je na een week niet meer.",
      "Denk aan een dieet. Wie een wonder verwacht, geeft het op. Wie weet dat het langzaam gaat, kijkt over een maand nog eens op de weegschaal."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "past",
     "title": "Hun eigen verleden ernaast",
     "teach": [
      "Vergelijk de ploeg eerst met zichzelf: deze weken naast de weken ervoor. Dat is onze keuze, geen bewezen regel. Hun eigen verleden kennen ze, en niemand hoeft te winnen van een andere ploeg.",
      "Kijk voor het gesprek of er iets veranderd is of dat het een gewone week is (de les “Signaal en ruis in het overleg”). Eén slechte week vraagt geen oorzaak. Gaat het echt beter, zeg dat dan net zo duidelijk als wanneer het slechter gaat. Heb je geen grafiek met grenzen, of staan er minder dan ongeveer tien weken of maanden in, dan is het te vroeg om iets te zeggen: spreek af wie de grafiek regelt en wanneer je kijkt."
     ],
     "why": [
      "Een andere ploeg heeft ander werk, dus daar valt altijd iets tegen in te brengen. Over hun eigen weken kunnen ze zelf vertellen wat er anders was.",
      "Vraag je een oorzaak voor gewoon toeval, dan verzint iemand er een. Praat je alleen bij tegenslag met ze, dan betekent de grafiek voor hen slecht nieuws."
     ],
     "simpler": [
      "Denk aan hardlopen. Je tijd naast die van vorige maand zegt iets over jou. Je tijd naast die van een prof zegt vooral dat hij prof is.",
      "Denk aan de energierekening. Je legt dit jaar naast vorig jaar. Een koude week verklaart weinig, een heel jaar lager wel."
     ],
     "pictures": [
      {
       "id": "perf.conversation.teamnumbers.weeks",
       "alt": "Lijngrafiek van twaalf weken: de eerste zes rond 71 procent, de laatste zes rond 80 procent gestart op de geplande dag."
      }
     ],
     "ask": [
      "r1"
     ],
     "model": {
      "id": "perf.conversation.teamnumbers.past",
      "after": 1
     }
    },
    {
     "id": "see",
     "title": "“Wat zien jullie?”",
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. De ploeg van Mark, twaalf weken, klussen gestart op de geplande dag. De eerste zes weken rond 71%, de laatste zes rond 80%. Je hebt nagekeken dat dit een echte verandering is.\n\nJij: “Dit zijn jullie eigen weken. Wat zien jullie?” Dan wacht je.\n\nSara: “Sinds we de bus de avond ervoor laden, gaan we op tijd weg.” Mark: “En het magazijn zet de spullen nu klaar.”\n\nJij zegt daarna pas wat jij ziet: “Ik zie ook dat het sinds week 7 hoger ligt. Dat avondladen wil ik onthouden.”"
     },
     "ask": [
      "r2",
      "c0",
      "c4"
     ]
    },
    {
     "id": "doubt",
     "title": "Als ze het cijfer niet geloven",
     "teach": [
      "“Dat cijfer klopt niet.” Ga er niet tegenin. Vraag welke week of welke klus volgens hen fout is, en zoek die samen op. Vaak is er iets anders geteld dan zij denken, soms is de telling echt fout.",
      "Klopt de telling niet, dan zeg je dat hardop, herstel je het en kom je terug. Klopt ze wel, dan laat je zien hoe er geteld is. In beide gevallen praat je daarna pas verder over het werk."
     ],
     "why": [
      "Wie niet in het cijfer gelooft, gaat er niets mee doen. Een discussie over wie gelijk heeft, win je niet; samen nakijken wel.",
      "Geef je een fout toe, dan zien ze dat de grafiek van hen is en niet van jou. De volgende keer melden ze een fout eerder."
     ],
     "simpler": [
      "Denk aan een kassabon die volgens jou niet klopt. Je ruziet niet over het totaal, je loopt samen de regels na tot je het verschil ziet.",
      "Denk aan een weegschaal die vreemd doet. Eerst leg je er iets op dat je kent. Daarna pas praat je over je gewicht."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "try",
     "title": "Eén ding om te proberen",
     "teach": [
      "Sluit af met één ding om te proberen, door henzelf gekozen en in hun eigen woorden. Vraag: “Wat willen jullie de komende weken proberen?” Schrijf het op zoals ze het zeggen, met een naam en een dag waarop jullie weer kijken.",
      "Komen ze met niets, dwing dan niets af. Zeg wanneer je terugkomt. Verzin je zelf de actie, dan is het jouw plan en wachten ze af."
     ],
     "why": [
      "Een actie die zij bedachten, past bij hun werk en voelen ze als van henzelf. Een lijst van vijf acties blijft meestal liggen.",
      "Vul je zelf in wat ze moeten doen, dan zijn zij de uitvoerders van jouw idee. Valt het tegen, dan was het jouw fout."
     ],
     "simpler": [
      "Denk aan een voornemen met vrienden. Eén plan dat jullie zelf noemen, zoals samen op vrijdag koken, houd je langer vol dan een lijstje van iemand anders.",
      "Denk aan een tuin. Wil iemand één bed zelf proberen, dan verzorgt hij het. Geef je hem een heel schema, dan blijft het bij kijken."
     ],
     "ask": [
      "r4",
      "c1",
      "c3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Leuk zo’n grafiek, maar wat moeten wij ermee?”",
   "recall": [
    {
     "q": "Je wilt een ploeg hun cijfers laten zien. Wat neem je mee?",
     "options": [
      "Vijf grafieken, zodat ze zelf kunnen kiezen wat belangrijk is",
      "Eén grafiek van hun eigen weken, en tien minuten de tijd",
      "Een ranglijst van de ploegen, met hen erop omcirkeld",
      "Een rapport met je eigen verklaring per week uitgeschreven"
     ],
     "answer": "Eén grafiek van hun eigen weken, en tien minuten de tijd",
     "why": "Bij vijf grafieken haakt een ploeg af. Een ranglijst roept verdediging op, en een uitgeschreven verklaring laat voor hen niets te zeggen over."
    },
    {
     "q": "De ploeg van Kees had deze week minder klussen op tijd. Het past binnen wat zij gewoonlijk halen. Wat zeg je?",
     "options": [
      "“Een mindere week. Wie kan uitleggen wat er deze keer is misgegaan?”",
      "“De ploeg van Mark haalde meer. Wat doen zij dat jullie niet doen?”",
      "“Dit is een gewone week voor jullie. We zoeken er geen oorzaak bij.”",
      "“Jullie zakken weg, dus ik wil vandaag een actie horen.”"
     ],
     "answer": "“Dit is een gewone week voor jullie. We zoeken er geen oorzaak bij.”",
     "why": "Vraag je toch om een uitleg, dan verzint iemand er een. Een vergelijking met Mark of een eis om actie maakt de grafiek iets om tegen te vechten."
    },
    {
     "q": "Je legt een ploeg de grafiek van hun eigen weken voor. Niemand zegt iets. Wat zeg je?",
     "options": [
      "“Ik leg het even uit: vanaf week 7 gaat het duidelijk beter.”",
      "“Kom op, iemand moet toch iets van deze weken vinden?”",
      "“Geen vragen? Dan hang ik de grafiek nu gewoon op.”",
      "“Neem even de tijd. Wat zien jullie in deze weken gebeuren?”"
     ],
     "answer": "“Neem even de tijd. Wat zien jullie in deze weken gebeuren?”",
     "why": "Leg je het uit, dan knikken ze. Aandringen voelt als een overhoring en ophangen zegt dat het niet telt. Een open vraag en even wachten geeft hun de eerste zin."
    },
    {
     "q": "Je bekijkt met een ploeg een grafiek van het percentage klussen op tijd per week. Monteur Ahmed zegt: “Die 70% in week 4 klopt niet, toen waren we met een man minder.” Wat zeg je?",
     "options": [
      "“Zullen we de klussen van week 4 samen nalopen, om te zien wat er geteld is?”",
      "“Het systeem telt dit automatisch, dus aan het cijfer zelf kan het eigenlijk niet liggen.”",
      "“Een man minder is geen excuus, de klussen stonden gewoon gepland.”",
      "“Oké, dan halen we week 4 uit de grafiek en zijn we klaar.”"
     ],
     "answer": "“Zullen we de klussen van week 4 samen nalopen, om te zien wat er geteld is?”",
     "why": "Een man minder maakt het cijfer niet fout, maar dat hoort hij pas als jullie kijken. Verdedig je het systeem of schrap je de week, dan gelooft niemand de grafiek nog."
    },
    {
     "q": "Je bekijkt met een ploeg de grafiek van hun eigen weken. Aan het eind zegt de ploeg: “Zeg jij maar wat we moeten doen.” Wat zeg je?",
     "options": [
      "“Prima. Laad vanaf morgen de bus de avond ervoor en meld je om zeven uur.”",
      "“Jullie kennen het werk. Welk ding zou de ochtend het meest schelen?”",
      "“Dan maak ik een actielijst en die bespreken we volgende week samen.”",
      "“Als jullie niets weten, laten we de grafiek voorlopig maar zitten.”"
     ],
     "answer": "“Jullie kennen het werk. Welk ding zou de ochtend het meest schelen?”",
     "why": "Noem jij de actie, dan is het jouw plan. Een lijst van jou wacht op jou, en opgeven zegt dat hun kennis er niet toe deed."
    }
   ],
   "practice": [
    {
     "q": "Je bekijkt met een ploeg hun grafiek van vrachten die op tijd vertrokken. Sara zegt: “Mooi, die laatste weken. Dat komt door het avondladen.” Wat zeg je?",
     "options": [
      "“Dat klinkt logisch. Wat doen jullie bij het avondladen precies anders?”",
      "“Dat weet je niet zeker, die weken kunnen net zo goed toeval zijn geweest.”",
      "“Klasse, jullie zijn er, dit hoeven we niet meer te bespreken.”",
      "“Volgens mij komt het door het magazijn, dat heb ik zelf gezien.”"
     ],
     "answer": "“Dat klinkt logisch. Wat doen jullie bij het avondladen precies anders?”",
     "why": "Wuif je haar weg of zet je jouw oorzaak ertegenover, dan houdt ze haar kennis voor zich. Sluit je af, dan weet niemand wat ze moeten vasthouden."
    },
    {
     "q": "De grafiek van een ploeg is beter geworden. Je vroeg Sara wat ze nu anders doen. Ze antwoordt: “We zetten de spullen per klus klaar, met de bon erop.” Wat zeg je nu?",
     "options": [
      "“Mooi. Dan schrijf ik op dat jullie dat vanaf nu moeten doen.”",
      "“Goed om te horen. Ik zal het tegen de andere ploegen doorvertellen.”",
      "“Wat willen jullie ervan vasthouden, en wanneer kijken we weer?”",
      "“Prima. Dan is dit punt klaar en kan ik de grafiek weghalen.”"
     ],
     "answer": "“Wat willen jullie ervan vasthouden, en wanneer kijken we weer?”",
     "why": "Maak je er een opdracht van, dan is het niet meer van hen. Vertel je het rond zonder te vragen, dan voelen ze zich gebruikt als voorbeeld."
    },
    {
     "q": "Kees zegt: “Die grafiek is er om ons op de vingers te tikken.” Wat zeg je?",
     "options": [
      "“Nee joh, daar hoef je niet bang voor te zijn, echt niet.”",
      "“Als jullie goed presteren, heb je van zo’n grafiek echt niets te vrezen.”",
      "“De directie wil hem zien, dus we moeten er toch mee werken.”",
      "“Dat snap ik. Wat moet er met de grafiek gebeuren om jullie te helpen?”"
     ],
     "answer": "“Dat snap ik. Wat moet er met de grafiek gebeuren om jullie te helpen?”",
     "why": "Geruststellen gelooft hij niet, en de andere twee bevestigen zijn angst. De vraag geeft hem iets te zeggen over hoe de grafiek gebruikt wordt."
    },
    {
     "q": "Je hebt tien minuten om met een ploeg de grafiek van hun eigen weken te bekijken. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "De grafiek neerleggen en zeggen wat erop staat",
      "Vragen wat zij erin zien",
      "Hen laten uitpraten en dan zeggen wat jij ziet",
      "Vragen wat ze na dit gesprek willen proberen"
     ],
     "why": "Zonder te weten wat erop staat kunnen ze niet kijken. Hun kijk komt voor die van jou, en het proberen komt uit dat gesprek voort."
    },
    {
     "q": "Je bekijkt met een ploeg de grafiek van hun eigen weken. Welke zinnen laten hen zelf praten, zonder dat jij het antwoord al invult? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "“Zien jullie ook dat het na de zomer beter gaat?”",
      "“Wat zien jullie over al deze weken heen?”",
      "“Het komt door het nieuwe rooster van de ploeg, toch?”",
      "“Wat valt jullie op als je deze weken naast het voorjaar legt?”",
      "“Zal ik eerst uitleggen wat de grafiek betekent?”"
     ],
     "answers": [
      "“Wat zien jullie over al deze weken heen?”",
      "“Wat valt jullie op als je deze weken naast het voorjaar legt?”"
     ],
     "why": "Met “zien jullie ook” of “toch” hoeven ze alleen te knikken. Ga je eerst uitleggen, dan wachten ze jouw verhaal af."
    }
   ],
   "situation": {
    "scene": "Nu ben je niet de consultant: je bent aanvoerder van je hockeyteam. Jij telt de tegendoelpunten uit strafcorners. In de laatste zes wedstrijden waren het er 3, in de zes ervoor 7. Een grafiek met grenzen heb je niet. Na de training heb je tien minuten.",
    "ask": "Wat zeg je tegen het team?",
    "model": "“Ik tel onze tegengoals uit strafcorners: 3 in de laatste zes wedstrijden, 7 in de zes ervoor. Dat zijn er weinig, dus het kan toeval zijn. Is jullie bij de corner iets opgevallen?” Ik wacht en laat de verdedigers eerst. Dan zeg ik: “Ik blijf tellen, en na de volgende zes wedstrijden kijken we weer.”",
    "rubric": [
     "Vergelijkt met het eigen verleden",
     "Zegt dat het nog te vroeg is om van een verbetering te spreken",
     "Spreekt af wie telt en wanneer jullie weer kijken"
    ],
    "pushback": {
     "lines": [
      "Ga je nu ook statistieken bijhouden? Het is maar hockey.",
      "Zes wedstrijden zegt niks, we hadden makkelijke tegenstanders."
     ],
     "model": "Daar heb je een punt: zes is weinig en de tegenstanders kunnen meespelen. Daarom noem ik het nog geen verbetering. Het kost niemand iets dat ik blijf tellen, en over zes wedstrijden weten we meer. Wat voelen jullie zelf bij de corner?",
     "rubric": [
      "Houdt het klein en eerlijk",
      "Geeft toe dat het toeval kan zijn",
      "Vraagt terug naar wat het team zelf merkt"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe je een ploeg in tien minuten zijn eigen cijfers teruggeeft.",
   "terms": [
    {
     "term": "Eigen verleden",
     "def": "De eerdere weken van dezelfde ploeg, als vergelijking in plaats van een andere ploeg."
    },
    {
     "term": "Ding om te proberen",
     "def": "Eén kleine verandering die het team zelf noemt, met een moment om te kijken."
    }
   ]
  },
  {
   "id": "perf.conversation.nohelp",
   "gist": "Verandert er niets, zoek dan eerst waarom, en durf voor te stellen te stoppen of het werk te veranderen.",
   "title": "Als feedback niet helpt",
   "pre": [
    {
     "q": "Een ploeg ziet al maanden elke week zijn levertijd, en er verandert niets. Wat doe je eerst?",
     "options": [
      "De cijfers vaker laten zien, zodat het beter doordringt",
      "Uitzoeken of ze er iets aan kunnen doen, en of ze weten wat",
      "De grafiek groter maken en bij de ploeg ophangen",
      "Een beloning uitloven voor de ploeg die het snelst verbetert"
     ],
     "answer": "Uitzoeken of ze er iets aan kunnen doen, en of ze weten wat",
     "why": "Meer van hetzelfde verandert niets als de oorzaak niet bij het zien ligt. Eerst vraag je wat er tussen het cijfer en het werk in zit."
    }
   ],
   "parts": [
    {
     "id": "reasons",
     "title": "Vier redenen",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. Een ploeg krijgt al maanden zijn cijfers en er verandert niets.\n\nVraag dan niet om meer inzet. Zoek eerst welke van vier redenen speelt. Dit is ervaring uit de praktijk, geen bewezen indeling.",
      "Ze hebben geen invloed op het cijfer, want de oorzaak ligt ergens anders. Het komt te laat, als niemand meer weet wat er toen gebeurde. Ze weten niet wat ze anders moeten doen. Of het voelt als een ranglijst, en dan beschermen ze zich."
     ],
     "why": [
      "Elke reden vraagt iets anders. Kies je zomaar een middel, zoals een extra overleg, dan kost het tijd en blijft de oorzaak staan.",
      "Een ploeg die niets verandert, is niet vanzelf onwillig. Wie dat denkt, gaat duwen en hoort de echte reden niet meer."
     ],
     "simpler": [
      "Denk aan een plant die slap hangt. Meer kijken helpt niet. Je voelt of hij te droog staat, te donker of in een te kleine pot, en doet dan iets anders.",
      "Denk aan een lamp die niet brandt. Harder op de knop drukken helpt niet. Eerst kijk je of het de lamp, de zekering of de stroom is."
     ],
     "ask": [
      "r0"
     ],
     "model": {
      "id": "perf.conversation.nohelp.reasons",
      "after": 1
     }
    },
    {
     "id": "influence",
     "title": "Kunnen ze er iets aan doen?",
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Een verpakkingsafdeling ziet al vijf maanden elke maandag het aantal orders dat te laat de deur uit ging. Er verandert niets. Jij loopt een week mee: de meeste late orders komen pas na drie uur van de productie binnen. De ploeg zelf pakt ze binnen een uur in.",
      "ask": "Welke reden speelt hier, en wat stel je voor?",
      "reveal": "De ploeg kan er niet bij: de orders komen te laat bij hen aan. Vaker tonen helpt niet. Je stelt de plantmanager voor het cijfer te bespreken met productie erbij, of de ploeg een cijfer te geven dat zij wel raken, zoals de tijd van binnenkomst tot vertrek. De plantmanager beslist."
     },
     "ask": [
      "r1",
      "c0"
     ]
    },
    {
     "id": "unit",
     "title": "Per persoon of per team?",
     "teach": [
      "In onderzoek bij zorgprofessionals leek feedback over iemands eigen werk beter te werken dan over een team. In een werkplaats is dat lastiger: een cijfer per naam is een gegeven over een persoon, en daar gelden wettelijke regels voor.",
      "Begin daarom per ploeg of per dienst. Wil de klant per persoon meten, vraag dan eerst wie dat regelt, meestal HR, voordat je iets telt. Iemand kan ook zijn eigen cijfer zelf bijhouden en voor zich houden."
     ],
     "why": [
      "Een teamcijfer zegt een lid weinig over zijn eigen aandeel. Een naam erbij zegt veel, maar wordt snel een personeelszaak.",
      "Meet je ongevraagd per naam, dan vertrouwt niemand je meer, ook als je het goed bedoelt. Dan krijg je cijfers die kloppend gemaakt zijn."
     ],
     "simpler": [
      "Denk aan de gezamenlijke keuken. Zegt een briefje dat de afwas blijft staan, dan kijkt iedereen om zich heen. Een lijst met namen aan de muur maakt het meteen persoonlijk.",
      "Denk aan een sportteam. De stand zegt een speler weinig over zijn eigen spel. Zijn eigen telling bijhouden kan hij zelf, zonder dat die op het bord hangt."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "compare",
     "title": "Vergelijken met anderen",
     "teach": [
      "Vergelijken kan helpen. In het onderzoek in de zorg leek het beter te werken als er een vergelijking was met de besten of een norm, en als er concreet advies bij zat.",
      "Een ranglijst is iets anders. Die vraagt aandacht voor wie bovenaan staat, en dan gaat het waarschijnlijk minder over het werk. Vraag liever: “Wat doet die ploeg anders?” en ga het samen bekijken. Controleer eerst of het werk vergelijkbaar is."
     ],
     "why": [
      "Een goed voorbeeld laat zien dat het kan en hoe. Een plek onderaan laat alleen zien dat je verliest, zonder een stap om te zetten.",
      "Ploegen met ander werk verliezen of winnen door het werk, niet door hun aanpak. Vergelijk je toch, dan gaat het gesprek over eerlijkheid."
     ],
     "simpler": [
      "Denk aan leren zwemmen. Kijken hoe een goede zwemmer zijn armen beweegt, helpt. Horen dat je laatste bent van de groep, helpt weinig.",
      "Denk aan twee bakkers, een met een grote en een met een kleine oven. Wie meer broden bakt, zegt dan weinig over wie beter bakt."
     ],
     "ask": [
      "r3",
      "c1"
     ]
    },
    {
     "id": "stop",
     "title": "Stoppen, het werk veranderen",
     "teach": [
      "Feedback is een middel. Past het niet, dan stel je iets anders voor: een ander cijfer, een kleinere groep, minder vaak, of helemaal stoppen. Blijft het niveau te laag en lukt het niet in het gewone werk, dan hoort het in een verbeterproject.",
      "Stoppen is een goed antwoord als de ploeg er niet bij kan of het al weet. Zeg dat tegen wie over het bord gaat: “Dit cijfer bespreken helpt niet. Mijn voorstel: van het bord halen en de overdracht veranderen.” Hij beslist. Spreek af wie het doet en wanneer jullie kijken. Beloof er niet meer van dan je weet."
     ],
     "why": [
      "Blijf je iets bespreken dat niemand kan veranderen, dan leert de ploeg dat het overleg een ritueel is. Dat slaat over op de andere cijfers.",
      "Wie stopt zonder te zeggen waarom, lijkt op te geven. Met een reden en een nieuwe stap ziet de ploeg dat je hun tijd serieus neemt."
     ],
     "simpler": [
      "Denk aan een kind dat elke dag hoort dat zijn jas op de grond ligt. Werkt dat niet, dan hang je een haak op kindhoogte.",
      "Denk aan een deur die steeds openwaait. Je kunt elke keer zeggen dat hij dicht moet, of je zet er een dranger op."
     ],
     "ask": [
      "r4",
      "c2",
      "c3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Ze zien het elke week en doen er niks mee.”",
   "recall": [
    {
     "q": "Een teamleider zegt: “Ze zien het cijfer elke week, ze willen gewoon niet.” Wat zeg je?",
     "options": [
      "“Dan moet er druk op, anders verandert er de komende maand ook niets.”",
      "“Dan kunnen we de grafiek beter vaker laten zien, ’s ochtends.”",
      "“Daar heb je gelijk in, motivatie is bij die ploeg het punt.”",
      "“Misschien. Kunnen ze er iets aan doen, en weten ze dan wat?”"
     ],
     "answer": "“Misschien. Kunnen ze er iets aan doen, en weten ze dan wat?”",
     "why": "Meepraten of druk zetten maakt de ploeg het probleem voordat iemand gekeken heeft. Vaker tonen is meer van wat niet werkte."
    },
    {
     "q": "Een ploeg krijgt op de twintigste van de maand de cijfers over de maand ervoor. Niemand herinnert zich de weken. Wat stel je voor?",
     "options": [
      "De cijfers eerder bespreken, kort na het werk waar ze over gaan",
      "De cijfers in een dikker rapport zetten met meer toelichting",
      "De ploeg vragen om beter te onthouden wat er toen speelde",
      "De cijfers groter afdrukken en bij de koffie ophangen"
     ],
     "answer": "De cijfers eerder bespreken, kort na het werk waar ze over gaan",
     "why": "Als niemand nog weet wat er gebeurde, kan niemand er iets van leren. Toelichting of een groter vel maakt de weken niet verser."
    },
    {
     "q": "De klant vraagt jou om vanaf maandag per monteur bij te houden hoeveel klussen hij afmaakt. Wat zeg je?",
     "options": [
      "“Prima, ik zet de namen van de monteurs in een lijst en houd die voor mezelf.”",
      "“Goed, dan hang ik de lijst zonder namen maar met nummers op.”",
      "“Eerst wil ik weten wie dat regelt, meestal HR. Tot dan tel ik per ploeg.”",
      "“Dat doe ik niet, want meten per persoon is sowieso verboden.”"
     ],
     "answer": "“Eerst wil ik weten wie dat regelt, meestal HR. Tot dan tel ik per ploeg.”",
     "why": "Een eigen lijst of nummers in plaats van namen zijn nog steeds gegevens over personen. Zeggen dat het verboden is, weet je niet, en de klant haakt af."
    },
    {
     "q": "De directie wil een ranglijst van de drie ploegen op het bord. Het werk van de drie ploegen verschilt sterk. Wat stel je voor?",
     "options": [
      "Een ranglijst met medailles, zodat de ploegen elkaar willen inhalen",
      "Per ploeg hun eigen verloop, en samen kijken wat een ander anders doet",
      "De ranglijst naar de teamleiders sturen, zonder dat de ploegen hem zien",
      "De ranglijst maken met een correctie die jij zelf in de cijfers rekent"
     ],
     "answer": "Per ploeg hun eigen verloop, en samen kijken wat een ander anders doet",
     "why": "Bij ongelijk werk zegt een plek op de lijst weinig. Een stille lijst lekt uit, en een eigen correctie maakt van jou de scheidsrechter."
    },
    {
     "q": "Na vijf maanden blijkt: de ploeg kan met haar eigen werk niets veranderen aan het cijfer op haar bord. Wat is de beste stap?",
     "options": [
      "Het cijfer op het bord houden, want weghalen lijkt op opgeven bij de ploeg",
      "Voorstellen dat de ploeg wekelijks toch een actie verzint",
      "Voorstellen met het cijfer te stoppen, met de reden, en het werk te veranderen",
      "Het cijfer een andere kleur geven, zodat het minder pijn doet"
     ],
     "answer": "Voorstellen met het cijfer te stoppen, met de reden, en het werk te veranderen",
     "why": "Verzonnen acties kosten tijd en leren dat toneel loont. Wat de ploeg niet raakt, hoort bij wie het wel kan veranderen."
    }
   ],
   "practice": [
    {
     "q": "Je laat een ploeg de grafiek van te late orders zien. Kees zegt: “Weer die grafiek. Wij kunnen er toch niks aan doen.” Wat zeg je?",
     "options": [
      "“Als jullie willen, kun je er vast wel iets aan veranderen.”",
      "“Dat hoor ik vaker, maar we bespreken hem toch gewoon door.”",
      "“Oké, dan hoef je niet meer bij dit overleg over de cijfers te zitten.”",
      "“Wat maakt dat jullie er niet bij kunnen? Wijs me een late order aan.”"
     ],
     "answer": "“Wat maakt dat jullie er niet bij kunnen? Wijs me een late order aan.”",
     "why": "Zeg je dat het met willen te maken heeft, dan haakt hij af. Doorpraten of wegsturen leert hem dat zijn punt er niet toe doet."
    },
    {
     "q": "Een teamleider zegt: “Hang maar een ranglijst met namen op, dan komt er beweging.” Wat zeg je?",
     "options": [
      "“Met namen erbij moet HR eerst meekijken. Wat wil je dat er verandert?”",
      "“Dat zou kunnen werken, ik maak er deze week eentje voor je.”",
      "“Liever niet, mensen worden daar volgens mij verdrietig van.”",
      "“Dan wel een ranglijst zonder laatste plek, dat is wat vriendelijker voor ze.”"
     ],
     "answer": "“Met namen erbij moet HR eerst meekijken. Wat wil je dat er verandert?”",
     "why": "Meewerken of verzachten houdt de namen op de lijst. “Mensen worden daar volgens mij verdrietig van” wuift hij weg. HR noemen en naar het doel vragen houdt het gesprek open."
    },
    {
     "q": "Een ploeg ziet elke week haar cijfers, maar werkt niet anders. Welke redenen kunnen dat verklaren? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "De oorzaak ligt buiten het bereik van de ploeg",
      "Er staat nog geen beloning tegenover",
      "De cijfers komen weken na het werk",
      "Niemand weet wat hij anders zou moeten doen",
      "De grafiek van de ploeg hangt te klein aan de muur"
     ],
     "answers": [
      "De oorzaak ligt buiten het bereik van de ploeg",
      "De cijfers komen weken na het werk",
      "Niemand weet wat hij anders zou moeten doen"
     ],
     "why": "Een beloning of een groter vel verandert niet wat iemand kan, weet of nog herinnert. De andere drie wel."
    },
    {
     "q": "Een ploeg ziet haar cijfer, maar er verandert niets. Koppel elke reden aan wat je dan doet.",
     "kind": "match",
     "pairs": [
      [
       "Ze kunnen er niets aan veranderen",
       "Bespreken met wie er wel over gaat"
      ],
      [
       "Het cijfer komt te laat",
       "Korter na het werk bespreken"
      ],
      [
       "Ze weten niet wat ze moeten doen",
       "Samen op de werkplek een aanpak zoeken"
      ],
      [
       "Het voelt als een ranglijst",
       "Vergelijken met hun eigen verleden"
      ]
     ],
     "why": "Elke reden heeft zijn eigen stap. Een stap bij de verkeerde reden kost tijd zonder dat er iets schuift."
    }
   ],
   "situation": {
    "scene": "Je begeleidt als junior consultant een verpakkingsafdeling. Plantmanager Ingrid zegt: “Vijf maanden hetzelfde cijfer op dat bord. Laat jij ze dat voortaan elke dag zien?” Je weet dat de orders te laat uit de productie komen.",
    "ask": "Wat zeg je tegen Ingrid?",
    "model": "“Ik stel voor het niet vaker te tonen. De meeste late orders komen na drie uur bij de ploeg aan, daar kunnen ze niets aan doen. Mijn voorstel is om het met productie erbij te bespreken en van dit bord te halen. Wil je dat zo doen? Dan houd ik bij wanneer de orders binnenkomen en laat ik je dat over vier weken zien.”",
    "rubric": [
     "Noemt waarom vaker tonen niet helpt",
     "Stelt een andere stap voor die bij de reden past",
     "Spreekt een moment af om te kijken"
    ],
    "pushback": {
     "lines": [
      "Dus je wilt het cijfer verstoppen?",
      "Productie zegt dat het aan de planning ligt. Dan zijn we rond."
     ],
     "model": "Verstoppen niet: mijn voorstel is dat het cijfer blijft, maar in het overleg met productie komt, waar iemand er iets aan kan doen. En zegt productie dat het de planning is, dan stel ik voor met hen en de planner één late order na te lopen. Zo zien we waar het blijft liggen in plaats van te raden.",
     "rubric": [
      "Zegt waar het cijfer dan wel besproken wordt",
      "Stelt voor één geval samen na te lopen",
      "Geeft niemand de schuld"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit wanneer stoppen met feedback het beste antwoord is.",
   "terms": [
    {
     "term": "Invloed",
     "def": "Wat een ploeg zelf kan veranderen aan een cijfer."
    },
    {
     "term": "Ranglijst",
     "def": "Een lijst die ploegen of mensen op volgorde zet van best naar slechtst."
    }
   ]
  },
  {
   "id": "perf.conversation.coach",
   "gist": "De eerste reactie van de leidinggevende op rood bepaalt of mensen blijven melden; observeer als coach eerst, geef dan onder vier ogen feedback.",
   "title": "De leidinggevende coachen in het overleg",
   "pre": [
    {
     "q": "Twee afdelingen van een ziekenhuis hebben even zware patiënten en even ervaren verpleegkundigen. Afdeling A werkt beter samen, maar meldt veel meer fouten met medicijnen dan afdeling B. Wat is de waarschijnlijkste verklaring, als je onderzoeker Amy Edmondson volgt?",
     "options": [
      "Op A is het vertrouwen groter, dus let men minder op fouten",
      "Op A is de leiding strenger, dus telt ze meer fouten mee",
      "Op A is het drukker, dus gaat er ook meer mis",
      "Op A is het veiliger om te praten, dus hoor je meer"
     ],
     "answer": "Op A is het veiliger om te praten, dus hoor je meer",
     "why": "Waarschijnlijk maakt B evenveel fouten, maar blijven ze daar onder tafel. In Edmondsons onderzoek meldden juist de betere teams er meer. Een strenge leiding werkt vaak andersom: dan melden mensen minder. Wees dus niet meteen blij met een afdeling die niets meldt."
    }
   ],
   "parts": [
    {
     "id": "look",
     "title": "Eerst kijken",
     "teach": [
      "In deze les ben je junior Lean-consultant en coach je een plantmanager, die niet jouw baas is. Zijn eerste reactie op rood bepaalt of mensen rood blijven laten zien.\n\nPsychologische veiligheid is de gedeelde overtuiging dat het team veilig is om interpersoonlijk risico te nemen (Edmondson, 1999). Meer staat in Mensen leiden (Psychologische veiligheid opbouwen).",
      "Coach niet meteen. Kijk eerst een heel overleg, met een observatieformulier erbij: wie praat het meest, wat zegt hij als eerste bij rood, en komt iemand met een probleem dat nog niet op het bord staat?"
     ],
     "why": [
      "Durven melden is wat het overleg nodig heeft: zonder meldingen stuurt de manager op een mooier beeld dan het is.",
      "Wie meteen advies geeft, raadt. Met wat je zag kun je laten zien wat zijn woorden deden."
     ],
     "simpler": [
      "Denk aan een gezin waar een gebroken vaas een preek oplevert. Na een paar keer hoor je niets meer over vazen, ook al vallen ze wel.",
      "Denk aan een trainer die eerst een hele wedstrijd kijkt voordat hij iets zegt over het verdedigen. Dan weet hij wat hij bedoelt."
     ],
     "ask": [
      "r1"
     ],
     "model": {
      "id": "perf.conversation.coach.look",
      "after": 1
     }
    },
    {
     "id": "count",
     "title": "Tellen: vragen en uitspraken",
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Je zit bij het weekoverleg van de plantmanager van een kunststoffabriek met zijn afdelingshoofden. In 30 minuten turf je 42 uitspraken en 6 vragen van hem. Bij beide rode cijfers zijn zijn eerste woorden: “Wie zat er in die dienst?” Geen hoofd brengt iets in dat nog niet op het bord staat. Na afloop vraagt hij: “Goed overleg, toch?”",
      "ask": "Wat vraag je hem eerst, en welke cijfers leg je dan naast elkaar?",
      "reveal": "Vraag hoe hij het zelf zag. Daarna, onder vier ogen: “Ik telde 42 uitspraken en 6 vragen. Bij beide rode cijfers was je eerste vraag wie er in de dienst zat. Daarna bracht niemand iets nieuws in.” Vraag wat hij van het overleg wil."
     },
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "private",
     "title": "Onder vier ogen, en snel",
     "teach": [
      "Geef feedback onder vier ogen en kort erna, over specifiek gedrag en het effect ervan. Dus: wat hij deed, wat er daarna gebeurde. Vraag wat hij wilde bereiken.",
      "De opbouw daarvoor ken je uit Mensen leiden (Feedback die aankomt). Iemand die hoger staat tegenspreken staat in Onderhandelen en voet bij stuk houden (Het oneens zijn met iemand die hoger staat).\n\nGaat het goed, zeg dat ook: “Bij lijn 4 vroeg je eerst wat er gebeurd was. Toen kwam Peter met een tweede probleem.”"
     ],
     "why": [
      "Onder vier ogen hoeft hij zijn gezicht niet te redden voor zijn mensen. Kort erna weet hij het moment nog.",
      "Een compliment over een gezien moment leert hem wat hij moet herhalen. Alleen kritiek maakt van jou de man die klaagt."
     ],
     "simpler": [
      "Denk aan een collega die na een vergadering zegt: je onderbrak Sam, daarna zei hij niets meer. Dat kun je horen, zeker zonder publiek.",
      "Denk aan een koorleider die na het zingen zegt welke inzet goed was. De zanger weet dan wat hij morgen weer moet doen."
     ],
     "ask": [
      "r2",
      "c1",
      "c4"
     ]
    },
    {
     "id": "try",
     "title": "Eén ding om te proberen",
     "teach": [
      "Spreek één gedrag af, niet vijf. Vaak is dat de eerste vraag bij rood: “Wat weten we tot nu toe?” haalt meer op dan “Wie had er dienst?”. Is er geen signaal, dan is de notitie “binnen de gewone schommeling, deze week geen actie” genoeg. Een ernstig geval of een overschreden afgesproken grens bespreek je wel. Spreek een klein teken af dat jij mag geven en kijk na twee weken samen terug.",
      "Wat misgaat: je wordt de lijfwacht of de criticus van de leidinggevende, je geeft feedback waar zijn team bij staat, of je coacht alleen de junioren.\n\nSommigen zeggen dat veiligheid lagere normen betekent. Edmondson is het daar niet mee eens: zij combineert veel veiligheid met hoge normen.\n\nZet het overleg in zijn vaste rondes: zie Landen (Leiderstandaardwerk en de gembawalk)."
     ],
     "why": [
      "Eén gedrag kan hij in het overleg onthouden. Bij vijf tegelijk valt hij terug in zijn oude reactie zodra het spannend wordt.",
      "Neem je het woord van hem over of val je hem af, dan leert zijn team dat jij de baas van het overleg bent."
     ],
     "simpler": [
      "Denk aan tennisles. Wie tegelijk op grip, voeten en blik moet letten, slaat mis. Eén aanwijzing per week blijft hangen.",
      "Denk aan een vriend die je helpt stoppen met nagelbijten. Jullie spreken een tikje op tafel af, geen preek waar anderen bij zijn."
     ],
     "ask": [
      "r3",
      "c2",
      "c3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Mijn deur staat altijd open. Er komt nooit iemand met problemen, dus het gaat kennelijk goed.”",
   "recall": [
    {
     "q": "Je coacht een plantmanager en turft 30 minuten mee in zijn overleg: 42 uitspraken en 6 vragen van hem. Welk deel van alles wat hij zei waren vragen, in %?",
     "number": 12.5,
     "tolerance": 0.5,
     "unit": "%",
     "hint": "Lees in de laatste zin waarvan je een deel zoekt. Welke dingen die je turfde horen daarbij?",
     "why": "42 + 6 = 48 bijdragen; 6 / 48 = 0,125, dus 12,5% waren vragen."
    },
    {
     "q": "Je bezoekt vier teams en wilt weten waar het “psychologisch veilig” is: waar mensen durven zeggen wat er misgaat. In welk overleg zie je dat het duidelijkst?",
     "options": [
      "Het overleg waar mensen het snel met elkaar eens zijn",
      "Het overleg waar een fout wordt vergeven en men doorgaat",
      "Het overleg waar iemand een eigen fout op tafel legt",
      "Het overleg waar de sfeer goed is en men veel lacht"
     ],
     "answer": "Het overleg waar iemand een eigen fout op tafel legt",
     "why": "Een eigen fout noemen kost moed, en doe je alleen als het je niet wordt nagedragen. Een goede sfeer of snel eens zijn kan juist betekenen dat niemand iets lastigs durft te zeggen. Een fout vergeven is mooi, maar wie meteen doorgaat, leert er niets van. Veilig is iets anders dan makkelijk."
    },
    {
     "q": "Een plantmanager liet teamleider Jan tot drie keer toe zijn zin niet afmaken. Daarna zei niemand meer iets, terwijl hij juist wil dat mensen problemen melden. Een uur later spreek je hem onder vier ogen. Hoe begin je?",
     "options": [
      "“Je viel Jan drie keer in de rede. Daarna werd het stil.”",
      "“Je overleg voelde vandaag niet veilig voor de mensen.”",
      "“Een paar teamleiders vinden dat je slecht luistert.”",
      "“Laat je mensen de volgende keer eerst uitpraten.”"
     ],
     "answer": "“Je viel Jan drie keer in de rede. Daarna werd het stil.”",
     "why": "Dit is wat je zag en wat er daarna gebeurde, en daar valt niet over te twisten. Vraag dan wat hij met het overleg wilde bereiken. Een tip geven kan daarna: komt die eerst, dan weet hij niet waarom. Bij een oordeel, of wat anderen vinden, gaat hij zich verdedigen."
    },
    {
     "q": "Je helpt een plantmanager om bij een rood cijfer anders te beginnen, zodat mensen problemen blijven melden. Welke eerste vraag helpt daarbij?",
     "options": [
      "“Wie stond er op die dienst?”",
      "“Waarom heeft niemand dit probleem gezien?”",
      "“Wie lost dit rode cijfer voor vrijdag op?”",
      "“Wat weten we tot nu toe?”"
     ],
     "answer": "“Wat weten we tot nu toe?”",
     "why": "Een vraag naar feiten nodigt uit tot informatie. “Wie?” en “waarom heeft niemand?” leren mensen het volgende rood te verbergen."
    }
   ],
   "practice": [
    {
     "q": "Je coacht een plantmanager. In zijn overleg telde je veel uitspraken en weinig vragen van hem. Na afloop vraagt hij: “Goed overleg, toch?” Wat zeg je eerst?",
     "options": [
      "“Ja hoor, prima overleg, er kwam veel langs in een half uur.”",
      "“Hoe zag jij het zelf? Daarna vertel ik graag wat mij opviel.”",
      "“Eerlijk gezegd niet, je was bijna de enige die aan het woord was.”",
      "“Dat laat ik in het midden, daar zijn jouw mensen beter in.”"
     ],
     "answer": "“Hoe zag jij het zelf? Daarna vertel ik graag wat mij opviel.”",
     "why": "Met een ja denkt hij dat het zo moet blijven. Een kaal nee zet hem in de verdediging, en ontwijken maakt jou nutteloos als coach."
    },
    {
     "q": "Na zijn overleg zegt de plantmanager die jij coacht: “Ik zag een strak overleg.” Jij zag dat na zijn vraag wie er dienst had niemand meer iets inbracht. Wat zeg je?",
     "options": [
      "“Na je vraag wie er in de dienst zat, kwam er niets nieuws. Wat wilde je bereiken?”",
      "“Strak was het, al zou het wat mij betreft wat gezelliger mogen.”",
      "“Ik denk dat je mensen een beetje bang voor je zijn, dat zag ik het hele overleg aan hun gezichten.”",
      "“Laat maar, als het voor jou goed ging, is het ook goed.”"
     ],
     "answer": "“Na je vraag wie er in de dienst zat, kwam er niets nieuws. Wat wilde je bereiken?”",
     "why": "“Gezelliger” zegt niet wat hij moet doen en “bang” is een oordeel dat hij zal bestrijden. Terugtrekken laat alles zoals het was."
    },
    {
     "q": "Je coacht een plantmanager op hoe hij zijn overleg leidt. Hij zegt: “Geef me maar vijf dingen om te verbeteren, ik kan wel wat hebben.” Wat zeg je?",
     "options": [
      "“Mooi, dan mail ik je vanavond mijn lijstje van vijf punten.”",
      "“Laten we er drie doen, dan blijft het voor jou goed te overzien en mis je niets.”",
      "“Eén is genoeg: een andere eerste vraag bij een rood cijfer. Zullen we die twee weken proberen?”",
      "“Vraag het je afdelingshoofden, zij weten beter wat er nodig is.”"
     ],
     "answer": "“Eén is genoeg: een andere eerste vraag bij een rood cijfer. Zullen we die twee weken proberen?”",
     "why": "Een lijst van vijf of drie punten verdwijnt in de drukte. Hem naar zijn mensen sturen zet hen in een lastige positie."
    },
    {
     "q": "Je gaat een plantmanager coachen op hoe hij zijn overleg leidt. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Een heel overleg meekijken en turven wat hij doet",
      "Na afloop vragen hoe hij het zelf zag",
      "Naast zijn beeld leggen wat hij deed en wat er daarna gebeurde",
      "Uit dat gesprek één gedrag afspreken om te proberen",
      "Na twee weken samen op dat gedrag terugkijken"
     ],
     "why": "Zonder kijken heb je niets te zeggen. Zijn kijk komt voor die van jou, en terugkijken kan pas als er iets geprobeerd is."
    },
    {
     "q": "Je keek mee in het overleg van een plantmanager. Koppel wat je hem zag doen aan de zin die je hem daarna teruggeeft.",
     "kind": "match",
     "pairs": [
      [
       "Hij vraagt door bij een afdelingshoofd",
       "“Je vroeg door bij Peter, en toen kwam er meer.”"
      ],
      [
       "Zijn eerste vraag is wie er dienst had",
       "“Na je vraag naar de dienst werd het stil.”"
      ],
      [
       "Hij is zelf het meest aan het woord",
       "“Ik telde veel meer uitspraken dan vragen.”"
      ],
      [
       "Hij zegt tegen een teamleider: “We moeten het over je functie hebben.”",
       "“Na die zin zei de teamleider niets meer.”"
      ]
     ],
     "why": "Elke zin noemt iets wat hij deed en wat er daarna gebeurde. Daar kan hij mee aan de slag, ook bij het goede moment."
    }
   ],
   "situation": {
    "scene": "Je begeleidt als junior consultant het maandoverleg bij een metaalbedrijf. Als het uitvalcijfer van de perserij voor de derde maand rood is, zegt de plantmanager waar iedereen bij is tegen de teamleider: “Als dit nog een keer gebeurt, moeten we het over je functie hebben.” Na het overleg vraagt hij je: “Hoe deed ik het?”",
    "ask": "Wat antwoord je?",
    "model": "Eerlijk? Je maakte duidelijk dat het dringend is. Na die opmerking zei niemand meer iets, ook de teamleider niet, en hij weet misschien waarom de uitval omhoog is. Wat wilde je bereiken? Mijn voorstel: open volgende maand de rode regel met “Wat heb je tot nu toe gevonden?”, en praat deze week onder vier ogen met je teamleider over wat hij nodig heeft.",
    "rubric": [
     "Erkent zijn bedoeling en benoemt het effect van het specifieke gedrag",
     "Vraagt wat hij wilde bereiken",
     "Stelt één concreet gedrag en een gesprek onder vier ogen voor"
    ],
    "pushback": {
     "lines": [
      "Mensen hier hebben druk nodig. Zonder druk gebeurt er niks.",
      "Je bent een junior consultant. Ik leid al twintig jaar fabrieken."
     ],
     "model": "Jij kent deze fabriek veel beter dan ik, en druk heeft zijn plek. Wat ik zag, is dat na die opmerking de informatie stopte, en informatie heb je nodig om te sturen. Probeer één maand: dezelfde lat, maar open de rode regel met een vraag. Helpt het niet, dan heb je niks verloren. Zal ik volgende maand weer turven?",
     "rubric": [
      "Erkent zijn ervaring en de rol van druk",
      "Herhaalt het effect op informatie, die hij nodig heeft",
      "Stelt een proef van een maand voor met weinig risico en een manier om het te checken"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit hoe de reactie van een leidinggevende op een rood cijfer bepaalt wat mensen hem de volgende keer vertellen.",
   "terms": [
    {
     "term": "Psychologische veiligheid",
     "def": "De gedeelde overtuiging dat het team veilig is voor interpersoonlijk risico, zoals een fout toegeven (Edmondson, 1999)."
    },
    {
     "term": "Observatieformulier",
     "def": "Een simpele turflijst van wat een leidinggevende in een overleg doet, zoals vragen tegenover uitspraken en eerste woorden bij een rood cijfer."
    },
    {
     "term": "Interpersoonlijk risico",
     "def": "Iets doen in een team waardoor je dom, onkundig of negatief kunt overkomen, zoals een fout toegeven of met een rood cijfer komen."
    }
   ]
  },
  {
   "id": "perf.conversation.owner",
   "gist": "Geef elke actie één naam, één dag en iets wat je kunt zien als hij af is.",
   "title": "Van wie is deze actie?",
   "pre": [
    {
     "q": "Aan het eind van een overleg over een lekkende kraan zegt iemand: “We kijken ernaar.” Wat gebeurt er daarna waarschijnlijk met de lekkage?",
     "options": [
      "Niemand doet het, omdat ieder denkt dat een ander het doet",
      "De teamleider pakt het vanzelf op, want hij zat erbij",
      "Het wordt sneller gedaan, omdat het overleg de actie al kent",
      "Het komt vanzelf terug op het bord bij het volgende overleg"
     ],
     "answer": "Niemand doet het, omdat ieder denkt dat een ander het doet",
     "why": "Zonder naam voelt niemand zich aangesproken. Het woord “we” klinkt als samen, maar er is niemand die morgen begint."
    }
   ],
   "parts": [
    {
     "id": "we",
     "title": "“We pakken het op”",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. Je zit bij het dagoverleg; de mensen werken niet voor jou. De teamleider verdeelt het werk.\n\n“We pakken het op” klinkt goed, maar het blijft een vage actie: er staat geen naam bij. Ieder kan denken dat een ander het doet.",
      "Je mag er wel naar vragen, ook als gast. De zin die je in het overleg zegt: “Wie zorgt dat dit gebeurt?” Vraag het rustig, als vraag en niet als verwijt."
     ],
     "why": [
      "Een actie zonder naam blijft liggen tot iemand hem toevallig ziet. In de tussentijd gelooft iedereen dat het geregeld is.",
      "Een vraag over de actie beschuldigt niemand. Ze maakt zichtbaar wat er ontbreekt, en de groep vult het zelf in."
     ],
     "simpler": [
      "Denk aan een studentenhuis. “We moeten de vuilnis buiten zetten” levert een volle keuken op. “Zet jij hem vanavond buiten?” niet.",
      "Denk aan een etentje met vrienden. Iedereen zegt dat er nog wijn gehaald moet worden. Pas als iemand vraagt wie het doet, gaat er iemand."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "day",
     "title": "Eén naam, één dag",
     "teach": [
      "Een actie heeft drie dingen: één naam, één dag en iets wat je kunt zien als hij af is. Niet “Sara en Mark”, want dan wacht de een op de ander. Niet “snel”, maar een dag.",
      "“Iets wat je kunt zien” is bijvoorbeeld een lijst op het bord of een onderdeel op de plank. De zin die je in het overleg zegt: “Wat ligt er donderdag?”"
     ],
     "why": [
      "Met twee namen is niemand echt de eigenaar. Met een dag weet de ander wanneer hij moet beginnen, en jij wanneer je kunt kijken.",
      "Iets zichtbaars voorkomt een discussie over of het klaar is. Je kijkt er samen naar in plaats van erover te praten."
     ],
     "simpler": [
      "Denk aan een pakje. “Het komt binnenkort” helpt je niet. “Donderdag bij de voordeur” wel, want dan weet je waar je moet kijken.",
      "Denk aan een verjaardagstaart. Als twee mensen hem zouden halen, staan er nul of twee taarten. Eén persoon, één dag, en hij staat er."
     ],
     "ask": [
      "r1",
      "c2",
      "c3"
     ]
    },
    {
     "id": "arrange",
     "title": "Zorgen dat, of zelf doen",
     "teach": [
      "De eigenaar zorgt dat het gebeurt. Hij hoeft het niet zelf te doen: hij mag een collega vragen, iets bestellen of een ander laten helpen. Hij is wel degene die weet hoe het ervoor staat.",
      "Meer over eigenaren staat in Plannen (Rollen en de sponsor) en in Uitvoeren (Issues bijhouden en oplossen). De zin in het overleg: “Jij zorgt ervoor; wie doet het werk?”"
     ],
     "why": [
      "Wie denkt dat eigenaar zijn betekent alles zelf doen, zegt liever niets. Dan blijft de actie zonder naam.",
      "Eén persoon die de stand weet, is genoeg om niet te hoeven rondbellen. Het werk zelf mag verdeeld worden."
     ],
     "simpler": [
      "Denk aan het regelen van een uitje. Eén persoon zorgt dat er een bus is, maar hij rijdt hem niet zelf.",
      "Denk aan een lekkende kraan in een huurhuis. Jij zorgt dat hij gemaakt wordt; de loodgieter doet het eigenlijke werk."
     ],
     "ask": [
      "r2",
      "c0",
      "c1"
     ],
     "model": {
      "id": "perf.conversation.owner.arrange",
      "after": 1
     }
    },
    {
     "id": "example",
     "title": "Voorbeeld: vier vage acties",
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Een dagoverleg in een werkplaats. Aan het eind staan er vier vage acties op het bord. Met de teamleider maak je ze concreet; in de tabel staat per actie vaag en duidelijk.\n\nVaag: “Voorraad checken.” Duidelijk: “Kees telt de lagers, donderdag, aantal op het bord.”\nVaag: “Planning bellen.” Duidelijk: “Sara belt de planning, vandaag, nieuwe datum op de bon.”\nVaag: “Instructie maken.” Duidelijk: “Mark zorgt voor de instructie, vrijdag, bij de machine.”\nVaag: “Er even naar kijken.” Duidelijk: “Ahmed test de pomp, morgen, uitslag in het logboek.”\n\nOf de actie daarna ook geholpen heeft, staat in de les “Acties die echt dicht gaan”."
     },
     "pictures": [
      {
       "id": "perf.conversation.owner.table",
       "alt": "Tabel met vier acties: in de ene kolom vaag, in de andere duidelijk met naam, dag en zichtbaar resultaat."
      }
     ],
     "ask": [
      "r3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Daar hadden we het toch over? Ik dacht dat jij het deed.”",
   "recall": [
    {
     "q": "De teamleider zegt aan het eind: “Dat moeten we echt even regelen.” Je mag meedenken. Wat zeg je?",
     "options": [
      "“Goed punt. Ik noteer het, klaar.”",
      "“Goed punt. Ik pak het wel zelf op, dan is het geregeld.”",
      "“Goed punt. Wiens naam komt er bij die actie te staan?”",
      "“Goed punt. Volgende week kijken we er nog eens samen naar in het overleg.”"
     ],
     "answer": "“Goed punt. Wiens naam komt er bij die actie te staan?”",
     "why": "Op de lijst zetten zegt nog niet wie het gaat doen. Neem je het zelf, dan doet de consultant het werk van de ploeg. Uitstellen laat het liggen."
    },
    {
     "q": "Op het actiebord staat: “Sara en Mark: pompen nakijken, deze week.” Je wilt volgende week kunnen zien of het gebeurd is. Welke regel kun je daarvoor het beste opschrijven?",
     "options": [
      "“Sara en Mark: samen de pompen langslopen, voor vrijdag klaar.”",
      "“Ploeg: pompen nakijken, vrijdag, uitslag op het bord.”",
      "“Sara: pompen nakijken, deze week, zodra het rustig is.”",
      "“Sara: pompen nakijken, vrijdag, uitslag op het bord.”"
     ],
     "answer": "“Sara: pompen nakijken, vrijdag, uitslag op het bord.”",
     "why": "Met twee namen of met “ploeg” kan ieder op een ander wachten. “Zodra het rustig is” zegt niet wanneer je kijkt."
    },
    {
     "q": "Op het actiebord staat een kapotte pomp. Je vraagt Kees om eigenaar van die actie te worden. Hij zegt: “Ik kan geen eigenaar zijn, ik kan die pomp zelf niet maken.” Wat zeg je?",
     "options": [
      "“Dan zoeken we iemand in de ploeg die hem wel zelf kan repareren.”",
      "“Repareren hoeft niet. Kun jij zorgen dat het gebeurt en weten hoe het staat?”",
      "“Snap ik. Dan zet ik mijn eigen naam er zolang bij.”",
      "“Kom op, met wat moeite krijg je dat zelf wel voor elkaar, dan is het klaar.”"
     ],
     "answer": "“Repareren hoeft niet. Kun jij zorgen dat het gebeurt en weten hoe het staat?”",
     "why": "Eigenaar zijn is niet hetzelfde als zelf repareren: een eigenaar zorgt dat het gebeurt en weet hoe het staat. Zet jij je naam erbij, dan is de actie niet meer van de ploeg, en aandringen maakt van een vraag een verwijt."
    },
    {
     "q": "Op het actiebord staan vijf regels met afspraken. Bij welke kun je later controleren of het echt gebeurd is? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "“Kees telt de filters, woensdag, aantal op het bord.”",
      "“De ploeg denkt in het overleg aan de filters.”",
      "“Sara zorgt voor de nieuwe sticker, vrijdag, op de machine.”",
      "“Filters worden zo snel mogelijk nagekeken.”",
      "“Mark en Ahmed regelen de levering.”"
     ],
     "answers": [
      "“Kees telt de filters, woensdag, aantal op het bord.”",
      "“Sara zorgt voor de nieuwe sticker, vrijdag, op de machine.”"
     ],
     "why": "Die twee hebben één naam, een dag en iets om te zien. “De ploeg”, “zo snel mogelijk” en twee namen laten open wie en wanneer."
    }
   ],
   "practice": [
    {
     "q": "In het dagoverleg zegt Sara: “Dat doen we even.” De teamleider kijkt naar jou. Wat zeg je?",
     "options": [
      "“Zeg eens duidelijk wat je bedoelt, met zo’n actie kunnen we niets.”",
      "“Prima, dan komt die actie vanzelf goed.”",
      "“Daar bemoei ik me niet mee, het is jullie eigen overleg.”",
      "“Wie van jullie is daar de eigenaar van?”"
     ],
     "answer": "“Wie van jullie is daar de eigenaar van?”",
     "why": "Scherpe toon maakt Sara verdedigend, en aannemen dat het goed komt laat de actie zonder naam. Wegkijken helpt de teamleider niet."
    },
    {
     "q": "In het overleg vraag je wie een actie oppakt. Mark zegt: “Ik wel, maar ik weet niet wanneer het lukt.” Wat zeg je nu?",
     "options": [
      "“Kies een dag waarop je iets kunt laten zien, ook als het nog niet af is.”",
      "“Geen probleem, doe het gewoon wanneer je er tijd voor hebt, we zien het wel.”",
      "“Dan moet de actie morgen klaar, anders schuift hij.”",
      "“Dan kan iemand anders de actie beter doen, iemand die wel een dag weet.”"
     ],
     "answer": "“Kies een dag waarop je iets kunt laten zien, ook als het nog niet af is.”",
     "why": "Zonder dag komt er niets. Leg jij een dag op of zoek je iemand anders, dan haal je de keuze bij Mark weg, terwijl hij zijn eigen week kent."
    },
    {
     "q": "Na een overleg staan er vier vage zinnen op het bord. Koppel elke zin aan wat eraan ontbreekt.",
     "kind": "match",
     "pairs": [
      [
       "“Vrijdag is er een nieuwe kar.”",
       "Een naam"
      ],
      [
       "“Kees mailt de leverancier een foto van de schade.”",
       "Een dag"
      ],
      [
       "“Sara kijkt vrijdag naar de instructie.”",
       "Iets om te zien"
      ],
      [
       "“We gaan er zo snel mogelijk naar kijken.”",
       "Alle drie"
      ]
     ],
     "why": "Elke actie heeft een naam, een dag en iets zichtbaars nodig. Wat ontbreekt, vraag je hardop."
    },
    {
     "q": "Je ziet iets kapots dat de ploeg van een teamleider moet oplossen. Hij zegt: “Jij hebt het gezien, zet jouw naam er maar bij op het actiebord.” Wat zeg je?",
     "options": [
      "“Prima, dan regel ik het zelf, ik weet er toch al wat van.”",
      "“Dat doe ik niet, het is werk van jouw ploeg en niet van mij.”",
      "“Ik help graag meedenken. Wie uit jouw ploeg zorgt ervoor?”",
      "“Zet ons allebei als naam neer, dan zien we wel wie de actie doet en wanneer.”"
     ],
     "answer": "“Ik help graag meedenken. Wie uit jouw ploeg zorgt ervoor?”",
     "why": "Zet jij je naam neer, dan stopt de ploeg met kijken. Hard weigeren kost goede wil, en met twee namen voelt niemand zich echt verantwoordelijk."
    }
   ],
   "situation": {
    "scene": "Je zit als junior consultant bij het dagoverleg van een onderhoudsploeg. Teamleider Ingrid sluit af met: “Die trillende ventilator, daar kijken we naar.” Niemand schrijft iets op.",
    "ask": "Wat zeg je?",
    "model": "“Voor we klaar zijn: wie zorgt dat iemand naar die ventilator kijkt, en wat ligt er donderdag? Ingrid, wie van de ploeg wil je daarvoor vragen?”",
    "rubric": [
     "Vraagt om een naam en een dag",
     "Vraagt wat er dan te zien is",
     "Laat de teamleider en de ploeg zelf kiezen"
    ],
    "pushback": {
     "lines": [
      "Dat hoeft toch niet allemaal zo officieel?",
      "We weten heus wel wie dat doet."
     ],
     "model": "Het hoeft niet officieel, één regel op het bord is genoeg. Als iedereen het al weet, kost het tien seconden om de naam erbij te zetten. En wie er morgen niet was, ziet het dan ook.",
     "rubric": [
      "Houdt het klein",
      "Legt uit wat de naam oplevert",
      "Dringt niet aan als een verwijt"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waaraan je een actie herkent die echt van iemand is.",
   "terms": [
    {
     "term": "Eigenaar",
     "def": "De ene persoon die zorgt dat het gebeurt en weet hoe het staat."
    },
    {
     "term": "Vage actie",
     "def": "Een actie zonder naam, dag of iets om te zien."
    }
   ]
  },
  {
   "id": "perf.conversation.agree",
   "gist": "Vraag het direct, check tijd, kunnen en mogen, en maak een eerlijke nee mogelijk.",
   "title": "Een afspraak maken die houdt",
   "pre": [
    {
     "q": "Je vraagt een monteur iets voor donderdag. Welk antwoord is het minst betrouwbaar?",
     "options": [
      "“Donderdag lukt niet, maar vrijdag na de lunch wel.”",
      "“Ja joh, komt wel goed.”",
      "“Ja, als het binnen is.”",
      "“Ik moet dat eerst met mijn teamleider overleggen.”"
     ],
     "answer": "“Ja joh, komt wel goed.”",
     "why": "Een ja zonder dag of voorwaarde zegt weinig over wat er gebeurt. Een nee, een voorwaarde of eerst overleggen zijn eerlijker."
    }
   ],
   "parts": [
    {
     "id": "direct",
     "title": "Vraag het direct",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. Je vraagt mensen iets wat ze met jou afspreken; zij werken niet voor jou.\n\nVraag bij naam en met een dag: “Ahmed, kun jij dinsdag de telling klaar hebben?”",
      "Daarna zwijg je. Stilte geeft hem tijd om te denken. Vul je die in met “het hoeft niet perfect hoor”, dan haal je de vraag weer weg. Meer over zwijgen staat in de les “Stilte als instrument”."
     ],
     "why": [
      "Een vraag aan de hele groep levert een knik op. Een vraag aan één persoon vraagt om een echt antwoord.",
      "Wie meteen verder praat, hoort het antwoord niet. Een paar tellen stilte voelen lang, en de ander gebruikt ze."
     ],
     "simpler": [
      "Denk aan een verhuizing. “Wie kan er helpen?” in de groep blijft stil. “Sam, kun jij zaterdag om tien uur?” krijgt antwoord.",
      "Denk aan een huwelijksaanzoek. Na de vraag wacht je. Praat je door, dan weet niemand meer wat er gevraagd was."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "check",
     "title": "Tijd, kunnen, mogen",
     "teach": [
      "Een ja is pas wat waard als drie dingen kloppen. Heeft hij de tijd? Kan hij het, dus weet hij hoe? En mag hij het, bijvoorbeeld van zijn teamleider of bij een systeem?",
      "Vraag het los en kort: “Past dit in je week?”, “Heb je alles wat je nodig hebt?”, “Moet iemand hier akkoord voor geven?” Gaat het om zijn uren, dan beslist zijn teamleider, niet jij en niet hij alleen."
     ],
     "why": [
      "Mensen zeggen ja uit beleefdheid. Deze drie vragen halen de gewone redenen naar boven waarom een ja toch niet lukt.",
      "Een ja dat later door de teamleider wordt teruggedraaid, kost jullie allebei. Vraag het hem daarom vooraf."
     ],
     "simpler": [
      "Denk aan de oppas vragen. Is ze vrij, kan ze met een baby omgaan, en mag ze van haar ouders tot elf uur? Pas dan heb je een oppas.",
      "Denk aan iemand vragen de auto te lenen. Hij moet hem thuis hebben, kunnen missen en er zelf over mogen beslissen."
     ],
     "ask": [
      "r1",
      "c0",
      "c2"
     ]
    },
    {
     "id": "no",
     "title": "Een eerlijke nee is winst",
     "teach": [
      "Maak het makkelijk om nu nee te zeggen: “Als het niet past, hoor ik dat liever nu dan donderdag.” Een nee nu geeft tijd voor een andere dag of een andere weg. Stil blijven en niet leveren geeft die tijd niet.",
      "Zegt hij nee, dan vraag je wat wel kan. Ga niet duwen tot hij toch ja zegt: dat ja houdt niet. Meer over nee zeggen staat in Onderhandelen en voet bij stuk houden (Nee zeggen en een ruil aanbieden)."
     ],
     "why": [
      "Wie ja moet zeggen om van je af te komen, doet het niet. De afspraak bestaat dan alleen op papier.",
      "Met een nee op tafel kun je samen ruilen, verschuiven of het aan de teamleider vragen. Met stilte kan dat niet."
     ],
     "simpler": [
      "Denk aan een etentje. Liever hoor je dinsdag dat een vriend niet komt, dan dat je zaterdag met een lege stoel zit.",
      "Denk aan een klusser die eerlijk zegt dat hij pas over drie weken kan. Vervelend, maar je kunt ermee plannen."
     ],
     "ask": [
      "r2",
      "c1"
     ],
     "model": {
      "id": "perf.conversation.agree.no",
      "after": 1
     }
    },
    {
     "id": "if",
     "title": "“Als het woensdag niet lukt”",
     "teach": [
      "Bedenk vooraf het als-dan: “Als het onderdeel woensdag niet binnen is, wat doe je dan?” Hij kiest zelf de stap, bijvoorbeeld bellen of een ander werk eerst doen.",
      "Onderzoek, vooral naar persoonlijke doelen zoals sporten of gezondheid, vond dat zo’n vooraf bedacht als-dan mensen helpt te doen wat ze van plan waren. Dat het bij werkafspraken ook zo is, is onze eigen stap."
     ],
     "why": [
      "Een tegenslag die je vooraf hebt besproken, is geen verrassing meer. Dan hoeft hij niet op het moment zelf te verzinnen wat te doen.",
      "Een stap die hij zelf bedenkt, past meestal beter bij zijn werk dan een stap die jij voorzegt. Vraag daarom zijn stap, en geef hem niet."
     ],
     "simpler": [
      "Denk aan een wandeling. Je spreekt af: bij regen gaan we de andere dag. Dan hoeft niemand op het moment te twijfelen.",
      "Denk aan hardlopen. Wie vooraf weet dat hij bij regen op de loopband gaat, slaat de training minder snel over."
     ],
     "ask": [
      "r3"
     ],
     "model": {
      "id": "perf.conversation.agree.if",
      "after": 1
     }
    },
    {
     "id": "repeat",
     "title": "Laat het herhalen",
     "teach": [
      "Vraag hem de afspraak terug te zeggen: “Zeg nog eens wat we afspraken, dan weet ik dat ik het goed heb gezegd.” Zo ligt de fout bij jouw uitleg en niet bij hem.",
      "Hoor je iets anders dan je bedoelde, dan herstel je dat meteen. Schrijf het daarna op waar hij het ziet. Terugzeggen is een gewoonte uit de praktijk; dat het meer afspraken laat nakomen, is niet bewezen."
     ],
     "why": [
      "Twee mensen kunnen in hetzelfde gesprek iets anders horen. Terugzeggen maakt dat zichtbaar voordat er een week verloren is.",
      "Zeg je dat het om jouw uitleg gaat, dan voelt het niet als een overhoring. Anders klinkt het alsof je hem niet vertrouwt."
     ],
     "simpler": [
      "Denk aan de bestelling in een café. De ober herhaalt hem, en zo hoor je dat de thee koffie werd.",
      "Denk aan een adres aan de telefoon. Je leest het even hardop terug, want een cijfer is zo verkeerd verstaan."
     ],
     "example": {
      "kind": "worked",
      "text": "Dit voorbeeld is verzonnen. Je vraagt Sara, werkvoorbereider, om de onderdelenlijst.\n\nJij: “Sara, kun jij mij donderdag de onderdelenlijst sturen?” Je wacht.\nSara: “Ik denk het wel.”\nJij: “Past dat in je week, heb je de gegevens, en moet je teamleider het weten?”\nSara: “De gegevens heb ik. Kees moet het wel goedvinden.”\nJij: “Dan vraag ik Kees vandaag. En als woensdag blijkt dat het niet lukt?”\nSara: “Dan bel ik je.”\nJij: “Zeg je het nog even terug? Dan weet ik of ik het goed zei.”"
     },
     "ask": [
      "r4",
      "r5",
      "c3"
     ]
    }
   ],
   "said": "Wat je hoort in projecten: “Hij zei toch ja? Dan had hij het toch moeten doen.”",
   "recall": [
    {
     "q": "Je wilt dat Sara dinsdag de storingslijst aanlevert. Welke zin past het best?",
     "options": [
      "“Kan iemand mij dinsdag die storingslijst sturen?”",
      "“Sara, als je toch bezig bent, die storingslijst komt vast wel een keer deze week, hè?”",
      "“Sara, kun jij mij dinsdag de storingslijst sturen?”",
      "“Sara, ik heb die lijst dinsdag nodig, daar reken ik op.”"
     ],
     "answer": "“Sara, kun jij mij dinsdag de storingslijst sturen?”",
     "why": "Aan “iemand” voelt niemand zich gevraagd. Vaag vragen levert een vaag ja op, en zeggen dat je erop rekent is een bevel zonder vraag."
    },
    {
     "q": "Je vraagt Ahmed om voor dinsdag iets te tellen. Hij zegt ja. Met welke vragen merk je of hij dat echt kan halen? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "“Past dit in je week?”",
      "“Weet je hoe de telling moet?”",
      "“Vind je de telling belangrijk genoeg?”",
      "“Moet je teamleider hier akkoord voor geven?”",
      "“Je doet dit toch wel echt?”"
     ],
     "answers": [
      "“Past dit in je week?”",
      "“Weet je hoe de telling moet?”",
      "“Moet je teamleider hier akkoord voor geven?”"
     ],
     "why": "Tijd, weten hoe het moet en toestemming gaan over de taak zelf. “Belangrijk genoeg” en “toch wel echt” vragen om een belofte en niet om een feit."
    },
    {
     "q": "Je vraagt Kees om dinsdag een half uur met je mee te kijken. Hij zegt: “Dinsdag gaat niet, ik heb drie storingen liggen.” Wat zeg je?",
     "options": [
      "“Kom op, het is maar een half uurtje, dat past vast wel in je week.”",
      "“Jammer. Dan vraag ik het aan iemand anders in de ploeg.”",
      "“Zet hem toch op dinsdag, dan zien we wel.”",
      "“Fijn dat je het zegt. Welke dag lukt wel?”"
     ],
     "answer": "“Fijn dat je het zegt. Welke dag lukt wel?”",
     "why": "Duwen geeft een ja dat niet houdt. Meteen een ander zoeken leert dat nee zeggen gevaarlijk is, en toch plannen maakt de datum onwaar."
    },
    {
     "q": "Mark haalt vrijdag voor jou cijfers uit een systeem dat er soms uit ligt. Je wilt nu samen een als-dan afspreken: wat hij doet als dat gebeurt. Wat vraag je?",
     "options": [
      "“Stel dat het systeem vrijdag uitligt, wat doe jij dan?”",
      "“Je laat het me wel weten als het vrijdag misgaat, hè?”",
      "“Zullen we afspreken dat je dan gewoon wacht tot het weer werkt?”",
      "“Het systeem ligt er vrijdag toch niet weer uit, hoop ik?”"
     ],
     "answer": "“Stel dat het systeem vrijdag uitligt, wat doe jij dan?”",
     "why": "Hij bedenkt zelf zijn stap. “Je laat het me wel weten” zegt niet wat hij doet, wachten is geen stap, en hopen is geen plan."
    },
    {
     "q": "Je wilt weten of jullie hetzelfde hebben afgesproken. Wat zeg je?",
     "options": [
      "“Herhaal eens wat ik zei, dan weet ik of je hebt geluisterd.”",
      "“Vertel eens wat jij nu gaat doen? Dan hoor ik of ik duidelijk was.”",
      "“Dat is duidelijk toch? Dan hoef ik de afspraak niet verder uit te leggen.”",
      "“Ik mail je de afspraak nog, dan staat hij op papier.”"
     ],
     "answer": "“Vertel eens wat jij nu gaat doen? Dan hoor ik of ik duidelijk was.”",
     "why": "“Of je hebt geluisterd” klinkt als een overhoring. “Duidelijk toch” krijgt een knik, en een mail achteraf komt te laat om een misverstand te zien."
    },
    {
     "q": "Je vraagt Sara om voor vrijdag een lijst met reserveonderdelen te maken. Ze zegt: “Ja, als mijn teamleider het goed vindt.” De teamleider is er niet. Wat doe je?",
     "options": [
      "De teamleider om akkoord vragen en daarna de dag afspreken",
      "De actie op het bord zetten, want Sara heeft al ja gezegd",
      "Sara vragen de lijst buiten de teamleider om te maken",
      "De onderdelenlijst zelf maken, dan is die er snel"
     ],
     "answer": "De teamleider om akkoord vragen en daarna de dag afspreken",
     "why": "Haar uren zijn van haar teamleider. Zonder akkoord staat de actie los, buiten de teamleider om werken kost vertrouwen, en zelf doen is niet jouw rol."
    }
   ],
   "practice": [
    {
     "q": "Je vraagt Ahmed om de telling voor dinsdag. Hij zegt: “Ja, is goed.” Wat zeg je?",
     "options": [
      "“Top, dan zie ik de telling dinsdag wel verschijnen. Succes ermee!”",
      "“Zeker weten? Ik wil dinsdag in het overleg niet met lege handen staan.”",
      "“Fijn. Past het naast je gewone werk, en heb je alles wat je nodig hebt?”",
      "“Mooi, dan zet ik je naam met een uitroepteken op het bord.”"
     ],
     "answer": "“Fijn. Past het naast je gewone werk, en heb je alles wat je nodig hebt?”",
     "why": "Een los “ja” zegt weinig. Aandringen op “zeker” of een uitroepteken zet druk zonder dat je iets te weten komt."
    },
    {
     "q": "Ahmed zei toe dat hij voor dinsdag iets zou tellen. Nu zegt hij: “Eerlijk gezegd weet ik niet hoe ik die telling moet doen.” Wat zeg je?",
     "options": [
      "“Dan vraag ik het aan Mark, die weet vast hoe de telling moet.”",
      "“Dat had je eerder kunnen zeggen, we hadden dinsdag al afgesproken.”",
      "“Kijk in de map, daar staat de telling vast beschreven.”",
      "“Zullen we het samen één keer doen, voor dinsdag? Wanneer heb je tijd?”"
     ],
     "answer": "“Zullen we het samen één keer doen, voor dinsdag? Wanneer heb je tijd?”",
     "why": "Hij durft te zeggen wat hij niet kan. Straf je dat of schuif je het door, dan krijg je volgende keer een vals ja."
    },
    {
     "q": "Je vraagt drie mensen om een taak en krijgt drie verschillende antwoorden. Waar zit het probleem bij elk antwoord?",
     "kind": "match",
     "pairs": [
      [
       "“Ik zit vol deze week.”",
       "Hij heeft er geen tijd voor"
      ],
      [
       "“Ik heb dat nooit gedaan.”",
       "Hij weet niet hoe het moet"
      ],
      [
       "“Mijn teamleider moet dat goedkeuren.”",
       "Hij mag het niet zelf beslissen"
      ]
     ],
     "why": "Elk probleem vraagt een andere stap: een andere dag, het samen doen, of de teamleider erbij halen."
    },
    {
     "q": "Je vraagt een collega om iets te doen en wilt dat de afspraak echt lukt. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Vraag het hem bij naam en noem een dag",
      "Kijk of dat verzoek haalbaar is: tijd, kunnen en mogen",
      "Is het haalbaar, laat hem dan bedenken wat hij doet als het die dag tegenzit",
      "Laat hem de hele afspraak, met dat plan, terugzeggen"
     ],
     "why": "Eerst is er een vraag, dan een haalbaar ja, dan het plan bij tegenslag. Terugzeggen komt aan het eind, want dan staat alles erin."
    }
   ],
   "situation": {
    "scene": "Je hebt met werkvoorbereider Mark besproken dat hij voor jouw verbeteranalyse de doorlooptijden aanlevert. Hij zegt: “Ja hoor, komt goed.” Zijn teamleider is Kees.",
    "ask": "Wat zeg je nu tegen Mark?",
    "model": "“Mooi. Lukt donderdag naast je gewone werk?” Ik wacht. “Heb je de gegevens, en moet Kees dit weten? Liever nu een nee dan donderdag niets.” Ik wacht weer. “Wil je even zeggen wat we afspreken? Dan weet ik of ik duidelijk was.”",
    "rubric": [
     "Vraagt naar een dag en naar tijd, kunnen en mogen",
     "Maakt een nee nu mogelijk",
     "Vraagt om terug te zeggen zonder te overhoren"
    ],
    "pushback": {
     "lines": [
      "Wat een vragenlijst voor zoiets kleins.",
      "Kees hoeft hier niet bij, ik doe het wel even."
     ],
     "model": "Je hebt gelijk dat het klein is, dan zijn het drie korte vragen. Kees hoeft niet mee te kijken, maar het zijn zijn uren. Zullen we hem één regel sturen? Dan sta jij niet alleen als het uitloopt.",
     "rubric": [
      "Houdt het kort en neemt de ergernis serieus",
      "Laat de teamleider over de uren beslissen",
      "Zegt wat Mark er zelf aan heeft"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom een eerlijke nee beter is dan een vaag ja.",
   "terms": [
    {
     "term": "Als-dan",
     "def": "Vooraf afgesproken: als dit misgaat, dan doe ik dat."
    },
    {
     "term": "Terugzeggen",
     "def": "De ander herhaalt de afspraak, zodat misverstanden blijken."
    }
   ]
  },
  {
   "id": "perf.conversation.promise",
   "gist": "Niet nagekomen? Zeg het snel en vlak, vraag wat er gebeurde, en kies bij elke herhaling een zwaardere stap.",
   "title": "Als een afspraak niet is nagekomen",
   "pre": [
    {
     "q": "Een collega had beloofd je donderdag cijfers te sturen. Het is vrijdag en je hebt niets. Wat is een goed begin?",
     "options": [
      "Wachten tot volgende week, de cijfers komen misschien vanzelf",
      "Zeggen dat ze er niet zijn en vragen wat er gebeurde",
      "Zijn teamleider meteen mailen",
      "In het overleg noemen dat zijn cijfers weer te laat zijn"
     ],
     "answer": "Zeggen dat ze er niet zijn en vragen wat er gebeurde",
     "why": "Een late actie is nog geen persoon die faalt. Eerst hoor je wat er in de weg zat, daarna pas beslis je wat erbij past."
    }
   ],
   "parts": [
    {
     "id": "first",
     "title": "De eerste zin",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. Het gaat om afspraken die iemand met jou maakte. Afspraken tussen de teamleider en zijn mensen zijn van hem.\n\nZeg het snel en vlak: “We spraken donderdag af. Ik heb het nog niet. Wat is er gebeurd?”",
      "Vlak betekent: zonder zucht, zonder “weer” en zonder uitleg over hoe vervelend het voor jou is. Een late actie is geen mislukte persoon. Zoek eerst wat in de weg zat."
     ],
     "why": [
      "Wacht je te lang, dan lijkt het of de afspraak er niet toe deed. Zeg je het nu, dan kan de ergernis zich niet opstapelen.",
      "Een vraag laat ruimte voor een gewone oorzaak. Een verwijt maakt dat de ander zich verdedigt voordat je iets weet."
     ],
     "simpler": [
      "Denk aan een vriend die je fiets leent en niet terugbrengt. “Zou je hem vrijdag brengen? Is er iets?” werkt beter dan “jij ook altijd”.",
      "Denk aan een trein die niet komt. Eerst vraag je wat er aan de hand is, pas daarna beslis je of je een taxi neemt."
     ],
     "ask": [
      "r0",
      "c0"
     ]
    },
    {
     "id": "once",
     "title": "De eerste keer",
     "teach": [
      "De eerste keer vraag en help je. Misschien was de tijd te krap, ontbrak iets of was de afspraak anders begrepen. Neem de hindernis samen weg, en kies een nieuwe dag die hij zelf noemt.",
      "Zegt hij dat hij het vergat, neem dat ook serieus. Vraag wat hem helpt: een herinnering, een briefje bij de machine. Ga niet preken: één keer vergeten is menselijk."
     ],
     "why": [
      "Meestal zit er iets in de weg dat je niet ziet. Wie dat wegneemt, krijgt het de volgende keer vaker wel.",
      "Preken na één keer leert de ander dat fouten toegeven gevaarlijk is. Dan hoor je ze voortaan te laat."
     ],
     "simpler": [
      "Denk aan een huisgenoot die de vuilnis vergat. Een kalender op de koelkast helpt meer dan een preek van tien minuten.",
      "Denk aan een kind dat zijn gymtas vergeet. Je helpt met een vaste plek bij de deur, niet met een boze blik."
     ],
     "pictures": [
      {
       "id": "perf.conversation.promise.flow",
       "alt": "Stroomschema in drie stappen: eerste keer vragen en helpen, tweede keer het patroon noemen, derde keer naar wie beslist."
      }
     ],
     "ask": [
      "r1",
      "c1"
     ]
    },
    {
     "id": "twice",
     "title": "De tweede keer: het patroon",
     "teach": [
      "De tweede keer noem je het patroon, als feit: “Dit is de tweede keer dat de dag voorbij is.” Daarna vraag je wat er steeds in de weg zit. Spreek iets kleiners of een latere dag af dat hij wel haalt.",
      "Eerste, tweede en derde keer is een vuistregel uit de praktijk, geen onderzoek. Bij gevaar tel je geen keren. Kan iemand nu iets overkomen, bijvoorbeeld door een lek met hete olie, dan ga je meteen naar de leidinggevende op de vloer. Een actie die alleen te laat is, is dat niet."
     ],
     "why": [
      "Twee keer is geen pech meer, maar nog geen oordeel. Het patroon noemen is eerlijk en laat hem meedenken.",
      "Een kleinere stap die lukt, is meer waard dan een grote belofte die weer niet uitkomt. Je bouwt vertrouwen op."
     ],
     "simpler": [
      "Denk aan een bus die twee keer te laat is. Je denkt niet dat de chauffeur lui is, je vraagt je af wat er op die route steeds misgaat.",
      "Denk aan een sportmaatje dat twee keer afzegt. Misschien past het uur niet. Spreek een ander uur af dat wel lukt."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Mark zou je op dinsdag de storingscijfers sturen. De eerste keer dat ze uitbleven zei hij dat het druk was, en kwamen ze woensdag. Nu is er weer een dinsdag voorbij zonder cijfers.",
      "ask": "Wat zeg je tegen Mark, en wat spreek je af?",
      "reveal": "Onder vier ogen: “Dit is de tweede keer dat de dinsdag voorbij is. Wat zit er steeds in de weg?” Zit dinsdag vol, dan spreken jullie een latere dag of minder cijfers af. Gebeurt het een derde keer, dan zeg je Mark eerst dat je naar zijn teamleider gaat."
     },
     "ask": [
      "r2",
      "c4"
     ]
    },
    {
     "id": "third",
     "title": "Derde keer: eerst naar hem",
     "teach": [
      "De derde keer ga je escaleren: je brengt het bij iemand die kan beslissen, meestal zijn teamleider. Hij hoort dat eerst van jou: “Ik ga dit met Kees bespreken, omdat ik zonder die cijfers niet verder kan. Wil je erbij zijn?”",
      "Vertel Kees de feiten: wat er is afgesproken, wat er niet kwam en wat je al probeerde. Geen oordeel over de persoon. Over zijn inzet beslist de teamleider."
     ],
     "why": [
      "Hoort hij het van een ander, dan voelt het als een aanval achter zijn rug. Van jou kan hij zelf nog iets doen.",
      "De teamleider verdeelt tijd en werk. Jij kunt niet beslissen wat voorgaat, hij wel."
     ],
     "simpler": [
      "Denk aan een buurman met harde muziek. Na twee keer vragen ga je naar de beheerder, maar je zegt de buurman eerst dat je dat doet.",
      "Denk aan een groepsopdracht. Voor je naar de docent gaat, zeg je het tegen de klasgenoot zelf. Dan kan hij nog reageren."
     ],
     "ask": [
      "r3",
      "c2",
      "c3"
     ]
    },
    {
     "id": "where",
     "title": "In de groep of apart?",
     "teach": [
      "Een niet nagekomen afspraak bespreek je meestal apart, onder vier ogen. In de groep voelt het als een veroordeling, en mensen gaan hun gezicht redden. Alleen de stand mag zichtbaar zijn: op het bord staat dat de actie openstaat.",
      "Beloofde de hele ploeg jou iets, dan kan het wel in de groep. Dan praat je over de actie en niet over wie er faalde."
     ],
     "why": [
      "Niemand leert iets terwijl hij zich te schande voelt. Apart kan hij eerlijk zeggen wat er misging.",
      "Een groepsgesprek over een groepsafspraak helpt iedereen mee te denken. Gaat het over één persoon, dan wordt het een openbare afrekening."
     ],
     "simpler": [
      "Denk aan een koorlid dat een noot mist. Na de repetitie even praten werkt beter dan het voor het hele koor zeggen.",
      "Denk aan een gezin. Als iedereen de taken vergat, bespreek je het aan tafel. Als één kind zijn taak vergat, doe je dat even apart."
     ],
     "ask": [
      "r4"
     ]
    },
    {
     "id": "older",
     "title": "Als hij ouder is dan jij",
     "teach": [
      "Is hij veel ouder of ervarener, zeg dan dezelfde zin, zonder sorry vooraf en zonder lesje. Vraag naar zijn kennis: “Wat zie jij dat ik niet zag?” Respect zit in het vragen, niet in het zwijgen.",
      "Ga niet om de kwestie heen uit ontzag. Zeg het, onder vier ogen, en blijf bij de afspraak. Iemand die hoger staat tegenspreken staat in Onderhandelen en voet bij stuk houden (Het oneens zijn met iemand die hoger staat)."
     ],
     "why": [
      "Zwijgen uit respect helpt niemand: jij hebt de cijfers niet en hij weet niet dat het telt. Een rustige zin doet geen schade.",
      "Iemand met veel ervaring ziet vaak een reden die jij niet kent. Ernaar vragen haalt die reden op tafel."
     ],
     "simpler": [
      "Denk aan een opa die beloofde je fiets te maken. Vriendelijk vragen hoe het staat, is niet brutaal. Zwijg je, dan blijf jij lopen.",
      "Denk aan een oudere buur die een pakketje zou aannemen. Je vraagt het gewoon even, met een glimlach, en luistert."
     ],
     "ask": [
      "r5"
     ],
     "model": {
      "id": "perf.conversation.promise.older",
      "after": 1
     }
    }
   ],
   "said": "Wat je hoort in projecten: “Ik heb er maar niks van gezegd, hij is hier al twintig jaar.”",
   "recall": [
    {
     "q": "Kees had beloofd donderdag de meetwaarden aan te leveren. Ze zijn er niet. Wat zeg je?",
     "options": [
      "“Weer te laat, Kees. Donderdag was toch duidelijk?”",
      "“Kees, stuur maar wanneer het uitkomt.”",
      "“Kees, ik heb het aan je teamleider doorgegeven, dan weet je dat.”",
      "“Kees, donderdag was de dag. Wat zat er in de weg?”"
     ],
     "answer": "“Kees, donderdag was de dag. Wat zat er in de weg?”",
     "why": "Met “weer” gaat hij zich verdedigen. “Wanneer het uitkomt” haalt de afspraak weg, en meteen doorgeven slaat de vraag over."
    },
    {
     "q": "Kees had beloofd cijfers aan te leveren en deed het niet. Het is de eerste keer. Hij zegt: “Ik heb het gewoon vergeten.” Wat doe je?",
     "options": [
      "Een herinnering of vaste plek afspreken en een nieuwe dag",
      "Uitleggen waarom afspraken voor het project zo belangrijk zijn",
      "Zijn teamleider vragen er iets van te zeggen",
      "De cijfers zelf uit het systeem halen en de afspraak laten zitten"
     ],
     "answer": "Een herinnering of vaste plek afspreken en een nieuwe dag",
     "why": "Eén keer vergeten vraagt hulp, geen preek of baas. Doe je het zelf, dan leert Kees dat jij het altijd opvangt."
    },
    {
     "q": "Kees beloofde je iets en haalt voor de tweede keer de afgesproken dag niet. Welke stappen passen nu? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "Zeggen dat hij de afspraak blijkbaar niet belangrijk vindt",
      "Zeggen dat dit de tweede keer is",
      "Vragen wat er telkens in de weg zit",
      "Meteen de directeur op de hoogte brengen",
      "Iets kleiners of een latere dag afspreken"
     ],
     "answers": [
      "Zeggen dat dit de tweede keer is",
      "Vragen wat er telkens in de weg zit",
      "Iets kleiners of een latere dag afspreken"
     ],
     "why": "Het patroon noem je als feit en je zoekt de oorzaak. Een oordeel over zijn inzet of de directeur erbij halen is een sprong."
    },
    {
     "q": "Kees beloofde meetwaarden. Nu heeft hij ze voor de derde keer niet geleverd, ook niet na een nieuwe dag. Wat zeg je tegen hem?",
     "options": [
      "“Ik zeg er niets meer over, maar je teamleider hoort het vanmiddag van mij.”",
      "“Zo zit je het project in de weg en dat weet je zelf ook.”",
      "“Ik ga hiermee naar je teamleider. Dat hoor je eerst van mij.”",
      "“Laat maar, ik zoek iemand anders die de meetwaarden wel levert.”"
     ],
     "answer": "“Ik ga hiermee naar je teamleider. Dat hoor je eerst van mij.”",
     "why": "Achter zijn rug gaan verwoest vertrouwen. Een oordeel over hem helpt niet, en een vervanger zoeken is niet aan jou."
    },
    {
     "q": "Een monteur heeft zijn actie voor jou niet af. Waar bespreek je dat?",
     "options": [
      "In het dagoverleg, zodat de ploeg ervan leert",
      "Apart, onder vier ogen, en op het bord staat dat hij openstaat",
      "In een mail aan de hele ploeg met zijn naam bij de actie",
      "Nergens, want een actie die niet af is, overkomt de beste weleens"
     ],
     "answer": "Apart, onder vier ogen, en op het bord staat dat hij openstaat",
     "why": "Voor de groep gaat hij zijn gezicht redden. Een mail aan allen is openbaar, en zwijgen maakt de afspraak waardeloos."
    },
    {
     "q": "Je sprak dinsdag met een monteur af dat hij iets aan een machine zou nakijken. Hij deed het niet. Hij is twintig jaar ouder dan jij en kent de machine beter. Wat zeg je?",
     "options": [
      "“Sorry dat ik het zeg, het zal aan mij liggen, maar ik wacht op de actie.”",
      "“Met jouw ervaring had ik eerlijk gezegd beter verwacht.”",
      "“We spraken dinsdag af. Wat zie jij aan die machine dat ik niet zag?”",
      "“Ik zeg niets over de afspraak, jij weet vast wat je doet.”"
     ],
     "answer": "“We spraken dinsdag af. Wat zie jij aan die machine dat ik niet zag?”",
     "why": "Sorry zeggen maakt de vraag klein, een verwijt over ervaring kwetst, en zwijgen laat jou zonder gegevens. Een vraag haalt zijn kennis op."
    }
   ],
   "practice": [
    {
     "q": "Ahmed zou je maandag de lijst sturen, voor het eerst te laat. Wat zeg je?",
     "options": [
      "“Ahmed, ik mis de lijst van maandag. Lukt er iets niet?”",
      "“Ahmed, ik had de lijst maandag verwacht. Dat was wel de afspraak.”",
      "“Geen stress, ik kijk of ik de lijst zelf kan maken.”",
      "“Ahmed, zo kan ik niet werken, begrijp je dat?”"
     ],
     "answer": "“Ahmed, ik mis de lijst van maandag. Lukt er iets niet?”",
     "why": "De open vraag maakt het makkelijk om te zeggen wat er speelt. Een verwijt of zelf overnemen sluit dat gesprek af."
    },
    {
     "q": "Ahmed had beloofd je een lijst uit het systeem te geven. Die is er niet. Hij zegt: “De export doet het niet sinds de update.” Wat zeg je nu?",
     "options": [
      "“We spraken maandag af, dat had je toen ook kunnen melden.”",
      "“Dan zoeken we het samen uit. Welke dag kun je dan de lijst hebben?”",
      "“Vervelend voor je, maar de lijst blijft nodig.”",
      "“Dan regel ik de export met ICT en hoef jij niets te doen, ik geef je de lijst.”"
     ],
     "answer": "“Dan zoeken we het samen uit. Welke dag kun je dan de lijst hebben?”",
     "why": "Wat hem tegenhoudt ligt nu op tafel. Een verwijt of alleen de eis herhalen helpt niet, en alles overnemen haalt de afspraak bij hem weg."
    },
    {
     "q": "Iemand levert niet wat hij je beloofde. Koppel de eerste, tweede en derde keer aan de stap die dan past.",
     "kind": "match",
     "pairs": [
      [
       "Eerste keer",
       "Vragen wat er gebeurde en helpen"
      ],
      [
       "Tweede keer",
       "Zeggen dat het vaker gebeurt en iets kleiners afspreken"
      ],
      [
       "Derde keer",
       "Naar zijn teamleider, nadat je het hem hebt gezegd"
      ]
     ],
     "why": "De stap wordt zwaarder als het zich herhaalt. Bij elke stap blijf je bij de feiten."
    },
    {
     "q": "Een collega levert voor de derde keer niet wat hij beloofde, en je gaat ermee naar zijn teamleider. Zet de stappen in de goede volgorde.",
     "kind": "order",
     "items": [
      "Zeg tegen de collega dat je naar zijn teamleider gaat",
      "Vertel de teamleider de feiten, en dat de collega het weet",
      "Laat de teamleider op basis van die feiten kiezen wat er gebeurt"
     ],
     "why": "Hij hoort het eerst. Dan pas de feiten aan de teamleider, en hij beslist over tijd en inzet."
    },
    {
     "q": "Je ziet een monteur aan een draaiende machine werken zonder de beschermkap. Op het actiebord staat al een actie over die kap, met een dag die nog niet voorbij is. Wat doe je?",
     "options": [
      "Meteen de leidinggevende op de vloer erbij halen",
      "Wachten tot de afgesproken dag van die actie voorbij is",
      "De ontbrekende kap in de volgende vergadering over veiligheid noemen",
      "Hem er morgen onder vier ogen op aanspreken"
     ],
     "answer": "Meteen de leidinggevende op de vloer erbij halen",
     "why": "Veiligheid wacht niet op een vuistregel over herhaling. Wachten, vergaderen of tot morgen uitstellen laat het gevaar bestaan."
    }
   ],
   "situation": {
    "scene": "Nu ben je niet de consultant: je bent aanvoerder van je hockeyteam. Wim, twintig jaar ouder dan jij, zou de doelkeeperspullen meenemen. Ze waren er niet, voor het eerst. Na de training staan jullie bij de auto’s.",
    "ask": "Wat zeg je tegen Wim?",
    "model": "“Wim, de keeperspullen waren er vanmiddag niet. Is er iets tussengekomen?” Ik wacht. Vergat hij ze, dan zeg ik: “Kan gebeuren. Zal ik je donderdagavond een berichtje sturen, of zet je ze nu in je kofferbak?”",
    "rubric": [
     "Zegt het vlak, zonder sorry en zonder verwijt",
     "Vraagt wat er in de weg zat",
     "Biedt hulp aan voor de volgende keer"
    ],
    "pushback": {
     "lines": [
      "Ik speel hier al langer dan jij leeft.",
      "Het was toch maar een training?"
     ],
     "model": "Dat klopt, en daarom vraag ik het aan jou: jij weet hoe het hoort. Het was een training, maar de keeper kon niet meedoen. Helpt het als ik donderdag even een berichtje stuur?",
     "rubric": [
      "Erkent zijn ervaring zonder de zaak te laten vallen",
      "Noemt wat het gevolg was",
      "Komt met iets voor de volgende keer"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit wat je anders doet bij de eerste, tweede en derde keer.",
   "terms": [
    {
     "term": "Niet nagekomen afspraak",
     "def": "Wat beloofd was en er op de afgesproken dag niet is."
    },
    {
     "term": "Escaleren",
     "def": "Het naar iemand brengen die kan beslissen, nadat de ander dat van jou hoorde."
    }
   ]
  },
  {
   "id": "perf.conversation.peers",
   "gist": "Zolang jij iedereen achterna zit, hoeft het team het niet: geef het terug en stap terug.",
   "title": "Een team dat elkaar aanspreekt",
   "pre": [
    {
     "q": "Jij herinnert elke week iedereen aan zijn actie, en het werkt. Wat gebeurt er als je vertrekt?",
     "options": [
      "Het team gaat door, want de gewoonte om acties te doen zit er nu in",
      "De acties gaan sneller zonder jouw berichtjes",
      "Waarschijnlijk stopt het, omdat jij de motor was",
      "Iemand in het team neemt je herinneringen meteen over"
     ],
     "answer": "Waarschijnlijk stopt het, omdat jij de motor was",
     "why": "Wie altijd herinnerd wordt, hoeft niet zelf op te letten. Gaat de herinnering weg, dan is er niets voor in de plaats."
    }
   ],
   "parts": [
    {
     "id": "chase",
     "title": "Jij zit iedereen achterna",
     "teach": [
      "In deze les ben je junior Lean-consultant bij een klant. Je begeleidt een team; jij bent niet hun baas en je vertrekt een keer.\n\nZolang jij iedereen achterna zit, hoeft niemand elkaar aan te spreken. Mensen leiden (Teamdynamiek) noemt het als herkenningsteken: alleen de consultant loopt achter gemiste acties aan.",
      "Meestal doe je dit uit goede wil: het moet toch gebeuren. In de praktijk leert het team zo dat jij de afspraken bewaakt. In groepstaken doen mensen vaak minder als niemand hun aandeel ziet. Een naam die iedereen ziet, helpt daartegen."
     ],
     "why": [
      "Een consultant die de motor is, levert een resultaat dat bij zijn vertrek stopt. De klant betaalt juist om het zelf te kunnen.",
      "Als jij altijd vraagt, hoeft de teamleider niet te vragen. Dan blijft de vraag van jou."
     ],
     "simpler": [
      "Denk aan een ouder die elke ochtend de schooltas controleert. Zo leert het kind niet om het zelf te doen.",
      "Denk aan een vriend die steeds de datum van het etentje navraagt. De anderen onthouden het niet meer, want hij doet het."
     ],
     "ask": [
      "r0"
     ]
    },
    {
     "id": "own",
     "title": "Afspraken van het team zelf",
     "teach": [
      "Spreek met de teamleider af dat het team zelf zijn doel en afspraken kiest. Elk stuk krijgt een eigenaar die iedereen ziet, op het bord. De teamleider stelt de vraag, niet jij: “Wie heeft iets dat openstaat, en wat heb je nodig?” Vraagt een teamlid een ander naar zijn actie, laat dat dan gebeuren.",
      "Of teams die elkaar aanspreken ook beter presteren, weten we niet zeker; het onderzoek is dun. Het doel is dat het werk ook loopt zonder jou."
     ],
     "why": [
      "Wat mensen zelf kozen, verdedigen en bewaken ze eerder. Een zichtbare naam maakt stil afhaken moeilijk.",
      "De teamleider is er nog als jij weg bent. Zijn vraag blijft, de jouwe niet."
     ],
     "simpler": [
      "Denk aan een groep vrienden die samen het uitje plant. Ieder kiest een taak en iedereen ziet wie wat doet.",
      "Denk aan een klas die zelf de klassenregels maakt. Ze zeggen elkaar er eerder iets van dan bij regels van de leraar."
     ],
     "ask": [
      "r1",
      "c3"
     ]
    },
    {
     "id": "between",
     "title": "Tussen twee afdelingen",
     "teach": [
      "Twee afdelingen denken allebei dat de ander eigenaar is, bijvoorbeeld van een levering. Zolang niemand het uitspreekt, blijft het liggen.",
      "Stel voor dat de twee teamleiders samen gaan zitten, en vraag: “Van wie is dit stuk, en wat verwacht de ander ervan?” Jij mag de vraag stellen en helpen het op te schrijven. Wie de eigenaar wordt, beslissen zij, of anders hun gezamenlijke baas."
     ],
     "why": [
      "Twee ploegen die elk naar de ander wijzen, hebben meestal allebei een goede reden. Zonder gesprek wint niemand.",
      "Kies jij de eigenaar, dan is het jouw besluit en kan elk van beide het later negeren."
     ],
     "simpler": [
      "Denk aan twee buren met een gedeelde heg. Ieder denkt dat de ander hem snoeit, en hij groeit. Eén gesprek lost het op.",
      "Denk aan twee huisgenoten die samen één koelkast gebruiken. Zolang niemand hardop zegt wie hem schoonmaakt, gebeurt het gewoon niet."
     ],
     "ask": [
      "r2"
     ]
    },
    {
     "id": "mine",
     "title": "Je eigen gemiste afspraak",
     "teach": [
      "Mis jij zelf een afspraak, zeg het dan eerst, voor iedereen die erbij was: “Ik had de lijst vrijdag beloofd. Die is er niet. Dat ligt aan mij, ik heb hem dinsdag.”",
      "Kort: wat je beloofde, dat het er niet is, en wanneer wel. Geen lange excuses. Zo ziet het team dat een gemiste afspraak uitgesproken mag worden."
     ],
     "why": [
      "Wat jij doet met je eigen fout, leert meer dan wat je over die van anderen zegt. Zwijg je erover, dan zwijgen zij ook.",
      "Een lange uitleg klinkt als verdediging. Een korte zin en een nieuwe dag zijn genoeg."
     ],
     "simpler": [
      "Denk aan een coach die te laat is en dat gewoon zegt. Daarna durven de spelers het ook te zeggen.",
      "Denk aan een ouder die een belofte vergat en dat toegeeft. Het kind leert zo dat toegeven niet eng is."
     ],
     "ask": [
      "r3",
      "c2"
     ]
    },
    {
     "id": "back",
     "title": "Een stap terug",
     "teach": [
      "Zet een stap terug: zeg vooraf tegen de teamleider dat je ophoudt met herinneren, en vraag of hij het overneemt. Stop dan echt. Er zal een keer iets blijven liggen. Laat het team dat zelf zien en oplossen. Slaat de teamleider zijn vraag een keer over, stel die dan niet zelf, maar praat onder vier ogen met hem.",
      "Bij gevaar wacht je niet: ga meteen naar de leidinggevende op de vloer. Gevaar betekent dat iemand gewond kan raken. Dreigt er grote schade voor de klant, meld dat dan aan de teamleider. Hoe je de actielijst zelf kort houdt, staat in de les “Acties die echt dicht gaan”."
     ],
     "why": [
      "Zonder een gemiste actie merkt het team niet dat het nu zelf moet kijken. Kleine schade leert meer dan jouw bericht.",
      "Stoppen is geen weglopen als je het aankondigt en iemand het overneemt. Zomaar verdwijnen is dat wel."
     ],
     "simpler": [
      "Denk aan de zijwieltjes van een fiets. Eraf halen geeft een keer een wiebel, en daarna kan het kind het zelf.",
      "Denk aan een ouder die niet meer vraagt of het huiswerk af is. Een keer gaat het mis, en daarna let het kind op."
     ],
     "example": {
      "kind": "faded",
      "text": "Dit voorbeeld is verzonnen. Een montageteam heeft een bord met acties. Jij stuurde elke maandag de herinneringen en bent daarmee gestopt, zoals afgesproken met de teamleider. De actie van Ahmed, een nieuwe sticker op de kar, blijft liggen.",
      "ask": "Wat doe jij, en wat doet de teamleider?",
      "reveal": "Jij zegt niets en wacht. Er is geen gevaar. De teamleider vraagt in het overleg: “Wie heeft iets dat openstaat?” Ahmed noemt het zelf, of een collega vraagt ernaar. Na afloop bespreek je met de teamleider wat goed ging."
     },
     "ask": [
      "c0",
      "c1",
      "r4"
     ],
     "model": {
      "id": "perf.conversation.peers.back",
      "after": 1
     }
    }
   ],
   "said": "Wat je hoort in projecten: “Zolang jij erbij bent, gebeurt het. Daarna weet ik het niet.”",
   "recall": [
    {
     "q": "Je merkt dat een team zijn acties pas oppakt nadat jij een berichtje stuurt. Wat is de beste eerste stap?",
     "options": [
      "Vaker een berichtje sturen, zodat het tempo erin blijft",
      "Een strenger berichtje sturen met de teamleider in kopie",
      "De acties zelf overnemen, dan zijn ze zeker op tijd",
      "Met de teamleider bespreken hoe het team dit zelf bijhoudt"
     ],
     "answer": "Met de teamleider bespreken hoe het team dit zelf bijhoudt",
     "why": "Meer of strenger berichten sturen maakt jou nog meer degene die alles draaiende houdt. Zelf de acties overnemen haalt het werk helemaal bij het team weg."
    },
    {
     "q": "Je wilt dat de mensen in een team elkaar zelf aanspreken op hun afspraken. Wat helpt daarbij? Kies alles wat klopt.",
     "kind": "all",
     "options": [
      "De consultant belt wie achterloopt",
      "Het team kiest zelf de afspraken",
      "Een boete voor wie een afspraak te laat nakomt",
      "Bij elke actie staat zichtbaar een naam",
      "De consultant schrijft de acties voor"
     ],
     "answers": [
      "Het team kiest zelf de afspraken",
      "Bij elke actie staat zichtbaar een naam"
     ],
     "why": "Bel jij of schrijf jij de acties voor, dan blijft het bij jou. Een boete maakt van aanspreken straffen, en dan verzwijgen mensen hun fouten."
    },
    {
     "q": "Planning en magazijn zeggen allebei dat de ander het materiaal uit het contract moet afroepen, dus laten leveren. Er gebeurt niets. Wat doe je?",
     "options": [
      "Zelf kiezen dat het magazijn gaat afroepen, om verder te kunnen",
      "De twee teamleiders samen vragen van wie dit werk is",
      "De regels voor het afroepen mailen naar de betrokkenen",
      "Wachten tot een van de twee afdelingen het afroepen oppakt"
     ],
     "answer": "De twee teamleiders samen vragen van wie dit werk is",
     "why": "Kies jij, dan is het jouw regel. Een mail aan veel mensen leest niemand als de zijne, en bij wachten wordt er niets geleverd."
    },
    {
     "q": "Je beloofde de analyse voor vrijdag en hebt hem niet. Wat zeg je in het overleg?",
     "options": [
      "“De analyse komt eraan, er speelde de laatste tijd veel op het werk.”",
      "“Er zat een probleem in de data van de analyse, daar kon ik niets aan doen.”",
      "“Ik stuur de analyse na, laten we het niet te groot maken.”",
      "“Ik had hem vrijdag beloofd en heb hem niet. Dinsdag staat hij er.”"
     ],
     "answer": "“Ik had hem vrijdag beloofd en heb hem niet. Dinsdag staat hij er.”",
     "why": "Vaag zijn of de data de schuld geven klinkt als uitvlucht. Klein maken leert het team dat een gemiste dag niet telt."
    },
    {
     "q": "Jij en een teamleider spraken af dat hij in zijn weekoverleg zelf vraagt hoe de acties staan. Een week later vergeet hij dat. Wat doe je?",
     "options": [
      "Zelf de vraag stellen, zodat de acties toch doorgaan",
      "In het overleg zeggen dat hij de vraag nu vergeet",
      "Na het overleg met hem bespreken wat in de weg zat",
      "De vraag laten zitten, want het is nu zijn overleg"
     ],
     "answer": "Na het overleg met hem bespreken wat in de weg zat",
     "why": "Spring je in, dan leunt iedereen weer op jou. In het overleg erop wijzen kost hem gezicht, en zwijgen laat hem er alleen mee."
    }
   ],
   "practice": [
    {
     "q": "Je bent bijna klaar bij deze klant. Tot nu toe stuurde jij het team elke week een herinnering aan de acties. De teamleider vraagt: “Jij herinnert ze toch wel weer?” Wat zeg je?",
     "options": [
      "“Ja, dat doe ik, dan kan het team op de wekelijkse herinnering rekenen.”",
      "“Ik wil ermee stoppen. Wil jij in jullie overleg naar de acties vragen?”",
      "“Nee, dat is nu echt niet mijn taak, dat had je moeten weten.”",
      "“Misschien, als ik die week tijd heb voor de acties.”"
     ],
     "answer": "“Ik wil ermee stoppen. Wil jij in jullie overleg naar de acties vragen?”",
     "why": "Zeg je ja, dan blijft het aan jou hangen, ook als je weg bent. Bot weigeren kost goede wil, en bij “misschien” weet niemand waar hij aan toe is."
    },
    {
     "q": "Je stopt met herinneren: het team houdt zijn acties zelf bij op een bord. De teamleider vraagt bezorgd: “En als er dan iets misgaat?” Wat zeg je?",
     "options": [
      "“Dat is dan voor de afdeling zelf, ik ben er tegen die tijd niet meer.”",
      "“Dan neem ik de acties weer over, maak je daar niet druk om.”",
      "“Je ziet het op het bord. Bij gevaar ga ik naar de leidinggevende op de vloer.”",
      "“Dat gaat niet gebeuren, het team kan die acties heus wel dragen en ik zie het wel.”"
     ],
     "answer": "“Je ziet het op het bord. Bij gevaar ga ik naar de leidinggevende op de vloer.”",
     "why": "Wegwuiven of alles beloven lost zijn zorg niet op. Zeg wat hij wel kan zien en wanneer jij toch ingrijpt."
    },
    {
     "q": "Je werkt als consultant met een team en stapt langzaam terug. Koppel wat er gebeurt aan wat jij doet.",
     "kind": "match",
     "pairs": [
      [
       "Acties bewegen pas na jouw bericht",
       "De teamleider voortaan zelf naar de acties laten vragen"
      ],
      [
       "Twee ploegen wijzen naar elkaar over wie iets doet",
       "De twee teamleiders samen laten kiezen wie het doet"
      ],
      [
       "Jij haalt zelf een afspraak niet",
       "Het hardop zeggen en een nieuwe dag noemen"
      ]
     ],
     "why": "Elk geval vraagt iets anders, maar elke keer wordt weer duidelijk van wie het is."
    },
    {
     "q": "Je wilt dat een ploeg elkaar zelf aanspreekt. In het overleg zegt een monteur tegen een ander, over een actie die is blijven liggen: “Jij had dit toch?” Wat doe je?",
     "options": [
      "Ingrijpen en uitleggen hoe je een afspraak netjes navraagt",
      "De vraag zelf overnemen",
      "Na afloop de vrager zeggen dat niet te doen",
      "Even niets doen en de ander laten antwoorden"
     ],
     "answer": "Even niets doen en de ander laten antwoorden",
     "why": "Zo klinkt het als collega’s elkaar aanspreken. Spring je ertussen of verbied je het, dan stoppen ze ermee en ben jij weer de scheidsrechter."
    }
   ],
   "situation": {
    "scene": "Je begeleidt al twee maanden als junior consultant een montageteam. Elke maandag stuur jij de herinneringen. Teamleider Sara zegt: “Fijn dat jij dat doet, ik kom er niet aan toe.” Over zes weken vertrek je.",
    "ask": "Wat zeg je tegen Sara?",
    "model": "“Over zes weken ben ik weg, dus ik wil nu stoppen met herinneren. Wil jij op maandag in het overleg vragen: wat staat open en wat heb je nodig? Ik zit er de eerste weken bij en zeg niets, tenzij er gevaar is. Waar loop jij op vast als je dat wilt doen?”",
    "rubric": [
     "Kondigt aan dat hij stopt en waarom",
     "Laat de teamleider de vraag overnemen",
     "Vraagt wat haar daarbij in de weg zit"
    ],
    "pushback": {
     "lines": [
      "Ik heb daar echt geen tijd voor.",
      "Als jij stopt, gebeurt er niets meer."
     ],
     "model": "Dat de tijd krap is, geloof ik. Het is een vraag van vijf minuten in een overleg dat er al is. Valt er iets stil, dan zie je het op het bord, en daar kunnen we samen over praten zolang ik er nog ben.",
     "rubric": [
      "Erkent dat haar tijd krap is",
      "Maakt de stap klein",
      "Geeft toe dat er iets kan blijven liggen"
     ]
    }
   },
   "sayIt": "Leg in 60 seconden uit waarom een consultant op tijd moet stoppen met herinneren.",
   "terms": [
    {
     "term": "Elkaar aanspreken",
     "def": "Teamleden vragen zelf naar elkaars afspraken."
    },
    {
     "term": "Stap terug",
     "def": "Aangekondigd ophouden met bewaken, zodat het team het overneemt."
    }
   ]
  }
 ]
};
