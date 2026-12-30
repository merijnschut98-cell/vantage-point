// eng.industry40 (NL): Data en digitale productie, in 4 onderwerpen × 4 niveaus: datakwaliteit, dashboards en visueel sturen, integratie, AI en modellen.
export default {
  "lessons": [
    {
      "id": "eng.industry40.dimensions",
      "gist": "Datakwaliteit is geschikt zijn voor het gebruik; je meet het langs zes dimensies, elk als het aandeel records dat door een regel komt.",
      "title": "Zes dimensies van datakwaliteit",
      "pre": [
        {
          "q": "In een stoplog staat bij elke stop een reden, maar operators kiezen vaak de eerste reden uit de lijst om door te kunnen. Welk kwaliteitsprobleem is dit?",
          "options": [
            "Volledigheid: er blijven velden leeg",
            "Tijdigheid: de data komen te laat binnen",
            "Juistheid: de waarden kloppen niet met de praktijk",
            "Uniciteit: dezelfde stop staat twee keer in het log"
          ],
          "answer": "Juistheid: de waarden kloppen niet met de praktijk",
          "why": "Elk veld is ingevuld, dus het log is volledig, maar de redenen kloppen niet met wat er gebeurde: een probleem met juistheid."
        }
      ],
      "parts": [
        {
          "id": "fit",
          "title": "Geschikt voor het gebruik",
          "teach": [
            "Datakwaliteit betekent: data die geschikt zijn voor het gebruik dat je voor ogen hebt. Hetzelfde stoplog kan goed genoeg zijn voor een pareto-diagram per maand en te slecht voor een live scherm.\n\nOm er precies over te praten, beschreef de Britse afdeling van DAMA, de internationale vereniging van datamanagementprofessionals, in 2013 zes dimensies van datakwaliteit (data quality dimensions): volledigheid, uniciteit, tijdigheid, validiteit, juistheid en consistentie. Veel datakwaliteitstools en het kader van de Britse overheid gebruiken dezelfde zes."
          ],
          "why": [
            "Data zijn nooit goed of slecht op zichzelf; ze zijn alleen goed genoeg voor een taak. Daarom meet je kwaliteit aan het gebruik, en helpen zes aparte dimensies om aan te wijzen wat er precies tekortschiet."
          ],
          "simpler": [
            "Denk aan een paar schoenen. Ze zijn prima voor een wandeling naar de winkel en nutteloos voor een bergtocht. Met data is het hetzelfde: dezelfde lijst kan goed genoeg zijn voor de ene taak en te slecht voor de andere, dus je beoordeelt hem aan de taak."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "complete",
          "title": "Volledig en uniek",
          "teach": [
            "Volledigheid: zijn alle benodigde waarden er? Een stop zonder reden is onvolledig. Meet het tegen wat het gebruik vraagt, niet door lege cellen te tellen: een leeg optioneel opmerkingenveld is geen fout.\n\nUniciteit: staat elke echte gebeurtenis er één keer in? Een stop die het MES automatisch vastlegt en een operator nog eens met de hand, met twee verschillende redenen, telt dubbel in je pareto-diagram."
          ],
          "why": [
            "Een leeg veld bevat geen informatie, en een dubbele regel bevat er te veel. Elk vertekent de totalen op zijn eigen manier, dus controleer je ze apart."
          ],
          "simpler": [
            "Stel je een klassenlijst voor waar namen ontbreken en andere namen dubbel staan. Bij ontbrekende namen tel je te weinig leerlingen, bij dubbele te veel. Volledigheid vraagt of alles erin staat; uniciteit vraagt of elk ding er maar één keer in staat."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "timely",
          "title": "Op tijd en geldig",
          "teach": [
            "Tijdigheid: zijn de data er op het moment van de beslissing? De afkeurcijfers van vorige week zijn op tijd voor een maandreview en te laat voor de dagstart.\n\nValiditeit: past elke waarde in het afgesproken formaat en bereik? Een cyclustijd van min 3 seconden of een datum van 31 februari is ongeldig, en een simpele regel vangt dat automatisch af."
          ],
          "why": [
            "Een beslissing kan alleen gebruiken wat er op dat moment is, dus leeftijd telt even zwaar als inhoud. Een regel op formaat of bereik draait op elk record zonder mens, omdat de grenzen vooraf bekend zijn."
          ],
          "simpler": [
            "Een weersvoorspelling is nutteloos als hij na de regen komt. Dat is tijdigheid: de data moeten er zijn als je beslist. Validiteit is als een formulier dat een geboortedatum van 31 februari weigert: een simpele controle op de vorm van het antwoord."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "accuracy",
          "title": "Juist en consistent",
          "teach": [
            "Juistheid: klopt de waarde met wat er echt gebeurde? Dit is de lastigste, want een onjuiste waarde kan wel geldig zijn: een stop geboekt als “materiaaltekort” die eigenlijk een storing was, komt door elke formaatregel.\n\nConsistentie: klopt hetzelfde feit tussen systemen en door de tijd heen? Zegt het MES 9.800 goede stuks en ERP 9.500 voor dezelfde order, dan zijn ze inconsistent: één is fout, of ze tellen anders."
          ],
          "why": [
            "Een regel kan een waarde alleen vergelijken met andere waarden of met grenzen, niet met wat er op de vloer gebeurde. Een foute waarde die er normaal uitziet komt dus door elke controle; alleen kijken naar de praktijk vindt hem."
          ],
          "simpler": [
            "Een thermometer kan een geloofwaardige temperatuur tonen en toch een paar graden ernaast zitten. Dat merk je pas als je hem naast een betrouwbare legt. Juistheid is de waarde naast de werkelijkheid leggen.\n\nConsistentie vraagt of twee systemen hetzelfde verhaal vertellen over hetzelfde feit."
          ],
          "ask": [
            "r2",
            "r3",
            "c0"
          ]
        },
        {
          "id": "measure",
          "title": "Meet het",
          "model": { "id": "eng.industry40.dimensions.measure", "after": 0 },
          "teach": [
            "Meet elke dimensie als het aandeel records dat door een regel komt, bijvoorbeeld “92% van de stops heeft een reden”. Zo wordt “de data deugen niet” een getal dat beter kan worden.\n\nWaar experts over discussiëren: welke dimensie het zwaarst weegt. Voor een prestatierapport komen juistheid en volledigheid meestal eerst; voor een live scherm tijdigheid. De scherpe vraag: “Welke dimensie is hier het probleem, en welk aandeel van de records komt erdoor?”"
          ],
          "why": [
            "Een getal kun je volgen en verbeteren; een gevoel niet. Door elke dimensie in een slagingspercentage te vatten zie je ook welke dimensie echt het probleem is, zodat de moeite op de goede plek komt."
          ],
          "simpler": [
            "Een arts zegt niet alleen dat je je niet lekker voelt, maar meet je temperatuur en bloeddruk, zodat je ziet wat er mis is en of het beter wordt. Een slagingspercentage doet dat voor data: een getal per dimensie, zoals het aandeel stops met een reden."
          ],
          "example": {
            "kind": "worked",
            "text": "Je krijgt een export van de 1.200 stops van vorige maand bij een bottelarij en controleert die voordat je een pareto-diagram maakt.\n\nStap 1, volledigheid: 180 stops hebben geen reden, dus 1.020 van 1.200 = 85% is volledig. Stap 2, validiteit: 24 stops hebben een duur van nul of minder, dus 2% is ongeldig. Stap 3, uniciteit: 36 stops staan er dubbel in, één keer uit de machine en één keer getypt door een operator. Stap 4, juistheid: je kijkt twee uur mee op de lijn en ziet dat 3 van de 14 redenen fout waren. Stap 5: haal eerst de dubbele eruit, want die blazen elke balk op, en laat de pareto zien met deze kwaliteitscijfers ernaast."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat de data-analist zegt: “Elk veld is ingevuld, dus de data zijn volledig. Of ze kloppen is een tweede vraag.”",
      "recall": [
        {
          hint: 'Lees de naam van de dimensie: volledigheid. Wat zou een helemaal volledig veld scoren, en hoe ver zit dit veld daarvan af?',
          "q": "In een maand zijn 2.400 stops geregistreerd en bij 312 daarvan staat geen stopreden. Welke bewering over de volledigheid van het redenveld klopt?",
          "why": "Volledigheid is het aandeel records dat slaagt: 2.088 van de 2.400 hebben een reden, zo’n 87%. De 13% is het gat, niet de volledigheid.",
          "options": [
            "Zo’n 13%: het aandeel stops zonder reden",
            "Onbekend tot eerst de juistheid is gecontroleerd",
            "312: het aantal stops zonder reden",
            "Zo’n 87%: het aandeel stops met een reden"
          ],
          "answer": "Zo’n 87%: het aandeel stops met een reden"
        },
        {
          "q": "In de data van een machine staat een cyclustijd van −3 seconden. Dat kan niet, en een simpele regel (“een cyclustijd is groter dan nul”) haalt hem eruit. Aan welke eis voor goede data voldoet deze waarde niet?",
          "options": [
            "Tijdigheid: de waarde is er op het moment dat je hem nodig hebt",
            "Uniciteit: dezelfde gebeurtenis staat er maar één keer in",
            "Volledigheid: er is een waarde ingevuld waar dat moet",
            "Validiteit: de waarde past binnen de afgesproken grenzen"
          ],
          "answer": "Validiteit: de waarde past binnen de afgesproken grenzen",
          "why": "Er staat wel een getal, dus het veld is niet leeg. Maar het getal kan niet bestaan, en dat ziet een regel zonder dat iemand kijkt. Pas op: 30 seconden voldoet ook aan de regel, zelfs als het er in het echt 40 waren. Geldig is dus nog niet juist."
        },
        {
          hint: 'Neem een ingetypte stilstand van 45 minuten. Wat kan een regel op het scherm daaraan controleren, en wat niet?',
          "q": "Van een lijst met machinestops wil je weten of de data goed zijn. Lege velden en dubbele regels vindt een computer zo. Of een ingevulde stopreden ook echt klopt, is veel lastiger. Waarom?",
          "options": [
            "Een foute reden ziet er net zo uit als een goede",
            "Regels voor stopredenen moet de softwareleverancier schrijven",
            "De computer kan geen tekst vergelijken, wel getallen",
            "Je hebt eerst een heel jaar aan stops nodig om te vergelijken"
          ],
          "answer": "Een foute reden ziet er net zo uit als een goede",
          "why": "Staat er “storing” terwijl het materiaal op was, dan is het veld gevuld en de reden bestaat in de lijst. Geen regel slaat alarm. Je merkt het pas als je vergelijkt met wat er echt gebeurde, bijvoorbeeld door een dienst mee te kijken. Dit heet juistheid."
        },
        {
          "q": "Een order is gesloten en volledig geboekt. Het productiesysteem (MES) toont 9.800 goede stuks, het administratiesysteem (ERP) 9.500. In geen van beide ontbreken velden of staan regels dubbel. Welk probleem met de data zie je hier?",
          "options": [
            "Consistentie: twee systemen zeggen iets anders over hetzelfde",
            "Uniciteit: één gebeurtenis is meer dan één keer vastgelegd",
            "Volledigheid: bij een deel van de regels is iets niet ingevuld",
            "Tijdigheid: het ene systeem krijgt de cijfers later dan het andere"
          ],
          "answer": "Consistentie: twee systemen zeggen iets anders over hetzelfde",
          "why": "Welk getal fout is, weet je nog niet; alleen dat ze elkaar tegenspreken. Soms is het een fout in de koppeling, soms tellen ze anders, bijvoorbeeld met of zonder afgekeurde stuks. Later binnenkomen verklaart het hier niet, want de order is al gesloten."
        },
        {
          "q": "Een fabriek gebruikt hetzelfde stoplog voor een pareto-diagram per maand en voor een live scherm bij de lijn. Welke beweringen over de kwaliteit van die data kloppen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het log kan goed genoeg zijn voor het maanddiagram en te slecht voor het live scherm",
            "Datakwaliteit is hetzelfde, waarvoor je de data ook gebruikt",
            "De zes dimensies van datakwaliteit geven je woorden voor wat tekortschiet",
            "Een goede score op één dimensie bewijst dat de data voor ieder gebruik deugen",
            "Kwaliteit meet je aan de taak die de data moeten doen"
          ],
          "answers": [
            "Het log kan goed genoeg zijn voor het maanddiagram en te slecht voor het live scherm",
            "De zes dimensies van datakwaliteit geven je woorden voor wat tekortschiet",
            "Kwaliteit meet je aan de taak die de data moeten doen"
          ],
          "why": "Kwaliteit is geschiktheid voor het gebruik, dus één log kan slagen voor een maanddiagram en falen voor een live scherm. De zes dimensies benoemen wat precies tekortschiet, en één goede dimensie zegt niets over de andere."
        },
        {
          "q": "In een lijst met machinestops staan regels zonder reden, dubbele regels en vreemde tijden. Een collega zegt: “Die data zijn slecht.” Wat is de nuttigste volgende stap?",
          "options": [
            "De stopdata vervangen door een nieuwe export en doorgaan",
            "De records die vreemd lijken verwijderen en verder werken",
            "Per soort fout tellen welk deel van de regels goed is",
            "Wachten tot de juistheid van de stops één voor één is gecontroleerd"
          ],
          "answer": "Per soort fout tellen welk deel van de regels goed is",
          "why": "“Slecht” zegt niet wat je moet herstellen. Blijkt 98% van de tijden goed, maar mist 30% een reden, dan weet je waar je begint. En volgende maand zie je of het beter gaat. Vreemde regels weggooien verbergt juist waar het misgaat."
        }
      ],
      "practice": [
        {
          "q": "Je controleert of de stopregistratie van een lijn te vertrouwen is. Dat doe je op vier punten. Welke vraag hoort bij elk punt?",
          "kind": "match",
          "pairs": [
            [
              "Volledigheid",
              "Is bij elke stop alles ingevuld?"
            ],
            [
              "Uniciteit",
              "Staat elke stop er maar één keer in?"
            ],
            [
              "Tijdigheid",
              "Zijn de gegevens er op tijd voor het ochtendoverleg?"
            ],
            [
              "Consistentie",
              "Geven twee systemen voor dezelfde stop hetzelfde aan?"
            ]
          ],
          "why": "Gegevens kunnen op het ene punt goed zijn en op het andere niet. Een lijst zonder lege velden kan nog steeds dubbele stops bevatten, of pas na het overleg binnenkomen. Daarom stel je de vragen los van elkaar. Er zijn er nog twee: klopt de waarde, en staat hij in de goede vorm?"
        }
      ],
      "situation": {
        "scene": "Een plantmanager bij een zuivelfabriek wil vrijdag een pareto-diagram van de stilstand. De analist zegt: “De data zijn een puinhoop, dat gaat niet.” Jij hebt de export voor je open staan.",
        "ask": "Wat zeg je?",
        "model": "Laten we “een puinhoop” concreet maken. Welk deel van de stops heeft een reden, hoeveel staan er dubbel in, hoeveel hebben een onmogelijke duur? Als 85% een reden heeft en we de dubbele eruit halen, is een pareto bruikbaar, zolang we die cijfers ernaast zetten. Intussen beginnen we het grootste gat bij de bron te dichten.",
        "rubric": [
          "Maakt van “slechte data” benoemde dimensies",
          "Meet elke dimensie als aandeel van de records",
          "Gebruikt de data met de kwaliteit erbij, en pakt intussen de bron aan"
        ]
      },
      "sayIt": "Leg een productiemanager in 60 seconden de zes dimensies van datakwaliteit uit, met bij elke dimensie een voorbeeld van de vloer.",
      "terms": [
        {
          "term": "Volledigheid",
          "def": "Of alle waarden die het gebruik vraagt aanwezig zijn, zoals een reden bij elke stop."
        },
        {
          "term": "Uniciteit",
          "def": "Of elke echte gebeurtenis of elk object maar één keer is vastgelegd."
        },
        {
          "term": "Tijdigheid",
          "def": "Of de data beschikbaar zijn op het moment dat de beslissing valt die ze nodig heeft."
        },
        {
          "term": "Validiteit",
          "def": "Of een waarde in het afgesproken formaat en bereik past, zoals een cyclustijd boven nul."
        },
        {
          "term": "Juistheid",
          "def": "Of een waarde klopt met wat er in werkelijkheid gebeurde. Bij een inspectiesysteem of ML-model betekent accuracy iets anders: het aandeel goede oordelen."
        },
        {
          "term": "Consistentie",
          "def": "Of hetzelfde feit klopt tussen systemen en door de tijd heen."
        }
      ]
    },
    {
      "id": "eng.industry40.machinedata",
      "gist": "Automatisch vastleggen wint van handmatig loggen voor wanneer en hoe lang; voor het waarom heb je mensen nog nodig.",
      "title": "Machinedata vastleggen: met de hand of automatisch",
      "pre": [
        {
          "q": "Een fabriek vergelijkt vier weken met de hand gelogde stops met stops die automatisch uit de machines komen. Wat zie je meestal?",
          "options": [
            "Beide laten ongeveer dezelfde stoptijd zien, op een paar procent",
            "De operators tonen meer, want zij tellen ook het wachten mee",
            "De machines tonen veel meer stoptijd, vooral in korte stops",
            "De machines missen de meeste lange storingen van de maand"
          ],
          "answer": "De machines tonen veel meer stoptijd, vooral in korte stops",
          "why": "Een stop van veertig seconden schrijft niemand op: tegen de tijd dat je een pen hebt, draait de lijn weer. De machine ziet hem wel, en al zijn soortgenoten. Samen zijn dat vaak uren. Lange storingen staan meestal wél op papier, want die vallen op."
        }
      ],
      "parts": [
        {
          "id": "auto",
          "title": "Automatisch of met de hand",
          "teach": [
            "Automatisch vastleggen wint van handmatig loggen voor wanneer en hoe lang: machines registreren op de seconde, terwijl mensen afronden, korte stops vergeten en het log aan het eind van de dienst invullen.\n\nVoor het waarom heb je mensen nog nodig. Vaak vraag je de operator alleen een reden bij stops boven een drempel (threshold), zeg twee minuten (een keuze, geen norm). In datakwaliteitstermen: automatisch vastleggen lost de volledigheid en juistheid van de duur op; de reden blijft mensenwerk."
          ],
          "why": [
            "Een machine leest zijn eigen status elke cyclus zonder moe te worden of af te ronden. Een mens moet het opmerken, onthouden en later opschrijven, dus korte stops glippen erdoor."
          ],
          "simpler": [
            "Vergelijk een fitnesshorloge met een dagboek. Het horloge telt elke stap zonder dat je erom vraagt. In het dagboek schrijf je alleen op wat je onthoudt, en de korte wandelingen vergeet je. Een machine die zijn eigen stops logt is het horloge; het log van de operator is het dagboek."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "signal",
          "title": "Hoe een signaal de machine verlaat",
          "teach": [
            "Hoe het signaal uit de machine komt, staat in IT/OT op de fabrieksvloer (eng.ot). Kort gezegd: nieuwere machines bieden OPC UA, de leveranciersonafhankelijke standaard (IEC 62541) die waarden levert samen met hun namen, eenheden en structuur, met ingebouwde beveiliging. Oudere machines spreken vaak alleen Modbus, een simpel protocol uit de jaren zeventig, of iets eigens.\n\nEen edge gateway, een kleine industriële computer bij de machines, leest de data uit, buffert ze als het netwerk wegvalt, en stuurt ze door."
          ],
          "why": [
            "Modbus stuurt kale getallen uit vaste geheugenadressen, dus iemand moet weten wat elk getal betekent. OPC UA stuurt naam, eenheid en structuur mee met de waarde, en een edge gateway verzamelt beide soorten bij de machine."
          ],
          "simpler": [
            "Denk aan twee mensen die je data geven. De één geeft een pagina getallen zonder labels. De ander geeft een tabel met koppen en eenheden. OPC UA is de tabel met labels; Modbus is de pagina kale getallen. De gateway is de bode die beide verzamelt en bewaart als de lijn uitvalt."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "retrofit",
          "title": "Een oude machine uitrusten",
          "teach": [
            "Een machine zonder datapoort kun je uitrusten (retrofit): een stroomtang om de voedingskabel, of een sensor op de signaallamp (stack light), de toren met rood, geel en groen licht, aangesloten op een edge gateway. Dat geeft draaien of stilstaan en een telling, vaak voor een paar honderd euro per machine.\n\nHet addertje: je moet afspreken wat elk signaal betekent. Is geel “wachten op materiaal” of “gestopt”? Controleer het op de vloer voordat iemand een getal ziet."
          ],
          "why": [
            "Een signaallamp laat de status van de machine al aan mensen zien, dus een sensor erop geeft de computer hetzelfde beeld. De kleuren betekenen alleen wat mensen hebben afgesproken."
          ],
          "simpler": [
            "Denk aan een auto zonder snelheidsmeter. Je kunt toch een klein sensortje op het wiel hangen. Het weet niet waarom de auto vertraagt; het meldt alleen langzaam of snel. Een sensor op een signaallamp is net zo: hij meldt een kleur, en jij moet afspreken wat die kleur betekent."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "sampling",
          "title": "Hoe vaak samplen",
          "teach": [
            "De samplefrequentie, hoe vaak je een waarde neemt, moet bij het signaal passen. Machinestatussen leg je het best vast als event, op het moment dat ze veranderen. Temperaturen hebben elke paar seconden een waarde nodig. Trillingen vragen duizenden samples per seconde: meer dan twee keer de hoogste frequentie die je wilt zien (het Nyquist-criterium), en analysers gebruiken meestal 2,56 keer.\n\nSample je te traag, dan verdwijnen korte stops; sample je alles te snel, dan loopt de opslag vol met ruis."
          ],
          "why": [
            "Een signaal dat snel verandert heeft veel metingen nodig om gezien te worden. Kijk je te zelden, dan valt een korte stop tussen twee metingen. Kijk je veel vaker dan nodig, dan sla je alleen ruis op."
          ],
          "simpler": [
            "Stel je voor dat je een deur bewaakt door elke minuut op te kijken. Wie binnen seconden in- en uitloopt, zie je nooit. Om hem te vangen moet je vaker kijken, of de deur een bel laten luiden zodra hij opengaat. Voor een trage temperatuur is af en toe kijken ruim genoeg."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "clean",
          "title": "Opschonen en context",
          "teach": [
            "Ruwe data moet je opschonen: telleroverloop, waarbij een teller zijn maximum passeert en terugspringt naar 0; klokken die tussen systemen uit de pas lopen; dode sensoren met een vlakke lijn; gemengde eenheden. Daarna volgt contextualisering: toevoegen welke order, welk product en welke dienst draaide, want een stroom tagwaarden, de benoemde datapunten in een PLC, betekent zonder die context niets.\n\nDe vraag die een zwakke opzet blootlegt: “Wat betekent ‘gestopt’ in dit signaal, en hoe heb je dat op de vloer gecontroleerd?”"
          ],
          "why": [
            "Tellers hebben een vaste omvang, klokken lopen net anders en sensoren vallen uit zonder het te melden. Elk daarvan laat de ruwe stroom op zijn eigen manier misleiden, dus herstel je hem voor hij iets betekent."
          ],
          "simpler": [
            "Denk aan de dagteller van een fiets. Als hij zijn hoogste getal bereikt begint hij weer bij nul, en de rit lijkt kort tenzij je het weet. Twee horloges tonen ook nooit precies dezelfde tijd. Data opschonen is zulke eigenaardigheden corrigeren. Order en product erbij zetten vertelt waar de getallen over gingen."
          ],
          "example": {
            "kind": "worked",
            "text": "Een klant heeft twaalf oude persen uitgerust met sensoren op de signaallamp. Na twee weken laten de data 61% beschikbaarheid zien; de handmatige logs over dezelfde periode zeggen 84%. Volgens de productiemanager kloppen de sensoren niet.\n\nStap 1: klok een dienst lang één pers met een stopwatch en vergelijk stop voor stop met de data. Stap 2: geel telt als “gestopt”, maar betekent op deze persen wachten op materiaal of operator. Dat is nog steeds verloren tijd, maar een ander verlies dan een storing, dus het krijgt een eigen categorie. Stap 3: tel de korte stops op die het handmatige log miste. Stap 4: deel beide getallen met de uitleg, en daarna een pareto-diagram van stopduur en oorzaak, grootste eerst."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Het handmatige log laat de lange stops zien. De PLC laat de honderden stops van twee minuten zien die niemand opschrijft.”",
      "recall": [
        {
          "q": "Een systeem meet hoelang een machine stilstaat. Pas na vijf minuten vraagt het de operator naar de reden. Deze week stond ze 20 uur stil, waarvan 12 uur met een reden. Een manager denkt aan een meetfout. Wat zeg je?",
          "options": [
            "Klopt: de sensoren hebben de stops zonder reden niet opgepikt",
            "Klopt: van een stop zonder reden gaat ook de duur verloren",
            "Klopt niet: korte stops tellen mee, maar krijgen geen reden",
            "Klopt niet: het totaal telt een deel van de lange stops dubbel"
          ],
          "answer": "Klopt niet: korte stops tellen mee, maar krijgen geen reden",
          "hint": "Welke stops kunnen wel in het ene cijfer zitten en niet in het andere?",
          "why": "De machine legt elke stop en de duur zelf vast, dus in het totaal zitten ze allemaal. De reden vult een mens in, en die wordt pas na vijf minuten gevraagd. Veel korte stops samen zijn dan uren zonder reden. Er is niets kwijt, je weet alleen nog niet waaróm de machine zo vaak kort stilstaat."
        },
        {
          hint: 'Er komen kale getallen binnen van een machine die je niet kent. Wat wil je geregeld hebben voordat een ander systeem ermee werkt?',
          "q": "Machines kunnen hun data aan andere systemen geven via de standaard OPC UA. Wat voegt die toe vergeleken met een kale lijst waarden?",
          "options": [
            "Een hogere samplesnelheid dan andere industriële protocollen",
            "Een ingebouwde historian die de waarden jarenlang bewaart",
            "Automatisch opschonen van foute, lege en dubbele waarden",
            "Een model met namen, eenheden en structuur, plus beveiliging"
          ],
          "answer": "Een model met namen, eenheden en structuur, plus beveiliging",
          "why": "OPC UA beschrijft wat elke waarde betekent en beveiligt de verbinding; kaal registers uitlezen doet dat niet."
        },
        {
          hint: 'Denk aan een draaiend wiel op film: te weinig beelden en het lijkt stil te staan. Hoeveel metingen per golf heb je minimaal nodig?',
          "q": "Een tandwielkast trilt, en je wilt trillingen meten die tot 1.000 keer per seconde heen en weer gaan. Een sensor kijkt een vast aantal keer per seconde. Hoe vaak moet hij minstens kijken om zo’n trilling goed te zien?",
          "options": [
            "Eén keer per seconde, want een kast verandert traag",
            "Ruim 2.000 keer per seconde, dus meer dan twee keer zo snel",
            "Even vaak: 1.000 keer per seconde",
            "Zo’n 100 keer per seconde, want het gaat om een gemiddelde"
          ],
          "answer": "Ruim 2.000 keer per seconde, dus meer dan twee keer zo snel",
          "why": "Van elke trilling moet je minstens de top en het dal zien, dus meer dan twee metingen per keer. Meet je even snel als de trilling, dan pak je steeds hetzelfde punt en lijkt de kast stil te staan. In de praktijk neemt men iets extra: zo’n 2.560 keer per seconde."
        },
        {
          "q": "Een machine telt haar producten. In de data staat eerst 65.535 en een seconde later 0, terwijl de machine gewoon doordraait. Wat is de waarschijnlijkste oorzaak?",
          "options": [
            "De machine is uitgevallen en haar geheugen kwijt",
            "Het netwerk heeft een lege waarde doorgestuurd",
            "De teller zat vol en begon weer vooraan",
            "Bij de dienstwissel is de teller op nul gezet"
          ],
          "answer": "De teller zat vol en begon weer vooraan",
          "why": "Denk aan een kilometerteller die na 99.999 weer op 00.000 springt. Deze teller kan niet verder dan 65.535, het grootste getal dat in 16 bits past. Telt je rapport blind het verschil, dan lijkt het of er 65.535 stuks verdwenen. Laat het de sprong herkennen en doortellen."
        },
        {
          "q": "Een klant wil stopdata van een oude pers zonder datapoort. Welke beweringen over het uitrusten (retrofit) kloppen? Kies alle juiste.",
          "kind": "all",
          "options": [
            "Een stroomtang of een sensor op de signaallamp kan draaien of stilstaan tonen",
            "Eenmaal aangesloten zegt het signaal ook waarom de machine stopte",
            "Wat de kleuren betekenen moet eerst op de vloer worden gecontroleerd",
            "De pers heeft eerst een nieuwe PLC nodig voordat iets gelezen kan worden",
            "Zodra de sensor is aangesloten hoeft er op de vloer niets meer gecontroleerd te worden"
          ],
          "answers": [
            "Een stroomtang of een sensor op de signaallamp kan draaien of stilstaan tonen",
            "Wat de kleuren betekenen moet eerst op de vloer worden gecontroleerd"
          ],
          "why": "Een tang of lampsensor geeft draaien of stilstaan en een telling, maar niet de reden, en een nieuwe PLC is niet nodig. Wat elke kleur betekent controleer je op de vloer voordat iemand een getal ziet."
        }
      ],
      "practice": [
        {
          "q": "Je sluit een machine aan om er gegevens uit te halen. Hoe vaak leg je elk signaal vast?",
          "kind": "match",
          "pairs": [
            [
              "Of de machine draait of stilstaat",
              "Op het moment dat het verandert"
            ],
            [
              "De temperatuur van een oven",
              "Elke paar seconden één waarde"
            ],
            [
              "De trillingen van een tandwielkast",
              "Duizenden keren per seconde"
            ]
          ],
          "why": "Een oven warmt langzaam op, dus vaker meten levert vooral volle schijven op. Trillingen gaan honderden keren per seconde heen en weer; meet je te weinig, dan mis je ze. En draaien of stilstaan verandert maar af en toe: dan wil je juist het exacte moment."
        }
      ],
      "situation": {
        "scene": "Je zit bij de kick-off van een pilot om machines te ontsluiten. De OEM van een spuitgietmachine uit 2008 zegt dat het openzetten van de data €15.000 per machine kost. De sponsor wil die machine al uit de pilot schrappen.",
        "ask": "Wat vraag je?",
        "model": "Welke vragen moeten de data van deze machine beantwoorden? Gaat het vooral om draaien of stilstaan en de telling, dan kan een sensor op de signaallamp of een stroomtang dat voor een paar honderd euro geven. Welke interfaces heeft de besturing al, zoals OPC UA, Modbus of Euromap, de standaard data-interface van spuitgietmachines? We betalen de OEM alleen als we procesdata nodig hebben die een simpele sensor niet kan geven.",
        "rubric": [
          "Begint bij de vragen die de data moeten beantwoorden",
          "Stelt een goedkope retrofitsensor voor status en telling voor",
          "Vraagt welke interfaces of protocollen er al zijn"
        ]
      },
      "sayIt": "Leg een productiemanager in 60 seconden uit waarom automatische stopregistratie meer stilstand laat zien dan zijn handmatige log.",
      "terms": [
        {
          "term": "OPC UA",
          "def": "Leveranciersonafhankelijke standaard voor veilige, gestructureerde data-uitwisseling tussen machines en systemen (IEC 62541)."
        },
        {
          "term": "Edge gateway",
          "def": "Kleine computer bij de machines die hun data uitleest, buffert en doorstuurt."
        },
        {
          "term": "Samplefrequentie",
          "def": "Hoeveel waarden per seconde je van een signaal neemt; moet meer dan twee keer de hoogste frequentie zijn die je wilt zien."
        },
        {
          "term": "Telleroverloop",
          "def": "Een teller die zijn maximum passeert, zoals 65.535, en terugspringt naar 0; de opschoonstap moet de telling aan elkaar knopen."
        },
        {
          "term": "Contextualisering",
          "def": "Order, product en dienst toevoegen aan ruwe machinedata, zodat ze iets betekenen."
        }
      ]
    },
    {
      "id": "eng.industry40.mes",
      "gist": "Een MES is zo goed als zijn stamdata: een ideale cyclustijd op een norm in plaats van de topsnelheid geeft een te mooie performance.",
      "title": "Stamdata, MES en de OEE-valkuil",
      "pre": [
        {
          "q": "Als een machine stopt, tikt de operator zelf in hoelang en waarom, op een scherm van het productiesysteem (MES). Welke stops ontbreken daar het vaakst?",
          "options": [
            "Lange stops waar de technische dienst bij moet komen",
            "Geplande stops voor omstellingen tussen producten",
            "Stops aan het begin van een dienst",
            "Korte stops van een paar minuten"
          ],
          "answer": "Korte stops van een paar minuten",
          "why": "Korte stops komen vaak voor en voelen onbelangrijk, dus mensen slaan ze over, terwijl ze samen uren per dienst kunnen kosten."
        }
      ],
      "parts": [
        {
          "id": "job",
          "title": "Wat een MES doet",
          "teach": [
            "Een MES stuurt de werkvloer tussen ERP en de machines. Kerntaken: dispatching, orders in een vaste volgorde uitzetten op lijnen; onderhanden werk (work in progress) en materiaal volgen; kwaliteitscontroles, traceerbaarheid, stilstand en OEE vastleggen. Sommige fabrieken kopen een pakket, zoals Siemens Opcenter of AVEVA MES; andere bouwen het zelf.\n\nHet moeilijke zit nooit in de schermen. Het zit in de stamdata, en de discipline om die op orde te houden."
          ],
          "why": [
            "Een ERP plant in dagen en weken, terwijl een machine in milliseconden handelt. Er moet iets zijn dat het plan omzet in werk per lijn en vastlegt wat echt gebeurde, en die ruimte vult een MES."
          ],
          "simpler": [
            "Denk aan een restaurant. De eigenaar bepaalt het menu voor de week, de kok maakt één gerecht tegelijk, en een hoofdkelner deelt de bestellingen uit en noteert wat er is geserveerd. Het MES is die hoofdkelner tussen het plan en het fornuis."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "master",
          "title": "Stamdata",
          "teach": [
            "Stamdata zijn de vaste referentiegegevens waar het MES op draait: routings (de stappen per product), cyclustijden, stuklijsten (bills of material). Veel MES-projecten lopen vast omdat die te laat worden opgeschoond, of omdat operators extra moeten typen en er niets voor terugkrijgen.\n\nEén foute waarde in de stamdata werkt jarenlang door in elk rapport dat hem gebruikt. Daarom kijk je eerst in de stamdata als een KPI te mooi of te slecht lijkt."
          ],
          "why": [
            "Elk rapport vermenigvuldigt, telt op of vergelijkt stamdata, dus één foute waarde wordt bij elk rapport opnieuw gebruikt. De fout wordt herhaald, niet hersteld, tot iemand de bron corrigeert."
          ],
          "simpler": [
            "Denk aan een receptkaart. Staat er te weinig meel op de kaart, dan gaat elke taart die je ervan bakt mis, hoe goed je ook bakt. Stamdata zijn die receptkaarten voor het MES: routings, tijden en materiaallijsten."
          ],
          "ask": [
            "r5"
          ]
        },
        {
          "id": "oee",
          "title": "De OEE-valkuil",
          "teach": [
            "OEE in MES is zo goed als de instellingen. De meest gemaakte fout: de ideale cyclustijd, de snelste realistische tijd per stuk, staat op een geplande norm in plaats van de echte topsnelheid van de machine, waardoor de performance bijna 100% lijkt. Ook definities verschillen: telt een lunchpauze als geplande tijd?\n\nDe vraag die een geflatteerde OEE blootlegt: “Welke ideale cyclustijd staat er in het systeem, en waar komt die vandaan?”"
          ],
          "why": [
            "Performance vergelijkt de echte output met wat de lijn op zijn best kan. Een tragere maatstaf laat dezelfde output beter lijken, dus het getal stijgt zonder dat er één pak extra wordt gemaakt."
          ],
          "simpler": [
            "Stel je voor dat je een hardloopster afmeet aan de tijd van een trage vriendin in plaats van aan het wereldrecord. Ze lijkt snel, terwijl er niets aan haar lopen veranderde. De ideale cyclustijd is het record waaraan de lijn wordt afgemeten. Zet je hem te traag, dan vleit de score."
          ],
          "example": {
            "kind": "faded",
            "text": "Het MES bij een verpakkingsklant toont lijn 3 op 82% OEE, de beste van de fabriek. Beschikbaarheid 90%, kwaliteit 92%, performance 99%.\n\nJe kijkt in de stamdata: de ideale cyclustijd staat op 2,4 seconden, overgenomen uit de kostprijsnorm. De machinebouwer specificeert de lijn op 2,0 seconden per verpakking, en operators zeggen dat hij op goede dagen urenlang op die snelheid draait.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Reken de performance opnieuw uit met de echte ideale snelheid: 99% × 2,0 ÷ 2,4 ≈ 82,5%. De OEE wordt dan 90% × 82,5% × 92% ≈ 68%, geen 82%. Lijn 3 is niet de beste lijn; in de performance zit een verborgen snelheidsverlies van zo’n 17 punten.\n\nStel voor om de ideale cyclustijd voor elke lijn op de typeplaatje-snelheid of de best aangetoonde snelheid te zetten, en leg schriftelijk vast wat als geplande tijd telt. Reken op weerstand, want de cijfers zakken van de ene op de andere dag. Breng het als capaciteit vinden, niet als een lijn die slechter wordt."
          },
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "reason",
          "title": "Redencodes",
          "teach": [
            "Goede stilstandregistratie verdeelt het werk. De machine legt status en duur automatisch vast; de operator voegt de reden toe als redencode uit een lijst.\n\nHoud de lijst kort en in een boomstructuur: een paar hoofdredenen met subredenen. Staat meer dan grofweg 10 tot 15% van de stilstand op “overig” (vuistregel), dan past de lijst niet bij de praktijk en kan niemand iets met de data."
          ],
          "why": [
            "De machine weet wanneer en hoe lang, maar niet waarom. Alleen een korte, duidelijke lijst is snel genoeg om te gebruiken terwijl de lijn draait; bij een slechte lijst kiest men wat het eerst komt."
          ],
          "simpler": [
            "Een keuzelijst met redenen is als het menu bij een snackbar. Bij een duidelijk menu vind je snel wat je wilt. Bij een verwarrend menu wijs je naar wat bovenaan staat. Wijst de meerderheid naar “overig”, dan klopt het menu niet, niet de klanten."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "trace",
          "title": "Traceerbaarheid",
          "teach": [
            "Traceerbaarheid (traceability), of genealogie, legt vast welke grondstofpartijen in welke eindpartijen of serienummers zijn gegaan, terug en vooruit. Bij een terugroepactie (recall) haal je met goede traceerbaarheid één dag productie terug in plaats van een maand; klanten in food, farma en automotive eisen het vaak.\n\nExperts discussiëren over een MES kopen of bouwen: een pakket brengt beproefde functies maar dwingt zijn werkwijze af; eigen software past, maar hangt aan een paar mensen. Vraag: wie onderhoudt de stamdata na de livegang?"
          ],
          "why": [
            "Elke eindpartij is gekoppeld aan de grondstofpartijen die erin gingen, in beide richtingen. Met die koppeling begin je bij een foute partij en vind je alleen de producten die haar gebruikten."
          ],
          "simpler": [
            "Denk aan een bakker die opschrijft welke zak meel in welke baksel brood ging. Blijkt één zak slecht, dan weet zij precies welke broden terug moeten, in plaats van al het brood van de maand."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “De helft van onze stilstand staat op ‘overig’. Het MES weet dát de lijn stilstond, alleen niet waarom.”",
      "recall": [
        {
          "q": "Het productiesysteem (MES) toont de performance van lijn 3 als onderdeel van het OEE-getal. Welke twee dingen zet die performance tegenover elkaar?",
          "why": "Performance gaat over snelheid: werkelijke output tegenover de ideale. Draaitijd tegenover geplande tijd is beschikbaarheid, en goede tegenover alle stuks is kwaliteit.",
          "options": [
            "De uren dat de lijn draaide met de uren dat hij gepland stond",
            "De echte output met wat de ideale cyclustijd toelaat",
            "De goede stuks met het totaal aantal stuks dat hij maakte",
            "De output van deze lijn met die van de beste lijn van de fabriek"
          ],
          "answer": "De echte output met wat de ideale cyclustijd toelaat"
        },
        {
          "q": "Een leverancier meldt dat één partij grondstof fout was. Jouw fabriek heeft per product vastgelegd welke partij erin zit. Je moet producten terughalen. Wat levert die vastlegging op?",
          "options": [
            "Je weet sneller wat er bij de leverancier misging",
            "Je haalt gericht terug waar het foute materiaal in zit",
            "Je hoeft de klanten en autoriteiten niet te waarschuwen",
            "De leverancier wordt aansprakelijk voor de hele terugroepactie"
          ],
          "answer": "Je haalt gericht terug waar het foute materiaal in zit",
          "why": "Zonder die gegevens moet je alles terughalen wat het foute materiaal misschien bevat, soms weken productie. Nu haal je alleen de dozen terug waar het echt in zit. De klanten die ze kregen moet je nog steeds waarschuwen. Dit heet traceerbaarheid."
        },
        {
          "q": "Bij elke stop kiest een operator een reden uit een lijst in het productiesysteem (MES). Bij 35% van de stilstand staat “overig”. Wat is het waarschijnlijkste probleem?",
          "options": [
            "Operators verstoppen bewust hun stops",
            "De machines sturen een verkeerde status naar het MES",
            "De redenlijst past niet bij wat er echt gebeurt",
            "De MES-leverancier beperkt het aantal stilstandredenen in de lijst"
          ],
          "answer": "De redenlijst past niet bij wat er echt gebeurt",
          "why": "Staat “wachten op pallets” er niet bij, dan kies je “overig” en ga je weer aan het werk. Ook een heel lange lijst werkt zo. Loop een dienst mee, schrijf op wat er echt gebeurt en pas de lijst samen met de operators aan. Daarna zie je pas waar de tijd blijft."
        },
        {
          hint: 'De norm moet laten zien wat de machine echt kan. Waar haal je dat vandaan: uit wensen, gemiddelden of iets anders?',
          "q": "Het productiesysteem (MES) berekent of een machine te langzaam draait. Het vergelijkt de echte tijd per stuk met een ideale tijd, die jij moet invullen. Waar haal je die tijd vandaan?",
          "options": [
            "Van het typeplaatje, of de beste snelheid die de machine ooit bewees",
            "Uit de kostprijs, want met die tijd rekent de financiële afdeling al",
            "Uit de gemiddelde snelheid van vorig jaar, want die is echt gemeten",
            "Van de planner, want die heeft de tijd met de lijnleider afgesproken"
          ],
          "answer": "Van het typeplaatje, of de beste snelheid die de machine ooit bewees",
          "why": "Je wilt zien hoeveel snelheid je verliest vergeleken met wat de machine kan. In een gemiddelde of een afgesproken tijd zit het langzame draaien al verwerkt. Dan haalt de lijn netjes 100% en blijft het verlies onzichtbaar."
        },
        {
          "q": "Een productiesysteem (MES) zit tussen de planning op kantoor en de machines op de vloer. Welke taken horen daarbij? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Orders in een vaste volgorde op lijnen uitzetten",
            "Stilstand en de redenen daarvan vastleggen",
            "Kiezen welke klantorders de fabriek aanneemt en tegen welke prijs",
            "Materiaal en onderhanden werk volgen",
            "De besturingslogica draaien die de machine beweegt"
          ],
          "answers": [
            "Orders in een vaste volgorde op lijnen uitzetten",
            "Stilstand en de redenen daarvan vastleggen",
            "Materiaal en onderhanden werk volgen"
          ],
          "why": "Het MES zit tussen plan en machine: orders, materiaal, kwaliteit, stilstand. Kiezen welke klantorders je aanneemt en tegen welke prijs hoort bij het ERP, en de besturingslogica draait in de PLC."
        },
        {
          "q": "In het productiesysteem staat per product hoelang het maken van één stuk hoort te duren. Een planner ontdekt dat die tijd bij één product fout is. Waarom kan zo’n ene waarde veel geld kosten?",
          "options": [
            "De orders kunnen daardoor niet meer naar de lijnen",
            "De volgende dienst begint daardoor met de verkeerde order",
            "Berekeningen blijven hem gebruiken, soms jarenlang",
            "Het systeem moet daardoor de vaste gegevens opnieuw laden"
          ],
          "answer": "Berekeningen blijven hem gebruiken, soms jarenlang",
          "why": "De planning rekent ermee, de kostprijs ook, en de snelheid van de lijn wordt ermee vergeleken. Allemaal zitten ze ernaast, en niemand ziet waardoor. Zulke vaste gegevens heten stamdata. Verbeter ze op die ene plek, dan klopt alles wat daarna wordt berekend."
        }
      ],
      "practice": [
        {
          "q": "Deze termen horen bij een productiesysteem (MES). Wat betekent elke?",
          "kind": "match",
          "pairs": [
            [
              "Dispatching",
              "Orders in een vaste volgorde op lijnen uitzetten"
            ],
            [
              "Stamdata",
              "Vaste referentiegegevens zoals routings en cyclustijden"
            ],
            [
              "Redencode",
              "Een lijstitem dat zegt waarom een stop gebeurde"
            ],
            [
              "Genealogie",
              "De koppeling tussen grondstofpartijen en eindpartijen"
            ]
          ],
          "why": "Stel dat een klant klaagt over een doos. Via de genealogie zie je welke partij grondstof erin zat. De redencode vertelt of de lijn toen stilstond en waarom. Dispatching laat zien welke order er liep. En de stamdata zeggen hoe snel die order had moeten gaan."
        }
      ],
      "situation": {
        "scene": "Je bent bij een voedingsmiddelenproducent, twee maanden voor de go-live van een MES. De productiemanager wil dat operators een stopreden kiezen uit een lijst van 120 codes, “zodat we alles vastleggen”.",
        "ask": "Wat stel je voor?",
        "model": "Laat de machine de stop en de duur automatisch vastleggen, en vraag de operator alleen om de reden. Kunnen we beginnen met een korte boom, zeg acht hoofdredenen met elk een paar subredenen, samen met de operators opgesteld? We kijken wekelijks naar het aandeel “overig” en voegen alleen codes toe als er een patroon opduikt. Elke code moet iemand hebben die er actie op neemt.",
        "rubric": [
          "Stelt automatische registratie van stopstatus en duur voor",
          "Stelt een korte redenboom voor, opgesteld met operators",
          "Plant om “overig” te reviewen en codes aan een actie-eigenaar te koppelen"
        ]
      },
      "sayIt": "Leg een productiemanager in 60 seconden uit hoe een verkeerde ideale cyclustijd de OEE mooier maakt dan hij is.",
      "terms": [
        {
          "term": "Dispatching",
          "def": "Productieorders in een vaste volgorde vrijgeven aan specifieke lijnen of machines."
        },
        {
          "term": "Stamdata",
          "def": "De vaste referentiegegevens waar een systeem op draait, zoals routings, cyclustijden en stuklijsten."
        },
        {
          "term": "Ideale cyclustijd",
          "def": "De snelste realistische tijd per stuk, de basis voor de performance in OEE."
        },
        {
          "term": "Redencode",
          "def": "Het label dat een operator aan een stop geeft, om stilstand per oorzaak te groeperen."
        },
        {
          "term": "Genealogie",
          "def": "De vastlegging van welke materialen en partijen in welke productpartijen of serienummers zijn gegaan."
        }
      ]
    },
    {
      "id": "eng.industry40.dqrules",
      "gist": "Datakwaliteit managen is een doorlopende cyclus van regels die slagingspercentages meten, en je lost fouten op bij de bron, niet in het rapport.",
      "title": "Datakwaliteit managen: regels, oorzaken en ISO 8000",
      "pre": [
        {
          "q": "Analisten verbeteren elke maand foute gegevens uit het productiesysteem van een fabriek in Excel. Een collega kijkt alles na en het maandrapport is op tijd klaar. Nu wil de planning deze gegevens gebruiken. Wat is de zwakte van deze aanpak?",
          "options": [
            "Het rapport komt te laat om er nog op te sturen",
            "Er sluipen nieuwe fouten in door het werk in Excel",
            "De analisten missen kennis van het productiesysteem",
            "De planning krijgt dezelfde foute gegevens weer binnen"
          ],
          "answer": "De planning krijgt dezelfde foute gegevens weer binnen",
          "why": "De verbetering zit alleen in dat ene Excel-bestand. In het productiesysteem verandert niets, dus elk ander gebruik begint weer met de foute gegevens. Fouten door het overtypen in Excel zijn een echt gevaar, maar hier kijkt een collega alles na. Zoek dus uit waar de fout ontstaat."
        }
      ],
      "parts": [
        {
          "id": "rules",
          "title": "Regels en slagingspercentages",
          "teach": [
            "Datakwaliteit één keer meten is een audit; datakwaliteit managen is een doorlopende cyclus. Schrijf datakwaliteitsregels (data quality rules), controles die een computer bij elke laadronde draait: “elke stop boven twee minuten heeft een reden”, “cyclustijd tussen 0,5 en 10 seconden”, “elke MES-order bestaat in ERP”. Volg per regel, per lijn, per week welk aandeel records erdoor komt.\n\nEen scorekaart datakwaliteit toont die slagingspercentages naast het rapport dat ze voeden, zodat gebruikers zien hoeveel ze het kunnen vertrouwen."
          ],
          "why": [
            "Een controle die bij elke laadronde draait kijkt naar elk record, wat geen mens op het oog kan. Het slagingspercentage naast het rapport laat een lezer het getal beoordelen op het moment dat hij het gebruikt."
          ],
          "simpler": [
            "Een rookmelder controleert de hele dag de lucht, zodat niemand de kamers hoeft te besnuffelen. Datakwaliteitsregels doen dat voor records: een computer test ze stuk voor stuk. De scorekaart is het lampje op de melder dat zegt of alles rustig is of niet."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "source",
          "title": "Los het op bij de bron",
          "teach": [
            "Los het op bij de bron, niet in het rapport. Opschonen in Power BI gaat snel, maar verstopt de oorzaak, en elk nieuw rapport moet het opnieuw doen. Vraag waarom het foute record ontstond: een redenlijst die niet past, een terminal te ver van de machine, een veld dat niemand uitlegde.\n\nEen bekende vuistregel, de 1-10-100-regel (Labovitz en Chang, 1992), zegt dat een fout record voorkomen 1 kost, later corrigeren 10 en ermee leven 100. Zie de verhouding als illustratie, niet als meting."
          ],
          "why": [
            "Een opschoonstap in een rapport verhelpt het symptoom op één plek, terwijl de foute records blijven binnenkomen. Elk nieuw rapport heeft dan zijn eigen kopie van de reparatie nodig, en de stapel reparaties groeit alleen maar."
          ],
          "simpler": [
            "Druppelt een kraan, dan kun je elke avond een emmer eronder zetten, of je repareert één keer het ringetje. De emmer is opschonen in het rapport. Het ringetje is repareren hoe de records worden gemaakt, zodat de druppel voor alle rapporten tegelijk stopt."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "iso",
          "title": "ISO 8000",
          "teach": [
            "ISO 8000 is de internationale normenreeks over datakwaliteit. De delen over stamdata (de 100-serie) leggen vast hoe records zoals materialen en leveranciers beschreven en uitgewisseld worden, zodat een ander systeem ze kan lezen zonder te raden. ISO 8000-61 beschrijft de processen om datakwaliteit te managen, van plannen en beheersen tot verbeteren.\n\nWeinig fabrieken laten zich ertegen certificeren; de reeks dient vooral als checklist en als gedeelde taal met de leveranciers van stamdata."
          ],
          "why": [
            "Twee systemen kunnen alleen records uitwisselen zonder te raden als beide ze op dezelfde afgesproken manier beschrijven. Een gedeelde norm geeft leveranciers en fabrieken die gemeenschappelijke manier, en een gedeelde woordenschat om over kwaliteit te praten."
          ],
          "simpler": [
            "Denk aan een stekker en een stopcontact. Ze passen alleen omdat iedereen dezelfde vorm heeft afgesproken. ISO 8000 is zo’n afspraak voor data: hij zegt hoe je een materiaal of leverancier beschrijft, zodat een ander systeem het meteen kan lezen."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "multiply",
          "title": "Regels stapelen",
          "teach": [
            "Fouten stapelen zich op. Halen drie onafhankelijke controles 95%, 90% en 98% van de records, dan komt maar zo’n 84% door alle drie. Een rapport dat alle drie de velden nodig heeft, is zwakker dan elk los percentage doet denken.\n\nLet ook op stille fouten: een bevroren sensor stuurt nog steeds geldige waarden. Een versheidscontrole (is deze tag het afgelopen uur veranderd?) en een volumecontrole (bracht de laadronde van vannacht het gebruikelijke aantal rijen?) vangen wat bereikregels missen."
          ],
          "why": [
            "Een record is pas goed voor een rapport als het door elke controle komt die dat rapport nodig heeft, dus de percentages vermenigvuldigen. Een bevroren sensor blijft binnen zijn bereik; alleen een controle op verandering ziet hem."
          ],
          "simpler": [
            "Denk aan drie poorten achter elkaar. Elke poort laat de meesten door en stuurt er een paar terug, dus bij de laatste poort komen minder mensen uit dan elke losse poort binnenliet. Een stilstaande klok toont nog steeds een geldige tijd; je merkt het pas als je ziet dat hij niet beweegt."
          ],
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "owner",
          "title": "Wie is eigenaar van een regel",
          "teach": [
            "Waar experts over discussiëren: een centraal datateam dat eigenaar is van de kwaliteit, of elke afdeling die haar eigen data repareert. Centrale teams bouwen goede tools maar zien de vloer niet; afdelingen zien de oorzaak maar hebben geen tijd.\n\nTypische fout: een scorekaart die niemand leest, met regels waar niemand eigenaar van is. Elke regel heeft een eigenaar nodig die actie neemt als het percentage zakt. De scherpe vraag: “Wie krijgt bericht als dit percentage zakt, en wat doet die dan?”"
          ],
          "why": [
            "Een regel waar niemand iets mee doet is maar een getal op een scherm. Daalt het slagingspercentage, dan moet iemand het horen en weten wat te doen, anders herhaalt de daling zich ongemerkt."
          ],
          "simpler": [
            "Denk aan het waarschuwingslampje in een auto. Het helpt alleen als de bestuurder weet wat het betekent en naar de garage gaat. Een scorekaart werkt hetzelfde: een genoemde persoon moet het lampje zien en handelen, anders brandt het maandenlang door."
          ],
          "example": {
            "kind": "faded",
            "text": "Een voedingsfabriek met 14 lijnen bouwt een OEE-rapport in Power BI. De analist heeft 40 opschoonstappen geschreven: dubbele stops verwijderen, lege redenen vervangen door “onbekend”, onmogelijke cyclustijden aftoppen. Het rapport ziet er schoon uit. Elke maand draaien dezelfde stappen, en elke maand groeit het aantal correcties een beetje.\n\nDe plantmanager vraagt of de datakwaliteit “nu geregeld is”.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Leg uit dat het rapport schoon is, maar de data niet: de 40 stappen verstoppen de oorzaken en moeten in elk nieuw rapport opnieuw.\n\nMaak van de grootste opschoonstappen datakwaliteitsregels met slagingspercentages per lijn en per week, en zet die op een kleine scorekaart naast de OEE. Ga voor de slechtste regel de vloer op en zoek uit waarom de records fout ontstaan: vaak de redenlijst of een terminal. Geef elke regel een eigenaar in productie. Houd de opschoonstappen voorlopig, en schrap ze naarmate de percentages stijgen."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat de data-engineer zegt: “Ik kan het elke nacht in het rapport opschonen. Of iemand repareert één keer de redenlijst.”",
      "recall": [
        {
          "q": "Voor een rapport moet elke stop drie controles doorstaan: op tijd, reden en machine. Elke controle keurt een paar stops af, en meestal andere dan de vorige. Hoeveel stops komen er door alle drie?",
          "options": [
            "Ongeveer het gemiddelde van de drie",
            "Meer dan één controle doorlaat",
            "Evenveel als de strengste controle doorlaat",
            "Minder dan de strengste controle doorlaat"
          ],
          "answer": "Minder dan de strengste controle doorlaat",
          "why": "Elke controle haalt er weer een paar weg. Laten ze 96%, 94% en 90% door, dan blijft 0,96 × 0,94 × 0,90 over: zo’n 81%. Dat is minder dan de 90% van de zwakste. Drie percentages die los goed lijken, geven dus samen toch een rapport met gaten."
        },
        {
          hint: 'Kijk per cijfer in het rapport welke gegevens ervoor nodig zijn.',
          "q": "Naast een rapport over stilstand staat een scorekaart datakwaliteit. Van de stops heeft 99 procent een begin- en eindtijd, en 62 procent een reden. Een manager vraagt welke cijfers uit het rapport hij kan gebruiken. Wat zeg je?",
          "options": [
            "De totale stilstand wel, de verdeling over redenen nog niet",
            "De verdeling over redenen wel, de totale stilstand nog niet",
            "Allebei wel, want gemiddeld is de score van de data hoog genoeg",
            "Allebei nog niet, want één van de twee controles scoort te laag"
          ],
          "answer": "De totale stilstand wel, de verdeling over redenen nog niet",
          "why": "Voor de totale stilstand heb je alleen begin en eind nodig, en die zijn er bijna altijd. Voor de verdeling heb je de reden nodig, en die mist bij ruim een derde. Een gemiddelde score verbergt dat verschil. Het hele rapport afkeuren zou kloppen als ook de tijden ontbraken."
        },
        {
          "q": "Een vuistregel zegt: een fout voorkomen kost 1, later herstellen 10, ermee leven 100. Een collega rekent in zijn businesscase daarom met een besparing van 90 procent op het herstelwerk. Wat zeg je?",
          "options": [
            "Dat mag, want zulke regels komen uit metingen bij veel bedrijven",
            "Dat mag, als hij de kosten van leven met fouten ook optelt",
            "De richting klopt, maar het bedrag moet hij hier zelf meten",
            "De richting klopt niet, want herstellen kost vaak minder tijd"
          ],
          "answer": "De richting klopt, maar het bedrag moet hij hier zelf meten",
          "why": "De 1-10-100-regel laat zien dat voorkomen meestal goedkoper is, maar de getallen zijn een illustratie en geen meting. Tel dus hoeveel uren het herstel hier kost en wat betere invoer vraagt. In een gesprek over waarom je bij de bron begint, is de regel wel bruikbaar."
        },
        {
          "q": "Een temperatuursensor bevriest en blijft 72,0 °C sturen, wat binnen het geldige bereik valt. Welke controle vangt dat?",
          "options": [
            "Een versheidscontrole: veranderde de waarde onlangs?",
            "Een bereikcontrole: ligt de waarde tussen de grenzen?",
            "Een formaatcontrole: is de waarde opgeslagen als getal?",
            "Een uniciteitscontrole: komt een rij niet dubbel voor?"
          ],
          "answer": "Een versheidscontrole: veranderde de waarde onlangs?",
          "why": "72,0 °C is een nette waarde: een getal, binnen de grenzen, en niet dubbel. Aan één meting zie je dus niets. Pas als je naar de tijd kijkt, valt het op: een echte temperatuur beweegt altijd een beetje. Blijft hij een uur exact gelijk, dan is de sensor verdacht."
        },
        {
          "q": "Een fabriek koopt een bestand met onderdelen. De leverancier volgt ISO 8000, een norm voor datakwaliteit. Het bestand laat zich zo inlezen, maar later klopt de maat van een bout niet. Wat mocht de fabriek van de norm verwachten?",
          "options": [
            "Dat de maten vooraf met de echte onderdelen zijn vergeleken",
            "Dat de leverancier een foute maat binnen een vaste tijd herstelt",
            "Dat gegevens zo beschreven zijn dat een ander systeem ze begrijpt",
            "Dat het bestand door een onafhankelijke partij is goedgekeurd"
          ],
          "answer": "Dat gegevens zo beschreven zijn dat een ander systeem ze begrijpt",
          "why": "De norm legt vast hoe je onderdelen beschrijft en uitwisselt. Zonder zo’n afspraak schrijft de één “roestvast staal” en de ander “RVS 304”, en herkent een systeem niet dat het hetzelfde is. Of een ingevulde maat klopt, moet je nog steeds zelf nakijken. Hersteltijden spreek je af in het contract."
        },
        {
          "q": "Een scorekaart laat zien hoe goed de data van een fabriek zijn. Wat zorgt dat mensen er ook echt iets aan hebben? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Hij wordt één keer per jaar bekeken tijdens de audit",
            "Een genoemde eigenaar handelt als het slagingspercentage van een regel daalt",
            "Hij staat naast het rapport waar hij bij hoort",
            "Hij zet de regels van de hele fabriek op één lange pagina",
            "Hij toont slagingspercentages per regel, per lijn en per week",
            "Hij laat lezers zien hoeveel ze het rapport kunnen vertrouwen"
          ],
          "answers": [
            "Een genoemde eigenaar handelt als het slagingspercentage van een regel daalt",
            "Hij staat naast het rapport waar hij bij hoort",
            "Hij toont slagingspercentages per regel, per lijn en per week",
            "Hij laat lezers zien hoeveel ze het rapport kunnen vertrouwen"
          ],
          "why": "De lezer van een rapport wil weten: kan ik dit vertrouwen? Daarom staat de scorekaart ernaast. Zie je de score per regel, lijn en week, dan weet je ook waar het misgaat. En zonder eigenaar gebeurt er niets met een slechte score. Eén keer per jaar kijken komt te laat om nog bij te sturen."
        }
      ],
      "practice": [
        {
          "q": "Een rapport toont een getal dat fout lijkt. Zet de stappen om dat te verbeteren in volgorde.",
          "kind": "order",
          "items": [
            "Meten welk deel van de records een controleregel doorstaat",
            "Uitzoeken hoe de afgekeurde records zo zijn ontstaan",
            "Die oorzaak wegnemen waar de records worden gemaakt",
            "Zien dat nu meer records de regel doorstaan"
          ],
          "why": "Je meet eerst, zodat je de omvang van het probleem kent. Dan zoek je de oorzaak, los je hem op waar de records worden gemaakt, en controleer je of het slagingspercentage stijgt."
        }
      ],
      "situation": {
        "scene": "Bij een toeleverancier van auto-onderdelen auditeert de klant de traceerbaarheid. De materiaalstam van je klant heeft 4.000 records; inkoop, kwaliteit en productie zeggen alle drie dat een andere afdeling ze beheert. Dubbele records en ontbrekende eenheden komen veel voor.",
        "ask": "Wat stel je voor?",
        "model": "Laten we per stamdataveld één eigenaar aanwijzen, bijvoorbeeld inkoop voor leveranciersgegevens en engineering voor eenheden en specificaties. We schrijven een handvol regels, zoals “elk materiaal heeft een eenheid” en “geen twee records delen een artikelnummer van de leverancier”, en publiceren de percentages wekelijks. De slechtste pakken we eerst bij de bron aan. ISO 8000 kan dienen als checklist voor hoe records beschreven horen te zijn, zonder certificering als doel.",
        "rubric": [
          "Wijst per stamdataveld een eigenaar aan",
          "Stelt meetbare regels voor met gepubliceerde percentages",
          "Lost het op bij de bron, met ISO 8000 als checklist in plaats van als doel"
        ]
      },
      "sayIt": "Leg een plantmanager in 60 seconden uit waarom een schoon rapport geen schone data betekent, en wat je in plaats daarvan doet.",
      "terms": [
        {
          "term": "Datakwaliteitsregel",
          "def": "Een controle die een computer bij elke laadronde draait, zoals “elke stop boven twee minuten heeft een reden”."
        },
        {
          "term": "Scorekaart datakwaliteit",
          "def": "Een overzicht van de slagingspercentages van datakwaliteitsregels, naast de rapporten die ze voeden."
        },
        {
          "term": "1-10-100-regel",
          "def": "Vuistregel: een fout record voorkomen kost 1, later corrigeren 10, ermee leven 100; een illustratie, geen meting."
        },
        {
          "term": "ISO 8000",
          "def": "Internationale normenreeks over datakwaliteit, onder meer over stamdata en het managen van datakwaliteit."
        },
        {
          "term": "Versheidscontrole",
          "def": "Een controle of een waarde of tabel onlangs veranderd is, om bevroren sensoren en vastgelopen laadrondes te vangen."
        }
      ]
    },
    {
      "id": "eng.industry40.kpi",
      "gist": "Een dashboard dient een doel en een publiek en toont alleen de belangrijkste getallen; een KPI zegt weinig zonder doelwaarde en trend.",
      "title": "Wat een goed KPI-dashboard is",
      "pre": [
        {
          "q": "Een fabrieksdashboard heeft 24 tegels met meters, 3D-taartdiagrammen en het bedrijfslogo. De plantmanager kijkt er elke ochtend een paar seconden naar. Wat haalt hij er waarschijnlijk uit?",
          "options": [
            "Weinig: de kerngetallen verdrinken in de rest",
            "Veel, want de tegels geven een volledig beeld van de fabriek",
            "De trends, want meters tonen de historie",
            "De exacte OEE per lijn, vergeleken met die van vorige maand"
          ],
          "answer": "Weinig: de kerngetallen verdrinken in de rest",
          "why": "In een paar seconden leest niemand 24 tegels. Zonder duidelijke focus verdwijnen de getallen die ertoe doen."
        }
      ],
      "parts": [
        {
          "id": "purpose",
          "title": "Waar een dashboard voor dient",
          "teach": [
            "Stephen Few, een bekende schrijver over dashboardontwerp, definieert een dashboard als een visuele weergave van de belangrijkste informatie die nodig is om een of meer doelen te halen, op één scherm, zodat je het in één oogopslag kunt volgen.\n\nDaar volgen drie dingen uit. Een dashboard dient een doel en een publiek. Het toont alleen de belangrijkste getallen. En het is om te volgen, niet om te graven; graven hoort in een apart rapport."
          ],
          "why": [
            "In één oogopslag neem je maar een paar dingen in je op. Een scherm dat monitoren met uitzoeken mengt, laat de lezer zoeken, dus Few houdt ze uit elkaar: het dashboard toont de stand, een rapport bevat het detail."
          ],
          "simpler": [
            "Denk aan het dashboard van een auto. Het toont snelheid, brandstof en waarschuwingslampjes, dus je ziet in één blik of alles goed gaat. Het toont niet het hele motorlogboek; daarvoor ga je naar de garage. Een fabrieksdashboard is hetzelfde: een snelle blik, met het detail elders."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "kpi",
          "title": "KPI, doel en trend",
          "teach": [
            "Een KPI, een key performance indicator, is een getal dat laat zien of je op koers ligt voor een doel: OEE, first pass yield (goed in één keer), leverbetrouwbaarheid. Een KPI zonder doelwaarde en trend zegt weinig: “OEE 71%” is pas goed of slecht naast “doel 75%, zes weken stijgend”.\n\nMensen uit het vak adviseren vaak een handvol KPI’s per dashboard, grofweg vijf tot negen; dat is een vuistregel uit de praktijk, geen wet. Hoe je elke KPI zo definieert dat niemand discussieert, staat in Sturen op prestaties."
          ],
          "why": [
            "Een los getal heeft niets om mee te vergelijken. Het doel zegt waar je wilt staan en de trend waar je naartoe gaat, dus samen maken ze van een getal een boodschap."
          ],
          "simpler": [
            "Stel je voor dat je je gewicht op de weegschaal afleest. Je weet niet of dat goed nieuws is. Voeg je doel en de laatste weken toe, en je weet of je op koers ligt. Een KPI werkt precies zo."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "lead",
          "title": "Achterlopend en voorlopend",
          "teach": [
            "Combineer achterlopende en voorlopende indicatoren. Een achterlopende indicator laat het resultaat achteraf zien, zoals het afkeurpercentage van vorige week. Een voorlopende indicator beweegt vóór het resultaat, zoals het aandeel omstellingen volgens de standaard, of het aantal openstaande onderhoudsacties.\n\nAchterlopende indicatoren vertellen of je gewonnen hebt; voorlopende vertellen wat je maandag moet doen."
          ],
          "why": [
            "Een resultaat kun je pas melden nadat het is gebeurd, dus het komt te laat om te veranderen. Een voorlopende indicator meet iets wat het resultaat veroorzaakt, dus hij beweegt eerder en laat tijd om te handelen."
          ],
          "simpler": [
            "Denk aan een voetbalwedstrijd. De einduitslag is het achterlopende getal: het vertelt wie won, als er niets meer kan veranderen. De schoten op doel zijn het voorlopende getal: ze tonen hoe de wedstrijd loopt terwijl je nog van tactiek kunt wisselen."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "ink",
          "title": "Minder inkt, meer data",
          "teach": [
            "Edward Tufte, een statisticus die bekend is van zijn boeken over grafieken, bedacht de data-inktratio: het deel van de inkt in een grafiek dat data laat zien. Verhoog die door weg te halen wat geen data toont: 3D-effecten, zware rasterlijnen, achtergronden. Versiering die niets toevoegt noemde hij chartjunk.\n\nIn de praktijk: een simpele staaf of lijn met het doel als dunne lijn wint van een meter (gauge), die veel ruimte kost voor één getal."
          ],
          "why": [
            "Elke extra streep, schaduw of effect strijdt met de data om het oog. De lezer moet langs de versiering kijken om bij de getallen te komen, dus weghalen maakt de grafiek sneller te lezen."
          ],
          "simpler": [
            "Denk aan een verkeersbord. Het heeft een simpel plaatje en niets anders, dus je begrijpt het in een flits. Stel je hetzelfde bord voor vol extra plaatjes en schaduwen: je zou de boodschap missen. Een grafiek werkt als het bord; houd wat de boodschap draagt."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "decide",
          "title": "Wie beslist wat",
          "teach": [
            "Waar experts over discussiëren: Few houdt vast aan één scherm zonder scrollen; anderen vinden dat achterhaald door telefoons en doorklikken. De meesten zijn het erover eens dat het eerste scherm de hoofdvraag moet beantwoorden.\n\nTypische fout: een dashboard gebouwd op welke data er zijn, niet op wat iemand moet beslissen. De scherpe vraag: “Wie kijkt hiernaar, in welk overleg, en wat beslist die ermee?”"
          ],
          "why": [
            "Een dashboard dat is gebouwd op de data die toevallig bestaan beantwoordt niemands vraag. Beginnen bij de beslissing die iemand moet nemen vertelt welke paar getallen op het scherm horen."
          ],
          "simpler": [
            "Voor je een tas pakt, vraag je waar je heen gaat. Een strandreis en een skireis vragen om andere spullen. Voor je een dashboard bouwt, vraag je wie het gebruikt en wat die beslist. Dat vertelt je wat erop moet."
          ],
          "example": {
            "kind": "worked",
            "text": "Een plantmanager vraagt je een dashboard met 24 tegels te verbeteren dat niemand gebruikt.\n\nStap 1: vraag wie het gebruikt en wanneer. Antwoord: de plantmanager, in het ochtendoverleg van 15 minuten. Stap 2: vraag wat hij daar beslist: welke lijn vandaag hulp krijgt. Stap 3: houd de getallen die die beslissing steunen: OEE per lijn gisteren tegen het doel, het grootste verlies per lijn, veiligheidsincidenten en te late orders. Stap 4: toon elk als staaf met een dunne doellijn en een trend van zes weken, zonder meters of 3D. Stap 5: zet de andere tegels in een rapport achter een klik. Vraag na twee weken of het overleg korter werd."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat de plantmanager zegt: “Ik heb geen veertig getallen nodig. Ik wil weten welke lijn mij vandaag nodig heeft.”",
      "recall": [
        {
          "q": "OEE is het deel van de tijd dat een machine goede producten maakt. Op een dashboard staat groot: “OEE 71%”. De manager vraagt of dat goed is. Wat heb je naast het getal nodig om te antwoorden?",
          "why": "71% is prima als het vorige maand 60% was en het doel 70% is. Het is slecht als het 85% was. Zonder doel en verloop kun je dus niets zeggen. Andere fabrieken maken vaak andere producten, dus hun cijfer zegt weinig over deze machine.",
          "options": [
            "Een doel en de trend van de afgelopen weken",
            "Een grotere tegel in een felle kleur",
            "De OEE-cijfers van de andere fabrieken in het concern",
            "Een wijzer in plaats van het getal"
          ],
          "answer": "Een doel en de trend van de afgelopen weken"
        },
        {
          "q": "Afkeur zie je pas als de producten al fout zijn. Je zoekt een getal dat je eerder waarschuwt: een voorlopende indicator. Welk getal is dat?",
          "options": [
            "De kosten van de afkeur van vorige maand",
            "Het aantal klachten van klanten in dit kwartaal",
            "Het deel van de omstellingen dat volgens afspraak ging",
            "Het percentage slechte producten van vorige week"
          ],
          "answer": "Het deel van de omstellingen dat volgens afspraak ging",
          "why": "Stel je een machine slordig om, dan maakt ze daarna meer slechte producten. Gaat dit aandeel omlaag, dan weet je dus dat er afkeur aankomt en kun je nog ingrijpen. De andere drie meten wat al gebeurd is: handig om te evalueren, te laat om te voorkomen."
        },
        {
          hint: 'Tel in gedachten alle inkt op de grafiek en kijk welk aandeel iets vertelt. Hoe krijg je dat aandeel omhoog?',
          "q": "Een collega wil de “data-inktratio” van een drukke grafiek verhogen: meer van de inkt moet echt iets vertellen. Wat doet hij?",
          "options": [
            "Meer reeksen toevoegen, zodat er meer cijfers in staan",
            "Donkerder kleuren kiezen, zodat het contrast groter wordt",
            "De grafiek groter maken, zodat je de getallen beter leest",
            "Versiering weghalen, zoals schaduwen en 3D-randen"
          ],
          "answer": "Versiering weghalen, zoals schaduwen en 3D-randen",
          "why": "Het idee komt van Edward Tufte: elk streepje inkt dat geen data laat zien, leidt af. Een 3D-rand of schaduw maakt een staaf zelfs moeilijker af te lezen. Haal weg wat je kunt missen, dan springt het verschil vanzelf eruit. Meer reeksen of grotere letters lossen dat niet op."
        },
        {
          hint: 'Denk aan het dashboard in een auto. Hoe lang kijk je ernaar terwijl je rijdt, en waarom?',
          "q": "Stephen Few, een bekende schrijver over dashboardontwerp, zegt waar een dashboard vooral voor dient. Waarvoor?",
          "options": [
            "Data diepgaand verkennen om nieuwe oorzaken van verlies te vinden",
            "Het dagelijkse overleg op de vloer vervangen",
            "De KPI’s van de fabriek bewaren zodat ze later terug te vinden zijn",
            "De belangrijkste getallen in één oogopslag volgen"
          ],
          "answer": "De belangrijkste getallen in één oogopslag volgen",
          "why": "Denk aan het dashboard van een auto: één blik en je weet of alles goed is. Wil je weten waaróm iets fout gaat, dan heb je meer tijd en meer detail nodig. Dat hoort volgens Few in een apart rapport, want op één vol scherm vind je geen van beide snel terug."
        },
        {
          "q": "Je gaat een dashboard bouwen. Welke vragen stel je daarvóór? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Wie kijkt ernaar, en in welk overleg?",
            "Welke data zijn het makkelijkst uit de machines te halen?",
            "Wat gaan ze ermee beslissen?",
            "Hoeveel metertjes passen er op één scherm?",
            "Welke getallen ondersteunen die beslissing?"
          ],
          "answers": [
            "Wie kijkt ernaar, en in welk overleg?",
            "Wat gaan ze ermee beslissen?",
            "Welke getallen ondersteunen die beslissing?"
          ],
          "why": "Begin bij de mensen: wie zit er in het overleg en wat moeten zij daar beslissen? Dan weet je welke getallen nodig zijn. Begin je bij de data die toevallig makkelijk te halen zijn, dan krijg je een vol scherm waar niemand iets mee beslist. Hoeveel metertjes erop passen, zegt ook niets over het nut."
        }
      ],
      "practice": [
        {
          "q": "Je maakt een dashboard en hoort daarbij deze vier termen. Wat betekent elke term?",
          "kind": "match",
          "pairs": [
            [
              "KPI",
              "Een getal dat laat zien of je op koers ligt naar een doel"
            ],
            [
              "Achterlopende indicator",
              "Toont het resultaat achteraf"
            ],
            [
              "Voorlopende indicator",
              "Beweegt eerder dan het resultaat"
            ],
            [
              "Chartjunk",
              "Versiering die geen informatie toevoegt"
            ]
          ],
          "why": "Het verschil zit in wanneer je het weet. Afkeur van vorige week kun je niet meer veranderen: achterlopend. Slecht uitgevoerde omstellingen zie je al voordat de afkeur komt: voorlopend, dus je kunt nog ingrijpen. En versiering in een grafiek, chartjunk, maakt het alleen lastiger om dat te zien."
        }
      ],
      "situation": {
        "scene": "Bij een verpakkingsfabriek vraagt de nieuwe operationeel directeur de analist om “een dashboard met al onze KPI’s”. De analist vraagt jou om hulp voordat hij begint.",
        "ask": "Wat vraag je de directeur?",
        "model": "Wie gaat hiernaar kijken, en in welk overleg? Wat moeten zij daar beslissen? Laten we beginnen met de vijf of zo getallen die die beslissing sturen, elk met een doel en een trend, en de rest in een rapport erachter zetten. Over een maand kijken we of het veranderd heeft wat mensen doen.",
        "rubric": [
          "Vraagt naar het publiek en het overleg",
          "Begint bij de beslissing, niet bij de beschikbare data",
          "Beperkt het dashboard tot een paar KPI’s met doel en trend"
        ]
      },
      "sayIt": "Leg een analist in 60 seconden uit wat een goed KPI-dashboard is, met de definitie van Few.",
      "terms": [
        {
          "term": "Dashboard",
          "def": "Een visuele weergave van de belangrijkste informatie voor een of meer doelen, op één scherm, om in één oogopslag te volgen (Few)."
        },
        {
          "term": "KPI",
          "def": "Key performance indicator: een getal dat laat zien of je op koers ligt voor een doel."
        },
        {
          "term": "Achterlopende indicator",
          "def": "Een getal dat het resultaat achteraf laat zien, zoals het afkeurpercentage van vorige week."
        },
        {
          "term": "Voorlopende indicator",
          "def": "Een getal dat beweegt vóór het resultaat, zodat je nog kunt bijsturen."
        },
        {
          "term": "Data-inktratio",
          "def": "De maat van Tufte: het deel van de inkt in een grafiek dat data laat zien."
        },
        {
          "term": "Chartjunk",
          "def": "Versiering in een grafiek die geen informatie toevoegt, zoals 3D-effecten en zware achtergronden."
        }
      ]
    },
    {
      "id": "eng.industry40.powerbi",
      "gist": "Power BI heeft drie lagen; bouw een stermodel en schrijf verhoudingen zoals OEE als DAX-meting die sommen deelt, niet als gemiddelde van percentages.",
      "title": "Power BI-basis voor een prestatierapport",
      "pre": [
        {
          "q": "Lijn A draaide 10 geplande uren op 90% OEE, lijn B 90 geplande uren op 60% OEE. Een kaart in Power BI middelt de twee percentages en toont 75%. Wat is er mis?",
          "options": [
            "Niets: het gemiddelde van de twee lijnen is 75%",
            "Lijn A heeft de hoogste OEE, dus die moet zwaarder wegen",
            "OEE per lijn mag je niet combineren tot één getal voor de fabriek",
            "Lijn B draaide veel langer, dus die moet zwaarder wegen"
          ],
          "answer": "Lijn B draaide veel langer, dus die moet zwaarder wegen",
          "why": "Gewogen naar geplande tijd is de OEE van de fabriek (9 + 54) ÷ 100 = 63%, geen 75%."
        }
      ],
      "parts": [
        {
          "id": "layers",
          "title": "Drie lagen",
          "teach": [
            "Power BI, de rapportagetool van Microsoft, heeft drie lagen. Power Query haalt data op en vormt ze: verbinden met een database of bestand, kolommen verwijderen, tabellen samenvoegen. Het semantisch model bevat de opgeschoonde tabellen, hun relaties en de berekeningen; Microsoft noemde het tot 2023 een dataset. Het rapport is de pagina’s met visuals erbovenop.\n\nDe meeste fouten zitten in de eerste twee lagen, niet in de visuals."
          ],
          "why": [
            "Data stromen door stappen, en een fout die vroeg wordt gemaakt zit in alles wat erop wordt gebouwd. Daarom zitten de meeste fouten in het ophalen en modelleren, ver voor een visual wordt getekend."
          ],
          "simpler": [
            "Denk aan een keuken. De één koopt en bereidt de ingrediënten voor, een ander houdt ze geordend in kasten en recepten, en de ober serveert de borden. Zijn de ingrediënten fout, dan redt geen opmaak het gerecht. Power Query bereidt voor, het model ordent, het rapport serveert."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "star",
          "title": "Het sterschema",
          "model": { "id": "eng.industry40.powerbi.star", "after": 0 },
          "teach": [
            "Een goed semantisch model is een stermodel (star schema): een feitentabel met gebeurtenissen, zoals stops of gemaakte stuks, met daaromheen dimensietabellen voor machine, product, datum en dienst. IT-fundamenten (eng.itbasics) legt het stermodel uit en waarom slordige koppelingen dubbel tellen.\n\nZet eerst het model goed; een rommelig model maakt elke visual traag en elk getal verdacht."
          ],
          "why": [
            "Een centrale tabel met gebeurtenissen met kleine opzoektabellen eromheen betekent dat elk feit één keer is opgeslagen en via één route wordt gevonden. Slordige koppelingen tussen tabellen geven meer routes, en dan tellen dezelfde uren dubbel."
          ],
          "simpler": [
            "Denk aan een wiel met een naaf en spaken. De naaf is de lijst van alles wat er gebeurde. Elke spaak is een kleine lijst die zegt wie, wat en wanneer. Omdat er één route van de naaf naar elke spaak is, wordt niets dubbel geteld."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "measure",
          "title": "Metingen die sommen delen",
          "teach": [
            "Berekeningen schrijf je in DAX, de formuletaal van Power BI. Een DAX-meting (measure) rekent op het moment dat je kijkt, voor het filter dat actief is: OEE voor lijn 3 in week 44. Een berekende kolom rekent één keer per rij als de data laden, zoals een kolom in Excel.\n\nVerhoudingen zoals OEE, afkeurpercentage en leverbetrouwbaarheid moeten metingen zijn die sommen delen, in DAX: DIVIDE(som van de volledig productieve tijd, som van de geplande tijd). Dagpercentages middelen geeft een fout antwoord als dagen of lijnen verschillen in omvang."
          ],
          "why": [
            "Een percentage van sommen hangt af van welke rijen in beeld zijn. Een DAX-meting wordt herberekend voor het filter op het scherm, dus hij deelt telkens de juiste sommen; een opgeslagen kolom legt één antwoord per rij vast."
          ],
          "simpler": [
            "Denk aan een klassengemiddelde. Voor één leerling is het gewoon het eigen cijfer. Voor een klas tel je de cijfers op en deel je door de leerlingen in die klas. Je kunt niet zomaar de percentages van twee klassen van verschillende grootte middelen. Een DAX-meting doet het optellen en delen voor elke groep die je kiest."
          ],
          "example": {
            "kind": "worked",
            "text": "Je bouwt een weekpagina met OEE voor twee lijnen. Lijn 1 had 100 geplande uren en 70 uur volledig productieve tijd; lijn 2 had 20 geplande uren en 18 volledig productieve uren.\n\nStap 1, per lijn: lijn 1 = 70 ÷ 100 = 70%; lijn 2 = 18 ÷ 20 = 90%. Stap 2, het foute totaal: de percentages middelen geeft (70 + 90) ÷ 2 = 80%. Stap 3, het goede totaal: deel de sommen, (70 + 18) ÷ (100 + 20) = 88 ÷ 120 ≈ 73%. Stap 4: schrijf OEE als DAX-meting die de opgetelde volledig productieve tijd deelt door de opgetelde geplande tijd, zodat elk filter, van dienst tot fabriek, het goede getal geeft."
          },
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "refresh",
          "title": "Vernieuwen en gateway",
          "teach": [
            "Data in de Power BI-service, de cloudkant, worden alleen bijgewerkt bij een vernieuwing. Een geplande vernieuwing draait op vaste tijden: tot 8 keer per dag met een Pro-licentie en tot 48 keer met Premium Per User of een Premium- of Fabric-capaciteit, volgens de documentatie van Microsoft. Data van servers in de fabriek gaan via een on-premises data gateway.\n\nEen rapport is dus nooit “live” tenzij het daarvoor gebouwd is; het toont de stand bij de laatste vernieuwing."
          ],
          "why": [
            "Het rapport bewaart een opgeslagen kopie van de data. Alleen een vernieuwing kopieert nieuwe data binnen, en elke vernieuwing kost capaciteit, dus de dienst staat per dag een beperkt aantal toe."
          ],
          "simpler": [
            "Denk aan een krant. Hij toont de wereld zoals die was toen hij werd gedrukt, hoe lang je ook blijft kijken. Voor iets nieuws moet een nieuwe editie worden gedrukt. Een geplande vernieuwing is het drukken van een nieuwe editie."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "shared",
          "title": "Eén gedeeld model",
          "teach": [
            "Waar experts over discussiëren: selfservice, waarbij elke analist een eigen model bouwt, of één gecertificeerd model dat veel rapporten delen. Selfservice gaat snel; een gedeeld model houdt één definitie van OEE.\n\nTypische fout: OEE als berekende kolom, samengevat met “gemiddelde”. De scherpe vraag: “Is deze KPI een meting die sommen deelt, en wanneer zijn de data voor het laatst vernieuwd?”"
          ],
          "why": [
            "Schrijft elke analist zijn eigen formule, dan kunnen twee rapporten OEE verschillend definiëren. Eén gedeeld model bevat één definitie, dus elk rapport dat het gebruikt geeft hetzelfde antwoord."
          ],
          "simpler": [
            "Stel je voor dat elke kok in een kantine een ander recept voor dezelfde soep gebruikt. Klanten proeven elke dag een andere soep. Eén gedeeld receptenboek geeft elke keer dezelfde soep. Een gedeeld model doet dat voor een KPI."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat de analist zegt: “Middel nooit een percentage. Tel de teller op, tel de noemer op, en deel dan.”",
      "recall": [
        {
          "q": "Lijn 1 draaide 20 geplande uren met 60% OEE en lijn 2 draaide 80 geplande uren met 90% OEE. Hoe bouwt Power BI hieruit de OEE van de fabriek?",
          "why": "Een ratio bouw je uit sommen: de productieve uren van beide lijnen gedeeld door de geplande uren. Het gewone gemiddelde, 75%, geeft de kleine lijn evenveel gewicht als de grote.",
          "options": [
            "De totale productieve tijd delen door de totale geplande tijd",
            "Het gewone gemiddelde van de twee OEE-percentages nemen",
            "De OEE nemen van de lijn met de meeste geplande uren",
            "De twee percentages optellen en de som delen door het aantal lijnen"
          ],
          "answer": "De totale productieve tijd delen door de totale geplande tijd"
        },
        {
          hint: 'Denk aan het moment waarop elk van de twee zijn waarde krijgt. Komt jouw klik in het rapport daarvoor of daarna?',
          "q": "In Power BI kun je op twee manieren rekenen: met een meting (measure) of met een berekende kolom. Je klikt in het rapport op “lijn 3”. Wat doet elk van de twee dan?",
          "options": [
            "De meting rekent opnieuw voor lijn 3; de kolom houdt de waarden van het laden",
            "De kolom rekent opnieuw voor lijn 3; de meting houdt de waarde van het laden",
            "Ze rekenen allebei opnieuw, maar een meting werkt met tekst en een kolom met getallen",
            "Ze blijven allebei gelijk tot het rapport de volgende ochtend wordt vernieuwd"
          ],
          "answer": "De meting rekent opnieuw voor lijn 3; de kolom houdt de waarden van het laden",
          "why": "Een kolom wordt per rij uitgerekend als de data binnenkomen en ligt dan vast. Een meting rekent pas als jij iets kiest. Daarom maak je van OEE een meting: voor elke lijn, dag of maand die je aanklikt moet het percentage opnieuw berekend worden."
        },
        {
          "q": "Een Power BI-rapport wordt elke dag om 06:00 vernieuwd. Om 15:00 noemt de productiemanager het “live”. Wat zeg je tegen hem?",
          "options": [
            "Het is live, want Power BI blijft meekijken",
            "Het toont de stand van gisteren",
            "Het is live voor lijnen met een eigen koppeling",
            "Het toont de stand van 06:00"
          ],
          "answer": "Het toont de stand van 06:00",
          "why": "Om 06:00 is een kopie van de cijfers gemaakt. Wat er daarna op de vloer gebeurde, zit er niet in, ook niet als je het rapport opnieuw opent. Voor een overleg over gisteren is dat prima. Voor bijsturen in de middag heb je een scherm nodig dat vaker ververst."
        },
        {
          "q": "Je haalt een Excel-lijst op in Power BI. Er staan lege rijen in en de datums hebben de verkeerde vorm. Dat wil je herstellen voordat je ermee gaat rekenen. In welk onderdeel doe je dat?",
          "options": [
            "In DAX, waarmee je met data rekent",
            "In het rapport, waar je grafieken maakt",
            "In Power Query, waar je data bewerkt",
            "In de gateway, die data doorgeeft"
          ],
          "answer": "In Power Query, waar je data bewerkt",
          "why": "Power Query onthoudt elke stap die je doet, zoals lege rijen weghalen. Bij de volgende vernieuwing gebeurt dat vanzelf weer. DAX komt daarna: dat rekent met data die al binnen en netjes zijn. De gateway brengt data alleen van het bedrijfsnetwerk naar de cloud."
        },
        {
          "q": "Je zet een sterschema op voor leveringen aan klanten. Elke levering krijgt een rij in de feitentabel, in het midden. Welke gegevens zet je in die rij? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Hoeveel dozen er zijn geleverd",
            "In welke plaats de klant zit",
            "Hoeveel minuten de levering te laat was",
            "Hoeveel liter er in een doos van het product gaat",
            "Hoe het product heet"
          ],
          "answers": [
            "Hoeveel dozen er zijn geleverd",
            "Hoeveel minuten de levering te laat was"
          ],
          "why": "In de feitentabel staat wat er bij déze levering gebeurde: de dozen en de minuten, die je kunt optellen. De plaats hoort bij de klant, de naam en de inhoud van een doos bij het product. Die staan één keer in hun eigen dimensietabel. De rij verwijst ernaar met een nummer."
        },
        {
          "q": "Vijf analisten rekenden de OEE (hoe goed een machine wordt benut) elk op hun eigen manier uit. Nu ziet de fabrieksmanager in vijf rapporten vijf verschillende cijfers. Wat lost dit het best op?",
          "options": [
            "Een regel dat analisten geen eigen rapporten meer mogen maken",
            "Een extra rapport met het gemiddelde van de vijf cijfers",
            "Eén gecontroleerde berekening die de vijf rapporten samen gebruiken",
            "Een vast moment waarop de vijf rapporten tegelijk vernieuwen"
          ],
          "answer": "Eén gecontroleerde berekening die de vijf rapporten samen gebruiken",
          "why": "De cijfers verschillen omdat de formules verschillen, niet omdat er vijf rapporten zijn. Staat de berekening op één plek (een gedeeld semantisch model), dan tonen ze vanzelf hetzelfde. Nadeel: een nieuw rapport kost wat meer overleg. Een gemiddelde van vijf formules betekent niets."
        }
      ],
      "practice": [
        {
          "q": "Je bouwt een rapport in Power BI. Dat bestaat uit vier onderdelen die elk iets anders doen. Wat doet elk?",
          "kind": "match",
          "pairs": [
            [
              "Power Query",
              "Haalt de data op en vormt ze"
            ],
            [
              "Semantisch model",
              "Bevat de tabellen, relaties en berekeningen"
            ],
            [
              "Rapport",
              "Laat de grafieken en tabellen aan de lezer zien"
            ],
            [
              "Geplande vernieuwing",
              "Kopieert nieuwe data binnen op vaste momenten"
            ]
          ],
          "why": "De data lopen van links naar rechts. Power Query haalt ze op en maakt ze netjes. Het model bepaalt hoe tabellen samenhangen en hoe je OEE uitrekent. Het rapport laat dat zien. Zonder nieuwe vernieuwing blijft alles staan op de stand van de vorige keer, ook als het rapport openstaat."
        }
      ],
      "situation": {
        "scene": "Een controller bij een metaalbedrijf laat je zijn Power BI-rapport zien: OEE van de fabriek 81%. Het MES van de productiemanager zegt 74%. De OEE van de controller is een berekende kolom, getoond met de samenvatting “gemiddelde”.",
        "ask": "Wat stel je voor?",
        "model": "Ik denk dat die 81% een gemiddelde van dagpercentages is, waardoor kleine dagen even zwaar wegen als grote. Laten we OEE opnieuw bouwen als meting die de opgetelde productieve tijd deelt door de opgetelde geplande tijd, en die een week naast het MES leggen. Daarna vergelijken we de definities van geplande tijd, want die kunnen de rest van het verschil verklaren.",
        "rubric": [
          "Ziet dat er percentages gemiddeld worden",
          "Stelt een meting voor die sommen deelt",
          "Controleert tegen het MES en vergelijkt definities"
        ]
      },
      "sayIt": "Leg een nieuwe analist in 60 seconden de drie lagen van Power BI uit, en waarom OEE een meting moet zijn.",
      "terms": [
        {
          "term": "Power Query",
          "def": "Het deel van Power BI dat data ophaalt en vormt: verbinden, opschonen en tabellen samenvoegen."
        },
        {
          "term": "Semantisch model",
          "def": "De tabellen, relaties en berekeningen die Power BI-rapporten lezen; tot 2023 dataset genoemd."
        },
        {
          "term": "DAX",
          "def": "Data Analysis Expressions: de formuletaal voor berekeningen in Power BI."
        },
        {
          "term": "DAX-meting",
          "def": "Een DAX-berekening die bij het kijken gebeurt voor het actieve filter, zoals OEE voor één lijn en week."
        },
        {
          "term": "Berekende kolom",
          "def": "Een DAX-berekening die één keer per rij wordt opgeslagen als de data laden, zoals een Excel-kolom."
        },
        {
          "term": "Geplande vernieuwing",
          "def": "Een Power BI-model op vaste tijden bijwerken; tot 8 keer per dag met Pro, 48 met Premium."
        }
      ]
    },
    {
      "id": "eng.industry40.floor",
      "gist": "Een scherm op de vloer vraagt of je nu op plan ligt, een managementrapport waar de structurele verliezen zitten; haal ze niet door elkaar.",
      "title": "Scherm op de vloer of managementrapport",
      "pre": [
        {
          "q": "Een teamleider wil tijdens de dienst weten of zijn lijn achterloopt op het plan. Welke weergave helpt hem het meest?",
          "options": [
            "Een maandrapport in Power BI met doorklikken per lijn",
            "Een wekelijkse mail met OEE-trends van de hele fabriek",
            "Een kwartaalpresentatie met pareto-diagrammen van verliezen",
            "Een lijnscherm: plan tegen werkelijk voor dit uur"
          ],
          "answer": "Een lijnscherm: plan tegen werkelijk voor dit uur",
          "why": "Hij wil nu weten of hij achterloopt, zodat hij nog iemand kan bijzetten of een storing kan laten oplossen. Dan heb je genoeg aan twee getallen: hoeveel hadden het er dit uur moeten zijn, en hoeveel zijn het er? Een rapport van de week of de maand komt pas als de dienst voorbij is."
        }
      ],
      "parts": [
        {
          "id": "question",
          "title": "Twee schermen, twee vragen",
          "teach": [
            "Een scherm op de vloer en een managementrapport beantwoorden verschillende vragen. Het scherm bij de lijn vraagt: liggen we nu op plan, en zo niet, wat is het probleem? Het managementrapport vraagt: waar zitten de structurele verliezen, en waar zetten we aandacht en geld op in?\n\nDe twee door elkaar halen is de meest gemaakte fout: een managementrapport op een scherm van 55 inch boven de lijn, vol filters waar niemand op kan klikken."
          ],
          "why": [
            "Een scherm bij de lijn wordt in seconden gelezen door iemand die nu kan handelen; een rapport wordt aan een bureau bestudeerd. Het moment van gebruik bepaalt wat de lezer kan opnemen."
          ],
          "simpler": [
            "Denk aan het dashboard van een auto en een servicerapport van de garage. Tijdens het rijden kijk je naar snelheid en brandstof. Het garagerapport, met alle details, is om achteraf bij te zitten. Het garagerapport op het dashboard zetten zou alleen in de weg zitten."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "tiers",
          "title": "Tiers en hun beelden",
          "teach": [
            "Veel Lean-fabrieken werken met getrapt overleg (tiered meetings): tier 1 bij de lijn aan het begin van elke dienst, tier 2 voor de afdeling, tier 3 voor de fabriek, waarbij elke laag doorgeeft wat hij zelf niet kan oplossen. Hoe die ladder loopt, staat in Landen (Getrapt overleg en escaleren).\n\nElke laag heeft een eigen beeld nodig. Tier 1 wil deze dienst en dit uur; tier 2 gisteren en deze week; tier 3 trends, pareto-diagrammen en acties over weken."
          ],
          "why": [
            "Een probleem los je op het laagste niveau op dat het kan, en je geeft het alleen door als het niet lukt. Elk niveau heeft de tijdspanne nodig die het kan beïnvloeden: het team dit uur, de fabriek over weken."
          ],
          "simpler": [
            "Denk aan een school. Een docent lost een rumoerige klas zelf op. Blijft het gebeuren, dan zegt ze het tegen de sectieleider, en een probleem voor de hele school gaat naar de rector. Elk niveau kijkt naar een andere tijdspanne en lost op wat het kan."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "hour",
          "title": "Het uur-per-uurbord",
          "teach": [
            "De klassieke weergave voor tier 1 is het uur-per-uurbord (hour-by-hour chart): per uur het plan, het werkelijke aantal, het verschil en een korte reden (zie Sturen op prestaties, Een prestatiebord dat stuurt). De kracht is dat het team het ziet vollopen en binnen het uur ingrijpt.\n\nEen andon is het signaal dat een medewerker of machine geeft als er iets mis is, vaak een lamp of geluid, zodat er snel hulp komt. Een scherm kan andon-oproepen tonen, maar vervangt de oproep zelf niet."
          ],
          "why": [
            "Een getal dat uur voor uur wordt ingevuld geeft het team de kans te reageren terwijl de dienst nog loopt. Een cijfer dat de volgende dag komt meldt alleen wat niet meer te veranderen is."
          ],
          "simpler": [
            "Denk aan een marathonloopster met een horloge dat elke kilometer haar tempo toont. Ze kan op tijd versnellen of vertragen. Een horloge dat alleen de eindtijd aan de finish toont geeft haar niets om op te handelen."
          ],
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "visual",
          "title": "In één blik zichtbaar",
          "teach": [
            "Visueel management betekent normaal en afwijkend in één oogopslag zichtbaar maken. Vuistregel: iedereen die langsloopt, moet in een paar seconden zien of het op plan loopt. Dus: grote getallen, leesbaar op meters afstand, weinig kleuren, het doel zichtbaar, niet scrollen.\n\nVertrouw niet alleen op rood en groen: grofweg 1 op de 12 mannen heeft een rood-groene kleurzienstoornis. Voeg een symbool of tekst toe. Een managementrapport mag meer detail dragen en drill-down bieden: doorklikken van een totaal naar de delen."
          ],
          "why": [
            "Een scherm neem je in één blik alleen op als het weinig toont, groot en op een vaste plek. Kleur alleen schiet tekort voor wie rood en groen niet onderscheidt, dus een symbool of tekst herhaalt de boodschap."
          ],
          "simpler": [
            "Een verkeerslicht werkt omdat het groot en simpel is en altijd op dezelfde plek hangt. Wie rood en groen niet uit elkaar houdt, ziet nog steeds dat rood bovenaan zit en groen onderaan. Een fabrieksscherm moet net zo makkelijk zijn: groot, weinig items, en een symbool naast de kleur."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "automate",
          "title": "Scherm of whiteboard",
          "teach": [
            "Waar experts over discussiëren: automatische schermen of borden met de hand. Schermen zijn altijd actueel; met de hand schrijven laat het team over elk uur nadenken en eigenaar van het getal zijn. Veel fabrieken automatiseren het tellen en houden de redenen handwerk.\n\nTypische fout: het scherm toont OEE, een getal dat het team binnen het uur niet kan veranderen. De scherpe vraag: “Wat kunnen de mensen die naar dit scherm kijken het komende uur veranderen, en laat het scherm dat zien?”"
          ],
          "why": [
            "Een machine telt moeiteloos maar kan niet zeggen waarom het uur achterbleef. Het opschrijven van de reden laat het team naar het getal kijken en het zich toe-eigenen, dus veel fabrieken automatiseren de telling en houden de reden menselijk."
          ],
          "simpler": [
            "Een scorebord in een sporthal telt de punten zelf, dus niemand hoeft dat te doen. Maar de coach praat nog steeds met de spelers over waarom de punten wegzakten. Een vloerscherm telt automatisch; het team levert de reden."
          ],
          "example": {
            "kind": "faded",
            "text": "Een plantmanager is trots op het nieuwe Power BI-rapport: OEE per lijn, een pareto-diagram van verliezen, weektrends, acht filters. Hij wil het op grote schermen boven elke lijn, “zodat operators zien hoe ze het doen”.\n\nDe operators werken in diensten van acht uur; het rapport vernieuwt om 06:00 en toont OEE tot en met gisteren.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Houd het rapport voor het tier 2- en tier 3-overleg; daar past het. Stel voor de lijn een apart scherm voor dat voor de dienst gebouwd is: per uur het plan, het werkelijke aantal en het verschil, de huidige stop en de duur, en andon-oproepen, elke paar minuten bijgewerkt uit de machinedata, met grote getallen en zonder filters.\n\nSpreek met de teamleiders af wat ze doen als een uur achterloopt, en laat het team de reden invullen. Test het een maand op één lijn voordat je schermen voor alle lijnen koopt."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat de teamleider zegt: “Aan de OEE van gisteren heb ik niks. Vertel me of we dit uur achterlopen.”",
      "recall": [
        {
          "q": "Een dienstplan is 3.360 stuks in 7 productieve uren, met pauzes ertussen. Hoe stel je op het uur-per-uurbord het doel per uur in?",
          "why": "Het plan delen over de uren die kunnen produceren houdt het doel eerlijk: pauzes gaan eruit, en een zakkend doel zou het gat verbergen dat het bord moet laten zien.",
          "options": [
            "Het plan gedeeld door de uren waarin echt geproduceerd wordt",
            "Het totaal van de hele dienst herhaald in het eerste uur van de dienst",
            "Het beste uur van vorige week voor de hele dienst",
            "Een doel dat zakt zodra een uur achterloopt"
          ],
          "answer": "Het plan gedeeld door de uren waarin echt geproduceerd wordt"
        },
        {
          "q": "Bij een lijn komt een scherm te hangen voor het korte overleg van de operators en hun teamleider (tier 1). Zij willen tijdens de dienst nog kunnen bijsturen. Wat hoort er op dat scherm?",
          "options": [
            "Een maandpareto van de verliezen van de hele fabriek",
            "OEE-trends per week over het afgelopen halfjaar",
            "Plan tegen werkelijk voor dit uur, en het verschil",
            "Doorklikken van fabrieksniveau naar de afzonderlijke machines"
          ],
          "answer": "Plan tegen werkelijk voor dit uur, en het verschil",
          "why": "Loopt de lijn dit uur 40 stuks achter, dan kan het team nu nog iets doen: hulp vragen of materiaal halen. Een trend over een halfjaar of de verliezen van de hele fabriek zijn ook nuttig, maar voor het management, dat over weken beslist."
        },
        {
          "q": "Op een scherm boven de lijn is een vak groen als het goed gaat en rood als het fout gaat. Een collega wil er ook een vinkje of een kruis in. Waarom is dat een goed idee?",
          "options": [
            "Veel mannen zien rood en groen slecht uit elkaar",
            "Een kruis laat ook zien hoe ernstig de storing is",
            "Rood en groen mogen van de norm niet naast elkaar",
            "Een vinkje of kruis laat zien waardoor het misgaat"
          ],
          "answer": "Veel mannen zien rood en groen slecht uit elkaar",
          "why": "Ongeveer 1 op de 12 mannen ziet rood en groen moeilijk uit elkaar. Voor hen lijken “goed” en “fout” op zo’n scherm hetzelfde. Met een vinkje of een kruis kan iedereen het lezen. Meer dan “goed” of “fout” zegt zo’n teken niet: hoe erg het is en waardoor het komt, moet je er nog bij zetten."
        },
        {
          "q": "Boven de lijn hangt een lamp waarmee een operator laat zien dat er hulp nodig is. Welk hulpmiddel is dat?",
          "options": [
            "Een prestatiebord dat het plan per dienst toont",
            "Een pareto: de grootste verliesoorzaken op een rij",
            "Een andon, met een koord of knop bij de werkplek",
            "Een kort overleg bij de lijn als de dienst begint"
          ],
          "answer": "Een andon, met een koord of knop bij de werkplek",
          "why": "Andon is Japans voor lantaarn. De operator trekt aan een koord of drukt op een knop, de lamp gaat aan en iemand komt helpen. Zo hoeft hij zijn plek niet te verlaten en blijft een probleem niet liggen. Een bord of pareto laat alleen zien hoe het gaat, het roept niemand."
        },
        {
          "q": "Een fabrieksmanager wil het nieuwe Power BI-rapport, met acht filters, voor de operators boven lijn 3 hangen. Wat is het grootste probleem?",
          "options": [
            "Het rapport beantwoordt een bureauvraag, niet wat de lijn dit uur moet doen",
            "Power BI kan een rapport niet op een groot scherm tonen",
            "Operators houden niet van veel kleur op een groot scherm boven hun eigen lijn",
            "Het rapport zou een licentie voor de lijnleider nodig hebben"
          ],
          "answer": "Het rapport beantwoordt een bureauvraag, niet wat de lijn dit uur moet doen",
          "why": "Een managementrapport beantwoordt waar de structurele verliezen zitten. De lijn moet weten of hij nu op plan ligt, en niemand klikt filters aan vanaf de vloer."
        },
        {
          "q": "De ploeg schrijft ieder uur haar aantal op een bord. De manager wil dat vervangen door een automatisch scherm en vraagt wat jij ervan vindt. Wat antwoord je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "“Een scherm werkt zichzelf bij, zonder dat iemand schrijft”",
            "“Met een scherm hoeft niemand meer om hulp te roepen”",
            "“Wie zelf schrijft, denkt na over dat uur”",
            "“Zet OEE op het scherm, daar kan de ploeg dit uur iets aan doen”",
            "“Je kunt het tellen automatiseren en de redenen laten schrijven”"
          ],
          "answers": [
            "“Een scherm werkt zichzelf bij, zonder dat iemand schrijft”",
            "“Wie zelf schrijft, denkt na over dat uur”",
            "“Je kunt het tellen automatiseren en de redenen laten schrijven”"
          ],
          "why": "Een scherm is altijd actueel, maar je kijkt er makkelijk langs. Wie zelf een te laag getal opschrijft, vraagt zich af waardoor het komt. Daarom combineren veel fabrieken ze. Hulp roepen blijft mensenwerk. En OEE is een optelsom van veel oorzaken: binnen een uur kan een team daar weinig mee."
        }
      ],
      "practice": [
        {
          "q": "Een fabriek overlegt elke dag op drie niveaus: aan de lijn, per afdeling en voor de hele fabriek. Over welke periode moeten de cijfers bij elk overleg gaan?",
          "kind": "match",
          "pairs": [
            [
              "Teamleider bij de lijn (tier 1)",
              "Deze dienst en dit uur"
            ],
            [
              "Afdelingsoverleg (tier 2)",
              "Gisteren en deze week"
            ],
            [
              "Fabrieksoverleg (tier 3)",
              "Trends, pareto-diagrammen en acties over weken"
            ]
          ],
          "why": "Elke tier heeft de tijdspanne nodig die hij kan beïnvloeden: de lijn dit uur, de afdeling deze week, de fabriek over weken."
        }
      ],
      "situation": {
        "scene": "Bij een kunststoffabriek wil de IT-manager de handgeschreven uur-per-uurborden vervangen door schermen die door het MES gevoed worden. De teamleiders zijn tegen: “Dan kijkt niemand er meer naar.”",
        "ask": "Wat stel je voor?",
        "model": "Ze hebben allebei een punt. Het scherm kan het tellen doen, zodat het werkelijke aantal altijd klopt, terwijl het team zelf de reden invult bij elk gemist uur. Laten we het een maand op één lijn testen en kijken of de redenen ingevuld worden en er acties volgen. Zakt dat weg, dan gaan we terug naar het bord.",
        "rubric": [
          "Erkent beide kanten",
          "Automatiseert het tellen, maar laat het team de redenen invullen",
          "Stelt een test met een einddatum en een duidelijke toets voor"
        ]
      },
      "sayIt": "Leg een plantmanager in 60 seconden uit waarom een managementrapport niet thuishoort op een scherm boven de lijn.",
      "terms": [
        {
          "term": "Getrapt overleg",
          "def": "Een ladder van korte overleggen, van de lijn (tier 1) tot afdeling en fabriek, waarbij elke laag doorgeeft wat hij niet kan oplossen."
        },
        {
          "term": "Uur-per-uurbord",
          "def": "Een bord, op papier, een whiteboard of een scherm, dat per uur het plan, het werkelijke aantal, het verschil en een reden toont."
        },
        {
          "term": "Andon",
          "def": "Een signaal, vaak een lamp of geluid, dat een medewerker of machine geeft als er iets mis is, zodat er snel hulp komt."
        },
        {
          "term": "Visueel management",
          "def": "Normaal en afwijkend in één oogopslag zichtbaar maken op de vloer, met borden, kleuren en markeringen."
        },
        {
          "term": "Drill-down",
          "def": "In een rapport doorklikken van een totaal naar de delen waaruit het bestaat."
        }
      ]
    },
    {
      "id": "eng.industry40.alerts",
      "gist": "Een goede alert vraagt om actie, heeft een eigenaar en is zeldzaam genoeg; de drempel volgt de normale variatie van het proces.",
      "title": "Alerts zonder alertmoeheid",
      "pre": [
        {
          "q": "Een onderhoudsteam krijgt 300 automatische alertmails per week. Bij de meeste hoeft niemand iets te doen. De eerste week opende het team ze allemaal, na een maand nog maar een paar. Welk risico is nu het grootst?",
          "options": [
            "Het team is te veel uren kwijt aan het lezen",
            "Het team grijpt in waar dat niet nodig is",
            "Het team mist de mail waar wel haast bij is",
            "Het team vraagt om nog meer soorten alerts"
          ],
          "answer": "Het team mist de mail waar wel haast bij is",
          "why": "Het team heeft geleerd dat je de mails kunt overslaan, en slaat dan ook die ene over die telt. Tijdverlies en onnodig ingrijpen spelen als mensen nog wel alles lezen. Minder alerts, met bij elke een duidelijke actie, helpt meer dan een oproep om beter te lezen."
        }
      ],
      "parts": [
        {
          "id": "fatigue",
          "title": "Alertmoeheid",
          "teach": [
            "Zodra de data stromen, is het verleidelijk om bij elke afwijking een alert te sturen. Alertmoeheid (alert fatigue) is het gevolg: mensen krijgen zo veel alerts dat ze ze niet meer lezen, en de alert die ertoe doet verdrinkt.\n\nProcesbesturing kent hetzelfde probleem met alarmen; de richtlijn EEMUA 191 noemt ongeveer één alarm per 10 minuten per operator bij normaal bedrijf zeer waarschijnlijk acceptabel (zie Procestechniek, eng.process). Alerts uit een dataplatform verdienen dezelfde discipline."
          ],
          "why": [
            "Mensen kunnen maar aan een beperkt aantal dingen aandacht geven. Betekenen de meeste alerts niets, dan leren mensen ze overslaan, en de zeldzame alert die ertoe doet wordt met de rest overgeslagen."
          ],
          "simpler": [
            "Denk aan de jongen die wolf riep. Na genoeg vals alarm kwam niemand meer toen de wolf er echt was. Een alertsysteem dat steeds afgaat leert mensen hetzelfde: ze stoppen met kijken."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "tests",
          "title": "Drie toetsen voor een alert",
          "teach": [
            "Een goede alert slaagt voor drie tests. Hij vraagt om actie (actionable): iemand kan en moet nu iets doen. Hij heeft een eigenaar: één benoemde rol, geen mailinglijst. En hij is zeldzaam genoeg om serieus genomen te worden.\n\nAls niemand erop zou handelen, is het informatie. Dan hoort het op een dashboard of in een dagrapport, niet in een alert."
          ],
          "why": [
            "Een alert onderbreekt iemand, dus hij moet die onderbreking terugverdienen. Kan niemand handelen, heeft niemand hem in beheer, of gaat hij constant af, dan kost de onderbreking meer dan hij oplevert."
          ],
          "simpler": [
            "Een telefoontje midden in de nacht is alleen acceptabel als er iets dringends moet gebeuren, de juiste persoon wordt gebeld, en het niet elke nacht gebeurt. Een alert die deze toetsen niet haalt had een notitie in het ochtendrapport moeten zijn."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "threshold",
          "title": "Waar de drempel hoort",
          "teach": [
            "Leg de alertdrempel, de waarde waarbij hij afgaat, op de eigen variatie van het proces, niet op het doel. Een doel zegt waar je wilt zijn; normale variatie zegt wanneer er echt iets veranderd is. Regelgrenzen (control limits) uit statistische procesbeheersing (zie eng.spc) doen precies dat; op een kaart met uur- of dagwaarden is één punt daarbuiten al een signaal.\n\nVoeg bij snelle sensorwaarden persistentie toe: alleen alarmeren als de waarde bijvoorbeeld drie aflezingen achter elkaar buiten de grens blijft, zodat één ruizige aflezing niemand wakker maakt."
          ],
          "why": [
            "Elk proces schommelt een beetje rond zijn gemiddelde. Een drempel binnen die schommeling gaat af op ruis; een drempel erbuiten alleen als er echt iets veranderd is. Een doel negeert de schommeling helemaal."
          ],
          "simpler": [
            "Denk aan een waterkoker waarvan de temperatuur een beetje schommelt. Gaat het alarm bij elke kleine verandering af, dan luister je niet meer. Zet je het net buiten de gebruikelijke schommeling, dan rinkelt het alleen als er echt iets anders is. Een doel is waar je hoopt dat de temperatuur blijft, niet waar hij normaal varieert."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "route",
          "title": "Groeperen en escaleren",
          "teach": [
            "Ontwerp de route. Bundel verwante alerts in één bericht, zodat tien sensoren op één machine één alert geven, niet tien. Gebruik escalatie: reageert de eerste eigenaar niet binnen een afgesproken tijd, dan gaat de alert naar het volgende niveau.\n\nMeet de alertprecisie: het aandeel alerts dat tot een echte actie leidde. Een team dat op 5% van zijn alerts handelt, krijgt 95% ruis."
          ],
          "why": [
            "Tien sensoren aan één machine delen meestal één oorzaak, dus tien berichten zijn eigenlijk één probleem dat tien keer wordt verteld. Meten hoeveel alerts tot actie leidden laat zien of de opzet de aandacht waard is die hij kost."
          ],
          "simpler": [
            "Breekt er brand uit in een gebouw, dan wil je één duidelijk telefoontje naar de brandweer, geen tien telefoontjes vanaf de verdiepingen. Neemt niemand op, dan gaat het gesprek naar de volgende. Tellen hoeveel gesprekken echte hulp opleverden laat zien of het systeem werkt."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "review",
          "title": "Regels snoeien",
          "teach": [
            "Waar experts over discussiëren: wie alerts mag toevoegen. Mag iedereen het, dan vermenigvuldigen ze; mag alleen een centraal team het, dan komen nuttige alerts er nooit. Veel locaties lopen elke maand alle alerts na en schrappen die waar niemand op handelde.\n\nTypische fout: alerts op KPI-doelen, zoals OEE onder 75%, die elke dienst afgaan omdat het doel ambitieus is. De scherpe vraag: “Wat heeft iemand gedaan de laatste tien keer dat deze alert afging?”"
          ],
          "why": [
            "Regels worden alleen toegevoegd, omdat elke regel nuttig lijkt als hij wordt geschreven. Regelmatig kijken wat mensen met elke alert deden haalt de regels weg die geen aandacht meer verdienden."
          ],
          "simpler": [
            "Denk aan een kledingkast waar alleen maar nieuwe kleren bij komen. Na een paar jaar vind je niets meer. Af en toe haal je eruit wat niet is gedragen. Een alertlijst heeft dezelfde opruiming nodig: schrap de regels waar niemand iets mee deed."
          ],
          "example": {
            "kind": "faded",
            "text": "Een voedingsfabriek heeft 85 alertregels in haar dataplatform: OEE onder het doel, afkeur boven het doel, temperaturen buiten de grenzen, elk per mail naar een lijst van 30 mensen. Vorige week leverde dat 1.260 mails op. Een echte koelstoring op lijn 4 werd pas door de volgende dienst opgemerkt, terwijl er wel een alert was verstuurd.\n\nDe operationeel manager vraagt je “de alerts werkend te krijgen”.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Zet de 85 regels op een rij met hoe vaak elke regel vorige maand afging en hoe vaak iemand handelde. Maak van elke regel waar niemand op handelt een dashboarditem, vooral die op KPI-doelen.\n\nGeef de rest elk één eigenaar, leg de drempel op de normale variatie, eis persistentie en bundel alerts per machine. Stuur veiligheids- en kwaliteitskritische alerts, zoals de koeling, naar een telefoon met escalatie. Meet daarna elke maand de alertprecisie en loop de regels na met hun eigenaren."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat de onderhoudsleider zegt: “Als alles een alert is, is niets een alert. Geef me er drie per dag die ik niet kan negeren.”",
      "recall": [
        {
          "q": "In de controlekamer geldt een richtlijn: zo’n één alarm per 10 minuten per operator. Nu wil het datateam diezelfde operators mailen bij elke afwijking. Het team zegt: “Voor mails geldt die richtlijn niet.” Wat antwoord je?",
          "why": "De richtlijn is voor alarmen geschreven, maar de reden erachter geldt ook hier: iemand die te veel meldingen krijgt, leest ze niet meer. Dan mist hij ook de ene die telt. De ploegleider erbij zetten lost dat niet op. Kan een melding echt wachten, dan hoort ze in een dagoverzicht en niet in een aparte mail.",
          "options": [
            "“Dat klopt, want een mail mag langer wachten dan een alarm.”",
            "“Let toch op het aantal, want ook mails kosten hun aandacht.”",
            "“Dat klopt, zolang de mails niet over veiligheid gaan.”",
            "“Stuur ze ook naar de ploegleider, want dan mist niemand iets.”"
          ],
          "answer": "“Let toch op het aantal, want ook mails kosten hun aandacht.”"
        },
        {
          "q": "Een alert onderbreekt mensen in hun werk. Het onderhoudsteam wil één soort alert over de koelpompen instellen; de rest komt in het dagrapport. Welke situatie verdient de alert?",
          "options": [
            "Een pomp haalt dit uur net zijn doel voor energieverbruik niet",
            "Een pomp trilt al een jaar iets meer dan de pomp ernaast",
            "Een pomp trilde vorige maand een uur buiten zijn normale grens",
            "Een pomp trilt sinds een uur buiten zijn normale grens"
          ],
          "answer": "Een pomp trilt sinds een uur buiten zijn normale grens",
          "why": "Hier is nu iets veranderd, en iemand kan en moet er nu iets mee. Trilling van vorige maand is voorbij: dat zoek je rustig uit. Een vast verschil met de buurpomp is voor deze pomp normaal. Een gemist doel zegt waar je wilt zijn, niet dat er iets stuk gaat."
        },
        {
          "q": "Het team stelt de drempel voor een nieuwe alert in. Waar hoort die waarde meestal vandaan te komen?",
          "options": [
            "Het doel dat de directie voor de bewaakte KPI heeft vastgesteld",
            "Uit de normale schommelingen van het proces zelf",
            "De beste waarde die ooit op de lijn is gehaald",
            "De waarde die de leverancier in de handleiding adviseert"
          ],
          "answer": "Uit de normale schommelingen van het proces zelf",
          "why": "Een proces schommelt altijd een beetje. Leg je de drempel binnen die schommeling, dan gaat de alert de hele dag af. Leg je hem er net buiten, dan betekent een alert dat er echt iets anders is. Een doel zegt waar je heen wilt, niet wat er vandaag normaal is."
        },
        {
          "q": "Een systeem stuurde een team vorige maand 240 waarschuwingen. Bij 12 daarvan deed het team iets; bij de rest was er niets aan de hand. Wat zegt dat?",
          "options": [
            "De meeste waarschuwingen zijn overbodig",
            "Het team moet beter getraind worden",
            "De waarschuwingen zijn goed ingesteld",
            "Het team liet 228 problemen liggen"
          ],
          "answer": "De meeste waarschuwingen zijn overbodig",
          "why": "Maar 5% van de waarschuwingen was nuttig. De andere 228 kostten aandacht en leverden niets op. Zo leert een team om niet meer te kijken, ook niet bij die ene die ertoe doet. Haal nutteloze regels dus weg en stel de rest strenger af."
        },
        {
          "q": "Een fabriek krijgt 1.200 automatische meldingen per week. Een echte koelstoring bleef uren liggen, terwijl er wel een melding van was. Welke maatregelen helpen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De meldingen van één machine samenvoegen tot één bericht",
            "Een extra melding maken voor een koelstoring",
            "De melding doorsturen als de eigenaar niet op tijd reageert",
            "De meldingen naar meer mensen sturen, zodat iemand ze ziet",
            "Regels nalopen waar een maand niemand iets mee deed, en ze opruimen"
          ],
          "answers": [
            "De meldingen van één machine samenvoegen tot één bericht",
            "De melding doorsturen als de eigenaar niet op tijd reageert",
            "Regels nalopen waar een maand niemand iets mee deed, en ze opruimen"
          ],
          "why": "De melding was er, maar verdween tussen de rest. Nog een melding of meer lezers maakt de stapel groter, en dan denkt ieder dat een ander kijkt. Minder berichten en één eigenaar met een opvolger helpen wel. Haal een melding over veiligheid niet weg omdat ze zelden afgaat: dat is gevaarlijk."
        }
      ],
      "practice": [
        {
          "q": "Een systeem stuurt automatisch meldingen als een van 85 regels wordt overtreden. Het zijn er zo veel dat niemand ze nog leest. Zet de stappen om dat op te lossen in volgorde.",
          "kind": "order",
          "items": [
            "Per regel tellen hoe vaak hij afging en hoe vaak iemand iets deed",
            "De regels waar bijna nooit iemand iets mee deed uitzetten als melding",
            "De regels die overblijven een eigenaar en een betere grens geven",
            "Elke maand nagaan hoeveel van die meldingen tot actie leidden"
          ],
          "why": "Zonder telling weet je niet welke regels nutteloos zijn, dus je zou op gevoel schrappen. Een eigenaar zoeken voor een regel die toch verdwijnt is verspild werk; daarom schrap je eerst. En pas als de rest is afgesteld, heeft het zin om te meten of de meldingen nu wel helpen."
        }
      ],
      "situation": {
        "scene": "Een kwaliteitsmanager wil elke teamleider een alert sturen zodra de first pass yield op een lijn onder de 98% zakt. De yield op de meeste lijnen schommelt van uur tot uur tussen 96% en 99%.",
        "ask": "Wat zeg je?",
        "model": "Met die spreiding gaat de alert vele keren per dienst af en negeren mensen hem al snel. Kunnen we de drempel per lijn op de normale variatie leggen, bijvoorbeeld een regelgrens, en alleen alarmeren als de yield er een paar uur achter elkaar onder blijft? Het doel van 98% blijft op het dashboard. En laten we per lijn één eigenaar aanwijzen en na een maand kijken hoe vaak de alert tot actie leidde.",
        "rubric": [
          "Legt het risico op alertmoeheid bij deze drempel uit",
          "Stelt drempels op normale variatie voor, met persistentie",
          "Houdt het doel op het dashboard en geeft de alert een eigenaar en een evaluatie"
        ]
      },
      "sayIt": "Leg een operationeel manager in 60 seconden uit wat alertmoeheid is en wat de drie tests van een goede alert zijn.",
      "terms": [
        {
          "term": "Alertmoeheid",
          "def": "Mensen krijgen zo veel alerts dat ze ze niet meer lezen, waardoor de belangrijke gemist wordt."
        },
        {
          "term": "Alertdrempel",
          "def": "De waarde waarbij een alert afgaat; het best gebaseerd op de normale variatie van het proces."
        },
        {
          "term": "Persistentie",
          "def": "Alleen alarmeren als een waarde een aantal aflezingen achter elkaar buiten de grenzen blijft."
        },
        {
          "term": "Escalatie",
          "def": "Een alert of probleem doorzetten naar het volgende niveau als het eerste niet op tijd reageert of het niet kan oplossen."
        },
        {
          "term": "Alertprecisie",
          "def": "Het aandeel alerts dat tot een echte actie leidde."
        }
      ]
    },
    {
      "id": "eng.industry40.stack",
      "gist": "Dezelfde productie is vaak in PLC, MES en ERP drie verschillende getallen; spreek per KPI één bron van waarheid af, met een eigenaar.",
      "title": "Waar de data vandaan komen",
      "pre": [
        {
          "q": "De planning zegt: maak 5.000 stuks voor vrijdag. Eén systeem verdeelt dat over de lijnen en houdt per dienst bij hoeveel er af is. Welk systeem is dat?",
          "options": [
            "Het MES, dat het werk op de vloer regelt",
            "De PLC, die één machine laat bewegen",
            "SCADA, waarop je machines ziet draaien",
            "Het ERP, dat orders en voorraad bijhoudt"
          ],
          "answer": "Het MES, dat het werk op de vloer regelt",
          "why": "De opdracht zelf komt uit het ERP, dat over orders, voorraad en geld gaat. Het MES regelt het werk op de vloer: welke lijn, welke volgorde, hoeveel af. SCADA laat zien hoe de machines draaien, en de PLC beweegt ze; die twee weten niets van de planning."
        }
      ],
      "parts": [
        {
          "id": "five",
          "title": "Vijf systemen",
          "teach": [
            "Voordat je een rapport bouwt, moet je weten waar elk getal geboren wordt. Fabrieken beschrijven hun systemen in lagen, het ISA-95-model; IT/OT op de fabrieksvloer (eng.ot) behandelt de lagen en protocollen grondig. Voor datawerk tellen vijf systemen het meest.\n\nEen PLC (programmable logic controller), de industriële computer in de besturingskast, voert de machinelogica uit en telt cycli. SCADA (supervisory control and data acquisition) toont en bedient meerdere machines, verwerkt alarmen en voedt meestal een historian: een database met proceswaarden en tijdstempels."
          ],
          "why": [
            "Elk systeem zit het dichtst bij een ander deel van het werk, dus elk kan alleen weten wat daar gebeurt. De PLC ziet de machine cyclus voor cyclus, SCADA de lijn, het MES de orders en het ERP het bedrijf."
          ],
          "simpler": [
            "Denk aan een voetbalclub. De speler op het veld voelt elke beweging, de trainer langs de lijn ziet het hele spel, de clubsecretaris houdt het wedstrijdschema bij, en de eigenaar kijkt naar de financiën. Elk ziet dezelfde club vanaf een andere plek. PLC, SCADA, MES en ERP zijn die vier gezichtspunten op de fabriek."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "scales",
          "title": "Snelle en trage systemen",
          "teach": [
            "MES (manufacturing execution system) regelt orders per lijn, materiaal, kwaliteitscontroles, stilstand en OEE: overall equipment effectiveness, beschikbaarheid × performance × kwaliteit. ERP (enterprise resource planning), zoals SAP, bepaalt wat er wanneer gemaakt wordt, en houdt voorraad, inkoop en kosten bij.\n\nHoe hoger, hoe langer de tijdschaal: milliseconden in de PLC, minuten tot diensten in MES, dagen tot weken in ERP. Een scherm dat dit uur moet tonen, kan niet uit een systeem komen dat dagelijks bijgewerkt wordt."
          ],
          "why": [
            "Hoe dichter een systeem bij de machine zit, hoe sneller het moet reageren en hoe vaker het bijwerkt. Planningssystemen werken met orders en weken, dus ze hebben geen reden een verse seconde-voor-seconde-registratie te bewaren."
          ],
          "simpler": [
            "Denk aan een restaurant. De kok reageert in seconden als een pan aanbrandt, de hoofdkelner houdt de tafels bij tijdens de avond, en de eigenaar bekijkt maandag de weekopbrengst. Elk werkt in zijn eigen tempo. Een scherm dat dit uur moet tonen kan niet gevoed worden met het weekoverzicht van de eigenaar."
          ],
          "ask": [
            "r4",
            "c0",
            "c1"
          ]
        },
        {
          "id": "truth",
          "title": "Eén bron van waarheid",
          "teach": [
            "Dezelfde productie is vaak drie verschillende getallen. De PLC telt cycli, MES telt goede en foute stuks, ERP telt wat er geboekt is. Elk klopt voor zijn eigen doel.\n\nSpreek dus per KPI de bron van waarheid (source of truth) af: het ene systeem waarvan de waarde telt voor dat getal, en wie er eigenaar van is. Zonder die afspraak begint elk overleg met een discussie over wiens cijfer klopt."
          ],
          "why": [
            "De drie systemen tellen verschillende dingen: cycli, goede stuks en geboekte aantallen. Alle drie zijn juist voor hun eigen doel, dus de discussie eindigt pas als iemand beslist welke telt voor welke KPI."
          ],
          "simpler": [
            "Drie mensen tellen de auto’s op een parkeerterrein: een telt alles wat binnenreed, een telt de auto’s die bleven staan, een telt de betaalde kaartjes. De getallen verschillen en elk klopt voor wat het telt. Voor een rapport moet je afspreken welke telling ertoe doet."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "ot",
          "title": "Waarom OT zelden patcht",
          "teach": [
            "De besturingslaag hoort bij OT, operational technology: de hardware en software die de processen van de fabriek aansturen. OT zet beschikbaarheid en veiligheid voorop en patcht (installeert beveiligingsupdates) zelden en pas na testen, want een herstart kan een lijn stilleggen. Kantoor-IT patcht vaak.\n\nVoor een dataproject betekent dat: voor data uit een PLC heb je eerst de besturingsengineer of machinebouwer (OEM, original equipment manufacturer) en OT-security nodig, want een onzorgvuldige koppeling kan de PLC belasten of een beveiligingsgat openen."
          ],
          "why": [
            "In de fabriek kan een herstart een lijn stoppen of mensen in gevaar brengen, dus wijzigingen worden eerst gepland en getest. Kantoorcomputers kunnen herstarten zonder zulke gevolgen, dus IT patcht vaker."
          ],
          "simpler": [
            "Denk aan de motor van een vliegtuig in de lucht en de laptop van een passagier. Je kunt de laptop herstarten als hij vastloopt. De motor kun je niet herstarten tijdens de vlucht. OT is de motor: je verandert hem voorzichtig, volgens schema, na testen."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "tap",
          "title": "Waar je de data aftapt",
          "teach": [
            "Waar experts over discussiëren: data lezen bij de PLC, of uit systemen die ze al verzamelen, zoals SCADA, de historian of MES. De PLC zit het dichtst bij de werkelijkheid; bestaande systemen zijn sneller en veiliger aan te tappen.\n\nTypische fout: een live dashboard op ERP-data die dagen later geboekt worden. De scherpe vraag: “Waar wordt dit getal geboren, hoe laat komt het bij ons aan, en wie is eigenaar van dat systeem?”"
          ],
          "why": [
            "Een directe verbinding met een PLC belast een machine die zijn eigen cyclus op tijd moet houden, en kan een ingang voor een aanvaller openen. Wie de machine en het netwerk kent, kan dat risico beoordelen."
          ],
          "simpler": [
            "Denk aan een passagier die de buschauffeur steeds vragen stelt terwijl de bus rijdt. Dat kan de chauffeur van de weg afleiden. Veiliger is het de meldkamer te vragen, die de meldingen van de bus al ontvangt. Lezen uit systemen die de data al verzamelen is als de meldkamer vragen."
          ],
          "example": {
            "kind": "worked",
            "text": "Een metaalklant wil een live OEE-dashboard voor zijn zes perslijnen. IT stelt voor om elke nacht de productieaantallen uit SAP te halen, want “SAP is onze single source of truth”.\n\nStap 1, waar wordt het getal geboren? Slagtellingen en machinestatussen zitten in de PLC’s; SAP krijgt een aantal als een order sluit, vaak twee of drie dagen later, en helemaal geen stops. Stap 2: SAP kan dus geen beschikbaarheid binnen een dienst laten zien. Stap 3: lees statussen en tellingen uit de PLC’s via SCADA of een eventuele historian, of via een edge gateway. Stap 4: voeg order en product uit MES of ERP toe als context. Stap 5: betrek de besturingsengineer en OT-security voordat er iets wordt aangesloten."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “De PLC weet de telling. SAP weet wat we geboekt hebben. Dat is niet hetzelfde getal.”",
      "recall": [
        {
          "q": "De besturing van een machine (PLC) telde vorige week 10.400 bewegingen. In het bedrijfssysteem (ERP) staan 10.000 stuks geboekt. Een manager vraagt welk getal fout is. Wat zeg je?",
          "options": [
            "De PLC: een teller op een machine is niet te vertrouwen naast een boeking",
            "Het ERP: de PLC zit het dichtst bij de machine en heeft dus gelijk",
            "Geen van beide: ze tellen iets anders, dus spreek af wat je waarvoor gebruikt",
            "Allebei: twee systemen die dezelfde week meten, horen gelijk te zijn"
          ],
          "answer": "Geen van beide: ze tellen iets anders, dus spreek af wat je waarvoor gebruikt",
          "why": "De machine telt elke beweging, ook als er een slecht stuk uitkomt of helemaal niets. In het bedrijfssysteem staan de stuks die geboekt zijn, meestal de goede. Allebei kunnen dus kloppen. Voor snelheid gebruik je het eerste getal, voor voorraad het tweede."
        },
        {
          "q": "Een oven meet elke seconde zijn temperatuur. Over een jaar wil je nog kunnen terugzien hoe warm hij op een bepaald moment was. Waar vind je dat dan meestal?",
          "options": [
            "In de historian, die zijn waarden van de machines krijgt",
            "In het ERP, waar ook de kosten van de oven staan",
            "In de PLC, de besturing die de temperatuur zelf leest",
            "In het MES, waar ook de order van dat moment staat"
          ],
          "answer": "In de historian, die zijn waarden van de machines krijgt",
          "why": "Eén temperatuur per seconde is al ruim 86.000 waarden per dag. Een historian slaat zulke reeksen klein op en zoekt ze snel terug. De PLC leest de temperatuur wel, maar heeft te weinig geheugen voor een jaar. MES en ERP bewaren gegevens per order, niet per seconde."
        },
        {
          "q": "Besturingssystemen van machines (OT) krijgen veel minder vaak updates dan kantoorcomputers (IT). Waarom?",
          "options": [
            "OT-systemen zijn van buiten de fabriek niet te hacken",
            "Leveranciers brengen geen beveiligingspatches uit voor OT-systemen",
            "IT-medewerkers mogen niet op de werkvloer komen",
            "Een herstart kan de lijn stilleggen of onveilig zijn"
          ],
          "answer": "Een herstart kan de lijn stilleggen of onveilig zijn",
          "why": "Een kantoor-pc start tijdens de lunch even opnieuw op. Doet de computer van een oven dat, dan staat de lijn stil of is even niemand de baas over het proces. Daarom test je elke update eerst en wacht je op een geplande stop. Patches zijn er dus wel, ze komen alleen later."
        },
        {
          "q": "Een dataproject wil signalen direct uit de besturing (PLC) van een machine lezen. Wie moet je er als eerste bij halen?",
          "options": [
            "De IT-helpdesk van kantoor, die laptops en e-mail beheert",
            "De besturingsengineer of machinebouwer, en de OT-beveiliging",
            "De key user van het ERP, die de machines in het systeem heeft staan",
            "De leverancier van het dataplatform, want die kent de signalen"
          ],
          "answer": "De besturingsengineer of machinebouwer, en de OT-beveiliging",
          "why": "Een PLC heeft het druk met de machine. Vraag je er te veel of te vaak gegevens aan, dan kan hij trager worden. En elke nieuwe verbinding is een mogelijke ingang voor een aanvaller. De besturingsengineer weet wat de PLC aankan, de OT-beveiliging hoe je hem veilig aansluit. De leverancier van het platform komt daarna."
        },
        {
          "q": "Een manager wil een scherm dat de output van lijn 2 van dit uur toont. Welke bron kan dat op tijd leveren?",
          "options": [
            "Het bedrijfssysteem (ERP), dat de officiële cijfers bevat",
            "Het productiesysteem (MES), dat tijdens de dienst meetelt",
            "Het bedrijfssysteem (ERP), dat aantallen boekt als de order sluit",
            "Het maandrapport over de output, nagekeken door financiën"
          ],
          "answer": "Het productiesysteem (MES), dat tijdens de dienst meetelt",
          "why": "Tijdschalen groeien naar boven: de PLC en het MES werken in seconden tot diensten, het ERP in dagen. Een live scherm kan niet uit een systeem komen dat achteraf bijwerkt."
        }
      ],
      "practice": [
        {
          "q": "In een fabriek werken vier soorten systemen boven elkaar, van de machine tot het kantoor. Wat doet elk?",
          "kind": "match",
          "pairs": [
            [
              "PLC",
              "Draait de machinelogica en telt cycli"
            ],
            [
              "SCADA",
              "Toont en bedient meerdere machines en handelt alarmen af"
            ],
            [
              "MES",
              "Regelt orders per lijn, kwaliteit, stilstand en OEE"
            ],
            [
              "ERP",
              "Bepaalt wat en wanneer er gemaakt wordt, en houdt voorraad en kosten bij"
            ]
          ],
          "why": "Hoe hoger in het rijtje, hoe verder van de machine en hoe trager de beslissing. De PLC reageert in milliseconden. Op SCADA kijkt iemand mee. Het MES regelt de dienst. Het ERP kijkt naar klanten, voorraad en geld. Zo weet je ook in welk systeem je een cijfer moet zoeken."
        },
        {
          "q": "Een lijn maakt producten voor een klantorder. Drie systemen laten zien hoeveel er gemaakt is, maar niet even snel. Zet ze op volgorde: welk getal is er het eerst, welk het laatst?",
          "kind": "order",
          "items": [
            "De besturing van de machine (PLC) telt één beweging",
            "Het productiesysteem (MES) toont wat de dienst tot nu toe maakte",
            "Het bedrijfssysteem (ERP) toont de order die gesloten en geboekt is"
          ],
          "why": "Het tellen begint bij de machine: elke beweging telt meteen. Het MES verzamelt die tellingen en laat tijdens of na de dienst zien wat er gemaakt is. Het ERP krijgt pas een aantal als de order wordt geboekt. Wil je dit uur iets weten, kijk dan dus niet in het ERP."
        }
      ],
      "situation": {
        "scene": "Je zit bij de kick-off van een “digitale fabriek”-programma. Elke afdeling presenteert haar systeem: IT laat SAP zien, productie de MES-schermen en onderhoud het CMMS, het onderhoudsbeheersysteem. Niemand van besturingstechniek zit aan tafel.",
        "ask": "Wat vraag je?",
        "model": "Wie is eigenaar van de PLC’s en SCADA, en waarom zitten zij er niet bij? De meeste machinedata die we willen, begint bij hen. Kunnen we voor elk getal dat we gaan tonen, zoals output, stops en afkeur, afspreken welk systeem de bron van waarheid is? En wie beslist over machines aan het netwerk hangen: IT, OT of allebei?",
        "rubric": [
          "Merkt op dat besturingstechniek of OT ontbreekt",
          "Vraagt per kerngetal naar de bron van waarheid",
          "Brengt in wie over netwerk en beveiliging beslist"
        ]
      },
      "sayIt": "Leg een nieuwe projectsponsor in 60 seconden uit wat er in de PLC, SCADA, MES en ERP zit, en waarom de productietelling tussen die systemen verschilt.",
      "terms": [
        {
          "term": "PLC",
          "def": "Programmable logic controller: de industriële computer die de logica van een machine in een snelle scancyclus uitvoert."
        },
        {
          "term": "SCADA",
          "def": "Supervisory control and data acquisition: schermen, alarmen en dataverzameling over machines of locaties heen."
        },
        {
          "term": "Historian",
          "def": "Een database die proceswaarden met tijdstempel opslaat, zoals elke seconde een temperatuur, meestal gevoed door SCADA."
        },
        {
          "term": "MES",
          "def": "Manufacturing execution system: orders per lijn, materiaal, genealogie, kwaliteit, stilstand en OEE."
        },
        {
          "term": "ERP",
          "def": "Enterprise resource planning, zoals SAP: wat er wanneer gemaakt wordt, voorraad, inkoop en kosten."
        },
        {
          "term": "OT",
          "def": "Operational technology: de hardware en software die fysieke processen aansturen en bewaken."
        }
      ]
    },
    {
      "id": "eng.industry40.pipeline",
      "gist": "In een dataplatform stapelt de latentie zich op langs elke stap van machine tot rapport; data lineage laat zien waar een getal vandaan komt.",
      "title": "Van bron tot rapport: het dataplatform",
      "pre": [
        {
          "q": "Het productiesysteem stuurt één keer per nacht zijn gegevens door. Het rapport haalt ze om 06:00 op. Een plantmanager noemt het rapport “live”. Tot wanneer lopen de cijfers die hij om 14:00 ziet?",
          "options": [
            "Tot een paar minuten geleden",
            "Tot het doorsturen van vannacht",
            "Tot 06:00, toen het rapport ze ophaalde",
            "Tot het eind van vorige week"
          ],
          "answer": "Tot het doorsturen van vannacht",
          "why": "Data zijn maar zo vers als de export aan het begin van de keten: een nachtelijke export betekent de stand van vannacht, hoe laat het rapport ook vernieuwt."
        }
      ],
      "parts": [
        {
          "id": "layers",
          "title": "De lagen van een platform",
          "teach": [
            "Een dataplatform is het geheel van tools dat data uit veel bronnen samenbrengt voor analyse: opslag, laadprocessen en de modellen die rapporten lezen. Typische lagen: bronnen (PLC, historian, MES, ERP); inname (ingestion), die de data binnenhaalt; opslag; transformatie, die opschoont en combineert; en een semantisch model dat Power BI leest.\n\nVoor de bouwstenen, zoals databases, SQL en API’s, zie IT-fundamenten (eng.itbasics)."
          ],
          "why": [
            "Data kunnen niet rechtstreeks van een machine naar een grafiek. Elke stap doet één taak, zoals kopiëren, opschonen of combineren, dus een probleem is te vinden in de stap waar het begon."
          ],
          "simpler": [
            "Denk aan de watervoorziening. Water komt uit een bron, wordt ingepompt, opgeslagen in een toren, gezuiverd en stroomt dan uit de kraan. Smaakt het water raar, dan controleer je stap voor stap waar het misging. Een dataplatform is een leiding met dezelfde stappen voor data."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "elt",
          "title": "ETL, ELT en increments",
          "model": { "id": "eng.industry40.pipeline.elt", "after": 0 },
          "teach": [
            "ETL, extract, transform, load, schoont de data op voordat ze opgeslagen worden. ELT, extract, load, transform, laadt eerst de ruwe data en transformeert ze binnen het platform. Goedkope cloudopslag maakte ELT gangbaar: de ruwe kopie blijft, dus je kunt een transformatie overdoen als een definitie verandert.\n\nIncrementeel laden (incremental load) haalt alleen op wat nieuw of gewijzigd is sinds de vorige run; dat is sneller, maar mist correcties op oude records als het daar niet voor ontworpen is."
          ],
          "why": [
            "Opslag werd goedkoop genoeg om de ruwe kopie te bewaren, dus een veranderde definitie kun je op de hele historie toepassen. Alleen laden wat veranderde bespaart tijd, maar mist latere correcties op oude records."
          ],
          "simpler": [
            "Denk aan een fotograaf. Ze bewaart de ruwe fotobestanden en bewerkt kopieën. Verandert haar smaak, dan kan ze opnieuw bewerken vanuit de originelen. Het origineel bewerken en weggooien maakt dat onmogelijk. ELT bewaart de ruwe bestanden; ETL bewerkt voor het bewaren."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "store",
          "title": "Warehouse, lake, lakehouse",
          "model": { "id": "eng.industry40.pipeline.store", "after": 0 },
          "teach": [
            "Waar sla je het op? Een datawarehouse bevat gestructureerde, opgeschoonde tabellen met een vast ontwerp, gebouwd voor rapportage. Een data lake bewaart ruwe bestanden van elke soort, zoals exports, sensordata en beelden, goedkoop, en geeft ze pas structuur bij het lezen. Een lakehouse combineert beide: lake-opslag met tabelformaten, zoals Delta Lake of Apache Iceberg, die warehousefuncties toevoegen.\n\nMicrosoft Fabric en Databricks zijn voorbeelden van zulke platforms; namen zijn voorbeelden, geen advies."
          ],
          "why": [
            "Een warehouse heeft een vast ontwerp, dus query’s zijn snel en voorspelbaar. Een lake neemt alles aan zonder ontwerp, dus het is goedkoop en flexibel maar vraagt structuur bij het lezen. Een lakehouse voegt warehouse-orde toe aan lake-opslag."
          ],
          "simpler": [
            "Een bibliotheek heeft boeken in een vaste volgorde op planken, dus je vindt elk boek snel: dat is het warehouse. Een opslagruimte met dozen van allerlei soort is goedkoop en flexibel maar traag te doorzoeken: de lake. Een lakehouse is de opslagruimte met een catalogus erbij."
          ],
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "latency",
          "title": "Vertraging tikt aan",
          "model": { "id": "eng.industry40.pipeline.latency", "after": 0 },
          "teach": [
            "Latentie (latency) is de vertraging tussen een gebeurtenis op de vloer en het moment dat die in een rapport staat. Die stapelt zich op langs de keten: export, laden, transformeren, vernieuwen. Nachtelijke batches geven een rapport dat altijd een halve dag oud is: prima voor een weekreview, nutteloos binnen een dienst.\n\nVeel platforms noemen hun lagen brons (ruw), zilver (opgeschoond) en goud (klaar voor rapporten), de zogeheten medallion-architectuur; de namen verschillen."
          ],
          "why": [
            "Elke stap wacht op de vorige en start op zijn eigen tijd. Hun vertragingen tellen op, en de nieuwste data in een rapport kunnen niet verser zijn dan de laatste export in de keten."
          ],
          "simpler": [
            "Denk aan een brief die van hand tot hand gaat, waarbij elke persoon alleen op een vast tijdstip van de dag loopt. Hoe snel de laatste ook loopt, het nieuws in de brief is zo oud als de eerste overdracht. Een rapport is de laatste brief van zo’n estafette."
          ],
          "example": {
            "kind": "worked",
            "text": "Een plantmanager klaagt dat het afkeurrapport “altijd achterloopt”. Je volgt de keten.\n\nStap 1: het MES exporteert de afkeur om 01:00. Stap 2: het platform laadt die om 02:30 en transformeert om 04:00. Stap 3: Power BI vernieuwt om 07:00. Stap 4: in het overleg van 08:30 zijn de nieuwste afkeurdata van 01:00, dus 7,5 uur oud, en de afkeur van de nachtdienst na 01:00 ontbreekt. Stap 5: bepaal wat het overleg nodig heeft. Is dat de hele nachtdienst, verplaats dan de export naar net na het einde van de dienst om 06:00 en koppel de volgende stappen eraan, zodat het rapport om 07:30 klaar staat."
          },
          "ask": [
            "r0"
          ]
        },
        {
          "id": "lineage",
          "title": "Een getal herleiden",
          "teach": [
            "Waar experts over discussiëren: één platform voor alle data, of secondedata in de historian laten en alleen aggregaten kopiëren, zoals minuten per machinestatus per uur. Elke seconde van elke tag kopiëren is duur en wordt zelden gebruikt.\n\nTypische fout: niemand kan een getal terugvolgen dat raar lijkt. Data lineage, de vastlegging van waar elk getal vandaan komt en wat ermee gedaan is, is de oplossing. De scherpe vraag: “Kun je me het pad van dit getal laten zien, van de machine tot het scherm?”"
          ],
          "why": [
            "Een getal doorloopt veel stappen, en elke stap kan het veranderen. Zonder vastlegging van die stappen is de foute stap vinden gokken; met vastlegging volg je het pad terug."
          ],
          "simpler": [
            "Denk aan een pakket met een trackingnummer. Je ziet elke stop die het maakte en waar het werd opgehouden of beschadigd. Data lineage is de tracking voor een getal: je volgt het pad van machine naar scherm en ziet waar het veranderde."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat de data-engineer zegt: “Eerst ruw, dan transformeren. Verandert de definitie van afkeur, dan bouw ik de historie opnieuw op uit de ruwe laag.”",
      "recall": [
        {
          "q": "Om 23:00 stuurt het productiesysteem zijn gegevens naar een database. Om 01:00 worden ze verwerkt, om 05:00 haalt het rapport ze op. Hoe oud zijn de nieuwste gegevens tijdens een overleg om 10:00?",
          "options": [
            "5 uur, want om 05:00 is het rapport vernieuwd",
            "11 uur, want om 23:00 zijn ze verstuurd",
            "9 uur, want om 01:00 zijn ze verwerkt",
            "Bijna live, want het rapport is vanochtend vernieuwd"
          ],
          "answer": "11 uur, want om 23:00 zijn ze verstuurd",
          "why": "Wat er na 23:00 gebeurde, is nooit verstuurd. De stappen daarna kopiëren alleen wat er al was. Dat het rapport vanochtend is vernieuwd, maakt de cijfers dus niet verser. Wil je de nachtdienst zien, dan moet het versturen later of vaker."
        },
        {
          "hint": "Let op de volgorde. Wat is er al met de metingen gebeurd op het moment dat ze worden opgeslagen?",
          "q": "Een dataplatform haalt elke nacht temperatuurmetingen op. Eerst gooit het waarden boven 100 °C weg als meetfout, daarna slaat het de rest op. Een jaar later blijken die waarden echt te zijn, maar de bron heeft ze niet meer. Wat had dit voorkomen?",
          "options": [
            "De metingen per uur ophalen in plaats van per nacht",
            "De metingen al in de bron opschonen, vóór het ophalen",
            "De metingen van een nacht overslaan als er een fout in zit",
            "De metingen eerst ruw opslaan en daarna pas opschonen"
          ],
          "answer": "De metingen eerst ruw opslaan en daarna pas opschonen",
          "why": "Dit platform werkte met ETL: eerst opschonen, dan opslaan. Wat je dan weggooit, is weg. Met ELT staat de ruwe kopie in het platform. Je past de regel aan en doet het opschonen over voor het hele jaar. Vaker ophalen geeft verser nieuws, maar dezelfde regel gooit de hoge waarden dan nog steeds weg."
        },
        {
          "q": "Een fabriek wil camerabeelden, geluidsopnamen en ruwe sensorbestanden goedkoop bewaren. Waarvoor ze later nodig zijn, weet nog niemand. Welke opslag past daarbij?",
          "options": [
            "Een datawarehouse, met opgeschoonde tabellen voor rapporten",
            "Het MES, met de data van orders en stilstanden",
            "Een data lake, waarin bestanden blijven zoals ze zijn",
            "Een Power BI-rapport, met grafieken voor managers"
          ],
          "answer": "Een data lake, waarin bestanden blijven zoals ze zijn",
          "why": "In een data lake zet je elk soort bestand neer zonder het eerst om te vormen; dat doe je pas als je het gebruikt. Voor een datawarehouse moet je vooraf weten welke tabellen je wilt, en een beeld past niet in een tabel. Nadeel: zonder afspraken wordt een data lake een rommelzolder."
        },
        {
          "q": "In een rapport staat een getal dat je niet vertrouwt. Je dataplatform houdt “data lineage” bij. Wat kun je daarin opzoeken?",
          "options": [
            "Waar het vandaan komt en hoe het berekend is",
            "Wie welk rapport mag bekijken",
            "Hoelang een vernieuwing van het platform duurt",
            "Hoeveel rijen er in de tabellen staan"
          ],
          "answer": "Waar het vandaan komt en hoe het berekend is",
          "why": "Staat er een vreemd getal in een rapport, dan wil je terug naar het begin. Lineage laat elke stap zien: uit welke machine het kwam, welk systeem het opschoonde en welke formule eroverheen ging. Zo vind je de stap waar het misging, zonder overal te moeten zoeken."
        },
        {
          "q": "Een dataplatform brengt machinedata tot in een rapport. Zet de lagen in de volgorde waarin de data erdoorheen gaan.",
          "kind": "order",
          "items": [
            "Bronnen zoals de PLC, historian, MES en ERP",
            "Inname (ingestie) die de data onbewerkt binnenkopieert",
            "Opslag van die onbewerkte kopie",
            "Transformatie die de opgeslagen data opschoont en combineert",
            "Het semantische model dat het opgeschoonde resultaat aan Power BI geeft"
          ],
          "why": "Je bewaart eerst een onbewerkte kopie en maakt pas daarna schoon. Blijkt een rekenregel fout, dan begin je opnieuw vanaf die kopie, zonder de machines lastig te vallen. Het model voor Power BI komt als laatste, zodat elk rapport dezelfde schone cijfers gebruikt."
        }
      ],
      "practice": [
        {
          "q": "Een fabriek kan haar data op drie manieren bewaren. Wat vind je in elke opslag?",
          "kind": "match",
          "pairs": [
            [
              "Datawarehouse",
              "Nette tabellen, opgeschoond en klaar voor rapporten"
            ],
            [
              "Data lake",
              "Bestanden van elke soort, bewaard zoals ze binnenkwamen"
            ],
            [
              "Lakehouse",
              "Ruwe bestanden, met daarbovenop nette tabellen in één systeem"
            ]
          ],
          "why": "In een magazijn (warehouse) ligt alles gesorteerd, in een meer (lake) stroomt alles binnen zoals het is. Voor rapporten wil je het eerste, voor experimenten met ruwe data het tweede. Een lakehouse doet allebei, zodat je geen twee kopieën hoeft bij te houden."
        }
      ],
      "situation": {
        "scene": "Bij een drankenfabriek stelt IT een clouddataplatform voor en vraagt productie om “alle data te sturen”. De productiemanager vraagt jou wat hij moet antwoorden.",
        "ask": "Wat adviseer je?",
        "model": "Laten we beginnen bij de vragen: welke rapporten en beslissingen hebben welke data nodig, en hoe vers. Voor de dagstart willen we de nachtdienst om 07:30; voor de maandreview zijn nachtelijke laadrondes prima. Dan kopiëren we wat die vragen dient, houden we de ruwe kopie zodat definities kunnen veranderen, en laten we de secondedata van sensoren in de historian tot iemand ze nodig heeft.",
        "rubric": [
          "Begint bij de vragen en de versheid die ze vragen",
          "Stelt voor te laden wat nodig is en de ruwe kopie te houden",
          "Laat hoogfrequente data in de historian tenzij nodig"
        ]
      },
      "sayIt": "Leg een productiemanager in 60 seconden het pad van een getal uit, van de machine tot zijn rapport, en waarom het achterloopt.",
      "terms": [
        {
          "term": "Dataplatform",
          "def": "Het geheel van tools dat data uit veel bronnen samenbrengt voor analyse: opslag, laadprocessen en modellen."
        },
        {
          "term": "ELT",
          "def": "Extract, load, transform: eerst ruwe data laden, daarna binnen het platform transformeren."
        },
        {
          "term": "Datawarehouse",
          "def": "Opslag van gestructureerde, opgeschoonde tabellen met een vast ontwerp, gebouwd voor rapportage."
        },
        {
          "term": "Data lake",
          "def": "Goedkope opslag voor ruwe bestanden van elke soort, die pas bij het lezen structuur krijgen."
        },
        {
          "term": "Lakehouse",
          "def": "Lake-opslag met tabelformaten die warehousefuncties toevoegen, zoals Delta Lake of Apache Iceberg."
        },
        {
          "term": "Data lineage",
          "def": "De vastlegging van waar een getal vandaan komt en wat er onderweg mee gedaan is."
        }
      ]
    },
    {
      "id": "eng.industry40.ownership",
      "gist": "In de meeste kaders beslist de business wat een gegeven betekent en draait IT de systemen; een datacontract legt de afspraak vast.",
      "title": "Data-eigenaarschap en datacontracten",
      "pre": [
        {
          "q": "Bij een update van het productiesysteem kreeg een veld een andere naam. Het rapport dat dat veld las, stond daardoor drie dagen op nul. Niemand voelde zich verantwoordelijk. Wat ontbrak er?",
          "options": [
            "Iemand die over de koppeling gaat en wijzigingen meldt",
            "Een snellere vernieuwing van het rapport",
            "Een tweede productiesysteem dat als reserve meedraait",
            "Meer filters en doorklikmogelijkheden in het rapport"
          ],
          "answer": "Iemand die over de koppeling gaat en wijzigingen meldt",
          "why": "Het rapport zocht een veld dat niet meer bestond. Degene die de update deed, wist niet dat iemand het gebruikte. Spreek daarom af wie de koppeling beheert en dat een wijziging vooraf wordt gemeld. Sneller vernieuwen had alleen vaker een nul laten zien."
        }
      ],
      "parts": [
        {
          "id": "roles",
          "title": "Eigenaar, steward, beheerder",
          "model": { "id": "eng.industry40.ownership.roles", "after": 0 },
          "teach": [
            "Data-eigenaarschap beantwoordt: wie beslist wat een gegeven betekent, en wie zorgt dat het klopt? Drie rollen zijn gangbaar. De data-eigenaar (data owner), meestal een manager in de business, is verantwoordelijk voor een datadomein, zoals productie voor stopredenen. Een data steward doet het dagelijkse werk: definities, regels, fouten herstellen. Een technisch databeheerder (data custodian), vaak IT, draait de systemen die de data opslaan en verplaatsen.\n\nIT houdt de database draaiend; het kan niet bepalen wat “geplande tijd” betekent."
          ],
          "why": [
            "Betekenis en machinerie zijn verschillende taken. Alleen het bedrijf weet wat een stopreden moet betekenen, en alleen IT weet hoe de database blijft draaien, dus elke rol gaat naar wie het weet."
          ],
          "simpler": [
            "Denk aan een bibliotheek. De hoofdbibliothecaris bepaalt welke boeken erbij horen en hoe ze gesorteerd zijn, een assistent zet ze elke dag terug op de juiste plank, en de gebouwbeheerder houdt verwarming en licht aan de praat. Eigenaar, steward en beheerder zijn die drie taken voor data."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "contract",
          "title": "Het datacontract",
          "teach": [
            "Een datacontract is een afspraak tussen het team dat data maakt en de teams die ze gebruiken: welke velden, hun betekenis en eenheden, hoe vers, hoe volledig, en wat er gebeurt voordat er iets verandert. Zie het als de opgeschreven specificatie van een koppeling, met een eigenaar.\n\nZonder zo’n afspraak kan elke MES-update, hernoemde tag of nieuwe redencode de rapporten verderop ongemerkt breken."
          ],
          "why": [
            "Een team dat data produceert ziet niet wie ze verderop gebruikt, dus een wijziging die voor hem onschuldig lijkt kan elders een rapport breken. Een schriftelijke afspraak maakt wijzigingen vooraf zichtbaar."
          ],
          "simpler": [
            "Denk aan het menu van een restaurant dat een bezorgapp gebruikt. Hernoemt het restaurant een gerecht zonder het de app te vertellen, dan mislukken bestellingen. Een datacontract is de afspraak die zegt wat er op het menu staat en dat wijzigingen vooraf worden aangekondigd."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "mesh",
          "title": "Data mesh",
          "teach": [
            "Data mesh, een idee van Zhamak Dehghani (2019), trekt het eigenaarschap verder door: elk domein, zoals productie, onderhoud of kwaliteit, publiceert zijn data als product, met een eigenaar, documentatie en kwaliteitsbeloften, op een gedeeld platform.\n\nVoor één fabriek kan dat te zwaar zijn. Het bruikbare deel is het principe dat wie data maakt, ook eigenaar is van de kwaliteit voor anderen."
          ],
          "why": [
            "De mensen die het dichtst bij een proces staan begrijpen de data het best, maar een centraal team heeft nooit tijd elk domein te leren. Elk domein verantwoordelijk maken legt het werk waar de kennis zit."
          ],
          "simpler": [
            "Denk aan een markt met aparte kramen. Elke kraameigenaar kent de waar en houdt hem vers, in plaats van één centrale magazijnmanager die voor iedereen gist. Data mesh geeft elk deel van de fabriek zijn eigen kraam: zijn eigen data, met een eigenaar."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "access",
          "title": "Toegang en persoonsgegevens",
          "teach": [
            "Toegang hoort bij eigenaarschap. Rolgebaseerde toegang (role-based access) geeft rechten per rol, niet per persoon: teamleiders zien hun lijn, controllers de kosten. Persoonsgegevens, zoals welke operator welke stop registreerde, vallen onder de AVG (GDPR); in Nederland heeft de ondernemingsraad instemmingsrecht als data gebruikt kunnen worden om personeel te volgen (WOR, artikel 27 lid 1 sub l).\n\nSpreek vooraf af waar de data wel en niet voor gebruikt worden."
          ],
          "why": [
            "Rechten aan een persoon moet je bijwerken als die van baan wisselt; rechten aan een rol volgen de baan vanzelf. Persoonsgegevens brengen wettelijke plichten mee, omdat ze kunnen worden gebruikt om mensen te beoordelen."
          ],
          "simpler": [
            "Denk aan sleutels op kantoor. Je kunt elke persoon een sleutel geven en die innemen als iemand weggaat, of je geeft een sleutel aan de functie van receptionist en geeft die door. Rolgebaseerde toegang is de tweede manier, dus niemand houdt een sleutel die niet meer nodig is."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "decide",
          "title": "Wie beslist een definitie",
          "teach": [
            "Waar experts over discussiëren: hoort eigenaarschap bij IT, dat de systemen kent, of bij de business, die de betekenis kent? De meeste kaders, waaronder dat van DAMA, leggen de verantwoordelijkheid bij de business en de technische zorg bij IT.\n\nTypische fout: een data-eigenaar die op papier staat maar nooit iets beslist. De scherpe vraag: “Als deze definitie moet veranderen, wie beslist dat, en wie hoort het voordat het live gaat?”"
          ],
          "why": [
            "Een definitie die één partij wijzigt breekt het rapport van een ander, tenzij één persoon beslist en iedereen die geraakt wordt vooraf het hoort. Zonder dat geven ze elkaar de schuld."
          ],
          "simpler": [
            "Delen twee buren een hek, dan moet iemand beslissen wie het verft en de ander dat eerst vertellen. Anders verft de een het groen en is de ander verrast. Een genoemde eigenaar voor elke datadefinitie voorkomt zulke verrassingen."
          ],
          "example": {
            "kind": "faded",
            "text": "Bij een verpakkingsfabriek tonen drie rapporten stilstand: één van onderhoud, één van productie, één van financiën. Vorige maand voegde de MES-leverancier in een update een stopcategorie toe; het financiële rapport boekt die stops nu als geplande tijd. Productie en financiën wijzen naar elkaar, en IT zegt dat het alleen “de servers draait”.\n\nDe plantmanager vraagt je het voorgoed op te lossen.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Wijs een data-eigenaar aan voor stilstanddata, waarschijnlijk de productiemanager, en een steward die de redenlijst en de definities bijhoudt. IT blijft technisch databeheerder.\n\nSchrijf een kort datacontract voor de stilstandfeed uit het MES: de velden, de betekenis van elke categorie, versheid en volledigheid, en de regel dat wijzigingen twee weken vooraf aan elke rapporteigenaar gemeld worden. Koppel daarna de nieuwe categorie één keer, in een gedeeld model, zodat alle drie de rapporten hem gebruiken. Controleer het contract na elke MES-update."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat de IT-manager zegt: “Wij draaien de database. Wat een stopreden betekent, beslist productie.”",
      "recall": [
        {
          "q": "Een datacontract (afspraak over een dataset) belooft dat de nachtelijke gegevens uit het productiesysteem op minstens 98% van de nachten om 05:00 binnen zijn. In 90 nachten waren ze 4 keer te laat. Wat betekent dat voor de rapporteigenaren?",
          "why": "86 van de 90 nachten op tijd is zo’n 95,6%, onder de beloofde 98%. Het contract bestaat zodat een misser als deze tot actie leidt en zichtbaar is voor de gebruikers.",
          "options": [
            "De belofte houdt, want de meeste nachten waren op tijd",
            "De belofte is gemist, dus de producent moet handelen en de gebruikers informeren",
            "De gebruikers moeten hun verwachting verlagen naar het gemiddelde",
            "Het contract is pas gebroken als een hele maand achter elkaar te laat is gebleven"
          ],
          "answer": "De belofte is gemist, dus de producent moet handelen en de gebruikers informeren"
        },
        {
          "q": "Een fabriek verdeelt het werk rond haar data over rollen. Iemand moet elke dag foute stopredenen herstellen en de uitleg bij elk veld bijhouden. Bij welke rol hoort dat?",
          "options": [
            "De data-eigenaar, een manager die beslist wat het veld betekent",
            "De technisch beheerder, die de servers en databases laat draaien",
            "De data steward, die in de praktijk op de gegevens past",
            "De rapportgebruiker, die de data in het overleg bespreekt"
          ],
          "answer": "De data steward, die in de praktijk op de gegevens past",
          "why": "De steward werkt dagelijks met de gegevens en ziet dus het eerst wat er misgaat. Komt er een echte keuze, zoals “telt pauze als stilstand?”, dan beslist de eigenaar. De technisch beheerder zorgt dat de database het doet, maar weet niet of een stopreden klopt."
        },
        {
          hint: 'Bedenk wat er allemaal mis kan gaan tussen maker en gebruiker. Waar wil je vooraf een afspraak over?',
          "q": "Maker en gebruikers van een dataset spreken een datacontract af. Wat leggen ze daarin vast?",
          "options": [
            "De prijs die gebruikers per rapport aan de IT-afdeling betalen",
            "Velden, betekenis, versheid en hoe wijzigingen gemeld worden",
            "De Power BI-licenties en toegangsrechten van de gebruikers",
            "De servers waarop de data staan opgeslagen"
          ],
          "answer": "Velden, betekenis, versheid en hoe wijzigingen gemeld worden",
          "why": "De maker weet vaak niet wie zijn data gebruikt. Hernoemt hij een veld, dan staat ergens een rapport op nul. In het contract staat wat gebruikers mogen verwachten en hoe lang van tevoren een wijziging wordt gemeld. Waar de data staan of wat een licentie kost, helpt daar niet tegen."
        },
        {
          "q": "Het stoplog van een fabriek laat zien welke operator elke stop invoerde. Een manager wil operators daarop rangschikken. Wat moet er eerst gebeuren?",
          "options": [
            "Niets; de data staan al in het MES",
            "IT vragen de manager leesrechten op het MES te geven",
            "De ranglijst publiceren om de teams te motiveren",
            "De privacywet en de ondernemingsraad erbij halen"
          ],
          "answer": "De privacywet en de ondernemingsraad erbij halen",
          "why": "Personeel volgen met persoonsgegevens vraagt een rechtsgrond, en in Nederland de instemming van de ondernemingsraad."
        },
        {
          "q": "Een adviseur stelt jouw fabriek ‘data mesh’ voor: elke afdeling zorgt zelf voor haar data, zonder centraal datateam. De directeur vraagt wat dat betekent. Wat vertel je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Productie zorgt voor de stopdata en wijst daar een eigenaar voor aan",
            "IT bepaalt voortaan wat de stopdata betekenen",
            "Wie de data maakt, zorgt dat anderen ze kunnen vertrouwen",
            "Een fabriek met één vestiging heeft er het minste werk aan",
            "Voor één fabriek kan het te veel regelwerk zijn"
          ],
          "answers": [
            "Productie zorgt voor de stopdata en wijst daar een eigenaar voor aan",
            "Wie de data maakt, zorgt dat anderen ze kunnen vertrouwen",
            "Voor één fabriek kan het te veel regelwerk zijn"
          ],
          "why": "De afdeling die data maakt, kent ze het best en kan fouten het snelst herstellen. Dat idee kun je overal gebruiken. Het volledige model vraagt per afdeling mensen, afspraken en techniek: dat loont eerder bij een groot concern dan bij één fabriek."
        },
        {
          "q": "In het productiesysteem staat een nieuwe soort stop. Financiën telt hem als geplande tijd, productie als verlies. Ze praten er al weken over, en de rapporten verschillen nog steeds. Wie hoort te beslissen wat de nieuwe soort betekent?",
          "options": [
            "IT, want die beheert het systeem waarin de stop staat",
            "Financiën en productie samen, want beide gebruiken hem",
            "Productie, want die weet wat er bij zo’n stop gebeurt",
            "Financiën, want die rekent uit wat zo’n stop kost"
          ],
          "answer": "Productie, want die weet wat er bij zo’n stop gebeurt",
          "why": "De betekenis hoort bij wie het gegeven maakt en elke dag gebruikt. Een manager in productie is daarom eigenaar van de stopgegevens. Hij vraagt financiën om advies, maar hakt zelf de knoop door. Samen beslissen klinkt eerlijk, alleen beslist er dan niemand zolang ze het oneens zijn."
        }
      ],
      "practice": [
        {
          "q": "Bij het beheer van data kom je deze rollen en termen tegen. Wat doet elk?",
          "kind": "match",
          "pairs": [
            [
              "Data-eigenaar",
              "Verantwoordelijk voor een datadomein, meestal een bedrijfsmanager"
            ],
            [
              "Data steward",
              "Doet het dagelijkse werk aan definities, regels en fouten"
            ],
            [
              "Technisch databeheerder",
              "Draait de systemen die de data opslaan en verplaatsen"
            ],
            [
              "Rolgebaseerde toegang",
              "Geeft rechten per rol, niet per persoon"
            ]
          ],
          "why": "Stel dat een stopreden onduidelijk is. De steward merkt dat op en doet een voorstel. De eigenaar beslist wat de reden betekent. De technisch beheerder past het systeem aan. Doordat rechten bij de rol horen, krijgt een nieuwe steward meteen de juiste toegang, zonder alles per persoon in te stellen."
        }
      ],
      "situation": {
        "scene": "Een onderhoudsmanager wil een eigen kopie van de stopdata uit het MES om een betrouwbaarheidsdashboard te bouwen. De productiemanager weigert: “Het zijn mijn data, en hij trekt de verkeerde conclusies.”",
        "ask": "Hoe los je het op?",
        "model": "De data kunnen jullie allebei dienen, zolang de betekenis gedeeld is. Productie blijft eigenaar en bepaalt de stopcategorieën; onderhoud krijgt toegang tot dezelfde data via het gedeelde model, geen eigen kopie. We spreken in een kort contract af wat de categorieën betekenen en dat de data niet gebruikt worden om personen te beoordelen. Dan vertellen beide dashboards hetzelfde verhaal.",
        "rubric": [
          "Scheidt eigenaarschap van exclusief gebruik",
          "Stelt gedeelde toegang via één model voor, geen kopieën",
          "Legt betekenis en gebruik vast in een kort contract"
        ]
      },
      "sayIt": "Leg een plantmanager in 60 seconden de rollen van data-eigenaar, steward en technisch databeheerder uit, en wat een datacontract doet.",
      "terms": [
        {
          "term": "Data-eigenaar",
          "def": "De manager die verantwoordelijk is voor een datadomein: wat de data betekenen en dat ze kloppen."
        },
        {
          "term": "Data steward",
          "def": "Degene die de dagelijkse zorg voor data doet: definities, regels en fouten herstellen."
        },
        {
          "term": "Technisch databeheerder",
          "def": "De rol, vaak IT, die de systemen draait waarin data worden opgeslagen en verplaatst."
        },
        {
          "term": "Datacontract",
          "def": "Een afspraak tussen maker en gebruikers van data over velden, betekenis, versheid, volledigheid en wijzigingen."
        },
        {
          "term": "Data mesh",
          "def": "Een aanpak waarin elk domein zijn data als product publiceert, met een eigenaar, op een gedeeld platform (Dehghani, 2019)."
        },
        {
          "term": "Rolgebaseerde toegang",
          "def": "Toegangsrechten geven per rol, zoals teamleider of controller, in plaats van per persoon."
        }
      ]
    },
    {
      "id": "eng.industry40.case",
      "gist": "Begin bij een verlies in euro's, tel alle kosten over drie tot vijf jaar mee, en pilot met een nulmeting en vooraf afgesproken succescriteria.",
      "title": "Business case en uitrol",
      "pre": [
        {
          "q": "Een leverancier biedt een systeem aan dat bijhoudt wanneer machines stilstaan. In de offerte staan sensoren, installatie en één jaar software. Jij rekent uit wat het over vijf jaar kost. Welke post wordt meestal het meest onderschat?",
          "options": [
            "De sensoren, want op een machine gaan die snel stuk",
            "De installatie, want die valt vaak duurder uit",
            "De proef vooraf, want die loopt vaak uit",
            "Het werk na jaar één: licenties, koppelingen en eigen uren"
          ],
          "answer": "Het werk na jaar één: licenties, koppelingen en eigen uren",
          "why": "Een sensor en een proef betaal je één keer, en je ziet het bedrag vooraf. Licenties, het bijhouden van koppelingen en de uren van je eigen mensen komen elk jaar terug. Een deel daarvan staat in geen offerte. Vraag dus: wat kost dit in jaar drie?"
        }
      ],
      "parts": [
        {
          "id": "loss",
          "title": "Begin bij een verlies in euro’s",
          "teach": [
            "Begin een business case bij een verlies in euro’s, niet bij een technologie.\n\nBijvoorbeeld: de bottleneck, de machine die de output van de hele lijn begrenst, verliest 400 uur per jaar aan ongeplande stops, à €2.000 marge per uur, dus €800.000. Een project dat dat met 20% verlaagt, is €160.000 per jaar waard. Baten tellen alleen als ze geld worden: vrijgespeelde uren tellen als je meer verkoopt, of diensten of overuren schrapt."
          ],
          "why": [
            "Een technologie heeft geen waarde tot hij een verlies wegneemt waar iemand al voor betaalt. Beginnen bij het verlies in euro’s legt vast wat het project waard is en waar het moet werken, namelijk bij de bottleneck."
          ],
          "simpler": [
            "Voor je een grotere pomp koopt, vraag je hoeveel water je met de oude verliest en wat dat kost. Kost het lek weinig, dan is de pomp het niet waard. Een businesscase begint bij het lek in euro’s, niet bij de pomp."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "tco",
          "title": "Tel alle kosten mee",
          "teach": [
            "Tel alle kosten over drie tot vijf jaar.\n\nSensoren en gateways zijn vaak het kleine deel. Integratie met MES en ERP, netwerk- en beveiligingswerk, licenties per machine of gebruiker per jaar, tijd van eigen mensen, training en doorlopende support zijn het grote deel. Vergelijk de total cost of ownership (TCO), niet de aanschafprijs."
          ],
          "why": [
            "Een sensor betaal je één keer, maar aansluiten, beveiligen, licenseren en ondersteunen, en mensen trainen, gaan elk jaar door. Het prijskaartje toont de eerste kosten; het totaal over de jaren toont wat je echt draagt."
          ],
          "simpler": [
            "De aanschafprijs van een auto is pas het begin. Brandstof, verzekering, banden en reparaties komen elk jaar terug en tellen vaak op tot meer. De total cost of ownership vergelijken is auto’s vergelijken naar wat ze over meerdere jaren kosten, niet naar het prijskaartje."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "pilot",
          "title": "Een pilot die kan opschalen",
          "teach": [
            "Een goede pilot beslaat één lijn of een paar machines, met de bottleneck erbij, doet vooraf een nulmeting (baseline: de prestatie van vandaag, vóór elke verandering), heeft vooraf afgesproken succescriteria en een vaste einddatum, vaak na 8 tot 12 weken.\n\nBouw hem op de architectuur waarmee je zou opschalen, met goedgekeurde beveiliging. Anders beland je in pilot purgatory: pilots die werken maar nooit opschalen."
          ],
          "why": [
            "Een pilot is een goedkope test of het voordeel echt is. Met een nulmeting zie je wat er veranderde, en vooraf afgesproken succescriteria voorkomen dat iemand achteraf succes anders definieert."
          ],
          "simpler": [
            "Een pilot is een proefhapje voor je voor het hele feest kookt. Weeg jezelf voor het dieet, niet erna, anders weet je niet of het werkte. Spreek af wat succes is voor je begint. Kook het proefgerecht in de keuken die je later gebruikt, anders bewijst het niets."
          ],
          "example": {
            "kind": "faded",
            "text": "Een projectteam presenteert een business case: 25 machines ontsluiten voor €250.000 aan hardware en inrichting. Baat: “een industriebenchmark van 10% OEE-verbetering”, goed voor €1,2 miljoen per jaar, dus tweeënhalve maand terugverdientijd. Licenties, interne uren en beveiligingswerk staan er niet in.\n\nHet uitrolplan ontsluit alle 25 machines in één keer. De sponsor vraagt of hij moet tekenen.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Raad af om het zo goed te keuren.\n\nVervang de benchmark door de eigen nulmeting van de klant: welke verliezen, op welke machines, en wie gaat erop acteren. Tel baten alleen waar ze geld worden: op de bottleneck, of als bespaarde overuren of diensten. Voeg de ontbrekende kosten toe: licenties (bijvoorbeeld €100 per machine per maand is €30.000 per jaar voor 25 machines), integratie, interne uren en beveiliging.\n\nStel dan een pilot voor op drie machines met de bottleneck erbij, met een nulmeting, afgesproken succescriteria, een einddatum na 10 weken en een security-akkoord voordat er iets aangesloten wordt. Schaal alleen op als de pilot zich terugbetaalt."
          },
          "ask": [
            "r2"
          ]
        },
        {
          "id": "security",
          "title": "OT-beveiliging",
          "teach": [
            "OT-security is niet optioneel. Netwerksegmentatie deelt het netwerk op in zones met gecontroleerde verbindingen (de aanpak van IEC 62443); laat PLC’s nooit direct met internet praten; stuur data naar buiten via een DMZ, een bufferzone tussen fabrieks- en kantoornetwerk; en houd toegang op afstand onder controle.\n\nDe Europese NIS2-richtlijn, sinds 15 augustus 2026 Nederlandse wet via de Cyberbeveiligingswet, verbreedt die plichten voor maakbedrijven in meerdere sectoren (zie Cybersecurity, eng.cyber). Betrek OT-security vroeg: zien ze het project pas laat, dan stoppen ze het laat."
          ],
          "why": [
            "Besturingssystemen zijn gebouwd om veilig te draaien, niet om aanvallers te weren, dus je moet ze weghouden van het internet en van het kantoornetwerk. Zones met weinig gecontroleerde poorten beperken wat een inbraak kan bereiken."
          ],
          "simpler": [
            "Denk aan een kasteel met een binnenplaats. De waardevolle kamers zitten achter hun eigen deur, en bezoekers uit de stad wachten in een poortgebouw ertussen. Segmentatie zet de besturingssystemen achter zulke deuren, en de DMZ is het poortgebouw waar data worden overgedragen."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "adoption",
          "title": "Adoptie op de vloer",
          "teach": [
            "Een dashboard dat niemand gebruikt, levert niets op. Operators moeten de waarde zien, zoals minder papierwerk en minder discussie over de cijfers; een dagstart moet de data gebruiken; en de data mogen niet gebruikt worden om mensen af te rekenen.\n\nDe vraag die een zwakke uitrol blootlegt: “Wie doet maandag iets anders door deze data, en in welk overleg?”"
          ],
          "why": [
            "Mensen gebruiken een systeem als het hen helpt in hun eigen werk en stoppen als het tegen hen wordt gebruikt. Een dashboard dat niemand opent verandert niets, hoe nauwkeurig ook."
          ],
          "simpler": [
            "Een nieuw hulpmiddel is als een nieuwe route naar je werk. Mensen nemen hem alleen als hij duidelijk makkelijker voor hen is. Lijkt het ook een manier voor de baas om hen te controleren, dan mijden ze hem. Laat zien wat erin zit voor hen, en gebruik de data in het dagelijkse overleg."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “De sensoren zijn het goedkope deel. Het dure deel is zorgen dat mensen elke dag iets met de data doen.”",
      "recall": [
        {
          "q": "Een platform kost sensoren, één keer, en maandelijks een licentie per machine. In jaar één is de licentie een derde van de sensoren. De directie vraagt wat vijf jaar gebruik kost. Een collega laat de licentie weg. Wat zeg je?",
          "why": "De sensoren betaal je één keer, de licentie elk jaar opnieuw. Na drie jaar is er al evenveel aan licentie betaald als aan sensoren. Dat de post op een IT-budget staat, maakt voor het bedrijf niets uit: het geld gaat er toch uit. Wie op jaar één let, onderschat haar juist.",
          "options": [
            "Dat kan, want de directie beslist nu over de aankoop",
            "Dat kan niet, want na vijf jaar is de licentie de grootste post",
            "Dat kan, want de licentie hoort bij de lopende kosten van IT",
            "Dat kan niet, want het eerste jaar is voor een project het duurst"
          ],
          "answer": "Dat kan niet, want na vijf jaar is de licentie de grootste post"
        },
        {
          "q": "Een project bespaart 300 draaiuren per jaar op een machine die de lijn niet afremt. De operator blijft in dienst, maar hoeft op zaterdag niet meer over te werken. Wat tel je in de businesscase als baat?",
          "options": [
            "De winst die de lijn in 300 uur maakt",
            "Het overwerk dat niet meer betaald wordt",
            "Het loon van de operator over 300 uur",
            "De kostprijs van de machine over 300 uur"
          ],
          "answer": "Het overwerk dat niet meer betaald wordt",
          "why": "Een baat telt als er echt geld bijkomt of een rekening vervalt. Hier vervalt het overwerk. De winst van de lijn zou tellen als deze machine het tempo bepaalde en je de extra stuks verkocht. Het gewone loon en de machine kosten nog evenveel als eerst."
        },
        {
          "q": "Een pilot op de traagste machine van de lijn is na drie maanden volgens plan gestopt. De stilstand is nu 8 procent en de operators zijn tevreden. Toch kan de directie niet beslissen over opschalen. Wat ontbrak vooraf?",
          "options": [
            "Een machine die er voor de hele lijn toe doet",
            "Een vaste datum waarop de pilot zou eindigen",
            "Een nulmeting en een afspraak over welke daling genoeg is",
            "Een plan om de operators bij de pilot te betrekken"
          ],
          "answer": "Een nulmeting en een afspraak over welke daling genoeg is",
          "why": "Is 8 procent goed? Dat weet je pas als je de stand van vóór de pilot kent en vooraf afsprak welke daling genoeg is. De andere drie horen ook bij een goede pilot, maar die waren er: hij draaide op de traagste machine, stopte op tijd en de operators deden mee."
        },
        {
          "q": "Een project wil gegevens uit de machinebesturingen naar de cloud sturen. Er mag geen directe weg van internet naar de machines ontstaan, ook niet als een laptop op kantoor besmet raakt. Welke verbinding kies je?",
          "options": [
            "Een tussennetwerk met een firewall aan beide kanten",
            "Een beveiligde tunnel van de cloud naar de besturingen",
            "Een aansluiting op het kantoornetwerk achter de firewall",
            "Een eigen 4G-router per besturing, los van kantoor"
          ],
          "answer": "Een tussennetwerk met een firewall aan beide kanten",
          "why": "De machines zetten hun gegevens in het tussennetwerk (een DMZ) en de cloud haalt ze daar op. Een tunnel naar de besturing en een 4G-router maken juist een directe weg, hoe goed versleuteld ook: wie daar binnenkomt, kan een machine laten bewegen. Via kantoor kan één besmette laptop al bij de besturingen."
        },
        {
          "q": "Een fabriek gaat op de vloer met machinedata werken. Wat helpt om dat te laten slagen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Operators zien minder papierwerk of minder discussie over de cijfers",
            "De data worden gebruikt om te zien wie de meeste fouten maakte",
            "Een dagelijks overleg dat de data gebruikt",
            "De hele fabriek wordt aangesloten voordat de eerste resultaten er zijn",
            "Iemand kan zeggen wie er maandag anders gaat handelen, en in welk overleg"
          ],
          "answers": [
            "Operators zien minder papierwerk of minder discussie over de cijfers",
            "Een dagelijks overleg dat de data gebruikt",
            "Iemand kan zeggen wie er maandag anders gaat handelen, en in welk overleg"
          ],
          "why": "Operators doen mee als het hun iets oplevert, zoals minder schrijfwerk. En data doen pas iets als er een overleg is waar iemand er een besluit op neemt. Gebruik je ze om te zien wie fouten maakte, dan vult niemand meer eerlijk iets in. Sluit je eerst alles aan, dan ziet de vloer maandenlang geen resultaat."
        }
      ],
      "practice": [
        {
          "q": "Bij een project met machinedata hoor je deze termen. Wat betekent elke?",
          "kind": "match",
          "pairs": [
            [
              "Nulmeting",
              "De prestatie van vandaag, gemeten vóór enige verandering"
            ],
            [
              "Pilot purgatory",
              "Pilots die werken maar nooit opschalen"
            ],
            [
              "Netwerksegmentatie",
              "Het netwerk splitsen in zones met gecontroleerde verbindingen"
            ],
            [
              "DMZ",
              "Een bufferzone tussen het fabrieks- en het kantoornetwerk"
            ]
          ],
          "why": "Zonder nulmeting kun je achteraf niet bewijzen dat een pilot iets opleverde. Dan beslist niemand, en blijft hij eeuwig een proef: pilot purgatory. Wil je wel opschalen, dan komen er meer koppelingen met machines bij. Met gescheiden netwerkdelen en een DMZ ertussen blijft dat veilig."
        }
      ],
      "situation": {
        "scene": "Je zit in een stuurgroep. Centrale IT zegt dat het dataplatform door een securityreview moet die zes maanden duurt. Productie wil volgende week beginnen door 4G-routers op de machines te zetten en data naar een clouddashboard te sturen.",
        "ask": "Wat stel je voor?",
        "model": "Laten we niet om IT heen werken; een 4G-router op een PLC is precies het risico waar NIS2 over gaat. Kunnen we met OT-security en IT samen een minimale beveiligingsbasis afspreken voor een pilot die alleen leest, en die in weken laten toetsen in plaats van maanden? Intussen doen we op de pilotmachines met de hand de nulmeting, zodat we geen tijd verliezen.",
        "rubric": [
          "Wijst het omzeilen van security met directe internetverbindingen af",
          "Stelt een afgebakende pilot voor die alleen leest, met een snel afgesproken beveiligingsbasis",
          "Houdt de voortgang erin, bijvoorbeeld door intussen de nulmeting te doen"
        ]
      },
      "sayIt": "Leg een sponsor in 60 seconden uit waarom de business case van een digitaal project moet beginnen bij een verlies in euro’s, niet bij een benchmark.",
      "terms": [
        {
          "term": "Total cost of ownership",
          "def": "TCO: alle kosten van een oplossing over de levensduur, inclusief licenties, integratie, support en tijd van mensen."
        },
        {
          "term": "Nulmeting",
          "def": "Een meting van de prestatie van vandaag vóór een verandering, zodat je het effect van een pilot kunt aantonen."
        },
        {
          "term": "Pilot purgatory",
          "def": "Pilots die werken maar nooit opschalen, vaak omdat ze niet gebouwd zijn om op te schalen."
        },
        {
          "term": "Netwerksegmentatie",
          "def": "Een netwerk opdelen in zones met gecontroleerde verbindingen ertussen, zoals in IEC 62443."
        },
        {
          "term": "DMZ",
          "def": "Een buffernetwerk tussen het besturingsnetwerk en het kantoornetwerk of internet."
        },
        {
          "term": "NIS2",
          "def": "Europese cybersecurityrichtlijn (2022) die de beveiligingsplichten verbreedt voor middelgrote en grote bedrijven in energie en een aantal maaksectoren; in Nederland wet via de Cyberbeveiligingswet sinds 15 augustus 2026."
        }
      ]
    },
    {
      "id": "eng.industry40.ml",
      "gist": "Machine learning leert een patroon uit voorbeelden; toets een model op data die het nooit zag, anders merk je overfitting niet.",
      "title": "Wat machine learning is, en wat niet",
      "pre": [
        {
          "q": "Een leverancier zegt dat zijn AI “uw proces zelf leert” uit drie maanden data. In die tijd kwam het defect dat hij moet voorspellen twee keer voor. Wat is de realistische verwachting?",
          "options": [
            "Hij voorspelt het defect binnen weken betrouwbaar",
            "Hij vindt de grondoorzaak van het defect voor je, zonder hulp",
            "Hij heeft na de eerste maand geen data meer nodig",
            "Twee gevallen zijn te weinig om dat te leren"
          ],
          "answer": "Twee gevallen zijn te weinig om dat te leren",
          "why": "Een model leert van voorbeelden. Met twee gevallen van het defect valt er niets betrouwbaars te leren."
        }
      ],
      "parts": [
        {
          "id": "what",
          "title": "Leren in plaats van regels",
          "teach": [
            "Kunstmatige intelligentie (artificial intelligence, AI) is een brede naam voor computers die taken doen waar intelligentie voor nodig lijkt. Machine learning (ML) is het deel waarin de computer een patroon leert uit voorbeelden, in plaats van regels te volgen die een mens schreef.\n\nEen regel: “afkeuren als de diameter boven 10,05 mm komt.” Machine learning: laat de computer duizenden oude batches zien met hun instellingen en uitkomst, en laat hem zoeken welke instellingen samengaan met afkeur."
          ],
          "why": [
            "Een vaste regel vangt alleen wat zijn schrijver bedacht. Als veel instellingen op manieren samenwerken die niemand opsomde, kan een computer duizenden eerdere gevallen vergelijken en de combinaties vinden die bij afkeur hoorden."
          ],
          "simpler": [
            "Een beginnende kok volgt een recept stap voor stap: dat is een regel. Een ervaren kok heeft duizenden gerechten geproefd en voelt dat er iets mis is zonder opgeschreven regel. Machine learning is de tweede soort: de computer bouwt zijn gevoel op uit veel voorbeelden."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "labels",
          "title": "Met labels en zonder",
          "teach": [
            "Gesuperviseerd leren leert van voorbeelden waar het antwoord bij staat, het label: deze batch was goed, die afkeur; dit lager faalde na 400 uur. Daarna voorspelt het het label voor nieuwe gevallen.\n\nOngesuperviseerd leren krijgt geen labels. Het vindt zelf structuur: groepen vergelijkbare producten, of datapunten die niet in het gewone patroon passen. Dat helpt als je weinig of geen voorbeelden hebt van het probleem dat je zoekt."
          ],
          "why": [
            "Leren heeft terugkoppeling nodig. Met het antwoord bij elk voorbeeld kan de computer zijn gokken controleren en verbeteren; zonder antwoorden kan hij alleen patronen zoeken, zoals groepen of vreemde punten."
          ],
          "simpler": [
            "Een kind leert het woord hond doordat het hoort welke dieren honden zijn: dat is leren met labels. Een ander kind krijgt een stapel dierenfoto’s en sorteert ze op elkaar lijkende stapels, zonder namen te kennen. Dat is leren zonder labels."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "data",
          "title": "Goede data en een testset",
          "teach": [
            "Een model is zo goed als zijn data. Je hebt genoeg voorbeelden nodig van wat je wilt voorspellen, labels die je kunt vertrouwen, en data die de normale variatie dekken: diensten, materialen, seizoenen.\n\nOm een model eerlijk te toetsen, houd je een deel van de data apart als testset, vaak 20 tot 30%, en laat je het model die tijdens het trainen nooit zien. De score op de testset is wat je op nieuwe data mag verwachten."
          ],
          "why": [
            "Een model leert alleen wat in zijn voorbeelden zit, dus gaten in de data worden gaten in het model. Een score op data waarvan het leerde toont alleen geheugen, dus houd je een testset apart."
          ],
          "simpler": [
            "Een docent die voor het tentamen dezelfde vragen als het huiswerk gebruikt, kan niet zien wie het begreep en wie de antwoorden uit het hoofd leerde. Een testset is het nieuwe tentamen: vragen die de leerling niet zag. De score laat zien wat je in het echt mag verwachten."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "overfit",
          "title": "Overfitting",
          "model": { "id": "eng.industry40.ml.overfit", "after": "example" },
          "teach": [
            "Overfitting is als een model de trainingsdata uit het hoofd leert, ruis inbegrepen, in plaats van het echte patroon. Het scoort briljant op data die het gezien heeft en slecht op nieuwe data. Waarschuwingstekens: een groot gat tussen de trainings- en testscore, en veel invoer bij weinig voorbeelden.\n\nDe remedie: meer data, een eenvoudiger model, en testen op data uit een latere periode, zoals het model ze in het echt tegenkomt."
          ],
          "why": [
            "Een flexibel model met weinig voorbeelden kan elke kronkel volgen, ook de toevallige. Die kronkels komen niet terug in nieuwe data, dus de score zakt als het model de echte wereld ontmoet."
          ],
          "simpler": [
            "Een leerling die de antwoorden van het tentamen van vorig jaar uit het hoofd leert, scoort perfect op dat tentamen en slecht op een nieuw. Die leerde de antwoorden, niet de stof. Overfitting is hetzelfde: het model leert de trainingsdata uit het hoofd, ruis inbegrepen, in plaats van het patroon."
          ],
          "example": {
            "kind": "worked",
            "text": "Een analist bij een spuitgieterij bouwt een model dat afkeur voorspelt uit 40 machine-instellingen, met 600 batches. Op die 600 batches zit het 97% van de tijd goed. De plantmanager wil het vanaf morgen gebruiken.\n\nStap 1: vraag hoe het scoort op batches die het niet gezien heeft. De analist test het op de 150 batches van vorige maand: 71%. Stap 2: de daling van 97% naar 71% wijst op overfitting: 40 invoervariabelen, maar 600 voorbeelden. Stap 3: vergelijk met het simpelste model dat er is: altijd “goed” voorspellen klopt 92% van de tijd, dus het model doet het slechter dan niets doen. Stap 4: vereenvoudig naar de 5 instellingen die procesengineers belangrijk vinden, en test opnieuw op vorige maand."
          },
          "ask": [
            "r2",
            "c0"
          ]
        },
        {
          "id": "law",
          "title": "De EU AI-verordening",
          "teach": [
            "De Europese AI-verordening (AI Act, Verordening (EU) 2024/1689) deelt AI in naar risico. De meeste toepassingen in de fabriek, zoals afkeur voorspellen of onderhoud, hebben weinig specifieke plichten; AI die werknemers beoordeelt of volgt, telt als hoog risico. De Digital Omnibus (Verordening (EU) 2026/1744) schoof de plichten voor hoog risico op naar december 2027, en naar augustus 2028 voor AI in gereguleerde producten zoals machines. Check de actuele tekst voor je erop bouwt.\n\nDe scherpe vraag bij elk model: “Hoe scoorde het op data die het nooit zag?”"
          ],
          "why": [
            "De wet sorteert AI naar hoeveel schade hij mensen kan doen. Werknemers beoordelen of volgen kan hun loon en baan raken, dus daarvoor gelden strengere plichten dan voor afkeur voorspellen, wat een proces raakt."
          ],
          "simpler": [
            "Verkeersregels zijn strenger voor een vrachtwagen dan voor een fiets, omdat een vrachtwagen meer schade kan doen. De EU AI-verordening werkt zo: AI die mensen op hun werk beoordeelt krijgt strengere regels dan AI die afkeur voorspelt. De deadlines kunnen nog verschuiven, dus check de actuele tekst."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat de data scientist zegt: “Zevenennegentig procent op de trainingsdata zegt niks. Laat me vorige maand zien.”",
      "recall": [
        {
          hint: 'Een leerling die de examenvragen al kent, scoort hoog. Hoe voorkom je dat bij een model?',
          "q": "Een analist houdt een vijfde van 2.400 batchrecords apart als testset en traint het model op de rest. Waar is de testset voor?",
          "why": "Records die het model nooit zag laten zien wat je op nieuwe data mag verwachten. Had het erop getraind, dan zou de score alleen laten zien hoe goed het ze onthield. Wie een klas overhoort met precies de oefenvragen, krijgt vooral mooie cijfers.",
          "options": [
            "Om het model extra voorbeelden te geven om tijdens het trainen van te leren",
            "Om een eerlijke score te geven op data die het model nooit zag",
            "Om de labels op een aparte plek van de data op te slaan",
            "Om het trainen van het model sneller te laten lopen"
          ],
          "answer": "Om een eerlijke score te geven op data die het model nooit zag"
        },
        {
          hint: 'Vergelijk oefenen met een antwoordenboek met zelf een berg spullen op stapels leggen. Wat krijgt het model in elk van die twee mee?',
          "q": "Een computer kan op twee manieren van data leren: gesuperviseerd en ongesuperviseerd. Een team heeft 5.000 foto’s van producten. Wat bepaalt welke van de twee het kan gebruiken?",
          "options": [
            "Of er bij elke foto staat wat het goede antwoord is",
            "Of het leren in de cloud gebeurt of in de fabriek",
            "Of er tijdens het leren steeds iemand kan meekijken",
            "Of het om foto’s gaat of om getallen uit een sensor"
          ],
          "answer": "Of er bij elke foto staat wat het goede antwoord is",
          "why": "Staat bij elke foto “goed” of “kras”, dan leert het model die antwoorden na te doen: gesuperviseerd. Zonder zulke labels kan het alleen foto’s groeperen die op elkaar lijken; jij moet dan zelf nog bepalen wat een groep betekent. Het woord gaat dus niet over toezicht door een mens."
        },
        {
          "q": "Een model leerde uit oude foto’s welke producten fout zijn. Op die oude foto’s heeft het 98% goed, op nieuwe foto’s maar 70%. Wat is er waarschijnlijk aan de hand?",
          "options": [
            "De nieuwe foto’s zijn te laat in het model geladen",
            "Het model is te eenvoudig om fouten te herkennen",
            "Het model onthield de oude foto’s, ook toevallige details",
            "Het model kreeg meer nieuwe foto’s dan nodig was"
          ],
          "answer": "Het model onthield de oude foto’s, ook toevallige details",
          "why": "Het model leerde bijvoorbeeld dat foute producten altijd op een donkere foto stonden. Op nieuwe foto’s klopt zo’n toeval niet. Dit heet overfitting. Een te eenvoudig model zou ook op de oude foto’s slecht scoren. Kijk daarom vooral naar de score op data die het model nooit zag."
        },
        {
          "q": "De Europese AI-verordening stelt strenge eisen aan AI die grote gevolgen kan hebben voor mensen (“hoog risico”). Welke toepassing in een fabriek valt daar het waarschijnlijkst onder?",
          "options": [
            "Afkeur voorspellen uit machine-instellingen",
            "AI die operators rangschikt op hun prestaties",
            "Afwijkend machinegedrag opsporen in sensordata",
            "Het energieverbruik van de fabriek voor volgende week voorspellen"
          ],
          "answer": "AI die operators rangschikt op hun prestaties",
          "why": "Een lage plaats op zo’n ranglijst kan iemand zijn bonus of baan kosten. Daarom staat AI die werknemers beoordeelt of volgt op de lijst van hoog risico. De andere drie gaan over machines en energie: een fout kost daar geld, maar raakt niet iemands loopbaan."
        },
        {
          "q": "Welke van deze dingen zijn machine learning in plaats van een vaste regel? Kies alle juiste.",
          "kind": "all",
          "options": [
            "Een model vindt uit duizenden eerdere batches welke instellingen bij afkeur horen",
            "Een persoon schrijft de regel: stop de lijn als de temperatuur boven een grens komt",
            "Een model leert uit gelabelde beelden welke stukken gekrast zijn",
            "Een regel keurt een stuk af als de diameter boven 10,05 mm komt",
            "Een model leert uit eerdere storingen welke sensorpatronen eraan voorafgaan"
          ],
          "answers": [
            "Een model vindt uit duizenden eerdere batches welke instellingen bij afkeur horen",
            "Een model leert uit gelabelde beelden welke stukken gekrast zijn",
            "Een model leert uit eerdere storingen welke sensorpatronen eraan voorafgaan"
          ],
          "why": "Vraag je af wie de grens bedacht. Heeft een mens gezegd “boven 10,05 mm is fout”, dan voert de computer alleen een regel uit. Krijgt hij duizenden voorbeelden en vindt hij zelf waar het verschil zit, dan is het machine learning. Dat is handig als je de regel zelf niet kunt opschrijven, zoals bij krassen."
        }
      ],
      "practice": [
        {
          "q": "Een computer moet op foto’s kapotte producten leren herkennen. Een datawetenschapper gebruikt daarbij deze vier termen. Wat betekent elke term?",
          "kind": "match",
          "pairs": [
            [
              "Machine learning",
              "De computer leert een patroon uit voorbeelden"
            ],
            [
              "Label",
              "Het antwoord dat bij een voorbeeld hoort"
            ],
            [
              "Testset",
              "Apart gehouden data die het model tijdens het trainen nooit ziet"
            ],
            [
              "Overfitting",
              "De trainingsdata uit het hoofd leren, ruis inbegrepen"
            ]
          ],
          "why": "De begrippen horen bij elkaar. Het model leert uit voorbeelden, en het label vertelt wat het goede antwoord was. Met de testset kijk je of het echt iets geleerd heeft: scoort het daar veel slechter dan op de voorbeelden, dan heeft het die alleen onthouden. Dat is overfitting."
        }
      ],
      "situation": {
        "scene": "Een directielid komt terug van een beurs en wil “dit jaar AI op elke lijn”. De plantmanager vraagt je hem te helpen reageren.",
        "ask": "Wat adviseer je?",
        "model": "Laten we beginnen bij twee of drie verliezen die echt geld kosten, zoals afkeur op de spuitgietlijn of ongeplande stops op de bottleneck. Per verlies kijken we of we genoeg voorbeelden hebben en labels die we vertrouwen. Waar dat zo is, laat een klein model, getest op de data van vorige maand, snel zien of het helpt; waar niet, komt betere datavastlegging eerst. En we kijken vroeg of een toepassing personeel raakt, want dat brengt plichten onder de AI-verordening.",
        "rubric": [
          "Begint bij kostbare verliezen, niet bij de technologie",
          "Controleert data en labels voordat er resultaten beloofd worden",
          "Stelt een kleine, eerlijke test voor en benoemt plichten uit de AI-verordening"
        ]
      },
      "sayIt": "Leg een plantmanager in 60 seconden uit wat machine learning is, en waarom je een model moet toetsen op data die het niet gezien heeft.",
      "terms": [
        {
          "term": "Machine learning",
          "def": "ML: een computer die een patroon leert uit voorbeelden in plaats van regels te volgen die een mens schreef."
        },
        {
          "term": "Gesuperviseerd leren",
          "def": "Leren van voorbeelden waar het antwoord, het label, bij staat, om dat voor nieuwe gevallen te voorspellen."
        },
        {
          "term": "Ongesuperviseerd leren",
          "def": "Structuur vinden in data zonder labels, zoals groepen of afwijkende punten."
        },
        {
          "term": "Label",
          "def": "Het bekende antwoord bij een trainingsvoorbeeld, zoals “goed” of “afkeur”."
        },
        {
          "term": "Testset",
          "def": "Data die buiten het trainen blijven, om te toetsen hoe een model het doet op gevallen die het niet zag."
        },
        {
          "term": "Overfitting",
          "def": "Een model dat zijn trainingsdata uit het hoofd leert, ruis inbegrepen, en het daardoor slecht doet op nieuwe data."
        }
      ]
    },
    {
      "id": "eng.industry40.predictive",
      "gist": "Anomaliedetectie leert wat normaal is en markeert wat afwijkt; beoordeel het op detectiegraad en precisie, en op genoeg waarschuwingstijd.",
      "title": "Voorspellend onderhoud en anomaliedetectie",
      "pre": [
        {
          "q": "Een pomp is in vijf jaar drie keer gefaald. Een leverancier biedt een model dat de resterende levensduur van de pomp voorspelt uit zijn sensordata. Wat is het grootste obstakel?",
          "options": [
            "Pompen kun je niet met sensoren uitrusten",
            "Het model heeft een snellere computer nodig",
            "Drie storingen zijn te weinig om van te leren",
            "Resterende levensduur is niet in uren te meten"
          ],
          "answer": "Drie storingen zijn te weinig om van te leren",
          "why": "Resterende levensduur voorspellen is gesuperviseerd: het vraagt veel storingen met de data die eraan voorafgingen."
        }
      ],
      "parts": [
        {
          "id": "strategies",
          "title": "Vier onderhoudsstrategieën",
          "teach": [
            "Onderhoudsstrategieën lopen van correctief, repareren als het kapot is (reactive), en preventief, onderhoud op vaste intervallen, tot toestandsafhankelijk onderhoud: onderhoud als een gemeten toestand, zoals trilling of temperatuur, een grens passeert. Voorspellend onderhoud gaat een stap verder: data en modellen voorspellen wanneer een storing zich ontwikkelt, zodat je de reparatie kunt plannen.\n\nDe P-F-curve en het kiezen van een strategie per installatie staan in Onderhoud (eng.maintenance)."
          ],
          "why": [
            "Elke stap gebruikt meer informatie over de machine voor je handelt: niets, de kalender, een meting, een voorspelling. Meer informatie laat je later handelen zonder een storing te riskeren, maar kost meer om te verzamelen."
          ],
          "simpler": [
            "Denk aan een auto. Je kunt rijden tot hij kapotgaat, hem elk jaar volgens de kalender laten nakijken, naar de garage gaan als een lampje brandt, of de garage uit je rijgedrag laten voorspellen wanneer de remmen slijten. Elke stap gebruikt meer informatie."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "anomaly",
          "title": "Anomaliedetectie",
          "teach": [
            "Anomaliedetectie is een ongesuperviseerde methode: het model leert hoe normaal eruitziet, zoals het trillingspatroon van een gezonde compressor, en markeert data die afwijken. Omdat het alleen normale data nodig heeft, werkt het als storingen zeldzaam zijn, en dat zijn ze bijna altijd.\n\nDe keerzijde: een anomalie betekent “anders”, niet “kapot”. Een nieuw product, een verplaatste sensor of een koude ochtend kan er allemaal afwijkend uitzien."
          ],
          "why": [
            "Storingen zijn zeldzaam, maar normaal draaien is er in overvloed, dus een model kan leren hoe normaal eruitziet. Alles ver van dat patroon wordt gemarkeerd, maar “ver van normaal” omvat onschuldige veranderingen en fouten."
          ],
          "simpler": [
            "Een nachtwaker die weet hoe het gebouw elke nacht klinkt, hoort een vreemd geluid zonder ooit een inbreker te hebben gehoord. Of het een inbreker of een kat is, kan de nachtwaker niet zeggen. Het geluid is alleen anders, dus iemand moet gaan kijken."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "rul",
          "title": "Resterende levensduur",
          "teach": [
            "De resterende levensduur (remaining useful life) voorspellen, de tijd tot falen, is gesuperviseerd en vraagt veel voorbeelden van storingen met de data die eraan voorafgingen. Weinig fabrieken hebben dat voor één type installatie, omdat ze repareren voordat iets faalt.\n\nDaarom begint het meeste voorspellend onderhoud als toestandsbewaking met slimme grenzen of anomaliedetectie, en groeit het uit tot voorspellen waar een vloot van gelijke installaties genoeg storingsdata geeft."
          ],
          "why": [
            "Om een datum van uitval te voorspellen moet een model veel storingen hebben gezien met de data die eraan voorafgingen. De meeste fabrieken repareren vroeg, dus ze hebben weinig van zulke voorbeelden voor één type installatie."
          ],
          "simpler": [
            "Een arts kan alleen schatten hoe lang een patiënt nog heeft als ze veel vergelijkbare patiënten tot het einde heeft gezien. Een machine die niemand laat uitvallen geeft te weinig gevallen. Dus beginnen de meeste fabrieken met simpelere grenzen en groeien ze naar voorspellen als er voorbeelden komen."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "judge",
          "title": "Detectiegraad en precisie",
          "teach": [
            "Beoordeel een model op twee getallen. De detectiegraad: van de echte zich ontwikkelende storingen, hoeveel markeerde het op tijd? De precisie: van zijn meldingen, hoeveel waren echt? Een model dat alles markeert, heeft een perfecte detectiegraad en een belabberde precisie.\n\nDe waarschuwing moet ook vroeg genoeg komen: als reserveonderdelen twee weken onderweg zijn, levert een waarschuwing drie dagen vooraf weinig op."
          ],
          "why": [
            "Een model kan op één getal winnen door op het andere te sjoemelen: alles markeren vindt elke fout maar begraaft de monteurs. Dus beide getallen zijn nodig, plus genoeg tijd om onderdelen te halen voor de storing."
          ],
          "simpler": [
            "Een rookmelder die constant gaat, mist nooit een brand, maar niemand gelooft hem. Eentje die zelden gaat, kan een brand missen. Je moet weten hoeveel branden hij vangt én hoeveel van zijn alarmen echt waren. Een waarschuwing helpt alleen als er tijd is om te handelen."
          ],
          "example": {
            "kind": "worked",
            "text": "Een voedingsfabriek zet trillingssensoren op 20 compressoren en draait een jaar lang anomaliedetectie. Resultaat: 40 meldingen, waarvan 10 echte zich ontwikkelende storingen. Er waren in totaal 12 echte storingen, dus 2 werden gemist.\n\nStap 1, precisie: 10 van de 40 meldingen waren echt, dus 25%. Stap 2, detectiegraad: 10 van de 12 storingen werden gemarkeerd, dus 83%. Stap 3, waarde: elke gevangen storing voorkwam een ongeplande stop van zo’n 6 uur; elke valse melding kostte een monteur een uur controleren. Stap 4: 25% precisie is hier acceptabel, want controleren is goedkoop en een stop niet. Stap 5: stel pas bij om valse meldingen te verminderen als monteurs ze gaan negeren."
          },
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "start",
          "title": "Begin eenvoudig, plan de actie",
          "teach": [
            "Waar experts over discussiëren: een kant-en-klaar model van een leverancier kopen, of bouwen op je eigen data. Modellen van leveranciers kennen het type installatie; jouw data kennen jouw omstandigheden. Veel locaties beginnen met simpele trillings- en temperatuurgrenzen op de bottleneck, nog vóór enige AI.\n\nTypische fout: sensoren geplaatst, meldingen stromen, maar niemand heeft geregeld wie erop handelt. De scherpe vraag: “Als het markeert, wie kijkt dan, hoe snel, en hoeveel weken waarschuwing hebben we nodig?”"
          ],
          "why": [
            "Een waarschuwing heeft alleen waarde als iemand er op tijd iets mee doet. Simpele grenzen op de belangrijkste machine laten snel zien of alerts tot actie leiden, voordat een duur model wordt gekocht."
          ],
          "simpler": [
            "Een brandalarm in een gebouw zonder brandplan maakt alleen lawaai. Voor je een slim systeem plaatst, bepaal je wie gaat kijken, hoe snel, en hoeveel waarschuwingstijd je nodig hebt. Begin eenvoudig bij de belangrijkste machine en leer wat werkt."
          ],
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat de onderhoudsengineer zegt: “Een anomalie vertelt me dat het anders is. Niet dat het kapot is. Iemand moet nog steeds gaan kijken.”",
      "recall": [
        {
          "q": "Een model waarschuwt als een ventilator stuk dreigt te gaan. Dit kwartaal klopte elke waarschuwing, maar meerdere ventilatoren gingen stuk zonder dat het model iets zei. Hoe beoordeel je het model?",
          "options": [
            "Goed: als de waarschuwingen kloppen, vindt het ook de meeste storingen",
            "Half goed: je kunt een waarschuwing geloven, maar het mist storingen",
            "Half goed: het vindt de storingen, maar geeft te vaak vals alarm",
            "Slecht: de waarschuwingen kloppen niet en het mist ook storingen"
          ],
          "answer": "Half goed: je kunt een waarschuwing geloven, maar het mist storingen",
          "hint": "Kijk apart naar wat het model meldde en naar wat er kapotging.",
          "why": "Je kijkt naar twee dingen. Klopt een waarschuwing? Dat heet precisie, en die is goed. En welk deel van de echte storingen vindt het? Dat is de detectiegraad, en die is te laag. Een model dat bijna nooit iets zegt, heeft makkelijk gelijk. Vraag een leverancier dus om allebei."
        },
        {
          hint: 'Denk aan een nachtwaker die nog nooit een inbraak heeft gezien. Hoe merkt hij toch dat er iets niet klopt?',
          "q": "Een model kan leren wanneer een machine zich anders gedraagt dan gewoonlijk. Dat heet anomaliedetectie. Waarom past dat goed bij een fabriek waar bijna nooit iets kapotgaat?",
          "options": [
            "Het leert van een grote verzameling oude storingen",
            "Het leert van de vele uren waarin alles goed ging",
            "Het geeft de oorzaak van de storing erbij",
            "Het werkt pas met een digitale kopie van de machine"
          ],
          "answer": "Het leert van de vele uren waarin alles goed ging",
          "why": "Een model dat storingen moet herkennen, heeft veel storingen nodig om van te leren. Die zijn er hier niet. Gewone draaiuren zijn er wel volop. Het model leert daarvan en waarschuwt als iets afwijkt. Nadeel: het zegt niet wat er kapotgaat, dus een monteur moet nog gaan kijken."
        },
        {
          "q": "Een model ziet een lagerschade aankomen: over drie dagen gaat het lager stuk. Een nieuw lager heeft twee weken levertijd. Wat is hier het probleem?",
          "options": [
            "Het model is perfect en hoeft niet te veranderen",
            "De lagerschade moet nu direct worden hersteld",
            "Het model moet vaker opnieuw worden getraind op nieuwe lagerdata",
            "Te laat gewaarschuwd om de reparatie te plannen"
          ],
          "answer": "Te laat gewaarschuwd om de reparatie te plannen",
          "why": "Het model kan best gelijk hebben, maar je hebt er weinig aan: over drie dagen is het nieuwe lager er nog lang niet. De waarschuwing moet eerder komen dan de levertijd plus de tijd om de klus te plannen. Lukt dat niet, leg dan een reservelager op voorraad. Dan is drie dagen wel genoeg."
        },
        {
          "q": "Een sensor meet de trilling van een lager. Komt die boven een ingestelde grens, dan plant de monteur een nieuw lager in. Welke soort onderhoud is dit?",
          "options": [
            "Onderhoud op basis van de toestand",
            "Onderhoud op vaste momenten",
            "Onderhoud na een storing",
            "Het lager laten draaien tot het stukgaat"
          ],
          "answer": "Onderhoud op basis van de toestand",
          "why": "Er is nog niets kapot, dus het is geen onderhoud na een storing. De kalender speelt ook geen rol: de meting zegt dat het tijd is. Zo vervang je een lager niet te vroeg en meestal ook niet te laat, zolang de grens goed gekozen is."
        },
        {
          "q": "Een leverancier wil met een model voorspellen hoelang jullie twee compressoren nog meegaan. Die worden steeds op tijd gerepareerd en zijn nog nooit stukgegaan. Wat zeg je tegen hem? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "“Zo’n model moet vaak hebben gezien hoe het misgaat”",
            "“We hebben jaren data van normaal draaien, dus dat is genoeg”",
            "“Eén fabriek heeft daar meestal te weinig storingen voor”",
            "“Omdat we op tijd repareren, leert het model juist snel”",
            "“Met data van veel dezelfde compressoren kan het wel”"
          ],
          "answers": [
            "“Zo’n model moet vaak hebben gezien hoe het misgaat”",
            "“Eén fabriek heeft daar meestal te weinig storingen voor”",
            "“Met data van veel dezelfde compressoren kan het wel”"
          ],
          "why": "Om te leren hoelang iets nog meegaat, heeft het model voorbeelden nodig van machines die kapotgingen. Die hebben jullie niet, juist omdat jullie op tijd repareren. Met alleen normale data kan een model wel zien dát een compressor zich anders gedraagt. Dat heet anomaliedetectie en is een beter begin."
        },
        {
          "q": "Een fabriek hangt trillingssensoren aan twaalf tandwielkasten. Trilt er een anders dan gewoonlijk, dan gaat er een bericht uit. Niemand heeft afgesproken wie dat bericht bekijkt. Wat gebeurt er het waarschijnlijkst?",
          "options": [
            "De kasten gaan langer mee, omdat ze worden gemeten",
            "De berichten komen binnen, maar er wordt te laat iets gedaan",
            "Het systeem leert vanzelf wie het bericht moet krijgen",
            "De sensoren nemen de rondes van de monteurs over"
          ],
          "answer": "De berichten komen binnen, maar er wordt te laat iets gedaan",
          "why": "Iedereen denkt dat een ander kijkt. De kast gaat dan alsnog kapot, met het bericht ongelezen in een mailbox. Een sensor repareert niets: iemand moet gaan kijken, een onderdeel bestellen en de reparatie plannen. Spreek dat af voordat je sensoren ophangt."
        }
      ],
      "practice": [
        {
          "q": "Je kunt een machine op vier manieren onderhouden. Het verschil zit in het moment waarop je ingrijpt. Wanneer is dat bij elke manier?",
          "kind": "match",
          "pairs": [
            [
              "Reactief",
              "Als de machine kapotgaat"
            ],
            [
              "Preventief",
              "Op vaste intervallen"
            ],
            [
              "Toestandsafhankelijk",
              "Als een gemeten toestand een grens passeert"
            ],
            [
              "Voorspellend",
              "Als data en modellen een storing voorspellen"
            ]
          ],
          "why": "Hoe verder in het rijtje, hoe eerder je iets weet, maar ook hoe meer je moet meten. Voor een lamp is wachten tot hij kapotgaat prima. Voor een dure machine wil je een grens op bijvoorbeeld trilling. Voorspellen vraagt veel eerdere storingen om van te leren."
        }
      ],
      "situation": {
        "scene": "Een leverancier pitcht “voorspellend onderhoud op basis van AI” voor alle 60 motoren in een fabriek, met een dashboard van de resterende levensduur per motor. De fabriek heeft storingshistorie van maar een handvol motoren.",
        "ask": "Wat vraag je?",
        "model": "Hoe schat het model de resterende levensduur zonder onze storingshistorie: is het getraind op vergelijkbare motoren elders, en hoe is het getest? Wat zijn de detectiegraad en de precisie bij vergelijkbare locaties? Kunnen we beginnen met de kritieke motoren op de bottleneck, met toestandsgrenzen of anomaliedetectie, en afspreken wie een melding controleert en hoe snel? Na zes maanden beoordelen we het op vermeden stops.",
        "rubric": [
          "Vraagt waar de storingsdata vandaan komen",
          "Vraagt naar detectiegraad en precisie",
          "Stelt een gerichte start voor met een duidelijk opvolgproces"
        ]
      },
      "sayIt": "Leg een onderhoudsmanager in 60 seconden het verschil uit tussen anomaliedetectie en het voorspellen van de resterende levensduur.",
      "terms": [
        {
          "term": "Toestandsafhankelijk onderhoud",
          "def": "Onderhoud uitvoeren als een gemeten toestand, zoals trilling of temperatuur, een grens passeert."
        },
        {
          "term": "Voorspellend onderhoud",
          "def": "Met data en modellen voorspellen wanneer een storing zich ontwikkelt, zodat je de reparatie kunt plannen."
        },
        {
          "term": "Anomaliedetectie",
          "def": "Een ongesuperviseerde methode die normaal gedrag leert en data markeert die daarvan afwijken."
        },
        {
          "term": "Resterende levensduur",
          "def": "De geschatte tijd tot een installatie faalt; voorspellen vraagt veel voorbeelden van storingen."
        },
        {
          "term": "Detectiegraad",
          "def": "Het aandeel echte storingen dat een model op tijd markeerde."
        },
        {
          "term": "Precisie",
          "def": "Het aandeel meldingen van een model dat een echte storing bleek."
        }
      ]
    },
    {
      "id": "eng.industry40.vision",
      "gist": "Gebruik regelgebaseerde vision voor wat je kunt meten en AI voor uiterlijk; beoordeel elk systeem op escapes en onterechte afkeur, niet op nauwkeurigheid.",
      "figure": "eng.industry40.vision",
      "title": "Machine vision en AI-inspectie",
      "pre": [
        {
          "q": "Een camerasysteem keurt 2% van de delen af. Bij herkeuring blijkt het echte foutpercentage 0,3%. Wat zijn de meeste afgekeurde delen?",
          "options": [
            "Echte fouten die de camera vond",
            "Fouten die te klein zijn voor mensen",
            "Goede delen, onterecht afgekeurd",
            "Delen beschadigd in de afkeurgoot"
          ],
          "answer": "Goede delen, onterecht afgekeurd",
          "why": "Hoogstens 0,3 van de 2 procentpunt kunnen echte fouten zijn; de rest is onterechte afkeur."
        }
      ],
      "parts": [
        {
          "id": "kinds",
          "title": "Regels of deep learning",
          "teach": [
            "Regelgebaseerde vision gebruikt verlichting, optiek, een camera en vaste algoritmes die een engineer instelt: een diameter meten, checken of een onderdeel aanwezig is, een code lezen. Dat is nauwkeurig en uitlegbaar, en vraagt een stabiel product.\n\nAI-vision gebruikt deep learning, een vorm van gesuperviseerd leren: een neuraal netwerk leert van gelabelde voorbeeldbeelden en kan wisselende cosmetische fouten aan, zoals krassen op een gestructureerd oppervlak, waar vaste regels falen. Gebruik regels voor alles wat je kunt meten, en AI voor uiterlijk."
          ],
          "why": [
            "Een meting zoals een diameter heeft een duidelijk juist antwoord, dus een vaste regel doet het nauwkeurig en kan zichzelf verklaren. Cosmetische fouten variëren zonder nette regel, dus een model moet ze uit voorbeelden leren."
          ],
          "simpler": [
            "Een gat meten met een kaliber is als een liniaal gebruiken: het antwoord is duidelijk en je kunt het uitleggen. Beoordelen of een houtoppervlak er mooi uitziet is meer een kwestie van smaak: je kunt de regel niet opschrijven, je leert hem door veel voorbeelden te zien. Regels om te meten, leren voor het uiterlijk."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "limits",
          "title": "Wat een camera niet ziet",
          "teach": [
            "Vision ziet niet wat de camera niet ziet: verborgen vlakken, inwendige fouten, of gebreken kleiner dan de resolutie. Een gangbare vuistregel is dat een fout minstens zo’n drie pixels moet beslaan om hem betrouwbaar te vinden.\n\nVerlichting beslist meer dan software; mensen uit het vak zeggen dat de meeste visionprojecten op de verlichting stranden, niet op het algoritme."
          ],
          "why": [
            "Een camera legt alleen vast welk licht hem bereikt. Is de zijde verborgen, is de fout kleiner dan een pixel, of verbergt het licht hem, dan komt de informatie nooit in het beeld, en geen software haalt haar terug."
          ],
          "simpler": [
            "Denk aan een foto van een munt in een donkere kamer. Hoe slim de foto-app ook is, hij kan niet laten zien wat de camera nooit ontving. Goed licht, een vrij zicht en een groot genoeg gebrek komen eerst; de software komt daarna."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "errors",
          "title": "Twee fouten, één drempel",
          "teach": [
            "Er zijn twee soorten fouten. Onterechte afkeur gooit een goed deel weg en kost geld. Een escape laat een fout deel door en kost de klant. Schuif je de drempel (threshold), de score waarboven een deel wordt afgekeurd, dan ruil je de ene fout tegen de andere.\n\nZijn fouten zeldzaam, dan is zelfs bij een goed systeem het meeste afgekeurde goed: bij 0,5% fouten, 99% detectie en 1% onterechte afkeur is ongeveer tweederde van de afgekeurde delen goed."
          ],
          "why": [
            "Goede stuks zijn veel talrijker dan slechte, dus zelfs een klein aandeel onterechte afkeur daaronder is een groot getal naast de weinige echte fouten die je vangt. De drempel schuift tussen onterecht afkeuren en onterecht doorlaten."
          ],
          "simpler": [
            "Een metaaldetector op een luchthaven piept bij veel onschuldige dingen, omdat bijna elke reiziger geen wapen draagt. Dus de meeste alarmen zijn vals alarm, ook al is het apparaat goed. Maak je hem minder gevoelig, dan zijn er minder valse alarmen, maar een echt wapen kan erdoor glippen."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "training",
          "title": "Trainingsdata en labels",
          "teach": [
            "AI heeft trainingsdata nodig: beelden van elk fouttype, met de normale variatie in materiaal en licht. Labelen, elk beeld markeren als goed of als een bepaald fouttype, is traag werk. Keurders zijn het bij twijfelgevallen vaak oneens, en het model leert die onenigheid mee.\n\nZeldzame fouten leveren weinig beelden op, en na nieuw materiaal of een nieuwe leverancier kan de prestatie wegdrijven: het model krijgt beelden die anders zijn dan zijn trainingsset."
          ],
          "why": [
            "Het model kopieert de labels die het te zien krijgt, inclusief de onenigheid van de inspecteurs. Het herkent alleen wat de trainingsbeelden bevatten, dus zeldzame fouten en nieuwe materialen vallen buiten wat het leerde."
          ],
          "simpler": [
            "Een nieuwe collega leert van de voorbeelden die je laat zien. Wijzen twee ervaren collega’s hetzelfde stuk aan en zeggen ze iets anders, dan leert de nieuwe collega de verwarring. Wordt een bepaalde fout nooit getoond, dan herkent die collega de fout niet als hij komt."
          ],
          "ask": [
            "r5"
          ]
        },
        {
          "id": "shadow",
          "title": "Shadow mode",
          "teach": [
            "Voordat je een systeem vertrouwt, laat je het in shadow mode draaien: het beoordeelt echte productie naast de huidige inspectie, maar niemand handelt op zijn oordeel. Vergelijk die twee wekenlang, over partijen en diensten heen.\n\nDe vraag die een zwakke claim blootlegt: “Wat zijn het escape-percentage en het percentage onterechte afkeur, gemeten op een blinde set van onze eigen bekende goede en foute delen?”"
          ],
          "why": [
            "Het systeem wordt vergeleken met de huidige inspectie op echte productie voor iemand ervan afhangt. Fouten kosten dan niets, en weken data over batches laten de echte escape- en onterechte-afkeurpercentages zien."
          ],
          "simpler": [
            "Een nieuwe piloot vliegt met een instructeur naast zich voor hij alleen vliegt. De leerling neemt zelf beslissingen, maar de instructeur houdt de knuppel vast. Shadow mode laat de camera echte stukken beoordelen terwijl de inspecteurs de leiding houden, tot je zijn staat van dienst vertrouwt."
          ],
          "example": {
            "kind": "faded",
            "text": "Een leverancier demonstreert bij je klant een AI-inspectiesysteem voor gelakte panelen. Op de slide staat “99,5% nauwkeurigheid”. Het foutpercentage van de klant is ongeveer 1%. De demo gebruikte 400 beelden die de leverancier vorige maand bij een bezoek zelf uitkoos.\n\nDe plantmanager wil de order tekenen en twee van de drie keurders op de lakstraat weghalen.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Laat zien dat nauwkeurigheid weinig zegt bij 1% fouten: een systeem dat elk paneel goedkeurt, is al 99% nauwkeurig. Vraag om twee aparte getallen: welk deel van de echte fouten hij vangt, en welk deel van de goede panelen hij afkeurt.\n\nLaat die meten op een blinde set van je eigen panelen, met elk fouttype uit je foutencatalogus, gelabeld door keurders die het eerst eens zijn geworden over de twijfelgevallen. Laat het systeem daarna een aantal weken in shadow mode naast de keurders draaien, over verschillende materiaalpartijen en diensten. Beslis pas daarna over de bezetting, met het escape-percentage op tafel."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Negenennegentig procent nauwkeurigheid zegt niks als één procent van de delen fout is. Geef me het escape-percentage.”",
      "recall": [
        {
          "q": "Een lijn heeft 0,5% fouten. De camera vangt bijna elke fout en keurt 1% van de goede stuks onterecht af. Wat geldt voor de stuks die hij afkeurt?",
          "why": "Bij 0,5% fouten is 1% van de vele goede stuks meer dan de weinige gevangen fouten: zo’n twee derde van de afgekeurde stuks is goed. Daarom vraag je om beide foutpercentages.",
          "options": [
            "De meeste zijn echte fouten, want de camera is goed in het vinden van fouten",
            "De meeste zijn goede stuks, want goede stuks zijn veel talrijker dan slechte",
            "Ongeveer de helft is goed en de helft is een echte fout",
            "Het zijn echte fouten zodra de drempel goed is ingesteld"
          ],
          "answer": "De meeste zijn goede stuks, want goede stuks zijn veel talrijker dan slechte"
        },
        {
          hint: 'Vaste regels werken als je goed en fout precies kunt opschrijven. Bij welke taak lukt dat?',
          "q": "Een camera kan producten controleren met vaste regels, of met AI die van voorbeeldbeelden leert. Welke taak past beter bij vaste regels?",
          "options": [
            "Checken of een boringdiameter binnen de tolerantie valt",
            "Onregelmatige krassen vinden op geborsteld staal",
            "Beoordelen of het uiterlijk van een houtnerf mooi genoeg is",
            "Vreemde vlekken vinden op rollen geweven textiel"
          ],
          "answer": "Checken of een boringdiameter binnen de tolerantie valt",
          "why": "Meetbare kenmerken met duidelijke grenzen zijn precies wat vaste regels nauwkeurig en uitlegbaar doen."
        },
        {
          "q": "Van elke 100 producten is er bij jullie ongeveer één fout. Een leverancier zegt trots dat zijn inspectiecamera “99% van de producten goed beoordeelt”. Waarom zegt dat getal weinig?",
          "options": [
            "Het is zonder speciale software niet na te rekenen",
            "Het telt onterecht afgekeurde producten niet mee als fout",
            "Het gaat over de afgekeurde producten, niet over de goede",
            "Een camera die elk product goedkeurt, haalt ook 99%"
          ],
          "answer": "Een camera die elk product goedkeurt, haalt ook 99%",
          "why": "Keurt de camera alles goed, dan heeft hij het bij 99 van de 100 bij het rechte eind en mist hij toch de enige fout. Vraag daarom naar twee getallen: hoeveel foute producten glippen erdoor, en hoeveel goede producten gooit hij weg? Een stempel met “goedgekeurd” scoort net zo hoog, en kost een stuk minder."
        },
        {
          hint: 'Je wilt het op de echte lijn proberen, maar vertrouwt het nog niet. Wat vraagt elk van die twee van de opstelling?',
          "q": "Een leverancier wil zijn camera-inspectie eerst in “shadow mode” op de lijn laten draaien. Wat doet het systeem in die periode?",
          "options": [
            "Het draait ’s nachts als test, als de lijn langzaam loopt",
            "Het beoordeelt echte delen, maar niemand handelt erop",
            "Het beoordeelt foto’s van oude delen op een aparte testcomputer",
            "Het beoordeelt de delen die keurders al hebben afgekeurd"
          ],
          "answer": "Het beoordeelt echte delen, maar niemand handelt erop",
          "why": "De keurders beslissen nog zoals altijd, en het systeem schrijft alleen op wat het zou doen. Zo zie je op echte producten waar het afwijkt, zonder dat een fout naar de klant gaat. Oude foto’s zijn makkelijker, maar missen het licht, het stof en de snelheid van de lijn."
        },
        {
          "q": "Een visionsysteem keurt producten met een camera. Welke van deze zijn beperkingen ervan? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het kan de verborgen zijde van een stuk niet zien",
            "Een beter algoritme maakt onstabiel licht goed",
            "Een gebrek kleiner dan de resolutie kan gemist worden",
            "Inwendige fouten worden zichtbaar als het algoritme goed genoeg is",
            "Slecht licht kan een project meer breken dan de software"
          ],
          "answers": [
            "Het kan de verborgen zijde van een stuk niet zien",
            "Een gebrek kleiner dan de resolutie kan gemist worden",
            "Slecht licht kan een project meer breken dan de software"
          ],
          "why": "De camera legt alleen vast wat hem bereikt: verborgen zijden, gebreken onder ongeveer drie pixels en slecht licht verliezen informatie voordat software begint."
        },
        {
          "q": "Een AI-camera leerde van foto’s die keurders als goed of fout hadden gemarkeerd. Op de lijn mist hij nu fouten. Wat kan de oorzaak zijn? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Van een zeldzame fout waren er maar een paar foto’s",
            "Op de foto’s zat veel verschil in licht en materiaal",
            "De keurders waren het vaak oneens over twijfelgevallen",
            "De keurders spraken vooraf af wat ze fout noemen",
            "Er komt nu materiaal van een nieuwe leverancier"
          ],
          "answers": [
            "Van een zeldzame fout waren er maar een paar foto’s",
            "De keurders waren het vaak oneens over twijfelgevallen",
            "Er komt nu materiaal van een nieuwe leverancier"
          ],
          "why": "Het model doet na wat het heeft gezien. Een fout die het bijna nooit zag, herkent het slecht. Noemt de ene keurder een kras goed en de andere fout, dan leert het allebei. Nieuw materiaal kent het niet. Verschil in licht op de foto’s en goede afspraken maken het juist sterker."
        }
      ],
      "practice": [
        {
          "q": "Bij inspectie met camera’s hoor je deze termen. Wat betekent elke?",
          "kind": "match",
          "pairs": [
            [
              "Onterechte afkeur",
              "Een goed stuk weggooien"
            ],
            [
              "Escape",
              "Een slecht stuk doorlaten"
            ],
            [
              "Labelen",
              "Elk beeld markeren als goed of als een specifieke fout"
            ],
            [
              "Shadow mode",
              "Echte productie beoordelen zonder dat iemand op de uitkomst handelt"
            ]
          ],
          "why": "De twee fouten kosten iets anders: een goed stuk weggooien kost materiaal, een slecht stuk doorlaten kost een klacht. Zet je de camera strenger, dan krijg je minder van het ene en meer van het andere. Hoe goed hij is, hangt af van het labelen; of je hem durft te vertrouwen, zie je in shadow mode."
        }
      ],
      "situation": {
        "scene": "Je zit in het kwaliteitsoverleg bij een klant. De sponsor wil vier visuele keurders bij de eindcontrole vervangen door een AI-camera, en vraagt jou om de business case te helpen schrijven.",
        "ask": "Wat vraag je voordat je gaat schrijven?",
        "model": "Welke fouten vangen de keurders nu, en kan de camera die allemaal zien, ook die op verborgen vlakken? Welk escape-percentage accepteren onze klanten, en hoeveel onterechte afkeur kunnen we ons veroorloven? Laten we beide als eis in de business case zetten en ze in shadow mode op onze eigen delen testen. Daarna kunnen we het hebben over hoeveel keurders we nog nodig hebben, misschien om de afkeur na te kijken.",
        "rubric": [
          "Vraagt welke fouten er zijn en of de camera ze kan zien",
          "Vraagt escape-percentage en onterechte afkeur als eisen",
          "Stelt voor eerst op eigen delen te testen, bijvoorbeeld in shadow mode, voordat er mensen weg gaan"
        ]
      },
      "sayIt": "Leg een plantmanager in 60 seconden uit waarom een visionsysteem met 99% nauwkeurigheid toch nutteloos kan zijn.",
      "terms": [
        {
          "term": "Regelgebaseerde vision",
          "def": "Camera-inspectie met vaste algoritmes die een engineer instelt, zoals een diameter meten of een code lezen."
        },
        {
          "term": "Deep learning",
          "def": "AI waarbij een neuraal netwerk leert van veel gelabelde voorbeelden; in vision gebruikt voor wisselende cosmetische fouten."
        },
        {
          "term": "Onterechte afkeur",
          "def": "Een goed deel dat het inspectiesysteem ten onrechte afkeurt."
        },
        {
          "term": "Escape",
          "def": "Een fout deel dat het inspectiesysteem ten onrechte doorlaat; ook wel false accept."
        },
        {
          "term": "Labelen",
          "def": "Trainingsbeelden markeren als goed of als een bepaald fouttype, zodat een AI-model ervan kan leren."
        },
        {
          "term": "Shadow mode",
          "def": "Een nieuw systeem naast het huidige proces laten draaien zonder op zijn oordeel te handelen, om de resultaten te vergelijken."
        }
      ]
    },
    {
      "id": "eng.industry40.twin",
      "gist": "Een simulatie is pas bruikbaar als er een beslissing van afhangt en ze tegen de huidige lijn gevalideerd is; één run bewijst niets.",
      "title": "Digital twins en simulatie",
      "pre": [
        {
          "q": "Een spreadsheet zegt dat een nieuwe lijn van twee machines achter elkaar, elk 90% beschikbaar, de outputdoelstelling haalt. Wat laat een simulatie met echte storingen meestal zien?",
          "options": [
            "Dezelfde output als de spreadsheet, op hooguit een procent na",
            "Lager, omdat stops van de ene machine de andere stilleggen",
            "Hogere output, omdat storingen tegen elkaar wegvallen",
            "Niets bruikbaars, want storingen zijn willekeurig"
          ],
          "answer": "Lager, omdat stops van de ene machine de andere stilleggen",
          "why": "Valt machine 1 uit, dan krijgt machine 2 niets aangevoerd. Valt machine 2 uit, dan kan machine 1 zijn stukken niet kwijt. De lijn draait dus alleen als ze het allebei doen: ongeveer 0,9 × 0,9, zo’n 81% van de tijd. Wat ruimte ertussen om stukken te bewaren vangt een deel op."
        }
      ],
      "parts": [
        {
          "id": "kinds",
          "title": "Veel soorten digital twin",
          "model": { "id": "eng.industry40.twin.kinds", "after": 0 },
          "teach": [
            "“Digital twin” dekt verschillende dingen: een 3D-CAD-model, het ontwerp op het scherm; virtuele inbedrijfstelling, PLC-code testen op een gesimuleerde machine voordat die gebouwd is; discrete-event-simulatie (DES) van materiaalstroom; een fysisch model; of een live model met realtime data.\n\nStrikt genomen blijft een twin gekoppeld aan live data van de echte lijn; zonder die koppeling is een simulatie een model, vaak het begin van een twin.\n\nVraag welke bedoeld wordt. De meeste twins zijn gebouwd uit natuurkunde of stroomlogica, niet geleerd uit data."
          ],
          "why": [
            "Het woord twin wordt gebruikt voor elk computermodel van een machine of lijn. Modellen verschillen in wat ze nabootsen en welke vraag ze kunnen beantwoorden, dus je kunt er geen beoordelen tot je weet welke soort het is."
          ],
          "simpler": [
            "Het woord voertuig kan een fiets, een auto of een vliegtuig betekenen. Je moet weten welke, voor je kunt zeggen of het bij je reis past. Digital twin is zo’n woord: een tekening, een test van de besturingssoftware, een stroommodel of een live model, elk goed voor iets anders."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "des",
          "title": "Wanneer simulatie wint van een spreadsheet",
          "teach": [
            "DES helpt als variatie en interactie ertoe doen: storingen, omstellingen, buffers, gedeelde operators of AGV’s (automatisch geleide voertuigen), productmix. Een spreadsheet rekent met gemiddelden en mist blokkeren (een machine kan zijn deel niet kwijt) en leeglopen (hij wacht op delen).\n\nTwee machines achter elkaar zonder buffer, met 90% en 85% beschikbaarheid, geven ongeveer 0,90 × 0,85 = 76,5% (een gangbare benadering). Een buffer wint een deel terug; het model vertelt hoe groot die moet zijn."
          ],
          "why": [
            "Gemiddelden verbergen hoe machines elkaar beïnvloeden. Stopt de ene machine, dan verhongert de volgende of wordt de vorige geblokkeerd, en die kettingeffecten zie je niet in een spreadsheet van gemiddelden."
          ],
          "simpler": [
            "Denk aan twee kassières achter elkaar in een supermarkt. Is de eerste traag, dan wacht de tweede zonder iets te scannen; stopt de tweede, dan loopt de rij terug tot bij de eerste. De gemiddelde snelheid van elke kassière verbergt dat. Een simulatie speelt de rij uit, met pauzes en drukte."
          ],
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "valid",
          "title": "Validatie",
          "teach": [
            "Validatie betekent nagaan of het model de huidige werkelijkheid nabootst, voordat je zijn antwoorden over morgen vertrouwt.\n\nBouw eerst de huidige lijn en check dat die de output van vandaag binnen een paar procent geeft. Voed het met echte verdelingen van cyclustijden en storingen, niet met gemiddelden: een machine die gemiddeld 30 seconden doet maar soms 90, gedraagt zich heel anders dan een die altijd 30 doet."
          ],
          "why": [
            "Een model dat de lijn van vandaag niet kan nabootsen heeft geen recht te voorspellen wat morgen gebeurt. Echte spreiding in cyclustijd telt, want een machine die soms erg traag is gedraagt zich anders dan een gestage met hetzelfde gemiddelde."
          ],
          "simpler": [
            "Voor je een weermodel voor volgende week vertrouwt, controleer je of het vorige week had voorspeld. Een model dat die controle niet haalt, kun je niet vertrouwen met een wat-als. Bouw voor de lijn eerst de situatie van vandaag en kijk of die de output van vandaag maakt."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "reps",
          "title": "Replicaties en bandbreedtes",
          "teach": [
            "Een simulatie met willekeurige storingen geeft elke run een ander antwoord. Eén replicatie is zo’n run; draai er veel, vaak 10 tot 30 of meer, want één run bewijst niets, en rapporteer de spreiding.\n\n“Tussen 940 en 1.080 stuks per dienst” is eerlijker dan “1.010”. Een directie die één getal hoort, behandelt het als een belofte."
          ],
          "why": [
            "Toevallige storingen maken elke run anders, zoals bij dobbelstenen gooien. Eén worp zegt weinig over de kansen; veel worpen tonen het bereik. Eén getal uit één run verbergt die spreiding."
          ],
          "simpler": [
            "Gooi je een dobbelsteen één keer en krijg je een zes, dan kun je niet zeggen wat de gemiddelde worp is. Je gooit vaak en kijkt naar het bereik. Een simulatierun is één worp. Meld het bereik, tussen een laag en een hoog getal, niet één gelukkige waarde."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "toy",
          "title": "Wanneer een model speelgoed is",
          "teach": [
            "Een model is speelgoed als er geen beslissing van afhangt, als een spreadsheet het antwoord al geeft, als de data om het te voeden niet bestaan, of als het een mooie 3D-animatie is die niemand bijwerkt. Een stroommodel kost vaak weken; een live twin maanden plus doorlopend onderhoud.\n\nDe vraag die speelgoed blootlegt: “Welke beslissing gaat dit model veranderen, en hoe heb je het tegen de huidige lijn gevalideerd?”"
          ],
          "why": [
            "Een model kost tijd om te bouwen en bij te houden. Het verdient zich alleen terug als zijn antwoord een beslissing verandert, als een spreadsheet dat antwoord niet kan geven, en als de data om het te voeden bestaan."
          ],
          "simpler": [
            "Een prachtige maquette van een huis is leuk om te zien. Hij is alleen nuttig als hij je helpt iets te beslissen, zoals waar de trap komt. Een digitaal model werkt zo: vraag eerst welke beslissing het gaat veranderen."
          ],
          "example": {
            "kind": "faded",
            "text": "Een klant plant een robotcel van €2 miljoen. De integrator laat een simulatie zien met een vloeiende 3D-animatie: 1.200 stuks per dienst, ruim boven de 1.000 die nodig zijn.\n\nJe vraagt naar de aannames. Het model heeft geen storingen, een vaste cyclustijd, geen omstellingen, en AGV’s die het materiaal altijd op tijd brengen. De integrator noemt dat “standaard voor een conceptstudie”.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Vraag om een tweede run met de werkelijkheid erin: storingsdata (MTBF en MTTR, de gemiddelde tijd tussen storingen en de gemiddelde hersteltijd) van robots en opspanningen, spreiding in cyclustijd, de echte productmix en omstellingen, en vertraging van de AGV’s. Vraag om veel replicaties en een bandbreedte van de output, niet één getal. Laat de modelleur de aanpak waar mogelijk eerst valideren op een bestaande cel.\n\nReken erop dat de output zakt, misschien onder de 1.000. Gebruik het model daarna waar het goed in is: de buffergrootte, het aantal AGV’s of een tweede grijper bepalen, voordat het geld is uitgegeven."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Mooie animatie. Heeft iemand hem al gedraaid met de echte storingsdata?”",
      "recall": [
        {
          "q": "Een simulatie van een verpakkingshal laat zien dat de kartonneermachine steeds weer stilstaat, terwijl de band naar de dozeninpakker vol pakjes ligt. Wat concludeer je?",
          "options": [
            "De kartonneermachine krijgt niets, dus kijk wat de dozeninpakker ophoudt",
            "De kartonneermachine krijgt niets, dus kijk naar de aanvoer van vlak karton",
            "De kartonneermachine is geblokkeerd, dus kijk wat er eerder in de lijn misgaat",
            "De kartonneermachine is geblokkeerd, dus kijk wat de dozeninpakker ophoudt"
          ],
          "answer": "De kartonneermachine is geblokkeerd, dus kijk wat de dozeninpakker ophoudt",
          "hint": "Kijk wat er vóór en na de machine gebeurt.",
          "why": "Een volle band na de kartonneermachine betekent dat hij zijn pakjes niet kwijt kan: hij is geblokkeerd, en de oorzaak ligt verderop, hier bij de dozeninpakker. Een machine die niets aangevoerd krijgt is het omgekeerde geval: die wacht omdat er niets aankomt."
        },
        {
          hint: 'Een spreadsheet rekent met gemiddelden. Wanneer doet de werkelijkheid iets heel anders dan het gemiddelde?',
          "q": "Een spreadsheet rekent met gemiddelden. Een simulatie speelt een lijn stuk voor stuk na, met storingen en wachtrijen. Dat kost weken extra werk. Van deze vier lijnen zijn goede data. Bij welke is de simulatie dat werk het meest waard?",
          "options": [
            "Eén machine met een vaste snelheid die vaak stilvalt",
            "Vier machines met zoveel voorraad ertussen dat ze zelden wachten",
            "Vier machines met weinig ruimte ertussen die vaak stilvallen",
            "Vier machines met weinig ruimte ertussen die zelden stilvallen"
          ],
          "answer": "Vier machines met weinig ruimte ertussen die vaak stilvallen",
          "why": "Valt hier één machine stil, dan loopt de ruimte ervoor vol en stopt ook de vorige. Zo’n kettingreactie verdwijnt in een gemiddelde. Bij één machine, bij grote voorraden of bij zeldzame storingen komt de spreadsheet dicht genoeg in de buurt. Storingen alleen zijn dus niet genoeg: ze moeten elkaar raken."
        },
        {
          "q": "Een team bouwde jullie lijn na in een simulatie, om te voorspellen wat een extra machine oplevert. De aannames zijn al met de operators doorgenomen. Wat doe je voordat je de voorspelling gelooft?",
          "options": [
            "De huidige lijn laten naspelen en met de echte productie vergelijken",
            "De nieuwe lijn dertig keer laten draaien en de spreiding bekijken",
            "De nieuwe lijn laten narekenen met gemiddelden in een spreadsheet",
            "De makers vragen bij welke andere lijnen hun model goed voorspelde"
          ],
          "answer": "De huidige lijn laten naspelen en met de echte productie vergelijken",
          "why": "Van de huidige lijn weet je de uitkomst al. Komt het model daar binnen een paar procent op uit, dan mag je het iets nieuws vragen. Vaak draaien is ook nodig, maar dat toont de spreiding van het model, niet of het op jullie lijn lijkt. Een ander model zegt evenmin iets over dit model."
        },
        {
          hint: 'Wat is er nu al klaar, en waar is de klant bang voor?',
          "q": "Een nieuwe lijn staat over twee maanden in de hal. Het besturingsprogramma is al af. De klant is bang dat de machines bij de opstart in de verkeerde volgorde bewegen. Welk gebruik van een computermodel helpt nu het meest?",
          "options": [
            "De productie naspelen met storingen en voorraden ertussen",
            "De meetwaarden van sensoren live naast het model leggen",
            "De machines in 3D in de hal zetten om de ruimte te meten",
            "De besturing alvast een nagebootste lijn laten bedienen"
          ],
          "answer": "De besturing alvast een nagebootste lijn laten bedienen",
          "why": "Dit heet virtuele inbedrijfstelling: beweegt er iets te vroeg, dan zie je dat op het scherm en niet als botsing in de hal. Testen op de echte lijn blijft nodig. De productie naspelen past bij de vraag hoeveel de lijn haalt. Live meetwaarden zijn er pas als de lijn draait."
        },
        {
          "q": "Je laat de computer een nieuwe lijn nabootsen, met storingen op willekeurige momenten. De directie wil weten hoeveel stuks de lijn per dag gaat maken. Wat klopt? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Draai je de simulatie één keer, dan zie je één mogelijke uitkomst",
            "Eén keer draaien is genoeg als je een hele week nabootst",
            "Draai je hem tien tot dertig keer, dan zie je de spreiding",
            "Noem je één getal, dan ziet de directie het als een ruwe schatting",
            "“400 tot 460 stuks” is eerlijker dan “430 stuks”"
          ],
          "answers": [
            "Draai je de simulatie één keer, dan zie je één mogelijke uitkomst",
            "Draai je hem tien tot dertig keer, dan zie je de spreiding",
            "“400 tot 460 stuks” is eerlijker dan “430 stuks”"
          ],
          "why": "Door de storingen op willekeurige momenten geeft elke keer een ander aantal, ook als je een hele week nabootst. Pas na veel keren (replicaties) zie je hoe ver die uiteenlopen, en dat bereik meld je. Een directie die één getal hoort, ziet het als een belofte."
        },
        {
          "q": "Een klant wil een 3D-model van zijn fabriek dat live meebeweegt. Het geld is er en de sensoren hangen er al. Wat vraag je hem het eerst?",
          "options": [
            "Welk deel van de fabriek hij het eerst in beeld wil",
            "Welke keuze hij er beter mee gaat maken",
            "Of de sensoren vaak genoeg een meting sturen",
            "Wie het model na de bouw gaat bijhouden"
          ],
          "answer": "Welke keuze hij er beter mee gaat maken",
          "why": "Zo’n model kost maanden werk en daarna onderhoud. Weet je dat het bijvoorbeeld moet helpen kiezen waar een extra machine komt, dan bouw je alleen dat stuk, en vaak is iets eenvoudigers genoeg. Zonder beslissing kijkt iedereen er één keer naar en dan niet meer."
        }
      ],
      "practice": [
        {
          "q": "Een digital twin is een kopie van een machine of fabriek in de computer. Leveranciers gebruiken die naam voor vier heel verschillende dingen. Wat krijg je bij elk?",
          "kind": "match",
          "pairs": [
            [
              "3D CAD-model",
              "Een tekening die laat zien hoe iets eruitziet"
            ],
            [
              "Virtuele inbedrijfstelling",
              "Een nagebootste machine om de besturing vooraf op te testen"
            ],
            [
              "Discrete-event-simulatie",
              "Een nagespeelde productie met storingen en voorraden"
            ],
            [
              "Live twin",
              "Een model dat steeds nieuwe meetwaarden uit de fabriek krijgt"
            ]
          ],
          "why": "Leveranciers noemen al deze dingen “digital twin”. Vraag daarom wat het doet. Een CAD-model laat alleen zien hoe iets eruitziet. Met een gesimuleerde machine vind je fouten in de besturing. Een simulatie van de stroom voorspelt de output. Alleen een live twin weet hoe het er op dit moment voor staat."
        }
      ],
      "situation": {
        "scene": "Je bent bij een netbeheerder. Een softwareleverancier pitcht een “digital twin van het laagspanningsnet” bij het assetmanagementteam. De demo toont een kleurrijke kaart met live belasting per straat.",
        "ask": "Wat vraag je?",
        "model": "Welke beslissing moet deze twin ondersteunen: waar we eerst verzwaren, of hoe we met congestie omgaan? Welke data voeden hem: hoe compleet zijn onze LS-netgegevens, en weten we op welke fase elke klant zit? Hoe heeft de leverancier het model gevalideerd tegen gemeten belasting in een gebied dat we goed kennen? Pas dan kunnen we zeggen of de kaart een beslisinstrument is of een mooi plaatje.",
        "rubric": [
          "Vraagt welke beslissing de twin moet ondersteunen",
          "Zet vraagtekens bij de volledigheid van de invoerdata",
          "Vraagt hoe het model tegen metingen is gevalideerd"
        ]
      },
      "sayIt": "Leg een sponsor in 60 seconden uit wanneer een simulatiemodel het geld waard is en wanneer het speelgoed is.",
      "terms": [
        {
          "term": "Digital twin",
          "def": "Een digitaal model van een fysieke asset of een proces; de term dekt alles van CAD tot een live gevoed model."
        },
        {
          "term": "Virtuele inbedrijfstelling",
          "def": "Besturingssoftware testen tegen een gesimuleerde machine voordat de echte geïnstalleerd is."
        },
        {
          "term": "Discrete-event-simulatie",
          "def": "DES: een model dat van gebeurtenis naar gebeurtenis springt, zoals aankomsten en storingen, om stroom, wachtrijen en output te laten zien."
        },
        {
          "term": "Validatie",
          "def": "Nagaan of een model de gemeten werkelijkheid van nu nabootst, voordat je zijn wat-als-antwoorden vertrouwt."
        },
        {
          "term": "Replicatie",
          "def": "Eén run van een simulatie met toeval; je hebt er veel nodig om de spreiding te zien."
        }
      ]
    }
  ]
};
