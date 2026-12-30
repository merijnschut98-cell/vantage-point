// eng.cyber (NL): Cybersecurity, in 4 onderwerpen × 4 niveaus: de basis, OT-beveiliging met IEC 62443, de regels (NIS2 en de Cyberbeveiligingswet) en incidentrespons.
export default {
  "lessons": [
    {
      "id": "eng.cyber.cia",
      "gist": "Beveiliging beschermt vertrouwelijkheid, integriteit en beschikbaarheid; in de fabriek gaan beschikbaarheid en veiligheid voor, met integriteit vlak daarachter.",
      "title": "Vertrouwelijkheid, integriteit en beschikbaarheid",
      "pre": [
        {
          "q": "Iemand verandert ongemerkt de temperatuurinstelling van een spuitgietmachine van 230 naar 260 °C. Er lekt niets uit en de machine blijft draaien. Wat is hier vooral geraakt?",
          "options": [
            "De integriteit: de instelling klopt niet meer",
            "De beschikbaarheid van de machine voor de productie",
            "De vertrouwelijkheid van de procesgegevens van de machine",
            "Niets, zolang de machine gewoon blijft produceren"
          ],
          "answer": "De integriteit: de instelling klopt niet meer",
          "why": "Integriteit betekent dat gegevens en instellingen kloppen en niet ongemerkt veranderd zijn. De machine draait wel, maar maakt nu misschien afkeur, of erger."
        }
      ],
      "parts": [
        {
          "id": "triad",
          "title": "Drie eigenschappen",
          "teach": [
            "Beveiliging draait om drie dingen, samen de CIA-driehoek (CIA triad). Vertrouwelijkheid (confidentiality): alleen wie het mag, kan het zien, zoals recepturen, tekeningen en klantprijzen. Integriteit (integrity): gegevens en instellingen kloppen en zijn niet ongemerkt veranderd, zoals een PLC-programma (de software die een machine bestuurt) of een receptuur. Beschikbaarheid (availability): systemen werken als je ze nodig hebt, zoals het MES (het systeem dat orders op de vloer volgt) en de lijn zelf."
          ],
          "why": [
            "Een systeem kan op drie manieren falen: anderen zien wat ze niet mogen zien, de inhoud wordt veranderd, of het houdt op met werken. Elke manier vraagt een andere verdediging, dus houdt beveiliging ze uit elkaar."
          ],
          "simpler": [
            "Denk aan een dagboek op je bureau. Vertrouwelijkheid is dat alleen jij het leest. Integriteit is dat niemand stiekem een bladzijde heeft herschreven. Beschikbaarheid is dat het dagboek er ligt en opengaat als jij erin wilt schrijven. Op elk van die punten kan het misgaan."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "priority",
          "model": { "id": "eng.cyber.cia.priority", "after": 0 },
          "title": "Wat telt in een fabriek",
          "teach": [
            "Op kantoor staat vertrouwelijkheid vaak voorop. In de fabriek gaan beschikbaarheid en veiligheid voor, met integriteit vlak daarachter: een stilstaande of verkeerd sturende machine kost productie en soms veiligheid. Daarom staat het OT-netwerk (het aparte netwerk voor machines en hun besturing, operationele technologie) los van het kantoornetwerk.\n\nRansomware (software die bestanden versleutelt voor losgeld) raakt de beschikbaarheid. Een gemanipuleerd recept raakt de integriteit. Uitgelekte tekeningen raken de vertrouwelijkheid."
          ],
          "why": [
            "Op kantoor kost een lek vooral reputatie, dus geheimhouding gaat voor. In een fabriek kosten stilstaande of verkeerd sturende machines direct productie en kunnen ze mensen schaden, dus werken en kloppen gaan voor."
          ],
          "simpler": [
            "Denk aan een concertzaal tijdens de voorstelling. Of de prijslijst van de kaartjes geheim blijft, doet er dan weinig toe. Wat telt is dat de lichten blijven branden en dat het decor goed vastzit. In een fabriek werkt het zo: doorlopen en kloppen gaan voor geheimhouding."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "words",
          "title": "Dreiging, zwakke plek, risico",
          "teach": [
            "Drie woorden die beveiligers steeds gebruiken. Een dreiging (threat) is wie of wat schade kan doen: een criminele groep met ransomware, maar ook een stroomstoring. Een kwetsbaarheid (vulnerability) is een zwakke plek waar die dreiging doorheen kan: een server zonder updates, een gedeeld wachtwoord. Risico (risk) is de kans dat het misgaat maal de schade als het gebeurt.\n\nZonder kwetsbaarheid komt een dreiging niet binnen; daarom gaat veel beveiligingswerk over zwakke plekken dichten."
          ],
          "why": [
            "Schade heeft een bron en een weg naar binnen nodig. Is de zwakke plek dicht, dan heeft de dreiging niets om te gebruiken, dus dichten verlaagt het risico. Risico weegt hoe waarschijnlijk een treffer is tegen wat die kost."
          ],
          "simpler": [
            "Denk aan een tent in de regen. De regen is de dreiging: die valt, of je dat nu wilt of niet. Een scheur in het tentdoek is de zwakke plek. De doorweekte slaapzak is de schade. Naai de scheur dicht en dezelfde regen doet nauwelijks kwaad."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "expected",
          "title": "Risico als bedrag",
          "teach": [
            "Met risico kun je rekenen. Stel: de kans op een ransomware-aanval die de fabriek stillegt is 10% per jaar, en de schade is dan €2 miljoen. Dan is het verwachte verlies €200.000 per jaar. Een maatregel van €50.000 per jaar die die kans halveert, is dan het geld waard.\n\nDe mens speelt bijna altijd mee: volgens het Verizon-rapport over datalekken van 2025 zat bij ongeveer 60% van de onderzochte lekken een menselijke handeling, zoals een klik of een fout."
          ],
          "why": [
            "Door kans en schade te vermenigvuldigen wordt een vage zorg een bedrag per jaar, dat je naast de prijs van een maatregel kunt leggen. Mensen zitten bijna altijd in de route, omdat zij klikken, typen en instellen."
          ],
          "simpler": [
            "Denk aan een hagelverzekering voor een boomgaard. De fruitteler vraagt zich af hoe waarschijnlijk een hagelbui is en wat de verwoeste oogst zou kosten. Een zeldzame bui die veel verwoest en een veelvoorkomende die weinig verwoest, kunnen op hetzelfde bedrag uitkomen. Een hagelnet loont als het verlies dat het per jaar voorkomt groter is dan wat het kost."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "plan",
          "title": "De juiste eerste stap",
          "teach": [
            "Typische fout: beveiliging zien als alleen geheimhouding, dus virusscanner en versleuteling, terwijl wat de fabriek stillegt een beschikbaarheidsprobleem is.\n\nScherpe vraag aan de directie: “Welke drie systemen leggen bij uitval binnen een uur de lijn stil, en wat kost een uur stilstand?” Een zinnig plan gaat in deze volgorde: die systemen benoemen, een uur stilstand prijzen, de kans eerlijk inschatten en dan pas maatregelen kiezen."
          ],
          "why": [
            "Een plan rond geheimhouding verdedigt het verkeerde als het echte verlies een stilstaande lijn is. De vraag welke systemen de lijn binnen een uur stilleggen richt de beveiliging op wat echt geld kost."
          ],
          "simpler": [
            "Denk aan een imker die alle aandacht steekt in een hek tegen dieven, terwijl de bijen in de zomer vooral van de hitte omkomen. De aandacht gaat naar het verkeerde gevaar. Zoek uit wat de korf echt bedreigt en bescherm dat."
          ],
          "example": {
            "kind": "worked",
            "text": "Bij een zuivelfabriek gebeuren in één maand drie dingen. A: een medewerker mailt per ongeluk de klantprijslijst naar een concurrent. B: ransomware versleutelt de planningsserver, de vullijn wacht op orders. C: iemand verandert de pasteurisatietemperatuur in het recept.\n\nStap 1: A raakt vertrouwelijkheid, B beschikbaarheid, C integriteit. Stap 2: de gevolgen: A kost marge, B kost uren productie, C kan onveilig product opleveren. Stap 3: C weegt het zwaarst, want het raakt voedselveiligheid en valt pas laat op. Daar wil je dus controles op wijzigingen."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat de securitymanager zegt: “Geheime recepten zijn mooi, maar wat ons echt pijn doet is een lijn die drie dagen stilstaat.”",
      "recall": [
        {
          "q": "Ransomware versleutelt het productiesysteem (MES), en niemand kan nog orders afmelden. Welke eigenschap van informatiebeveiliging is vooral geraakt?",
          "options": [
            "De vertrouwelijkheid van de ordergegevens in het MES",
            "De beschikbaarheid van gegevens en systemen",
            "De integriteit van de recepturen in de machines",
            "De veiligheid van de operators aan de lijn"
          ],
          "answer": "De beschikbaarheid van gegevens en systemen",
          "why": "De gegevens zijn er nog, maar niemand kan erbij, en daardoor stopt het werk. Dat is beschikbaarheid. Vertrouwelijkheid is geraakt als iemand de orders kan lezen, integriteit als iemand ze ongemerkt verandert. In een fabriek is stilstand vaak het duurst, dus daar begint het gesprek over beveiliging meestal."
        },
        {
          "q": "Een leverancier biedt een bewakingsdienst tegen hackers aan. De jaarprijs is veel lager dan de schade van één grote aanval. Een collega zegt: “Dan verdient die zichzelf terug.” Wat antwoord je?",
          "options": [
            "Klopt, want één aanval kost veel meer dan de dienst",
            "Klopt, want met die dienst komt er geen aanval meer",
            "Dat hangt af van hoeveel schade de dienst per jaar scheelt",
            "Dat weet je pas als er een aanval is geweest"
          ],
          "answer": "Dat hangt af van hoeveel schade de dienst per jaar scheelt",
          "hint": "Wat is er anders aan het risico van de fabriek als de dienst draait?",
          "why": "Vergelijk de prijs met wat de dienst van het verwachte verlies afhaalt: de kans maal de schade per jaar. Verandert de dienst weinig aan de kans of de schade, dan kost hij meer dan hij oplevert, hoe duur één aanval ook is."
        },
        {
          "q": "Een server in de fabriek heeft een bekende fout die al twee jaar niet is bijgewerkt. Hoe noem je die fout?",
          "options": [
            "Een dreiging, want hij kan schade doen",
            "Een risico, want hij kost geld",
            "Een kwetsbaarheid: een zwakke plek",
            "Een incident, want er is al iets mis"
          ],
          "answer": "Een kwetsbaarheid: een zwakke plek",
          "why": "Vergelijk het met een deur die niet op slot kan. De deur is de kwetsbaarheid, de inbreker is de dreiging. Het risico is hoe waarschijnlijk het is dat hij komt en wat dat dan kost. Een incident is het pas als er echt iemand binnen is geweest. Hier staat alleen de deur open."
        },
        {
          "q": "Beveiliging draait om geheimhouding, juistheid (integriteit) en beschikbaarheid. Waarom staat integriteit in de techniek van de fabrieksvloer (OT) vaak samen met beschikbaarheid bovenaan?",
          "options": [
            "Omdat vertrouwelijkheid in OT onbelangrijk wordt zodra het OT-netwerk apart staat",
            "Omdat integriteit het makkelijkst te meten is met de bestaande monitoring",
            "Omdat de wet integriteitscontroles op OT-systemen voorschrijft",
            "Omdat een verkeerde instelling product of mensen schaadt"
          ],
          "answer": "Omdat een verkeerde instelling product of mensen schaadt",
          "why": "Staat een temperatuur of druk ongemerkt verkeerd, dan maakt de machine afkeur, gaat ze stuk of raakt er iemand gewond. Vaak ziet niemand het meteen, want alles lijkt gewoon te draaien. Op kantoor is een fout getal vervelend, op de vloer beweegt er staal mee."
        },
        {
          "q": "Een nieuwe fabrieksmanager maakt een eerste beveiligingsplan. Zet de stappen zo dat elke stap de vorige gebruikt.",
          "kind": "order",
          "items": [
            "De systemen benoemen die de lijn binnen een uur stilleggen",
            "Voor die systemen uitrekenen wat een uur stilstand kost",
            "Eerlijk inschatten hoe groot de kans op dat verlies is",
            "Maatregelen kiezen die opwegen tegen dat risico"
          ],
          "why": "Begin bij de lijn, niet bij de techniek. Eerst weet je welke systemen hem stilleggen, dan wat een uur kost, en dan hoe groot de kans is. Samen vormen kosten en kans het risico. Pas dan zie je of een maatregel van € 50.000 veel of weinig is voor wat hij voorkomt."
        },
        {
          "q": "Een dreiging komt op je af, een zwakke plek (kwetsbaarheid) laat haar binnen. Welke hiervan zijn zwakke plekken? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een server die niet is bijgewerkt",
            "Een criminele groep met ransomware",
            "Een wachtwoord dat de hele ploeg deelt",
            "Een stroomstoring in de fabriek"
          ],
          "answers": [
            "Een server die niet is bijgewerkt",
            "Een wachtwoord dat de hele ploeg deelt"
          ],
          "why": "Een zwakke plek zit in je eigen fabriek, dus daar kun je zelf iets aan doen: bijwerken, en ieder een eigen wachtwoord geven. Dat criminelen bestaan of dat de stroom uitvalt, kun je niet voorkomen. Je kunt er wel voor zorgen dat ze minder schade doen."
        }
      ],
      "situation": {
        "scene": "Bij een metaalbedrijf zegt de directeur tijdens jouw OEE-project: “Wij hebben niks geheims. Hackers zijn voor ons geen probleem.”",
        "ask": "Wat zeg je, zonder te preken?",
        "model": "Geheimen zijn maar één kant. Criminelen willen vooral dat je lijn stilstaat, want dan betaal je. Wat kost een dag stilstand hier? Als we dat bedrag kennen en een eerlijke kans inschatten, weten we wat beveiliging ons waard is. Zullen we de drie systemen opschrijven waarzonder de lijn binnen een uur stilvalt?",
        "rubric": [
          "Legt uit dat beschikbaarheid de grootste zorg is, niet alleen geheimhouding",
          "Vraagt naar de kosten van stilstand",
          "Stelt een concrete eerste stap voor: de kritieke systemen benoemen"
        ]
      },
      "sayIt": "Leg een productieleider in 60 seconden uit wat vertrouwelijkheid, integriteit en beschikbaarheid in de fabriek betekenen.",
      "terms": [
        {
          "term": "Vertrouwelijkheid",
          "def": "Alleen wie het mag, kan gegevens zien, zoals recepturen en klantprijzen."
        },
        {
          "term": "Integriteit",
          "def": "Gegevens en instellingen kloppen en zijn niet ongemerkt veranderd."
        },
        {
          "term": "Beschikbaarheid",
          "def": "Systemen en machines werken op het moment dat je ze nodig hebt."
        },
        {
          "term": "Dreiging",
          "def": "Wie of wat schade kan doen, zoals een criminele groep of een stroomstoring."
        },
        {
          "term": "Kwetsbaarheid",
          "def": "Een zwakke plek waar een dreiging doorheen kan, zoals software zonder updates."
        },
        {
          "term": "Risico",
          "def": "De kans dat iets misgaat maal de schade als het gebeurt."
        }
      ]
    },
    {
      "id": "eng.cyber.phishing",
      "gist": "Phishing werkt op mensen: bel bij een nieuw rekeningnummer terug op een bekend nummer, en meld ook als je al geklikt hebt.",
      "title": "Phishing en social engineering",
      "pre": [
        {
          "q": "Je krijgt een mail van “de directeur”: “Zit in een vergadering. Maak vandaag €48.000 over naar deze nieuwe leverancier. Vertrouwelijk, niet bellen.” Wat doe je?",
          "options": [
            "Overmaken, want de directeur heeft haast en het is de beslissing van de directeur",
            "De directeur bellen op het nummer dat je al had, en de mail melden",
            "Terugmailen om te vragen of het echt klopt, en dan overmaken",
            "De mail verwijderen en er verder met niemand over praten"
          ],
          "answer": "De directeur bellen op het nummer dat je al had, en de mail melden",
          "why": "Haast, geheimhouding en “niet bellen” zijn klassieke signalen. Terugmailen helpt niet: dan antwoord je de oplichter. Bel via een bekend nummer."
        }
      ],
      "parts": [
        {
          "id": "signs",
          "title": "Tekenen van een nepbericht",
          "teach": [
            "Phishing is een nepbericht, per mail, sms, Teams of telefoon, dat je wil laten klikken op een link, een bijlage openen of je wachtwoord geven. Het is de meest gebruikte manier om binnen te komen, omdat het goedkoop is.\n\nSignalen: haast (“vandaag nog”), iets wat je niet verwacht, een afzender die net niet klopt (staalhandel-brouwer.co in plaats van .nl), en een link die naar een andere site wijst dan de tekst zegt. Ga met de muis op de link staan zonder te klikken."
          ],
          "why": [
            "Oplichters sturen hetzelfde bericht naar duizenden mensen, dus het moet werken zonder dat ze jou kennen. Druk en een bijna kloppende afzender zijn goedkope trucs waardoor mensen handelen voordat ze controleren."
          ],
          "simpler": [
            "Denk aan een vreemde aan je deur die zegt: teken hier snel, de aanbieding is vandaag voorbij. De haast moet voorkomen dat je gaat controleren. Een bericht dat je tot snel handelen dwingt, onverwacht komt of van een net iets afwijkende naam is, is die vreemde op je scherm."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "spear",
          "title": "Gericht op jou",
          "teach": [
            "Spear-phishing is phishing gericht op één persoon of functie, met kennis die de aanvaller vooraf verzamelde, bijvoorbeeld via LinkedIn: “inkoper bij een machinebouwer”. Zo’n mail lijkt op een echte factuur van een echte leverancier.\n\nSocial engineering is het bredere begrip: mensen manipuleren in plaats van techniek kraken. Een telefoontje “van de helpdesk” die je code vraagt, of iemand in een hesje die achter je aan door de poort loopt (tailgating)."
          ],
          "why": [
            "Een naam, functie en leverancier opzoeken kost de aanvaller een uurtje LinkedIn. In ruil daarvoor past het bericht zo goed dat de gebruikelijke tekenen van een nepbericht ontbreken."
          ],
          "simpler": [
            "Denk aan een zakkenroller die eerst kijkt in welke tram je stapt en waar je uitstapt. Omdat de zakkenroller je gewoontes kent, slaat die op het juiste moment toe. Spear-phishing werkt zo: de aanvaller bestudeert jou eerst, zodat het bericht in je dag past."
          ],
          "ask": [
            "r0",
            "r5"
          ]
        },
        {
          "id": "ceo",
          "title": "CEO-fraude",
          "teach": [
            "CEO-fraude, in het Engels ook business email compromise, is een mail of telefoontje waarin iemand zich voordoet als directeur of leverancier, meestal om geld over te laten maken of een rekeningnummer te laten wijzigen. Volgens de FBI kost dit bedrijven wereldwijd jaarlijks miljarden dollars.\n\nDe beste verdediging is een vaste werkwijze (procedure): een rekeningnummerwijziging altijd controleren door terug te bellen op een nummer dat je al had, en grote betalingen met twee handtekeningen."
          ],
          "why": [
            "Hier wordt niets gehackt: het geld gaat weg omdat iemand met betaalrechten de afzender vertrouwt. De verdediging moet dus een controle zijn die niet op dat vertrouwen leunt, zoals een ander kanaal en een tweede handtekening."
          ],
          "simpler": [
            "Denk aan iemand in politieuniform aan je deur die om je bankpas vraagt. Het uniform is nep, maar je vertrouwen is echt. De veilige zet is de deur dichtdoen en de politie bellen op een nummer dat je zelf hebt opgezocht. Behandel elk gewijzigd rekeningnummer zo."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "report",
          "title": "Melden, niet verbergen",
          "teach": [
            "Iedereen klikt weleens. Daarom telt vooral hoe snel iemand het meldt. Met een meldknop (report button) in Outlook stuur je een verdachte mail met één klik naar IT. Eén melding kan genoeg zijn om dezelfde mail uit alle mailboxen te halen.\n\nMeld ook als je al geklikt hebt. Een cultuur waarin melden zonder straf kan, is beter dan een waarin mensen uit schaamte zwijgen."
          ],
          "why": [
            "Een snelle melding laat IT voor iedereen tegelijk ingrijpen: de mail uit alle mailboxen halen en de afzender blokkeren voordat een tweede persoon klikt. Schaamte vertraagt de melding alleen maar."
          ],
          "simpler": [
            "Denk aan een brandalarm in een gebouw. De eerste die rook ruikt trekt eraan en iedereen komt op tijd naar buiten. Niemand wordt gestraft voor het trekken. Een meldknop is dat alarm voor een verdachte mail: een snelle melding kan het hele kantoor beschermen."
          ],
          "example": {
            "kind": "worked",
            "text": "De inkoper krijgt een mail: “Factuur 2026-118, Staalhandel Brouwer. Let op: ons rekeningnummer is gewijzigd. Graag vandaag betalen i.v.m. levering.”\n\nStap 1: afzender bekijken: info@staalhandel-brouwer.co, terwijl de echte leverancier op .nl zit. Stap 2: signalen: haast en een nieuw rekeningnummer. Stap 3: niet klikken en niets betalen, de mail melden met de meldknop. Stap 4: de leverancier bellen op het nummer uit het ERP (het bedrijfssysteem voor orders en betalingen), niet op het nummer in de mail. Stap 5: blijkt het nep, dan waarschuwt IT de rest van inkoop."
          },
          "ask": [
            "r3"
          ]
        },
        {
          "id": "test",
          "title": "Meten wat helpt",
          "teach": [
            "Bedrijven testen dit met nep-phishingmails (phishingsimulaties). Experts zijn het oneens over het nut: ze meten wel iets, maar kunnen mensen ook boos maken. Steeds meer kijkt men naar het meldpercentage in plaats van het klikpercentage.\n\nTypische fout: één verplichte training per jaar, afvinken en klaar. Nieuw zijn QR-codes in mails die naar een nepsite leiden. Scherpe vraag: “Hoe snel na een melding haalt IT dezelfde mail uit alle mailboxen?”"
          ],
          "why": [
            "Een klikpercentage laat alleen zien wie erin trapte. Een meldpercentage laat zien hoeveel mensen ingrijpen als ze iets merken, en dat stopt een echte aanval. Straffen van klikkers zorgt dat mensen hun klik verbergen."
          ],
          "simpler": [
            "Denk aan een ontruimingsoefening. Je beoordeelt niet wie in de rookmachine trapte, je kijkt hoe snel het gebouw leeg is. Bij phishingtests telt het aantal meldingen, niet het aantal klikken."
          ],
          "ask": [
            "r1"
          ]
        }
      ],
      "said": "Wat de IT-helpdesk zegt: “Fijn dat je het meldt. Ook als je al geklikt hebt: liever nu dan over een week.”",
      "recall": [
        {
          hint: 'Vergelijk vissen met een sleepnet en vissen met een speer. Wat doet de visser anders?',
          "q": "Een inkoper krijgt een valse mail, een geval van spear-phishing. Waaraan zie je dat het geen gewone phishing is?",
          "options": [
            "De mail begint met “Beste klant” en ging naar duizenden mensen",
            "De mail vraagt haar om een nummer te bellen",
            "De mail noemt haar leverancier en de order van gisteren",
            "De mail heeft een bijlage in plaats van een link"
          ],
          "answer": "De mail noemt haar leverancier en de order van gisteren",
          "why": "Gewone phishing is een net: dezelfde mail naar duizenden mensen. Spear-phishing is een speer: één mail voor jou. De aanvaller heeft eerst uitgezocht wat je doet en met wie je werkt, en noemt bijvoorbeeld een leverancier die je echt hebt. Daardoor vallen de bekende tekens, zoals een vreemde aanhef, vaak weg."
        },
        {
          "q": "Na een phishingsimulatie hebben 72 van de 800 medewerkers geklikt en 200 hebben de mail gemeld. Wat leer je het meest van het aantal meldingen?",
          "options": [
            "Dat 200 mensen iets vreemds merkten en ingrepen",
            "Dat de 72 klikkers een officiële waarschuwing moeten krijgen",
            "Dat 200 medewerkers meer dan eens hebben geklikt",
            "Dat de simulatie voor de meeste mensen te makkelijk was"
          ],
          "answer": "Dat 200 mensen iets vreemds merkten en ingrepen",
          "why": "Melden is de actie die een echte aanval stopt: IT kan de mail uit alle mailboxen halen. Een waarschuwing voor klikkers laat mensen de volgende klik verbergen."
        },
        {
          "q": "Een oplichter doet zich in een mail voor als de directeur en vraagt om geld over te maken naar een nieuw rekeningnummer. Dat heet CEO-fraude. Wat is de beste vaste maatregel daartegen?",
          "options": [
            "Externe mails met een rode waarschuwingsbanner markeren",
            "Een sterker wachtwoord en een extra inlogstap voor de mailbox van de financiële afdeling",
            "Een nieuwe virusscanner die CEO-fraudemails herkent",
            "Terugbellen op een bekend nummer, plus twee handtekeningen"
          ],
          "answer": "Terugbellen op een bekend nummer, plus twee handtekeningen",
          "why": "De mail zelf kan er perfect uitzien, zeker als de mailbox van de directeur gekaapt is. Daarom controleer je buiten de mail om: bel het nummer dat je al had, niet het nummer uit de mail. Met twee handtekeningen moet de oplichter ook nog een tweede persoon overtuigen. Een waarschuwing boven de mail helpt, maar mensen lezen eroverheen."
        },
        {
          "q": "Je hebt op een link geklikt en je wachtwoord ingevuld. Daarna twijfel je. Wat doe je?",
          "options": [
            "Meteen melden bij IT, ook als je het niet zeker weet",
            "Eerst afwachten of er iets verdachts gebeurt met je account",
            "Zelf meteen je wachtwoord wijzigen en er verder niets over zeggen",
            "De mail verwijderen, zodat collega’s er niet op klikken"
          ],
          "answer": "Meteen melden bij IT, ook als je het niet zeker weet",
          "why": "Elke minuut telt. IT kan je sessies afsluiten, inlogpogingen nakijken en collega’s waarschuwen. Zelf wijzigen laat de rest open."
        },
        {
          "q": "Je krijgt een onverwachte mail. Welke dingen wijzen op phishing, dus op een oplichter die je iets wil laten doen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Je moet vandaag nog iets doen",
            "De mail gaat over de vergadering van vanochtend",
            "Het adres van de afzender klopt net niet",
            "De link gaat naar een ander adres dan er staat"
          ],
          "answers": [
            "Je moet vandaag nog iets doen",
            "Het adres van de afzender klopt net niet",
            "De link gaat naar een ander adres dan er staat"
          ],
          "why": "Haast, een bijna kloppende afzender en een link die ergens anders heen leidt, zijn de klassieke tekenen. Een mail over een vergadering waar je zelf bij was, is op zich niet verdacht."
        },
        {
          "q": "Aanvallers proberen je op verschillende manieren te misleiden. Welke naam past het best bij elke situatie?",
          "kind": "match",
          "pairs": [
            [
              "Een beller van “de helpdesk” vraagt om je inlogcode",
              "Social engineering"
            ],
            [
              "Een mail die op een factuur van een leverancier lijkt, gericht aan één inkoper",
              "Spear-phishing"
            ],
            [
              "Een “directeur” wil met spoed geld naar een nieuw rekeningnummer",
              "CEO-fraude"
            ],
            [
              "Een massamail met een nepkoerierslink",
              "Phishing"
            ]
          ],
          "why": "Kijk hoeveel de aanvaller van je weet en wat hij wil. Een massamail weet niets van je: phishing. Een nepfactuur voor precies die ene inkoper is spear-phishing. Speelt hij de baas om geld te krijgen, dan is het CEO-fraude. Social engineering is de brede naam voor mensen bespelen, ook aan de telefoon."
        }
      ],
      "situation": {
        "scene": "Na een phishingsimulatie wil de plantmanager van een voedingsbedrijf de 40 medewerkers die klikten een officiële waarschuwing geven. “Dan leren ze het wel.”",
        "ask": "Wat adviseer je hem?",
        "model": "Ik snap de ergernis, maar straffen werkt averechts: mensen gaan dan zwijgen als ze echt geklikt hebben, en juist dat melden hebben we nodig. Laten we het meldpercentage als doel nemen, de klikkers een korte uitleg geven, en de mensen die snel meldden publiek bedanken.",
        "rubric": [
          "Legt uit dat straffen het melden afremt",
          "Stelt het meldpercentage als betere maat voor",
          "Stelt een positieve aanpak voor in plaats van straf"
        ]
      },
      "sayIt": "Leg een inkoper in 60 seconden uit hoe je een nepfactuur herkent en wat je dan doet.",
      "terms": [
        {
          "term": "Phishing",
          "def": "Nepbericht dat je wil laten klikken, een bijlage openen of je wachtwoord geven."
        },
        {
          "term": "Spear-phishing",
          "def": "Phishing gericht op één persoon of functie, met vooraf verzamelde kennis."
        },
        {
          "term": "Social engineering",
          "def": "Mensen manipuleren om toegang of informatie te krijgen, in plaats van techniek te kraken."
        },
        {
          "term": "CEO-fraude",
          "def": "Zich voordoen als directeur of leverancier om geld over te laten maken."
        },
        {
          "term": "Meldknop",
          "def": "Knop in het mailprogramma waarmee je een verdachte mail met één klik naar IT stuurt."
        }
      ]
    },
    {
      "id": "eng.cyber.mfa",
      "gist": "Een eigen, lang wachtwoord per site plus MFA; een passkey is gekoppeld aan het echte webadres, dus nepsites hebben er niets aan.",
      "title": "Wachtwoorden en MFA",
      "pre": [
        {
          "q": "Een oplichter bouwt jullie inlogpagina na en lokt een collega erheen. Zij vult haar wachtwoord in. Welke tweede inlogstap houdt de oplichter het best tegen?",
          "options": [
            "Een code uit een sms, die ze op de inlogpagina intikt",
            "Een melding op haar telefoon, die ze zelf nog moet goedkeuren",
            "Een fysieke beveiligingssleutel, of een passkey op haar apparaat",
            "Een tweede wachtwoord, dat ze naast het eerste invult"
          ],
          "answer": "Een fysieke beveiligingssleutel, of een passkey op haar apparaat",
          "why": "Een sleutel of passkey (FIDO2) is gekoppeld aan het echte webadres. Een nepsite krijgt er niets bruikbaars uit. Sms-codes en pushmeldingen kun je wel aan een oplichter doorgeven."
        }
      ],
      "parts": [
        {
          "id": "stuffing",
          "title": "Hergebruikte wachtwoorden",
          "teach": [
            "Wachtwoorden worden massaal aangevallen. Bij credential stuffing proberen aanvallers automatisch gelekte combinaties van gebruikersnaam en wachtwoord van andere sites. Dat werkt omdat mensen hetzelfde wachtwoord hergebruiken.\n\nDaarom: per site een eigen wachtwoord, bewaard in een wachtwoordmanager (password manager), een programma dat ze versleuteld opslaat en invult. Voor wat je moet onthouden, gebruik je een wachtwoordzin (passphrase): een paar willekeurige woorden achter elkaar. De Amerikaanse richtlijn NIST SP 800-63B (nieuwste versie 2025) zegt: lengte telt meer dan rare tekens, en dwing alleen een wijziging af bij tekenen van een lek."
          ],
          "why": [
            "Aanvallers raden hier niet, ze spelen af. Een bij één site gestolen paar proberen ze gratis op andere sites, dus het werkt alleen bij mensen die hergebruiken. Een uniek wachtwoord per site houdt één lek bij die ene site."
          ],
          "simpler": [
            "Denk aan één sleutel die je voordeur, je schuur en je kantoor opent. Kopieert een dief hem op één plek, dan loopt hij overal naar binnen. Credential stuffing is die dief die de gekopieerde sleutel op elke deur in de stad probeert. Een andere sleutel per deur stopt hem."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "length",
          "title": "Lengte wint van trucjes",
          "teach": [
            "Waarom lengte wint. Elk extra teken vermenigvuldigt het aantal combinaties dat een aanvaller moet proberen. Een krachtige kraakopstelling doet miljarden pogingen per seconde (mogelijk als een gestolen wachtwoordbestand zwak versleuteld is). Bij die snelheid vallen acht willekeurige kleine letters in minder dan een minuut.\n\nElk extra willekeurig woord uit een lijst van enkele duizenden woorden vermenigvuldigt het aantal combinaties opnieuw, met duizenden. Vier zulke woorden houden dagen stand, vijf tientallen jaren. Een wachtwoordzin wordt snel sterk, terwijl hij toch te onthouden blijft."
          ],
          "why": [
            "Het aantal mogelijke wachtwoorden vermenigvuldigt zich met elk extra teken, dus lengte laat het werk van de aanvaller veel sneller groeien dan letters door symbolen vervangen in een kort wachtwoord."
          ],
          "simpler": [
            "Denk aan een fietsslot met cijferwieltjes. Een cijfer door een letter vervangen voegt een paar pogingen toe. Een heel extra wieltje vermenigvuldigt de pogingen. Lengte voegt wieltjes toe, daarom wint een lange zin van een kort, vreemd uitziend wachtwoord."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "mfa",
          "title": "Een tweede bewijs",
          "teach": [
            "MFA (multifactorauthenticatie) vraagt naast je wachtwoord een tweede bewijs: iets wat je hebt, zoals je telefoon of een sleutel, of iets wat je bent, zoals je vingerafdruk. Volgens eigen onderzoek van Microsoft houdt MFA meer dan 99% van de aanvallen tegen waarmee accounts worden overgenomen.\n\nMaar niet elke MFA is even sterk. Sms-codes kunnen onderschept worden. Pushmeldingen kun je misbruiken via MFA-moeheid (MFA fatigue): de aanvaller stuurt tientallen meldingen, vaak ’s nachts, tot iemand uit irritatie op “goedkeuren” drukt. Zo kwamen aanvallers in 2022 bij Uber binnen."
          ],
          "why": [
            "Een gestolen wachtwoord alleen werkt dan niet meer, omdat de aanvaller ook iets nodig heeft wat alleen jij hebt. Maar een melding die je met één tik goedkeurt, kan door pure irritatie uit je getrokken worden."
          ],
          "simpler": [
            "Denk aan een bankpas en de pincode. Een dief met alleen de pas krijgt niets, en met alleen de pincode ook niet. MFA vraagt om twee dingen. De zwakke plek is een deurbel die de hele nacht gaat: iemand die moe is, doet misschien open om het geluid te laten ophouden."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "strong",
          "title": "Phishingbestendige MFA",
          "teach": [
            "Phishingbestendige MFA (phishing-resistant MFA), zoals een fysieke sleutel of een passkey (beide volgens de FIDO2-standaard), is gekoppeld aan het echte webadres. Op een nepsite werkt hij gewoon niet. De Amerikaanse cyberdienst CISA noemt dit de gouden standaard.\n\nEen tussenstap is nummervergelijking (number matching): je moet een getal van het scherm overtypen in de app. Dat maakt blind goedkeuren lastig."
          ],
          "why": [
            "Een nepsite kan doorgeven wat je intypt, en een code of een tik kan ook doorgegeven worden. Een sleutel of passkey antwoordt alleen voor het echte webadres, dus er valt op een nepsite niets door te geven."
          ],
          "simpler": [
            "Denk aan een stempel die alleen op het echte postkantoor afdrukt. Een nepkantoor kan om je stempel vragen, maar een stempel die alleen aan het echte loket werkt, levert niets op. Een passkey wordt gecontroleerd op het echte webadres, dus een nagemaakte site krijgt er niets uit."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "plant",
          "title": "MFA in de fabriek",
          "teach": [
            "In de fabriek: HMI’s (bedieningsschermen) met een gedeelde login en zonder MFA. MFA hoort er minstens op voor toegang van buitenaf: VPN, toegang van de machinebouwer, mail en beheerdersaccounts. Op de vloer zelf discussieert men: handschoenen en snelheid botsen met inlogstappen; inloggen met een pasje (badge) is dan vaak het compromis.\n\nTypische fout: MFA op de mail, maar niet op de VPN van de machinebouwer. Scherpe vraag: “Op welke toegang van buitenaf zit nog geen MFA?”"
          ],
          "why": [
            "Toegang van buiten is de makkelijkste route voor iemand met een gestolen wachtwoord, dus daar levert een tweede stap het meest op. Een gedeelde login op de vloer is lastiger: handschoenen en tempo botsen ermee."
          ],
          "simpler": [
            "Denk aan een fabriek met een afgesloten hoofdpoort en een zijdeur waar iedereen binnen kan lopen. De poort bewaken helpt weinig. MFA hoort eerst op de deuren die naar buiten wijzen: toegang op afstand, e-mail en beheerdersaccounts, vóór de machine op de vloer."
          ],
          "example": {
            "kind": "faded",
            "text": "Een wachtwoord van acht willekeurige kleine letters valt voor een krachtige kraakopstelling in minder dan een minuut. Neem nu een wachtwoordzin van vier willekeurige woorden uit een lijst van enkele duizenden woorden.",
            "ask": "Hoe lang zou dezelfde opstelling ongeveer nodig hebben voor die wachtwoordzin, en wat verandert er als het account ook MFA heeft?",
            "reveal": "Bij die snelheid houden vier willekeurige woorden dagen stand, en vijf woorden tientallen jaren. Elk extra woord vermenigvuldigt het werk.\n\nMet MFA is een gekraakt wachtwoord alleen niet genoeg: de aanvaller heeft ook je telefoon of sleutel nodig. Daarom zijn lengte en MFA samen de basis."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat de IT-manager zegt: “Sms-codes waren een begin. Voor beheerders en de VPN gaan we naar sleutels.”",
      "recall": [
        {
          "q": "Een webwinkel is gehackt en de lijst met e-mailadressen en wachtwoorden ligt op straat. Een aanvaller laat een programma die hele lijst uitproberen op jullie klantportaal. Hoe heet deze aanval, en waarop rekent hij?",
          "options": [
            "Brute force: hij rekent erop dat willekeurig gokken ooit een kort wachtwoord raakt",
            "Phishing: hij rekent erop dat een klant zelf zijn wachtwoord op een nepsite invult",
            "MFA-moeheid: hij rekent erop dat een klant uit ergernis een melding goedkeurt",
            "Credential stuffing: hij rekent erop dat klanten overal hetzelfde wachtwoord gebruiken"
          ],
          "answer": "Credential stuffing: hij rekent erop dat klanten overal hetzelfde wachtwoord gebruiken",
          "why": "De aanvaller hoeft niet te gokken: hij heeft echte combinaties. Wie bij de webwinkel en bij jullie hetzelfde wachtwoord gebruikt, is meteen binnen te laten. Een eigen wachtwoord per site of een tweede inlogstap houdt dit tegen. Bij brute force kent de aanvaller het wachtwoord nog niet."
        },
        {
          "q": "Een kraakopstelling doet miljarden pogingen per seconde. Met welk wachtwoord heeft hij de meeste moeite?",
          "options": [
            "Acht willekeurige kleine letters",
            "Een kort woord met een hoofdletter, een cijfer en een uitroepteken",
            "Vier willekeurige woorden achter elkaar",
            "Het wachtwoord van vorig jaar met één cijfer veranderd"
          ],
          "answer": "Vier willekeurige woorden achter elkaar",
          "why": "Lengte vermenigvuldigt het werk. Vier willekeurige woorden houden dagen stand, acht willekeurige letters vallen snel en een veranderd cijfer voegt bijna niets toe. Aan de andere kant van de schaal: het Britse cybercentrum NCSC telde in 2019 in gelekte gegevens 23,2 miljoen accounts met het wachtwoord 123456. Daar heb je geen kraakcomputer voor nodig."
        },
        {
          hint: 'De nepsite geeft alles wat je invoert of goedkeurt meteen door. Aan welk soort bewijs heeft de aanvaller dan niets?',
          "q": "Een medewerker vult naam en wachtwoord in op een perfect nagemaakte inlogpagina. Welke tweede inlogstap (MFA) houdt de aanvaller dan nog tegen?",
          "options": [
            "Een fysieke sleutel of passkey, gekoppeld aan het echte webadres",
            "Een pushmelding, want de medewerker moet zelf op goedkeuren drukken",
            "Een sms-code, want die komt op de eigen telefoon van de medewerker",
            "Geen van deze: met het juiste wachtwoord komt een aanvaller binnen"
          ],
          "answer": "Een fysieke sleutel of passkey, gekoppeld aan het echte webadres",
          "why": "Een sms-code of push kan de medewerker aan de nepsite doorgeven of goedkeuren. Een FIDO2-sleutel controleert het webadres zelf."
        },
        {
          "q": "Een operator logt in met een wachtwoord en keurt daarna een melding op de telefoon goed. Om 2 uur ’s nachts komen er vijftien van die meldingen binnen, terwijl de operator slaapt en nergens inlogt. Wat is er waarschijnlijk aan de hand?",
          "options": [
            "Een storing in de telefoon, waardoor oude meldingen nog eens verschijnen",
            "Iemand heeft het wachtwoord en hoopt dat de operator uit ergernis goedkeurt",
            "Een collega van de nachtdienst werkt even op het account van de operator",
            "Een update van het inlogsysteem, waardoor de telefoon opnieuw gekoppeld wordt"
          ],
          "answer": "Iemand heeft het wachtwoord en hoopt dat de operator uit ergernis goedkeurt",
          "why": "Zo’n melding komt pas na een goed wachtwoord, dus dat is gelekt. De aanvaller blijft proberen tot je moe wordt en op ‘ja’ drukt; dat heet MFA-moeheid. Keur niets goed, meld het bij IT en laat het wachtwoord vervangen. Ook een collega hoort niet op jouw account in te loggen."
        },
        {
          "q": "Tweestapsverificatie (MFA) voer je niet overal tegelijk in. Welke toegangen krijgen die als eerste? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De toegang op afstand van de machinebouwer tot de fabriek",
            "Een bedieningsscherm (HMI) dat slechts vanaf de werkvloer bereikbaar is",
            "Toegang tot de e-mailaccounts van het personeel",
            "Beheerdersaccounts van de IT-systemen"
          ],
          "answers": [
            "De toegang op afstand van de machinebouwer tot de fabriek",
            "Toegang tot de e-mailaccounts van het personeel",
            "Beheerdersaccounts van de IT-systemen"
          ],
          "why": "Toegang van buiten, e-mail en beheerdersaccounts zijn de deuren die een aanvaller met een gestolen wachtwoord het eerst gebruikt. Een scherm op de vloer zelf is het punt waar men nog over discussieert."
        },
        {
          "q": "Na je wachtwoord moet je nog een tweede keer bewijzen dat jij het bent. Dat kan op vier manieren. Wat is de zwakke of sterke kant van elke manier?",
          "kind": "match",
          "pairs": [
            [
              "Een code per sms",
              "Zwak: iemand kan het bericht onderscheppen"
            ],
            [
              "Een melding waar je op “goedkeuren” tikt",
              "Zwak: na tien keer tikt iemand uit ergernis op ja"
            ],
            [
              "Een melding waarin je het getal van het inlogscherm overtypt",
              "Sterker: zonder het scherm te zien lukt goedkeuren niet"
            ],
            [
              "Een passkey of fysieke sleutel",
              "Het sterkst: werkt niet op een nagemaakte website"
            ]
          ],
          "why": "De vraag is steeds: wat kan een oplichter ermee? Een sms-code kun je hem onbedoeld doorgeven, en een melding goedkeuren gaat vanzelf als je moe bent. Een getal overtypen lukt alleen als jij zelf inlogt. Een sleutel controleert zelf het webadres, dus daar komt geen vergissing van jou aan te pas."
        }
      ],
      "situation": {
        "scene": "De machinebouwer van een nieuwe verpakkingslijn wil geen MFA op de toegang op afstand: “Dat is te omslachtig als er ’s nachts een storing is.”",
        "ask": "Wat antwoord je, en welk compromis bied je aan?",
        "model": "Juist ’s nachts is toegang zonder MFA een risico: een gelekt wachtwoord en iemand anders zit in onze lijn. MFA kost je tien seconden. We regelen een app met nummervergelijking of een sleutel voor jullie storingsdienst, en een vaste contactpersoon die de sessie ook ’s nachts vrijgeeft.",
        "rubric": [
          "Legt uit waarom toegang van buitenaf zonder MFA een groot risico is",
          "Biedt een werkbare MFA-vorm aan voor de storingsdienst",
          "Regelt hoe toegang ’s nachts toch snel kan"
        ]
      },
      "sayIt": "Leg een collega in 60 seconden uit waarom een lange wachtwoordzin plus MFA beter is dan een kort, ingewikkeld wachtwoord.",
      "terms": [
        {
          "term": "Credential stuffing",
          "def": "Automatisch inloggen met gelekte combinaties van gebruikersnaam en wachtwoord van andere sites."
        },
        {
          "term": "Wachtwoordmanager",
          "def": "Programma dat voor elke site een eigen wachtwoord versleuteld bewaart en invult."
        },
        {
          "term": "Wachtwoordzin",
          "def": "Wachtwoord van een paar willekeurige woorden: lang, sterk en te onthouden."
        },
        {
          "term": "MFA",
          "def": "Multifactorauthenticatie: naast je wachtwoord een tweede bewijs, zoals telefoon of sleutel."
        },
        {
          "term": "MFA-moeheid",
          "def": "Aanval waarbij iemand bestookt wordt met inlogmeldingen tot er een wordt goedgekeurd."
        },
        {
          "term": "Phishingbestendige MFA",
          "def": "MFA die alleen op het echte webadres werkt, zoals een FIDO2-sleutel of passkey."
        }
      ]
    },
    {
      "id": "eng.cyber.leastpriv",
      "gist": "Geef alleen de rechten die de taak nodig heeft; bij een functiewissel vervallen de oude, en een toegangsreview vangt rechtenophoping op.",
      "title": "Minimale rechten en accountbeheer",
      "pre": [
        {
          "q": "Een procesengineer leest zijn mail en beheert servers met hetzelfde persoonlijke account. Het wachtwoord is lang en niemand anders kent het. Je geeft hem een tweede account, voor het beheer. Wat wint de fabriek daar vooral mee?",
          "options": [
            "Er komen minder valse mails bij de procesengineer binnen",
            "Zijn wachtwoord is voor een aanvaller lastiger te raden",
            "Je ziet beter dat híj iets aan een server heeft gewijzigd",
            "Een klik op een valse mail geeft geen beheerrechten meer"
          ],
          "answer": "Een klik op een valse mail geeft geen beheerrechten meer",
          "why": "Kwaadaardige software werkt met de rechten van wie klikt. Met één account krijgt een aanvaller via de mail meteen de servers erbij; een lang wachtwoord helpt daar niet tegen. Dat híj iets wijzigde, kon je al zien, want het account was persoonlijk. Bij een gedeeld account was dat juist de winst."
        }
      ],
      "parts": [
        {
          "id": "principle",
          "title": "Alleen wat de taak vraagt",
          "teach": [
            "Het principe van minimale rechten (least privilege): elke persoon en elk systeem krijgt alleen de rechten die nodig zijn voor de taak, niet meer, en alleen zolang het nodig is.\n\nDat telt omdat aanvallers en ransomware zich verspreiden met de rechten van het account dat ze overnemen. Neemt een aanvaller het account van een operator over die alleen de eigen HMI mag bedienen, dan is de schade klein. Neemt de aanvaller een account over dat overal bij kan, dan ligt de hele fabriek open."
          ],
          "why": [
            "Een aanvaller of ransomware kan precies doen wat het gestolen account mag, niet meer. Hoe kleiner de rechten, hoe kleiner de schade als een account valt."
          ],
          "simpler": [
            "Denk aan een hotelsleutelkaart die alleen je eigen kamer opent. Wordt de kaart gestolen, dan komt de dief in één kamer, niet in het hele hotel. Mensen alleen de rechten geven die ze nodig hebben, maakt een gestolen account weinig waard."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "roles",
          "title": "Rechten volgen de rol",
          "teach": [
            "Rolgebaseerde toegang (role-based access control, RBAC) koppelt rechten aan rollen, niet aan personen: operator, teamleider, procesengineer, onderhoudsmonteur. Iemand krijgt een rol en daarmee de rechten.\n\nDat werkt alleen met een goed proces voor in, door en uit (joiner-mover-leaver): een nieuwe medewerker krijgt de rol voor de baan, wie van functie wisselt krijgt de nieuwe rol en verliest de oude, en wie vertrekt verliest alles op de laatste werkdag. Koppel dat aan HR, anders vergeet iemand het."
          ],
          "why": [
            "Rechten aan een rol zijn in één stap te geven en in te trekken. Zonder die koppeling stapelen ze zich per persoon op en weet niemand wie wat heeft. De HR-koppeling zorgt dat het op de juiste dag gebeurt."
          ],
          "simpler": [
            "Denk aan een uniform in een winkel. Bij je start krijg je het uniform voor je werk. Ga je naar een andere afdeling, dan lever je het in en krijg je het nieuwe. Vertrek je, dan geef je het terug. De rol is het uniform, niet de persoon."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "creep",
          "title": "Rechtenophoping",
          "teach": [
            "Rechtenophoping (privilege creep) ontstaat als mensen bij elke functiewissel nieuwe rechten krijgen en de oude houden. Na tien jaar kan de teamleider die ooit planner en engineer was overal bij.\n\nDe remedie is een toegangsreview (access review): de eigenaar van een systeem kijkt geregeld, bijvoorbeeld elk kwartaal of jaar, wie welke rechten heeft, en haalt weg wat niet meer nodig is. Het is saai werk, en daarom wordt het vaak overgeslagen."
          ],
          "why": [
            "Elke functiewissel voegt rechten toe, maar niemand wordt betaald om oude rechten weg te halen, dus ze stapelen zich op. Een vaste review is het enige moment waarop iemand naar de hele stapel kijkt."
          ],
          "simpler": [
            "Denk aan een sleutelbos die bij elke baan een sleutel erbij krijgt en er nooit een kwijtraakt. Na jaren is hij zwaar en opent hij alles. Een toegangsreview is het moment waarop iemand de bos leegmaakt en alleen de sleutels terughangt die nog nodig zijn."
          ],
          "example": {
            "kind": "faded",
            "text": "Een toegangsreview van de groep “OT-Engineering” in het netwerk van een fabriek levert op: 120 accounts. Daarvan horen 14 bij mensen die vertrokken zijn, 23 bij mensen die van functie wisselden en de rechten niet meer nodig hebben, en 6 bij machinebouwers die al meer dan een jaar niet inlogden. De overige 77 zijn actieve engineers.",
            "ask": "Hoeveel accounts moeten weg of worden aangepast, welk deel is dat van het totaal, en welke drie procesfouten laat dit zien?",
            "reveal": "14 + 23 + 6 = 43 accounts, ruim een derde (43 / 120 is ongeveer 36%).\n\nDe procesfouten: het vertrekproces is niet gekoppeld aan HR (14), bij functiewissel worden oude rechten niet ingetrokken (23, rechtenophoping), en accounts van leveranciers hebben geen einddatum (6). De oplossing is niet alleen opruimen, maar die drie processen repareren en de review elk kwartaal herhalen."
          },
          "ask": [
            "r0"
          ]
        },
        {
          "id": "admin",
          "title": "Aparte beheerdersaccounts",
          "teach": [
            "Een beheerdersaccount (admin account) is een apart account met beheerrechten, alleen voor beheerwerk; mail en internet doe je met je gewone account. Hoe minder mensen het hoogste niveau hebben (domeinbeheerder, domain admin), hoe beter.\n\nNotPetya haalde in 2017 beheerderswachtwoorden uit het geheugen van besmette pc’s en ging daarmee verder. Grote bedrijven gebruiken software voor beheer van bevoorrechte toegang (privileged access management, PAM) die beheerwachtwoorden per keer uitgeeft."
          ],
          "why": [
            "E-mail en surfen zijn de plekken waar accounts erin getrapt worden. Een account dat geen van beide doet, kan op minder manieren overgenomen worden, dus zijn hoge rechten blijven veiliger. Minder beheerdersaccounts betekent ook minder doelwitten."
          ],
          "simpler": [
            "Denk aan een bank waar de kluissleutel in de kluis blijft en nooit mee naar de kantine gaat. Een dagelijkse sleutel kwijtraken kost weinig. Een apart beheerdersaccount is de kluissleutel: alleen voor beheerwerk, nooit voor e-mail of surfen."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "ot",
          "title": "Gedeelde logins in OT",
          "teach": [
            "In OT zie je een gedeeld account (shared account) op HMI’s (“operator / operator”), een engineeringwerkstation waarmee iedereen PLC-programma’s kan wijzigen, en accounts van machinebouwers die jaren actief blijven. Experts discussiëren: een gedeelde login op de vloer is praktisch; een veelgebruikt compromis is gedeeld voor kijken, persoonlijk (badge) voor het wijzigen van instellingen.\n\nScherpe vraag: “Wie kan vandaag een PLC-programma wijzigen, en hoe zouden we dat merken?”"
          ],
          "why": [
            "Een gedeelde login verbergt wie wat veranderde, dus een verkeerde instelling is niet te herleiden en een indringer valt niet op. Een persoonlijke login alleen waar iets wordt gewijzigd kost weinig en brengt het spoor terug."
          ],
          "simpler": [
            "Denk aan een gedeelde koffiemok naast een logboek waar je tekent. Iedereen mag de mok gebruiken en niemand let op wie. Een wijziging aan een machine-instelling is als een regel in het logboek: er moet een naam bij, anders weet niemand wie wat veranderde."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat de OT-engineer zegt: “Die machinebouwer heeft nog steeds een account van de inbedrijfstelling in 2019. Niemand weet wie dat wachtwoord kent.”",
      "recall": [
        {
          "q": "Een operator werkte eerst aan de lijn, daarna bij planning en nu bij onderhoud. Na vier jaar kan deze persoon nog in de systemen van alle drie de afdelingen. Hoe heet dit, en wat ging er mis?",
          "options": [
            "Rechtenophoping: bij het wisselen kwam er toegang bij en ging er niets af",
            "Accountdeling: collega’s van drie afdelingen gebruikten samen één account",
            "Rolduplicatie: op drie afdelingen kregen te veel mensen dezelfde functie",
            "Wachtwoordhergebruik: op drie systemen werd hetzelfde wachtwoord ingesteld"
          ],
          "answer": "Rechtenophoping: bij het wisselen kwam er toegang bij en ging er niets af",
          "why": "Om nieuwe toegang vraagt iemand zelf, want zonder kan hij niet werken. Om het weghalen van oude toegang vraagt niemand. Wordt dit account gestolen, dan komt een aanvaller in drie afdelingen tegelijk. Trek daarom oude rechten in op de dag van de wissel."
        },
        {
          hint: 'Stel bij elk account twee vragen: wie heeft het nodig, en zie je achteraf wie het gebruikt heeft?',
          "q": "Een fabriek vindt 40 beheerdersaccounts, terwijl maar 6 mensen echt beheerwerk doen. Wat is de nette oplossing?",
          "options": [
            "Elk van de zes een apart account voor beheerwerk geven, en de rest weghalen",
            "De zes samen één beheerdersaccount laten delen, en de rest weghalen",
            "De zes beheerrechten geven op hun gewone account, en de rest weghalen",
            "De 40 accounts laten staan, met een langer wachtwoord en een andere naam"
          ],
          "answer": "Elk van de zes een apart account voor beheerwerk geven, en de rest weghalen",
          "why": "Zo gebruikt iemand zijn beheerrechten alleen voor beheerwerk, en zie je achteraf wie wat deed. Bij een gedeeld account zie je dat niet. En met beheerrechten op het gewone account geeft één klik op een foute mail een aanvaller meteen alles."
        },
        {
          "q": "Een operator gaat na twintig jaar met pensioen. Wanneer sluit je het account af en wie zorgt daarvoor?",
          "options": [
            "Bij de eerstvolgende jaarlijkse toegangsreview van het systeem",
            "Op de laatste werkdag, automatisch vanuit het HR-proces",
            "Zodra de beheerder van het systeem er tijd voor heeft",
            "Na drie maanden, als het account niet meer wordt gebruikt"
          ],
          "answer": "Op de laatste werkdag, automatisch vanuit het HR-proces",
          "why": "Een account van iemand die weg is, houdt niemand meer in de gaten. Gebruikt een ander het, dan valt dat niet op. HR weet als eerste wie er vertrekt en wanneer. Loopt het afsluiten vanzelf mee met die datum, dan hoeft niemand eraan te denken."
        },
        {
          "q": "Bedieners van een lijn delen één login op het bedieningsscherm. Je wilt kunnen zien wie een instelling heeft gewijzigd. Wijzigingen opschrijven werd vergeten, en kijken op het scherm moet vlot blijven gaan. Wat kies je?",
          "options": [
            "Een eigen login voor iedereen, ook om te kijken",
            "Een gedeelde login, met een lijst om af te tekenen",
            "Een gedeelde login om te kijken, een badge om te wijzigen",
            "Een gedeelde login per ploeg, met een eigen wachtwoord"
          ],
          "answer": "Een gedeelde login om te kijken, een badge om te wijzigen",
          "why": "Wie kijkt, kan niets veranderen en hoeft dus niet steeds in te loggen. Wie een instelling wijzigt, moet je later kunnen vinden, want zo zoek je de oorzaak van afkeur. Een eigen login voor alles geeft ook namen, maar maakt kijken traag. Een login per ploeg zegt nog niet welke persoon het was."
        },
        {
          "q": "Een fabriek gaat werken met minimale rechten: je krijgt wat je taak nodig heeft, zolang dat nodig is. Wat past daarbij? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een operator krijgt de rechten voor de eigen lijn, niet voor de hele fabriek",
            "Iedereen bij engineering krijgt dezelfde brede rechten, zodat niemand geblokkeerd wordt",
            "De monteur van een leverancier krijgt toegang voor de duur van de klus, daarna eindigt die",
            "Bij een gestolen account blijft de schade binnen wat die persoon mocht"
          ],
          "answers": [
            "Een operator krijgt de rechten voor de eigen lijn, niet voor de hele fabriek",
            "De monteur van een leverancier krijgt toegang voor de duur van de klus, daarna eindigt die",
            "Bij een gestolen account blijft de schade binnen wat die persoon mocht"
          ],
          "why": "Een inbreker met een gestolen account kan net zo veel als de eigenaar ervan. Hoe minder die mocht, hoe minder er stuk kan. Brede rechten voor een hele afdeling zijn handig, tot één account in verkeerde handen valt: dan ligt alles open."
        },
        {
          "q": "Een account geeft toegang tot systemen. Mensen beginnen, wisselen van afdeling en vertrekken. Wat moet er op elk moment met hun toegang gebeuren?",
          "kind": "match",
          "pairs": [
            [
              "Een nieuwe medewerker begint",
              "Toegang geven tot wat deze functie nodig heeft"
            ],
            [
              "Iemand gaat naar een andere afdeling",
              "Nieuwe toegang geven en de oude weghalen"
            ],
            [
              "Een medewerker vertrekt",
              "Alle toegang stoppen op de laatste werkdag"
            ],
            [
              "Eens per kwartaal kijkt een systeemeigenaar de lijst na",
              "Toegang weghalen die niemand meer gebruikt"
            ]
          ],
          "why": "Iemand heeft toegang nodig voor zijn werk van vandaag, niet voor dat van vorig jaar. Alles wat blijft staan, kan een aanvaller gebruiken zonder dat het opvalt. De controle per kwartaal is het vangnet: daar vind je wat bij een wissel of vertrek toch is vergeten."
        }
      ],
      "situation": {
        "scene": "De plantmanager van een kunststofverwerker wil dat de machinebouwer een vast beheerdersaccount houdt op de nieuwe lijn: “Handig bij storingen, dan hoeft de monteur niet te wachten.”",
        "ask": "Wat zeg je, en wat stel je voor?",
        "model": "Snel helpen bij storingen wil ik ook. Maar een vast beheerdersaccount dat altijd openstaat, is precies wat aanvallers zoeken, en na een paar jaar weet niemand meer wie het wachtwoord kent. Laten we een persoonlijk account per monteur maken, met MFA, alleen voor deze lijn, dat wij per sessie vrijgeven, met een einddatum in het contract.",
        "rubric": [
          "Erkent de behoefte aan snelle hulp bij storingen",
          "Legt het risico uit van een vast account met brede rechten",
          "Stelt persoonlijke, beperkte en tijdelijke toegang voor"
        ]
      },
      "sayIt": "Leg een plantmanager in 60 seconden uit wat minimale rechten zijn en waarom ze de schade van een aanval beperken.",
      "terms": [
        {
          "term": "Minimale rechten",
          "def": "Principe: iedereen krijgt alleen de rechten die nodig zijn voor de taak, en niet langer dan nodig."
        },
        {
          "term": "Rolgebaseerde toegang",
          "def": "Rechten gekoppeld aan rollen zoals operator of engineer, in plaats van aan personen."
        },
        {
          "term": "Rechtenophoping",
          "def": "Oude rechten die blijven staan als iemand van functie wisselt."
        },
        {
          "term": "Toegangsreview",
          "def": "Periodieke controle door de eigenaar van wie welke rechten heeft."
        },
        {
          "term": "Beheerdersaccount",
          "def": "Apart account met beheerrechten, alleen voor beheerwerk, niet voor mail of internet."
        },
        {
          "term": "Gedeeld account",
          "def": "Eén login die door meerdere mensen wordt gebruikt, zodat niet te zien is wie wat deed."
        }
      ]
    },
    {
      "id": "eng.cyber.iec62443",
      "gist": "IEC 62443 verdeelt OT-beveiliging over eigenaar, dienstverlener en leverancier, en vraagt gelaagde verdediging: nooit vertrouwen op één maatregel.",
      "title": "OT-beveiliging en IEC 62443",
      "pre": [
        {
          hint: 'Volg de lijn van de eerste tekening tot het dagelijks gebruik. Op welke momenten kan de beveiliging misgaan, en wie is daar dan bij?',
          "q": "Een fabriek koopt een nieuwe lijn. Wie is volgens IEC 62443 verantwoordelijk voor de beveiliging ervan?",
          "options": [
            "Fabriek, integrator en leverancier, ieder voor een eigen deel",
            "De IT-afdeling van de fabriek in haar eentje, want die beheert het netwerk en de servers",
            "De systeemintegrator in zijn eentje, die de lijn bouwt en koppelt",
            "De leverancier van de PLC’s en de schermen in zijn eentje, via zijn productgarantie"
          ],
          "answer": "Fabriek, integrator en leverancier, ieder voor een eigen deel",
          "why": "Alle drie kunnen een gat laten: de leverancier in de PLC, de integrator in de manier waarop hij alles koppelt, de fabriek door het daarna niet bij te houden. De norm geeft ieder daarom eigen taken. Gaat het mis, dan staat wel jouw lijn stil. Stel je eisen dus al bij de inkoop."
        }
      ],
      "parts": [
        {
          "id": "differs",
          "title": "Waarom OT anders is",
          "teach": [
            "OT-beveiliging is een vak apart. Installaties gaan 15 tot 25 jaar mee, oude protocollen (de afgesproken talen tussen machines) kennen vaak geen wachtwoordcontrole, en de gevolgen zijn fysiek: kapotte machines, milieuschade, gevaar voor mensen.\n\nBekende voorbeelden: Stuxnet (ontdekt in 2010) saboteerde centrifuges in Iran door PLC’s te manipuleren. TRITON (2017) richtte zich op het veiligheidssysteem van een petrochemische fabriek in Saudi-Arabië: het systeem dat een installatie veilig stillegt als het misgaat."
          ],
          "why": [
            "Een fabrieksmachine is gebouwd om tientallen jaren te draaien en veilig te werken, niet om vaak bijgewerkt te worden. Faalt hij, dan gaat er iets kapot of raakt iemand gewond, dus snelle IT-gewoontes zoals vaak patchen gaan niet zomaar mee."
          ],
          "simpler": [
            "Denk aan een vuurtoren naast een telefoon. Een telefoon wordt om de paar jaar vervangen en elke week bijgewerkt. Een vuurtoren staat generaties, kan niet een nacht uit, en als hij faalt raken schepen in gevaar. OT is de vuurtoren, dus die heeft een eigen manier nodig om veilig te blijven."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "standard",
          "title": "De normenreeks",
          "teach": [
            "IEC 62443 is de internationale normenreeks voor de beveiliging van een industrieel automatiseringssysteem (industrial automation and control system, IACS): PLC’s, HMI’s, SCADA en de netwerken ertussen. De reeks komt uit de Amerikaanse ISA99-commissie en de IEC.\n\nDe reeks heeft vier groepen: algemeen (deel 1), beleid en procedures voor de fabriek (deel 2), eisen aan het systeem (deel 3) en eisen aan componenten (deel 4). Je hoeft de nummers niet te kennen; wel wie wat doet."
          ],
          "why": [
            "Een fabriek is een keten van eigenaar, bouwers en makers. Eén reeks met een deel voor elke schakel laat elke partij de volgende om dezelfde dingen vragen, in dezelfde woorden."
          ],
          "simpler": [
            "Denk aan het bouwbesluit. De eigenaar, de bouwer en de maker van deuren en ramen volgen één regelboek, elk met een eigen hoofdstuk. IEC 62443 is dat regelboek voor fabrieksbeveiliging, zodat je elke partij precies kunt vragen wat je nodig hebt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "roles",
          "title": "Drie rollen",
          "teach": [
            "Drie rollen verdelen het werk en elke rol levert iets anders. De asseteigenaar (asset owner), de fabriek, bezit de installatie en regelt een beveiligingsprogramma (deel 2-1). De dienstverlener (service provider), zoals de systeemintegrator of het onderhoudsbedrijf, bouwt of onderhoudt de installatie; deel 2-4 beschrijft wat je van een dienstverlener mag eisen. De productleverancier (product supplier) maakt de PLC’s, HMI’s en software: een veilig ontwikkelproces (deel 4-1) en componenten die aan deel 4-2 voldoen.\n\nZo kun je in een inkoopcontract precies vragen wat je nodig hebt."
          ],
          "why": [
            "Beveiliging kan falen in wat gemaakt is, in hoe het gebouwd is en in hoe het draait, en elk ligt in andere handen. Benoemen wie wat levert laat je het in een contract zetten."
          ],
          "simpler": [
            "Denk aan een restaurant. De maker bouwt veilige ovens, de installateur plaatst ze goed, en de eigenaar houdt de keuken schoon en volgt de regels. Is onduidelijk wie wat doet, dan kun je niemand aanspreken. De drie rollen maken dat duidelijk."
          ],
          "ask": [
            "r1",
            "r5"
          ]
        },
        {
          "id": "depth",
          "model": { "id": "eng.cyber.iec62443.depth", "after": 0 },
          "title": "Gelaagde verdediging",
          "teach": [
            "Kerngedachte is gelaagde verdediging (defence in depth): nooit vertrouwen op één maatregel. Lagen zijn bijvoorbeeld een afgesloten kast (fysiek), zones en firewalls (netwerk), persoonlijke accounts, het uitzetten van ongebruikte diensten en usb-poorten (hardening), bewaking en procedures.\n\nValt één laag weg, dan houdt de volgende de aanvaller nog op. Voor de consultant betekent het: beveiliging hoort in de machinespecificatie (URS, user requirement specification), niet pas bij de oplevering."
          ],
          "why": [
            "Geen enkele maatregel is perfect en aanvallers zoeken de opening in de maatregel die je kiest. Met meerdere verschillende lagen dekt de ene de opening in de andere af, dus de aanvaller moet door alle heen."
          ],
          "simpler": [
            "Denk aan een kasteel met een gracht, een muur, een poort, wachters en een binnentoren. Eén laag kan worden overgestoken, maar de volgende houdt de indringer tegen en geeft de wachters tijd om het te merken. Fabrieksbeveiliging stapelt lagen op dezelfde manier."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "purchase",
          "model": { "id": "eng.cyber.iec62443.purchase", "after": 0 },
          "title": "Beveiliging bij de inkoop",
          "teach": [
            "Experts discussiëren over certificering. Er bestaan certificaten voor componenten en ontwikkelprocessen (zoals ISASecure), maar veel fabrieken gebruiken de norm vooral als checklist bij inkoop.\n\nTypische fout: een nieuwe lijn kopen en pas bij de fabrieksacceptatietest (FAT, factory acceptance test) over beveiliging beginnen. Dan zijn standaardwachtwoorden en open poorten al ingebouwd. Scherpe vraag: “Staat in onze machinespecificatie welke IEC 62443-eisen de leverancier moet halen?”"
          ],
          "why": [
            "Standaardwachtwoorden en open poorten worden in de fabriek ingebouwd, waar ze vermijden weinig kost. Staat de lijn eenmaal, dan kost weghalen veel, dus de eis hoort vóór de bestelling in de specificatie."
          ],
          "simpler": [
            "Denk aan het bouwen van een huis. Een goed slot op de deur vragen terwijl het gebouwd wordt is makkelijk en goedkoop. De deur later uitzagen om er een te plaatsen is duur. Beveiligingseisen in de specificatie zetten is om het slot vragen voordat de bouwer begint."
          ],
          "example": {
            "kind": "worked",
            "text": "Een fabriek schrijft de specificatie (URS) voor een nieuwe verpakkingslijn.\n\nStap 1: de fabriek is asseteigenaar en bepaalt in welke zone de lijn komt en hoe streng die zone beveiligd moet zijn. Stap 2: de systeemintegrator moet als dienstverlener werken volgens IEC 62443-2-4: geen standaardwachtwoorden, ongebruikte poorten dicht, een lijst van alle verbindingen. Stap 3: de componenten moeten aantoonbaar voldoen aan IEC 62443-4-2, of de leverancier legt uit wat ontbreekt. Stap 4: toegang op afstand alleen via de jumphost van de fabriek. Stap 5: dit alles wordt getest bij de FAT."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat de OT-engineer zegt: “Als het niet in de URS staat, krijgen we standaardwachtwoorden en een open usb-poort. Achteraf betalen we meerwerk.”",
      "recall": [
        {
          hint: 'Kijk naar de drie letters voor het nummer. Wat voor organisatie is dat, en waartoe kan die je verplichten?',
          "q": "Een inkoper vraagt of IEC 62443 een wet is die jullie fabriek moet naleven. Wat is het juiste antwoord?",
          "options": [
            "Een Europese wet die fabrieken verplicht om beveiligingsincidenten te melden",
            "Nee: een normenreeks voor beveiliging van industriële automatisering",
            "Een veiligheidsnorm voor machines en hun beveiligingen",
            "Een certificaat dat de IT-afdeling van een bedrijf kan halen"
          ],
          "answer": "Nee: een normenreeks voor beveiliging van industriële automatisering",
          "why": "IEC 62443 beschrijft eisen voor fabriek, integrator en leverancier. Het is een norm, geen wet; wetten als NIS2 kunnen er wel naar verwijzen."
        },
        {
          hint: 'Welke partij rond een lijn heeft haar werk grotendeels al gedaan voordat jouw fabriek in beeld komt?',
          "q": "IEC 62443, de norm voor de beveiliging van fabriekssystemen, verdeelt de verantwoordelijkheid over rollen. Wat doet de productleverancier?",
          "options": [
            "Hij is eigenaar van de installatie en draagt het risico",
            "Hij ontwerpt en koppelt de lijn op locatie bij de fabriek",
            "Hij maakt de componenten, met een veilig ontwikkelproces",
            "Hij controleert namens de overheid of fabrieken veilig zijn"
          ],
          "answer": "Hij maakt de componenten, met een veilig ontwikkelproces",
          "why": "De leverancier maakt de PLC’s, schermen en software, en moet zorgen dat daar geen gaten in zitten. De fabriek is de eigenaar, en een integrator bouwt de onderdelen tot een lijn. De norm is geen wet, dus de leverancier controleert ook niemand namens de overheid."
        },
        {
          "q": "De schermen waarmee operators een lijn bedienen, draaien op Windows 7. Daarvoor komen sinds 2020 geen gratis updates meer. De lijn moet nog tot 2032 mee. Wat betekent dat voor de beveiliging?",
          "options": [
            "De lijn moet extra goed worden afgeschermd van andere netwerken",
            "Weinig: een oud systeem is geen doelwit voor aanvallers",
            "De lijn moet stoppen, want Windows 7 is verboden",
            "De leverancier van de lijn moet Windows 7 bijwerken"
          ],
          "answer": "De lijn moet extra goed worden afgeschermd van andere netwerken",
          "why": "Nieuwe lekken worden niet meer gedicht. In een fabriek kun je zulke schermen vaak niet snel vervangen. Dan wordt afschermen de belangrijkste verdediging: de lijn in een eigen deel van het netwerk, met een firewall ervoor."
        },
        {
          hint: 'Waarom legden de bouwers van een kasteel ook een gracht en een toren aan, in plaats van alleen de muur hoger te maken?',
          "q": "De directie wil de beveiliging van de fabriek vooral met één sterke firewall regelen. Wat is het bezwaar vanuit gelaagde verdediging?",
          "options": [
            "Een strenge firewall vertraagt het fabrieksnetwerk te veel",
            "Een firewall houdt aanvallers van buiten de fabriek helemaal niet tegen",
            "Een aparte firewall per verdieping van het gebouw werkt beter",
            "Als die ene laag faalt, is er niets meer dat de aanvaller stopt"
          ],
          "answer": "Als die ene laag faalt, is er niets meer dat de aanvaller stopt",
          "why": "Een firewall kan verkeerd zijn ingesteld, of iemand loopt er met een usb-stick omheen. Heb je ook sloten op de kasten, eigen accounts, bijgewerkte systemen en bewaking, dan loopt de aanvaller verderop alsnog vast. Eén laag mag dus een keer falen."
        },
        {
          "q": "Een fabriek koopt een nieuwe verpakkingslijn en wil die veilig volgens IEC 62443, de norm voor fabriekssystemen. Zet de stappen in volgorde.",
          "kind": "order",
          "items": [
            "De fabriek bepaalt in welke zone de lijn komt en hoe streng die moet zijn",
            "Eisen voor bouwer, onderdelen en toegang op afstand gaan in de inkoopeisen",
            "Bij de test in de fabriek van de bouwer wordt alles gecontroleerd"
          ],
          "why": "De asseteigenaar begint, want de zone en haar strengheid bepalen de eisen. Die eisen horen in de specificatie voordat er wordt besteld, en de test aan het eind controleert dat ze geleverd zijn."
        },
        {
          "q": "IEC 62443, de norm voor de beveiliging van fabriekssystemen, kent rollen en het idee van gelaagde verdediging. Wat hoort bij elk?",
          "kind": "match",
          "pairs": [
            [
              "Asseteigenaar",
              "Bezit de installatie en regelt een beveiligingsprogramma"
            ],
            [
              "Dienstverlener",
              "Bouwt of onderhoudt het systeem voor de eigenaar"
            ],
            [
              "Productleverancier",
              "Maakt de PLC’s, HMI’s en software"
            ],
            [
              "Gelaagde verdediging",
              "Meerdere lagen, zodat één fout niet alles openzet"
            ]
          ],
          "why": "Koop je een lijn, dan maakt de leverancier de onderdelen, bouwt een ander ze in, en blijf jij als eigenaar zitten met het risico. Daarom moet jij het overzicht houden. Gelaagde verdediging past daarbij: maakt een van hen een fout, dan is er nog een andere laag die de aanval stopt."
        }
      ],
      "situation": {
        "scene": "Inkoop wil een goedkopere verpakkingslijn kopen. De leverancier zegt: “Beveiliging is iets voor jullie IT, wij leveren een werkende machine.”",
        "ask": "Wat adviseer je inkoop?",
        "model": "Volgens IEC 62443 ligt een deel van de beveiliging juist bij de leverancier: geen standaardwachtwoorden, dichte poorten, een lijst van verbindingen, veilige updates. Laten we die eisen in de URS en het contract zetten, en de prijzen vergelijken mét die eisen. Achteraf dichttimmeren is duurder dan het goed inkopen.",
        "rubric": [
          "Legt uit dat de leverancier volgens IEC 62443 een eigen rol heeft",
          "Stelt voor eisen in URS en contract op te nemen",
          "Vergelijkt de kosten van achteraf repareren met goed inkopen"
        ]
      },
      "sayIt": "Leg een inkoper in 60 seconden uit wat IEC 62443 is en welke drie rollen erin staan.",
      "terms": [
        {
          "term": "IEC 62443",
          "def": "Internationale normenreeks voor beveiliging van industriële automatisering, voor fabriek, integrator en leverancier."
        },
        {
          "term": "Industrieel automatiseringssysteem",
          "def": "IACS: het geheel van PLC’s, HMI’s, SCADA en netwerken dat een installatie bestuurt."
        },
        {
          "term": "Asseteigenaar",
          "def": "Asset owner (IEC 62443): het bedrijf dat de installatie bezit en gebruikt, meestal de fabriek, en eindverantwoordelijk blijft."
        },
        {
          "term": "Dienstverlener",
          "def": "Service provider (IEC 62443): bouwt of onderhoudt de installatie, zoals een systeemintegrator; deel 2-4 stelt de eisen."
        },
        {
          "term": "Productleverancier",
          "def": "Product supplier (IEC 62443): maakt componenten zoals PLC’s, HMI’s en software; delen 4-1 en 4-2 stellen de eisen."
        },
        {
          "term": "Gelaagde verdediging",
          "def": "Meerdere lagen maatregelen, zodat één falende laag een aanvaller niet vrij baan geeft."
        }
      ]
    },
    {
      "id": "eng.cyber.zones",
      "gist": "Deel apparaten in zones met dezelfde beveiligingseisen en leg per conduit vast welke protocollen, poorten en richting zijn toegestaan.",
      "title": "Zones en conduits indelen",
      "pre": [
        {
          "q": "Een fabriek verdeelt haar netwerk in afgeschermde delen: zones. Eén systeem legt de installatie stil als er gevaar is. In welke zone zet je dat veiligheidssysteem?",
          "options": [
            "In die van de gewone besturing, want het hoort bij dezelfde machine",
            "In een eigen zone, apart van de gewone besturing",
            "In de zone tussen kantoor en fabriek, zodat kantoor het kan bewaken",
            "In de zone van kantoor, waar IT het snel kan bijwerken"
          ],
          "answer": "In een eigen zone, apart van de gewone besturing",
          "why": "Gaat er in de besturing iets mis, dan moet dit systeem de installatie nog veilig kunnen stoppen. Zit het in hetzelfde deel van het netwerk, dan kan één aanval ze allebei raken, en dat is gevaarlijk. Daarom krijgt het een eigen, strenger bewaakt deel, en geen plek waar kantoor bij kan."
        }
      ],
      "parts": [
        {
          "id": "method",
          "title": "De methode in vijf stappen",
          "teach": [
            "Zones en conduits zijn groepen apparaten en de gecontroleerde verbindingen ertussen. IEC 62443-3-2 geeft een vaste methode om ze te bepalen, in het kort:\n\nStap 1: het systeem in scope bepalen (system under consideration): wat hoort erbij en waar houdt het op? Stap 2: een eerste risicobeoordeling (risk assessment): wat is het ergste dat kan gebeuren? Stap 3: indelen in zones en conduits. Stap 4: per zone een gedetailleerde risicobeoordeling, die de strengheid (het securitylevel) bepaalt. Stap 5: de eisen vastleggen; de asseteigenaar keurt ze goed."
          ],
          "why": [
            "Risico bepaalt hoe streng een zone moet zijn, maar je kunt risico pas beoordelen als je weet wat het systeem is. Daarom loopt de methode van afbakening naar een eerste risicocheck, naar zones en terug naar risico in detail."
          ],
          "simpler": [
            "Denk aan het plannen van de brandveiligheid van een terrein. Eerst bepaal je welke gebouwen je bedoelt, dan wat er kan branden, dan deel je ze in brandcompartimenten en dan controleer je elk compartiment nauwkeurig. De zonemethode volgt dezelfde volgorde."
          ],
          "ask": [
            "r0",
            "r5"
          ]
        },
        {
          "id": "zone",
          "title": "Wat in een zone hoort",
          "teach": [
            "Een zone is een groep apparaten met dezelfde beveiligingseisen. Vuistregels voor het indelen: groepeer wat dezelfde functie, hetzelfde risico en dezelfde eigenaar heeft. Houd kantoor (IT) en besturing (OT) gescheiden.\n\nZet een veiligheidssysteem (safety instrumented system, SIS) in een eigen zone. Behandel draadloze apparaten en tijdelijk aangesloten laptops van servicemonteurs apart, net als apparaten van externe partijen."
          ],
          "why": [
            "Wat functie, risico en eigenaar deelt, kan één set regels en verdediging delen. Dingen met verschillend risico mengen dwingt de strengste regel voor alles af, of laat zwakke plekken open."
          ],
          "simpler": [
            "Denk aan de ruimtes van een ziekenhuis. Operatiekamers, afdelingen en de kantine hebben elk eigen regels over wie er mag komen. Alles in één open ruimte zou iedereen dwingen tot elke regel of geen enkele. Een zone groepeert wat dezelfde bescherming nodig heeft."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "conduit",
          "title": "Conduits en data-diodes",
          "teach": [
            "Een conduit is de verbinding tussen twee zones. Per conduit leg je vast: welke zones, welke protocollen en poorten, welke richting en wie de eigenaar is. Hoe minder conduits, hoe minder er te beheren valt.\n\nDe strengste vorm is een data-diode: hardware die verkeer letterlijk maar één kant op laat, bijvoorbeeld meetwaarden van OT naar kantoor. Terug kan er fysiek niets doorheen."
          ],
          "why": [
            "Elke verbinding tussen zones is een weg in of uit. Weinig verbindingen, elk met vaste poorten en richting, laten minder plekken om te bewaken. Een data-diode maakt de andere richting fysiek onmogelijk."
          ],
          "simpler": [
            "Denk aan een kasteel met een paar poorten, elk met een wachter die weet welke karren erdoor mogen. Meer poorten vragen meer wachters. Een data-diode is een poort met een draaihek in één richting: er kan iets naar buiten, maar niets kan terug naar binnen."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "layout",
          "model": { "id": "eng.cyber.zones.layout", "after": 0 },
          "title": "Een gebruikelijke indeling",
          "teach": [
            "Een gangbare indeling in een fabriek: een zone kantoor, een DMZ (tussennetwerk), een zone voor de fabrieksbrede systemen zoals MES, historian en SCADA-server, per lijn een celzone met PLC’s en HMI’s, en een eigen zone voor het veiligheidssysteem.\n\nDe zones hoeven niet de lagen van een fabrieksmodel te volgen, zoals het bekende Purdue-model: ze volgen het risico."
          ],
          "why": [
            "Er horen meerdere lagen te staan tussen internet en machines. Het tussennetwerk en de zone met fabrieksbrede systemen zorgen dat de cellen niet rechtstreeks vanaf kantoor bereikbaar zijn. Zones volgen risico, niet de lagen op een tekening."
          ],
          "simpler": [
            "Denk aan een haven met een buitenpoort, een douaneterrein, een opslagzone en dan de kades. Een vrachtwagen passeert elk controlepunt om de beurt. De fabrieksindeling werkt zo: kantoor, tussennetwerk, fabriekssystemen en dan de cellen met de machines."
          ],
          "example": {
            "kind": "worked",
            "text": "Een voedingsfabriek heeft kantoor, een DMZ, fabrieksbrede systemen (MES, historian), drie productielijnen en een ammoniakkoeling met een veiligheidssysteem.\n\nStap 1, zones: kantoor, DMZ, fabriekssystemen, lijn 1, lijn 2, lijn 3, koeling, veiligheidssysteem van de koeling: acht zones. Stap 2, conduits: kantoor–DMZ, DMZ–fabriekssystemen, fabriekssystemen naar elke lijn (drie), fabriekssystemen–koeling, koeling–veiligheidssysteem: zeven conduits. Stap 3: de koeling stuurt alleen meetwaarden naar buiten, dus daar komt een data-diode. Stap 4: per conduit noteren welke poorten en welke richting."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "finer",
          "title": "Hoe fijn, en verborgen wegen",
          "teach": [
            "Experts discussiëren over de fijnheid: één zone per lijn of per hal? Fijner geeft meer controle, maar meer conduits en regels om te onderhouden.\n\nTypische fout: zones op papier, terwijl in werkelijkheid alles op één switch in één VLAN (virtueel netwerk) hangt. Of usb-sticks en een 4G-modem als onzichtbare conduits. Scherpe vraag: “Welke verbindingen gaan er echt in en uit deze zone, ook usb en 4G?”"
          ],
          "why": [
            "Een zone bestaat alleen als haar grens echt is. Een gedeelde switch, een usb-stick of een 4G-modem omzeilt de grens en maakt van de zone een tekening. Fijnere zones geven meer controle, maar voegen regels toe om te onderhouden."
          ],
          "simpler": [
            "Denk aan een huis met een hek op de plattegrond. Heeft het hek een gat, of staat er een ladder tegenaan, dan beschermt het hek op papier niets. Usb-sticks en 4G-modems zijn de gaten en ladders van een fabriek, dus ze moeten ook meetellen."
          ],
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "Wat de OT-engineer zegt: “Mooie tekening, maar de servicemonteur prikt gewoon een laptop in de switch van lijn 2. Dat is ook een conduit.”",
      "recall": [
        {
          "q": "IEC 62443, de norm voor de beveiliging van fabriekssystemen, verdeelt een netwerk in zones (afgeschermde delen). Wat is daarbij de eerste stap?",
          "options": [
            "Een firewall kopen voor de productielijnen met de meeste PLC’s",
            "De PLC’s van de lijn vervangen door nieuwere modellen met beveiliging",
            "Vastleggen welk systeem je bekijkt en waar het ophoudt",
            "De zones overnemen uit de lagen van het Purdue-model"
          ],
          "answer": "Vastleggen welk systeem je bekijkt en waar het ophoudt",
          "why": "Eerst weten wat je bekijkt en waar het ophoudt; daarna de risico’s, en pas dan de zones en conduits."
        },
        {
          hint: 'Teken het: wat komt er nieuw bij op de tekening, en waarmee hangt dat aan de rest?',
          "q": "Een voedingsfabriek heeft haar netwerk verdeeld in afgeschermde delen (zones). Tussen twee zones loopt een bewaakte doorgang. Er komt een zesde productielijn bij, die alleen met de zone van de fabrieksbrede systemen hoeft te praten. Wat teken je erbij?",
          "options": [
            "Een zone voor de lijn en een bewaakte doorgang naar die systemen",
            "Een zone voor de lijn; de doorgang is er al voor de andere lijnen",
            "Een bewaakte doorgang; de lijn komt in de zone van de fabriekssystemen",
            "Niets: de lijn hangt aan dezelfde switch als de vijf andere lijnen"
          ],
          "answer": "Een zone voor de lijn en een bewaakte doorgang naar die systemen",
          "why": "De lijn krijgt een eigen zone, zodat een besmetting op lijn 6 niet meteen alle lijnen raakt. Haar doorgang, een conduit, leg je apart vast: welk verkeer mag erdoor, in welke richting en wie is de eigenaar. Een gedeelde switch zegt alleen waar de kabel zit, niet wat is afgeschermd."
        },
        {
          "q": "Je tekent hoe het fabrieksnetwerk is verdeeld in afgeschermde delen en welke verbindingen ertussen lopen. Een collega zegt: “Zet de usb-sticks van de monteurs er ook op.” Waarom heeft hij gelijk?",
          "options": [
            "Een stick maakt het netwerk in dat deel merkbaar trager",
            "Een stick kan een besturing van stroom voorzien en ontregelen",
            "De norm voor fabrieksbeveiliging verbiedt sticks in zo’n deel",
            "Een stick brengt gegevens naar binnen, om de firewall heen"
          ],
          "answer": "Een stick brengt gegevens naar binnen, om de firewall heen",
          "why": "Een firewall controleert alleen wat over het netwerk komt. Een monteur loopt met zijn stick gewoon naar binnen, en een virus erop loopt mee. Het is dus ook een verbinding, die je moet regelen: bijvoorbeeld eerst scannen op een aparte pc. De norm verbiedt sticks niet."
        },
        {
          hint: 'Denk aan de diode uit de elektronica. Welke eigenschap daarvan zou handig zijn tussen twee netwerken?',
          "q": "Een waterbedrijf wil meetwaarden uit de installatie naar kantoor sturen. Via die kabel mag niemand van buiten de installatie in. Het zet er een data-diode tussen. Wat doet dat apparaat?",
          "options": [
            "Het laat gegevens fysiek maar één kant op",
            "Het versleutelt de gegevens tussen de twee delen",
            "Het verdeelt de gegevens over twee kabels",
            "Het bewaart de meetwaarden voor later onderzoek"
          ],
          "answer": "Het laat gegevens fysiek maar één kant op",
          "why": "Een firewall is software met regels, en daar kan een fout in zitten. Een data-diode heeft alleen een zender aan de ene kant en een ontvanger aan de andere. De meetwaarden komen dus wel op kantoor, maar een aanvaller kan langs die weg niets terugsturen."
        },
        {
          "q": "Je verdeelt een fabrieksnetwerk in afgeschermde zones. Welke van deze krijgen een eigen zone, of worden apart gehouden? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het veiligheidssysteem (SIS) van de fabriek",
            "Draadloze apparaten op de werkvloer",
            "De drie PLC’s van één lijn, zelfde eigenaar en risico",
            "Apparaten van externe partijen"
          ],
          "answers": [
            "Het veiligheidssysteem (SIS) van de fabriek",
            "Draadloze apparaten op de werkvloer",
            "Apparaten van externe partijen"
          ],
          "why": "Een veiligheidssysteem, draadloze apparaten en externe partijen brengen elk een eigen risico mee. Apparaten met dezelfde functie, hetzelfde risico en dezelfde eigenaar horen bij elkaar."
        },
        {
          "q": "De norm IEC 62443 beschrijft hoe je een fabrieksnetwerk verdeelt in afgeschermde delen (zones) met bewaakte doorgangen (conduits). Zet de stappen in volgorde.",
          "kind": "order",
          "items": [
            "Bepalen welk systeem je bekijkt en waar het ophoudt",
            "Een eerste, grove risicobeoordeling maken",
            "Het systeem verdelen in afgeschermde delen en doorgangen",
            "Per deel het risico in detail beoordelen",
            "De eisen vastleggen en door de eigenaar laten goedkeuren"
          ],
          "why": "Weet je niet welk systeem je bekijkt, dan kun je geen risico bepalen. De eerste, grove beoordeling laat zien wat gevaarlijk is en dus apart moet; daarmee deel je in. Pas als de delen er zijn, kun je per deel in detail kijken. Uit die details volgen de eisen."
        }
      ],
      "situation": {
        "scene": "De OT-engineer van een chemiebedrijf heeft een zone-indeling getekend met zes zones. De netwerkbeheerder zegt: “Ik zet gewoon alles in VLAN 20, dat is overzichtelijk.”",
        "ask": "Hoe help je die twee bij elkaar te komen?",
        "model": "Eén VLAN is overzichtelijk, maar dan kan alles bij alles en is de tekening alleen papier. Kunnen we per zone een eigen VLAN maken, met de firewall ertussen als conduit? Dan maken we samen per conduit een lijstje: welke poorten, welke richting, wie is eigenaar. Zo blijft het beheersbaar en klopt het met de tekening.",
        "rubric": [
          "Legt uit dat één VLAN de zones tenietdoet",
          "Stelt per zone een VLAN met firewall als conduit voor",
          "Stelt een gezamenlijke conduitlijst met eigenaar voor"
        ]
      },
      "sayIt": "Leg een netwerkbeheerder in 60 seconden uit hoe je een fabriek in zones en conduits indeelt.",
      "terms": [
        {
          "term": "Systeem in scope",
          "def": "De afgebakende installatie die je beoordeelt: wat hoort erbij en waar houdt het op."
        },
        {
          "term": "Risicobeoordeling",
          "def": "Bepalen wat er mis kan gaan, hoe waarschijnlijk dat is en wat de gevolgen zijn."
        },
        {
          "term": "Zone",
          "def": "Groep apparaten met dezelfde beveiligingseisen, zoals één productielijn."
        },
        {
          "term": "Conduit",
          "def": "Gecontroleerde verbinding tussen twee zones, met vastgelegde poorten, richting en eigenaar."
        },
        {
          "term": "Veiligheidssysteem",
          "def": "SIS: systeem dat een installatie automatisch veilig stillegt bij gevaar."
        },
        {
          "term": "Data-diode",
          "def": "Hardware die verkeer fysiek maar één kant op laat."
        }
      ]
    },
    {
      "id": "eng.cyber.seclevels",
      "gist": "Een securitylevel zegt welke aanvaller een zone moet kunnen weerstaan; vergelijk per fundamentele eis het doel (SL-T) met het bereikte niveau (SL-A).",
      "title": "Securitylevels: hoe streng per zone",
      "pre": [
        {
          "q": "De norm IEC 62443 geeft elk deel van een fabrieksnetwerk een beveiligingsniveau (SL), van 1 tot 4. Hoe hoger, hoe sterker de aanvaller die je wilt tegenhouden. Waarin verschilt niveau 3 van niveau 2?",
          "options": [
            "Niveau 3 is voor delen met een firewall, niveau 2 voor delen zonder",
            "Niveau 3 vraagt een tweede firewall en een langer wachtwoord",
            "Niveau 3 rekent op een aanvaller die fabriekstechniek kent",
            "Niveau 3 is voor een deel met meer apparaten dan niveau 2"
          ],
          "answer": "Niveau 3 rekent op een aanvaller die fabriekstechniek kent",
          "why": "Bij niveau 2 denk je aan iemand die bewust binnen wil komen met eenvoudige middelen. Bij niveau 3 weet de aanvaller hoe een PLC werkt en heeft hij meer geld en tijd. Het niveau schrijft dus geen aantal firewalls voor: het zegt tegen wie je je wapent."
        }
      ],
      "parts": [
        {
          "id": "levels",
          "model": { "id": "eng.cyber.seclevels.levels", "after": 0 },
          "title": "Vier niveaus van aanvaller",
          "teach": [
            "Een securitylevel (SL) zegt hoe sterk een aanvaller is die een zone moet kunnen weerstaan. SL 1: per ongeluk of toevallig misbruik, zoals een monteur die de verkeerde laptop aansluit. SL 2: opzettelijk, met eenvoudige middelen en algemene kennis. SL 3: opzettelijk, met geavanceerde methoden, kennis van industriële systemen en redelijke middelen, zoals een georganiseerde criminele groep. SL 4: hetzelfde met ruime middelen en hoge motivatie, zoals een staat."
          ],
          "why": [
            "Fabrieken krijgen met verschillende aanvallers te maken, dus de norm noemt de aanvaller die een zone moet weerstaan. Dat maakt van “hoe veilig is veilig genoeg” een concrete keuze per zone."
          ],
          "simpler": [
            "Denk aan fietssloten. Een dun slot houdt een voorbijganger met een plotseling idee tegen. Een dik slot houdt een dief met gereedschap tegen. Een garagekluis is voor een professionele ploeg. Een securitylevel zegt voor welk soort indringer je het slot ontwerpt."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "kinds",
          "title": "Doel, capaciteit, bereikt",
          "teach": [
            "Er zijn drie soorten. Het doelniveau (SL-T, target) volgt uit de risicobeoordeling: zo streng moet deze zone zijn. Het capaciteitsniveau (SL-C, capability) is wat een component of systeem kan leveren, als het goed is ingesteld. Het bereikt niveau (SL-A, achieved) is wat je in de praktijk echt hebt gehaald.\n\nLigt het bereikte niveau lager dan het doel, dan heb je een gat (gap) en zijn er extra maatregelen nodig."
          ],
          "why": [
            "Drie niveaus beantwoorden drie vragen: wat de zone nodig heeft, wat een product kan en wat je echt hebt. Ze vergelijken laat zien waar het gat zit."
          ],
          "simpler": [
            "Denk aan een tentamen. Het doel is de voldoende, de capaciteit is wat de student op een goede dag kan en het bereikte niveau is de werkelijke uitslag. Het gat tussen uitslag en voldoende laat zien welke extra maatregelen nog nodig zijn."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "vector",
          "title": "Een rij van zeven",
          "teach": [
            "Een SL is niet één cijfer, maar een rij van zeven: één per fundamentele eis (foundational requirement). Die zeven zijn: identificatie en authenticatie, gebruikscontrole, systeemintegriteit, vertrouwelijkheid van data, beperkte datastroom, tijdige reactie op gebeurtenissen en beschikbaarheid van middelen.\n\nEen celzone kan bijvoorbeeld voor de meeste eisen doel 2 hebben, maar voor beperkte datastroom 3, omdat er een kwetsbaar veiligheidssysteem achter zit."
          ],
          "why": [
            "Een zone kan op één punt sterk zijn en op een ander zwak, zoals goed in inloggen maar slecht in het beperken van dataverkeer. Eén getal zou dat verbergen, dus elke eis krijgt een eigen niveau."
          ],
          "simpler": [
            "Denk aan een schoolrapport met een cijfer per vak in plaats van één gemiddelde. Een leerling kan hoog scoren voor wiskunde en laag voor talen. De rij van zeven niveaus laat zien waar een zone sterk is en waar hij tekortschiet."
          ],
          "example": {
            "kind": "faded",
            "text": "Een celzone heeft als doelniveau, per fundamentele eis van 1 tot 7: 2, 2, 2, 1, 3, 2, 2. De nieuwe HMI die je wilt plaatsen heeft als capaciteitsniveau: 1, 2, 2, 1, 2, 2, 2. Eis 1 (identificatie en authenticatie) blijft achter omdat de HMI alleen een gedeelde login kent.",
            "ask": "Bij welke fundamentele eisen schiet het HMI tekort, en welke maatregel past bij elk?",
            "reveal": "Twee gaten: eis 1 (capaciteit 1, doel 2) en eis 5, beperkte datastroom (capaciteit 2, doel 3).\n\nEis 1: persoonlijke logins via een centrale voorziening, of een compenserende maatregel zoals inloggen met een badge op een laag ervoor. Eis 5: oplossen op zoneniveau, met een conduit met strikte firewallregels of een data-diode. De andere vijf eisen worden gehaald."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "choose",
          "title": "Niveaus kiezen in de praktijk",
          "teach": [
            "In de praktijk kiezen veel fabrieken doel 2 voor gewone celzones en 3 voor kritieke delen; doel 4 is zeldzaam en duur. Vraag leveranciers naar het capaciteitsniveau per component, liefst aangetoond met een certificaat volgens IEC 62443-4-2 (zoals ISASecure), anders met een eigen verklaring.\n\nHeeft een component een lager capaciteitsniveau dan het doel van de zone, dan vang je dat op met maatregelen op zoneniveau, zoals een strengere conduit."
          ],
          "why": [
            "Hogere niveaus vragen meer bescherming en kosten meer, en de meeste fabrieken krijgen met gewone aanvallers te maken. Een niveau gaat dus alleen omhoog waar het risico hoog is, en de rest vang je op zoneniveau op."
          ],
          "simpler": [
            "Denk aan de sloten van een huis. De voordeur krijgt een sterk slot, het tuinhuisje een eenvoudig slot en een zwak raamgrendeltje wordt met een stang beveiligd. Fabrieken kiezen niveaus zo: streng waar het risico hoog is, en extra maatregelen rond een zwak onderdeel."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "marketing",
          "title": "Een claim van de leverancier lezen",
          "teach": [
            "Experts waarschuwen voor marketing: “onze PLC is SL 2” betekent hooguit capaciteitsniveau 2, en alleen als hij goed is ingesteld. Het zegt niets over je zone.\n\nTypische fouten: overal doel 4 eisen, wat onbetaalbaar is, of een doelniveau kiezen zonder risicobeoordeling eronder. Scherpe vraag: “Welk doelniveau hoort bij deze zone, en op welke risicobeoordeling is dat gebaseerd?”"
          ],
          "why": [
            "Het niveau van een product zegt alleen wat het in de beste opstelling kan leveren. Je zone hangt ook af van de instelling en wat eromheen staat, dus het etiket van een product kan niet voor de zone instaan."
          ],
          "simpler": [
            "Denk aan een auto die als vijfsterrenveilig wordt verkocht. De beoordeling beschrijft de auto onder testomstandigheden, niet hoe jij rijdt en niet of de gordels om zijn. Een component met een securitylevel is hetzelfde: de zone haalt dat niveau pas als alles eromheen goed is ingesteld."
          ],
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat de leverancier zegt: “Onze PLC is gecertificeerd voor SL 2.” Wat de OT-engineer terugzegt: “Mooi. En hoe stel ik hem in zodat mijn zone dat ook haalt?”",
      "recall": [
        {
          hint: 'De leverancier noemt dit getal voordat de component bij jou hangt. Wat kan hij op dat moment weten, en wat niet?',
          "q": "Een leverancier zegt dat zijn machinebesturing (PLC) beveiligingsniveau 2 aankan. De norm IEC 62443 noemt dat het capaciteitsniveau (SL-C). Wat weet je dan over jouw installatie?",
          "options": [
            "Welk niveau jouw deel van het netwerk nu echt haalt",
            "Hoeveel aanvallen op de installatie het per jaar stopt",
            "Welk niveau jouw deel van het netwerk nodig heeft",
            "Wat het onderdeel kan halen, als jij het goed instelt"
          ],
          "answer": "Wat het onderdeel kan halen, als jij het goed instelt",
          "why": "Het getal gaat over het product, niet over jouw fabriek. Laat je het standaardwachtwoord staan, dan haal je het niveau niet. Wat een deel van je netwerk echt bereikt (SL-A), hangt dus ook af van de instellingen en van de apparaten eromheen."
        },
        {
          "q": "IEC 62443 werkt met doelniveaus voor beveiliging. Een productiecel zit op juistheid en beschikbaarheid boven het doel, op geheimhouding van gegevens eronder. Een manager zegt: “Per saldo halen we het doel.” Wat is het juiste antwoord?",
          "options": [
            "Mee eens: twee boven het doel maken één eronder goed, dus de zone is in orde",
            "Mee eens: in een fabriek gaat beschikbaarheid voor, dus dit gat telt niet mee",
            "Niet mee eens: een eis telt apart, dus bij geheimhouding blijft er een gat",
            "Niet mee eens: een zone telt als haar zwakste punt, dus de andere twee zakken mee"
          ],
          "answer": "Niet mee eens: een eis telt apart, dus bij geheimhouding blijft er een gat",
          "hint": "Wat doet sterkte op het ene punt voor het andere?",
          "why": "De norm stelt zeven soorten eisen, en elke soort heeft een eigen doel. Dat de cel blijft draaien, helpt niet als iemand de recepten kopieert. Het gat bij geheimhouding vraagt dus een eigen maatregel, zoals versleutelen of minder mensen toegang geven."
        },
        {
          "q": "De norm IEC 62443 kent beveiligingsniveaus van 1 (tegen vergissingen) tot 4 (tegen de zwaarste aanvallers). Een ontslagen chauffeur wil wraak. Hij probeert op het fabrieksnetwerk te komen met een wachtwoord dat hij nog kent. Van machinebesturing weet hij niets. Wat is het laagste niveau dat bedoeld is om zo iemand tegen te houden?",
          "options": [
            "Niveau 2: hij wil bewust kwaad, met eenvoudige middelen",
            "Niveau 4: hij heeft een sterke reden om door te zetten",
            "Niveau 1: hij is geen hacker en hij werkt in zijn eentje",
            "Niveau 3: hij kent het bedrijf en de mensen van binnenuit"
          ],
          "answer": "Niveau 2: hij wil bewust kwaad, met eenvoudige middelen",
          "why": "Hij komt met opzet, dus dit is meer dan de vergissing van niveau 1. Zijn middel is een oud wachtwoord: niveau 2. Voor niveau 3 moet een aanvaller de techniek van de fabriek kennen, niet alleen de mensen. Voor niveau 4 komt daar heel veel geld en tijd bij; een sterke reden alleen is niet genoeg."
        },
        {
          "q": "Een leverancier zegt: “Onze machinebesturing is gecertificeerd voor beveiligingsniveau 2, dus jullie deel van het netwerk haalt nu ook niveau 2.” Wat klopt daar niet aan?",
          "options": [
            "Een leverancier mag zijn eigen product niet beoordelen",
            "Eén onderdeel zegt nog niets over het hele deel",
            "De norm geldt voor netwerken en niet voor apparaten",
            "De besturing moet bij jullie nog eens getest worden"
          ],
          "answer": "Eén onderdeel zegt nog niets over het hele deel",
          "why": "De besturing (PLC) is één apparaat, en haar certificaat kan gewoon kloppen. Of het hele deel van het netwerk, een zone, niveau 2 haalt, hangt ook af van de andere apparaten, de doorgangen en de instellingen. Een gecertificeerde PLC waarop het standaardwachtwoord nog staat, houdt een aanvaller nauwelijks tegen."
        },
        {
          "q": "Een fabriek kiest voor elk deel van haar netwerk hoe sterk het beveiligd moet zijn: van 1 (tegen vergissingen) tot 4 (tegen aanvallers met heel veel middelen). Wat is verstandig? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Niveau 2 voor gewone lijnen, niveau 3 voor de meest kritieke",
            "Overal niveau 4 kiezen, zodat je het zekerst zit",
            "Leveranciers vragen welk niveau hun apparaat aankan",
            "Een zwakker apparaat achter een strengere firewall zetten"
          ],
          "answers": [
            "Niveau 2 voor gewone lijnen, niveau 3 voor de meest kritieke",
            "Leveranciers vragen welk niveau hun apparaat aankan",
            "Een zwakker apparaat achter een strengere firewall zetten"
          ],
          "why": "Je kiest per deel, naar wat er mis kan gaan. Overal niveau 4 kost heel veel geld zonder dat het risico dat vraagt. Wat een apparaat zelf aankan, weet alleen de leverancier. Haalt het te weinig, dan hoef je het niet meteen te vervangen: je kunt de weg ernaartoe strenger bewaken."
        },
        {
          "q": "De norm IEC 62443 kent vier beveiligingsniveaus (SL), elk tegen een sterkere aanvaller. Vier fabrieken vertellen wie ze buiten willen houden. Welk niveau past bij wie?",
          "kind": "match",
          "pairs": [
            [
              "SL 1",
              "Een collega die per ongeluk op het verkeerde scherm een instelling wijzigt"
            ],
            [
              "SL 2",
              "Een scholier die expres inlogt met een wachtwoord dat hij online vond"
            ],
            [
              "SL 3",
              "Een bende die losgeld wil en weet hoe een PLC werkt"
            ],
            [
              "SL 4",
              "Een buitenlandse dienst die de installatie kent en er jaren aan besteedt"
            ]
          ],
          "why": "De niveaus lopen op in opzet, kennis en middelen. Tegen een vergissing helpt al een wachtwoord op het scherm; tegen een staat heb je veel meer nodig. Zo kies je per deel van de fabriek een niveau dat past bij wie je echt kunt verwachten."
        }
      ],
      "situation": {
        "scene": "Bij een farmaceutisch bedrijf wil de nieuwe securitymanager voor alle zones doelniveau 4. De OT-manager vindt dat onbetaalbaar en wil “gewoon niks” vastleggen.",
        "ask": "Hoe help je ze naar een verdedigbare keuze?",
        "model": "Doel 4 overal is onbetaalbaar, en niets vastleggen geeft geen houvast. Laten we per zone een korte risicobeoordeling doen: wat is het ergste gevolg en wie zou het proberen? Dan komt er waarschijnlijk 2 uit voor gewone lijnen en 3 voor de kritieke delen. Die keuze kunnen we aan een toezichthouder of auditor uitleggen.",
        "rubric": [
          "Erkent beide standpunten",
          "Stelt een risicobeoordeling per zone voor als basis",
          "Komt uit op een gedifferentieerd doelniveau dat verdedigbaar is"
        ]
      },
      "sayIt": "Leg een OT-manager in 60 seconden uit wat het verschil is tussen doelniveau, capaciteitsniveau en bereikt niveau.",
      "terms": [
        {
          "term": "Securitylevel",
          "def": "Niveau 1 tot 4 dat zegt hoe sterke aanvaller een zone moet kunnen weerstaan."
        },
        {
          "term": "Doelniveau",
          "def": "SL-T: het securitylevel dat een zone volgens de risicobeoordeling moet halen."
        },
        {
          "term": "Capaciteitsniveau",
          "def": "SL-C: het securitylevel dat een component kan leveren als hij goed is ingesteld."
        },
        {
          "term": "Bereikt niveau",
          "def": "SL-A: het securitylevel dat een zone in de praktijk echt haalt."
        },
        {
          "term": "Fundamentele eis",
          "def": "Een van de zeven beveiligingsgebieden van IEC 62443, zoals identificatie of beperkte datastroom."
        }
      ]
    },
    {
      "id": "eng.cyber.otpatch",
      "gist": "Patch in OT risicogestuurd: eerst wat bereikbaar is en echt misbruikt wordt; kan patchen nog niet, dan verkleint een compenserende maatregel het risico.",
      "title": "Toegang op afstand en patchen in OT",
      "pre": [
        {
          "q": "In de bedieningsschermen van een lijn zit een lek met ernstscore 9,8 op een schaal van 10. De machinebouwer heeft de update nog niet goedgekeurd, en de lijn kan pas in augustus stil. Wat doe je nu?",
          "options": [
            "Vandaag updaten, ook zonder goedkeuring, want 9,8 is kritiek",
            "Wachten: zonder goedkeuring van de bouwer kun je nog niets doen",
            "De schermen loskoppelen en de lijn tot augustus met de hand draaien",
            "Nu de toegang tot de schermen beperken, en in augustus updaten"
          ],
          "answer": "Nu de toegang tot de schermen beperken, en in augustus updaten",
          "why": "Een update die de bouwer niet heeft getest, kan de lijn stilleggen. Alleen wachten laat het lek maanden open. Laat de firewall daarom nu alleen het nodige verkeer naar de schermen door: een compenserende maatregel. In augustus installeer je de update, als de bouwer die heeft goedgekeurd."
        }
      ],
      "parts": [
        {
          "id": "remote",
          "title": "Veilige toegang op afstand",
          "teach": [
            "Toegang op afstand (remote access) loopt via een jumphost, een bewaakte tussencomputer in het fabrieksnetwerk waar externe monteurs langs moeten. Goede praktijk daarbovenop: een persoonlijk account per monteur, MFA, een sessie die de fabriek per keer vrijgeeft en daarna weer dichtzet, een tijdvenster, opname of logging van wat er gebeurt, en toegang tot alleen die ene machine.\n\nIn incidentrapporten komt slecht beveiligde toegang op afstand steeds terug als manier om binnen te komen, vaak via software die altijd aan staat."
          ],
          "why": [
            "Toegang op afstand is een deur die per ontwerp naar buiten openstaat. Hem koppelen aan een persoon, een sessie en een log houdt de deur dicht als niemand hem nodig heeft, en toont wie erdoor ging."
          ],
          "simpler": [
            "Denk aan een bouwer die in je huis moet werken terwijl je weg bent. Je geeft de bouwer geen sleutel voor altijd. Je doet de deur open voor de klus, noteert wie er binnenkwam en wanneer, en sluit af als de klus klaar is."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "cvss",
          "title": "CVE, CVSS en KEV",
          "teach": [
            "Een CVE (Common Vulnerabilities and Exposures) is het openbare nummer van een bekende kwetsbaarheid, zoals CVE-2017-0144: het Windows-lek dat NotPetya in 2017 gebruikte. De CVSS-score (Common Vulnerability Scoring System) geeft de ernst van 0 tot 10.\n\nMaar in OT is de score alleen niet genoeg. Wat telt is: is het lek bereikbaar vanaf waar een aanvaller zit, en wordt het al misbruikt? De KEV-catalogus van CISA (known exploited vulnerabilities) somt lekken op die aantoonbaar worden misbruikt: een sterker signaal dan de score."
          ],
          "why": [
            "Een score meet hoe erg een lek in het algemeen kan zijn, niet of iemand er in jouw fabriek bij kan of het gebruikt. Bereikbaarheid en echt gebruik bepalen het werkelijke risico."
          ],
          "simpler": [
            "Denk aan een stormwaarschuwing die zegt dat de storm zeer zwaar is. Dat zegt niet of hij over jouw dorp trekt. Bij een lek is de score hoe zwaar de storm is. Je vraagt nog steeds: kan het ons bereiken, en slaat het al toe bij anderen?"
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "process",
          "title": "Het patchproces",
          "teach": [
            "IEC TR 62443-2-3 beschrijft het patchproces in stappen. Weet wat je hebt (de assetinventaris). Volg meldingen van leveranciers en van CISA (ICS advisories). Beoordeel of het lek jou raakt. Wacht op de gekwalificeerde patch: de goedkeuring van de leverancier voor jouw systeem. Test op een testsysteem of één lijn. Installeer in het patchvenster, een geplande stop. Zorg dat je terug kunt (back-out plan)."
          ],
          "why": [
            "Een patch kan een machine net zo goed kapotmaken als repareren. Elke stap beschermt daartegen: weten wat geraakt wordt, op goedkeuring wachten, testen en een weg terug houden voordat je een draaiende lijn aanraakt."
          ],
          "simpler": [
            "Denk aan een piloot voor het opstijgen: welk toestel, de berichten lezen, de besturing testen en pas dan gaan, met een plan voor als iets faalt. Patchen in een fabriek volgt die routine, omdat een lijn niet zomaar herstart als een patch misgaat."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "compensate",
          "title": "Compenserende maatregelen",
          "teach": [
            "Zolang patchen niet of nog niet kan, verkleint een compenserende maatregel (compensating control) het risico. Voorbeelden: een strengere firewallregel, een ongebruikte dienst of poort uitzetten, alleen goedgekeurde programma’s laten draaien (application whitelisting), de route naar internet weghalen, of extra bewaking.\n\nEen sterkere vorm is virtueel patchen (virtual patching): een inbraakpreventiesysteem in het netwerk dat aanvallen op juist dat lek herkent en tegenhoudt. Leg elke zo’n maatregel vast met een einddatum, anders wordt tijdelijk permanent."
          ],
          "why": [
            "Een lek kan alleen misbruikt worden als de aanvaller erbij kan. De route blokkeren, de dienst uitzetten of het verkeer bewaken verlaagt het risico zonder de machine zelf aan te raken."
          ],
          "simpler": [
            "Denk aan een kapot slot op een schuur dat pas in het voorjaar vervangen kan worden. Intussen leg je een balk voor de deur, zet je een lamp op het pad en een briefje om te controleren. Compenserende maatregelen zijn de balk en de lamp: ze verlagen het risico tot de echte reparatie, en je noteert wanneer ze weg moeten."
          ],
          "ask": [
            "r1",
            "r5"
          ]
        },
        {
          "id": "balance",
          "title": "Patchen op risico",
          "teach": [
            "Experts botsen tussen “alles patchen” en “draait het, blijf eraf”. De verstandige middenweg is risicogestuurd: eerst wat bereikbaar is en echt misbruikt wordt, de rest in gewone stops.\n\nTypische fouten: geen assetinventaris, waardoor bij een melding niemand weet of je geraakt bent; en hulpsoftware van de bouwer voor toegang op afstand die altijd aanstaat. Scherpe vraag: “Hoe lang duurt het van een kritieke melding tot de patch op onze lijnen, en wat doen we in de tussentijd?”"
          ],
          "why": [
            "Alles tegelijk patchen kan niet met weinig geplande stops, en niets doen laat misbruikte lekken open. Ordenen op bereik en gebruik besteedt de weinige stops waar een aanvaller echt zou toeslaan."
          ],
          "simpler": [
            "Denk aan een brandweercommandant met maar een paar wagens op een hete zomerdag. De commandant stuurt ze eerst naar de gebouwen die het meest bloot staan en al roken, niet naar de gebouwen die alleen oud lijken. Patchen in OT werkt zo: de weinige stops gaan naar de lekken die het meest bloot staan en misbruikt worden."
          ],
          "example": {
            "kind": "faded",
            "text": "Op 36 HMI’s moet een beveiligingspatch. Per geplande stop lukt het om er 6 te doen: testen, installeren, herstarten en controleren. Er is elke 6 weken een geplande stop.\n\nDe HMI’s die bereikbaar zijn vanuit de DMZ lopen het meeste risico.",
            "ask": "Hoe lang duurt het voordat alle 36 HMI’s gepatcht zijn, en wat doe je tot die tijd?",
            "reveal": "36 / 6 = 6 stops; 6 × 6 weken = 36 weken, zo’n acht maanden.\n\nIn de tussentijd: de HMI’s die bereikbaar zijn vanuit de DMZ als eerste patchen, de poort van het lek blokkeren vanaf buiten de zone (compenserende maatregel, met einddatum), en extra letten op verkeer naar die poort. Vraag ook of een extra korte stop de doorlooptijd kan halveren."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat de machinebouwer zegt: “Die patch hebben we nog niet getest op jullie versie. Geef ons twee weken; blokkeer tot die tijd poort 445 vanaf buiten de zone.”",
      "recall": [
        {
          "q": "Een leverancier meldt een lek in een apparaat dat jullie ook hebben. De ernstscore (CVSS) is 9,8 op een schaal van 10. Je baas vraagt of de fabriek nu groot gevaar loopt. Wat kun je op grond van die score zeggen?",
          "options": [
            "Dat het lek op zich ernstig is; ons eigen risico moeten we nog nagaan",
            "Dat aanvallers het lek op dit moment bij andere bedrijven gebruiken",
            "Dat de fabriek groot gevaar loopt en het apparaat vandaag uit moet",
            "Dat de leverancier al een goedgekeurde update voor ons klaar heeft"
          ],
          "answer": "Dat het lek op zich ernstig is; ons eigen risico moeten we nog nagaan",
          "why": "De score kijkt alleen naar het lek: hoe makkelijk is het te misbruiken en wat richt het aan? Hij weet niet of het apparaat bij jullie achter een firewall staat. Kijk dus zelf of een aanvaller erbij kan, en in de KEV-lijst of het lek echt misbruikt wordt."
        },
        {
          "q": "In de besturing (PLC) van een lijn zit een kritiek lek. De leverancier heeft een update, maar die kan er pas bij de jaarlijkse stop op, over acht maanden. Wat doe je intussen?",
          "options": [
            "De toegang tot de PLC beperken, met een einddatum erbij",
            "Niets, want het lek verdwijnt toch bij de jaarlijkse stop",
            "De lijn stilzetten en wachten op de jaarlijkse stop",
            "De update toch nu installeren, terwijl de lijn draait"
          ],
          "answer": "De toegang tot de PLC beperken, met een einddatum erbij",
          "why": "Een compenserende maatregel, zoals een strengere firewallregel, maakt misbruik moeilijker zolang het lek er nog zit. Zonder einddatum vergeet iedereen dat er nog een update moet komen. Updaten terwijl de lijn draait kan de machine onverwacht laten stoppen of bewegen."
        },
        {
          "q": "De machinebouwer moet soms vanaf zijn kantoor in jullie machine kunnen, om een storing op te lossen. Hackers komen vaak via zo’n verbinding binnen. Welke afspraak is het veiligst?",
          "options": [
            "Eén account met tweestapsinlog, dat voor het gemak open blijft staan",
            "Een account per monteur met tweestapsinlog, dat jullie per keer openzetten",
            "Hulpsoftware op het bedieningsscherm die aan blijft, voor snelle hulp",
            "Een eigen 4G-modem in de schakelkast, buiten het fabrieksnetwerk om"
          ],
          "answer": "Een account per monteur met tweestapsinlog, dat jullie per keer openzetten",
          "why": "Zo weet je wie er binnen is, wanneer en wat de monteur deed, en staat de deur alleen open als het nodig is. Een account dat open blijft, hulpsoftware die aan blijft of een eigen modem is ook een ingang als niemand hulp vraagt. Van een modem in de kast weet IT vaak niet eens dat hij er is."
        },
        {
          hint: 'Je kunt dit kwartaal maar een paar lekken dichten en veel scoren hoog. Wat helpt je kiezen?',
          "q": "CISA, de Amerikaanse cyberdienst, houdt een lijst van lekken bij: de KEV-catalogus. Waarom zegt die in een fabriek vaak meer dan alleen de ernstscore (CVSS) van een lek?",
          "options": [
            "Hij geeft een hogere score dan CVSS voor OT-lekken",
            "Hij bevat lekken in Europese producten en systemen",
            "Hij laat zien welke lekken aantoonbaar worden misbruikt",
            "Hij vervangt de goedkeuring van de leverancier voor een patch"
          ],
          "answer": "Hij laat zien welke lekken aantoonbaar worden misbruikt",
          "why": "Met beperkte stops wil je eerst de lekken dichten die aanvallers echt gebruiken. Een hoge score op een onbereikbaar lek kan wachten."
        },
        {
          "q": "Er is een nieuw lek bekend in apparaten zoals er in je fabriek staan. Zet de stappen van het bijwerken (patchen) in volgorde.",
          "kind": "order",
          "items": [
            "Weten wat je hebt: de assetinventaris",
            "Beoordelen of het lek jou raakt",
            "Wachten op de goedkeuring van de leverancier",
            "Testen op een testsysteem of één lijn",
            "Installeren in het patchvenster, met een weg terug"
          ],
          "why": "Zonder lijst weet je niet of je dat apparaat hebt. Raakt het lek jullie niet, dan stopt het daar en spaar je een stilstand uit. Een update die de leverancier niet goedkeurde, hoef je niet te testen. En pas na een geslaagde test durf je hem op de lijn te zetten, met een manier om terug te gaan."
        },
        {
          "q": "Een leverancier meldt een lek in een apparaat dat jullie gebruiken. In het bericht en in jullie overleg erover vallen vier termen. Wat betekent elk?",
          "kind": "match",
          "pairs": [
            [
              "CVE",
              "Het openbare nummer van een bekend lek"
            ],
            [
              "CVSS",
              "Een ernstscore van 0 tot 10"
            ],
            [
              "KEV-catalogus",
              "Een lijst van lekken die aantoonbaar worden misbruikt"
            ],
            [
              "Virtueel patchen",
              "Aanvallen op het lek tegenhouden in het netwerk, zonder update"
            ]
          ],
          "why": "Een CVE benoemt het lek en CVSS scoort het in het algemeen. De KEV-lijst laat zien wat echt wordt misbruikt, en virtueel patchen blokkeert dat in het netwerk terwijl de machine blijft zoals hij is."
        }
      ],
      "situation": {
        "scene": "Een leverancier van robotcellen wil permanent hulpsoftware voor toegang op afstand op de HMI’s laten draaien: “Dan kunnen we storingen meteen oplossen, ook ’s nachts.”",
        "ask": "Wat zeg je, en wat bied je aan?",
        "model": "Snelle hulp willen we ook. Maar software die altijd aanstaat is een open deur naar onze lijn. We bieden toegang via onze jumphost: een persoonlijk account per monteur met MFA, een sessie die onze storingsdienst binnen vijf minuten vrijgeeft, ook ’s nachts, met logging. Dat zetten we in het servicecontract.",
        "rubric": [
          "Erkent de wens voor snelle hulp",
          "Legt uit waarom altijd-aan-toegang een risico is",
          "Biedt toegang via jumphost met MFA, vrijgave per sessie en logging"
        ]
      },
      "sayIt": "Leg een productiemanager in 60 seconden uit waarom je in OT niet meteen elke patch installeert, en wat je in de tussentijd doet.",
      "terms": [
        {
          "term": "Toegang op afstand",
          "def": "Inloggen op systemen van buitenaf, bijvoorbeeld door een machinebouwer."
        },
        {
          "term": "CVE",
          "def": "Openbaar nummer van een bekende kwetsbaarheid, zoals CVE-2017-0144."
        },
        {
          "term": "CVSS",
          "def": "Score van 0 tot 10 voor de ernst van een kwetsbaarheid."
        },
        {
          "term": "KEV-catalogus",
          "def": "Lijst van CISA met kwetsbaarheden die aantoonbaar worden misbruikt."
        },
        {
          "term": "Virtueel patchen",
          "def": "Aanvallen op één bekend lek in het netwerk tegenhouden, bijvoorbeeld met een inbraakpreventiesysteem, tot de echte patch erop zit."
        },
        {
          "term": "Compenserende maatregel",
          "def": "Andere bescherming die het risico verkleint zolang een systeem (nog) niet gepatcht kan worden; leg hem vast met een einddatum."
        }
      ]
    },
    {
      "id": "eng.cyber.nis2",
      "gist": "NIS2 is de Europese richtlijn voor cyberbeveiliging; in Nederland is hij omgezet in de Cyberbeveiligingswet, met zorgplicht, meldplicht, registratieplicht en toezicht.",
      "title": "NIS2 en de Cyberbeveiligingswet",
      "pre": [
        {
          "q": "In het najaar van 2026 zegt een directeur: “Die Nederlandse cyberwet komt er pas in 2028. We hebben nog alle tijd.” Wat klopt?",
          "options": [
            "De Nederlandse wet geldt al sinds augustus 2026",
            "De Nederlandse wet gaat eerder in, begin 2027",
            "De Nederlandse wet geldt al sinds oktober 2024",
            "De Nederlandse wet gaat inderdaad pas in 2028 in"
          ],
          "answer": "De Nederlandse wet geldt al sinds augustus 2026",
          "why": "Landen moesten de Europese regels van NIS2 uiterlijk 17 oktober 2024 in een eigen wet zetten, maar Nederland was te laat. De Cyberbeveiligingswet ging in op 15 augustus 2026. Wie eronder valt, moet dus nu al incidenten melden en zich aanmelden."
        }
      ],
      "parts": [
        {
          "id": "directive",
          "title": "Een richtlijn, geen wet",
          "teach": [
            "NIS2 is een Europese richtlijn (Richtlijn (EU) 2022/2555) voor de cyberbeveiliging van belangrijke organisaties. Hij volgt de eerste NIS-richtlijn uit 2016 op en geldt voor veel meer sectoren en bedrijven.\n\nEen richtlijn werkt niet rechtstreeks: elk land moet hem omzetten in een eigen wet. De deadline daarvoor was 17 oktober 2024. Veel landen, waaronder Nederland, waren te laat."
          ],
          "why": [
            "Een EU-richtlijn stelt een doel en laat de route aan de lidstaat, dus hij bindt niemand zolang er geen nationale wet is. Daarom kunnen deadlines en nationale wetten verschillen."
          ],
          "simpler": [
            "Denk aan een hoofdkantoor dat elk filiaal dezelfde opdracht stuurt: bereik dit resultaat voor deze datum. Elk filiaal schrijft zelf de lokale regels om er te komen. De richtlijn is de opdracht en de wet van elk land is de versie van het filiaal."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "dutch",
          "title": "De Nederlandse wet en haar datum",
          "teach": [
            "In Nederland heet die wet de Cyberbeveiligingswet (Cbw). Hij vervangt de oudere Wet beveiliging netwerk- en informatiesystemen (Wbni). De Tweede Kamer stemde in op 15 april 2026, de Eerste Kamer op 7 juli 2026, en volgens het Staatsblad (2026, 187 en 189) geldt de wet sinds 15 augustus 2026.\n\nDe details staan in het Cyberbeveiligingsbesluit en ministeriële regelingen. Wetgeving kan nog bijgesteld worden: controleer de actuele stand bij het NCSC."
          ],
          "why": [
            "Een wet kent meerdere stappen: beide Kamers stemmen en een uitvoeringsbesluit vult de details in. Daarom kan de datum van inwerkingtreding achterlopen op de Europese deadline, en kunnen details nog veranderen."
          ],
          "simpler": [
            "Denk aan een wegenproject. Het plan wordt door gemeente en provincie goedgekeurd en de precieze regels voor de kruisingen worden daarna geschreven. Tot de laatste papieren getekend zijn, kan een detail nog verschuiven. Daarom check je de actuele stand bij het NCSC."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "four",
          "title": "Vier verplichtingen",
          "teach": [
            "De wet legt vier dingen op. De zorgplicht (duty of care): passende maatregelen nemen om je systemen te beveiligen. De meldplicht (reporting obligation): ernstige incidenten snel melden. De registratieplicht (registration obligation): je inschrijven bij het NCSC (Nationaal Cyber Security Centrum) met je gegevens en sector. En toezicht: per sector houdt een toezichthouder in de gaten of je het doet; voor makers van elektronica, elektrische apparatuur, machines en voertuigen is dat de Rijksinspectie Digitale Infrastructuur (RDI).\n\nDaarbovenop is het bestuur zelf verantwoordelijk."
          ],
          "why": [
            "Een regel werkt alleen als iemand moet handelen, vindbaar is, vertelt wat er misging en gecontroleerd wordt. De vier verplichtingen dekken precies dat: zorg, registratie, melden en toezicht."
          ],
          "simpler": [
            "Denk aan een restaurant. Het moet de keuken schoonhouden, een voedselvergiftiging direct melden, in het register van de voedselautoriteit staan en af en toe geïnspecteerd worden. De wet vraagt van een fabriek dezelfde vier dingen: zorg, melden, registratie en toezicht."
          ],
          "ask": [
            "r2",
            "r5"
          ]
        },
        {
          "id": "reach",
          "title": "Wie het voelt",
          "teach": [
            "Voor de maakindustrie is dit nieuw. Volgens berichten van augustus 2026 vallen naar schatting ruim 8.000 Nederlandse organisaties onder de wet, en had kort na de start nog geen helft zich geregistreerd.\n\nOok wie er zelf niet onder valt, merkt het: klanten die wel onder de wet vallen, moeten hun leveranciers beoordelen. Een toeleverancier krijgt dus vragenlijsten en contracteisen over beveiliging."
          ],
          "why": [
            "Een klant die onder de wet valt is zelf aanspreekbaar op zijn leveranciers, dus hij geeft de eisen door aan de keten. Een leverancier kan de wet voelen zonder eronder te vallen."
          ],
          "simpler": [
            "Denk aan een restaurant dat moet bewijzen dat de keuken schoon is. Het vraagt ook de groenteleverancier hoe die de groente wast en bewaart. De leverancier wordt niet door de autoriteit gecontroleerd, maar krijgt wel de vragen. Leveranciers van klanten die onder de wet vallen voelen de wet zo."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "board",
          "title": "Niet alleen een IT-project",
          "teach": [
            "Experts discussiëren over de lasten voor middelgrote bedrijven tegen de noodzaak, nu ransomware fabrieken stillegt.\n\nTypische fout: het zien als een IT-project. De wet legt de verantwoordelijkheid juist bij het bestuur, en de maatregelen raken ook inkoop, productie en HR. Scherpe vraag: “Hebben we vastgesteld of we onder de Cyberbeveiligingswet vallen, en staan we geregistreerd bij het NCSC?”"
          ],
          "why": [
            "De maatregelen raken inkoop, productie en HR, en alleen de directie kan daar overheen beslissen. Daarom legt de wet de verantwoordelijkheid bij de directie, en schiet een pure IT-aanpak tekort."
          ],
          "simpler": [
            "Denk aan veiligheid op het werk. Die hoort niet bij één afdeling; de directeur is aanspreekbaar en elke afdeling doet mee. De cyberwet behandelt beveiliging net zo: de directie is verantwoordelijk, en de eerste stappen gaan over wie het beheert en wat er ontbreekt."
          ],
          "example": {
            "kind": "worked",
            "text": "De directeur van een machinebouwer vraagt na een artikel over de nieuwe wet: “Wat moeten we de komende maand doen?”\n\nStap 1: vaststellen of we eronder vallen, aan de hand van sector en omvang. Stap 2: zo ja, registreren bij het NCSC, via het portaal mijn.ncsc.nl. Stap 3: één eigenaar aanwijzen die het bestuur rapporteert. Stap 4: een eerste scan op de zorgplicht: wat hebben we al, wat ontbreekt? Stap 5: de meldroute testen: wie meldt, binnen welke tijd, waar? Stap 6: het bestuur de maatregelen laten goedkeuren."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat de compliance officer zegt: “Dit is geen IT-project. Het bestuur tekent voor de maatregelen en moet zelf een training volgen.”",
      "recall": [
        {
          hint: 'De regel komt uit Brussel. Geldt elke soort EU-regel meteen in een land, of zijn daar verschillen in?',
          "q": "NIS2 komt van de Europese Unie. Toch maakte Nederland er een eigen wet voor: de Cyberbeveiligingswet. Een collega vraagt waarom dat nodig was. Wat zeg je?",
          "options": [
            "NIS2 geldt voor andere sectoren, en die van ons staan in de eigen wet",
            "NIS2 is een richtlijn, en die moeten landen omzetten in een eigen wet",
            "NIS2 is een verordening, en die geldt pas als een land ermee instemt",
            "NIS2 is een certificaat, en de eigen wet verplicht bedrijven het te halen"
          ],
          "answer": "NIS2 is een richtlijn, en die moeten landen omzetten in een eigen wet",
          "why": "Een richtlijn zegt wat landen moeten bereiken; elk land regelt dat in een eigen wet. Daarom lees je in de Nederlandse wet wat jouw bedrijf moet doen. Een verordening, zoals de privacywet AVG, geldt wel meteen in elk land."
        },
        {
          "q": "NIS2 is een EU-richtlijn die landen uiterlijk 17 oktober 2024 in een eigen wet moesten zetten. De Nederlandse wet geldt pas vanaf 15 augustus 2026. Wat leer je daaruit?",
          "options": [
            "Nederland was te laat, en details kunnen nog veranderen",
            "Bedrijven hadden vóór augustus 2026 helemaal geen beveiligingsplichten",
            "De richtlijn gold in de tussentijd rechtstreeks in Nederland",
            "De deadline is door de EU naar 2026 verschoven"
          ],
          "answer": "Nederland was te laat, en details kunnen nog veranderen",
          "why": "Een richtlijn heeft een nationale wet nodig, en de Nederlandse kwam zo’n twee jaar na de deadline. De data komen uit het Staatsblad; details kunnen nog worden aangepast."
        },
        {
          hint: 'Denk aan het NCSC op de dag dat er bij jullie iets misgaat. Wat moet daar dan al klaarliggen?',
          "q": "Een fabriek ontdekt dat ze onder de Cyberbeveiligingswet valt. Ze moet zich nu registreren. Wat houdt dat in?",
          "options": [
            "Incidenten binnen 24 uur in een eigen logboek zetten",
            "De medewerkers met toegang tot de machines aanmelden",
            "Zich aanmelden bij het nationale cybercentrum (NCSC)",
            "Een certificaat halen en dat aan de toezichthouder sturen"
          ],
          "answer": "Zich aanmelden bij het nationale cybercentrum (NCSC)",
          "why": "De overheid weet niet vanzelf welke bedrijven onder de wet vallen. Daarom meld je jezelf aan bij het NCSC, met je gegevens en je sector. Dan weet de toezichthouder dat je er bent en kan het NCSC je bereiken. Incidenten melden is een andere plicht, en een certificaat vraagt de wet hier niet."
        },
        {
          "q": "Een toeleverancier valt zelf niet onder de Cyberbeveiligingswet, maar zijn klant wel. Wat merkt de toeleverancier waarschijnlijk?",
          "options": [
            "Niets, want de wet geldt voor organisaties die er zelf onder vallen",
            "Een verplichte registratie bij het NCSC via zijn klant",
            "Een boete als zijn klant een incident krijgt",
            "Vragenlijsten en beveiligingseisen van zijn klant"
          ],
          "answer": "Vragenlijsten en beveiligingseisen van zijn klant",
          "why": "De klant moet ook zijn leveranciers veilig houden, want een aanvaller kan via een leverancier binnenkomen. De klant vraagt dus: hoe log je bij ons in, hoe meld je een lek? Een boete of een plicht om je in te schrijven krijg je daar niet door. Wel kun je een opdracht mislopen als je geen antwoord hebt."
        },
        {
          "q": "Je bedrijf wil gaan voldoen aan de Cyberbeveiligingswet. Zet de eerste stappen in volgorde.",
          "kind": "order",
          "items": [
            "Vaststellen of we eronder vallen, op sector en omvang",
            "Als dat zo is: ons aanmelden bij het NCSC",
            "De plichten die bij die aanmelding horen aan één eigenaar geven",
            "Die eigenaar laat nagaan wat we al hebben en wat ontbreekt",
            "Met wat daaruit komt de meldroute oefenen"
          ],
          "why": "Aanmelden kan pas als je weet dat je onder de wet valt. Daarna moet iemand verantwoordelijk zijn, anders gaat niemand na wat er ontbreekt. En de meldroute oefen je pas als je weet wat je al hebt, want anders oefen je met een plan dat nog gaten heeft."
        },
        {
          "q": "Een machinefabriek hoort dat ze onder de Cyberbeveiligingswet valt. De directeur vraagt je wat hij nu verplicht moet regelen. Wat zeg je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Passende maatregelen nemen om de systemen te beveiligen",
            "Een certificaat halen voor de besturing van de machines",
            "De fabriek inschrijven bij het NCSC, het nationale cybercentrum",
            "Ernstige incidenten snel melden"
          ],
          "answers": [
            "Passende maatregelen nemen om de systemen te beveiligen",
            "De fabriek inschrijven bij het NCSC, het nationale cybercentrum",
            "Ernstige incidenten snel melden"
          ],
          "why": "Dit zijn de registratieplicht, de zorgplicht en de meldplicht. Zo weet de overheid dat je er bent, voorkom je zo veel mogelijk en hoort ze het als het toch ernstig misgaat. Een toezichthouder controleert dat. Hoe je de beveiliging regelt, kies je zelf: een certificaat voor je besturing eist de wet niet."
        }
      ],
      "situation": {
        "scene": "Tijdens een directieoverleg bij een producent van elektrische apparatuur zegt de CFO: “NIS2 is voor energiebedrijven en ziekenhuizen. Wij maken schakelkasten.”",
        "ask": "Hoe reageer je?",
        "model": "Dat dacht ik eerst ook, maar de nieuwe wet geldt ook voor delen van de maakindustrie, waaronder elektrische apparatuur, vanaf middelgrote bedrijven. Sinds 15 augustus 2026 is de wet van kracht. Zullen we deze week laten nagaan of we eronder vallen? Zo ja, dan moeten we ons registreren bij het NCSC en moet de directie de maatregelen goedkeuren.",
        "rubric": [
          "Corrigeert het misverstand dat alleen vitale sectoren eronder vallen",
          "Noemt de inwerkingtreding en de eerste verplichtingen",
          "Stelt een concrete eerste stap voor: nagaan of het bedrijf eronder valt"
        ]
      },
      "sayIt": "Leg een directeur in 60 seconden uit wat NIS2 en de Cyberbeveiligingswet zijn en welke vier dingen ze opleggen.",
      "terms": [
        {
          "term": "NIS2",
          "def": "EU-richtlijn 2022/2555 voor cyberbeveiliging van belangrijke organisaties, omgezet in nationale wetten."
        },
        {
          "term": "Cyberbeveiligingswet",
          "def": "De Nederlandse wet die NIS2 uitvoert, sinds 15 augustus 2026 van kracht."
        },
        {
          "term": "Zorgplicht",
          "def": "De plicht om passende maatregelen te nemen om je systemen te beveiligen."
        },
        {
          "term": "Meldplicht",
          "def": "De plicht om ernstige incidenten binnen vaste termijnen te melden."
        },
        {
          "term": "Registratieplicht",
          "def": "De plicht om je als organisatie in te schrijven bij het NCSC."
        },
        {
          "term": "NCSC",
          "def": "Nationaal Cyber Security Centrum: het centrale aanspreekpunt van de overheid voor cyberbeveiliging."
        }
      ]
    },
    {
      "id": "eng.cyber.scope",
      "gist": "Je valt onder de wet met een sector uit de bijlagen en minstens 50 medewerkers, of omzet én balanstotaal elk boven €10 miljoen.",
      "title": "Wie valt eronder: sectoren en omvang",
      "pre": [
        {
          "q": "Een kunststof spuitgieterij met 120 medewerkers maakt verpakkingen voor de voedingsindustrie. Valt hij zelf onder de Cyberbeveiligingswet?",
          "options": [
            "Ja, want een bedrijf met meer dan 50 medewerkers valt eronder",
            "Dat is niet meteen duidelijk: laat de sector nagaan",
            "Ja, want hij levert aan de voedingsindustrie",
            "Nee, want kunststof is in de wet uitdrukkelijk uitgezonderd"
          ],
          "answer": "Dat is niet meteen duidelijk: laat de sector nagaan",
          "why": "Omvang alleen is niet genoeg: de sector moet ook in de wet staan. Kunststof staat niet bij de maakindustrie, maar onder chemie noemt de wet ook bedrijven die voorwerpen maken uit stoffen of mengsels. Een spuitgieter kan daaronder vallen. Ook zijn klanten kunnen eisen stellen."
        }
      ],
      "parts": [
        {
          "id": "tests",
          "title": "Twee toetsen: sector en omvang",
          "teach": [
            "Of je eronder valt, hangt af van twee toetsen: sector en omvang. De sectoren staan in twee bijlagen van NIS2 (Annex I en II).\n\nBijlage I bevat sectoren met hoge kritikaliteit, zoals energie, transport, banken, gezondheidszorg, drinkwater en digitale infrastructuur. Bijlage II bevat andere kritieke sectoren, zoals post, afvalbeheer, chemische stoffen, levensmiddelen, de maakindustrie voor bepaalde producten, digitale aanbieders en onderzoek."
          ],
          "why": [
            "De wet richt zich op sectoren waarvan uitval de samenleving raakt, en op organisaties die groot genoeg zijn om ertoe te doen. Daarom is er een sectortoets en een omvangtoets, en je moet door beide heen."
          ],
          "simpler": [
            "Denk aan een club met twee toelatingsregels: je moet in de juiste branche zitten en groot genoeg zijn. Voldoe je aan één en niet aan de ander, dan blijf je erbuiten. De bijlagen noemen de branches en de omvangregel is de tweede poort."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "manuf",
          "title": "Welke productie telt mee",
          "teach": [
            "De maakindustrie in bijlage II gaat over het maken van: medische hulpmiddelen; computers, elektronische en optische producten; elektrische apparatuur; machines; motorvoertuigen en aanhangers; en andere transportmiddelen. Daarnaast zijn chemie en levensmiddelen (industriële productie en verwerking, en groothandel) aparte sectoren.\n\nKunststof, metaalproducten en papier staan daar niet bij. Toch vallen zulke makers er niet zeker buiten: onder chemie noemt de wet ook bedrijven die voorwerpen maken uit stoffen of mengsels. Hoe ver dat reikt, is niet altijd duidelijk. Begin bij je SBI-code (KvK) en de verwijsboom van het NCSC."
          ],
          "why": [
            "De lijst volgt een vaste Europese indeling van activiteiten, dus wat telt hangt af van wat je maakt, niet van hoe je jezelf noemt. Een product op de lijst haalt je erbinnen."
          ],
          "simpler": [
            "Denk aan een bibliotheek die boeken op een vaste code sorteert. Een boek komt op de plank voor zijn onderwerp, niet voor wat de kaft zegt. Een bedrijf wordt gesorteerd op de activiteitencode in het KvK-register, dus je kijkt naar de code, niet naar de naam op de deur."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "size",
          "title": "De omvangtoets",
          "teach": [
            "Dan de omvang. Vanaf een middelgrote onderneming (medium-sized enterprise) val je eronder: 50 of meer medewerkers, of een jaaromzet én een balanstotaal van elk meer dan €10 miljoen. Klein en micro vallen in de regel buiten de wet, op een paar uitzonderingen na, zoals bepaalde digitale diensten.\n\nGroot is 250 of meer medewerkers, of meer dan €50 miljoen omzet en meer dan €43 miljoen balans. Let op: bij een concern tellen gekoppelde bedrijven vaak mee, volgens de Europese definitie van het mkb."
          ],
          "why": [
            "Grotere organisaties richten meer schade aan als ze uitvallen en kunnen meer bescherming betalen. De wet gebruikt de Europese omvangdefinitie zodat iedereen hetzelfde telt, ook gelieerde bedrijven."
          ],
          "simpler": [
            "Denk aan een sportbond die clubs op grootte indeelt. De grootte van een club is niet alleen het team in jouw stad: hoort het bij een grotere club, dan telt de hele club mee. De wet telt bedrijven zo, dus een kleine dochter van een grote groep is misschien niet klein."
          ],
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "entity",
          "title": "Essentieel of belangrijk",
          "teach": [
            "Wie eronder valt, is een essentiële entiteit (essential entity) of een belangrijke entiteit (important entity). Essentieel zijn vooral grote organisaties in bijlage I. Belangrijk is de rest, ook grote fabrikanten in bijlage II, zoals een grote machinebouwer of voedingsfabriek.\n\nDe plichten zijn dezelfde: zorgplicht, meldplicht, registratie. Het verschil zit in het toezicht en de hoogte van boetes: bij essentiële entiteiten controleert de toezichthouder uit zichzelf, bij belangrijke meestal pas na een signaal."
          ],
          "why": [
            "Uitval bij grote aanbieders van vitale diensten raakt het meest, dus toezichthouders letten daar op zonder op een probleem te wachten. Voor de rest volstaat een controle na een signaal. De plichten zijn gelijk; alleen het toezicht verschilt."
          ],
          "simpler": [
            "Denk aan een inspecteur voor de gezondheidszorg. Een groot ziekenhuis krijgt elk jaar zonder reden een bezoek. Een kleine bakker wordt vooral na een klacht gecontroleerd. De regels zijn voor beide gelijk; de hoeveelheid inspectie en de hoogte van de boete verschillen."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "supply",
          "title": "Toch in de keten",
          "teach": [
            "Wie zelf buiten de wet valt, kan als ketenpartner (supply chain partner) toch eisen krijgen: een klant onder de wet moet zijn toeleveranciers beoordelen.\n\nTypische fouten: alleen de Nederlandse BV tellen terwijl het concern veel groter is, of denken “wij maken onderdelen, dus niet wij” terwijl het om elektrische apparatuur gaat. Experts wijzen erop dat de grens soms onduidelijk is; laat het bij twijfel juridisch toetsen. Scherpe vraag: “Wat is onze SBI-code, en hoe groot zijn we inclusief het concern?”"
          ],
          "why": [
            "Aanvallers bereiken een groot doelwit via kleine leveranciers, dus klanten die onder de wet vallen moeten hun keten controleren. Een leverancier buiten de wet krijgt toch eisen via het contract."
          ],
          "simpler": [
            "Denk aan een ketting, die zo sterk is als zijn zwakste schakel. Een klant die onder de wet valt moet laten zien dat de hele keten houdt, dus hij test elke schakel. Een leverancier die niet onder de wet valt wordt toch getest, via vragen en contractvoorwaarden."
          ],
          "example": {
            "kind": "worked",
            "text": "Drie bedrijven, alle drie zelfstandig.\n\nA maakt elektromotoren, 140 medewerkers. Stap 1, sector: elektrische apparatuur, bijlage II. Stap 2, omvang: 140 is middelgroot. Dus: belangrijke entiteit.\n\nB is een voedingsproducent met 400 medewerkers en €120 miljoen omzet. Sector: levensmiddelen, bijlage II. Omvang: groot. Toch belangrijke entiteit, omdat levensmiddelen in bijlage II staat.\n\nC is een onderhoudsbedrijf met 80 medewerkers dat machines repareert bij autofabrikanten. Sector: reparatie, niet in de bijlagen. Dus zelf niet, maar als ketenpartner van de autofabrikant kan C wel eisen krijgen."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat de jurist zegt: “Eerst de SBI-code, dan de omvang met het hele concern erbij. Pas dan weten we of we belangrijk, essentieel of geen van beide zijn.”",
      "recall": [
        {
          "q": "Een bedrijf zit in een sector die in de wet genoemd wordt. Vanaf welke omvang valt het zelf onder de Cyberbeveiligingswet?",
          "options": [
            "Vanaf 10 medewerkers, ongeacht omzet en balanstotaal",
            "Vanaf 250 medewerkers, of meer dan €50 miljoen omzet en €43 miljoen balans",
            "Vanaf 50 medewerkers, of omzet én balans boven €10 mln",
            "Een bedrijf in de sector, hoe klein ook"
          ],
          "answer": "Vanaf 50 medewerkers, of omzet én balans boven €10 mln",
          "why": "De wet kijkt naar bedrijven die groot genoeg zijn om veel mensen te raken als ze uitvallen. De grens ligt bij middelgroot. Het is het een of het ander: 50 medewerkers is genoeg, ook met weinig omzet. De grens van 250 is voor grote bedrijven. Kleine bedrijven vallen er in de regel buiten."
        },
        {
          "q": "De Cyberbeveiligingswet heeft een lijst met soorten maakbedrijven (bijlage II van NIS2). Welke van deze bedrijven staan erop? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een maker van medische hulpmiddelen",
            "Een schildersbedrijf",
            "Een maker van machines",
            "Een architectenbureau",
            "Een maker van elektrische apparatuur"
          ],
          "answers": [
            "Een maker van medische hulpmiddelen",
            "Een maker van machines",
            "Een maker van elektrische apparatuur"
          ],
          "why": "Medische hulpmiddelen, machines en elektrische apparatuur staan op de lijst. Een schildersbedrijf en een architectenbureau maken geen van die producten, al kunnen ze wel leverancier zijn van een klant onder de wet."
        },
        {
          "q": "De Cyberbeveiligingswet heeft twee lijsten met sectoren. Energie staat op de eerste, voeding op de tweede. Een voedingsfabriek met 500 medewerkers vraagt: “Komt de toezichthouder ons uit zichzelf controleren?” Wat antwoord je?",
          "options": [
            "“Ja, want met 500 medewerkers zijn jullie een groot bedrijf.”",
            "“Nee, want een voedingsfabriek valt niet onder deze wet.”",
            "“Ja, want voeding is voor iedereen van levensbelang.”",
            "“Meestal niet, dat doet hij vooral na een incident.”"
          ],
          "answer": "“Meestal niet, dat doet hij vooral na een incident.”",
          "why": "Grote bedrijven op de eerste lijst zijn in de regel essentieel: die worden ook zonder aanleiding gecontroleerd. Op de tweede lijst ben je belangrijk, ook als je groot bent. Dan komt de toezichthouder meestal pas na een incident of een signaal. De plichten zijn wel grotendeels hetzelfde."
        },
        {
          "q": "De financieel directeur zegt: “Onze Nederlandse BV heeft 48 medewerkers, dus de Cyberbeveiligingswet geldt niet voor ons.” De BV hoort bij een Duits concern met 600 medewerkers. Wat zeg je?",
          "options": [
            "Laat het toetsen: gekoppelde bedrijven tellen vaak mee",
            "Klopt, want het Duitse concern valt onder de Duitse wet",
            "Klopt niet, want 48 medewerkers is groot genoeg om er zelf onder te vallen",
            "Klopt, voor de wet telt de Nederlandse BV op zichzelf"
          ],
          "answer": "Laat het toetsen: gekoppelde bedrijven tellen vaak mee",
          "why": "Voor de omvang volgt de wet de Europese mkb-definitie, waarin gekoppelde en partnerbedrijven vaak meetellen. Dan kan de BV toch boven de grens komen."
        },
        {
          "q": "Welke van deze organisaties zitten in een sector die de Cyberbeveiligingswet noemt? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een drinkwaterbedrijf",
            "Een sportschool",
            "Een afvalverwerker",
            "Een kledingketen",
            "Een producent van levensmiddelen"
          ],
          "answers": [
            "Een drinkwaterbedrijf",
            "Een afvalverwerker",
            "Een producent van levensmiddelen"
          ],
          "why": "Drinkwater staat in bijlage I; afvalbeheer en levensmiddelen staan in bijlage II. Een sportschool en een kledingketen staan in geen van beide bijlagen."
        },
        {
          "q": "Hoe behandelt de Cyberbeveiligingswet elk van deze bedrijven?",
          "kind": "match",
          "pairs": [
            [
              "Maker van elektromotoren met 140 medewerkers",
              "Belangrijke entiteit, valt er zelf onder"
            ],
            [
              "Bedrijf met 80 medewerkers dat bij autofabrikanten machines repareert",
              "Valt er zelf niet onder, maar krijgt leverancierseisen"
            ],
            [
              "Een grote ziekenhuisgroep",
              "Essentiële entiteit"
            ],
            [
              "Een elektronica-assembleur met 40 medewerkers en een klein balanstotaal",
              "Klein, dus in de regel buiten de wet"
            ]
          ],
          "why": "Sector en omvang beslissen. Elektrische apparatuur staat in bijlage II en 140 medewerkers is middelgroot; een grote organisatie in bijlage I is essentieel; machines repareren staat niet in de bijlagen; kleine bedrijven vallen er in de regel buiten."
        }
      ],
      "situation": {
        "scene": "Een toeleverancier van kabelbomen voor vrachtwagens, 70 medewerkers, vraagt je: “Moeten wij nou iets met die nieuwe cyberwet of niet?”",
        "ask": "Hoe help je hem het uit te zoeken?",
        "model": "Twee vragen. Sector: kabelbomen kunnen vallen onder elektrische apparatuur of onder onderdelen voor motorvoertuigen; dat zie je aan je SBI-code, en het NCSC heeft een verwijsboom. Omvang: met 70 medewerkers zit je boven de grens van 50. Kom je eruit dat je eronder valt, dan registreren bij het NCSC. Zo niet, verwacht dan toch eisen van je klanten, want die vallen er wel onder.",
        "rubric": [
          "Toetst zowel sector als omvang",
          "Verwijst naar SBI-code en de verwijsboom van het NCSC",
          "Noemt de ketenkant als het bedrijf er zelf niet onder valt"
        ]
      },
      "sayIt": "Leg een directeur in 60 seconden uit hoe je bepaalt of een fabriek onder de Cyberbeveiligingswet valt.",
      "terms": [
        {
          "term": "Bijlage I",
          "def": "Lijst in NIS2 van sectoren met hoge kritikaliteit, zoals energie, transport en drinkwater."
        },
        {
          "term": "Bijlage II",
          "def": "Lijst in NIS2 van andere kritieke sectoren, waaronder delen van de maakindustrie, chemie en levensmiddelen."
        },
        {
          "term": "Middelgrote onderneming",
          "def": "Bedrijf met 50 of meer medewerkers, of met omzet én balans elk boven €10 miljoen; de ondergrens voor de wet."
        },
        {
          "term": "Essentiële entiteit",
          "def": "Vooral grote organisaties in bijlage I; de toezichthouder controleert ze ook zonder aanleiding."
        },
        {
          "term": "Belangrijke entiteit",
          "def": "Organisatie onder de wet die niet essentieel is; toezicht meestal pas na een signaal."
        },
        {
          "term": "Ketenpartner",
          "def": "Leverancier of afnemer in de keten, die via contracten beveiligingseisen kan krijgen."
        }
      ]
    },
    {
      "id": "eng.cyber.dutyofcare",
      "gist": "Passende maatregelen staan in verhouding tot risico, omvang en kosten; het bestuur keurt ze goed en kan erop worden aangesproken.",
      "title": "De zorgplicht in de praktijk",
      "pre": [
        {
          "q": "Wie is volgens de Cyberbeveiligingswet eindverantwoordelijk voor de beveiligingsmaatregelen van een bedrijf?",
          "options": [
            "De IT-manager, omdat die de systemen beheert",
            "De externe IT-leverancier die het netwerk beheert",
            "Het bestuur, dat ze goedkeurt en erop toeziet",
            "De toezichthouder, die de maatregelen voorschrijft"
          ],
          "answer": "Het bestuur, dat ze goedkeurt en erop toeziet",
          "why": "Beveiliging kost geld en soms stilstand, en daarover beslist het bestuur. Daarom legt de wet de verantwoordelijkheid daar: maatregelen goedkeuren, toezien of ze worden uitgevoerd en zelf training volgen. De IT-manager of een leverancier mag het werk doen, maar neemt die verantwoordelijkheid niet over."
        }
      ],
      "parts": [
        {
          "id": "appropriate",
          "title": "Wat “passend” betekent",
          "teach": [
            "De zorgplicht vraagt passende maatregelen (appropriate measures): technisch, operationeel en organisatorisch, om risico’s voor je netwerk- en informatiesystemen te beheersen en de gevolgen van incidenten te voorkomen of te beperken.\n\nEen passende maatregel staat in verhouding tot het risico, de omvang van het bedrijf en de kosten. Een middelgrote fabriek hoeft niet te doen wat een bank doet. De aanpak is breed (all-hazards): ook brand of een stroomstoring tellen mee."
          ],
          "why": [
            "Risico’s verschillen per fabriek, dus een vaste lijst maatregelen zou voor sommigen te zwaar en voor anderen te licht zijn. Evenredigheid vragen dwingt je de gemaakte keuze te verantwoorden."
          ],
          "simpler": [
            "Denk aan het slot op een huis. Een huisje in een rustig dorp heeft een degelijk slot nodig, een juwelier een kluis. Geen van beide is fout: het slot past bij wat erin zit en wat het kost. De zorgplicht vraagt hetzelfde van een fabriek."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "ten",
          "title": "De tien onderwerpen",
          "teach": [
            "NIS2 (artikel 21) noemt tien onderwerpen die je minstens moet regelen: risicoanalyse en beleid; incidentbehandeling; bedrijfscontinuïteit (business continuity), met back-ups, herstel en crisisbeheer; ketenbeveiliging (supply chain security: de risico’s van leveranciers beheersen); beveiliging bij aanschaf, ontwikkeling en onderhoud, inclusief kwetsbaarheden; toetsen of de maatregelen werken; basishygiëne en training; versleuteling (cryptografie); personeel, toegangsbeheer en assetbeheer; en MFA en beveiligde communicatie.\n\nIn Nederland werkt het Cyberbeveiligingsbesluit dit verder uit."
          ],
          "why": [
            "Een fabriek kan via veel routes falen, van een slechte leverancier tot een ontbrekende back-up. Tien gebieden benoemen voorkomt dat je één deur bewaakt terwijl een andere openstaat."
          ],
          "simpler": [
            "Denk aan een veiligheidscheck van een huis. Je kijkt naar deuren, ramen, rookmelder, groepenkast en verzekering, niet alleen naar de voordeur. De tien onderwerpen zijn die checklist voor cyberrisico’s, zodat geen gebied vergeten wordt."
          ],
          "ask": [
            "r3",
            "r4"
          ]
        },
        {
          "id": "board",
          "title": "De directie is aanspreekbaar",
          "teach": [
            "De bestuursverantwoordelijkheid (management accountability) is nieuw en scherp. Het bestuur keurt de maatregelen goed, ziet toe op de uitvoering en volgt zelf een training om risico’s te kunnen beoordelen. Bestuurders kunnen erop worden aangesproken: de Cyberbeveiligingswet kent een persoonlijke boete tot €25.000, bijvoorbeeld als ze die training niet volgen, en bij essentiële entiteiten kan de toezichthouder in het uiterste geval de rechter vragen een bestuurder te schorsen.\n\nVoor de consultant: dit is een onderwerp voor de directievergadering, niet alleen voor IT."
          ],
          "why": [
            "Maatregelen kosten geld en raken elke afdeling, en alleen de directie kan beide toewijzen. Door de directie aanspreekbaar te maken laat de wet beveiliging beslissen waar het budget zit."
          ],
          "simpler": [
            "Denk aan een schip. De bemanning doet het dagelijks werk, maar de kapitein is aanspreekbaar voor de reis en moet de risico’s kennen. Een directie keurt goed, houdt toezicht en leert als een kapitein, want ze kan haar verantwoordelijkheid niet aan de machinekamer overdragen."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "supervision",
          "title": "Toezicht en boetes",
          "teach": [
            "Het toezicht verschilt. Bij essentiële entiteiten controleert de toezichthouder ook zonder aanleiding. Bij belangrijke entiteiten is er toezicht achteraf (ex post supervision): meestal pas na een incident of signaal.\n\nNIS2 zet de maximale boete voor essentiële entiteiten op minstens €10 miljoen of 2% van de wereldwijde jaaromzet, het hoogste van de twee. Voor belangrijke entiteiten is dat €7 miljoen of 1,4%, ook het hoogste van de twee. De Cyberbeveiligingswet neemt precies deze maxima over voor overtreding van de zorgplicht en de meldplicht, en tot €1 miljoen voor andere overtredingen."
          ],
          "why": [
            "Een toezichthouder kan niet iedereen altijd controleren. De toezichthouder kijkt vooruit bij sectoren waar uitval het hardst raakt en reageert voor de rest na een signaal. Boetes zijn aan omzet gekoppeld, zodat ze ook grote bedrijven raken."
          ],
          "simpler": [
            "Denk aan een brandweer die ziekenhuizen elk jaar inspecteert, maar een kleine winkel alleen na een klacht bezoekt. De regels zijn gelijk; de controles verschillen. Hoge boetes zijn aan omzet gekoppeld, dus ze raken ook een groot bedrijf."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "practice",
          "title": "Naleving is geen tool",
          "teach": [
            "Praktisch: leg de tien onderwerpen naast wat er al is, zoals een kwaliteitssysteem met PDCA (plan-do-check-act). ISO 27001 of IEC 62443-2-1 kunnen als kader dienen; certificering is voor de meeste bedrijven niet verplicht, en daarover verschillen adviseurs van mening.\n\nTypische fouten: een tool kopen en het compliance noemen, of een beleid van 200 pagina’s dat niemand leest. Scherpe vraag: “Welke van de tien onderwerpen kunnen we vandaag met bewijs laten zien?”"
          ],
          "why": [
            "Een tool is één maatregel, terwijl de zorgplicht tien onderwerpen omvat en bewijs vraagt dat je kunt tonen. De onderwerpen naast wat je al hebt leggen laat de gaten zien."
          ],
          "simpler": [
            "Denk aan een schoolrapport. Eén duur boek kopen is niet overgaan. Je loopt elk vak langs, ziet welke goed en welke zwak zijn en maakt een plan. De eerste scan doet dat voor de tien onderwerpen: wat is op orde, half gedaan of ontbreekt."
          ],
          "example": {
            "kind": "faded",
            "text": "Een machinebouwer van 180 medewerkers, een belangrijke entiteit, doet een eerste scan op de tien onderwerpen. Op orde: MFA op mail, offline back-ups, een assetlijst van kantoor. Half: een beleid zonder risicoanalyse, training alleen voor nieuwe medewerkers. Ontbreekt: een incidentprocedure met meldtermijnen, eisen aan leveranciers met toegang op afstand, een hersteltest van de back-ups, en een assetlijst van de fabriek.",
            "ask": "Welke drie dingen pak je als eerste aan, en waarom die?",
            "reveal": "Eerst de incidentprocedure met meldtermijnen: de meldplicht geldt meteen, en zonder procedure haal je 24 uur niet. Dan ketenbeveiliging voor toegang op afstand: dat is een veelgebruikte binnenkomstroute. Dan de hersteltest: een back-up die nooit is teruggezet, is een hoop, geen maatregel.\n\nDaarna de risicoanalyse, want die onderbouwt alles, en de assetlijst van de fabriek."
          },
          "ask": [
            "r5"
          ]
        }
      ],
      "said": "Wat de directeur zegt: “Ik moet hiervoor tekenen? Dan wil ik elk kwartaal een overzicht van waar we staan.”",
      "recall": [
        {
          "q": "De Cyberbeveiligingswet eist “passende” beveiligingsmaatregelen, de zorgplicht. De directeur van een middelgrote fabriek vraagt wat dat voor hem betekent. Wat zeg je?",
          "options": [
            "Dezelfde maatregelen als een bank of energiebedrijf neemt",
            "Wat technisch mogelijk is, ongeacht de kosten",
            "Wat de IT-leverancier aanbiedt in zijn standaardpakket",
            "In verhouding tot het risico, de omvang en de kosten"
          ],
          "answer": "In verhouding tot het risico, de omvang en de kosten",
          "why": "Proportionaliteit staat in de wet: een middelgrote fabriek hoeft niet te doen wat een bank doet, maar moet zijn eigen risico’s wel beheersen."
        },
        {
          "q": "Bij slechte beveiliging noemt de cyberwet voor jullie soort bedrijf twee bedragen als hoogste boete: € 7 miljoen, of 1,4% van de jaaromzet. Jullie omzet is € 100 miljoen. Een bestuurder zegt: “Dus € 1,4 miljoen.” Klopt dat?",
          "options": [
            "Ja, want een percentage past bij de grootte van een bedrijf",
            "Ja, want de € 7 miljoen is er voor veel grotere bedrijven",
            "Nee, want het hoogste van de twee geldt, dus € 7 miljoen",
            "Nee, want samen is het voor jullie € 8,4 miljoen"
          ],
          "answer": "Nee, want het hoogste van de twee geldt, dus € 7 miljoen",
          "hint": "Bedenk waarom er een vast bedrag naast het percentage staat.",
          "why": "De wet neemt het hoogste van de twee, zodat ook een kleiner bedrijf een serieuze boete kan krijgen. Pas bij een omzet boven € 500 miljoen komt 1,4% boven de € 7 miljoen uit. Het blijft een maximum: hoe hoog een boete echt wordt, hangt af van wat er mis was."
        },
        {
          "q": "Een bestuurder vraagt wat de Cyberbeveiligingswet van het bestuur zelf vraagt, naast het werk van de IT-afdeling. Wat zeg je?",
          "options": [
            "Goedkeuren, toezien en zelf training volgen",
            "Maandelijks zelf een phishingtest doen bij de medewerkers",
            "De jaarrekening van de IT-leverancier goedkeuren en ondertekenen",
            "Persoonlijk de incidenten melden bij het NCSC"
          ],
          "answer": "Goedkeuren, toezien en zelf training volgen",
          "why": "Het bestuur beslist over geld en risico, dus daar legt de wet de verantwoordelijkheid. Goedkeuren zonder te snappen waar het over gaat, heeft weinig waarde; daarom hoort training erbij. Toezien betekent blijven vragen of het ook gebeurt. Phishingtests en meldingen mogen anderen voor ze doen."
        },
        {
          "q": "Je loopt met de directie van een fabriek de beveiligingsplichten (zorgplicht) na. Welke van deze maatregelen valt onder ketenbeveiliging?",
          "options": [
            "Een extra firewall plaatsen tussen kantoor en fabriek",
            "Eisen aan de toegang op afstand van de machinebouwer",
            "Het wachtwoord van de directeur langer maken",
            "Een inbraakalarm op de serverruimte van de fabriek plaatsen"
          ],
          "answer": "Eisen aan de toegang op afstand van de machinebouwer",
          "why": "Ketenbeveiliging gaat over de risico’s van leveranciers en dienstverleners, zoals hun toegang tot je systemen."
        },
        {
          "q": "Welke van deze onderwerpen horen bij de tien onderwerpen van de zorgplicht (artikel 21)? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Bedrijfscontinuïteit, met back-ups en crisisbeheer",
            "Een verplicht ISO 27001-certificaat voor de zorgplicht",
            "Beveiliging van de toeleveringsketen",
            "Eén vast antivirusmerk voor de zorgplicht",
            "MFA en beveiligde communicatie"
          ],
          "answers": [
            "Bedrijfscontinuïteit, met back-ups en crisisbeheer",
            "Beveiliging van de toeleveringsketen",
            "MFA en beveiligde communicatie"
          ],
          "why": "De wet noemt onderwerpen die je geregeld moet hebben, zoals doorwerken na een aanval, veilig inloggen en leveranciers. Hoe je dat doet, kies je zelf. Daarom staat er geen merk in en ook geen verplicht certificaat. Een ISO 27001-certificaat kan wel helpen om te laten zien wat je geregeld hebt."
        },
        {
          "q": "Een fabrieksdirecteur koopt een dure tool die het netwerk bewaakt en zegt: “Nu voldoen we aan de zorgplicht uit de cyberwet.” Wat is het probleem?",
          "options": [
            "De zorgplicht omvat tien onderwerpen en vraagt bewijs; een tool is één maatregel",
            "De tool moet eerst door het NCSC gecertificeerd worden",
            "Niets: voor een middelgrote fabriek is één goede tool genoeg om aan de wet te voldoen",
            "De tool moet jaarlijks vervangen worden om te voldoen"
          ],
          "answer": "De zorgplicht omvat tien onderwerpen en vraagt bewijs; een tool is één maatregel",
          "why": "Naleving toon je door de tien onderwerpen naast wat er is te leggen en bewijs te bewaren. Eén tool laat de meeste onderwerpen onaangeroerd."
        }
      ],
      "practice": [
        {
          "q": "In de Cyberbeveiligingswet kom je deze termen tegen. Wat hoort bij elk?",
          "kind": "match",
          "pairs": [
            [
              "Essentiële entiteit",
              "De toezichthouder controleert ook zonder aanleiding"
            ],
            [
              "Belangrijke entiteit",
              "Wordt vooral na een incident of signaal gecontroleerd"
            ],
            [
              "Bestuurder",
              "Kan persoonlijk beboet worden, tot €25.000"
            ],
            [
              "Passende maatregel",
              "Evenredig aan risico, omvang en kosten"
            ]
          ],
          "why": "Valt een essentieel bedrijf uit, zoals een drinkwaterbedrijf, dan merken veel mensen dat meteen; daarom mag de toezichthouder daar ook zonder aanleiding langskomen. Een bestuurder kan een boete krijgen als hij de verplichte kennis en training niet op orde heeft. ‘Passend’ houdt het haalbaar: een kleine fabriek hoeft niet te doen wat een bank doet."
        }
      ],
      "situation": {
        "scene": "De directeur van een voedingsbedrijf zegt: “We kopen dat NIS2-pakket van onze IT-leverancier, dan zijn we compliant.”",
        "ask": "Wat zeg je?",
        "model": "Zo’n pakket kan helpen, maar de wet vraagt passende maatregelen voor onze risico’s, en het bestuur moet ze goedkeuren en bewaken. Een tool dekt geen meldprocedure, geen eisen aan leveranciers en geen hersteltest. Laten we eerst de tien onderwerpen naast wat we al hebben leggen; dan zien we wat het pakket echt oplost.",
        "rubric": [
          "Legt uit dat een tool alleen geen compliance is",
          "Noemt de rol van het bestuur",
          "Stelt een scan op de tien onderwerpen voor als eerste stap"
        ]
      },
      "sayIt": "Leg een directeur in 60 seconden uit wat de zorgplicht van de directie vraagt, en wat de boetes kunnen zijn.",
      "terms": [
        {
          "term": "Passende maatregel",
          "def": "Maatregel die in verhouding staat tot het risico, de omvang van het bedrijf en de kosten."
        },
        {
          "term": "Bedrijfscontinuïteit",
          "def": "Kunnen blijven werken of snel herstellen na een verstoring: back-ups, herstel en crisisbeheer."
        },
        {
          "term": "Ketenbeveiliging",
          "def": "Beheersen van de risico’s van leveranciers en dienstverleners, zoals hun toegang tot je systemen."
        },
        {
          "term": "Bestuursverantwoordelijkheid",
          "def": "Het bestuur keurt de maatregelen goed, ziet toe op de uitvoering en volgt zelf training."
        },
        {
          "term": "Toezicht achteraf",
          "def": "Toezicht dat meestal pas start na een incident of signaal; geldt voor belangrijke entiteiten."
        }
      ]
    },
    {
      "id": "eng.cyber.reporting",
      "gist": "Een significant incident meld je in drie stappen: vroegtijdige waarschuwing binnen 24 uur, incidentmelding binnen 72 uur, eindrapport binnen een maand na de incidentmelding.",
      "title": "Incidenten melden: 24 uur, 72 uur, een maand",
      "pre": [
        {
          "q": "Zondag om 03:00 ontdekt de storingsdienst dat ransomware de planningsservers versleutelt. Wanneer moet volgens de Cyberbeveiligingswet de eerste melding uiterlijk binnen zijn?",
          "options": [
            "Zondag om 06:00, binnen drie uur",
            "Over een maand, als het onderzoek klaar is",
            "Woensdag om 03:00, binnen 72 uur",
            "Maandag om 03:00, binnen 24 uur"
          ],
          "answer": "Maandag om 03:00, binnen 24 uur",
          "why": "De vroegtijdige waarschuwing moet binnen 24 uur nadat je je bewust werd van een significant incident. De klok loopt ook in het weekend."
        }
      ],
      "parts": [
        {
          "id": "significant",
          "title": "Wat significant is",
          "teach": [
            "De meldplicht geldt voor een significant incident: een incident dat ernstige verstoring van je dienst of financieel verlies veroorzaakt of kan veroorzaken, of anderen aanzienlijke schade kan berokkenen. Een ministeriële regeling geeft drempelwaarden die bepalen wanneer dat zo is.\n\nIn de praktijk is ransomware die een productielijn of de levering stillegt bijna altijd significant. Bij twijfel adviseren de meeste juristen: melden."
          ],
          "why": [
            "De wet wil horen van incidenten die zich kunnen verspreiden of anderen kunnen schaden, niet van elke virusmelding. Ernstige verstoring of financieel verlies is de grens tussen routineruis en iets wat een autoriteit moet zien."
          ],
          "simpler": [
            "Denk aan een brandweer die gebeld wil worden voor een echte brand, niet voor aangebrande toast. Een significant incident is de echte brand: een klap die je dienst kan stilleggen of veel geld kan kosten. Een kleine, beperkte ergernis telt niet."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "three",
          "title": "Drie meldingen",
          "teach": [
            "NIS2 (artikel 23) kent drie stappen. De vroegtijdige waarschuwing (early warning): binnen 24 uur nadat je je bewust werd van het incident, met de vraag of er vermoedelijk kwade opzet is en of het andere landen kan raken. De incidentmelding (incident notification): binnen 72 uur, met een eerste inschatting van ernst en gevolgen en, als je die hebt, sporen van de aanval (indicators of compromise).\n\nHet eindrapport (final report): binnen een maand na de incidentmelding, met beschrijving, oorzaak, maatregelen en eventuele grensoverschrijdende gevolgen."
          ],
          "why": [
            "Aan het begin is weinig bekend maar kunnen anderen risico lopen, dus de eerste stap is een snelle waarschuwing. Details komen pas na onderzoek, dus de wet spreidt de meldingen over drie stappen in plaats van te wachten."
          ],
          "simpler": [
            "Denk aan een auto-ongeluk. Eerst bel je meteen het alarmnummer: er is een ongeluk gebeurd. Even later geef je de politie een eerste beschrijving. Weken later schrijf je het volledige rapport met de oorzaak. De drie meldingen werken zo."
          ],
          "ask": [
            "r0",
            "r1"
          ]
        },
        {
          "id": "progress",
          "model": { "id": "eng.cyber.reporting.progress", "after": 0 },
          "title": "Voortgangs- en tussenrapport",
          "teach": [
            "Is het incident na een maand nog niet voorbij, dan stuur je een voortgangsrapport, en het eindrapport binnen een maand nadat het is afgehandeld. Vraagt het CSIRT of de toezichthouder erom, dan stuur je ook een tussentijds verslag.\n\nJe meldt bij je CSIRT (het team dat helpt bij incidenten; voor de meeste fabrikanten het NCSC) en bij je toezichthouder, via het meldportaal van de overheid. Raakt het incident je klanten, dan moet je ook hen waar nodig zonder vertraging informeren."
          ],
          "why": [
            "Sommige incidenten lopen weken door. Een voortgangsrapport houdt de autoriteit op de hoogte zolang het duurt, en het eindrapport wacht tot het is afgehandeld. Een tussenrapport stuur je alleen op verzoek."
          ],
          "simpler": [
            "Denk aan een bouwplaats die door een overstroming vertraagd is. De eigenaar krijgt een voortgangsbericht zolang het werk duurt en een eindrapport als het klaar is. Vraagt de gemeente tussendoor om een update, dan stuur je die ook."
          ],
          "ask": [
            "r5"
          ]
        },
        {
          "id": "others",
          "title": "Andere meldingen ernaast",
          "teach": [
            "Er lopen vaak andere plichten naast. Zijn persoonsgegevens gelekt, dan is het ook een datalek (personal data breach), dat je volgens de AVG (de privacywet, GDPR) binnen 72 uur meldt bij de Autoriteit Persoonsgegevens, tenzij het waarschijnlijk geen risico geeft voor de betrokkenen. Daarnaast: aangifte bij de politie, je verzekeraar, die vaak een eigen termijn heeft, en klanten volgens contract.\n\nDe klok begint als je je bewust wordt van het incident, niet als het onderzoek klaar is."
          ],
          "why": [
            "Eén incident kan meerdere regels tegelijk raken, elk met een eigen autoriteit en klok. Ze naast elkaar laten lopen gaat sneller dan na elkaar, en elke klok start zodra je het weet."
          ],
          "simpler": [
            "Denk aan een inbraak in een winkel. Je meldt het bij de politie, de verzekeraar en de verhuurder, elk met een eigen formulier en termijn. Een cyberincident raakt ook meerdere partijen tegelijk, en de klokken starten zodra je het merkt."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "prepare",
          "title": "Voorbereiden voordat het gebeurt",
          "teach": [
            "Voorbereiden is alles. Leg vast wie beslist of iets significant is, wie meldt, waar de inloggegevens van het meldportaal liggen, en zorg dat dat ook in het weekend werkt. Experts discussiëren over vroeg melden met halve informatie of wachten op zekerheid; de wet kiest voor vroeg.\n\nTypische fout: op uur 60 ontdekken dat niemand weet hoe je moet melden. Scherpe vraag: “Wie beslist bij ons binnen een paar uur of een incident significant is, ook op zondag?”"
          ],
          "why": [
            "De eerste 72 uur gaan snel voorbij, vaak op een ongelukkig moment zoals een weekend. Als rollen en logins vooraf geregeld zijn, hoeft niemand midden in een crisis de procedure te bedenken."
          ],
          "simpler": [
            "Denk aan een ontruimingsoefening. Op de dag van een echte brand lees je het plan niet; iedereen weet al wie belt, wie leidt en waar je verzamelt. Een meldplan met namen en een werkende login doet hetzelfde bij een cyberincident."
          ],
          "example": {
            "kind": "faded",
            "text": "Donderdag 15:00 ziet een operator dat bestanden op een HMI niet meer openen. Donderdag 18:00 bevestigt IT: ransomware, en de lijn ligt stil. Op dat moment is het bedrijf zich bewust van een significant incident.\n\nDe vroegtijdige waarschuwing moet dus uiterlijk vrijdag 18:00 binnen zijn, de incidentmelding uiterlijk zondag 18:00. Het bedrijf stuurt de incidentmelding op zaterdag om 11:00. Het incident is na tien dagen afgehandeld.",
            "ask": "Wanneer moet het eindrapport uiterlijk binnen zijn, en welke andere melding check je als ook klantgegevens versleuteld zijn?",
            "reveal": "Een maand na de incidentmelding van zaterdag 11:00: uiterlijk op dezelfde datum een maand later. Omdat het incident binnen die maand is afgehandeld, is geen voortgangsrapport nodig.\n\nZijn er ook persoonsgegevens geraakt, dan is het een datalek: binnen 72 uur na ontdekking melden bij de Autoriteit Persoonsgegevens, apart van de melding onder de Cyberbeveiligingswet."
          },
          "ask": [
            "r2"
          ]
        }
      ],
      "said": "Wat de crisismanager zegt: “Het onderzoek loopt nog, maar de 24-uursmelding gaat er nu uit. Aanvullen kan later.”",
      "recall": [
        {
          hint: 'Na 24 uur weet je nog bijna niets. Wat kun je dan al wel zeggen dat anderen helpt om op te letten?',
          "q": "Je bedrijf is een paar uur geleden getroffen door een ernstige cyberaanval. Binnen 24 uur moet er een eerste waarschuwing naar het NCSC, het nationale cybercentrum. Het onderzoek is net begonnen. Wat zet je daar al in?",
          "options": [
            "Of je denkt aan kwade opzet, en of het andere landen kan raken",
            "Wat de oorzaak was, en welke maatregelen het hebben opgelost",
            "Hoeveel de schade tot nu toe is, per lijn en per dag stilstand",
            "Welke medewerkers het incident met hun fouten veroorzaakten"
          ],
          "answer": "Of je denkt aan kwade opzet, en of het andere landen kan raken",
          "why": "De eerste melding moet vooral snel zijn, zodat het NCSC anderen kan waarschuwen. Een vermoeden is dan genoeg. Een eerste inschatting van ernst en gevolgen volgt binnen 72 uur, en de oorzaak met de maatregelen komt in het eindrapport. Namen van medewerkers helpen niemand om op te letten."
        },
        {
          "q": "Een machinebouwer heeft ransomware. De eerste waarschuwing is weg, de incidentmelding (72 uur) nog niet. Het team kent de adressen van de aanvaller en vingerafdrukken van zijn bestanden, niet de oorzaak. De IT-chef wil die voor het eindrapport bewaren. Wat raad je aan?",
          "options": [
            "Zet ze in de incidentmelding, zodat anderen al snel naar dezelfde dingen kunnen zoeken",
            "Bewaar ze voor het eindrapport, zodat ze nagekeken zijn en aan een bewezen oorzaak hangen",
            "Laat ze uit de meldingen, omdat anderen weinig hebben aan details uit jullie netwerk",
            "Geef ze aan de politie, want de melding gaat over ernst en gevolgen, niet over techniek"
          ],
          "answer": "Zet ze in de incidentmelding, zodat anderen al snel naar dezelfde dingen kunnen zoeken",
          "hint": "Waar is de tweede melding voor, vergeleken met de laatste?",
          "why": "De incidentmelding, binnen 72 uur, bevat een eerste inschatting van ernst en gevolgen en, als je die hebt, indicators of compromise, zoals adressen van de aanvaller en vingerafdrukken van bestanden. Anderen kunnen daarmee hun eigen netwerk nakijken, dus je wacht niet op de oorzaak. Het eindrapport voegt oorzaak en maatregelen toe."
        },
        {
          "q": "Er is vrijdagavond ransomware gevonden. Het onderzoek loopt nog. Op welk moment begint de klok van de meldplicht te lopen?",
          "options": [
            "Als het onderzoek naar de oorzaak volledig is afgerond",
            "Zodra je weet van een significant incident",
            "Als de toezichthouder je om informatie vraagt",
            "Op de eerste werkdag na het incident"
          ],
          "answer": "Zodra je weet van een significant incident",
          "why": "De klok loopt vanaf het moment dat je weet dat er iets ernstigs is, niet vanaf het einde van het onderzoek. Vrijdagavond telt dus mee, en het weekend ook. De eerste melding mag kort zijn: het is een waarschuwing. Spreek vooraf af wie buiten kantooruren mag beslissen of iets ernstig genoeg is."
        },
        {
          "q": "Bij een ransomware-aanval zijn ook kopieën van paspoorten van medewerkers gestolen. De aanval zelf is al gemeld onder de Cyberbeveiligingswet. Welke melding moet er door die gestolen kopieën nog bij?",
          "options": [
            "Een aanvulling op de melding bij het NCSC, het cybercentrum",
            "Een bericht aan de medewerkers, in plaats van een melding",
            "Een datalekmelding bij de Autoriteit Persoonsgegevens",
            "Een aangifte bij de politie, binnen 72 uur na de aanval"
          ],
          "answer": "Een datalekmelding bij de Autoriteit Persoonsgegevens",
          "why": "Paspoorten zijn persoonsgegevens, dus dit is ook een datalek. Daarvoor geldt de privacywet (AVG), met een eigen melding binnen 72 uur. Die loopt naast de eerste melding. De medewerkers waarschuwen is hier ook nodig, maar vervangt de melding niet. Aangifte is verstandig, maar volgt niet uit de privacywet."
        },
        {
          "q": "Een incident dat volgens de Cyberbeveiligingswet “significant” is, moet je melden. Welke van deze zijn dat waarschijnlijk? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een incident waarbij ransomware een productielijn stilzet",
            "Een incident waarbij een spamfilter een phishingmail blokkeert",
            "Een incident dat de leveringen aan klanten dagenlang stilzet",
            "Een incident waarbij een medewerker een vergeten wachtwoord reset"
          ],
          "answers": [
            "Een incident waarbij ransomware een productielijn stilzet",
            "Een incident dat de leveringen aan klanten dagenlang stilzet"
          ],
          "why": "Een significant incident veroorzaakt of kan ernstige verstoring of financieel verlies veroorzaken. Een geblokkeerde phishingmail of een wachtwoordreset is routine."
        },
        {
          "q": "Een elektronicafabriek heeft een ernstig cyberincident en moet dat melden volgens de Cyberbeveiligingswet, de Nederlandse uitwerking van de Europese NIS2-regels. Welke melding past bij welk moment?",
          "kind": "match",
          "pairs": [
            [
              "Vroegtijdige waarschuwing",
              "Je weet het sinds vanmorgen en kent de oorzaak nog niet"
            ],
            [
              "Incidentmelding",
              "Twee dagen later weet je welke lijnen stilstaan en hoe erg het is"
            ],
            [
              "Eindrapport",
              "Binnen een maand is alles hersteld en is de oorzaak bekend"
            ],
            [
              "Voortgangsrapport",
              "Een maand na je tweede melding zit de aanvaller nog in het netwerk"
            ]
          ],
          "why": "In het begin weet je weinig, dus de eerste melding is alleen een waarschuwing. Na drie dagen kun je iets zeggen over ernst en gevolgen, en na een maand meestal over de oorzaak. Is het dan nog niet voorbij, dan meld je hoe het ervoor staat; het eindrapport volgt later."
        }
      ],
      "situation": {
        "scene": "Vrijdagmiddag bij een machinebouwer: IT vermoedt dat een aanvaller binnen is, maar weet het nog niet zeker. De IT-manager wil maandag pas beslissen of het gemeld moet worden: “Eerst zekerheid.”",
        "ask": "Wat adviseer je?",
        "model": "Wachten tot maandag kan niet: zodra we weten dat het incident significant is, loopt de klok van 24 uur, ook in het weekend. Laten we nu met directie en IT beslissen of het significant kan zijn. Zo ja, dan sturen we vandaag een korte vroegtijdige waarschuwing; die mag onvolledig zijn en vullen we binnen 72 uur aan.",
        "rubric": [
          "Legt uit dat de klok loopt vanaf bewustwording",
          "Stelt een snelle beslissing over significant voor, met directie",
          "Legt uit dat een eerste melding onvolledig mag zijn"
        ]
      },
      "sayIt": "Leg een crisisteam in 60 seconden de drie meldtermijnen uit en wat er in elke melding hoort.",
      "terms": [
        {
          "term": "Significant incident",
          "def": "Incident dat ernstige verstoring of financieel verlies veroorzaakt of kan veroorzaken, of anderen aanzienlijk schaadt."
        },
        {
          "term": "Vroegtijdige waarschuwing",
          "def": "Eerste melding binnen 24 uur: vermoeden van kwade opzet en mogelijke grensoverschrijdende gevolgen."
        },
        {
          "term": "Incidentmelding",
          "def": "Melding binnen 72 uur met een eerste inschatting van ernst, gevolgen en sporen van de aanval."
        },
        {
          "term": "Eindrapport",
          "def": "Rapport binnen een maand na de incidentmelding, met oorzaak, maatregelen en gevolgen."
        },
        {
          "term": "CSIRT",
          "def": "Team dat organisaties helpt bij incidenten en meldingen ontvangt, zoals het NCSC."
        },
        {
          "term": "Datalek",
          "def": "Incident waarbij persoonsgegevens zijn gelekt; volgens de AVG binnen 72 uur te melden."
        }
      ]
    },
    {
      "id": "eng.cyber.ircycle",
      "gist": "Incidentrespons volgt vaste fases: voorbereiden, detecteren, indammen, uitroeien, herstellen en evalueren; hoe eerder je het merkt, hoe kleiner de schade.",
      "title": "De incidentresponscyclus",
      "pre": [
        {
          "q": "Op een planningspc verschijnt een losgeldbericht. Wat doe je als eerste?",
          "options": [
            "Netwerkkabel en wifi los, de pc aan laten, en het melden",
            "De pc uitzetten en opnieuw opstarten om de besmetting te wissen",
            "Het losgeld betalen om de bestanden terug te krijgen",
            "Meteen een back-up terugzetten op de pc en gewoon verder werken"
          ],
          "answer": "Netwerkkabel en wifi los, de pc aan laten, en het melden",
          "why": "Loskoppelen stopt verspreiding. Aan laten bewaart sporen in het geheugen. Meteen melden zet de rest in gang."
        }
      ],
      "parts": [
        {
          "id": "cycle",
          "title": "De cyclus",
          "teach": [
            "Incidentrespons (incident response) is de vaste manier om een beveiligingsincident aan te pakken. De bekendste indeling is de klassieke cyclus van NIST (de Amerikaanse standaardenorganisatie), uit de handleiding SP 800-61 van 2012: voorbereiding (preparation); detectie en analyse (detection); indamming, uitroeiing en herstel (recovery); en evaluatie na afloop. Wat je leert, gaat terug naar de voorbereiding.\n\nDe huidige versie (Rev. 3, 2025) vervangt die cyclus door de zes functies van het NIST Cybersecurity Framework 2.0. De meeste plannen en mensen praten nog in de klassieke fases, dus deze les gebruikt die."
          ],
          "why": [
            "Een vaste volgorde voorkomt dat mensen onder stress gaan improviseren, en omdat de laatste fase de eerste voedt, laat elk incident je beter voorbereid achter voor het volgende."
          ],
          "simpler": [
            "Denk aan een brandweer die na elke echte brand ook terugkijkt. Eerst bereidt ze zich voor, dan ziet ze de rook, houdt de brand tegen, blust en bouwt weer op, en vraagt zich ten slotte af wat beter kan. De cyclus loopt in een kring."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "detect",
          "title": "Voorbereiden en opmerken",
          "teach": [
            "Voorbereiding is alles wat je vooraf regelt: een plan, rollen, een contactlijst op papier, offline back-ups en oefenen.\n\nDetectie is merken dat er iets mis is en uitzoeken wat: een melding van de virusscanner, een vreemd gedrag van een HMI, een telefoontje van een klant die rare mails van je krijgt. Hoe eerder je het merkt, hoe kleiner de schade."
          ],
          "why": [
            "Malware blijft zich verspreiden zolang niemand het merkt, dus elk uur vóór ontdekking vergroot de schade. Voorbereiding maakt snel opmerken en handelen mogelijk."
          ],
          "simpler": [
            "Denk aan een lek in een plafond. Een vochtplek die je vroeg ziet kost een emmer en wat verf. Hetzelfde lek na een week haalt het plafond naar beneden. Vroeg opmerken houdt een aanval een vochtplek, en voorbereiding is weten waar de emmer staat."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "contain",
          "title": "Indammen, uitroeien, herstellen",
          "teach": [
            "Indamming (containment) is de verspreiding stoppen: een pc of netwerkdeel isoleren, een account blokkeren, of de verbinding tussen kantoor en fabriek dichtzetten. Daarna uitroeien (eradication): de oorzaak weghalen, zoals malware en het lek waarlangs hij binnenkwam.\n\nDan herstel (recovery): systemen schoon terugzetten, weer aansluiten en extra in de gaten houden."
          ],
          "why": [
            "Verbindingen verbreken stopt de verspreiding voordat je alles weet. Oorzaak weghalen en herbouwen komen daarna, als de aanval niet meer naar andere machines kan."
          ],
          "simpler": [
            "Denk aan een brandwerende deur. Eerst sluit je de deur zodat het vuur andere kamers niet bereikt. Pas daarna blus je het vuur en herstel je de kamer. Indammen is de deur sluiten, en uitroeien en herstellen komen daarna."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "learn",
          "model": { "id": "eng.cyber.ircycle.learn", "after": 0 },
          "title": "Evalueren",
          "teach": [
            "De laatste fase is de evaluatie (lessons learned): binnen een paar weken met alle betrokkenen terugkijken. Wat ging goed, wat niet, wat was de oorzaak, en welke acties volgen eruit, met eigenaar en datum.\n\nVoor een Lean-consultant voelt dat bekend: het is een A3 of een 5 keer waarom (5 whys), toegepast op een cyberincident."
          ],
          "why": [
            "De zwakke plek waardoor de aanval binnenkwam is er de volgende keer nog, tenzij iemand haar wegneemt. Een evaluatie met eigenaren en data maakt van wat je leerde een vaste actie."
          ],
          "simpler": [
            "Denk aan een voetbalteam dat na een verloren wedstrijd de video bekijkt. Ze zien wat er misging, wie het oplost en voor wanneer, en trainen het dan. Een evaluatie is die videosessie na een cyberincident."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "floor",
          "title": "Wat te doen op de vloer",
          "teach": [
            "Op de vloer: een operator die iets vreemds ziet, start niet opnieuw op, noteert de tijd en belt. Typische fouten: iedereen start de pc opnieuw op, waarmee sporen verdwijnen; of IT zet het OT-netwerk plat zonder overleg met productie, terwijl een installatie gecontroleerd moet stoppen.\n\nScherpe vraag: “Wie mag bij een cyberincident de verbinding tussen kantoor en fabriek dichtzetten, en weet productie dan wat te doen?”"
          ],
          "why": [
            "Herstarten of uitzetten wist sporen in het geheugen, en een haastig uitgezette installatie kan onveilig stoppen. De eerste zet op de vloer is dus laten staan, de tijd noteren en bellen."
          ],
          "simpler": [
            "Denk aan de plek van een misdrijf. De eerste die er is ruimt niet op: die laat alles zoals het is, noteert de tijd en belt de politie. Een operator die iets geks ziet doet hetzelfde: niet herstarten, de tijd noteren, hulp bellen."
          ],
          "example": {
            "kind": "worked",
            "text": "Maandag 06:40 ziet de planner van een bakkerij een losgeldbericht op de pc.\n\nStap 1, detectie: de planner trekt de netwerkkabel eruit, laat de pc aan, noteert de tijd en belt de storingslijn van IT. Stap 2, analyse: IT ziet dat ook de bestandsserver versleuteld raakt. Stap 3, indamming: IT sluit de verbinding tussen kantoor en de bakstraten af; productie draait door op de laatste recepten. Stap 4, uitroeiing en herstel: de oorzaak wordt gezocht en weggehaald, daarna gaat de server schoon terug. Stap 5, evaluatie: twee weken later met alle betrokkenen terugkijken."
          },
          "ask": [
            "r3",
            "r5"
          ]
        }
      ],
      "said": "Wat de IT-manager zegt: “Niet herstarten, kabel eruit, mij bellen. Die drie dingen hangen nu bij elke pc.”",
      "recall": [
        {
          hint: 'Loop een brand in gedachten door: wat doe je ervoor, tijdens en erna?',
          "q": "Een cyberaanval pak je in vaste fasen aan, een beetje zoals een brand. Het Amerikaanse instituut NIST beschreef ze als een cyclus die steeds opnieuw begint. Welke volgorde klopt?",
          "options": [
            "Herstellen, ontdekken, stoppen, en daarna voorbereiden op de volgende",
            "Voorbereiden, ontdekken, stoppen en herstellen, en daarna ervan leren",
            "Ontdekken, ervan leren, voorbereiden, en daarna stoppen en herstellen",
            "Ervan leren, voorbereiden, stoppen en herstellen, en daarna ontdekken"
          ],
          "answer": "Voorbereiden, ontdekken, stoppen en herstellen, en daarna ervan leren",
          "why": "Zonder voorbereiding weet niemand wie hij moet bellen als er iets ontdekt wordt. Eerst stop je de verspreiding, want anders raakt wat je herstelt opnieuw besmet. Leren kan pas als je weet wat er gebeurd is, en wat je leert verbetert de voorbereiding op de volgende keer."
        },
        {
          hint: 'Denk aan een lek thuis: wat doe je voordat de loodgieter iets gerepareerd heeft?',
          "q": "Er loopt een cyberaanval. De eerste zorg is nu indamming. Welke actie hoort daarbij?",
          "options": [
            "Een evaluatie houden met de betrokkenen",
            "Een contactlijst op papier maken voor de volgende keer",
            "De verbinding tussen kantoor en fabriek dichtzetten",
            "Een nieuwe virusscanner aanschaffen voor de pc’s, volgend jaar"
          ],
          "answer": "De verbinding tussen kantoor en fabriek dichtzetten",
          "why": "Indammen betekent zorgen dat de aanval niet verder komt. Is de verbinding dicht, dan kan de malware niet van kantoor naar de machines. Een contactlijst maak je vooraf, een evaluatie doe je achteraf, en een nieuwe virusscanner van volgend jaar helpt vandaag niet."
        },
        {
          "q": "Gijzelsoftware verspreidt zich over de pc’s van een fabriek. Waarom scheelt het veel herstelwerk als je dat na twee uur ontdekt en niet pas na tien uur?",
          "options": [
            "Er zijn dan minder pc’s besmet",
            "Het losgeld is dan voor een fabriek lager",
            "Een besmette pc vraagt dan minder herstelwerk",
            "De verzekeraar betaalt dan het herstelwerk"
          ],
          "answer": "Er zijn dan minder pc’s besmet",
          "why": "Elk uur raken er meer pc’s besmet, en elke pc vraagt herstelwerk. Vroeg ontdekken houdt het aantal klein. Aan één besmette pc heb je evenveel werk, vroeg of laat."
        },
        {
          "q": "Op een pc in de planning blijkt een virus te zitten. Een collega wil hem meteen uitzetten. Waarom zeg je: laat hem aan?",
          "options": [
            "Omdat de pc daarna niet meer wil opstarten",
            "Omdat je hem dan niet meer uit de back-up kunt herstellen",
            "Omdat het virus dan naar een andere pc springt",
            "Omdat je dan sporen in het geheugen kwijtraakt"
          ],
          "answer": "Omdat je dan sporen in het geheugen kwijtraakt",
          "why": "In het werkgeheugen staat wat er nu draait: ook de malware en met wie die praat. Gaat de stroom eraf, dan is dat weg, en weet je misschien nooit hoe de aanvaller binnenkwam. Trek liever de netwerkkabel eruit en zet de wifi uit. Dan kan het zich niet verspreiden en blijven de sporen staan."
        },
        {
          "q": "Een fabriek pakt een cyberaanval in fasen aan. Welke actie hoort bij welke fase?",
          "kind": "match",
          "pairs": [
            [
              "Voorbereiding",
              "Elk halfjaar oefenen wie wie belt als er iets misgaat"
            ],
            [
              "Evaluatie",
              "Uitzoeken waarom het drie uur duurde voor iemand belde"
            ],
            [
              "Indamming",
              "De besmette laptop meteen van het netwerk halen"
            ],
            [
              "Uitroeiing",
              "Het lek dichten waardoor de aanvaller binnenkwam"
            ]
          ],
          "why": "Je voorbereiding bepaalt hoe snel je kunt handelen. Bij de aanval stop je eerst de verspreiding, ook al zit de malware er nog in: indamming. Daarna haal je hem weg en dicht je het gat: uitroeiing. De evaluatie levert verbeteringen op, en die komen weer in de voorbereiding."
        },
        {
          "q": "Maandagochtend ziet de planner van een bakkerij een losgeldbericht op de pc. Zet wat daarna gebeurt in volgorde.",
          "kind": "order",
          "items": [
            "De planner trekt de netwerkkabel eruit, laat de pc aan en belt IT",
            "IT onderzoekt die melding: ook de bestandsserver raakt versleuteld",
            "Omdat het zich verspreidt, sluit IT de verbinding met de bakstraten",
            "Nu het ingedamd is, gaat de oorzaak eruit en de server schoon terug",
            "Twee weken later kijkt iedereen terug"
          ],
          "why": "IT kan pas onderzoeken als iemand meldt. Pas door dat onderzoek blijkt dat het zich verspreidt, en dus dat de bakstraten los moeten. Opruimen heeft pas zin als er niets meer bij komt. Terugkijken doe je als het achter de rug is en je weet wat werkte en wat niet."
        }
      ],
      "situation": {
        "scene": "Bij een metaalbedrijf zegt de productieleider: “Als er ooit een virus is, trekken we gewoon overal de stekker uit. Simpel.”",
        "ask": "Wat zeg je?",
        "model": "Snel isoleren is goed, maar overal de stekker eruit kan een installatie ongecontroleerd stoppen en wist sporen die we nodig hebben. Laten we vooraf afspreken wie welke verbinding dichtzet, hoe de lijnen dan veilig stoppen of doordraaien, en dat pc’s aan blijven maar van het netwerk gaan.",
        "rubric": [
          "Erkent dat snel isoleren goed is",
          "Noemt de risico’s voor veiligheid en sporen",
          "Stelt vooraf afgesproken rollen en stappen voor"
        ]
      },
      "sayIt": "Leg een operator in 60 seconden uit wat je moet doen bij een losgeldbericht, en waarom.",
      "terms": [
        {
          "term": "Incidentrespons",
          "def": "De vaste manier om een beveiligingsincident aan te pakken, van voorbereiding tot evaluatie."
        },
        {
          "term": "Voorbereiding",
          "def": "Alles wat je vooraf regelt: plan, rollen, contactlijst, back-ups en oefenen."
        },
        {
          "term": "Detectie",
          "def": "Merken dat er iets mis is en uitzoeken wat er aan de hand is."
        },
        {
          "term": "Indamming",
          "def": "De verspreiding stoppen, bijvoorbeeld door een pc, account of verbinding te isoleren."
        },
        {
          "term": "Herstel",
          "def": "Systemen schoon terugzetten, weer aansluiten en extra in de gaten houden."
        },
        {
          "term": "Evaluatie",
          "def": "Na afloop terugkijken: oorzaak, wat werkte, wat niet, en verbeteracties."
        }
      ]
    },
    {
      "id": "eng.cyber.prepare",
      "gist": "Wat je vooraf uitwerkt hoef je onder druk niet te bedenken: een plan, een contactlijst op papier, playbooks per scenario en oefening.",
      "title": "Voorbereiden: plan, oefening en handmatig draaien",
      "pre": [
        {
          "q": "In maart 2019 werd aluminiumbedrijf Norsk Hydro getroffen door ransomware. Zijn aanpak geldt nog altijd als voorbeeld voor andere bedrijven. Wat deed het?",
          "options": [
            "Het betaalde het losgeld en draaide binnen een dag weer als vanouds",
            "Geen losgeld, handwerk waar het kon, open communicatie",
            "Het sloot de fabrieken tot de systemen weken later weer werkten",
            "Het hield de aanval maandenlang geheim voor klanten en pers"
          ],
          "answer": "Geen losgeld, handwerk waar het kon, open communicatie",
          "why": "Hydro koppelde zijn fabrieken los, werkte waar het kon met de hand door en zette back-ups terug. Zo hoefde het de aanvallers niet te betalen. Klanten, pers en beleggers hoorden elke dag hoe het ervoor stond, en dat hield het vertrouwen vast."
        }
      ],
      "parts": [
        {
          "id": "hydro",
          "title": "Norsk Hydro",
          "teach": [
            "Het voorbeeld van Norsk Hydro: op 19 maart 2019 versleutelde de ransomware LockerGoga volgens latere analyses zo’n 22.000 computers op 170 locaties. Hydro koppelde fabrieken los en schakelde waar mogelijk over op handmatig werk; sommige lijnen stonden stil.\n\nHet bedrijf betaalde geen losgeld, herstelde uit back-ups en communiceerde open, met dagelijkse persmomenten. De schade schatte Hydro later op ongeveer 800 miljoen Noorse kronen, grofweg €80 miljoen; eerdere schattingen lagen lager."
          ],
          "why": [
            "Hydro kon doorwerken omdat het onversleutelde back-ups had, mensen die de handmatige manier nog kenden en besloot niet te betalen. Open nieuws hield het vertrouwen vast terwijl systemen uit waren."
          ],
          "simpler": [
            "Denk aan een winkel waarvan het kassasysteem uitvalt tijdens een uitverkoop. Een team dat nog weet hoe je kassabonnen met de hand schrijft blijft verkopen, en de winkel vertelt klanten wat er speelt. Hydro deed hetzelfde op grote schaal: handwerk, eerlijk nieuws en herstel uit back-ups."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "plan",
          "title": "Het plan en het crisisteam",
          "teach": [
            "Een incidentresponsplan legt vooraf vast wie wat beslist. Wie leidt (de incidentmanager), wanneer gaat het crisisteam van start, en wie zit erin: directie, IT, OT, productie, communicatie, juridisch. Plus een contactlijst met externe partijen: verzekeraar, forensisch bureau, NCSC, belangrijke klanten.\n\nBewaar die op papier en regel out-of-band communicatie: een kanaal dat niet afhangt van je eigen netwerk, zoals een aparte telefoonboom. Mail en Teams kunnen plat liggen of meegelezen worden."
          ],
          "why": [
            "In een crisis kunnen de gewone kanalen uit zijn of door de aanvaller worden meegelezen, en niemand heeft tijd om te bepalen wie leidt. Een plan op papier met een apart kanaal regelt dat vooraf."
          ],
          "simpler": [
            "Denk aan een ontruimingsplan aan de muur. Bij brand wil niemand bespreken wie de leiding heeft of hoe je de familie bereikt. Het plan zegt het vooraf, ook als stroom en telefoon uitvallen. Een incidentplan doet hetzelfde bij een cyberaanval."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "playbook",
          "title": "Draaiboeken",
          "teach": [
            "Een playbook is een stappenplan per scenario: ransomware, overgenomen account, malware in OT, gestolen laptop. Wie doet wat, in welke volgorde, met welke beslismomenten.\n\nVoor een Lean-consultant: het is standaardwerk (standard work) voor een crisis. Net als bij omstellen geldt: wat je vooraf uitwerkt, hoef je onder druk niet te bedenken."
          ],
          "why": [
            "Mensen onder stress vergeten stappen en twisten over de volgorde. Een draaiboek per scenario zet stappen en beslismomenten vooraf op papier, zoals standaardwerk dat op de lijn doet."
          ],
          "simpler": [
            "Denk aan een receptenkaart per gerecht. In een drukke keuken verzint de kok de stappen niet maar volgt de kaart. Een draaiboek is de kaart voor één soort aanval: ransomware, een gestolen laptop, malware in een machine."
          ],
          "ask": [
            "r5"
          ]
        },
        {
          "id": "fallback",
          "title": "Handmatig doordraaien",
          "teach": [
            "Een noodprocedure (manual fallback procedure) beschrijft hoe productie doorgaat zonder MES of ERP: papieren werkorders, uitgeprinte stuklijsten en recepten, handgeschreven etiketten, tellen op papier. Hydro kon dat deels omdat ervaren mensen de oude handmatige werkwijze nog kenden.\n\nVraag ook: welke klanten krijgen voorrang als je maar de helft kunt maken? Die keuze wil je niet midden in de nacht voor het eerst maken."
          ],
          "why": [
            "Als MES en ERP uit zijn, kan productie doorlopen als mensen de handmatige manier kennen en formulieren klaar hebben. Zonder oefening gaat die kennis verloren en vindt de eerste poging plaats in de crisis."
          ],
          "simpler": [
            "Denk aan koken zonder elektriciteit. Heb je geoefend op een campingkooktoestel, dan kun je toch een maaltijd serveren, al gaat het langzamer. Heb je het nooit geprobeerd, dan sta je in het donker met rauw eten. Een handmatige noodprocedure is het campingkooktoestel van de fabriek."
          ],
          "example": {
            "kind": "worked",
            "text": "Een lijn maakt normaal 400 stuks per uur. In de noodprocedure, met papieren orders en handmatige controle, haalt hij 55% daarvan. Het herstel van MES en ERP duurt naar verwachting twee weken van vijf dagen met 16 productie-uren per dag. De marge is €4 per stuk.\n\nStap 1: handmatig maakt de lijn 220 stuks per uur, dus een verlies van 180 stuks per uur. Stap 2: over 160 uur is dat zo’n 29.000 stuks, ongeveer €115.000 gemiste marge. Stap 3: zonder noodprocedure zou de lijn 160 uur lang alle 400 per uur missen, zo’n €256.000: oefenen loont."
          },
          "ask": [
            "r1"
          ]
        },
        {
          "id": "tabletop",
          "title": "De tabletopoefening",
          "teach": [
            "Een tabletopoefening (tabletop exercise) is een scenario dat je met het crisisteam aan tafel doorpraat, in twee à drie uur, zonder systemen te raken. Veel bedrijven doen dat minstens één keer per jaar.\n\nTypische fouten: het plan ligt in een la; de noodprocedure is aangenomen maar nooit geprobeerd; de back-ups zitten in hetzelfde domein en worden meeversleuteld. Scherpe vraag: “Hoeveel uur kunnen we leveren zonder MES en ERP, en hebben we dat ooit geoefend?”"
          ],
          "why": [
            "Een plan lijkt compleet tot iemand het moet gebruiken. Een scenario doorpraten laat ontbrekende rollen, onduidelijke besluiten en onbereikbare mensen zien voordat een echt incident dat doet, zonder risico voor de productie."
          ],
          "simpler": [
            "Denk aan een bordspelversie van een brand: het team zit rond de tafel, iemand leest voor wat er gebeurt en iedereen zegt wat ze zouden doen. De gaten komen in een veilige omgeving boven. Een tabletopoefening is dat spel voor een cyberincident."
          ],
          "ask": [
            "r2",
            "r4"
          ]
        }
      ],
      "said": "Wat de crisismanager zegt: “Het plan ligt op papier in de kluis van de portier. Als Teams plat ligt, bellen we via de telefoonboom.”",
      "recall": [
        {
          "q": "Een fabriek maakt een plan voor als ze gehackt wordt. De telefoonnummers van het crisisteam staan netjes in een bestand. Waarom moet er ook een lijst op papier liggen?",
          "options": [
            "De verzekeraar vraagt dat in de polis",
            "Papier is beter te beveiligen dan een bestand",
            "Het bestand en de mail kunnen dan onbereikbaar zijn",
            "De wet schrijft voor een crisisteam een papieren lijst voor"
          ],
          "answer": "Het bestand en de mail kunnen dan onbereikbaar zijn",
          "why": "Juist op het moment dat je de lijst nodig hebt, kan het bestand op een vergrendelde server staan. En mail je elkaar over de aanpak, dan leest de aanvaller misschien mee. Met een papieren lijst kun je bellen. Print hem wel opnieuw als er een nummer verandert."
        },
        {
          hint: 'Stel je dezelfde storing voor bij twee bedrijven, van wie één heeft geoefend met papier. Wat gebeurt er op de vloer?',
          "q": "De systemen voor productie (MES) en administratie (ERP) vallen twee weken uit. Waarom verliest een bedrijf met een geoefende handmatige noodprocedure na zo’n uitval minder marge?",
          "options": [
            "De productie draait op lager tempo door in plaats van stil te vallen",
            "De uitval is eerder voorbij, omdat de noodprocedure het herstel versnelt",
            "De verzekeraar betaalt de gemiste marge als er een noodprocedure is",
            "Het ERP is na de uitval niet meer nodig"
          ],
          "answer": "De productie draait op lager tempo door in plaats van stil te vallen",
          "why": "Met papieren orders en geoefende mensen maakt een lijn nog een deel van de normale productie. Zonder noodprocedure gaat alles verloren voor de hele uitval."
        },
        {
          "q": "Een fabriek heeft een plan voor als ze gehackt wordt. De directie wil nagaan of iedereen weet wat hij dan moet beslissen en wie hij moet bellen. De productie draait door. Welke oefening past daarbij?",
          "options": [
            "De afdelingen het plan laten lezen en laten aftekenen",
            "Een extern bedrijf laten proberen om binnen te komen",
            "De back-ups terugzetten op een testserver, los van de fabriek",
            "Met het crisisteam aan tafel een verzonnen aanval doorspreken"
          ],
          "answer": "Met het crisisteam aan tafel een verzonnen aanval doorspreken",
          "why": "Dit heet een tabletopoefening. Al pratend merk je waar het plan hapert en welke beslissing niemand durft te nemen, zonder risico voor de productie. Wie het plan heeft gelezen, heeft er nog niet mee gewerkt. Inbreken en back-ups terugzetten testen de techniek, niet de mensen."
        },
        {
          "q": "Aluminiumbedrijf Norsk Hydro kreeg in 2019 ransomware. Wat leert zijn aanpak over de omgang met klanten en pers tijdens een incident?",
          "options": [
            "Open en vaak communiceren hield het vertrouwen van klanten vast",
            "Klanten en pers vermoedens vertellen zodra ze opkomen",
            "Zwijgen tot de systemen zijn hersteld voorkomt paniek bij klanten",
            "Communicatie het best aan de verzekeraar en zijn advocaten overlaten"
          ],
          "answer": "Open en vaak communiceren hield het vertrouwen van klanten vast",
          "why": "Als je niets zegt, vullen klanten en pers het zelf in, en komt het later toch uit, dan vertrouwen ze je niet meer. Hydro vertelde elke dag wat het wist en wat nog niet. Vermoedens deel je beter niet: moet je ze terugnemen, dan verlies je juist vertrouwen."
        },
        {
          "q": "Een fabriek bereidt zich voor op een cyberincident. Waarvoor dient elk van deze?",
          "kind": "match",
          "pairs": [
            [
              "Incidentplan",
              "Wie wat beslist en wanneer het crisisteam start"
            ],
            [
              "Draaiboek",
              "Stappenplan voor één scenario"
            ],
            [
              "Handmatige noodprocedure",
              "Hoe productie doorgaat zonder MES of ERP"
            ],
            [
              "Tabletopoefening",
              "Een scenario doorpraten zonder systemen aan te raken"
            ]
          ],
          "why": "Tijdens een aanval heb je geen tijd om te bedenken wie er beslist: dat staat in het incidentplan. Het draaiboek zegt wat je dan doet bij bijvoorbeeld ransomware. Met de noodprocedure blijft de lijn intussen draaien. En door te oefenen merk je op een rustige dag wat er nog aan ontbreekt."
        },
        {
          "q": "Voor welke van deze situaties zou je een draaiboek schrijven, omdat je onder druk moet handelen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Ransomware op het kantoornetwerk",
            "Een geplande onderhoudsstop van een lijn",
            "Malware in het OT-netwerk",
            "Een gestolen laptop",
            "Een routine-update van de software op een laptop"
          ],
          "answers": [
            "Ransomware op het kantoornetwerk",
            "Malware in het OT-netwerk",
            "Een gestolen laptop"
          ],
          "why": "Een draaiboek is voor momenten waarop je geen tijd hebt om na te denken: gijzelsoftware, malware bij de machines, een laptop die weg is. Ieder uur telt dan. Een geplande stop of een gewone update weet je van tevoren. Daar is een normale werkinstructie genoeg voor."
        }
      ],
      "situation": {
        "scene": "Bij een producent van bouwmaterialen zegt de operationeel directeur: “Een noodprocedure zonder MES? Die hebben we niet nodig, onze IT is goed.”",
        "ask": "Hoe overtuig je hem?",
        "model": "Goede IT verkleint de kans, maar niet tot nul; Norsk Hydro had ook goede IT. Wat kost een week zonder MES als we niets voorbereid hebben, tegen een week met papieren orders? Laten we één tabletopoefening doen met jou, IT en productie. Dan zien we in drie uur of we iets missen.",
        "rubric": [
          "Erkent dat de IT goed is, maar dat de kans niet nul is",
          "Maakt de kosten van geen noodprocedure concreet",
          "Stelt een kleine eerste stap voor: een tabletopoefening"
        ]
      },
      "sayIt": "Vertel een directieteam in 60 seconden wat Norsk Hydro in 2019 deed en wat zij daarvan kunnen leren.",
      "terms": [
        {
          "term": "Incidentresponsplan",
          "def": "Plan dat vooraf vastlegt wie wat beslist en doet bij een incident."
        },
        {
          "term": "Crisisteam",
          "def": "Groep van directie, IT, OT, productie, communicatie en juridisch die een groot incident leidt."
        },
        {
          "term": "Out-of-band communicatie",
          "def": "Communicatie via een kanaal dat niet afhangt van je eigen netwerk, zoals een telefoonboom."
        },
        {
          "term": "Playbook",
          "def": "Stappenplan per scenario: wie doet wat, in welke volgorde."
        },
        {
          "term": "Noodprocedure",
          "def": "Beschreven manier om door te produceren zonder MES of ERP, bijvoorbeeld met papier."
        },
        {
          "term": "Tabletopoefening",
          "def": "Een scenario aan tafel doorpraten met het crisisteam, zonder systemen te raken."
        }
      ]
    },
    {
      "id": "eng.cyber.contain",
      "gist": "Detecteer en dam in met gereedschap en afspraken die je vooraf regelt: isoleer, blokkeer accounts, sluit conduits en bewaar bewijs voordat je herinstalleert.",
      "title": "Detecteren en indammen: de les van NotPetya",
      "pre": [
        {
          "q": "In juni 2017 legde de malware NotPetya veel bedrijven in Oekraïne tegelijk plat. De eerste slachtoffers gebruikten hetzelfde boekhoudprogramma, en niemand hoefde iets aan te klikken. Hoe kwam de malware daar binnen?",
          "options": [
            "Via een besmette usb-stick die een medewerker vond",
            "Via een phishingmail met de malware als bijlage",
            "Via een update die de aanvallers hadden gekaapt",
            "Via een zwak wachtwoord op de firewall van die bedrijven"
          ],
          "answer": "Via een update die de aanvallers hadden gekaapt",
          "why": "De aanvallers hadden ingebroken bij de maker van het programma, M.E.Doc, en stopten hun malware in een gewone update. Daarna verspreidde NotPetya zich vanzelf naar andere computers. Zo kan een leverancier die je vertrouwt toch de ingang zijn."
        }
      ],
      "parts": [
        {
          "id": "notpetya",
          "title": "NotPetya",
          "teach": [
            "NotPetya, 27 juni 2017: de malware kwam binnen via een gekaapte update van M.E.Doc, Oekraïense belastingsoftware. Daarna verspreidde hij zich zelf, via het Windows-lek EternalBlue (de patch bestond al sinds maart 2017) en via beheerderswachtwoorden die hij uit het geheugen haalde.\n\nHij leek op ransomware, maar was een wiper: software die data onherstelbaar vernietigt. Rederij Maersk herinstalleerde in ongeveer tien dagen 45.000 pc’s en 4.000 servers. De totale schade wordt geschat op meer dan 10 miljard dollar."
          ],
          "why": [
            "Een vertrouwd updatekanaal komt langs de gewone verdediging, en een bekend lek plus gestolen beheerderswachtwoorden laten de malware zelf van machine naar machine gaan. Een wiper heeft geen ontgrendeling, dus betalen verandert niets."
          ],
          "simpler": [
            "Denk aan een vergiftigd pakket dat een vertrouwde koerier bezorgt. Je opent het omdat je de afzender vertrouwt, en dan verspreidt het zich uit zichzelf door het huis. En het was geen dief die geld vroeg maar vandalisme: er viel niets terug te kopen. Back-ups waren de enige uitweg."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "tools",
          "title": "Hulpmiddelen die aanvallen zien",
          "teach": [
            "Om aanvallen te zien heb je gereedschap nodig. EDR (endpoint detection and response) is software op pc’s en servers die gedrag bewaakt en een besmette machine kan isoleren. Een SIEM (security information and event management) verzamelt logboeken centraal en zoekt verbanden.\n\nIn OT gebruik je passieve netwerkbewaking (network monitoring): een systeem dat via een spiegelpoort meeluistert zonder PLC’s te storen. Een indicator of compromise is een spoor van een aanval: een bestandskenmerk (hash), een IP-adres, een onbekend account."
          ],
          "why": [
            "Niemand kan elke pc en elk netwerk de hele dag bekijken, dus software let op vreemd gedrag en verzamelt sporen. In OT is stil meeluisteren veiliger dan aftasten, want een scan kan kwetsbare PLC’s van streek maken."
          ],
          "simpler": [
            "Denk aan een gebouw met camera’s en een controlekamer. Een camera bij elke deur kijkt wie er rondloopt en kan de deur zelf op slot doen, terwijl de controlekamer alle opnames verzamelt en patronen ziet. In een fabriek moet de camera alleen stil meekijken, zodat de machines niet gestoord worden."
          ],
          "ask": [
            "r0",
            "r4"
          ]
        },
        {
          "id": "contain",
          "title": "Indammen en bewijs bewaren",
          "teach": [
            "Indammen vraagt snelle beslissingen die je vooraf hebt afgesproken: besmette machines isoleren, accounts blokkeren, de conduits tussen zones dichtzetten, vooral tussen kantoor en fabriek. In OT niet zomaar uitzetten: een installatie moet gecontroleerd stoppen, of kan geïsoleerd veilig doordraaien.\n\nBewaar forensisch bewijs (forensic evidence) voordat je herinstalleert: een kopie van geheugen en schijf, en de logboeken. Je hebt het nodig voor de oorzaak, de verzekeraar, de politie en het eindrapport."
          ],
          "why": [
            "Verbindingen verbreken stopt de verspreiding voordat je alles weet, en sporen in geheugen en logs verdwijnen zodra je opnieuw installeert. Dus eerst stoppen, kopiëren wat onderzoekers nodig hebben en pas dan herbouwen."
          ],
          "simpler": [
            "Denk aan een lekkende leiding. Je draait eerst de hoofdkraan dicht en maakt een foto van de schade voor de verzekeraar voordat je gaat schoonmaken. Indammen is de kraan dichtdraaien en bewijs bewaren is de foto maken voordat je repareert."
          ],
          "ask": [
            "r5"
          ]
        },
        {
          "id": "eradicate",
          "title": "De oorzaak wegnemen",
          "teach": [
            "Uitroeien betekent de oorzaak weghalen: de malware, maar ook het lek en de gestolen wachtwoorden. Reset alle beheerderswachtwoorden en dicht het gat waarlangs de aanvaller binnenkwam. Anders zet je schone systemen terug in een besmet netwerk en begint het opnieuw.\n\nAanvallers zitten vaak al een tijd binnen voordat iemand het merkt; in de jaarlijkse rapporten van Mandiant was de mediaan 10 tot 11 dagen in 2023–2024 en 14 dagen in 2025, en vaak veel langer."
          ],
          "why": [
            "Als het lek of de gestolen wachtwoorden nog werken, loopt de aanvaller zo terug in schone systemen. Wegnemen betekent de ingang dichten, niet alleen de malware verwijderen."
          ],
          "simpler": [
            "Denk aan een huis waar via een kapot raam is ingebroken. Je kunt de rommel opruimen en de gestolen spullen vervangen, maar blijft het raam kapot, dan komt de inbreker terug. Uitroeien repareert het raam en verwisselt de sloten, niet alleen het opruimen."
          ],
          "example": {
            "kind": "faded",
            "text": "Na een aanval moet een fabriek 25 servers en 300 pc’s opnieuw installeren. De servers gaan eerst, omdat accounts, bestanden en het MES ervan afhangen. Het team doet 5 servers per dag, en daarna 40 pc’s per dag.\n\nDe servers zijn dus na 25 / 5 = 5 dagen klaar.",
            "ask": "Na hoeveel dagen is alles weer opgebouwd, en wat leert de vergelijking met Maersk?",
            "reveal": "Pc’s: 300 / 40 = 7,5 dagen. Totaal 5 + 7,5 = 12,5 dagen, dus ongeveer 13 werkdagen.\n\nMaersk deed 45.000 pc’s in zo’n tien dagen, ongeveer 4.500 per dag, met honderden extra mensen en volledige inzet. Een middelgrote fabriek heeft dat niet. Daarom: vooraf weten wat eerst moet, en vooraf afspraken met een herstelpartner maken."
          },
          "ask": [
            "r2"
          ]
        },
        {
          "id": "floor",
          "title": "Vooraf afspreken",
          "teach": [
            "Experts discussiëren over snelheid tegen schade: kantoor en fabriek vroeg scheiden kost productie, te laat scheiden kan de fabriek kosten. Daarom spreek je het vooraf af.\n\nTypische fouten: back-ups terugzetten voordat de binnenkomstroute dicht is, en logboeken maar een week bewaren, zodat je niet kunt terugkijken tot de eerste binnenkomst. Scherpe vraag: “Hoe lang bewaren we logboeken, en is dat lang genoeg om een aanvaller terug te volgen tot de eerste stap?”"
          ],
          "why": [
            "Snelheid en schade trekken tegengesteld, en niemand kan die afweging midden in de nacht maken. Zijn de besluiten afgesproken en de logs lang genoeg bewaard, dan is de keuze snel en is het verhaal terug te vinden."
          ],
          "simpler": [
            "Denk aan de regels van een schip voor het sluiten van de waterdichte deuren. Vroeg sluiten laat misschien een kleine hut vollopen; laat sluiten kan het schip laten zinken. De kapitein bepaalt de regel vooraf en het logboek bewaart het verhaal. Een fabriek spreekt vooraf af wanneer kantoor en fabriek gescheiden worden, en bewaart logs lang genoeg."
          ],
          "ask": [
            "r1"
          ]
        }
      ],
      "said": "Wat de forensisch onderzoeker zegt: “Niet herinstalleren voordat wij een kopie hebben. En reset eerst alle beheerderswachtwoorden, anders zijn ze morgen terug.”",
      "recall": [
        {
          "q": "Een besmette pc in de fabriek moet binnen een minuut worden afgesloten van het netwerk, zonder dat iemand ernaartoe loopt. Welke tool doet dat?",
          "options": [
            "Een back-upsysteem dat ’s nachts de servers kopieert",
            "Een firewall die verkeer tussen zones met vaste regels blokkeert",
            "Een SIEM die de logboeken van de systemen op één plek verzamelt",
            "EDR, dat pc’s en servers bewaakt en kan isoleren"
          ],
          "answer": "EDR, dat pc’s en servers bewaakt en kan isoleren",
          "why": "EDR draait op de machine zelf. Een SIEM verzamelt logboeken centraal; een firewall regelt verkeer tussen zones."
        },
        {
          "q": "Een aanvaller zat er 23 dagen in voordat het werd ontdekt, en logs worden 14 dagen bewaard. Wat is het probleem?",
          "options": [
            "De logs tonen de eerste binnenkomst niet meer, dus de ingang blijft onbekend",
            "De laatste 14 dagen aan logs volstaan voor een onderzoeker, dus er is geen probleem",
            "De logs zijn te lang om snel te doorzoeken",
            "Niets, want de back-ups bevatten dezelfde informatie"
          ],
          "answer": "De logs tonen de eerste binnenkomst niet meer, dus de ingang blijft onbekend",
          "why": "Zonder de eerste stap weet je niet welk lek of account je moet dichten. Daarom bewaren veel bedrijven logs minstens enkele maanden."
        },
        {
          "q": "Een hacker kwam een fabriek binnen met het wachtwoord van een onderhoudsbedrijf. De besmette pc’s zijn nu gewist en de back-ups zijn schoon. Wat doe je eerst, voordat je de back-ups terugzet?",
          "options": [
            "Dat wachtwoord wijzigen en die toegang dichtzetten",
            "De virusscanner op de gewiste pc’s vernieuwen",
            "De back-ups ook nog op een tweede plek bewaren",
            "De lijn met de hand opstarten om tijd te winnen"
          ],
          "answer": "Dat wachtwoord wijzigen en die toegang dichtzetten",
          "why": "Pc’s wissen haalt de malware weg, maar niet de ingang. Met hetzelfde wachtwoord loopt de hacker zo weer naar binnen, nu in je schone systemen. Een virusscanner ziet iemand met een geldig wachtwoord vaak niet. Een tweede kopie is verstandig, maar sluit de deur niet."
        },
        {
          "q": "In 2017 maakte de malware NotPetya bij veel bedrijven de computers onbruikbaar. Op het scherm stond een losgeldbericht. Een bedrijf overwoog te betalen om zijn data terug te krijgen. Waarom had dat geen zin?",
          "options": [
            "Het losgeld was hoger dan de waarde van de data",
            "De data was vernietigd en niet met een sleutel terug te halen",
            "Het losgeld verschilde per bedrijf, dus betalen lukte niet",
            "De aanvallers gaven de sleutel aan bedrijven in Oekraïne"
          ],
          "answer": "De data was vernietigd en niet met een sleutel terug te halen",
          "why": "NotPetya zag eruit als ransomware, maar was gemaakt om te vernietigen: een wiper. Er bestond geen werkende manier om de data terug te krijgen, dus betalen leverde niets op. Bedrijven moesten hun computers opnieuw installeren en terugvallen op back-ups."
        },
        {
          "q": "Een fabriek wil een cyberaanval op tijd opmerken. In het gesprek met de IT-leverancier vallen vier begrippen. Wat betekent elk?",
          "kind": "match",
          "pairs": [
            [
              "EDR",
              "Bewaakt pc’s en servers en kan een besmette pc afsluiten"
            ],
            [
              "SIEM",
              "Verzamelt meldingen van alle systemen en zoekt verbanden"
            ],
            [
              "Passieve netwerkbewaking",
              "Luistert mee op het netwerk, zonder de PLC’s te storen"
            ],
            [
              "Indicator of compromise",
              "Een spoor van een aanval, zoals de vingerafdruk van een bestand"
            ]
          ],
          "why": "Op een kantoor-pc kun je bewakingssoftware zetten (EDR), op een PLC meestal niet. Daar luister je dus mee op het netwerk zonder iets aan te raken. Een SIEM legt alle meldingen naast elkaar, zodat je een patroon ziet. Een spoor van een bekende aanval vertelt waar je naar moet zoeken."
        },
        {
          "q": "Er loopt een cyberaanval. Je damt hem eerst in: je zorgt dat hij zich niet verder verspreidt. De oorzaak wegnemen komt daarna. Welke acties horen bij indammen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Besmette machines isoleren",
            "De beheerderswachtwoorden resetten en het gat dichten",
            "Gekaapte accounts blokkeren",
            "De verbinding tussen kantoor en fabriek sluiten"
          ],
          "answers": [
            "Besmette machines isoleren",
            "Gekaapte accounts blokkeren",
            "De verbinding tussen kantoor en fabriek sluiten"
          ],
          "why": "Een machine van het netwerk halen, een gekaapt account blokkeren en de verbinding met de fabriek sluiten snijden de aanvaller elk een weg af. Nieuwe wachtwoorden en het gat dichten nemen de oorzaak weg. Dat is de volgende fase, uitroeiing."
        }
      ],
      "situation": {
        "scene": "Tijdens een aanval bij een verpakkingsbedrijf wil de IT-manager de besmette servers meteen uit back-ups terugzetten: “Hoe sneller we draaien, hoe beter.”",
        "ask": "Wat zeg je?",
        "model": "Snel draaien wil iedereen. Maar als we terugzetten voordat we weten hoe ze binnenkwamen, zitten ze morgen weer in de schone servers. Laten we eerst een kopie voor onderzoek maken, alle beheerderswachtwoorden resetten en de binnenkomstroute dichten. Dan zetten we terug, in de volgorde die productie het meest oplevert.",
        "rubric": [
          "Erkent de druk om snel te herstellen",
          "Legt het risico van herbesmetting uit",
          "Noemt bewijs bewaren, wachtwoorden resetten en de route dichten vóór herstel"
        ]
      },
      "sayIt": "Vertel een directieteam in 60 seconden hoe NotPetya binnenkwam, waarom het zo snel ging en wat je daarvan leert voor indammen.",
      "terms": [
        {
          "term": "Wiper",
          "def": "Malware die data onherstelbaar vernietigt, ook als hij zich voordoet als ransomware."
        },
        {
          "term": "EDR",
          "def": "Endpoint detection and response: software op pc’s en servers die gedrag bewaakt en kan isoleren."
        },
        {
          "term": "SIEM",
          "def": "Systeem dat logboeken centraal verzamelt en verbanden zoekt om aanvallen te zien."
        },
        {
          "term": "Indicator of compromise",
          "def": "Spoor van een aanval, zoals een bestandskenmerk, IP-adres of onbekend account."
        },
        {
          "term": "Forensisch bewijs",
          "def": "Kopieën van geheugen, schijven en logboeken, bewaard voor onderzoek naar de aanval."
        },
        {
          "term": "Uitroeien",
          "def": "De oorzaak weghalen: malware, het lek en gestolen wachtwoorden."
        }
      ]
    },
    {
      "id": "eng.cyber.recover",
      "gist": "Herstel eerst de basis, dan wat bottleneck en orders voedt, vanaf een schone back-up van vóór de besmetting; evalueer zonder schuldvraag.",
      "title": "Herstellen en leren",
      "pre": [
        {
          "q": "Na een ransomware-aanval is de binnenkomstroute dicht. In welke volgorde zet je systemen terug?",
          "options": [
            "Eerst de mail, zodat mensen weer met klanten kunnen communiceren",
            "Eerst de systemen van de directie, dan de rest",
            "In de volgorde waarin ze zijn uitgevallen, zodat niemand hoeft te wachten",
            "Eerst netwerk en inloggen, dan naar bedrijfsbelang"
          ],
          "answer": "Eerst netwerk en inloggen, dan naar bedrijfsbelang",
          "why": "Op een MES dat terug is, kan niemand inloggen als het netwerk en de accounts nog niet werken. Die basis komt dus eerst. Daarna kies je op wat stilstand kost: eerst wat de klant en de bottleneck raakt, het langzaamste punt van de fabriek. Wat makkelijk terug te zetten is, telt niet als reden."
        }
      ],
      "parts": [
        {
          "id": "order",
          "title": "De herstelvolgorde",
          "teach": [
            "De herstelvolgorde (recovery order) begint bij de basis: netwerk, het inlogsysteem (Active Directory, waarmee iedereen inlogt) en de back-upomgeving. Daarna de systemen naar bedrijfsbelang: wat de bottleneck en de klantorders voedt, eerst.\n\nVoor een Lean-consultant is dat een waardestroomvraag. Maersk kon zijn inlogsysteem herbouwen omdat één server toevallig offline was door een stroomstoring, en dus niet geraakt. Op zo’n toeval wil je niet rekenen: zorg voor een offline of onveranderbare kopie."
          ],
          "why": [
            "Zonder netwerk en logins werkt niets, en zonder back-upomgeving is niets schoon. Daarna beslist waarde: wat de bottleneck en de klantorders voedt, gaat eerst."
          ],
          "simpler": [
            "Denk aan het herbouwen van een huis na een brand. Eerst de fundering, het water en de stroom, dan de keuken en slaapkamers waar je in woont, en pas later de logeerkamer. Herstel volgt die volgorde: de basis, dan wat de inkomsten laat doorlopen, dan de rest."
          ],
          "example": {
            "kind": "faded",
            "text": "Na een aanval moet een fabriek herstellen. Netwerk en inlogsysteem zijn de basis. Dan de keuze tussen: het MES voor de twee bottlenecklijnen (€12.000 marge per uur stilstand), het ERP voor verzending (€5.000 per uur, klanten wachten), de mail (lastig, maar productie draait zonder) en het HR-systeem (de salarisrun is over drie weken).",
            "ask": "In welke volgorde herstel je, en waarom?",
            "reveal": "Netwerk en inlogsysteem, dan het MES voor de bottlenecklijnen (€12.000 per uur), dan het ERP voor verzending (€5.000 per uur en klantvertrouwen), dan de mail, en als laatste HR, dat drie weken speling heeft.\n\nDe volgorde volgt de waardestroom en de kosten per uur, niet wie het hardst roept. Leg zo’n volgorde vooraf vast in het plan."
          },
          "ask": [
            "r4"
          ]
        },
        {
          "id": "clean",
          "title": "Schoon terugzetten",
          "teach": [
            "Schoon herstel (clean restore) betekent: terugzetten vanaf een back-up van vóór de besmetting, controleren dat die back-up zelf schoon is, liever opnieuw opbouwen dan schoonmaken, en stap voor stap weer aansluiten met extra bewaking.\n\nIn OT: vergelijk PLC-programma’s en recepten met een bekende goede versie voordat je opstart. Een aanvaller kan logica veranderd hebben; dat is integriteit. Start op met productie en veiligheid samen."
          ],
          "why": [
            "Een back-up terugzetten die de malware of de wijzigingen van de aanvaller al bevat, brengt de aanval terug. Dus zet je terug van vóór de besmetting, herbouw je en controleer je of programmalogica nog het origineel is."
          ],
          "simpler": [
            "Denk aan het vervangen van een bedorven partij verf. Je roert geen verse verf in het oude blik: je begint in een schoon blik en test een monster. Schoon terugzetten betekent beginnen met een back-up van vóór de besmetting en PLC-programma’s vergelijken met een bekende goede kopie."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "review",
          "title": "De evaluatie zonder schuld",
          "teach": [
            "De evaluatie na afloop werkt het best als blameless evaluatie: zonder schuldvraag, zodat mensen eerlijk vertellen wat er gebeurde. Doe het binnen een paar weken. Maak een tijdlijn met feiten, zoek de hoofdoorzaak (root cause) met 5 keer waarom, en leg elke verbeteractie (improvement action) vast met eigenaar en datum.\n\nVolg ze op zoals elke Lean-actie. Een evaluatie zonder opvolging is theater."
          ],
          "why": [
            "Mensen verbergen fouten als ze verwijten verwachten, en dan blijft het proces dat de fout toeliet kapot. Een tijdlijn zonder schuld en 5x waarom bereiken de oorzaak in het systeem, en een eigenaar en datum zorgen dat het wordt opgelost."
          ],
          "simpler": [
            "Denk aan een piloot die na een bijna-ongeluk vertelt wat er gebeurde. Mag de piloot vrijuit spreken, dan leert de maatschappij wat in het cockpitontwerp of de procedure de misstap makkelijk maakte, en past dat aan. Verwijten zouden de piloot het zwijgen opleggen, dus dezelfde misstap zou opnieuw gebeuren."
          ],
          "ask": [
            "r0",
            "r5"
          ]
        },
        {
          "id": "cost",
          "title": "Kosten en verzekering",
          "teach": [
            "De kosten zijn fors: gemiste productie, onderzoek en overwerk, min wat de verzekering betaalt. Norsk Hydro schatte zijn schade op ongeveer 800 miljoen Noorse kronen; de verzekering vergoedde een deel. Bij NotPetya weigerde verzekeraar Zurich de claim van Mondelez met een beroep op een uitsluiting voor oorlogshandelingen; de zaak werd in 2022 geschikt. Merck won in de rechtszaak tegen zijn verzekeraars.\n\nLes: lees de uitsluitingen van je cyberverzekering (cyber insurance), en weet wat die vooraf eist, zoals MFA en offline back-ups."
          ],
          "why": [
            "Schade is gemiste productie plus onderzoek en overwerk, min wat de verzekering betaalt, en de polis betaalt alleen binnen haar voorwaarden. De uitsluitingen bepalen dus of een grote claim wordt uitgekeerd."
          ],
          "simpler": [
            "Denk aan een autopolis met een clausule die schade in oorlogstijd uitsluit. Je merkt na het ongeluk dat het kleine lettertje de dekking wegnam. Lees de uitsluitingen van een cyberpolis vooraf, en weet wat de verzekeraar eist, zoals MFA."
          ],
          "ask": [
            "r1",
            "r3"
          ]
        },
        {
          "id": "ransom",
          "title": "Het losgeld betalen?",
          "teach": [
            "Losgeld betalen? Politie en NCSC raden het af: er is geen garantie dat je je data terugkrijgt, en je financiert de volgende aanval. Hydro betaalde niet. Toch betalen sommige bedrijven als er geen back-up is; dat blijft een bestuursbeslissing met juridisch advies.\n\nTypische fouten: terug naar de oude situatie zonder de oorzaak te repareren, en acties zonder eigenaar. Scherpe vraag: “Welke drie verbeteracties uit het vorige incident of de vorige oefening zijn echt af?”"
          ],
          "why": [
            "Betalen garandeert de data niet terug en financiert de volgende aanval. Geteste back-ups halen de druk om te betalen weg, dus de beslissing rust meer op voorbereiding dan op het losgeldbericht."
          ],
          "simpler": [
            "Denk aan een ontvoerder die misschien teruggeeft waarvoor je betaalt, en die je onthoudt als iemand die betaalt. Autoriteiten raden betalen af. De beste bescherming is een eigen kopie, zodat je nooit hoeft te onderhandelen."
          ],
          "ask": [
            "r6"
          ]
        }
      ],
      "said": "Wat de plantmanager zegt in de evaluatie: “We zoeken geen schuldige. We zoeken waarom het kon, en wie welke actie oppakt.”",
      "recall": [
        {
          "q": "Na een cyberaanval wil de directeur weten wie de fout maakte, “want dit mag niet nog eens gebeuren”. Jij stelt een evaluatie zonder schuldvraag voor. Wat is je sterkste argument voor hem?",
          "options": [
            "“Dan vertellen mensen eerlijk wat er is gebeurd.”",
            "“Dan is de evaluatie met minder overleg klaar.”",
            "“Dan keert de verzekeraar de schade eerder uit.”",
            "“Dan blijft de sfeer in het team na de aanval goed.”"
          ],
          "answer": "“Dan vertellen mensen eerlijk wat er is gebeurd.”",
          "why": "De directeur wil herhaling voorkomen, en daarvoor moet hij weten wat er echt gebeurde. Wie straf verwacht, verzwijgt dingen, en dan blijft bijvoorbeeld een ontbrekende controle bestaan. Een goede sfeer is prettig, maar beantwoordt zijn zorg niet. De verbeteracties krijgen wel gewoon een eigenaar en een datum."
        },
        {
          "q": "Een cyberaanval legt de fabriek drie dagen stil. De directeur wil weten wat dat het bedrijf in totaal kost. Welke rekensom klopt?",
          "options": [
            "Stilstand, onderzoek en overwerk samen, min wat de verzekering uitkeert",
            "De gemiste marge; onderzoek en overwerk horen bij het gewone budget",
            "Stilstand, onderzoek en overwerk samen, plus wat de verzekering uitkeert",
            "De kosten tot de dag waarop de systemen weer draaien, en daarna niets meer"
          ],
          "answer": "Stilstand, onderzoek en overwerk samen, min wat de verzekering uitkeert",
          "why": "Tijdens een aanval verdien je minder en geef je meer uit: aan onderzoekers en aan overwerk om in te halen. Wat de verzekering uitkeert, maakt het verlies kleiner. De teller stopt ook niet bij de herstart, want een klant kan later alsnog weglopen."
        },
        {
          "q": "Na een cyberaanval zijn de servers weer schoon en geeft de lijn geen foutmelding. De productieleider wil starten. De engineer wil eerst de machineprogramma’s vergelijken met een versie van vóór de aanval. Wie heeft gelijk?",
          "options": [
            "De productieleider: vanaf een schone server is de lijn veilig",
            "De engineer: een veranderde instelling geeft geen foutmelding",
            "De productieleider: een fout recept zie je snel aan de afkeur",
            "De engineer: na stilstand zijn machines vaak hun programma kwijt"
          ],
          "answer": "De engineer: een veranderde instelling geeft geen foutmelding",
          "why": "Een aanvaller die in de besturing kwam, kan ongemerkt een grens of een recept hebben aangepast. De machine doet dan netjes wat er staat. Wachten tot je het aan de afkeur ziet, is gevaarlijk: is er een veiligheidsgrens veranderd, dan kan iemand gewond raken. Vergelijken laat zo’n verschil zien voordat de lijn start."
        },
        {
          "q": "In 2017 legde de malware NotPetya het voedingsbedrijf Mondelez plat. Verzekeraar Zurich wilde niet betalen: volgens hem was het een oorlogshandeling, en die dekte de polis niet. Het geschil duurde jaren. Wat doe jij daarom voor je eigen bedrijf?",
          "options": [
            "Een polis zoeken die ook betaald losgeld vergoedt",
            "Een draaiboek maken om de schade snel vast te leggen",
            "Nu nagaan welke soorten aanvallen de polis uitsluit",
            "Nu nagaan of je back-ups aan de polis voldoen"
          ],
          "answer": "Nu nagaan welke soorten aanvallen de polis uitsluit",
          "why": "Het ging niet om de hoogte van de schade of om slechte beveiliging, maar om een uitsluiting in de polis. Zoek dus nu uit welke schade je zelf moet dragen. Nagaan of je back-ups voldoen is ook verstandig, want veel polissen eisen dat, maar het had in dit geschil niets veranderd."
        },
        {
          "q": "Na ransomware zet je de systemen weer terug. Zet ze in de juiste volgorde.",
          "kind": "order",
          "items": [
            "De basis: netwerk, inlogsysteem en back-upomgeving",
            "De systemen die de bottleneck en de klantorders voeden",
            "Systemen die kunnen wachten, zoals een salarisrun over drie weken"
          ],
          "why": "Zonder netwerk en inlogsysteem start geen enkel ander systeem, dus daar begin je. Daarna telt elk uur stilstand op de machine die het tempo bepaalt, en die kost omzet. De salarissen hoeven pas over drie weken, dus die kunnen wachten zonder dat iemand er last van heeft."
        },
        {
          "q": "Na een cyberincident wil je schoon herstellen en ervan leren. Wat hoort bij elke term?",
          "kind": "match",
          "pairs": [
            [
              "Schoon terugzetten",
              "Vanaf een back-up van vóór de besmetting, herbouwd in plaats van schoongemaakt"
            ],
            [
              "Evaluatie zonder schuld",
              "Een eerlijk verhaal van wat er gebeurde, om de systeemoorzaak te vinden"
            ],
            [
              "Grondoorzaak",
              "Gevonden met 5x waarom"
            ],
            [
              "Verbeteractie",
              "Vastgelegd met een eigenaar en een datum"
            ]
          ],
          "why": "Een besmette pc schoonmaken is riskant, want je weet nooit zeker of je alles vond; opnieuw opbouwen wel. Mensen vertellen pas eerlijk wat er misging als ze geen straf verwachten. Door te blijven vragen naar het waarom vind je de grondoorzaak, en zonder eigenaar en datum blijft een verbetering liggen."
        },
        {
          "q": "Ransomware heeft alle bestanden van een bedrijf versleuteld, en er zijn geen bruikbare back-ups. De directie overweegt het losgeld te betalen. Wat adviseren de politie en het NCSC, het nationale cybercentrum?",
          "options": [
            "Niet betalen: je weet niet of je de bestanden terugkrijgt",
            "Niet betalen: het is voor bedrijven in Nederland bij wet verboden",
            "Wel betalen, als de aanvaller eerst een proefbestand teruggeeft",
            "Wel betalen, als de verzekeraar het bedrag vooraf goedkeurt"
          ],
          "answer": "Niet betalen: je weet niet of je de bestanden terugkrijgt",
          "why": "Eén bestand terugkrijgen bewijst niet dat de rest volgt, en met het geld betaal je de volgende aanval. Verboden is betalen voor bedrijven niet: de overheid adviseert dringend om het niet te doen, en het bedrijf weegt zelf af (stand april 2026). Dat blijft een besluit van de directie, met juridisch advies."
        }
      ],
      "situation": {
        "scene": "Twee maanden na een ransomware-aanval bij een kunststofverwerker draait alles weer. De directeur wil “het hoofdstuk afsluiten” en de evaluatie overslaan: “Iedereen is moe.”",
        "ask": "Wat zeg je?",
        "model": "Begrijpelijk, iedereen heeft keihard gewerkt. Maar zonder evaluatie zetten we dezelfde deur weer open. Laten we één middag nemen, zonder schuldvraag: tijdlijn, hoofdoorzaak met 5 keer waarom, en hooguit vijf acties met eigenaar en datum. Die volgen we op in het gewone actieoverleg.",
        "rubric": [
          "Erkent de vermoeidheid en de inzet",
          "Legt uit waarom de evaluatie nodig is",
          "Stelt een korte, schuldvrije evaluatie met opvolging voor"
        ]
      },
      "sayIt": "Leg een directeur in 60 seconden uit in welke volgorde je na een aanval herstelt en waarom je daarna evalueert.",
      "terms": [
        {
          "term": "Herstelvolgorde",
          "def": "De volgorde waarin je systemen terugzet: eerst de basis, dan naar bedrijfsbelang."
        },
        {
          "term": "Schoon herstel",
          "def": "Terugzetten vanaf een schone back-up van vóór de besmetting, met controle en extra bewaking."
        },
        {
          "term": "Blameless evaluatie",
          "def": "Terugkijken op een incident zonder schuldvraag, om de echte oorzaken te vinden."
        },
        {
          "term": "Hoofdoorzaak",
          "def": "De onderliggende oorzaak waardoor het incident kon gebeuren."
        },
        {
          "term": "Verbeteractie",
          "def": "Actie uit de evaluatie, met eigenaar en datum, die herhaling voorkomt."
        },
        {
          "term": "Cyberverzekering",
          "def": "Verzekering die schade door cyberincidenten deels dekt, met eigen voorwaarden en uitsluitingen."
        }
      ]
    }
  ]
};
