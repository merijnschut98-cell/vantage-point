// Toetsbank perf.goals (Nederlands), CONCEPT: niet aangesloten op de app. Id’s b1, b2, ... nooit hergebruiken; een vervallen item gaat in retired.
export default {
  items: [
    {
      id: 'b1',
      topic: 'goal',
      level: 1,
      source: {
        lesson: 'perf.goals.smart',
        quote: 'Doran schreef zelf al dat niet elk doel op elk managementniveau in getallen hoeft.'
      },
      q: 'Een teamleider in de zorg wil dat bewoners zich gehoord voelen. Haar chef zegt: “Geen getal, dus geen doel.” Wat raad je haar aan?',
      options: [
        '“Tel de gesprekken met bewoners per week en maak van dat aantal het doel.”',
        '“Houd het doel, en spreek af hoe je bij bewoners navraagt of het lukt.”',
        '“Zet er een datum en een eigenaar bij, dan is het alsnog meetbaar.”',
        '“Noem het voorlopig een wens, tot er een cijfer voor bestaat.”'
      ],
      answer: '“Houd het doel, en spreek af hoe je bij bewoners navraagt of het lukt.”',
      why: 'Doran schreef zelf dat niet elk doel op elk niveau in getallen hoeft. Je kunt het doel dus houden en bij de bewoners nagaan of het lukt. Een telling van gesprekken zegt niet of zij zich gehoord voelen, en een datum of eigenaar maakt nog niets meetbaar.'
    },
    {
      id: 'b11',
      topic: 'goal',
      level: 1,
      source: {
        lesson: 'perf.goals.smart',
        quote: 'De streefwaarde (target) is het niveau waar je op mikt: 3%.'
      },
      q: 'Een teamleider schrijft: “We willen tevreden klanten. We meten het aandeel klanten dat een 9 of 10 geeft. Vóór 1 maart moet het gelukt zijn.” Wat ontbreekt?',
      options: [
        'Een doel: wat ze wil bereiken en waarom ze dat wil',
        'Een streefwaarde: het niveau op dat cijfer waar ze op mikt',
        'Een KPI: het cijfer waaraan ze ziet of het gelukt is',
        'Een deadline: de datum waarop het resultaat er moet zijn'
      ],
      answer: 'Een streefwaarde: het niveau op dat cijfer waar ze op mikt',
      why: 'Het doel staat er (tevreden klanten), de KPI ook (het aandeel dat een 9 of 10 geeft) en de deadline ook (vóór 1 maart). Er staat niet hoeveel procent een 9 of 10 moet geven, en dat is de streefwaarde.'
    },
    {
      id: 'b12',
      topic: 'goal',
      level: 1,
      source: {
        lesson: 'perf.goals.smart',
        quote: 'Assignable (toewijsbaar: er is iemand die het gaat doen), Realistic (realistisch) en Time-related (tijdgebonden)'
      },
      q: 'Een projectleider schrijft: “Het team verkort de afhandeltijd van orders met 15% vóór 1 oktober.” De opdrachtgever vraagt wie ervoor staat. “Het hele team,” zegt de projectleider. Wat raad je aan?',
      options: [
        'Houd het bij het hele team, want gedeeld eigenaarschap houdt iedereen scherp',
        'Laat de opdrachtgever ervoor staan, want die ruimt obstakels op',
        'Geef ieder teamlid een eigen deel van de 15% als persoonlijk doel',
        'Noem één persoon die ervoor staat, en laat het team het werk delen'
      ],
      answer: 'Noem één persoon die ervoor staat, en laat het team het werk delen',
      why: 'De A van Doran vraagt om iemand met naam die ervoor staat. Het team kan het werk delen, maar als iedereen eigenaar is, staat niemand ervoor. De opdrachtgever steunt het doel, dat is een andere rol, en het resultaat komt uit gezamenlijk werk.'
    },
    {
      id: 'b13',
      topic: 'goal',
      level: 2,
      source: {
        lesson: 'perf.goals.targets',
        quote: 'De ambitie blijft wel van jou: ligt hun voorstel onder hun eigen beste weken, vraag dan waarom.'
      },
      q: 'Een schadeteam handelt gemiddeld 71% van de claims binnen vijf dagen af; de beste weken waren 78 tot 80%. Het team stelt als doel 68% voor. Wat doe je als manager?',
      options: [
        'Vragen waarom 68%, en wat de beste weken anders maakte',
        'Zelf 85% vaststellen, want de ambitie hoort bij de manager',
        'Vragen wat het team nodig heeft om de 68% zeker te halen',
        'Vragen of iedereen erachter staat, en dan de 68% aannemen'
      ],
      answer: 'Vragen waarom 68%, en wat de beste weken anders maakte',
      why: 'Een voorstel onder de eigen beste weken vraag je na. De beste weken laten zien wat kan; vragen wat toen werkte, levert een geloofwaardig doel en een methode op. Mensen verdedigen wat ze zelf stellen, maar de ambitie blijft van jou.'
    },
    {
      id: 'b14',
      topic: 'goal',
      level: 2,
      source: {
        lesson: 'perf.goals.targets',
        quote: 'het niveau waarop we stoppen en een oorzaak zoeken'
      },
      q: 'Een apotheek wil 91 tot 95% van de recepten binnen 30 minuten klaar, met een actiegrens bij elke week onder de 88%. De laatste vier weken: 93, 90, 87 en 94%. In welke week stop je om een oorzaak te zoeken?',
      options: [
        'Week 1, met 93%',
        'Week 2, met 90%',
        'Week 3, met 87%',
        'Week 4, met 94%'
      ],
      answer: 'Week 3, met 87%',
      why: 'Week 2 ligt onder de bandbreedte maar boven de actiegrens: gewone schommeling. Alleen week 3 zakt onder de 88%, het niveau waarop je stopt en een oorzaak zoekt. Week 1 en 4 liggen in de bandbreedte.'
    },
    {
      id: 'b15',
      topic: 'goal',
      level: 2,
      source: {
        lesson: 'perf.goals.targets',
        quote: 'logen mensen die een specifiek doel niet haalden, vooral als ze er dichtbij zaten, vaker over hun resultaat dan mensen die alleen hun best moesten doen'
      },
      q: 'Vier magazijnteams hadden vorige maand als doel 98% foutloze orders. Jouw steekproef over die maand: A 99,1%, B 91%, C 98,2%, D 97,6%. Nu meldt elk team zelf zijn cijfer over die maand. Bij welk team is een te mooi cijfer het waarschijnlijkst?',
      options: [
        'Team D, dat met 97,6% net onder het doel zit',
        'Team B, dat met 91% het verst van het doel zit',
        'Team A, dat met 99,1% het hoogste cijfer heeft',
        'Team C, dat met 98,2% net boven het doel zit'
      ],
      answer: 'Team D, dat met 97,6% net onder het doel zit',
      why: 'In experimenten overdreven mensen die een specifiek doel niet haalden vaker hun resultaat, vooral als ze er dichtbij zaten. A en C halen het doel al. B zit er zo ver onder dat een klein beetje opschuiven niet helpt.'
    },
    {
      id: 'b2',
      topic: 'goal',
      level: 3,
      source: {
        lesson: 'perf.goals.stretch',
        quote: 'Spreek af wanneer je overschakelt, bijvoorbeeld als de beste aanpak is gekozen.'
      },
      kind: 'order',
      q: 'Een ploeg moet sneller leren omstellen en niemand weet nog hoe. Er komt eerst een doel om manieren te leren, later een doel op de omsteltijd. Zet de stappen in de juiste volgorde.',
      items: [
        'Een leerdoel stellen: manieren zoeken om korter om te stellen',
        'De gevonden manieren in het werk uitproberen',
        'De manier kiezen die het best werkt',
        'Een prestatiedoel op de omsteltijd stellen, met die manier'
      ],
      why: 'Zolang de aanpak onbekend is, past een leerdoel. Pas als de beste aanpak is gekozen, schakel je over op een prestatiedoel op de uitkomst. Kiezen zonder uitproberen is gokken.'
    },
    {
      id: 'b3',
      topic: 'goal',
      level: 3,
      source: {
        lesson: 'perf.goals.stretch',
        quote: 'Zet de doelen van een team naast elkaar en zoek de paren die aan elkaar trekken. Kies wat voorgaat, maak van de rest een ondergrens of schrap het.'
      },
      q: 'Een pickteam moet meer regels per uur halen én minder pickfouten maken. Sinds de start stijgt de snelheid en ook het aantal fouten. Wat stel je de teamleider voor?',
      options: [
        'Houd beide even zwaar en kijk dagelijks welk van de twee achterloopt',
        'Tel een week pas als geslaagd wanneer beide streefwaarden gehaald zijn',
        'Spreek af welk van de twee wijkt, en tot hoe ver het mag zakken',
        'Geef de pickers ook een eigen foutendoel naast het snelheidsdoel'
      ],
      answer: 'Spreek af welk van de twee wijkt, en tot hoe ver het mag zakken',
      why: 'De twee doelen trekken aan elkaar, en dan kiezen mensen zelf, vaak wat het makkelijkst te tellen is. Kies wat voorgaat en maak van het andere een ondergrens. Vaker kijken, beide tegelijk eisen of er een doel bij zetten laat de keuze bij de picker.'
    },
    {
      id: 'b4',
      topic: 'goal',
      level: 3,
      source: {
        lesson: 'perf.goals.stretch',
        quote: 'persoonlijke doelen gericht op de eigen bijdrage aan de groep hielpen juist'
      },
      q: 'Een keukenploeg heeft een teamdoel: maaltijden op tijd de deur uit. De chef wil daarnaast persoonlijke doelen. Welk persoonlijk doel helpt het teamdoel het meest?',
      options: [
        'Vaker dan wie ook in de ploeg bij een collega bijspringen',
        'De snelste van de hele ploeg zijn op je eigen post',
        'Je post zo klaarzetten dat de volgende op tijd verder kan',
        'Meer borden per uur maken dan je vorige maand deed'
      ],
      answer: 'Je post zo klaarzetten dat de volgende op tijd verder kan',
      why: 'Een persoonlijk doel helpt als het gericht is op je bijdrage aan de groep: de volgende kan op tijd verder. Het vaakst bijspringen klinkt behulpzaam, maar is weer een eigen score, net als het snelst zijn of je eigen aantal borden.'
    },
    {
      id: 'b5',
      topic: 'goal',
      level: 4,
      source: {
        lesson: 'perf.goals.deming',
        quote: 'Locke en Latham antwoordden in hetzelfde nummer, in “Has goal setting gone wild, or have its attackers abandoned good scholarship?”, dat de schade werd overdreven.'
      },
      q: 'Een directeur las het artikel “Goals gone wild” over de schade van doelen en wil alle streefwaarden in de fabriek schrappen. Er kwam een wetenschappelijk weerwoord op. Wat zeg je?',
      options: [
        '“Houd de doelen dus en let vooral goed op valsspelen.”',
        '“Toets per doel of mensen het in de hand hebben en weten hoe.”',
        '“Beide kanten hebben een punt: houd ze, maar zet ze lager.”',
        '“Schrap ze een voor een en kijk of het resultaat zakt.”'
      ],
      answer: '“Toets per doel of mensen het in de hand hebben en weten hoe.”',
      why: 'Het artikel noemt echte bijwerkingen, en Locke en Latham vonden de schade overdreven. Ken beide kanten. Of een doel helpt, hangt ervan af of mensen het resultaat in de hand hebben en de methode kennen. Scherper opletten of lager mikken verandert dat niet.'
    },
    {
      id: 'b19',
      topic: 'goal',
      level: 4,
      source: {
        lesson: 'perf.goals.deming',
        quote: 'Dat laatste is een sterke aanwijzing dat iemand de data vervormt.'
      },
      kind: 'all',
      q: 'Een pakketdepot laadde twee jaar lang rond 93% van de spoedpakketten op tijd. Sinds het doel van 97% meldt het zes maanden achter elkaar precies 97,0%. Wat doe je voor je het depot als voorbeeld stelt? Kies alle juiste antwoorden.',
      options: [
        'De werkwijze van het depot alvast aan de andere depots doorgeven',
        'Gaan kijken hoe en wanneer de laadtijd nu wordt geteld',
        'Het doel op 98% zetten om te zien of er nog ruimte in zit',
        'Vragen wat er aan het werk zelf sinds het doel is veranderd',
        'De ploegleider zeggen dat zulke gelijke cijfers niet kunnen kloppen'
      ],
      answers: [
        'Gaan kijken hoe en wanneer de laadtijd nu wordt geteld',
        'Vragen wat er aan het werk zelf sinds het doel is veranderd'
      ],
      why: 'Maand na maand precies het doel halen is een sterke aanwijzing dat iemand de data vervormt: de telling verandert, het werk niet. Kijk hoe er geteld wordt en of het werk anders is, zonder een schuldige te zoeken. Kopiëren of het doel verhogen kan pas daarna.'
    },
    {
      id: 'b20',
      topic: 'goal',
      level: 4,
      source: {
        lesson: 'perf.goals.deming',
        quote: 'Ze schaden als het resultaat vooral door het systeem eromheen wordt bepaald.'
      },
      q: 'Een manager wil één moeilijk, specifiek doel uitproberen bij één van vier mensen. Bij wie heeft dat de meeste kans om te helpen?',
      options: [
        'Een planner met een goede methode, maar leveranciers bepalen de uitkomst',
        'Een inpakker die zelf het tempo bepaalt, maar niet weet hoe het sneller kan',
        'Een inpakker die zelf het tempo bepaalt, met een bewezen methode',
        'Een servicemedewerker met een vast script, afgerekend op fouten in het product'
      ],
      answer: 'Een inpakker die zelf het tempo bepaalt, met een bewezen methode',
      why: 'Een moeilijk doel helpt als iemand het resultaat in de hand heeft én de methode bekend is. De planner en de servicemedewerker hebben de uitkomst niet in de hand, en de inpakker die niet weet hoe het sneller kan, mist de methode.'
    },
    {
      id: 'b6',
      topic: 'cascade',
      level: 1,
      source: {
        lesson: 'perf.goals.linesight',
        quote: 'Omlaag beantwoordt hij “hoe komen we er?”. Omhoog beantwoordt hij “waarom doen we dit?”.'
      },
      q: 'In een wasserij kan iedereen zeggen waarom het sorteren om tien uur moet starten: dan krijgen de afdelingen op tijd linnen. Hoe dat starten om tien uur gaat lukken, weet niemand. Wat ontbreekt?',
      options: [
        'Een doel of actie een niveau lager: hoe het sorteren op tijd start',
        'Een reden een niveau hoger: wat de afdelingen eraan hebben',
        'Een streefwaarde: het tijdstip waarop het sorteren moet beginnen',
        'Zicht op de bijdrage: mensen weten niet waarvoor ze sorteren'
      ],
      answer: 'Een doel of actie een niveau lager: hoe het sorteren op tijd start',
      why: 'Een doel heeft twee kanten: waarom je het doet, en hoe je er komt. Het waarom kunnen ze hier zeggen en het tijdstip is bekend. Er is geen doel of actie die zorgt dat het sorteren om tien uur ook echt start.'
    },
    {
      id: 'b7',
      topic: 'cascade',
      level: 1,
      source: {
        lesson: 'perf.goals.linesight',
        quote: 'Zichtlijn (line of sight) betekent dat mensen de doelen van de organisatie begrijpen en weten wat hun eigen werk eraan bijdraagt.'
      },
      kind: 'all',
      q: 'Een fabriek wil minder energie per ton product. Bij welke teamdoelen kan het team direct zeggen wat ze aan het fabrieksdoel doen? Kies alle juiste antwoorden.',
      options: [
        'Het energiecijfer van de fabriek wekelijks op het teambord bespreken',
        'Als team de ovendeur binnen twee minuten na het vullen sluiten',
        'Het team vóór juni de energietraining laten volgen',
        'Bij de machines van het team posters over energie ophangen',
        'Persluchtlekken bij het eigen team binnen een week dichten'
      ],
      answers: [
        'Als team de ovendeur binnen twee minuten na het vullen sluiten',
        'Persluchtlekken bij het eigen team binnen een week dichten'
      ],
      why: 'Een dichte ovendeur en gedichte lekken besparen energie, dus de lijn omhoog is te zeggen. Een cijfer bespreken, een training volgen of posters ophangen is iets doen rond energie. Het zegt nog niet wat er in het werk minder verbruikt.'
    },
    {
      id: 'b8',
      topic: 'cascade',
      level: 2,
      source: {
        lesson: 'perf.goals.translate',
        quote: 'Toets hem nu als maker: als alle teamdoelen eronder gehaald zijn, is het doel erboven dan ook gehaald?'
      },
      q: 'Onder een doel van de fabriek hangen drie teamdoelen. Elk heeft een niveau, een datum, een eigenaar en een aanpak. Wat controleer je nog als degene die ze heeft verdeeld?',
      options: [
        'Of de drie doelen samen genoeg zijn voor het fabrieksdoel',
        'Of de drie teams een even groot percentage hebben gekregen',
        'Of de drie teams hetzelfde aantal doelen hebben gekregen',
        'Of de teamdoelen voor maandag op de borden in de fabriek staan'
      ],
      answer: 'Of de drie doelen samen genoeg zijn voor het fabrieksdoel',
      why: 'Elk doel kan op zich kloppen terwijl de som tekortschiet. Tel op of de teamdoelen samen het doel erboven halen; een tekort betekent dat iets niet gedekt is. Gelijke percentages of aantallen zeggen daar niets over.'
    },
    {
      id: 'b9',
      topic: 'cascade',
      level: 2,
      source: { lesson: 'perf.goals.translate', quote: 'Het teamdoel komt op de eerste groep.' },
      q: 'Het nachtteam van een bakkerij wil minder deeg weggooien. Veel komt door late bestelwijzigingen van verkoop. Hoe schrijf je dit teamdoel?',
      options: [
        'Een doel op al het weggegooide deeg van de bakkerij, met een contactpersoon bij verkoop',
        'Een doel op het deeg dat het team zelf verspilt, met een contactpersoon bij verkoop',
        'Een doel voor het nachtteam om de wijzigingen van verkoop te halveren',
        'Geen doel voor het nachtteam, omdat verkoop de bestellingen wijzigt'
      ],
      answer: 'Een doel op het deeg dat het team zelf verspilt, met een contactpersoon bij verkoop',
      why: 'Het teamdoel komt op wat het team zelf kan veranderen. Wat het alleen kan beïnvloeden, vraagt hulp: spreek af wie bij verkoop dat oppakt. Een doel op al het deeg laat het team wachten en uitleggen.'
    },
    {
      id: 'b10',
      topic: 'cascade',
      level: 2,
      source: {
        lesson: 'perf.goals.translate',
        quote: 'Zet op een rij wat het fabriekscijfer veroorzaakt, en markeer dan wat dit team zelf kan veranderen, wat het met hulp kan beïnvloeden en waar het niet bij kan.'
      },
      kind: 'match',
      q: 'Een afdeling stuurt je conceptdoelen van vier teams. Koppel elk concept aan wat eraan schort.',
      pairs: [
        [ '“Van 9 naar 5 uur file per week, voor juni”', 'Het team kan er zelf niets aan doen' ],
        [ '“Elke ploeg 10% minder storingen, voor juni”', 'Het negeert waar het probleem zit' ],
        [ '“Negen doelen, elk met niveau en datum”', 'Te veel om er één echt te bewegen' ],
        [ '“Uitval naar 3%”', 'Onbekend vanaf waar en voor wanneer' ]
      ],
      why: 'Een teamdoel komt op wat het team kan veranderen, volgt de bron van het probleem in plaats van een gelijk deel, blijft bij een of twee doelen en noemt het niveau nu, het doelniveau en een datum.'
    },
    {
      id: 'b16',
      topic: 'cascade',
      level: 3,
      source: {
        lesson: 'perf.goals.hoshin',
        quote: 'een paar doorbraakdoelen die dit jaar een echte verandering vragen'
      },
      kind: 'all',
      q: 'Een logistiek bedrijf kiest voor volgend jaar een paar doorbraakdoelen: doelen die een echte verandering in het werk vragen. De rest is dagelijks werk. Welke horen bij de doorbraakdoelen? Kies alle juiste antwoorden.',
      options: [
        'Een nieuwe klant aansluiten in de helft van de huidige tijd',
        'De bezorging bij de eerste poging weer op de vaste 94% krijgen',
        'De nieuwe busjes voor de zomer volgens het onderhoudsschema laten nakijken',
        '12% minder brandstof per pakket dan in het beste jaar tot nu toe',
        'Terugbetalen in twee in plaats van tien werkdagen'
      ],
      answers: [
        'Een nieuwe klant aansluiten in de helft van de huidige tijd',
        '12% minder brandstof per pakket dan in het beste jaar tot nu toe',
        'Terugbetalen in twee in plaats van tien werkdagen'
      ],
      why: 'Een doorbraakdoel vraagt dit jaar een echte verandering in hoe het werk gaat: de helft van de tijd, beter dan het beste jaar of twee in plaats van tien dagen haal je niet door gewoon zo door te werken. Terugkeren naar het gewone niveau of onderhoud volgens schema is dagelijkse sturing, ook als de busjes nieuw zijn.'
    },
    {
      id: 'b17',
      topic: 'cascade',
      level: 3,
      source: {
        lesson: 'perf.goals.hoshin',
        quote: 'De middelen van het ene niveau worden de doelen van het niveau eronder.'
      },
      q: 'Hoshin kanri is een Japanse methode om jaardoelen niveau voor niveau te verdelen. Een fabriek wil 10% lagere energiekosten per ton, met als middel warmte terugwinnen uit de rookgassen. Wat wordt dat middel een niveau lager?',
      options: [
        'Het blijft een actie van de plantmanager, die het doel bezit',
        'Het wordt een tweede doel van de fabriek, met cijfer en eigenaar',
        'Het wordt een doel van het utiliteitenteam, met cijfer en eigenaar',
        'Het gaat naar engineering van het concern, buiten de fabriek'
      ],
      answer: 'Het wordt een doel van het utiliteitenteam, met cijfer en eigenaar',
      why: 'De middelen van het ene niveau worden de doelen van het niveau eronder. Het utiliteitenteam krijgt de warmteterugwinning als eigen doel. Het wordt geen tweede doel van de fabriek, en niets zegt dat het de fabriek uit moet.'
    },
    {
      id: 'b18',
      topic: 'cascade',
      level: 3,
      source: { lesson: 'perf.goals.hoshin', quote: 'en een nieuw plan waar het afwijkt' },
      kind: 'best',
      q: 'Een fabriek heeft als jaardoel “verzendfouten halveren”, met handscanners als afgesproken middel. In mei ligt het doel ver achter: de scanners zijn niet geleverd. Wat is de beste stap voor de plantmanager?',
      options: [
        'Tot de levering extra handcontroles inzetten en het plan zo laten',
        'In het maandoverleg het middel of de planning openlijk aanpassen',
        'Het doel openlijk uit het jaarplan halen tot de scanners er zijn',
        'Het plan laten staan en de jaarevaluatie afwachten voor meer bewijs'
      ],
      answer: 'In het maandoverleg het middel of de planning openlijk aanpassen',
      close: 'Tot de levering extra handcontroles inzetten en het plan zo laten',
      why: 'De maandelijkse check is er om werkelijk tegen plan te leggen en bij een afwijking een nieuw plan te maken. Extra controles kunnen even helpen, maar het plan klopt dan nog steeds niet: zonder nieuw middel of nieuwe datum weet niemand waar het doel op staat. Het doel weghalen of wachten verbergt het probleem.'
    },
    {
      id: 'b21',
      topic: 'cascade',
      level: 4,
      source: {
        lesson: 'perf.goals.ownership',
        quote: 'Staan ook de middelen vast, zeg dan eerlijk dat het een opdracht is, en noem het geen catchball.'
      },
      q: 'Catchball is: een doel gaat heen en weer tot beide niveaus het eens zijn. Het concern legt een fabriek het doel én de werkwijze vast, en de plantmanager wil zijn teamsessie toch zo noemen. Wat raad je aan?',
      options: [
        'Noem het catchball, en vraag de teams hoe ze zich erbij voelen',
        'Noem het geen catchball, en sla de sessie met de teams dus over',
        'Noem het catchball, en neem de twijfels van de teams mee naar het concern',
        'Noem het geen catchball; licht het toe en vraag wat er gaat knellen'
      ],
      answer: 'Noem het geen catchball; licht het toe en vraag wat er gaat knellen',
      why: 'Catchball vraagt ruimte: iets moet open zijn. Staan doel en middelen vast, zeg dan eerlijk dat het een opdracht is, ook als je twijfels mee omhoog neemt. De sessie overslaan hoeft niet: waar het gaat knellen is nuttig om te horen.'
    },
    {
      id: 'b22',
      topic: 'cascade',
      level: 4,
      source: {
        lesson: 'perf.goals.ownership',
        quote: 'Wie aan de top vraagt er elke maand naar, en wat geeft die ervoor op?'
      },
      kind: 'all',
      q: 'Doelen van een vestiging worden stap voor stap naar de teams vertaald. De directeur vraagt waaraan de teams zullen merken dat dit voor hem echt voorgaat. Wat noem je? Kies alle juiste antwoorden.',
      options: [
        'Hij stuurt maandelijks zijn assistent langs om de cijfers op te halen',
        'Hij licht de doelen toe in een videoboodschap aan de vestiging',
        'Hij bespreekt de doelen maandelijks zelf in zijn eigen overleg',
        'Hij stelt een ander project uit om tijd vrij te maken voor dit werk',
        'Hij vraagt de teams dit werk naast de lopende projecten te doen'
      ],
      answers: [
        'Hij bespreekt de doelen maandelijks zelf in zijn eigen overleg',
        'Hij stelt een ander project uit om tijd vrij te maken voor dit werk'
      ],
      why: 'De vraag is wie aan de top er elke maand zelf naar vraagt, en wat die ervoor opgeeft. Een assistent sturen, een video of het werk erbovenop leggen laat niet zien dat dit voorgaat.'
    },
    {
      id: 'b23',
      topic: 'ogsm',
      level: 1,
      source: {
        lesson: 'perf.goals.onepage',
        quote: 'Het dashboard bevat cijfers die onderweg tonen of elke Strategy op koers ligt.'
      },
      q: 'Een bottelarij maakt een jaarplan op één pagina, met een dashboard (cijfers om onderweg te volgen) en een actieplan (wie doet wat). Welke regel hoort op het dashboard?',
      options: [
        'Uren ongeplande stilstand van de vulmachine per week',
        'Sanne reinigt op vrijdag de spuitkoppen van beide machines',
        'Er komt voor mei een reservepomp voor de vulmachine',
        'Twee operators leren de vulmachine instellen voor juni'
      ],
      answer: 'Uren ongeplande stilstand van de vulmachine per week',
      why: 'Het dashboard bevat cijfers die onderweg tonen of een Strategy op koers ligt. De andere regels zeggen wie wat doet of wat er gebeurt, en horen in het actieplan.'
    },
    {
      id: 'b24',
      topic: 'ogsm',
      level: 1,
      source: {
        lesson: 'perf.goals.onepage',
        quote: 'Ga na of de betrokkenen met elk woord hetzelfde bedoelen, zoals “betrouwbaar”.'
      },
      q: 'Een jaarplan op één pagina noemt als doel in woorden: “een betrouwbare leverancier zijn”. De ene manager denkt aan leverdata, de andere aan productkwaliteit. Wat doe je eerst?',
      options: [
        'De brede term houden, zodat beide managers erachter staan',
        'Samen afspreken dat beide lezingen een eigen route worden',
        'Samen een percentage met een datum als doelzin kiezen',
        'Samen afspreken wat “betrouwbaar” hier betekent'
      ],
      answer: 'Samen afspreken wat “betrouwbaar” hier betekent',
      why: 'De Objective staat in woorden, en de betrokkenen moeten met die woorden hetzelfde bedoelen. Anders kiezen ze Goals voor verschillende doelen. Een breed woord verbergt het verschil, en een percentage kiezen kan pas als je weet waarvan.'
    },
    {
      id: 'b25',
      topic: 'ogsm',
      level: 2,
      source: {
        lesson: 'perf.goals.ogsmrun',
        quote: 'Ons advies is één naam per actie, geen afdeling.'
      },
      q: 'In een jaarplan is de route “labels op de lijn controleren” gekozen. Daaronder moet een actie komen. Welke regel is klaar voor het actieplan?',
      options: [
        'De afdeling planning plaatst de scanner voor 1 mei',
        'Femke en Omar bekijken de scanner bij de lijn voor 1 mei',
        'Femke zorgt voor 1 mei voor minder foute labels',
        'Femke zet de scanner bij de vullijn voor 1 mei'
      ],
      answer: 'Femke zet de scanner bij de vullijn voor 1 mei',
      why: 'Een actie zegt wat, wie en voor wanneer, met één naam. Een afdeling is geen naam, twee namen zijn er een te veel en “bekijken” heeft geen duidelijk einde. “Minder foute labels” zegt niet wat er gebeurt.'
    },
    {
      id: 'b26',
      topic: 'ogsm',
      level: 2,
      source: {
        lesson: 'perf.goals.ogsmrun',
        quote: 'Vind je geen cijfer, dan is de Strategy waarschijnlijk nog te vaag.'
      },
      q: 'Een jaarplan kiest de route “slimmer samenwerken”. Het team vindt geen enkel cijfer waaraan het onderweg kan zien of die route werkt. Wat vertelt dat je?',
      options: [
        'Sommige routes kun je niet tellen: stuur op de actielijst',
        'Gebruik het jaarlijkse doelcijfer ook voor deze route',
        'De route is nog te vaag: vraag wat er moet veranderen',
        'Tel de afgeronde acties onder de route als cijfer'
      ],
      answer: 'De route is nog te vaag: vraag wat er moet veranderen',
      why: 'Een route die iets verandert, zie je ergens aan, eerder dan aan het jaarcijfer. Vind je niets, dan is de route waarschijnlijk te vaag. Afgeronde acties laten alleen zien dat er gewerkt is, en het jaarcijfer reageert te laat.'
    },
    {
      id: 'b27',
      topic: 'ogsm',
      level: 2,
      source: {
        lesson: 'perf.goals.ogsmrun',
        quote: 'Laat de afdeling antwoorden, zoals in catchball, voor de pagina vaststaat.'
      },
      q: 'De fabriek heeft haar jaarplan op één pagina. De plantmanager heeft zelf die van de afdeling onderhoud ingevuld, met cijfers en routes onder de fabrieksstrategie. Wat ontbreekt?',
      options: [
        'Dat de doelen van de fabriek woord voor woord overgenomen zijn',
        'Dat onderhoud mag reageren voordat de pagina vastligt',
        'Dat de plantmanager de regels van de pagina ondertekent',
        'Dat de pagina evenveel routes heeft als die van de fabriek'
      ],
      answer: 'Dat onderhoud mag reageren voordat de pagina vastligt',
      why: 'Een afdeling neemt een Strategy als eigen Objective en schrijft een eigen pagina, en mag reageren voordat die vastligt. Zo komt boven tafel wat het niveau erboven niet kon zien. Kopiëren en tekenen geven die reactie niet.'
    },
    {
      id: 'b28',
      topic: 'ogsm',
      level: 3,
      source: {
        lesson: 'perf.goals.ogsmfit',
        quote: 'past bij een fabriek die doelen al over meerdere afdelingen doorvertaalt'
      },
      q: 'Een X-matrix is een groot vel dat meerjarendoelen, jaardoelen en eigenaars over afdelingen heen koppelt. Een zelfstandig team van acht monteurs wil er een, omdat de plantmanager er ook een heeft. Wat zeg je?',
      options: [
        '“Die koppelt doelen over afdelingen heen; jullie kunnen met minder.”',
        '“Prima, hetzelfde blad als de plantmanager houdt de lijn zichtbaar.”',
        '“Prima, maar vul eerst de meerjarendoelen van het team in.”',
        '“Niet doen, een X-matrix is bedoeld voor teams die een storing zoeken.”'
      ],
      answer: '“Die koppelt doelen over afdelingen heen; jullie kunnen met minder.”',
      why: 'De X-matrix koppelt meerjaren- en jaardoelen, prioriteiten, cijfers en eigenaren, en past bij een fabriek die al over meerdere afdelingen doorvertaalt. Voor één team zijn het vooral extra vakjes. Voor een onbekende storing is er de A3.'
    },
    {
      id: 'b29',
      topic: 'ogsm',
      level: 3,
      source: {
        lesson: 'perf.goals.ogsmfit',
        quote: 'Vraag dus bij elk Goal: is het helder, staan de mensen erachter, kunnen ze het halen, zien ze voortgang?'
      },
      kind: 'match',
      q: 'Een moeilijk doel werkt alleen als het helder is, mensen erachter staan, ze het kunnen en ze voortgang zien. Je toetst vier doelen van een jaarplan. Koppel elke waarneming aan wat zwak is.',
      pairs: [
        [ 'De ploegchefs lezen “betere service” elk anders', 'Is het doel helder?' ],
        [ 'De monteurs noemen het getal “iets van boven”', 'Staan de mensen erachter?' ],
        [ 'Niemand heeft geleerd de nieuwe meetbank te bedienen', 'Kunnen ze het halen?' ],
        [ 'Het cijfer komt in maart, over het jaar ervoor', 'Zien ze voortgang?' ]
      ],
      why: 'Goal-setting onderzoek vindt dat specifieke, moeilijke doelen helpen als mensen erachter staan, het kunnen en terugkoppeling krijgen. Elk van die vier kan los ontbreken, ook op een nette pagina.'
    },
    {
      id: 'b30',
      topic: 'ogsm',
      level: 4,
      source: {
        lesson: 'perf.goals.ogsmtest',
        quote: 'Spreek vooraf af wanneer het dashboard wordt besproken, door wie en wat mag veranderen.'
      },
      kind: 'all',
      q: 'Een team rondt in januari zijn jaarplan op één pagina af. Wat spreek je vooraf af, zodat het geen poster wordt die niemand meer gebruikt? Kies alle juiste antwoorden.',
      options: [
        'Dat de regels op de pagina tot januari ongewijzigd blijven',
        'Op welke momenten het team de cijfers onderweg bespreekt',
        'Wie er bij die bespreking zitten en de cijfers meebrengen',
        'Dat de pagina zichtbaar in de teamruimte komt te hangen',
        'Dat de teamleden de pagina in januari ondertekenen',
        'Wat er bij zo’n bespreking aan de pagina veranderd mag worden'
      ],
      answers: [
        'Op welke momenten het team de cijfers onderweg bespreekt',
        'Wie er bij die bespreking zitten en de cijfers meebrengen',
        'Wat er bij zo’n bespreking aan de pagina veranderd mag worden'
      ],
      why: 'Spreek af wanneer het dashboard wordt besproken, door wie en wat mag veranderen. Een bevroren pagina kun je niet bijsturen. Ophangen en ondertekenen laten de pagina zien, maar plannen geen enkel gesprek.'
    },
    {
      id: 'b31',
      topic: 'ogsm',
      level: 4,
      source: {
        lesson: 'perf.goals.ogsmtest',
        quote: 'Voor delen is er betere steun: onderzoek naar specifieke doelen met commitment en terugkoppeling.'
      },
      q: 'Een team heeft een jaarplan op één pagina (OGSM). Een controller vraagt wat daarvan onderbouwd is. Koppel elk onderdeel aan wat je er eerlijk over zegt.',
      pairs: [
        [ 'Specifieke doelen met terugkoppeling', 'Daar is onderzoek voor' ],
        [ 'De OGSM-pagina als geheel', 'Geen getoetste studie gevonden' ],
        [ 'Hooguit vijf gekozen routes', 'Advies van de auteurs' ],
        [ 'Grote bedrijven werken ermee', 'Zegt dat het populair is' ]
      ],
      kind: 'match',
      why: 'Onderzoek steunt specifieke doelen met commitment en terugkoppeling, niet de pagina als geheel. De grens van vijf is advies van de auteurs, en veel gebruikers maken een methode populair, niet bewezen.'
    },
    {
      id: 'b32',
      topic: 'okr',
      level: 1,
      source: {
        lesson: 'perf.goals.okrbasics',
        quote: 'De taken tellen wel. Ze staan in het actieplan onder het kernresultaat, en je mag ze vervangen als ze niet werken.'
      },
      q: 'Een team doet zes weken een dagelijkse checklist onder het kernresultaat “minder verkeerde labels”. Het aantal fouten blijft gelijk. Wat mag het team doen?',
      options: [
        'De checklist vervangen en het kernresultaat houden',
        'Het kernresultaat vervangen door “checklist dagelijks invullen”',
        'De checklist doorzetten tot het kwartaal om is',
        'Het kernresultaat verlagen tot het past bij de checklist'
      ],
      answer: 'De checklist vervangen en het kernresultaat houden',
      why: 'De taak is een middel: ze staat onder het kernresultaat en mag worden vervangen als ze niet werkt. Maak je de checklist zelf het resultaat, dan is het team klaar als de taak gedaan is.'
    },
    {
      id: 'b33',
      topic: 'okr',
      level: 1,
      source: {
        lesson: 'perf.goals.okrbasics',
        quote: 'Veel organisaties stellen OKR’s voor een kwartaal, drie maanden, en kijken dan terug: wat hebben we gehaald, en wat nemen we mee?'
      },
      kind: 'all',
      q: 'Een team begint met een OKR per kwartaal. Wat hoort bij die cyclus? Kies alle juiste antwoorden.',
      options: [
        'Aan het begin een paar kernresultaten kiezen',
        'De taken van het kwartaal als extra kernresultaten toevoegen',
        'De kernresultaten wekelijks opnieuw formuleren',
        'Aan het eind terugkijken wat is gehaald en wat meegaat',
        'De kernresultaten in de beoordeling van de teamleden zetten'
      ],
      answers: [
        'Aan het begin een paar kernresultaten kiezen',
        'Aan het eind terugkijken wat is gehaald en wat meegaat'
      ],
      why: 'Je kiest aan het begin een paar kernresultaten en kijkt aan het eind terug: wat hebben we gehaald en wat nemen we mee. Taken horen in het actieplan, wekelijks herschrijven haalt het doel weg en de score is geen beoordeling van mensen.'
    },
    {
      id: 'b34',
      topic: 'okr',
      level: 2,
      source: {
        lesson: 'perf.goals.okrwrite',
        quote: 'Het niveau nu is de baseline, uit de laatste weken, niet uit de beste week.'
      },
      q: 'Een team neemt als “niveau nu” zijn beste week ooit, 95%. De laatste weken lagen rond 84%. Wat is het probleem?',
      options: [
        'De stap lijkt kleiner dan hij is: begin bij de laatste weken',
        'De stap wordt te groot: neem het jaargemiddelde, niet de laatste weken',
        'De beste week is de juiste start, want die is haalbaar gebleken',
        'Een percentage is geen goed cijfer: tel liever het aantal fouten'
      ],
      answer: 'De stap lijkt kleiner dan hij is: begin bij de laatste weken',
      why: 'Het niveau nu is de baseline uit de laatste weken. Begin je bij 95%, dan lijkt een doel van 95% al gehaald terwijl je meestal rond 84% zit. Je beste week helpt je het doel te kiezen, niet de start.'
    },
    {
      id: 'b35',
      topic: 'okr',
      level: 2,
      source: {
        lesson: 'perf.goals.okrwrite',
        quote: 'Dit is ons advies; strikt genomen is het een oplevering, dus vervang het zodra je het cijfer hebt.'
      },
      q: 'Een team had als kernresultaat “twee weken stoptijden noteren”. De twee weken zijn om en het cijfer is er. Wat doe je nu met die regel?',
      options: [
        'Houden en het kernresultaat als volledig gehaald scoren',
        'Houden en verlengen tot een heel kwartaal aan noteringen',
        'Schrappen, want stoptijden staan al op het dagbord',
        'Vervangen door een kernresultaat: van nu naar beter'
      ],
      answer: 'Vervangen door een kernresultaat: van nu naar beter',
      why: 'Zonder cijfer mag “een baseline hebben” even het kernresultaat zijn, maar het is een oplevering. Zodra het cijfer er is, vervang je het door een uitkomst: van dat niveau naar een niveau dat je wilt.'
    },
    {
      id: 'b36',
      topic: 'okr',
      level: 2,
      source: {
        lesson: 'perf.goals.okrwrite',
        quote: 'Kijk dan goed: meer meldingen kan precies zijn wat je wilt, dus zeg welke richting goed is.'
      },
      q: 'Een bezorgdienst stelt als meetbaar doel voor het kwartaal: “schademeldingen door chauffeurs van 12 naar 3 per week”. Wat zeg je voordat dit wordt vastgesteld?',
      options: [
        'Een daling van 12 naar 3 is te groot voor één kwartaal: kies 8',
        'Zo loont minder melden: bij meldingen kan meer juist goed zijn',
        'Een kernresultaat moet omhoog gaan: maak er “meer ritten” van',
        'Meldingen door chauffeurs zijn een taak: zet ze in het actieplan'
      ],
      answer: 'Zo loont minder melden: bij meldingen kan meer juist goed zijn',
      why: 'Een cijfer over meldingen kan dalen omdat er minder schade is of omdat er minder wordt gemeld. Meer meldingen kan precies zijn wat je wilt. Zeg erbij of je hoger of lager wilt, of tel de schade zelf.'
    },
    {
      id: 'b37',
      topic: 'okr',
      level: 3,
      source: {
        lesson: 'perf.goals.okrstretch',
        quote: 'Zakt een KPI weg en is een nieuwe werkwijze nodig, dan kan hij tijdelijk een kernresultaat worden.'
      },
      q: 'Het schadecijfer van een inpakteam liep op en werd tijdelijk een kernresultaat. De nieuwe werkwijze houdt nu een kwartaal stand. Wat doe je met het cijfer?',
      options: [
        'Als kernresultaat houden en het niveau per kwartaal aanscherpen',
        'Van het bord halen, want het doel is nu gehaald',
        'Weer als gewone KPI bewaken, en de volgende verandering kiezen',
        'Als toegezegd kernresultaat houden voor de rest van het jaar'
      ],
      answer: 'Weer als gewone KPI bewaken, en de volgende verandering kiezen',
      why: 'Een OKR is voor wat je wilt veranderen, een KPI voor wat moet blijven lopen. Houdt de nieuwe werkwijze stand, dan is het cijfer weer KPI: je blijft het bewaken. Van het bord halen kan het ongemerkt laten wegzakken.'
    },
    {
      id: 'b38',
      topic: 'okr',
      level: 3,
      source: {
        lesson: 'perf.goals.okrstretch',
        quote: 'verwachte score 1,0, planning en middelen schuiven mee, en een misser vraagt uitleg'
      },
      q: 'Een team had een resultaat toegezegd waar een klant op wacht. In week 8 van het kwartaal is duidelijk dat het zo niet wordt gehaald. Wat is nu de beste stap?',
      options: [
        'Het resultaat tot reikdoel maken, zodat de score eerlijk is',
        'Het plan laten staan en de misser aan het eind uitleggen',
        'Nu mensen of ander werk verschuiven en opnieuw plannen',
        'Het niveau nu verlagen, zodat de volle score nog kan'
      ],
      answer: 'Nu mensen of ander werk verschuiven en opnieuw plannen',
      why: 'Bij een toegezegd kernresultaat schuiven planning en middelen mee om het te halen, en een misser vraagt uitleg. Van etiket of niveau veranderen verandert het werk niet, en wachten tot het eind laat de tijd om bij te sturen lopen.'
    },
    {
      id: 'b39',
      topic: 'okr',
      level: 4,
      source: {
        lesson: 'perf.goals.okrpay',
        quote: 'Houd één objective waar echt verandering nodig is, snoei lagen met overgeschreven OKR’s, schrap eerst de persoonlijke OKR’s en gebruik een overleg dat er al is.'
      },
      q: 'Een vestiging heeft OKR’s voor de fabriek, de teams en elke medewerker, en wil minder papierwerk. Wat schrap je als eerste?',
      options: [
        'De OKR’s van de fabriek zelf',
        'De OKR’s van de teams op de vloer',
        'De check-ins van de drie lagen samen',
        'De persoonlijke OKR’s van de medewerkers'
      ],
      answer: 'De persoonlijke OKR’s van de medewerkers',
      why: 'Maak het kleiner voor je het afschaft, en schrap eerst de persoonlijke OKR’s. De check-in is juist het moment waarop het team bijstuurt; die weghalen laat de formulieren staan.'
    },
    {
      id: 'b40',
      topic: 'okr',
      level: 4,
      source: {
        lesson: 'perf.goals.okrpay',
        quote: 'Zeg wat het nuttige deel vervangt, een korte lijst veranderingen, en sluit het openlijk af.'
      },
      kind: 'order',
      q: 'Een fabriek twijfelt of ze moet doorgaan met kwartaaldoelen met meetbare resultaten (OKR’s). Uiteindelijk blijkt stoppen de beste keuze. Zet de stappen in een verstandige volgorde.',
      items: [
        'Eerst klein maken: één doel waar verandering nodig is',
        'Na een kwartaal nagaan of vaste cijfers en dagbord dit werk al doen',
        'Zeggen welke korte lijst veranderingen de methode vervangt',
        'De methode openlijk afsluiten'
      ],
      why: 'Eerst kleiner maken voor je afschaft. Doen de KPI’s, het dagbord en de doorbraken het werk al, dan is stoppen gezond: zeg wat het nuttige deel vervangt en sluit openlijk af.'
    },
    {
      id: 'b41',
      topic: 'execution',
      level: 1,
      source: {
        lesson: 'perf.goals.wig',
        quote: 'Daar zijn de disciplines niet voor. Ze beschermen één verbetering midden daarin.'
      },
      q: '4DX is een methode om één verbeterdoel te halen. Een manager wil er al het dagelijkse werk van zijn team mee gaan organiseren. Wat zeg je?',
      options: [
        '“Goed plan: de taken van het team krijgen een eigen voorlopend cijfer op het bord.”',
        '“4DX beschermt één verbetering; het gewone werk houdt zijn eigen opvolging.”',
        '“Liever niet: 4DX is voor een doel waarvan niemand de oorzaak kent.”',
        '“4DX neemt het dagelijkse werk over, dus de andere overleggen kunnen weg.”'
      ],
      answer: '“4DX beschermt één verbetering; het gewone werk houdt zijn eigen opvolging.”',
      why: 'De wervelwind, het werk dat het team draaiende houdt, is er niet om met de disciplines te sturen. 4DX beschermt één verbetering midden daarin.'
    },
    {
      id: 'b42',
      topic: 'execution',
      level: 1,
      source: {
        lesson: 'perf.goals.wig',
        quote: 'Het team houdt een scorebord bij met de voorlopende en achterlopende cijfers, zodat het in één blik ziet of het wint.'
      },
      q: 'Een team gebruikt 4DX, een methode om één doel te halen. Op zijn scorebord staat alleen het aantal late orders van vorige maand. Wat ontbreekt?',
      options: [
        'De namen van wie in de vorige maand een late order had',
        'De volledige lijst met openstaande acties van het team',
        'De doelen van de andere teams in de fabriek ter vergelijking',
        'De cijfers over wat het team deze week zelf kan doen'
      ],
      answer: 'De cijfers over wat het team deze week zelf kan doen',
      why: 'Het bord toont ook de voorlopende cijfers: wat het team deze week doet en wat het resultaat voorspelt. Alleen het aantal late orders zegt wat al gebeurd is, niet of je wint of wat je nu kunt doen. Namen, actielijsten en andere teams helpen daarbij niet.'
    },
    {
      id: 'b43',
      topic: 'execution',
      level: 2,
      source: {
        lesson: 'perf.goals.wigrun',
        quote: 'welke een of twee dingen kan ik deze week doen die het bord het meest bewegen?'
      },
      kind: 'all',
      q: 'Een inpakteam heeft één topdoel: meer zendingen compleet de deur uit. Elke week zegt ieder in een kort overleg toe wat hij zelf gaat doen. Welke toezeggingen horen daar? Kies alle juiste antwoorden.',
      options: [
        '“Ik maak vóór vrijdag het nieuwe schoonmaakrooster voor de hal.”',
        '“Ik tel dinsdag met Kim twintig dozen na voor ze dichtgaan.”',
        '“Deze week gaan er van ons meer zendingen compleet de deur uit.”',
        '“Ik doe deze week wat de teamleider op mijn briefje zet.”',
        '“Ik vraag donderdag de inkoop waarom de handleidingen opraken.”'
      ],
      answers: [
        '“Ik tel dinsdag met Kim twintig dozen na voor ze dichtgaan.”',
        '“Ik vraag donderdag de inkoop waarom de handleidingen opraken.”'
      ],
      why: 'Een toezegging is iets wat je zelf kiest, deze week doet en dat het topdoel dichterbij brengt. Het schoonmaakrooster doet dat niet. “Meer complete zendingen” is het doel zelf en zegt niet wat jij doet. Een uitgedeelde taak is geen eigen toezegging.'
    },
    {
      id: 'b44',
      topic: 'execution',
      level: 2,
      source: {
        lesson: 'perf.goals.wigrun',
        quote: 'Laat het team het tekenen en noem wie het wanneer bijwerkt.'
      },
      q: 'Een ploeg heeft zelf een simpel scorebord getekend. Na twee weken is er niets bij ingevuld. Wat is waarschijnlijk overgeslagen?',
      options: [
        'Een groter scherm dat de leider voor het team vanaf zijn bureau vult',
        'Een wekelijks rapport over het bord aan de manager',
        'Afspreken wie het bord wanneer gaat bijwerken',
        'Uitleg aan de ploeg over wat voorlopende cijfers zijn'
      ],
      answer: 'Afspreken wie het bord wanneer gaat bijwerken',
      why: 'Het team tekent het bord en noemt wie het wanneer bijwerkt. Zonder die afspraak vult niemand het in, ook niet na meer uitleg. Een scherm van de leider of een rapport maakt er een bord voor anderen van.'
    },
    {
      id: 'b45',
      topic: 'execution',
      level: 3,
      source: {
        lesson: 'perf.goals.wigfit',
        quote: 'vond dat voortgang volgen helpt doelen te halen, meer als die werd genoteerd of openbaar gemaakt'
      },
      kind: 'all',
      q: 'Een klant wil 4DX, een methode om één doel te halen, inkorten. Welke gewoontes houd je vast op grond van onderzoek naar doelen en voortgang? Kies alle juiste antwoorden.',
      options: [
        'Een maandelijkse vergelijking van de scores per persoon in het team',
        'Een sessie van hooguit twintig minuten',
        'Een score die het team kan zien',
        'Toezeggingen die ieder hardop tegen de anderen doet',
        'De vier disciplines voor het team in de volgorde van het boek',
        'Een vast moment om terug te kijken'
      ],
      answers: [
        'Een score die het team kan zien',
        'Toezeggingen die ieder hardop tegen de anderen doet',
        'Een vast moment om terug te kijken'
      ],
      why: 'Voortgang zichtbaar volgen, openlijk toezeggen en regelmatig terugkijken sluiten aan bij getoetste bevindingen. De duur van de sessie en de volgorde van de disciplines zijn advies van de auteurs. Scores per persoon vergelijken richt de aandacht op de persoon in plaats van op de taak.'
    },
    {
      id: 'b46',
      topic: 'execution',
      level: 3,
      source: {
        lesson: 'perf.goals.wigfit',
        quote: 'Lees voorlopend en achterlopend daarom naast elkaar, met de vertraging die je verwacht, en kijk naar het werk zelf.'
      },
      kind: 'order',
      q: 'Een ploeg start met een nieuwe controle. Retouren, het achterlopende cijfer, komen zo’n vijf weken later binnen. Zet in de juiste volgorde.',
      items: [
        'De controle starten en per week tellen hoe vaak ze is gedaan',
        'Vijf weken later de retouren van die eerste week binnenkrijgen',
        'De telling van toen naast die retouren leggen',
        'Dalen ze niet: besluiten of de gok op deze controle fout was'
      ],
      why: 'Voorlopend en achterlopend lees je naast elkaar met de vertraging die je verwacht. Eerder vergelijken zegt niets. Naar het werk zelf kijk je ook tussendoor; het oordeel over de gok komt pas als de retouren er zijn.'
    },
    {
      id: 'b47',
      topic: 'execution',
      level: 4,
      source: {
        lesson: 'perf.goals.wiglast',
        quote: 'Dringende zaken zoals een veiligheidsprobleem pak je meteen op in het dagelijkse werk.'
      },
      q: 'In het wekelijkse overleg over de twee topdoelen (WIG’s) meldt een monteur dat de afscherming van een zaag loszit. De teamleider wil er een derde topdoel van maken. Wat zeg je?',
      options: [
        '“Geen derde doel van maken: zaag stil, en nu de chef op de vloer erbij.”',
        '“Zet het als derde doel op het bord, dan krijgt het wekelijks aandacht.”',
        '“Geen derde doel van maken: noteer het voor het dagoverleg en ga door.”',
        '“Vervang het zwakste van de twee doelen door deze afscherming.”'
      ],
      answer: '“Geen derde doel van maken: zaag stil, en nu de chef op de vloer erbij.”',
      why: 'Een losse afscherming kan iemand verwonden. De zaag gaat stil en je meldt het direct aan de chef op de vloer. Het wordt geen verbeterdoel, en het wacht ook niet op het dagoverleg.'
    },
    {
      id: 'b48',
      topic: 'execution',
      level: 4,
      source: {
        lesson: 'perf.goals.wiglast',
        quote: 'Kijk eerst naar de achterlopende cijfers achter de groene borden.'
      },
      q: 'Een distributiebedrijf werkt een jaar met 4DX. Op de teamborden staat alles groen, maar er gaan niet minder zendingen te laat weg. De directeur wil de methode in een tweede hal invoeren. Wat doe je eerst?',
      options: [
        'Invoeren, want groene borden tonen dat de teams hun acties doen',
        'De teams een derde topdoel geven, gericht op de late zendingen',
        'De directeur wekelijks de borden laten nalopen op valse groene scores',
        'Nagaan of rood melden veilig is en of de acties nog iets doen'
      ],
      answer: 'Nagaan of rood melden veilig is en of de acties nog iets doen',
      why: 'Groene borden naast een achterlopend cijfer dat niet beweegt zeggen dat er iets niet klopt: de telling, de veiligheid om rood te melden of de gok zelf. Zoek dat eerst uit. Uitrollen kopieert het, en meer WIG’s of toezicht van boven maken het erger.'
    },
  ],
};
