// eng.itbasics (NL): IT-fundamenten, in 4 onderwerpen × 4 niveaus: netwerken, servers en cloud, databases en SQL, software en API’s.
export default {
  "lessons": [
    {
      "id": "eng.itbasics.ipaddress",
      "gist": "Een subnet is een blok adressen; verkeer naar een ander subnet gaat via een router, en DNS vertaalt namen naar IP-adressen.",
      "title": "IP-adressen, LAN en DNS",
      "pre": [
        {
          "q": "In jullie fabriek zitten apparaten in hetzelfde deelnetwerk als de eerste drie getallen van hun adres gelijk zijn. Het scherm bij lijn 4 heeft adres 10.20.5.40, de server 10.20.8.12. Beide hangen in dezelfde netwerkkast. Kunnen ze elkaar zonder meer bereiken?",
          "options": [
            "Ja, want ze hangen allebei in dezelfde netwerkkast en dus aan dezelfde switch",
            "Ja, want adressen die met 10 beginnen horen allemaal bij één groot netwerk",
            "Waarschijnlijk niet: er moet een router tussen, want het derde getal verschilt",
            "Ja, want het zijn allebei privé-adressen en die vinden elkaar vanzelf"
          ],
          "answer": "Waarschijnlijk niet: er moet een router tussen, want het derde getal verschilt",
          "why": "Het derde getal is 5 bij het scherm en 8 bij de server, dus ze zitten in twee deelnetwerken (subnetten). Verkeer van het ene subnet naar het andere loopt via een router of firewall. De kast zegt alleen waar de kabels liggen, niet in welk subnet een apparaat zit."
        }
      ],
      "parts": [
        {
          "id": "subnet",
          "title": "Adressen en subnetten",
          "teach": [
            "Elk apparaat op een netwerk heeft een IP-adres (Internet Protocol address): een nummer als 10.20.5.40, vier getallen van 0 tot 255. Het werkt als een huisnummer: berichten (packets) worden naar dat adres gestuurd.\n\nIn fabrieken zie je bijna altijd adressen die beginnen met 10, met 172.16 tot 172.31, of met 192.168. Dat zijn privé-adressen (private addresses) uit de standaard RFC 1918: ze werken binnen het eigen netwerk, niet op internet.",
            "Een LAN (local area network) is het netwerk binnen één gebouw of terrein: kabels, switches en wifi. Een switch is het kastje met veel netwerkpoorten dat apparaten in hetzelfde LAN met elkaar verbindt.\n\nEen subnet is een blok adressen dat bij elkaar hoort. 10.20.5.0/24 betekent: de eerste drie getallen liggen vast, het laatste varieert. Dat zijn 256 adressen, waarvan 254 bruikbaar voor apparaten; het eerste en het laatste zijn gereserveerd."
          ],
          "why": [
            "Een bericht moet precies weten waar het heen moet, dus elk apparaat krijgt een eigen nummer. Privéadressen worden niet op internet doorgegeven, daarom mag elk bedrijf dezelfde nummers in het eigen netwerk gebruiken.",
            "Een switch geeft verkeer alleen door tussen apparaten in hetzelfde netwerk. Een subnet is zo’n afgesproken groep, herkenbaar aan de vaste getallen voorin het adres."
          ],
          "simpler": [
            "Denk aan een camping waar elke staanplaats een nummer heeft. Een pakketbezorger zoekt dat nummer op en weet meteen waar het pakket heen moet. Een IP-adres doet hetzelfde voor een bericht: het nummer zegt waar het afgeleverd wordt.",
            "Denk aan de postcode van een straat: alle woningen daar beginnen met dezelfde cijfers. Wie dezelfde postcode heeft, woont in dezelfde wijk en loopt zo bij elkaar binnen. Een subnet werkt ook zo: de getallen voorin laten zien welke apparaten bij elkaar horen."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "router",
          "title": "De router ertussen",
          "teach": [
            "Een router verbindt subnetten met elkaar en met internet. Wil een pc in 10.20.5.0/24 een server in 10.20.8.0/24 bereiken, dan gaat het verkeer via de router: de standaardgateway (default gateway) van die pc.\n\nIn fabrieken is die router vaak een firewall, of een zware switch die ook routeert. Hoor je “ik kom er niet bij”, dan is de eerste vraag: zitten ze in hetzelfde subnet, en zo niet, mag het verkeer ertussen door?"
          ],
          "why": [
            "Een apparaat kent alleen de adressen in het eigen subnet. Voor al het andere geeft het verkeer af aan de router, de standaardgateway, die de weg naar andere subnetten weet."
          ],
          "simpler": [
            "Denk aan een school met een conciërge. Leerlingen in hetzelfde lokaal praten gewoon met elkaar. Moet een bericht naar een ander gebouw, dan geeft de conciërge het door, want die kent de weg."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "dns",
          "title": "DNS: namen en nummers",
          "teach": [
            "Mensen onthouden geen nummers. DNS (Domain Name System) is het telefoonboek van het netwerk: het vertaalt een naam als historian01.fabriek.local naar een IP-adres.\n\nWerkt een koppeling op het nummer maar niet op de naam, dan is het vaak een DNS-probleem. Verhuist een server naar een nieuw adres, dan hoeft alleen het DNS-record aangepast te worden, mits alle systemen de naam gebruiken. Hard ingevulde adressen in machines zijn een klassieke valkuil bij een verhuizing."
          ],
          "why": [
            "Mensen onthouden namen veel makkelijker dan nummers, en een nummer kan veranderen terwijl de naam hetzelfde blijft. DNS houdt de koppeling tussen naam en nummer op een centrale plek bij."
          ],
          "simpler": [
            "Denk aan de contactenlijst op je telefoon. Je tikt op een naam en de telefoon zoekt zelf het nummer erbij. Verandert het nummer, dan pas je de lijst aan en alle gesprekken lukken weer."
          ],
          "ask": [
            "r1",
            "r3"
          ]
        },
        {
          "id": "floor",
          "title": "Wat je op de vloer ziet",
          "teach": [
            "Wat je op de vloer ziet: een netwerkkast met knipperende switches en soms een sticker met het adres op een machine. Een PLC (de industriële computer die een machine bestuurt) heeft meestal een vast adres (static IP); laptops krijgen er automatisch een van een DHCP-server. Een DHCP-server is een server die adressen uitdeelt.\n\nScherpe vraag aan IT: “Is er een overzicht van welke subnetten er in de fabriek zijn en wat waar hangt?” Het antwoord zegt veel over hoe volwassen het netwerkbeheer is."
          ],
          "why": [
            "Een machine moet steeds op dezelfde plek te vinden zijn, dus die krijgt een vast adres. Een laptop komt en gaat, dus die krijgt bij het aansluiten automatisch een vrij adres."
          ],
          "simpler": [
            "Denk aan een hotel. Wie er woont, heeft een vaste kamer. Een gast krijgt bij de receptie een kamer die vrij is. Apparaten in de fabriek werken zo: sommige krijgen een vast adres, andere een adres dat vrij is."
          ],
          "example": {
            "kind": "worked",
            "text": "Je wilt dat de MES-terminal bij lijn 4 (10.20.5.40, subnet 10.20.5.0/24) stilstanddata ophaalt uit de historian, een database die machinewaarden met tijdstempel opslaat, op 10.20.8.12.\n\nStap 1: zelfde subnet? Nee: bij /24 moeten de eerste drie getallen gelijk zijn, en het derde is 5 tegen 8. Stap 2: het verkeer gaat dus via de router of firewall. Stap 3: IT moet daar verkeer van de terminal naar de historian toestaan. Stap 4: zet in de configuratie de naam historian01.fabriek.local, niet het nummer, zodat de koppeling een serververhuizing overleeft."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat IT zegt: “Die terminal zit in een ander subnet dan de historian, dus het loopt via de firewall. Wie heeft die regel aangevraagd?”",
      "recall": [
        {
          "q": "Een machinebouwer wil vanaf zijn eigen kantoor, over het gewone internet, in jullie vulmachine meekijken. De vulmachine heeft adres 192.168.10.40. Zijn monteur vraagt of dat adres intypen genoeg is. Wat antwoord je?",
          "options": [
            "Ja: de switch naast de vulmachine stuurt berichten van buiten door naar dat nummer",
            "Nee: zulke nummers horen binnen jullie bedrijf en leiden op internet nergens heen",
            "Nee: zijn laptop heeft eerst een nummer nodig dat ook met 192.168.10 begint",
            "Ja: een apparaatnummer is uniek, dus ook van ver weg kom je er via internet bij"
          ],
          "answer": "Nee: zulke nummers horen binnen jullie bedrijf en leiden op internet nergens heen",
          "hint": "Kijk waarmee het adres begint en waar zijn computer staat.",
          "why": "Adressen die met 192.168 beginnen zijn privé: ze werken binnen het bedrijfsnetwerk, niet op internet. Veel bedrijven gebruiken dezelfde nummers, dus een bezoeker van buiten heeft een andere, beveiligde ingang nodig."
        },
        {
          hint: 'Met het nummer lukt het wel. Wat werkt er dus al, en welke stap blijft er over?',
          "q": "Een programma opent als je het nummer van de server intikt, zijn IP-adres. Met de naam van de server lukt het niet. Waar zoek je de fout het eerst?",
          "options": [
            "Bij DNS, het adresboek van het netwerk",
            "Bij DHCP, dat nummers uitdeelt in het netwerk",
            "Bij de firewall, die verkeer kan tegenhouden",
            "Bij de server, die misschien is uitgevallen"
          ],
          "answer": "Bij DNS, het adresboek van het netwerk",
          "why": "Met het nummer werkt het, dus de server staat aan en het verkeer komt erdoor. Alleen de stap van naam naar nummer gaat mis. Die doet DNS, net als de contacten in je telefoon. Krijgt een server een nieuw nummer, dan pas je dat daar aan. DHCP geeft nummers aan apparaten, maar zoekt geen namen op."
        },
        {
          "q": "Een apparaat heeft adres 10.20.5.17/24, een ander 10.20.6.10/24. De /24 betekent dat de eerste drie getallen aangeven in welk deelnetwerk een apparaat zit. Wat is nodig om de twee met elkaar te laten praten?",
          "options": [
            "Een router of firewall die het verkeer doorlaat",
            "Niets, want beide adressen beginnen met 10 en zitten dus in hetzelfde deelnetwerk",
            "Een snellere switch met meer poorten in de netwerkkast",
            "Een naam voor beide apparaten, zodat ze elkaars adres kunnen opzoeken"
          ],
          "answer": "Een router of firewall die het verkeer doorlaat",
          "why": "De eerste drie getallen zijn 10.20.5 en 10.20.6, dus de apparaten zitten in twee deelnetwerken (subnetten). Een router of firewall brengt verkeer van het ene naar het andere subnet. Een snellere switch helpt niet: die verbindt apparaten binnen één deelnetwerk."
        },
        {
          "q": "In de instellingen van een machine staat het IP-adres van een server ingetypt, niet de naam van die server. Waarom is dat een risico?",
          "options": [
            "Het netwerk wordt er merkbaar trager van bij veel verkeer",
            "De koppeling werkt niet meer na een firmware-update van de machine",
            "Het adres is vanaf internet zichtbaar voor iedereen die zoekt",
            "De verbinding stopt ongemerkt als de server een nieuw adres krijgt"
          ],
          "answer": "De verbinding stopt ongemerkt als de server een nieuw adres krijgt",
          "why": "Met een naam pas je bij een verhuizing alleen het DNS-record aan. Met een hard adres moet je elke machine langs, en je vergeet er altijd één."
        },
        {
          "q": "Een laptop in de fabriek kan de besturing van een machine (PLC) niet vinden op het netwerk. Je kijkt mee met IT. Welke opmerkingen kloppen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "“Met het adres 10.20.5.17 vind je de machine ook vanaf thuis”",
            "“De PLC heeft meestal een vast adres, zodat anderen hem terugvinden”",
            "“Ze zitten in dezelfde netwerkkast, dus in hetzelfde deelnetwerk”",
            "“De laptop kreeg zijn adres vanzelf van een server”",
            "“Een lijst van de deelnetwerken helpt: dan zie je wat waar hangt”"
          ],
          "answers": [
            "“De PLC heeft meestal een vast adres, zodat anderen hem terugvinden”",
            "“De laptop kreeg zijn adres vanzelf van een server”",
            "“Een lijst van de deelnetwerken helpt: dan zie je wat waar hangt”"
          ],
          "why": "Adressen die met 10 beginnen zijn privéadressen: die werken niet op internet. Een laptop komt en gaat en krijgt een adres van een DHCP-server; een PLC houdt het zijne. In één kast kunnen kabels van verschillende deelnetwerken (subnetten) zitten, dus kijk naar het adres en niet naar de kast."
        }
      ],
      "practice": [
        {
          "q": "Laptops, machines en servers praten met elkaar over een netwerk. Wat doet elk van deze?",
          "kind": "match",
          "pairs": [
            [
              "Switch",
              "Verbindt apparaten binnen hetzelfde lokale netwerk"
            ],
            [
              "Router",
              "Verbindt deelnetwerken (subnetten) met elkaar en met internet"
            ],
            [
              "DNS",
              "Vertaalt een naam naar een IP-adres"
            ],
            [
              "DHCP-server",
              "Deelt laptops automatisch een adres uit"
            ]
          ],
          "why": "De switch is het verdeelpunt in één deel van het netwerk. Moet het verkeer naar een ander deel of naar internet, dan wijst de router de weg. Mensen onthouden namen en computers nummers, dus DNS vertaalt. En dankzij DHCP hoeft niemand op elke laptop zelf een adres in te typen."
        }
      ],
      "situation": {
        "scene": "Bij een voedingsmiddelenfabriek klaagt de productieleider dat het nieuwe OEE-dashboard (OEE: overall equipment effectiveness, het percentage echt productieve tijd) voor lijn 2 leeg blijft. De leverancier zegt: “Aan onze kant werkt alles, het is een netwerkding.”",
        "ask": "Wat vraag je aan IT en aan de leverancier om dit snel uit de lucht te krijgen?",
        "model": "Welke IP-adressen hebben de dataverzamelaar bij lijn 2 en de dashboardserver, en zitten ze in hetzelfde subnet? Zo niet: staat er op de firewall een regel die dat verkeer toestaat? En gebruikt de koppeling een servernaam of een hard adres, en lost die naam goed op via DNS? Dan weten we binnen een uur of het netwerk, de firewall of de software is.",
        "rubric": [
          "Vraagt naar de adressen en of ze in hetzelfde subnet zitten",
          "Denkt aan de router of firewall ertussen",
          "Controleert of de koppeling een naam gebruikt en DNS werkt"
        ]
      },
      "sayIt": "Leg een productieleider in 60 seconden uit wat een IP-adres, een subnet en DNS zijn, met de fabriek als voorbeeld.",
      "terms": [
        {
          "term": "IP-adres",
          "def": "Het nummer van een apparaat op een netwerk, zoals 10.20.5.40, waarnaar berichten worden gestuurd."
        },
        {
          "term": "LAN",
          "def": "Local area network: het netwerk binnen één gebouw of terrein."
        },
        {
          "term": "Switch",
          "def": "Netwerkkastje met veel poorten dat apparaten binnen hetzelfde LAN verbindt."
        },
        {
          "term": "Subnet",
          "def": "Een blok adressen dat bij elkaar hoort, zoals 10.20.5.0/24 met 254 bruikbare adressen."
        },
        {
          "term": "Router",
          "def": "Apparaat dat verkeer tussen subnetten, en naar internet, doorstuurt."
        },
        {
          "term": "DNS",
          "def": "Domain Name System: vertaalt een naam als historian01.fabriek.local naar een IP-adres."
        }
      ]
    },
    {
      "id": "eng.itbasics.vlan",
      "gist": "Een VLAN splitst één fysiek netwerk in gescheiden netwerken; een firewall laat met default deny alleen toe wat een regel expliciet toestaat.",
      "title": "VLAN’s, firewalls en poorten",
      "pre": [
        {
          "q": "IT zegt over een nieuwe koppeling: “De firewall staat op default deny.” Wat betekent dat?",
          "options": [
            "Wat niet expliciet in een regel is verboden, mag erdoor",
            "Niets mag erdoor, behalve wat expliciet is toegestaan",
            "De firewall staat tijdelijk uit voor gepland onderhoud",
            "Verkeer naar internet wordt tegengehouden, intern gaat het vrij"
          ],
          "answer": "Niets mag erdoor, behalve wat expliciet is toegestaan",
          "why": "Default deny betekent standaard weigeren. Vergeet iemand een regel, dan werkt een koppeling niet en merk je dat meteen. Andersom, met alles open, merk je een vergeten regel pas als er iemand binnen is. Voor de nieuwe koppeling moet je dus een eigen regel aanvragen."
        }
      ],
      "parts": [
        {
          "id": "vlan",
          "title": "Wat een VLAN doet",
          "teach": [
            "Een VLAN (virtual LAN) knipt één fysiek netwerk op in meerdere gescheiden netwerken. Dezelfde switch kan poort 1 tot 12 in het kantoor-VLAN zetten en poort 13 tot 24 in het productie-VLAN. Apparaten in verschillende VLAN’s zien elkaar dan niet, alsof er twee aparte kasten staan.\n\nDe standaard heet IEEE 802.1Q. Een VLAN-nummer is 12 bits, dus er zijn er in theorie 4.094 bruikbaar. Meestal hoort bij elk VLAN één subnet."
          ],
          "why": [
            "Een switch beslist per poort in welk netwerk een apparaat zit. Poorten in verschillende VLAN’s tellen als aparte netwerken, dus verkeer ertussen loopt alleen via een router of firewall."
          ],
          "simpler": [
            "Denk aan een grote zaal die met wanden in aparte vergaderruimtes wordt verdeeld. De zaal blijft hetzelfde, maar wie in een ruimte zit, hoort de andere ruimtes niet."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "firewall",
          "title": "Firewall, regel en poort",
          "teach": [
            "Een firewall is een apparaat dat verkeer tussen netwerken tegenhoudt of doorlaat, volgens regels. Een firewallregel zegt: van welk adres, naar welk adres, via welke poort, toestaan of weigeren.\n\nDe gangbare veilige instelling is default deny: alles is verboden, behalve wat een regel expliciet toestaat. Daarom werkt een nieuwe koppeling vaak pas als iemand een regel heeft aangevraagd, en dat kost bij veel bedrijven dagen tot weken.",
            "Een poort (port) is een nummer dat aangeeft welke dienst op een server je wilt bereiken, zoals een deurnummer in een flatgebouw. Een paar die je in de fabriek hoort: 443 voor beveiligd webverkeer (HTTPS), 1433 voor een Microsoft SQL Server-database, 502 voor Modbus TCP (een oud, eenvoudig machineprotocol) en 4840 voor OPC UA (een moderne standaard voor machinedata).\n\nVraagt een leverancier “zet alle poorten open”, dan is dat een rood signaal."
          ],
          "why": [
            "Een firewall zit op de grens tussen netwerken en kijkt bij elk bericht of een regel het toestaat. Bij default deny blijft alles dicht tot iemand een reden en een regel aanlevert, zodat een gat niet per ongeluk ontstaat.",
            "Op een server draaien meerdere diensten tegelijk. Het poortnummer zegt welke dienst een bericht moet hebben, daarom bepaalt een firewallregel per poort wat erdoor mag."
          ],
          "simpler": [
            "Denk aan de toegang tot een festivalterrein. Een controleur heeft een lijst. Wie niet op de lijst staat, komt er niet in, hoe vriendelijk iemand ook kijkt.",
            "Denk aan een ziekenhuis met veel afdelingen achter dezelfde ingang. Het afdelingsnummer zegt waar je moet zijn: de ene afdeling is open voor bezoek, de andere niet."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "request",
          "title": "Een goede regelaanvraag",
          "teach": [
            "Een goede regelaanvraag is concreet: “Van de MES-terminal 10.20.5.40 naar de historian 10.20.8.12, poort 1433, alleen lezen, voor de OEE-rapportage, eigenaar: productie-IT.” Zo kan het netwerkteam het risico beoordelen en de regel later weer opruimen.\n\nVage aanvragen (“MES moet bij de historian kunnen”) blijven liggen of worden te ruim ingesteld. Te ruime regels blijven vaak jaren staan, omdat niemand meer weet waarvoor ze dienen."
          ],
          "why": [
            "Wie een regel moet beoordelen, moet het risico kunnen inschatten en de regel later kunnen opruimen. Dat lukt alleen als vastligt wie, wat, waarheen en waarvoor."
          ],
          "simpler": [
            "Denk aan een aanvraag voor een kapvergunning. Je schrijft niet dat je een boom wilt omhakken, maar noemt welke boom, waar die staat, waarom en wie verantwoordelijk is."
          ],
          "ask": [
            "r2",
            "r4"
          ]
        },
        {
          "id": "paper",
          "title": "Scheiding alleen op papier",
          "teach": [
            "Wat experts bespreken: hoe fijn je VLAN’s maakt. Eén VLAN per lijn begrenst de schade als er iets misgaat, maar elke koppeling tussen lijnen vraagt dan regels en beheer.\n\nTypische fout: het productie-VLAN bestaat, maar de firewall ertussen heeft een regel “alles naar alles”. Dan is de scheiding alleen op papier. Scherpe vraag: “Hoeveel regels staan er tussen kantoor en productie, en wanneer zijn ze voor het laatst nagelopen?”"
          ],
          "why": [
            "Een regel van alles naar alles laat elk bericht door, ook dat van een besmette pc. Zo’n regel maakt de scheiding tussen de VLAN’s waardeloos."
          ],
          "simpler": [
            "Denk aan een dijk met een gat erin. De dijk staat er wel, maar het water komt er toch doorheen. Zo’n firewallregel doet hetzelfde met de scheiding tussen netwerken."
          ],
          "example": {
            "kind": "worked",
            "text": "Een nieuw MES moet elke minuut tellerstanden lezen uit de historian en ’s nachts orders ophalen uit het ERP (het bedrijfssysteem voor orders, voorraad en kosten).\n\nStap 1: welke systemen, in welk VLAN? MES-server en historian in het productie-VLAN, ERP in het datacenter-VLAN. Stap 2: MES naar historian zit in hetzelfde VLAN: geen firewallregel nodig. Stap 3: MES naar ERP gaat door de firewall: één regel, van MES-server naar ERP-server, poort 443, alleen die richting. Stap 4: vraag de regel aan met doel en eigenaar, en plan er twee weken doorlooptijd voor in."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "Wat IT zegt: “Geef me bron, bestemming, poort en een eigenaar, dan zet ik de regel open. ‘Alles open voor de leverancier’ doe ik niet.”",
      "recall": [
        {
          hint: 'De V staat voor virtueel: de scheiding maak je niet door nieuwe kabels te trekken. Wat kan er dan veranderen?',
          "q": "Kantoor en productie hangen aan dezelfde kabels en switches. IT zet ze elk in een eigen VLAN. Wat verandert er daardoor?",
          "options": [
            "Het verkeer over de kabels is nu versleuteld",
            "De productie heeft nu een beveiligde lijn met internet",
            "De servers van kantoor zijn nu op naam te vinden",
            "Het zijn nu gescheiden netwerken op dezelfde kabels"
          ],
          "answer": "Het zijn nu gescheiden netwerken op dezelfde kabels",
          "why": "Kantoor en productie kunnen zo dezelfde kabels en switches gebruiken en elkaar toch niet zomaar bereiken. Je hoeft dus geen tweede netwerk te kopen. Namen vertalen doet DNS, en versleutelen doet een VLAN niet: het scheidt alleen."
        },
        {
          "q": "Een leverancier zet een server neer die met jullie machines praat. Hij vraagt: “Zet voor onze server alle poorten open naar het productienetwerk.” Een poort is een genummerde ingang voor één soort verkeer. Wat is de beste reactie?",
          "options": [
            "Vragen welke poorten nodig zijn en in welke richting, en alleen die openen",
            "Akkoord, het is maar voor de opstartfase en daarna gaat het weer dicht",
            "Akkoord, mits de leverancier eerst een geheimhoudingsverklaring tekent",
            "Weigeren: leveranciers mogen nooit in het productienetwerk komen"
          ],
          "answer": "Vragen welke poorten nodig zijn en in welke richting, en alleen die openen",
          "why": "Elke open poort is een ingang die ook een indringer kan gebruiken, dus je opent alleen wat de server echt nodig heeft. “Tijdelijk alles open” klinkt redelijk voor de opstart, maar niemand voelt zich daarna verantwoordelijk om het te sluiten, en zo blijft het vaak jaren staan."
        },
        {
          "q": "Iemand vraagt je in de firewall poort 4840 te openen naar een database. In jullie lijst hoort 1433 bij die database, en 4840 bij het uitwisselen van data met machines (OPC UA). Wat doe je?",
          "options": [
            "Poort 4840 openen, want die poort staat op jullie lijst",
            "Vragen of hij de database of een machine nodig heeft",
            "Poort 1433 openen, want die hoort bij de database",
            "Allebei de poorten openen, dan werkt het zeker"
          ],
          "answer": "Vragen of hij de database of een machine nodig heeft",
          "why": "Poort en doel passen niet bij elkaar, en je weet niet welke van de twee de vergissing is. Open je 4840, dan geeft de database geen antwoord. Open je 1433, dan gok je dat hij de database bedoelt. En met allebei staat er een ingang open die niemand nodig heeft."
        },
        {
          "q": "Kantoor en productie zijn in aparte virtuele netwerken (VLAN’s) gezet. De firewall ertussen heeft als regel dat alles van alles naar alles mag. Wat betekent dat?",
          "options": [
            "Het verkeer wordt daardoor streng gecontroleerd door de firewall",
            "Het productie-VLAN krijgt daardoor voorrang op het kantoorverkeer",
            "De scheiding tussen de twee bestaat daardoor alleen op papier",
            "Het verkeer tussen kantoor en productie wordt daardoor versleuteld"
          ],
          "answer": "De scheiding tussen de twee bestaat daardoor alleen op papier",
          "why": "Een VLAN trekt een grens, maar de firewall bepaalt wie eroverheen mag. Mag alles, dan komt een virus van een kantoor-pc net zo makkelijk bij de machines als zonder VLAN’s. Op de tekening zie je twee netwerken, in de praktijk is het er één."
        },
        {
          "q": "Een machine moet gegevens naar het MES (het productiesysteem) sturen, maar de firewall houdt dat tegen. Jij vraagt een nieuwe regel aan. Wat zet je in de aanvraag? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het merk en type van de firewall",
            "Van welk adres naar welk adres het verkeer gaat",
            "De naam van het bedrijf dat de koppeling bouwt",
            "Welke poort het verkeer gebruikt",
            "Waarvoor de regel is en wie de eigenaar is",
            "Of de regel mag lezen of ook mag schrijven"
          ],
          "answers": [
            "Van welk adres naar welk adres het verkeer gaat",
            "Welke poort het verkeer gebruikt",
            "Waarvoor de regel is en wie de eigenaar is",
            "Of de regel mag lezen of ook mag schrijven"
          ],
          "why": "Het netwerkteam moet weten welk verkeer erdoor mag: van wie, naar wie, via welke poort, en of er ook iets veranderd mag worden. Het doel en de eigenaar zijn voor later: verdwijnt de koppeling, dan weet iemand of de regel weg kan. Het merk van de firewall verandert daar niets aan."
        }
      ],
      "practice": [
        {
          "q": "Een server gebruikt voor elk soort verkeer een eigen nummer, een poort. Je leest vier poortnummers in een firewallregel. Welk verkeer hoort daar meestal bij?",
          "kind": "match",
          "pairs": [
            [
              "443",
              "Een beveiligde website openen (HTTPS)"
            ],
            [
              "1433",
              "Gegevens opvragen uit een Microsoft-database (SQL Server)"
            ],
            [
              "502",
              "Een machine uitlezen met een eenvoudig, ouder protocol (Modbus TCP)"
            ],
            [
              "4840",
              "Een machine uitlezen met een nieuwere, beveiligbare standaard (OPC UA)"
            ]
          ],
          "why": "Aan het poortnummer zie je waar een firewallregel voor bedoeld is. Staat er 502, dan kan iemand met een machine praten; bij 443 gaat het om webverkeer. Een beheerder kan een ander nummer instellen, dus vraag het na als poort en doel niet bij elkaar passen."
        }
      ],
      "situation": {
        "scene": "Je begeleidt een project voor een nieuw stilstandregistratiesysteem bij een metaalbedrijf. De leverancier wil volgende week live, maar de firewallregel is nog niet aangevraagd. Het netwerkteam rekent met tien werkdagen doorlooptijd.",
        "ask": "Wat doe je, en wat vraag je de leverancier vandaag nog aan te leveren?",
        "model": "Ik vraag de leverancier vandaag om per verbinding de bron, de bestemming, de poort en de richting, en wat er over die verbinding gaat. Daarmee dien ik nog vandaag één concrete aanvraag in, met het doel en een eigenaar. Ik bespreek met het netwerkteam of een deel eerder kan, en ik zet de go-live in de planning op na de regel, niet ervoor.",
        "rubric": [
          "Vraagt bron, bestemming, poort en richting per verbinding",
          "Dient een concrete aanvraag in met doel en eigenaar",
          "Past de planning aan aan de doorlooptijd van de regel"
        ]
      },
      "sayIt": "Leg een leverancier in 60 seconden uit waarom “zet alle poorten open” niet gebeurt, en wat je wel van de leverancier nodig hebt.",
      "terms": [
        {
          "term": "VLAN",
          "def": "Virtual LAN: een apart netwerk binnen dezelfde switches, gescheiden van de andere VLAN’s."
        },
        {
          "term": "Firewall",
          "def": "Apparaat dat verkeer tussen netwerken doorlaat of tegenhoudt volgens regels."
        },
        {
          "term": "Firewallregel",
          "def": "Een regel met bron, bestemming, poort en toestaan of weigeren."
        },
        {
          "term": "Default deny",
          "def": "Instelling waarbij alles verboden is, behalve wat een regel expliciet toestaat."
        },
        {
          "term": "Poort",
          "def": "Nummer dat aangeeft welke dienst op een server je bereikt, zoals 443 voor HTTPS of 4840 voor OPC UA; op een switch een aansluiting voor een kabel."
        }
      ]
    },
    {
      "id": "eng.itbasics.segment",
      "gist": "OT is vaak lastig te patchen, dus bescherm je het vooral door segmentatie: kantoor praat via een DMZ met productie, nooit direct met machines.",
      "title": "Waarom het OT-netwerk apart staat",
      "pre": [
        {
          "q": "Op kantoor is een gestolen bestand vaak het ergste wat een hacker kan aanrichten. In de fabriek hangen machines aan het netwerk. Wat is daar meestal het ergste?",
          "options": [
            "Dat een hacker de recepten aan een concurrent geeft",
            "Dat een machine stilvalt of onverwacht beweegt",
            "Dat kantoor een dag geen cijfers van de lijn krijgt",
            "Dat de meetgegevens van de fabriek verdwijnen"
          ],
          "answer": "Dat een machine stilvalt of onverwacht beweegt",
          "why": "Beweegt een machine onverwacht, dan kan iemand gewond raken. Staat de lijn stil, dan kost dat elk uur geld. Daarom gaan op de vloer veiligheid en doordraaien voor. Gestolen recepten en verdwenen metingen zijn ook schade, maar daar raakt niemand door gewond en de lijn kan door."
        }
      ],
      "parts": [
        {
          "id": "itot",
          "title": "IT en OT verschillen",
          "teach": [
            "IT (information technology) is kantoor: e-mail, ERP, laptops. OT (operational technology) is de techniek die fysieke processen bestuurt: PLC’s, robots, bedieningsschermen (HMI), SCADA (het systeem dat een hele installatie bewaakt en bedient).\n\nDe prioriteiten verschillen. IT zet vertrouwelijkheid vaak voorop. OT zet beschikbaarheid en veiligheid voorop: een PLC die stilvalt of verkeerd schakelt kost productie of erger. Een virusscan die de besturingspc vertraagt, is op kantoor lastig en op de vloer gevaarlijk."
          ],
          "why": [
            "Op kantoor is een uitgelekt bestand het ergste, op de vloer een machine die stilvalt of verkeerd beweegt. Daarom hoort bij elke omgeving een andere afweging in de beveiliging."
          ],
          "simpler": [
            "Denk aan een archief en een brandweerkazerne. In het archief draait alles om geheimhouding. Bij de kazerne draait alles om meteen kunnen uitrukken. Wat voor de ene plek belangrijk is, kan voor de andere in de weg zitten."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "patch",
          "title": "Waarom OT lastig te patchen is",
          "teach": [
            "OT-apparatuur gaat vaak 15 tot 25 jaar mee, kantoor-pc’s een jaar of 4 tot 5. Daardoor staan er in fabrieken pc’s met oude Windows-versies, en PLC’s met protocollen zoals Modbus zonder enige wachtwoordcontrole: wie het netwerk op kan, kan opdrachten sturen.\n\nPatchen (beveiligingsupdates installeren) kan vaak alleen in een stilstand, en soms vervalt dan de garantie van de machinebouwer. Daarom bescherm je OT vooral door segmentatie: het OT-netwerk afschermen van kantoor en internet."
          ],
          "why": [
            "Een beveiligingsupdate vraagt vaak een herstart of nieuwe software op een machine die moet blijven draaien. Oude besturing kent bovendien vaak geen wachtwoordcontrole, dus wie in het netwerk komt, kan opdrachten sturen."
          ],
          "simpler": [
            "Denk aan een monument met oude waterleidingen. Je kunt ze niet zomaar vervangen zonder het gebouw stil te leggen. Dus bescherm je het monument door het goed af te sluiten, niet door alles om te bouwen."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "dmz",
          "title": "Het Purdue-model en de DMZ",
          "teach": [
            "Het referentiemodel is het Purdue-model, dat de fabriek in lagen deelt: machines en sensoren onderin, SCADA en MES in het midden, ERP en kantoor erboven. Tussen kantoor en productie hoort een DMZ (demilitarized zone): een tussennetwerk waar systemen staan die beide kanten bedienen, zoals een kopie van de historian.\n\nDe regel: geen rechtstreeks verkeer van kantoor naar machines. Kantoor praat met de DMZ, de DMZ met productie."
          ],
          "why": [
            "Door de fabriek in lagen te zien, kun je per laag bepalen wie met wie mag praten. Een tussennetwerk zorgt dat kantoor en machines nooit rechtstreeks contact hebben."
          ],
          "simpler": [
            "Denk aan een luchtsluis bij een schone ruimte. Wie van buiten komt, gaat via de sluisruimte tussen buiten en binnen. Zo staan buiten en binnen nooit direct met elkaar in verbinding."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "zones",
          "title": "Zones, conduits en jumphost",
          "teach": [
            "De norm IEC 62443 (de internationale reeks voor beveiliging van industriële automatisering) spreekt van zones en conduits. Een zone is een groep apparaten met dezelfde beveiligingseisen, bijvoorbeeld één productielijn. Een conduit is de gecontroleerde verbinding tussen twee zones, met de firewall en de regels erop.\n\nOnderhoud op afstand door een machinebouwer hoort via een jumphost te lopen: een beveiligde tussencomputer waar de machinebouwer eerst op inlogt, met logging, en die alleen openstaat als het nodig is."
          ],
          "why": [
            "Apparaten met dezelfde risico’s bewaak je als groep op een plek. Elke verbinding tussen groepen loopt langs een vast punt waar je regels kunt toepassen en kunt meekijken."
          ],
          "simpler": [
            "Denk aan een kasteel met binnenplaatsen. Elke binnenplaats is een zone. Tussen de binnenplaatsen liggen bruggen waar een wachter staat. Een bezoeker meldt zich daar en wordt genoteerd."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "modem",
          "title": "De 4G-modem als achterdeur",
          "teach": [
            "Wat experts bespreken: of het Purdue-model nog past nu machines data rechtstreeks naar de cloud willen sturen. De meeste houden de lagen als denkkader, maar laten zulk verkeer via de DMZ lopen.\n\nTypische fout: een 4G-modem van een leverancier in de machinekast, buiten alle firewalls om. Scherpe vraag op de vloer: “Hoe komt de machinebouwer op afstand bij deze machine, en wie zet die toegang aan en uit?”"
          ],
          "why": [
            "Elke verbinding die buiten de firewall om loopt, maakt de rest van het ontwerp onbruikbaar. Een modem van een leverancier is zo’n verbinding, omdat niemand die ziet of controleert."
          ],
          "simpler": [
            "Denk aan een zwembad met een stevig hek, maar met een gat in het gaas bij de struiken. Het hek lijkt veilig, maar kinderen vinden dat gat zo."
          ],
          "example": {
            "kind": "faded",
            "text": "Een fabriek heeft drie zones: kantoor, een DMZ en productie. Het ERP staat op kantoor, de historian in productie, een kopie van de historian in de DMZ. Controllers op kantoor willen in Power BI (een rapportagetool) de stilstand per lijn zien.\n\nNiet: Power BI rechtstreeks laten lezen uit de historian in productie. Wel: de historian in productie stuurt de data naar de kopie in de DMZ, en Power BI leest uit die kopie.",
            "ask": "Welke twee conduits heb je nodig, en in welke richting begint het verkeer?",
            "reveal": "Conduit 1: productie naar DMZ, de historian stuurt de data naar de kopie; het verkeer begint in productie. Conduit 2: kantoor naar DMZ, Power BI leest uit de kopie; het verkeer begint op kantoor.\n\nGeen enkel verkeer begint op kantoor en eindigt in productie. Raakt kantoor besmet met ransomware (software die bestanden versleutelt voor losgeld), dan staat er nog een firewall en een DMZ tussen het virus en de lijnen."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "Wat de OT-engineer zegt: “Kantoor mag in de DMZ lezen, niet in mijn PLC’s. En die 4G-modem van de machinebouwer gaat eruit.”",
      "recall": [
        {
          "q": "Op kantoor krijgen de pc’s elke maand een beveiligingsupdate. De computers die de machines besturen, lopen maanden achter. Waarom gaat het daar meestal langzamer?",
          "options": [
            "Een update voor een machine duurt een paar dagen",
            "Een update vraagt vaak stilstand en raakt soms de garantie",
            "Voor zulke computers maken leveranciers geen updates",
            "Deze apparaten hebben geen beveiligingsupdates nodig, want ze hangen niet aan internet"
          ],
          "answer": "Een update vraagt vaak stilstand en raakt soms de garantie",
          "why": "Een kantoor-pc start ’s avonds even opnieuw op, maar een lijn staat daarvoor stil. Er zijn wel updates, maar installeer je iets wat de machinebouwer niet heeft getest, dan geeft hij soms geen garantie meer. Omdat updates dus laat komen, scherm je de machines af met een eigen netwerkdeel en een firewall."
        },
        {
          hint: 'Denk aan een doorgeefluik tussen keuken en restaurant. Waar dient het voor, en wie blijft aan welke kant?',
          "q": "Het kantoor wil productiecijfers in een rapport. IT zet daarvoor een kopie van de historian, de database met machinewaarden, in een DMZ: een netwerkdeel tussen kantoor en productie. Waarom?",
          "options": [
            "Zo heeft kantoor een back-up van de historian op een andere locatie",
            "Zo kan kantoor de cijfers lezen, zonder bij de machines te komen",
            "Zo komt de data sneller bij kantoor dan via het productienetwerk",
            "Zo wordt de data onderweg versleuteld tegen meelezen door hackers"
          ],
          "answer": "Zo kan kantoor de cijfers lezen, zonder bij de machines te komen",
          "why": "Kantoor leest de kopie in het tussennetwerk en heeft dus geen verbinding met de machines nodig. Is een kantoor-pc besmet, dan komt de besmetting hooguit bij die kopie. Een kopie die steeds wordt bijgewerkt is geen back-up: een fout in de echte database staat even later ook in de kopie."
        },
        {
          "q": "IEC 62443, een norm voor de beveiliging van fabriekssystemen, deelt een netwerk op. Verkeer van het deel met de besturingen (PLC’s) naar het deel met de machinedatabase gaat via een firewall met regels. Wat is die doorgang in de norm?",
          "options": [
            "Een zone: een groep apparaten met dezelfde beveiligingseisen",
            "Een security level: hoeveel bescherming een zone nodig heeft",
            "Een asset: een apparaat dat beveiligd moet worden",
            "Een conduit: de gecontroleerde verbinding tussen twee zones"
          ],
          "answer": "Een conduit: de gecontroleerde verbinding tussen twee zones",
          "why": "De besturingen vormen het ene deel, de database het andere; de norm noemt zo’n deel een zone. Wat ertussen loopt en gecontroleerd wordt, heet een conduit. Door al het verkeer langs die ene doorgang te sturen, hoef je maar op één plek te bewaken wat erdoor mag."
        },
        {
          "q": "Een machinebouwer heeft een 4G-modem in de machinekast gezet voor onderhoud op afstand. Wat is het probleem?",
          "options": [
            "4G is te traag voor onderhoud op afstand",
            "De modem kost elke maand te veel",
            "De toegang loopt buiten alle firewalls en logging om",
            "Er is geen probleem, zolang de modem een wachtwoord heeft"
          ],
          "answer": "De toegang loopt buiten alle firewalls en logging om",
          "why": "Een firewall kan alleen verkeer tegenhouden dat erlangs komt. Dit modem maakt een eigen verbinding met buiten, dus jullie zien niet wie er binnenkomt of wat hij doet. Een wachtwoord verandert dat niet. Beter komt de machinebouwer binnen via één beveiligde computer waar jullie meekijken (een jumphost)."
        },
        {
          "q": "IT maakt een apart, afgeschermd netwerk voor alles wat machines bestuurt (OT). De rest blijft op het kantoornetwerk. Wat zet je op het nieuwe netwerk? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het ERP-systeem, waar de orders vandaan komen",
            "Een PLC die een machine bestuurt",
            "De laptop waarop de planner het weekplan maakt",
            "Een bedieningsscherm (HMI) bij een machine",
            "De server met de maandrapporten over stilstand"
          ],
          "answers": [
            "Een PLC die een machine bestuurt",
            "Een bedieningsscherm (HMI) bij een machine"
          ],
          "why": "Vraag je af: beweegt er iets in de fabriek als dit systeem een opdracht geeft? Bij een PLC en het bedieningsscherm van een machine wel, dus dat is OT. Het ERP, het weekplan en de rapporten gaan wel over productie, maar verwerken alleen gegevens. Valt zo’n rapport uit, dan is dat lastig, maar er beweegt geen machine anders."
        }
      ],
      "practice": [
        {
          "q": "Om een fabrieksnetwerk te beveiligen deel je het op. Wat is elk van deze?",
          "kind": "match",
          "pairs": [
            [
              "Zone",
              "Een groep apparaten met dezelfde beveiligingseisen"
            ],
            [
              "Conduit",
              "De gecontroleerde verbinding tussen twee zones"
            ],
            [
              "DMZ",
              "Een tussennetwerk waar kantoor en productie allebei bij kunnen"
            ],
            [
              "Jumphost",
              "Een beveiligde computer waar iemand van buiten eerst op moet inloggen"
            ]
          ],
          "why": "Een zone groepeert apparaten, en een conduit is de doorgang ertussen, zodat je op één plek controleert wat erdoor mag. In de DMZ staan gegevens die kantoor nodig heeft, zodat niemand rechtstreeks bij de machines hoeft. Een monteur van buiten komt eerst op de jumphost: daar controleer en registreer je hem."
        }
      ],
      "situation": {
        "scene": "Bij een kunststofverwerker wil de controller voor jouw OEE-project “gewoon een koppeling vanaf mijn laptop naar de PLC’s, dan haal ik de tellers zelf op”. De OT-engineer kijkt je aan en zegt niets.",
        "ask": "Wat zeg je tegen de controller, en wat stel je voor?",
        "model": "Ik snap dat je snel cijfers wilt. Rechtstreeks van kantoor naar de PLC’s is precies wat we vermijden: die PLC’s hebben vaak geen wachtwoordcontrole, en een besmette laptop kan dan de lijn raken. Laten we de tellers via de historian naar een kopie in de DMZ halen; daar mag je uit lezen. Ik plan dat vandaag in met de OT-engineer.",
        "rubric": [
          "Erkent de vraag van de controller",
          "Legt uit waarom kantoor niet rechtstreeks naar de PLC’s gaat",
          "Stelt de route via historian en DMZ voor, met de OT-engineer"
        ]
      },
      "sayIt": "Leg een controller in 60 seconden uit waarom het OT-netwerk apart staat en hoe kantoor toch aan de data komt.",
      "terms": [
        {
          "term": "OT",
          "def": "Operational technology: de techniek die fysieke processen bestuurt, zoals PLC’s, robots en SCADA."
        },
        {
          "term": "Segmentatie",
          "def": "Een netwerk opdelen in afgeschermde delen met gecontroleerde verbindingen ertussen."
        },
        {
          "term": "DMZ",
          "def": "Tussennetwerk tussen kantoor en productie, voor systemen die beide kanten bedienen."
        },
        {
          "term": "Zone",
          "def": "In IEC 62443: een groep apparaten met dezelfde beveiligingseisen."
        },
        {
          "term": "Conduit",
          "def": "In IEC 62443: de gecontroleerde verbinding tussen twee zones."
        },
        {
          "term": "Jumphost",
          "def": "Beveiligde tussencomputer waarlangs onderhoud op afstand loopt, met logging."
        }
      ]
    },
    {
      "id": "eng.itbasics.netdesign",
      "gist": "In een plat netwerk kan één besmette pc alle machines bereiken; beoordeel een netwerk met tekening en assetinventaris, en meet het verkeer voordat je segmenteert.",
      "title": "Een fabrieksnetwerk beoordelen",
      "pre": [
        {
          "q": "In 2017 legde de NotPetya-malware wereldwijd bedrijven plat, waaronder rederij Maersk. Waarom verspreidde die zich zo snel binnen bedrijven?",
          "options": [
            "Via e-mailbijlagen die medewerkers op het netwerk massaal openden",
            "Via usb-sticks die tussen computers in het netwerk werden doorgegeven",
            "Via een fout in de wifi-routers van de kantoren",
            "Via vlakke netwerken zonder interne scheiding"
          ],
          "answer": "Via vlakke netwerken zonder interne scheiding",
          "why": "NotPetya verspreidde zich zelf over het interne netwerk. Waar weinig scheiding was, ging het in minuten van computer naar computer."
        }
      ],
      "parts": [
        {
          "id": "flat",
          "title": "Het platte netwerk",
          "teach": [
            "Een plat netwerk (flat network) is één groot netwerk zonder interne scheiding: elke pc kan elke machine bereiken. Het is makkelijk, en daarom komt het veel voor in fabrieken die gegroeid zijn.\n\nHet risico werd zichtbaar in 2017: de NotPetya-malware verspreidde zich zelf via interne netwerken. Rederij Maersk schatte de schade op 250 tot 300 miljoen dollar. In een plat netwerk raakt één besmette laptop in principe alles, ook de lijnen."
          ],
          "why": [
            "Zonder interne grenzen houdt niets malware tegen die van computer naar computer springt. Hoe vlakker het netwerk, hoe groter het deel dat een besmette laptop kan bereiken."
          ],
          "simpler": [
            "Denk aan dominostenen die dicht tegen elkaar staan. Valt er een om, dan valt de hele rij. Laat je ruimte tussen de stenen, dan stopt de val daar."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "inventory",
          "title": "Tekening en assetinventaris",
          "teach": [
            "Een netwerk beoordeel je met een netwerktekening (network diagram): welke zones, welke switches, welke verbindingen. Daarnaast een assetinventaris: de lijst van alle apparaten met adres, type, softwareversie en eigenaar. Zonder die lijst weet niemand wat er beschermd moet worden.\n\nIn veel fabrieken is de tekening jaren oud. Een eerlijk antwoord als “die hebben we niet actueel” is nuttiger dan een mooie plaat die niet klopt."
          ],
          "why": [
            "Je kunt alleen beschermen of herstellen wat je kent. Een tekening en een lijst met apparaten maken zichtbaar wat er hangt en waar de zwakke plekken zitten."
          ],
          "simpler": [
            "Denk aan een verzekeraar die vraagt wat er in je woning staat. Zonder lijst weet je na een inbraak niet wat er weg is. Een lijst vooraf laat zien wat je bezit en wat het waard is."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "bandwidth",
          "title": "Bandbreedte van machinedata",
          "teach": [
            "Kijk ook naar bandbreedte: hoeveel data per seconde een verbinding aankan, in megabit per seconde (Mbit/s). Machinedata is meestal klein. Een historian (de database die machinewaarden bewaart) krijgt van 2.000 meetpunten (tags) die elke seconde een waarde sturen samen ongeveer 0,3 Mbit/s binnen: een fractie van een gewone netwerkkabel van 1.000 Mbit/s.\n\nCamerabeelden voor kwaliteitscontrole zijn een ander verhaal: die kunnen een verbinding wel vullen."
          ],
          "why": [
            "Een verbinding kan maar een bepaalde hoeveelheid data per seconde aan. Meetwaarden zijn kleine berichtjes en beelden zijn grote bestanden, dus de grootste vuller is zelden de machinedata."
          ],
          "simpler": [
            "Denk aan de afvoer van een wasbak. Een druppelende kraan merkt de afvoer niet, maar gooi je een emmer water ineens leeg, dan loopt de wasbak vol."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "spof",
          "title": "Single point of failure",
          "teach": [
            "Een single point of failure is één onderdeel waarvan de uitval alles stillegt, zoals één centrale switch waar alle lijnen aan hangen. Redundantie is een tweede pad of een reserve-apparaat dat het overneemt; in fabrieken zie je vaak ringnetwerken, waarin het verkeer bij een kabelbreuk de andere kant op gaat.\n\nRedundantie kost geld en beheer. De vraag is wat een uur uitval van dat ene onderdeel kost, tegen de prijs van het tweede."
          ],
          "why": [
            "Als al het verkeer langs een onderdeel moet, stopt alles zodra dat onderdeel stopt. Een ring geeft elk punt twee wegen, dus bij een kabelbreuk loopt het verkeer de andere kant op."
          ],
          "simpler": [
            "Denk aan een dorp waar alle wegen samenkomen op de brug over de rivier. Is de brug dicht, dan komt niemand er in of uit. Met een extra brug blijft het verkeer rijden."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "measure",
          "title": "Meten voor je segmenteert",
          "teach": [
            "Wat experts bespreken: hoe ver je gaat met segmenteren in een bestaande fabriek. Alles in één keer omzetten vraagt stilstand op elke lijn; de meeste beginnen met de grens tussen kantoor en productie, en werken daarna per lijn.\n\nTypische fout: segmenteren zonder eerst te weten welk verkeer er is. Dan valt na de omzetting een koppeling stil die niemand kende. Scherpe vraag: “Hebben we het verkeer een paar weken gemeten voordat we de regels dichtzetten?”"
          ],
          "why": [
            "Een koppeling die niemand kent, valt pas stil als een nieuwe regel het verkeer blokkeert. Door te meten zie je welk verkeer bestaat voordat je iets dichtzet."
          ],
          "simpler": [
            "Denk aan een verbouwing. Voordat je in een muur boort, wil je weten welke leidingen erin zitten. Wie vooraf kijkt, boort niet dwars door de waterleiding."
          ],
          "example": {
            "kind": "faded",
            "text": "Een historian verzamelt 5.000 tags die elk één keer per seconde een waarde sturen. Per waarde gaat er, met tijdstempel en kwaliteitscode, zo’n 20 bytes over de lijn, en de historian slaat het ongecomprimeerd ook ongeveer zo op.\n\nOp de lijn is dat ongeveer 0,8 Mbit/s: geen probleem voor de verbinding.",
            "ask": "Hoe groot wordt de opslag per dag ongeveer, en welke vragen stel je bij een nieuwe historian?",
            "reveal": "Ongecomprimeerd zo’n 8,6 GB per dag, ruim 3 terabyte per jaar.\n\nHistorians comprimeren meestal sterk, door alleen veranderingen op te slaan, dus in de praktijk is het veel minder. Maar het laat zien waarom je bij een nieuwe historian vraagt: hoeveel tags, hoe vaak, en hoe lang bewaren we het?"
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "Wat de netwerkbeheerder zegt: “Alle lijnen hangen aan één coreswitch in hal 1. Gaat die eruit, dan staat de hele fabriek blind.”",
      "recall": [
        {
          hint: 'Denk aan een gebouw zonder één binnendeur. Waar zou je je daar het meest zorgen over maken?',
          "q": "In een fabriek hangen kantoor-pc’s, servers en machines aan één groot netwerk zonder scheidingen, een plat netwerk. De centrale switches zijn dubbel uitgevoerd en de kabels zijn snel genoeg. Wat is dan nog het grootste risico?",
          "options": [
            "Eén kapotte switch kan alle machines stilleggen",
            "Eén besmette computer kan alle machines bereiken",
            "Eén drukke camera kan alle machines vertragen",
            "Eén volle server kan alle machines afsluiten"
          ],
          "answer": "Eén besmette computer kan alle machines bereiken",
          "why": "Opent iemand op kantoor een besmette e-mail, dan houdt niets de besmetting tegen op weg naar de machines. Met gescheiden delen en een firewall ertussen blijft de schade in één deel. Een kapotte switch is het grote risico als er maar één centrale switch is, maar hier staat een tweede klaar."
        },
        {
          "q": "De database voor machinewaarden (historian) krijgt van 3.000 meetpunten samen zo’n 0,5 megabit per seconde binnen. De netwerkkabel kan 1.000 aan. Jullie willen meer meetpunten, en later camera’s voor kwaliteitscontrole. Wat klopt?",
          "options": [
            "Voor meer meetpunten is de kabel te krap, en voor camera’s ook",
            "Voor meer meetpunten is net genoeg plek, voor camera’s niet",
            "Voor meer meetpunten is ruim plek, en voor camera’s dus ook",
            "Voor meer meetpunten is ruim plek, camera’s moet je apart nagaan"
          ],
          "answer": "Voor meer meetpunten is ruim plek, camera’s moet je apart nagaan",
          "why": "Een meetpunt stuurt één getal per seconde, dus samen vullen ze maar een fractie van de kabel. Een camera stuurt hele beelden en kan een verbinding wel vullen. Dat er nu veel plek over is, zegt dus nog niets over camera’s. Vraag hoeveel data één camera per seconde geeft."
        },
        {
          "q": "Je loopt een fabrieksnetwerk na op een single point of failure: een onderdeel dat bij een storing de hele fabriek platlegt. Welke opstelling is dat?",
          "options": [
            "Twee switches in een ring, die elkaars werk overnemen",
            "Een reserve-voeding in elke netwerkkast",
            "Eén centrale switch waar alle lijnen aan hangen",
            "Een tweede glasvezel naar het datacenter"
          ],
          "answer": "Eén centrale switch waar alle lijnen aan hangen",
          "why": "Hangen alle lijnen aan één switch en gaat die stuk, dan staan alle lijnen stil. Zo’n onderdeel zonder reserve heet een single point of failure. Een tweede voeding, een tweede glasvezel of een ring van switches voorkomt dat juist: valt er één uit, dan neemt de ander het over."
        },
        {
          "q": "Een fabriek heeft één groot netwerk zonder scheidingen, en de tekening ervan is jaren oud. Je wilt het netwerk opsplitsen in afgeschermde delen. Wat doe je eerst?",
          "options": [
            "De grens tussen kantoor en productie in een weekend dichtzetten",
            "Het verkeer tussen de apparaten een paar weken meten",
            "De oudste machines als eerste in een eigen deel zetten",
            "De leverancier standaardregels voor het netwerk laten instellen"
          ],
          "answer": "Het verkeer tussen de apparaten een paar weken meten",
          "why": "Er lopen verbindingen die niemand heeft opgeschreven. Zet je er zomaar schotten tussen, dan valt er iets stil en weet je niet waarom. Na een paar weken meten weet je welke verbindingen open moeten blijven. Daarna is de grens tussen kantoor en productie een goede eerste stap."
        },
        {
          "q": "Je maakt een lijst van alle apparaten in het fabrieksnetwerk, een assetinventaris. Bij een nieuw beveiligingslek wil je meteen zien welke apparaten geraakt zijn en wie je moet bellen. Welke gegevens zet je erin? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het adres van het apparaat",
            "De installateur van het netwerk",
            "Het type apparaat",
            "De softwareversie",
            "De eigenaar van het apparaat"
          ],
          "answers": [
            "Het adres van het apparaat",
            "Het type apparaat",
            "De softwareversie",
            "De eigenaar van het apparaat"
          ],
          "why": "Een lek zit meestal in één type apparaat met een bepaalde softwareversie, dus daarop zoek je. Het adres zegt waar je het vindt, en de eigenaar beslist wanneer het stil mag. Wie ooit de kabels legde, helpt je bij geen van die vragen."
        }
      ],
      "practice": [
        {
          "q": "Je beoordeelt het netwerk van een fabriek. Wat is elk van deze?",
          "kind": "match",
          "pairs": [
            [
              "Plat netwerk",
              "Een groot netwerk zonder interne scheiding"
            ],
            [
              "Assetinventaris",
              "De lijst van alle apparaten met adres, type, versie en eigenaar"
            ],
            [
              "Single point of failure",
              "Een onderdeel waarvan de uitval alles stillegt"
            ],
            [
              "Redundantie",
              "Een tweede pad of reserve-apparaat dat overneemt"
            ]
          ],
          "why": "In een plat netwerk kan een besmetting overal komen, dus daar begin je met scheiden. De inventaris laat zien wat er hangt. Een single point of failure vind je door te vragen: wat als dit stukgaat? Is het antwoord ‘alles ligt stil’, dan regel je redundantie: een reserve die het overneemt."
        }
      ],
      "situation": {
        "scene": "Je doet een verbeterproject bij een producent van bouwmaterialen. Tijdens een overleg zegt de IT-manager terloops: “Ons netwerk is vrij plat, maar er is nog nooit iets gebeurd.” De directeur knikt.",
        "ask": "Wat zeg je, zonder de IT-manager af te vallen?",
        "model": "Dat er nog nooit iets gebeurd is, is mooi, maar bij een plat netwerk bepaalt geluk hoe groot de schade wordt. Zou het helpen als we eerst in kaart brengen welke apparaten en welk verkeer er zijn? Dan kunnen we de grens tussen kantoor en productie als eerste stap scheiden, en weten we wat een dag stilstand kost tegen wat dat project kost.",
        "rubric": [
          "Benoemt het risico van een plat netwerk zonder de IT-manager af te vallen",
          "Stelt eerst inventaris en verkeersmeting voor",
          "Stelt een eerste stap voor: de grens kantoor-productie, met kosten erbij"
        ]
      },
      "sayIt": "Leg een directeur in 60 seconden uit wat een plat netwerk is en waarom één besmette laptop de fabriek kan stilleggen.",
      "terms": [
        {
          "term": "Plat netwerk",
          "def": "Eén netwerk zonder interne scheiding, waarin elk apparaat elk ander kan bereiken."
        },
        {
          "term": "Assetinventaris",
          "def": "Lijst van alle apparaten met adres, type, softwareversie en eigenaar."
        },
        {
          "term": "Bandbreedte",
          "def": "Hoeveel data per seconde een verbinding aankan, meestal in Mbit/s."
        },
        {
          "term": "Single point of failure",
          "def": "Eén onderdeel waarvan de uitval het hele systeem stillegt."
        },
        {
          "term": "Redundantie",
          "def": "Een tweede pad of reserve-apparaat dat het overneemt als het eerste uitvalt."
        }
      ]
    },
    {
      "id": "eng.itbasics.server",
      "gist": "Virtualisatie laat één server meerdere VM's draaien, maar valt die server uit, dan liggen ze allemaal stil.",
      "title": "Servers, virtualisatie en de cloud",
      "pre": [
        {
          "q": "Een fabriek gebruikt drie programma’s: het productiesysteem (MES), de database voor machinewaarden (historian) en een programma dat etiketten print. Elk heeft een eigen computer nodig. Hoeveel echte computers staan daarvoor vandaag meestal in de fabriek?",
          "options": [
            "Een of twee: elk programma draait in een nagebootste computer op dezelfde server",
            "Drie: elk programma krijgt een eigen server, in een eigen kast in de serverruimte",
            "Een: de drie programma’s draaien samen op een gewone pc van de IT-medewerker",
            "Geen: alle drie draaien ze in de cloud, zonder eigen computers in de fabriek"
          ],
          "answer": "Een of twee: elk programma draait in een nagebootste computer op dezelfde server",
          "why": "Een sterke server kan meerdere computers nabootsen in software, virtuele machines. Elk programma denkt dan dat het een eigen computer heeft, terwijl je maar een of twee apparaten koopt en onderhoudt. Drie losse servers kan ook, maar die staan het grootste deel van de tijd bijna niets te doen."
        }
      ],
      "parts": [
        {
          "id": "onprem",
          "title": "Server en on-prem",
          "teach": [
            "Een server is een computer die diensten levert aan andere computers: een database, een website, een MES (het systeem dat de productie bijhoudt en aanstuurt). Een server staat meestal niet onder een bureau maar in een serverkast (rack), draait dag en nacht en heeft vaak dubbele voedingen en schijven.\n\nOn-premises, kortweg on-prem, betekent: de server staat bij het bedrijf zelf, in een eigen serverruimte of in de fabriek. Het bedrijf koopt, beheert en vervangt de server zelf."
          ],
          "why": [
            "Een server doet het werk voor veel gebruikers tegelijk, dus moet dag en nacht draaien en is op uitval voorbereid, met dubbele voedingen en schijven. On-prem betekent dat het bedrijf dat zelf regelt."
          ],
          "simpler": [
            "Denk aan een pompstation dat water levert aan een hele wijk. Het draait dag en nacht, heeft reservepompen en staat op een eigen terrein. On-prem is zo’n station dat het bedrijf zelf beheert."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "vm",
          "title": "Virtuele machines en hypervisor",
          "teach": [
            "Een virtuele machine (VM) is een computer in software: die heeft een eigen besturingssysteem en eigen programma’s, maar deelt de echte hardware met andere VM’s. De hypervisor is de software die dat regelt, zoals VMware ESXi of Microsoft Hyper-V.\n\nZo draait één krachtige server bijvoorbeeld tien VM’s: MES, historian, printserver, een testomgeving. Dat bespaart hardware, en een VM kun je in minuten kopiëren of naar een andere server verplaatsen."
          ],
          "why": [
            "Een hypervisor verdeelt processor, geheugen en schijf van de fysieke server in porties. Elke VM krijgt een eigen portie en merkt niet dat de hardware gedeeld wordt."
          ],
          "simpler": [
            "Denk aan een coworkingkantoor. Het gebouw en de koffiemachine worden gedeeld, maar elke huurder heeft een eigen afgesloten werkplek. Een VM is zo’n eigen werkplek binnen een gedeelde server."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "cloud",
          "title": "De cloud en de lijn",
          "teach": [
            "De cloud is rekenkracht en opslag die je huurt in de datacenters van een aanbieder, zoals Microsoft Azure, Amazon Web Services (AWS) of Google Cloud. Je betaalt per gebruik of per maand, en de aanbieder zorgt voor gebouw, stroom, koeling en hardware.\n\nVoor een fabriek is één ding anders dan op kantoor: als de internetverbinding wegvalt, moet de lijn door kunnen. Systemen die de lijn direct sturen, staan daarom meestal nog on-prem."
          ],
          "why": [
            "Een clouddienst staat in een datacenter ver weg en is alleen via de internetverbinding bereikbaar. Valt die weg, dan is alles daar onbereikbaar, ook al werkt de dienst zelf nog."
          ],
          "simpler": [
            "Denk aan een opslagbox die je per maand huurt in een ander stadsdeel. Het gebouw, de beveiliging en de stroom zijn van de verhuurder. Maar wil je er iets uit halen, dan moet de weg ernaartoe vrij zijn."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "life",
          "title": "Hoe lang een server meegaat",
          "teach": [
            "Vuistregel uit de praktijk: hardware van een server wordt na zo’n 5 jaar vervangen, omdat de garantie afloopt en onderdelen schaars worden. Software op de server, zoals het besturingssysteem, heeft een eigen einddatum voor ondersteuning.\n\nVoor OT ligt dat lastiger: een server die een SCADA-systeem (het systeem dat de installatie bewaakt en bedient) draait, kan pas vervangen worden als de leverancier de nieuwe versie ondersteunt. Daardoor zie je in fabrieken servers van tien jaar oud."
          ],
          "why": [
            "Fabrikanten leveren onderdelen en garantie maar een beperkte tijd. Daarna is een defecte server steeds moeilijker te repareren, terwijl software een eigen einddatum heeft en een vervanging soms tegenhoudt."
          ],
          "simpler": [
            "Denk aan een oude wasmachine. Na verloop van tijd is de garantie voorbij en worden onderdelen moeilijk te krijgen. Je kunt de machine nog gebruiken, maar elke reparatie wordt een gok."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "limits",
          "title": "Virtueel is niet dubbel",
          "teach": [
            "Wat experts bespreken: alles naar de cloud, of bewust een mix. De meeste fabrieken kiezen een mix: ERP, e-mail en rapportage in de cloud; MES, historian en SCADA dicht bij de lijn.\n\nTypische fout: aannemen dat “virtueel” vanzelf betekent dat het dubbel uitgevoerd is. Tien VM’s op één fysieke server liggen allemaal tegelijk stil als die ene server uitvalt. Scherpe vraag: “Op hoeveel fysieke servers draait ons MES, en wat gebeurt er als er één uitvalt?”"
          ],
          "why": [
            "Alle VM’s op een server delen dezelfde hardware, dus daar hangt alles tegelijk van af. Pas een tweede fysieke server die kan overnemen geeft echt reserve."
          ],
          "simpler": [
            "Denk aan een stekkerdoos met veel apparaten erin. Het zijn aparte apparaten, maar ze hangen aan dezelfde stekker. Valt de stroom van die doos weg, dan staan ze allemaal stil."
          ],
          "example": {
            "kind": "worked",
            "text": "Een fabriek heeft vier oude losse servers: MES, historian, een database voor de kwaliteitsmetingen en een printserver voor etiketten. Alle vier zijn 7 jaar oud.\n\nStap 1: virtualiseren: de vier systemen worden VM’s. Stap 2: ze komen op twee nieuwe fysieke servers, zodat bij uitval van de ene de VM’s op de andere kunnen draaien. Stap 3: MES en etiketprinter blijven on-prem, want de lijn moet bij een internetstoring door kunnen etiketteren. Stap 4: de rapportage uit de kwaliteitsdatabase kan naar de cloud, want een uur vertraging daarin stopt geen lijn."
          },
          "ask": [
            "r2",
            "c0"
          ]
        }
      ],
      "said": "Wat IT zegt: “Het MES draait als VM op het cluster in de serverruimte; de rapportage staat in Azure.”",
      "recall": [
        {
          hint: 'Neem de cloud als tegenpool. Waar staat de server dan, en wie zorgt ervoor? Draai dat nu om.',
          "q": "Een leverancier verkoopt zijn programma in twee vormen: in de cloud of on-premises. Je kiest on-premises. Waar draait het programma dan?",
          "options": [
            "Op een server in het datacenter van een cloudaanbieder",
            "Op een server in je eigen bedrijf, die je zelf beheert",
            "In de browser, zonder dat er ergens een server staat",
            "Op een server die je per maand van de leverancier huurt"
          ],
          "answer": "Op een server in je eigen bedrijf, die je zelf beheert",
          "why": "On-premises betekent letterlijk ‘op eigen terrein’: het bedrijf heeft de server zelf staan en lost ook zelf storingen op. Huur je de server of draait hij in een datacenter van een aanbieder, dan zorgt een ander voor het apparaat. Dat heet cloud."
        },
        {
          hint: 'In één doos draaien meerdere computers in software die niets van elkaar weten. Wat vraagt dat van de laag eronder?',
          "q": "Op één server draaien drie nagebootste computers (virtuele machines), elk met een eigen programma. Op die server staat ook een hypervisor. Wat doet die?",
          "options": [
            "Bewaakt de temperatuur en regelt de koeling van de server",
            "Maakt ’s nachts een reservekopie van de drie programma’s",
            "Beveiligt de verbinding tussen de server en internet",
            "Verdeelt geheugen en rekenkracht van de server over de drie"
          ],
          "answer": "Verdeelt geheugen en rekenkracht van de server over de drie",
          "why": "De virtuele machines weten niets van elkaar, dus iets moet regelen wie hoeveel geheugen, rekenkracht en schijf krijgt. Dat doet de hypervisor, zoals VMware ESXi of Hyper-V. Back-ups en beveiliging zijn ook nodig, maar daar heb je andere programma’s voor."
        },
        {
          "q": "Het productiesysteem van een fabriek draait als virtuele machine (een computer in software) op één server. IT zet er een kopie naast, op dezelfde server. Helpt dat als het moederbord van die server kapotgaat?",
          "options": [
            "Ja: de kopie heeft een eigen besturingssysteem",
            "Nee: een kopie van een virtuele machine start niet op",
            "Nee: ze vallen allebei stil, want de server is weg",
            "Ja: het werk gaat vanzelf over naar de kopie"
          ],
          "answer": "Nee: ze vallen allebei stil, want de server is weg",
          "hint": "Vraag je af waar de reserve eigenlijk draait.",
          "why": "Virtueel is niet dubbel: beide hangen aan dezelfde server en vallen samen stil als die uitvalt. Voor echte reserve heb je een tweede server nodig die het kan overnemen. Een kopie start normaal wel gewoon op."
        },
        {
          "q": "Jullie rapporten staan in de cloud, op computers van een aanbieder, en dat bevalt goed. Een collega wil nu ook het systeem dat de lijn direct aanstuurt daarheen verhuizen. Wat is het sterkste bezwaar?",
          "options": [
            "De cloud is per maand duurder dan een eigen server",
            "Valt het internet weg, dan staat de lijn stil",
            "Voor het aansturen van een lijn is geen cloudsoftware te koop",
            "Een eigen server gaat minder vaak stuk dan een in de cloud"
          ],
          "answer": "Valt het internet weg, dan staat de lijn stil",
          "why": "In de cloud loopt elke opdracht aan de lijn via internet. Eén storing bij de provider en alles stopt. Een server in het eigen gebouw werkt dan door. Bij rapporten is dat minder erg: komt er een een uur later, dan merkt de lijn daar niets van."
        },
        {
          "q": "Een server van zes jaar oud bewaakt en bedient de machines (SCADA). Hij doet het nog. Jullie praten erover of hij vervangen moet worden. Welke opmerkingen kloppen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "“De garantie is waarschijnlijk al voorbij”",
            "“Zolang de computer werkt, blijven er updates voor het besturingssysteem komen”",
            "“Vraag eerst of de SCADA-leverancier een nieuwe versie ondersteunt”",
            "“De software heeft een eigen einddatum voor ondersteuning”",
            "“De hardware werkt nog, dus wachten tot hij stukgaat is het voordeligst”"
          ],
          "answers": [
            "“De garantie is waarschijnlijk al voorbij”",
            "“Vraag eerst of de SCADA-leverancier een nieuwe versie ondersteunt”",
            "“De software heeft een eigen einddatum voor ondersteuning”"
          ],
          "why": "Een server gaat vaak na zo’n vijf jaar weg: de garantie stopt en onderdelen worden schaars. De maker van de software kiest een eigen einddatum, ook als de computer nog goed is. Wacht je tot hij stukgaat, dan staan de machines stil terwijl jij nog moet uitzoeken wat de leverancier ondersteunt."
        }
      ],
      "practice": [
        {
          "q": "Een virtuele machine (VM) is een computer in software, die op een echte server draait, in huis of bij een cloudaanbieder. Wat hoort bij elke situatie?",
          "kind": "match",
          "pairs": [
            [
              "Tien VM’s draaien op één server en die valt uit",
              "Alle tien liggen stil"
            ],
            [
              "Een VM moet naar een andere server",
              "Kan in minuten"
            ],
            [
              "Hoe je voor de cloud betaalt",
              "Per gebruik of per maand"
            ],
            [
              "Wat de aanbieder van de cloud voor je regelt",
              "Gebouw, stroom en koeling"
            ]
          ],
          "why": "De tien VM’s delen één apparaat, dus als dat uitvalt staan ze samen stil. Verplaatsen gaat snel, omdat een VM uit bestanden bestaat en niet uit een kast. In de cloud huur je: je betaalt voor wat je gebruikt, en de aanbieder zorgt voor gebouw, stroom en koeling."
        }
      ],
      "situation": {
        "scene": "Een productiedirecteur vraagt je na een presentatie: “Onze IT-partner zegt dat we het MES naar de cloud moeten halen. Is dat slim?”",
        "ask": "Wat vraag je terug, voordat je een mening geeft?",
        "model": "Goede vraag; het hangt ervan af wat het MES voor de lijn doet. Stuurt het de lijn direct aan, bijvoorbeeld met orders, recepten of etiketten? Wat gebeurt er als de internetverbinding een uur wegvalt: staat de lijn dan stil? En kan het systeem lokaal doorwerken en later bijwerken? Als dat goed geregeld is, kan cloud prima; zo niet, dan houd je het deel dat de lijn stuurt dicht bij de lijn.",
        "rubric": [
          "Vraagt wat het MES voor de lijn doet",
          "Vraagt wat er gebeurt bij een internetstoring",
          "Komt tot een voorwaardelijk advies, geen ja of nee uit de losse pols"
        ]
      },
      "sayIt": "Leg een productiedirecteur in 60 seconden uit wat on-prem, een virtuele machine en de cloud zijn.",
      "terms": [
        {
          "term": "Server",
          "def": "Computer die diensten levert aan andere computers, zoals een database of een MES."
        },
        {
          "term": "On-premises",
          "def": "De server staat bij het bedrijf zelf en wordt door het bedrijf beheerd; kort: on-prem."
        },
        {
          "term": "Virtuele machine",
          "def": "Een computer in software, met eigen besturingssysteem, die de hardware met andere deelt."
        },
        {
          "term": "Hypervisor",
          "def": "Software die meerdere virtuele machines op één fysieke server laat draaien."
        },
        {
          "term": "Cloud",
          "def": "Rekenkracht en opslag die je huurt in de datacenters van een aanbieder."
        }
      ]
    },
    {
      "id": "eng.itbasics.saas",
      "gist": "IaaS, PaaS en SaaS verschillen in hoeveel de aanbieder beheert; toegang en gegevens blijven altijd bij jou.",
      "title": "IaaS, PaaS en SaaS",
      "pre": [
        {
          hint: 'Denk aan je webmail. Wanneer heb je daar voor het laatst zelf een update voor geïnstalleerd, en wat zegt dat?',
          "q": "Je bedrijf gebruikt een MES (het productiesysteem) als SaaS-dienst. Wie installeert de updates van de MES-software?",
          "options": [
            "Je eigen IT-afdeling, in een gepland weekend",
            "De operators op de lijn zelf",
            "De machinebouwer, tijdens het jaarlijkse onderhoud aan de lijn",
            "De aanbieder van de dienst"
          ],
          "answer": "De aanbieder van de dienst",
          "why": "Bij SaaS (software as a service) draait het programma op de computers van de aanbieder. Alleen hij kan er dus bij om het bij te werken, net als bij je webmail. Je eigen IT-afdeling houdt wel werk: bepalen wie mag inloggen en zorgen dat jullie gegevens kloppen."
        }
      ],
      "parts": [
        {
          "id": "models",
          "title": "IaaS en PaaS",
          "teach": [
            "Cloud komt in drie smaken, zoals het Amerikaanse NIST ze in 2011 definieerde. IaaS (infrastructure as a service): je huurt virtuele machines, opslag en netwerk; zelf installeer en beheer je het besturingssysteem en de software.\n\nPaaS (platform as a service): je huurt een platform, zoals een kant-en-klare database of een omgeving om eigen programma’s te draaien. Het besturingssysteem en de updates daarvan regelt de aanbieder; jij beheert je eigen applicatie en data."
          ],
          "why": [
            "Elk model verschuift de grens tussen wat de aanbieder beheert en wat jij beheert. Bij IaaS begint jouw werk bij het besturingssysteem, bij PaaS pas bij de applicatie."
          ],
          "simpler": [
            "Denk aan het huren van een bedrijfsruimte. Huur je een kale hal, dan richt je alles zelf in. Huur je een ruimte met vloer, verlichting en meubels, dan neem je alleen je eigen spullen mee."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "saas",
          "title": "SaaS: alles door de aanbieder",
          "teach": [
            "SaaS (software as a service): je huurt de complete software en gebruikt de software via de browser, zoals Microsoft 365, Salesforce of een MES als dienst. De aanbieder doet alles: servers, updates, back-ups van het eigen platform.\n\nVergelijk het met eten: on-prem is zelf koken, IaaS is een keuken huren, PaaS is een maaltijdpakket, SaaS is uit eten gaan. Hoe verder naar SaaS, hoe minder werk, maar ook hoe minder je zelf bepaalt."
          ],
          "why": [
            "Bij SaaS draait alles bij de aanbieder, dus jij hoeft niets te installeren of bij te werken. De prijs is dat de aanbieder ook bepaalt hoe de software eruitziet en wanneer die verandert."
          ],
          "simpler": [
            "Denk aan een abonnement op een streamingdienst. Je opent de app en kijkt. Het aanbod, de servers en de nieuwe functies zijn van de aanbieder, en je ziet veranderingen pas als ze er zijn."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "shared",
          "title": "Gedeelde verantwoordelijkheid",
          "model": { "id": "eng.itbasics.saas.shared", "after": 0 },
          "teach": [
            "Gedeelde verantwoordelijkheid (shared responsibility) is het principe dat de aanbieder en de klant elk een deel van de beveiliging en het beheer doen. Microsoft en Amazon publiceren daar tabellen voor.\n\nWat bij alle drie bij jou blijft: wie er mag inloggen, welke gegevens je erin zet, en of die kloppen. Een SaaS-aanbieder zorgt dat de dienst draait, maar niet dat een ontslagen medewerker het account kwijtraakt."
          ],
          "why": [
            "Een aanbieder kan het eigen platform beveiligen, maar weet niet wie bij jou in dienst komt of vertrekt. Wie toegang heeft en wat erin staat, bepaal jij, dus dat blijft bij jou."
          ],
          "simpler": [
            "Denk aan een kluis bij de bank. De bank zorgt voor het gebouw en de beveiliging, maar jij beslist wie je sleutel krijgt en wat erin ligt."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "latency",
          "title": "Latentie en edge",
          "teach": [
            "Voor een fabriek telt latentie: de vertraging van een bericht heen en terug, in milliseconden (ms). Binnen het fabrieksnetwerk is dat meestal minder dan 1 ms; naar een clouddatacenter vaak 10 tot 50 ms, afhankelijk van afstand en verbinding. Voor een rapport maakt dat niets uit; voor een machine die binnen een paar milliseconden moet reageren wel.\n\nDaarom zie je edge: een kleine computer bij de lijn die het snelle werk lokaal doet en samenvattingen naar de cloud stuurt."
          ],
          "why": [
            "Elk bericht naar de cloud reist een grote afstand en wacht op antwoord. Die reistijd heet latentie en verdwijnt niet met een snellere computer, alleen door het snelle werk dicht bij de machine te doen."
          ],
          "simpler": [
            "Denk aan een gesprek met een astronaut in een ruimtestation. Elk antwoord komt met een merkbare vertraging. Voor een rustig gesprek maakt dat niet uit, maar wat meteen moet, regel je met hulp die dichtbij is."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "rhythm",
          "title": "Het updateritme van de aanbieder",
          "teach": [
            "Wat experts bespreken: SaaS bespaart beheer, maar je volgt het updateritme van de aanbieder. Een nieuwe versie kan schermen of koppelingen veranderen op een moment dat jou niet uitkomt.\n\nTypische fout: SaaS kiezen “omdat IT dan niets hoeft te doen”, en vergeten dat koppelingen, accounts en datakwaliteit nog steeds werk zijn. Scherpe vraag aan een aanbieder: “Hoe vaak brengen jullie een nieuwe versie uit, en kunnen wij die eerst testen?”"
          ],
          "why": [
            "De aanbieder beheert een versie voor alle klanten, dus een nieuwe versie komt voor iedereen tegelijk. Daardoor bepaalt de aanbieder het moment, ook als het jou niet uitkomt."
          ],
          "simpler": [
            "Denk aan de dienstregeling van de trein. De spoorwegen bepalen wanneer er werkzaamheden zijn en wanneer treinen anders rijden. Past dat jou niet, dan moet je er toch mee leven."
          ],
          "example": {
            "kind": "worked",
            "text": "Een fabriek kiest hoe ze een nieuw kwaliteitssysteem draait.\n\nOptie 1, IaaS: een VM in Azure, de fabriek installeert en patcht Windows, de database en de software zelf. Optie 2, PaaS: de database als dienst in Azure, de leverancier van het kwaliteitssysteem installeert de eigen software erop; Windows-updates zijn weg, applicatie-updates niet. Optie 3, SaaS: de leverancier draait alles, de fabriek logt in via de browser.\n\nBij alle drie blijft de fabriek verantwoordelijk voor de accounts, de koppeling met het ERP (het bedrijfssysteem) en de juistheid van de metingen. Ze kiest SaaS, met een lokale terugvalprocedure op papier als internet wegvalt."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat IT zegt: “Bij SaaS hoeven wij niet te patchen, maar accounts, koppelingen en data blijven gewoon van ons.”",
      "recall": [
        {
          "q": "Je huurt bij een cloudaanbieder virtuele machines en installeert zelf het besturingssysteem en de software. Welk model is dat?",
          "options": [
            "IaaS: je huurt de kale computers",
            "PaaS: je huurt een compleet platform",
            "SaaS: je huurt complete software",
            "On-premises: je koopt eigen computers"
          ],
          "answer": "IaaS: je huurt de kale computers",
          "why": "Je huurt hier alleen de computers; het besturingssysteem en alles daarboven regel je zelf. Dat heet IaaS, infrastructure as a service. Bij PaaS had de aanbieder het besturingssysteem al geregeld, en bij on-premises zou je de computers zelf kopen."
        },
        {
          "q": "In de cloud huur je kale virtuele computers (IaaS), een platform voor je eigen programma (PaaS) of kant-en-klare software (SaaS). Wat blijft in alle drie jouw verantwoordelijkheid?",
          "options": [
            "De fysieke beveiliging van het datacenter van de aanbieder",
            "Updates voor de software die de servers in stukken deelt",
            "Wie er mag inloggen en welke gegevens erin staan",
            "Het vervangen van kapotte hardware in de servers"
          ],
          "answer": "Wie er mag inloggen en welke gegevens erin staan",
          "why": "De aanbieder kan niet weten wie bij jullie uit dienst is of welke gegevens vertrouwelijk zijn. Dus logins en gegevens bewaak je zelf, ook bij kant-en-klare software. Het gebouw en de echte servers zijn altijd voor de aanbieder. Alleen bij IaaS houd je ook het besturingssysteem van je virtuele computer zelf bij."
        },
        {
          "q": "Een kantoorscherm haalt elke vijf seconden nieuwe rapportcijfers uit de cloud. De vertraging naar de cloud (latentie) is 40 milliseconden. Wat concludeer je?",
          "options": [
            "Te traag: het rapport hoort op een computer in de fabriek",
            "Te traag: er is waarschijnlijk iets mis met de lijn",
            "Dat is prima: voor een rapport maakt 40 ms niets uit",
            "Te vaak: om de minuut verversen scheelt vertraging"
          ],
          "answer": "Dat is prima: voor een rapport maakt 40 ms niets uit",
          "why": "Latentie van 10 tot 50 ms is gewoon voor de cloud. Voor een rapport dat om de paar seconden ververst, maakt dat niets uit. Alleen werk dat binnen enkele milliseconden moet reageren, hoort op een computer vlak bij de machine (edge)."
        },
        {
          "q": "Bij software als dienst (SaaS) draait het programma bij de aanbieder. Welk nadeel daarvan wordt vaak vergeten?",
          "options": [
            "Je volgt het updateritme van de aanbieder, ook als het slecht uitkomt",
            "Je moet zelf de servers kopen, plaatsen en na vijf jaar vervangen",
            "Je moet de SaaS-software op de pc’s zelf installeren en bijwerken",
            "Je moet het besturingssysteem van de servers zelf blijven patchen"
          ],
          "answer": "Je volgt het updateritme van de aanbieder, ook als het slecht uitkomt",
          "why": "Iedereen draait dezelfde versie, dus je kunt een update meestal niet uitstellen. Valt die in jullie drukste week, dan ziet een scherm er opeens anders uit of werkt een koppeling niet meer. Vraag daarom vooraf hoe vaak er updates komen en of je ze eerst in een testomgeving kunt proberen."
        },
        {
          "q": "Een fabriek huurt haar kwaliteitsprogramma voortaan als dienst (SaaS) bij een aanbieder. De IT-afdeling vraagt wat zij nog moet doen. Wat klopt? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De keurders openen het programma in hun browser",
            "IT zet het programma op de pc’s van de keurders",
            "De aanbieder zorgt voor de servers en de updates",
            "IT werkt het besturingssysteem van de servers bij",
            "De fabriek koopt het programma één keer en beheert het dan zelf"
          ],
          "answers": [
            "De keurders openen het programma in hun browser",
            "De aanbieder zorgt voor de servers en de updates"
          ],
          "why": "Vergelijk het met webmail: je opent de browser en logt in. De computers, het besturingssysteem en de updates zijn het werk van de aanbieder, en je betaalt voor het gebruik. Dat scheelt werk, maar je bepaalt ook minder zelf, bijvoorbeeld wanneer er een update komt."
        }
      ],
      "practice": [
        {
          "q": "In de cloud huur je kale virtuele computers (IaaS), een platform voor je eigen programma (PaaS) of kant-en-klare software (SaaS). Wie regelt wat?",
          "kind": "match",
          "pairs": [
            [
              "Het besturingssysteem bij IaaS",
              "Jij installeert het en werkt het bij"
            ],
            [
              "Het besturingssysteem bij PaaS",
              "De aanbieder, jij levert je eigen programma aan"
            ],
            [
              "Servers, updates en back-ups van het platform bij SaaS",
              "De aanbieder, jij gebruikt het programma"
            ],
            [
              "De eigen applicatie en data bij PaaS",
              "Jij, ook al draait die op een platform van een ander"
            ]
          ],
          "why": "Hoe verder naar SaaS, hoe meer de aanbieder beheert. Bij IaaS begint jouw werk bij het besturingssysteem, bij PaaS bij de eigen applicatie en data."
        }
      ],
      "situation": {
        "scene": "Bij een verpakkingsbedrijf moet het projectteam kiezen tussen een MES op eigen servers en hetzelfde MES als SaaS. De inkoper wil SaaS “want dan hebben we geen gedoe meer”.",
        "ask": "Welke drie vragen stel je voordat het team kiest?",
        "model": "Wat gebeurt er op de lijn als de internetverbinding een uur wegvalt: kan het MES lokaal door? Hoe vaak brengt de aanbieder een nieuwe versie uit, en kunnen wij die eerst testen voordat die live gaat? En wie doet bij SaaS nog steeds de accounts, de koppeling met het ERP en de datakwaliteit, en hoeveel uur per maand is dat? Dan vergelijken we eerlijk.",
        "rubric": [
          "Vraagt naar werken bij een internetstoring",
          "Vraagt naar updateritme en testen",
          "Benoemt wat bij SaaS toch bij het bedrijf blijft"
        ]
      },
      "sayIt": "Leg een inkoper in 60 seconden het verschil uit tussen IaaS, PaaS en SaaS, met wat bij elk bij het bedrijf zelf blijft.",
      "terms": [
        {
          "term": "IaaS",
          "def": "Infrastructure as a service: je huurt virtuele machines en opslag, en beheert alles daarboven zelf."
        },
        {
          "term": "PaaS",
          "def": "Platform as a service: je huurt een platform zoals een database als dienst; je beheert je eigen applicatie."
        },
        {
          "term": "SaaS",
          "def": "Software as a service: je huurt complete software via de browser; de aanbieder beheert alles."
        },
        {
          "term": "Gedeelde verantwoordelijkheid",
          "def": "Aanbieder en klant doen elk een deel van beveiliging en beheer; toegang en data blijven bij de klant."
        },
        {
          "term": "Latentie",
          "def": "De vertraging van een bericht heen en terug, in milliseconden."
        },
        {
          "term": "Edge",
          "def": "Rekenkracht bij de lijn die snel werk lokaal doet en samenvattingen doorstuurt."
        }
      ]
    },
    {
      "id": "eng.itbasics.backup",
      "gist": "Een back-up telt pas als je die hebt teruggezet; RPO is hoeveel data je mag verliezen, RTO hoe lang het systeem mag uitliggen.",
      "title": "Back-ups, RPO en RTO",
      "pre": [
        {
          "q": "De back-up van het MES (het productiesysteem) draait elke nacht om 02:00. Om 15:00 crasht de server en de schijf is niet te redden. Wat ben je kwijt?",
          "options": [
            "Niets, want er bestaat toch een back-up van het MES",
            "De laatste minuten vóór de crash zelf",
            "Alles wat sinds de back-up van 02:00 is ingevoerd",
            "Een hele week aan productiedata van het MES"
          ],
          "answer": "Alles wat sinds de back-up van 02:00 is ingevoerd",
          "why": "Alles na de laatste back-up van 02:00 is weg, ook wat daarna die dag is ingevoerd."
        }
      ],
      "parts": [
        {
          "id": "backup",
          "title": "Back-up en restoretest",
          "teach": [
            "Een back-up is een kopie van gegevens die je terugzet als het origineel weg is: door een kapotte schijf, een fout of ransomware. Een back-up die nooit is teruggezet, is een hoop, geen zekerheid.\n\nDaarom hoort bij een back-up een restoretest: regelmatig een back-up echt terugzetten op een testomgeving en kijken of het systeem daarna werkt. Veel bedrijven ontdekken pas bij een echte crash dat een back-up onvolledig of onleesbaar was."
          ],
          "why": [
            "Een kopie die nooit is teruggezet, kan onleesbaar of onvolledig zijn zonder dat iemand het weet. Alleen een echte terugzet laat zien of het systeem daarna werkt."
          ],
          "simpler": [
            "Denk aan een reservesleutel in een la. Zolang je die nooit hebt geprobeerd, weet je niet of de sleutel in het slot past. Pas door te proberen weet je het zeker."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "rporto",
          "title": "RPO en RTO",
          "teach": [
            "RPO (recovery point objective) is hoeveel data je maximaal mag verliezen, uitgedrukt in tijd terug vanaf de storing. Een back-up elke nacht geeft een RPO van tot 24 uur: crasht het systeem vlak voor de volgende back-up, dan is een hele dag weg.\n\nRTO (recovery time objective) is hoe lang het systeem maximaal mag uitliggen voordat het onacceptabele schade geeft. Een RTO van 4 uur betekent: binnen 4 uur moet het weer draaien, geteld vanaf de storing en niet vanaf de melding."
          ],
          "why": [
            "Dataverlies hangt af van het moment van de laatste kopie, dus RPO kijkt terug in de tijd. Stilstand hangt af van hoe snel alles weer draait, dus RTO kijkt vooruit."
          ],
          "simpler": [
            "Denk aan een tekstverwerker die regelmatig automatisch opslaat. Valt de computer uit, dan ben je alleen kwijt wat je sinds het opslaan typte. Hoe lang het duurt voordat je weer kunt typen, is een aparte vraag."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "cost",
          "title": "Wat het kost",
          "model": { "id": "eng.itbasics.backup.cost", "after": 0 },
          "teach": [
            "De twee kijken verschillende kanten op. RPO kijkt terug: hoeveel werk is weg. RTO kijkt vooruit: hoe lang staan we stil. Allebei kosten ze geld: een RPO van 15 minuten vraagt veel vaker back-ups of een live kopie; een RTO van 1 uur vraagt een reservesysteem dat klaarstaat.\n\nDe norm komt uit de business, niet uit IT: wat kost een uur verloren data, en wat kost een uur stilstand?"
          ],
          "why": [
            "Een korter RPO vraagt vaker kopiëren, een korter RTO vraagt een klaarstaand reservesysteem. Beide kosten geld, en alleen de business weet wat een uur verlies waard is."
          ],
          "simpler": [
            "Denk aan een noodstroomaggregaat bij een evenement. Een aggregaat dat meteen overneemt kost meer dan een aggregaat dat je pas na een tijdje kunt starten. Wat het waard is, hangt af van wat een stroomstoring op dat evenement kost."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "rule",
          "title": "De 3-2-1-regel",
          "model": { "id": "eng.itbasics.backup.rule", "after": 0 },
          "teach": [
            "Een veelgebruikte vuistregel is de 3-2-1-regel: 3 kopieën van je data, op 2 verschillende soorten opslag, waarvan 1 buiten het gebouw. Omdat ransomware ook back-ups versleutelt, voegen veel organisaties een kopie toe die niet aan te passen is: een immutable back-up, die zelfs een beheerder een tijd lang niet kan wissen of wijzigen.\n\nVoor OT geldt nog iets: ook de PLC-programma’s (de programma’s in de machinebesturing) en de instellingen van machines horen in de back-up."
          ],
          "why": [
            "Elke kopie kan om een andere reden verdwijnen: een kapotte schijf, brand of ransomware. Andere opslag, een andere plek en een kopie die niet te wijzigen is, laten minstens een kopie overleven."
          ],
          "simpler": [
            "Denk aan familiefoto’s die je op papier in een map, op een schijf en bij een familielid bewaart. Gaat de schijf stuk of brandt je woning af, dan bestaat er nog altijd een kopie."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "limits",
          "title": "Niet alles even kritisch",
          "teach": [
            "Wat experts bespreken: hoe streng je de RPO en RTO zet per systeem. Niet alles is even kritisch: het MES dat orders naar de lijn stuurt wel, het archief met oude rapporten niet.\n\nTypische fout: één RPO en RTO voor alles, die niemand met productie heeft afgestemd. Scherpe vraag aan IT: “Wanneer hebben jullie voor het laatst het MES uit een back-up teruggezet, en hoe lang duurde dat?” Het antwoord is je echte hersteltijd."
          ],
          "why": [
            "Systemen verschillen in wat verlies kost: een MES dat orders naar de lijn stuurt kost direct productie, een archief niet. Een norm voor alles is dus voor het ene te streng en voor het andere te los."
          ],
          "simpler": [
            "Denk aan de beveiliging in een museum. De beroemdste schilderijen hangen achter extra glas en alarm, de gewone posters in de gang niet. Voor alles dezelfde beveiliging is te duur of te los."
          ],
          "example": {
            "kind": "faded",
            "text": "Een historian maakt elke 6 uur een back-up: om 00:00, 06:00, 12:00 en 18:00. Terugzetten op een reserveserver duurt bij de laatste test 3 uur, en het opnieuw koppelen aan de lijnen nog 1 uur.\n\nRPO in het slechtste geval: crash vlak voor de volgende back-up, dus bijna 6 uur data weg.",
            "ask": "Wat is de RTO die je in de praktijk haalt, en past die als productie zegt: “Na 2 uur zonder historian missen we onze kwaliteitsregistratie”?",
            "reveal": "Werkelijke hersteltijd: 3 + 1 = 4 uur. Dat is 2 uur meer dan productie accepteert.\n\nOpties: een tweede historian die live meeloopt (duurder, RTO in minuten), of tijdens een storing de kwaliteitsmetingen tijdelijk op papier of lokaal op de machine vastleggen. Het besluit hoort bij productie en IT samen, met de kosten van elke optie op tafel."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat IT zegt: “Onze RPO voor het MES is een kwartier, de RTO vier uur. Dat hebben we vorige maand met een restoretest ook echt gehaald.”",
      "recall": [
        {
          "q": "Een klant eist dat bij een storing hooguit een uur aan productiedata verloren mag gaan. Welke afspraak legt dat vast?",
          "options": [
            "De RPO, het maximale dataverlies uitgedrukt in tijd",
            "De RTO, de maximale tijd dat het systeem uit mag liggen",
            "De bewaartermijn: hoe lang oude back-ups bewaard blijven",
            "De SLA-afspraak: hoeveel van de maand het systeem beschikbaar moet zijn"
          ],
          "answer": "De RPO, het maximale dataverlies uitgedrukt in tijd",
          "why": "De RPO kijkt terug: hoeveel werk mag er weg zijn? Bij een RPO van een uur moet je dus minstens elk uur een kopie maken. De RTO kijkt vooruit: hoe lang mag het duren voor alles weer draait? Een systeem kan snel terug zijn en toch een dag aan gegevens missen."
        },
        {
          "q": "Het productiesysteem crasht om 02:00, maar de storingsdienst krijgt pas om 03:30 een melding. Om 07:00 draait alles weer. De afgesproken hersteltijd (RTO) is hooguit 4 uur. De dienst zegt: “Wij deden er 3,5 uur over.” Is de afspraak gehaald?",
          "options": [
            "Nee, want de anderhalf uur zonder melding telt ook mee",
            "Ja, want herstellen kan pas als er een melding is",
            "Ja, want ’s nachts lag de productie toch al stil",
            "Dat weet je pas als je weet hoeveel gegevens er weg zijn"
          ],
          "answer": "Nee, want de anderhalf uur zonder melding telt ook mee",
          "why": "De RTO gaat over hoe lang het systeem plat mag liggen, en dat was van 02:00 tot 07:00: vijf uur. De dienst werkte snel, maar voor de fabriek telt de hele stilstand. Betere bewaking helpt hier dus meer dan sneller herstellen. Hoeveel gegevens er weg mogen zijn, is een andere afspraak: de RPO."
        },
        {
          "q": "Een fabriek bewaart kopieën van haar data op een schijf naast de server. Ze wil ook verder kunnen na een brand, of na ransomware die het hele netwerk versleutelt. Welke afspraak helpt daarbij het best?",
          "options": [
            "Drie kopieën op twee soorten opslag, in een kast in de serverruimte",
            "Twee kopieën op dezelfde soort schijf, in een kluis op kantoor",
            "Drie kopieën op twee soorten opslag, één in een andere stad op hetzelfde netwerk",
            "Drie kopieën op twee soorten opslag, één elders en los van het netwerk"
          ],
          "answer": "Drie kopieën op twee soorten opslag, één elders en los van het netwerk",
          "why": "Dit is de 3-2-1-regel, met één ding extra. Gaat een schijf stuk, dan heb je nog kopieën. Brandt het gebouw af, dan ligt er een elders. En ransomware versleutelt alles waar ze bij kan, dus die ene kopie moet los staan of niet te wijzigen zijn."
        },
        {
          "q": "IT zegt: “We hebben back-ups, dus we zijn veilig.” Wat is de beste vervolgvraag?",
          "options": [
            "Hoeveel kost de back-upsoftware jullie per jaar aan licenties en support?",
            "Wanneer is er voor het laatst een back-up teruggezet, en hoe snel?",
            "Welk merk en type schijven gebruiken jullie voor de back-ups?",
            "Hoeveel gigabyte is de nachtelijke back-up van het MES groot?"
          ],
          "answer": "Wanneer is er voor het laatst een back-up teruggezet, en hoe snel?",
          "why": "Alleen een restoretest bewijst dat de back-up werkt, en geeft je de echte hersteltijd. Tot de eerste restoretest is het de back-up van Schrödinger: hij werkt en werkt niet."
        },
        {
          "q": "Je spreekt met IT af hoeveel data een systeem mag verliezen (RPO) en hoelang herstellen mag duren (RTO). Welke afspraken zijn verstandig? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Iedere nacht een back-up, zodat we hooguit een kwartier data verliezen",
            "Strengere doelen voor het productiesysteem dan voor een oud archief",
            "Eerst uitzoeken wat een uur dataverlies en een uur stilstand kosten",
            "Dezelfde RPO en RTO voor het hele bedrijf, dat is eenvoudig",
            "Een keer echt terugzetten, om de hersteltijd te weten"
          ],
          "answers": [
            "Strengere doelen voor het productiesysteem dan voor een oud archief",
            "Eerst uitzoeken wat een uur dataverlies en een uur stilstand kosten",
            "Een keer echt terugzetten, om de hersteltijd te weten"
          ],
          "why": "Het MES kost direct productie en een archief niet, dus de doelen verschillen per systeem. De business bepaalt de norm en een restoretest geeft de echte hersteltijd. Een nachtelijke back-up geeft een RPO van een dag."
        }
      ],
      "practice": [
        {
          "q": "Je bekijkt hoe een fabriek haar back-ups regelt. Wat lost elk van deze op, of wat betekent het?",
          "kind": "match",
          "pairs": [
            [
              "Restoretest",
              "Laat zien dat de back-up echt werkt"
            ],
            [
              "Kopie buiten het gebouw",
              "Overleeft een brand in de serverruimte"
            ],
            [
              "Immutable back-up",
              "Overleeft ransomware die back-ups versleutelt"
            ],
            [
              "Een back-up elke nacht",
              "Tot een dag aan data kan weg zijn"
            ]
          ],
          "why": "Een back-up die je nooit terugzet, is een gok; de restoretest neemt die weg. Een kopie buiten het gebouw blijft over na een brand. Immutable betekent dat niemand de kopie kan wijzigen, ook een aanvaller niet. En wie één keer per nacht kopieert, mist na een crash alles van die dag."
        }
      ],
      "situation": {
        "scene": "Na een stroomstoring lag het MES bij een toeleverancier 9 uur plat en waren 5 uur aan productiemeldingen weg. De operationeel directeur vraagt jou en de IT-manager om “dit nooit meer”.",
        "ask": "Hoe pak je het gesprek aan?",
        "model": "Laten we per systeem vastleggen wat productie acceptabel vindt: hoeveel uur data mag weg, dat is de RPO, en hoe lang mag het plat, dat is de RTO. Voor het MES zou ik denken aan minder dan een kwartier en een paar uur. Daarna toetst IT wat er nodig is om dat te halen, met de kosten erbij, en bewijzen we het met een restoretest. “Nooit meer” kost oneindig veel; een afgesproken norm kunnen we halen.",
        "rubric": [
          "Vertaalt “nooit meer” naar een RPO en RTO per systeem",
          "Laat productie de norm bepalen en IT de oplossing en kosten",
          "Vraagt om een restoretest als bewijs"
        ]
      },
      "sayIt": "Leg een operationeel directeur in 60 seconden het verschil uit tussen RPO en RTO, met het MES als voorbeeld.",
      "terms": [
        {
          "term": "Back-up",
          "def": "Kopie van gegevens die je terugzet als het origineel weg is."
        },
        {
          "term": "Restoretest",
          "def": "Een back-up echt terugzetten en controleren of het systeem daarna werkt."
        },
        {
          "term": "RPO",
          "def": "Recovery point objective: hoeveel data je maximaal mag verliezen, in tijd terug vanaf de storing."
        },
        {
          "term": "RTO",
          "def": "Recovery time objective: hoe lang een systeem maximaal mag uitliggen."
        },
        {
          "term": "3-2-1-regel",
          "def": "Drie kopieën, op twee soorten opslag, waarvan één buiten het gebouw."
        },
        {
          "term": "Immutable back-up",
          "def": "Back-up die een tijd lang door niemand gewist of gewijzigd kan worden, ook niet door ransomware."
        }
      ]
    },
    {
      "id": "eng.itbasics.availability",
      "gist": "Beschikbaarheid van een keten is het product van de schakels, en elke extra 9 kost meer; vraag eerst wat een uur uitval kost.",
      "title": "Beschikbaarheid en wat uitval kost",
      "pre": [
        {
          "q": "Een cloudaanbieder belooft 99,9% beschikbaarheid per jaar. Wat betekent die belofte?",
          "options": [
            "Het systeem werkt zonder één onderbreking per jaar",
            "Een klein deel van de tijd mag het systeem uitvallen",
            "Het systeem valt één keer per jaar uit voor onderhoud",
            "Het systeem is op 99,9% van de dagen van het jaar beschikbaar"
          ],
          "answer": "Een klein deel van de tijd mag het systeem uitvallen",
          "why": "De belofte gaat over uren, niet over dagen of over het aantal storingen. 0,1% van een jaar is bijna 9 uur. Zo lang mag het systeem dus stilliggen zonder dat de aanbieder zijn belofte breekt, in één keer of verdeeld. Vraag daarom ook wat er gebeurt als het net tijdens jullie dienst is."
        }
      ],
      "parts": [
        {
          "id": "sla",
          "title": "Procenten, uren en de SLA",
          "teach": [
            "Beschikbaarheid is het deel van de tijd dat een systeem werkt, in procenten. Een jaar heeft 8.760 uur. 99% beschikbaar betekent tot 87,6 uur uitval per jaar; 99,9% tot 8,76 uur; 99,99% tot ongeveer 53 minuten.\n\nElke extra 9 kost flink meer: dubbele servers, een tweede datacenter, mensen die ’s nachts opstaan. De vraag is dus nooit “hoe hoog kan het”, maar “wat kost een uur uitval ons, en wanneer valt het?”",
            "Een SLA (service level agreement) is de afspraak met een leverancier over beschikbaarheid, reactietijd en wat er gebeurt als de leverancier die niet haalt. Lees de SLA goed: vaak telt gepland onderhoud niet mee, wordt beschikbaarheid per maand gemeten, en is de vergoeding bij overschrijding meestal een korting op de maandprijs (servicecredits).\n\nDie korting dekt zelden de echte schade. Een SLA van 99,9% voor een MES dat de lijn stuurt beschermt je dus niet tegen 8 uur stilstand op een drukke dag."
          ],
          "why": [
            "Elke extra negen maakt het toegestane aantal uren uitval ongeveer tien keer kleiner. Om dat vol te houden heb je steeds meer reserve nodig, en reserve kost geld.",
            "Een SLA legt vast wat de leverancier belooft en wat die terugbetaalt als het misgaat. De vergoeding staat los van jouw schade, dus een SLA beloont slechte service, maar verzekert niet tegen stilstand."
          ],
          "simpler": [
            "Denk aan een lift die bijna altijd werkt. Wil je dat die ook in het weekend en bij storm blijft rijden, dan heb je reserveonderdelen en monteurs op afroep nodig. Elke extra eis kost meer.",
            "Denk aan een bezorgdienst voor bruidstaarten die belooft op tijd te zijn. Komt de taart te laat, dan krijg je je geld terug. Maar de bruiloft is intussen verpest en daarvoor krijg je niets."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "failover",
          "title": "Failover en store-and-forward",
          "teach": [
            "Hoge beschikbaarheid (high availability) bereik je met dubbel uitgevoerde systemen. Failover is het automatisch overschakelen naar een reservesysteem als het hoofdsysteem uitvalt, binnen seconden tot minuten.\n\nVoor de vloer telt ook wat er gebeurt als alles toch uitvalt. Store-and-forward betekent dat een machine of edge-computer zijn data lokaal bewaart en doorstuurt zodra de verbinding terug is. Zo raak je bij een korte storing geen data kwijt."
          ],
          "why": [
            "Met een tweede systeem dat meedraait, kan het werk binnen seconden verhuizen als het eerste uitvalt. Lokale opslag vangt data op zolang de verbinding weg is en stuurt die daarna door."
          ],
          "simpler": [
            "Denk aan een vliegtuig. De copiloot zit er al en neemt meteen over als de gezagvoerder uitvalt. De zwarte doos bewaart ondertussen alles tot het later kan worden uitgelezen."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "fallback",
          "title": "De terugvalprocedure",
          "teach": [
            "Een terugvalprocedure is het vooraf afgesproken alternatief als een systeem uitvalt: orders op papier, etiketten van een lokale printer, tellingen op een formulier dat later wordt ingevoerd. Dat werkt alleen als mensen de procedure kennen en die af en toe geoefend wordt.\n\nDe beste beschikbaarheid voor de lijn komt vaak uit de combinatie: een redelijk betrouwbaar systeem, lokale buffering en een terugvalprocedure die iedereen kent, niet uit de hoogste SLA."
          ],
          "why": [
            "Een systeem dat uitvalt, stopt de lijn alleen als er geen ander pad is. Een vooraf afgesproken alternatief laat het werk doorgaan, maar werkt alleen als mensen het kennen en geoefend hebben."
          ],
          "simpler": [
            "Denk aan een buitenfeest met een plan voor regen. Een tent staat klaar en iedereen weet waar de tafels heen gaan. Zonder afspraak raakt iedereen in de war zodra het begint te druppelen."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "chain",
          "title": "De hele keten telt",
          "teach": [
            "Wat experts bespreken: of je beschikbaarheid meet als “de server draait” of als “de operator kan werken”. Een server kan 100% draaien terwijl de koppeling met het ERP al uren hapert.\n\nTypische fout: een hoge SLA inkopen, terwijl de netwerkverbinding naar de cloud één kabel is. In een keten vermenigvuldig je de beschikbaarheden: 99,9% × 99,5% is zo’n 99,4%, lager dan elke schakel apart. Scherpe vraag: “Wat is de beschikbaarheid van de hele keten, van de operator tot het datacenter?”"
          ],
          "why": [
            "Alleen als alle schakels tegelijk werken, werkt het geheel. Daarom ligt de beschikbaarheid van de keten onder die van elke schakel apart."
          ],
          "simpler": [
            "Denk aan een ouderwets lichtsnoer waarin alle lampjes in een rij zijn geschakeld. Valt een lampje uit, dan gaat de hele rij uit. Hoe meer lampjes, hoe groter de kans dat de rij ergens stuk is."
          ],
          "example": {
            "kind": "faded",
            "text": "Het MES stuurt de orders naar vier lijnen. Als het uitvalt, stoppen de lijnen na een kwartier, omdat ze geen nieuwe orders en etiketten krijgen. Eén uur stilstand van alle vier lijnen kost samen €12.000 aan gemiste dekking.\n\nOptie A: één server, verwacht zo’n 99,5% beschikbaar: ongeveer 44 uur uitval per jaar.",
            "ask": "Optie B is een cluster met failover, zo’n 99,95% beschikbaar, dus ongeveer 4 uur uitval per jaar, voor €40.000 per jaar extra. Wat is dat verschil per jaar waard, en is het de moeite?",
            "reveal": "Zo’n 40 uur minder uitval per jaar. Bij €12.000 per uur is dat ongeveer een half miljoen euro per jaar, tegen €40.000 extra kosten.\n\nOp papier ruim de moeite. Twee kanttekeningen: niet elke uitval valt in productietijd, en een terugvalprocedure met lokale etiketten kan een deel van de schade ook al voorkomen. Reken beide door voordat je beslist."
          },
          "ask": [
            "r0",
            "r3"
          ]
        }
      ],
      "said": "Wat IT zegt: “De SLA is 99,9% per maand, exclusief gepland onderhoud. Dat zegt nog niets over jullie lijnen op maandagochtend.”",
      "recall": [
        {
          "q": "Een operator heeft twee dingen nodig om te werken: het productiesysteem in de cloud (99,95% beschikbaar) en de internetlijn van de fabriek (99,0%). Ze vallen los van elkaar uit. Hoe beschikbaar zijn ze samen ongeveer?",
          "options": [
            "Zo’n 99,95%: de beste van de twee telt",
            "Net onder 99,0%: iets lager dan de slechtste",
            "Gelijk aan 99,0%: de slechtste van de twee telt",
            "Zo’n 99,5%: het gemiddelde van de twee"
          ],
          "answer": "Net onder 99,0%: iets lager dan de slechtste",
          "hint": "Stel je een jaar voor waarin allebei weleens uitvallen. Wanneer kan de operator niet werken?",
          "why": "Je vermenigvuldigt de beschikbaarheden: 0,9995 × 0,99 is ruim 0,989. Dat ligt iets onder de slechtste van de twee, want elk van beide kan het werk stilleggen."
        },
        {
          "q": "Door een korte netwerkstoring kan een sensor zijn metingen niet naar de server sturen. De sensor werkt met store-and-forward. Wat gebeurt er met die metingen?",
          "options": [
            "De metingen gaan via een tweede kabel alsnog naar de server",
            "De metingen gaan zolang naar een server in een ander datacenter",
            "De metingen blijven bij de sensor wachten en gaan later alsnog",
            "De metingen worden later op de server geschat uit de vorige"
          ],
          "answer": "De metingen blijven bij de sensor wachten en gaan later alsnog",
          "why": "Store-and-forward betekent bewaren en doorsturen. De metingen wachten in het geheugen bij de sensor tot de server weer bereikbaar is, dus je mist niets. Duurt de storing te lang, dan raakt dat geheugen vol. Een tweede kabel heet redundantie, overschakelen naar een reservesysteem heet failover."
        },
        {
          "q": "Een leverancier beloofde in het contract (de SLA) een minimale beschikbaarheid. Die haalt hij niet: jullie lijnen stonden 8 uur stil. Wat krijg je meestal vergoed?",
          "options": [
            "Een korting op de maandprijs van de dienst",
            "De productieschade van de acht uur stilstand",
            "Niets, want een SLA is juridisch niet afdwingbaar",
            "Het recht om per direct van leverancier te wisselen"
          ],
          "answer": "Een korting op de maandprijs van de dienst",
          "why": "SLA-vergoedingen zijn meestal servicecredits: een deel van de maandprijs terug, ver onder de echte schade. Reken ook even mee: 99,9% per maand laat 43 minuten uitval toe, en die vallen niet vanzelf in de pauze."
        },
        {
          "q": "De server van het productiesysteem (MES) draaide deze maand de hele tijd en antwoordt snel. Toch komen op sommige dagen orders niet door, bij operators in alle ploegen. Wat is de beste conclusie?",
          "options": [
            "De operators hebben extra uitleg nodig over orders melden",
            "De leverancier van de server moet strengere afspraken krijgen",
            "De server heeft te weinig capaciteit voor de drukste dagen",
            "De weg van scherm tot bedrijfssysteem moet worden gemeten"
          ],
          "answer": "De weg van scherm tot bedrijfssysteem moet worden gemeten",
          "why": "Een order gaat van het scherm via het netwerk naar de server, en via een koppeling naar het bedrijfssysteem. Hapert één stap, dan komt de order niet door, ook al draait de server prima. Uitleg past als het bij een paar mensen misgaat, meer capaciteit als de server traag wordt."
        },
        {
          "q": "Vorige week viel het productiesysteem uit en stond de lijn vier uur stil. Jij schrijft een noodprocedure, zodat de lijn de volgende keer kan doordraaien. Wat zet je erin? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Orders op papier gebruiken",
            "Doordraaien zonder te tellen en de aantallen later schatten",
            "Etiketten printen op een lokale printer",
            "Tellingen op een formulier dat later wordt ingevoerd",
            "De procedure oefenen met de mensen die ermee werken"
          ],
          "answers": [
            "Orders op papier gebruiken",
            "Etiketten printen op een lokale printer",
            "Tellingen op een formulier dat later wordt ingevoerd",
            "De procedure oefenen met de mensen die ermee werken"
          ],
          "why": "Als het systeem uitvalt, moet de lijn verder kunnen met wat er dan nog is: papier, een printer die niet van het netwerk afhangt en een formulier. Oefen het vooraf, want tijdens een storing is er geen tijd om uit te zoeken hoe het werkt. Schat je de aantallen achteraf, dan klopt je voorraad niet meer."
        }
      ],
      "practice": [
        {
          "q": "Drie cloudaanbieders beloven hoeveel van het jaar hun systeem werkt. Zet ze op volgorde, van de meeste naar de minste uren uitval die je moet slikken.",
          "kind": "order",
          "items": [
            "99% van het jaar beschikbaar",
            "99,9% van het jaar beschikbaar",
            "99,99% van het jaar beschikbaar"
          ],
          "why": "Het lijkt bijna hetzelfde, maar elke negen erbij maakt de uitval tien keer kleiner. Bij 99% mag het systeem zo’n 88 uur per jaar platliggen, bij 99,9% zo’n 9 uur en bij 99,99% zo’n 53 minuten."
        }
      ],
      "situation": {
        "scene": "Bij een zuivelfabriek wil IT een duur cluster met failover voor het MES. De financieel directeur vindt het te duur en vraagt jou: “Is dat nou echt nodig?”",
        "ask": "Hoe help je de financieel directeur beslissen?",
        "model": "Laten we het uitrekenen. Wat kost een uur stilstand van de lijnen als het MES uitvalt, en hoeveel uur uitval per jaar verwachten we met en zonder cluster? Het verschil maal de kosten per uur zet je tegen de extra kosten. Daarnaast kijken we wat een terugvalprocedure met lokale etiketten al oplevert. Dan beslis je op cijfers, niet op gevoel van IT of van financiën.",
        "rubric": [
          "Vraagt de kosten van een uur stilstand",
          "Vergelijkt verwachte uitval met en zonder cluster tegen de extra kosten",
          "Noemt een goedkoper alternatief zoals een terugvalprocedure"
        ]
      },
      "sayIt": "Leg een financieel directeur in 60 seconden uit wat 99,9% beschikbaarheid in uren betekent en waarom een SLA de schade niet dekt.",
      "terms": [
        {
          "term": "Beschikbaarheid",
          "def": "Het deel van de tijd dat een systeem werkt, in procenten; 99,9% is tot 8,76 uur uitval per jaar."
        },
        {
          "term": "SLA",
          "def": "Service level agreement: afspraak met een leverancier over beschikbaarheid, reactietijd en vergoeding."
        },
        {
          "term": "Failover",
          "def": "Automatisch overschakelen naar een reservesysteem als het hoofdsysteem uitvalt."
        },
        {
          "term": "Store-and-forward",
          "def": "Data lokaal bewaren bij een storing en doorsturen zodra de verbinding terug is."
        },
        {
          "term": "Terugvalprocedure",
          "def": "Het vooraf afgesproken alternatief, zoals werken op papier, als een systeem uitvalt."
        }
      ]
    },
    {
      "id": "eng.itbasics.tables",
      "gist": "Elk gegeven staat op één plek: een primaire sleutel maakt elke rij uniek en een vreemde sleutel verwijst naar een andere tabel.",
      "title": "Tabellen, rijen en sleutels",
      "pre": [
        {
          "q": "In het productiesysteem (MES) staat een stilstand van “Pers 3”. Er blijken twee machines te zijn die zo heten, in twee hallen. Wat had deze verwarring voorkomen?",
          "options": [
            "Een vaste lijst met namen om uit te kiezen",
            "Een kolom met de starttijd van de stilstand",
            "Een controle op typefouten in de naam",
            "Een eigen nummer voor elke machine"
          ],
          "answer": "Een eigen nummer voor elke machine",
          "why": "Uit een vaste lijst kies je nog steeds “Pers 3”, zonder te weten welke. Een typefout was het ook niet: beide machines heten echt zo. Een uniek nummer per machine, de primaire sleutel, wijst er altijd één aan, ook als een naam verandert. De starttijd zegt niet in welke hal het was."
        }
      ],
      "parts": [
        {
          "id": "basics",
          "title": "Database, tabel en kolomtypes",
          "teach": [
            "Een database is een georganiseerde verzameling gegevens die een programma kan opslaan, zoeken en bijwerken. Achter bijna elk MES, ERP (bedrijfssysteem) en historian (database voor machinewaarden) zit er een; bekende merken zijn Microsoft SQL Server, Oracle en PostgreSQL.\n\nDe meeste bedrijfssystemen gebruiken een relationele database (relational database): de gegevens staan in tabellen die naar elkaar verwijzen.",
            "Een tabel lijkt op een Excel-blad met vaste regels. Elke rij is één ding: één order, één stilstand, één machine. Elke kolom is één eigenschap van dat ding: ordernummer, starttijd, duur in minuten, reden.\n\nAnders dan in Excel ligt per kolom vast wat erin mag: een datum, een getal, tekst van maximaal 50 tekens. Typ je “ongeveer 10” in een kolom voor minuten, dan weigert de database het. Dat is lastig, en precies de bedoeling."
          ],
          "why": [
            "Een database bewaart gegevens op een vaste, doorzoekbare manier. Bij een relationele database staan ze in tabellen die naar elkaar verwijzen, zodat een programma ze snel kan vinden en bijwerken.",
            "De database controleert bij het invullen of een waarde past bij het soort kolom. Zo komt er geen rommel in de data en kun je er later betrouwbaar mee rekenen."
          ],
          "simpler": [
            "Denk aan een parkeergarage met genummerde vakken. Elke auto heeft een eigen vak, en met het nummer vind je een auto snel terug. Een database is zo’n garage voor een programma.",
            "Denk aan een plakboek met een vakje voor elk plaatje. In dat vakje past alleen het juiste soort plaatje, ander materiaal past er niet in. Een kolom werkt zo: er past alleen het juiste soort gegeven in."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "keys",
          "title": "Primaire en vreemde sleutel",
          "teach": [
            "Een primaire sleutel (primary key) is de kolom die elke rij uniek maakt, zoals een machinenummer of ordernummer. Twee rijen met dezelfde sleutel kunnen niet bestaan.\n\nEen vreemde sleutel (foreign key) is een kolom die naar de primaire sleutel van een andere tabel wijst. In de tabel met stilstanden staat niet de machinenaam, maar het machinenummer M-0317. Wil je de naam weten, dan zoek je M-0317 op in de tabel met machines."
          ],
          "why": [
            "Een primaire sleutel maakt een rij aanwijsbaar zonder dubbelzinnigheid. Een vreemde sleutel bewaart alleen dat nummer, zodat je de rest altijd in de andere tabel kunt opzoeken."
          ],
          "simpler": [
            "Denk aan een burgerservicenummer. Namen kunnen vaker voorkomen, maar het nummer hoort bij een persoon. Een formulier dat alleen dat nummer noemt, wijst toch naar de juiste persoon."
          ],
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "oneplace",
          "title": "Elk gegeven op één plek",
          "model": { "id": "eng.itbasics.tables.oneplace", "after": 0 },
          "teach": [
            "Waarom die omweg? Omdat je elk gegeven dan maar op één plek bewaart. Krijgt Pers 3 een nieuwe naam, dan pas je één rij aan in de tabel met machines, en alle 4.000 stilstanden van die pers kloppen meteen weer.\n\nIn Excel zou je 4.000 cellen moeten aanpassen, en er gaat er altijd één mis. Dit principe, elk gegeven op één plek, heet normaliseren (normalisation)."
          ],
          "why": [
            "Staat een gegeven op een plek, dan pas je bij een wijziging ook maar een plek aan. Staat het op veel plekken, dan blijft er vroeg of laat een oude versie staan."
          ],
          "simpler": [
            "Denk aan een wachtwoordmanager. Verander je daar een wachtwoord, dan werkt het overal waar je het gebruikt. Staan de wachtwoorden verspreid op briefjes, dan vergeet je er altijd wel een."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "practice",
          "title": "Wat je in de praktijk ziet",
          "teach": [
            "Wat je in de praktijk ziet: tabellen met honderd kolommen en namen als ZZ_STOP_RSN_CD, omdat een leverancier ze zo heeft gemaakt. Vraag om een datamodel (data model): een tekening van de tabellen en hoe ze aan elkaar hangen.\n\nTypische fout: een machine of artikel dat in twee systemen een ander nummer heeft. Scherpe vraag: “Is het machinenummer in het MES hetzelfde als in het onderhoudssysteem, en zo niet, waar staat de vertaling?”"
          ],
          "why": [
            "Een leverancier kiest namen en nummers voor het eigen gemak. Zonder tekening van het datamodel moet je raden hoe tabellen samenhangen, en twee systemen raken niet zomaar aan elkaar gekoppeld."
          ],
          "simpler": [
            "Denk aan stadsplattegronden waarop dezelfde straat per kaart een andere naam heeft. Zonder lijstje dat de namen aan elkaar koppelt, vind je de straat van de ene kaart niet terug op de andere."
          ],
          "example": {
            "kind": "worked",
            "text": "Een MES heeft drie tabellen. Machines: machinenummer (primaire sleutel), naam, hal. Orders: ordernummer (primaire sleutel), artikel, aantal. Stilstanden: stopnummer (primaire sleutel), machinenummer, ordernummer, starttijd, minuten, reden.\n\nStap 1: in Stilstanden zijn machinenummer en ordernummer vreemde sleutels. Stap 2: rij 88412 zegt: M-0317, order 50021, 14:05, 23 minuten, “materiaal”. Stap 3: in Machines staat M-0317 als “Pers 3, hal B”. Stap 4: zo weet je dat Pers 3 in hal B 23 minuten stond op order 50021, zonder dat de naam in Stilstanden staat."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat de data-analist zegt: “Koppel niet op machinenaam, die is niet uniek. Gebruik het machinenummer, dat is de sleutel.”",
      "recall": [
        {
          "q": "In een tabel met machines staat “Pers 3” twee keer, want twee hallen hebben er een. Toch moet de database steeds de goede rij vinden. Daarvoor heeft de tabel een primaire sleutel. Wat is dat?",
          "options": [
            "Een kolom met een waarde die per rij verschilt",
            "Het wachtwoord waarmee je de tabel opent",
            "De belangrijkste tabel van de database",
            "De eerste rij van een tabel, met de kolomnamen"
          ],
          "answer": "Een kolom met een waarde die per rij verschilt",
          "why": "Denk aan een personeelsnummer: twee mensen kunnen Jan de Vries heten, maar elk nummer hoort bij één persoon. Een tabel heeft zo’n kolom nodig om precies de goede rij te vinden. De database weigert daarom een tweede rij met hetzelfde nummer."
        },
        {
          "q": "In een database staat een tabel met machines: één rij per machine, elk met een eigen nummer. In een andere tabel, met stilstanden, staat bij elke stop ook zo’n machinenummer, bijvoorbeeld M-0317. Wat doet dat nummer in de tabel met stilstanden?",
          "options": [
            "Het geeft de stilstand een eigen nummer dat maar één keer voorkomt",
            "Het is een losse notitie die met geen andere tabel verbonden is",
            "Het verwijst naar de rij van die machine in de andere tabel",
            "Het telt hoeveel stilstanden die machine tot nu toe heeft gehad"
          ],
          "answer": "Het verwijst naar de rij van die machine in de andere tabel",
          "why": "Via M-0317 vindt de database de naam en de hal van die machine, zonder dat je die bij elke stop hoeft over te typen. Zo’n verwijzing heet een vreemde sleutel. Uniek maakt het een stilstand niet, want dezelfde machine kan tien keer stilstaan."
        },
        {
          "q": "In de tabel met stilstanden staat bij elke stop het personeelsnummer van de operator. Een ploegleider wil dat in elke rij ook het mobiele nummer van de operator komt, ingetypt bij de stop. Wat vind je?",
          "options": [
            "Slecht plan: wisselt iemand van nummer, dan tonen de oudere rijen nog het oude nummer",
            "Slecht plan: een kolom mag geen waarde herhalen, dus een tweede stop wordt geweigerd",
            "Goed plan: de database vernieuwt de oude kopieën zelf zodra iemand een nieuw nummer typt",
            "Goed plan: de kopieën in de rijen dienen als back-up als de personeelstabel stukgaat"
          ],
          "answer": "Slecht plan: wisselt iemand van nummer, dan tonen de oudere rijen nog het oude nummer",
          "hint": "Stel je de tabel met stilstanden over een jaar voor.",
          "why": "Elk gegeven hoort op één plek: het mobiele nummer staat in de personeelstabel, en het personeelsnummer in de stilstandrij verwijst ernaar. Gekopieerd naar veel rijen blijven er oude versies achter."
        },
        {
          "q": "In het vak “minuten stilstand” neemt de database een getal aan en weigert ze tekst. Een ploegleider wil dat operators er ook “ongeveer 10” kunnen invullen. Wat gaat er dan mis?",
          "options": [
            "Operators kunnen het vak dan ook leeg laten",
            "De minuten zijn later niet meer op te tellen",
            "De lijst met stilstanden past niet meer op één scherm",
            "In de andere vakken kan dan ook tekst komen"
          ],
          "answer": "De minuten zijn later niet meer op te tellen",
          "why": "Met “ongeveer 10” kan een rapport niet rekenen, dus het totaal per week klopt niet meer. In een database ligt per kolom vast wat erin mag. Weigeren is dus geen storing, maar een bescherming van je rapport. De regel geldt per kolom, dus andere vakken veranderen niet mee."
        },
        {
          "q": "Je wilt stilstand uit het productiesysteem naast reparaties uit het onderhoudssysteem leggen. Een machine heeft in elk systeem een ander nummer. Wat helpt je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een back-up van de twee databases, want die laat zien hoe de tabellen samenhangen",
            "Een datamodel: een tekening van de tabellen en hoe ze samenhangen",
            "Een lijst met welk nummer in het ene systeem bij welk nummer in het andere hoort",
            "De machines koppelen op naam, want “Pers 3” is overal dezelfde",
            "De leverancier vragen wat een kolom als ZZ_STOP_RSN_CD betekent"
          ],
          "answers": [
            "Een datamodel: een tekening van de tabellen en hoe ze samenhangen",
            "Een lijst met welk nummer in het ene systeem bij welk nummer in het andere hoort",
            "De leverancier vragen wat een kolom als ZZ_STOP_RSN_CD betekent"
          ],
          "why": "Met het datamodel vind je de goede tabellen, met de lijst vertaal je de nummers. Rare kolomnamen koos de leverancier, dus die kan ze uitleggen. Een naam is geen goede sleutel: in twee hallen kan een “Pers 3” staan. Een back-up is een kopie van de gegevens en legt niets uit."
        }
      ],
      "practice": [
        {
          "q": "Je vergelijkt een Excel-blad met stilstanden met een database, waar gegevens in tabellen staan die naar elkaar verwijzen. Wat hoort bij elkaar?",
          "kind": "match",
          "pairs": [
            [
              "In de database krijgt Pers 3 een nieuwe naam",
              "Je past één rij aan"
            ],
            [
              "Afspreken dat je elk gegeven op één plek bewaart",
              "Normaliseren"
            ],
            [
              "In Excel krijgt Pers 3 een nieuwe naam",
              "Je past elke stilstand van die machine aan"
            ],
            [
              "Tabellen die met nummers naar elkaar verwijzen",
              "Een relationele database"
            ]
          ],
          "why": "In Excel staat de naam bij elke stilstand, dus je moet ze allemaal aanpassen en slaat er makkelijk een over. In een database staat de naam één keer, in de tabel met machines. Elk gegeven op één plek bewaren heet normaliseren; tabellen die naar elkaar verwijzen vormen een relationele database."
        }
      ],
      "situation": {
        "scene": "Je wilt bij een meubelfabrikant stilstand uit het MES koppelen aan onderhoudsorders uit het onderhoudssysteem. De analist zegt: “Dat gaat niet, de machinenummers zijn in beide systemen anders.”",
        "ask": "Wat vraag je om het toch mogelijk te maken?",
        "model": "Is er ergens een lijst die het MES-nummer naast het onderhoudsnummer zet, al is het een Excel-bestand bij de technische dienst? Zo niet, kunnen we die samen maken voor de twintig belangrijkste machines? En wie wordt eigenaar van die vertaling, zodat een nieuwe machine er meteen in komt? Dan kunnen we koppelen op die tabel in plaats van op namen.",
        "rubric": [
          "Zoekt een vertaaltabel tussen de twee nummers",
          "Stelt een praktische eerste stap voor als die er niet is",
          "Vraagt wie eigenaar wordt van de vertaling"
        ]
      },
      "sayIt": "Leg een productieleider in 60 seconden uit wat een tabel, een primaire sleutel en een vreemde sleutel zijn.",
      "terms": [
        {
          "term": "Database",
          "def": "Georganiseerde verzameling gegevens die een programma kan opslaan, zoeken en bijwerken."
        },
        {
          "term": "Tabel",
          "def": "Gegevens in rijen en kolommen; in een database met per kolom een vast soort gegeven."
        },
        {
          "term": "Rij",
          "def": "Eén ding in een tabel, zoals één order of één stilstand; ook record genoemd."
        },
        {
          "term": "Kolom",
          "def": "Eén eigenschap in een tabel, zoals starttijd of reden; ook veld genoemd."
        },
        {
          "term": "Primaire sleutel",
          "def": "De kolom die elke rij in een tabel uniek maakt."
        },
        {
          "term": "Vreemde sleutel",
          "def": "Kolom die naar de primaire sleutel van een andere tabel wijst."
        }
      ]
    },
    {
      "id": "eng.itbasics.sql",
      "gist": "In een SQL-query kiest SELECT de kolommen, FROM de tabel en WHERE de rijen; een JOIN laat standaard rijen zonder match stil verdwijnen.",
      "title": "Een SQL-query lezen",
      "pre": [
        {
          hint: 'SELECT zegt wat je ziet, GROUP BY hoe rijen gebundeld worden. Waar staat één regel van het resultaat voor?',
          "q": "Een analist stuurt je deze regel: SELECT reden, SUM(minuten) FROM stilstanden GROUP BY reden. Wat krijg je terug?",
          "options": [
            "Het totaal aantal minuten stilstand per reden",
            "De stilstanden één voor één, gesorteerd op reden",
            "Het aantal verschillende machines per stilstandreden",
            "De langste stilstand van vandaag, met de reden erbij"
          ],
          "answer": "Het totaal aantal minuten stilstand per reden",
          "why": "GROUP BY legt alle stilstanden met dezelfde reden op één stapel. SUM telt daarna per stapel de minuten op. Je krijgt dus één regel per reden, bijvoorbeeld ‘storing, 120’. Tellen hoeveel stops er waren, doet een ander woord: COUNT."
        }
      ],
      "parts": [
        {
          "id": "intro",
          "title": "Wat SQL is",
          "teach": [
            "SQL (Structured Query Language) is de taal waarmee je gegevens uit een relationele database haalt. Een query is één vraag aan de database, zoals “geef alle stilstanden van gisteren”. SQL is sinds 1986 een standaard, en bijna elk systeem spreekt het, met kleine dialectverschillen.\n\nJe hoeft geen SQL te schrijven om met IT te praten, maar een query kunnen lezen helpt enorm: dan zie je wat een rapport echt telt."
          ],
          "why": [
            "Een database begrijpt geen gewone zinnen, dus je stelt de vraag in een vaste taal. Een query lezen laat zien welke gegevens een rapport echt meeneemt."
          ],
          "simpler": [
            "Denk aan een navigatie-app. Je geeft in een vaste vorm op waar je heen wilt, en de app zoekt de route. Zonder die vaste vorm begrijpt de app je niet."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "basics",
          "title": "SELECT, FROM en WHERE",
          "teach": [
            "De basis heeft drie delen. SELECT zegt welke kolommen je wilt. FROM zegt uit welke tabel. De WHERE-clausule filtert de rijen.\n\nVoorbeeld: SELECT machinenummer, minuten FROM stilstanden WHERE reden = 'omstellen'. In woorden: geef machinenummer en minuten van alle stilstanden met reden omstellen. Wat niet in de WHERE staat, telt mee: vergeet je een filter op datum, dan krijg je alle omstellingen sinds het systeem bestaat."
          ],
          "why": [
            "Elke query beantwoordt drie vragen: welke kolommen, uit welke tabel, welke rijen. Wat de WHERE niet uitsluit, komt in het resultaat, dus een vergeten filter geeft veel te veel rijen."
          ],
          "simpler": [
            "Denk aan de filters op een vacaturesite. Je kiest wat je wilt zien, waar het staat en welke vacatures meetellen. Zet je geen filter aan, dan krijg je alle vacatures te zien."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "group",
          "title": "GROUP BY en functies",
          "teach": [
            "GROUP BY maakt groepen en rekent per groep, samen met functies als SUM (optellen), COUNT (tellen) en AVG (gemiddelde). SELECT reden, SUM(minuten) FROM stilstanden GROUP BY reden geeft het totaal aantal minuten per reden: de basis van een pareto (een gesorteerd staafdiagram van grootste naar kleinste oorzaak).\n\nCOUNT telt rijen, SUM telt waarden op. Tien korte stops en één lange van 60 minuten: COUNT zegt 11 stops, SUM telt alle minuten op."
          ],
          "why": [
            "GROUP BY legt rijen met dezelfde waarde bij elkaar, en een functie rekent dan per groep. COUNT kijkt naar het aantal rijen, SUM naar de waarden zelf, dus ze beantwoorden een andere vraag."
          ],
          "simpler": [
            "Denk aan spaarpotten met een doel op het etiket. Je legt de briefjes per doel bij elkaar en telt per pot. Het aantal briefjes is iets anders dan het bedrag dat erin zit."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "join",
          "title": "JOIN: tabellen koppelen",
          "model": { "id": "eng.itbasics.sql.join", "after": 0 },
          "teach": [
            "JOIN koppelt twee tabellen via een sleutel. SELECT m.naam, s.minuten FROM stilstanden s JOIN machines m ON s.machinenummer = m.machinenummer geeft bij elke stilstand de naam van de machine.\n\nEen JOIN laat standaard alleen rijen zien die in beide tabellen een match hebben. Staat een machine niet in de tabel met machines, dan verdwijnen de stilstanden van die machine stil uit het resultaat. Dat is een bekende bron van “waar zijn mijn minuten gebleven?”"
          ],
          "why": [
            "Een JOIN legt rijen naast elkaar waar de sleutel overeenkomt. Een rij zonder partner heeft niets om naast te liggen, dus die valt zonder melding weg."
          ],
          "simpler": [
            "Denk aan een toernooi met een spelerslijst en een wedstrijdschema. Je koppelt ze via het spelersnummer. Een speler die nergens op het schema staat, ontbreekt in het gekoppelde overzicht."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "practice",
          "title": "Een query in de praktijk",
          "teach": [
            "Wat in de praktijk telt: zware query’s op de productiedatabase van een MES (productiesysteem) kunnen het systeem vertragen terwijl de lijn erop draait. Daarom krijgen analisten vaak alleen leesrechten, op een kopie of rapportagedatabase.\n\nTypische fout: een rapport dat “stilstand per lijn” toont, maar in de WHERE alleen ongeplande stops meeneemt, zonder dat iemand het weet. Scherpe vraag aan de maker: “Mag ik de query zien, en wat staat er in de WHERE?”"
          ],
          "why": [
            "Een zware query vraagt veel rekenwerk van de database waar de lijn ook op draait. Een kopie neemt dat werk over, dus de productie merkt er niets van."
          ],
          "simpler": [
            "Denk aan een druk restaurant. Gasten die iets over de gerechten willen weten, lezen de menukaart in plaats van de kok tijdens de bediening te ondervragen. De keuken kan gewoon doorwerken."
          ],
          "example": {
            "kind": "worked",
            "text": "Je wilt weten welke drie redenen vorige week de meeste stilstand gaven op lijn 2.\n\nStap 1, de tabel: FROM stilstanden. Stap 2, het filter: WHERE lijn = 2 AND datum BETWEEN '2026-11-02' AND '2026-11-08'. Stap 3, de groepen: GROUP BY reden, met SUM(minuten) en COUNT(*) ernaast. Stap 4, sorteren: ORDER BY SUM(minuten) DESC, van groot naar klein.\n\nUitkomst: omstellen 410 minuten in 9 stops, materiaal 260 minuten in 31 stops, storing pers 180 minuten in 4 stops. Materiaal heeft de meeste stops, omstellen de meeste minuten: allebei waar, en je moet weten welke vraag je stelt."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat de data-analist zegt: “Het staat in de WHERE: alleen ongeplande stops. Daarom mis je de omstellingen in dat rapport.”",
      "recall": [
        {
          "q": "Een rapport over stilstanden mist alle korte stops. Een analist laat de query zien, de vraag die het rapport aan de database stelt. In welk deel daarvan zoek je waarom die rijen niet meedoen?",
          "options": [
            "SELECT reden, minuten",
            "FROM stilstanden",
            "GROUP BY reden",
            "WHERE soort = lang"
          ],
          "answer": "WHERE soort = lang",
          "why": "Achter WHERE staat een voorwaarde: hier doen alleen rijen mee met ‘lang’ bij soort, dus korte stops vallen weg. SELECT kiest welke kolommen je ziet, FROM uit welke tabel ze komen, en GROUP BY maakt groepen van de rijen die over zijn."
        },
        {
          "q": "Een analist wil weten hoeveel minuten een lijn in totaal stilstond tijdens de nachtdienst. In de tabel is elke stop een rij met een aantal minuten. Welk stukje SQL gebruikt hij?",
          "options": [
            "COUNT(minuten)",
            "SUM(minuten)",
            "AVG(minuten)",
            "SELECT minuten"
          ],
          "answer": "SUM(minuten)",
          "why": "Sum is Engels voor som: SUM telt de minuten van alle rijen bij elkaar op. COUNT telt hoeveel rijen er zijn, dus het aantal stops. AVG (average) geeft de gemiddelde duur van een stop. Met alleen SELECT zie je de losse minuten onder elkaar."
        },
        {
          "hint": "De koppeling kijkt alleen naar het personeelsnummer. Wat moet er in de andere tabel staan?",
          "q": "Een rapport koppelt stops met een JOIN aan de tabel met operators, op personeelsnummer. Bij elke stop is dat nummer ingevuld. Toch telt het rapport 40 minuten minder dan het stoplog. Welke stops ontbreken waarschijnlijk?",
          "options": [
            "De stops waarbij de reden niet is ingevuld",
            "De stops van een uitzendkracht die niet in de operatortabel staat",
            "De oudste stops, want een JOIN toont hooguit 1.000 rijen",
            "De stops van operators met meerdere stops, want die worden samen één rij"
          ],
          "answer": "De stops van een uitzendkracht die niet in de operatortabel staat",
          "why": "Een gewone JOIN zoekt bij elke stop de operator met hetzelfde personeelsnummer. Staat die niet in de operatortabel, dan valt de stop zonder melding weg. Een lege reden maakt niet uit, want daar kijkt deze koppeling niet naar. Met een LEFT JOIN blijven zulke stops staan, met een leeg veld, en zie je wat er ontbreekt."
        },
        {
          "q": "Een analist wil de stilstanden van een heel jaar opvragen uit het productiesysteem (MES), waar de lijn op draait. IT geeft haar alleen een kopie van de database om te lezen. Wat is daar de beste reden voor?",
          "options": [
            "De privacywet verbiedt haar productiedata te zien",
            "Een kopie is actueler dan de database zelf",
            "Een zware vraag kan het MES vertragen terwijl de lijn draait",
            "De echte database is voor haar te ingewikkeld om te lezen"
          ],
          "answer": "Een zware vraag kan het MES vertragen terwijl de lijn draait",
          "why": "Een vraag over een heel jaar aan stilstanden laat de database hard werken. Doe je dat op het systeem waar de lijn op draait, dan moeten operators op hun scherm wachten. Op een kopie heeft niemand er last van, en met alleen leesrechten kan een analist ook niets per ongeluk wijzigen."
        },
        {
          "q": "Een rapport telt minder stops dan de ploeg zelf zag. IT stuurt je de SQL-query achter het rapport. Je schrikt, want je bent geen programmeur. Wat klopt er? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "SQL is al sinds 1986 een standaard, dus veel mensen kunnen hem lezen",
            "De query is de vraag die het rapport aan de database stelt",
            "Je moet SQL kunnen schrijven om hier met IT over te praten",
            "In de query kun je lezen welke stops zijn meegeteld",
            "In een ander databasesysteem kan de query er iets anders uitzien"
          ],
          "answers": [
            "SQL is al sinds 1986 een standaard, dus veel mensen kunnen hem lezen",
            "De query is de vraag die het rapport aan de database stelt",
            "In de query kun je lezen welke stops zijn meegeteld",
            "In een ander databasesysteem kan de query er iets anders uitzien"
          ],
          "why": "Met een query stel je de database een vraag, bijvoorbeeld: hoeveel stops waren er op lijn 2? Kun je die vraag lezen, dan zie je of korte stops zijn meegeteld. Zelf schrijven hoeft niet. De taal is al sinds 1986 gelijk afgesproken, maar elk databasesysteem heeft een paar eigen woorden."
        }
      ],
      "practice": [
        {
          "q": "Rapporten halen hun cijfers vaak uit een database met de taal SQL. Wat doet elk van deze woorden uit die taal?",
          "kind": "match",
          "pairs": [
            [
              "SUM",
              "Telt waarden op"
            ],
            [
              "COUNT",
              "Telt rijen"
            ],
            [
              "AVG",
              "Rekent het gemiddelde"
            ],
            [
              "GROUP BY",
              "Maakt groepen en rekent per groep"
            ]
          ],
          "why": "Zeg dat drie stops 5, 10 en 15 minuten duurden. SUM geeft dan 30, COUNT geeft 3 en AVG geeft 10. Met GROUP BY reden krijg je die uitkomst per stopreden in plaats van één getal voor alles. Zo zie je aan de query wat een rapport telt."
        }
      ],
      "situation": {
        "scene": "Bij een drukkerij toont het stilstandrapport voor de offsetpers 12 uur per week. De ploegleider zegt: “Dat klopt niet, we staan veel vaker stil.” De analist die het rapport bouwde is op vakantie.",
        "ask": "Wat doe je om te achterhalen wat het rapport telt?",
        "model": "Ik vraag IT om de query achter het rapport. Ik kijk wat er in de WHERE staat: alleen ongeplande stops, alleen stops langer dan een paar minuten, of een bepaalde periode? En of er een JOIN is waardoor stops zonder machine of reden wegvallen. Dan leg ik het naast een week stopregistratie van de ploegleider, en weten we waar het verschil zit.",
        "rubric": [
          "Vraagt de query achter het rapport op",
          "Controleert de filters in de WHERE en het effect van een JOIN",
          "Vergelijkt met een onafhankelijke telling van de vloer"
        ]
      },
      "sayIt": "Leg een ploegleider in 60 seconden uit wat SELECT, WHERE en GROUP BY doen, met stilstand als voorbeeld.",
      "terms": [
        {
          "term": "SQL",
          "def": "Structured Query Language: de standaardtaal om gegevens uit een relationele database te halen."
        },
        {
          "term": "Query",
          "def": "Eén vraag aan de database, geschreven in SQL."
        },
        {
          "term": "WHERE-clausule",
          "def": "Het deel van een query dat bepaalt welke rijen meetellen."
        },
        {
          "term": "GROUP BY",
          "def": "Het deel van een query dat rijen groepeert, om per groep te tellen of op te tellen."
        },
        {
          "term": "JOIN",
          "def": "Twee tabellen koppelen via een sleutel; standaard alleen rijen met een match in beide."
        }
      ]
    },
    {
      "id": "eng.itbasics.reports",
      "gist": "Twee rapporten verschillen doordat ze iets anders tellen: een andere definitie, periode, verversmoment of filter; leg per cijfer één bron van waarheid vast.",
      "title": "Waarom twee rapporten verschillen",
      "pre": [
        {
          "q": "Het MES (het productiesysteem) toont een OEE (de score voor hoe goed een machine wordt benut) van 72% voor gisteren, het Power BI-rapport (een rapportageprogramma) van de financiële controller 65%. Wat is de meest voorkomende oorzaak?",
          "options": [
            "Een van de twee systemen rekent gewoon fout",
            "Power BI rondt percentages naar beneden af",
            "Het MES schat de OEE uit een steekproef, Power BI rekent met de ruwe data",
            "Ze gebruiken andere definities en periodes"
          ],
          "answer": "Ze gebruiken andere definities en periodes",
          "why": "Meestal rekenen beide goed, maar meten ze iets anders: andere geplande tijd, andere dienstgrens, ander verversmoment."
        }
      ],
      "parts": [
        {
          "id": "causes",
          "title": "Vier gewone oorzaken",
          "teach": [
            "Rapporten verschillen bijna nooit doordat een computer verkeerd rekent. Ze verschillen omdat ze iets anders tellen. De vier gewone oorzaken: een andere definitie, een andere periode, een ander moment van verversen en een ander filter.\n\nEen definitie: telt een omstelling als stilstand of als geplande tijd? Telt een stop van 2 minuten mee, of pas vanaf 5? Twee rapporten met elk een eigen antwoord geven elk een eigen OEE."
          ],
          "why": [
            "Twee rapporten tellen niet automatisch hetzelfde, ook al staan ze op dezelfde data. Elk verschil in definitie, periode, verversmoment of filter verandert wat er wordt meegeteld."
          ],
          "simpler": [
            "Denk aan weer-apps die een andere temperatuur tonen. Ze meten niet op dezelfde plek, op hetzelfde moment of met dezelfde methode. Geen daarvan rekent fout."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "time",
          "title": "Periodes en UTC",
          "teach": [
            "Periodes: veel systemen slaan tijd op in UTC (de wereldstandaardtijd, in de winter een uur achter op Nederlandse tijd, in de zomer twee). Telt het ene rapport de dag van 00:00 tot 00:00 UTC en het andere van 06:00 tot 06:00 lokale tijd, de start van de vroege dienst, dan valt een deel van de nachtdienst in een andere dag.\n\nRond de overgang naar zomer- en wintertijd heeft één nacht ook nog een uur meer of minder."
          ],
          "why": [
            "Wie de dag op een ander tijdstip laat beginnen, legt andere uren in dezelfde dag. Daardoor kan een deel van een dienst bij de ene dag horen in het ene rapport en bij een andere in het andere."
          ],
          "simpler": [
            "Denk aan een webwinkel die belooft: vóór middernacht besteld, morgen in huis. Middernacht volgens welke klok? Zonder afspraak over de klok ben je soms op tijd en soms net te laat."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "refresh",
          "title": "Verversen en het datawarehouse",
          "teach": [
            "Verversen: een datawarehouse is een aparte database waarin gegevens uit MES, ERP en andere systemen samenkomen voor rapportage. Die wordt gevuld met ETL (extract, transform, load): een proces dat de data ophaalt, omzet en inlaadt, vaak één keer per nacht.\n\nHet verversmoment bepaalt dus hoe oud de cijfers zijn. Het MES-scherm toont nu; het rapport uit het datawarehouse toont de stand van vannacht 03:00. Wie ’s middags vergelijkt, vergelijkt twee momenten."
          ],
          "why": [
            "Een datawarehouse is een kopie die op vaste momenten wordt bijgewerkt. Tussen twee updates ligt de kopie stil, terwijl het bronsysteem doorgaat, dus het verschil groeit de rest van de dag."
          ],
          "simpler": [
            "Denk aan een ochtendkrant en een nieuwssite. De krant toont de stand van vannacht, de site wat er nu gebeurt. Lees je ze tegelijk, dan lijken ze elkaar tegen te spreken."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "source",
          "title": "Een bron van waarheid",
          "teach": [
            "De oplossing is één bron van waarheid (single source of truth): per cijfer afspreken welk systeem en welke definitie leidend is, en die vastleggen in een begrippenlijst met formules. Andere rapporten verwijzen ernaar of leggen uit waarom ze afwijken.\n\nDat is eerst een gesprek, pas daarna techniek. Productie en financiën moeten het eens worden over wat “beschikbare tijd” is; IT voert het daarna uit.",
            "Wat experts bespreken: één centrale definitie, of per afdeling een eigen variant die je openlijk benoemt. Productie wil OEE om verliezen te zien, financiën wil bezetting om kosten te verdelen: dat mogen verschillende getallen zijn, zolang ze anders heten.\n\nTypische fout: twee rapporten met dezelfde naam “OEE” en een andere formule. Scherpe vraag als cijfers botsen: “Welke periode, welke definitie, welk verversmoment en welk filter zit in elk van de twee?”"
          ],
          "why": [
            "Zolang elke afdeling zelf een definitie kiest, verschillen de cijfers. Eerst afspreken wat telt maakt dat elk rapport dezelfde basis gebruikt.",
            "Verschillen zijn niet altijd fout, zolang de naam duidelijk maakt wat er gemeten wordt. Bij een botsing moet je vier dingen naast elkaar leggen."
          ],
          "simpler": [
            "Denk aan de verkeersregels. Iedereen volgt dezelfde regels, dus op elke kruising is duidelijk wie voorrang heeft. Volgt elke bestuurder eigen regels, dan botst het steeds.",
            "Denk aan stappentellers van verschillende merken. Ze tellen niet precies hetzelfde mee en beginnen op een ander moment. Pas als je weet wat elke teller doet, kun je de cijfers vergelijken."
          ],
          "example": {
            "kind": "faded",
            "text": "Het MES zegt: lijn 3 maakte gisteren 9.800 goede stuks. Het rapport uit het datawarehouse zegt 9.150. Wat je weet: het MES telt de dag van 06:00 tot 06:00 lokale tijd. Het datawarehouse telt van 00:00 tot 00:00 UTC, en het is winter, dus dat is 01:00 tot 01:00 lokale tijd. De lijn maakt ’s nachts ongeveer 130 goede stuks per uur, en de ETL draaide vannacht om 03:00.\n\nEerste verschil: het datawarehouse begint 5 uur eerder en stopt 5 uur eerder dan het MES.",
            "ask": "Verklaart de andere dagindeling het verschil van 650 stuks als de lijn de hele nacht draaide, en wat zou je nog controleren?",
            "reveal": "Verleidelijke conclusie: vijf uur nachtproductie is ongeveer 650 stuks, precies het verschil. Maar het datawarehouse mist 01:00 tot 06:00 van vandaag, terwijl het 01:00 tot 06:00 van gisteren meetelt. Als beide nachten even goed liepen, heffen die elkaar op: het verschil komt dan niet uit de dagindeling.\n\nDus kijken naar de andere oorzaken: liep een van beide nachten anders, met een storing of omstelling? Telt het datawarehouse afkeur die later is goedgekeurd niet mee? En kwamen er na 03:00 nog correcties in het MES? Dat laatste ververst het datawarehouse pas morgen."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "Wat de controller zegt: “Mijn rapport is de stand van vannacht 03:00, in UTC. Jouw MES-scherm is live, in lokale tijd. Natuurlijk verschillen ze.”",
      "recall": [
        {
          "q": "Elke nacht haalt een programma de stilstanden uit het productiesysteem (MES). Het rekent tijden en eenheden om, en zet het resultaat daarna in het datawarehouse, de database voor rapporten. Hoe heet dat proces?",
          "options": [
            "ETL: ophalen, omzetten, laden",
            "ELT: ophalen, laden, omzetten",
            "Back-up: een kopie van de database bewaren",
            "Replicatie: de database live kopiëren"
          ],
          "answer": "ETL: ophalen, omzetten, laden",
          "why": "ETL staat voor extract, transform, load. Het omzetten gebeurt hier onderweg, vóór het laden. Bij ELT gaan de ruwe gegevens er eerst in en reken je ze pas daar om. Een back-up of een live kopie verandert niets aan de gegevens."
        },
        {
          "q": "Het productiesysteem (MES) telt een dag van 06:00 tot 06:00 lokale tijd. Een ander rapport telt van 00:00 tot 00:00 in UTC, de wereldtijd. Wat betekent dat voor de nachtdienst?",
          "options": [
            "De cijfers zijn gelijk, want een dag blijft een dag, waar je hem ook begint",
            "Het ene rapport rekent met een andere eenheid dan het andere voor de minuten",
            "Het MES laat de nachtdienst buiten de telling omdat die over middernacht loopt",
            "Een deel van de nachtdienst valt in beide rapporten op een andere dag"
          ],
          "answer": "Een deel van de nachtdienst valt in beide rapporten op een andere dag",
          "why": "De dag begint in beide rapporten op een ander moment. Daardoor valt een deel van de nachtdienst in het ene rapport bij de ene dag en in het andere rapport bij een andere dag."
        },
        {
          "q": "’s Middags toont het productiesysteem (MES) andere aantallen dan een rapport uit het datawarehouse, een aparte database voor rapporten. Die database wordt om 03:00 ververst. Wat is een logische verklaring?",
          "options": [
            "Het MES telt aantallen minder nauwkeurig dan het datawarehouse",
            "Het datawarehouse toont de stand van vannacht, het MES van nu",
            "Het datawarehouse telt de afkeur niet mee in de aantallen",
            "Het MES slaat de aantallen ’s nachts op, het datawarehouse meteen"
          ],
          "answer": "Het datawarehouse toont de stand van vannacht, het MES van nu",
          "why": "Wat er na 03:00 is gemaakt, staat al in het MES maar nog niet in het datawarehouse. Beide kloppen dus, elk voor hun eigen moment. Wil je ze vergelijken, neem dan de cijfers van gisteren: die staan in allebei."
        },
        {
          "q": "Productie meldt een machinescore (OEE) van 78%, financiën meldt 64%. Ze gebruiken elk een eigen formule, en ieder overleg gaat over welk cijfer klopt. Wat is de beste oplossing?",
          "options": [
            "Voortaan het cijfer van financiën gebruiken en dat van productie schrappen",
            "Eén leidende definitie per cijfer; varianten krijgen een andere naam",
            "Beide rapporten afschaffen en iedereen de ruwe data zelf laten analyseren",
            "Een tweede datawarehouse bouwen zodat beide afdelingen een eigen hebben"
          ],
          "answer": "Eén leidende definitie per cijfer; varianten krijgen een andere naam",
          "why": "Beide formules kunnen goed zijn, maar onder één naam gaat elk overleg over welk cijfer klopt. Spreek dus af wat OEE betekent en geef de andere berekening een eigen naam. Schrap je het cijfer van productie, dan verliest de ploeg het zicht op haar verliezen. Een tweede datawarehouse laat de twee betekenissen gewoon bestaan."
        },
        {
          "q": "Twee rapporten geven dezelfde machine over dezelfde week een andere score. Jij zoekt uit hoe dat komt. Wat zijn waarschijnlijke verklaringen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De computer telde in één rapport verkeerd op",
            "De rapporten noemen iets anders stilstand",
            "De ene week telt meer uren dan de andere",
            "In één rapport zijn de korte stops weggefilterd",
            "De rapporten zijn op een ander tijdstip ververst"
          ],
          "answers": [
            "De rapporten noemen iets anders stilstand",
            "In één rapport zijn de korte stops weggefilterd",
            "De rapporten zijn op een ander tijdstip ververst"
          ],
          "why": "Rapporten verschillen meestal doordat ze iets anders tellen: een andere definitie, een ander filter, een ander moment van verversen of een andere periode. De periode is hier gelijk, dus die verklaart niets. En een computer rekent zelden fout."
        }
      ],
      "practice": [
        {
          "q": "Een analist legt uit hoe een productierapport aan zijn cijfers komt. Wat is elk van deze?",
          "kind": "match",
          "pairs": [
            [
              "ETL",
              "Data ophalen, omzetten en inladen"
            ],
            [
              "Datawarehouse",
              "Een aparte database waar data uit meerdere systemen samenkomt"
            ],
            [
              "UTC",
              "De wereldstandaardtijd"
            ],
            [
              "Bron van waarheid",
              "Per cijfer afspreken welk systeem en welke definitie leidend is"
            ]
          ],
          "why": "Een rapport haalt cijfers zelden rechtstreeks uit de fabriek. ETL brengt ze van de bronsystemen naar het datawarehouse. Systemen slaan tijden vaak op in UTC, dus zonder omrekenen valt een stop een of twee uur verkeerd. En de bron van waarheid voorkomt ruzie als twee systemen een ander cijfer geven."
        }
      ],
      "situation": {
        "scene": "In het maandoverleg van een bandenfabriek botsen de productiemanager (OEE 78%) en de controller (OEE 64%). Ze kijken allebei naar jou, de Lean-consultant.",
        "ask": "Hoe haal je de angel eruit en wat stel je voor?",
        "model": "Ik denk dat jullie allebei goed rekenen, maar iets anders meten. Laten we vier dingen naast elkaar leggen: welke periode, welke definitie van geplande tijd, welk verversmoment en welke filters. Ik verwacht dat het verschil vooral in de geplande tijd zit: tellen omstellingen en overleg mee of niet? Daarna spreken we één leidende OEE af voor dit overleg, en noemen we de andere variant anders.",
        "rubric": [
          "Haalt de schuldvraag weg: beide rekenen goed, ze meten anders",
          "Loopt periode, definitie, verversmoment en filters na",
          "Stelt één leidende definitie voor, met een andere naam voor de variant"
        ]
      },
      "sayIt": "Leg een managementteam in 60 seconden uit waarom twee rapporten een andere OEE geven en hoe je dat oplost.",
      "terms": [
        {
          "term": "Datawarehouse",
          "def": "Aparte database waarin gegevens uit meerdere systemen samenkomen voor rapportage."
        },
        {
          "term": "ETL",
          "def": "Extract, transform, load: data ophalen, omzetten en inladen in een datawarehouse."
        },
        {
          "term": "Verversmoment",
          "def": "Het tijdstip waarop een rapport of datawarehouse voor het laatst nieuwe data kreeg."
        },
        {
          "term": "UTC",
          "def": "De wereldstandaardtijd; in Nederland is het in de winter een uur later, in de zomer twee uur."
        },
        {
          "term": "Bron van waarheid",
          "def": "Per cijfer afgesproken welk systeem en welke definitie leidend zijn."
        }
      ]
    },
    {
      "id": "eng.itbasics.datamodel",
      "gist": "Twee tabellen met veel rijen per sleutel koppelen telt dubbel (fan-out), en NULL is onbekend, niet nul; vergelijk rijen vóór en na de koppeling.",
      "title": "Dubbeltellingen, lege velden en het datamodel",
      "pre": [
        {
          "q": "Aan een order werkten 3 operators, en er waren 4 stops. Een analist zet beide in één tabel, met alleen het ordernummer als verband. Er komt een rij voor elke combinatie. Hij telt de minuten stilstand op. Wat gebeurt er?",
          "options": [
            "De minuten kloppen, want er waren echt 4 stops",
            "De stops vallen weg, want er hoort geen operator bij",
            "De minuten vallen drie keer zo hoog uit als ze zijn",
            "De database geeft een fout, want 3 en 4 zijn ongelijk"
          ],
          "answer": "De minuten vallen drie keer zo hoog uit als ze zijn",
          "why": "De database weet niet welke operator bij welke stop hoort en zet elke stop dus naast alle drie de operators: 12 rijen in plaats van 4. Tel je de minuten op, dan tel je ze drie keer. Een foutmelding krijg je niet, want voor de database is dit een gewone vraag."
        }
      ],
      "parts": [
        {
          "id": "fanout",
          "title": "Fan-out: dubbel tellen",
          "model": { "id": "eng.itbasics.datamodel.fanout", "after": 0 },
          "teach": [
            "Fan-out is de dubbeltelling die ontstaat als je twee “veel”-tabellen via dezelfde sleutel koppelt. Een order met 3 operators en 4 stilstanden geeft na het koppelen 12 rijen: elke stilstand staat er 3 keer in. Tel je de minuten op, dan zijn ze verdrievoudigd.\n\nHet resultaat ziet er geloofwaardig uit en geeft geen foutmelding. Je ziet het alleen als je het aantal rijen vóór en na het koppelen vergelijkt."
          ],
          "why": [
            "Een koppeling combineert elke rij links met elke passende rij rechts. Zijn er rechts meerdere, dan wordt de linker rij herhaald en telt een som die rij meerdere keren mee."
          ],
          "simpler": [
            "Denk aan het cadeaulijstje van een verjaardagsfeest. Schrijf je bij elke gast op welke cadeaus er zijn, dan lijkt de lijst veel langer dan het aantal cadeaus. Tel je alles op, dan tel je te veel."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "null",
          "title": "NULL is onbekend",
          "teach": [
            "NULL betekent in een database: onbekend, niet ingevuld. Het is niet nul. Een stilstand zonder reden heeft NULL in de kolom reden; een stilstand van 0 minuten heeft het getal 0.\n\nFuncties gaan er verschillend mee om. COUNT(reden) slaat NULL over, COUNT(*) telt alle rijen. AVG(minuten) rekent het gemiddelde zonder de NULL-rijen. Staat bij 30% van de stops geen duur, dan klopt het gemiddelde alleen voor de 70% die wel is ingevuld."
          ],
          "why": [
            "Een leeg veld zegt niets over de waarde, terwijl een nul wel een waarde is. Functies die gemiddelden of tellingen maken, moeten kiezen wat ze met de lege velden doen."
          ],
          "simpler": [
            "Denk aan een belastingformulier. Een leeg vakje is iets anders dan een nul invullen. Een leeg vakje zegt niets, een nul zegt dat het bedrag nul is. Een rekenmachine moet het verschil kennen."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "star",
          "title": "Het sterschema",
          "model": { "id": "eng.itbasics.datamodel.star", "after": 0 },
          "teach": [
            "Voor rapportage bouwen analisten vaak een sterschema (star schema): in het midden een feitentabel met de gebeurtenissen en getallen, zoals elke stilstand met de minuten, en daaromheen voor elke soort beschrijving een dimensietabel: machine, artikel, datum, dienst.\n\nDat maakt rapporten snel en voorkomt fan-out, mits elke dimensie per sleutel maar één rij heeft. Power BI (een rapportageprogramma) en de meeste rapportagetools werken het best met zo’n model."
          ],
          "why": [
            "De feitentabel bewaart wat er gebeurde, de dimensietabellen beschrijven het. Omdat elke beschrijving in een eigen tabel met een rij per sleutel staat, kan een koppeling de feiten niet vermenigvuldigen."
          ],
          "simpler": [
            "Denk aan een prikbord met in het midden de afspraken en eromheen kaartjes die uitleggen wie of wat erbij hoort. De afspraken blijven kort, en de uitleg staat netjes op een kaartje."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "owner",
          "title": "De data-eigenaar",
          "teach": [
            "Techniek lost niet alles op. Datakwaliteit hangt af van wie de gegevens invoert en beheert. Een data-eigenaar (data owner) is de persoon of afdeling die beslist wat een gegeven betekent en die zorgt dat het klopt: productie voor stopredenen, de technische dienst voor machinestamgegevens, planning voor cyclustijden.\n\nZonder eigenaar repareert IT symptomen in het rapport, terwijl de oorzaak op de vloer zit: een redencode die niemand begrijpt, een veld dat operators overslaan."
          ],
          "why": [
            "Alleen wie de gegevens maakt en gebruikt, weet wat een code betekent en wanneer die klopt. Een rapport verbeteren verandert niet wat er op de vloer wordt ingevuld."
          ],
          "simpler": [
            "Denk aan een kapotte lantaarnpaal in de straat. De gemeente is eigenaar en beslist of die gemaakt wordt. Een buurman die de lamp zelf vervangt, lost het probleem niet voor de hele straat op."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "practice",
          "title": "Bron of rapport opschonen",
          "teach": [
            "Wat experts bespreken: data opschonen in het rapport, of aan de bron. Opschonen in het rapport is snel, maar elke nieuwe rapportage moet het opnieuw doen. Aan de bron is trager, maar daarna klopt het overal.\n\nTypische fout: een dashboard met een mooi gemiddelde terwijl de helft van de velden leeg is. Scherpe vraag: “Hoeveel procent van de stops heeft een reden en een duur, en hoeveel rijen hadden we vóór en na het koppelen?”"
          ],
          "why": [
            "Opschonen in het rapport herstelt alleen dat rapport. Aan de bron verbeter je de gegevens eenmaal, en elke rapportage erna gebruikt de betere versie."
          ],
          "simpler": [
            "Denk aan een weegschaal die te veel aanwijst. Stel je de weegschaal zelf goed af, dan kloppen alle wegingen daarna. Schrijf je bij elk gewicht een correctie op, dan moet je dat bij elke nieuwe weging opnieuw doen."
          ],
          "example": {
            "kind": "faded",
            "text": "Een rapport toont 1.260 minuten stilstand op lijn 5 in week 44. Het stopregister van het MES zegt 420 minuten in 18 stops. De analist heeft de tabel met stilstanden gekoppeld aan de tabel met ingezette operators, via het ordernummer. In week 44 draaide lijn 5 elke order met 3 operators.\n\nVerhouding: het rapport toont drie keer zoveel als het stopregister.",
            "ask": "Wat is er gebeurd, hoe herken je het, en hoe los je het op?",
            "reveal": "Fan-out: elke stilstand is aan elk van de 3 operators gekoppeld, dus elke stop telt 3 keer. Je herkent het aan het aantal rijen: 18 stops werden 54 rijen.\n\nOplossing: tel eerst de minuten per order op en koppel pas daarna aan de operators, of koppel de operators helemaal niet als ze voor deze vraag niet nodig zijn. In een sterschema zouden stilstanden en inzet twee aparte feitentabellen zijn, elk met hun eigen telling."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat de data-analist zegt: “Je cijfer is precies drie keer te hoog. Dat is fan-out: je hebt stilstanden en operators via de order aan elkaar geknoopt.”",
      "recall": [
        {
          "q": "Een analist koppelt stilstanden en operators aan orders. Er komt geen foutmelding, maar bij sommige orders zijn de minuten stilstand nu twee keer zo hoog als in het productiesysteem (MES), bij andere drie keer. Wat controleer je eerst?",
          "options": [
            "Of er door de koppeling rijen zijn bijgekomen",
            "Of er in het MES dubbele stilstanden staan",
            "Of er bij stilstanden een duur niet is ingevuld",
            "Of er uren en minuten door elkaar zijn gehaald"
          ],
          "answer": "Of er door de koppeling rijen zijn bijgekomen",
          "why": "Heeft een order twee operators, dan komt elke stilstand twee keer in de tabel, bij drie operators drie keer. Tel dus de rijen vóór en na de koppeling. Dubbele stilstanden in het MES zouden daar ook al meetellen. Een fout met uren geeft steeds dezelfde factor, en een lege duur maakt het totaal lager."
        },
        {
          "q": "In de kolom met stilstandminuten staat bij sommige rijen NULL. Hoe lees je dat, voordat je een gemiddelde uitrekent?",
          "options": [
            "De stilstand duurde 0 minuten",
            "De stilstand is later uit het systeem verwijderd",
            "De duur is gelijk aan die van de vorige stilstand",
            "De duur is onbekend of niet ingevuld"
          ],
          "answer": "De duur is onbekend of niet ingevuld",
          "why": "NULL betekent dat er niets is ingevuld; 0 is wel een ingevuld getal. Een gemiddelde slaat de lege rijen over. Zijn juist de lange stops vaak niet ingevuld, dan lijkt de gemiddelde stop korter dan hij is. Tel dus eerst hoeveel rijen leeg zijn."
        },
        {
          "q": "Voor rapporten ordent een analist machinedata in een sterschema: één feitentabel in het midden en andere tabellen eromheen. Wat komt er in die feitentabel?",
          "options": [
            "De gebeurtenissen met hun getallen, zoals stilstanden met minuten",
            "De beschrijvingen, zoals de machinenaam, het type en de hal waar de machine staat",
            "De gebruikers van het rapport en hun rechten en wachtwoorden",
            "De definities en formules van de kengetallen in het rapport"
          ],
          "answer": "De gebeurtenissen met hun getallen, zoals stilstanden met minuten",
          "why": "De feitentabel groeit met elke gebeurtenis: weer een stilstand, met de minuten en het machinenummer. De naam, het type en de hal van de machine veranderen zelden en staan één keer in een tabel eromheen. Zo tel je de feiten op per machine, hal of dag zonder alles te herhalen."
        },
        {
          "q": "Operators kiezen bij een stilstand een reden uit een lijst in het productiesysteem (MES). De lijst is rommelig: ‘storing’ en ‘defect’ staan er allebei in. Wie hoort te beslissen welke redenen er zijn en wat ze betekenen?",
          "options": [
            "De IT-afdeling, want die beheert het MES en kan de lijst aanpassen",
            "De leverancier van het MES, want die kent de lijsten van andere klanten",
            "Iemand uit productie die verantwoordelijk is voor deze gegevens",
            "De analist, want die moet met de redenen een rapport maken"
          ],
          "answer": "Iemand uit productie die verantwoordelijk is voor deze gegevens",
          "why": "Productie weet wat er bij een stop gebeurt en stuurt op de cijfers, dus daar hoort de keuze. Wie die verantwoordelijkheid heeft, heet de data-eigenaar. IT kan de lijst technisch aanpassen, maar kan niet beoordelen of ‘storing’ en ‘defect’ op de vloer hetzelfde zijn."
        },
        {
          "q": "Je maakt een rapport over stilstand uit twee tabellen. Bij de helft van de stops is de duur leeg, en er staan foute machinenamen in. Wat doe je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De fouten in het bronsysteem laten herstellen, voor elk rapport hierna",
            "De fouten in je rapport verbeteren, dan klopt het volgende ook",
            "Bij het gemiddelde vermelden dat de helft leeg is",
            "De rijen niet natellen, want er kwam geen foutmelding",
            "Zelf kiezen wat een veld betekent, buiten de eigenaar om"
          ],
          "answers": [
            "De fouten in het bronsysteem laten herstellen, voor elk rapport hierna",
            "Bij het gemiddelde vermelden dat de helft leeg is"
          ],
          "why": "Wat je in één rapport rechtzet, staat in het volgende weer fout. Een gemiddelde over half lege velden misleidt als je dat niet zegt. Bij het samenvoegen kunnen rijen dubbel meetellen zonder foutmelding, dus tel ze na. En de eigenaar van de data beslist wat een veld betekent."
        }
      ],
      "practice": [
        {
          "q": "Een tabel met machinestops heeft de kolommen reden en minuten. Is een veld niet ingevuld, dan staat er NULL. COUNT telt, AVG geeft een gemiddelde. Koppel elk onderdeel aan wat ervoor geldt.",
          "kind": "match",
          "pairs": [
            [
              "COUNT(reden)",
              "Telt de rijen waar een reden staat"
            ],
            [
              "COUNT(*)",
              "Telt elke rij, ook de lege"
            ],
            [
              "AVG(minuten)",
              "Deelt de som door het aantal ingevulde minuten"
            ],
            [
              "Een stilstand van 0 minuten",
              "Is ingevuld met het getal 0, dus niet NULL"
            ]
          ],
          "why": "Zeg dat drie stops 10 minuten, 20 minuten en NULL hebben. COUNT(*) telt drie rijen. AVG(minuten) kijkt alleen naar de twee ingevulde en geeft 15. Stond er 0 in plaats van NULL, dan telde die stop wel mee en kwam er 10 uit. Een leeg veld verandert je gemiddelde dus ongemerkt."
        }
      ],
      "situation": {
        "scene": "Bij een fabrikant van kozijnen presenteert een analist een nieuw Power BI-dashboard: stilstand per lijn, per week, met een mooi dalende trend. Jij weet uit de vloer dat operators bij drukte vaak geen reden en geen duur invullen.",
        "ask": "Welke vragen stel je voordat het dashboard het managementoverleg in gaat?",
        "model": "Hoeveel procent van de stops heeft een reden en een duur, per week? Als dat aandeel daalt, daalt de stilstand misschien alleen op papier. Hoeveel rijen hebben we vóór en na het koppelen, om dubbeltellingen uit te sluiten? En wie in productie is eigenaar van de stopregistratie, zodat we de oorzaak aan de bron aanpakken in plaats van in het dashboard?",
        "rubric": [
          "Vraagt naar het aandeel ingevulde velden per week",
          "Controleert op fan-out met rijen vóór en na koppelen",
          "Zoekt een data-eigenaar om het aan de bron op te lossen"
        ]
      },
      "sayIt": "Leg een analist in 60 seconden uit wat fan-out en NULL zijn, en waarom ze een dashboard kunnen laten liegen.",
      "terms": [
        {
          "term": "Fan-out",
          "def": "Dubbeltelling doordat twee veel-tabellen via dezelfde sleutel gekoppeld worden."
        },
        {
          "term": "NULL",
          "def": "Onbekend of niet ingevuld in een database; niet hetzelfde als nul."
        },
        {
          "term": "Sterschema",
          "def": "Rapportagemodel met een feitentabel in het midden en dimensietabellen eromheen."
        },
        {
          "term": "Feitentabel",
          "def": "Tabel met de gebeurtenissen en hun getallen, zoals stilstanden met minuten."
        },
        {
          "term": "Dimensietabel",
          "def": "Tabel met beschrijvingen, zoals machine, artikel, datum of dienst."
        },
        {
          "term": "Data-eigenaar",
          "def": "Persoon of afdeling die beslist wat een gegeven betekent en zorgt dat het klopt."
        }
      ]
    },
    {
      "id": "eng.itbasics.clientserver",
      "gist": "De client stuurt een verzoek en de server doet het werk; valt de server weg, dan werken alle clients niet.",
      "title": "Client, server en de lagen van een applicatie",
      "pre": [
        {
          "q": "Op de terminals langs de lijn staat ineens allemaal “Geen verbinding”. De terminals zelf staan aan en reageren, en de machines draaien door. Waar zit het probleem waarschijnlijk?",
          "options": [
            "In de server, of in het netwerk ernaartoe",
            "In de terminals, die een update missen",
            "In de besturing van een van de machines",
            "In het wachtwoord van de operators"
          ],
          "answer": "In de server, of in het netwerk ernaartoe",
          "why": "Een terminal is een venster: het echte werk gebeurt op één server. Is die niet bereikbaar, dan merken alle terminals dat op hetzelfde moment. Een oude terminal of een fout wachtwoord raakt er meestal één. En met een kapotte besturing zou een machine stilstaan."
        }
      ],
      "parts": [
        {
          "id": "client",
          "title": "Client en server",
          "teach": [
            "Bijna alle bedrijfssoftware werkt volgens het client-servermodel. De client is het programma of apparaat waar de gebruiker mee werkt: een browser, een terminal bij de lijn, een app op een tablet. De client stuurt een verzoek; de server doet het werk en stuurt een antwoord terug.\n\nValt de server weg, dan werken alle clients niet meer, ook al staan ze zelf nog aan. Daarom is één MES-server (de server van het productiesysteem) een kwetsbaar punt voor de hele fabriek."
          ],
          "why": [
            "De client toont en vraagt, de server rekent en bewaart. Valt de server weg, dan heeft de client niets om op te wachten, ook al staat het scherm nog aan."
          ],
          "simpler": [
            "Denk aan een afstandsbediening en een televisie. De afstandsbediening stuurt alleen opdrachten, de televisie doet het werk. Staat de televisie uit, dan helpt de afstandsbediening niet, hoe vol de batterij ook is."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "web",
          "title": "Webapplicatie of dikke client",
          "teach": [
            "Een webapplicatie is software die je via de browser gebruikt: je installeert niets op de pc, je opent een adres. De meeste moderne MES- en kwaliteitssystemen werken zo. Voordeel: een update op de server is meteen voor iedereen. Nadeel: zonder verbinding met de server kun je niets.\n\nOudere systemen hebben een “dikke” client: een programma dat op elke pc geïnstalleerd moet worden, en dat bij elke update op elke pc vervangen moet worden."
          ],
          "why": [
            "Bij een webapplicatie staat de software op de server, dus een update hoeft maar op die plek. Een dikke client staat op elke pc, dus elke pc moet bijgewerkt worden."
          ],
          "simpler": [
            "Denk aan een woordenboek op een plank en een online woordenboek. Het online woordenboek wordt op een plek bijgewerkt en iedereen ziet het meteen. Het boek op de plank moet je telkens vervangen, maar het werkt wel zonder internet."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "layers",
          "title": "De lagen van een applicatie",
          "teach": [
            "Een applicatie bestaat meestal uit lagen. De presentatielaag is wat de gebruiker ziet: schermen en knoppen. De applicatielaag bevat de regels: “een order mag pas starten als het materiaal is gescand”. De databaselaag bewaart de gegevens.\n\nDie lagen draaien vaak op verschillende servers. Een traag scherm kan dus aan het netwerk liggen, aan de applicatieserver die de regels uitvoert, of aan een database die op een zware query wacht."
          ],
          "why": [
            "Elke laag doet een eigen taak: tonen, regels toepassen, bewaren. Ze draaien vaak op andere servers, dus een trage reactie kan op elke laag of in het netwerk ertussen ontstaan."
          ],
          "simpler": [
            "Denk aan een toneelvoorstelling. Het podium is wat het publiek ziet, de regisseur bewaakt hoe het stuk loopt en het magazijn bewaart de rekwisieten. Vertraging kan op elk van die plekken ontstaan."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "account",
          "title": "Accounts en rechten",
          "teach": [
            "Elke gebruiker logt in met een gebruikersaccount: een naam en wachtwoord, vaak gekoppeld aan het centrale bedrijfsaccount (Active Directory of Microsoft Entra ID). Aan het account hangen rechten: een operator mag melden, een ploegleider mag corrigeren, een beheerder mag instellingen wijzigen.\n\nOp de vloer zie je vaak een gedeeld account, zoals “lijn2” met het wachtwoord op een sticker. Dan weet niemand meer wie wat heeft gedaan, en dat raakt kwaliteit en beveiliging."
          ],
          "why": [
            "Een eigen account koppelt elke handeling aan een persoon, en de rechten bepalen wat die persoon mag. Bij een gedeeld account verdwijnt die koppeling, dus ook de herleidbaarheid."
          ],
          "simpler": [
            "Denk aan een sleutelpas voor een kantoorgebouw. Elke pas hoort bij een persoon en opent alleen de deuren waar die toegang tot heeft. Delen medewerkers een pas, dan weet niemand wie er binnenkwam."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "practice",
          "title": "Waar zit de vertraging?",
          "model": { "id": "eng.itbasics.clientserver.practice", "after": 0 },
          "teach": [
            "Wat experts bespreken: dikke client of webapplicatie op de vloer. De webapplicatie is makkelijker te beheren, maar een dikke client kan soms lokaal doorwerken als het netwerk hapert.\n\nTypische fout: klachten over “het systeem is traag” zonder te weten welke laag. Scherpe vraag aan IT: “Is het traag in het scherm, op de applicatieserver of in de database, en hebben jullie daar metingen van?”"
          ],
          "why": [
            "Een klacht dat het systeem traag is, zegt nog niet welke laag de oorzaak is. Pas meten waar de tijd blijft, laat zien waar je de oplossing moet zoeken."
          ],
          "simpler": [
            "Denk aan een trage rij bij de kassa van een supermarkt. Het kan aan de scanner liggen, aan de kassamedewerker of aan de betaalterminal. Pas als je meet waar de tijd blijft, weet je wat je moet aanpakken."
          ],
          "example": {
            "kind": "worked",
            "text": "Een operator scant een materiaalbon op de terminal. Wat gebeurt er?\n\nStap 1, presentatielaag: de browser op de terminal stuurt de gescande code naar de MES-server. Stap 2, applicatielaag: de server controleert de regel “past dit materiaal bij de order op deze lijn?” Stap 3, databaselaag: de server zoekt order en materiaal op in de database en legt de scan vast. Stap 4: het antwoord “OK, order gestart” gaat terug naar het scherm.\n\nDuurt het 8 seconden in plaats van 1, dan kan elk van die stappen de oorzaak zijn."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat IT zegt: “Het scherm is snel, de applicatieserver ook; de vertraging zit in de database, die wacht op een rapport dat iemand op dezelfde server draait.”",
      "recall": [
        {
          hint: 'Denk aan een restaurant: de gast vraagt, de keuken maakt. Wie is hier de gast, en wat doet die met wat hij krijgt?',
          "q": "Een operator meldt een order op het scherm bij de lijn. Dat scherm is de client; ergens anders staat de server waar alle meldingen binnenkomen. Wat doet de client?",
          "options": [
            "Bewaart de meldingen van de hele fabriek op één plek",
            "Vraagt iets aan de server en toont het antwoord",
            "Verdeelt de meldingen over verschillende servers",
            "Maakt ’s nachts een reservekopie van de server"
          ],
          "answer": "Vraagt iets aan de server en toont het antwoord",
          "why": "De client is het venster: hij stuurt de melding van de operator door en laat zien wat terugkomt. De server verwerkt en bewaart alles. Daarom kun je een kapot scherm zo vervangen, terwijl een kapotte server alle lijnen raakt."
        },
        {
          "q": "Software is vaak in lagen gebouwd, elk met een eigen taak. In welke laag zit de regel “een order mag pas starten als het materiaal is gescand”?",
          "options": [
            "De presentatielaag, waar de schermen en knoppen zitten",
            "De databaselaag, waar de gegevens worden bewaard",
            "De netwerklaag, die de berichten heen en weer stuurt",
            "De applicatielaag, waar het programma beslist wat mag"
          ],
          "answer": "De applicatielaag, waar het programma beslist wat mag",
          "why": "De regel is een beslissing: eerst controleren of er gescand is, dan pas starten. Dat hoort in de applicatielaag. Zou de regel alleen in het scherm zitten, dan geldt hij niet voor een ander scherm of een koppeling die dezelfde order start."
        },
        {
          "q": "De enige server van het productiesysteem (MES) is uitgevallen. De terminals aan de lijn branden nog, maar er komt niets door. Een manager zegt: deel de reservetablets uit, die zijn opgeladen en openen hetzelfde MES in de browser. Komt het melden zo weer op gang?",
          "options": [
            "Ja: een opgeladen tablet bevat een kopie van het MES en kan zo zelf meldingen aannemen",
            "Ja: de oude terminals zijn vastgelopen, en een nieuw apparaat begint weer schoon",
            "Nee: de meldingen staan op de oude terminals, dus een reservetablet begint leeg",
            "Nee: een reservetablet heeft die server ook nodig, en die geeft nu geen antwoord"
          ],
          "answer": "Nee: een reservetablet heeft die server ook nodig, en die geeft nu geen antwoord",
          "hint": "Vraag je af wat een tablet met een melding doet als je op OK tikt.",
          "why": "Een tablet is een client: hij stuurt een verzoek en de server doet het werk. Ligt de enige server plat, dan krijgt geen client antwoord, hoe vol de accu ook is."
        },
        {
          "q": "Op lijn 2 loggen alle operators in met hetzelfde account “lijn2”. Wat is het belangrijkste probleem?",
          "options": [
            "Het account raakt sneller vol met meldingen",
            "Het systeem wordt er merkbaar trager van op drukke momenten",
            "Niemand kan nagaan wie wat meldde of corrigeerde",
            "Het wachtwoord verloopt sneller en dan staat de lijn stil"
          ],
          "answer": "Niemand kan nagaan wie wat meldde of corrigeerde",
          "why": "Staat er een foute melding in het systeem, dan zie je alleen ‘lijn2’. Je kunt dan niemand vragen wat er gebeurde, en iemand die weggaat houdt toegang zolang het wachtwoord hetzelfde blijft. Met een eigen account per persoon weet je wie iets deed."
        },
        {
          "q": "Een fabriek heeft 40 pc’s. Het oude programma stond op elke pc zelf (een dikke client). Het nieuwe programma gebruik je in de browser. Wat klopt? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Voor het nieuwe programma hoef je op de pc niets te installeren",
            "Voor het oude programma was één update op de server genoeg",
            "Werk je het nieuwe programma bij op de server, dan heeft iedereen het meteen",
            "Valt de server weg, dan werkt het nieuwe programma gewoon door",
            "Een update van het oude programma moest op 40 pc’s gebeuren"
          ],
          "answers": [
            "Voor het nieuwe programma hoef je op de pc niets te installeren",
            "Werk je het nieuwe programma bij op de server, dan heeft iedereen het meteen",
            "Een update van het oude programma moest op 40 pc’s gebeuren"
          ],
          "why": "Het nieuwe programma is een webapplicatie: het staat op de server en je browser is het raam ernaartoe. Bijwerken doe je dus op één plek. Daar staat iets tegenover: zonder verbinding met de server kun je niets."
        },
        {
          "q": "Operators klagen dat het systeem de hele dag traag is. Wat vraag je IT als eerste?",
          "options": [
            "Of de operators een nieuwere terminal kunnen krijgen met een snellere processor",
            "Of het traag is in het scherm, op de applicatieserver of in de database",
            "Of de server vervangen kan worden door een duurdere met meer geheugen",
            "Of de operators hun wachtwoord kunnen wijzigen en opnieuw inloggen"
          ],
          "answer": "Of het traag is in het scherm, op de applicatieserver of in de database",
          "why": "Een klik gaat van het scherm naar de applicatieserver, dan naar de database en weer terug. De vertraging kan in elk van die drie zitten. Koop je een snellere pc terwijl de database het probleem is, dan blijft het even traag. IT kan meten waar de tijd blijft; daarna weet je wat je moet verbeteren."
        }
      ],
      "practice": [
        {
          "q": "Je logt in op een bedrijfsprogramma dat in lagen is gebouwd. Wat bevat of doet elk onderdeel?",
          "kind": "match",
          "pairs": [
            [
              "Presentatielaag",
              "Schermen en knoppen"
            ],
            [
              "Applicatielaag",
              "De regels van het bedrijf"
            ],
            [
              "Databaselaag",
              "De opgeslagen gegevens"
            ],
            [
              "Gebruikersaccount",
              "Naam en wachtwoord, met rechten eraan"
            ]
          ],
          "why": "De lagen volgen wat je doet: je klikt op een knop (presentatie), het programma controleert of dat mag (applicatie) en legt het vast (database). Je account staat daarnaast: het vertelt het programma wie je bent, zodat het weet welke rechten je hebt."
        }
      ],
      "situation": {
        "scene": "Bij een fabriek van verpakkingsfolie klagen operators dat het MES “de hele dag traag” is. De IT-manager zegt: “Bij ons op kantoor werkt het prima.”",
        "ask": "Hoe help je IT en productie het probleem te vinden?",
        "model": "Laten we eerst precies maken wat traag is: welk scherm, welke handeling, op welk moment van de dag en op welke terminals? Dan kan IT meten waar de tijd zit: in het netwerk naar de hal, op de applicatieserver of in de database. Ik ben benieuwd of het samenvalt met zware rapporten op dezelfde database. Zullen we een week lang de tijden van een paar vaste handelingen noteren?",
        "rubric": [
          "Maakt “traag” concreet: welk scherm, welke handeling, wanneer",
          "Laat meten in welke laag de tijd zit",
          "Stelt een eenvoudige meting voor"
        ]
      },
      "sayIt": "Leg een operator in 60 seconden uit wat er gebeurt tussen de scan en het “OK” op het scherm.",
      "terms": [
        {
          "term": "Client",
          "def": "Programma of apparaat waar de gebruiker mee werkt; stuurt verzoeken naar een server."
        },
        {
          "term": "Webapplicatie",
          "def": "Software die je via de browser gebruikt, zonder installatie op de pc."
        },
        {
          "term": "Presentatielaag",
          "def": "Het deel van een applicatie dat de gebruiker ziet: schermen en knoppen."
        },
        {
          "term": "Applicatielaag",
          "def": "Het deel van een applicatie met de bedrijfsregels."
        },
        {
          "term": "Databaselaag",
          "def": "Het deel van een applicatie dat de gegevens bewaart."
        },
        {
          "term": "Gebruikersaccount",
          "def": "Naam en wachtwoord van één persoon, met de rechten die bij de rol horen."
        }
      ]
    },
    {
      "id": "eng.itbasics.api",
      "gist": "Een API is de afgesproken manier waarop programma's met elkaar praten; een statuscode zegt hoe het ging, en 4xx ligt meestal bij de verzender.",
      "title": "API’s en koppelingen",
      "pre": [
        {
          "q": "Het ERP (het bedrijfssysteem) moet elke ochtend de productieorders naar het MES (het productiesysteem) sturen. Hoe gebeurt dat meestal in een moderne fabriek?",
          "options": [
            "Een planner typt ze ’s ochtends over uit het ERP",
            "Via een Excel-lijst met productieorders die de ploegleider in het MES laadt",
            "Via een lijst met productieorders die de ploegleider uitprint en in het MES invoert",
            "Via een automatische koppeling tussen ERP en MES"
          ],
          "answer": "Via een automatische koppeling tussen ERP en MES",
          "why": "Overtypen of een lijst inladen kost elke dag tijd, en één typefout zet de lijn aan het verkeerde werk. Een koppeling stuurt de orders vanzelf door. Meestal gaat dat via een API: een vaste afspraak over hoe programma’s elkaar iets vragen."
        }
      ],
      "parts": [
        {
          "id": "api",
          "title": "Wat een API is",
          "teach": [
            "Een API (application programming interface) is de afgesproken manier waarop een programma met een ander programma praat: welke vragen je mag stellen, in welke vorm, en wat je terugkrijgt. Vergelijk het met het loket van een gemeente: je hoeft niet te weten hoe het achter het loket werkt, als je het formulier maar goed invult.\n\nEen koppeling (interface) is de werkende verbinding tussen twee systemen, bijvoorbeeld ERP en MES, gebouwd op hun API’s."
          ],
          "why": [
            "Twee programma’s kunnen alleen samenwerken als beide weten welke vragen mogen en hoe het antwoord eruitziet. De API legt dat vast, zodat de binnenkant van het andere systeem niet bekend hoeft te zijn."
          ],
          "simpler": [
            "Denk aan een USB-poort. De vorm van de stekker en de afspraken over stroom en data liggen vast. Elk apparaat dat zich daaraan houdt, past erin, zonder dat je weet hoe de computer binnenin werkt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "rest",
          "title": "REST, HTTP en JSON",
          "teach": [
            "De meest gebruikte vorm is REST: de ene kant stuurt een verzoek via het webprotocol HTTP, naar een adres zoals https://mes.fabriek.local/api/orders, en krijgt een antwoord terug. Met GET vraag je iets op, met POST stuur je iets nieuws.\n\nDe inhoud is meestal JSON: leesbare tekst met namen en waarden, zoals { \"order\": \"50021\", \"aantal\": 1200 }. Wie een JSON-bericht kan lezen, ziet direct welke gegevens er over de koppeling gaan."
          ],
          "why": [
            "Een verzoek over HTTP heeft een adres en een soort handeling, en het antwoord komt als leesbare tekst terug. Omdat iedereen dat formaat kent, kunnen systemen van verschillende leveranciers elkaar begrijpen."
          ],
          "simpler": [
            "Denk aan een slimme luidspreker. Je stelt een vraag in een vaste vorm en krijgt een antwoord in gewone woorden terug. Wie de vraag en het antwoord leest, ziet meteen waar het over gaat."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "status",
          "title": "Statuscodes",
          "teach": [
            "Elk antwoord krijgt een statuscode: een getal dat zegt hoe het ging. 200 betekent gelukt. 400 betekent dat het verzoek niet klopte, bijvoorbeeld een ontbrekend veld. 401 betekent: niet ingelogd of geen geldige sleutel. 404: niet gevonden. 500: fout aan de kant van de server.\n\nAan de statuscode zie je meteen wiens probleem het is: een 4xx-code (alles van 400 tot 499) ligt meestal bij de verzender, een 5xx-code bij de ontvanger."
          ],
          "why": [
            "Het eerste cijfer van een statuscode zegt aan welke kant het misging. Bij 4xx klopte het verzoek niet, bij 5xx kon de ontvanger het niet uitvoeren, dus je weet meteen wie moet zoeken."
          ],
          "simpler": [
            "Denk aan een pinautomaat. Toets je een verkeerde pincode in, dan ligt het aan jou. Staat er ‘buiten werking’, dan ligt het aan de bank. Zo’n melding vertelt je meteen aan wie het ligt."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "pattern",
          "title": "Wat er heen en weer gaat",
          "teach": [
            "In een fabriek zie je een vast patroon. ERP naar MES: productieorders, stuklijsten, routings. MES naar ERP: gereedmeldingen, verbruikt materiaal, afkeur. Dat heen-en-weer bepaalt of voorraad en kostprijs in het ERP kloppen.\n\nTussen veel systemen zit vaak middleware: software die berichten tussen systemen ontvangt, vertaalt en doorstuurt, zodat niet elk systeem met elk ander apart gekoppeld hoeft te worden. Bekende namen zijn SAP Integration Suite, MuleSoft en Boomi."
          ],
          "why": [
            "Het ERP weet wat er gepland is, het MES wat er echt gebeurde. Beide richtingen zijn nodig om voorraad en kostprijs te laten kloppen. Middleware vertaalt, zodat niet elk paar systemen een eigen verbinding nodig heeft."
          ],
          "simpler": [
            "Denk aan een tolk bij een vergadering met gasten uit verschillende landen. Iedereen praat met de tolk in plaats van met elke gast apart. Komt er een gast bij, dan praat die ook gewoon met de tolk."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "practice",
          "title": "Realtime, batch en eigenaarschap",
          "teach": [
            "Wat experts bespreken: realtime koppelen of in batches. Realtime is elk bericht direct; batch is bijvoorbeeld één keer per uur een bestand met alle meldingen. Realtime geeft actuele voorraad, maar elke storing is meteen voelbaar; batch is eenvoudiger, maar het ERP loopt altijd achter.\n\nTypische fout: niemand is eigenaar van de koppeling. Scherpe vraag: “Wie ziet het als de koppeling tussen MES en ERP een bericht weigert, en hoe snel?”"
          ],
          "why": [
            "Realtime geeft actuele cijfers, maar elke storing werkt meteen door. Batch is rustiger, maar loopt achter. Zonder eigenaar ziet niemand een geweigerd bericht, en de fout groeit ongemerkt."
          ],
          "simpler": [
            "Denk aan een live uitzending en een opname. Bij live zie je alles direct, maar een storing is meteen zichtbaar. Een opname is rustiger, maar je kijkt naar iets van eerder."
          ],
          "example": {
            "kind": "worked",
            "text": "Het MES meldt een order gereed bij het ERP.\n\nStap 1: het MES stuurt een POST naar de API van het ERP, met JSON: order 50021, 1.180 goed, 20 afkeur, operator 4412. Stap 2: het ERP controleert of de order bestaat en openstaat. Stap 3: het ERP boekt de 1.180 stuks op voorraad, het verbruikte materiaal af en antwoordt met statuscode 200. Stap 4: krijgt het MES een 400 terug, met de tekst “order gesloten”, dan zet het het bericht in een lijst met fouten en moet iemand het oplossen.\n\nWie kijkt naar die lijst? Als het antwoord “niemand” is, klopt de voorraad over een maand niet meer."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat de integratiespecialist zegt: “De MES-call krijgt een 400 terug: het ERP vindt de order gesloten. Dat is geen bug in de koppeling, dat is een proces.”",
      "recall": [
        {
          "q": "Een leverancier zegt: “Ons programma heeft een API, dus jullie ERP (bedrijfssysteem) kan er zelf gegevens uit halen.” Wat is een API?",
          "options": [
            "Een database waarin het ERP zijn gegevens opslaat",
            "Een scherm waarop mensen gegevens intypen",
            "Een vaste manier waarop programma’s elkaar iets vragen",
            "Een beveiliging die virussen uit programma’s houdt"
          ],
          "answer": "Een vaste manier waarop programma’s elkaar iets vragen",
          "why": "Een API werkt als een loket: er staat vast welke vragen een ander programma mag stellen, in welke vorm, en wat het terugkrijgt. Zo hoeft er geen mens tussen te zitten die gegevens overtypt. Het programma erachter mag veranderen, zolang het loket hetzelfde blijft."
        },
        {
          "q": "Een rapportprogramma vraagt automatisch gegevens op bij een ander systeem. Het krijgt geen gegevens, maar het antwoord ‘401 Unauthorized’. Zulke vaste codes gebruikt het hele web. Wat is waarschijnlijk het probleem?",
          "options": [
            "Het programma is niet of verkeerd ingelogd",
            "Het andere systeem is gecrasht en moet opnieuw starten",
            "Het adres dat het programma opvraagt bestaat niet",
            "Er is niets mis: de vraag is gelukt en verwerkt"
          ],
          "answer": "Het programma is niet of verkeerd ingelogd",
          "why": "401 betekent dat het andere systeem niet weet wie er vraagt. Kijk dus naar het wachtwoord of de sleutel van het programma. Het systeem zelf werkt nog, want het gaf antwoord. Bij een crash zie je vaak 500, bij een verkeerd adres 404, en 200 betekent gelukt. 401 is het loket dat zegt: eerst even legitimeren."
        },
        {
          "q": "Op de lijn is een order klaar. Het productiesysteem (MES) meldt dat aan het bedrijfssysteem (ERP), dat de voorraad en de inkoop bijhoudt. Welke gegevens gaan er mee?",
          "options": [
            "Wat de lijn moet maken, met de stuklijst erbij",
            "Wat de sensoren van de lijn per seconde maten",
            "Wat de operators aan de order hebben verdiend",
            "Wat er gemaakt, verbruikt en afgekeurd is"
          ],
          "answer": "Wat er gemaakt, verbruikt en afgekeurd is",
          "why": "Met deze gegevens kan het ERP de voorraad bijwerken en op tijd materiaal bestellen. Wat er gemaakt moet worden, met de stuklijst, gaat juist de andere kant op: van ERP naar MES. De sensorwaarden per seconde blijven bij de machine, want daar doet de inkoop niets mee."
        },
        {
          "q": "Zes systemen moeten gegevens uitwisselen. Je kunt elk paar rechtstreeks koppelen, of een tussenprogramma (middleware) gebruiken. Waarom zijn er met middleware minder koppelingen nodig?",
          "options": [
            "De middleware maakt de berichten korter, dus er zijn minder verbindingen nodig",
            "De systemen delen een database, dus ze hoeven niets naar elkaar te sturen",
            "De middleware bewaart de gegevens, zodat de systemen geen berichten meer sturen",
            "Elk systeem koppelt alleen met de middleware, niet met elk ander systeem apart"
          ],
          "answer": "Elk systeem koppelt alleen met de middleware, niet met elk ander systeem apart",
          "why": "Met middleware heeft elk systeem een koppeling, naar de middleware. Een nieuw systeem kost dan een koppeling in plaats van een per bestaand systeem."
        },
        {
          "q": "Een rapportprogramma stuurt via het web dit verzoek: GET https://mes.fabriek.local/api/orders/50021. Het productiesysteem antwoordt: { \"order\": \"50021\", \"aantal\": 1200 }. Wat kun je hieruit lezen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Met GET vraagt het programma iets op",
            "Het verzoek verandert het aantal in 1200",
            "Order 50021 gaat over 1200 stuks",
            "Het verzoek gaat naar een adres, net als bij een webpagina",
            "Het antwoord is versleuteld, daarom staan er haakjes om"
          ],
          "answers": [
            "Met GET vraagt het programma iets op",
            "Order 50021 gaat over 1200 stuks",
            "Het verzoek gaat naar een adres, net als bij een webpagina"
          ],
          "why": "GET vraagt iets op en verandert niets; met POST stuur je iets nieuws. Het antwoord is JSON: leesbare tekst met steeds een naam en een waarde, tussen haakjes. Kun je dat lezen, dan zie je zelf welke gegevens er tussen twee systemen heen en weer gaan."
        }
      ],
      "practice": [
        {
          "q": "Een systeem dat via het web een verzoek stuurt, krijgt een statuscode terug. Wat betekent elke code?",
          "kind": "match",
          "pairs": [
            [
              "200",
              "Gelukt"
            ],
            [
              "400",
              "Het verzoek klopte niet, bijvoorbeeld door een ontbrekend veld"
            ],
            [
              "Een code die met een 4 begint",
              "De fout ligt meestal bij de verzender"
            ],
            [
              "Een code die met een 5 begint",
              "De fout ligt meestal bij de ontvanger"
            ]
          ],
          "why": "Het eerste cijfer vertelt bij wie je moet zijn. Bij 4 moet de verzender iets herstellen, bijvoorbeeld een leeg veld of een verkeerd adres (400 is er een van). Bij 5 ging het mis in het systeem dat antwoordt, dus bel je die beheerder. 200 betekent dat het gelukt is."
        }
      ],
      "situation": {
        "scene": "Bij een fabrikant van pompen klopt de voorraad in het ERP structureel niet met wat er in het magazijn ligt. Het MES meldt gereed via een koppeling. Niemand weet precies wie die koppeling beheert.",
        "ask": "Wat zoek je uit, en wat stel je voor?",
        "model": "Eerst: worden er berichten geweigerd, en waar komen die terecht? Ik vraag IT naar de foutenlijst van de koppeling over de laatste maand: hoeveel, welke statuscodes, en welke redenen, zoals gesloten orders. Dan kijken we of de oorzaak in het proces zit of in de techniek. En we wijzen een eigenaar aan die de foutenlijst dagelijks bekijkt, met een afspraak hoe snel fouten worden opgelost.",
        "rubric": [
          "Vraagt naar geweigerde berichten en hun statuscodes",
          "Zoekt of de oorzaak in proces of techniek zit",
          "Wijst een eigenaar aan met een vaste controle"
        ]
      },
      "sayIt": "Leg een planner in 60 seconden uit wat een API en een koppeling zijn, met de orders van ERP naar MES als voorbeeld.",
      "terms": [
        {
          "term": "API",
          "def": "Application programming interface: de afgesproken manier waarop programma’s met elkaar praten."
        },
        {
          "term": "Koppeling",
          "def": "De werkende verbinding tussen twee systemen, zoals ERP en MES."
        },
        {
          "term": "REST",
          "def": "Veelgebruikte API-stijl: verzoeken via HTTP naar een adres, met GET om op te vragen en POST om te sturen."
        },
        {
          "term": "JSON",
          "def": "Leesbaar tekstformaat met namen en waarden, de gangbare inhoud van API-berichten."
        },
        {
          "term": "Statuscode",
          "def": "Getal in een antwoord dat zegt hoe het ging, zoals 200 gelukt of 500 serverfout."
        },
        {
          "term": "Middleware",
          "def": "Software die berichten tussen systemen ontvangt, vertaalt en doorstuurt."
        }
      ]
    },
    {
      "id": "eng.itbasics.integration",
      "gist": "Een asynchrone koppeling met wachtrij laat het MES doorwerken, idempotente verwerking maakt een retry veilig, en de foutwachtrij laat zien wat niet lukt.",
      "title": "Koppelingen die breken",
      "pre": [
        {
          "q": "Het MES (het productiesysteem) stuurt een gereedmelding (het bericht dat een order klaar is) naar het ERP (het bedrijfssysteem). Het ERP verwerkt die, maar het antwoord komt niet aan door een netwerkhaper. Het MES probeert het opnieuw. Wat kan er gebeuren?",
          "options": [
            "De melding wordt dubbel geboekt en de voorraad is te hoog",
            "Niets, want het ERP herkent een dubbele melding vanzelf",
            "De order wordt automatisch gesloten en kan niet meer worden aangepast",
            "Het MES stopt met werken tot iemand het herstart"
          ],
          "answer": "De melding wordt dubbel geboekt en de voorraad is te hoog",
          "why": "Zonder bescherming tegen dubbele berichten boekt het ERP de tweede poging als nieuwe melding."
        }
      ],
      "parts": [
        {
          "id": "queue",
          "title": "Synchroon, asynchroon en wachtrij",
          "model": { "id": "eng.itbasics.integration.queue", "after": 0 },
          "teach": [
            "Een synchrone koppeling wacht op antwoord: het MES stuurt een melding en wacht tot het ERP “gelukt” zegt. Simpel, maar als het ERP traag of plat is, wacht het MES ook, en soms de operator.\n\nEen asynchrone koppeling wacht niet: het MES zet het bericht in een wachtrij (queue), een tussenopslag waar berichten op volgorde klaarstaan, en gaat door. De ontvanger haalt de berichten op zodra die weer kan. Ligt het ERP een uur plat, dan lopen de berichten daarna alsnog door."
          ],
          "why": [
            "Bij een synchrone koppeling hangt de verzender aan het tempo van de ontvanger. Een wachtrij ontkoppelt die twee: de verzender zet het bericht neer en gaat door."
          ],
          "simpler": [
            "Denk aan een deurbel en een brievenbus. Bij een deurbel moet de ander opendoen, anders sta je te wachten. In een brievenbus laat je je bericht achter en loop je door, en de ander leest het later."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "retry",
          "title": "Opnieuw proberen en idempotent",
          "teach": [
            "Netwerken haperen. Daarom proberen koppelingen een mislukt bericht opnieuw te sturen (retry). Dat is gevaarlijk als het eerste bericht wél is aangekomen en alleen het antwoord verloren ging: dan boekt het ERP de melding twee keer.\n\nDe oplossing is een idempotente verwerking: hetzelfde bericht twee keer verwerken geeft hetzelfde resultaat als één keer. Meestal krijgt elk bericht een uniek nummer, en het ERP negeert een nummer dat het al kent."
          ],
          "why": [
            "Als het antwoord verloren gaat, weet de verzender niet of het bericht aankwam, dus stuurt die opnieuw. Alleen een ontvanger die een bekend nummer negeert, voorkomt dat de herhaling dubbel telt."
          ],
          "simpler": [
            "Denk aan een lamp met een aparte aan-knop. Druk je opnieuw op aan, dan blijft de lamp aan en gebeurt er niets extra. Zo hoort een bericht dat opnieuw komt ook te werken."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "errorq",
          "title": "De foutwachtrij",
          "teach": [
            "Berichten die na een paar pogingen nog steeds niet lukken, komen in een foutwachtrij (error queue of dead-letter queue). Daar wachten ze op een mens.\n\nDe foutwachtrij is het eerlijkste getal over een koppeling. Staan er 300 berichten in van de afgelopen maand, dan klopt er iets niet: met de voorraad, de orders of de stamgegevens. Een koppeling zonder iemand die dagelijks naar die wachtrij kijkt, rot langzaam weg."
          ],
          "why": [
            "Een bericht in de foutwachtrij is een melding die de ontvanger niet bereikte. Zonder iemand die erin kijkt, groeit de rij en wordt het verschil met de werkelijkheid steeds groter."
          ],
          "simpler": [
            "Denk aan een balie voor gevonden voorwerpen. Wat niemand kon afleveren, ligt daar en wacht op een mens die het uitzoekt. Kijkt niemand wat er ligt, dan blijft alles liggen en krijgt niemand terug wat verloren was."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "mapping",
          "title": "Mapping en eenheden",
          "teach": [
            "Mapping is het vertalen van velden van het ene systeem naar het andere: “qty_good” in het MES wordt “Gereed aantal” in het ERP. Daar zitten de verraderlijke fouten: eenheden (stuks tegen dozen van 10, kilo tegen gram), afronding, of een veld dat in het ene systeem verplicht is en in het andere niet.\n\nEen mappingfout geeft geen foutmelding. Die geeft gewoon verkeerde getallen, wekenlang."
          ],
          "why": [
            "Twee systemen noemen en tellen dingen vaak anders. Een vertaling met een verkeerde eenheid geeft toch een geldig getal, dus het systeem merkt niets en de fout blijft onzichtbaar."
          ],
          "simpler": [
            "Denk aan geld wisselen in het buitenland. Reken je met de verkeerde koers, dan krijg je netjes een bedrag terug, maar het is niet wat je moest hebben. Niemand merkt het op het moment zelf."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "practice",
          "title": "Testen voordat je live gaat",
          "teach": [
            "Wat experts bespreken: hoeveel logica in de koppeling mag. Een koppeling die alleen doorgeeft is makkelijk te beheren; een koppeling die ook rekent en beslist wordt een verborgen systeem dat niemand kent.\n\nTypische fout: testen met tien nette berichten en dan live gaan. Scherpe vraag: “Wat gebeurt er als het ERP een uur plat ligt, als hetzelfde bericht twee keer komt, en als een order al gesloten is? Hebben we dat getest?”"
          ],
          "why": [
            "Nette berichten laten alleen zien dat het werkt als alles goed gaat. De fouten zitten in uitzonderingen, dus die moet je met opzet veroorzaken voordat de lijn ervan afhangt."
          ],
          "simpler": [
            "Denk aan een generale repetitie. Een toneelstuk dat alleen is geoefend zolang alles meezit, loopt vast bij een echte misser. Daarom oefent het gezelschap ook wat er gebeurt als iets misgaat."
          ],
          "example": {
            "kind": "faded",
            "text": "Het MES stuurt per afgeronde pallet een gereedmelding van 40 dozen naar het ERP. Op een drukke dag gaan er 150 meldingen over. Door netwerkhapers komt bij 4% van de meldingen het antwoord niet aan, en het MES probeert die opnieuw. Het ERP verwerkt geen unieke berichtnummers, dus elke herhaling wordt opnieuw geboekt.\n\nHerhaalde meldingen: zo’n zes per dag.",
            "ask": "Wat gebeurt er met de voorraad in het ERP, en wat zijn twee maatregelen?",
            "reveal": "Zes dubbele meldingen van 40 dozen: zo’n 240 dozen te veel op één dag. Na een maand zijn dat duizenden dozen voorraad die niet bestaat.\n\nMaatregelen: geef elke melding een uniek berichtnummer en laat het ERP bekende nummers negeren, zodat de verwerking idempotent wordt. En vergelijk dagelijks het aantal gereedmeldingen in het MES met het aantal boekingen in het ERP, zodat een verschil binnen een dag opvalt."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat de integratiespecialist zegt: “De retry is goed, maar de verwerking is niet idempotent. Elke haper is een dubbele boeking.”",
      "recall": [
        {
          "q": "Een operator meldt een pallet gereed in het productiesysteem (MES). Het scherm blijft draaien tot het bedrijfssysteem (ERP) antwoordt. Als het ERP traag is, wacht hij minuten. Welke verandering helpt hem het best?",
          "options": [
            "Het MES elke melding na een paar seconden opnieuw laten sturen",
            "Het MES pas laten melden als er tien pallets klaar zijn",
            "Het MES elke melding in een wachtrij laten zetten",
            "Het MES op een snellere server laten draaien"
          ],
          "answer": "Het MES elke melding in een wachtrij laten zetten",
          "why": "Nu is de koppeling synchroon: het MES wacht op antwoord. Met een wachtrij ertussen zet het MES de melding klaar en kan de operator meteen verder; het ERP haalt die op zodra het kan. Opnieuw sturen maakt het ERP niet sneller en kan dubbel boeken. Een snellere MES-server helpt niet, want het wachten is op het ERP."
        },
        {
          "q": "Door een haper stuurt het productiesysteem (MES) dezelfde melding van 600 stuks twee keer naar het bedrijfssysteem (ERP). De leverancier zegt: “Geen zorgen, de koppeling is idempotent.” Wat staat er daarna in het ERP?",
          "options": [
            "Een foutmelding, tot iemand een melding weghaalt",
            "1.200 stuks, want beide meldingen tellen mee",
            "0 stuks, want dubbele meldingen vallen allebei weg",
            "600 stuks, alsof de melding één keer kwam"
          ],
          "answer": "600 stuks, alsof de melding één keer kwam",
          "why": "Idempotent betekent dat herhalen niets extra’s doet. Het ERP herkent de tweede melding, bijvoorbeeld aan een uniek berichtnummer, en boekt die niet nog eens. Het MES mag dus gerust opnieuw sturen als het twijfelt of een bericht aankwam."
        },
        {
          "q": "Het productiesysteem (MES) meldt aantallen in stuks, het bedrijfssysteem (ERP) rekent in dozen van 12. Door een fout in de koppeling worden 600 stuks geboekt als 600 dozen. Wat is het gevolg?",
          "options": [
            "Het ERP weigert de melding met een foutmelding",
            "Er staan te weinig stuks op voorraad in het ERP",
            "Er staan veel te veel stuks in het ERP, zonder foutmelding",
            "Het ERP corrigeert de eenheid vanzelf en niets gaat mis"
          ],
          "answer": "Er staan veel te veel stuks in het ERP, zonder foutmelding",
          "why": "Een verkeerde vertaling tussen de velden (mappingfout) geeft geen foutmelding, alleen verkeerde getallen. Stuks als dozen boeken geeft veel te veel stuks op voorraad."
        },
        {
          hint: 'Denk aan een bak met post die niet bezorgd kon worden. Wat zegt een volle bak over dat kantoor?',
          "q": "Het productiesysteem stuurt gereedmeldingen naar het bedrijfssysteem (ERP). Berichten die daar niet verwerkt kunnen worden, komen in een aparte lijst, de foutwachtrij. Daarin staan er nu 300 van de afgelopen maand. Wat zegt dat?",
          "options": [
            "Niets bijzonders: in zo’n lijst bewaar je oude meldingen",
            "Meldingen komen niet aan en niemand lost het op",
            "De koppeling werkt goed, want fouten worden netjes opgevangen",
            "De server van de koppeling heeft meer geheugen nodig"
          ],
          "answer": "Meldingen komen niet aan en niemand lost het op",
          "why": "Elk bericht in die lijst is productie die het ERP niet kent, dus voorraad en orders kloppen daar niet meer. Dat fouten worden opgevangen is goed, maar iemand moet ze daarna herstellen. Bij 300 in een maand doet niemand dat."
        },
        {
          "q": "De koppeling tussen het productiesysteem (MES) en het bedrijfssysteem (ERP) gaat binnenkort live. Wat hoort bij het testen vooraf? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Na tien nette berichten het testen afronden",
            "Wat er gebeurt als het ERP een uur plat ligt",
            "Wat er gebeurt als hetzelfde bericht twee keer komt",
            "Wat er gebeurt als een order al gesloten is",
            "Wat er met een mislukt bericht in de foutwachtrij gebeurt"
          ],
          "answers": [
            "Wat er gebeurt als het ERP een uur plat ligt",
            "Wat er gebeurt als hetzelfde bericht twee keer komt",
            "Wat er gebeurt als een order al gesloten is",
            "Wat er met een mislukt bericht in de foutwachtrij gebeurt"
          ],
          "why": "Nette berichten tonen alleen het goede pad. Je test ook een ERP dat plat ligt, een bericht dat twee keer komt, een gesloten order en wat er met een mislukt bericht gebeurt."
        }
      ],
      "practice": [
        {
          "q": "Twee systemen sturen elkaar berichten via een koppeling. Wat is elk van deze?",
          "kind": "match",
          "pairs": [
            [
              "Synchrone koppeling",
              "Wacht op antwoord van de ontvanger"
            ],
            [
              "Wachtrij",
              "Tussenopslag waar berichten op volgorde klaarstaan"
            ],
            [
              "Foutwachtrij",
              "Mislukte berichten die op een mens wachten"
            ],
            [
              "Mapping",
              "Velden van het ene systeem naar het andere vertalen"
            ]
          ],
          "why": "Een synchrone koppeling werkt als een telefoongesprek: je wacht op antwoord. Een wachtrij werkt als een brievenbus: de ontvanger haalt het op als hij kan. Wat niet verwerkt kan worden, gaat naar de foutwachtrij, tot iemand het herstelt. Mapping is nodig omdat twee systemen hetzelfde veld anders noemen."
        }
      ],
      "situation": {
        "scene": "Een fabriek gaat over drie weken live met een nieuwe koppeling tussen MES en ERP. De leverancier meldt: “Alle tests zijn groen.” Je vraagt wat er getest is: twintig gewone gereedmeldingen.",
        "ask": "Wat vraag je de leverancier nog te testen voordat jij akkoord geeft?",
        "model": "Twintig nette meldingen laten zien dat het werkt als alles goed gaat. Ik wil ook zien wat er gebeurt als het ERP een uur plat ligt, als hetzelfde bericht twee keer komt, als een order al gesloten is, en bij een eenheid die niet past. En wie kijkt na go-live dagelijks naar de foutwachtrij? Als die vier gevallen goed gaan en er een eigenaar is, geef ik akkoord.",
        "rubric": [
          "Vraagt tests voor uitval, dubbele berichten en gesloten orders",
          "Noemt een mappingtest op eenheden",
          "Vraagt een eigenaar voor de foutwachtrij na go-live"
        ]
      },
      "sayIt": "Leg een projectleider in 60 seconden uit waarom een retry zonder idempotente verwerking dubbele boekingen geeft.",
      "terms": [
        {
          "term": "Synchrone koppeling",
          "def": "Een koppeling die op antwoord wacht voordat die verdergaat."
        },
        {
          "term": "Asynchrone koppeling",
          "def": "Een koppeling die niet wacht: berichten gaan via een wachtrij."
        },
        {
          "term": "Wachtrij",
          "def": "Tussenopslag waar berichten op volgorde klaarstaan voor de ontvanger."
        },
        {
          "term": "Idempotent",
          "def": "Hetzelfde bericht twee keer verwerken geeft hetzelfde resultaat als één keer."
        },
        {
          "term": "Foutwachtrij",
          "def": "Plek waar berichten komen die na herhaalde pogingen niet lukken, wachtend op een mens."
        },
        {
          "term": "Mapping",
          "def": "Het vertalen van velden en eenheden van het ene systeem naar het andere."
        }
      ]
    },
    {
      "id": "eng.itbasics.releases",
      "gist": "Een versienummer MAJOR.MINOR.PATCH wijst op het risico, maar de release notes beslissen; een update gaat via acceptatie naar productie, met een rollbackplan.",
      "title": "Versies, releases en updates",
      "pre": [
        {
          "q": "De leverancier van jullie productiesysteem (MES) brengt versie 5.0.0 uit; jullie draaien 4.7.2. Wat zegt die sprong in het eerste getal meestal?",
          "options": [
            "Er zijn een paar kleine fouten in de schermen opgelost",
            "Er zijn nieuwe functies bij gekomen die bestaande koppelingen ongemoeid laten",
            "Er zitten wijzigingen in die koppelingen kunnen breken",
            "Het is een testversie voor een kleine groep klanten en nog niet voor productie"
          ],
          "answer": "Er zitten wijzigingen in die koppelingen kunnen breken",
          "why": "Veel leveranciers nummeren volgens een vaste afspraak: een nieuw eerste getal betekent dat de versie niet meer past op wat er al is. Een koppeling die bij 4.7.2 werkte, kan dus stukgaan. Lees de lijst met wijzigingen en test eerst in een aparte omgeving."
        }
      ],
      "parts": [
        {
          "id": "version",
          "title": "Versienummers",
          "model": { "id": "eng.itbasics.releases.version", "after": 0 },
          "teach": [
            "Een release is een nieuwe versie van software die wordt uitgebracht. Veel leveranciers nummeren volgens semantische versienummering (Semantic Versioning, semver.org): MAJOR.MINOR.PATCH, zoals 4.7.2.\n\nPATCH (de 2) gaat omhoog bij foutherstel. MINOR (de 7) bij nieuwe functies die het bestaande niet breken. MAJOR (de 4) bij wijzigingen die niet meer compatibel zijn: een koppeling of rapport kan dan stoppen. Niet elke leverancier houdt zich er strikt aan; lees altijd de release notes."
          ],
          "why": [
            "Elk getal in MAJOR.MINOR.PATCH hoort bij een andere soort wijziging. Hoe verder naar links het getal omhoog gaat, hoe groter het risico dat iets wat eerst werkte, niet meer werkt."
          ],
          "simpler": [
            "Denk aan de edities van een boek. Een gecorrigeerde drukfout verandert niets aan de inhoud. Een geheel herschreven editie kan hoofdstukken anders ordenen, en verwijzingen naar oude pagina’s kloppen dan niet meer."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "notes",
          "title": "Release notes",
          "teach": [
            "Release notes zijn de lijst met wat er in een nieuwe versie veranderd is: nieuwe functies, opgeloste fouten, en vooral bekende problemen en wijzigingen die je moet aanpassen. Daar staat bijvoorbeeld: “het veld qty_good heet voortaan quantity_good”. Mist iemand die regel, dan breekt de koppeling met het ERP.\n\nGoede vraag bij elke update: wie leest de release notes, en wie beslist wat er getest moet worden?"
          ],
          "why": [
            "Het versienummer geeft alleen een verwachting, de release notes zeggen wat er echt veranderd is. Een hernoemd veld breekt een koppeling, ook bij een kleine versiesprong."
          ],
          "simpler": [
            "Denk aan de bijsluiter van een medicijn. De doos zegt waar het voor dient, maar in de bijsluiter staat wat er verandert en waar je op moet letten. Wie die overslaat, wordt later verrast."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "otap",
          "title": "OTAP: vier omgevingen",
          "model": { "id": "eng.itbasics.releases.otap", "after": 0 },
          "teach": [
            "In Nederland heet de gangbare opzet OTAP: ontwikkeling, test, acceptatie, productie (in het Engels DTAP). Ontwikkeling is waar de software gebouwd wordt, test waar IT de software test, acceptatie waar gebruikers die controleren in een omgeving die op productie lijkt, en productie is waar de lijn op draait.\n\nVoor een MES betekent dat: een update gaat nooit rechtstreeks naar productie. Een acceptatieomgeving met echte orders en een gekoppelde test-ERP is geen luxe."
          ],
          "why": [
            "Elke omgeving vangt een andere soort fout af voordat die de lijn bereikt. In acceptatie zien gebruikers met echte orders of de update werkt, zonder dat productie risico loopt."
          ],
          "simpler": [
            "Denk aan een maquette van een gebouw. Op het model zie je dat een trap niet past, voordat er iets gebouwd is. Fouten oplossen op papier kost weinig, op de bouwplaats kost het veel."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "support",
          "title": "End of support",
          "teach": [
            "End of support is de datum waarop een leverancier geen updates meer levert, ook geen beveiligingsupdates. Microsoft stopte met de gewone ondersteuning van Windows 10 op 14 oktober 2025; bedrijven kunnen nog maximaal drie jaar betaalde beveiligingsupdates kopen (Extended Security Updates, ESU), tot oktober 2028. Industriële versies, zoals Windows 10 IoT Enterprise LTSC 2021, lopen door tot 2032.\n\nIn fabrieken staan nog veel pc’s met verlopen versies, omdat de software van de machine niet op een nieuwere draait. Die horen extra afgeschermd in het OT-netwerk (het machinenetwerk)."
          ],
          "why": [
            "Na de einddatum levert de leverancier geen beveiligingsupdates meer, dus nieuwe zwakke plekken blijven open. Betaalde updates of afscherming overbruggen die periode tot de machine vervangen wordt."
          ],
          "simpler": [
            "Denk aan een oud slot op je voordeur waar de fabrikant geen verbeteringen meer voor maakt. Het slot werkt nog, maar nieuwe manieren om het open te breken worden niet meer verholpen. Gebruik je het slot toch, dan zet je er een extra grendel bij."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "rollback",
          "title": "Het rollbackplan",
          "teach": [
            "Een rollback is het terugzetten van de vorige versie als een update misgaat. Plan de rollback voordat je begint: hoe lang duurt het, wat gebeurt er met de data die in de nieuwe versie is ingevoerd, en wie beslist? Reken terug vanaf de start van de lijnen.\n\nWat experts bespreken: elke update meteen, of bewust een paar versies achterlopen. Typische fout: een MES-update in de week van een grote klantlevering. Scherpe vraag: “Wat is het rollbackplan, en wanneer is het laatste moment om te beslissen?”"
          ],
          "why": [
            "Terugzetten kost tijd, en die tijd moet voor de start van de lijn passen. Het laatste beslismoment ligt dus vóór dat tijdstip, niet erna, en het besluit moet dan al een eigenaar hebben."
          ],
          "simpler": [
            "Denk aan een bergwandeling met een omkeertijd. Je spreekt vooraf af dat je om een bepaalde tijd moet terugkeren, omdat de weg terug uren kost en het daarna donker wordt. Wacht je langer, dan haal je het niet."
          ],
          "example": {
            "kind": "faded",
            "text": "Jullie MES draait op 4.7.2. De leverancier biedt 4.7.3, 4.8.0 en 5.0.0 aan. In de release notes van 5.0.0 staat: “API voor gereedmeldingen vernieuwd; oude API vervalt.” De koppeling met het ERP gebruikt die API. Over vier weken begint het hoogseizoen.\n\n4.7.3 is een patch: alleen foutherstel, laag risico, test de belangrijkste schermen en zet de patch in productie.",
            "ask": "Wat doe je met 4.8.0 en met 5.0.0, en wanneer?",
            "reveal": "4.8.0 is een minor-update: nieuwe functies die niets zouden moeten breken. Test in acceptatie met de koppeling erbij en neem die mee als er tijd is vóór het hoogseizoen.\n\n5.0.0 is een major-update die de koppeling breekt: de koppeling moet worden aangepast en in acceptatie getest met een test-ERP. Dat past niet in vier weken vóór het hoogseizoen. Plan die erna, met een rollbackplan, en vraag de leverancier tot wanneer 4.x ondersteund wordt."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat IT zegt: “Vijf-nul is een major. De API voor gereedmeldingen verandert, dus eerst de koppeling ombouwen in acceptatie. Niet vóór het hoogseizoen.”",
      "recall": [
        {
          "hint": "Kijk niet hoe groot de sprong is, maar welk van de drie getallen verandert.",
          "q": "Jullie productiesysteem draait op versie 3.2.4. De leverancier biedt 3.2.19 aan en nummert volgens MAJOR.MINOR.PATCH. Een collega schrikt: vijftien versies ineens, dat breekt vast onze koppelingen. Wat zeg je?",
          "options": [
            "Klopt: hoe groter de sprong in het nummer, hoe meer er kan breken",
            "Valt mee: er komen nieuwe functies bij en het oude blijft werken",
            "Valt mee: er zijn fouten hersteld en het oude hoort te blijven werken",
            "Klopt: zo’n sprong betekent dat het programma vanaf nul is herschreven"
          ],
          "answer": "Valt mee: er zijn fouten hersteld en het oude hoort te blijven werken",
          "why": "Alleen het laatste getal verandert, en dat staat voor foutherstel (een patch). Vijftien keer foutherstel is nog steeds foutherstel. Nieuwe functies zie je aan het middelste getal, zoals bij 3.3.0, en wijzigingen die iets kunnen breken aan het eerste, zoals bij 4.0.0. Lees toch de lijst met wijzigingen, want niet elke leverancier houdt zich eraan."
        },
        {
          "q": "Jullie productiesysteem (MES) gaat naar versie 4.8.0. In de lijst met wijzigingen staat dat het veld qty_good voortaan quantity_good heet. Het ERP leest dat veld uit het MES. Wat doe je?",
          "options": [
            "Installeren: een nieuw middelste getal maakt niets bestaands stuk",
            "De leverancier vragen de oude naam voor jullie te houden",
            "De koppeling laten aanpassen en die samen met de update testen",
            "Installeren, en de eerste dag kijken of het veld goed aankomt"
          ],
          "answer": "De koppeling laten aanpassen en die samen met de update testen",
          "why": "Zoekt het ERP naar een veld dat niet meer bestaat, dan komt er niets binnen. Een nieuw middelste getal hoort niets stuk te maken, maar de lijst zegt hier iets anders, en die wint. De eerste dag opletten is te laat: dan mis je al meldingen. Een eigen versie geeft bij elke update weer werk."
        },
        {
          "q": "De pc van een machine draait een gewone Windows 10, die geen gratis beveiligingsupdates meer krijgt. De machinesoftware werkt niet op Windows 11. In de zomer van 2028 wordt de machine vervangen. Wat is het verstandigste plan?",
          "options": [
            "Betaalde updates kopen tot de vervanging, en de pc afschermen",
            "Betaalde updates kopen, en de pc aan het kantoornetwerk hangen",
            "De pc afschermen, en updates overslaan tot de vervanging",
            "De pc nu vervangen door een met Windows 11, en de software overzetten"
          ],
          "answer": "Betaalde updates kopen tot de vervanging, en de pc afschermen",
          "why": "Betaalde updates (Extended Security Updates) lopen tot oktober 2028, dus lang genoeg. Afschermen beperkt de schade als er toch iets binnenkomt. Alleen afschermen laat bekende gaten jaren open; dat is de noodoplossing als er geen updates meer te koop zijn. Windows 11 is goed zodra de machinesoftware erop werkt."
        },
        {
          "q": "Een update van het productiesysteem (MES) begint op zaterdag. Maandag om 06:00 moeten de lijnen draaien. De oude versie terugzetten kost 4 uur, die controleren daarna 2 uur. Tot wanneer kun je nog besluiten om terug te gaan?",
          "options": [
            "Tot maandag 00:00",
            "Tot maandag 02:00",
            "Tot maandag 04:00",
            "Tot maandag 06:00"
          ],
          "answer": "Tot maandag 00:00",
          "hint": "Welk werk komt er nog nadat je besluit terug te gaan, en wanneer moeten de lijnen draaien?",
          "why": "Reken terug vanaf maandag 06:00: 2 uur controleren en 4 uur terugzetten, samen 6 uur. Dan kom je op 00:00, in de nacht van zondag op maandag. Wie tot 02:00 wacht, vergeet het controleren en start met een versie waarvan niemand weet of ze werkt."
        },
        {
          "q": "Er komt een kleine update voor het productiesysteem. Je bedrijf heeft vier aparte omgevingen: ontwikkeling, test, acceptatie en productie. Wat spreek je af met IT? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De bouwers maken de update in de ontwikkelomgeving",
            "De lijn draait in de testomgeving alvast op de nieuwe versie",
            "Gebruikers controleren hem in acceptatie, die op productie lijkt",
            "Na de test door IT gaat hij meteen naar productie, want hij is klein",
            "De lijn draait op de versie die in productie staat"
          ],
          "answers": [
            "De bouwers maken de update in de ontwikkelomgeving",
            "Gebruikers controleren hem in acceptatie, die op productie lijkt",
            "De lijn draait op de versie die in productie staat"
          ],
          "why": "In ontwikkeling bouwen ze, in test controleert IT, in acceptatie controleren de gebruikers, en op productie draait de lijn. IT ziet of het programma werkt; de gebruikers zien of het in hun werk klopt. Ook een kleine update kan de lijn stilleggen, dus die stap sla je niet over."
        }
      ],
      "practice": [
        {
          "q": "Een versienummer zoals 4.7.2 heeft drie delen: MAJOR, MINOR en PATCH. Bij een nieuwe versie horen ook release notes. Wat betekent elk?",
          "kind": "match",
          "pairs": [
            [
              "PATCH",
              "Foutherstel"
            ],
            [
              "MINOR",
              "Nieuwe functies die het bestaande niet breken"
            ],
            [
              "MAJOR",
              "Wijzigingen die niet meer compatibel zijn"
            ],
            [
              "Release notes",
              "De lijst met wat er veranderd is"
            ]
          ],
          "why": "PATCH is foutherstel, MINOR nieuwe functies en MAJOR brekende wijzigingen. De release notes zeggen wat er echt veranderd is."
        }
      ],
      "situation": {
        "scene": "De IT-partner van een metaalbewerker wil het MES op vrijdagavond updaten naar een nieuwe major-versie. Maandag start een grote order voor de belangrijkste klant. De productiemanager vraagt jou wat je ervan vindt.",
        "ask": "Wat vraag je de IT-partner, en wat adviseer je?",
        "model": "Ik vraag drie dingen. Wat staat er in de release notes dat onze koppelingen of rapporten raakt? Is de update in acceptatie getest met de koppeling naar het ERP? En wat is het rollbackplan: hoe lang duurt terugzetten en tot wanneer kunnen we besluiten? Is een van die antwoorden onduidelijk, dan adviseer ik de update na de klantorder te plannen. Een major-update vlak voor een kritieke levering is een onnodig risico.",
        "rubric": [
          "Vraagt naar release notes en impact op koppelingen",
          "Vraagt naar een test in acceptatie",
          "Vraagt naar het rollbackplan en adviseert zo nodig uitstel"
        ]
      },
      "sayIt": "Leg een productiemanager in 60 seconden uit wat het verschil is tussen een patch, een minor- en een major-update.",
      "terms": [
        {
          "term": "Release",
          "def": "Een nieuwe versie van software die wordt uitgebracht."
        },
        {
          "term": "Semantische versienummering",
          "def": "MAJOR.MINOR.PATCH: brekende wijziging, nieuwe functie, foutherstel."
        },
        {
          "term": "Release notes",
          "def": "Lijst met wat er in een nieuwe versie veranderd is, inclusief bekende problemen."
        },
        {
          "term": "OTAP",
          "def": "Ontwikkeling, test, acceptatie, productie: de vier omgevingen waar software doorheen gaat."
        },
        {
          "term": "End of support",
          "def": "Datum waarna een leverancier geen updates meer levert, ook geen beveiligingsupdates."
        },
        {
          "term": "Rollback",
          "def": "Het terugzetten van de vorige versie als een update misgaat."
        }
      ]
    }
  ]
};
