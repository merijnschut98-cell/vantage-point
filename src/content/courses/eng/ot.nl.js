// eng.ot (NL): IT/OT op de fabrieksvloer, in 4 onderwerpen × 4 niveaus: ISA-95 en Purdue, PLC tot ERP, OPC UA en MQTT, IT/OT-convergentie.
export default {
  "lessons": [
    {
      "id": "eng.ot.levels",
      "gist": "ISA-95 deelt systemen in vijf niveaus van 0 tot 4, en het handigste kenmerk om er een te plaatsen is de tijdschaal.",
      "title": "De vijf niveaus van ISA-95",
      "pre": [
        {
          "q": "Een planner wil weten welk systeem bepaalt in welke volgorde de orders van vandaag over lijn 3 gaan. Op welk ISA-95-niveau hoort die taak?",
          "options": [
            "Niveau 1: de sensoren en actuatoren die aan de machine meten en bewegen",
            "Niveau 2: het bewaken en bedienen van de machines op de lijn",
            "Niveau 3: het sturen van de productie per dag, dienst en uur",
            "Niveau 4: de bedrijfsplanning per maand en per week"
          ],
          "answer": "Niveau 3: het sturen van de productie per dag, dienst en uur",
          "why": "De volgorde van orders binnen een dag of dienst is productiesturing: niveau 3, meestal het MES. ERP op niveau 4 zegt welke orders deze week klaar moeten, niet in welke volgorde ze vandaag over de lijn gaan."
        }
      ],
      "parts": [
        {
          "id": "five",
          "title": "Niveau 0 tot 2",
          "teach": [
            "ISA-95 is een internationale norm, ook uitgegeven als IEC 62264, die beschrijft hoe de systemen van een fabriek samenhangen, van de machine tot het bedrijfssysteem. Het eerste deel verscheen in 2000.\n\nJe hoeft de norm niet te lezen. Je hebt de niveaus (levels) nodig om met IT, OT (operational technology, de techniek die machines bestuurt) en leveranciers dezelfde taal te spreken. Er zijn er vijf, van 0 tot 4.",
            "Niveau 0 is het fysieke proces zelf: het staal dat geperst wordt, het deeg dat rijst. Niveau 1 meet en beweegt: sensoren zoals een fotocel, actuatoren zoals een klep of motor.\n\nNiveau 2 bewaakt en bestuurt. Hier hoort de PLC (programmable logic controller), de industriële computer die een machine aanstuurt; sommige tekeningen plaatsen de PLC op niveau 1. Ook SCADA (supervisory control and data acquisition) zit hier: het systeem waarmee operators een hele installatie op schermen volgen en bedienen. De PLC herhaalt: lezen, uitvoeren, schakelen."
          ],
          "why": [
            "Een fabriek draait honderden systemen met elk een eigen taak en tempo. Met vaste niveaus hebben IT, OT en leveranciers dezelfde woorden voor waar een taak hoort, en praten ze niet langs elkaar heen.",
            "Alles in de fabriek begint als iets fysieks dat gemeten wordt. Een regelaar moet daar steeds binnen een oogwenk op reageren en staat dus naast de machine, terwijl de schermen voor mensen verder omhoog staan."
          ],
          "simpler": [
            "Denk aan een voetbalstadion. Sommigen werken op het veld, anderen bij de poorten, in het kaartverkoopkantoor of in het clubbestuur. Elke groep heeft een eigen taak en een eigen tempo, en een plattegrond van het stadion laat zien wie wat doet.",
            "In een kas meet een thermometer de lucht en een klein thermostaatje opent het raam als het warm wordt, de hele dag zonder iemand te vragen. Het scherm in het kantoortje van de eigenaar toont hoe het met alle kassen gaat."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "top",
          "title": "Niveau 3 en 4",
          "teach": [
            "Niveau 3 stuurt de productie: welke order op welke lijn, wat er verbruikt, gemaakt en afgekeurd is. Dat doet meestal een MES (manufacturing execution system).\n\nNiveau 4 is de bedrijfsplanning: klantorders, inkoop, voorraad en kosten, in een ERP (enterprise resource planning), zoals SAP of Microsoft Dynamics. De norm gaat vooral over de grens tussen niveau 3 en 4: welke informatie daar heen en weer gaat."
          ],
          "why": [
            "Produceren vraagt om plannen op heel verschillende tijdschalen. Wat dit kwartaal gemaakt wordt is een zakelijke vraag; welke order nu op lijn 3 draait hangt af van wat er op dat moment op de vloer gebeurt."
          ],
          "simpler": [
            "Denk aan een theater. Het bestuur bepaalt welke stukken dit seizoen op het programma staan. De toneelmeester regelt de voorstelling van vanavond: wie wanneer opkomt en wat er misging. Seizoensplanning en de avond zelf zijn andere taken met een ander tempo."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "scale",
          "title": "De tijdschaal",
          "teach": [
            "Het handigste onderscheid is de tijdschaal (timescale): hoe snel beslissingen op dat niveau vallen. De norm geeft voor niveau 4 maanden, weken en dagen; voor niveau 3 dagen, diensten, uren, minuten en seconden. Op niveau 1 en 2 gaat het om seconden en fracties van seconden.\n\nEen tweede vraag helpt ook: wat gebeurt er als dit systeem een uur uitvalt? Valt de PLC uit, dan staat de machine. Valt het ERP uit, dan draait de lijn meestal gewoon door.",
            "Wat je op de vloer ziet: de PLC in de besturingskast, het SCADA-scherm in de controlekamer, een MES-terminal naast de lijn, en het ERP op de laptop van de planner.\n\nTypische fout: “we halen de OEE uit SAP”. ERP weet wat er geboekt is, niet wat de machine per minuut deed. Scherpe vraag aan elk dataproject: “Op welk niveau ontstaat dit getal, en op welk niveau willen we het gebruiken?”"
          ],
          "why": [
            "Hoe dichter een systeem bij de machine zit, hoe sneller een vertraging in het product te zien is. Een niveau dat in fracties van seconden beslist kan niet wachten op een traag systeem, een niveau dat weken vooruit plant wel.",
            "Een boeking in het ERP is een totaal dat achteraf wordt opgeschreven. Hoe een machine minuut voor minuut presteerde, bestaat alleen waar de machine wordt aangestuurd; een getal uit boekingen kan dat niet laten zien."
          ],
          "simpler": [
            "Een waterkoker slaat af op het moment dat het water kookt, maar de energierekening wordt pas weken later opgemaakt. Gaat de schakelaar van de waterkoker stuk, dan merk je dat meteen. Is het facturatiebureau een uur dicht, dan merkt niemand thuis het.",
            "Een bankafschrift laat zien wat er in de maand is betaald, niet wanneer je weifelend bij de pinautomaat stond. Voor die momenten heb je de camera bij de pinautomaat nodig, niet het afschrift."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "case",
          "model": {
            "id": "eng.ot.levels.case",
            "after": "example"
          },
          "title": "Zes systemen plaatsen",
          "example": {
            "kind": "worked",
            "text": "Een kunststofverwerker heeft zes systemen. Plaats ze op een niveau.\n\nStap 1: de temperatuurvoeler in de matrijs meet het proces: niveau 1. Stap 2: de PLC van de spuitgietmachine en het SCADA-scherm in de controlekamer: niveau 2. Stap 3: het MES dat orders aan machines toewijst en afkeur registreert: niveau 3. Stap 4: het ERP met klantorders en voorraad: niveau 4. Stap 5: het kwaliteitssysteem voor meetrapporten werkt per order en dienst: niveau 3. Stap 6: controle met de tijdschaal; de voeler werkt in milliseconden, het ERP in dagen. Klopt."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat de OT-engineer zegt: “Dat is een niveau-3-vraag. Mijn PLC weet niets van orders, die weet alleen dat de mal dicht is.”",
      "recall": [
        {
          "q": "De norm ISA-95 deelt het werk van een fabriek in niveaus in: van niveau 0, het proces zelf, tot niveau 4, het verst van de machine. Welk systeem hoort op niveau 4?",
          "options": [
            "Het ERP, met klantorders, inkoop en voorraad",
            "Het MES, dat orders per lijn en dienst verdeelt",
            "SCADA, waarop de controlekamer de machines volgt",
            "De PLC, die de machine stap voor stap aanstuurt"
          ],
          "answer": "Het ERP, met klantorders, inkoop en voorraad",
          "why": "Het ERP plant voor het hele bedrijf, in dagen, weken en maanden. Het merkt niets van één cyclus van een machine en staat er dus het verst vanaf. Het MES zit een niveau lager: dat verdeelt het werk van vandaag. SCADA en PLC werken vlak bij de machine."
        },
        {
          "q": "De norm ISA-95 zet fabriekssystemen in niveaus, van vlak bij de machine tot het hele bedrijf. Je krijgt een nieuw systeem en wilt weten op welk niveau het hoort. Waar kijk je het eerst naar?",
          "options": [
            "Welke leverancier het maakt en hoe de licentie werkt",
            "Of het beslist over seconden, over diensten of over weken",
            "Hoeveel gebruikers per dag op het systeem inloggen",
            "In welk gebouw en in welke kast de server staat"
          ],
          "answer": "Of het beslist over seconden, over diensten of over weken",
          "why": "Een systeem dat in seconden reageert, stuurt of bewaakt een machine: niveau 1 of 2. Beslist het over de orders van vandaag, dan is het niveau 3, en over weken en maanden niveau 4. De plek van de server zegt niets: een systeem kan verhuizen en toch hetzelfde werk doen."
        },
        {
          hint: 'Denk aan de grens tussen de fabriek en kantoor. Welke twee moeten daar iets aan elkaar doorgeven?',
          "lintOk": "Eén programma voor alle merken PLC’s is het werk van een andere norm (IEC 61131-3); normen worden vaak verward.",
          "q": "Een fabriek koopt een productiesysteem en een bedrijfssysteem van twee leveranciers. De norm ISA-95 helpt bij het verbinden. Wat beschrijft die norm vooral?",
          "options": [
            "Hoe besturingen van twee merken hetzelfde programma draaien",
            "Welke firewall er tussen kantoor en fabriek hoort",
            "Hoe een sensor zijn signaal aan de besturing doorgeeft",
            "Wat planning en productie aan elkaar moeten doorgeven"
          ],
          "answer": "Wat planning en productie aan elkaar moeten doorgeven",
          "why": "Kantoor zegt wat er gemaakt moet worden, de fabriek meldt terug wat er gemaakt is. ISA-95 legt vast welke gegevens daarbij horen en hoe ze heten. Zo hoeven twee leveranciers dat niet zelf te bedenken. Over sensoren en firewalls gaan andere normen."
        },
        {
          "q": "Het bedrijfssysteem (ERP) ligt een uur plat. Wat gebeurt er meestal op de productielijn?",
          "options": [
            "De machines stoppen meteen, want ze krijgen geen opdrachten meer",
            "De PLC’s schakelen over op halve snelheid tot het ERP terug is",
            "De lijn draait door; boekingen worden later ingehaald",
            "De operators wachten tot het ERP terug is, want zonder order starten ze niet"
          ],
          "answer": "De lijn draait door; boekingen worden later ingehaald",
          "why": "De machine wordt bestuurd door de PLC ernaast, en die heeft het ERP daar niet voor nodig. De orders voor deze dienst staan meestal al in het MES. Wat er in dat uur gemaakt is, boek je later. Duurt de storing veel langer, dan raken de orders op. Valt een PLC uit, dan staat de machine wel meteen stil."
        },
        {
          "q": "De norm ISA-95 deelt fabriekssystemen in van niveau 0 tot 4. Niveau 1 en 2 zijn het meten, sturen en bewaken van de machines zelf. Welke horen daarbij? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een fotocel die een dop op de transportband ziet",
            "Het ERP met klantorders en voorraad",
            "De PLC die de spuitgietmachine aanstuurt",
            "Het MES dat orders per lijn vrijgeeft",
            "Het SCADA-scherm in de controlekamer"
          ],
          "answers": [
            "Een fotocel die een dop op de transportband ziet",
            "De PLC die de spuitgietmachine aanstuurt",
            "Het SCADA-scherm in de controlekamer"
          ],
          "why": "Sensoren zijn niveau 1, de PLC en SCADA zijn niveau 2. Het MES (niveau 3) en het ERP (niveau 4) werken met orders en plannen, niet met de machine zelf."
        }
      ],
      "practice": [
        {
          "q": "In een fabriek beslissen drie soorten systemen, elk op een eigen tempo. Welke tijdschaal past bij welk systeem?",
          "kind": "match",
          "pairs": [
            [
              "Het bedrijfssysteem (ERP), niveau 4",
              "Maanden, weken en dagen"
            ],
            [
              "Het productiesysteem (MES), niveau 3",
              "Dagen, diensten, uren, minuten en seconden"
            ],
            [
              "Sensoren en besturing (PLC), niveau 1 en 2",
              "Seconden en fracties van seconden"
            ]
          ],
          "why": "Denk aan de vraag die elk niveau beantwoordt. Het ERP: wat leveren we volgende maand? Het MES: wat maakt deze lijn vandaag, en waarom staat hij nu stil? De PLC: moet deze klep nu dicht? Hoe dichter bij de machine, hoe minder tijd er is om te beslissen."
        }
      ],
      "situation": {
        "scene": "Bij een zuivelfabriek zegt de IT-manager in een kick-off: “Voor het OEE-project koppelen we gewoon het ERP aan de machines.” De productieleider knikt, de OT-engineer kijkt bedenkelijk.",
        "ask": "Wat vraag je om het gesprek op het goede niveau te krijgen?",
        "model": "Ik vraag eerst welke getallen we nodig hebben en hoe snel: stilstand per minuut en per oorzaak, of de geboekte productie per order? De eerste ontstaan op niveau 2, in de PLC’s en SCADA; het ERP op niveau 4 krijgt alleen wat er per order geboekt wordt. Dan stel ik voor de machinedata op niveau 2 of 3 op te halen, en het ERP alleen te gebruiken voor de order- en productgegevens.",
        "rubric": [
          "Vraagt welke getallen nodig zijn en op welke tijdschaal",
          "Legt uit op welk niveau die getallen ontstaan",
          "Stelt voor machinedata laag op te halen en ERP voor context te gebruiken"
        ]
      },
      "sayIt": "Leg een nieuwe collega in 60 seconden de vijf niveaus van ISA-95 uit, met een voorbeeld per niveau uit één fabriek.",
      "terms": [
        {
          "term": "ISA-95",
          "def": "Internationale norm (IEC 62264) die de systemen van een fabriek in niveaus 0 tot 4 indeelt en de informatie tussen MES en ERP beschrijft."
        },
        {
          "term": "PLC",
          "def": "Programmable logic controller: de industriële computer die een machine stap voor stap aanstuurt."
        },
        {
          "term": "SCADA",
          "def": "Supervisory control and data acquisition: systeem om een hele installatie op schermen te bewaken en te bedienen."
        },
        {
          "term": "MES",
          "def": "Manufacturing execution system: stuurt orders per lijn en registreert verbruik, productie, afkeur en stilstand."
        },
        {
          "term": "ERP",
          "def": "Enterprise resource planning: bedrijfssysteem voor klantorders, inkoop, voorraad en kosten, zoals SAP."
        },
        {
          "term": "Tijdschaal",
          "def": "Hoe snel beslissingen op een niveau vallen: van fracties van seconden bij de PLC tot maanden in het ERP."
        }
      ]
    },
    {
      "id": "eng.ot.purdue",
      "gist": "ISA-95 is een functiemodel van taken, het Purdue-model wordt vooral gebruikt als netwerkarchitectuur; niveau 3 kan dus een taak of een netwerkdeel bedoelen.",
      "title": "ISA-95 en het Purdue-model: twee kaarten van dezelfde fabriek",
      "pre": [
        {
          "q": "Een beveiligingsadviseur zegt: “De database met machinewaarden moet naar niveau 3.5, tussen fabriek en kantoor.” Je kent alleen hele niveaus, van 0 tot 4. Welk model gebruikt hij?",
          "options": [
            "ISA-95, dat taken verdeelt tussen fabriek en kantoor",
            "Het OSI-model, dat netwerkverkeer in zeven lagen beschrijft",
            "Het V-model, dat ontwerp en testen aan elkaar koppelt",
            "Het Purdue-model, dat het netwerk in afgeschermde delen verdeelt"
          ],
          "answer": "Het Purdue-model, dat het netwerk in afgeschermde delen verdeelt",
          "why": "Hij praat over een plek in het netwerk, niet over een taak. Beveiligers gebruiken daarvoor het Purdue-model en hebben er niveau 3.5 aan toegevoegd: een tussennetwerk (DMZ), waar kantoor de cijfers ophaalt zonder bij de machines te komen. ISA-95 verdeelt taken en kent geen 3.5."
        }
      ],
      "parts": [
        {
          "id": "maps",
          "title": "Twee kaarten, één fabriek",
          "teach": [
            "Er zijn twee modellen die bijna hetzelfde tekenen en vaak door elkaar gehaald worden.\n\nHet Purdue-model komt uit het onderzoek van Theodore Williams en een werkgroep rond Purdue University, in 1989 uitgegeven als boek. Het was bedoeld om informatiestromen in een geautomatiseerde fabriek te beschrijven. Securityspecialisten gebruiken het nu vooral als netwerkarchitectuur: welk systeem in welk netwerkdeel staat, en welk verkeer daartussen mag.",
            "ISA-95 bouwde op Purdue voort, maar is een functiemodel (functional model): het beschrijft welke taken er zijn en welke informatie tussen die taken gaat. Een informatiestroom (information flow) is zo’n vaste uitwisseling, bijvoorbeeld de productieplanning van ERP naar MES.\n\nISA-95 zegt dus niets over kabels of firewalls. Een MES dat in de cloud draait, doet nog steeds niveau-3-werk."
          ],
          "why": [
            "Twee groepen tekenden een kaart van dezelfde fabriek met een ander doel: de ene om informatie te beschrijven, de andere om netwerken te beschermen. Daarom lijken de plaatjes op elkaar maar beantwoorden ze andere vragen.",
            "Een functiemodel somt alleen taken op en wat ze aan elkaar doorgeven. Waar een computer staat doet er niet toe, dus het niveau van de taak blijft hetzelfde als de software verhuist."
          ],
          "simpler": [
            "Een stad heeft een wegenkaart en een kaart van de waterleidingen. Ze volgen dezelfde straten, maar de wegenkaart laat zien waar het verkeer kan rijden en de leidingkaart waar water kan stromen. Door ze te verwisselen krijg je verkeerde antwoorden.",
            "In de handleiding van een kast uit een pakket staat: bevestig de poten, plaats dan de plank. Er staat niet in welke kamer je dat doet. Verhuis je de klus naar de garage, dan blijft het dezelfde stap."
          ],
          "ask": [
            "r0",
            "r4"
          ]
        },
        {
          "id": "layers",
          "title": "Lagen en de DMZ",
          "teach": [
            "Het Purdue-model zoals je het in securityplaten ziet, telt meestal zes lagen. Niveau 0 tot 3 zijn de fabriek, zoals bij ISA-95. Niveau 4 is het kantoornetwerk van de site, niveau 5 het bedrijfsnetwerk (enterprise network) met de centrale systemen en de verbinding naar internet.\n\nTussen 3 en 4 zit niveau 3.5: de industriële DMZ (demilitarized zone), een tussennetwerk tussen fabriek en kantoor waar het verkeer wordt gecontroleerd. Het boek van 1989 had niveau 5 al, voor bedrijven met meerdere fabrieken, maar de DMZ niet; vakmensen voegden die later toe."
          ],
          "why": [
            "Securitymensen hadden een manier nodig om te zeggen welke systemen met welke mogen praten. Lagen op afstand van de machine geven dat, en een tussennetwerk tussen fabriek en kantoor voorkomt rechtstreeks contact."
          ],
          "simpler": [
            "Een kasteel heeft een buitenpoort, een binnenplaats en een donjon. Bezoekers van buiten komen niet verder dan de binnenplaats, waar de wachters alles controleren. De schatkamer ligt diep binnen, in de donjon."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "meaning",
          "model": {
            "id": "eng.ot.purdue.meaning",
            "after": 1
          },
          "title": "Wat “niveau 3” betekent",
          "teach": [
            "De verwarring zit in het woord “niveau 3”. Een MES-leverancier bedoelt een taak: orders sturen. Een netwerkbeheerder bedoelt een netwerkdeel: het fabrieksnetwerk onder de DMZ. Een cloud-MES is functioneel niveau 3, maar staat in het netwerk buiten niveau 5.\n\nVraag daarom altijd door: “Bedoel je wat het systeem doet, of waar het in het netwerk staat?” De indeling van tekeningen verschilt ook per bron; de nummering is een gewoonte, geen wet.",
            "Wat experts bespreken: of het Purdue-model als netwerkarchitectuur nog past bij cloud en draadloze sensoren. De meeste houden de lagen als denkkader en laten nieuw verkeer via de DMZ lopen.\n\nTypische fout: een plaat met mooie lagen, terwijl in werkelijkheid alles in één netwerk hangt. Scherpe vraag: “Laat me de tekening zien, en dan de firewallregels die erbij horen.”"
          ],
          "why": [
            "Dezelfde woorden, niveau 3, noemen voor de leverancier een taak en voor de netwerkbeheerder een plek. Geen van beiden heeft ongelijk; de verwarring komt doordat ze antwoord geven op een vraag die de ander niet stelde.",
            "Een tekening beweert alleen dat verkeer gescheiden is; de regels in de firewalls maken die bewering waar. Cloud en draadloze sensoren voegen routes toe die mooie lagen niet laten zien."
          ],
          "simpler": [
            "Neem het woord brug. Een zeeman bedoelt het dek waar het schip wordt bestuurd, een wegenbouwer een oversteek over een rivier. Elk heeft gelijk in de eigen wereld, dus vraag je welke brug bedoeld wordt voor je antwoordt.",
            "Op de plattegrond van een concertzaal staan nooduitgangen en trappen, maar je vertrouwt ze pas als je ze gelopen hebt. Een mooie tekening met lagen is die plattegrond; de firewallregels zijn het lopen van de trap."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "case",
          "title": "Een cloud-MES koppelen",
          "example": {
            "kind": "worked",
            "text": "Een cloud-MES moet werkorders naar de lijnen sturen en tellingen terugkrijgen.\n\nStap 1, functie (ISA-95): orders en tellingen zijn niveau-3-werk. Stap 2, netwerk (Purdue): het MES staat buiten niveau 5, de machines op niveau 1 en 2. Stap 3: geen verbinding die van buiten begint, mag het fabrieksnetwerk bereiken. Stap 4: een kleine MES-connector op niveau 3 zet zelf een verbinding naar buiten op, naar een doorgeefluik (relay) in de industriële DMZ op niveau 3.5, dat met de cloud praat; de orders komen via die verbinding binnen. Stap 5: noteer beide kaarten in het ontwerp."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat de netwerkbeheerder zegt: “Functioneel mag het niveau 3 zijn, maar in mijn netwerk komt niets van buiten verder dan 3.5.”",
      "recall": [
        {
          "q": "ISA-95 en het Purdue-model tekenen een fabriek allebei in niveaus, van machine tot bedrijf. In een overleg gebruikt productie ISA-95 en een beveiliger Purdue. Wat is het belangrijkste verschil in hoe zij ze gebruiken?",
          "options": [
            "ISA-95 verdeelt de taken, Purdue het netwerk",
            "ISA-95 is de oude versie, Purdue de nieuwe",
            "ISA-95 is voor kantoor, Purdue voor de fabriek",
            "ISA-95 gaat over machines, Purdue over software"
          ],
          "answer": "ISA-95 verdeelt de taken, Purdue het netwerk",
          "why": "Met ISA-95 vraag je welk systeem welk werk doet, zoals orders verdelen. Met Purdue vraag je in welk deel van het netwerk een systeem staat en wie erbij mag. Daardoor kan een productiesysteem in de cloud qua taak op niveau 3 zitten en qua netwerk ergens anders."
        },
        {
          hint: 'De vraag gaat over de taak, niet over de plek. Wat doet een MES, ongeacht waar de server staat?',
          "q": "Een productiesysteem (MES) draait als dienst in de cloud. De norm ISA-95 deelt taken in niveaus in. Op welk niveau hoort dit systeem qua taak?",
          "options": [
            "Niveau 5, omdat het in de cloud draait",
            "Niveau 3, omdat het de productie stuurt",
            "Niveau 3.5, omdat het tussen fabriek en kantoor zit",
            "Niveau 2, omdat het machinedata verwerkt"
          ],
          "answer": "Niveau 3, omdat het de productie stuurt",
          "why": "Waar de server staat verandert de taak niet. In het netwerk staat het wel buiten de fabriek, en dat vraagt een veilige route."
        },
        {
          hint: 'Een half niveau is geen laag met eigen werk. Welke van deze is een tussenstation en niet een systeem dat zelf een taak doet?',
          "q": "Beveiligers tekenen het fabrieksnetwerk volgens het Purdue-model: niveau 0 tot 3 is de fabriek, niveau 4 en 5 zijn kantoor en bedrijf. Later kwam daar niveau 3.5 bij. Wat staat daar?",
          "options": [
            "De sensoren en motoren van de machines in de fabriek",
            "Een tussennetwerk waar beide kanten gegevens ophalen",
            "Het bedrijfssysteem (ERP) met de orders",
            "De schermen waarop de controlekamer de lijn volgt"
          ],
          "answer": "Een tussennetwerk waar beide kanten gegevens ophalen",
          "why": "Kantoor wil cijfers uit de fabriek, maar een besmette kantoor-pc mag niet bij de machines komen. Daarom zet je een kopie van de cijfers in een netwerk ertussen, de industriële DMZ. Kantoor en fabriek praten allebei met de DMZ, niet rechtstreeks met elkaar."
        },
        {
          "q": "Een leverancier toont een plaat van jullie netwerk: machines, productiesystemen en kantoor in keurig gescheiden lagen (het Purdue-model). Wat vraag je om te zien of die scheiding echt bestaat?",
          "options": [
            "Hoeveel systemen er in totaal in de lagen staan",
            "Welk verkeer de firewall tussen de lagen tegenhoudt",
            "Welke leverancier de tekening heeft gemaakt en wanneer",
            "Welke versie van het model hij heeft gebruikt"
          ],
          "answer": "Welk verkeer de firewall tussen de lagen tegenhoudt",
          "why": "Een lijn op een tekening houdt niets tegen; een firewall wel. Laat hij zien welk verkeer erdoor mag en de rest wordt geweigerd, dan is de scheiding echt. Mag alles erdoor, dan heb je in de praktijk één groot netwerk, hoe netjes de plaat ook is."
        },
        {
          "q": "Beveiligers gebruiken het Purdue-model als kaart van het fabrieksnetwerk: het verdeelt het netwerk in delen, van de machines tot het kantoor. Welke vragen beantwoord je met zo’n kaart? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "In welk netwerkdeel een systeem staat",
            "Welke taken een fabriek moet doen om een order te maken",
            "Welk verkeer tussen twee netwerkdelen mag",
            "Hoe de productieplanning van ERP naar MES gaat",
            "Hoeveel operators de fabriek per dienst nodig heeft"
          ],
          "answers": [
            "In welk netwerkdeel een systeem staat",
            "Welk verkeer tussen twee netwerkdelen mag"
          ],
          "why": "Een netwerkkaart laat zien waar iets staat en welke grens verkeer over moet, dus daarmee bepaal je wat de firewall doorlaat. Wat er voor een order gedaan moet worden en welke gegevens daarbij horen, zijn vragen over werk. Daarvoor gebruik je de norm ISA-95."
        }
      ],
      "practice": [
        {
          "q": "Het Purdue-model tekent het netwerk van een bedrijf in niveaus. Hoe lager het nummer, hoe dichter bij de machine. Wat hoort bij welk niveau?",
          "kind": "match",
          "pairs": [
            [
              "Niveau 0 tot 3",
              "De fabriek zelf, met machines en productiesystemen"
            ],
            [
              "Niveau 4",
              "Het kantoornetwerk van die ene vestiging"
            ],
            [
              "Niveau 5",
              "Het netwerk van het hele bedrijf, met de verbinding naar internet"
            ]
          ],
          "why": "De nummers lopen van de machine naar buiten: eerst de fabriek, dan het kantoor ernaast, dan het hele bedrijf en internet. Dat helpt bij beveiliging: een aanval komt vaak van buiten binnen, dus tussen niveau 3 en 4 hoort de strengste controle."
        }
      ],
      "situation": {
        "scene": "In een projectoverleg over een nieuw MES zegt de leverancier: “Wij zitten op niveau 3, dus we moeten bij alle PLC’s kunnen.” De netwerkbeheerder antwoordt: “Niveau 3 is bij ons het fabrieksnetwerk, en daar kom jij vanuit de cloud niet in.” Het gesprek loopt vast.",
        "ask": "Hoe help je de twee om elkaar te begrijpen?",
        "model": "Ik zeg dat ze allebei gelijk hebben, maar over iets anders praten. De leverancier bedoelt de taak: het MES stuurt de productie, dat is niveau 3 in ISA-95. De netwerkbeheerder bedoelt de plek: voor de netwerkbeheerder is niveau 3 het netwerk onder de DMZ. Dan stel ik voor om samen te tekenen welke data het MES van welke machine nodig heeft, en die via de DMZ op niveau 3.5 te laten lopen.",
        "rubric": [
          "Benoemt het verschil tussen functie (ISA-95) en netwerk (Purdue)",
          "Erkent beide standpunten",
          "Stelt een concrete route via de DMZ voor"
        ]
      },
      "sayIt": "Leg in 60 seconden uit waarom “niveau 3” voor een MES-leverancier en een netwerkbeheerder iets anders betekent.",
      "terms": [
        {
          "term": "Purdue-model",
          "def": "Referentiemodel uit 1989, nu vooral gebruikt als netwerkarchitectuur met lagen 0 tot 5 en de DMZ op 3.5."
        },
        {
          "term": "Industriële DMZ",
          "def": "Tussennetwerk op niveau 3.5 tussen fabriek en kantoor; beide kanten praten ermee, niet met elkaar."
        },
        {
          "term": "Functiemodel",
          "def": "Model dat beschrijft welke taken er zijn en welke informatie ertussen gaat, los van waar de systemen staan."
        },
        {
          "term": "Informatiestroom",
          "def": "Een vaste uitwisseling van gegevens tussen twee taken, zoals de productieplanning van ERP naar MES."
        },
        {
          "term": "Bedrijfsnetwerk",
          "def": "Niveau 5 in het Purdue-model: de centrale systemen van het bedrijf en de verbinding naar internet."
        }
      ]
    },
    {
      "id": "eng.ot.hierarchy",
      "gist": "Wie de ISA-95-apparatuurhiërarchie als naamgevingsconventie gebruikt, maakt data van alle sites vergelijkbaar; MOM verdeelt het niveau-3-werk in productie, kwaliteit, onderhoud en voorraad.",
      "title": "De apparatuurhiërarchie en de vier werkgebieden",
      "pre": [
        {
          "q": "Twee fabrieken van hetzelfde bedrijf noemen dezelfde machine “Pers 2” en “P02-TLB”. Wat is daarvan het grootste nadeel?",
          "options": [
            "Het onderhoud bestelt de verkeerde onderdelen voor de machine",
            "De PLC’s kunnen geen namen met cijfers verwerken",
            "Data van beide sites is moeilijk te vergelijken",
            "De twee fabrieken kunnen niet meer op één ERP draaien"
          ],
          "answer": "Data van beide sites is moeilijk te vergelijken",
          "why": "Zonder vaste naamgeving moet iemand elke keer met de hand uitzoeken welke machine wat is. Dat kost tijd en geeft fouten in rapporten."
        }
      ],
      "parts": [
        {
          "id": "ladder",
          "title": "De ladder van bedrijf tot eenheid",
          "teach": [
            "ISA-95 geeft ook een vaste indeling van de spullen in een bedrijf: de apparatuurhiërarchie (equipment hierarchy). Van groot naar klein: onderneming (enterprise), site (een vestiging), gebied (area, zoals de perserij), werkcentrum en werkeenheid.\n\nDie indeling lijkt saai, maar bijna elk data- of MES-project loopt erop vast als de indeling ontbreekt.",
            "Een werkcentrum (work center) is een groep apparatuur die samen één soort werk doet. De norm noemt vier soorten: een productielijn (discrete stuks), een procescel (batches, zoals een menger), een productie-eenheid (continu proces, zoals een kolom) en een opslagzone.\n\nEen werkeenheid (work unit) is het kleinste deel waarop je data verzamelt: één pers, één oven, één robot."
          ],
          "why": [
            "Elke machine moet in rapporten, plannen en data terug te vinden zijn. Een vaste ladder van het bedrijf tot de losse machine geeft elk stuk apparatuur precies een plek.",
            "Data is alleen nuttig op de maat waarop iets geschakeld, gerepareerd of gemeten kan worden. Het kleinste deel waarop je data verzamelt is die maat; de groep eromheen laat zien hoe de delen samenwerken."
          ],
          "simpler": [
            "Op een camping vind je elke kampeerder door de camping, het veld, de rij en de tent te noemen, altijd in die volgorde. Dezelfde stappen werken voor iedereen, zodat niemand zoek raakt.",
            "In een koor treedt de groep op en is elke zanger het kleinste deel dat je los kunt horen. Klinkt het mis, dan kijk je naar de zangers; om de voorstelling te beoordelen kijk je naar het hele koor."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "mom",
          "title": "De vier werkgebieden",
          "teach": [
            "Deel 3 van ISA-95 beschrijft de taken op niveau 3 als MOM (manufacturing operations management). MOM heeft vier werkgebieden: productie, kwaliteit, onderhoud en voorraad (inventory).\n\nDat helpt om een MES-offerte te lezen. Een pakket dat “alles” doet, is vaak sterk in productie en zwak in onderhoud of kwaliteit. Vraag per werkgebied wat er standaard in zit en wat maatwerk is."
          ],
          "why": [
            "Werk op niveau 3 is te breed om als geheel te kopen of te beoordelen. Met vier werkgebieden toets je elk gebied apart, want een pakket dat in het ene sterk is, is vaak zwak in het andere."
          ],
          "simpler": [
            "Een gereedschapskist die alles belooft kan een prima hamer en een slechte zaag bevatten. Bij het kopen controleer je elk stuk gereedschap apart, niet het label op het deksel met de tekst compleet."
          ],
          "ask": [
            "r1",
            "r4"
          ]
        },
        {
          "id": "names",
          "model": {
            "id": "eng.ot.hierarchy.names",
            "after": 1
          },
          "title": "Namen en diepte",
          "teach": [
            "In de praktijk wordt de hiërarchie een naamgevingsconventie (naming convention): een vaste regel voor hoe je apparatuur en meetwaarden noemt, bijvoorbeeld bedrijf/tilburg/perserij/lijn3/pers2/temperatuur. Elke laag een vast woord, altijd in dezelfde volgorde.\n\nDie paden komen terug in de historian, in het MES en in de adressen waaronder MQTT-berichten worden verstuurd (MQTT is een berichtenmethode voor fabrieksdata). Wie ze nu goed kiest, hoeft later niet te vertalen.",
            "Wat experts bespreken: hoe diep je moet gaan. Te grof (alleen lijnen) en je ziet niet welke machine stilstaat; te fijn (elke klep) en niemand onderhoudt de lijst.\n\nTypische fout: elke site bedenkt eigen namen, en de groepsrapportage vergelijkt appels met peren. Scherpe vraag: “Wie beheert de lijst met namen, en wat gebeurt er als er een machine bijkomt?”"
          ],
          "why": [
            "Een programma kan data van twee sites alleen samenvoegen als de namen dezelfde vorm hebben. Vaste lagen in een vaste volgorde laten software een pad lezen zonder dat iemand het hoeft uit te leggen.",
            "Elke extra laag detail kost iemand onderhoud, terwijl een ontbrekende laag verbergt waar het probleem zit. De juiste diepte is die het team echt bijhoudt."
          ],
          "simpler": [
            "Een telefoonnummer begint met een landcode, dan komt het netnummer, dan het nummer zelf. Omdat de delen altijd in dezelfde volgorde staan, kan elke centrale een gesprek doorverbinden zonder het aan iemand te vragen.",
            "Sorteer je kleren alleen in boven- en onderkleding, dan is een overhemd lastig te vinden. Sorteer je elke sok op kleur en week, dan geef je het na een maand op. De kast die netjes blijft heeft precies genoeg laden."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "case",
          "model": {
            "id": "eng.ot.hierarchy.case",
            "after": "example"
          },
          "title": "Een bakkerijgroep benoemen",
          "example": {
            "kind": "faded",
            "text": "Een bakkerijconcern heeft twee sites. In Breda staan in het gebied “Brood” twee lijnen, elk met een deegmenger, een rijskast en een oven. De groep wil per oven het energieverbruik vergelijken.\n\nDe naamgevingsconventie wordt: bedrijf/site/gebied/lijn/werkeenheid. De menger op lijn 1 in Breda heet dus bakker/breda/brood/lijn1/menger.",
            "ask": "Wat is het pad van de oven op lijn 2 in Breda, en in welk MOM-werkgebied valt het vergelijken van energieverbruik per oven om onderhoud te plannen?",
            "reveal": "Het pad is bakker/breda/brood/lijn2/oven: dezelfde lagen in dezelfde volgorde, alleen lijn en werkeenheid veranderen.\n\nEnergieverbruik vergelijken om slijtage te vinden en onderhoud te plannen valt in het werkgebied onderhoud. Gebruik je dezelfde cijfers om de kostprijs per brood te bepalen, dan wordt het een vraag voor productie of het ERP. Het werkgebied hangt af van het doel, niet van het getal."
          },
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "Wat de data-engineer zegt: “Eerst de namenlijst, dan de dashboards. Anders bouw ik voor elke site een vertaaltabel.”",
      "recall": [
        {
          "q": "Om machines van meerdere fabrieken te vergelijken, geef je ze een adres in lagen, volgens de norm ISA-95. Zet de lagen op volgorde, van groot naar klein.",
          "kind": "order",
          "items": [
            "Onderneming: het hele bedrijf",
            "Site: één vestiging",
            "Gebied: één hal of afdeling van die vestiging",
            "Werkcentrum: één lijn in die hal",
            "Werkeenheid: één machine van die lijn"
          ],
          "why": "Elke laag ligt binnen de vorige, net als land, stad, straat en huisnummer. Zo weet je bij een meting van een pers ook meteen bij welke lijn, hal en vestiging die hoort. Dan kun je optellen per lijn of per fabriek zonder namen met de hand te vertalen."
        },
        {
          "lintOk": "Dit zijn taken van de niveaus onder het MES; niveau 2 en 3 worden vaak door elkaar gehaald.",
          "q": "Op de vloer moet elke dag meer gebeuren dan producten maken. De norm ISA-95 verdeelt dat werk in vier gebieden. Kantoorwerk hoort er niet bij. Welke vier zijn het?",
          "options": [
            "Productie, kwaliteit, onderhoud en voorraad",
            "Productie, inkoop, verkoop en voorraad",
            "Verkoop, onderhoud, voorraad en personeel",
            "Productie, kwaliteit, inkoop en financiën"
          ],
          "answer": "Productie, kwaliteit, onderhoud en voorraad",
          "why": "Een lijn maakt producten, iemand keurt ze, de machine heeft onderhoud nodig en het materiaal moet er liggen. Die vier hangen elke dienst aan elkaar. Inkoop, verkoop en financiën horen bij kantoor. Handig bij een leverancier: vraag per gebied wat zijn pakket kan."
        },
        {
          "q": "De norm ISA-95 geeft elk apparaat een adres in lagen: onderneming, site, gebied, werkcentrum, werkeenheid. Je richt daarmee het productiesysteem (MES) in. Wat vul je in bij de laatste laag, de werkeenheid?",
          "options": [
            "De lijn waarop een product van begin tot eind wordt gemaakt",
            "De vestiging waar de machine staat, met haar eigen naam",
            "De order die op dit moment op de machine loopt",
            "De losse machine waarvan je de cijfers wilt bijhouden"
          ],
          "answer": "De losse machine waarvan je de cijfers wilt bijhouden",
          "why": "De werkeenheid is de kleinste laag: bijvoorbeeld één pers of één oven. Daar meet je stilstand en aantallen. Vul je er een hele lijn in, dan zie je later wel dat de lijn stilstond, maar niet door welke machine. De lijn is een laag hoger, het werkcentrum."
        },
        {
          "q": "Een groep met drie fabrieken spreekt af dat elke machine overal op dezelfde manier een naam krijgt: site, hal, lijn, machine. Wat levert dat vooral op?",
          "options": [
            "Onderhoud kan de machines weer aan een vestiging koppelen",
            "Je kunt cijfers van de drie fabrieken direct naast elkaar zetten",
            "Onderhoud heeft voor de storingen geen eigen systeem meer nodig",
            "De fabrieken kunnen hun onderdelen voortaan goedkoper inkopen"
          ],
          "answer": "Je kunt cijfers van de drie fabrieken direct naast elkaar zetten",
          "why": "Staat in elke naam op dezelfde plek de lijn en de machine, dan kan een rapport zelf alle persen vinden en vergelijken. Zonder die afspraak moet iemand steeds uitzoeken dat “Pers 2” hier hetzelfde soort machine is als “P02-TLB” daar."
        },
        {
          "q": "Een leverancier zegt dat zijn productiesysteem (MES) “alles doet”. Welke vraag laat zien wat je echt krijgt?",
          "options": [
            "Hoeveel andere sites dit pakket nu al in de dagelijkse productie gebruiken",
            "Welke onderdelen, zoals kwaliteit, erin zitten en welke je apart laat bouwen",
            "Op welke database en welk besturingssysteem het pakket moet draaien",
            "Hoeveel merken PLC’s het pakket kan uitlezen op de fabrieksvloer"
          ],
          "answer": "Welke onderdelen, zoals kwaliteit, erin zitten en welke je apart laat bouwen",
          "why": "Productiepakketten zijn vaak sterk in het volgen van orders en zwak in kwaliteit, onderhoud en voorraad. Vraag dus per gebied: zit het er al in, of moet het nog gebouwd worden? Maatwerk kost extra en moet bij elke update opnieuw worden getest. Hoeveel klanten het pakket hebben, zegt daar niets over."
        }
      ],
      "practice": [
        {
          "q": "De norm ISA-95 geeft een groep apparatuur in de fabriek een naam die past bij wat ze maakt. Wat hoort bij elkaar?",
          "kind": "match",
          "pairs": [
            [
              "Productielijn",
              "Losse stuks, zoals geperste deksels"
            ],
            [
              "Procescel",
              "Batches, zoals in een menger"
            ],
            [
              "Productie-eenheid",
              "Een continu proces, zoals een kolom"
            ]
          ],
          "why": "Kijk naar het product. Kun je het tellen, zoals deksels, dan heet de plek een productielijn. Maak je steeds een afgepaste hoeveelheid in een ketel, dan is het een procescel. Stroomt het dag en nacht door, zonder begin of eind, dan is het een productie-eenheid. Met vaste namen kun je fabrieken beter vergelijken."
        }
      ],
      "situation": {
        "scene": "Een metaalgroep met drie sites wil een gezamenlijk OEE-dashboard. Elke site levert een Excel met machinenamen aan: Tilburg gebruikt nummers, Gent afkortingen, Pilsen Tsjechische namen. De IT-manager wil “gewoon beginnen met de koppelingen”.",
        "ask": "Wat stel je voor als eerste stap, en wie moet daarbij?",
        "model": "Voordat we koppelen, spreken we één naamgevingsconventie af volgens de ISA-95-hiërarchie: bedrijf, site, gebied, lijn, werkeenheid, met vaste woorden per laag. Elke site zet de machines in die lijst, met de oude naam ernaast. Daarvoor heb ik per site een OT-engineer en een productiemens nodig, en één eigenaar die de lijst beheert als er machines bijkomen.",
        "rubric": [
          "Stelt eerst een naamgevingsconventie voor, gebaseerd op de hiërarchie",
          "Houdt de oude namen erbij voor de overgang",
          "Benoemt een eigenaar die de lijst beheert"
        ]
      },
      "sayIt": "Leg een plantmanager in 60 seconden uit waarom een vaste namenlijst voor machines nodig is voordat je een groepsdashboard bouwt.",
      "terms": [
        {
          "term": "Apparatuurhiërarchie",
          "def": "ISA-95-indeling van onderneming, site, gebied en werkcentrum tot werkeenheid."
        },
        {
          "term": "Werkcentrum",
          "def": "Groep apparatuur die samen één soort werk doet, zoals een productielijn of een procescel."
        },
        {
          "term": "Werkeenheid",
          "def": "Het kleinste stuk apparatuur waarop je data verzamelt, zoals één pers of één oven."
        },
        {
          "term": "MOM",
          "def": "Manufacturing operations management: de taken op niveau 3, in vier werkgebieden: productie, kwaliteit, onderhoud en voorraad."
        },
        {
          "term": "Naamgevingsconventie",
          "def": "Vaste regel voor hoe je apparatuur en meetwaarden noemt, met vaste lagen in een vaste volgorde."
        }
      ]
    },
    {
      "id": "eng.ot.beyond",
      "gist": "Kies per taak waar die hoort: milliseconden in de PLC, en een edge-laag met site-autonomie doet kritieke taken lokaal als de verbinding wegvalt.",
      "title": "Waar de piramide wringt: cloud, edge en IIoT",
      "pre": [
        {
          "q": "Een leverancier wil alle fabriekssoftware in zijn cloud zetten, ook het systeem dat orders start. De internetlijn viel vorig jaar twee keer een halve dag uit. Beveiliging en prijs zijn al besproken. Welke vraag stel je nu het eerst?",
          "options": [
            "Welke taken neemt de leverancier van ons over?",
            "Welke taken gaan het eerst over naar de cloud?",
            "Welke taken krijgen een vaste contactpersoon?",
            "Welke taken gaan door als internet wegvalt?"
          ],
          "answer": "Welke taken gaan door als internet wegvalt?",
          "why": "Hangt het starten van orders aan internet, dan staat de lijn bij elke storing stil. Dat risico is hier echt, dus dat antwoord bepaalt of het ontwerp deugt. Wie wat doet en wat het eerst overgaat, vraag je daarna: dat telt pas als het ontwerp werkt."
        }
      ],
      "parts": [
        {
          "id": "drift",
          "title": "IIoT en het cloud-MES",
          "teach": [
            "De piramide gaat uit van een keten: sensor naar PLC, PLC naar SCADA, SCADA naar MES, MES naar ERP. Elk niveau praat alleen met de niveaus ernaast.\n\nDat schuift. IIoT (industrial internet of things) zijn sensoren en apparaten die zelf data versturen, vaak draadloos en soms rechtstreeks naar de cloud. Een trillingssensor op een pomp slaat dan SCADA en MES over.",
            "Ook MES verhuist. Een cloud-MES draait als dienst van de leverancier in een datacenter, niet meer op een server in de fabriek. Voordeel: geen eigen servers, snelle updates, één systeem voor alle sites.\n\nNadeel: de fabriek hangt aan de internetlijn. Kan een operator zonder cloud geen order starten, dan stopt de lijn op een storing bij de provider."
          ],
          "why": [
            "Goedkope draadloze sensoren kunnen data rechtstreeks naar een clouddienst sturen, dus data hoeft niet meer langs elk niveau omhoog. De keten is een gewoonte van oudere bedrading, geen natuurwet.",
            "Een clouddienst draait op de servers van de leverancier, wat je het onderhoud bespaart. Maar alles wat je ermee doet, loopt nu over een lijn die je niet zelf beheert."
          ],
          "simpler": [
            "Een brand blussen kon vroeger met een keten van mensen die emmers van hand tot hand doorgaven. Een brandslang brengt het water rechtstreeks naar het vuur en slaat alle mensen ertussen over.",
            "Een film streamen betekent geen plank met dvd’s en altijd de nieuwste versie. Maar valt de wifi weg, dan wordt het scherm donker, terwijl een dvd gewoon doorspeelt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "edge",
          "title": "De edge-laag",
          "teach": [
            "Het antwoord dat vaak terugkomt, is een edge-laag: computers in of bij de fabriek die data verzamelen, filteren en bufferen voordat het naar de cloud gaat, en die kritieke taken lokaal uitvoeren.\n\nDaarbij hoort site-autonomie: hoe lang een site zonder centrale systemen of internet kan produceren. Een goede eis is concreet, bijvoorbeeld: “acht uur produceren zonder cloud, daarna alles bijwerken.”"
          ],
          "why": [
            "Een kleine computer in de fabriek kan data vasthouden en de belangrijkste taken laten doorlopen terwijl de verbinding naar buiten weg is. Zo blijft een site werken met een doorgesneden kabel."
          ],
          "simpler": [
            "Een vuurtoren heeft een eigen lamp en een eigen generator. Valt de stroom op de wal uit, dan draait het licht gewoon door en worden de schepen nog steeds geleid."
          ],
          "ask": [
            "r2",
            "r3"
          ]
        },
        {
          "id": "place",
          "title": "Waar een taak hoort",
          "teach": [
            "Zo kies je waar een taak hoort. Eén: welke reactietijd is nodig? Milliseconden horen in de PLC, nooit in de cloud. Twee: wat gebeurt er als de verbinding wegvalt? Als de lijn dan stopt, hoort de taak lokaal of heeft de taak een lokale terugval (local fallback) nodig: een vervangende manier van werken, zoals orders die al vooraf op de edge staan.\n\nDrie: wie beheert het? Een taak zonder eigenaar op de vloer valt bij de eerste storing om.",
            "Wat experts bespreken: of de piramide dood is. Het redelijke midden: de functies van ISA-95 blijven bruikbaar als kaart van taken; de strenge keten in het netwerk wordt losser.\n\nTypische fout: een glanzende cloudarchitectuur zonder antwoord op “wat als de lijn eruit ligt?”. Scherpe vraag aan de leverancier: “Laat me zien wat de operator ziet als het internet een dienst lang weg is.”"
          ],
          "why": [
            "Een taak hoort waar de zwaarste eis gehaald kan worden. De reactietijd bepaalt hoe dichtbij de taak moet staan, het effect van een weggevallen verbinding of er een lokale kopie nodig is, en een eigenaar of iemand het oplost.",
            "De functies besturen, produceren en plannen blijven nodig ook als de bedrading verandert, dus de kaart van taken blijft bruikbaar. Wat losser wordt, is de vaste keten ertussen."
          ],
          "simpler": [
            "Thuis staat de paraplu bij de ingang, omdat je die zo nodig hebt. De winterjas hangt op zolder: je hebt die zelden nodig en kunt die later pakken. Waar iets ligt, hangt af van hoe snel en hoe vaak je het nodig hebt.",
            "Toen de telefoon de telegraaf verving, bleef de taak om een bericht bij iemand ver weg te krijgen bestaan. De draden en de toestellen veranderden, de taak niet."
          ],
          "ask": [
            "r1",
            "c0",
            "c1"
          ]
        },
        {
          "id": "case",
          "model": {
            "id": "eng.ot.beyond.case",
            "after": "example"
          },
          "title": "Een cloud-MES bij een verpakker",
          "example": {
            "kind": "faded",
            "text": "Een verpakkingsbedrijf kiest een cloud-MES. Dat MES geeft orders vrij, stuurt het recept (de instellingen per product) naar de machines, registreert stilstand en maakt de OEE-rapportage. De internetlijn lag vorig jaar twee keer een halve dag plat.\n\nDe leverancier wil alles in de cloud houden. De productieleider wil geen stilstand door internet.",
            "ask": "Welke taken moeten lokaal kunnen doorgaan, en welke mogen wachten tot de verbinding terug is?",
            "reveal": "Lokaal moet kunnen: orders starten en recepten naar de machine sturen, en stilstand en tellingen vastleggen. Dat regel je met een edge-laag die de orders van de komende dienst al heeft, en die gegevens buffert tot de cloud terug is.\n\nWachten mag: de OEE-rapportage en de analyses, die zijn een paar uur later ook nog bruikbaar. Leg de eis vast als site-autonomie, bijvoorbeeld acht uur zonder cloud, en laat de leverancier het in een test aantonen."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat de productieleider zegt: “Cloud vind ik best. Maar als de provider eruit ligt, wil ik gewoon kunnen inpakken.”",
      "recall": [
        {
          "q": "Sensoren op motoren sturen hun temperatuur naar de cloud van een leverancier. Die alarmeert als een motor te warm wordt, uren voordat hij uitvalt. Het alarm van vannacht ging op tijd af, maar niemand greep in. Wat regel je?",
          "options": [
            "Dat het alarm bij iemand van de nachtdienst binnenkomt",
            "Dat de internetlijn sneller wordt en het alarm eerder komt",
            "Dat het alarm in het ERP bij de lopende order komt te staan",
            "Dat de grens lager ligt, zodat er meer tijd overblijft"
          ],
          "answer": "Dat het alarm bij iemand van de nachtdienst binnenkomt",
          "hint": "Volg het alarm vanaf de plek waar het ontstaat.",
          "why": "De meting en het alarm werkten, maar in de cloud van de leverancier ziet de nachtdienst niets. Iemand op de vloer moet het krijgen en weten wat hij dan doet. Een lagere grens of snellere lijn helpt als er te weinig tijd is, en hier waren er uren."
        },
        {
          "q": "Een klep moet binnen enkele milliseconden dicht als een sensor te veel druk meet. Dat moet ook werken als het netwerk in de fabriek uitvalt. Waar laat je die taak draaien?",
          "options": [
            "In de cloud, met een tweede internetlijn als reserve",
            "In de besturing (PLC) die met de sensor is verbonden",
            "Op een computer in de hal die zonder internet werkt",
            "Op de server waarop operators de installatie volgen"
          ],
          "answer": "In de besturing (PLC) die met de sensor is verbonden",
          "why": "De PLC zit met een draad aan sensor en klep en kijkt vele keren per seconde. Een computer in de hal is een goede plek voor orders en tellingen, maar bereikt de klep via het netwerk. Valt dat uit, dan blijft de klep open terwijl de druk stijgt, en dat is gevaarlijk."
        },
        {
          hint: 'De fabriek leunt nu voor veel werk op één cloud. Welk nieuw risico geeft dat, en hoe zou je daar een getal op zetten?',
          "q": "Een bedrijf laat al zijn fabrieken op één centrale cloud werken. Het wil per fabriek acht uur site-autonomie. Wat vraagt het daarmee?",
          "options": [
            "Dat een fabriek acht uur kan doorwerken zonder de cloud",
            "Dat een fabriek acht uur per dag eigen mensen op IT heeft",
            "Dat een storing in de cloud binnen acht uur is verholpen",
            "Dat een fabriek acht uur aan gegevens zelf mag beheren"
          ],
          "answer": "Dat een fabriek acht uur kan doorwerken zonder de cloud",
          "why": "Valt de verbinding weg, dan mag de lijn niet meteen stilstaan. Die acht uur bepaalt welke systemen je in de fabriek zelf moet hebben, zoals een plek waar orders en recepten klaarstaan. Hoe snel de cloud wordt hersteld is een andere afspraak, met de aanbieder."
        },
        {
          "q": "Een fabriek zet het systeem voor orders en tellingen in de cloud. De besturingen (PLC’s) blijven de machines aansturen. Toch komt er in de hal een extra computer tussen de machines en de cloud. Waarvoor is die vooral?",
          "options": [
            "Kleppen en motoren aansturen als de cloud traag is",
            "Resultaten van de fabriek vergelijken met andere vestigingen",
            "Orders en tellingen vasthouden als internet wegvalt",
            "Metingen van de machines jarenlang bewaren voor analyses"
          ],
          "answer": "Orders en tellingen vasthouden als internet wegvalt",
          "why": "Valt internet weg, dan moet de lijn nog weten welke order ze maakt. Die staat op deze computer, de edge-laag, en de tellingen wachten er tot de cloud terug is. Kleppen en motoren blijven bij de PLC. Vergelijken en jarenlang bewaren kan juist goed in de cloud."
        },
        {
          "q": "Een leverancier laat een productiesysteem in de cloud (cloud-MES) zien, met mooie dashboards. Wat vraag je om het ontwerp het best te toetsen?",
          "options": [
            "Een lijst met dashboardfuncties, per site en per lijn",
            "Een prijs per site die de eerste jaren van het contract vastligt",
            "Een demo van wat de operator ziet als internet een dienst weg is",
            "Een referentiebezoek bij een fabriek in hetzelfde land met dezelfde cloud"
          ],
          "answer": "Een demo van wat de operator ziet als internet een dienst weg is",
          "why": "Dashboards laten de goede dagen zien. De fabriek staat of valt met wat de operator nog kan als de lijn naar de cloud is afgesneden."
        }
      ],
      "practice": [
        {
          "q": "Je kiest per taak waar die draait: in de besturing van de machine (PLC), op een computer in de fabriek (edge) of in de cloud. Wat bepaalt die keuze? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Hoe snel de taak moet reageren",
            "Wat er met de lijn gebeurt als de verbinding wegvalt",
            "Welk merk cloud de leverancier het liefst heeft",
            "Wie op de vloer voor de taak zorgt",
            "Hoeveel dashboards de taak voedt"
          ],
          "answers": [
            "Hoe snel de taak moet reageren",
            "Wat er met de lijn gebeurt als de verbinding wegvalt",
            "Wie op de vloer voor de taak zorgt"
          ],
          "why": "Reactietijd, het effect van een weggevallen verbinding en een lokale eigenaar bepalen waar een taak hoort. Het merk cloud en het aantal dashboards niet."
        },
        {
          "q": "Niet elke taak in een fabriek hoort op dezelfde plek te draaien. Wat hoort waar?",
          "kind": "match",
          "pairs": [
            [
              "Een pers binnen milliseconden stoppen",
              "De besturing (PLC) bij de machine"
            ],
            [
              "Orders en recepten beschikbaar houden als de internetverbinding wegvalt",
              "Een computer in de fabriek (edge-laag)"
            ],
            [
              "Resultaten van vijf sites in één rapport vergelijken",
              "Het cloudplatform"
            ]
          ],
          "why": "Een pers stoppen kan niet wachten op een bericht heen en weer, dus dat doet de besturing ernaast. Zonder internet moet de lijn nog weten wat ze moet maken: orders en recepten staan daarom ook in de fabriek. Een rapport over vijf sites heeft geen haast en juist alle gegevens bij elkaar nodig."
        }
      ],
      "situation": {
        "scene": "De CIO van een voedingsconcern wil alle MES-functies van vijf sites naar één cloudplatform brengen, “zodat we van al die lokale servers af zijn”. Jij zit erbij als procesadviseur. De plantmanagers zijn er niet bij.",
        "ask": "Wat breng je in, zonder het plan af te schieten?",
        "model": "Eén platform voor vijf sites is een goed doel. Wel wil ik per site vastleggen wat er moet doorlopen als de verbinding wegvalt: orders starten, recepten naar de machines en tellingen vastleggen. Daarvoor vragen we een edge-laag en een eis voor site-autonomie, bijvoorbeeld acht uur. Ik stel voor die eis met de plantmanagers te bepalen en in de aanbesteding te laten testen.",
        "rubric": [
          "Steunt het doel van het plan",
          "Benoemt welke taken lokaal moeten kunnen doorlopen",
          "Stelt een meetbare eis voor site-autonomie voor, met de plantmanagers"
        ]
      },
      "sayIt": "Leg een CIO in 60 seconden uit welke taken van een cloud-MES lokaal moeten kunnen doorlopen, en waarom.",
      "terms": [
        {
          "term": "IIoT",
          "def": "Industrial internet of things: sensoren en apparaten die zelf data versturen, soms rechtstreeks naar de cloud."
        },
        {
          "term": "Cloud-MES",
          "def": "MES dat als dienst van de leverancier in een datacenter draait in plaats van op een server in de fabriek."
        },
        {
          "term": "Edge-laag",
          "def": "Computers in of bij de fabriek die data verzamelen, filteren en bufferen, en kritieke taken lokaal doen."
        },
        {
          "term": "Site-autonomie",
          "def": "Hoe lang een site zonder centrale systemen of internet kan blijven produceren."
        },
        {
          "term": "Lokale terugval",
          "def": "Een vervangende manier van werken op de site als de verbinding met centrale systemen wegvalt."
        }
      ]
    },
    {
      "id": "eng.ot.systems",
      "gist": "Een productieorder komt met stuklijst en routing uit het ERP; kloppen de stamdata niet, dan klopt alles erna niet.",
      "title": "Van PLC tot ERP: één order door alle systemen",
      "pre": [
        {
          "q": "Waar staat meestal de stuklijst: welke materialen en hoeveel er in één product gaan?",
          "options": [
            "In de PLC van de machine die het product maakt",
            "In het ERP, als stamdata bij het product",
            "In het SCADA-systeem van de controlekamer",
            "In de historian, als meetwaarde met tijdstempel"
          ],
          "answer": "In het ERP, als stamdata bij het product",
          "why": "De stuklijst hoort bij het product en verandert niet per order. Zulke vaste gegevens heten stamdata, en die houd je op één plek bij: meestal het ERP, dat er ook materiaal mee bestelt. Het MES krijgt een kopie mee met elke order. Pas je alleen die kopie aan, dan kloppen de twee niet meer."
        }
      ],
      "parts": [
        {
          "id": "five",
          "title": "Vijf systemen, één order",
          "teach": [
            "Bij één order werken vijf soorten systemen samen. Het ERP weet wat de klant wil en wanneer. Het MES verdeelt het werk over lijnen en diensten. SCADA bewaakt de installatie. De PLC stuurt de machine. En de HMI (human-machine interface), het aanraakscherm aan de machine, is waar de operator alles ziet en bedient.\n\nDe PLC is de regelaar die de machine aanstuurt en SCADA is het schermsysteem dat de hele installatie in de gaten houdt. Hier gaat het om wat ze aan elkaar doorgeven.",
            "Het begint met een productieorder (production order) in het ERP: maak 2.000 doppen van type A, klaar op donderdag. Bij die order horen twee lijsten.\n\nDe stuklijst (bill of materials, BOM) zegt welke materialen er in één product gaan en hoeveel: 25 gram granulaat per dop. De routing zegt welke bewerkingen in welke volgorde, op welk werkcentrum en hoe lang: spuitgieten op machine 4, 12 seconden per cyclus."
          ],
          "why": [
            "Eén order raakt planning, indeling, toezicht, besturing en bediening, en elke taak heeft andere informatie nodig in een ander tempo. Door elke taak een eigen systeem te geven, kan elk systeem gebouwd worden voor wat het moet doen.",
            "Een fabriek moet weten wat er in een product gaat en hoe het gemaakt wordt voordat er te plannen valt. De stuklijst beantwoordt het ene, de routing het andere, zodat het ERP materiaal en tijd kan uitrekenen."
          ],
          "simpler": [
            "In een ziekenhuis weet de afsprakenbalie wie wanneer behandeld moet worden. De afdelingsplanner verdeelt patiënten over kamers en diensten. Een monitor volgt de hartslag van de hele afdeling, de pomp bij het bed geeft de medicijnen, en het schermpje erop is waar de verpleegkundige leest en indrukt.",
            "Een breipatroon heeft een wollijst: hoeveel wol er in een trui gaat. Het heeft ook de stappen: welke steken in welke volgorde, en hoe lang elk deel duurt. Wollijst en stappen samen vertellen wat je moet kopen en hoeveel tijd je moet uittrekken voor elk aantal truien."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "master",
          "title": "Stamdata",
          "teach": [
            "Stuklijst en routing zijn stamdata (master data): gegevens die vastliggen en bij veel orders terugkomen, zoals artikelnummers, stuklijsten en standaardtijden. Ze worden meestal in het ERP beheerd en gaan als kopie mee naar het MES.\n\nKloppen de stamdata niet, dan klopt alles erna niet. Staat er 10 seconden cyclustijd terwijl de machine er 12 haalt, dan lijkt elke dienst te traag."
          ],
          "why": [
            "Stamdata worden door elke order gelezen, dus één fout getal wordt in alle orders meegenomen. De fout wordt niet steeds opnieuw gemaakt, maar één keer en daarna in elk rapport herhaald."
          ],
          "simpler": [
            "Een personenweegschaal die te hoog staat afgesteld, laat iedereen die erop stapt zwaarder lijken dan ze zijn, week na week. Aan het eten ligt het niet; de fout zit in de weegschaal en zie je in elke meting terug."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "whohas",
          "title": "Wie bewaart wat",
          "teach": [
            "Wie wat bewaart, verschilt per bedrijf, maar meestal zo: het ERP heeft de order, de stuklijst en de voorraad. Het MES heeft de werkelijke start- en stoptijden, de afkeur met redenen en welke batch materiaal in welk product ging. De PLC heeft de instellingen van dit moment en de teller. SCADA en de historian bewaren de meetwaarden in de tijd.",
            "Wat je in de praktijk hoort: “dat staat in SAP” en “dat zit in de machine” over hetzelfde getal. Allebei kan waar zijn.\n\nTypische fout: de stamdata worden bij de MES-invoering eenmalig overgenomen en daarna niet meer bijgehouden. Scherpe vraag: “Wie wijzigt een cyclustijd als de machine sneller gaat, en in welk systeem?”"
          ],
          "why": [
            "Elk systeem staat waar de eigen gegevens ontstaan. De order ontstaat in het ERP, de echte starttijden in het MES en de teller in de PLC, dus elk bewaart wat het uit eerste hand weet.",
            "Een getal kan in twee systemen staan met een verschillende leeftijd, waardoor twee mensen het noemen en toch verschillen. Een kopie die bij de start is gemaakt en daarna met rust gelaten, loopt langzaam achter omdat niemand de wijziging bezit."
          ],
          "simpler": [
            "In een hotel heeft de receptie de reserveringen en de namen van de gasten. De huishouding weet welke kamers echt schoon en klaar zijn. De sleutelkaart bevat de code die nu werkt. Elk gegeven woont waar het ontstaat.",
            "Een thermometer aan de muur en een weer-app laten de buitentemperatuur zien, en elk kan kloppen omdat de app een tijdje geleden is bijgewerkt. Schrijf de waarde uit de app in een schriftje en ververs die nooit meer, en volgend seizoen klopt het schriftje echt niet meer."
          ],
          "ask": [
            "r0",
            "r4"
          ]
        },
        {
          "id": "case",
          "title": "Eén order door de fabriek",
          "example": {
            "kind": "worked",
            "text": "Volg één order: 2.000 doppen, 25 gram granulaat per dop, op spuitgietmachine 4.\n\nStap 1: het ERP maakt de productieorder en rekent het materiaal uit: 2.000 × 25 g = 50 kg granulaat. Stap 2: het MES plant de order op dinsdag in de vroege dienst op machine 4. Stap 3: de operator start de order op de HMI; de PLC laadt de instellingen voor type A. Stap 4: de PLC telt elke cyclus, SCADA toont de voortgang, de historian bewaart de temperaturen. Stap 5: het MES meldt aan het eind 1.960 goed en 40 afkeur terug aan het ERP."
          },
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "Wat de planner zegt: “In SAP staat de order op 2.000. Wat de machine er echt van maakt, hoor ik pas morgen van het MES.”",
      "recall": [
        {
          "q": "Het productiesysteem (MES) en het bedrijfssysteem (ERP) bewaren elk hun eigen gegevens. Welke van deze staan meestal in het MES, en niet in het ERP? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De stuklijst van een product",
            "De werkelijke start- en stoptijden",
            "Afkeur met de redenen",
            "Welke batch materiaal in welk product ging",
            "De voorraad granulaat in het magazijn"
          ],
          "answers": [
            "De werkelijke start- en stoptijden",
            "Afkeur met de redenen",
            "Welke batch materiaal in welk product ging"
          ],
          "why": "Het MES bewaart wat er echt op de vloer gebeurde: tijden, afkeur en batches. De stuklijst en de voorraad staan in het ERP."
        },
        {
          hint: 'Denk aan een routebeschrijving voor het product door de fabriek. Wat moet daar allemaal in staan?',
          "q": "Bij elk product hoort in het systeem een “routing”. Wat staat daarin?",
          "options": [
            "Welke materialen er in het product gaan en hoeveel",
            "Langs welke vrachtwagenroute het product naar de klant gaat",
            "Welke bewerkingen in welke volgorde, waar en hoe lang",
            "Welke operator welke machine mag bedienen"
          ],
          "answer": "Welke bewerkingen in welke volgorde, waar en hoe lang",
          "why": "De routing is de routebeschrijving door de fabriek. Bijvoorbeeld: eerst persen op werkcentrum 3, dan bedrukken, dan inpakken, met bij elke stap de standaardtijd. De planner rekent daarmee uit wanneer een order klaar is. De materialen staan ergens anders: in de stuklijst."
        },
        {
          "lintOk": "De PLC bestuurt de machine, dus denken dat de operator hem ook daar bedient ligt voor de hand.",
          "q": "Een operator wil een machine starten en zien of er een storing is. Vier dingen in de fabriek werken met gegevens van die machine. Welk daarvan gebruikt hij?",
          "options": [
            "De HMI, het aanraakscherm aan de machine",
            "Het MES, dat de orders over de lijnen verdeelt",
            "De historian, die oude meetwaarden bewaart",
            "De PLC, de besturing binnen in de schakelkast"
          ],
          "answer": "De HMI, het aanraakscherm aan de machine",
          "why": "De HMI is het bedieningsscherm. De PLC stuurt de machine, maar de operator kijkt en tikt op de HMI. SCADA bewaakt de hele installatie en het MES verdeelt de orders."
        },
        {
          "q": "In de vaste gegevens van een product staat 10 seconden per stuk. De machine kan in het echt niet sneller dan 12 seconden. Wat zie je in de rapportage?",
          "options": [
            "Elke dienst lijkt beter te presteren dan in werkelijkheid",
            "De machine wordt automatisch sneller gezet",
            "Het MES past de stamdata automatisch aan de werkelijke tijd aan",
            "Elke dienst lijkt te traag, ook als er niets aan de hand is"
          ],
          "answer": "Elke dienst lijkt te traag, ook als er niets aan de hand is",
          "why": "De norm is te scherp, dus elke werkelijke tijd lijkt een verlies. Foute stamdata vertekenen alle cijfers erna."
        },
        {
          "q": "Een planner noemt een cyclustijd van een product uit SAP, en de operator noemt een andere van de machine. Wat is de beste stap?",
          "options": [
            "Uitzoeken welk systeem de cyclustijd beheert en wie die mag wijzigen",
            "Het SAP-getal wissen en voortaan de machine vertrouwen",
            "Het SAP-getal houden, want het ERP is de officiële administratie van het bedrijf",
            "Het gemiddelde van de twee getallen in de rapporten gebruiken"
          ],
          "answer": "Uitzoeken welk systeem de cyclustijd beheert en wie die mag wijzigen",
          "why": "Twee getallen voor hetzelfde betekent dat een kopie is gaan afwijken. Je lost het op door de eigenaar van het getal te zoeken, niet door een winnaar te kiezen."
        }
      ],
      "practice": [
        {
          "q": "Een klant bestelt 5.000 doppen voor vrijdag. Vier systemen werken aan die order. Welke taak heeft elk?",
          "kind": "match",
          "pairs": [
            [
              "Het ERP",
              "Weet wat de klant wil en wanneer"
            ],
            [
              "Het MES",
              "Verdeelt de order over lijnen en diensten"
            ],
            [
              "SCADA",
              "Laat in de controlekamer zien of alles goed loopt"
            ],
            [
              "De PLC",
              "Laat de machine bewegen"
            ]
          ],
          "why": "De order gaat van klant naar machine. Het ERP kent de afspraak met de klant. Het MES maakt er werk van voor een lijn en een dienst. De PLC stuurt de motoren en kleppen, honderden keren per minuut. En met SCADA kijkt een mens mee en grijpt in als het moet."
        }
      ],
      "situation": {
        "scene": "Bij een meubelfabrikant klaagt de productiemanager dat het MES “altijd” 15% performanceverlies toont op de zaaglijn, terwijl de operators zeggen dat ze op volle snelheid werken.",
        "ask": "Wat onderzoek je als eerste, en bij wie?",
        "model": "Ik check eerst de stamdata: welke standaardtijd per plaat staat in de routing in het ERP, en klopt die met wat de zaag echt kan? Ik vergelijk de routingtijd met de cyclustijd die de PLC meet, samen met de werkvoorbereider en de OT-engineer. Is de norm te scherp, dan passen we de routing aan en kijken we daarna opnieuw naar het verlies.",
        "rubric": [
          "Denkt aan foute stamdata als oorzaak",
          "Vergelijkt de routingtijd met de gemeten cyclustijd",
          "Betrekt de eigenaar van de stamdata en de OT-engineer"
        ]
      },
      "sayIt": "Volg in 60 seconden één productieorder van ERP via MES en PLC terug naar ERP, en zeg wat elk systeem bijdraagt.",
      "terms": [
        {
          "term": "HMI",
          "def": "Human-machine interface: het bedieningsscherm aan de machine, waar de operator ziet en bedient."
        },
        {
          "term": "Productieorder",
          "def": "Opdracht in het ERP om een aantal van een product te maken, met een datum."
        },
        {
          "term": "Stuklijst",
          "def": "Bill of materials (BOM): welke materialen er in één product gaan en hoeveel."
        },
        {
          "term": "Routing",
          "def": "Welke bewerkingen een product krijgt, in welke volgorde, op welk werkcentrum en hoe lang."
        },
        {
          "term": "Stamdata",
          "def": "Vaste gegevens die bij veel orders terugkomen, zoals artikelen, stuklijsten en standaardtijden."
        }
      ]
    },
    {
      "id": "eng.ot.orderflow",
      "gist": "Orders gaan omlaag van ERP naar MES, terugmeldingen omhoog; backflush boekt materiaal af op de teruggemelde hoeveelheid, dus afkeur moet ook worden teruggemeld.",
      "title": "Orders omlaag, terugmeldingen omhoog",
      "pre": [
        {
          "q": "Het ERP boekt het materiaal van een order pas af als de goede stuks worden teruggemeld. Wat gebeurt er met het materiaal van de afgekeurde stuks?",
          "options": [
            "Het wordt automatisch apart als afval geboekt",
            "Het staat nog in de ERP-voorraad, maar is op",
            "Het wordt dubbel afgeboekt bij de volgende order",
            "Het ERP stuurt meteen een alarm naar de PLC"
          ],
          "answer": "Het staat nog in de ERP-voorraad, maar is op",
          "why": "Als alleen de goede stuks tellen voor het afboeken, mist het verbruik van de afkeur. De voorraad in het ERP is dan hoger dan wat er echt ligt."
        }
      ],
      "parts": [
        {
          "id": "flows",
          "title": "Twee stromen tussen niveaus",
          "teach": [
            "ISA-95 beschrijft twee hoofdstromen tussen niveau 4 en 3. Omlaag gaat de productieplanning (production schedule): wat er gemaakt moet worden. Omhoog gaan de productieprestaties (production performance): wat er echt gemaakt en verbruikt is. Kort: orders omlaag, terugmeldingen omhoog.\n\nDaarnaast gaan stamdata omlaag, en soms gaat een capaciteitsoverzicht omhoog.",
            "Omlaag: het ERP stuurt de productieorder naar het MES. Het MES maakt er een werkorder (work order) van: de opdracht voor één lijn of machine in één dienst, met de juiste volgorde.\n\nBij de start stuurt het MES of de operator het recept naar de PLC. Een recept (recipe) is de set instellingen voor dat product: temperaturen, snelheden, tijden. Zo hoeft niemand ze met de hand in te typen."
          ],
          "why": [
            "Plannen en terugmelden gaan in tegengestelde richting en dragen andere inhoud. Orders dragen bedoelingen en terugmeldingen dragen feiten, dus als je ze uit elkaar houdt, zie je waar een verschil begint.",
            "Het ERP denkt in orders en hoeveelheden, een lijn denkt in diensten en volgorde. De werkorder vertaalt het ene naar het andere, en het recept scheelt het intikken van instellingen waar fouten in kunnen sluipen."
          ],
          "simpler": [
            "Een bergbeek stroomt bergafwaarts, terwijl zalmen er tegenin zwemmen. In een fabriek stroomt het plan omlaag zoals de beek, en het bericht over wat er echt gebeurde zwemt terug omhoog.",
            "Een tuinman krijgt een lijst voor vandaag: welke tuinen, in welke volgorde. Voor elk grasveld heeft de maaier een stand die zegt hoe kort er gemaaid wordt. De lijst is de klus voor de dag en de stand scheelt gokken."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "back",
          "title": "Terugmelding en goederenontvangst",
          "teach": [
            "Omhoog: de PLC telt, het MES verzamelt tellingen, afkeur en stilstand. Aan het eind van de order of dienst stuurt het MES een terugmelding (confirmation) naar het ERP: zoveel goed, zoveel afkeur, zoveel uur.\n\nHet ERP boekt daarmee een goederenontvangst (goods receipt): de goede stuks komen op voorraad. In SAP heet dat bijvoorbeeld bewegingssoort (movement type) 101; het verbruikte materiaal gaat eraf met 261."
          ],
          "why": [
            "De voorraad in het ERP klopt alleen als wat er gemaakt is daar aankomt in een vorm die het kan boeken. De terugmelding is het bericht dat dit draagt, dus de inhoud bepaalt wat de voorraad laat zien."
          ],
          "simpler": [
            "Een boer meldt aan de zuivelfabriek hoeveel kratten eieren vanmorgen zijn opgehaald, en de fabriek schrijft dat in de voorraadlijst. Vergeet de boer de gebarsten eieren, dan kloppen lijst en kratten niet meer met elkaar."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "backflush",
          "model": {
            "id": "eng.ot.orderflow.backflush",
            "after": 1
          },
          "title": "Backflush en afkeur",
          "teach": [
            "Veel bedrijven gebruiken backflush: het ERP boekt het materiaal automatisch af op basis van de stuklijst en de teruggemelde hoeveelheid, in plaats van elke zak granulaat te scannen. Dat scheelt veel handwerk.\n\nMaar backflush rekent met de norm en met de teruggemelde hoeveelheid. Is de afkeur hoger dan de stuklijst aanneemt, of telt alleen de goede hoeveelheid, dan klopt de voorraad niet meer. In SAP telt teruggemelde afkeur normaal mee; het gat zit dan in afkeur die niet wordt teruggemeld.",
            "Wat je in de praktijk hoort: “de voorraad in SAP klopt nooit”. Vaak zit de oorzaak in de terugmelding: te laat, verkeerde eenheid, of afkeur die niet meegaat.\n\nScherpe vraag: “Hoe vaak melden we terug, per stuk, per dienst of per order, en wordt de afkeur ook teruggemeld?” Per stuk is meestal te veel voor het ERP, per week te weinig voor de planner."
          ],
          "why": [
            "Backflush ruilt nauwkeurigheid voor gemak: het boekt materiaal af met een formule in plaats van met een telling. Het is dus zo goed als de formule en de hoeveelheid die erin gaat.",
            "Voorraadfouten worden in het ERP zichtbaar, maar ontstaan bij het terugmelden. De bruikbare vragen gaan dus over timing, eenheid en afkeur op dat moment, niet over het opnieuw tellen van het magazijn."
          ],
          "simpler": [
            "Een café schrijft het verbruik van melk op aan de hand van het aantal verkochte koffies. Gemorste koffies worden nooit afgerekend, dus het schriftje zegt dat er meer melk is dan er echt in de kan zit.",
            "De kaslijst van een vereniging klopt nooit met het geld in het blikje. De oorzaak zit meestal in hoe betalingen worden opgeschreven: te laat, in de verkeerde valuta, of helemaal niet. Het blikje nog eens tellen lost dat niet op."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "case",
          "title": "Afkeur die niet is teruggemeld",
          "example": {
            "kind": "worked",
            "text": "Order: 1.000 doppen, stuklijst 25 gram granulaat per dop. Gemaakt: 960 goed, 40 afkeur.\n\nStap 1: het MES meldt 960 goed terug, maar de 40 afkeur gaat niet mee. Stap 2: het ERP boekt een goederenontvangst van 960 doppen. Stap 3: backflush op de teruggemelde hoeveelheid boekt 960 × 25 g = 24 kg granulaat af. Stap 4: echt verbruikt is 1.000 × 25 g = 25 kg, want ook de afkeur kostte materiaal. Stap 5: na deze order staat er 1 kg te veel granulaat in het ERP. Oplossing: meld de afkeur ook terug, zodat backflush op de totale hoeveelheid rekent, of boek de afkeur apart als verbruik."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat de logistiek manager zegt: “Volgens SAP hebben we nog drie zakken. In het magazijn ligt er niets meer.”",
      "recall": [
        {
          "q": "Het bedrijfssysteem (ERP) stuurt een productieorder naar het productiesysteem (MES). Wat maakt het MES daarvan?",
          "options": [
            "Een goederenontvangst die de stuks op voorraad zet",
            "Een recept met de temperaturen en snelheden",
            "Een terugmelding die de planner vertelt wat klaar is",
            "Een werkorder voor één lijn of machine in één dienst"
          ],
          "answer": "Een werkorder voor één lijn of machine in één dienst",
          "why": "De productieorder is het totaal van het ERP. Het MES knipt die in werkorders die passen bij lijnen, machines en diensten."
        },
        {
          hint: 'Het ERP vroeg om iets te maken. Wat wil het daarna terughoren om de administratie bij te werken?',
          "q": "De norm ISA-95 beschrijft wat het bedrijfssysteem (ERP) en het productiesysteem (MES) elkaar sturen. Wat gaat er omhoog, van MES naar ERP?",
          "options": [
            "De productieplanning met de orders voor deze week",
            "De recepten met de instellingen van de machines",
            "De prestaties: wat er gemaakt en verbruikt is",
            "De stuklijsten en routings van nieuwe producten"
          ],
          "answer": "De prestaties: wat er gemaakt en verbruikt is",
          "why": "Het ERP zit op kantoor en kan niet zien wat er op de lijn gebeurt. Het geeft de plannen en de stuklijsten naar beneden en wacht op antwoord: hoeveel is er gemaakt, afgekeurd en verbruikt? Met dat antwoord werkt het de voorraad bij."
        },
        {
          "q": "Een order gaat van het kantoorsysteem via het productiesysteem naar de besturing van de machine. Wat is daarbij een recept?",
          "options": [
            "De set machine-instellingen voor één product",
            "De lijst met materialen die in het product gaan",
            "De volgorde waarin orders over de lijn gaan",
            "Het bewijs dat een order goed is afgerond"
          ],
          "answer": "De set machine-instellingen voor één product",
          "why": "Het recept gaat naar de PLC: temperaturen, snelheden en tijden. De materialen staan in de stuklijst."
        },
        {
          hint: 'Niemand telt aan de lijn hoeveel granulaat er per dop verbruikt is. Toch moet de voorraad kloppen. Hoe zou het systeem dat oplossen?',
          "q": "Niemand aan de lijn telt hoeveel materiaal er in elk product gaat. Toch haalt het bedrijfssysteem (ERP) het verbruik van de voorraad af. Dat heet backflush. Hoe komt het aan dat verbruik?",
          "options": [
            "Het vraagt de leverancier hoeveel er die week geleverd is",
            "Het telt wat er na een productwissel uit de machine komt",
            "Het weegt dagelijks wat er nog in het magazijn ligt",
            "Het rekent met de stuklijst en het aantal gemelde stuks"
          ],
          "answer": "Het rekent met de stuklijst en het aantal gemelde stuks",
          "why": "Meldt de lijn 1.000 doppen en staat er 2 gram per dop in de stuklijst, dan gaat er 2 kilo af. Dat scheelt veel scannen. Maar klopt de stuklijst niet, of tellen afgekeurde stuks niet mee, dan ligt er in het echt minder dan het systeem denkt."
        },
        {
          "q": "Het productiesysteem (MES) meldt aan het bedrijfssysteem (ERP) hoeveel er gemaakt is. Wat doet het ERP met de goede stuks?",
          "options": [
            "Een goederenontvangst boeken die ze op voorraad zet",
            "Een nieuw recept naar de PLC sturen",
            "Een werkorder aanmaken voor de volgende dienst op de lijn",
            "De stuklijst van het product wijzigen"
          ],
          "answer": "Een goederenontvangst boeken die ze op voorraad zet",
          "why": "Deze melding, de terugmelding, geeft het ERP de getallen om te boeken. Goede stuks gaan als goederenontvangst op voorraad, en het verbruikte materiaal wordt afgeboekt."
        }
      ],
      "practice": [
        {
          "q": "Een lijn maakt een order van 5.000 stuks. Hoe komen die stuks in de voorraad van het bedrijfssysteem (ERP)? Zet de stappen op volgorde.",
          "kind": "order",
          "items": [
            "De besturing van de machine (PLC) telt de stuks",
            "Het productiesysteem (MES) verzamelt tellingen, afkeur en stilstand",
            "Het MES stuurt een terugmelding naar het ERP",
            "Het ERP boekt de goederenontvangst"
          ],
          "why": "Elke stap heeft de vorige nodig. Zonder telling heeft het MES niets te verzamelen, en zonder die verzamelde cijfers valt er niets terug te melden. Pas na die melding weet het ERP hoeveel er bij de voorraad komt. Een telfout onderaan komt dus vanzelf in de voorraad terecht."
        },
        {
          "q": "Volgens het bedrijfssysteem (ERP) ligt er nog 400 kilo granulaat. In het schap ligt bijna niets. Jij zoekt uit hoe dat kan. Welke oorzaken zijn mogelijk? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het systeem boekt materiaal automatisch af met een oude stuklijst",
            "Het recept ging bij de start naar de machinebesturing (PLC)",
            "Iemand meldde de productie in de verkeerde eenheid",
            "De machinebesturing (PLC) telt het aantal cycli",
            "De orders zijn in een slimme volgorde gepland"
          ],
          "answers": [
            "Het systeem boekt materiaal automatisch af met een oude stuklijst",
            "Iemand meldde de productie in de verkeerde eenheid"
          ],
          "why": "Automatisch afboeken (backflush) telt niet wat er echt verbruikt is, maar rekent: gemelde stuks maal de hoeveelheid uit de stuklijst. Is die lijst oud, dan gaat er te veel of te weinig af. Meld je dozen waar het ERP stuks verwacht, dan klopt de voorraad ook niet. Een recept of de volgorde van orders komt niet in die som voor."
        }
      ],
      "situation": {
        "scene": "Bij een drukkerij wijkt de papiervoorraad in het ERP elke maand 3 tot 5% af van de telling. De controller wil een extra telling per week. De productieleider zegt dat de machines “gewoon veel inschiet hebben”: vellen die bij het opstarten weggaan.",
        "ask": "Welke vragen stel je om de oorzaak te vinden?",
        "model": "Ik wil weten hoe het papier wordt afgeboekt: met backflush op de stuklijst, en zo ja, op de goede of op de totale hoeveelheid? Telt de inschiet bij het opstarten mee in de stuklijst of in de terugmelding? En hoe vaak meldt het MES terug? Ik leg de terugmeldingen van een week naast de werkelijke verbruiken; als de inschiet niet wordt meegeboekt, lossen we het daar op, niet met extra tellingen.",
        "rubric": [
          "Vraagt hoe en op welke hoeveelheid backflush werkt",
          "Vraagt of inschiet en afkeur worden teruggemeld",
          "Zoekt de oorzaak in de terugmelding in plaats van extra tellen"
        ]
      },
      "sayIt": "Leg een controller in 60 seconden uit hoe een terugmelding uit het MES de voorraad in het ERP verandert, en waar dat misgaat.",
      "terms": [
        {
          "term": "Werkorder",
          "def": "De opdracht van het MES voor één lijn of machine in één dienst, afgeleid van de productieorder."
        },
        {
          "term": "Recept",
          "def": "De set machine-instellingen voor één product, zoals temperaturen, snelheden en tijden."
        },
        {
          "term": "Terugmelding",
          "def": "Bericht van MES naar ERP met hoeveel er goed en afgekeurd is gemaakt en hoeveel tijd het kostte."
        },
        {
          "term": "Goederenontvangst",
          "def": "Boeking in het ERP waarmee gemaakte stuks op voorraad komen."
        },
        {
          "term": "Backflush",
          "def": "Materiaal automatisch afboeken op basis van de stuklijst en de teruggemelde hoeveelheid."
        }
      ]
    },
    {
      "id": "eng.ot.handshake",
      "gist": "Een cumulatieve teller overleeft een gemiste uitlezing; de koppeling moet overloop en reset herkennen, en een handshake voorkomt verloren stukken.",
      "title": "De koppeling tussen machine en MES",
      "pre": [
        {
          "q": "De teller in een machinebesturing (PLC) telt tot 65.535 en springt dan naar 0. Om 10:00 staat hij op 65.000, om 11:00 op 300. Een koppeling trekt de eerste stand van de tweede af en weet niets van dat terugspringen. Wat komt eruit?",
          "options": [
            "Een productie van 835 stuks in dat uur",
            "Een negatieve productie, of een storing",
            "300 stuks, want de teller begint opnieuw",
            "Niets, de PLC meldt de overloop zelf aan het MES"
          ],
          "answer": "Een negatieve productie, of een storing",
          "why": "300 − 65.000 is negatief. Een koppeling die de overloop niet kent, meldt onzin of slaat het uur over."
        }
      ],
      "parts": [
        {
          "id": "counter",
          "title": "Tellers, overloop en reset",
          "teach": [
            "Tussen PLC en MES gaat veel mis in kleine dingen. Neem de teller. Een cumulatieve teller (cumulative counter) loopt steeds verder op: 10.000, 10.001, 10.002. Het MES rekent de productie uit als verschil tussen twee standen.\n\nDat is robuust: mist het MES een uitlezing, dan klopt het verschil bij de volgende alsnog. Een teller die na elke uitlezing op nul gaat, verliest bij een gemiste uitlezing stuks.",
            "Een teller heeft een maximum. Een 16-bitsteller (16 bits, 2¹⁶ = 65.536 waarden) telt van 0 tot 65.535 en springt dan naar 0: de overloop (rollover). Een teller met plus- en minwaarden (signed) springt van 32.767 naar −32.768; het idee is hetzelfde. Een PLC-herstart kan de teller ook op 0 zetten.\n\nDe koppeling moet beide herkennen: als de nieuwe stand lager is dan de vorige, is het een overloop of een reset, geen negatieve productie."
          ],
          "why": [
            "Een verschil tussen twee standen hangt niet af van hoe vaak je uitleest. Een gemiste uitlezing vertraagt dus alleen het antwoord, er gaan geen stuks mee verloren.",
            "Een teller heeft een vast aantal bits, dus een hoogste waarde waarna de teller omslaat. Ook een herstart of reset zet de teller terug, dus een lagere stand kan meer dan één oorzaak hebben."
          ],
          "simpler": [
            "Een stappenteller telt de hele dag door. Schrijf het getal op in de ochtend en in de avond, en het verschil is de wandeling van die dag. Sla je de notitie van de lunch over, dan geeft avond min ochtend nog steeds het goede totaal.",
            "Een gasmeter heeft wieltjes die tot het hoogste cijfer draaien en dan terugspringen naar het begin. Een rekening die de nieuwe stand domweg van de oude aftrekt, zou op dat moment negatief verbruik laten zien, en dat is onzin."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "handshake",
          "title": "De handshake",
          "teach": [
            "Voor belangrijke gebeurtenissen gebruikt men een handshake: een afgesproken vraag-en-antwoord. De PLC zet een bit “nieuw stuk klaar” en de gegevens erbij; het MES leest ze en zet een bit “ontvangen”; pas dan maakt de PLC zich klaar voor het volgende stuk.\n\nZo gaat er geen stuk verloren als het MES even traag is. Zonder handshake overschrijft het volgende stuk het vorige."
          ],
          "why": [
            "De PLC draait in een eigen ritme en het MES in een ander. Een bevestiging in beide richtingen laat de afzender wachten tot de ontvanger de gegevens echt heeft voordat het verdergaat."
          ],
          "simpler": [
            "Bij een estafette houdt de loper het stokje vast tot de volgende loper het duidelijk heeft gepakt. Pas dan laat de loper los, zodat het stokje nooit valt tussen de handen."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "time",
          "title": "Brontijd en kwaliteit",
          "teach": [
            "Elke waarde hoort een tijd te hebben. Een brontijdstempel (source timestamp) is het moment waarop de PLC of sensor de waarde vastlegde, niet het moment waarop de waarde binnenkwam. Bij vertraging of buffering (store-and-forward, data bewaren en later doorsturen) scheelt dat minuten.\n\nDaarnaast hoort er een kwaliteitsvlag (quality flag) bij: een kenmerk dat zegt of de waarde goed, onzeker of slecht is, bijvoorbeeld omdat de sensor kapot is.",
            "Wat je op de vloer hoort: “het MES telt minder dan de machine”. Vaak een gemiste uitlezing met een nulzettende teller, een overloop, of testcycli die de PLC wel telt.\n\nScherpe vraag aan de integrator: “Wat doet de koppeling bij een PLC-herstart, een overloop en een netwerkonderbreking van tien minuten?” Een goed antwoord noemt voor elk geval de regel."
          ],
          "why": [
            "Een waarde is pas bruikbaar als je weet wanneer ze waar was. Het moment van vastleggen blijft kloppen hoe lang de data onderweg wacht, terwijl de aankomsttijd van het netwerk afhangt.",
            "De meeste gaten tussen machine en MES komen uit kleine dingen in de koppeling, niet uit grote storingen. De scherpe vraag vraagt daarom wat de koppeling doet in elk lastig geval, en niet of ze werkt op een goede dag."
          ],
          "simpler": [
            "Een vakantiefoto toont het moment waarop de foto is genomen, niet het moment waarop je de foto dagen later vanuit een café hebt geüpload. Een label als “wazig” vertelt hoe ver je de foto kunt vertrouwen.",
            "Een draaihek bij een festival telt minder bezoekers dan er kaartjes zijn verkocht. De oorzaak is vaak een poort die opnieuw is ingesteld, of een bezoeker die tijdens de herstart naar binnen glipte, niet een traag draaihek."
          ],
          "ask": [
            "r2",
            "r4",
            "c1"
          ]
        },
        {
          "id": "case",
          "title": "Een sprong in de stand",
          "example": {
            "kind": "faded",
            "text": "Een 16-bitsteller (0 tot 65.535) op een pers. Uitlezing om 08:00: 65.200. Om 09:00: 450. Om 10:00: 1.650.\n\nVan 09:00 naar 10:00 is eenvoudig: 1.650 − 450 = 1.200 slagen. Van 08:00 naar 09:00 is de nieuwe stand lager dan de oude: overloop of reset.",
            "ask": "Hoeveel slagen maakte de pers tussen 08:00 en 09:00 als het een overloop was, en hoe check je of het niet toch een herstart was?",
            "reveal": "Bij een overloop: van 65.200 tot 65.535 en dan naar 0 zijn 65.536 − 65.200 = 336 stappen, plus 450 daarna: 786 slagen. Dat kan, maar het is minder dan de 1.200 van het uur erna, dus zoek ook naar een stilstand in dat uur.\n\nCheck: kijk in het alarmlog of de historian of de PLC rond die tijd herstart is. Bij een herstart zou de teller vanaf 0 tellen en zijn de slagen vóór de herstart onbekend. Een goede koppeling legt beide gevallen vast in plaats van te gokken."
          },
          "ask": [
            "r0"
          ]
        }
      ],
      "said": "Wat de integrator zegt: “We lezen de cumulatieve teller met brontijdstempel. Bij een sprong omlaag melden we overloop of reset, we rekenen nooit negatief.”",
      "recall": [
        {
          "q": "Een teller op een machine loopt steeds op en begint pas na 65.535 weer bij nul. Een uur geleden stond hij op 9.000, nu op 12. Wat is de waarschijnlijkste oorzaak?",
          "options": [
            "De teller zat vol en is opnieuw begonnen",
            "De machine heeft een tijdje achteruit gedraaid",
            "De besturing is herstart of de teller is teruggezet",
            "De machine kreeg producten terug van de klant"
          ],
          "answer": "De besturing is herstart of de teller is teruggezet",
          "why": "Bij 9.000 was de teller nog lang niet vol, dus hij is niet vanzelf rondgegaan. Iemand of iets heeft hem teruggezet, bijvoorbeeld een herstart van de besturing. De 12 stuks daarna kloppen. Hoeveel er vlak voor de herstart nog gemaakt is, weet je niet zeker."
        },
        {
          "q": "Een koppeling leest elke minuut hoeveel stuks een machine maakte. Teller 1 loopt gewoon door, zoals een kilometerteller. Teller 2 springt na elke minuut terug naar nul. De verbinding hapert één keer. Waarom is teller 1 dan beter?",
          "options": [
            "De gemiste stuks zitten nog in de volgende stand",
            "Teller 1 telt sneller, want hij hoeft niet te wachten",
            "Teller 1 loopt niet vol, hoe lang de machine ook draait",
            "Teller 1 vraagt minder verkeer tussen machine en systeem"
          ],
          "answer": "De gemiste stuks zitten nog in de volgende stand",
          "why": "Stond teller 1 op 500 en twee minuten later op 540, dan zijn het 40 stuks, ook als je de stand ertussen mist. Teller 2 is dan al teruggezet, dus de stuks van de gemiste minuut zijn weg. Een doorlopende teller heet cumulatief; ook die begint ooit weer bij nul."
        },
        {
          "q": "Het netwerk valt tien minuten uit. Daarna krijgt het productiesysteem (MES) alsnog de meting van 10.00 uur. Bij welke tijd hoort die in de grafiek?",
          "options": [
            "De tijd waarop het MES hem opsloeg",
            "De tijd waarop een operator hem bevestigde",
            "De tijd waarop de sensor hem vastlegde",
            "De tijd waarop het netwerk weer werkte"
          ],
          "answer": "De tijd waarop de sensor hem vastlegde",
          "why": "Die tijd heet de brontijdstempel. Neem je de aankomsttijd, dan lijkt de machine tien minuten later te hebben stilgestaan dan in het echt. De klokken van de besturing (PLC) en het MES moeten dan wel gelijk lopen."
        },
        {
          "q": "Een machinebesturing (PLC) stuurt de gegevens van elk gemaakt stuk naar het productiesysteem (MES). Pas na een ontvangstbevestiging stuurt ze de volgende. Wat voorkomt zo’n handshake?",
          "options": [
            "Dat iemand zonder wachtwoord bij de besturing kan",
            "Dat het MES en de besturing tegelijk een teller bijwerken",
            "Dat de machine sneller draait dan het recept toestaat",
            "Dat er iets kwijtraakt als het MES even traag is"
          ],
          "answer": "Dat er iets kwijtraakt als het MES even traag is",
          "why": "Een handshake werkt als een ontvangstbewijs. De besturing laat de gegevens staan tot het MES zegt: ik heb ze. Pas dan komen de volgende. Zonder dat antwoord overschrijft ze de gegevens terwijl het MES nog bezig is, en mis je een stuk in je cijfers."
        },
        {
          "q": "Een sensor stuurt een waarde naar het productiesysteem (MES). Er zit een merkje bij: “slecht”, dus de waarde is niet te vertrouwen. Wat moet het systeem ermee doen?",
          "options": [
            "Hem bewaren, maar niet meenemen in de berekeningen",
            "Hem weggooien, zodat hij de cijfers niet vervuilt",
            "Hem vervangen door het gemiddelde van de vorige waarden",
            "Hem mee laten tellen, en het merkje in het rapport zetten"
          ],
          "answer": "Hem bewaren, maar niet meenemen in de berekeningen",
          "why": "Zo’n merkje heet een kwaliteitsvlag: het zegt of je een waarde kunt vertrouwen. Een slechte waarde mag niet meetellen, ook niet met een merkje in het rapport, want dan klopt het totaal niet. Gooi je hem weg, dan zie je later niet meer dat er iets met de sensor was."
        }
      ],
      "practice": [
        {
          "q": "Een machinebesturing (PLC) geeft elk gemaakt stuk door aan het productiesysteem (MES). Ze spreken af dat er geen stuk verloren mag gaan. Zet de stappen in volgorde.",
          "kind": "order",
          "items": [
            "De PLC zet de gegevens van het stuk klaar en meldt dat",
            "Het MES ziet die melding en leest de gegevens",
            "Het MES bevestigt dat het de gegevens gelezen heeft",
            "De PLC ziet de bevestiging en zet het volgende stuk klaar"
          ],
          "why": "De PLC mag de gegevens pas overschrijven als zeker is dat het MES ze heeft. Zou hij niet op de bevestiging wachten, dan raakt een stuk kwijt zodra het MES even traag is. Dit heen-en-weer heet een handshake."
        },
        {
          "q": "Een koppeling haalt tellingen en meetwaarden uit de besturing van een machine. Wat doet een goede koppeling in elke situatie?",
          "kind": "match",
          "pairs": [
            [
              "Een tellerstand die lager is dan de vorige",
              "Behandelen als overloop of reset"
            ],
            [
              "Een waarde van een kapotte sensor",
              "Een kwaliteitsvlag “slecht” geven"
            ],
            [
              "Een netwerkonderbreking van tien minuten",
              "De data bufferen en later doorsturen met de brontijd"
            ]
          ],
          "why": "Een teller kan niet echt teruglopen, dus een lagere stand betekent dat hij opnieuw begon. Een kapotte sensor geeft wel een getal, maar dat mag niet meetellen: vandaar de vlag. En wat tijdens een storing gemeten is, wil je later zien op het moment dat het gebeurde, niet toen het aankwam."
        }
      ],
      "situation": {
        "scene": "Bij een fabrikant van autodelen telt het MES op lijn 5 elke week 1 tot 2% minder stuks dan de PLC. De integrator zegt dat het “binnen de marge” is. De kwaliteitsmanager is ongerust: bij een terugroepactie moet elk stuk traceerbaar zijn.",
        "ask": "Wat vraag je de integrator, en wat stel je voor?",
        "model": "Ik vraag hoe de koppeling telt: een cumulatieve teller of een die na elke uitlezing op nul gaat? Wat gebeurt er bij een overloop, een PLC-herstart en een netwerkonderbreking? En is er voor elk stuk een handshake, zodat het MES elk stuk bevestigt? Voor traceerbaarheid is 1 tot 2% verlies niet acceptabel. Ik stel voor een week lang elke afwijking te loggen met tijdstip en die naast het alarmlog te leggen.",
        "rubric": [
          "Vraagt naar het type teller en het gedrag bij overloop, herstart en onderbreking",
          "Vraagt naar een handshake per stuk voor traceerbaarheid",
          "Stelt voor afwijkingen met tijdstip te loggen en te verklaren"
        ]
      },
      "sayIt": "Leg een productieleider in 60 seconden uit waarom het MES soms minder telt dan de machine, en wat een goede koppeling daaraan doet.",
      "terms": [
        {
          "term": "Cumulatieve teller",
          "def": "Teller die steeds verder oploopt; de productie is het verschil tussen twee standen."
        },
        {
          "term": "Overloop",
          "def": "Rollover: een teller die zijn maximum bereikt en terugspringt naar 0, zoals een 16-bitsteller na 65.535."
        },
        {
          "term": "Handshake",
          "def": "Afgesproken vraag-en-antwoord tussen PLC en MES, zodat geen gegevens verloren gaan."
        },
        {
          "term": "Brontijdstempel",
          "def": "Het moment waarop de PLC of sensor een waarde vastlegde, niet het moment van aankomst."
        },
        {
          "term": "Kwaliteitsvlag",
          "def": "Kenmerk bij een waarde dat zegt of de waarde goed, onzeker of slecht is."
        }
      ]
    },
    {
      "id": "eng.ot.integration",
      "gist": "Bij een MES-ERP-koppeling hoort een leidend systeem, een detailniveau, een plan voor uitval en een eigenaar; afstemming laat zien of de koppeling stil faalt.",
      "title": "Een MES-ERP-koppeling beoordelen",
      "pre": [
        {
          "lintOk": "Het systeem het dichtst bij de machine vertrouwen is de gewone reflex; de les laat zien dat elk systeem iets anders telt.",
          "q": "Voor dezelfde order telt de besturing van de machine (PLC) 10.240 stuks, het productiesysteem (MES) 10.160 en het bedrijfssysteem (ERP) 9.700. Welk systeem heeft gelijk?",
          "options": [
            "De PLC, want die zit het dichtst bij de machine",
            "Het ERP, want dat is de officiële administratie",
            "Het MES, want dat zit in het midden",
            "Ze kunnen alle drie kloppen voor hun eigen doel"
          ],
          "answer": "Ze kunnen alle drie kloppen voor hun eigen doel",
          "why": "De PLC telt cycli, het MES goede en foute stuks, het ERP wat er al geboekt is. De verschillen moet je verklaren, niet wegpoetsen."
        }
      ],
      "parts": [
        {
          "id": "record",
          "title": "Wie leidt, hoeveel detail",
          "teach": [
            "Bij elke koppeling hoort de vraag: welk systeem is leidend? Het leidend systeem (system of record) voor een gegeven is het systeem waar dat gegeven officieel ontstaat en gewijzigd wordt. De rest leest een kopie.\n\nGangbaar: het ERP is leidend voor artikelen, stuklijsten, routings en orders. Het MES voor werkelijke tijden, afkeur en welke batch in welk product ging. De PLC voor de instellingen en tellers van dit moment.",
            "Granulariteit is het detailniveau waarop je gegevens uitwisselt: per stuk, per dienst of per order. Het ERP wil meestal per order of per dienst horen wat er gemaakt is; elk stuk apart maakt het traag en onoverzichtelijk. Het MES wil van de PLC juist wel per stuk of per minuut weten wat er gebeurt.\n\nKies per stroom bewust, en schrijf op waarom."
          ],
          "why": [
            "Als twee systemen hetzelfde gegeven hebben, moet er één mogen wijzigen. Het systeem waar een gegeven ontstaat is de natuurlijke eigenaar, dus kopieën elders zijn alleen-lezen.",
            "Detail kost capaciteit: elk extra bericht moet worden verstuurd, bewaard en gecontroleerd. Het goede niveau is het fijnste dat de ontvanger echt kan gebruiken, dus wat elke kant nodig heeft bepaalt het."
          ],
          "simpler": [
            "Een bevolkingsregister heeft het officiële adres van elke inwoner. De bank, de tandarts en de belastingdienst hebben een kopie. Klopt een kopie niet, dan pas je het register aan en niet de kopie.",
            "Een marathon geeft de krant een eindtijd en verder niets. Het horloge van de loper legt elke stap vast. De krant zou verdrinken in stappen, en de loper leert niets van alleen een eindtijd."
          ],
          "ask": [
            "r1",
            "r2"
          ]
        },
        {
          "id": "failure",
          "title": "Uitval, wachtrij en afstemming",
          "teach": [
            "Vraag ook wat er gebeurt bij uitval. Ligt het ERP plat, dan moet het MES terugmeldingen bewaren en later versturen, zonder ze dubbel te sturen. Ligt het MES plat, dan heeft de vloer een papieren of lokale terugval nodig, en iemand die het daarna invoert.\n\nBerichten die vastlopen, horen in een foutwachtrij (error queue): een lijst waarin elk mislukt bericht wacht tot iemand het opnieuw verstuurt of herstelt. Iemand moet die lijst elke dag bekijken.",
            "Afstemming (reconciliation) is het regelmatig vergelijken van dezelfde getallen in twee systemen en het verklaren van de verschillen. Bijvoorbeeld elke ochtend: goede stuks per order in MES tegen het ERP.\n\nEen klein, verklaard verschil is normaal, zoals de laatste dienst die nog niet is teruggemeld. Een groeiend, onverklaard verschil is een koppeling die stil faalt."
          ],
          "why": [
            "Systemen vallen soms uit, en een bericht dat tijdens uitval wordt verstuurd mag niet verloren gaan en niet dubbel aankomen. Er is dus een plan nodig voor wat bewaard wordt, waar het wacht en wie ernaar kijkt.",
            "Twee systemen die moeten kloppen, kunnen uit elkaar lopen zonder dat er een alarm komt. Dezelfde getallen volgens een vast schema vergelijken is de enige manier om de afwijking te zien zolang ze klein is."
          ],
          "simpler": [
            "Op een station gaan achtergelaten spullen in een doos met gevonden voorwerpen. Leegt niemand de doos en kijkt niemand wat erin zit, dan krijgen de eigenaars hun spullen nooit terug en groeit de stapel.",
            "Aan het eind van de avond vergelijkt een bioscoop de verkochte kaartjes met de mensen in de stoelen. Een klein verschil door een laatkomer is prima. Een verschil dat week na week groeit, wijst op iets mis bij de ingang."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "owner",
          "title": "De interface-eigenaar",
          "teach": [
            "Elke koppeling heeft een interface-eigenaar (interface owner) nodig: één persoon of team die verantwoordelijk is dat de koppeling werkt, foutmeldingen oppakt en wijzigingen afstemt. Zonder eigenaar wijst IT naar de MES-leverancier en die naar de SAP-partner.\n\nScherpe vraag in elk project: “Wie belt de operator om drie uur ’s nachts als de terugmelding vastloopt, en wie belt die persoon dan?”"
          ],
          "why": [
            "Als er iets stopt op de grens tussen twee systemen, kan elke kant zeggen dat de fout aan de andere kant zit. Een benoemde eigenaar haalt die discussie weg, want iemand is aanspreekbaar voor het hele pad."
          ],
          "simpler": [
            "Een lift heeft een alarmknop die in een meldkamer overgaat. Is niemand aangewezen om op te nemen, dan wachten de mensen in de lift en wijst elk bedrijf naar een ander. Een benoemde dienstdoende persoon maakt daar een eind aan."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "case",
          "title": "Een week op lijn 2",
          "example": {
            "kind": "faded",
            "text": "Afstemming over één week op lijn 2. De PLC telde 10.240 cycli. Het MES registreerde 9.980 goed en 180 afkeur: samen 10.160. Het ERP heeft 9.700 goede stuks geboekt.\n\nDe operators draaien bij elke ploegwissel een paar testcycli. De nachtdienst van zondag wordt pas maandagochtend teruggemeld. In de foutwachtrij staan twee berichten met samen 0 stuks.",
            "ask": "Verklaar beide verschillen: PLC tegenover MES, en MES tegenover ERP. Welk verschil vraagt actie?",
            "reveal": "PLC tegenover MES: 10.240 − 10.160 = 80 cycli. Dat past bij testcycli bij de ploegwissels, die de PLC telt en het MES niet als product ziet. Check het aantal wissels keer de testcycli per wissel.\n\nMES tegenover ERP: 9.980 − 9.700 = 280 goede stuks. Dat past bij de nachtdienst van zondag die nog niet is teruggemeld. Staat die maandagmiddag wel in het ERP, dan is alles verklaard. Is het verschil er dan nog, dan faalt de koppeling stil en moet de interface-eigenaar het uitzoeken."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat de SAP-consultant zegt: “Het ERP rekent met wat teruggemeld is. Als het MES niets stuurt, kan ik niets boeken.”",
      "recall": [
        {
          "q": "In een fabriek meldt het productiesysteem (MES) aan het bedrijfssysteem (ERP) wat er gemaakt is. Elk systeem kan uitvallen, en berichten kunnen blijven hangen. Wat hoort in een plan daarvoor? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het MES stuurt elk gemaakt stuk apart naar het ERP",
            "Ligt het ERP plat, dan bewaart het MES de berichten voor later",
            "Wijken artikelen in het ERP af, dan past het MES ze daar aan",
            "Ligt het MES plat, dan schrijft de vloer op papier verder",
            "Iemand kijkt elke dag welke berichten zijn blijven hangen"
          ],
          "answers": [
            "Ligt het ERP plat, dan bewaart het MES de berichten voor later",
            "Ligt het MES plat, dan schrijft de vloer op papier verder",
            "Iemand kijkt elke dag welke berichten zijn blijven hangen"
          ],
          "why": "Zo raakt er niets kwijt en kan de vloer doorwerken. De lijst met vastgelopen berichten heet een foutwachtrij: kijkt niemand erin, dan lopen de systemen ongemerkt uiteen. Elk stuk apart melden geeft veel meer berichten die kunnen vastlopen. Artikelgegevens wijzig je in één systeem, meestal het ERP. Anders weet niemand welke kloppen."
        },
        {
          "q": "De stuklijst (welke materialen) en de routing (welke bewerkingen) van een product staan in meer dan één systeem. In welk systeem hoor je een wijziging meestal te doen, zodat de rest volgt?",
          "options": [
            "In het ERP, het bedrijfssysteem",
            "In het MES, het productiesysteem",
            "In de PLC, die de orders uitvoert",
            "In de historian, met de waarden van de order"
          ],
          "answer": "In het ERP, het bedrijfssysteem",
          "why": "Inkoop, kostprijs en planning rekenen met deze gegevens, en die zitten in het ERP. Het MES krijgt een kopie bij de order. Wijzig je alleen die kopie, dan koopt inkoop nog in op de oude stuklijst en weet niemand meer welke klopt."
        },
        {
          hint: 'Vraag je af waar het ERP mee plant en boekt. Heeft het daarvoor elke dop apart nodig?',
          "lintOk": "Een boekhouder denkt aan de kwartaalafsluiting; voor voorraad en planning is dat te laat.",
          "q": "Het productiesysteem (MES) meldt aan het bedrijfssysteem (ERP) wat er gemaakt is. Wanneer wil het ERP dat meestal horen?",
          "options": [
            "Per stuk, direct na de cyclus",
            "Per order of per dienst van de lijn",
            "Per uur, voor het productieoverleg",
            "Per kwartaal, bij de kwartaalafsluiting"
          ],
          "answer": "Per order of per dienst van de lijn",
          "why": "Het ERP werkt met voorraad, planning en geld. Daarvoor moet het weten wat er per order of dienst gemaakt is, niet elke seconde wat er van de band komt. Per stuk melden geeft duizenden boekingen waar niemand iets mee doet. Wacht je een kwartaal, dan plant het bedrijf met een voorraad die niet klopt."
        },
        {
          "lintOk": "Eigenaar klinkt als degene die wensen verzamelt; dat is de producteigenaar, niet de bewaker van de koppeling.",
          "q": "Het productiesysteem (MES) en het bestelsysteem (ERP) wisselen berichten uit via een koppeling. Die koppeling heeft een eigenaar. Wat is zijn belangrijkste taak?",
          "options": [
            "De software van de koppeling zelf schrijven en testen",
            "De wensen van gebruikers voor het productiesysteem verzamelen",
            "Bewaken dat de koppeling werkt en fouten oppakken",
            "Kiezen welk systeem gelijk heeft als de aantallen verschillen"
          ],
          "answer": "Bewaken dat de koppeling werkt en fouten oppakken",
          "why": "Een koppeling kan stil stoppen: beide systemen werken nog, maar de berichten komen niet aan. Zonder eigenaar merkt niemand dat, of wijzen IT en de twee leveranciers naar elkaar. De eigenaar regelt dat iemand een fout oplost. Verschillen de aantallen, dan laat hij uitzoeken waarom, in plaats van er één te kiezen."
        },
        {
          "q": "Elke ochtend vergelijk je de aantallen in het productiesysteem met die in de bedrijfsadministratie. Vandaag wijken vier lijnen af. Welk verschil zoek je als eerste uit?",
          "options": [
            "60 stuks, omdat de nachtdienst nog niet is teruggemeld",
            "40 stuks, omdat lijn 3 de late dienst pas om tien uur meldt",
            "25 stuks, evenveel als er bij de ploegwissel zijn getest",
            "12 stuks; eergisteren 4 en gisteren 8, en niemand weet waarom"
          ],
          "answer": "12 stuks; eergisteren 4 en gisteren 8, en niemand weet waarom",
          "why": "Voor de drie grotere verschillen is er een verklaring: die lossen op of zijn bekend. Een klein verschil dat elke dag groeit en dat niemand kan verklaren, wijst op een koppeling die berichten kwijtraakt zonder foutmelding. Wacht je, dan kloppen je voorraad en je planning steeds minder."
        }
      ],
      "practice": [
        {
          "q": "Twee systemen, het productiesysteem en het bedrijfssysteem, sturen elkaar dag en nacht berichten. Daarbij kunnen drie dingen misgaan. Welke afspraak vangt welk probleem op?",
          "kind": "match",
          "pairs": [
            [
              "Berichten die vastlopen tussen de systemen",
              "Een foutwachtrij die elke dag wordt bekeken"
            ],
            [
              "Getallen die ongemerkt uit elkaar lopen",
              "Een afstemming met een grens voor actie"
            ],
            [
              "Niemand neemt op als de koppeling ’s nachts breekt",
              "Een benoemde interface-eigenaar"
            ]
          ],
          "why": "Een foutwachtrij helpt alleen als iemand hem bekijkt, anders stapelen de berichten zich op. Getallen kunnen ook zonder foutmelding uit elkaar lopen; dat zie je pas als je ze naast elkaar legt. En breekt er ’s nachts iets, dan moet vooraf vaststaan wie je belt."
        }
      ],
      "situation": {
        "scene": "Een MES-ERP-koppeling bij een cosmeticafabrikant gaat over drie weken live. In de stuurgroep vraag jij wie de koppeling na livegang beheert. De IT-manager zegt “de leverancier”, de leverancier zegt “wij leveren alleen de software”.",
        "ask": "Wat stel je voor zodat de koppeling na livegang niet stil faalt?",
        "model": "Ik stel voor dat we vóór livegang drie dingen vastleggen. Eén interface-eigenaar binnen het bedrijf, met de leverancier als tweede lijn. Een foutwachtrij die elke ochtend wordt bekeken. En een dagelijkse afstemming van goede stuks per order tussen MES en ERP, met een grens waarboven de eigenaar actie onderneemt. Dat zetten we in de go-livecriteria.",
        "rubric": [
          "Wijst één interface-eigenaar aan met de leverancier als tweede lijn",
          "Regelt een foutwachtrij die dagelijks wordt bekeken",
          "Zet een dagelijkse afstemming met een actiegrens in de go-livecriteria"
        ]
      },
      "sayIt": "Leg een stuurgroep in 60 seconden uit welke drie afspraken een MES-ERP-koppeling na livegang betrouwbaar houden.",
      "terms": [
        {
          "term": "Leidend systeem",
          "def": "System of record: het systeem waar een gegeven officieel ontstaat en gewijzigd wordt."
        },
        {
          "term": "Granulariteit",
          "def": "Het detailniveau van een uitwisseling: per stuk, per dienst of per order."
        },
        {
          "term": "Afstemming",
          "def": "Reconciliation: dezelfde getallen in twee systemen regelmatig vergelijken en de verschillen verklaren."
        },
        {
          "term": "Interface-eigenaar",
          "def": "Persoon of team die verantwoordelijk is dat een koppeling werkt en dat fouten worden opgepakt."
        }
      ]
    },
    {
      "id": "eng.ot.historian",
      "gist": "Een historian bewaart per tag waarde, tijdstip en kwaliteit; een deadband scheelt opslag, maar te ruim filteren kan een korte piek wegnemen.",
      "title": "Tags en de historian",
      "pre": [
        {
          "q": "Een fabriek bewaart meetwaarden in een speciale database, de historian. Eén temperatuur verandert de hele dienst nauwelijks, maar wordt elke seconde opgeslagen. Wat is het gevolg?",
          "options": [
            "De database bewaart duizenden bijna gelijke waarden",
            "De temperatuur wordt daardoor veel nauwkeuriger geregeld",
            "De historian moet vaker een back-up maken van de data",
            "De operator ziet de waarde later op het scherm"
          ],
          "answer": "De database bewaart duizenden bijna gelijke waarden",
          "why": "Eén waarde per seconde is 86.400 per dag, ook als er niets gebeurt. Dat kost ruimte en maakt zoeken trager, zonder dat je iets extra’s weet. Daarom stel je vaak een drempel in: pas als de waarde genoeg verandert, wordt hij bewaard."
        }
      ],
      "parts": [
        {
          "id": "tag",
          "title": "Tags en de historian",
          "teach": [
            "Een tag is één benoemde meetwaarde of status uit de besturing: de temperatuur van zone 3, de teller van pers 2, de status “draait”. Een middelgrote fabriek heeft er duizenden tot tienduizenden.\n\nElke opgeslagen waarde van een tag heeft drie delen: de waarde, het tijdstip en een kwaliteit (goed of niet). Zonder tijdstip en kwaliteit is een waarde in een analyse weinig waard.",
            "Een historian is een database die gebouwd is om tagwaarden met tijdstempel op te slaan, jarenlang, en snel terug te geven als trend. Bekende namen zijn AVEVA PI (vroeger OSIsoft PI), Ignition met een historiemodule en Canary; zulke namen zijn voorbeelden, geen advies.\n\nEen gewone database kan het ook, maar loopt bij miljoenen waarden per dag tegen grenzen aan."
          ],
          "why": [
            "Voor een analyse moet je weten wat er gemeten is, wanneer, en of je het kunt vertrouwen. Een tag benoemt de meting, en waarde, tijd en kwaliteit maken elk opgeslagen punt op zichzelf bruikbaar.",
            "Een historian is gebouwd voor een patroon: waarden met een tijd die voortdurend worden weggeschreven en als curve worden teruggelezen. Een gewone database is voor veel taken gebouwd en krijgt het moeilijk bij heel grote volumes."
          ],
          "simpler": [
            "In het notitieboekje van een vogelaar staat bij elke regel de naam van de vogel, het tijdstip van de waarneming en een opmerking of het zicht goed of twijfelachtig was. Een regel zonder tijd of opmerking is later weinig waard.",
            "Een seismograaf tekent een lijn op een papierrol die jarenlang doordraait. Je trekt er elke dag uit en ziet de vorm meteen. Een doos met losse briefjes bevat dezelfde feiten, maar is traag om te doorzoeken."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "interval",
          "title": "Interval en deadband",
          "teach": [
            "Het sample-interval is hoe vaak een waarde wordt uitgelezen: elke seconde, elke tien seconden, elke minuut. Vuistregel: kies het op de snelheid van het proces. Een ovenwand verandert in minuten, een drukpiek in milliseconden.\n\nHet loopt snel op: 400 tags die elke seconde worden uitgelezen geven ongeveer 35 miljoen waarden per dag.",
            "Daarom slaan historians niet alles op. Een deadband is een drempel: een nieuwe waarde wordt pas bewaard als die meer dan een ingestelde hoeveelheid afwijkt van de laatst bewaarde waarde, bijvoorbeeld 0,5 °C. Dat heet ook report by exception: alleen melden als er iets verandert.\n\nCompressie gaat verder: de historian bewaart alleen punten die nodig zijn om de lijn binnen een foutmarge na te tekenen. Het bekendste algoritme heet swinging door."
          ],
          "why": [
            "Te langzaam lezen mist wat snel gebeurt, en te snel lezen vult de opslag met niets nieuws. De snelheid van het proces is de eerlijke maat voor het interval.",
            "De meeste metingen herhalen de vorige. Een drempel laat de herhalingen vallen, en een curvebenadering houdt net genoeg punten over om de lijn na te tekenen, zodat de opslag krimpt zonder dat de vorm verloren gaat."
          ],
          "simpler": [
            "Een film van een kolibrie heeft elke seconde veel beelden nodig. Een film van een gletsjer heeft genoeg aan een beeld per dag. Je kiest naar hoe snel het onderwerp beweegt.",
            "Een wandel-app slaat je positie alleen op als je ver genoeg bent gelopen sinds het vorige opgeslagen punt. Stilstaan voegt niets toe; langs het pad lopen voegt punten toe waar het pad draait."
          ],
          "ask": [
            "r1",
            "r4"
          ]
        },
        {
          "id": "spike",
          "model": {
            "id": "eng.ot.historian.spike",
            "after": 0
          },
          "title": "Hoe streng comprimeren",
          "teach": [
            "Wat experts bespreken: hoe streng je comprimeert. Te ruim en je mist een korte piek bij een kwaliteitsprobleem; te krap en de opslag groeit hard.\n\nTypische fout: de standaardinstellingen van de leverancier nooit nagelopen, waardoor een belangrijke druk maar elke minuut wordt bewaard. Scherpe vraag: “Welke tags hebben we nodig voor kwaliteitsanalyse, en met welke deadband worden die bewaard?”"
          ],
          "why": [
            "Een korte piek is een zeldzame gebeurtenis met een groot effect. Bij een ruim filter verdwijnt de piek en blijft er geen spoor van het probleem; bij een krap filter groeit de opslag. Wat je wilt vinden, bepaalt de balans."
          ],
          "simpler": [
            "Een museumcamera die alleen grote bewegingen opneemt, bespaart veel ruimte. Staat de gevoeligheid zo hoog dat een snelle hand bij een vitrine wordt genegeerd, dan ontbreekt precies het moment dat je nodig had."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "case",
          "title": "Een brouwerij met 400 tags",
          "example": {
            "kind": "worked",
            "text": "Een brouwerij wil 400 tags van de brouwzaal in de historian, elke seconde uitgelezen.\n\nStap 1: waarden per dag zonder filter: ongeveer 35 miljoen. Stap 2: de meeste tags zijn temperaturen en niveaus die langzaam veranderen. Met een deadband blijft volgens de proef van de leverancier ongeveer 10% over: zo’n 3,5 miljoen per dag. Stap 3: de drie druktags van de filtratie krijgen geen deadband, want een korte piek daar is precies wat kwaliteit wil zien. Stap 4: leg per groep tags het interval en de deadband vast, met de reden erbij."
          },
          "ask": [
            "r0"
          ]
        }
      ],
      "said": "Wat de procesengineer zegt: “Die druk wil ik onbewerkt. Comprimeer de tanktemperaturen maar, daar gebeurt toch niets snel.”",
      "recall": [
        {
          "q": "Een database met machinewaarden loopt vol: een oventemperatuur die bijna niet verandert, wordt elke seconde bewaard. Hoe zorg je dat er minder waarden in komen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een waarde pas bewaren als hij meer dan 0,5 °C afwijkt",
            "De oven twee keer per seconde uitlezen",
            "Punten weglaten die op een rechte lijn liggen",
            "Bij de waarde opslaan of de sensor goed werkte",
            "De besturing laten melden als er iets verandert"
          ],
          "answers": [
            "Een waarde pas bewaren als hij meer dan 0,5 °C afwijkt",
            "Punten weglaten die op een rechte lijn liggen",
            "De besturing laten melden als er iets verandert"
          ],
          "why": "Drie van deze ideeën slaan over wat niets nieuws zegt. Ze heten deadband (een drempel), compressie en report by exception (alleen melden bij verandering). Vaker uitlezen geeft juist meer waarden. Opslaan of de sensor goed werkte is nuttig, maar scheelt geen enkele waarde. Elke seconde bewaren is ruim 31 miljoen keer per jaar “nog warm” noteren."
        },
        {
          hint: 'Een temperatuur die stil staat, trilt toch een beetje. Wat wil je met die kleine schommelingen niet hoeven doen?',
          "q": "De temperatuur van een oven schommelt steeds een klein beetje. Voor het opslaan is een drempel ingesteld, een “deadband” van 0,5 °C. Wat gebeurt er met een nieuwe meting van 0,1 °C hoger?",
          "options": [
            "Die geeft alarm, want de temperatuur mag niet afwijken",
            "Die wordt een halve seconde later nog eens gemeten",
            "Die laat de besturing de oven iets lager zetten",
            "Die wordt niet bewaard, want het verschil is te klein"
          ],
          "answer": "Die wordt niet bewaard, want het verschil is te klein",
          "why": "De laatst bewaarde waarde blijft gelden tot de temperatuur er meer dan 0,5 °C vanaf ligt. Dat scheelt veel opslag, want de meeste schommelingen zeggen niets. Nadeel: ook een kleine echte verandering zie je later niet terug. De oven zelf merkt er niets van."
        },
        {
          "lintOk": "Minimum, maximum en gemiddelde zie je in elke trend; ze worden berekend en horen niet bij één opgeslagen waarde.",
          "q": "Een database bewaart jarenlang meetwaarden, bijvoorbeeld de temperatuur van een oven. Je wilt later een grafiek maken en weten of je die kunt vertrouwen. Welke drie dingen moeten dan bij elke meting staan?",
          "options": [
            "De naam van de oven, de eenheid van de meting en de leverancier",
            "De laagste, de hoogste en de gemiddelde temperatuur",
            "De temperatuur, het tijdstip en of de sensor goed werkte",
            "De order, het product en de operator van dat moment"
          ],
          "answer": "De temperatuur, het tijdstip en of de sensor goed werkte",
          "why": "Zonder tijdstip kun je geen grafiek tekenen. En zonder kwaliteitskenmerk zie je niet dat 0 °C kwam doordat de sensor kapot was. De naam en de eenheid zijn ook nodig, maar die leg je één keer vast, niet bij elke meting."
        },
        {
          "q": "Met een deadband bewaar je kleine veranderingen niet. Waarom stel je die voor een belangrijke drukmeting in een kwaliteitsproces vaak niet of maar klein in?",
          "options": [
            "Druktags mogen volgens de norm nooit gecomprimeerd worden",
            "Een korte piek is precies wat je bij een probleem zoekt",
            "De historian vergeet anders de eenheid van de tag",
            "De PLC kan anders de druk niet meer goed regelen"
          ],
          "answer": "Een korte piek is precies wat je bij een probleem zoekt",
          "why": "Te ruim filteren kan de korte afwijking weghalen die een kwaliteitsprobleem verklaart."
        },
        {
          "q": "Een fabriek slaat vier metingen op in een database. Voor elke meting stel je in hoe vaak die wordt uitgelezen. Welke meting moet het vaakst?",
          "options": [
            "De temperatuur van een oven, omdat die het product bepaalt",
            "De druk in een leiding waar een klep ineens dichtslaat",
            "Het niveau in een grote tank, omdat die niet mag overlopen",
            "De buitentemperatuur, omdat die in de loop van de dag verandert"
          ],
          "answer": "De druk in een leiding waar een klep ineens dichtslaat",
          "why": "Kies het interval op hoe snel iets verandert, niet op hoe belangrijk het is. Een drukpiek duurt milliseconden: lees je een keer per minuut, dan zie je hem niet. Een oven en een grote tank veranderen langzaam, dus daar mis je met een paar metingen per minuut niets."
        }
      ],
      "practice": [
        {
          "q": "Je praat met de technische dienst over het bewaren van machinewaarden. Wat betekent elke term?",
          "kind": "match",
          "pairs": [
            [
              "Tag",
              "Een benoemde meetwaarde of status uit de besturing"
            ],
            [
              "Historian",
              "Een database die tagwaarden met tijdstempel jarenlang bewaart"
            ],
            [
              "Sample-interval",
              "Hoe vaak een waarde wordt uitgelezen"
            ],
            [
              "Deadband",
              "Hoeveel een waarde moet veranderen voordat die wordt bewaard"
            ]
          ],
          "why": "Neem een oventemperatuur. De tag is de naam van die meting, zodat je hem terugvindt. Het sample-interval zegt dat je bijvoorbeeld elke seconde kijkt. De deadband zegt dat je alleen bewaart wat genoeg veranderd is. De historian bewaart het resultaat, zodat je na maanden nog kunt terugzoeken."
        }
      ],
      "situation": {
        "scene": "Bij een farmaceutisch bedrijf zoekt kwaliteit de oorzaak van een afgekeurde batch. In de historian staat de druk van de vulmachine als een vlakke lijn. De operator weet zeker dat er die nacht een drukdip was.",
        "ask": "Wat vraag je aan de beheerder van de historian?",
        "model": "Ik vraag met welk sample-interval en welke deadband of compressie die druktag wordt bewaard. Als die elke minuut of met een ruime deadband wordt opgeslagen, kan een dip van een paar seconden er niet in staan. Dan kijken we of de PLC of het SCADA-alarmlog de dip wel heeft. En ik stel voor de kritieke tags van het vulproces opnieuw in te stellen, met kwaliteit erbij om te bepalen welke dat zijn.",
        "rubric": [
          "Vraagt naar sample-interval, deadband en compressie van de tag",
          "Zoekt de dip in een andere bron, zoals het alarmlog",
          "Stelt voor kritieke tags samen met kwaliteit opnieuw in te stellen"
        ]
      },
      "sayIt": "Leg een kwaliteitsmanager in 60 seconden uit wat een historian bewaart en waarom een korte piek er soms niet in staat.",
      "terms": [
        {
          "term": "Tag",
          "def": "Eén benoemde meetwaarde of status uit de besturing, zoals de temperatuur van zone 3."
        },
        {
          "term": "Historian",
          "def": "Database die tagwaarden met tijdstempel jarenlang opslaat en snel als trend teruggeeft."
        },
        {
          "term": "Sample-interval",
          "def": "Hoe vaak een waarde wordt uitgelezen, bijvoorbeeld elke seconde of elke minuut."
        },
        {
          "term": "Deadband",
          "def": "Drempel: een nieuwe waarde wordt pas bewaard als die genoeg afwijkt van de laatst bewaarde waarde."
        },
        {
          "term": "Compressie",
          "def": "Alleen de punten bewaren die nodig zijn om de lijn binnen een foutmarge na te tekenen."
        }
      ]
    },
    {
      "id": "eng.ot.opcua",
      "gist": "OPC UA geeft machinedata betekenis via een informatiemodel met namen, eenheden en relaties; een companion specification laat machines van één soort er hetzelfde uitzien.",
      "title": "OPC UA: machinedata met betekenis",
      "pre": [
        {
          "q": "Een machinebouwer levert voor de koppeling een lijst met geheugenplaatsen: “register 40001 = teller, register 40002 = status”. Wat ontbreekt er vooral?",
          "options": [
            "Een snellere netwerkkabel van de kast naar de machine",
            "Een versleutelde verbinding tussen de machine en het MES",
            "Betekenis: eenheid, bereik en uitleg van de codes",
            "Een lijst met de alarmen van de machine"
          ],
          "answer": "Betekenis: eenheid, bereik en uitleg van de codes",
          "why": "Kale registers zijn getallen zonder uitleg. Elke koppeling moet dan met de hand uitzoeken wat 3 of 7 betekent."
        }
      ],
      "parts": [
        {
          "id": "model",
          "title": "Client, server, model",
          "teach": [
            "OPC UA (Open Platform Communications Unified Architecture) is een open standaard om data uit machines te lezen en te schrijven, ook uitgegeven als IEC 62541. De eerste delen verschenen in 2006. Na twee jaar uitproberen bracht de OPC Foundation in 2008 de definitieve versie uit. De voorganger, OPC Classic uit de jaren negentig, werkte alleen op Windows; OPC UA werkt op elk platform.\n\nDe standaardpoort is 4840: een poort is een genummerd aansluitpunt op een computer waar een dienst naar verbindingen luistert.",
            "OPC UA werkt met een client en een server. De OPC-server draait in de PLC, de machine of een gateway en biedt de data aan. Een client, zoals het MES of SCADA, maakt verbinding en vraagt om wat nodig is.\n\nDe server toont geen kale lijst maar een informatiemodel (information model): een boom van objecten met namen, eenheden en onderlinge relaties, bijvoorbeeld Machine → Spuitunit → Temperatuur zone 1 in °C. Een client kan door die boom bladeren (browse)."
          ],
          "why": [
            "Een open standaard werkt over merken en besturingssystemen heen, dus een fabriek zit niet vast aan een leverancier. Daarom verving OPC UA het OPC Classic dat alleen op Windows draaide.",
            "Een client moet weten wat een getal betekent voordat die het kan gebruiken. Een informatiemodel zet namen, eenheden en relaties naast de waarden, zodat de client kan bladeren in plaats van gokken."
          ],
          "simpler": [
            "Een reisstekker past op stopcontacten in elk land, waar een oude stekker alleen thuis paste. Je neemt een stekker mee en hoeft niet meer te letten op in welk land je bent.",
            "Een menukaart in een restaurant heeft gerechten met een korte omschrijving en een prijs. Een lijst die alleen “gerecht A, gerecht B” zegt, laat elke gast gokken wat er op tafel komt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "safe",
          "title": "Abonnementen en beveiliging",
          "teach": [
            "In plaats van steeds te vragen (polling), kan een client een abonnement (subscription) nemen: de server meldt zelf als een waarde verandert. Dat scheelt netwerkverkeer en je mist minder.\n\nBeveiliging zit erin: verbindingen kunnen worden ondertekend en versleuteld, en client en server herkennen elkaar met een certificaat, een digitaal identiteitsbewijs. Die certificaten verlopen; dat is een bekende oorzaak van koppelingen die ineens stoppen."
          ],
          "why": [
            "Steeds vragen kost verkeer en mist nog steeds wat tussen twee vragen verandert. Met een abonnement spreekt de server pas als er iets verandert, en certificaten zorgen dat de server tegen de juiste client spreekt."
          ],
          "simpler": [
            "Een tijdschriftabonnement brengt het nieuwe nummer bij je langs zodra het verschijnt, zodat je niet steeds naar de kiosk hoeft om te vragen. Om het te laten bezorgen toon je een lidmaatschapskaart, en die kaart loopt af op een datum."
          ],
          "ask": [
            "r2",
            "r3",
            "c0"
          ]
        },
        {
          "id": "companion",
          "model": {
            "id": "eng.ot.opcua.companion",
            "after": 1
          },
          "title": "Afgesproken modellen en inkopen",
          "teach": [
            "Een informatiemodel per machine helpt maar half als elke bouwer het anders doet. Een companion specification is een afgesproken model voor één soort machine. Voorbeelden: EUROMAP 77 voor spuitgietmachines, umati voor gereedschapsmachines, en PackML voor verpakkingslijnen.\n\nLevert de bouwer volgens zo’n specificatie, dan ziet elke machine van die soort er voor het MES hetzelfde uit.",
            "Wat je hoort: “de machine heeft OPC UA” betekent nog weinig. Het kan een volledig model zijn of een paar losse waarden, wel of niet beveiligd.\n\nTypische fout: beveiliging uitgezet tijdens het opstarten en nooit meer aangezet. Scherpe vraag aan de machinebouwer: “Welke companion specification volgt u, welke waarden zitten erin, en draait de verbinding met ondertekening en versleuteling?”"
          ],
          "why": [
            "Een model per machine helpt alleen als machines van dezelfde soort hetzelfde model gebruiken. Een companion specification is die afspraak, zodat het MES machines van een soort hetzelfde kan behandelen.",
            "Een uitspraak als “heeft OPC UA” zegt weinig over hoeveel erin zit. De bruikbare vragen gaan over welk model, welke waarden en hoe de verbinding is beschermd."
          ],
          "simpler": [
            "Kantoorpapier heeft een afgesproken formaat, dus elke printer, ordner en lade op elk kantoor neemt het zonder gedoe. Machines die een afgesproken model volgen, passen op dezelfde manier in elk MES.",
            "Een horloge met het opschrift waterdicht kan een spatje betekenen of een diepe duik. Een tuinschuur “heeft een slot”, maar niemand zegt of het slot dicht zit. Vraag waar het opschrift echt voor staat."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "case",
          "title": "Drie spuitgietmachines",
          "example": {
            "kind": "worked",
            "text": "Een kunststofverwerker koopt drie spuitgietmachines van twee merken en wil ze aan het MES koppelen.\n\nStap 1: eis in de offerte OPC UA volgens EUROMAP 77. Stap 2: bij de oplevering bladert de integrator met een OPC UA-client door het informatiemodel en checkt of cyclusteller, status, order en matrijs erin zitten. Stap 3: het MES neemt een abonnement op die waarden in plaats van elke seconde te vragen. Stap 4: de verbinding draait met ondertekening en versleuteling; de certificaten krijgen een einddatum in de onderhoudsplanning. Stap 5: de machines van beide merken zien er in het MES hetzelfde uit."
          },
          "ask": [
            "r4",
            "c1"
          ]
        }
      ],
      "said": "Wat de integrator zegt: “Als de bouwer EUROMAP 77 levert, ben ik in een dag klaar. Met losse registers ben ik een week aan het puzzelen.”",
      "recall": [
        {
          hint: 'Stel je een lijst voor met alleen getallen. Wat moet je nog weten voordat je er iets mee kunt?',
          "q": "OPC UA is een standaard waarmee machines gegevens delen. Een onderdeel ervan is het informatiemodel. Wat voegt dat toe aan een kale lijst waarden?",
          "options": [
            "Een snellere verbinding dan gewoon Ethernet kan leveren",
            "Namen, eenheden en relaties, dus betekenis",
            "Een archief van de waarden van de afgelopen maand",
            "Een versleuteling van de waarden, zodat niemand ze kan lezen"
          ],
          "answer": "Namen, eenheden en relaties, dus betekenis",
          "why": "De client ziet niet alleen 213, maar “temperatuur zone 1 in °C” en waar die bij hoort."
        },
        {
          hint: 'De basisstandaard weet niet wat er bijzonder is aan een spuitgietmachine of een robot. Wat ontbreekt er dan nog?',
          "q": "Machines delen gegevens via de standaard OPC UA. Toch noemt elke bouwer van spuitgietmachines zijn waarden anders. Daarvoor bestaat een “companion specification”. Wat is dat?",
          "options": [
            "Een afspraak over namen en opbouw voor één soort machine",
            "Een tweede server, die als reserve met de eerste meedraait",
            "Een onderhoudscontract tussen fabriek en machinebouwer",
            "Een handleiding voor de operator bij de machine"
          ],
          "answer": "Een afspraak over namen en opbouw voor één soort machine",
          "why": "De basisstandaard regelt hoe gegevens reizen, maar niet hoe je de matrijstemperatuur noemt. Voor spuitgieten staat dat in EUROMAP 77. Houden twee bouwers zich daaraan, dan kun je hun machines op dezelfde manier uitlezen. Vraag er dus naar bij het kopen."
        },
        {
          "q": "Een machine en het productiesysteem wisselen al maanden beveiligd gegevens uit via OPC UA, een standaard voor machinedata. Vandaag weigeren ze de verbinding. Niemand heeft iets gewijzigd en het netwerk werkt. Wat controleer je het eerst?",
          "options": [
            "Of de machine te veel gegevens tegelijk verstuurt",
            "Of het wachtwoord van het productiesysteem nog klopt",
            "Of een digitaal certificaat intussen is verlopen",
            "Of er intussen een nieuwere versie van OPC UA is"
          ],
          "answer": "Of een digitaal certificaat intussen is verlopen",
          "why": "Met een certificaat bewijzen de twee aan elkaar wie ze zijn. Het geldt tot een vaste datum, net als een paspoort. Daarna weigeren ze de verbinding, ook al is er niets veranderd. Zet die datum dus in de onderhoudsplanning. Een nieuwe versie van de standaard laat een bestaande verbinding gewoon werken."
        },
        {
          hint: 'Vergelijk elke minuut vragen of er post is met een bel aan de deur. Wat scheelt dat?',
          "q": "Een systeem haalt machinegegevens op via OPC UA. Het kan steeds opnieuw vragen (polling) of een abonnement nemen. Wat is het voordeel van een abonnement?",
          "options": [
            "De client heeft dan geen certificaat of wachtwoord meer nodig",
            "De data wordt dan automatisch in het ERP geboekt",
            "De machine kan dan ook zonder PLC werken",
            "De server meldt zelf veranderingen, met minder verkeer"
          ],
          "answer": "De server meldt zelf veranderingen, met minder verkeer",
          "why": "Bij steeds opnieuw vragen krijg je meestal hetzelfde antwoord, en gebeurt er iets tussen twee vragen in, dan hoor je het later. Met een abonnement stuurt de machinekant alleen een bericht als er iets verandert. De beveiliging met certificaten blijft gewoon nodig."
        },
        {
          "q": "Een nieuwe machine moet gegevens naar het productiesysteem sturen, maar de beveiligde verbinding lukt niet. De monteur zet de beveiliging uit “tot morgen”, en dan werkt het. Wat gaat hierna meestal mis?",
          "options": [
            "De machine stuurt daarna verkeerde aantallen door",
            "De verbinding valt een paar keer per dag weg",
            "De leverancier geeft geen garantie meer op de machine",
            "Het blijft zo, want alles werkt en niemand kijkt ernaar"
          ],
          "answer": "Het blijft zo, want alles werkt en niemand kijkt ernaar",
          "why": "De machine draait, iedereen is tevreden en morgen is er ander werk. Zo kan een computer op het netwerk meelezen of zelfs waarden veranderen, en dat zie je niet aan de machine. Zet daarom op de opleverlijst dat de beveiliging weer aan staat, en laat iemand dat controleren."
        }
      ],
      "practice": [
        {
          "q": "Het productiesysteem haalt de temperatuur op uit een machine, via de standaard OPC UA. Een technicus noemt daarbij vier woorden. Wat betekent elk?",
          "kind": "match",
          "pairs": [
            [
              "Client",
              "De kant die data opvraagt, zoals het MES of SCADA"
            ],
            [
              "Server",
              "De kant in de PLC, machine of gateway die de data aanbiedt"
            ],
            [
              "Informatiemodel",
              "Een boom van objecten met namen, eenheden en relaties"
            ],
            [
              "Certificaat",
              "Een digitaal identiteitsbewijs voor client en server"
            ]
          ],
          "why": "Het MES (client) vraagt, de machine (server) antwoordt. Alleen een getal als 213 zegt niets; het informatiemodel vertelt dat het de temperatuur van zone 1 in graden is. Het certificaat voorkomt dat een onbekend apparaat zich voordoet als het MES."
        },
        {
          "q": "Machines delen gegevens vaak via de standaard OPC UA. Wat zit daarin ingebouwd? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Ondertekende en versleutelde verbindingen",
            "Een prijslijst van machinebouwers",
            "Certificaten voor client en server",
            "Abonnementen die veranderingen melden",
            "Een informatiemodel met namen en eenheden"
          ],
          "answers": [
            "Ondertekende en versleutelde verbindingen",
            "Certificaten voor client en server",
            "Abonnementen die veranderingen melden",
            "Een informatiemodel met namen en eenheden"
          ],
          "why": "OPC UA is meer dan een kabel met getallen. De machine stuurt niet alleen 72, maar ook dat het een temperatuur in °C is. Met certificaten weten beide kanten met wie ze praten, en de verbinding is versleuteld. Met een abonnement krijg je alleen bericht als er iets verandert. Prijzen horen niet in zo’n standaard."
        }
      ],
      "situation": {
        "scene": "Een voedingsbedrijf koopt een nieuwe verpakkingslijn. In de offerte staat alleen “OPC UA-interface aanwezig”. Over twee maanden moet de lijn aan het MES.",
        "ask": "Wat laat je in het contract aanscherpen voordat het getekend wordt?",
        "model": "Ik laat opnemen dat de lijn OPC UA levert volgens PackML of een andere afgesproken companion specification, met een lijst van de waarden die er minstens in moeten: status, tellers, stilstandredenen en order. De verbinding moet ondertekend en versleuteld werken. En bij de oplevering test onze integrator met een client of alles erin zit, voordat we de eindbetaling doen.",
        "rubric": [
          "Eist een companion specification in plaats van alleen “OPC UA”",
          "Legt een lijst met minimaal benodigde waarden en beveiliging vast",
          "Koppelt een test bij oplevering aan de betaling"
        ]
      },
      "sayIt": "Leg een inkoper in 60 seconden uit waarom “de machine heeft OPC UA” in een offerte niet genoeg is.",
      "terms": [
        {
          "term": "OPC UA",
          "def": "Open standaard (IEC 62541) om data uit machines te lezen en te schrijven, met betekenis en beveiliging."
        },
        {
          "term": "OPC-server",
          "def": "Software in de PLC, machine of gateway die de data via OPC UA aanbiedt aan clients."
        },
        {
          "term": "Informatiemodel",
          "def": "Boom van objecten met namen, eenheden en relaties, waarmee data betekenis krijgt."
        },
        {
          "term": "Abonnement",
          "def": "Subscription: de server meldt zelf als een waarde verandert, in plaats van steeds te worden gevraagd."
        },
        {
          "term": "Certificaat",
          "def": "Digitaal identiteitsbewijs waarmee client en server elkaar herkennen; het heeft een einddatum."
        },
        {
          "term": "Companion specification",
          "def": "Afgesproken OPC UA-informatiemodel voor één soort machine, zoals EUROMAP 77 voor spuitgieten."
        }
      ]
    },
    {
      "id": "eng.ot.mqtt",
      "gist": "MQTT werkt met publish/subscribe via een broker, met topics en wildcards; het zegt niets over de inhoud, daarom legt Sparkplug die vast.",
      "title": "MQTT, de broker en Sparkplug",
      "pre": [
        {
          "q": "Met MQTT sturen machines hun meldingen naar één centraal punt. Een dashboard geeft daar door welke meldingen het wil en krijgt ze dan toegestuurd. Wat is dat centrale punt?",
          "options": [
            "De historian, die meetwaarden jarenlang bewaart",
            "De firewall, die berichten doorlaat of weigert",
            "De broker, die berichten aanneemt en verdeelt",
            "De PLC, die de bewegingen van de machine stuurt"
          ],
          "answer": "De broker, die berichten aanneemt en verdeelt",
          "why": "De broker werkt als een postkantoor: machines leveren af, en wie zich heeft aangemeld krijgt een kopie. Een machine hoeft dus niet te weten wie er meeleest, en een nieuw dashboard vraagt geen wijziging aan de machine. Een historian bewaart de waarden, maar verdeelt ze niet."
        }
      ],
      "parts": [
        {
          "id": "pubsub",
          "title": "Publish, subscribe, topics",
          "teach": [
            "MQTT is een licht berichtenprotocol, in 1999 bedacht door Andy Stanford-Clark (IBM) en Arlen Nipper om oliepijpleidingen via satelliet te bewaken. Het is nu een OASIS-standaard en ook ISO/IEC 20922.\n\nHet werkt met publish/subscribe: een zender publiceert een bericht zonder te weten wie het leest, en lezers abonneren zich op wat ze willen. Ertussen zit de broker: de server die berichten ontvangt en doorstuurt. Gangbare poorten zijn 1883, en 8883 met versleuteling.",
            "Elk bericht heeft een topic: een adres met lagen, gescheiden door schuine strepen, bijvoorbeeld bedrijf/tilburg/perserij/pers2/status. Daar komt de naamgevingsconventie van ISA-95 terug.\n\nEen abonnement kan een wildcard gebruiken, een jokerteken: + staat voor precies één laag, # voor alle lagen eronder. bedrijf/tilburg/perserij/+/status geeft de status van alle persen; bedrijf/tilburg/# alles van Tilburg."
          ],
          "why": [
            "Als een zender de lezers niet kent, kunnen er lezers bijkomen zonder dat de zender wordt aangepast. De broker ertussen maakt dat mogelijk, want die houdt bij wie wat wil hebben.",
            "Een topic is een adres met lagen, en een wildcard laat een abonnement een hele tak dekken. Dat werkt alleen als topics een vaste volgorde van namen volgen, daarom komt de hiërarchie van de fabriek hier terug."
          ],
          "simpler": [
            "Op een prikbord in een buurthuis hangen mensen briefjes onder kopjes zonder te weten wie ze leest. Lezers kijken alleen onder de kopjes die hen aangaan. Het bord zelf houdt de briefjes ertussen vast.",
            "Een dierentuin heeft bordjes: Afrika, dan savanne, dan giraffen. Een bezoeker kan vragen om alles op weg naar de savanne of om alles in Afrika, zonder elk dier te noemen."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "qos",
          "title": "QoS, retained en last will",
          "teach": [
            "QoS (quality of service) bepaalt hoe zeker een bericht aankomt. QoS 0: hooguit één keer, zonder bevestiging. QoS 1: minstens één keer, maar soms dubbel. QoS 2: precies één keer, met meer heen-en-weer.\n\nTwee handige functies: bij een retained message bewaart de broker het laatste bericht met die markering op een topic, zodat een nieuwe lezer meteen de huidige stand ziet. Een last will meldt automatisch dat een apparaat onverwacht offline is."
          ],
          "why": [
            "Meer controle kost meer moeite en tijd bij elk bericht. Met QoS kies je per soort bericht hoe zeker de aankomst moet zijn, en retained en last will dekken wat een stil of verdwenen apparaat zelf niet kan zeggen."
          ],
          "simpler": [
            "Een sms kun je zonder enige controle versturen, met een leesbevestiging, of gevolgd door een telefoontje om te checken dat het begrepen is. Meer controle kost meer moeite, dus gebruik je het voor wat telt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "sparkplug",
          "title": "Sparkplug en afwegingen",
          "teach": [
            "MQTT zegt niets over wat er in een bericht staat. De ene machine stuurt “22.5”, de andere {\"temp\": 22.5, \"unit\": \"C\"}. Dat maakt koppelen lastig.\n\nSparkplug is een specificatie van de Eclipse Foundation bovenop MQTT, sinds 2023 ook ISO/IEC 20237. Het legt de opbouw van topics en berichten vast, en laat een apparaat bij opstarten melden welke waarden het heeft en bij uitvallen dat het weg is.",
            "Wat experts bespreken: OPC UA of MQTT. Vaak is het allebei: OPC UA dicht bij de machine, waar het informatiemodel sterk is; MQTT om data van veel bronnen naar veel lezers te verspreiden. OPC UA kent zelf ook een variant die over MQTT kan publiceren.\n\nTypische fout: een broker zonder inlog en versleuteling, waar iedereen in het netwerk op kan lezen en schrijven. Scherpe vraag: “Wie mag op welk topic publiceren?”"
          ],
          "why": [
            "Een gedeeld transport betekent geen gedeelde betekenis. Zonder afgesproken inhoud moet elk paar zender en lezer de opbouw met de hand regelen, en Sparkplug is die afspraak.",
            "Elk protocol is sterk op een andere plek. Een model dicht bij de machine en een lichte berichtenlaag voor veel lezers lossen verschillende problemen op, en een open broker maakt het voordeel van beide ongedaan."
          ],
          "simpler": [
            "In een orkest leest elke speler dezelfde bladmuziek, zodat de groep samen kan spelen. Zou elke speler een eigen notatie verzinnen, dan viel de muziek uit elkaar, ook als alle instrumenten gestemd zijn.",
            "Een gedeeld schriftje op een parkbank is makkelijk voor iedereen om te gebruiken, en dat is het probleem. Wie langskomt kan het lezen en erin schrijven, dus je moet bepalen wie wat mag toevoegen."
          ],
          "ask": [
            "r2",
            "r4",
            "c1"
          ]
        },
        {
          "id": "case",
          "model": {
            "id": "eng.ot.mqtt.case",
            "after": "example"
          },
          "title": "Een perserij benoemen",
          "example": {
            "kind": "faded",
            "text": "Een metaalbedrijf in Tilburg publiceert machinedata naar een broker. De naamgeving is bedrijf/site/gebied/machine/meetwaarde. De perserij heeft vier persen (pers1 tot pers4), de lasafdeling heet lassen. Pers 2 publiceert de status op bedrijf/tilburg/perserij/pers2/status.\n\nEen OEE-dashboard heeft van elke pers alleen de status nodig. Een onderhoudstool wil alles van de lasafdeling.",
            "ask": "Op welke twee topics met wildcards abonneer je het dashboard en de onderhoudstool, en welke QoS kies je voor een statusbericht dat elke paar seconden opnieuw komt?",
            "reveal": "Dashboard: bedrijf/tilburg/perserij/+/status. De + vangt pers1 tot pers4, en ook een vijfde pers die later bijkomt. Onderhoudstool: bedrijf/tilburg/lassen/#, alles onder de lasafdeling.\n\nVoor een status die elke paar seconden opnieuw komt, is QoS 0 of 1 genoeg: een gemist bericht wordt snel ingehaald. Zet de status als retained message, zodat het dashboard bij opstarten meteen de huidige stand ziet. QoS 2 levert precies één keer per traject, van zender naar broker en van broker naar lezer, maar vertelt de zender niet dat het MES het bericht echt verwerkt heeft. Voor een gereedmelding hoort er dus een bevestiging in de toepassing bij."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat de OT-architect zegt: “OPC UA aan de machine, MQTT naar de rest. En geen broker zonder certificaten.”",
      "recall": [
        {
          "q": "Machines sturen berichten via MQTT naar een centraal punt, de broker. Een apparaat valt zonder stroom en kan zelf niets meer melden. Hoe komt het dashboard toch te weten dat het weg is?",
          "options": [
            "De broker geeft het laatste bericht van het apparaat nog eens door",
            "De broker verstuurt een bericht dat het apparaat vooraf had klaargelegd",
            "Het dashboard heeft zich geabonneerd op de berichten van de andere apparaten",
            "Het apparaat verstuurt zijn berichten met de strengste aflevergarantie"
          ],
          "answer": "De broker verstuurt een bericht dat het apparaat vooraf had klaargelegd",
          "why": "Bij het aanmelden geeft het apparaat alvast een bericht af: “ik ben weg”. Verdwijnt het zonder af te melden, dan verstuurt de broker dat. Dit heet de last will, het testament. Het laatste gewone bericht zou juist de indruk geven dat alles nog draait."
        },
        {
          hint: 'MQTT kent twee wildcards die zich verschillend gedragen. Kijk waar deze staat: wat komt ervoor en wat erna?',
          "q": "Elk bericht van een machine heeft een adres in lagen, zoals fabriek/lijn1/pers2/status. Een dashboard vraagt om alles met het adres fabriek/lijn1/+/status. Wat krijgt het?",
          "options": [
            "De status van elke machine op lijn 1",
            "De status van elke lijn in de fabriek",
            "Elk bericht van lijn 1, ook temperaturen",
            "Het laatste bericht van pers 2"
          ],
          "answer": "De status van elke machine op lijn 1",
          "why": "De + is een joker: op die plek mag één willekeurige naam staan. Komt er een pers bij op lijn 1, dan verschijnt die vanzelf. Wil je ook alles wat dieper ligt, dan gebruik je een #. Deze adressen heten topics en horen bij MQTT."
        },
        {
          "q": "Met MQTT sturen machines berichten via een centraal punt. Twee machinebouwers bouwen hun berichten elk anders op. Wat voegt Sparkplug aan MQTT toe?",
          "options": [
            "Een snellere verbinding via satelliet of 4G",
            "Een vaste opbouw van topics, berichten en status",
            "Een eigen historian die de berichten jarenlang bewaart",
            "Versleuteling, die MQTT zelf niet kan gebruiken"
          ],
          "answer": "Een vaste opbouw van topics, berichten en status",
          "why": "MQTT bepaalt alleen hoe een bericht reist, niet hoe het eruitziet. Met Sparkplug gebruiken beide bouwers dezelfde adressen en dezelfde vorm, en melden hun apparaten op dezelfde manier of ze aan of uit staan. Versleutelen kan MQTT zelf al, en bewaren doet een historian."
        },
        {
          "q": "Machines sturen via MQTT een bericht als hun status verandert. Een centraal punt, de broker, geeft die door. Je zet een nieuw dashboard aan, maar een machine die al uren draait, stuurt nu niets. Hoe toont het dashboard toch meteen de status?",
          "options": [
            "De broker meldt dat de machine onverwacht is weggevallen",
            "De machine stuurt haar berichten zonder aflevergarantie",
            "Het dashboard abonneert zich op de hele fabriek tegelijk",
            "De broker bewaart het laatste bericht en geeft dat meteen"
          ],
          "answer": "De broker bewaart het laatste bericht en geeft dat meteen",
          "why": "Staat een bericht als ‘retained’ ingesteld, dan houdt de broker het laatste exemplaar vast voor nieuwe lezers. Zonder die instelling blijft het scherm leeg tot de machine van status verandert. Je op alles abonneren helpt niet: ook dan wacht je op het volgende bericht."
        },
        {
          "q": "OPC UA beschrijft precies wat elke machinewaarde betekent. MQTT stuurt kleine berichten naar iedereen die meeleest. Een fabriek wil machines uitlezen en de cijfers daarna aan tien systemen geven. Welke verdeling is logisch?",
          "options": [
            "MQTT om de machine uit te lezen, OPC UA om de cijfers te verspreiden",
            "OPC UA voor allebei, want een tweede manier maakt het onnodig lastig",
            "OPC UA om de machine uit te lezen, MQTT om de cijfers te verspreiden",
            "OPC UA voor de orders, MQTT voor het scherm van de operator"
          ],
          "answer": "OPC UA om de machine uit te lezen, MQTT om de cijfers te verspreiden",
          "why": "Bij de machine wil je weten wat een getal is: welke meting, welke eenheid. Dat levert OPC UA. Daarna moeten veel systemen hetzelfde krijgen, en MQTT stuurt één bericht naar alle lezers. OPC UA voor alles kan, maar dan heeft elk systeem een eigen verbinding met de machine nodig."
        }
      ],
      "practice": [
        {
          "q": "MQTT is een manier waarop machines berichten delen via een centraal punt, een beetje zoals een krant met abonnees. Wat doet elk onderdeel?",
          "kind": "match",
          "pairs": [
            [
              "Publisher",
              "Stuurt een bericht zonder te weten wie het leest"
            ],
            [
              "Subscriber",
              "Vraagt om de topics waarvan het berichten wil ontvangen"
            ],
            [
              "Broker",
              "Ontvangt de berichten en stuurt ze door"
            ],
            [
              "Topic",
              "Het adres van een bericht, met lagen gescheiden door schuine strepen"
            ]
          ],
          "why": "Een pers stuurt zijn status als publisher naar de broker, met een topic erbij, zoals fabriek/lijn1/pers2/status. De broker kijkt wie zich op dat topic heeft geabonneerd en stuurt het door. De pers en het dashboard hoeven elkaar dus niet te kennen."
        },
        {
          "q": "Machines sturen berichten via MQTT naar een centraal punt, de broker. Je wilt dat ze allemaal dezelfde regels volgen. Wat legt Sparkplug daarvoor vast bovenop MQTT? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De snelheid van de MQTT-verbinding",
            "De opbouw van topics",
            "De prijs van de broker",
            "De opbouw van berichten",
            "Een apparaat dat bij opstarten meldt welke waarden het heeft"
          ],
          "answers": [
            "De opbouw van topics",
            "De opbouw van berichten",
            "Een apparaat dat bij opstarten meldt welke waarden het heeft"
          ],
          "why": "MQTT vervoert berichten, maar zegt niet wat erin staat. Dan noemt de ene bouwer een teller ‘count’ en de andere ‘aantal’, en moet je elke machine apart inrichten. Met een vaste opbouw en een aanmelding met alle waarden herkent een systeem een nieuwe machine vanzelf. Snelheid en prijs hangen van andere keuzes af."
        }
      ],
      "situation": {
        "scene": "Bij een fabrikant van verpakkingen heeft een enthousiaste engineer een MQTT-broker op een oude pc gezet. Twintig machines publiceren erop, drie dashboards lezen mee. Er is geen inlog, en de topicnamen zijn ter plekke verzonnen. De plantmanager wil het uitrollen naar de andere sites.",
        "ask": "Wat zeg je, zonder het initiatief te smoren?",
        "model": "Mooi dat het werkt; het laat zien dat de data er is. Voordat we uitrollen, regelen we drie dingen. Een vaste topicstructuur volgens de ISA-95-hiërarchie, of Sparkplug, zodat elke site hetzelfde doet. Inlog en versleuteling, met afspraken over wie op welk topic mag publiceren. En een broker op beheerde hardware met een eigenaar, niet op een oude pc. De engineer betrek ik als trekker.",
        "rubric": [
          "Waardeert het initiatief",
          "Noemt topicstructuur en beveiliging als voorwaarden voor uitrol",
          "Regelt beheerde hardware en een eigenaar, met de engineer als trekker"
        ]
      },
      "sayIt": "Leg een productieleider in 60 seconden uit hoe MQTT met een broker en topics werkt, met één machine als voorbeeld.",
      "terms": [
        {
          "term": "Publish/subscribe",
          "def": "Zenders publiceren berichten zonder te weten wie leest; lezers abonneren zich op wat ze willen."
        },
        {
          "term": "Broker",
          "def": "Server die MQTT-berichten ontvangt en doorstuurt naar de abonnees."
        },
        {
          "term": "Topic",
          "def": "Adres van een MQTT-bericht met lagen, zoals bedrijf/tilburg/perserij/pers2/status."
        },
        {
          "term": "Wildcard",
          "def": "Jokerteken in een abonnement: + voor één laag, # voor alle lagen eronder."
        },
        {
          "term": "QoS",
          "def": "Quality of service: 0 hooguit één keer, 1 minstens één keer, 2 precies één keer."
        },
        {
          "term": "Sparkplug",
          "def": "Specificatie bovenop MQTT (ISO/IEC 20237) die topics, berichtinhoud en de status van apparaten vastlegt."
        }
      ]
    },
    {
      "id": "eng.ot.uns",
      "gist": "Een unified namespace is een hub voor de huidige toestand, zonder officiële definitie; meestal is datagovernance het moeilijkste deel, niet de techniek.",
      "title": "Unified namespace: belofte en grenzen",
      "pre": [
        {
          "q": "Acht systemen in een fabriek zijn los met elkaar gekoppeld. Een leverancier biedt één centraal knooppunt aan: “Dan vervallen alle koppelingen.” Orders van het bedrijfssysteem (ERP) mogen niet kwijtraken of dubbel aankomen. Wat klopt er van zijn belofte?",
          "options": [
            "Het klopt, want de systemen lezen straks uit het knooppunt",
            "Het klopt niet, want het knooppunt komt naast de oude koppelingen",
            "Het klopt deels, want voor orders blijft een eigen koppeling nodig",
            "Het klopt deels, want oude systemen kunnen er niet op aansluiten"
          ],
          "answer": "Het klopt deels, want voor orders blijft een eigen koppeling nodig",
          "why": "Voor gegevens die veel systemen willen lezen, zoals of een machine draait, vervangt het knooppunt losse koppelingen. Een order moet precies één keer aankomen, met een bevestiging. Daar is een eigen koppeling beter voor. Er blijven er dus minder over, niet nul."
        }
      ],
      "parts": [
        {
          "id": "hub",
          "title": "Het idee van een hub",
          "teach": [
            "Een unified namespace (UNS) is een architectuuridee: één centrale plek, meestal een MQTT-broker, waar elk systeem de eigen actuele gegevens publiceert in één gedeelde structuur, en waar elk ander systeem ze kan lezen. De structuur volgt vaak de ISA-95-hiërarchie.\n\nDe term wordt meestal toegeschreven aan de Amerikaanse consultant Walker Reynolds en is na 2020 populair geworden. Het is geen norm: er bestaat geen officiële definitie, en leveranciers verstaan er verschillende dingen onder.",
            "Het idee is een hub: één knooppunt waar alle systemen mee praten, in plaats van een punt-tot-puntkoppeling (point-to-point interface) tussen elk paar systemen.\n\nHet verschil is groot. Bij 8 systemen die allemaal met elkaar praten kunnen er 28 losse koppelingen zijn, en elk nieuw systeem voegt er een toe voor elk systeem dat er al is. Met een hub heeft elk systeem er één: 8 in totaal. Een nieuw systeem sluit aan op de hub en kan meteen alles lezen."
          ],
          "why": [
            "Met een gedeelde structuur hoeft een nieuw systeem die maar één keer te leren, in plaats van elk ander systeem. Dat is de aantrekkingskracht van een gemeenschappelijke plek voor actuele data.",
            "Directe koppelingen groeien met elk paar systemen, hubkoppelingen groeien met elk systeem. De hub blijft dus beheersbaar als de fabriek systemen toevoegt."
          ],
          "simpler": [
            "Op een gedeeld whiteboard in een teamkamer schrijft elk team de stand van het werk in dezelfde indeling. Wie binnenloopt leest alles, en niemand hoeft elk team apart te vragen.",
            "Een luchtvaartmaatschappij met een knooppuntluchthaven laat reizigers overstappen op een centrale luchthaven, in plaats van een directe vlucht tussen elke stad te eisen. Nieuwe steden hebben alleen een route naar de hub nodig."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "fit",
          "title": "Wat past en wat niet",
          "teach": [
            "Een UNS bevat vooral de huidige toestand (current state): hoe het nu is. Draait pers 2, welke order loopt, hoeveel stuks. Voor de geschiedenis heb je nog steeds een historian of database nodig.\n\nOok een transactie (transaction) past er slecht in: een handeling die precies één keer en volledig moet gebeuren, met bevestiging, zoals een order van ERP naar MES of een goederenontvangst. Daarvoor blijft een koppeling met bevestiging en foutafhandeling nodig."
          ],
          "why": [
            "Een hub deelt de nieuwste waarde, en een gemiste waarde wordt bij de volgende update vervangen. Een handeling die precies één keer moet gebeuren kun je daaraan niet overlaten, want niemand merkt dat ze verloren gaat."
          ],
          "simpler": [
            "Een scorebord bij een sportwedstrijd toont de stand van nu, en een oude stand wordt snel vervangen. Een getekend contract is anders: iemand moet bevestigen dat de handtekening echt is aangekomen."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "govern",
          "title": "Governance en waar te beginnen",
          "teach": [
            "Het moeilijke deel is niet de techniek maar datagovernance: de afspraken over wie welke data publiceert, in welke structuur, met welke namen en eenheden, en wie dat bewaakt. Zonder die afspraken wordt de broker een rommelzolder waar niemand meer iets vindt.\n\nDaarbij wordt de broker een cruciaal systeem: valt de broker uit of wordt die gehackt, dan raakt het alles. De broker heeft dus redundantie en strenge toegangsregels nodig.",
            "Wat experts bespreken: of UNS een echte verbetering is of oude ideeën in een nieuwe verpakking. Het redelijke midden: het is een nuttig patroon om data te delen, als je het klein begint en goed beheert.\n\nTypische fout: “we bouwen een UNS” als doel, zonder vraag die het moet beantwoorden. Scherpe vraag: “Welk probleem lossen we op, en welke drie systemen sluiten we als eerste aan?”"
          ],
          "why": [
            "Een gedeelde plek werkt alleen als iedereen dezelfde regels volgt voor namen en eenheden. Een hub waar alles van afhangt, wordt ook een enkel punt van uitval, dus heeft die back-up en toegangscontrole nodig.",
            "Een hulpmiddel zonder vraag om te beantwoorden groeit gemakkelijk uit tot een project zonder einde. Een benoemd probleem en een korte lijst met systemen om mee te beginnen houdt de inspanning meetbaar."
          ],
          "simpler": [
            "In een gedeelde garage waar iedereen dozen neerzet zonder etiketten en zonder regels, vind je al snel niets meer terug. Er zijn afspraken over etiketten en planken nodig om de garage bruikbaar te houden.",
            "Een boormachine kopen omdat iedereen er lovend over is, zonder gat om te boren, geeft je een dure machine en geen resultaat. Bedenk het gat voordat je koopt."
          ],
          "ask": [
            "r3",
            "r0"
          ]
        },
        {
          "id": "case",
          "model": {
            "id": "eng.ot.uns.case",
            "after": "example"
          },
          "title": "Acht systemen en een hub",
          "example": {
            "kind": "faded",
            "text": "Een fabriek heeft 8 systemen: ERP, MES, SCADA, historian, kwaliteitssysteem, onderhoudssysteem (CMMS), een energiemonitor en een OEE-dashboard. Er lopen nu 11 punt-tot-puntkoppelingen. Een integrator stelt een UNS voor, met een MQTT-broker als hub.\n\nDe planning wil dat orders van het ERP via de UNS naar het MES gaan. Onderhoud wil machinestatussen uit de UNS lezen.",
            "ask": "Welke van de twee wensen past goed bij een UNS, welke niet, en waarom?",
            "reveal": "Machinestatussen lezen past goed: het is huidige toestand, veel lezers willen het, en een gemist bericht wordt bij de volgende statusmelding ingehaald.\n\nOrders van ERP naar MES passen slecht: dat is een transactie. Een order moet precies één keer aankomen, het MES moet de order bevestigen, en bij een fout moet iemand het zien. Dat kan via een koppeling met bevestiging en foutwachtrij; de UNS mag daarna wel publiceren welke order er loopt. De 11 koppelingen worden dus minder, niet nul."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat de architect zegt: “De UNS laat zien hoe het nu is. Wat er moet gebeuren, zoals een order, gaat nog steeds via een koppeling met bevestiging.”",
      "recall": [
        {
          "q": "Acht fabriekssystemen halen hun gegevens uit één broker, een server die berichten doorgeeft en zelf niets bewaart. IT wil hem beheren als een gewone testserver, zonder reserve. Wat zeg je?",
          "options": [
            "Dat kan, want er gaan geen bewaarde gegevens verloren",
            "Dat kan niet, want als hij uitvalt raakt dat alle acht",
            "Dat kan niet, want dan is de historie van de fabriek weg",
            "Dat kan, want de fabriek draait door op haar besturingen"
          ],
          "answer": "Dat kan niet, want als hij uitvalt raakt dat alle acht",
          "why": "De machines draaien misschien door, maar acht systemen zien dan niets meer. En wie er inbreekt, bereikt ze ook alle acht. Daarom krijgt een broker een reserve en strenge toegangsregels. De historie staat in een ander systeem, de historian, en is dus geen argument voor of tegen."
        },
        {
          hint: 'Vraag jezelf af: welke organisatie zou dit hebben vastgelegd, met een nummer en een tekst? Ken je die?',
          "q": "Een leverancier wil één centrale plek voor de gegevens van je fabriek: een “unified namespace”. “Dat is een standaard,” zegt hij. Wat klopt daarvan?",
          "options": [
            "Het is sinds 2016 een officiële ISO-norm",
            "Het is een product van één leverancier",
            "Het is een onderdeel van de norm ISA-95",
            "Het is een idee zonder officiële norm"
          ],
          "answer": "Het is een idee zonder officiële norm",
          "why": "Er is geen organisatie die heeft vastgelegd wat er wel en niet onder valt. Twee leveranciers kunnen dus iets heel anders bedoelen. Vraag daarom niet of ze het hebben, maar wat er precies in zit: welke gegevens, welke namen en wie ze beheert."
        },
        {
          hint: 'Denk aan waar een scoreboard voor is, en wat je juist in een archief of een brievenbus zou zoeken.',
          "lintOk": "Trenddata lijkt thuis te horen op de plek waar alle data samenkomt; de les geeft die aan de historian.",
          "q": "Een fabriek zet een unified namespace op: een centrale plek waar systemen gegevens met elkaar delen. Welke gegevens passen daar het best in?",
          "options": [
            "Of pers 2 op dit moment draait, en aan welke order",
            "Een nieuwe order die het productiesysteem moet bevestigen",
            "De temperatuur van de oven over de afgelopen tien jaar",
            "Een levering die één keer geboekt moet worden"
          ],
          "answer": "Of pers 2 op dit moment draait, en aan welke order",
          "why": "Zo’n centrale plek laat zien hoe het nu is, voor iedereen die het wil weten. Mist iemand een bericht, dan volgt vanzelf het volgende. Een order of een boeking mag niet kwijtraken of dubbel komen en vraagt om een koppeling met bevestiging. Tien jaar temperatuur zoek je in een archief, de historian."
        },
        {
          "q": "Alle systemen van een fabriek sturen hun gegevens naar één centrale plek. Na een half jaar gebruikt bijna niemand die plek: de planner vindt drie snelheden voor lijn 3 en weet niet welke klopt. Wat ontbreekt er vooral?",
          "options": [
            "Afspraken over hoelang de gegevens bewaard blijven",
            "Afspraken over namen, eenheden en wie wat stuurt",
            "Afspraken over wie de gegevens mag bekijken",
            "Afspraken over hoe vaak de gegevens worden ververst"
          ],
          "answer": "Afspraken over namen, eenheden en wie wat stuurt",
          "why": "De techniek werkt: de gegevens komen aan. Maar niemand sprak af welk systeem de snelheid stuurt, onder welke naam en in welke eenheid, en niemand bewaakt dat. Dat heet datagovernance, en in de praktijk is dat het moeilijke deel. Vaker verversen geeft dezelfde drie snelheden, alleen nieuwer."
        },
        {
          "q": "Een manager wil alle fabrieksgegevens op één centrale plek, een unified namespace. Er liggen offertes van drie leveranciers. Als je vraagt waarvoor hij het gaat gebruiken, zegt hij: “Dat zien we dan wel.” Waarmee begin je?",
          "options": [
            "Met één leverancier en een proef van drie maanden",
            "Met één probleem en de systemen die daarbij horen",
            "Met één productielijn en de gegevens die er al zijn",
            "Met één lijst van namen voor de gegevens"
          ],
          "answer": "Met één probleem en de systemen die daarbij horen",
          "why": "“Alles op één plek” is nooit af. “De planner ziet binnen een minuut dat lijn 3 stilstaat” is wel af te vinken. Een proef of één lijn is ook lekker klein, maar zonder vraag weet je niet welke gegevens tellen en wanneer het gelukt is. Afspraken over namen maak je voor die eerste paar systemen."
        }
      ],
      "practice": [
        {
          "q": "Een fabriek zet een unified namespace op een MQTT-broker: een centrale plek waar systemen gegevens delen. Wat past daar slecht in? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De huidige status van pers 2 in de perserij",
            "Een order van het ERP die zonder dubbelen bij het MES moet aankomen",
            "Welke order er nu op die pers loopt",
            "Tien jaar temperatuurhistorie uit de historian",
            "Het aantal stuks dat de pers tot nu toe heeft gemaakt"
          ],
          "answers": [
            "Een order van het ERP die zonder dubbelen bij het MES moet aankomen",
            "Tien jaar temperatuurhistorie uit de historian"
          ],
          "why": "Op zo’n plek staat hoe het nu is, en het nieuwste bericht vervangt het vorige. Tien jaar geschiedenis past daar niet in; die hoort in een archief zoals de historian. Een order moet precies één keer aankomen, met een bevestiging, en die geeft deze plek niet vanzelf."
        },
        {
          "q": "Je bespreekt hoe fabriekssystemen gegevens met elkaar delen. Wat betekent elke term?",
          "kind": "match",
          "pairs": [
            [
              "Hub",
              "Een centraal knooppunt waarmee alle systemen praten"
            ],
            [
              "Punt-tot-puntkoppeling",
              "Een directe koppeling tussen twee systemen"
            ],
            [
              "Huidige toestand",
              "Hoe het op dit moment is"
            ],
            [
              "Transactie",
              "Een handeling die precies één keer moet gebeuren, met bevestiging"
            ]
          ],
          "why": "Met tien systemen rechtstreeks aan elkaar krijg je al snel tientallen koppelingen; via een hub heeft elk systeem er één. Een hub is handig voor de huidige toestand: mis je een bericht, dan komt er zo een nieuw. Een transactie, zoals een order, mag je niet missen en ook niet dubbel krijgen."
        }
      ],
      "situation": {
        "scene": "De directeur operations van een groep met vier fabrieken komt terug van een beurs: “We gaan een unified namespace bouwen. Alle koppelingen eruit, alles via de broker.” De directeur vraagt jou een plan te maken.",
        "ask": "Hoe reageer je, en wat stel je als eerste stap voor?",
        "model": "Ik zeg dat een UNS een goed patroon is om data te delen, maar geen doel op zich. Ik stel voor te beginnen met één concreet probleem, bijvoorbeeld stilstand per machine live zichtbaar voor productie en onderhoud, op één site met drie systemen. We leggen vooraf de topicstructuur en een data-eigenaar vast. Orders en boekingen houden we op hun huidige koppelingen met bevestiging. Na drie maanden beslissen we over uitrol.",
        "rubric": [
          "Erkent het idee en noemt de grenzen, zoals transacties",
          "Begint klein met één concreet probleem en een paar systemen",
          "Legt topicstructuur en eigenaarschap vooraf vast"
        ]
      },
      "sayIt": "Leg een directeur in 60 seconden uit wat een unified namespace wel en niet oplost.",
      "terms": [
        {
          "term": "Unified namespace",
          "def": "Architectuuridee: één centrale plek waar systemen hun actuele data in een gedeelde structuur publiceren en lezen; geen norm."
        },
        {
          "term": "Hub",
          "def": "Eén centraal knooppunt waarmee alle systemen praten, in plaats van met elkaar."
        },
        {
          "term": "Punt-tot-puntkoppeling",
          "def": "Een aparte koppeling tussen twee systemen; bij veel systemen worden het er snel heel veel."
        },
        {
          "term": "Huidige toestand",
          "def": "Current state: hoe het nu is, zoals welke machine draait en welke order loopt."
        },
        {
          "term": "Transactie",
          "def": "Handeling die precies één keer en volledig moet gebeuren, met bevestiging, zoals een order of boeking."
        },
        {
          "term": "Datagovernance",
          "def": "Afspraken over wie welke data publiceert, in welke structuur en met welke namen, en wie dat bewaakt."
        }
      ]
    },
    {
      "id": "eng.ot.ownership",
      "gist": "Leg per taak vast wie wat doet in een RACI met precies één A (eindverantwoordelijke), vooral in grijze gebieden zoals de lijn-pc.",
      "title": "Wie is eigenaar van wat?",
      "pre": [
        {
          "q": "Op de lijn staat een Windows-pc met de bedieningssoftware van een machine. Wie is in de meeste fabrieken verantwoordelijk voor de Windows-updates op die pc?",
          "options": [
            "Vaak niemand echt: het valt tussen IT, OT en bouwer",
            "IT, want het is gewoon een Windows-pc op de lijn",
            "De machinebouwer, want die heeft de pc geleverd",
            "De operator, want die werkt er dagelijks mee op de lijn"
          ],
          "answer": "Vaak niemand echt: het valt tussen IT, OT en bouwer",
          "why": "Zulke pc’s zijn het klassieke grijze gebied. Zonder afspraak patcht niemand, of patcht IT zonder de bouwer te vragen."
        }
      ],
      "parts": [
        {
          "id": "parties",
          "title": "Convergentie en de partijen",
          "teach": [
            "IT/OT-convergentie is het samengroeien van kantoor-IT en de techniek op de vloer: dezelfde netwerken, dezelfde soort pc’s en servers, en data die van de machine naar het ERP en de cloud gaat. Dat brengt kansen, maar ook de vraag wie waarvoor verantwoordelijk is.\n\nDe prioriteiten verschillen nog steeds: OT zet beschikbaarheid en veiligheid voorop, IT vaak vertrouwelijkheid van data.",
            "Op de vloer werken veel partijen. IT beheert netwerk, servers en kantoorsystemen. De afdeling automatisering of OT beheert PLC’s, SCADA en lijn-pc’s. Onderhoud houdt de machines draaiend. Productie gebruikt alles.\n\nVan buiten komen de machinebouwer (OEM, original equipment manufacturer), die de machine met besturing levert, en de systeemintegrator (system integrator): een bedrijf dat systemen van verschillende leveranciers aan elkaar koppelt en vaak de PLC- of SCADA-software schrijft."
          ],
          "why": [
            "Zodra kantoor-IT en fabriekstechniek netwerken en pc’s delen, kan een storing in het ene bij het andere komen. De oude verdeling van verantwoordelijkheid past niet meer, dus iemand moet beslissen wie waarvoor antwoordt.",
            "Elke partij ziet een ander deel van de lijn en heeft andere vaardigheden en plichten. Weten wie wat doet, laat zien wie je moet bellen als er iets uitvalt."
          ],
          "simpler": [
            "Als rivieren samenvloeien, mengt het water zich tot een bredere rivier. Daar is niets mis mee, maar de vraag wie op het samengevoegde stuk het waterpeil in de gaten houdt, wordt ineens belangrijk.",
            "Op een filmset leidt de regisseur de scènes, bedienen de elektriciens de lampen en regelt de geluidsploeg de microfoons. Gastbedrijven brengen hun eigen camera’s mee en sluiten die aan op wat er al staat."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "grey",
          "title": "Grijze gebieden en de RACI",
          "teach": [
            "Het lastigste zit in de grijze gebieden: de lijn-pc met Windows, de switch in de machinekast, de MES-server in de fabriek, de remote-toegang van de bouwer. Voor elk ervan moet duidelijk zijn wie beslist, wie het werk doet en wie gebeld wordt.\n\nEen RACI-tabel maakt dat zichtbaar: per taak wie Responsible (doet het), Accountable (eindverantwoordelijk, één persoon), Consulted (wordt gevraagd) en Informed (wordt op de hoogte gehouden) is."
          ],
          "why": [
            "Een taak die tussen groepen in valt, blijft vaak liggen omdat elke groep denkt dat de ander het doet. Een RACI-tabel zet vooraf een naam op het antwoord, voordat er iets uitvalt."
          ],
          "simpler": [
            "Een haag groeit precies op de grens tussen percelen. Elke eigenaar denkt dat de ander moet snoeien, dus de haag groeit wild. Opschrijven wie welk stuk snoeit, lost het op."
          ],
          "ask": [
            "r3",
            "c1"
          ]
        },
        {
          "id": "shadow",
          "title": "Schaduw-IT en wie je belt",
          "teach": [
            "Een bekende bron van problemen is schaduw-IT (shadow IT): systemen die een afdeling zelf aanschaft of bouwt, buiten IT en OT om. Denk aan een dataverzamelaar die productie zelf op de lijn zet, of een Raspberry Pi met een dashboard.\n\nVaak lost het een echt probleem op, snel. Maar niemand patcht het, niemand maakt een back-up, en als de bouwer vertrekt, weet niemand hoe het werkt.",
            "Wat experts bespreken: hoort OT onder de IT-directeur of onder engineering? Daar is geen vast antwoord op: het hangt van het bedrijf af, en je hebt in elk geval duidelijke afspraken nodig.\n\nTypische fout: “dat is van IT” en “dat is van de bouwer” tegelijk horen over hetzelfde apparaat. Scherpe vraag op de vloer: “Als deze pc morgen kapot is, wie belt de operator, en hoe lang duurt het voordat die weer draait?”"
          ],
          "why": [
            "Een snelle oplossing buiten de gewone kanalen lost het probleem van vandaag op en verbergt de kosten. Niemand staat garant voor patches, back-ups of kennis, dus het risico groeit ongezien.",
            "Meningen over waar OT thuishoort lopen uiteen omdat elke keuze kosten heeft. Wat er in de praktijk misgaat is overal hetzelfde: een apparaat met meerdere beweerde eigenaren en niemand die antwoordt."
          ],
          "simpler": [
            "Een zelfgemaakt plankje dat zonder toestemming van de verhuurder in de muur van een huurflat is geschroefd, lost snel een opbergprobleem op. Maar niemand controleert de schroeven, en bij de verhuizing weet niemand hoe het is bevestigd.",
            "In een groepsapp denkt elk lid dat een ander lid het restaurant reserveert, dus doet niemand het. Een persoon aanwijzen die reserveert en een persoon die gebeld wordt als het misgaat, lost het op."
          ],
          "ask": [
            "r2",
            "r4"
          ]
        },
        {
          "id": "case",
          "title": "Een RACI voor een lijn-pc",
          "example": {
            "kind": "worked",
            "text": "Een lijn-pc draait de bedieningssoftware van een etiketteermachine op Windows. Maak een RACI voor drie taken.\n\nStap 1, Windows-updates: R = IT, A = hoofd automatisering, C = machinebouwer (keurt de update goed), I = productieleider. Stap 2, back-up van de pc en de machinesoftware: R = automatisering, A = hoofd automatisering, I = IT. Stap 3, storing buiten kantoortijd: R = storingsdienst onderhoud, A = hoofd onderhoud, C = machinebouwer voor software. Stap 4: check dat elke taak precies één A heeft. Stap 5: hang de tabel in de kast en zet de tabel in het onderhoudssysteem."
          },
          "ask": [
            "r0"
          ]
        }
      ],
      "said": "Wat het hoofd automatisering zegt: “IT mag die pc patchen, maar pas als de bouwer de update heeft goedgekeurd. Dat staat nu op papier.”",
      "recall": [
        {
          hint: 'De R doet het werk, de C wordt geraadpleegd, de I geïnformeerd. Welke rol mist er dan nog?',
          "lintOk": "Wie de afkorting niet kent, vult bij de A een woord in dat past bij een taakverdeling; dit is zo’n woord.",
          "q": "In een RACI-tabel zet je per taak met één letter wie wat doet: R voert uit, C geeft advies, I wordt geïnformeerd. Waar staat de A voor?",
          "options": [
            "Assistent: helpt R bij het uitvoeren",
            "Aanspreekpunt: beantwoordt vragen van klanten",
            "Adviseur: denkt mee voordat er iets gebeurt",
            "Accountable: is eindverantwoordelijk"
          ],
          "answer": "Accountable: is eindverantwoordelijk",
          "why": "Er moet per taak één persoon zijn die uiteindelijk ja of nee zegt en erop wordt aangesproken: dat is de A. Zet je er twee neer, dan wachten ze op elkaar en doet niemand het. Advies geven hoort al bij de C."
        },
        {
          "q": "Voor een nieuwe lijn huurt de fabriek een systeemintegrator in. Wat doet die?",
          "options": [
            "Systemen van verschillende leveranciers koppelen",
            "De mechanische delen van de machine zelf bouwen",
            "De kantoor-pc’s en laptops van het bedrijf beheren",
            "De machine keuren volgens de veiligheidswet"
          ],
          "answer": "Systemen van verschillende leveranciers koppelen",
          "why": "Op een lijn staan vaak een robot, een camera en een pers van verschillende merken. De integrator zorgt dat ze samenwerken en schrijft daar vaak ook de besturingssoftware voor (PLC of SCADA). De machinebouwer levert zijn eigen machine, en de kantoor-pc’s zijn het werk van IT."
        },
        {
          "q": "Productie heeft zelf een dataverzamelaar met dashboard op de lijn gezet, buiten IT en OT om. Wat is het grootste risico?",
          "options": [
            "Het dashboard toont de cijfers in de verkeerde kleuren en eenheden",
            "De operators geloven de cijfers van het dashboard niet",
            "Geen patches, geen back-up, en de kennis zit bij één persoon",
            "De dataverzamelaar stuurt dubbele boekingen naar het ERP"
          ],
          "answer": "Geen patches, geen back-up, en de kennis zit bij één persoon",
          "why": "Dit heet schaduw-IT: vaak een slimme oplossing voor een echt probleem. Maar niemand houdt hem bij. Gaat het kastje stuk of gaat de maker weg, dan is alles kwijt, en een oud lek blijft open staan. Verbieden is meestal niet nodig: geef het een eigenaar, updates en een back-up."
        },
        {
          "lintOk": "Een frequentieregelaar heeft ook software en instellingen, dus hij lijkt grijs gebied; hij is duidelijk van de technische kant.",
          "q": "IT beheert de kantoorcomputers. De technische dienst (OT) beheert de machines. Bij welk apparaat is het vaak onduidelijk wie ervoor zorgt?",
          "options": [
            "Een laptop op de financiële afdeling",
            "De server op het hoofdkantoor",
            "De motor die een transportband aandrijft",
            "Een Windows-pc die een machine bedient"
          ],
          "answer": "Een Windows-pc die een machine bedient",
          "why": "IT kent Windows maar niet de machine. De technische dienst kent de machine maar niet Windows. En de bouwer kent alleen zijn eigen software. Zonder afspraak doet dus niemand de updates. Zo’n apparaat staat in een grijs gebied: wijs er één eigenaar voor aan."
        },
        {
          "q": "Op de vloer zegt de een “dat is van IT” en de ander “dat is van de bouwer” over hetzelfde apparaat. Wat laat dat zien?",
          "options": [
            "Het apparaat zit in een grijs gebied zonder eigenaar",
            "IT en de bouwer verdelen het werk op een goede manier",
            "Het apparaat is te oud om door iemand beheerd te worden",
            "Het apparaat moet naar het kantoornetwerk verhuizen"
          ],
          "answer": "Het apparaat zit in een grijs gebied zonder eigenaar",
          "why": "Als groepen naar elkaar wijzen, is niemand aanspreekbaar gemaakt. Dat is het typische teken van een grijs gebied, en je lost het op met een benoemde eigenaar, niet met een verhuizing."
        }
      ],
      "practice": [
        {
          "q": "Een lijn heeft een storing en jij zoekt wie je moet bellen. Waar zorgt elke partij voor?",
          "kind": "match",
          "pairs": [
            [
              "IT",
              "Beheert netwerk, servers en kantoorsystemen"
            ],
            [
              "Automatisering of OT",
              "Beheert PLC’s, SCADA en lijn-pc’s"
            ],
            [
              "Onderhoud",
              "Houdt de machines draaiend"
            ],
            [
              "De machinebouwer",
              "Levert de machine met besturing"
            ]
          ],
          "why": "Een storing op de lijn kan bij vier partijen horen. Ligt het netwerk eruit, dan bel je IT. Doet de besturing raar, dan OT. Is een lager versleten, dan onderhoud. En klopt het ontwerp of de software van de machine niet, dan is de bouwer aan zet."
        },
        {
          "q": "Zaterdag krijgen de lijn-pc’s een update. In de RACI-tabel staat: IT is R, de productieleider is A, de machinebouwer is C en de ploegleider is I. Wat klopt? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "IT voert de update uit",
            "De productieleider moet de update zelf uitvoeren",
            "De machinebouwer geeft vooraf advies",
            "De ploegleider krijgt bericht en beslist niet mee",
            "De machinebouwer neemt het besluit over de update"
          ],
          "answers": [
            "IT voert de update uit",
            "De machinebouwer geeft vooraf advies",
            "De ploegleider krijgt bericht en beslist niet mee"
          ],
          "why": "R (responsible) doet het werk. A (accountable) is ervoor verantwoordelijk dat het goed gebeurt en beslist, maar laat het werk aan een ander. C (consulted) geeft vooraf advies en I (informed) krijgt bericht. Gaat het zaterdag mis, dan weet je wie je belt en wie de knoop doorhakt."
        }
      ],
      "situation": {
        "scene": "Bij een fabriek van bouwmaterialen ligt lijn 1 al zes uur stil: de lijn-pc start niet meer op. IT zegt dat het een machine-pc is, de machinebouwer zegt dat die alleen software levert, automatisering zegt dat er nooit een back-up is afgesproken.",
        "ask": "Wat doe je nu, en wat regel je daarna?",
        "model": "Nu: ik zet IT, automatisering en de bouwer samen aan tafel of aan de lijn, met één persoon die het herstel leidt, en vraag de bouwer om een image of installatiebestanden. Daarna stel ik voor om voor alle lijn-pc’s een RACI te maken: wie patcht, wie maakt back-ups, wie herstelt, met per taak één eindverantwoordelijke. En een hersteltest per pc, zodat we weten hoe lang het duurt.",
        "rubric": [
          "Brengt de partijen samen met één leider voor het herstel",
          "Stelt een RACI voor lijn-pc’s voor met één eindverantwoordelijke per taak",
          "Regelt back-ups en een hersteltest"
        ]
      },
      "sayIt": "Leg een plantmanager in 60 seconden uit waarom lijn-pc’s tussen IT en OT in vallen en hoe je dat oplost.",
      "terms": [
        {
          "term": "IT/OT-convergentie",
          "def": "Het samengroeien van kantoor-IT en de techniek op de vloer: netwerken, systemen en data."
        },
        {
          "term": "Machinebouwer",
          "def": "OEM (original equipment manufacturer): het bedrijf dat de machine met besturing levert."
        },
        {
          "term": "Systeemintegrator",
          "def": "Bedrijf dat systemen van verschillende leveranciers koppelt en vaak PLC- of SCADA-software schrijft."
        },
        {
          "term": "RACI",
          "def": "Tabel die per taak zegt wie het doet, wie eindverantwoordelijk is, wie wordt gevraagd en wie wordt geïnformeerd."
        },
        {
          "term": "Schaduw-IT",
          "def": "Shadow IT: systemen die een afdeling zelf aanschaft of bouwt, buiten IT en OT om."
        }
      ]
    },
    {
      "id": "eng.ot.patching",
      "gist": "Op de vloer installeer je door de bouwer vrijgegeven patches in een patchvenster; kan een systeem niet gepatcht worden, dan neem je een compenserende maatregel.",
      "title": "Patchen en levenscycli op de vloer",
      "pre": [
        {
          "lintOk": "Of de pc het nieuwe Windows aankan is een echte vraag bij een upgrade; de goedkeuring van de bouwer gaat eraan vooraf.",
          "q": "Microsoft stopte op 14 oktober 2025 met de gewone ondersteuning van Windows 10. Op 30 lijn-pc’s draait nog Windows 10. Wat is het eerste wat je wilt weten?",
          "options": [
            "Hoeveel een nieuwe pc per stuk kost",
            "Of de bouwer de software op Windows 11 ondersteunt",
            "Of de operators Windows 11 prettiger vinden werken",
            "Hoeveel werkgeheugen en schijfruimte de pc’s hebben"
          ],
          "answer": "Of de bouwer de software op Windows 11 ondersteunt",
          "why": "De bedieningssoftware van de bouwer moet op het nieuwe Windows werken en door de bouwer zijn goedgekeurd. Anders kan een upgrade de machine stilleggen."
        }
      ],
      "parts": [
        {
          "id": "patch",
          "title": "Vrijgegeven patches en vensters",
          "teach": [
            "Een patch is een update die een fout of beveiligingslek in software repareert. Op kantoor installeert IT ze vaak automatisch, elke maand.\n\nOp de vloer kan dat niet zomaar. Een herstart legt een lijn stil, en een patch kan de software van de machinebouwer breken. Veel bouwers geven daarom een vrijgegeven patch (qualified patch): een update die zij eerst getest en goedgekeurd hebben voor hun systeem. Wie andere patches installeert, kan de garantie of ondersteuning verliezen.",
            "Daarom plan je een patchvenster (patch window): een vast moment waarop patchen mag, meestal in een geplande stilstand, zoals de onderhoudsdag of de kerststop. Daar horen een test vooraf, een back-up en een terugweg bij.\n\nKritieke lekken wachten niet altijd op het venster. Dan beslis je samen met productie en de bouwer of het eerder moet."
          ],
          "why": [
            "De software van de bouwer is getest op een bepaalde set updates, en een herstart legt de productie stil. Een patch moet dus getest en goedgekeurd zijn, en pas worden geïnstalleerd als stilleggen mag.",
            "Een herstart en een mogelijke storing kosten productietijd. Een geplande stop met test, back-up en terugweg beperkt die kosten, en een ernstig lek wordt afgewogen tegen de kosten van wachten."
          ],
          "simpler": [
            "Een apotheker controleert of een nieuw medicijn veilig combineert met de pillen die je al slikt. Zelf een ander medicijn nemen kan ongedaan maken wat de huisarts had bedacht.",
            "Een spoorlijn gaat op een rustige nacht dicht voor reparaties. Alles is vooraf klaar: het werk is getest, het oude onderdeel ligt achter de hand en niemand is de volgende ochtend op het station verrast. Een gebroken rail kan een afsluiting eerder afdwingen."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "control",
          "title": "Als patchen niet kan",
          "teach": [
            "Kan een systeem niet gepatcht worden, dan neem je een compenserende maatregel (compensating control): een andere bescherming die het risico verkleint. Bijvoorbeeld het systeem in een eigen netwerkzone zetten, alleen nodig verkeer toestaan, USB-poorten dichtzetten, of alleen toegang via een jumphost (beveiligde tussencomputer).\n\nZo’n maatregel lost het lek niet op, maar maakt het veel moeilijker te misbruiken."
          ],
          "why": [
            "Als een lek niet gedicht kan worden, is het beste wat overblijft het moeilijk bereikbaar maken. Isolatie en beperkt verkeer verkleinen de kans dat iemand het lek ooit bereikt."
          ],
          "simpler": [
            "Een gebarsten raam kan nog niet vervangen worden, dus je zet er een luik, een dwarsbalk en een gordijn voor. De barst blijft, maar het is veel moeilijker om erdoor te komen."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "life",
          "title": "Levenscycli en fase-uit",
          "teach": [
            "Alles in de fabriek heeft een levenscyclusstatus (lifecycle status): actief, fase-uit of niet meer leverbaar. Fase-uit (phase-out) betekent dat de leverancier stopt met verkopen en alleen nog een tijd reserveonderdelen en ondersteuning levert.\n\nVoorbeeld: Siemens kondigde de fase-uit van de veelgebruikte S7-300-PLC’s aan per oktober 2023; sinds oktober 2025 zijn ze niet meer nieuw te bestellen, en reserveonderdelen zijn gepland tot 2033 (check de actuele mededeling van de leverancier).",
            "Wat experts bespreken: hoe lang je een oud systeem laat draaien. Een PLC kan twintig jaar meegaan, een Windows-versie krijgt ongeveer tien jaar patches. De gewone ondersteuning van Windows 10 stopte op 14 oktober 2025; organisaties kunnen tot drie jaar betaalde beveiligingsupdates (Extended Security Updates) nemen, tot 10 oktober 2028; en de langlopende LTSC-versies op veel machine-pc’s gaan langer mee.\n\nTypische fout: pas gaan vervangen als het laatste reserveonderdeel op is. Scherpe vraag: “Welke systemen zijn in fase-uit, en wat is ons plan en budget per systeem?”"
          ],
          "why": [
            "Een leverancier maakt onderdelen voor beperkte tijd. Als je de status van elk systeem kent, zie je hoeveel jaar er overblijven om de vervanging te plannen en te betalen.",
            "Fabrieken draaien op verschillende klokken: PLC-hardware gaat decennia mee en Windows-versies minder jaren. Te laat gestarte vervanging gebeurt onder druk, tegen de hoogste prijs en met de minste keuze."
          ],
          "simpler": [
            "Een printerfabrikant stopt met het verkopen van een model maar houdt nog jaren patronen op voorraad. De printer blijft werken, maar elk jaar zijn patronen moeilijker te vinden en duurder, dus nu is het tijd om een nieuwe printer te plannen.",
            "Wachten met het dak herstellen tot de dakpannen eraf vallen betekent repareren in de regen, in haast en tegen de hoogste prijs. Elk jaar de pannen controleren en ervoor sparen verdeelt de kosten."
          ],
          "ask": [
            "r3",
            "r0",
            "c1"
          ]
        },
        {
          "id": "case",
          "title": "Twaalf lijn-pc’s",
          "example": {
            "kind": "worked",
            "text": "Een fabriek heeft 12 lijn-pc’s met Windows en bedieningssoftware van twee machinebouwers. Er is elke maand een onderhoudsdag van vier uur.\n\nStap 1: vraag beide bouwers om hun lijst met vrijgegeven patches; die komt meestal een paar weken na Microsoft. Stap 2: test de patches eerst op één pc van elk type. Stap 3: maak een back-up van alle pc’s. Stap 4: patch de rest op de onderhoudsdag, met een terugweg als het misgaat. Stap 5: de twee pc’s waarvoor de bouwer geen patches meer levert, krijgen een compenserende maatregel: een eigen netwerkzone en USB dicht."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat de machinebouwer zegt: “Installeert u patches die wij niet hebben vrijgegeven, dan kunnen wij geen ondersteuning garanderen.”",
      "recall": [
        {
          "q": "Een bouwer biedt een nieuwe palletiseerder aan die je ongeveer twintig jaar wilt gebruiken. Er zit een PLC in en een Windows-pc voor de bediening. Wat hoort vanaf het begin in het levenscyclusplan?",
          "options": [
            "Halverwege een nieuwere Windows op de pc, want patches stoppen eerder dan de machine",
            "Dezelfde pc tot het eind, want de bouwer geeft patches vrij zolang de machine draait",
            "Halverwege een nieuwere PLC, want een besturing krijgt eerder geen updates dan Windows",
            "Een nieuwere pc zodra de oude storingen geeft, want tot dan draait de software goed"
          ],
          "answer": "Halverwege een nieuwere Windows op de pc, want patches stoppen eerder dan de machine",
          "hint": "Bedenk hoe lang de leverancier voor elk onderdeel blijft zorgen.",
          "why": "Een Windows-versie krijgt ongeveer tien jaar patches, terwijl de machine en haar PLC twintig jaar mee kunnen. Plan de stap voor de pc dus vroeg, samen met de bouwer."
        },
        {
          hint: 'Niet elke update van de softwaremaker mag zomaar op een machine. Wie moet er eerst naar kijken, en wat doet die dan?',
          "q": "Bij de computer van een machine hoor je over een “vrijgegeven patch”. Wat is dat voor update?",
          "options": [
            "Een update die gratis te downloaden is voor iedereen",
            "Een update die automatisch ’s nachts wordt geïnstalleerd",
            "Een update die de bouwer heeft getest en goedgekeurd",
            "Een update die voor kantoor-pc’s bedoeld is"
          ],
          "answer": "Een update die de bouwer heeft getest en goedgekeurd",
          "why": "Een update herstelt een lek, maar kan ook de software van de machine in de war brengen. De bouwer probeert hem daarom eerst uit op zijn eigen systeem. Zet je er zelf een andere update op en gaat het mis, dan kun je de garantie of de hulp van de bouwer kwijt zijn."
        },
        {
          "q": "De pc waarmee een operator een oude machine bedient, krijgt geen beveiligingsupdates meer. Vervangen kan pas over een jaar. Wat verkleint het risico tot die tijd het best?",
          "options": [
            "De pc iedere nacht helemaal uitzetten en daarna herstarten",
            "Een nieuwe virusscanner installeren zonder de bouwer te vragen",
            "De pc elke maand een nieuw en langer wachtwoord geven",
            "De pc een eigen netwerkdeel geven met alleen het nodige verkeer"
          ],
          "answer": "De pc een eigen netwerkdeel geven met alleen het nodige verkeer",
          "why": "Het lek blijft, dus zorg je dat bijna niemand erbij kan. Zo’n maatregel in plaats van een update heet een compenserende maatregel. Een wachtwoord helpt weinig tegen een lek in de software zelf, en een virusscanner die de bouwer niet kent, kan de bediening verstoren."
        },
        {
          hint: 'Denk aan een automodel waar de fabrikant mee stopt. Wat verandert er voor jou meteen, en wat pas veel later?',
          "lintOk": "Een officiële einddatum wordt vaak als verbod gelezen; de PLC’s mogen en kunnen gewoon doordraaien.",
          "q": "De fabrikant schrijft dat een serie machinebesturingen (PLC’s) in “fase-uit” gaat. Jullie hebben er twaalf draaien. Wat betekent dat voor jullie?",
          "options": [
            "Je kunt ze niet meer kopen, wel nog een tijd onderdelen",
            "Je kunt ze nog kopen, maar er zijn geen onderdelen meer",
            "Ze krijgen geen updates meer, maar blijven te koop",
            "De wet verbiedt het om ze nog langer te gebruiken"
          ],
          "answer": "Je kunt ze niet meer kopen, wel nog een tijd onderdelen",
          "why": "De besturingen blijven gewoon draaien, dus er is geen paniek. Maar over een paar jaar is ook het laatste onderdeel op, en dan staat de lijn stil als er één kapotgaat. Vraag de einddatum op, leg reserves neer en plan nu al wanneer je overstapt."
        },
        {
          "q": "Jullie installeren beveiligingsupdates op lijn-pc’s één keer per maand, als de lijn gepland stilstaat. Vandaag wordt een ernstig lek bekend. De volgende geplande stilstand is over drie weken. Wat doe je?",
          "options": [
            "Drie weken wachten en het lek dan pas aan productie en de bouwer melden",
            "De pc’s vannacht updaten en productie morgen informeren",
            "Vandaag met productie en de bouwer beslissen of het eerder moet",
            "De pc’s uitzetten tot de geplande stilstand over drie weken"
          ],
          "answer": "Vandaag met productie en de bouwer beslissen of het eerder moet",
          "why": "Wachten én meteen updaten hebben allebei een risico: een aanval of een lijn die niet meer start. Productie weet wat stilstand kost, en de bouwer weet of zijn software de update verdraagt. Samen kiezen jullie bewust. Uitstellen mag, maar niet zoals op je telefoon, met steeds “herinner me morgen”."
        }
      ],
      "practice": [
        {
          "q": "Op de productievloer kun je computers niet zomaar updaten. Welke maatregel past bij welke situatie?",
          "kind": "match",
          "pairs": [
            [
              "Een pc die de machinebouwer niet meer patcht",
              "Een compenserende maatregel, zoals een eigen netwerkzone"
            ],
            [
              "Een herstart legt de lijn stil",
              "Patchen in een gepland patchvenster"
            ],
            [
              "Een patch kan de software van de bouwer breken",
              "Alleen vrijgegeven patches installeren"
            ]
          ],
          "why": "Komt er geen update meer, dan blijft het lek en scherm je de pc af. Vraagt een update een herstart, dan plan je die als de lijn toch stilstaat. En de bouwer test eerst of zijn software het verdraagt: anders los je een lek op en krijg je een stilstaande machine terug."
        },
        {
          "q": "Voor elke machinebesturing (PLC) houd je bij hoe lang de fabrikant hem nog verkoopt en ondersteunt. Zo zie je op tijd wat je moet vervangen. Welke van deze zeggen daar iets over? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De fabrikant verkoopt hem nog gewoon",
            "De machinebouwer keurde de laatste update goed",
            "De verkoop stopt, onderdelen zijn er nog",
            "Hij is niet meer te koop, ook geen onderdelen",
            "De besturing staat in een eigen netwerkzone"
          ],
          "answers": [
            "De fabrikant verkoopt hem nog gewoon",
            "De verkoop stopt, onderdelen zijn er nog",
            "Hij is niet meer te koop, ook geen onderdelen"
          ],
          "why": "Verkoop en onderdelen bepalen of je een kapotte besturing nog kunt vervangen. De drie statussen heten actief, fase-uit en niet meer leverbaar. Een goedgekeurde update en een eigen netwerkzone gaan over beveiliging: daarmee koop je geen nieuw onderdeel."
        }
      ],
      "situation": {
        "scene": "De IT-manager van een metaalbedrijf wil na een ransomware-melding bij een concurrent “alle pc’s in de fabriek deze week patchen”. De productieleider weigert: “Niet in de drukste maand, en niet zonder de bouwers.”",
        "ask": "Hoe breng je de twee bij elkaar?",
        "model": "Ik stel voor eerst in kaart te brengen welke pc’s er zijn, welke Windows-versie ze draaien en welke bouwer erachter zit. Pc’s met een kritiek lek die vanaf kantoor bereikbaar zijn, schermen we deze week extra af: eigen zone, alleen nodig verkeer. Bij de bouwers vragen we de vrijgegeven patches op, en we patchen in het eerstvolgende patchvenster, met test en back-up. Zo verkleinen we het risico nu zonder de productie te raken.",
        "rubric": [
          "Brengt eerst pc’s, versies en bouwers in kaart",
          "Stelt een compenserende maatregel voor op korte termijn",
          "Plant patchen met vrijgegeven patches in een venster, met test en back-up"
        ]
      },
      "sayIt": "Leg een IT-manager in 60 seconden uit waarom je pc’s in de fabriek niet zoals kantoor-pc’s patcht, en wat je in plaats daarvan doet.",
      "terms": [
        {
          "term": "Patch",
          "def": "Update die een fout of beveiligingslek in software repareert."
        },
        {
          "term": "Vrijgegeven patch",
          "def": "Qualified patch: een update die de machinebouwer heeft getest en goedgekeurd voor het systeem."
        },
        {
          "term": "Patchvenster",
          "def": "Vast moment waarop patchen mag, meestal in een geplande stilstand."
        },
        {
          "term": "Compenserende maatregel",
          "def": "Andere bescherming die het risico verkleint als een systeem niet gepatcht kan worden."
        },
        {
          "term": "Levenscyclusstatus",
          "def": "Fase van een product bij de leverancier: actief, fase-uit of niet meer leverbaar."
        },
        {
          "term": "Fase-uit",
          "def": "Phase-out: de leverancier stopt met verkopen en levert nog een tijd onderdelen en ondersteuning."
        }
      ]
    },
    {
      "id": "eng.ot.change",
      "gist": "Wijzigingsbeheer beoordeelt en legt elke wijziging vast; wijkt de PLC af van de referentieversie, dan veranderde iemand iets zonder het vast te leggen.",
      "title": "Wijzigingsbeheer op de fabrieksvloer",
      "pre": [
        {
          "q": "Een monteur past ’s nachts een wachttijd aan in de besturing van een machine (de PLC), om een storing op te lossen. Hij schrijft het nergens op. Wat is het grootste risico?",
          "options": [
            "De storing komt terug zodra de machine opnieuw start",
            "De leverancier zet de wachttijd bij een bezoek weer terug",
            "De machine maakt die nacht wat minder producten",
            "Het raakt de kwaliteit, en niemand weet waardoor"
          ],
          "answer": "Het raakt de kwaliteit, en niemand weet waardoor",
          "why": "Een wijziging die nergens staat, kan een product of een beveiliging raken. De volgende monteur zoekt zich dan suf naar het verschil. Minder productie of een storing die terugkomt is vervelend, maar dat merk je meteen. Een fout in het product merk je misschien pas bij de klant."
        }
      ],
      "parts": [
        {
          "id": "moc",
          "title": "Stappen, versies en referentie",
          "teach": [
            "Wijzigingsbeheer (management of change, MOC) is de vaste manier om een wijziging aan een machine, proces of besturing aan te vragen, te beoordelen, uit te voeren en vast te leggen. In de procesindustrie is het vaak verplicht; in de maakindustrie is het goede praktijk.\n\nDe stappen: aanvraag met reden, beoordeling van de risico’s voor veiligheid, kwaliteit en productie, goedkeuring, test, uitvoering, controle en documentatie.",
            "Voor PLC-programma’s hoort daar versiebeheer (version control) bij: elke versie van het programma wordt bewaard, met wie wat wanneer veranderde. Er bestaan tools die elke nacht het programma uit de PLC lezen en vergelijken met de laatst goedgekeurde versie.\n\nDie goedgekeurde versie heet de referentieversie (baseline). Wijkt de PLC daarvan af, dan heeft iemand iets veranderd zonder het vast te leggen."
          ],
          "why": [
            "Machines en processen hangen af van hun instellingen, dus een niet bijgehouden wijziging kan veiligheid, kwaliteit of output raken. Een vaste route van aanvraag, controle, goedkeuring en vastlegging maakt elke wijziging zichtbaar.",
            "Een programma dat in veel versies met namen en data wordt bewaard, laat zien wat er veranderde en laat je terug. De referentieversie is de afgesproken maat, dus elk verschil daarmee is een wijziging die niet is vastgelegd."
          ],
          "simpler": [
            "Een dragende muur verplaatsen vraagt om een aanvraag met reden, een controle van de risico’s, goedkeuring door een instantie, een test van de belasting en een vastlegging van de nieuwe tekening. Stappen overslaan is hoe een plafond naar beneden komt.",
            "De goedgekeurde tekening van een gebouw hangt op het bouwkantoor. Elke avond loopt iemand rond en vergelijkt de muren ermee. Een muur die niet op de tekening staat, is gebouwd zonder dat iemand het opschreef."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "online",
          "model": {
            "id": "eng.ot.change.online",
            "after": 1
          },
          "title": "Online en spoedwijzigingen",
          "teach": [
            "Veel PLC’s laten een online wijziging (online change) toe: het programma aanpassen terwijl de machine draait. Dat is handig bij een storing, maar riskant: een fout werkt meteen door, zonder test.\n\nRaakt een wijziging een veiligheidsfunctie, zoals een lichtscherm of noodstop, dan moet die functie opnieuw worden gevalideerd: getest of ze nog doet wat ze moet doen, bijvoorbeeld dat het lichtscherm de machine nog stopt.",
            "Soms kan het niet wachten. Een spoedwijziging (emergency change) mag dan meteen, mits een bevoegd persoon akkoord geeft, en de beoordeling en documentatie binnen een vaste termijn, bijvoorbeeld één werkdag, achteraf gebeuren.\n\nZonder die regel worden spoedwijzigingen de gewone route, omdat het formulier te veel werk lijkt."
          ],
          "why": [
            "Een online wijziging slaat de test over die normaal tussen een fout en de machine staat. Een veiligheidsfunctie bestaat om schade te voorkomen, dus na elke wijziging die de functie raakt, moet die opnieuw worden bewezen.",
            "Sommige storingen kunnen niet op een formulier wachten. Een bevoegd persoon laten goedkeuren op het moment zelf, met de papieren kort erna, houdt de snelheid zonder het spoor te verliezen."
          ],
          "simpler": [
            "Een koorddanser die het touw bijstelt terwijl die oversteekt, kan een wiebel meteen verhelpen. Een foute bijstelling werkt ook meteen door, zonder net dat de val opvangt.",
            "Een brandblusserkast wordt geopend door het glas te breken, want een brand wacht niet op een formulier. Daarna wordt binnen een vaste tijd een rapport geschreven over wie het glas brak en waarom."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "balance",
          "title": "Hoe zwaar het proces is",
          "teach": [
            "Wat experts bespreken: hoe zwaar het proces moet zijn. Te zwaar en monteurs omzeilen het; te licht en niemand weet wat er in de PLC staat.\n\nTypische fout: een prima procedure op papier, maar de laatste back-up van de PLC is twee jaar oud. Scherpe vraag: “Hoeveel PLC’s wijken vandaag af van hun referentieversie, en wie kijkt daarnaar?”"
          ],
          "why": [
            "Een procedure die te veel moeite kost, wordt omzeild, en een procedure zonder controle laat de fabriek blind. Het doel is een gewicht dat mensen volhouden, met een back-up die recent genoeg is om te gebruiken."
          ],
          "simpler": [
            "Als het officiële voetpad te lang is, steken mensen over het gras en slijten ze een modderig sluippad. Een zware procedure doet hetzelfde, terwijl helemaal geen pad een veld vol sporen geeft die niemand kan volgen."
          ],
          "ask": [
            "r4",
            "r0"
          ]
        },
        {
          "id": "case",
          "title": "Een vastlopende etiketteermachine",
          "example": {
            "kind": "faded",
            "text": "Op een flessenlijn loopt de etiketteermachine ’s nachts steeds vast. De storingsmonteur verlengt online een timer in de PLC van 200 naar 400 milliseconden. De lijn draait weer.\n\nDe volgende ochtend zitten er scheve etiketten op 2% van de flessen. De dagdienst weet van niets en zoekt eerst bij de etiketten en de lijm.",
            "ask": "Wat had volgens wijzigingsbeheer moeten gebeuren, en wat doe je nu?",
            "reveal": "Het had een spoedwijziging moeten zijn: de monteur belt de bevoegde persoon voor akkoord, legt de wijziging vast in het logboek, en de volgende werkdag worden de gevolgen voor kwaliteit beoordeld.\n\nNu: vergelijk de PLC met de referentieversie, dan zie je de timer meteen. Beoordeel met kwaliteit of 400 milliseconden de scheve etiketten verklaart, zoek de echte oorzaak van het vastlopen, en leg de uiteindelijke instelling vast als nieuwe referentieversie. Bespreek het daarna zonder schuldvraag: het proces moet ’s nachts werkbaar zijn."
          },
          "ask": [
            "r3",
            "c1"
          ]
        }
      ],
      "said": "Wat het hoofd automatisering zegt: “Online wijzigen mag bij een storing. Maar als het niet in het logboek staat, is het niet gebeurd, en morgen zoekt iedereen zich suf.”",
      "recall": [
        {
          "q": "Vier fabrieken vertellen hoe ze wijzigingen in hun machinebesturingen (PLC’s) bijhouden. Welke fabriek merkt het snelst dat iemand iets heeft gewijzigd zonder het te melden?",
          "options": [
            "Iemand vergelijkt de PLC’s elke week met de goedgekeurde versie",
            "Monteurs vullen bij elke wijziging een uitgebreid formulier in",
            "Een tool bewaart elke nacht de verschillen, maar niemand kijkt ernaar",
            "Twee keer per jaar maakt iemand een back-up van alle PLC’s"
          ],
          "answer": "Iemand vergelijkt de PLC’s elke week met de goedgekeurde versie",
          "hint": "Bedenk hoe je erachter komt wat er vandaag in een PLC staat.",
          "why": "Een formulier laat zien wat er gemeld is, en deze wijziging is juist niet gemeld. Vergelijk je de PLC met de goedgekeurde versie, dan zie je wat er echt in staat. Een tool die dat elke nacht doet is nog sneller, maar pas als iemand naar de verschillen kijkt. Een back-up is een kopie, geen vergelijking."
        },
        {
          "q": "Na een storing wil een team zien wat er is veranderd in het programma van een machinebesturing (PLC). Met welke versie vergelijken ze het?",
          "options": [
            "De laatst goedgekeurde versie in het archief",
            "De allereerste versie van de machinebouwer",
            "De back-up die vannacht uit de besturing is gehaald",
            "De versie op de laptop van wie er het laatst aan werkte"
          ],
          "answer": "De laatst goedgekeurde versie in het archief",
          "why": "Je wilt weten wat er veranderd is sinds iedereen het ermee eens was. Dat is de laatst goedgekeurde versie, de referentieversie. In de back-up van vannacht en op de laptop kan de wijziging die je zoekt al zitten: dan zie je geen verschil. De eerste versie van de bouwer mist juist wat daarna wél is goedgekeurd."
        },
        {
          "q": "Een programmeur heeft het programma van een machine aangepast, ook het stuk voor het lichtscherm dat hem moet stoppen. De ploeg wil weer starten. Wat moet eerst gebeuren?",
          "options": [
            "Een proefronde draaien; loopt die goed, dan mag hij aan",
            "Een reservekopie van het nieuwe programma maken",
            "Testen of het lichtscherm de machine nog stopt",
            "Voor de machine een nieuwe CE-markering aanvragen"
          ],
          "answer": "Testen of het lichtscherm de machine nog stopt",
          "why": "Een lichtscherm dat niet meer stopt, is levensgevaarlijk, en in een gewone proefronde zie je dat niet. Daarom wordt een veiligheidsfunctie na een wijziging opnieuw getest: valideren. Een reservekopie is ook nodig, maar beschermt niemand. Een nieuwe CE-markering speelt pas bij een ingrijpende wijziging van de machine."
        },
        {
          "q": "Door een storing moet het programma van een machinebesturing (PLC) snel worden aangepast. Voor zo’n spoedwijziging gelden andere regels dan voor een gewone. Wat is het verschil?",
          "options": [
            "Je legt hem wel vast, maar beoordelen hoeft niet meer",
            "Je beoordeelt en noteert hem achteraf, binnen een termijn",
            "Wie de storing oplost, mag hem ook zelf goedkeuren",
            "Je draait hem terug zodra de storing voorbij is"
          ],
          "answer": "Je beoordeelt en noteert hem achteraf, binnen een termijn",
          "why": "Een bevoegd persoon geeft akkoord, dus niet de monteur zelf, en dan mag het meteen. Daarna wordt de wijziging alsnog beoordeeld en vastgelegd. Dan pas blijkt of ze mag blijven. Zonder die stap weet niemand bij de volgende storing wat er in het programma is veranderd."
        },
        {
          "q": "Een fabriek heeft op papier een prima wijzigingsprocedure, maar monteurs omzeilen die steeds. Wat is de meest waarschijnlijke oorzaak?",
          "options": [
            "De monteurs weten niet goed wat een PLC eigenlijk is",
            "De auditors komen te vaak langs in de fabriek",
            "De PLC’s zijn te nieuw voor de gekozen procedure",
            "De procedure is te zwaar voor het dagelijks werk"
          ],
          "answer": "De procedure is te zwaar voor het dagelijks werk",
          "why": "Mensen omzeilen een proces dat meer moeite kost dan de situatie lijkt te vragen. Een lichtere route met een spoedregel houdt wijzigingen zichtbaar."
        }
      ],
      "practice": [
        {
          "q": "Iemand wil het programma van een machinebesturing aanpassen. Zet de stappen van het wijzigingsbeheer in volgorde.",
          "kind": "order",
          "items": [
            "Iemand vraagt de wijziging aan, met de reden",
            "De risico’s van die aanvraag worden beoordeeld",
            "Op grond van die risico’s geeft iemand akkoord",
            "Wat akkoord is, wordt eerst getest",
            "Wat de test doorstaat, gaat de machine in"
          ],
          "why": "Zonder reden kun je de risico’s niet beoordelen, en zonder die beoordeling weet niemand waarvoor hij akkoord geeft. Testen komt voor de machine, omdat een fout in een test niets stilzet en op de draaiende lijn wel."
        },
        {
          "q": "Je wilt grip op wijzigingen in de programma’s van machinebesturingen. Wat betekent elke term?",
          "kind": "match",
          "pairs": [
            [
              "Versiebeheer",
              "Elke versie bewaard, met wie wat wanneer veranderde"
            ],
            [
              "Referentieversie",
              "De laatst goedgekeurde versie van het programma"
            ],
            [
              "Online wijziging",
              "Het programma aanpassen terwijl de machine draait"
            ],
            [
              "Spoedwijziging",
              "Mag meteen, met beoordeling achteraf binnen een vaste termijn"
            ]
          ],
          "why": "Na een storing vergelijk je het programma in de machine met de referentieversie: elk verschil is een wijziging die iemand deed. Versiebeheer vertelt wie en wanneer. Een online wijziging is riskant, want een fout werkt meteen door. Bij spoed mag het akkoord snel, maar je kijkt het later alsnog na."
        }
      ],
      "situation": {
        "scene": "Bij een fabriek van zuivelverpakkingen zegt de technische dienst: “Wijzigingsbeheer is een formulier van vier pagina’s, dat vult niemand ’s nachts in.” Uit een controle blijkt dat 9 van de 40 PLC’s afwijken van de laatst opgeslagen versie.",
        "ask": "Wat stel je voor?",
        "model": "Ik zou het proces lichter maken, niet afschaffen. Een spoedwijziging ’s nachts wordt een korte melding: wat, waarom, wie gaf akkoord, met beoordeling de volgende werkdag. Daarnaast zetten we een automatische vergelijking van alle PLC’s met hun referentieversie op, elke nacht, en iemand bekijkt de afwijkingen in het ochtendoverleg. De 9 afwijkende PLC’s lopen we eerst door: verklaren, beoordelen en vastleggen als nieuwe referentie.",
        "rubric": [
          "Maakt het proces werkbaar in plaats van het af te schaffen",
          "Regelt een automatische vergelijking met de referentieversie",
          "Pakt de bestaande afwijkingen eerst op"
        ]
      },
      "sayIt": "Leg een technische dienst in 60 seconden uit waarom wijzigingsbeheer op PLC’s nodig is en hoe het ’s nachts werkbaar blijft.",
      "terms": [
        {
          "term": "Wijzigingsbeheer",
          "def": "Management of change (MOC): de vaste manier om een wijziging aan te vragen, te beoordelen, uit te voeren en vast te leggen."
        },
        {
          "term": "Versiebeheer",
          "def": "Elke versie van een programma bewaren, met wie wat wanneer veranderde."
        },
        {
          "term": "Referentieversie",
          "def": "Baseline: de laatst goedgekeurde versie waarmee je het programma in de PLC vergelijkt."
        },
        {
          "term": "Online wijziging",
          "def": "Een PLC-programma aanpassen terwijl de machine draait."
        },
        {
          "term": "Spoedwijziging",
          "def": "Emergency change: een wijziging die meteen mag, met beoordeling en documentatie binnen een vaste termijn achteraf."
        }
      ]
    },
    {
      "id": "eng.ot.governance",
      "gist": "Welk IT/OT-model je ook kiest, je hebt governance nodig: wie beslist, welke standaarden gelden, en een levenscyclusbudget dat vervangingen spreidt.",
      "title": "IT/OT-convergentie organiseren",
      "pre": [
        {
          "q": "Een groep met drie fabrieken twijfelt of de computers en besturingen op de vloer onder IT of onder engineering horen. Bij twee andere bedrijven ging het in beide modellen mis: niemand wist wie over updates besliste. Wat adviseer je?",
          "options": [
            "Eerst de besturingen onder IT brengen, met één beleid",
            "Eerst de besturingen onder engineering brengen, dicht bij het werk",
            "Eerst beide modellen een jaar proberen, in twee fabrieken",
            "Eerst vastleggen wie welk besluit neemt, zoals over updates"
          ],
          "answer": "Eerst vastleggen wie welk besluit neemt, zoals over updates",
          "why": "De voordelen van IT en van engineering kloppen allebei, en vakmensen verschillen echt van mening over het beste model. Maar bij de andere bedrijven lag het niet aan het model. Overal nodig zijn afspraken over wie beslist, welke standaarden gelden en wie het budget heeft."
        }
      ],
      "parts": [
        {
          "id": "models",
          "model": {
            "id": "eng.ot.governance.models",
            "after": 1
          },
          "title": "Drie modellen en governance",
          "teach": [
            "Er zijn grofweg drie modellen. Eén: OT valt onder IT, met een OT-team onder de IT-directeur. Voordeel: één netwerk- en securitybeleid. Risico: te weinig gevoel voor de productie.\n\nTwee: OT blijft bij engineering of de fabrieken, en volgt de IT-standaarden. Drie: een gezamenlijk OT-team met mensen uit beide werelden. Wat beter werkt, verschilt per bedrijf; daarover verschillen vakmensen echt van mening.",
            "Welk model ook: er is governance nodig, de afspraken over wie beslist, welke standaarden gelden en hoe je controleert of ze gevolgd worden. Vaak via een OT-stuurgroep: een vast overleg van IT, OT, productie en onderhoud dat standaarden vaststelt en knopen doorhakt.\n\nVoorbeelden van standaarden: de naamgevingsconventie, netwerkzones, back-up van PLC’s, remote-toegang voor bouwers, en welke leveranciers en producten zijn toegestaan."
          ],
          "why": [
            "Geen enkel model neemt de noodzaak weg om te beslissen wie beslist. Elk heeft winst en kosten, dus de keuze hangt af van grootte, vaardigheden en risico’s van de fabriek, en experts verschillen echt van mening.",
            "Zonder afgesproken regels maakt elke site eigen keuzes, en wat in de ene site werkt, loopt in de andere vast. Een vast overleg met alle partijen stelt gezamenlijke regels vast en beslecht conflicten."
          ],
          "simpler": [
            "Bedrijven in een gedeeld kantoorgebouw kunnen de schoonmaak en de ingang overlaten aan het grootste bedrijf, het gescheiden houden met gezamenlijke regels, of een gezamenlijke commissie vormen. Elke manier werkt alleen als de huurders het erover eens zijn.",
            "Een bewonersvereniging komt regelmatig bijeen om regels af te spreken voor de gedeelde ruimtes: de afvalbakken, het lawaai en de sleutels. De vergadering beslecht geschillen, en de regels staan op papier zodat iedereen ze kan nalezen."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "roles",
          "title": "Rollen in IEC 62443",
          "teach": [
            "De norm IEC 62443 geeft taal voor de rollen. De asseteigenaar (asset owner) is het bedrijf dat de installatie bezit en gebruikt, en blijft eindverantwoordelijk. De productleverancier (product supplier) levert de componenten, zoals PLC’s. De dienstverlener (service provider) bouwt of onderhoudt de installatie, zoals een integrator.\n\nDe beveiliging zelf is een breder onderwerp; de Europese NIS2-regels kunnen ook wettelijke plichten voor industriële bedrijven meebrengen."
          ],
          "why": [
            "Een gedeelde woordenschat voor rollen maakt contracten en plichten duidelijk. De asseteigenaar staat in voor de installatie, hoeveel leveranciers en dienstverleners er ook meedoen."
          ],
          "simpler": [
            "Op een bouwplaats staat de eigenaar van het perceel in voor het hele project, levert de leverancier stenen en balken en bouwt de aannemer. Elk heeft een duidelijke rol, maar de eigenaar blijft aanspreekbaar."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "money",
          "title": "Budget en meetpunten",
          "teach": [
            "Een vaak vergeten deel is geld. OT-systemen gaan jaren mee, dus vervanging komt in pieken. Een levenscyclusbudget (lifecycle budget) spreidt dat: je reserveert elk jaar een deel voor het vervangen van systemen aan het eind van hun leven.\n\nBijvoorbeeld: 120 PLC’s met een levensduur van 15 jaar betekenen ongeveer 8 vervangingen per jaar. Zonder plan komen ze allemaal tegelijk, meestal na een storing.",
            "Wat helpt om voortgang te zien: een paar eenvoudige meetpunten. Het percentage systemen in de assetlijst, het percentage PLC’s met een recente back-up, hoe lang een kritieke patch gemiddeld blijft liggen, en het aantal uitzonderingen op de firewall.\n\nTypische fout: een organisatieplaatje zonder budget en zonder meetpunten. Scherpe vraag: “Wie heeft het budget voor het vervangen van de S7-300’s, en wanneer is dat besloten?”"
          ],
          "why": [
            "OT-systemen worden samen gekocht en slijten samen, dus vervangingen stapelen zich op. Een jaarlijkse reservering maakt van een onverwachte piek een gelijkmatige kost.",
            "Wat je niet meet, kun je niet bijsturen. Enkele eenvoudige cijfers laten zien of de afspraken worden gevolgd en waar het gat zit."
          ],
          "simpler": [
            "Elke maand een beetje sparen voor een nieuwe wasmachine is beter dan een grote rekening betalen op de dag dat de oude kapotgaat. Hetzelfde bedrag verspreid over maanden is makkelijk te dragen, terwijl de plotselinge rekening een schok is.",
            "Een piloot leest een handvol meters af: hoogte, snelheid en brandstof. Die weinige eenvoudige getallen laten zien of de vlucht op koers ligt. Een cockpit vol honderden wijzers zou dat verbergen."
          ],
          "ask": [
            "r3",
            "r4"
          ]
        },
        {
          "id": "case",
          "title": "Drie fabrieken, één directie",
          "example": {
            "kind": "faded",
            "text": "Een groep heeft drie fabrieken. Fabriek A heeft een eigen sterke automatiseringsafdeling. Fabriek B en C hebben elk één technicus voor alles. Centraal is er een IT-afdeling van twaalf mensen zonder OT-kennis. Er lopen samen 90 lijn-pc’s met een levensduur van 6 jaar.\n\nDe directie wil “IT en OT samenbrengen”, maar weet niet hoe.",
            "ask": "Welk model past, en welke drie afspraken regel je eerst?",
            "reveal": "Een gezamenlijk model past goed: een klein centraal OT-team met mensen uit fabriek A en IT, dat standaarden maakt en B en C ondersteunt. De fabrieken blijven verantwoordelijk voor hun eigen lijnen.\n\nEerste afspraken: een OT-stuurgroep met de plantmanagers; drie standaarden, namelijk netwerkzones, back-up van PLC’s en remote-toegang; en een levenscyclusbudget. De 90 pc’s slijten over hun levensduur, dus reserveer elk jaar budget en plan de vervangingen in de bestaande stilstanden, met de bouwers."
          },
          "ask": [
            "r0",
            "c1"
          ]
        }
      ],
      "said": "Wat de plantmanager zegt: “Ik wil best IT-standaarden volgen. Maar dan wil ik ook dat iemand van dat team weet wat een stilstand kost.”",
      "recall": [
        {
          "q": "Een groep met drie fabrieken brengt OT onder bij de centrale IT-afdeling, die geen OT-kennis heeft. Een jaar later is het netwerk op orde, maar de fabrieken mopperen. Welke klacht verwacht je het eerst?",
          "options": [
            "IT-wijzigingen in drukke weken, gepland door mensen die ver van de lijn zitten",
            "Netwerkregels die per fabriek verschillen, omdat IT de fabrieken zelf laat kiezen",
            "Ruzie in één gemengd team over welke van de twee bazen er mag beslissen",
            "Machinebouwers die buiten blijven, omdat de fabrieken geen toegang geven"
          ],
          "answer": "IT-wijzigingen in drukke weken, gepland door mensen die ver van de lijn zitten",
          "hint": "Bedenk wie er nu beslist, en wat die van het dagelijkse werk ziet.",
          "why": "OT onder IT geeft één netwerk- en securitybeleid. Het risico is dat de mensen die beslissen te weinig gevoel voor de productie hebben."
        },
        {
          "q": "In de besturing van jullie fabriek zit een beveiligingslek. Dichten kost een dag stilstand. Het lek kan de productie stilleggen, maar niemand kan er gewond door raken. Wie beslist volgens de norm IEC 62443 of jullie nog een maand wachten?",
          "options": [
            "De fabrikant, want het lek zit in zijn product",
            "De integrator, want hij bouwde het systeem in de fabriek",
            "De fabriek, want zij bezit de installatie",
            "De overheid, want zij stelt de regels vast"
          ],
          "answer": "De fabriek, want zij bezit de installatie",
          "why": "De norm noemt de fabriek de asseteigenaar: zij heeft de schade als het misgaat, dus zij kiest welk risico ze neemt. De fabrikant levert een update en de integrator helpt die plaatsen, maar zij beslissen niet voor de fabriek. Kan er iemand gewond raken, dan is wachten geen keuze: dan stop je."
        },
        {
          hint: 'Een stuurgroep stuurt. Welke van deze vier is sturen en niet zelf uitvoeren?',
          "q": "Een groep met meerdere fabrieken richt een OT-stuurgroep op. Wat is de belangrijkste taak van die stuurgroep?",
          "options": [
            "Samen standaarden vaststellen en knopen doorhakken",
            "De IT-directeur adviseren, die daarna de standaarden vaststelt",
            "De nieuwe machines voor de fabrieken inkopen",
            "De OT-projecten in de fabrieken uitvoeren en opleveren"
          ],
          "answer": "Samen standaarden vaststellen en knopen doorhakken",
          "why": "IT, OT, productie en onderhoud willen soms iets anders, bijvoorbeeld wie er op afstand mag inloggen. Zonder gezamenlijk overleg beslist elke fabriek voor zichzelf of blijft het liggen. De projecten zelf en het inkopen doen de fabrieken; de stuurgroep zorgt dat ze dezelfde regels volgen."
        },
        {
          "q": "Een fabriek vervangt oude besturingen en lijn-pc’s pas als ze kapotgaan, en zoekt dan geld bij een lopend project. De technisch manager wil elk jaar een vast bedrag opzijzetten. Wat is zijn beste argument?",
          "options": [
            "Dan worden de systemen vast na tien jaar vervangen",
            "Nu komt de rekening ineens, en vaak midden in een storing",
            "Dan kunnen de systemen in één grote ronde vervangen worden",
            "Nu betaalt de fabriek dubbel voor de licenties van de software"
          ],
          "answer": "Nu komt de rekening ineens, en vaak midden in een storing",
          "why": "Deze systemen gaan lang mee, dus jaren kost het niets en dan ineens veel. Komt dat bij een storing, dan betaal je ook spoedkosten en stilstand. Met een jaarlijks bedrag, een levenscyclusbudget, kies je zelf het moment. Vast na tien jaar vervangen hoeft niet: het ene systeem slijt sneller dan het andere."
        },
        {
          "q": "Een stuurgroep sprak af dat elke besturing (PLC) in de fabriek een recente reservekopie van haar programma heeft. Een half jaar later wil de groep zien of dat gebeurt. Welk cijfer vraag je op?",
          "options": [
            "Het percentage PLC’s met een kopie van deze maand",
            "Het aantal kopieën dat er deze maand is gemaakt",
            "Het percentage technici dat de instructie heeft gehad",
            "Het percentage PLC’s met de software voor kopieën"
          ],
          "answer": "Het percentage PLC’s met een kopie van deze maand",
          "why": "De afspraak gaat over elke PLC, dus je wilt weten welk deel eraan voldoet. Een groot aantal kopieën kan van steeds dezelfde paar PLC’s komen. Instructie en software zijn nodig om te beginnen, maar tonen activiteit en niet het resultaat. Juist de PLC zonder kopie bezorgt je na een storing lange stilstand."
        }
      ],
      "practice": [
        {
          "q": "Een OT-stuurgroep stelt standaarden vast voor een groep fabrieken. Welke van deze horen daarbij? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De naamgevingsconventie",
            "De kleur van de HMI-schermen in een fabriek",
            "Netwerkzones",
            "Back-ups van PLC’s",
            "Remote-toegang voor bouwers"
          ],
          "answers": [
            "De naamgevingsconventie",
            "Netwerkzones",
            "Back-ups van PLC’s",
            "Remote-toegang voor bouwers"
          ],
          "why": "De vraag is steeds: hebben de fabrieken er last van als ieder het anders doet? Bij namen wel, want dan kun je cijfers niet vergelijken. Bij netwerkzones, back-ups en inloggen op afstand ook, want één zwakke fabriek is een ingang voor de rest. De kleur van een scherm in één fabriek raakt de andere niet."
        },
        {
          "q": "Een groep fabrieken wil de computers en besturingen op de vloer (OT) overal op dezelfde manier beheren. In het plan staan drie termen. Wat betekent elke term?",
          "kind": "match",
          "pairs": [
            [
              "Governance",
              "Afspraken over wie beslist, welke standaarden gelden en hoe je dat controleert"
            ],
            [
              "OT-stuurgroep",
              "Een vast overleg van IT, OT, productie en onderhoud"
            ],
            [
              "Levenscyclusbudget",
              "Een jaarlijkse reservering om systemen aan het eind van hun leven te vervangen"
            ]
          ],
          "why": "Zonder governance kiest elke fabriek iets anders en voelt niemand zich verantwoordelijk. De stuurgroep is de plek waar IT, OT, productie en onderhoud die afspraken samen maken. Het budget zorgt dat een afspraak als “vervangen voor het kapotgaat” ook betaald kan worden."
        }
      ],
      "situation": {
        "scene": "De CFO van een voedingsgroep vraagt: “IT wil een OT-team van vier mensen, engineering wil het zelf doen. Wat moet ik kiezen?” Er is volgende week een besluit nodig.",
        "ask": "Wat adviseer je, en waar baseer je dat op?",
        "model": "Ik zou niet eerst de lijn kiezen, maar de taken en afspraken. Welke standaarden willen we, zoals netwerkzones, back-ups en remote-toegang, wie stelt ze vast en wie controleert? Dan zie je welk team welke kennis nodig heeft. Vaak werkt een klein gezamenlijk team met mensen uit beide werelden, met een OT-stuurgroep en een levenscyclusbudget. Ik stel voor dat besluit te nemen met drie meetpunten, zodat je over een jaar ziet of het werkt.",
        "rubric": [
          "Begint bij taken en standaarden, niet bij de lijn",
          "Noemt stuurgroep en levenscyclusbudget",
          "Stelt meetpunten voor om het resultaat te volgen"
        ]
      },
      "sayIt": "Leg een CFO in 60 seconden uit hoe je IT/OT-convergentie organiseert en waarom budget daar onderdeel van is.",
      "terms": [
        {
          "term": "Governance",
          "def": "De afspraken over wie beslist, welke standaarden gelden en hoe je controleert of ze gevolgd worden."
        },
        {
          "term": "OT-stuurgroep",
          "def": "Vast overleg van IT, OT, productie en onderhoud dat standaarden vaststelt en knopen doorhakt."
        },
        {
          "term": "Asseteigenaar",
          "def": "Asset owner (IEC 62443): het bedrijf dat de installatie bezit en gebruikt, en eindverantwoordelijk blijft."
        },
        {
          "term": "Productleverancier",
          "def": "Product supplier (IEC 62443): levert componenten zoals PLC’s en switches."
        },
        {
          "term": "Dienstverlener",
          "def": "Service provider (IEC 62443): bouwt of onderhoudt de installatie, zoals een integrator."
        },
        {
          "term": "Levenscyclusbudget",
          "def": "Jaarlijkse reservering om systemen aan het eind van hun leven te vervangen."
        }
      ]
    }
  ]
};
