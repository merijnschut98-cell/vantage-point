// pm.negotiate (Nederlands): onderhandelen en voet bij stuk houden, 4 onderwerpen × 4 niveaus: voorbereiden (belangen, BATNA, het voorbereidingsblad, een zwakkere positie), aan tafel (ankers, concessies, pakketten en MESO’s, harde tactieken), scope, tarief en klanten, en voet bij stuk houden (nee zeggen, assertiviteit, senioren, escaleren).
export default {
  "lessons": [
    {
      "id": "pm.negotiate.interests",
      "gist": "Vraag naar het belang achter een standpunt, want de meeste belangen kun je op meer dan één manier dienen.",
      "title": "Standpunten en belangen",
      "pre": [
        {
          "q": "Twee teamleiders claimen allebei de enige vrije vergaderruimte op donderdagmiddag. Wat vraag je als eerste?",
          "options": [
            "Wie heeft hem het eerst in de agenda gezet?",
            "Waar heeft ieder van hen de ruimte voor nodig?",
            "Voor wie van de twee is het overleg het belangrijkst?",
            "Kan een van de twee ook op een andere middag?"
          ],
          "answer": "Waar heeft ieder van hen de ruimte voor nodig?",
          "why": "Hun behoeften passen misschien gewoon naast elkaar: de een heeft een scherm nodig, de ander een stille plek. Dat weet je pas als je naar het waarom vraagt. Vraag je meteen om een andere middag, dan moet een van de twee wijken terwijl dat misschien niet nodig is."
        }
      ],
      "parts": [
        {
          "id": "position",
          "title": "Standpunt en belang",
          "model": { "id": "pm.negotiate.interests.position", "after": 0 },
          "teach": [
            "Een standpunt is wat iemand zegt te willen: “We moeten het rapport vrijdag hebben”, “De prijs moet 10% omlaag”. Een belang is waarom hij dat wil: een directieoverleg op maandag, een bezuiniging die hij moet laten zien.\n\nRoger Fisher en William Ury noemen hun methode principieel onderhandelen, ook wel de Harvard-methode (Getting to Yes, 1981): wie over standpunten onderhandelt, graaft zich in; wie naar belangen kijkt, ziet ruimte voor opties."
          ],
          "why": [
            "Een eis laat maar twee uitkomsten toe: ja of nee. De behoefte erachter kun je meestal op meerdere manieren dienen, en daar zit de ruimte voor een afspraak."
          ],
          "simpler": [
            "Denk aan kinderen die ruzie maken over de sinaasappel die nog over is. Het dorstige kind wil het sap, het andere kind de schil voor een cake. Wie alleen hoort “ik wil die sinaasappel”, ziet geen uitweg. Wie vraagt waarvoor, kan sap en schil verdelen."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "ask",
          "title": "Vraag naar het waarom",
          "teach": [
            "Vraag waarom, en waarom niet. “Wat levert dat je op?” “Wat gebeurt er als het geen vrijdag wordt?” “Waar maak je je zorgen over?”\n\nLuister naar behoeften als zekerheid, erkenning, grip, geld en tijd. De meeste belangen kun je op meer dan één manier dienen. Schrijf die van de ander op naast die van jezelf."
          ],
          "why": [
            "Een gevraagde reden haalt het gesprek weg van wie gelijk heeft en zet het op wat iemand nodig heeft. Een behoefte kun je op meer manieren dienen dan een eis, en daar zit de ruimte."
          ],
          "simpler": [
            "Denk aan een gast in een restaurant die de soep weigert. Vraag je waarom, dan blijkt de soep te heet of de portie te groot. Dan kun je wachten tot de soep is afgekoeld of kleinere kommetjes brengen. Zonder die vraag houd je alleen het woord nee."
          ],
          "example": {
            "kind": "worked",
            "text": "Bij een netbeheerder (grid operator), het bedrijf dat het regionale stroomnet beheert, wil je dat elke klus twee dagen voor de start op gereedheid wordt gecheckt: zijn vergunningen, materiaal en het schakelplan rond? Het hoofd uitvoering, de baas van de monteursploegen, zegt: “Jouw gereedheidscheck (readiness check) kost bij elke klus een dag extra. Mijn ploegen gaan dat niet doen.”\n\nStap voor stap met het hoofd uitvoering: zijn standpunt over je gereedheidscheck is “geen dag extra”. Vraag naar het belang: “Wat zou die dag je kosten?” Stel dat blijkt dat hij bang is dat ploegen stilzitten en dat planners hen dan de schuld geven.\n\nJouw belang is minder ritten voor niks. Een optie die beide dient: de planners doen de check, en ploegen krijgen alleen klussen die erdoor komen. Stel een pilot voor, een proef van vier weken in één regio, en spreek een eerlijke maatstaf af om hem te beoordelen: het aantal ritten voor niks, ervoor en erna.",
            "split": "Stap voor stap"
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "trade",
          "title": "Ruilen met verschillen",
          "teach": [
            "Gedeelde en verschillende belangen helpen allebei. Gedeeld: jullie willen allebei dat het project slaagt. Verschillend: de een vindt timing het belangrijkst, de ander de kosten.\n\nDoor verschillen kun je ruilen: geef wat voor jou goedkoop is en voor de ander veel waard. Leg meerdere punten tegelijk op tafel, een pakketdeal, zodat wat je op het ene punt geeft, terugkomt op een ander. Eén punt tegelijk maakt van elke stap winnen of verliezen."
          ],
          "why": [
            "Wegen beide kanten dezelfde dingen even zwaar, dan is elke winst het verlies van de ander. Wegen ze verschillend, dan kost een toegeving jou weinig en levert ze de ander veel op."
          ],
          "simpler": [
            "Denk aan huisgenoten die pizza delen. Wie de korstranden laat liggen en wie ze juist lekker vindt, kunnen ruilen: de randenliefhebber krijgt alle randen en de ander alle vulling. Zo eet iedereen meer van wat die graag eet dan bij een gelijke verdeling."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "fair",
          "title": "Een eerlijke maatstaf",
          "teach": [
            "Gebruik een eerlijke maatstaf in plaats van wilskracht: een marktprijs, data uit het verleden, een afgesproken norm. “Wat zou hier redelijk zijn, en hoe kunnen we dat checken?” Dan gaat het gesprek niet meer over wie de sterkste is maar over wat redelijk is, en kunnen beide partijen ja zeggen zonder gezichtsverlies.",
            "Wat je in de praktijk ziet: standpunten die als feit worden gebracht (“Mijn ploegen gaan dat niet doen”), en mensen die al snel het verschil delen omdat dat eerlijk voelt. Dat gaat snel, maar beloont wie het extreemst opende.\n\nDeskundigen verschillen over hoe rationeel dit allemaal is. Chris Voss, oud-gijzelingsonderhandelaar van de FBI (Never Split the Difference, 2016), zegt dat emoties zwaar meewegen: luister eerst en benoem het gevoel. Een scherpe vraag: “Als je precies dit krijgt, wat lost dat dan voor je op?”"
          ],
          "why": [
            "Een getal waarvan beide kanten vinden dat het klopt, hoef je niet te bevechten. Het gesprek gaat dan over de bron van het getal in plaats van over wie sterker is.",
            "Het verschil delen voelt eerlijk en is snel, maar het midden hangt af van de openingsgetallen. Wie extreem opende, trekt het midden naar zich toe."
          ],
          "simpler": [
            "Denk aan buren die ruziën over de hoogte van de heg. Pakken ze de meetlat en het gemeentereglement erbij, dan beslist de regel en niet wie het hardst praat. Zo kan ieder buigen zonder gezichtsverlies.",
            "Denk aan een rommelmarkt waar de verkoper veel te hoog begint en de koper heel laag. Spreken ze af in het midden, dan wint de verkoper alsnog, omdat het midden meeschuift met de openingsprijzen. Het voelt eerlijk, maar het beloont de hoogste opening."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Help me even begrijpen wat daarachter zit. Wat levert vrijdag je op?”",
      "recall": [
        {
          "q": "Bij onderhandelen is een standpunt wat iemand eist, en een belang waarom hij dat wil. Een klant zegt vier dingen tegen je. Waarin hoor je zijn belang?",
          "options": [
            "“De prijs moet 10% omlaag voordat we iets tekenen”",
            "“We moeten het eindrapport vrijdag vóór twaalf uur op ons bureau hebben”",
            "“Vóór de begroting moet de directie een besparing van ons zien”",
            "“Ook de prijs van een tweede fase moet omlaag”"
          ],
          "answer": "“Vóór de begroting moet de directie een besparing van ons zien”",
          "why": "De directie moet een besparing zien: dat is waarom hij aandringt. Daar kun je op meerdere manieren bij helpen, bijvoorbeeld door een deel van het werk naar later te schuiven. De andere drie zinnen zeggen wat hij wil hebben. Daar kun je vooral ja of nee op zeggen."
        },
        {
          "q": "Een inkoper zegt: “Ik wil de levertijd van acht naar zes weken.” Welke reactie brengt het belang erachter het meest waarschijnlijk boven?",
          "options": [
            "“Zes weken is echt niet haalbaar. Kun je met acht weken leven?”",
            "“Wat gebeurt er bij jullie als het geen zes weken wordt?”",
            "“Waarom zou ik zes weken beloven als ik acht kan?”",
            "“Als ik naar zeven weken kom, ben je dan akkoord?”"
          ],
          "answer": "“Wat gebeurt er bij jullie als het geen zes weken wordt?”",
          "why": "Zo vertelt hij misschien dat zijn eigen klant eerder wil starten. Dan kun je ook iets anders bedenken, zoals de helft alvast leveren. Met de andere reacties praat je alleen over het aantal weken, en weet je nog niet waarom hij het vraagt."
        },
        {
          "q": "Jij en een klant onderhandelen. Jij wilt vooral snel beginnen, hij wil vooral een lage prijs. Waarom zijn zulke verschillen nuttig?",
          "options": [
            "Ze laten zien welke kant gelijk heeft en welke kant moet toegeven",
            "Ze maken ruilen mogelijk: geef wat jou weinig kost en de ander veel waard is",
            "Ze geven beide kanten een goede reden om het besluit nog uit te stellen",
            "Ze bewijzen dat de ander onredelijk is in de eisen die hij aan jou blijft stellen"
          ],
          "answer": "Ze maken ruilen mogelijk: geef wat jou weinig kost en de ander veel waard is",
          "why": "Jij kunt iets van de prijs afhalen en hij kan de start vervroegen. Dan krijgt ieder wat voor hem het zwaarst telt. Willen jullie allebei precies hetzelfde, dan verliest de een wat de ander wint."
        },
        {
          "q": "Jij en een klant zijn het oneens over hoeveel dagen een locatieanalyse mag kosten. Welke eerlijke maatstaf beslecht dat?",
          "options": [
            "Wie hoger in rang staat in het project, die beslist",
            "Het verschil tussen beide schattingen in tweeën delen",
            "De werkelijke dagen van drie vergelijkbare analyses vorig jaar",
            "Het aantal dagen dat de klant er in zijn eigen budget voor heeft staan"
          ],
          "answer": "De werkelijke dagen van drie vergelijkbare analyses vorig jaar",
          "why": "Die dagen kunnen jullie allebei nakijken, dus het gaat niet meer om wie het hardst duwt. Beslist de hoogste baas of het budget van de klant, dan voelt een van de twee zich gepasseerd. Het midden is snel gekozen, maar zegt niets over hoeveel werk het is."
        }
      ],
      "practice": [
        {
          "q": "Twee partijen onderhandelen over een opdracht. Welke uitleg hoort bij welk begrip uit zo’n onderhandeling?",
          "kind": "match",
          "pairs": [
            [
              "Standpunt",
              "De eis zoals iemand die uitspreekt"
            ],
            [
              "Belang",
              "De behoefte die achter die eis zit"
            ],
            [
              "Pakketdeal",
              "Meerdere punten tegelijk op tafel om te kunnen ruilen"
            ],
            [
              "Principieel onderhandelen",
              "Naar belangen kijken in plaats van over standpunten vechten"
            ]
          ],
          "why": "Over een eis kun je bijna alleen ja of nee zeggen. Weet je waarom iemand iets wil, dan zijn er vaak meer manieren om hem te helpen. Leg je meerdere punten tegelijk op tafel, dan kan ieder krijgen wat voor hem het zwaarst telt."
        },
        {
          "q": "Je krijgt een eis van de andere kant te horen. Zet je stappen in de volgorde waarin je er een goede afspraak van maakt.",
          "kind": "order",
          "items": [
            "Vragen waarom de ander dit wil",
            "Hun belangen naast de jouwe zetten",
            "Opties bedenken die beide belangen dienen",
            "De keuze toetsen aan een eerlijke maatstaf"
          ],
          "why": "Eerst haal je het belang boven water en leg je de belangen naast elkaar. Met dat overzicht bedenk je opties, en pas daarna beoordeel je ze met een maatstaf die beide kanten kunnen checken."
        }
      ],
      "situation": {
        "scene": "Bij een onderdelenfabrikant weigert de productiemanager volgende week twee operators vrij te maken voor je verbeterworkshop: “Geen sprake van. We lopen achter op de grote vrachtwagenorder.”",
        "ask": "Hoe reageer je?",
        "model": "Ik zou die order serieus nemen en ernaar vragen: “Hoeveel lopen jullie achter, en waar zit het vast?” Zijn belang is op tijd leveren; het mijne is input van de mensen die de lijn kennen. Opties: de workshop in twee kortere sessies nadat de order de deur uit is, of operators uit de ploeg die niet op die order zit. Ik zou vragen wat voor hem beter werkt.",
        "rubric": [
          "Vraagt naar het belang achter zijn weigering",
          "Benoemt beide belangen",
          "Biedt opties die beide dienen, en laat hem kiezen"
        ],
        "pushback": {
          "lines": [
            "Ik heb geen opties nodig. Ik heb iedereen aan de lijn nodig tot deze order de deur uit is. Punt.",
            "Elke consultant vindt zijn workshop belangrijk. Waarom zou die van jou voor een klant gaan?"
          ],
          "model": "Terecht, de klant gaat voor, en ik wil die order niet in gevaar brengen. Ik heb wel twee mensen nodig die de lijn kennen, anders krijg je adviezen die niet passen. Wanneer verwacht je dat de order de deur uit is? Dan plan ik de workshop in de eerste twee dagen daarna, en houd ik hem op twee uur.",
          "rubric": [
            "Erkent dat de order voorgaat",
            "Herhaalt waarom operators nodig zijn voor een bruikbaar resultaat",
            "Stelt een concreet moment na de order voor, kort gehouden"
          ]
        }
      },
      "sayIt": "Leg een collega in 60 seconden het verschil uit tussen een standpunt en een belang, met een voorbeeld van een klant.",
      "terms": [
        {
          "term": "Standpunt",
          "def": "Wat iemand zegt te willen of te vinden. Bij onderhandelen: een eis die je alleen kunt accepteren of weigeren."
        },
        {
          "term": "Belang",
          "def": "Waarom iemand het wil: de behoefte achter het standpunt."
        },
        {
          "term": "Eerlijke maatstaf",
          "def": "Een meetlat die beide partijen kunnen checken, zoals marktprijzen of data uit het verleden."
        },
        {
          "term": "Principieel onderhandelen",
          "def": "De methode van Fisher en Ury (Harvard-methode): mens en probleem scheiden, naar belangen kijken, opties bedenken, eerlijke maatstaven gebruiken."
        },
        {
          "term": "Pakketdeal",
          "def": "Meerdere punten samen onderhandelen, zodat je wat je op het ene punt geeft kunt ruilen tegen winst op een ander."
        }
      ]
    },
    {
      "id": "pm.negotiate.batna",
      "gist": "Je BATNA, wat je doet als je wegloopt, bepaalt je ondergrens; bij verder gelijke voorwaarden sla je een bod eronder af.",
      "title": "Jouw alternatief en dat van hen",
      "pre": [
        {
          "q": "Je collega vraagt: “Wat is je BATNA voor dit gesprek?” Wat bedoelt hij?",
          "hint": "Bedenk waar je kracht in een onderhandeling vandaan komt.",
          "options": [
            "Je openingsbod, het eerste getal dat je op tafel legt",
            "Wat je echt gaat doen als jullie er niet uitkomen",
            "De laagste prijs die je in deze deal van de andere partij accepteert",
            "Het budget van de andere partij, voor zover je dat hebt kunnen achterhalen"
          ],
          "answer": "Wat je echt gaat doen als jullie er niet uitkomen",
          "why": "BATNA staat voor Best Alternative To a Negotiated Agreement: je beste andere keuze als er geen afspraak komt. Heb je al een andere klus, dan hoef je een slecht bod niet te accepteren. Heb je niets, dan sta je zwakker. Weet dit dus voordat je gaat praten."
        }
      ],
      "parts": [
        {
          "id": "walkaway",
          "title": "Je alternatief en ondergrens",
          "teach": [
            "BATNA staat voor Best Alternative To a Negotiated Agreement, het beste alternatief zonder akkoord (Fisher en Ury, Getting to Yes, 1981). Het is wat je echt gaat doen als je wegloopt. Je BATNA, niet je wensen, bepaalt hoe sterk je staat.\n\nMet een goed alternatief kun je rustig nee zeggen. Met een slecht alternatief maak je dat eerst beter, voordat je gaat onderhandelen.",
            "Je ondergrens (walk-away point, of reservation point) is de slechtste deal die je nog accepteert, en die volgt uit je BATNA.\n\nStel dat een klant €950 per dag biedt, en je hebt voor dezelfde dagen een vast aanbod elders van €1.000 per dag. Als verder alles gelijk is, sta je er met minder dan €1.000 slechter voor. Bepaal dit vóór het gesprek, niet tijdens."
          ],
          "why": [
            "Wat je kunt doen zonder deal bepaalt wat een deal minimaal moet opleveren. Een wens zegt niets over wat jou als alternatief rest als het niet lukt.",
            "Elke deal onder je alternatief maakt je slechter af dan weglopen. Daarom volgt je ondergrens uit je BATNA en bepaal je die vooraf, voordat de druk van het gesprek meespeelt."
          ],
          "simpler": [
            "Denk aan iemand die een huis wil kopen en in de buurt nog een ander huis kan krijgen. Dat andere huis maakt het rustig nee zeggen mogelijk tegen een te dure prijs. Wie geen ander huis heeft, moet vaak genoegen nemen met wat er ligt.",
            "Denk aan een marktkraam met tomaten waarvan de prijs bij de kraam ernaast al bekend is. Onder die prijs gaan de tomaten niet over de toonbank, ook niet als de klant aandringt. De grens ligt dus vast vóórdat er klanten komen."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "theirs",
          "title": "Het alternatief van de ander",
          "model": { "id": "pm.negotiate.batna.theirs", "after": 0 },
          "teach": [
            "Schat ook die van hen in. Wat gebeurt er met hen zonder deal: een andere leverancier, het zelf doen, wachten?\n\nDe ruimte tussen jouw ondergrens en die van hen is de ZOPA, de zone waarin een akkoord mogelijk is. Is die er niet, dan maakt geen enkele slimme formulering een deal; verander dan wat er op tafel ligt."
          ],
          "why": [
            "Een deal kan alleen lukken als er een prijs bestaat waarbij beide kanten beter af zijn dan zonder deal. Overlappen die twee grenzen niet, dan is er niets om over te onderhandelen."
          ],
          "simpler": [
            "Denk aan iemand die een fiets verkoopt en voor zichzelf het minimum vastlegt. De koper kan maar tot een bepaald bedrag meegaan. Ligt het minimum van de verkoper boven het maximum van de koper, dan heeft praten geen zin meer."
          ],
          "ask": [
            "r0",
            "r1",
            "c0"
          ]
        },
        {
          "id": "improve",
          "title": "Je alternatief verbeteren",
          "teach": [
            "Bluf niet met een alternatief dat je niet hebt. Noem een echt alternatief rustig, als informatie, niet als dreigement: “Als we hier niet uitkomen, doen we het volgend jaar.” En werk op de achtergrond aan je BATNA: een tweede echte optie is het sterkste middel dat je hebt."
          ],
          "why": [
            "Een bluf kan worden doorzien, en dan verlies je geloofwaardigheid. Een echte tweede optie bestaat ook zonder dat je ermee schermt, en geeft je rust om nee te zeggen."
          ],
          "simpler": [
            "Denk aan een sollicitant die al een aanbod van een andere werkgever heeft. Die kan rustig onderhandelen over het salaris bij de baan die nu op tafel ligt. Wie alleen zegt dat er nog meer aanbiedingen zijn, wordt bij een doorvraagje betrapt en staat zwakker dan voorheen."
          ],
          "example": {
            "kind": "worked",
            "text": "Een onderdelenfabrikant koopt gecoate beugels bij één leverancier, en die kondigt een prijsverhoging van 12% aan. Een tweede leverancier heeft een prijs geoffreerd van 4% boven de huidige, maar heeft 10 weken nodig om de onderdelen te kwalificeren. Zelf coaten kan niet.\n\nStap voor stap: Je BATNA is overstappen naar de tweede leverancier na 10 weken kwalificatie. Die van hen is jouw volume kwijtraken.\n\nStart de kwalificatie van de tweede leverancier nu al: dat verbetert je alternatief, hoe het ook loopt. Onderhandel dan met je huidige leverancier: vraag wat achter de 12% zit (energie, grondstof?) en stel bijvoorbeeld 4% nu voor, met een indexclausule (index clause): een regel in het contract die een deel van de prijs laat meebewegen met een gepubliceerde energieprijsindex. Je ondergrens ligt rond de 4% van de tweede leverancier plus de kosten van het kwalificeren.",
            "split": "Start de kwalificatie van"
          },
          "ask": [
            "r3"
          ]
        },
        {
          "id": "costs",
          "title": "Overstapkosten en valkuilen",
          "teach": [
            "Overstapkosten zijn wat het een partij kost om van partner te wisselen: tijd, inwerken, en bij onderdelen vaak kwalificatie, het testen en goedkeuren van onderdelen van een nieuwe leverancier voordat ze gebruikt mogen worden. Hoge overstapkosten maken een alternatief zwakker, hoe stoer er ook gepraat wordt.\n\nVeelgemaakte fout: je eigen BATNA overschatten, of vergeten wat het kost om er te komen. Moet je hem noemen? Gangbaar advies: een sterke rustig laten zien, een zwakke voor je houden. Scherpe vraag: “Wat doen we maandag echt als ze nee zeggen?”"
          ],
          "why": [
            "Wisselen van partner kost tijd en zorg, en die kosten blijven nodig ook als de nieuwe partij beter is. Daardoor is een alternatief dat op papier bestaat vaak minder waard dan het klinkt."
          ],
          "simpler": [
            "Denk aan overstappen naar een andere internetprovider. Het abonnement is goedkoper, maar de aansluitkosten, het wachten op de monteur en de nieuwe router kosten ook. Wie dat vergeet, denkt dat het alternatief veel beter is dan het in werkelijkheid is."
          ],
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Voordat we naar binnen gaan: wat doen we als ze nee zeggen?”",
      "recall": [
        {
          "q": "Je collega zegt vóór een prijsgesprek: “Laten we hopen dat er een ZOPA is.” Wat bedoelt hij met ZOPA?",
          "hint": "Bedenk wat waar moet zijn voordat jullie allebei willen tekenen.",
          "options": [
            "Je openingsbod min je eigen ondergrens, uitgedrukt in euro’s",
            "Het bereik tussen jouw ondergrens en die van de andere partij",
            "Het gemiddelde van beide openingsbiedingen, waar de meeste deals op uitkomen",
            "De tijd die nog over is tot de deadline die beide kanten afspraken"
          ],
          "answer": "Het bereik tussen jouw ondergrens en die van de andere partij",
          "why": "Elke deal daarbinnen is voor beide partijen beter dan weglopen. Daarbuiten is één partij beter af zonder deal."
        },
        {
          "q": "Je bent zelfstandig consultant. Je opent op €1.250 per dag, maar het laagste dagtarief dat je accepteert is €900. Het hoogste tarief dat de klant wil betalen, wat jij niet weet, is €1.050. Hoe breed is de zone waarin een akkoord mogelijk is, in euro per dag?",
          "options": [
            "€75 per dag",
            "€150 per dag",
            "€200 per dag",
            "€350 per dag"
          ],
          "answer": "€150 per dag",
          "hint": "Bepaal eerst welke van de drie bedragen grenzen zijn en welk bedrag je alleen vraagt.",
          "why": "De zone loopt van de ene ondergrens tot de andere: €1.050 − €900 = €150 per dag. Je openingstarief is wat je vraagt, geen grens."
        },
        {
          "q": "Je hebt een vast aanbod om dezelfde dagen voor een andere klant te werken voor €1.100 per dag. Klant A biedt €1.040 per dag. Ga ervan uit dat de twee klussen verder in alles gelijk zijn: reistijd, hoe leuk het werk is, de relatie. Wat doe je?",
          "options": [
            "Accepteren: een deal is uiteindelijk beter dan helemaal geen deal",
            "Afslaan of omhoog onderhandelen: het ligt onder je alternatief",
            "Nu accepteren en de klant volgend jaar om een hoger tarief vragen",
            "Het verschil delen op €1.070, zodat beide kanten wat toegeven"
          ],
          "answer": "Afslaan of omhoog onderhandelen: het ligt onder je alternatief",
          "why": "Met verder alles gelijk sta je er met €1.040 slechter voor dan met je alternatief van €1.100. Je BATNA bepaalt je ondergrens."
        },
        {
          "q": "Je gaat over een paar weken met een klant onderhandelen. Je alternatief is zwak: komen jullie er niet uit, dan heb je geen ander werk. Wat doe je tot die tijd het best?",
          "options": [
            "Je alternatief verzwijgen, en met een hoog bedrag openen",
            "Laten vallen dat een andere klant ook belangstelling heeft",
            "Een tweede echte klus zoeken die ook door kan gaan",
            "Vast bepalen welk bod van de klant je nog aanneemt"
          ],
          "answer": "Een tweede echte klus zoeken die ook door kan gaan",
          "why": "Heb je echt een andere klus achter de hand, dan kun je rustig nee zeggen tegen een slecht bod. Je ondergrens kennen is ook nodig, maar maakt je niet sterker. En verzin je een klant, dan hoeft de ander maar één keer door te vragen."
        },
        {
          "q": "Je levert onderdelen voor machines. De inkoper van een klant dreigt: “Dan stappen we volgende maand over naar de concurrent.” Wat zegt het meest over hoe sterk dat dreigement is?",
          "options": [
            "Of de concurrent een lagere prijs heeft geboden",
            "Of de inkoper al eerder met overstappen heeft gedreigd",
            "Of de klant nieuwe onderdelen eerst maandenlang moet testen",
            "Of de inkoper zelf over de overstap mag beslissen"
          ],
          "answer": "Of de klant nieuwe onderdelen eerst maandenlang moet testen",
          "why": "Een lagere prijs klinkt sterk, maar kost overstappen maanden testen en goedkeuren, dan lukt het volgende maand niet. Die overstapkosten maken zijn alternatief zwakker, hoe stoer het ook klinkt. Vraag er dus rustig naar: “Hoelang duurt zo’n goedkeuring bij jullie?”"
        }
      ],
      "practice": [
        {
          "q": "Je bereidt een onderhandeling voor. Zet de stappen in de volgorde waarin je ze zet.",
          "kind": "order",
          "items": [
            "Bepalen wat je doet als je wegloopt",
            "Je ondergrens uit dat alternatief halen",
            "Inschatten wat de ander doet zonder deal",
            "Kijken of er ruimte tussen beide grenzen is"
          ],
          "why": "Je ondergrens komt uit je eigen alternatief, dus dat gaat eerst. Pas met de grens van de ander erbij zie je of er een zone is waarin een akkoord kan."
        },
        {
          "q": "Je bereidt een onderhandeling over je prijs voor. Welke uitleg hoort bij welk begrip?",
          "kind": "match",
          "pairs": [
            [
              "BATNA",
              "Wat je doet als je wegloopt"
            ],
            [
              "Ondergrens",
              "De slechtste deal die je nog accepteert"
            ],
            [
              "ZOPA",
              "De ruimte waarin een akkoord mogelijk is"
            ],
            [
              "Overstapkosten",
              "Wat het kost om van partner te wisselen"
            ]
          ],
          "why": "Je begint bij wat je doet als het niets wordt. Daaruit weet je wat je minstens moet krijgen. Ligt het hoogste bedrag van de klant daarboven, dan is er ruimte voor een akkoord. Kost overstappen hem veel tijd en geld, dan kan hij minder makkelijk weglopen dan hij zegt."
        }
      ],
      "situation": {
        "scene": "Je engagement manager, de manager bij jouw bureau die verantwoordelijk is voor deze klant, vertelt dat de klant 15% korting wil op het tarief voor de volgende fase, “anders gaan ze ergens anders heen”. Het gesprek met de klant is donderdag. Jij weet dat het team van de klant afhankelijk is van jullie datamodel, en dat een ander bureau zo’n drie maanden nodig heeft om het opnieuw te bouwen.",
        "ask": "Wat adviseer je je engagement manager?",
        "model": "Ik zou zeggen dat hun alternatief zwakker is dan het klinkt: overstappen kost ze ongeveer drie maanden. Dus we hoeven de 15% niet meteen te accepteren. Ik zou vragen wat erachter zit, misschien een budgetplafond, en een ruil aanbieden: een lager tarief voor een kleinere scope, of hetzelfde tarief met een overdracht van het model, zodat ze minder van ons afhangen. En we moeten vóór het gesprek onze eigen ondergrens afspreken.",
        "rubric": [
          "Schat het alternatief van de klant realistisch in",
          "Vraagt naar het belang achter de eis",
          "Stelt een ruil voor en een vooraf bepaalde ondergrens"
        ],
        "pushback": {
          "lines": [
            "Je bent junior, je ziet niet hoe snel klanten weglopen. Ik geef liever wat toe dan dat ik de klant kwijtraak.",
            "En over hun overstapkosten beginnen klinkt alsof we ze gijzelen."
          ],
          "model": "Jij kent deze klant veel beter dan ik, en ik wil de klant ook niet kwijt. Ik zeg niet dat we weigeren; ik zeg dat 15% voor hetzelfde werk niet onze enige zet is. Over overstapkosten beginnen we ook niet tegen hen. We vragen wat het budget is en bieden een kleinere scope. Zullen we vóór het gesprek van donderdag ons laagste getal afspreken?",
          "rubric": [
            "Erkent het risico de klant te verliezen en zijn ervaring",
            "Herhaalt dat korting zonder meer niet de enige optie is",
            "Stelt voor de ondergrens vóór het gesprek af te spreken"
          ]
        }
      },
      "sayIt": "Leg een collega in 60 seconden uit wat een BATNA is, en waarom je de jouwe moet kennen voordat een onderhandeling begint.",
      "terms": [
        {
          "term": "BATNA",
          "def": "Best Alternative To a Negotiated Agreement: wat je echt gaat doen zonder deal."
        },
        {
          "term": "Ondergrens",
          "def": "De slechtste deal die je nog accepteert; die volgt uit je BATNA."
        },
        {
          "term": "ZOPA",
          "def": "Zone of possible agreement: de ruimte tussen de ondergrenzen van beide partijen."
        },
        {
          "term": "Overstapkosten",
          "def": "Wat het kost om van leverancier of partner te wisselen: tijd, inwerken, kwalificatie, gemiste productie."
        },
        {
          "term": "Kwalificatie",
          "def": "Het testen en goedkeuren van de onderdelen of het proces van een nieuwe leverancier voordat ze in productie gebruikt mogen worden."
        }
      ]
    },
    {
      "id": "pm.negotiate.prepare",
      "gist": "Een voorbereidingsblad heeft per kant vijf regels: onderhandelpunten, prioriteiten, BATNA, ondergrens en streefpunt; die van de ander schat je.",
      "title": "Een voorbereidingsblad dat standhoudt",
      "pre": [
        {
          "q": "Je hebt 30 minuten om een prijsgesprek met een klant voor te bereiden. Welke stap levert het meest op?",
          "options": [
            "Elk onderhandelpunt opschrijven, wat het jou waard is en wat het de ander waard kan zijn",
            "Woord voor woord de openingszin uitschrijven die je straks in het gesprek zelf wilt gebruiken",
            "Een tegenargument oefenen voor elk bezwaar dat je maar kunt bedenken",
            "De loopbaan, het netwerk en de hobby’s van de manager bij de klant online opzoeken"
          ],
          "answer": "Elk onderhandelpunt opschrijven, wat het jou waard is en wat het de ander waard kan zijn",
          "why": "De meeste fouten in een onderhandeling ontstaan vóór het gesprek. Een lijst met punten en prioriteiten voor beide kanten laat zien waar je kunt ruilen; een script of een lijst weerleggingen doet dat niet."
        }
      ],
      "parts": [
        {
          "id": "sheet",
          "title": "Het voorbereidingsblad",
          "model": { "id": "pm.negotiate.prepare.sheet", "after": 1 },
          "teach": [
            "Op dit niveau bereid je voor op papier, niet in je hoofd. Deepak Malhotra en Max Bazerman (Negotiation Genius, 2007) stellen dat veel fouten vóór het gesprek ontstaan: mensen bereiden hun eigen verhaal voor en gokken naar dat van de ander.\n\nEen voorbereidingsblad heeft per kant vijf regels: de onderhandelpunten (issues), de prioriteiten, de BATNA, de ondergrens en het streefpunt (target point), de uitkomst waar je op mikt. Vul de kant van de ander in als schatting, en markeer wat je nog moet uitzoeken.",
            "Onderhandelpunten zijn de losse dingen waarover je afspraken kunt maken: tarief, dagen, startdatum, scope, betaaltermijn, wie de data aanlevert. Zet ze allemaal op een rij, niet alleen de prijs.\n\nRangschik ze dan: welke drie zijn voor jou het belangrijkst, en welke denk je voor hen? Waar de volgorde verschilt, kun je later ruilen. Waar die gelijk is, verwacht je een stevig gesprek en bereid je een eerlijke maatstaf voor, een meetlat die beide partijen kunnen checken."
          ],
          "why": [
            "Wie alleen het eigen verhaal voorbereidt, gokt op de rest. Een vaste vorm met dezelfde regels voor beide kanten dwingt je na te denken over wat de ander wil en wat jij nog niet weet.",
            "Verschillen in volgorde laten zien waar de ene kant weinig opgeeft en de ander veel wint. Alleen op de prijs letten verbergt die ruilmogelijkheden."
          ],
          "simpler": [
            "Denk aan een kok die voor gasten een menu opschrijft. Wie alleen de eigen favoriete gerechten noteert, vergeet dat de gasten misschien allergisch zijn. Een lijst met wensen van beide kanten voorkomt dat je op de verkeerde dingen inzet.",
            "Denk aan vrienden die samen een weekend plannen. De ene vindt het hotel belangrijk, de andere het eten. Weten ze dat van elkaar, dan kiest ieder de favoriete post en geeft toe op het andere punt. Zonder lijst bakkeleien ze over alles tegelijk."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "target",
          "title": "Streefpunt en ondergrens",
          "teach": [
            "Houd je streefpunt los van je ondergrens. Het streefpunt is ambitieus maar verdedigbaar; de ondergrens volgt uit je BATNA.\n\nAdam Galinsky, Thomas Mussweiler en Victoria Medvec (2002) vonden dat onderhandelaars die hun streefpunt voor ogen hielden betere deals sloten dan wie zich op de ondergrens richtte, al waren ze achteraf minder tevreden. Schrijf beide getallen op, elk met de reden erbij, zodat geen van beide tijdens het gesprek wegzakt."
          ],
          "why": [
            "Wie zich op de eigen ondergrens richt, mikt laag en komt daar meestal ook uit. Een streefpunt trekt het gesprek omhoog, terwijl de opgeschreven ondergrens je beschermt tegen een slecht akkoord."
          ],
          "simpler": [
            "Denk aan een hoogspringer die de lat op een uitdagende hoogte zet. Wie alleen mikt op het laagste niveau dat nog mag, haalt zelden een hoge sprong. Het opgeschreven minimum is het vangnet, het streefpunt de lat zelf."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "investigate",
          "title": "Onderzoekend onderhandelen",
          "teach": [
            "Onderzoekend onderhandelen, de term van Malhotra en Bazerman (investigative negotiation), betekent dat je het gesprek ziet als feiten verzamelen. Bereid vragen voor, niet alleen argumenten: wat beperkt hen (een budgetcyclus, een inkoopregel, een baas), wat kost een nee hen, en wat moeten ze achteraf aan hun eigen manager melden?\n\nZet ook op een rij wat jij kunt geven dat voor jou goedkoop is en voor hen nuttig: een korter rapport, een overdracht aan hun planner, een flexibele start."
          ],
          "why": [
            "Een argument verdedigt wat je al weet, een vraag haalt op wat je nog niet weet. Beperkingen van de ander zijn meestal onzichtbaar, en pas als je ze kent kun je een voorstel doen dat past."
          ],
          "simpler": [
            "Denk aan een kapper die vooraf vraagt hoe je haar normaal valt en waarvoor je het kapsel wilt. Pas daarna pakt de kapper de schaar. Die vragen voorkomen een knip die mooi is maar niet past bij wat je nodig had."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "pie",
          "title": "Valkuilen: de vaste taart",
          "teach": [
            "Wat je ziet: een blad met alleen het tarief erop, of een streefpunt dat niemand opschreef. Een andere valkuil is vaste-taartdenken (fixed-pie belief): de aanname dat wat de een wint, de ander verliest. Leigh Thompson en Reid Hastie (1990) vonden dat de meeste onderhandelaars zo beginnen, en daardoor ruilmogelijkheden missen.\n\nDeskundigen verschillen over hoeveel je moet uitschrijven; de meesten raden vragen en opties aan, geen tekst. Een scherpe vraag voor je naar binnen gaat: “Wat weten we nog niet over hen?”"
          ],
          "why": [
            "Wie denkt dat de taart vastligt, zoekt niet naar ruilen en mist dus de afspraken waar beide kanten beter van worden. Het is een aanname die zich als feit gedraagt, omdat je die niet toetst."
          ],
          "simpler": [
            "Denk aan kinderen die een zak snoep verdelen en elk denken dat wat de ander krijgt van henzelf afgaat. Ze letten alleen op aantallen. Vraag je wat ze lekker vinden, dan blijkt dat sommigen de dropjes willen en anderen de gummies."
          ],
          "example": {
            "kind": "faded",
            "text": "Jouw bureau gaat met een zuivelfabriek onderhandelen over de volgende fase: ongeveer 30 dagen verbeterwerk. Je ondergrens is €1.050 per dag en je streefpunt €1.200. Hun budget ken je niet. Je hebt gehoord dat ze resultaat nodig hebben vóór de zomerstop, en dat hun inkoopafdeling een regel heeft: voor elk contract boven €30.000 zijn drie offertes nodig.",
            "ask": "Wat zet je op je voorbereidingsblad?",
            "reveal": "Onderhandelpunten: dagtarief, aantal dagen, startdatum, scope, betaaltermijn. Jouw prioriteiten: tarief en scope. Die van hen, waarschijnlijk: resultaat vóór de stop, en onder de inkoopregel blijven.\n\nDat verschil geeft ruimte: een eerste fase net onder €30.000 die vóór de stop oplevert, met de rest als tweede fase. Vragen om voor te bereiden: “Wat moet er klaar zijn vóór de stop?” en “Hoe werkt de regel van drie offertes bij een vervolg?” Schrijf streefpunt en ondergrens op, elk met de reden."
          },
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Laten we eerst hun kant van het blad invullen, voordat we over de onze praten.”",
      "recall": [
        {
          "q": "Je vult je voorbereidingsblad voor een tariefgesprek in. Welk getal hoort op de regel voor je ondergrens?",
          "options": [
            "Het getal waarmee je opent, zodat je ruimte hebt om toe te geven",
            "Het hoogste tarief dat de klant volgens jou nog accepteert",
            "Het gemiddelde van wat jij en de klant verwachten",
            "De slechtste deal die je nog beter vindt dan weglopen"
          ],
          "answer": "De slechtste deal die je nog beter vindt dan weglopen",
          "why": "De ondergrens volgt uit je alternatief. Je mikt op het streefpunt en weigert alles onder de ondergrens. Je openingsbod is weer een derde getal."
        },
        {
          "q": "Je gaat onderhandelen over prijs, startdatum en rapport. Vooraf zet je die punten op volgorde van belang, voor jezelf en voor de klant. Wat levert dat je op?",
          "options": [
            "Je ziet wat je kunt ruilen: wat jou weinig uitmaakt, kan hem veel waard zijn",
            "Je kunt openen met het punt dat jou het minst kan schelen en de rest voor later bewaren",
            "Je laat de lijst zien aan inkoop, die leveranciers vaak om een gerangschikte lijst vraagt",
            "Je weet welke punten je laat vallen als de ander ze laag rangschikt"
          ],
          "answer": "Je ziet wat je kunt ruilen: wat jou weinig uitmaakt, kan hem veel waard zijn",
          "why": "Is een vroege start voor hem belangrijk en voor jou niet, dan geef je die en vraag je er iets op de prijs voor terug. Staat de prijs bij jullie allebei bovenaan, dan weet je dat het daarover lastig wordt. Laat de lijst niet zien, want dan weet hij waar hij kan drukken."
        },
        {
          "q": "Je collega bereidt een gesprek met een klant voor over de levertijd en de prijs. Hij zegt: “Elke euro die zij binnenhalen, kost ons een euro.” Welke denkfout maakt hij?",
          "options": [
            "Hij gaat ervan uit dat een deal in één gesprek rond moet komen",
            "Hij gaat ervan uit dat de klant de levertijd belangrijker vindt dan de prijs",
            "Hij ziet niet dat ruilen tussen die twee punten beide kanten beter kan maken",
            "Hij gaat ervan uit dat het eerste bod de uiteindelijke prijs al vastlegt"
          ],
          "answer": "Hij ziet niet dat ruilen tussen die twee punten beide kanten beter kan maken",
          "why": "Dit heet denken in een vaste taart: wat de een krijgt, is de ander kwijt. Maar sneller leveren kost jou misschien weinig en is de klant veel waard. Dan betaalt hij er graag iets voor, en zijn jullie allebei beter af dan zonder ruil."
        },
        {
          "q": "Je onderhandelt met inkoop over een verlenging. Je wilt begrijpen wat er aan hun kant speelt, en niet alleen hun standpunt testen. Welke vraag past daarbij?",
          "options": [
            "“Is dit echt de beste prijs die jullie ons voor deze klus kunnen geven?”",
            "“Hoe lang blijft deze prijs voor ons staan?”",
            "“Kun je bevestigen dat je hier budget voor hebt?”",
            "“Wat moet je na dit gesprek aan je manager melden?”"
          ],
          "answer": "“Wat moet je na dit gesprek aan je manager melden?”",
          "why": "Misschien moet hij kunnen laten zien dat hij iets bespaard heeft. Weet je dat, dan kun je hem daarbij helpen, bijvoorbeeld met een lager totaal voor minder werk. De andere vragen gaan alleen over de prijs, en daar zegt hij snel ja of nee op."
        }
      ],
      "practice": [
        {
          "q": "Voor een onderhandeling vul je een blad in met vier regels. Wat hoort er op elke regel?",
          "kind": "match",
          "pairs": [
            [
              "Onderhandelpunten",
              "De losse dingen waarover je afspraken kunt maken"
            ],
            [
              "Streefpunt",
              "De ambitieuze maar verdedigbare uitkomst waar je op mikt"
            ],
            [
              "Ondergrens",
              "De slechtste deal die je nog accepteert"
            ],
            [
              "BATNA",
              "Wat je doet als je wegloopt"
            ]
          ],
          "why": "Elke regel zegt iets anders: de punten zijn waarover je praat, het streefpunt waar je heen wilt, de ondergrens waar je stopt en je BATNA wat je dan doet."
        },
        {
          "q": "Je bereidt een onderhandeling voor. Je zoekt iets wat je kunt weggeven: het moet jou weinig kosten en de klant veel waard zijn. Wat is daarvoor geschikt? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Akkoord gaan met minder dan je laagste prijs",
            "Een korter eindrapport, omdat zij weinig tijd hebben",
            "De startdatum aanpassen aan hun drukke weken",
            "Een paar extra dagen werken zonder rekening",
            "Hun planner een uur uitleggen hoe je planning werkt"
          ],
          "answers": [
            "Een korter eindrapport, omdat zij weinig tijd hebben",
            "De startdatum aanpassen aan hun drukke weken",
            "Hun planner een uur uitleggen hoe je planning werkt"
          ],
          "why": "Een korter rapport scheelt jou zelfs werk, en een uur uitleg of een andere startdatum kost je weinig. De klant is er wel echt mee geholpen, dus je kunt er iets voor terugvragen. Gratis dagen en een prijs onder je grens kosten jou meteen geld."
        }
      ],
      "situation": {
        "scene": "Morgen hebben jij en je engagement manager, de manager bij jouw bureau die verantwoordelijk is voor deze klant, een gesprek met een verpakkingsfabriek over een tweede project. Ze vraagt je het voor te bereiden. Tot nu toe heb je alleen het tarief dat je wilt.",
        "ask": "Wat zet je op het blad?",
        "model": "Beide kanten, elk vijf regels: onderhandelpunten, prioriteiten, BATNA, ondergrens en streefpunt. Voor ons: tarief, dagen, start, scope; ondergrens €1.050 en streefpunt €1.200 per dag, elk met de reden. Voor hen, als schatting: ze willen starten voordat de nieuwe lijn draait, en ze hebben een ander bureau in beeld. Plus drie vragen: wat begrenst hun budget, wat moet eerst klaar zijn, en wie tekent er nog meer?",
        "rubric": [
          "Vult beide kanten in, de andere kant als schatting",
          "Schrijft streefpunt en ondergrens op met redenen",
          "Bereidt vragen voor over hun beperkingen"
        ],
        "pushback": {
          "lines": [
            "Vijf regels per kant? We hebben al eerder met deze klant gewerkt. Neem gewoon het tarief mee, dan zien we wel.",
            "Hun BATNA raden is zonde van de tijd. We kunnen die toch niet weten."
          ],
          "model": "Klopt, jij kent ze goed, en daarom wil ik juist jouw kijk op hun kant. Tien minuten is genoeg. Hun BATNA weten we niet, maar een schatting vertelt ons welke vragen we moeten stellen. En zonder opgeschreven streefpunt zakt ons tarief meestal weg tijdens het gesprek. Zal ik je vanavond de opzet sturen, zodat jij hem kunt verbeteren?",
          "rubric": [
            "Erkent haar ervaring met de klant",
            "Herhaalt waarom schattingen en een opgeschreven streefpunt helpen",
            "Stelt een korte, concrete volgende stap voor"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit wat er op een voorbereidingsblad staat, en waarom de kolom van de ander het belangrijkst is.",
      "terms": [
        {
          "term": "Voorbereidingsblad",
          "def": "Eén pagina met per kant de onderhandelpunten, prioriteiten, BATNA, ondergrens en het streefpunt."
        },
        {
          "term": "Streefpunt",
          "def": "De ambitieuze maar verdedigbare uitkomst waar je op mikt; los van je ondergrens."
        },
        {
          "term": "Onderzoekend onderhandelen",
          "def": "Een onderhandeling zien als feiten verzamelen: vragen wat de ander nodig heeft en wat hem beperkt (Malhotra en Bazerman)."
        },
        {
          "term": "Vaste-taartdenken",
          "def": "De aanname dat wat de een wint, de ander verliest; daardoor zie je ruilen die beide helpen niet."
        }
      ]
    },
    {
      "id": "pm.negotiate.leverage",
      "gist": "Als zwakkere kant zeg je in hun termen wat jij biedt dat ze niet makkelijk elders krijgen, en verraad je een zwakke BATNA niet.",
      "title": "Onderhandelen vanuit een zwakkere positie",
      "pre": [
        {
          "q": "Je klant is een groot energiebedrijf en jouw kleine bureau heeft het werk nodig. Wat maakt je in de onderhandeling meestal het sterkst?",
          "options": [
            "Een klein eerste project aanbieden, zodat ze je leren kennen",
            "Een lagere prijs dan de grote bureaus, want daar let inkoop op",
            "Een vaste prijs bieden, zodat zij minder risico lopen",
            "Weten wat jij kunt dat een ander bureau hun niet kan bieden"
          ],
          "answer": "Weten wat jij kunt dat een ander bureau hun niet kan bieden",
          "why": "Macht hangt af van hoe hard elke kant de deal nodig heeft. Ook de grote klant heeft een probleem, en als jij iets bijzonders kunt, ben je moeilijk te vervangen. Een lage prijs, een vaste prijs of een klein begin kan hem overhalen, maar dat kan elk ander bureau ook bieden."
        }
      ],
      "parts": [
        {
          "id": "value",
          "title": "Macht en waardepropositie",
          "teach": [
            "Macht in een onderhandeling is, simpel gezegd, hoe hard elke kant deze deal nodig heeft vergeleken met haar alternatief. Vaak is het minder scheef dan het voelt: de grote klant heeft ook een probleem, een deadline, en kosten als het misgaat.\n\nMalhotra en Bazerman (Negotiation Genius, 2007) beschrijven zetten voor de zwakkere kant: verraad geen zwakke BATNA, zoek de zwakke plekken van de ander, vind wat jouw aanbod onderscheidt, en vorm een coalitie.",
            "Je waardepropositie (value proposition) is wat jij biedt dat de ander niet makkelijk ergens anders krijgt: kennis van hun lijn, een team dat ze al vertrouwen, snelheid. Zeg het in hun termen: “We kunnen volgende week starten, met mensen die jullie planningssysteem al kennen.”\n\nDan verandert de vergelijking van “jouw tarief tegen een goedkoper bureau” in “jouw tarief tegen drie maanden waarin een nieuw team zich inwerkt”."
          ],
          "why": [
            "Macht zit niet in omvang maar in wat de deal elke kant waard is vergeleken met het eigen alternatief. De grote klant heeft ook een probleem dat jij kunt oplossen.",
            "De ander vergelijkt aanbieders op wat het hen kost en oplevert. Zeg je wat jou onderscheidt in hun woorden, dan verschuift de vergelijking van alleen prijs naar prijs tegenover hun risico en inwerktijd."
          ],
          "simpler": [
            "Denk aan een kleine bakker tegenover een grote supermarkt in hetzelfde dorp. De supermarkt kan zonder deze bakker, maar mist de bezoekers die speciaal voor het verse brood komen. Ze hebben dus iets van elkaar nodig.",
            "Denk aan een loodgieter die al weet hoe de leidingen in jouw huis lopen. Een nieuwe vakman moet alles nog uitzoeken en dat kost uren. Het uurtarief van de bekende loodgieter lijkt hoger, maar de totale rekening is lager."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "leverage",
          "title": "Hefbomen en coalities",
          "teach": [
            "Een hefboom (leverage) is alles waardoor de ander de deal meer wil, of waardoor weglopen hem meer kost. Eerlijke hefbomen zijn je eigen BATNA verbeteren, je aanbod laten samenvallen met hun deadline, en een interne bondgenoot (internal ally): iemand bij de klant die jouw werk wil, zoals de fabrieksmanager die om jouw team vroeg.\n\nEen coalitie is een groep partijen die zich aaneensluiten om samen te onderhandelen. Kleine leveranciers doen dat; dat kunnen ook een paar afdelingen die hetzelfde project willen."
          ],
          "why": [
            "Elke hefboom werkt via dezelfde route: de ander wil de deal meer of weglopen kost meer. Een echte interne bondgenoot of coalitie versterkt dat zonder dat je iets verzint."
          ],
          "simpler": [
            "Denk aan buurtbewoners die allemaal een zebrapad willen. Een losse klacht verdwijnt in de stapel, maar een handtekeningenlijst van de hele straat krijgt aandacht. Samen weegt de vraag zwaarder dan los, en een raadslid dat meepraat helpt nog meer."
          ],
          "ask": [
            "r1",
            "r3",
            "c1"
          ]
        },
        {
          "id": "weakness",
          "title": "Zwakte niet verraden",
          "teach": [
            "Verraad je zwakte niet per ongeluk. “We hebben deze echt nodig”, een ja in de eerste minuut, of korting voordat iemand erom vroeg: elk ervan vertelt de ander dat je alternatief zwak is.\n\nSpeel ook geen sterkte die je niet hebt. Een bluf die wordt doorzien, maakt je zwakker dan ervoor, en bij een klant die je terugziet kost het vertrouwen. Houd je ambitie verdedigbaar: een bod dat je kunt uitleggen houdt beter stand bij een harde inkoper dan een gedurfd bod dat je niet kunt onderbouwen."
          ],
          "why": [
            "De ander leest uit je gedrag hoe sterk je alternatief is. Een snel ja of ongevraagde korting zegt dat je weinig te verliezen of weinig anders hebt, en dat is wat je niet wilt laten zien."
          ],
          "simpler": [
            "Denk aan een autokoper in de showroom die meteen roept dat deze auto precies is wat nodig was. De verkoper hoort dan dat er geen reden is om de prijs te laten zakken. Wie rustig blijft kijken en niets laat merken, houdt meer onderhandelruimte."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "tough",
          "title": "Wat je ziet in de praktijk",
          "teach": [
            "Deskundigen verschillen over of je je BATNA überhaupt moet noemen. Een gangbare lijn: deel een sterke rustig als informatie, houd een zwakke voor je, en lieg er nooit over.\n\nTypische valkuilen: over je prijs discussiëren en vergeten wat zij zonder jou kwijtraken, en één harde inkoper zien als de hele klant. Een scherpe vraag: “Wat kost het hen als wij er niet zijn?”"
          ],
          "why": [
            "Een zwak alternatief delen levert de ander een hefboom, een bluf die doorgeprikt wordt kost vertrouwen. Daarom is de lijn: sterk alternatief rustig laten zien en een zwak voor je houden zonder te liegen."
          ],
          "simpler": [
            "Denk aan een pokerspeler met een matige hand. Die laat de kaarten niet zien en zegt ook niet dat de hand geweldig is. Wie bluft, wordt door een goede tegenstander uitgedaagd en verliest meer dan wie rustig bleef."
          ],
          "example": {
            "kind": "faded",
            "text": "Een grote netbeheerder zegt tegen jouw kleine bureau: “Er bieden drie bureaus. Jullie zijn 15% duurder dan de goedkoopste.” Je hebt één andere lead, en die is onzeker. Jouw team bouwde het gereedheidsmodel waar de planners elke dag mee werken, en de andere bieders hebben zo’n twee maanden nodig om het te leren kennen.",
            "ask": "Hoe onderhandel je vanaf hier?",
            "reveal": "Verraad niet dat je andere lead zwak is, en ga niet ter plekke 15% omlaag. Noem je waardepropositie in hun termen: “Ons team houdt het gereedheidsmodel vanaf dag één draaiend; een nieuw bureau heeft zo’n twee maanden nodig om het te leren.”\n\nVraag waartegen die 15% gemeten is: dezelfde scope, dezelfde mensen? Bied een ruil aan in plaats van korting, zoals een kleinere eerste fase. En vraag de planningsmanager die met het model werkt of zij de waarde ervan aan inkoop wil uitleggen: een interne bondgenoot."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Ze hebben ons harder nodig dan ze laten merken. Wat kost het hen als wij weg zijn?”",
      "recall": [
        {
          "q": "Een klant zegt: “Jullie zijn 15% duurder dan de concurrent.” Je wilt antwoorden met je waardepropositie. Wat leg je dan uit?",
          "hint": "Hoor de opmerking vanaf zijn kant. Wat vraagt hij je eigenlijk?",
          "options": [
            "Wat hij van jou krijgt en van de ander niet",
            "Hoeveel uren erin zitten en wat een uur kost",
            "Voor welke bekende klanten je eerder werkte",
            "Waarom je voor die lage prijs minder kwaliteit krijgt"
          ],
          "answer": "Wat hij van jou krijgt en van de ander niet",
          "why": "De klant vergelijkt nu alleen de prijs. Laat je zien dat jij bijvoorbeeld zijn lijn al kent, dan vergelijkt hij meer. Met uren blijft het over de prijs gaan. Bekende klanten zeggen niet wat híj eraan heeft. En maak je de concurrent slecht, dan moet je iets bewijzen wat je niet weet."
        },
        {
          "q": "Je weet dat de klant volgende week een voorstel aan zijn directie moet laten zien. Hoe gebruik je dat op een eerlijke manier om sterker te staan?",
          "options": [
            "Nu een hogere prijs vragen, want hij kan niet meer vergelijken",
            "Zeggen dat andere klanten ook wachten, zodat hij snel tekent",
            "Hem vragen de datum te verzetten, zodat jij beter kunt voorbereiden",
            "Zorgen dat je voorstel klaarligt net voordat hij het nodig heeft"
          ],
          "answer": "Zorgen dat je voorstel klaarligt net voordat hij het nodig heeft",
          "why": "Juist dan is je voorstel hem veel waard, en je helpt hem op tijd verder. Zijn haast is echt. Vraag je daarom meer geld, dan voelt hij zich gepakt, en je ziet hem nog vaker. Klanten verzinnen is liegen, en met een andere datum is zijn haast voorbij."
        },
        {
          "q": "Je staat in een onderhandeling zwakker dan de klant. Welke zet laat dat zien en levert je niets op?",
          "options": [
            "Vragen wat er met hun project gebeurt als jouw team er niet is",
            "Noemen wat jouw team weet dat een nieuw bureau nog moet leren",
            "Een interne bondgenoot vragen je waarde aan inkoop uit te leggen",
            "Korting aanbieden voordat iemand erom heeft gevraagd"
          ],
          "answer": "Korting aanbieden voordat iemand erom heeft gevraagd",
          "why": "De klant hoort dat je bang bent de klus te missen, en vraagt daarna rustig om nog meer. Met de andere drie laat je zien wat het hem kost als jij er niet bent. Dat maakt je sterker, ook als je de klus hard nodig hebt."
        },
        {
          "q": "Drie kleine bureaus leveren elk een ander deel van één machine. De grote klant zet ze apart onder druk: “Voor jouw deel heb ik zo een ander.” De gesprekken zijn volgende week. Wat versterkt hun positie nu het meest?",
          "options": [
            "Ieder een langer contract vragen in ruil voor korting",
            "Ieder de opbouw van de eigen prijs laten zien",
            "Samen één voorstel voor de hele machine doen",
            "Ieder een tweede klant zoeken, als alternatief"
          ],
          "answer": "Samen één voorstel voor de hele machine doen",
          "why": "Eén deel is te vervangen, een hele machine niet zomaar. Een tweede klant maakt je ook sterker, en is de beste weg als je maanden hebt; nu heb je een week. Laat vooraf nakijken of samen onderhandelen in jullie geval mag. Zo’n groep heet een coalitie."
        },
        {
          "q": "Je praat met een inkoper over een klus. Voor dezelfde dagen heb je een vast aanbod van een andere klant, die nog twee weken op antwoord wacht. De inkoper vraagt of je ander werk hebt. Wat doe je het best?",
          "options": [
            "Zeggen dat je daar in dit gesprek liever niets over vertelt",
            "Het rustig noemen, en verder praten over deze klus",
            "Het noemen, en hem tot vanavond de tijd geven",
            "Het noemen, en meteen een hoger dagtarief vragen"
          ],
          "answer": "Het rustig noemen, en verder praten over deze klus",
          "why": "Hij weet dan dat je ook iets anders kunt doen, en dat maakt je sterker. Zeg je er niets over, dan denkt hij misschien dat je deze klus hard nodig hebt. Een deadline is eerlijk als je echt snel moet kiezen, maar je hebt nog twee weken. Dan wordt die, net als een hoger tarief, een dreigement."
        }
      ],
      "practice": [
        {
          "q": "Ook als je zwakker staat, kun je iets aan je positie doen. Welke uitleg hoort bij welk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Waardepropositie",
              "Wat jij biedt dat de ander niet makkelijk elders krijgt"
            ],
            [
              "Hefboom",
              "Alles wat de deal voor de ander aantrekkelijker maakt"
            ],
            [
              "Interne bondgenoot",
              "Iemand bij de klant die jouw werk wil"
            ],
            [
              "Coalitie",
              "Partijen die samen onderhandelen om zwaarder te wegen"
            ]
          ],
          "why": "De waardepropositie is jouw aanbod in hun woorden, een hefboom is wat de deal voor hen meer waard maakt, een bondgenoot spreekt van binnenuit en een coalitie geeft gewicht door samen te staan."
        },
        {
          "q": "Je gaat over een paar weken met een klant onderhandelen en wilt dan sterker staan. Welke manieren zijn eerlijk? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Je eigen alternatief sterker maken",
            "Een bod van een andere klant verzinnen",
            "Je aanbod laten aansluiten op hun deadline",
            "Dreigen met een alternatief dat je niet hebt",
            "Een bondgenoot bij de klant vragen mee te denken"
          ],
          "answers": [
            "Je eigen alternatief sterker maken",
            "Je aanbod laten aansluiten op hun deadline",
            "Een bondgenoot bij de klant vragen mee te denken"
          ],
          "why": "Met een beter alternatief kun je echt weglopen. Komt je aanbod op tijd voor hun deadline, dan is het hun meer waard. En iemand bij de klant die je werk kent, kan intern uitleggen waarom ze jou nodig hebben. Een bluf valt uit elkaar zodra iemand doorvraagt."
        }
      ],
      "situation": {
        "scene": "De inkoopafdeling van een groot voedingsconcern zegt: “Jullie tarief is te hoog. 10% eraf, of we gaan met het grote bureau in zee.” Jouw bureau telt vier mensen; het grote bureau is twintig keer zo groot. De fabrieksmanager heeft gezegd dat ze jouw team wil.",
        "ask": "Hoe reageer je?",
        "model": "Ik zou die 10% niet in het gesprek beantwoorden. Ik zou vragen waar de vergelijking op gebaseerd is: dezelfde scope, dezelfde ervaring? Dan noemen wat wij brengen: een team dat hun lijnen kent en volgende week kan starten. Ik zou een ruil aanbieden, een kleinere eerste fase tegen ons tarief, en de fabrieksmanager vragen aan inkoop te vertellen waarom ze ons wil.",
        "rubric": [
          "Geeft de 10% niet ter plekke weg",
          "Noemt een waardepropositie in hun termen",
          "Gebruikt een ruil en een interne bondgenoot in plaats van korting"
        ],
        "pushback": {
          "lines": [
            "Iedereen zegt dat hij bijzonder is. Het grote bureau heeft honderd consultants. Wat kunnen vier mensen nou?",
            "Het kan me niet schelen wat de fabrieksmanager wil. Inkoop tekent, niet zij."
          ],
          "model": "Je hebt gelijk dat inkoop tekent, en dat respecteer ik. Vier mensen die jullie lijnen al kennen, besparen je de maanden die een nieuw team nodig heeft om ze te leren; dat is de vergelijking die ik je zou vragen te maken. Als het budget het probleem is, kunnen we kleiner beginnen tegen ons tarief. Zullen we deze week samen naar de scope kijken?",
          "rubric": [
            "Erkent de rol van inkoop",
            "Herhaalt de waarde in tijd en risico voor hen",
            "Stelt een kleinere scope voor in plaats van een lager tarief"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe een klein bureau met een veel grotere klant kan onderhandelen zonder op prijs toe te geven.",
      "terms": [
        {
          "term": "Waardepropositie",
          "def": "Wat jij biedt dat de ander niet makkelijk ergens anders krijgt, gezegd in hun termen."
        },
        {
          "term": "Hefboom",
          "def": "Alles waardoor de ander de deal meer wil, of waardoor weglopen hem meer kost."
        },
        {
          "term": "Interne bondgenoot",
          "def": "Iemand binnen de andere organisatie die jouw werk wil en ervoor kan spreken."
        },
        {
          "term": "Coalitie",
          "def": "Een groep partijen die zich aaneensluiten om samen te onderhandelen en meer gewicht te hebben."
        }
      ]
    },
    {
      "id": "pm.negotiate.anchor",
      "gist": "Noem bij goede marktkennis meestal zelf het eerste getal, ambitieus en onderbouwd; op een onredelijk getal doe je geen tegenbod.",
      "title": "Het eerste bod en framing",
      "pre": [
        {
          "q": "Welke partij komt volgens onderzoek naar onderhandelen meestal beter uit een onderhandeling?",
          "options": [
            "De partij die wacht tot de ander een getal noemt",
            "De partij die een goed onderbouwd eerste bod doet",
            "De partij die het meest praat",
            "Geen van beide: een eerste bod maakt niet uit"
          ],
          "answer": "De partij die een goed onderbouwd eerste bod doet",
          "why": "Een eerste bod werkt als anker en voorspelt sterk waar de deal uitkomt, zoals Galinsky en Mussweiler in 2001 lieten zien."
        }
      ],
      "parts": [
        {
          "id": "anchor",
          "title": "Het eerste getal trekt",
          "model": { "id": "pm.negotiate.anchor.anchor", "after": 0 },
          "teach": [
            "Verankering (Tversky en Kahneman, 1974): het eerste getal in de kamer trekt ieders schatting naar zich toe, zelfs als iedereen weet dat het willekeurig is. Bij onderhandelen voorspelt het eerste bod sterk waar de deal uitkomt (Galinsky en Mussweiler, 2001). Ken je de markt goed, dan loont het meestal om zelf het eerste getal op tafel te leggen."
          ],
          "why": [
            "Mensen schatten door vanaf een beginpunt bij te stellen, en ze stellen meestal te weinig bij. Het eerste getal wordt zo het beginpunt, ook als het willekeurig was."
          ],
          "simpler": [
            "Denk aan een winkel waar bij de jas een doorgestreepte hoge prijs hangt. De nieuwe prijs lijkt een koopje, ook al weet je niet wat de jas echt waard is. Het getal dat je het eerst ziet, wordt je maatstaf."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "good",
          "title": "Een goed anker",
          "teach": [
            "Een goed anker is ambitieus en verdedigbaar: je kunt uitleggen waar het vandaan komt. Een extreem getal dat je niet kunt onderbouwen, kost je geloofwaardigheid en kan het gesprek beëindigen. Geef de reden mee met het getal: “Vergelijkbare diagnoses kostten 18 tot 22 dagen, dus we stellen er 20 voor.”"
          ],
          "why": [
            "Een getal met reden geeft de ander iets om aan vast te houden en iets om te toetsen. Zonder reden lijkt het een gok, en dan haakt de ander af of zoekt een tegenwicht."
          ],
          "simpler": [
            "Denk aan het verkopen van je oude bank via een advertentie. Met de vraagprijs en de staat van het leer erbij nemen kopers je serieus en bieden ze eromheen. Een belachelijk hoge prijs zonder reden laat kopers meteen afhaken."
          ],
          "example": {
            "kind": "worked",
            "text": "Een klant vraagt hoeveel dagen je nodig hebt voor een planningsdiagnose, een kort onderzoek naar hoe het werk gepland wordt en waar het misgaat, bij drie regiokantoren. Je laatste drie vergelijkbare diagnoses kostten 18, 22 en 20 dagen. Aan de telefoon liet iemand van inkoop “een dag of 10” vallen.\n\nStap voor stap: Leg je eigen getal op tafel, met de basis erbij: “Onze laatste drie diagnoses van dit type kostten 18 tot 22 dagen, dus we stellen er 20 voor.” Begin niet bij hun 10, en ga niet zonder reden in het midden zitten op 15.\n\nDuwt de klant terug op je 20 dagen, ruil dan scope in plaats van dagen: “Met 12 dagen doen we één regio grondig in plaats van drie.” Dan kiest de klant wat hij voor zijn geld krijgt.",
            "split": "Duwt de klant terug"
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "reply",
          "title": "Als de ander eerst noemt",
          "teach": [
            "Ankert de ander eerst, ga dan niet over zijn getal in discussie: dan blijft het in het midden staan. Vraag hoe hij erop kwam, leg jouw basis uit en leg je eigen getal op tafel. Doe geen tegenbod, je antwoord met een eigen getal, vlak bij een getal dat je onredelijk vindt; daarmee accepteer je zijn anker."
          ],
          "why": [
            "Praat je over hun getal, dan blijft dat getal het middelpunt van het gesprek. Met je eigen basis en getal zet je een tweede punt neer, en dan komt het midden tussen twee onderbouwde posities te liggen."
          ],
          "simpler": [
            "Denk aan een opdrachtgever die jou als schilder een bedrag noemt dat veel te laag is. Ga je daarover steggelen, dan draait het gesprek om dat bedrag. Vraag waar het op rust en leg je eigen berekening naast die van hen."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "frame",
          "title": "Framing en concessies",
          "teach": [
            "Framing: hetzelfde feit komt anders binnen. “95% van de klussen op tijd” of “1 op de 20 klussen te laat”. “€31.200” of “€600 per week, een jaar lang”.\n\nMensen wegen verlies zwaarder dan een even grote winst, verliesaversie (Kahneman en Tversky, 1979), dus “zonder dit blijf je 300 ploeguren per maand verliezen” komt vaak harder aan dan “dit bespaart 300 uur”. Frame eerlijk, in termen waar de ander om geeft.",
            "Plan je concessies, de stappen waarin je toegeeft: maak elke stap kleiner (20 dagen, dan 19, dan 18,5) en vraag er telkens iets voor terug. Grote of snelle concessies verraden dat er nog veel ruimte is.\n\nKent de ander de markt beter, dan beschermt het je om hem te laten openen. Een bandbreedte, “20 tot 22 dagen”, kan ook; onderzoek van Ames en Mason (2015) wijst erop dat de ander beide uiteinden hoort. Noem alleen uiteinden waar je ja op zou zeggen. Scherpe vraag: “Waar is dat getal op gebaseerd?”"
          ],
          "why": [
            "Hetzelfde feit wekt een ander gevoel, afhankelijk van waarmee het wordt vergeleken. Verlies weegt zwaarder dan winst, dus een formulering met verlies raakt harder.",
            "Een grote of snelle stap laat zien dat je veel ruimte hebt. Kleine stappen waar telkens iets tegenover staat laten zien dat je bij je grens komt, zodat de ander gaat bewegen."
          ],
          "simpler": [
            "Denk aan een sportschool die zegt: “het kost je maar de prijs van koffie per dag”. Hetzelfde bedrag klinkt minder zwaar dan “een flink bedrag per jaar”. Het bedrag blijft gelijk, de verpakking verandert hoe het voelt.",
            "Denk aan een bergwandelaar die tijdens de klim steeds kortere stappen zet. De groep ziet aan die kleiner wordende stappen dat de krachten bijna op zijn. Wie vooraan met een grote stap begint, laat zien dat er nog veel kracht over is."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Waar komt dat getal vandaan? Het onze is gebaseerd op de laatste drie klussen.”",
      "recall": [
        {
          "q": "De klant noemt als eerste een dagtarief van €700, ver onder je verwachting. Wat doet dat getal vaak met het gesprek?",
          "options": [
            "Het verandert niets zolang je zelf een duidelijk eigen getal in gedachten hebt",
            "Het trekt latere schattingen naar zich toe, ook als het willekeurig was",
            "Het geeft jou het recht om het laatste getal te noemen",
            "Het maakt het gesprek korter, omdat beide kanten het snel eens zijn"
          ],
          "answer": "Het trekt latere schattingen naar zich toe, ook als het willekeurig was",
          "why": "Zelfs een willekeurig eerste getal verschuift wat mensen redelijk vinden. Een rad van fortuin werkt al. Tversky en Kahneman lieten mensen kijken naar een rad dat op 10 of 65 stopte en daarna schatten welk deel van de VN-landen Afrikaans is. De middelste schatting was 25% na een 10 en 45% na een 65."
        },
        {
          "q": "Je gaat in een prijsgesprek als eerste een bedrag noemen. Hoe hoog zet je dat eerste bod het best in?",
          "options": [
            "Zo extreem mogelijk, zodat er genoeg ruimte is om toe te geven",
            "Ambitieus en onderbouwd met een reden die je kunt uitleggen",
            "Het getal waar je verwacht uit te komen, niet meer",
            "Net onder wat je denkt dat het budget van de ander is"
          ],
          "answer": "Ambitieus en onderbouwd met een reden die je kunt uitleggen",
          "why": "Met een hoog bod houd je ruimte om iets toe te geven. Kun je uitleggen waar het vandaan komt, dan neemt de ander het serieus. Is het extreem en zonder reden, dan stopt het gesprek misschien meteen."
        },
        {
          "q": "De andere partij noemt als eerste een bedrag dat je veel te laag vindt. Je wilt doorpraten, maar er niet te goedkoop uitkomen. Wat doe je?",
          "options": [
            "Een tegenbod net boven het hunne, om goede wil te tonen",
            "Punt voor punt uitleggen waarom hun getal niet klopt en oneerlijk is",
            "Vragen hoe ze erop kwamen, dan je basis en je eigen getal geven",
            "Meteen het verschil delen, zodat het gesprek verder kan"
          ],
          "answer": "Vragen hoe ze erop kwamen, dan je basis en je eigen getal geven",
          "why": "Vraag je hoe ze eraan komen, dan blijkt soms dat er niets achter zit. Daarna gaat het gesprek over jouw getal en jouw reden. Bied je net iets boven hun bedrag, of deel je het verschil, dan blijft hun getal het startpunt en kom je te laag uit."
        },
        {
          "q": "Een ondersteuningscontract van 24 weken kost in totaal €10.800. Je wilt het per week framen. Welk bedrag zet je in je zin?",
          "options": [
            "€90 per week",
            "€208 per week",
            "€450 per week",
            "€1.800 per week"
          ],
          "answer": "€450 per week",
          "hint": "Gebruik de looptijd van dit contract, in de eenheid waar de vraag om gaat.",
          "why": "€10.800 gedeeld door 24 weken is €450 per week. Het blijft hetzelfde contract, maar per week ziet de klant makkelijker wat hij voor zijn geld krijgt."
        }
      ],
      "practice": [
        {
          "q": "In een prijsgesprek noemen beide kanten getallen. Welke uitleg hoort bij welk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Anker",
              "Het eerste getal in de kamer, dat latere schattingen naar zich toe trekt"
            ],
            [
              "Framing",
              "Hetzelfde feit op een andere manier brengen"
            ],
            [
              "Verliesaversie",
              "Verlies weegt zwaarder dan een even grote winst"
            ],
            [
              "Tegenbod",
              "Je antwoord met een eigen getal op het getal van de ander"
            ]
          ],
          "why": "Deze dingen sturen een gesprek zonder dat je het merkt. Hoor je eerst een laag getal, dan lijkt jouw prijs al snel hoog. Noem dus zelf een getal met een reden. En zeg je wat iemand misloopt zonder jou, dan raakt dat hem meer dan dezelfde winst."
        },
        {
          "q": "Je plant je concessies voor een prijsgesprek. Welke van deze maken je positie sterker? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Meteen in de eerste ronde een grote stap zetten",
            "Je stappen kleiner maken naarmate je je grens nadert",
            "Voor een stap iets terugvragen",
            "De ander laten openen als die de markt beter kent",
            "Je toegeving zonder iets te zeggen doen"
          ],
          "answers": [
            "Je stappen kleiner maken naarmate je je grens nadert",
            "Voor een stap iets terugvragen",
            "De ander laten openen als die de markt beter kent"
          ],
          "why": "Kleinere stappen en iets terug laten zien dat je dicht bij je grens zit. Wie de markt beter kent, laat je beter eerst openen. Een grote stap vooraan of een stille toegeving geeft juist ruimte weg."
        }
      ],
      "situation": {
        "scene": "Bij een netbeheerder stel je een pilot van 6 weken voor met een gereedheidscheck: een check of elke klus vergunningen, materiaal en een schakelplan heeft voordat een ploeg op pad gaat. De sponsor, de manager bij de klant die eigenaar is van het project, vindt het goed, maar zegt: “Inkoop keurt nooit 30 adviesdagen goed. Kun je het in 10?” Jij schat dat er voor drie regio’s 30 dagen nodig zijn.",
        "ask": "Hoe reageer je?",
        "model": "Ik zou niet over de 10 in discussie gaan en ook niet zonder reden op 20 gaan zitten. Ik leg de 30 uit: “Dat is drie regio’s, 10 dagen per regio, gebaseerd op wat één regio kostte bij onze analyse in het noorden vorig jaar.” Dan bied ik een ruil: “Met 10 dagen kunnen we één regio goed doen. Werkt het, dan volgen de andere twee met de resultaten in de hand.” Zo kiest de klant scope, niet een goedkopere versie van alles.",
        "rubric": [
          "Onderhandelt niet binnen het getal van de sponsor",
          "Legt de basis van de schatting uit",
          "Biedt een ruil in scope in plaats van korting"
        ],
        "pushback": {
          "lines": [
            "Eén regio overtuigt de directie niet. Ik heb ze alle drie nodig, en het moet goedkoop.",
            "Andere bureaus doen dit voor 10 dagen. Waarom zijn jullie zo duur?"
          ],
          "model": "Ik snap dat je alle drie nodig hebt voor de directie. Drie regio’s in 10 dagen is bochten afsnijden, en daar krijgen we spijt van, want de check werkt alleen als de ploegen meedenken. Wat ik kan doen: één regio in 10 dagen, met resultaten die de directie kan zien, en de andere twee als vast vervolg. Belooft een ander bureau alle drie in 10 dagen, vraag dan hoe.",
          "rubric": [
            "Erkent wat de directie nodig heeft en de druk op het budget",
            "Herhaalt waarom de scope niet kleiner kan zonder kwaliteitsverlies",
            "Stelt een gefaseerde optie voor met een vast vervolg"
          ]
        }
      },
      "sayIt": "Leg een collega in 60 seconden uit wat verankering is, en wat je doet als de klant als eerste een getal noemt.",
      "terms": [
        {
          "term": "Anker",
          "def": "Het eerste getal in een onderhandeling, dat de uitkomst naar zich toe trekt."
        },
        {
          "term": "Framing",
          "def": "Hetzelfde feit zo brengen dat het past bij waar de ander om geeft."
        },
        {
          "term": "Verliesaversie",
          "def": "Mensen wegen een verlies zwaarder dan een even grote winst."
        },
        {
          "term": "Tegenbod",
          "def": "Je antwoord op hun getal met een eigen getal, liefst met een eigen onderbouwing."
        },
        {
          "term": "Concessie",
          "def": "Een stap waarin je toegeeft; plan ze steeds kleiner en ruil elke stap tegen iets."
        }
      ]
    },
    {
      "id": "pm.negotiate.concede",
      "gist": "Geef concessies voorwaardelijk (“als jij…, dan ik…”), elke keer kleiner, en krijg er iets voor terug.",
      "title": "Concessies: geef weinig, krijg iets terug",
      "pre": [
        {
          "q": "Een klant vraagt 5% korting op je offerte. Je wilt hem wel iets geven. Welk antwoord is het sterkst?",
          "options": [
            "“Dat kan, als je deze week de startdatum bevestigt.”",
            "“Dat kan, maar dan is dit echt mijn laatste bod.”",
            "“Dat kan, omdat we graag met jullie werken.”",
            "“5% lukt niet, maar 3% wil ik er wel af doen.”"
          ],
          "answer": "“Dat kan, als je deze week de startdatum bevestigt.”",
          "why": "Jij geeft iets en krijgt er iets voor terug. Bij de andere drie geef je geld weg zonder ruil. Bij 3% denkt de klant: er kan dus nog meer af. En een laatste bod klinkt stevig, maar je hebt dan al toegegeven."
        }
      ],
      "parts": [
        {
          "id": "conditional",
          "title": "Voorwaardelijk toegeven",
          "teach": [
            "Een concessie is een stap waarin je toegeeft. Deze les gaat over hoe je die geeft. Drie gewoontes doen het meeste werk: maak concessies voorwaardelijk, maak ze elke keer kleiner, en krijg voor elke concessie iets terug.\n\nEen voorwaardelijke concessie (conditional concession) formuleer je als “als jij…, dan ik…”: “Als je deze week de startdatum bevestigt, kan ik 19 dagen doen in plaats van 20.”"
          ],
          "why": [
            "Een toegeving zonder voorwaarde is een cadeau, en cadeaus vragen geen wederdienst. Met “als jij…, dan ik…” koppel je jouw stap aan die van de ander."
          ],
          "simpler": [
            "Denk aan je buurvrouw die zegt: ik leen je graag mijn ladder als jij mijn container aan de straat zet. Voor wat hoort wat. Zonder dat woordje als is het gewoon een cadeau."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "pattern",
          "title": "Je concessiepatroon",
          "model": { "id": "pm.negotiate.concede.pattern", "after": 0 },
          "teach": [
            "De grootte en het ritme van je stappen zenden een boodschap. Je concessiepatroon (concession pattern) is dat ritme. Stappen die kleiner worden, van 2 dagen naar 1 naar een halve, vertellen de ander dat je dicht bij je grens zit. Stappen die gelijk blijven of groeien, vertellen dat er nog genoeg ruimte is. Dat is gangbaar advies van onderhandeltrainers, geen wet.\n\nGeef ook langzaam: een grote concessie in de eerste minuten laat je openingsbod lijken alsof je het nooit meende."
          ],
          "why": [
            "De ander leest uit de grootte van je stappen hoeveel ruimte er nog is. Krimpen ze, dan is de grens in zicht, dus de ander gaat eerder zelf bewegen."
          ],
          "simpler": [
            "Denk aan iemand die water uit een gieter schenkt: eerst een stevige straal, dan steeds kleinere scheutjes. Wie meekijkt, ziet aan de scheutjes dat de gieter bijna leeg is. Zo vertellen kleiner wordende toegevingen dat je grens dichtbij is."
          ],
          "example": {
            "kind": "worked",
            "text": "Een klant wil dat je diagnose van 20 dagen teruggaat naar 15. Onder 16,5 dag wordt het werk te dun, dus dat is je ondergrens. Je plant drie stappen, elk voorwaardelijk en elk kleiner.\n\nStap 1: “Als we de data op dag één hebben, kan ik 18,5 doen.” 1,5 dag, gekocht met iets wat tijd bespaart.\n\nStap 2, na hun volgende duw: “Als jullie planner bij de twee workshops is, 17,5.” Eén dag, weer gekocht.\n\nStap 3, de laatste: “Als we het tweede locatiebezoek laten vallen, 17, en verder kan ik niet.” Een halve dag, en je zegt dat dit het eind is.\n\nJe eindigt een halve dag boven je ondergrens, en elke stap maakte de kortere klus mogelijk."
          },
          "ask": [
            "r1",
            "r2",
            "c0"
          ]
        },
        {
          "id": "quickyes",
          "title": "Een snel ja en knabbelen",
          "teach": [
            "Een snel ja heeft ook voor de ander een prijs. Galinsky, Seiden, Kim en Medvec (2002) vonden dat onderhandelaars van wie het eerste bod meteen werd geaccepteerd minder tevreden waren, ook als hun deal even goed of beter was: ze bleven denken dat het beter had gekund.\n\nEen korte, eerlijke pauze en een klein tegenvoorstel kunnen beide kanten dus blijer maken dan een direct ja.",
            "Het verschil delen (splitting the difference) is in het midden tussen twee getallen gaan zitten. Het voelt eerlijk, maar beloont wie het verst weg opende. Deel alleen als beide getallen goed onderbouwd zijn.\n\nKnabbelen (nibbling) is om één kleine extra vragen als de deal rond lijkt: “O, en het rapport in het Nederlands én het Engels?” Behandel het als een nieuw verzoek met een eigen prijs: “Doe ik graag. Dat is een halve dag; zal ik hem toevoegen?”"
          ],
          "why": [
            "Wie meteen ja krijgt, weet niet hoeveel ruimte er nog was. Daardoor blijft twijfel hangen, ook bij een goede uitkomst.",
            "Het midden tussen twee getallen hangt af van waar beide begonnen. Een klein extra verzoek na de deal kost de ander weinig moeite, maar het is wel extra werk, dus het verdient een eigen prijs."
          ],
          "simpler": [
            "Denk aan iemand die een gebruikte gitaar te koop zet en meteen de volle vraagprijs krijgt, zonder gesprek. Die vraagt zich af: had ik meer moeten vragen? Een korte pauze en een klein tegenvoorstel geven beide kanten meer rust dan een direct ja.",
            "Denk aan het tuincentrum. De plant is afgerekend en dan vraagt de klant of de pot er gratis bij kan. De pot kost geld, dus dat is een nieuw verzoek met een eigen prijs en geen onderdeel van de koop."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "watch",
          "title": "Wat je ziet in de praktijk",
          "teach": [
            "Wat je ziet: junioren die toegeven om een ongemakkelijke stilte te beëindigen, of die drie dingen tegelijk weggeven. Een andere valkuil: een concessie die niemand opmerkt, omdat je hem niet benoemde. Zeg wat je geeft: “Dat is een dag minder voor jullie.”\n\nDeskundigen verschillen over iets gratis geven; sommigen doen vroeg één klein onvoorwaardelijk gebaar voor de goede wil. Een scherpe vraag vóór elke stap: “Wat krijg ik hiervoor?”"
          ],
          "why": [
            "In een stilte voelt toegeven als de snelle uitweg. Maar een toegeving die niemand benoemd heeft, krijg je ook niet gewaardeerd en terug."
          ],
          "simpler": [
            "Denk aan een gast bij het diner die de stilte aan tafel ongemakkelijk vindt en daarom ongevraagd allerlei extra’s belooft. Wie de stilte laat vallen, merkt dat de anderen meestal zelf iets zeggen."
          ],
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Daar kan ik in meebewegen, als jij hierin meebeweegt.”",
      "recall": [
        {
          "q": "Een collega raadt je aan om in een prijsgesprek alleen voorwaardelijke concessies te doen. Waaraan herken je zo’n concessie?",
          "options": [
            "Hij geldt tot het eind van dit specifieke gesprek",
            "Hij blijft open als aanbod voor later, zolang de klant niet bezwaar maakt",
            "Je eigen manager keurt hem goed voordat je hem aanbiedt",
            "Hij luidt “als jij…, dan ik…”"
          ],
          "answer": "Hij luidt “als jij…, dan ik…”",
          "why": "Je zegt bijvoorbeeld: “Als jij deze week tekent, dan kan ik naar het tarief kijken.” Doet de ander niets, dan hoef jij ook niets te doen. Zo geef je niets gratis weg."
        },
        {
          "q": "Je biedt een klus aan voor 30 dagen werk. In het gesprek geef je drie keer toe: 4 dagen, dan 2 en dan nog 1. Hoeveel dagen blijven er over?",
          "options": [
            "13 dagen",
            "23 dagen",
            "24 dagen",
            "26 dagen"
          ],
          "answer": "23 dagen",
          "hint": "Bedenk hoeveel van je openingsgetal je aan het eind hebt weggegeven.",
          "why": "4 + 2 + 1 = 7 dagen aan concessies; 30 − 7 = 23 dagen."
        },
        {
          "q": "Je geeft in drie rondes toe: eerst €500, dan €300, dan €100. Wat leest de ander daaruit?",
          "options": [
            "Dat je dicht bij je grens komt",
            "Dat je langzaam je interesse in de deal verliest",
            "Dat er nog veel ruimte over is",
            "Dat je manager de ruimte aan het beperken is"
          ],
          "answer": "Dat je dicht bij je grens komt",
          "why": "Kleiner wordende stappen suggereren dat er weinig ruimte over is. Gelijke of groeiende stappen suggereren het omgekeerde."
        },
        {
          "q": "De deal is rond. Bij het weggaan vraagt de klant nog: “En het rapport ook in het Engels?” Hoe reageer je het best?",
          "options": [
            "Je noemt meteen een hoger bedrag voor de hele opdracht",
            "Je legt nog eens uit wat de deal de klant oplevert",
            "Je stelt voor dat jullie de extra kosten samen delen",
            "Je ziet het als een nieuw verzoek en noemt een prijs"
          ],
          "answer": "Je ziet het als een nieuw verzoek en noemt een prijs",
          "why": "Dit heet knabbelen: na de deal nog een klein extraatje vragen. Het lijkt weinig, maar een vertaling kost je wel werk. Zeg je meteen ja, dan volgt er vaak nog een. Met een aparte prijs blijft de deal staan en kan de klant kiezen of hij het wil."
        },
        {
          "q": "Je oefent een prijsgesprek met een collega. Zodra jij even niets zegt, wordt hij zenuwachtig en geeft hij drie dingen tegelijk weg. Wat raad je hem aan?",
          "options": [
            "De stilte laten duren, en één ding per keer ruilen tegen iets anders",
            "Veel tegelijk geven, zodat het gesprek snel klaar is",
            "Eerst veel geven en daarna iets terugvragen",
            "De stilte vullen met een klein gebaar, zodat de sfeer goed blijft"
          ],
          "answer": "De stilte laten duren, en één ding per keer ruilen tegen iets anders",
          "why": "Een stilte voelt als een nee, maar vaak denkt de ander gewoon na. Wie dan iets weggeeft, krijgt er niets voor terug, en de ander leert dat zwijgen werkt. Door ieder ding te ruilen, bijvoorbeeld korting voor snellere betaling, houdt hij iets over."
        }
      ],
      "practice": [
        {
          "q": "Een klant wil dat je iets toegeeft. Dat wil je alleen doen als je er iets voor terugkrijgt. Welke zinnen passen daarbij? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Ik haal 3% van het totaal af, dan komen we verder",
            "Als jullie vandaag tekenen, kan ik de start naar voren halen",
            "Als jullie de data op dag één leveren, reken ik een dag minder",
            "Ik kijk wat ik kan doen en laat het je weten",
            "Als jullie vooraf betalen, laat ik het tarief staan"
          ],
          "answers": [
            "Als jullie vandaag tekenen, kan ik de start naar voren halen",
            "Als jullie de data op dag één leveren, reken ik een dag minder",
            "Als jullie vooraf betalen, laat ik het tarief staan"
          ],
          "why": "Zo’n zin heet een voorwaardelijke concessie: “als jij…, dan ik…”. De korting in één keer en het vage “ik kijk wat ik kan doen” vragen niets terug. Dan leert de klant dat vragen genoeg is."
        },
        {
          "q": "In een prijsgesprek geef je stap voor stap iets toe. Welke uitleg hoort bij welk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Voorwaardelijke concessie",
              "Je geeft toe op voorwaarde dat de ander iets teruggeeft"
            ],
            [
              "Concessiepatroon",
              "Het ritme van de grootte van je stappen"
            ],
            [
              "Het verschil delen",
              "In het midden tussen twee getallen gaan zitten"
            ],
            [
              "Knabbelen",
              "Na de deal een klein extra verzoek doen"
            ]
          ],
          "why": "Vraag je iets terug, dan is toegeven een ruil. Worden je stappen kleiner, dan ziet de ander dat je bijna klaar bent. Bij het verschil delen wint wie het verst weg begon. En een klein verzoek na de deal is gewoon nieuw werk, dus daar hoort een prijs bij."
        }
      ],
      "situation": {
        "scene": "Bij een verpakkingsfabriek zegt de operationeel manager: “In je voorstel staan 12 dagen voor het lijnonderzoek. Ik kan vandaag tekenen voor 8.” Je weet dat 10 dagen het minimum is voor een degelijk resultaat, en alleen als zijn team de data voorbereidt.",
        "ask": "Hoe reageer je?",
        "model": "Ik zou niet naar 8 springen of op 10 in het midden gaan zitten. Ik zou zeggen: “Als jullie team de stilstanddata klaar heeft voordat we beginnen, kan ik 11 doen.” Duwt hij weer: “Als je ploegleiders bij de twee workshops zijn, 10,5, en verder kan ik niet.” Eén dag, dan een halve, elke stap gekocht, en nog een halve dag boven mijn grens.",
        "rubric": [
          "Accepteert of deelt niet meteen",
          "Maakt elke concessie voorwaardelijk",
          "Maakt de stappen kleiner en noemt de grens"
        ],
        "pushback": {
          "lines": [
            "Waarom al die voorwaarden? Geef me gewoon een getal.",
            "Een ander bureau bood 8 dagen, zonder voorwaarden."
          ],
          "model": "Prima, hier is het getal: 10,5 dag, als jullie team de data voorbereidt en de ploegleiders bij twee workshops zijn. Juist die voorwaarden maken 10,5 dag genoeg; zonder is het 12. Als een ander bureau het in 8 kan zonder jullie data, zou ik vragen hoe. Zal ik de versie van 10,5 dag vandaag op papier zetten?",
          "rubric": [
            "Geeft een duidelijk getal",
            "Herhaalt waarom de voorwaarden de kortere klus mogelijk maken",
            "Stelt vandaag een schriftelijke versie voor"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je in een onderhandeling toegeeft zonder het weg te geven.",
      "terms": [
        {
          "term": "Voorwaardelijke concessie",
          "def": "Een concessie geformuleerd als “als jij…, dan ik…”, zodat je er iets voor terugkrijgt."
        },
        {
          "term": "Concessiepatroon",
          "def": "De grootte en het ritme van je stappen; kleiner wordende stappen zeggen dat je bij je grens zit."
        },
        {
          "term": "Het verschil delen",
          "def": "In het midden tussen twee getallen gaan zitten; beloont wie het verst weg opende."
        },
        {
          "term": "Knabbelen",
          "def": "Om één kleine extra vragen als de deal rond lijkt."
        }
      ]
    },
    {
      "id": "pm.negotiate.package",
      "gist": "Ruil punten die beide kanten verschillend waarderen, en bied twee of drie voor jou even waardevolle pakketten tegelijk aan (MESO’s).",
      "title": "Ruilen tussen punten: pakketten en MESO’s",
      "pre": [
        {
          "q": "Je onderhandelt met een klant over het tarief, de startdatum en de vorm van het rapport. Wat werkt meestal het best?",
          "options": [
            "Eerst het tarief regelen, dan de startdatum en de vorm van het rapport",
            "Beginnen met het makkelijkste punt, om wat vertrouwen op te bouwen",
            "De klant laten kiezen welk van de drie punten als eerste gaat",
            "De punten samen nemen, zodat je het ene tegen het andere kunt ruilen"
          ],
          "answer": "De punten samen nemen, zodat je het ene tegen het andere kunt ruilen",
          "why": "Praat je over één punt tegelijk, dan wordt het elke keer trekken aan één getal. Liggen ze samen op tafel, dan kun je bijvoorbeeld iets van het tarief afhalen als jij later mag beginnen."
        }
      ],
      "parts": [
        {
          "id": "value",
          "title": "Waarde claimen en creëren",
          "model": { "id": "pm.negotiate.package.value", "after": 1 },
          "teach": [
            "In de meeste deals zitten twee soorten waarde. Waarde claimen is verdelen wat er is: elke euro van het tarief af is van jou of van hen. Dat is verdelend onderhandelen (distributive). Waarde creëren is het geheel groter maken, door punten te ruilen die de twee kanten verschillend waarderen: integratief onderhandelen (integrative).\n\nDe meeste echte deals hebben allebei. De fout is een deal met vijf punten behandelen als vijf losse gevechten.",
            "Uitruilen (logrolling) is ruilen tussen punten: jij geeft toe op wat voor jou minder belangrijk is en voor hen meer, en zij omgekeerd. De onderhandelingsonderzoeker Dean Pruitt beschreef het in de jaren tachtig; het is de motor van elke pakketdeal.\n\nVoorbeeld: de klant vindt de startdatum het belangrijkst, jij de scope. Je start vroeg; zij houden de volledige scope. Allebei krijgen ze hun hoogste prioriteit."
          ],
          "why": [
            "Over één punt als geld kan alleen de een winnen wat de ander verliest. Zodra er meer punten zijn die verschillend wegen, kan het totaal groeien.",
            "Elke kant geeft op wat weinig kost en krijgt wat veel oplevert. Daardoor eindigen beide boven wat een gelijke verdeling van elk punt zou geven."
          ],
          "simpler": [
            "Denk aan een taart die je met een tafelgenoot deelt. Over de omvang van de taart is er niets te winnen, maar wie het marsepein wil en wie de room, kan door te ruilen allebei meer krijgen. Zo kan het geheel waardevoller worden.",
            "Denk aan buren die samen een feest organiseren. De ene heeft een zaal maar geen muziek, de andere een band maar geen zaal. Door te ruilen krijgt elk wat het mist en kost het zelf weinig."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "meso",
          "title": "MESO’s: meerdere pakketten",
          "model": { "id": "pm.negotiate.package.meso", "after": 0 },
          "teach": [
            "MESO’s, multiple equivalent simultaneous offers, zijn twee of drie pakketten die voor jou evenveel waard zijn en die je tegelijk aanbiedt: “Optie A: 20 dagen, start in maart. Optie B: 18 dagen, start in mei, en jullie planner haalt de data op.” Hun keuze laat zien wat zij waarderen.\n\nOnderzoek van Geoffrey Leonardelli, Adam Galinsky en collega’s (2019) wijst erop dat MESO’s kunnen helpen: ze verankeren, komen over als een oprechtere en coöperatievere poging om eruit te komen, en kunnen tot een grotere gezamenlijke winst leiden."
          ],
          "why": [
            "Met pakketten die jou evenveel waard zijn, laat de keuze van de ander zien wat die belangrijk vindt. Jij kunt dan een goed voorstel doen zonder het hardop te hoeven vragen."
          ],
          "simpler": [
            "Denk aan een ijsverkoper die coupes met aardbei en met chocola aanbiedt, tegen dezelfde prijs. Wat de klant kiest, laat zien wat die lekker vindt. Zonder vraag weet de verkoper wat de volgende coupe moet worden."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "build",
          "title": "Pakketten bouwen",
          "teach": [
            "Om pakketten te bouwen, geef je elk punt voor jezelf een score, bijvoorbeeld in punten, en schat je hun scores. Combineer de punten zo dat elk pakket voor jou op hetzelfde totaal uitkomt. Houd het bij twee of drie: meer pakketten kunnen de keuze verlammen.\n\nNa de deal kun je vragen: “Is er een versie die voor ons allebei beter is?” Howard Raiffa noemde dat een verbeterronde na de deal (post-settlement settlement)."
          ],
          "why": [
            "Een score per punt maakt zichtbaar wat je welke ruil waard vindt. Houd je het totaal van elk pakket gelijk, dan kost je elke keuze van de ander precies hetzelfde en kun je geen spijt krijgen."
          ],
          "simpler": [
            "Denk aan een stel dat een vakantie met een vast budget plant. Ze geven elk onderdeel punten: hotel, eten, uitstapjes. Elke reisoptie moet hetzelfde totaal halen. Welke optie ze ook kiezen, het totaal is gelijk, dus ze krijgen nergens spijt van."
          ],
          "example": {
            "kind": "faded",
            "text": "Je onderhandelt met een onderdelenfabrikant over een vervolgproject. Vier punten: het tarief, de startdatum, wie de data opschoont, en of jij aan de directie presenteert. Jij vindt het tarief en de directiepresentatie het belangrijkst. Je denkt dat de klant een vroege start en het vrijhouden van zijn eigen mensen het belangrijkst vindt.",
            "ask": "Welke twee pakketten bied je aan?",
            "reveal": "Bouw twee pakketten die voor jou evenveel waard zijn. Optie A: je volle tarief, een vroege start, jouw team schoont de data op, jij presenteert aan de directie. Optie B: 5% lager tarief, een start een maand later, hun planner schoont de data op, jij presenteert aan de directie.\n\nDe directiepresentatie zit in allebei, want die is voor jou het belangrijkst. Bied beide tegelijk aan en vraag welke beter past. Hun keuze vertelt je hoeveel de vroege start hen waard is."
          },
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "traps",
          "title": "Valkuilen bij ruilen",
          "teach": [
            "Typische valkuilen: punten één voor één afhandelen, zodat er niets meer te ruilen valt; een MESO waarvan de opties voor jou niet echt gelijk zijn; je prioriteiten zo vrij delen dat een harde tegenpartij ze kan gebruiken. Loschelder en collega’s (2014) vonden dat openlijk laten zien welke belangen je met de ander deelt, kan worden uitgebuit.\n\nDeel genoeg over je prioriteiten om te ruilen, nooit je ondergrens. Een scherpe vraag: “Welke van deze vind je het belangrijkst, en waar kun je meebewegen?”"
          ],
          "why": [
            "Wie punten één voor één afhandelt, heeft niets meer om te ruilen. Wie de eigen prioriteiten te vrij deelt, geeft de ander een manier om precies daar te drukken."
          ],
          "simpler": [
            "Denk aan een kaartspel waarin je al je troeven toont. Je tegenstander speelt er dan omheen en gebruikt wat je laat zien om je te slaan. Laat genoeg zien om te ruilen, maar houd je beste kaart voor je."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Hier zijn twee manieren waarop we het kunnen doen. Welke past jullie beter?”",
      "recall": [
        {
          "q": "Jij wilt vooral snel beginnen, de klant wil vooral een lager tarief. Hij vraagt om 5% korting. Wat zeg je?",
          "options": [
            "“Dat kan, als we dan op 1 maart beginnen.”",
            "“Goed, 5% eraf. Kunnen we snel starten?”",
            "“3% korting kan, en dat is mijn laatste bod.”",
            "“Het tarief staat vast, over de start valt te praten.”"
          ],
          "answer": "“Dat kan, als we dan op 1 maart beginnen.”",
          "why": "Jij krijgt de snelle start en hij het lagere tarief: ieder wint op het punt dat het zwaarst telt. Geef je de korting eerst weg en vraag je daarna pas iets, dan hoeft hij niets meer te doen."
        },
        {
          "q": "Je wilt weten wat de klant het belangrijkst vindt, zonder het hem rechtstreeks te vragen. Wat kun je dan het best doen?",
          "hint": "Vraag je bij elke optie af wat je uit zijn reactie kunt aflezen.",
          "options": [
            "Eén sterk pakket aanbieden en het bij bezwaren stap voor stap afbouwen",
            "De open punten in één ronde bespreken en daarna één voorstel indienen",
            "Eerst een extreem bod doen en daarna drie kleinere opties laten volgen",
            "Twee of drie pakketten aanbieden die voor jou evenveel waard zijn"
          ],
          "answer": "Twee of drie pakketten aanbieden die voor jou evenveel waard zijn",
          "why": "Dit heet een MESO: meerdere pakketten van gelijke waarde tegelijk. Wat de ander kiest of afwijst, laat zien wat hij belangrijk vindt."
        },
        {
          "q": "Je geeft punten aan wat een pakket je waard is. Pakket A krijgt 40 voor het tarief, 20 voor de scope en 10 voor de startdatum. Pakket B krijgt 30 en 25 voor tarief en scope. Hoeveel moet de startdatum in B scoren voor hetzelfde totaal?",
          "options": [
            "10 punten",
            "15 punten",
            "20 punten",
            "25 punten"
          ],
          "answer": "15 punten",
          "hint": "Vergelijk wat elk pakket je in totaal waard is.",
          "why": "A = 40 + 20 + 10 = 70 punten. B heeft 70 − 30 − 25 = 15 punten nodig van de startdatum."
        },
        {
          "q": "Je vertelt een klant precies welk punt in de onderhandeling voor jou het zwaarst telt. Waarom kan dat je schaden?",
          "options": [
            "De klant ziet je als minder professioneel zodra je voorkeuren hardop noemt",
            "De deal duurt er een stuk langer door voordat hij rond is",
            "Een harde tegenpartij kan dat gebruiken om meer te eisen",
            "Je kunt daarna geen pakketten meer aanbieden aan de ander"
          ],
          "answer": "Een harde tegenpartij kan dat gebruiken om meer te eisen",
          "why": "Weet hij dat je heel graag snel wilt starten, dan kan hij daar een korting voor vragen. Vertel genoeg om te kunnen ruilen, maar niet hoe hard je iets nodig hebt."
        }
      ],
      "practice": [
        {
          "q": "Bij een onderhandeling over meerdere punten kom je deze begrippen tegen. Welke uitleg hoort bij welk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Verdelend onderhandelen",
              "Verdelen wat er is: elke euro is van jou of van hen"
            ],
            [
              "Integratief onderhandelen",
              "Het geheel groter maken door te ruilen op verschillende prioriteiten"
            ],
            [
              "Uitruilen",
              "Toegeven op wat jou weinig kost en de ander veel waard is"
            ],
            [
              "MESO",
              "Twee of drie pakketten die jou evenveel waard zijn, tegelijk aangeboden"
            ]
          ],
          "why": "Gaat het om één punt, zoals de prijs, dan verliest de een wat de ander wint. Komen er punten bij, dan kun je ruilen: jij start eerder, hij betaalt een beter tarief. Leg je een paar pakketten tegelijk voor, dan zie je aan zijn keuze wat hij belangrijk vindt."
        },
        {
          "q": "Je wilt een klant een paar pakketten aanbieden die voor jou even goed zijn. Zet de stappen in de goede volgorde.",
          "kind": "order",
          "items": [
            "Elk punt voor jezelf een score geven",
            "Inschatten wat diezelfde punten de ander waard zijn",
            "Pakketten maken met voor jou hetzelfde totaal",
            "Twee of drie pakketten tegelijk voorleggen"
          ],
          "why": "Eerst weet je wat elk punt jou waard is en schat je wat het de ander waard is. Daarmee bouw je pakketten met gelijk totaal, en pas dan leg je ze samen voor."
        }
      ],
      "situation": {
        "scene": "Een netbeheerder wil jouw team voor een planningsproject. Inkoop duwt op het dagtarief. De projectleider wil vooral dat je start vóór de winterpiek en dat je twee van haar planners opleidt.",
        "ask": "Hoe geef je het aanbod vorm?",
        "model": "Ik zou stoppen met alleen over het tarief te pingpongen en twee pakketten aanbieden die voor ons evenveel waard zijn. A: ons tarief, start over drie weken, twee planners opgeleid in het werk. B: 5% lager tarief, start na de winterpiek, de training als losse halve dag. Dan vragen welke beter past. Kiezen ze A, dan weten we dat de vroege start hen meer waard is dan die 5%.",
        "rubric": [
          "Gaat van één punt naar meerdere",
          "Bouwt twee pakketten die voor ons evenveel waard zijn",
          "Gebruikt hun keuze om te leren wat zij waarderen"
        ],
        "pushback": {
          "lines": [
            "Inkoop doet niet aan pakketten. We vergelijken dagtarieven, klaar.",
            "Twee opties is een verkooptruc. Geef ons gewoon je beste tarief."
          ],
          "model": "Ik begrijp dat jullie dagtarieven vergelijken, en ons tarief staat in optie A. De tweede optie is geen truc; die laat zien wat een lager tarief betekent voor de start en de training, zodat je beide kunt vergelijken. Wat vindt jullie projectleider belangrijker, de vroege start of het tarief? Zal ik beide op één pagina zetten?",
          "rubric": [
            "Erkent hoe inkoop aanbiedingen vergelijkt",
            "Herhaalt dat beide opties echt zijn en voor ons gelijk",
            "Stelt één pagina voor die de keuze makkelijk maakt"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit waarom je over meerdere punten tegelijk onderhandelt, en hoe twee gelijke aanbiedingen helpen.",
      "terms": [
        {
          "term": "Verdelend onderhandelen",
          "def": "Een vaste hoeveelheid verdelen: wat de ene kant wint, verliest de andere."
        },
        {
          "term": "Integratief onderhandelen",
          "def": "Waarde creëren door punten te ruilen die de twee kanten verschillend waarderen."
        },
        {
          "term": "Uitruilen",
          "def": "Ruilen tussen punten: elke kant geeft toe op wat voor haar minder belangrijk is en voor de ander meer."
        },
        {
          "term": "MESO",
          "def": "Multiple equivalent simultaneous offers: twee of drie pakketten die voor jou evenveel waard zijn, tegelijk aangeboden."
        },
        {
          "term": "Verbeterronde na de deal",
          "def": "Na een deal samen zoeken naar een versie die voor beide kanten beter is (Raiffa)."
        }
      ]
    },
    {
      "id": "pm.negotiate.tactics",
      "gist": "Herken, benoem en bevraag een harde tactiek; het gereedschap van Voss komt uit eenmalige gijzelingen, en bij een vaste klant kost een truc vertrouwen.",
      "title": "Harde tactieken, en gereedschap uit gijzelingsgesprekken",
      "pre": [
        {
          lintOk: 'De opties zijn gesproken antwoorden op het laatste bod; een vakwoord erin klinkt niet als een mens',
          "q": "Je bent het bijna eens over een opdracht die je graag wilt. Gisteren was er geen haast. Nu zegt de ander opeens: “Dit is ons laatste bod, geldig tot vijf uur.” Wat antwoord je?",
          "options": [
            "“Dan teken ik vandaag, als u er snel mee kunt beginnen.”",
            "“Dat haal ik, als we de prijs nog iets naar boven afronden.”",
            "“Wat gebeurt er om vijf uur als ik nog niet getekend heb?”",
            "“Dan houdt het voor mij hier op. Bel me als dat verandert.”"
          ],
          "answer": "“Wat gebeurt er om vijf uur als ik nog niet getekend heb?”",
          "why": "Je weet nog niet of de deadline echt is, en met deze vraag kom je erachter. Is hij echt, dan kan de ander hem uitleggen; anders is er vaak ineens meer tijd. Weglopen past pas als het bod onder je ondergrens ligt. Nu verlies je een opdracht die je wilt."
        }
      ],
      "parts": [
        {
          "id": "steps",
          "title": "Drie stappen tegen druk",
          "teach": [
            "Harde tactieken (hard tactics) zijn zetten die bedoeld zijn om je onder druk te zetten in plaats van het probleem op te lossen: graag of niet, een plotselinge deadline, good cop en bad cop, een belediging, weglopen, of een beperkt mandaat (limited authority): “mijn baas staat het niet toe”.\n\nFisher en Ury (Getting to Yes) raden drie stappen aan: herken de tactiek, benoem hem openlijk, en vraag of hij eerlijk is. “Ik merk dat we een deadline hebben die er vanochtend nog niet was. Waar is die op gebaseerd?”"
          ],
          "why": [
            "Een harde tactiek werkt omdat de ander verwacht dat je reflexmatig toegeeft. Zodra je die benoemt en toetst, moet de ander uitleggen of laten vallen wat voorheen vanzelf werkte."
          ],
          "simpler": [
            "Denk aan een winkelier die zegt: “alleen vandaag deze prijs.” Vraag je rustig waarom precies vandaag, dan blijkt de actie vaak ook morgen te gelden. De druk verdween door een rustige vraag."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "balcony",
          "title": "Naar het balkon gaan",
          "teach": [
            "William Ury voegt in Getting Past No (1991) toe: naar het balkon gaan (go to the balcony). Stel je voor dat je van het toneel stapt en het gesprek van bovenaf bekijkt, zodat je niet op de automatische piloot reageert. In de praktijk: pauzeer, schrijf iets op, vat samen wat je hoorde, of vraag om een korte onderbreking.\n\nDe meeste tactieken verzwakken zodra ze benoemd zijn. Een echte deadline wordt uitgelegd; een die niet echt is, schuift vaak."
          ],
          "why": [
            "Onder druk reageer je op de automatische piloot, en dan beslist de druk voor je. Afstand nemen laat je weer zelf kiezen, en een pauze kost de ander niets maar geeft jou tijd."
          ],
          "simpler": [
            "Denk aan een scheidsrechter die bij een opgewonden spel even het fluitje inhoudt en rustig kijkt. Door afstand ziet die wat er echt gebeurt, en reageert niet op elke schreeuw van het publiek."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "voss",
          "title": "Gereedschap van Voss",
          "teach": [
            "Chris Voss, oud-gijzelingsonderhandelaar van de FBI, leert tactische empathie (tactical empathy) in Never Split the Difference (2016): laten zien dat je snapt hoe de ander het ziet, voor een betere deal. Zijn gereedschap: spiegelen (mirroring), hun laatste één tot drie woorden als vraag herhalen (“Een laatste bod?”); labelen (labelling), het gevoel benoemen dat je hoort (“Het klinkt alsof je van boven druk krijgt”); en de gekalibreerde vraag (calibrated question), een open hoe- of wat-vraag die hen jouw probleem laat oplossen: “Hoe moet ik dat in 10 dagen doen?”"
          ],
          "why": [
            "Wie zich begrepen voelt, verdedigt zich minder en praat meer. Een open vraag laat de ander zelf nadenken over jouw probleem, en dat levert vaak meer op dan een eis of een ja-nee-vraag."
          ],
          "simpler": [
            "Denk aan een huisarts die zegt: “u ziet er moe uit” en dan vraagt hoe de nachten zijn. De patiënt voelt zich gezien en vertelt meer. Een voorgeschreven pil zonder die vragen laat de oorzaak liggen."
          ],
          "example": {
            "kind": "faded",
            "text": "Aan het eind van een prijsgesprek zegt de inkoopmanager van de klant: “Ik zou graag tekenen, maar mijn directeur accepteert nooit meer dan €40.000. Het ligt niet in mijn handen.” Je voorstel is €46.000. Eerder in het gesprek zei ze dat ze zelf tot €50.000 kan goedkeuren.",
            "ask": "Wat doe je?",
            "reveal": "Dit lijkt een beperkt mandaat, ingezet als tactiek. Benoem het vriendelijk en check: “Eerder noemde je dat je tot €50.000 zelf kunt goedkeuren. Is er iets veranderd?”\n\nStel dan een gekalibreerde vraag: “Wat zou je directeur moeten zien om €46.000 te accepteren?” Is de grens echt, ruil dan: “Voor €40.000 doen we twee van de drie locaties.” Zak niet naar €40.000 voor dezelfde scope."
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "caveats",
          "title": "Kanttekeningen en valkuilen",
          "teach": [
            "Kanttekeningen. Het boek van Voss leunt op gijzelingszaken en verhalen, niet op gecontroleerd onderzoek naar zakelijke deals. Een gijzeling is eenmalig; een klant zie je terug, dus een middel dat als truc voelt kost vertrouwen. Labonderzoek ondersteunt een deel: gevoelens onder woorden brengen kan emotie dempen (Lieberman en collega’s, 2007).\n\nOok verankeren heeft grenzen. Extreme eerste biedingen verankeren, maar in één studie eindigden ze vaker zonder deal, vooral als de ander een goed alternatief had (Schweinsberg en collega’s, 2012).",
            "Wat je ziet: junioren die toegeven aan een deadline die niemand testte, of die een belediging met een belediging beantwoorden. Een andere valkuil: zinnen van Voss letterlijk overnemen, wat ingestudeerd klinkt. Gebruik het idee, in je eigen woorden.\n\nZet je zelf harde tactieken in? Fisher en Ury zeggen nee, en de meeste adviesbureaus zijn het daarmee eens, omdat je de klant terugziet. Een scherpe vraag: “Waar is deze deadline op gebaseerd?”"
          ],
          "why": [
            "Een gijzeling is eenmalig, zodat een truc geen gevolgen heeft voor later. Bij een klant die je terugziet, telt vertrouwen mee, en een truc die als truc voelt, kost dat.",
            "Een ingestudeerde zin klinkt als een truc, en juist dat haalt de werking weg. Jouw eigen woorden zijn geloofwaardig omdat ze bij jou passen."
          ],
          "simpler": [
            "Denk aan een trucje uit een kookboek van een sterrenkok. In het restaurant werkt het voor gasten die je nooit meer ziet. Voor je eigen familie die elke week komt eten, valt een truc al snel op en vermindert het vertrouwen.",
            "Denk aan een toneelspeler die de tekst woord voor woord opdreunt. Het publiek merkt dat het geleerd is. Spreek je dezelfde boodschap in eigen woorden, dan komt ze echt over."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Help me even begrijpen waar die deadline vandaan komt.”",
      "recall": [
        {
          "q": "Een inkoper laat je een uur wachten en wil dan meteen een handtekening. Je beslist zelf, en een andere klant voor deze dagen heb je niet. Je wilt eerlijk blijven. Wat past bij het advies van onderhandelaars Fisher en Ury?",
          "options": [
            "“Ik teken nu, als u de betaling een maand vervroegt.”",
            "“Een andere klant wil deze dagen vandaag ook vastleggen.”",
            "“Ik moet dit eerst aan mijn directeur voorleggen.”",
            "“Eerst wachten, dan haast. Zullen we het rustig aan doen?”"
          ],
          "answer": "“Eerst wachten, dan haast. Zullen we het rustig aan doen?”",
          "why": "Fisher en Ury raden aan: herken de truc, noem hem hardop, en vraag of dit eerlijk is. Daarna werkt hij vaak niet meer. Een andere klant of een directeur noemen geeft ook lucht, en mag als het waar is. Hier zou het een leugen zijn, en die komt een keer uit."
        },
        {
          "q": "De klant verhoogt midden in het gesprek ineens zijn eis en je voelt je boos worden. Je collega zei vooraf: “Ga dan naar het balkon.” Wat doe je dan?",
          "hint": "Bedenk wat boosheid met je volgende zin doet.",
          "options": [
            "Je kijkt in gedachten even van een afstand naar het gesprek",
            "Je vraagt of zijn leidinggevende bij het gesprek kan komen",
            "Je legt nog eens rustig uit waarom jouw voorstel eerlijk is",
            "Je zegt dat je boos wordt, zodat hij weet waar je grens ligt"
          ],
          "answer": "Je kijkt in gedachten even van een afstand naar het gesprek",
          "why": "Boos zeg je sneller iets waar je spijt van krijgt. Kijk je even van een afstand, alsof je op een balkon staat, dan zie je wat hij probeert en kun je kiezen wat je doet. Uitleggen is ook een reactie, en die komt nu uit boosheid. Het beeld is van William Ury."
        },
        {
          "q": "Chris Voss raadt vragen aan waardoor de ander gaat meedenken over jouw probleem. Hij noemt dat gekalibreerde vragen. Welke van deze vragen doet dat?",
          "options": [
            "“Is dit echt jullie laatste bod dat nu op tafel ligt?”",
            "“Hoe kan ik dit leveren binnen het budget dat er ligt?”",
            "“Kun je ons op dit punt iets tegemoetkomen?”",
            "“Ben je het met ons eens dat dit eerlijk is?”"
          ],
          "answer": "“Hoe kan ik dit leveren binnen het budget dat er ligt?”",
          "why": "Op “Hoe kan ik…” moet de klant zelf gaan zoeken: misschien schrapt hij werk of schuift hij een datum op. De andere vragen kan hij met ja of nee afdoen, en dan is jouw probleem er nog. Zulke vragen beginnen daarom meestal met hoe of wat."
        },
        {
          "q": "Chris Voss onderhandelde voor de FBI met gijzelnemers en schreef een boek over zijn gesprekstrucs. Je wilt die trucs gebruiken bij een klant met wie je al jaren werkt. Waarom moet je voorzichtig zijn?",
          "options": [
            "Het werkt vooral als beide kanten Engels als moedertaal spreken, anders gaat de nuance verloren",
            "Het werkt pas bij een klant die de technieken van Voss zelf al kent en herkent",
            "Het kost veel meer voorbereidingstijd dan een gewoon gesprek en levert weinig op",
            "Een gijzelnemer zie je één keer, een klant vaker: een truc kost dan vertrouwen"
          ],
          "answer": "Een gijzelnemer zie je één keer, een klant vaker: een truc kost dan vertrouwen",
          "why": "Bij een gijzeling telt één gesprek. Met je klant zit je volgende maand weer aan tafel. Merkt hij dat je een truc op hem gebruikte, dan is hij de volgende keer op zijn hoede. Rustig luisteren en doorvragen kan natuurlijk wel."
        }
      ],
      "practice": [
        {
          "q": "Dit zijn vier technieken voor een lastig gesprek. Welke zet hoort bij welke techniek?",
          "kind": "match",
          "pairs": [
            [
              "Je herhaalt rustig hun laatste woorden als vraag: “Te duur?”",
              "Spiegelen"
            ],
            [
              "Je zegt: “Het klinkt alsof dit voor jullie onder tijdsdruk staat.”",
              "Labelen"
            ],
            [
              "Je vraagt: “Wat heb je nodig om hier ja op te zeggen?”",
              "Gekalibreerde vraag"
            ],
            [
              "Je pauzeert en bekijkt het gesprek van een afstandje",
              "Naar het balkon gaan"
            ]
          ],
          "why": "Ze geven de ander ruimte om meer te vertellen. Herhaal je zijn woorden of zeg je wat je merkt, dan legt hij vaak zelf uit wat er speelt. Met een vraag die met wat of hoe begint, denkt hij mee. Merk je dat je boos wordt, kijk dan eerst even van een afstand."
        },
        {
          "q": "Een collega leest een boek van Chris Voss, die vroeger voor de FBI onderhandelde. Hij wil de zinnen daaruit bij zijn vaste klanten gebruiken. Wat kun je hem eerlijk zeggen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het is uitgebreid getest bij zakelijke deals met vaste klanten",
            "Het bewijs in het boek bestaat vooral uit verhalen over gijzelingen",
            "Het werkt het best als je de zinnen woord voor woord gebruikt",
            "Zinnen die je letterlijk nazegt, klinken ingestudeerd"
          ],
          "answers": [
            "Het bewijs in het boek bestaat vooral uit verhalen over gijzelingen",
            "Zinnen die je letterlijk nazegt, klinken ingestudeerd"
          ],
          "why": "De verhalen zijn spannend, maar een gijzelnemer is geen vaste klant, en goed onderzoek bij zulke klanten is er niet. Een zin die hij uit zijn hoofd leerde, hoort de klant meteen. Hij kan beter het idee gebruiken, zoals eerst goed luisteren, in zijn eigen woorden."
        }
      ],
      "situation": {
        "scene": "In een stuurgroep bij een voedingsfabriek zegt de financieel directeur: “Jullie volgende fase is te duur. Nu 20% eraf, of we stoppen vandaag met het project.” Je sponsor kijkt naar jou.",
        "ask": "Wat zeg je?",
        "model": "Ik zou rustig blijven en het vertragen: “Twintig procent, vandaag?” Dan een label: “Het klinkt alsof het budget echt onder druk staat.” Dan een gekalibreerde vraag: “Wat zou het project moeten laten zien om de huidige prijs waard te zijn?” Ik zou in de kamer niets toegeven, en aanbieden om vrijdag terug te komen met opties, zoals een kleinere fase.",
        "rubric": [
          "Blijft rustig en geeft in de kamer niets toe",
          "Gebruikt een spiegel, een label of een gekalibreerde vraag",
          "Biedt aan om op een vast moment terug te komen met opties"
        ],
        "pushback": {
          "lines": [
            "Ga niet de psycholoog uithangen. Ja of nee: 20%?",
            "Als je tot vrijdag nodig hebt, is het antwoord nee."
          ],
          "model": "Terecht, een eerlijk antwoord: geen 20% voor hetzelfde werk, want dan kunnen we niet leveren waarvoor je betaalt. Ik kan morgen om twaalf uur terugkomen met twee opties: een kleinere fase binnen het lagere budget, of de volledige fase met duidelijke mijlpalen. Welke van die twee helpt je het meest?",
          "rubric": [
            "Geeft een helder antwoord in plaats van uit te wijken",
            "Herhaalt waarom dezelfde scope geen 20% minder kan",
            "Verkort de termijn en biedt concrete opties"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je een harde tactiek herkent en wat je doet als iemand die op jou inzet.",
      "terms": [
        {
          "term": "Harde tactiek",
          "def": "Een zet om onder druk te zetten in plaats van op te lossen: graag of niet, een plotselinge deadline, good cop en bad cop."
        },
        {
          "term": "Beperkt mandaat",
          "def": "Beweren dat iemand anders moet goedkeuren, vaak om nog één concessie los te krijgen."
        },
        {
          "term": "Naar het balkon gaan",
          "def": "Ury’s beeld voor in je hoofd een stap terug doen, zodat je niet op de automatische piloot reageert."
        },
        {
          "term": "Tactische empathie",
          "def": "Laten zien dat je begrijpt hoe de ander het ziet, om het gesprek te sturen (Voss)."
        },
        {
          "term": "Gekalibreerde vraag",
          "def": "Een open hoe- of wat-vraag die de ander vraagt jouw probleem op te lossen (Voss)."
        },
        {
          "term": "Labelen",
          "def": "Het gevoel benoemen dat je hoort: “Het klinkt alsof…” (Voss)."
        }
      ]
    },
    {
      "id": "pm.negotiate.scope",
      "gist": "Scope, tijd en kosten hangen aan elkaar: weiger niet, maar maak de ruil zichtbaar met opties en houd een wijzigingslog bij.",
      "title": "Scope en tijd onderhandelen met een klant",
      "pre": [
        {
          "q": "Halverwege een project met een vaste prijs vraagt de klant om “nog één extra analyse”. Wat is de beste eerste reactie?",
          "options": [
            "Ja zeggen, omdat één analyse in de planning nog wel past",
            "Nee zeggen, omdat de prijs en het werk al vastliggen",
            "Vragen waarvoor hij het nodig heeft, en dan de kosten noemen",
            "Zeggen dat je het uitzoekt, en er volgende week op terugkomen"
          ],
          "answer": "Vragen waarvoor hij het nodig heeft, en dan de kosten noemen",
          "why": "Misschien is iets kleiners genoeg voor wat hij moet beslissen. Weet hij daarna wat het kost, dan kan hij zelf kiezen. Zeg je ja omdat het nog past, dan leert hij dat extra werk niets kost. Met alleen een nee help je hem niet verder."
        }
      ],
      "parts": [
        {
          "id": "triangle",
          "title": "Scope, tijd en kosten",
          "teach": [
            "Scope (wat er geleverd wordt), tijd en kosten hangen aan elkaar; projectmanagers noemen dat de duivelsdriehoek (iron triangle). Beweegt er één, dan moet er iets anders mee.\n\nEen klant die meer vraagt, in dezelfde tijd, voor hetzelfde budget, vraagt je eigenlijk om op kwaliteit in te leveren zonder het te zeggen. Jouw taak is niet weigeren, maar de ruil zichtbaar maken."
          ],
          "why": [
            "Een project levert een afgesproken pakket op in een afgesproken tijd voor een afgesproken bedrag. Er is geen ruimte die vanzelf meegroeit, dus extra werk gaat ten koste van tijd, geld of kwaliteit."
          ],
          "simpler": [
            "Denk aan een deken die precies past op het bed. Trek je de deken naar de voeten, dan komt je schouder bloot. Je kunt niet alle kanten tegelijk dekken zonder een grotere deken."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "log",
          "title": "Het wijzigingslog",
          "teach": [
            "Kleine ja’s tellen op. Vijf “snelle” extraatjes van een dag zijn samen een hele week op een project van 20 dagen.\n\nHoud een simpel wijzigingslog bij: wat werd gevraagd, wanneer, hoeveel werk, wat werd besloten. Dan gaat het gesprek over feiten in plaats van over wie er moeilijk doet.\n\nHet duurste woord in een project is vaak “even”: “Kun je dat er even bij doen?” In geen enkele planning staat een balk die “even” duurt."
          ],
          "why": [
            "Elk extraatje is op zichzelf klein en wordt vaak zonder overleg gedaan. Pas als je ze optelt zie je het effect, en wat genoteerd staat, kun je bespreken zonder ruzie over schuld."
          ],
          "simpler": [
            "Denk aan een huishoudboekje. Elke kleine aankoop lijkt niets, maar het boekje laat zien waar het geld echt heen ging. Zo laat een log zien hoeveel kleine extraatjes samen zijn aangegroeid."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "options",
          "title": "Opties in plaats van een muur",
          "teach": [
            "Bied opties, geen muur: “We kunnen het toevoegen en het eindrapport twee weken opschuiven, of toevoegen en de tweede regio laten vallen, of het als vervolg doen voor vier extra dagen.” Laat de klant kiezen: het is zijn prioriteit. En vraag altijd voor welk besluit het verzoek is; vaak volstaat een lichtere versie."
          ],
          "why": [
            "Een nee laat de klant met lege handen en zonder keuze, een ja zonder prijs verbergt de kosten. Opties leggen de beslissing bij degene die de prioriteiten bepaalt, met de kosten in beeld."
          ],
          "simpler": [
            "Denk aan een garage waar je tijdens de beurt vraagt of de ruitenwissers ook vervangen kunnen worden. De monteur weigert niet, maar legt de keuze neer: nu erbij en de auto blijft langer staan, of op een andere dag."
          ],
          "example": {
            "kind": "worked",
            "text": "Een project tegen vaste prijs bij een netbeheerder: 20 dagen, drie regio’s. In week 3 vraagt de sponsor, de manager bij de klant die eigenaar is van het project, om er een vierde regio bij te doen, “je zit toch al in de data”. Jij schat dat op 4 extra dagen.\n\nStap voor stap: Vraag eerst waar de vierde regio voor is: zit er een vraag van de directie achter? Zet dan de opties neer: de regio erbij voor 4 extra dagen tegen het afgesproken dagtarief; hem ruilen tegen regio 3; of een lichte versie, één kerncijfer voor regio 4, in 1 dag.\n\nVoordat je een prijs noemt voor de extra dagen van een vierde regio, check je bij je engagement manager, die bij jouw bureau verantwoordelijk is voor deze klant. Bevestig de keuze na het gesprek met de sponsor per mail en zet hem in het wijzigingslog.",
            "split": "Voordat je een prijs noemt"
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "confirm",
          "title": "Vastleggen en risico",
          "teach": [
            "Leg het kort vast: een mail na het gesprek met wat er verandert, of bij grotere dingen een wijzigingsverzoek, een kort document met het extra werk, de dagen en de prijs, dat de klant tekent. En check bij je eigen manager voordat je extra dagen toezegt. Misschien mag jij ze niet weggeven, en je bureau draait op voor de kosten.",
            "Bij een vaste prijs ligt het risico van extra werk bij jou; bij een dagtarief betaalt de klant per gewerkte dag en draagt hij dat risico. Scope creep, werk dat beetje bij beetje groeit buiten de afspraak, doet het meeste pijn bij een vaste prijs.\n\nDeskundigen verschillen over gratis extraatjes. Sommigen geven er bewust één, benoemd en gelogd (“deze is van ons”); anderen zeggen dat elk gratis extraatje de klant leert om weer te vragen. Scherpe vraag: “Wat zou je laten vallen om hier ruimte voor te maken?”"
          ],
          "why": [
            "Een mondelinge afspraak vervaagt, een geschreven afspraak blijft staan. En alleen je manager mag beslissen wat het bureau weggeeft, dus een toezegging zonder check kan het bureau geld kosten.",
            "Bij een vaste prijs betaalt de klant hetzelfde, wat er ook bij komt, dus het extra werk kost alleen jou. Bij een dagtarief betaalt de klant mee met elke gewerkte dag en draagt die het risico."
          ],
          "simpler": [
            "Denk aan een medewerker van een verhuisbedrijf die een extra kamer zou meenemen. Die checkt bij de planner of de wagen niet te vol raakt voor het ja komt, en bevestigt het daarna per mail. Zo staat de afspraak vast en loopt het bedrijf geen verrassing op.",
            "Denk aan een taxirit met een vaste prijs tegenover een rit met een meter. Bij de vaste prijs draagt de chauffeur het risico van omrijden door files. Bij de meter betaal jij elke extra minuut."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Doe ik graag. Wat wil je laten schuiven: de datum, de scope of het budget?”",
      "recall": [
        {
          "q": "Een project tegen vaste prijs was gepland op 60 dagen werk. De klant voegde extra verzoeken toe van samen 15 dagen, en jij deed ze zonder de prijs of de planning aan te passen. Met hoeveel procent groeide het werk ten opzichte van de planning?",
          "options": [
            "15%",
            "20%",
            "25%",
            "125%"
          ],
          "answer": "25%",
          "hint": "Kijk waarmee de vraag de extra dagen vergelijkt.",
          "why": "15 extra dagen op 60 geplande dagen: 15 / 60 = 25% meer werk voor dezelfde prijs."
        },
        {
          "q": "Een klant vraagt tijdens je project steeds om kleine extra’s. Je schrijft ze op in een wijzigingslog: de vraag, de uren en het besluit. Later loopt het project uit. Wat heb je dan aan dat log?",
          "hint": "Een maand later weet ieder nog maar de helft. Wat maakt het gesprek dan makkelijker?",
          "options": [
            "Je kunt de losse verzoeken alsnog in rekening brengen",
            "Je kunt samen zien waar de extra tijd is gebleven",
            "Je hoeft nieuwe verzoeken niet meer te bespreken",
            "Je kunt laten zien dat de klant de schuld draagt"
          ],
          "answer": "Je kunt samen zien waar de extra tijd is gebleven",
          "why": "Een verzoek van een uur lijkt niets, maar tien ervan kosten meer dan een dag. In het log staan ze bij elkaar. Dan praten jullie over feiten en niet over wie er lastig doet. Achteraf geld vragen voor iets waarvan je de prijs niet noemde, geeft ruzie."
        },
        {
          "q": "Een klant vraagt extra werk binnen dezelfde tijd en hetzelfde budget. Wat is de beste reactie?",
          "options": [
            "Vriendelijk uitleggen dat het werk buiten het contract valt",
            "Het deze keer doen, en zeggen dat het bij één keer blijft",
            "Hem laten kiezen: later klaar, iets anders eruit, of bijbetalen",
            "Het doen, en de andere onderdelen iets minder grondig maken"
          ],
          "answer": "Hem laten kiezen: later klaar, iets anders eruit, of bijbetalen",
          "why": "Zo ziet de klant wat zijn vraag kost, en hij beslist wat voorgaat. Verwijs je naar het contract, dan heb je gelijk maar helpt het hem niet. Doe je de rest minder grondig, dan betaalt hij met kwaliteit zonder dat hij het weet."
        },
        {
          "q": "Je werkt bij een adviesbureau. Een klant vraagt in het voorbijgaan om twee extra dagen analyse, zonder extra kosten. Die dagen betaalt dan jouw bureau. Wat doe je voordat je iets toezegt?",
          "options": [
            "Met je manager overleggen of het bureau die dagen wil betalen",
            "Het verzoek weigeren, want extra werk valt buiten de afspraak",
            "Kijken of de relatie met de klant goed genoeg is en dan toezeggen",
            "De dagen alvast inplannen en de kosten later met de klant verrekenen"
          ],
          "answer": "Met je manager overleggen of het bureau die dagen wil betalen",
          "why": "Twee dagen weggeven is een besluit over het geld van je bureau, en dat is misschien niet aan jou. Zeg tegen de klant wanneer hij antwoord krijgt. Meteen weigeren hoeft niet, want misschien geeft het bureau de dagen graag. Een goede relatie maakt ze niet gratis."
        }
      ],
      "practice": [
        {
          "q": "Een klant vraagt om extra werk. Zet je stappen in de volgorde waarin je ze zet.",
          "kind": "order",
          "items": [
            "Vragen voor welk besluit het verzoek is",
            "Opties neerzetten met wat het kost of wat ervoor wijkt",
            "De klant laten kiezen",
            "De keuze per mail vastleggen en in het log zetten"
          ],
          "why": "Eerst weet je wat het verzoek dient, dan leg je de opties met hun prijs neer. De klant kiest, en pas daarna leg je de keuze vast zodat de afspraak blijft staan."
        },
        {
          "q": "Tijdens een project komt er steeds werk bij. Welke uitleg hoort bij welk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Scope creep",
              "Werk dat beetje bij beetje groeit buiten de afspraak"
            ],
            [
              "Wijzigingslog",
              "Lijst van wat gevraagd is, hoeveel werk het is en wat besloten werd"
            ],
            [
              "Duivelsdriehoek",
              "Scope, tijd en kosten hangen aan elkaar"
            ],
            [
              "Wijzigingsverzoek",
              "Kort document met extra werk, dagen en prijs dat de klant tekent"
            ]
          ],
          "why": "Scope creep is het sluipende extra werk, het log houdt de feiten vast, de driehoek laat zien dat er iets mee moet bewegen en een wijzigingsverzoek legt het extra werk getekend vast."
        }
      ],
      "situation": {
        "scene": "Twee weken voor het einde van een project tegen vaste prijs bij een onderdelenfabrikant vraagt de plantmanager of je “even dezelfde analyse voor de spuiterij” (paint shop) wilt doen. Jij schat dat op 6 dagen. Je planning heeft geen ruimte meer.",
        "ask": "Wat zeg je tegen hem?",
        "model": "Ik zou zeggen dat ik blij ben dat hij er waarde in ziet, en vragen wat hij voor de spuiterij wil besluiten. Dan: “Dat is ongeveer zes dagen. We kunnen het toevoegen en het eindrapport zo’n twee weken opschuiven, of het als kort vervolg doen na dit project. Binnen de huidige planning gaat het ten koste van de kwaliteit van wat je al gevraagd hebt.” Ik check de vervolgprijs bij mijn manager en bevestig per mail.",
        "rubric": [
          "Vraagt voor welk besluit de extra analyse is",
          "Maakt de ruil in tijd of scope zichtbaar",
          "Biedt opties en legt het schriftelijk vast"
        ],
        "pushback": {
          "lines": [
            "Kom op, je weet al hoe het moet. Het is gewoon dezelfde analyse op andere data.",
            "Als je niet een beetje flexibel kunt zijn, onthoud ik dat als we het over het volgende project hebben."
          ],
          "model": "Je hebt gelijk dat de methode hetzelfde is, en dat scheelt tijd. Het opschonen van de data en de gesprekken met het team van de spuiterij kosten nog steeds zo’n zes dagen. Ik wil juist flexibel zijn, daarom bied ik opties in plaats van een nee. Zal ik je morgen een voorstel van één pagina sturen voor een kort vervolg, zodat je deze week kunt beslissen?",
          "rubric": [
            "Erkent dat de methode herbruikbaar is",
            "Herhaalt wat het extra werk echt kost",
            "Stelt een concreet vervolg voor waar hij deze week over kan beslissen"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je omgaat met een klant die bij een project tegen vaste prijs steeds om “nog één ding” vraagt.",
      "terms": [
        {
          "term": "Scope creep",
          "def": "Werk dat beetje bij beetje groeit buiten wat is afgesproken, zonder dat tijd of budget meegaan."
        },
        {
          "term": "Wijzigingslog",
          "def": "Een lijst van gevraagde wijzigingen met het werk dat ze kosten en het besluit dat is genomen."
        },
        {
          "term": "Vaste prijs",
          "def": "Een afgesproken prijs voor een afgebakende scope; extra werk vraagt een nieuwe afspraak."
        },
        {
          "term": "Duivelsdriehoek",
          "def": "Scope, tijd en kosten hangen samen: verander je er één, dan moet minstens één andere mee."
        },
        {
          "term": "Wijzigingsverzoek",
          "def": "Een kort schriftelijk voorstel voor extra of ander werk, met dagen en prijs, dat de klant goedkeurt."
        },
        {
          "term": "Dagtarief",
          "def": "Een prijs per gewerkte dag; de klant betaalt de echte dagen en draagt het risico van extra werk."
        }
      ]
    },
    {
      "id": "pm.negotiate.price",
      "gist": "Een eerste “te duur” is informatie: vraag eerst waarmee vergeleken, houd je tarief vast en beweeg de scope.",
      "title": "Als de klant op je tarief duwt",
      "pre": [
        {
          "q": "Inkoop zegt: “Jullie tarief is 10% te hoog.” Wat is meestal de beste eerste stap?",
          "options": [
            "Vragen waarmee ze het vergelijken, en wat het budget is",
            "Meteen 5% eraf bieden om te laten zien dat je flexibel bent",
            "Uitgebreid uitleggen hoe je iedere dag van het tarief opbouwde",
            "Zeggen dat de prijs niet ter discussie staat"
          ],
          "answer": "Vragen waarmee ze het vergelijken, en wat het budget is",
          "why": "Je moet eerst weten welk probleem je oplost: een budgetplafond, een goedkopere offerte voor minder werk, of een inkoper met een besparingsdoel."
        }
      ],
      "parts": [
        {
          "id": "ask",
          "title": "Eerst vragen, niet verdedigen",
          "teach": [
            "Prijsdruk (fee pressure), een klant die je prijs omlaag duwt, is normaal en vaak deel van het werk van een inkoper. Veel inkoopafdelingen hebben een besparingsdoel (savings target), een bedrag dat ze per jaar moeten besparen op wat ze inkopen, en vragen elke leverancier routinematig om korting. Een eerste “te duur” is dus informatie, geen oordeel.",
            "Begin met vragen, niet met verdedigen. “Te hoog vergeleken met wat?” “Welk budget hebben jullie hiervoor?” “Gaat het om het totaal of om het dagtarief?” De antwoorden laten zien welk probleem je oplost: een budgetplafond, een goedkopere offerte voor minder werk, of een inkoper die een besparing moet laten zien.\n\nArgumenteer daarna vanuit waarde, niet vanuit uren: wat het resultaat hen waard is, in hun eigen cijfers."
          ],
          "why": [
            "Inkopers worden vaak afgerekend op besparingen, dus vragen om korting hoort bij hun werk. Het zegt daarom weinig over jouw prijs en veel over hun doel.",
            "Zonder te weten waarmee je wordt vergeleken en wat het budget is, verdedig je tegen een onbekend punt. Een vraag laat zien welk probleem je moet oplossen."
          ],
          "simpler": [
            "Denk aan een bouwmarkt waar vaste klanten routinematig vragen of de planken wat goedkoper kunnen. Voor de verkoper is dat een gewoonte, geen belediging. Het zegt weinig over de plank en veel over de klant.",
            "Denk aan een reisbureau waar een klant zegt dat de reis te duur is. De medewerker vraagt: vergeleken met welke reis, en welk budget? Zo blijkt of het om de prijs, de reisduur of het hotel gaat."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "rate",
          "title": "Tarief vast, scope beweegt",
          "teach": [
            "Een gangbare regel onder consultants: houd het tarief vast en beweeg de scope. Tariefvastheid (rate integrity) betekent dat je dagtarief hetzelfde blijft bij alle klanten en gesprekken, zodat het geloofwaardig blijft. Verlaag het totaal door minder te doen: minder locaties, een lichter rapport, hun planner die de data ophaalt.\n\n“Binnen dat budget kunnen we twee locaties doen in plaats van drie” houdt je tarief heel en geeft de inkoper een echte keuze."
          ],
          "why": [
            "Verlaag je het dagtarief, dan lijkt het eerste tarief te hoog en verliest elk volgend tarief geloofwaardigheid. Minder werk voor minder geld houdt de prijs per dag eerlijk en geeft de inkoper toch een lager totaal."
          ],
          "simpler": [
            "Denk aan een broodjeszaak die de prijs van een broodje niet verlaagt, maar bij een krap budget een kleiner broodje zonder drankje aanbiedt. De prijs per broodje blijft geloofwaardig en het totaal past."
          ],
          "example": {
            "kind": "worked",
            "text": "Een inkoper bij een voedingsconcern schrijft: “Jullie voorstel van €48.000 ligt boven ons budget van €40.000. Kunnen jullie daaraan voldoen?” Het werk is 40 dagen tegen €1.200.\n\nStap 1, vraag: is €40.000 een hard budget of een streven? Is er een andere offerte, en voor dezelfde scope? Stel dat het een hard budget is.\n\nStap 2, houd het tarief vast en beweeg de scope: €40.000 / €1.200 is ongeveer 33 dagen, dus er moeten zo’n 7 dagen uit, bijvoorbeeld de derde locatie en de tweede workshop.\n\nStap 3, schrijf het kort: “Voor €40.000 doen we twee locaties en één workshop. Voor alle drie de locaties blijft het €48.000. Wat heeft je voorkeur?”"
          },
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "levers",
          "title": "Hefbomen en kort schrijven",
          "teach": [
            "Andere hefbomen dan de prijs, zoals de betalingstermijn (payment terms: hoe snel en in welke stappen je betaald wordt), een langere verbintenis of een referentiecase, zijn ook te ruilen. Bied ze in het gesprek één voor één aan en zeg wat ze opleveren: “Als jullie binnen 30 dagen betalen in plaats van 60, nemen we de overdrachtssessie kosteloos mee.”\n\nGeef je toch korting, maak hem dan voorwaardelijk en noem hem één keer, in één zin, nooit als openingscadeau.",
            "Schrijf het zoals je het zegt: kort en zeker. “Ons tarief voor drie locaties is €48.000. Binnen €40.000 kunnen we er twee doen.” Stop dan, zonder “we hopen dat dit acceptabel is” of “sorry dat het wat hoog is”.\n\nTypische valkuil: drie alinea’s die elke dag rechtvaardigen, wat uitnodigt tot discussie over elke dag. Een scherpe vraag voordat je antwoordt: “Welk probleem los ik op: een budget, een vergelijking of een besparingsdoel?”"
          ],
          "why": [
            "Een betalingstermijn of langere verbintenis kost jou weinig en levert de klant of jou iets op. Daarom kun je ze ruilen zonder dat je tarief verandert.",
            "Lange uitleg laat de ander elke zin controleren, en elke verontschuldiging zegt dat je zelf twijfelt. Kort en zeker geeft weinig om over te discussiëren."
          ],
          "simpler": [
            "Denk aan een camping die de prijs per nacht laat staan, maar korting geeft aan wie langer blijft of vooraf betaalt. Het tarief blijft gelijk, de voorwaarden bewegen. Zo blijft de camping bij de prijs en kiest de gast wat het best past.",
            "Denk aan een bord bij een zwembad met alleen de prijs erop. Geen excuus, geen uitleg. Kort en zeker leest als vast en eerlijk, terwijl alinea’s uitleg uitnodigen tot discussie."
          ],
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We werken graag binnen jullie budget. Welk deel wil je eruit laten?”",
      "recall": [
        {
          "q": "Een inkoper vraagt 8% korting op je vaste prijs van €60.000. Je houdt je dagtarief van €1.200 vast en biedt in plaats daarvan minder werk. Hoeveel dagen moeten er uit de planning om die 8% te halen?",
          "options": [
            "4 dagen",
            "4,3 dagen",
            "8 dagen",
            "46 dagen"
          ],
          "answer": "4 dagen",
          "hint": "Begin bij het bedrag in euro’s dat de inkoper eraf wil.",
          "why": "8% × €60.000 = €4.800. €4.800 / €1.200 = 4 dagen."
        },
        {
          "q": "Je gaat zo een prijsgesprek in. Een collega zegt: “Denk aan je tariefvastheid.” Wat raadt hij je aan?",
          "hint": "Stel dat een klant vraagt waarom je dit tarief rekent. Wat kun je bij elke optie antwoorden?",
          "options": [
            "Laat je tarief ieder jaar door een accountant controleren",
            "Verhoog je tarief iedere januari met de inflatie van dat jaar",
            "Neem het tarief over dat de klant voor leveranciers gebruikt",
            "Vraag bij elke klant hetzelfde dagtarief, dan geloven ze je prijs"
          ],
          "answer": "Vraag bij elke klant hetzelfde dagtarief, dan geloven ze je prijs",
          "why": "Als je tarief bij iedere vraag zakt, leert de klant dat vragen loont. En klanten vertellen elkaar wat ze betalen. Wil iemand minder uitgeven, dan haal je werk uit de opdracht. Zo daalt het totaal, maar blijft een dag van jou hetzelfde waard."
        },
        {
          "q": "Inkoop zegt dat je tarief te hoog is. Welke vraag helpt eerst het meest?",
          "options": [
            "“Te hoog vergeleken met wat?”",
            "“Zou een kleine korting helpen?”",
            "“Welke andere bureaus heb je gevraagd?”",
            "“Welk tarief zou je dan wel accepteren?”"
          ],
          "answer": "“Te hoog vergeleken met wat?”",
          "why": "Misschien is een ander bureau goedkoper, maar levert dat minder werk. Of zijn budget is gewoon op. Dat vraagt elk om een ander antwoord. Vraag je meteen naar een korting of een lager tarief, dan heb je al half toegegeven."
        },
        {
          "q": "Een klant wil een lager totaalbedrag. Je dagtarief wil je houden, en het totaal verlaag je alleen als er iets tegenover staat. Wat kun je daarvoor vragen?",
          "options": [
            "De afbakening van het werk uit je voorstel schrappen",
            "Je proces voor wijzigingsverzoeken voor deze klant schrappen",
            "Een snellere betaling of een langere verbintenis",
            "Het extra werk in plaats daarvan in het weekend doen"
          ],
          "answer": "Een snellere betaling of een langere verbintenis",
          "why": "Beide zijn geld waard voor jou, dus ze kunnen een lager totaal compenseren. De andere verzwakken je bescherming of kosten je onbetaalde tijd."
        }
      ],
      "practice": [
        {
          "q": "Een inkoper wil dat je goedkoper wordt. Welke uitleg hoort bij welk woord uit zo’n gesprek?",
          "kind": "match",
          "pairs": [
            [
              "Prijsdruk",
              "De klant duwt je prijs omlaag"
            ],
            [
              "Besparingsdoel",
              "Bedrag dat inkoop per jaar moet besparen"
            ],
            [
              "Tariefvastheid",
              "Je dagtarief blijft gelijk bij alle klanten"
            ],
            [
              "Betalingstermijn",
              "Hoe snel en in welke stappen je betaald wordt"
            ]
          ],
          "why": "De inkoper drukt vaak omdat hij zelf een bedrag moet besparen. Houd je je dagtarief gelijk, dan leert hij dat duwen daar niet werkt. Over iets anders kun je wel praten: krijg je sneller betaald, dan is dat voor jou ook geld waard."
        },
        {
          "q": "Inkoop zegt dat je te duur bent. Zet in volgorde wat je doet, van hun opmerking tot je antwoord op papier.",
          "kind": "order",
          "items": [
            "Vragen waarmee ze je tarief vergelijken",
            "Laten zien wat het resultaat hen waard is",
            "Aan je tarief vasthouden en dan minder werk voorstellen",
            "Dat voorstel kort en zeker op papier zetten"
          ],
          "why": "Eerst haal je boven waarmee ze vergelijken, dan zet je de waarde neer. Daarna bied je minder werk aan tegen hetzelfde tarief, en dat schrijf je kort en zeker op."
        }
      ],
      "situation": {
        "scene": "Een inkoper bij een metaalbedrijf belt: “Jullie tarief is €1.200, je concurrent rekent €1.000. Ga daarnaartoe, anders kunnen we niet verder.” De projectleider heeft je verteld dat zij de voorkeur geeft aan jouw team.",
        "ask": "Wat zeg je?",
        "model": "Ik zou eerst vragen: “Is dat voor dezelfde scope en dezelfde ervaring?” Dan houd ik ons tarief vast en bied ik een lager totaal: “Voor het budget dat je in gedachten hebt, kunnen we de eerste twee lijnen doen in plaats van drie.” Een verbintenis voor drie fases of snellere betaling kan ik als ruil bieden, maar geen kale korting. En ik bevestig het in een korte, zekere mail.",
        "rubric": [
          "Vraagt waar de vergelijking op gebaseerd is",
          "Houdt het tarief vast en verlaagt het totaal via de scope",
          "Biedt ruilen in plaats van kale korting"
        ],
        "pushback": {
          "lines": [
            "Ik heb geen twee lijnen nodig. Ik wil drie lijnen voor €1.000. Simpel.",
            "Jullie projectleider betaalt niet. Ik wel."
          ],
          "model": "Helder, jij gaat over het budget, en dat respecteer ik. Voor €1.000 kan ik je niet hetzelfde team geven voor drie lijnen; dan moet ik hoeken afsnijden die jij gaat merken. Wat ik wel kan bieden: drie lijnen met een lichter rapport, of twee lijnen met alles erop en eraan. Zal ik je vanmiddag beide opties sturen?",
          "rubric": [
            "Erkent dat de inkoper over het budget gaat",
            "Herhaalt waarom het tarief blijft",
            "Biedt twee concrete opties met een tijdstip"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je een inkoper antwoordt die zegt dat je tarief te hoog is, zonder je tarief te verlagen.",
      "terms": [
        {
          "term": "Prijsdruk",
          "def": "Een klant die je prijs omlaag duwt; vaak een vast onderdeel van het werk van een inkoper."
        },
        {
          "term": "Besparingsdoel",
          "def": "Het bedrag dat een inkoopafdeling moet besparen op wat ze inkoopt, vaak per jaar."
        },
        {
          "term": "Tariefvastheid",
          "def": "Je dagtarief gelijk houden bij alle klanten en gesprekken, zodat het geloofwaardig blijft."
        },
        {
          "term": "Betalingstermijn",
          "def": "Hoe snel en in welke stappen je betaald wordt, bijvoorbeeld binnen 30 dagen per fase."
        }
      ]
    },
    {
      "id": "pm.negotiate.terms",
      "gist": "Zwakke voorwaarden kosten je bij een vaste prijs vaak meer dan een zwakke prijs: leg aannames, klantafhankelijkheden en acceptatiecriteria vroeg vast.",
      "title": "Aannames en voorwaarden naast de prijs",
      "pre": [
        {
          "q": "In je voorstel staat dat de klant in week 1 schone data aanlevert. Het is nu week 3 en er is nog niets. Je planning klopt niet meer. Wat helpt je nu het meest?",
          "hint": "Denk vooruit naar het gesprek over extra tijd of geld. Waarop kun je dan steunen?",
          "options": [
            "Een vriendelijke herinnering sturen aan wie de data heeft, met de sponsor in cc",
            "In de weekenden werken om de twee verloren weken in te halen",
            "Je eigen manager vragen de sponsor erover te bellen",
            "Op die afspraak wijzen en samen een nieuwe datum of prijs afspreken"
          ],
          "answer": "Op die afspraak wijzen en samen een nieuwe datum of prijs afspreken",
          "why": "Jullie hebben het vooraf afgesproken, dus nu mag de planning ook mee veranderen. Een herinnering kan geen kwaad, maar de verloren weken krijg je er niet mee terug. Werk je die zelf in, dan leert de klant dat te laat leveren niets kost."
        }
      ],
      "parts": [
        {
          "id": "assume",
          "title": "Aannames en afhankelijkheden",
          "teach": [
            "De prijs is één regel van een deal. De voorwaarden (terms) zijn alle andere afspraken: wat jij levert, wat de klant aanlevert, wanneer je betaald wordt, hoe een resultaat wordt geaccepteerd, en wat er gebeurt als er iets verandert. Bij een vaste prijs kosten zwakke voorwaarden je vaak meer dan een zwakke prijs.\n\nDanny Ertel en Mark Gordon (The Point of the Deal, 2007) stellen dat onderhandelaars moeten mikken op een deal die in de praktijk werkt, niet alleen op een handtekening.",
            "Een aanname (assumption) is een voorwaarde waar je prijs van afhangt, opgeschreven: “Data uit het planningssysteem is beschikbaar in week 1”, “Bij elke workshop zijn twee ploegleiders”. Valt er een weg, dan is die aanname de basis voor een wijzigingsverzoek.\n\nEen klantafhankelijkheid (client dependency) is iets wat de klant moet leveren om de planning te laten kloppen: data, mensen, toegang, een besluit. Zet elk ervan met een datum in het voorstel, net zo duidelijk als je eigen opleveringen."
          ],
          "why": [
            "Een prijs zegt niets over wat je levert, wat de klant levert en wanneer iets af is. Die voorwaarden bepalen waar het risico terechtkomt, en bij een vaste prijs ligt dat risico bij jou.",
            "Je prijs rust op dingen die je niet zelf in de hand hebt. Staan ze opgeschreven, dan wordt een afwijking een gewone wijziging en geen ruzie over wie wat beloofde."
          ],
          "simpler": [
            "Denk aan een huurcontract. De huurprijs is slechts een deel. De rest bepaalt wie schade herstelt, wanneer je betaalt en wat er gebeurt bij vertrek. Daar gaat het later over, niet over het bedrag.",
            "Denk aan een cateraar die een buffet verzorgt. De prijs gaat uit van het aantal gasten dat de gastvrouw op tijd doorgeeft. Staat dat opgeschreven, dan is een late wijziging gewoon extra werk en geen verwijt."
          ],
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "accept",
          "title": "Acceptatie en betaling",
          "teach": [
            "Acceptatiecriteria (acceptance criteria) zeggen wanneer een oplevering af is: “Het rapport is geaccepteerd als de stuurgroep, het groepje directeuren van de klant dat toezicht houdt, het heeft besproken, of tien werkdagen na oplevering zonder schriftelijk commentaar.” Zonder die criteria heeft “nog één ronde” geen eind.\n\nBetaalafspraken zijn belangrijk voor een klein bureau: factureren per fase of per maand, betaald binnen 30 dagen, houdt je geld in de pas met je werk."
          ],
          "why": [
            "Zonder een afgesproken eindpunt kan elke opmerking een nieuwe ronde starten. Criteria maken af-zijn een feit in plaats van een mening, en betalen per fase houdt je geld in de pas met je werk."
          ],
          "simpler": [
            "Denk aan iemand die een tuin laat aanleggen. De tuin is pas af bij de eindschouw: alle borders erin en het gras gezaaid. Zonder die afspraak blijft de opdrachtgever zeggen dat er nog iets mist."
          ],
          "example": {
            "kind": "faded",
            "text": "Je schrijft een voorstel tegen vaste prijs voor een onderzoek van 6 weken bij een zuivelfabriek: €36.000. De fabrieksmanager zegt: “Houd het simpel, één pagina. We vertrouwen elkaar.” Je hebt lijndata uit hun systeem nodig, twee operators bij elke workshop, en een besluitoverleg in week 5.",
            "ask": "Wat zet je op die ene pagina?",
            "reveal": "Eén pagina kan het dragen. De opleveringen, dan drie aannames met data: lijndata in week 1, twee operators per workshop, een besluitoverleg in week 5. Acceptatie: het rapport is geaccepteerd na het overleg in week 5, of tien werkdagen na oplevering zonder commentaar. Betaling: de helft bij de start, de helft bij acceptatie.\n\nBreng het als eenvoudige bescherming: “Als een van deze dingen schuift, bespreken we wat er meeschuift, zodat niemand verrast wordt.”"
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "early",
          "title": "Vroeg afspreken, vaag vermijden",
          "teach": [
            "Onderhandel voorwaarden vroeg, als de goede wil het grootst is, niet na het eerste probleem. Breng ze als bescherming voor beide kanten: “Zo weet jij precies wat je krijgt, en weten we allebei wat er gebeurt als de data te laat is.”\n\nCheck juridische voorwaarden, zoals aansprakelijkheid (liability) of intellectueel eigendom (intellectual property), wie eigenaar is van wat je maakt, bij je eigen bureau; een junior tekent die niet alleen.",
            "Wat je ziet: voorstellen vol methode en zonder aannames, of aannames zo vaag (“goede samenwerking”) dat ze niets beschermen. Een andere valkuil: voorwaarden laten vallen in de laatste ronde om de deal rond te krijgen.\n\nDeskundigen verschillen over hoeveel je opschrijft; een lang contract kan wantrouwen uitstralen, en sommige vertrouwde relaties draaien op twee pagina’s. De meesten raden aan om minstens aannames, afhankelijkheden en acceptatie op papier te zetten. Een scherpe vraag: “Als dit in week 4 misgaat, wat hadden we dan willen opschrijven?”"
          ],
          "why": [
            "De goede wil is het grootst voordat er iets misgaat, en dan voelt een regel als bescherming en niet als wantrouwen. Een gesprek vooraf is makkelijker dan een conflict achteraf.",
            "Een te vage aanname beschermt niets, omdat niemand kan aantonen dat die geschonden is. En wie voorwaarden in de laatste ronde laat vallen, geeft de bescherming op waar de deal op rustte."
          ],
          "simpler": [
            "Denk aan teamgenoten bij een sportclub die vooraf afspreken wie de bus rijdt. Voordat iemand zich ergert, is dat makkelijk. Pas bij een lege tank of een gemiste wedstrijd ruziën is veel moeilijker.",
            "Denk aan een recept dat zegt “bak het goed” zonder temperatuur of tijd. Niemand kan zeggen dat het mis ging, dus het beschermt niets. Een recept met de juiste oventemperatuur laat precies zien wat afweek."
          ],
          "ask": [
            "r2",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Laten we opschrijven wat we elk nodig hebben, dan weten we allebei wat er gebeurt als het schuift.”",
      "recall": [
        {
          "q": "In je offerte schrijf je: “We krijgen op de meetdagen toegang tot de productielijn.” Waarom zet je dat erin?",
          "options": [
            "Dan is de klant verplicht om de lijn te laten draaien",
            "Dan weet de klant welke metingen je gaat doen",
            "Dan krijg je het geld ook als de metingen mislukken",
            "Dan kun je over de prijs praten als dat niet lukt"
          ],
          "answer": "Dan kun je over de prijs praten als dat niet lukt",
          "why": "Je prijs rekent erop dat je op die dagen kunt meten. Staat de lijn stil of mag je er niet bij, dan kost dat extra dagen. Omdat de voorwaarde op papier staat, kun je daarover opnieuw praten. Het verplicht de klant tot niets: het zegt alleen waar je van uitging."
        },
        {
          "q": "Een opdrachtgever blijft commentaar sturen op je rapport en keurt het niet goed. Wat had je vooraf met acceptatiecriteria kunnen regelen?",
          "hint": "Denk aan het woord acceptatie: wie accepteert wat, en op welke grond?",
          "options": [
            "Wanneer een oplevering als af telt",
            "Hoeveel iedere fase van het werk kost",
            "Wie het contract namens de klant mag tekenen",
            "Hoe vaak het team tussentijds mag bijsturen"
          ],
          "answer": "Wanneer een oplevering als af telt",
          "why": "Spreek je vooraf af dat het rapport af is als bijvoorbeeld de vijf gevraagde vragen beantwoord zijn, dan kun je die nalopen. Zonder zo’n afspraak kan hij steeds iets nieuws willen, en werk jij gratis door."
        },
        {
          "q": "Je weet dat late data van de klant je planning kan breken. Wanneer spreek je het best af wat de klant levert en wanneer je werk klaar is?",
          "options": [
            "Nadat het eerste probleem zich voordoet, zodat het concreet is",
            "Vroeg, als de goede wil het grootst is",
            "Bij de oplevering, als beide kanten het resultaat kunnen zien",
            "Pas als de klant er zelf over begint"
          ],
          "answer": "Vroeg, als de goede wil het grootst is",
          "why": "Vroeg afgesproken lezen ze als bescherming voor beide kanten. Na een probleem lezen ze als een claim."
        },
        {
          "q": "Je schrijft een voorstel voor een verbeterproject van zes weken. Je planning klopt alleen als de klant ook op tijd zijn deel doet. Wat moet je daarom in het voorstel zetten?",
          "options": [
            "Hoe jouw team het proces in kaart gaat brengen",
            "Hoeveel je per dag in rekening brengt",
            "Hoeveel workshops jouw team wil geven",
            "Wanneer de stuurgroep over de volgende fase beslist"
          ],
          "answer": "Wanneer de stuurgroep over de volgende fase beslist",
          "why": "Dit heet een klantafhankelijkheid. Beslist de stuurgroep twee weken later, dan ligt je werk stil, hoe hard je ook je best doet. Staat het moment in het voorstel, dan plannen ze het in. Je methode, tarief en workshops heb je zelf in de hand."
        }
      ],
      "practice": [
        {
          "q": "In een offerte voor een klantproject staan vaak deze vier dingen. Welke uitleg hoort bij elk?",
          "kind": "match",
          "pairs": [
            [
              "Aanname",
              "Een voorwaarde waar je prijs van afhangt, opgeschreven"
            ],
            [
              "Klantafhankelijkheid",
              "Iets wat de klant moet leveren voor je planning"
            ],
            [
              "Acceptatiecriteria",
              "Wanneer een oplevering als af telt"
            ],
            [
              "Intellectueel eigendom",
              "Wie eigenaar is van wat je maakt"
            ]
          ],
          "why": "Over deze vier dingen krijg je later het snelst ruzie. Komt de data te laat, dan kun je wijzen op wat er staat. Weet iedereen wanneer iets af is, dan blijft een klant niet om aanpassingen vragen. Van wie het gemaakte werk is, regel je vooraf met je eigen bureau."
        },
        {
          "q": "Je schrijft een kort voorstel voor een klant. Je wilt voorkomen dat jullie later ruzie krijgen over extra kosten of vertraging. Wat zet je er minstens in? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De methode van je team per fase",
            "De aannames waar je prijs van afhangt",
            "Wat de klant moet leveren, met een datum erbij",
            "Wanneer een rapport of ander resultaat als goedgekeurd geldt",
            "Hoe je team een werkdag invult"
          ],
          "answers": [
            "De aannames waar je prijs van afhangt",
            "Wat de klant moet leveren, met een datum erbij",
            "Wanneer een rapport of ander resultaat als goedgekeurd geldt"
          ],
          "why": "Ruzie ontstaat als iets tegenvalt en niemand weet wie dat betaalt. Staat er waar je van uitgaat, wat de klant wanneer levert en wanneer iets af is, dan kunnen jullie dat nalezen. Hoe je team zijn dag indeelt, verandert daar niets aan."
        }
      ],
      "situation": {
        "scene": "In week 2 van een project tegen vaste prijs bij een onderdelenfabrikant zegt de productiemanager: “We kunnen je deze maand geen operators geven voor de workshops. Doe het maar met de engineers.” In je voorstel staan operators in de workshops als aanname.",
        "ask": "Hoe reageer je?",
        "model": "Ik zou rustig naar de aanname verwijzen, niet als wapen: “We hebben de planning gebouwd op operators erbij, omdat zij weten waar de lijn echt stilvalt.” Dan opties: de workshops naar volgende maand en de einddatum verschuiven, twee korte sessies bij de ploegwissel, of doorgaan met engineers en het risico voor het resultaat vastleggen. Hij kiest; ik bevestig per mail.",
        "rubric": [
          "Verwijst rustig naar de opgeschreven aanname",
          "Legt uit waarom die belangrijk is voor het resultaat",
          "Biedt opties en bevestigt de keuze schriftelijk"
        ],
        "pushback": {
          "lines": [
            "Verschuil je niet achter de kleine lettertjes. We zijn toch partners?",
            "De engineers kennen de lijn sowieso beter dan de operators."
          ],
          "model": "Dat zijn we, en daarom heb ik het opgeschreven: zodat we dit gesprek nu kunnen voeren, niet in week 6. Jullie engineers kennen de machines; de operators weten waar het werk echt stokt, en ik wil ze allebei. Kunnen we volgende week twee sessies van anderhalf uur bij de ploegwissel doen? Ik stuur je een korte notitie met wat er verandert.",
          "rubric": [
            "Erkent het partnerschap",
            "Herhaalt waarom operators nodig zijn voor een degelijk resultaat",
            "Stelt een kleiner, concreet alternatief en een schriftelijke notitie voor"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit welke voorwaarden naast de prijs je in elk voorstel zet, en waarom.",
      "terms": [
        {
          "term": "Aanname",
          "def": "Een opgeschreven voorwaarde waar je prijs van afhangt; valt hij weg, dan is hij de basis voor een wijzigingsverzoek."
        },
        {
          "term": "Klantafhankelijkheid",
          "def": "Iets wat de klant moet leveren om de planning te laten kloppen: data, mensen, toegang, een besluit."
        },
        {
          "term": "Acceptatiecriteria",
          "def": "De afgesproken toets voor wanneer een oplevering als af telt."
        },
        {
          "term": "Intellectueel eigendom",
          "def": "Wie eigenaar is van wat je maakt, zoals modellen, tools en rapporten."
        }
      ]
    },
    {
      "id": "pm.negotiate.renegotiate",
      "gist": "Heropen een deal zodra je het ziet, met feiten, scheid de oorzaak van de oplossing, en benoem eerst je eigen aandeel.",
      "title": "Een deal heropenen midden in een project",
      "pre": [
        {
          "q": "Halverwege een project tegen vaste prijs zie je een overschrijding van 8 dagen aankomen, omdat de data van de klant drie weken te laat kwam. Wat is het best?",
          "options": [
            "De dagen zelf opvangen, en er bij het volgende project iets voor vragen",
            "Er nu over beginnen, en een paar keuzes voorleggen",
            "Nu een rekening voor 8 dagen sturen, met de reden erbij",
            "Eerst een maand kijken hoeveel dagen het team kan inhalen"
          ],
          "answer": "Er nu over beginnen, en een paar keuzes voorleggen",
          "why": "Vroeg zijn er nog keuzes: minder doen, later klaar zijn of bijbetalen. Stuur je een rekening, dan kies jij voor hem en wordt het ruzie. Kijken of je het inhaalt klinkt netjes, maar kost een maand waarin hij kon kiezen. Vang je het zelf op, dan leert hij dat late data niets kost."
        }
      ],
      "parts": [
        {
          "id": "early",
          "title": "Heropenen zodra je het ziet",
          "teach": [
            "Soms moet een deal open: een aanname viel weg, het doel van de klant veranderde, of je eigen schatting klopte niet. Heronderhandelen is normaal in projecten; wat vertrouwen schaadt, is verrassing.\n\nEen bruikbare vuistregel: kaart het aan zodra je het ziet, met feiten, zolang er nog opties zijn. Een prognose (forecast) in week 3 opent een gesprek; een overschrijding (overrun) op de eindfactuur opent een conflict."
          ],
          "why": [
            "Een prognose laat nog opties open, een overschrijding op de factuur niet meer. Hoe eerder je het meldt, hoe meer er te kiezen valt en hoe minder het op een verrassing lijkt."
          ],
          "simpler": [
            "Denk aan een aannemer die belt zodra het hout later binnenkomt. Er kan nog omgepland worden. Hoort de bouwheer het pas bij de eindfactuur, dan valt er niets meer te kiezen en volgt ruzie."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "cause",
          "title": "Oorzaak los van oplossing",
          "teach": [
            "Scheid de oorzaak van de oplossing. Spreek eerst af wat er gebeurd is, met het wijzigingslog en de opgeschreven aannames: “De data kwam in week 4 in plaats van week 1.” Bespreek daarna wat je doet. Haal je die twee door elkaar, dan wordt het een gevecht over schuld.\n\nLigt een deel van de oorzaak bij jou, zeg dat dan eerst en zonder omwegen. Dan is het voor hen makkelijker hun deel te nemen."
          ],
          "why": [
            "Over schuld praten haalt verdedigingen naar boven, terwijl een gedeelde beschrijving van wat er gebeurd is beide kanten op hetzelfde punt zet. Noem je je eigen aandeel eerst, dan is het voor de ander makkelijker dat ook te doen."
          ],
          "simpler": [
            "Denk aan een gezin dat een natte plek op het plafond ziet. Ze stellen vast waar het water vandaan komt, voordat ze bespreken wie wat doet. Beginnen ze met schuld, dan blijft het plafond lekken."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "future",
          "title": "Eerlijk delen en opties",
          "teach": [
            "De schaduw van de toekomst (shadow of the future), een uitdrukking die politicoloog Robert Axelrod bekend maakte (The Evolution of Cooperation, 1984), betekent dat mensen beter samenwerken als ze verwachten elkaar terug te zien. Met een klant die je wilt houden, is elke heronderhandeling één ronde van een lang spel.\n\nVraag dus wat eerlijk is, niet alles wat je zou kunnen krijgen, en geef iets waar het je minder kost dan de goede wil waard is.",
            "Opties bij een weggevallen aanname: meer tijd, meer geld, minder scope, of de extra kosten delen. Delen past als beide kanten bijdroegen, bijvoorbeeld: jij draagt twee dagen, zij betalen er zes.\n\nSpreek je ondergrens vóór het gesprek af met je eigen manager, en bepaal wie het woord voert: vaak je engagement manager, met jou voor de feiten."
          ],
          "why": [
            "Bij een klant die je terugziet, werkt eerlijkheid door in elke volgende deal. Een scherpe eis levert nu winst op, maar kost goede wil die je later nodig hebt.",
            "Elke optie verschuift de last naar een andere partij: tijd naar de klant, geld naar de klant of jou, scope naar het resultaat. Met je grens vooraf bepaald voorkom je dat je onder druk te veel toezegt."
          ],
          "simpler": [
            "Denk aan een dorpswinkel waar iedereen elkaar elke week ziet. Fouten worden daar netjes rechtgezet, omdat je morgen weer in dezelfde rij staat. Bij een toerist die nooit terugkomt, valt die rem weg.",
            "Denk aan collega’s van wie de koffiemachine kapotgaat. Ze kunnen wachten, handmatig koffie zetten of samen een nieuwe kopen en de kosten delen. Vooraf is al bepaald wie het gesprek voert en tot welk bedrag ze willen bijdragen."
          ],
          "example": {
            "kind": "faded",
            "text": "Een project van 30 dagen tegen vaste prijs bij een netbeheerder. De data van de klant kwam in week 4 in plaats van week 1, de datum in je opgeschreven aannames. Je hebt ook het opschonen van de data 2 dagen te laag ingeschat. In totaal voorzie je 8 extra dagen. De sponsor staat onder budgetdruk.",
            "ask": "Hoe kaart je het aan?",
            "reveal": "Kaart het nu aan, één-op-één, samen met je engagement manager. Eerst de feiten: “De data kwam drie weken te laat, en dat kost zo’n 6 dagen. We hebben het opschonen ook 2 dagen te laag ingeschat; dat deel is van ons.”\n\nDan opties: de 6 dagen betaald en de 2 dagen voor jullie rekening; of hetzelfde budget met een lichtere derde regio; of een latere einddatum. Vraag wat voor haar het best werkt, en bevestig het schriftelijk."
          },
          "ask": [
            "r2",
            "r3",
            "c0"
          ]
        },
        {
          "id": "watch",
          "title": "Wat je ziet in de praktijk",
          "teach": [
            "Wat je ziet: consultants die maandenlang overschrijdingen opvangen en dan ontploffen, of die per mail een claim sturen zonder gesprek. Een andere valkuil: over de prijs discussiëren terwijl het echte probleem de scope is.\n\nDeskundigen verschillen over kleine overschrijdingen opvangen als goede wil. Het kan vertrouwen opbouwen, maar alleen als je het benoemt: “Deze twee dagen zijn voor ons.” Een scherpe vraag: “Wat zou een eerlijke buitenstaander zeggen dat ieder van ons moet dragen?”"
          ],
          "why": [
            "Stil opvangen bouwt ergernis op die later ontploft, en een mail vervangt het gesprek waarin je belangen en opties kunt uitleggen. Een gesprek houdt de relatie heel."
          ],
          "simpler": [
            "Denk aan iemand die maandenlang een lekkende kraan negeert uit beleefdheid tegen de huisbaas en dan plotseling een boze brief stuurt. Een rustig gesprek eerder was veel makkelijker geweest en had de verhouding goed gehouden."
          ],
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Ik vertel het je liever nu dan dat je aan het eind verrast wordt.”",
      "recall": [
        {
          "q": "Halverwege het project blijkt dat de data van de klant niet komt, een aanname uit je voorstel. Wanneer heropen je de deal het best?",
          "options": [
            "Nu meteen, ook al weet je nog niet hoeveel het wordt",
            "In het maandoverleg met de klant, met een nieuw plan",
            "Zodra je kunt laten zien hoeveel dagen het kost",
            "Zodra de eerste extra dagen echt zijn gemaakt"
          ],
          "answer": "Nu meteen, ook al weet je nog niet hoeveel het wordt",
          "why": "Nu kan de klant nog kiezen: de data alsnog regelen, minder laten doen of meer betalen. Eerst rekenen lijkt zorgvuldig, maar elke week die je wacht, valt er een keuze weg. Het bedrag kan later volgen, want de aanname klopt nu al niet meer."
        },
        {
          "q": "Een project loopt uit en de klant wil weten wie het heeft veroorzaakt. Waarom scheid je de oorzaak van de oplossing?",
          "options": [
            "Omdat de oorzaak gefactureerd kan worden, de oplossing niet",
            "Omdat de oplossing het werk van je manager is",
            "Omdat het gesprek anders een gevecht over schuld wordt",
            "Omdat de klant eigenaar is van de oorzaak en jij van de oplossing"
          ],
          "answer": "Omdat het gesprek anders een gevecht over schuld wordt",
          "why": "Zodra het om de schuld gaat, verdedigt iedereen zich en praat niemand over wat er nu moet gebeuren. Stel daarom eerst samen vast wat er gebeurde, met data en datums. Praat daarna pas over wie welke extra dagen betaalt en hoe je verdergaat."
        },
        {
          "q": "Je weet dat je deze klant de komende jaren blijft zien. Waarom zal hij eerder eerlijk met je heronderhandelen dan een eenmalige klant?",
          "options": [
            "Een vaste klant heeft minder keuze en moet daarom vaker toegeven",
            "Bij een vaste klant staat eerder in het contract wie de kosten draagt",
            "Een langdurige relatie maakt een gebroken afspraak juridisch zwaarder",
            "Beiden verwachten elkaar terug te zien, dus eerlijkheid loont op lange termijn"
          ],
          "answer": "Beiden verwachten elkaar terug te zien, dus eerlijkheid loont op lange termijn",
          "why": "Dit is de schaduw van de toekomst, het punt van Axelrod: een lange relatie maakt eerlijkheid lonend. Elke heronderhandeling is er één ronde van."
        },
        {
          "q": "Een overschrijding heeft twee oorzaken: de te late data van de klant (5 dagen) en je eigen te lage schatting (3 dagen). Welk voorstel is het eerlijkst?",
          "options": [
            "De klant betaalt de 5 dagen; jij draagt de 3 dagen en zegt dat",
            "De klant betaalt het totaal van 8 dagen, omdat de data de grootste oorzaak was",
            "Jij draagt stil de 8 dagen om de relatie te beschermen",
            "Jullie delen de 8 dagen gelijk, zodat ieder er 4 draagt"
          ],
          "answer": "De klant betaalt de 5 dagen; jij draagt de 3 dagen en zegt dat",
          "why": "Elke kant draagt wat ze veroorzaakte, en je eigen deel benoemen bouwt vertrouwen."
        },
        {
          lintOk: '“Het” is het gebaar uit de vraag; het herhalen maakt de opties zwaar',
          "q": "Een klus loopt twee dagen uit. Je rekent die niet door, als gebaar naar een klant die je wilt houden. Hij ziet je uren niet. Hoe zorg je dat dit gebaar vertrouwen geeft?",
          "options": [
            "Je houdt het stil, zodat hij zich niet bezwaard voelt",
            "Je schrijft hem kort: “Deze twee dagen zijn voor ons.”",
            "Je bewaart het, en noemt het bij de volgende offerte",
            "Je noemt het, en vraagt er een kleine gunst voor terug"
          ],
          "answer": "Je schrijft hem kort: “Deze twee dagen zijn voor ons.”",
          "why": "Weet hij het niet, dan denkt hij dat alles volgens plan ging. Zeg je het nu kort, dan ziet hij dat jij iets draagt. Bewaar je het voor de volgende offerte, of vraag je iets terug, dan wordt het gebaar een rekening. Ruilen is prima, maar zeg dan vooraf dat het een ruil is."
        }
      ],
      "practice": [
        {
          "q": "De data van de klant kwam te laat, dus een aanname uit je offerte klopt niet meer. Zet de stappen van het gesprek daarover in volgorde.",
          "kind": "order",
          "items": [
            "Samen vaststellen wat er gebeurd is, met je wijzigingslog",
            "Zeggen welk deel van die oorzaak bij jou ligt",
            "De mogelijke oplossingen bespreken",
            "De gekozen oplossing schriftelijk bevestigen"
          ],
          "why": "Eerst staat vast wat er gebeurd is, en je eigen aandeel noemen maakt het de ander makkelijker. Daarna kies je een optie, en je legt de keuze vast zodat niemand verrast wordt."
        },
        {
          "q": "Halverwege een project blijkt het meer werk te worden dan afgesproken. Welke uitleg hoort bij welk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Heronderhandelen",
              "Een afspraak midden in het project opnieuw openen"
            ],
            [
              "Prognose",
              "Een verwachting die je al vroeg in het project meldt"
            ],
            [
              "Overschrijding",
              "Meer dagen of kosten dan afgesproken"
            ],
            [
              "Schaduw van de toekomst",
              "Mensen werken beter samen als ze elkaar terugzien"
            ]
          ],
          "why": "Zie je vroeg dat het meer werk wordt, dan is er nog iets te kiezen: minder doen, later klaar zijn of bijbetalen. Wacht je, dan is het geld al op en volgt er ruzie over de rekening. Omdat jullie elkaar nog vaker zien, hebben jullie er allebei iets aan om eerlijk te delen."
        }
      ],
      "situation": {
        "scene": "Je moet de sponsor bij een voedingsfabriek vertellen dat het project 6 dagen uitloopt, omdat haar team de lijndata vier weken te laat aanleverde. In het contract staat die data in week 1 als aanname. Ze ligt al onder vuur bij haar directeur.",
        "ask": "Hoe kaart je het aan?",
        "model": "Ik zou om een kort één-op-één vragen, met mijn engagement manager erbij. Eerst de feiten, uit het wijzigingslog: de data kwam vier weken te laat. Dan erken ik de druk waar ze onder staat en geef ik opties: 6 extra dagen betaald, een lichtere laatste lijn binnen budget, of een latere einddatum. Ik zeg wat ik aanraad en waarom, en bevestig het per mail.",
        "rubric": [
          "Kaart het vroeg aan, één-op-één, met de feiten",
          "Erkent haar positie",
          "Biedt opties met een advies en bevestigt schriftelijk"
        ],
        "pushback": {
          "lines": [
            "Mijn directeur vermoordt me als ik met een hogere rekening kom. Kun je het niet gewoon opvangen?",
            "Je wist dat onze data rommelig was. Daar had je rekening mee moeten houden."
          ],
          "model": "Ik begrijp in welke positie je zit, en ik wil het niet erger maken. We hebben data in week 1 als aanname opgeschreven, dus dit is geen verrassingsclaim. Een lichtere laatste lijn houdt je binnen budget. Of, als je de volledige scope nodig hebt, help ik je de extra dagen aan je directeur uit te leggen. Wat helpt je meer?",
          "rubric": [
            "Erkent haar positie tegenover de directeur",
            "Herhaalt rustig de opgeschreven aanname",
            "Biedt een optie binnen budget en hulp richting de directeur"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je midden in een project een deal heropent zonder de relatie te beschadigen.",
      "terms": [
        {
          "term": "Heronderhandelen",
          "def": "Een gesloten deal heropenen omdat een aanname, een doel of een schatting veranderde."
        },
        {
          "term": "Prognose",
          "def": "Je huidige beste schatting van waar tijd of kosten uitkomen."
        },
        {
          "term": "Overschrijding",
          "def": "Tijd of kosten boven wat er was afgesproken."
        },
        {
          "term": "Schaduw van de toekomst",
          "def": "Mensen werken beter samen als ze verwachten elkaar terug te zien (Axelrod)."
        }
      ]
    },
    {
      "id": "pm.negotiate.no",
      "gist": "Zeg nee in drie stappen, ja, nee, ja: duidelijk, met één echte reden, en bied een optie of ruil.",
      "title": "Nee zeggen en een ruil aanbieden",
      "pre": [
        {
          "q": "Een collega vraagt een analyse voor deze week, maar jouw week zit vol. Welk antwoord is een duidelijk nee en houdt de relatie toch goed?",
          "options": [
            "“Ik ga kijken wat ik deze week kan doen, en ik probeer het ergens tussen de andere dingen door te passen.”",
            "“Nee, dat is deze week onmogelijk. Iedereen weet dat de stuurgroeprapportage vrijdag af moet, dus echt niet.”",
            "“Deze week niet: vrijdag moet de stuurgroeprapportage af. Maandag kan, of nu als de rapportage schuift.”",
            "“Misschien, ik kijk even in mijn agenda en naar de andere deadlines, en ik kom er later bij je op terug.”"
          ],
          "answer": "“Deze week niet: vrijdag moet de stuurgroeprapportage af. Maandag kan, of nu als de rapportage schuift.”",
          "why": "Het is duidelijk, geeft één echte reden en biedt opties. De vage antwoorden worden als ja gehoord; het botte nee biedt niks."
        }
      ],
      "parts": [
        {
          "id": "yesnoyes",
          "title": "Ja, nee, ja",
          "model": { "id": "pm.negotiate.no.yesnoyes", "after": 0 },
          "teach": [
            "Als je overal ja op zegt, is je ja minder waard en is je werk te laat. William Ury’s “positieve nee” (2007) heeft drie delen: ja, nee, ja.\n\nEerst het ja tegen wat je beschermt, zoals een belofte aan een klant of de kwaliteit van het werk. Dan een duidelijk nee. Dan een ja tegen iets anders: een optie, een ruil, een later moment."
          ],
          "why": [
            "Een kaal nee voelt als afwijzing van de persoon, een kaal ja maakt je werk te laat. Met een ja ervoor en erna laat je zien wat je beschermt en wat je wel kunt."
          ],
          "simpler": [
            "Denk aan een bibliotheekmedewerker die zegt: ik help je graag, dit boek is nu uitgeleend, ik kan het voor je reserveren. Het nee zit ingeklemd tussen ja’s en de klant loopt niet met lege handen weg."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "reason",
          "title": "Duidelijk, kort, één reden",
          "teach": [
            "Wees duidelijk, kort en rustig. Een nee verstopt in “ik ga het proberen” wordt als ja gehoord, en dan stel je later teleur.\n\nGeef één echte reden, geen vijf smoesjes: meer redenen geven meer om over te discussiëren. En houd dan je mond."
          ],
          "why": [
            "Een nee die in “ik probeer het” verstopt zit, wordt als ja gehoord, en dan stel je later teleur. Elke extra reden is iets nieuws om tegen in te gaan."
          ],
          "simpler": [
            "Denk aan een vriend die vraagt of je zaterdag meehelpt in de tuin. Zeg je “ik heb een verjaardag”, dan is dat duidelijk. Som je allerlei redenen op, dan zoekt de vriend bij elke reden een oplossing."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "trade",
          "title": "Een ruil aanbieden",
          "teach": [
            "Je kunt ook een ruil aanbieden. “Als ik dit doe, wat kan er dan vervallen?” “Ik kan het doen als Jan de data-uitdraai overneemt.”\n\nEen ruil laat zien dat je het verzoek serieus neemt, en legt de keuze bij degene die de prioriteiten bepaalt."
          ],
          "why": [
            "Wie een ruil voorlegt, toont dat het verzoek serieus is genomen. Dat geeft de keuze terug aan degene die de prioriteiten bepaalt, en die beslist dan met de kosten voor ogen."
          ],
          "simpler": [
            "Denk aan een tafel die al vol staat met borden. Wil iemand een extra schaal erbij zetten, dan kan dat alleen als een ander bord eraf gaat. Zo blijft de tafel werkbaar en kiest de gastvrouw wat eraf gaat."
          ],
          "example": {
            "kind": "worked",
            "text": "Donderdag, 16.00 uur. Je engagement manager, je baas op deze klant, vraagt je om vanavond de presentatie voor de stuurgroep om te bouwen, voor morgen 8.00 uur. De stuurgroep (steering committee) is het groepje directeuren van de klant dat toezicht houdt op het project.\n\nJe hebt de planningsleider van de klant een analyse beloofd voor vrijdag 12.00 uur, die hij nodig heeft voor een capaciteitsbesluit. Allebei goed doen lukt vanavond niet.\n\nJe antwoordt je engagement manager stap voor stap. Ja tegen het gedeelde doel: “Ik wil ook dat de stuurgroeppresentatie sterk is.” Een duidelijk nee: “Allebei goed doen lukt me vanavond niet.”\n\nDan een ja met opties: “Ik kan vanavond de drie belangrijkste slides verbeteren en de planningsanalyse op tijd leveren. Of, als de presentatie voorgaat, laat ik de planningsleider vandaag nog weten dat zijn analyse naar maandag schuift. Wat heeft jouw voorkeur?” Degene die de prioriteiten bepaalt, maakt de keuze, met de kosten in beeld.",
            "split": "Je antwoordt je"
          },
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "lines",
          "title": "Rode lijnen en praktijk",
          "teach": [
            "Sommige dingen ruil je niet: veiligheid, integriteit, regels waar je aan gebonden bent. Dat zijn je rode lijnen. Integriteit betekent hier eerlijke cijfers en eerlijk advies: je past geen data aan en verstopt geen bevinding om iemand te plezieren.\n\nZeg dat gewoon: “Dat kan ik niet doen. Dit kan ik wel doen.” En bereid je nee voor als je een gespannen overleg ingaat; hij is veel makkelijker te zeggen als je hem al een keer in je hoofd hebt gezegd.",
            "Wat je ziet: junioren zeggen “ik ga het proberen” en werken ’s nachts door, en de kosten blijven onzichtbaar tot de kwaliteit zakt. Andere valkuilen: drie keer sorry zeggen, te veel uitleggen, of per mail nee zeggen om het gesprek te ontlopen.\n\nDeskundigen verschillen over de toon bij klanten. Sommigen leren je “zeg nooit nee, zeg ja, en dit is wat ervoor nodig is”; Ury stelt dat een duidelijk nee de relatie beter beschermt dan een vaag ja. Scherpe vraag aan jezelf: “Wat bescherm ik met dit nee?”"
          ],
          "why": [
            "Over tijd, volgorde en detail valt te onderhandelen, over veiligheid en eerlijke cijfers niet, omdat anderen op jou rekenen. Een nee dat je al eens in gedachten gezegd hebt, komt er onder druk rustiger uit.",
            "Doorwerken om geen nee te hoeven zeggen maakt de kosten onzichtbaar tot de kwaliteit zakt. Excuses en een mail vervangen het gesprek waarin het nee kan landen."
          ],
          "simpler": [
            "Denk aan een duikinstructeur die best de les inkort of een andere plek kiest, maar nooit gaat duiken zonder de zuurstoftank te controleren. Over de planning valt te praten, over veiligheid niet.",
            "Denk aan een ober die bij elke bestelling zegt “ik ga kijken” en daarna gejaagd rent. Pas als het eten koud aankomt, merkt de gast wat er schortte. Eerlijk zeggen wat kan, was veel eenvoudiger geweest."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Dat kan ik doen, maar dan moet er iets anders schuiven. Wat wordt het?”",
      "recall": [
        {
          "q": "Een collega vraagt of je hem vrijdag kunt helpen, maar dan moet je rapport af. William Ury raadt een “positieve nee” aan, die de relatie goed houdt. Welk antwoord past daarbij?",
          "options": [
            "“Nee, vrijdag niet. Helpen vind ik leuk, maar deze maand kan het echt niet.”",
            "“Mijn rapport moet vrijdag af, dus dan kan ik niet. Maandag help ik je graag.”",
            "“Nee, vrijdag kan ik niet. Het spijt me heel erg, ik hoop dat je het begrijpt.”",
            "“Ja, goed idee!” En op donderdagavond laat je weten dat het toch niet lukt."
          ],
          "answer": "“Mijn rapport moet vrijdag af, dus dan kan ik niet. Maandag help ik je graag.”",
          "why": "Ury bouwt het in drie delen op: ja tegen wat je beschermt (het rapport), een duidelijk nee, en ja tegen iets wat wel kan (maandag). Je collega snapt waarom en kan verder. Eerst ja zeggen en later afzeggen is erger: dan heeft hij op je gerekend."
        },
        {
          "q": "Je zegt nee tegen een verzoek en noemt één echte reden. Je hebt er nog drie. Waarom houd je het toch bij die ene?",
          "options": [
            "Meerdere redenen duren te lang om uit te leggen in een druk overleg",
            "Meer redenen geven de ander meer om over te discussiëren",
            "Eén reden klinkt meer senior en zekerder van zichzelf",
            "Het maakt niet uit hoeveel redenen je geeft, als ze maar waar zijn"
          ],
          "answer": "Meer redenen geven de ander meer om over te discussiëren",
          "why": "De ander pakt vaak je zwakste reden en gaat daarover in discussie. Weerlegt hij die, dan lijkt je hele nee niet meer te kloppen. Bij één goede reden valt er weinig te kiezen."
        },
        {
          "q": "Je week zit vol en je manager vraagt er een klus bij. Je zegt: “Dat kan, als er iets anders vervalt. Wat mag er weg?” Wat bereik je daarmee?",
          "options": [
            "Je neemt zijn verzoek serieus, en hij kan zelf kiezen wat er voorgaat",
            "Je komt onder het werk uit, want meestal trekt hij het verzoek dan in",
            "Je laat hem zien dat je het deze week gewoon te druk hebt om te helpen",
            "Je stelt het uit tot de stuurgroep de prioriteiten opnieuw heeft bekeken"
          ],
          "answer": "Je neemt zijn verzoek serieus, en hij kan zelf kiezen wat er voorgaat",
          "why": "Hij ziet nu dat de klus iets kost, en hij gaat over wat het belangrijkst is. Zeg je gewoon ja, dan komt er iets te laat waar hij niets van wist. Zeg je alleen dat je het druk hebt, dan helpt dat hem niet kiezen."
        },
        {
          "q": "Je ruilt met een klant tijd tegen werk. Welke van deze mag je nooit meeruilen?",
          "options": [
            "Een later moment voor een deel van het werk",
            "Een andere volgorde voor het werk",
            "Veiligheid en integriteit",
            "Minder detail in een deel van het werk"
          ],
          "answer": "Veiligheid en integriteit",
          "why": "Komt een rapport later of met minder details, dan is dat jammer, maar je kunt het herstellen. Een ongeluk of een vals cijfer kun je niet terugdraaien. Zeg dus vooraf duidelijk dat je daar niet over onderhandelt, dan hoeft niemand het te proberen."
        }
      ],
      "practice": [
        {
          "q": "Een collega vraagt iets wat niet in je week past. Welke uitleg hoort bij welk begrip?",
          "kind": "match",
          "pairs": [
            [
              "Positieve nee",
              "Ja tegen wat je beschermt, een duidelijk nee, en een ja tegen een optie"
            ],
            [
              "Ruil aanbieden",
              "Een verzoek aannemen als er iets anders voor vervalt"
            ],
            [
              "Rode lijn",
              "Iets wat je niet ruilt, zoals veiligheid of integriteit"
            ]
          ],
          "why": "Met een positieve nee of een ruil help je je collega toch verder. Je zegt wat je beschermt en wat wel kan, of je laat hem kiezen wat er vervalt. Bij een rode lijn hoeft hij niet te kiezen: loopt er iemand gevaar, dan zeg je gewoon nee."
        },
        {
          "q": "Je krijgt een verzoek dat niet past in je week. Welke van deze reacties zijn een ruil? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Ik probeer het ergens tussendoor te schuiven",
            "Ik lever het vrijdag als de rapportage naar maandag mag",
            "Ik red het wel, ik werk vanavond door",
            "Als ik de analyse voor jou doe, schuift de presentatie naar woensdag",
            "Dit doe ik gewoon niet"
          ],
          "answers": [
            "Ik lever het vrijdag als de rapportage naar maandag mag",
            "Als ik de analyse voor jou doe, schuift de presentatie naar woensdag"
          ],
          "why": "Een ruil koppelt wat jij doet aan wat er vervalt of schuift. Tussendoor proberen en doorwerken verbergen de kosten, en een kaal nee biedt geen optie."
        }
      ],
      "situation": {
        "scene": "Een manager bij een netbeheerder vraagt je twee cijfers in je analyse aan te passen voordat die naar de directie gaat: “Laat de werkvoorraad wat kleiner lijken. Anders slaat de directie in paniek.” De werkvoorraad (backlog) is de stapel netklussen die nog gedaan moet worden.",
        "ask": "Wat zeg je?",
        "model": "Ik zou zeggen dat ik snap dat hij geen paniek wil, en dat ik dat ook niet wil. Maar de cijfers aanpassen kan ik niet; ze moeten kloppen met de data. Wat ik wel kan doen, is helpen ze goed te brengen: de trend erbij, de acties die al lopen, en misschien een slide over wat de werkvoorraad voor klanten betekent. Zullen we morgen samen aan die presentatie werken?",
        "rubric": [
          "Zegt ja tegen zijn onderliggende zorg",
          "Geeft een duidelijk nee op het aanpassen van de cijfers",
          "Biedt een concreet alternatief om ze te presenteren"
        ],
        "pushback": {
          "lines": [
            "Het is geen liegen. Het is gewoon een beetje gunstig afronden. Dat doet iedereen.",
            "Jij bent de consultant. Je bent er om mij te helpen, niet om het me moeilijker te maken."
          ],
          "model": "Ik wil je juist helpen, en daarom doe ik het niet: als de directie er later achter komt, raakt het jou veel harder dan een vervelend cijfer nu. De cijfers blijven zoals ze zijn. Ik help je wel het verhaal te vertellen: de trend, de acties, en wat je van de directie nodig hebt. Zullen we morgen een uur gaan zitten en die slides samen maken?",
          "rubric": [
            "Erkent zijn zorg en zijn wens om geholpen te worden",
            "Herhaalt duidelijk dat de cijfers blijven zoals ze zijn",
            "Stelt een concrete sessie voor om de presentatie samen te maken"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je nee zegt tegen iemand die hoger staat, zonder de relatie te beschadigen.",
      "terms": [
        {
          "term": "Positieve nee",
          "def": "Ja tegen wat je beschermt, een duidelijk nee, dan ja tegen een alternatief (Ury)."
        },
        {
          "term": "Ruil aanbieden",
          "def": "Aanbieden iets te doen in ruil voor iets anders dat schuift of vervalt, zodat degene die de prioriteiten bepaalt kiest."
        },
        {
          "term": "Rode lijn",
          "def": "Iets wat je niet ruilt, wat er ook geboden wordt: veiligheid, integriteit (eerlijke cijfers en eerlijk advies), bindende regels."
        }
      ]
    },
    {
      "id": "pm.negotiate.assert",
      "gist": "Assertief is opkomen voor je mening en de ander respecteren; denk je te hard te hebben geduwd, check dat voordat je je excuses aanbiedt.",
      "title": "Assertief, niet agressief",
      "pre": [
        {
          "q": "Welke zin in een mail klinkt assertief in plaats van passief of agressief?",
          "options": [
            "“Sorry dat ik stoor, maar zou het misschien mogelijk zijn de deadline iets te verschuiven?”",
            "“Vrijdag is onrealistisch en dat had je me eerder moeten zeggen.”",
            "“Ik wilde even checken of vrijdag nog echt nodig is, als dat goed is?”",
            "“Vrijdag lukt niet voor de hele analyse. Kernpunten vrijdag, de rest dinsdag.”"
          ],
          "answer": "“Vrijdag lukt niet voor de hele analyse. Kernpunten vrijdag, de rest dinsdag.”",
          "why": "Die noemt het standpunt, geeft een optie en verontschuldigt noch valt aan. “Sorry dat ik stoor” en “even checken” zwakken af; “had je me eerder moeten zeggen” verwijt."
        }
      ],
      "parts": [
        {
          "id": "middle",
          "title": "Het midden tussen passief en agressief",
          "teach": [
            "Assertiviteit is opkomen voor je mening en je behoeften en tegelijk die van de ander respecteren. Passief is toegeven om wrijving te vermijden; agressief is je mening doordrukken ten koste van de ander.\n\nDaniel Ames en Francis Flynn (2007) vonden dat collega’s leiders lager beoordeelden als ze hen te weinig of te veel assertief vonden: het beste punt ligt in het midden. De meeste junioren beginnen aan de passieve kant."
          ],
          "why": [
            "Passief geeft ruimte weg tot de ander die inneemt, agressief maakt van de ander een tegenstander. In het midden blijft de relatie heel terwijl jouw behoefte op tafel ligt."
          ],
          "simpler": [
            "Denk aan de thermostaat in je huis. Zet je de thermostaat te laag, dan zit je in de kou; te hoog en het wordt benauwd voor iedereen. De goede stand houdt rekening met alle mensen in de kamer."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "illusion",
          "title": "De grensillusie",
          "teach": [
            "De grensillusie (line-crossing illusion): mensen die door anderen als passend assertief werden gezien, dachten vaak dat ze te opdringerig waren overgekomen (Ames en Wazlawek, 2014). Een deel van de oorzaak: de ander laat soms met opzet ongenoegen zien, om een betere deal te krijgen.\n\nVoor jou betekent dat: als je het gevoel hebt dat je te hard duwde, check het voordat je je excuses aanbiedt. Meestal deed je dat niet."
          ],
          "why": [
            "Wat voor jou als hard duwen voelt, komt bij de ander vaak als gewone duidelijkheid aan. Je kent je eigen inspanning, maar je ziet niet hoe de ander die ervaart."
          ],
          "simpler": [
            "Denk aan iemand die in de trein even te hard lacht en daarna de rest van de rit denkt dat iedereen zich stoorde. Als je later vraagt, heeft bijna niemand het opgemerkt. Wat voor jou groot voelt, is voor anderen klein."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "modes",
          "title": "Vijf conflictstijlen",
          "model": { "id": "pm.negotiate.assert.modes", "after": 0 },
          "teach": [
            "Kenneth Thomas en Ralph Kilmann (1974) beschrijven vijf conflictstijlen (conflict modes) op twee assen, assertiviteit en coöperativiteit: concurreren, samenwerken, compromis sluiten, vermijden en toegeven. Geen ervan is altijd goed. Geef toe op wat jou weinig kan schelen, werk samen op wat voor allebei telt, en concurreer alleen op je rode lijnen.\n\nHet risico voor een junior is overal standaard vermijden of toegeven, zodat je ja en je stilte als vanzelfsprekend worden gezien."
          ],
          "why": [
            "Elke stijl past bij een andere situatie, dus wie altijd dezelfde kiest, mist de situaties waarin die niet werkt. Overal vermijden of toegeven maakt je ja en je stilte vanzelfsprekend."
          ],
          "simpler": [
            "Denk aan een gereedschapskist met sleutels van verschillende maten. Voor elke moer past een andere maat. Wie altijd dezelfde sleutel pakt, draait sommige bouten stuk en laat andere los zitten."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "hedging",
          "title": "Zeker overkomen",
          "teach": [
            "In een studie in de rechtszaal vonden proefpersonen getuigen die met voorbehouden en aarzelingen spraken (“zeg maar”, “ik denk”, “eh”) minder geloofwaardig (Erickson en collega’s, 1978). Jeffrey Pfeffer maakt in 7 Rules of Power (2022) een verwant punt, bij zijn regel over krachtig overkomen: mensen beoordelen competentie deels op hoe zeker je overkomt.\n\nDaaruit haalt deze cursus vier schrijfregels, een toepassing en geen lijst uit het boek: zeker formuleren (confident framing), niet verontschuldigend afzwakken (apologetic hedging), waardering zonder onderdanigheid, efficiëntie boven uitleg (efficiency over explanation)."
          ],
          "why": [
            "Aarzelende woorden laten twijfel horen, en luisteraars lezen twijfel als gebrek aan kennis. Zekerder formuleren geeft dezelfde inhoud meer gewicht."
          ],
          "simpler": [
            "Denk aan een weerbericht dat zegt: er komt misschien wat zon, denk ik. Niemand pakt de zonnebril. Staat er “het wordt zonnig”, dan hangen mensen de jas weg. Dezelfde voorspelling, andere werking."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "rules",
          "title": "Vier schrijfregels",
          "teach": [
            "Zeker formuleren: zet je standpunt voorop. Niet verontschuldigend afzwakken: schrap “even”, “misschien”, “sorry dat ik stoor”. Waardering zonder onderdanigheid: bedank mensen voor wat ze deden, zonder jezelf onder hen te plaatsen. Efficiëntie boven uitleg: één reden, en dan stoppen.\n\nTypische valkuil: doorschieten naar koel of kortaf. De zeven regels van Pfeffer steunen op onderzoek en praktijkvoorbeelden, en critici zeggen dat ze zelfpromotie kunnen belonen; gebruik de vier schrijfregels voor helderheid, niet voor dominantie. Een scherpe vraag voor je verstuurt: “Welke woorden kunnen weg zonder dat er iets verloren gaat?”"
          ],
          "why": [
            "Elke verontschuldiging of extra uitleg is iets waar de ander op kan ingaan, en dat haalt de aandacht van je voorstel. Kort en zeker laat het voorstel zelf de hoofdzaak zijn."
          ],
          "simpler": [
            "Denk aan een routebeschrijving die zegt: sla links af bij de kerk. Niet: sorry, misschien kun je even links proberen. Kort, zeker en zonder uitleg komt de bestuurder sneller aan."
          ],
          "example": {
            "kind": "worked",
            "text": "Je bent teamcaptain. Op donderdag mailt een senior partner: “Kan jouw team ook de benchmark voor de stuurgroep van maandag doen?” Je team zit vol met een klantdeadline op maandag.\n\nEen passief concept: “Hoi, sorry, ik weet niet zeker of het lukt, maar we gaan ons best doen!”\n\nStap 1, zeker formuleren, standpunt voorop: “De volledige benchmark lukt niet vóór maandag.”\n\nStap 2, waardering zonder onderdanigheid: “Dank dat je aan ons dacht.”\n\nStap 3, efficiëntie boven uitleg, één reden en een optie: “Het team zit die dag op een klantdeadline. We kunnen maandag een versie van één pagina leveren, of de volledige benchmark woensdag. Wat werkt voor jou?”\n\nGeen “sorry”, geen “even”, één reden en een duidelijke keuze."
          },
          "ask": [
            "r3",
            "c0",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Dank voor de snelle reactie. Dit is wat we kunnen doen, en wanneer.”",
      "recall": [
        {
          "q": "Een collega vraagt of jij vanavond zijn rapport afmaakt. Jij hebt al plannen. Welke reactie is assertief?",
          "hint": "Kijk bij elke optie wie er iets aan overhoudt, en wie iets inlevert.",
          "options": [
            "“Wat leuk dat je mij vraagt! Sanne is hier vast beter in.”",
            "“Nou, goed dan. Ik verzet mijn plannen wel voor je.”",
            "“Nee. Dat rapport is jouw probleem, niet het mijne.”",
            "“Vanavond kan ik niet. Morgen om negen uur help ik je.”"
          ],
          "answer": "“Vanavond kan ik niet. Morgen om negen uur help ik je.”",
          "why": "Je komt op voor wat jij nodig hebt en houdt rekening met de ander. Geef je toe, dan weet hij niet dat het je te veel is. Snauw je, dan helpt hij jou de volgende keer niet graag. En doorschuiven klinkt vriendelijk, maar zegt niet wat jij wilt."
        },
        {
          "q": "In een overleg zei je rustig nee tegen een extra klus. ’s Avonds denk je: “Was ik niet te hard?” Veel mensen vergissen zich dan op dezelfde manier. Wat is er waarschijnlijk aan de hand?",
          "hint": "Vergelijk hoe hard je jezelf vond klinken met hoe anderen het hoorden.",
          "options": [
            "Je vond jezelf te hard, maar de anderen vonden je juist te voorzichtig",
            "Je vond jezelf te hard, maar de anderen vonden het een gewone nee",
            "De ander ging over jouw grens, maar jij hebt dat niet gemerkt",
            "Je dacht dat de klus haast had, maar de ander kan die nog verschuiven"
          ],
          "answer": "Je vond jezelf te hard, maar de anderen vonden het een gewone nee",
          "why": "Dit heet de grensillusie. Ames en Wazlawek vonden dat mensen vaak overschatten hoe hard ze duwden, ook doordat de ander soms met opzet teleurgesteld doet. Vraag het na bij iemand die erbij was, en neem je nee niet meteen terug."
        },
        {
          "q": "Het model van Thomas en Kilmann laat zien hoe mensen met een conflict omgaan: de een vecht, de ander geeft toe, weer een ander zoekt samen een oplossing. Op welke twee vragen let het model?",
          "options": [
            "Hoe sterk kom je op voor jezelf, en hoe sterk voor de ander?",
            "Hoeveel macht heb je, en hoe belangrijk is het project voor je?",
            "Hoeveel haast heb je, en hoe sterk kom je op voor de ander?",
            "In welke stijl praat je, en hoe snel verloopt het conflict?"
          ],
          "answer": "Hoe sterk kom je op voor jezelf, en hoe sterk voor de ander?",
          "why": "Wie vooral voor zichzelf opkomt, vecht. Wie vooral op de ander let, geeft toe. Doe je allebei, dan zoek je samen verder. In het model heten die twee dingen assertiviteit en coöperativiteit. Haast en macht kunnen meespelen, maar het model deelt de stijlen daar niet op in."
        },
        {
          "q": "Een klant heeft je data gestuurd, maar de laatste twee weken ontbreken. Je wilt vriendelijk en duidelijk zijn, als gelijken. Welke zin stuur je?",
          "options": [
            "“Sorry dat ik weer stoor, maar ik mis nog twee weken.”",
            "“Dank je! Kun je misschien nog eens naar de data kijken?”",
            "“Er ontbreken twee weken. Die moeten er woensdag zijn.”",
            "“Dank je! Kun je woensdag de laatste twee weken sturen?”"
          ],
          "answer": "“Dank je! Kun je woensdag de laatste twee weken sturen?”",
          "why": "Je bedankt voor het werk, en hij weet precies wat je nodig hebt en wanneer. Sorry zeggen hoeft niet: vragen om wat ontbreekt is gewoon werk. “Nog eens kijken” is vriendelijk, maar hij moet raden wat er mist. Zonder dank klinkt het als een bevel."
        },
        {
          "q": "In een onderzoek in de rechtszaal vertellen twee getuigen hetzelfde verhaal: de een met “zeg maar” en “ik denk”, de ander zonder. Wie vonden proefpersonen geloofwaardiger?",
          "options": [
            "De eerste, want aarzelen laat zien dat iemand eerlijk twijfelt",
            "De tweede, want voorbehouden en aarzelingen laten twijfel horen",
            "Beiden even geloofwaardig, want het verhaal is gelijk",
            "Dat hangt vooral af van wie het verhaal vertelt"
          ],
          "answer": "De tweede, want voorbehouden en aarzelingen laten twijfel horen",
          "why": "Wie “ik denk” en “zeg maar” hoort, denkt dat de spreker het zelf niet zeker weet, ook als het verhaal precies hetzelfde is. Laat zulke woorden dus weg bij dingen die je zeker weet. Twijfel je echt ergens over, zeg dan precies waarover."
        }
      ],
      "practice": [
        {
          "q": "Soms haal je de kracht uit je eigen zin door je te verontschuldigen of te aarzelen. In welke zinnen gebeurt dat? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "“Sorry dat ik stoor, maar kan ik je even iets vragen?”",
            "“Dit lukt niet. Mijn standpunt is dat de analyse voorgaat.”",
            "“Misschien is het een idee om, als het kan, de deadline te verschuiven?”",
            "“Ik wilde even checken of dit nog nodig is, als dat goed is?”",
            "“Dank voor je tijd. Mijn voorstel is dinsdag.”",
            "“Het zit ongeveer zo, denk ik, als ik het goed zie.”"
          ],
          "answers": [
            "“Sorry dat ik stoor, maar kan ik je even iets vragen?”",
            "“Misschien is het een idee om, als het kan, de deadline te verschuiven?”",
            "“Ik wilde even checken of dit nog nodig is, als dat goed is?”",
            "“Het zit ongeveer zo, denk ik, als ik het goed zie.”"
          ],
          "why": "Sorry, misschien, even en “als dat goed is” zwakken je boodschap af. “Dit lukt niet” en “Mijn voorstel is dinsdag” zetten het standpunt voorop."
        },
        {
          "q": "Vier schrijfregels helpen je om in zakelijke tekst duidelijk en respectvol te zijn. Wat doe je bij elke regel?",
          "kind": "match",
          "pairs": [
            [
              "Zeker formuleren",
              "Je standpunt voorop zetten"
            ],
            [
              "Niet verontschuldigend afzwakken",
              "“Sorry”, “even” en “misschien” schrappen"
            ],
            [
              "Waardering zonder onderdanigheid",
              "Bedanken zonder jezelf kleiner te maken"
            ],
            [
              "Efficiëntie boven uitleg",
              "Eén reden geven en dan stoppen"
            ]
          ],
          "why": "Iemand leest een mail snel. Staat je standpunt vooraan, dan ziet hij het meteen. Woorden als “sorry” en “misschien” laten je klinken alsof je zelf twijfelt. En hoe meer redenen je geeft, hoe meer er is om over te discussiëren. Bedanken mag gewoon, zonder jezelf klein te maken."
        }
      ],
      "situation": {
        "scene": "In het teamoverleg zegt een senior consultant tegen jou, de nieuwe teamcaptain: “Je vindt het toch niet erg als ik de vrijdagse huddles oversla? Die zijn niet echt voor mij.” De huddles werken alleen als iedereen meedoet.",
        "ask": "Wat zeg je?",
        "model": "Ik zou vriendelijk en helder blijven: “Eigenlijk wel. De huddle werkt alleen als iedereen er is, en jouw kijk op de klant telt het zwaarst. Als vrijdag het probleem is, sta ik open voor een ander moment. Maar overslaan is voor niemand een optie.” Geen excuses, één reden, en ruimte over het wanneer, niet over het of.",
        "rubric": [
          "Noemt het standpunt helder zonder excuses",
          "Geeft één reden",
          "Biedt ruimte over het hoe, niet over het wat"
        ],
        "pushback": {
          "lines": [
            "Kom op, ik zit hier al zes jaar. Die huddles zijn voor de junioren.",
            "Je neemt dat teamcaptain-gedoe wel erg serieus."
          ],
          "model": "Ik neem het serieus, omdat het team om deze huddle vroeg. Juist door jouw zes jaar is het belangrijk dat je erbij bent: de junioren leren het meest van jou. Het is een kwartier. Als een ander moment je beter uitkomt, zeg welk, dan kijk ik of we het voor iedereen kunnen verschuiven.",
          "rubric": [
            "Blijft rustig en neemt de rol",
            "Herhaalt de reden in termen die hem waarderen",
            "Biedt concrete ruimte over het tijdstip"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden het verschil uit tussen passief, agressief en assertief, met voor elk één zin uit een mail.",
      "terms": [
        {
          "term": "Assertiviteit",
          "def": "Opkomen voor je mening en behoeften en tegelijk die van de ander respecteren."
        },
        {
          "term": "Grensillusie",
          "def": "Denken dat je te hard duwde terwijl anderen je passend assertief vonden (Ames en Wazlawek)."
        },
        {
          "term": "Conflictstijlen",
          "def": "De vijf manieren van Thomas en Kilmann om met conflict om te gaan: concurreren, samenwerken, compromis sluiten, vermijden, toegeven."
        },
        {
          "term": "Verontschuldigend afzwakken",
          "def": "Verzachtende woorden als “even”, “misschien” en “sorry dat ik stoor”, waardoor je minder zeker klinkt."
        },
        {
          "term": "Waardering zonder onderdanigheid",
          "def": "Mensen bedanken voor wat ze deden, zonder jezelf onder hen te plaatsen."
        }
      ]
    },
    {
      "id": "pm.negotiate.senior",
      "gist": "Gebruik feit, visie en verzoek om het oneens te zijn met wie hoger staat; geldt het veiligheid of integriteit, dan escaleer je.",
      "title": "Het oneens zijn met iemand die hoger staat",
      "pre": [
        {
          "q": "In een overleg noemt de directeur van de klant een oorzaak voor een probleem die jouw data duidelijk tegenspreekt. Wat is meestal het best?",
          "options": [
            "Nu niets zeggen, en hem na het overleg de data mailen",
            "Zeggen dat het niet klopt, en de grafiek op het scherm zetten",
            "Vragen: “Mag ik één ding uit de data toevoegen?”",
            "Vragen of er mensen zijn die er anders over denken"
          ],
          "answer": "Vragen: “Mag ik één ding uit de data toevoegen?”",
          "why": "Zo komen de feiten op tafel zonder gevecht voor publiek. Mailen is beleefd, maar dan is het besluit misschien al genomen. Zeg je dat het niet klopt, dan gaat hij zich verdedigen. En vraag je het aan de groep, dan durft niemand, terwijl jij de data hebt."
        }
      ],
      "parts": [
        {
          "id": "fvr",
          "title": "Feit, visie, verzoek",
          "model": { "id": "pm.negotiate.senior.fvr", "after": 1 },
          "teach": [
            "Het oneens zijn met wie boven je staat, hoort bij waar klanten je voor betalen. Ze huren geen consultant in om hun eigen mening terug te horen.\n\nHet onderzoek van Amy Edmondson naar psychologische veiligheid (1999), het gedeelde gevoel dat je veilig je mond kunt opendoen, vragen kunt stellen en het oneens kunt zijn, laat zien dat teams met meer daarvan meer leren. Jij helpt dat op gang door het zelf goed te doen.",
            "Gebruik feit-visie-verzoek: bereid drie dingen voor en houd ze uit elkaar, het feit, je visie en je verzoek.\n\n“De data van de laatste 12 weken laat X zien” is het feit. “Ik denk dat dat Y betekent” is je visie. “Ik wil voorstellen Z te checken voordat we besluiten” is je verzoek.\n\nEen helder verzoek maakt van onenigheid een volgende stap."
          ],
          "why": [
            "Een klant die alleen bevestiging krijgt, leert niets nieuws. Teams waar tegenspraak veilig is, melden problemen eerder en leren dus meer.",
            "Een feit is te controleren, een visie is jouw lezing en een verzoek is wat je wilt dat er gebeurt. Houd je ze uit elkaar, dan kan de ander jouw feit accepteren zonder jouw visie over te nemen."
          ],
          "simpler": [
            "Denk aan een klas waar vragen stellen veilig is: leerlingen zeggen dat ze iets niet snappen en de les wordt beter. Waar iedereen bang is voor spot, blijven fouten onbesproken.",
            "Denk aan een buur die zegt: de afvalbak staat al dagen buiten (feit), dat trekt ratten (visie), kunt u de bak binnenzetten (verzoek)? De ander kan het feit beamen, ook als die nog twijfelt aan de ratten."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "setting",
          "title": "De juiste plek en toon",
          "teach": [
            "Kies de setting. Bij een groot verschil van mening ga je eerst één-op-één: overval nooit iemand die hoger staat waar zijn team bij is. In een overleg stel je liever een vraag dan dat je een oordeel geeft: “Mag ik er één ding uit de data aan toevoegen?”\n\nHoud je stem laag en je tempo rustig. Kalmte komt over als zelfvertrouwen."
          ],
          "why": [
            "Mensen verdedigen zich harder als ze zich publiek aangevallen voelen. Een vraag of een gesprek onder vier ogen laat de ander informatie opnemen zonder gezichtsverlies."
          ],
          "simpler": [
            "Denk aan een dirigent die een valse noot niet midden in het concert aanwijst maar na afloop bespreekt. Midden in het stuk voelt het als schande, daarna als hulp. De noot wordt toch rechtgezet."
          ],
          "example": {
            "kind": "faded",
            "text": "Stuurgroep bij een onderdelenfabrikant. De COO, de operationeel directeur, zegt: “De leveringen zijn te laat omdat operators zich niet aan de planning houden. We maken er een bonuscriterium van.”\n\nJouw data: van de 120 te late orders in de laatste 12 weken startten er 84 te laat omdat het materiaal te laat binnenkwam. Je bent de jongste in de kamer.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Vraag rustig om ruimte: “Mag ik er één ding uit de data aan toevoegen?” Het feit: “84 van de 120 te late orders in de laatste 12 weken, dat is 70%, startten te laat omdat het materiaal te laat binnenkwam.”\n\nJe visie: “Dus een bonus voor operators gaat het misschien niet veel veranderen.” Je verzoek: “Kunnen we eerst naar het materiaal kijken, en volgende maand over de bonus besluiten?”\n\nBlijft hij erbij, ga dan niet een tweede keer in de kamer in discussie. Vraag om een kwartier na afloop."
          },
          "ask": [
            "r3"
          ]
        },
        {
          "id": "stop",
          "title": "Weten wanneer je stopt",
          "teach": [
            "Weet wanneer je stopt. Zeg het één keer duidelijk, en een tweede keer alleen met nieuwe informatie.\n\nBesluit hij anders en gaat het niet over veiligheid of integriteit, dan geldt disagree and commit: accepteer het, voer het besluit volledig uit en noteer wat je hebt geadviseerd. Gaat het wel over veiligheid of integriteit, dan neem je het escalatiepad (escalation path): je legt het open bij het niveau erboven, en je zegt dat eerst tegen de persoon zelf."
          ],
          "why": [
            "Dezelfde boodschap herhalen zonder nieuwe informatie voegt niets toe en maakt je lastig. Een besluit zonder veiligheidsrisico voer je uit en noteer je, zodat het team vooruit kan. Bij veiligheid of integriteit laat je het niet liggen."
          ],
          "simpler": [
            "Denk aan een bemanningslid dat de kapitein waarschuwt voor de route, helder en één keer. Kiest de kapitein anders en is er geen levensgevaar, dan vaart de bemanning volledig mee en schrijft op wat ze adviseerde. Bij levensgevaar slaat de bemanning alarm."
          ],
          "ask": [
            "r1",
            "r2"
          ]
        },
        {
          "id": "traps",
          "title": "Valkuilen bij tegenspraak",
          "teach": [
            "Wat je ziet: de hoogste in rang praat eerst en de rest van de kamer gaat erachter staan. Valkuilen: zo zacht hinten dat niemand het merkt; de discussie in het openbaar winnen en de persoon kwijtraken; achter iemands rug naar zijn baas stappen.\n\n“Disagree and commit” wordt vaak aan Intel toegeschreven en werd bekend door Jeff Bezos van Amazon. Critici zeggen dat het mensen monddood kan maken; het werkt alleen als het bezwaar eerst echt gehoord is. Scherpe vraag: “Wat zou je moeten zien om van gedachten te veranderen?”"
          ],
          "why": [
            "Rangorde laat de laagste stemmen zwijgen, en wie in het openbaar wint, laat de ander verliezen. Zachte hints worden gemist, en een stap achter iemands rug breekt het vertrouwen."
          ],
          "simpler": [
            "Denk aan schaatsers die de voorste volgen. Wie achteraan merkt dat het ijs zwak is en alleen zachtjes fluistert, wordt niet gehoord. Wie de voorste hardop afkraakt, raakt de groep kwijt."
          ],
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “Mag ik er één ding uit de data aan toevoegen voordat we besluiten?”",
      "recall": [
        {
          "q": "Je bent het oneens met je manager over een besluit. Je wilt dat hij de cijfers accepteert, ook als hij twijfelt aan jouw uitleg ervan. Welke drie dingen zeg je daarom los van elkaar?",
          "options": [
            "Wat de cijfers zeggen, wat jij ervan vindt en wat je vraagt",
            "Wat jij ervan vindt, hoe je je erbij voelt en wat je vraagt",
            "Wat de cijfers zeggen, wie er een fout maakte en wat je vraagt",
            "Wat de cijfers zeggen, wat jij ervan vindt en wie gelijk heeft"
          ],
          "answer": "Wat de cijfers zeggen, wat jij ervan vindt en wat je vraagt",
          "why": "Zeg bijvoorbeeld: “De pomp stond vaker stil. Ik denk dat het aan het onderhoud ligt. Zullen we dat eerst nakijken?” Twijfelt hij aan het tweede, dan staat het eerste nog, en hij weet wat je van hem vraagt. Met een verwijt erbij gaat hij zich verdedigen."
        },
        {
          "q": "Een senior manager besluit tegen je advies in. Het gaat niet over veiligheid of integriteit. Wat doe je?",
          "options": [
            "Het in het volgende overleg nog eens uitleggen, met dezelfde cijfers",
            "Zijn baas vragen om er ook naar te kijken",
            "Het besluit goed uitvoeren, en noteren wat je hebt geadviseerd",
            "Het besluit uitvoeren, en je team vertellen dat jij ertegen was"
          ],
          "answer": "Het besluit goed uitvoeren, en noteren wat je hebt geadviseerd",
          "why": "Hij mag dit beslissen, ook als jij het anders ziet. Voer je het goed uit, dan luistert hij de volgende keer weer naar je. Zeg je tegen je team dat jij ertegen was, dan doet het team het half. En zonder nieuwe feiten verandert nog een uitleg niets."
        },
        {
          "q": "Iemand die hoger staat dan jij, neemt een besluit waar jij het niet mee eens bent. Meestal zeg je dat en leg je je erbij neer. Wanneer leg je het tóch voor aan iemand boven hem?",
          "options": [
            "Als je helemaal zeker weet dat je gelijk hebt",
            "Als er iemand gevaar loopt of er wordt gesjoemeld",
            "Als je eigen manager het er ook niet mee eens zou zijn",
            "Als het besluit de klant veel geld kost"
          ],
          "answer": "Als er iemand gevaar loopt of er wordt gesjoemeld",
          "why": "Dan kan iemand gewond raken of worden mensen bedrogen, en dan telt het niet wie de baas is. Bij andere besluiten mag hij kiezen, ook als het geld kost of als jij zeker weet dat het beter kan. Zeg dan één keer duidelijk wat je ervan vindt, en help daarna mee."
        },
        {
          "q": "In een projectoverleg zei je dat de livegangdatum moeilijk haalbaar lijkt. De directeur reageert scherp, waar haar team bij zit: “Die datum staat. We hebben dit goed gepland.” Hoe reageer je?",
          "options": [
            "Meteen en stevig antwoorden, en vragen of jullie dit later onder vier ogen kunnen bespreken",
            "Rustig en zacht antwoorden, en vragen of jullie dit later onder vier ogen kunnen bespreken",
            "Rustig en zacht antwoorden, en nu je cijfers met haar doornemen, met haar hele team erbij",
            "Meteen en stevig antwoorden, en nu je cijfers met haar doornemen, met haar hele team erbij"
          ],
          "answer": "Rustig en zacht antwoorden, en vragen of jullie dit later onder vier ogen kunnen bespreken",
          "hint": "Bedenk hoe dit voor haar voelt nu haar team meekijkt.",
          "why": "Ze heeft haar standpunt al uitgesproken waar haar team bij zit; in een tweede ronde in de kamer gaat ze het alleen maar verdedigen. Een rustig, zacht antwoord komt over als zelfvertrouwen, en onder vier ogen kan ze je zorg opnemen zonder gezichtsverlies."
        },
        {
          "q": "In de stuurgroep zegt de directeur iets wat niet klopt. Jij laat voor de hele groep met cijfers zien dat hij fout zit. De cijfers zijn juist. Wat is het risico?",
          "options": [
            "Hij staat voor schut, en werkt je later misschien tegen",
            "De groep gaat ook aan jouw andere cijfers twijfelen",
            "De groep verwacht voortaan dat jij fouten verbetert",
            "Het overleg loopt uit, en jouw eigen punt valt weg"
          ],
          "answer": "Hij staat voor schut, en werkt je later misschien tegen",
          "why": "Dat hij voor zijn collega’s fout zat, onthoudt hij langer dan je cijfers. Bij je volgende voorstel kan hij dwarsliggen. De groep twijfelt juist niet aan je: de cijfers klopten. Stel liever een vraag, of laat hem de cijfers onder vier ogen zien. Dan kan hij zelf bijsturen."
        }
      ],
      "practice": [
        {
          "q": "Je zegt tegen een manager dat je het oneens bent, in drie delen. Welke zin hoort bij welk deel?",
          "kind": "match",
          "pairs": [
            [
              "Feit",
              "“De meetdata van vorige maand laat zien dat de pomp vaker stilstaat.”"
            ],
            [
              "Visie",
              "“Ik denk dat dit vooral aan het onderhoudsschema ligt.”"
            ],
            [
              "Verzoek",
              "“Zullen we eerst het schema checken voordat we besluiten?”"
            ]
          ],
          "why": "Het feit is te controleren, de visie is jouw lezing en het verzoek zegt wat je wilt dat er gebeurt."
        },
        {
          "q": "Welke van deze zijn valkuilen als je het oneens bent met iemand die hoger staat? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Zo zacht hinten dat niemand het merkt",
            "Een vraag stellen waarin je de data erbij haalt",
            "Achter iemands rug naar diens baas stappen",
            "Eerst onder vier ogen overleggen bij een groot verschil",
            "Je verzoek helder maken"
          ],
          "answers": [
            "Zo zacht hinten dat niemand het merkt",
            "Achter iemands rug naar diens baas stappen"
          ],
          "why": "Te zacht hinten wordt gemist, en achter de rug om gaan breekt het vertrouwen. Een vraag, een gesprek onder vier ogen en een helder verzoek helpen juist."
        }
      ],
      "situation": {
        "scene": "Een netbeheerder. In een één-op-één zegt het regiohoofd dat je de enquête onder de ploegen uit je rapport moet halen: “Die klagen altijd. Het geeft alleen maar onrust.” Uit de enquête blijkt dat 60% van de ploegleiders zegt klussen te krijgen die niet klaar zijn.",
        "ask": "Hoe reageer je?",
        "model": "Ik zou zeggen dat ik snap dat hij geen onrust wil. Dan het feit: “60% van de ploegleiders zegt klussen te krijgen die niet klaar zijn, en dat klopt met de data over afgezegde klussen.” Mijn visie: als we het weglaten, mist de directie de belangrijkste oorzaak. Mijn verzoek: “Kunnen we het erin laten, met jouw reactie en de acties ernaast? Dan zie je dat je er al mee bezig bent.”",
        "rubric": [
          "Erkent zijn zorg",
          "Houdt feit, visie en verzoek uit elkaar",
          "Stelt een manier voor om de bevinding te houden die voor hem werkt"
        ],
        "pushback": {
          "lines": [
            "Ik leid deze regio al vijftien jaar. Ik ken mijn ploegen beter dan een enquête.",
            "Ik ben hier de klant. Als ik zeg dat het eruit gaat, gaat het eruit."
          ],
          "model": "Jij kent je ploegen veel beter dan ik, en dat waardeer ik. De enquête vervangt dat niet; die ondersteunt de data over afgezegde klussen. Het is jouw rapport, en jij beslist. Mijn advies is om het erin te laten, met jouw acties ernaast. Wil je het er toch uit, dan noteer ik mijn advies in het projectdossier. Zal ik de versie met jouw reactie opzetten?",
          "rubric": [
            "Erkent zijn ervaring en zijn recht om te beslissen",
            "Herhaalt het advies en de reden één keer, rustig",
            "Stelt voor de versie met zijn reactie op te zetten"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je rustig tegen een senior klant ingaat en wanneer je het loslaat.",
      "terms": [
        {
          "term": "Psychologische veiligheid",
          "def": "Het gedeelde gevoel dat het veilig is om je uit te spreken, vragen te stellen en het oneens te zijn (Edmondson)."
        },
        {
          "term": "Disagree and commit",
          "def": "Je punt maken, en als het besluit genomen is, er volledig voor gaan."
        },
        {
          "term": "Feit-visie-verzoek",
          "def": "Drie dingen die je uit elkaar houdt als je het oneens bent: het feit dat iedereen kan checken, jouw visie op wat het betekent, en de concrete volgende stap die je vraagt."
        },
        {
          "term": "Escalatiepad",
          "def": "Een kwestie open bij het niveau erboven leggen, nadat je het de persoon eerst hebt gezegd; bij veiligheid of integriteit, niet bij een verschil van smaak."
        }
      ]
    },
    {
      "id": "pm.negotiate.escalate",
      "gist": "Noem onder druk een tijdstip in plaats van in de kamer te beslissen; escaleer openlijk en gezamenlijk, en bouw een gouden brug.",
      "title": "Onder druk: escaleren zonder bruggen te verbranden",
      "pre": [
        {
          "q": "Een directeur bij de klant zet je in een overleg onder druk om ter plekke in te stemmen met een wijziging die buiten jouw mandaat valt. Wat is het best?",
          "options": [
            "Zeggen wanneer je antwoord geeft, na overleg met wie erover gaat",
            "Ja zeggen, onder voorbehoud dat je baas het goed vindt",
            "Nee zeggen, en uitleggen waarom het niet in het contract past",
            "Zeggen dat jij hier niet over gaat, en verdergaan met de agenda"
          ],
          "answer": "Zeggen wanneer je antwoord geeft, na overleg met wie erover gaat",
          "why": "Met een tijdstip haal je de druk eraf en weet hij waar hij aan toe is. Een ja onder voorbehoud hoort de zaal als een ja, en dat kun je misschien niet waarmaken. Zeg je alleen dat jij er niet over gaat, dan staat hij morgen weer bij je."
        }
      ],
      "parts": [
        {
          "id": "time",
          "title": "Een tijdstip noemen",
          "teach": [
            "Onder druk is de eerste vaardigheid: niet in de kamer beslissen. Noem in plaats daarvan een tijdstip: “Ik kom er om vier uur bij je op terug.” Druk laat tijd krimpen; jij geeft die terug.\n\nDe kapotte-plaattechniek (broken record), uit When I Say No, I Feel Guilty van Manuel Smith (1975), is rustig dezelfde korte zin herhalen in plaats van nieuwe argumenten: “Ik begrijp het. Ik kom er om vier uur op terug.”"
          ],
          "why": [
            "Druk werkt doordat de tijd krimpt, en wie moet beslissen, beslist dan op de automatische piloot. Een tijdstip noemen en rustig dezelfde zin herhalen geeft je ruimte om na te denken."
          ],
          "simpler": [
            "Denk aan een makelaar die bij een bod meteen zegt dat de verkopers het bespreken en vóór de avond antwoorden. De druk van het moment verdwijnt en er ontstaat tijd om te rekenen."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "joint",
          "title": "Escaleren, samen en open",
          "teach": [
            "Escaleren is een meningsverschil openlijk voorleggen aan iemand met meer zeggenschap, omdat jullie het samen niet oplossen. Gebeurt het openlijk, dan is het geen verraad.\n\nOp dit niveau is het vak: escaleren zonder bruggen te verbranden. De werkrelatie moet er heel uit komen.",
            "Gezamenlijke escalatie (joint escalation), gangbaar advies uit de praktijk, betekent dat beide kanten het meningsverschil samen voorleggen, met één gedeelde beschrijving van het probleem en beide opties. “We zien het verschillend; laten we beide visies op één pagina aan de sponsor voorleggen.” Niemand verliest gezicht, en wie beslist ziet een eerlijk beeld.\n\nZeg het altijd eerst tegen de ander: “Ik denk niet dat we hier samen uitkomen. Zullen we het samen aan de sponsor voorleggen?”"
          ],
          "why": [
            "Een meningsverschil dat twee mensen niet oplossen, heeft iemand nodig met meer zeggenschap. Dat openlijk doen, met de ander erbij, is geen verraad maar een manier om het op te lossen.",
            "Een gedeelde beschrijving met beide opties laat degene die beslist een eerlijk beeld zien. Omdat de ander het vooraf hoort, heeft niemand iets te verbergen en verliest niemand gezicht."
          ],
          "simpler": [
            "Denk aan leden van een vereniging die het niet eens worden over de contributie en samen naar het bestuur stappen. Niemand klaagt achter andermans rug, en het bestuur hoort het hele verhaal.",
            "Denk aan kinderen die ruzie hebben en samen naar de juf gaan. Ze vertellen elk hun kant, dus niemand heeft het gevoel dat er is geklikt, en de juf ziet het hele verhaal."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "bridge",
          "title": "Een gouden brug bouwen",
          "model": { "id": "pm.negotiate.escalate.bridge", "after": 0 },
          "teach": [
            "Bouw een gouden brug (golden bridge), een beeld dat Ury in Getting Past No (1991) gebruikt: maak het de ander makkelijk om ja te zeggen zonder gezichtsverlies. Erken hun zorgen, laat ze een manier om van mening te veranderen (“met de nieuwe data is het logisch om er opnieuw naar te kijken”), en laat hen het besluit aankondigen.\n\nNa het besluit: de cirkel sluiten (close the loop). Bedank ze, voer het volledig uit, en speel de discussie niet opnieuw af."
          ],
          "why": [
            "Wie zonder gezichtsverlies van mening kan veranderen, doet dat eerder. Hun zorgen erkennen, nieuwe informatie als reden bieden en hen het besluit laten aankondigen maakt ja zeggen veilig."
          ],
          "simpler": [
            "Denk aan een kind dat niet van de glijbaan wil af. Zeg je: als je nu naar beneden komt, mag je straks weer vooraan staan, dan kan het naar beneden zonder te verliezen. Het kind krijgt een uitweg die goed voelt."
          ],
          "example": {
            "kind": "faded",
            "text": "Jij en de onderhoudsleider van de klant zijn het oneens over het pilotplan voor een verpakkingslijn. Hij wil de lijn twee volle dagen stilzetten; jij wilt vier halve dagen, zodat de productie doorloopt. Jullie hebben twee keer gepraat en niemand is opgeschoven. Donderdag vergadert de stuurgroep.",
            "ask": "Hoe escaleer je zonder de brug te verbranden?",
            "reveal": "Zeg het hem eerst: “Ik denk niet dat we hier samen uitkomen. Zullen we beide opties samen aan de stuurgroep voorleggen?” Schrijf samen één pagina: het probleem, beide opties, en de kosten en risico’s van elk.\n\nLaat hem zijn eigen optie presenteren. Wat er ook besloten wordt, bedank hem en voer het volledig uit. Wint zijn optie, steun die dan voor het team."
          },
          "ask": [
            "r2"
          ]
        },
        {
          "id": "rare",
          "title": "Escaleren is zeldzaam",
          "teach": [
            "Wat je ziet: junioren die escaleren door een boze mail door te sturen naar hun baas, of die nooit escaleren en een slecht besluit laten staan. Een andere valkuil: elk klein verschil escaleren, zodat je escalaties hun gewicht verliezen.\n\nDeskundigen verschillen over wanneer je zonder te vragen over iemands hoofd heen mag; de meesten bewaren dat voor veiligheid, integriteit of een wetsovertreding. Een scherpe vraag: “Is onze werkrelatie hierna beter of slechter, en wat kan ik nu doen om haar beter te maken?”"
          ],
          "why": [
            "Een escalatie heeft gewicht omdat ze zeldzaam is, dus elk klein verschil escaleren maakt het signaal waardeloos. Een boze mail doorsturen is een aanval; openlijk het meningsverschil voorleggen is een verzoek."
          ],
          "simpler": [
            "Denk aan een brandmelder die bij elk gebakken ei afgaat. Na een tijd luistert niemand meer. Wie alleen bij echt gevaar alarm slaat, wordt serieus genomen."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat je hoort in projecten: “We zien dit verschillend. Laten we beide opties op één pagina zetten en de sponsor laten kiezen.”",
      "recall": [
        {
          "q": "De klant dringt voor de derde keer aan op korting en je hebt al uitgelegd waarom dat niet kan. Wat doet de kapotte-plaattechniek hier?",
          "hint": "De naam is een beeld van een geluid. Kijk wat elke optie met je boodschap doet.",
          "options": [
            "Je geeft je sterkste argument nog eens, met een voorbeeld",
            "Je schrijft zijn bezwaar op en komt er later op terug",
            "Je zegt rustig nog een keer dezelfde korte zin",
            "Je vraagt rustig waarom die korting zo belangrijk is"
          ],
          "answer": "Je zegt rustig nog een keer dezelfde korte zin",
          "why": "Bijvoorbeeld: “Ik snap het, en de prijs blijft zoals hij is.” Geef je een nieuw voorbeeld of argument, dan heeft de klant weer iets om tegenin te gaan. Vragen waarom is vaak goed, maar na drie keer open je zo de discussie opnieuw. Kom je er later op terug, dan blijft er hoop op korting."
        },
        {
          "q": "Jij en de manager van de klant zijn het na drie gesprekken oneens over extra werk. Alleen de sponsor mag daarover beslissen. Jullie werken nog een jaar samen. Hoe leg je het voor?",
          "hint": "Vraag bij elke optie wat die daarna met je relatie met die manager doet.",
          "options": [
            "Samen één blad maken, met beide standpunten erop",
            "Ieder apart een blad maken, en ze tegelijk opsturen",
            "Zelf eerst bellen, en hem daarna laten reageren",
            "Een collega van buiten het voor jullie laten uitleggen"
          ],
          "answer": "Samen één blad maken, met beide standpunten erop",
          "why": "Met één blad zijn jullie het in elk geval eens over het probleem, en ziet de sponsor een eerlijk beeld. Twee bladen lijkt ook eerlijk, maar dan moet hij uitzoeken waar ze botsen. Bel je eerst zelf, dan voelt de ander zich gepasseerd. Dit heet een gezamenlijke escalatie."
        },
        {
          "q": "Een manager bij de klant zei tegen zijn team dat jouw voorstel er niet komt. Nu vindt hij het toch goed, maar hij durft niet terug te krabbelen. Hoe bouw je een “gouden brug” voor hem?",
          "options": [
            "Door je voorstel nog eens aan zijn hele team uit te leggen",
            "Door zijn directeur te vragen het besluit te nemen",
            "Door hem een paar weken te geven om aan je voorstel te wennen",
            "Door op zijn verzoek één punt van je voorstel aan te passen"
          ],
          "answer": "Door op zijn verzoek één punt van je voorstel aan te passen",
          "why": "Hij kan dan zeggen: “Nu klopt het.” Zo verandert hij van mening zonder dat zijn team denkt dat hij verloor. Leg jij het aan zijn team uit, of beslist zijn directeur, dan lijkt hij juist de verliezer. Met alleen tijd heeft hij nog steeds geen reden om terug te komen op zijn nee. Het beeld is van William Ury."
        },
        {
          "q": "Je wilt iets over een manager aan zijn baas voorleggen. Normaal zeg je dat eerst tegen hemzelf. In welk geval mag je dat overslaan?",
          "options": [
            "Zijn besluit kost het project geld, en jij kunt het bewijzen",
            "Hij tekent machinekeuringen af die nooit zijn gedaan",
            "Jullie praatten al twee keer zonder resultaat, en er is haast",
            "Hij werd de vorige keer boos toen je kritiek had"
          ],
          "answer": "Hij tekent machinekeuringen af die nooit zijn gedaan",
          "why": "Een machine die niet gekeurd is, kan iemand verwonden, en waarschuw je hem eerst, dan kan hij sporen wissen. In de andere gevallen gaat het om een meningsverschil. Dan mag je naar zijn baas, maar zeg het hem eerst. Hoort hij later dat je achter zijn rug om ging, dan vertrouwt hij je niet meer."
        }
      ],
      "practice": [
        {
          "q": "Jij en een collega van de klant komen er niet uit. Zet de stappen van een gezamenlijke escalatie in de goede volgorde.",
          "kind": "order",
          "items": [
            "Tegen de ander zeggen dat jullie er samen niet uitkomen",
            "Samen één pagina schrijven met het probleem en beide opties",
            "De pagina voorleggen aan degene die beslist",
            "Het besluit volledig uitvoeren en de ander bedanken"
          ],
          "why": "De ander hoort het eerst van jou, dus hij voelt zich niet gepasseerd. Omdat jullie de pagina samen schrijven, krijgt wie beslist één eerlijk verhaal en geen twee. Voer je het besluit daarna goed uit, ook als je verloor, dan kun je samen verder."
        },
        {
          "q": "Jij en een klant komen er niet uit. Welke uitleg hoort bij welke techniek om er toch uit te komen?",
          "kind": "match",
          "pairs": [
            [
              "Kapotte-plaattechniek",
              "Rustig dezelfde korte zin herhalen"
            ],
            [
              "Gezamenlijke escalatie",
              "Samen het meningsverschil voorleggen met één beschrijving"
            ],
            [
              "Gouden brug",
              "Het makkelijk maken om ja te zeggen zonder gezichtsverlies"
            ],
            [
              "De cirkel sluiten",
              "Na het besluit bedanken en het volledig uitvoeren"
            ]
          ],
          "why": "De kapotte plaat houdt je rustig onder druk, gezamenlijk escaleren legt het verschil open voor, een gouden brug maakt ja veilig en de cirkel sluiten rondt het af."
        }
      ],
      "situation": {
        "scene": "De fabrieksmanager van een klant wil je pilot volgende maand uitrollen naar alle vijf de lijnen. Jouw data zegt dat de pilot nog niet stabiel is: de uitval daalde in week 2 en steeg in week 4 weer. Hij zegt: “Ik heb besloten. Maak het niet moeilijk.”",
        "ask": "Hoe reageer je?",
        "model": "Ik zou erkennen dat het besluit bij hem ligt en dat hij snel wil. Dan het feit: de uitval steeg in week 4 weer. Mijn visie: nu uitrollen verspreidt een instabiel proces. Mijn verzoek: nog twee weken, of eerst één lijn. Zegt hij nog steeds nee, dan vraag ik of we beide opties samen op één pagina aan de sponsor kunnen voorleggen.",
        "rubric": [
          "Erkent zijn zeggenschap en zijn doel",
          "Brengt feit, visie en verzoek",
          "Stelt gezamenlijke escalatie voor als hij niet beweegt"
        ],
        "pushback": {
          "lines": [
            "Gezamenlijke escalatie? Je bedoelt naar mijn baas stappen. Zo werken we hier niet.",
            "Je bent consultant. Jij adviseert, ik beslis."
          ],
          "model": "Jij beslist, en ik ga niet om je heen. Kies je ervoor nu uit te rollen, dan help ik het te laten werken en leg ik mijn advies vast. Ik noemde de sponsor alleen omdat zij grote uitrolkeuzes wilde zien. Kunnen we in elk geval met één lijn beginnen, twee weken, en dan de andere vier doen?",
          "rubric": [
            "Bevestigt zijn recht om te beslissen en dat je niet om hem heen gaat",
            "Herhaalt het advies één keer, rustig",
            "Biedt een kleinere stap die zijn richting volgt"
          ]
        }
      },
      "sayIt": "Leg in 60 seconden uit hoe je een meningsverschil escaleert zodat de werkrelatie het overleeft.",
      "terms": [
        {
          "term": "Kapotte-plaattechniek",
          "def": "Rustig dezelfde korte zin herhalen in plaats van nieuwe argumenten toe te voegen (Smith)."
        },
        {
          "term": "Gezamenlijke escalatie",
          "def": "Beide kanten leggen een meningsverschil samen voor, met één gedeelde beschrijving en beide opties."
        },
        {
          "term": "Gouden brug",
          "def": "Het de ander makkelijk maken om ja te zeggen zonder gezichtsverlies (Ury)."
        },
        {
          "term": "De cirkel sluiten",
          "def": "Na een besluit: bedanken, het volledig uitvoeren en de discussie niet opnieuw afspelen."
        }
      ]
    }
  ]
};
