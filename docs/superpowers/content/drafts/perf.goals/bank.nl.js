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
      q: 'Een teamleider in de zorg wil dat bewoners zich gehoord voelen. Haar chef zegt: “Geen getal, dus geen doel.” Wat zeg je?',
      options: [
        '“Maak er het aantal gesprekken per week van, dan is het meetbaar.”',
        '“Niet elk doel hoeft in getallen, ook volgens de bedenker van SMART.”',
        '“Zet er een datum en een eigenaar bij, dan is het volledig SMART.”',
        '“Laat het doel vallen, want zonder getal kun je het niet opvolgen.”'
      ],
      answer: '“Niet elk doel hoeft in getallen, ook volgens de bedenker van SMART.”',
      why: 'Doran schreef zelf dat niet elk doel op elk niveau in getallen hoeft. Een telling van gesprekken trekt de aandacht naar wat makkelijk te tellen is, en zegt niet of bewoners zich gehoord voelen. Een datum en eigenaar helpen, maar maken er geen getal van.'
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
        'Noem de opdrachtgever, want die kan obstakels voor het team wegnemen',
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
        'Vragen waarom, en wat de weken van 78 tot 80% anders maakte',
        'Zelf 85% vaststellen, want de ambitie hoort bij de manager',
        'Vragen wat het team nodig heeft om de 68% zeker te halen',
        '68% aannemen, want mensen verdedigen hun eigen voorstel'
      ],
      answer: 'Vragen waarom, en wat de weken van 78 tot 80% anders maakte',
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
      options: [ 'Week 1, met 93%', 'Week 3, met 87%', 'Week 2, met 90%', 'Week 4, met 94%' ],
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
      q: 'Vier magazijnteams hebben als doel 98% foutloze orders. Jouw steekproef: A 99,1%, B 91%, C 98,2%, D 97,6%. Volgende week meldt elk team zelf zijn cijfer. Waar is te mooi melden het waarschijnlijkst?',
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
      q: 'Een ploeg moet korter leren omstellen en niemand weet nog hoe. Zet de stappen van het doel in de juiste volgorde.',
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
        'Zet beide streefwaarden hoger, zodat het team scherp blijft',
        'Kies wat voorgaat en maak van het andere een ondergrens',
        'Geef de ene helft van het team snelheid, de andere fouten',
        'Haal de fouten van het bord, want snelheid is makkelijker te zien'
      ],
      answer: 'Kies wat voorgaat en maak van het andere een ondergrens',
      why: 'De twee doelen trekken aan elkaar, en dan kiezen mensen zelf, vaak het doel dat het makkelijkst te tellen is. Kies wat voorgaat en houd het andere als ondergrens. Het team splitsen of de lat verhogen lost de botsing niet op.'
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
        'Meer borden per uur maken dan je vorige maand deed',
        'De snelste van de ploeg zijn op je eigen post',
        'Bijspringen bij een collega wiens post achterloopt',
        'Eerst je eigen post klaar hebben, dan pas helpen'
      ],
      answer: 'Bijspringen bij een collega wiens post achterloopt',
      why: 'Persoonlijke doelen gericht op de eigen bijdrage aan de groep helpen het groepsresultaat. Doelen gericht op de eigen score schaden het: wie bijspringt, verliest dan punten bij zichzelf.'
    },
    {
      id: 'b5',
      topic: 'goal',
      level: 4,
      source: {
        lesson: 'perf.goals.deming',
        quote: 'Locke en Latham antwoordden in hetzelfde nummer, in “Has goal setting gone wild, or have its attackers abandoned good scholarship?”, dat de schade werd overdreven.'
      },
      q: 'Een directeur heeft “Goals gone wild” gelezen en wil alle streefwaarden in de fabriek schrappen: “Doelen doen aantoonbaar kwaad.” Wat zeg je?',
      options: [
        '“Eens, het artikel laat zien dat doelen vooral schade doen.”',
        '“Er kwam een weerwoord. Toets per doel de invloed en de methode.”',
        '“Dat artikel is weerlegd, dus u kunt de waarschuwing negeren.”',
        '“Maak ze specifiek en moeilijk, dan spelen die effecten niet.”'
      ],
      answer: '“Er kwam een weerwoord. Toets per doel de invloed en de methode.”',
      why: 'Het artikel noemt echte bijwerkingen, en Locke en Latham vonden de schade overdreven. Ken beide kanten. Of een doel helpt, hangt ervan af of mensen het resultaat in de hand hebben en of de methode bekend is. Moeilijk en specifiek maken neemt de bijwerkingen niet weg.'
    },
    {
      id: 'b19',
      topic: 'goal',
      level: 4,
      source: {
        lesson: 'perf.goals.deming',
        quote: 'noemde drie manieren waarop mensen een doel halen: het systeem verbeteren, het systeem vervormen, of de data vervormen'
      },
      kind: 'gap',
      q: 'Vul het ontbrekende woord in.',
      text: 'Een pakketdepot moet 97% van de spoedpakketten binnen 60 minuten laden en zit al twee jaar rond 93%. Na het doel start de nachtploeg de klok pas bij het sorteren in plaats van bij binnenkomst, en het cijfer springt naar 97%. In de termen van Joiner vervormt het depot de ___.',
      accept: [ 'data' ],
      choices: [ 'data', 'systeem', 'doelen', 'methode' ],
      why: 'Het werk veranderde niet, alleen het moment waarop de tijd wordt geteld. Veranderen hoe een cijfer wordt geteld of vastgelegd is de data vervormen. Het systeem verbeteren had het werk zelf veranderd.'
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
        'Een inkoper met een prijsdoel dat vooral van de wereldmarkt afhangt',
        'Een inpakker die zelf het tempo bepaalt, met een bewezen methode',
        'Een servicemedewerker met een vast script, wier score van productfouten afhangt'
      ],
      answer: 'Een inpakker die zelf het tempo bepaalt, met een bewezen methode',
      why: 'Een moeilijk doel helpt als iemand de middelen in de hand heeft en de methode bekend is. Bij de andere drie bepaalt het systeem eromheen de uitkomst: leveranciers, wereldprijzen, productfouten. Een methode alleen is dan niet genoeg.'
    },
    {
      id: 'b6',
      topic: 'cascade',
      level: 1,
      source: {
        lesson: 'perf.goals.linesight',
        quote: 'Omlaag beantwoordt hij “hoe komen we er?”. Omhoog beantwoordt hij “waarom doen we dit?”.'
      },
      q: 'Een nieuwe medewerker in een wasserij vraagt waarom zijn team elke waszak voor negen uur labelt. Welk antwoord leest de cascade omhoog?',
      options: [
        '“Dan start het sorteren op tijd en krijgen meer afdelingen op tijd linnen.”',
        '“Dat doen twee mensen per dienst, met de nieuwe labelprinter bij de deur.”',
        '“Het afdelingshoofd heeft dat doel vorige maand aan ons team gestuurd.”',
        '“De teams in de wasserij hebben dit jaar een eigen doel gekregen.”'
      ],
      answer: '“Dan start het sorteren op tijd en krijgen meer afdelingen op tijd linnen.”',
      why: 'Omhoog lezen beantwoordt waarom je het doet: welk doel erboven je ermee helpt. Wie het doet en met welke printer is het hoe. Dat het doel is gestuurd, legt geen verband.'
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
        'De ovendeur binnen twee minuten na het vullen sluiten',
        'Klantmails van het team op de dag van binnenkomst beantwoorden',
        'Persluchtlekken bij het eigen team binnen een week dichten',
        'De maandelijkse toolboxmeeting op de geplande dag houden',
        'Meer collega’s de enquête over het werk laten invullen'
      ],
      answers: [
        'De ovendeur binnen twee minuten na het vullen sluiten',
        'Persluchtlekken bij het eigen team binnen een week dichten'
      ],
      why: 'Een dichte ovendeur en gedichte persluchtlekken besparen merkbaar energie, dus de lijn omhoog is te zeggen. Mails, de toolboxmeeting en de enquête kunnen nuttig zijn, maar het team kan er niet mee uitleggen hoe het energie per ton omlaag brengt.'
    },
    {
      id: 'b8',
      topic: 'cascade',
      level: 2,
      source: {
        lesson: 'perf.goals.translate',
        quote: 'Toets hem nu als maker: als alle teamdoelen eronder gehaald zijn, is het doel erboven dan ook gehaald?'
      },
      q: 'Onder een fabrieksdoel hangen drie teamdoelen. Elk heeft een niveau, een datum, een eigenaar en een aanpak. Wat controleer je nog als maker van de cascade?',
      options: [
        'Of het fabrieksdoel gehaald is als de teamdoelen gehaald zijn',
        'Of de drie teams een even groot percentage hebben gekregen',
        'Of de drie teams hetzelfde aantal doelen hebben gekregen',
        'Of de teamdoelen voor maandag op de borden in de fabriek staan'
      ],
      answer: 'Of het fabrieksdoel gehaald is als de teamdoelen gehaald zijn',
      why: 'Elk doel kan op zich kloppen terwijl de som tekortschiet. Tel op of de teamdoelen samen het doel erboven halen; een tekort betekent dat iets niet gedekt is. Gelijke percentages of aantallen zeggen daar niets over.'
    },
    {
      id: 'b9',
      topic: 'cascade',
      level: 2,
      source: { lesson: 'perf.goals.translate', quote: 'Het teamdoel komt op de eerste groep.' },
      q: 'Het nachtteam van een bakkerij wil minder deeg weggooien. Veel komt door late bestelwijzigingen van verkoop. Hoe schrijf je dit teamdoel het best?',
      options: [
        'Een doel op al het weggegooide deeg, zodat het team het hele probleem voelt',
        'Een doel op het deeg dat het team zelf verspilt, plus een naam bij verkoop',
        'Een doel voor het nachtteam om de wijzigingen van verkoop te halveren',
        'Geen doel voor het nachtteam, omdat verkoop de bestellingen wijzigt'
      ],
      answer: 'Een doel op het deeg dat het team zelf verspilt, plus een naam bij verkoop',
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
        [ '“Minder file op onze bezorgroutes”', 'Het team kan er zelf niets aan doen' ],
        [ '“Alle ploegen 10% minder storingen”', 'Het negeert waar het probleem zit' ],
        [ '“Negen verbeterdoelen dit kwartaal”', 'Te veel om er een echt te bewegen' ],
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
      q: 'Een logistiek bedrijf werkt volgend jaar met hoshin kanri. Welke van deze horen bij de doorbraakdoelen? Kies alle juiste antwoorden.',
      options: [
        'Een nieuwe klant in de helft van de tijd aansluiten, met een nieuw intakeproces',
        'De bezorging bij de eerste poging op 94% houden, met de huidige routes',
        'Het brandstofverbruik per pakket 12% verlagen met een nieuwe manier van routes plannen',
        'De heftruckcontrole in het dagelijkse werk doen volgens de checklist',
        'Terugbetalingen in twee in plaats van tien dagen, met een herbouwd retourproces',
        'Claims binnen de vijf dagen afhandelen die het team nu al haalt'
      ],
      answers: [
        'Een nieuwe klant in de helft van de tijd aansluiten, met een nieuw intakeproces',
        'Het brandstofverbruik per pakket 12% verlagen met een nieuwe manier van routes plannen',
        'Terugbetalingen in twee in plaats van tien dagen, met een herbouwd retourproces'
      ],
      why: 'Een doorbraakdoel vraagt dit jaar een echte verandering in hoe het werk gaat: een nieuw intakeproces, een nieuwe planmethode, een herbouwd retourproces. Een huidig niveau vasthouden is dagelijkse sturing.'
    },
    {
      id: 'b17',
      topic: 'cascade',
      level: 3,
      source: {
        lesson: 'perf.goals.hoshin',
        quote: 'De middelen van het ene niveau worden de doelen van het niveau eronder.'
      },
      q: 'Een fabriek wil dit jaar 10% lagere energiekosten per ton. Een afgesproken middel is warmte terugwinnen uit de rookgassen. Wat doet hoshin kanri hiermee een niveau lager?',
      options: [
        'Het blijft een actie van de plantmanager, die het doel bezit',
        'Het wordt een tweede doorbraakdoel van de fabriek zelf',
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
      q: 'In mei ligt “verzendfouten halveren” ver achter op plan: de handscanners die als middel waren afgesproken, zijn niet geleverd. Wat is de beste stap voor de plantmanager?',
      options: [
        'Tot de levering extra handcontroles inzetten en het plan zo laten',
        'In het maandoverleg het middel of de planning openlijk aanpassen',
        'Het doel uit de X-matrix halen tot de scanners er zijn',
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
      q: 'Het concern legt een fabriek het doel én de werkwijze vast. De plantmanager wil de teamsessie toch “catchball” noemen. Wat raad je aan?',
      options: [
        'Noem het catchball, dan voelen de teams zich serieus genomen',
        'Sla de sessie over, want er valt voor de teams niets meer te zeggen',
        'Doe catchball over het getal, want daar kunnen teams nog aan schuiven',
        'Noem het een opdracht, en zeg hoe twijfels toch omhoog kunnen'
      ],
      answer: 'Noem het een opdracht, en zeg hoe twijfels toch omhoog kunnen',
      why: 'Catchball vraagt ruimte: iets moet open zijn. Staan doel en middelen vast, dan is het eerlijk een opdracht. Zo wek je geen verwachting die je niet waarmaakt, en twijfels blijven nuttig om te horen.'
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
      q: 'Een vestigingsdirecteur wil laten zien dat hij achter de cascade staat. Waarmee doet hij dat? Kies alle juiste antwoorden.',
      options: [
        'De doelen in een videoboodschap aan de hele vestiging toelichten',
        'De doelen maandelijks zelf bespreken in zijn eigen overleg',
        'Aan de doelen voor de managers een bonus koppelen',
        'Een ander project uitstellen om tijd vrij te maken voor dit werk',
        'Per kwartaal een herinnering over de doelen rondsturen'
      ],
      answers: [
        'De doelen maandelijks zelf bespreken in zijn eigen overleg',
        'Een ander project uitstellen om tijd vrij te maken voor dit werk'
      ],
      why: 'De les vraagt: wie aan de top vraagt er elke maand naar, en wat geeft die ervoor op? Een video, een bonus of een mail kost hem geen eigen aandacht of ruimte, dus de teams zien nog niet dat dit voorgaat.'
    },
    {
      id: 'b23',
      topic: 'ogsm',
      level: 1,
      source: {
        lesson: 'perf.goals.onepage',
        quote: 'Het dashboard bevat cijfers die onderweg tonen of elke Strategy op koers ligt.'
      },
      q: 'Een bottelarij vult zijn OGSM in. Welke regel hoort op het dashboard en niet in het actieplan?',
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
      q: 'De Objective is “een betrouwbare leverancier zijn”. De ene manager denkt aan leverdata, de andere aan productkwaliteit. Wat doe je eerst?',
      options: [
        'De brede term houden, zodat beide managers erachter staan',
        'Beide lezingen van “betrouwbaar” als Strategy opnemen',
        'De Objective vervangen door een percentage met een datum',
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
      q: 'Onder de Strategy “labels op de lijn controleren” moet een actie komen. Welke regel is klaar voor het actieplan?',
      options: [
        'De afdeling planning plaatst de scanner voor 1 mei',
        'Femke en haar team bekijken dit jaar de scanner',
        'Iedereen let voortaan beter op de labels aan de lijn',
        'Femke zet de scanner bij de vullijn voor 1 mei'
      ],
      answer: 'Femke zet de scanner bij de vullijn voor 1 mei',
      why: 'Een actie zegt wat, wie en voor wanneer, met één naam. Een afdeling is geen naam, “dit jaar bekijken” is geen actie met een einde, en “beter opletten” kun je niet afvinken.'
    },
    {
      id: 'b26',
      topic: 'ogsm',
      level: 2,
      source: {
        lesson: 'perf.goals.ogsmrun',
        quote: 'Vind je geen cijfer, dan is de Strategy waarschijnlijk nog te vaag.'
      },
      q: 'Voor de Strategy “slimmer samenwerken” vindt een team geen enkel dashboardcijfer. Wat vertelt dat je?',
      options: [
        'Sommige strategieën kun je niet tellen: stuur op de actielijst',
        'Gebruik het jaarlijkse Goal ook als cijfer voor deze Strategy',
        'De Strategy is nog te vaag: vraag wat er moet veranderen',
        'Tel de afgeronde acties onder de Strategy als dashboardcijfer'
      ],
      answer: 'De Strategy is nog te vaag: vraag wat er moet veranderen',
      why: 'Geef elke Strategy een eigen cijfer dat eerder beweegt dan het Goal. Vind je er geen, dan is de Strategy waarschijnlijk te vaag. Afgeronde acties laten alleen zien dat er gewerkt is, en het jaarcijfer reageert te laat.'
    },
    {
      id: 'b27',
      topic: 'ogsm',
      level: 2,
      source: {
        lesson: 'perf.goals.ogsmrun',
        quote: 'Laat de afdeling antwoorden, zoals in catchball, voor de pagina vaststaat.'
      },
      q: 'De plantmanager heeft de OGSM van onderhoud al ingevuld, met eigen Goals en Strategies, onder de fabrieksstrategie. Wat ontbreekt?',
      options: [
        'Dat de Goals van de fabriek woord voor woord overgenomen zijn',
        'Dat onderhoud kan antwoorden voor de pagina vaststaat',
        'Dat de plantmanager de regels van de pagina ondertekent',
        'Dat de pagina evenveel Strategies heeft als die van de fabriek'
      ],
      answer: 'Dat onderhoud kan antwoorden voor de pagina vaststaat',
      why: 'Een afdeling neemt een Strategy als eigen Objective en schrijft een eigen pagina, en kan antwoorden voor die vaststaat. Zo komt boven tafel wat het niveau erboven niet kon zien. Kopiëren en tekenen geven dat antwoord niet.'
    },
    {
      id: 'b28',
      topic: 'ogsm',
      level: 3,
      source: {
        lesson: 'perf.goals.ogsmfit',
        quote: 'past bij een fabriek die doelen al over meerdere afdelingen doorvertaalt'
      },
      q: 'Een los team van acht monteurs wil een X-matrix, omdat de plantmanager er ook een heeft. Wat zeg je?',
      options: [
        '“Die koppelingen dienen meer afdelingen; een eenvoudiger blad volstaat.”',
        '“Prima, hetzelfde blad als de plantmanager houdt de lijn zichtbaar.”',
        '“Prima, maar vul eerst de meerjarendoelen van het team in.”',
        '“Niet doen, een X-matrix is bedoeld voor teams die een storing zoeken.”'
      ],
      answer: '“Die koppelingen dienen meer afdelingen; een eenvoudiger blad volstaat.”',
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
      q: 'Je toetst vier Goals op een OGSM-pagina. Koppel elke waarneming aan het punt dat zwak is.',
      pairs: [
        [ 'De ploegchefs lezen “betere service” elk anders', 'Is het doel helder?' ],
        [ 'De monteurs noemen het getal “iets van boven”', 'Staan de mensen erachter?' ],
        [ 'Niemand heeft geleerd de nieuwe meetbank te bedienen', 'Kunnen ze het halen?' ],
        [ 'Het cijfer komt in maart, over het jaar ervoor', 'Zien ze voortgang?' ]
      ],
      why: 'Goal-setting onderzoek vindt dat moeilijke doelen helpen als ze helder zijn, als mensen erachter staan, het kunnen en terugkoppeling krijgen. Elk van die vier kan los ontbreken, ook op een nette pagina.'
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
      q: 'Een team rondt in januari zijn OGSM af. Wat spreek je vooraf af, zodat het geen poster wordt? Kies alle juiste antwoorden.',
      options: [
        'Op welke momenten het team de cijfers van het dashboard bespreekt',
        'Dat de regels op de pagina tot januari ongewijzigd blijven',
        'Wie er bij die bespreking zitten en de cijfers meebrengen',
        'Dat de eigenaar van een rood cijfer een brief aan de directie schrijft',
        'Wat er bij zo’n bespreking aan de pagina veranderd mag worden',
        'Welke kleuren en welk lettertype de pagina krijgt'
      ],
      answers: [
        'Op welke momenten het team de cijfers van het dashboard bespreekt',
        'Wie er bij die bespreking zitten en de cijfers meebrengen',
        'Wat er bij zo’n bespreking aan de pagina veranderd mag worden'
      ],
      why: 'Spreek af wanneer het dashboard wordt besproken, door wie en wat mag veranderen. Een bevroren pagina kun je niet bijsturen, en een rood cijfer dat verwijten oplevert leert mensen groen te melden.'
    },
    {
      id: 'b31',
      topic: 'ogsm',
      level: 4,
      source: {
        lesson: 'perf.goals.ogsmtest',
        quote: 'Voor delen is er betere steun: onderzoek naar specifieke doelen met commitment en terugkoppeling.'
      },
      q: 'Een kritische controller vraagt: “Waar in OGSM zit nou echt onderzoek achter?” Wat is het beste antwoord?',
      options: [
        '“Achter de splitsing in een actieplan en een dashboard per Strategy.”',
        '“Achter de grens van vijf strategieën, die de auteurs aanhouden.”',
        '“Achter de hele pagina, want veel grote bedrijven werken er al jaren mee.”',
        '“Achter specifieke doelen die mensen aanvaarden en volgen, niet de pagina.”'
      ],
      answer: '“Achter specifieke doelen die mensen aanvaarden en volgen, niet de pagina.”',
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
        'Aan het eind terugkijken wat is gehaald en wat meegaat',
        'De kernresultaten wekelijks opnieuw formuleren',
        'De cijfers tot het einde van het jaar voor het team houden'
      ],
      answers: [
        'Aan het begin een paar kernresultaten kiezen',
        'Aan het eind terugkijken wat is gehaald en wat meegaat'
      ],
      why: 'Je kiest aan het begin een paar kernresultaten en kijkt aan het eind terug: wat hebben we gehaald en wat nemen we mee. Taken horen in het actieplan, en wekelijks herschrijven haalt het doel weg.'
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
        'Vervangen door een kernresultaat van dit cijfer naar een niveau'
      ],
      answer: 'Vervangen door een kernresultaat van dit cijfer naar een niveau',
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
      q: 'Een bezorgdienst schrijft: “schademeldingen door chauffeurs van 12 naar 3 per week”. Wat wijs je aan voordat dit de set in gaat?',
      options: [
        'Een daling van 12 naar 3 is te groot voor één kwartaal: kies 8',
        'Een kernresultaat moet omhoog gaan: maak er “meer ritten” van',
        'Minder meldingen kan ook minder melden zijn: zeg welke richting goed is',
        'Meldingen door chauffeurs zijn een taak: zet ze in het actieplan'
      ],
      answer: 'Minder meldingen kan ook minder melden zijn: zeg welke richting goed is',
      why: 'Een cijfer over meldingen kan dalen omdat er minder schade is of omdat er minder wordt gemeld. Zeg welke richting goed is, of tel de schade zelf. De grootte van de stap is een aparte vraag.'
    },
    {
      id: 'b37',
      topic: 'okr',
      level: 3,
      source: {
        lesson: 'perf.goals.okrstretch',
        quote: 'Zakt een KPI weg en is een nieuwe werkwijze nodig, dan kan hij tijdelijk een kernresultaat worden.'
      },
      q: 'Het schadecijfer van een inpakteam zakte weg en werd tijdelijk een kernresultaat. De nieuwe werkwijze houdt nu een kwartaal stand. Wat doe je met het cijfer?',
      options: [
        'Als kernresultaat houden en het niveau per kwartaal aanscherpen',
        'Van het bord halen, want het doel is nu gehaald',
        'Terug op het bord als KPI, en de volgende verandering kiezen',
        'Als toegezegd kernresultaat houden voor de rest van het jaar'
      ],
      answer: 'Terug op het bord als KPI, en de volgende verandering kiezen',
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
      q: 'In week 8 is duidelijk dat een toegezegd kernresultaat, waar een klant op wacht, niet wordt gehaald. Wat is nu de beste stap?',
      options: [
        'Het etiket in reikdoel veranderen, zodat de score eerlijk is',
        'Het plan laten staan en de misser aan het eind uitleggen',
        'Nu mensen of ander werk verschuiven en opnieuw plannen',
        'Het niveau nu verlagen, zodat het nog op 1,0 kan uitkomen'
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
      q: 'Een fabriek twijfelt of ze met OKR moet doorgaan. Zet de stappen in een verstandige volgorde, als blijkt dat stoppen de keuze wordt.',
      items: [
        'Eerst OKR kleiner maken: één doel waar verandering nodig is',
        'Nagaan of KPI’s, dagbord en jaardoorbraken dit werk al doen',
        'Zeggen welke korte lijst veranderingen OKR vervangt',
        'OKR openlijk afsluiten'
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
      q: 'Een manager wil met 4DX al het dagelijkse werk van zijn team organiseren. Wat zeg je?',
      options: [
        '“Goed plan: de taken van het team krijgen een eigen voorlopend cijfer op het bord.”',
        '“4DX beschermt één verbetering; het gewone werk houdt zijn eigen opvolging.”',
        '“Goed plan, maar begin met hooguit twee onderdelen van het dagelijkse werk.”',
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
      q: 'Op het 4DX-bord van een team staat alleen het aantal late orders van vorige maand. Wat ontbreekt?',
      options: [
        'De namen van wie in de vorige maand een late order had',
        'De volledige lijst met openstaande acties van het team',
        'De doelen van de andere teams in de fabriek ter vergelijking',
        'De voorlopende cijfers waar het team deze week iets aan doet'
      ],
      answer: 'De voorlopende cijfers waar het team deze week iets aan doet',
      why: 'Het bord toont de voorlopende en achterlopende cijfers, zodat het team ziet of het wint. Alleen het achterlopende cijfer zegt wat er al gebeurd is, niet wat je nu kunt doen.'
    },
    {
      id: 'b43',
      topic: 'execution',
      level: 2,
      source: {
        lesson: 'perf.goals.wigrun',
        quote: 'Ga na of het team het grootste deel zelf kan en of het een doel erboven dient.'
      },
      kind: 'all',
      q: 'Een team stelt een WIG voor. Welke controles doe je voor je het overneemt? Kies alle juiste antwoorden.',
      options: [
        'Kan het team het grootste deel zelf bereiken?',
        'Kost het al nu het grootste deel van de werkdag?',
        'Dient het een doel op het niveau erboven?',
        'Is het te halen met het werk zoals het nu gaat?',
        'Doet verandering hier het meest toe als de rest gelijk blijft?',
        'Hebben de andere teams in de fabriek hetzelfde doel?'
      ],
      answers: [
        'Kan het team het grootste deel zelf bereiken?',
        'Dient het een doel op het niveau erboven?',
        'Doet verandering hier het meest toe als de rest gelijk blijft?'
      ],
      why: 'Toets de WIG op drie dingen: waar doet verandering het meest toe, kan het team het grootste deel zelf, en dient het een doel erboven. Hoeveel uren het al kost, wijst naar de wervelwind, en een doel dat met het werk van nu lukt heeft geen 4DX nodig.'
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
        'Een tweede bord met de overige kengetallen van het team'
      ],
      answer: 'Afspreken wie het bord wanneer gaat bijwerken',
      why: 'Het team tekent het bord en noemt wie het wanneer bijwerkt. Een scherm van de leider of een rapport maakt er een bord voor anderen van, en meer cijfers maken het minder snel te lezen.'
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
      q: 'Een klant wil 4DX inkorten. Welke gewoontes houd je vast op grond van onderzoek naar doelen en voortgang? Kies alle juiste antwoorden.',
      options: [
        'Een score die het team kan zien',
        'Een ranglijst van de mensen in het team op score',
        'Toezeggingen die ieder zelf doet',
        'Een vast moment om terug te kijken',
        'Een prijs voor het hoogste aantal controles',
        'De namen van de methode groot op het bord van het team'
      ],
      answers: [
        'Een score die het team kan zien',
        'Toezeggingen die ieder zelf doet',
        'Een vast moment om terug te kijken'
      ],
      why: 'Voortgang volgen, openlijk toezeggen en regelmatig terugkijken sluiten aan bij getoetste bevindingen. Een ranglijst richt de aandacht op de persoon, een prijs op een telling, en de namen van de disciplines doen niets aan het gedrag.'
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
        'De controle uitvoeren en het aantal per week tellen',
        'De vijf weken vertraging van de retouren afwachten',
        'De telling van de controle naast de retouren leggen',
        'Dalen ze niet: op de vloer kijken hoe de controle gebeurt'
      ],
      why: 'Voorlopend en achterlopend lees je naast elkaar met de vertraging die je verwacht. Eerder vergelijken zegt niets, en pas als de retouren niet dalen is het tijd om naar het werk zelf te kijken.'
    },
    {
      id: 'b47',
      topic: 'execution',
      level: 4,
      source: {
        lesson: 'perf.goals.wiglast',
        quote: 'Dringende zaken zoals een veiligheidsprobleem pak je meteen op in het dagelijkse werk.'
      },
      q: 'In de WIG-sessie meldt een monteur dat de afscherming van een zaag loszit. De teamleider wil er een derde WIG van maken. Wat zeg je?',
      options: [
        '“Meld het nu aan de chef op de vloer en laat het meteen maken.”',
        '“Zet het als derde WIG op het bord, dan krijgt het wekelijks aandacht.”',
        '“Noteer het en kies in de volgende sessie welke WIG het vervangt.”',
        '“Vervang de zwakste van de twee WIG’s door deze afscherming.”'
      ],
      answer: '“Meld het nu aan de chef op de vloer en laat het meteen maken.”',
      why: 'Een losse afscherming kan iemand verwonden. Dat meld je direct aan de chef op de vloer en los je op in het dagelijkse werk. Het wordt geen WIG, en het wacht niet op een volgende sessie.'
    },
    {
      id: 'b48',
      topic: 'execution',
      level: 4,
      source: {
        lesson: 'perf.goals.wiglast',
        quote: 'Dus, als ons advies: laat de leider vanaf week twee voorzitten, laat een teamlid het bord bijwerken, spreek af wie de leider coacht en prik een datum om te beslissen over doorgaan.'
      },
      kind: 'all',
      q: 'Over een maand ben je weg bij een 4DX-team. Welke afspraken helpen het ritme van het team te overleven? Kies alle juiste antwoorden.',
      options: [
        'Afspreken wie de teamleider na jouw vertrek coacht',
        'Zelf voorzitten tot je laatste week, om de norm te laten zien',
        'Een datum prikken om te besluiten of het doorgaat',
        'Het bord naar de directeur sturen, die achter rood aan gaat',
        'De sessie maandelijks maken om de teamleider tijd te besparen'
      ],
      answers: [
        'Afspreken wie de teamleider na jouw vertrek coacht',
        'Een datum prikken om te besluiten of het doorgaat'
      ],
      why: 'Een coach voor de leider en een datum om te beslissen dragen het ritme als jij weg bent. Zelf blijven voorzitten houdt het van jou, najagen op rood lokt mooie cijfers uit en maandelijks is te weinig voor een wekelijkse toezegging.'
    },
  ],
};
