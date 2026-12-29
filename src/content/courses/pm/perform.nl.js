// pm.perform (Nederlands): sturen op prestaties: het prestatiegesprek en gedrag, en ritme en systeem. De lessen over indicatoren staan in perf.kpis, die over doelen in perf.goals, die over spreiding in perf.variation; de rest verhuist module voor module.
export default {
  lessons: [
    {
      id: 'pm.perform.dialogue',
      gist: 'Een prestatiegesprek heeft drie stappen: feiten, oorzaak, afspraak; spring niet van een rood cijfer naar “beter je best doen”.',
      title: 'Het prestatiegesprek',
      pre: [
        {
          q: 'Het weekcijfer van een team is rood geworden, onder het doel op het bord. Waar hoort de eerste vraag in een goed prestatiegesprek over te gaan?',
          options: ['Wie verantwoordelijk is voor het cijfer en waarom het gemist is', 'Hoe snel het team het cijfer weer groen kan krijgen', 'Waarom niemand de daling de weken ervoor zag aankomen', 'Wat de data zegt: echte verandering of gewone week'],
          answer: 'Wat de data zegt: echte verandering of gewone week',
          why: 'Eerst eens worden over de feiten. Over oorzaken of schuld praten voordat je weet of er echt iets veranderd is, verspilt het overleg.',
        },
      ],
      teach: [
        'Een prestatiegesprek is een kort, vast gesprek over de cijfers tussen een leidinggevende en het team of de persoon die er eigenaar van is; op teamniveau vaak wekelijks, 15 tot 30 minuten. Het heeft drie stappen: feiten, oorzaak, afspraak.\n\nDe meeste overleggen slaan het midden over en springen van een rood cijfer, een cijfer onder het doel, naar “beter je best doen”.',
        'Feiten. Wat laat het cijfer zien, tegen welk doel, over welke periode? Is het een echte verandering of een gewone week?\n\nKijk naar de trend, zes tot acht punten in plaats van één. Word het eerst eens over de feiten voordat je het over het waarom hebt. Wordt de data betwist, los dan eerst de data op, anders wordt het overleg een discussie over de data.',
        'Oorzaak. Stel een open vraag, een vraag waar je geen ja of nee op kunt zeggen: “Wat gebeurde er in de weken die goed gingen?” “Waar bleven de klussen hangen?” Ga kijken als het kan.\n\nHoud een eenmalige oorzaak, die niet terugkomt, zoals een storm, apart van een patroon, een oorzaak die steeds terugkomt, zoals materiaal dat elke maandag te laat is. Ligt de eerste verklaring buiten de invloed van het team, accepteer dat deel en vraag welk deel er wel binnen lag.',
        'Een afspraak sluit het gesprek af: één of twee acties, elk met een eigenaar, een datum en een manier om te zien of het gewerkt heeft. Begin de volgende keer met die acties.\n\nDe toon: hard op de cijfers, zacht op de mensen. Het doel is leren wat je moet doen, niet uitzoeken wie de schuld heeft. De vaardigheden daarachter staan in Mensen leiden (Feedback die aankomt).',
        'Wat je ziet misgaan: het overleg wordt een statusrondje waarin iedereen zijn cijfers voorleest; acties stapelen zich op zonder eigenaar; de leidinggevende beantwoordt zijn eigen vragen. Een goede gewoonte: de eigenaar van het cijfer praat eerst, de leidinggevende als laatste.\n\nIn de praktijk verschillen de meningen over openbaar of onder vier ogen: een rood cijfer op een teambord is open, maar de prestatie van één persoon bespreek je apart.\n\nEen scherpe vraag: “Wat spraken we de vorige keer af, en werkte het?”',
      ],
      example: {
        kind: 'worked',
        text: 'Een netbeheerder, weekoverleg met ploegleider Mark. Doel: 85% van de klussen start op de geplande dag. De laatste vier weken: 84, 86, 83 en 70%. Vorige week stonden er 40 klussen gepland en 12 daarvan startten niet op de geplande dag. Mark begint met: “Dat was het weer. Daar konden we niks aan doen.”\n\nFeiten: 70% (28 van de 40) ligt duidelijk onder de normale 83 tot 86%, dus het is de moeite waard om te bespreken.\n\nOorzaak: je vraagt hoe de 12 gemiste klussen verdeeld zijn. Mark zoekt het uit: 5 kwamen door de storm, 7 doordat het materiaal niet klaar was. Je accepteert de storm als eenmalig en richt je op het deel dat wel binnen de invloed van het team ligt, het materiaal.\n\nAfspraak: Mark checkt elke donderdag met het magazijn het materiaal voor de klussen van volgende week. Het volgende overleg begint met hoe die check ging.',
      },
      said: 'Wat je hoort in projecten: “Voordat we het over het waarom hebben: zijn we het eens over wat de cijfers zeggen?”',
      recall: [
        {
          q: 'Een teamleider heeft zijn doel niet gehaald. In het gesprek bespreken jullie de feiten, de oorzaak en een afspraak. Welke volgorde werkt het best?',
          options: ['Oorzaak, feiten, afspraak', 'Feiten, oorzaak, afspraak', 'Afspraak, feiten, oorzaak', 'Feiten, afspraak, oorzaak'],
          answer: 'Feiten, oorzaak, afspraak',
          why: 'Je wordt het eens over wat er gebeurde, dan waarom, dan wat je gaat doen. Sla je de oorzaak over, dan krijg je acties die niks oplossen.',
        },
        {
          q: 'Welke van deze is een goede afspraak aan het eind van een prestatiegesprek?',
          options: ['“We gaan volgende week allemaal beter ons best doen en letten goed op de planning”', '“Mark checkt op donderdag het materiaal met het magazijn; volgende week evalueren we”', '“Iedereen let vanaf de dienst van morgen beter op de planning van de klussen”', '“We hebben het er in het maandoverleg weer over, met het hele team erbij”'],
          answer: '“Mark checkt op donderdag het materiaal met het magazijn; volgende week evalueren we”',
          why: 'Je weet wie iets doet, wat hij doet en wanneer, en volgende week zie je of het hielp. “Iedereen let beter op” klinkt goed, maar niemand voelt zich aangesproken. En “volgende maand weer over hebben” is geen actie.',
        },
        {
          q: 'Een teamleider schuift een gemist doel helemaal af op iets buiten de invloed van zijn team. Wat is de beste reactie?',
          options: ['Het accepteren, want hij kan er zelf niets aan doen', 'Vragen of het team de volgende keer harder kan werken', 'Het deel van buiten accepteren, en vragen welk deel het team kon beïnvloeden', 'Samen een lager doel afspreken voor de komende weken'],
          answer: 'Het deel van buiten accepteren, en vragen welk deel het team kon beïnvloeden',
          why: 'Kwam het materiaal echt te laat, dan is het oneerlijk om dat weg te wuiven. Maar misschien had het team het eerder kunnen melden. Daarover praat je dan, want dat kunnen ze zelf anders doen. Accepteer je alles of verlaag je het doel, dan gebeurt het volgende week weer.',
        },
        {
          q: 'Vorige week stonden er 40 klussen gepland en startten er 30 op de geplande dag. Van de 10 klussen die dat niet deden, werden er 4 opgehouden door het weer en 6 door ontbrekend materiaal. Welk deel van de gemiste klussen kwam door ontbrekend materiaal, in %?',
          number: 60,
          tolerance: 0.5,
          unit: '%',
          hint: 'Deel de klussen die door ontbrekend materiaal misliepen door alle gemiste klussen, niet door alle geplande.',
          why: '6 van de 10 gemiste klussen: 6 / 10 = 60%.',
        },
      ],
      situation: {
        scene: 'Je begeleidt het maandelijkse prestatieoverleg bij een onderdelenfabrikant. De leverbetrouwbaarheid van één waardestroom (value stream: alle stappen die één productfamilie doorloopt, van order tot verzending) is gezakt van 92% naar 81%. De plantmanager draait zich waar iedereen bij is naar de teamleider: “Dit is onacceptabel. Wat ga je eraan doen?” De teamleider valt stil.',
        ask: 'Wat zeg je als begeleider?',
        model: 'Ik zou rustig ingrijpen: “Zullen we eerst kijken wat de data laat zien? Dan komen we daarna bij de acties.” Ik zou de trend laten zien en vragen of de daling over de hele maand verspreid zit of in één week. Dan stel ik de teamleider open vragen over waar orders zijn blijven hangen. En ik zou afsluiten met een of twee acties, elk met een eigenaar en een datum, die we volgende maand als eerste bespreken.',
        rubric: [
          'Brengt het overleg terug naar de feiten zonder de plantmanager aan te vallen',
          'Stelt open vragen over de oorzaak voordat het over acties gaat',
          'Sluit af met concrete acties met eigenaar en datum',
        ],
        pushback: {
          lines: [
            'Ik heb geen proceslesje nodig. Ik wil weten wie dit gaat oplossen.',
            'We kijken al maanden naar data. Het wordt tijd voor consequenties.',
          ],
          model: 'Helder, je wilt een eigenaar, en die heb je voordat we deze kamer uitgaan. Geef ons tien minuten om te vinden waar de orders bleven hangen, zodat die eigenaar het goede oplost. Slaan we dat over, dan zitten we hier volgende maand met hetzelfde cijfer. Ik schrijf de actie, de eigenaar en de datum op, en daar openen we het volgende overleg mee.',
          rubric: [
            'Erkent zijn behoefte aan een eigenaar en aan snelheid',
            'Herhaalt waarom tien minuten voor de oorzaak ertoe doen',
            'Zegt toe dat er in dit overleg een actie met eigenaar en datum komt',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe je een goed prestatiegesprek voert als een cijfer rood is geworden.',
      terms: [
        { term: 'Prestatiegesprek', def: 'Een kort, vast gesprek over de cijfers: feiten, oorzaak, afspraak.' },
        { term: 'Open vraag', def: 'Een vraag waar je geen ja of nee op kunt zeggen, zoals “Waar bleven de klussen hangen?”' },
        { term: 'Eenmalige oorzaak', def: 'Een oorzaak die niet terugkomt, zoals een storm, in tegenstelling tot een patroon.' },
        { term: 'Patroon', def: 'Een oorzaak die steeds terugkomt, zoals materiaal dat elke maandag te laat is.' },
        { term: 'Afspraak', def: 'Een actie met een eigenaar, een datum en een manier om te checken of het gewerkt heeft.' },
      ],
    },
    {
      id: 'pm.perform.coach',
      gist: 'De eerste reactie van de leidinggevende op rood bepaalt of mensen blijven melden; observeer als coach eerst, geef dan onder vier ogen feedback.',
      title: 'De leidinggevende coachen in het overleg',
      pre: [
        {
          q: 'Twee afdelingen van een ziekenhuis hebben even zware patiënten en even ervaren verpleegkundigen. Afdeling A werkt beter samen, maar meldt veel meer fouten met medicijnen dan afdeling B. Wat is de waarschijnlijkste verklaring, als je onderzoeker Amy Edmondson volgt?',
          options: ['Op A is het vertrouwen groter, dus let men minder op fouten', 'Op A is de leiding strenger, dus telt ze meer fouten mee', 'Op A is het drukker, dus gaat er ook meer mis', 'Op A is het veiliger om te praten, dus hoor je meer'],
          answer: 'Op A is het veiliger om te praten, dus hoor je meer',
          why: 'Waarschijnlijk maakt B evenveel fouten, maar blijven ze daar onder tafel. In Edmondsons onderzoek meldden juist de betere teams er meer. Een strenge leiding werkt vaak andersom: dan melden mensen minder. Wees dus niet meteen blij met een afdeling die niets meldt.',
        },
      ],
      teach: [
        'Psychologische veiligheid is, in de definitie van Amy Edmondson uit 1999, de gedeelde overtuiging dat het team veilig is om interpersoonlijk risico te nemen: je uitspreken, een fout toegeven, met een rood cijfer komen. Haar eerdere ziekenhuisstudie vond dat de betere verpleegteams meer medicatiefouten meldden, kennelijk omdat ze zich daar veilig genoeg voor voelden.\n\nIn een prestatieoverleg bepaalt de eerste reactie van de leidinggevende op rood of er rood blijft verschijnen.',
        'Observeer voordat je coacht. Kijk in het overleg van een plantmanager wie het meest praat, hoeveel vragen hij stelt tegenover hoeveel uitspraken hij doet, wat zijn eerste woorden zijn bij een rood cijfer (“Wie?” of “Wat is er gebeurd?”), en of iemand met een probleem komt dat nog niet op het bord staat.\n\nEen simpel observatieformulier werkt: turf zijn vragen en uitspraken, en noteer zijn eerste woorden bij elk rood cijfer.',
        'Geef feedback onder vier ogen en kort erna, over specifiek gedrag en het effect ervan: “Toen lijn 2 rood stond, was je eerste vraag wie er in de dienst zat. Daarna bracht niemand meer een probleem in.” Vraag dan wat hij wilde bereiken.\n\nDe basis staat in Mensen leiden (Feedback die aankomt); je uitspreken tegenover iemand die hoger staat in Onderhandelen en voet bij stuk houden (Het oneens zijn met iemand die hoger staat).',
        'Spreek één gedrag af om te proberen, niet vijf. Bijvoorbeeld: bij elk rood cijfer is zijn eerste vraag “Wat weten we tot nu toe?” Spreek een klein signaal af dat je in het overleg mag geven, en kijk na twee weken samen terug.\n\nDoe het zelf voor als je begeleidt. Leiderstandaardwerk, in Landen (Leiderstandaardwerk en de gembawalk), zet hem in deze overleggen; jouw coaching zorgt dat die tijd telt.',
        'Wat misgaat: de consultant wordt de lijfwacht of de criticus van de leidinggevende; feedback waar zijn team bij staat; alleen de junioren worden gecoacht.\n\nSommigen vinden dat veiligheid lagere normen betekent. Edmondson is het daar niet mee eens: zij combineert veel veiligheid met hoge normen. Haar vier zones en haar gereedschap voor leidinggevenden staan in Mensen leiden (Psychologische veiligheid opbouwen).\n\nEen scherpe vraag aan de leidinggevende: “Wat zijn mensen je na het vorige overleg niet meer gaan vertellen?”',
      ],
      example: {
        kind: 'faded',
        text: 'Je zit bij het wekelijkse overleg van de plantmanager van een kunststoffabriek met zijn afdelingshoofden. In 30 minuten turf je 42 uitspraken en 6 vragen van hem. Bij beide rode KPI’s zijn zijn eerste woorden: “Wie zat er in die dienst?” Geen enkel afdelingshoofd brengt een probleem in dat nog niet op het bord staat. Na afloop vraagt hij je: “Goed overleg, toch?”',
        ask: 'Hoe geef je hem feedback, en wat stel je voor?',
        reveal: 'Vraag eerst hoe hij het zelf zag, en geef dan onder vier ogen de feiten: “Ik telde 42 uitspraken en 6 vragen van jou. Bij beide rode cijfers was je eerste vraag wie er in de dienst zat. Daarna bracht niemand nog iets nieuws in.” Vraag wat hij van het overleg wil; de meeste leidinggevenden zeggen dat ze problemen vroeg willen horen.\n\nStel één verandering voor: bij elk rood cijfer is zijn eerste vraag “Wat weten we tot nu toe?”, en volgende week turf je opnieuw.',
      },
      said: 'Wat je hoort in projecten: “Mijn deur staat altijd open. Er komt nooit iemand met problemen, dus het gaat kennelijk goed.”',
      recall: [
        {
          q: 'In 30 minuten van het overleg van een plantmanager turf je 42 uitspraken en 6 vragen van hem. Welk deel van zijn bijdragen waren vragen, in %?',
          number: 12.5,
          tolerance: 0.5,
          unit: '%',
          hint: 'Tel vragen en uitspraken op voor al zijn bijdragen, en neem dan het aandeel van de vragen.',
          why: '42 + 6 = 48 bijdragen; 6 / 48 = 0,125, dus 12,5% waren vragen.',
        },
        {
          q: 'Je bezoekt vier teams en wilt weten waar het “psychologisch veilig” is: waar mensen durven zeggen wat er misgaat. In welk overleg zie je dat het duidelijkst?',
          options: ['Het overleg waar mensen het snel met elkaar eens zijn', 'Het overleg waar een fout wordt vergeven en men doorgaat', 'Het overleg waar iemand een eigen fout op tafel legt', 'Het overleg waar de sfeer goed is en men veel lacht'],
          answer: 'Het overleg waar iemand een eigen fout op tafel legt',
          why: 'Een eigen fout noemen kost moed, en doe je alleen als het je niet wordt nagedragen. Een goede sfeer of snel eens zijn kan juist betekenen dat niemand iets lastigs durft te zeggen. Een fout vergeven is mooi, maar wie meteen doorgaat, leert er niets van. Veilig is iets anders dan makkelijk.',
        },
        {
          q: 'Een plantmanager viel een teamleider drie keer in de rede. Daarna zei niemand meer iets, terwijl hij juist wil dat mensen problemen melden. Een uur later spreek je hem onder vier ogen. Hoe begin je?',
          options: ['“Je viel Jan drie keer in de rede. Daarna werd het stil.”', '“Je overleg voelde vandaag niet veilig voor de mensen.”', '“Een paar teamleiders vinden dat je slecht luistert.”', '“Laat je mensen de volgende keer eerst uitpraten.”'],
          answer: '“Je viel Jan drie keer in de rede. Daarna werd het stil.”',
          why: 'Dit is wat je zag en wat er daarna gebeurde, en daar valt niet over te twisten. Vraag dan wat hij met het overleg wilde bereiken. Een tip geven kan daarna: komt die eerst, dan weet hij niet waarom. Bij een oordeel, of wat anderen vinden, gaat hij zich verdedigen.',
        },
        {
          q: 'Je helpt een plantmanager om bij een rood cijfer anders te beginnen, zodat mensen problemen blijven melden. Welke eerste vraag helpt daarbij?',
          options: ['“Wie stond er op die dienst?”', '“Waarom heeft niemand dit gezien?”', '“Wie lost dit rode cijfer voor vrijdag op?”', '“Wat weten we tot nu toe?”'],
          answer: '“Wat weten we tot nu toe?”',
          why: 'Een vraag naar feiten nodigt uit tot informatie. “Wie?” en “waarom heeft niemand?” leren mensen het volgende rood te verbergen.',
        },
      ],
      situation: {
        scene: 'Je begeleidt het maandoverleg bij een metaalbedrijf. Als het uitvalcijfer van de perserij voor de derde maand rood is, zegt de plantmanager waar iedereen bij is tegen de teamleider: “Als dit nog een keer gebeurt, moeten we het over je functie hebben.” Na het overleg vraagt hij je: “Hoe deed ik het?”',
        ask: 'Wat antwoord je?',
        model: 'Ik zou eerlijk antwoorden, onder vier ogen: “Je maakte de urgentie duidelijk. En na die opmerking bracht niemand de rest van het overleg nog iets in, ook de teamleider niet, die waarschijnlijk weet waarom de uitval omhoog is.” Dan vraag ik wat hij wilde bereiken. Ik zou voorstellen dat hij volgende maand de rode regel opent met “Wat heb je tot nu toe gevonden?”, en dat hij de teamleider deze week een-op-een spreekt over steun.',
        rubric: [
          'Erkent zijn bedoeling en benoemt het effect van het specifieke gedrag',
          'Vraagt wat hij wilde bereiken',
          'Stelt één concreet gedrag en een gesprek onder vier ogen voor',
        ],
        pushback: {
          lines: [
            'Mensen hier hebben druk nodig. Zonder druk gebeurt er niks.',
            'Je bent een junior consultant. Ik leid al twintig jaar fabrieken.',
          ],
          model: 'Jij kent deze fabriek veel beter dan ik, en druk heeft zijn plek. Wat ik zag, is dat na die opmerking de informatie stopte, en informatie heb je nodig om te sturen. Probeer één maand: dezelfde lat, maar open de rode regel met een vraag. Helpt het niet, dan heb je niks verloren. Zal ik volgende maand weer turven?',
          rubric: [
            'Erkent zijn ervaring en de rol van druk',
            'Herhaalt het effect op informatie, die hij nodig heeft',
            'Stelt een proef van een maand voor met weinig risico en een manier om het te checken',
          ],
        },
      },
      sayIt: 'Leg in 60 seconden uit hoe de reactie van een leidinggevende op een rood cijfer bepaalt wat mensen hem de volgende keer vertellen.',
      terms: [
        { term: 'Psychologische veiligheid', def: 'De gedeelde overtuiging dat het team veilig is om interpersoonlijk risico te nemen, zoals een fout toegeven (Edmondson, 1999).' },
        { term: 'Observatieformulier', def: 'Een simpele turflijst van wat een leidinggevende in een overleg doet, zoals vragen tegenover uitspraken en eerste woorden bij een rood cijfer.' },
        { term: 'Interpersoonlijk risico', def: 'Iets doen in een team waardoor je dom, onkundig of negatief kunt overkomen, zoals een fout toegeven of met een rood cijfer komen.' },
        { term: 'Leiderstandaardwerk', def: 'Een vaste lijst van wat een leidinggevende dagelijks en wekelijks doet om het proces te checken, zoals overleggen bijwonen en over de vloer lopen.' },
      ],
    },
  ],
};
