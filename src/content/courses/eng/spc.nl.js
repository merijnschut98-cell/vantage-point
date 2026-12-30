// eng.spc (NL): Measurement and SPC in depth: measurement systems, control charts, capability, SPC on the shop floor (4 topics × 4 levels).
export default {
  "lessons": [
    {
      "id": "eng.spc.measerror",
      "gist": "Elke meting bevat meetfout, in ligging en in breedte, en omdat varianties optellen laat een ruizig meetmiddel het proces breder lijken dan het is.",
      "title": "Meetfout: wat elke meting meedraagt",
      "pre": [
        {
          "q": "Twee operators meten hetzelfde onderdeel met hetzelfde meetmiddel en lezen 0,01 mm uit elkaar af. Wat zegt dat waarschijnlijk?",
          "options": [
            "Meten geeft altijd kleine verschillen, dus dit is normaal",
            "Een van de twee meet verkeerd en moet training krijgen",
            "Het onderdeel valt buiten de tolerantie",
            "Het meetmiddel is versleten en moet worden vervangen"
          ],
          "answer": "Meten geeft altijd kleine verschillen, dus dit is normaal",
          "why": "Meten is een proces met een eigen variatie: de persoon, het meetmiddel en de methode voegen elk een beetje toe. Twee eerlijke metingen die iets verschillen zijn normaal, en een meetmiddelstudie vertelt hoe groot de spreiding is."
        }
      ],
      "parts": [
        {
          "id": "error",
          "title": "Ligging- en breedtefouten",
          "teach": [
            "Elke meting is de echte waarde plus een meetfout: het deel van de uitlezing dat van het meetmiddel, de persoon en de methode komt, niet van het onderdeel. Meten is een proces met een eigen spreiding, net als verspanen.\n\nHet AIAG-handboek MSA (Measurement Systems Analysis, de automotive-referentie) deelt de fouten in twee families. Ligging: leest het meetmiddel gemiddeld te hoog of te laag? Breedte: hoeveel spreiden herhaalde metingen?",
            "Eerst de ligging. Bias is de gemiddelde uitlezing min de referentiewaarde, gemeten op een referentiedeel (master) of stelring waarvan de maat uit de kalibratie bekend is. Een meetmiddel dat gemiddeld 0,004 mm te hoog leest, heeft een bias van +0,004 mm.\n\nLineariteit is bias die over het meetbereik verandert: goed bij 10 mm, 0,01 mm te hoog bij 90 mm. Stabiliteit (stability) is bias die in de tijd verloopt; die check je door elke dag dezelfde master te meten en uit te zetten."
          ],
          "why": [
            "Een meetwaarde bestaat uit het onderdeel en uit het meten zelf, en aan het getal zie je niet welk deel waar vandaan komt. Door de fout in soorten te splitsen zoek je de oorzaak op de juiste plek.",
            "Een vaste afwijking komt voort uit de opstelling van het meetmiddel of de referentie, niet uit toeval. Elke meting gaat dezelfde kant op, dus meer metingen middelen dit nooit weg."
          ],
          "simpler": [
            "Denk aan de weegschaal in de badkamer. Het getal dat je ziet is je echte gewicht plus wat de weegschaal er zelf bij doet. Ze kan steeds te hoog aanwijzen, of van keer tot keer heen en weer springen. Dat zijn verschillende fouten van de weegschaal, niet van jou.",
            "Denk aan een horloge dat de verkeerde tijd aangeeft. Loopt het de hele dag evenveel voor, dan is dat een vaste afwijking. Loopt het met de weken steeds verder voor, dan drijft de afwijking weg. Het gaat om waar de waarde zit, niet om hoeveel ze springt."
          ],
          "ask": [
            "r1",
            "r2"
          ]
        },
        {
          "id": "width",
          "model": {
            "id": "eng.spc.measerror.width",
            "after": 0
          },
          "title": "Herhaalbaarheid en reproduceerbaarheid",
          "teach": [
            "Dan de breedte. Herhaalbaarheid is de spreiding als één persoon hetzelfde onderdeel een paar keer meet met hetzelfde meetmiddel. Reproduceerbaarheid is het verschil tussen mensen, of tussen meetmiddelen of opspanningen.\n\nSamen heet dat gauge R&R (repeatability and reproducibility). In een studie meet elke operator elk onderdeel een paar keer, meestal met 10 onderdelen, 3 operators en 3 herhalingen, en wordt de totale spreiding over die twee soorten verdeeld."
          ],
          "why": [
            "Spreiding heeft twee bronnen: het meetmiddel dat zichzelf niet precies herhaalt, en de mensen of opspanningen die er verschillend mee werken. Elke bron blijkt uit een andere vergelijking, dus je kunt ze scheiden."
          ],
          "simpler": [
            "Denk aan boogschutters bij de schietschijf. Elke schutter schiet de pijlen in een kleine of brede groep: zo stabiel is die schutter. Liggen de groepen van verschillende schutters op andere plekken, dan verschillen de mensen onderling. Dat zie je aan iets anders en vraagt een andere oplossing."
          ],
          "ask": [
            "r4",
            "c0"
          ]
        },
        {
          "id": "adds",
          "title": "Waarom meetruis het proces verbreedt",
          "teach": [
            "Breedtefouten laten het proces breder lijken dan het is, omdat varianties (gekwadrateerde spreidingen) optellen. Een processpreiding van 0,008 mm en een meetspreiding van 0,006 mm geven samen 0,010 mm: een kwart breder dan het proces alleen.\n\nEen ruizig meetmiddel verlaagt dus de gerapporteerde Cpk en verbreedt regelgrenzen, zonder dat er aan de machine iets verandert. Met de helft van de processpreiding komt er maar zo’n 12% bij; daarboven groeit de schade snel."
          ],
          "why": [
            "Toevallige fouten heffen elkaar niet op maar stapelen: onafhankelijke spreidingen tellen op via de kwadraten. Daarom maakt zelfs een meetmiddel dat duidelijk kleiner is dan het proces de metingen breder, en overstemt een groot meetmiddel alles."
          ],
          "simpler": [
            "Denk aan een foto van een rennende hond, gemaakt met trillende handen. De waas van de hond en die van de handen tellen bij elkaar op, dus de foto ziet er slechter uit dan de hond is. Meetruis laat het proces op dezelfde manier breder lijken."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "floor",
          "title": "Op de vloer: opnieuw meten",
          "teach": [
            "Wat je op de vloer ziet: twee mensen meten hetzelfde onderdeel 0,01 mm verschillend; een operator meet een twijfelgeval nog eens tot het goed is. Die gewoonte laat foute stuks door, want vroeg of laat geeft de ruis een goede uitlezing.\n\nScherpe vraag: “Als ik dit onderdeel tien keer meet, hoeveel verschillen de uitlezingen, en tegen welke master is dit meetmiddel het laatst gecheckt?”"
          ],
          "why": [
            "Ruis laat elke meting iets anders uitvallen. Wie blijft herhalen tot de uitkomst goed is, krijgt vroeg of laat een goed getal, ook bij een slecht onderdeel."
          ],
          "simpler": [
            "Denk aan dobbelstenen gooien tot het getal komt dat je wilt. Blijf proberen en het lukt, maar de dobbelstenen zijn er niet beter van geworden. Een twijfelachtig onderdeel steeds opnieuw meten tot het goed leest is hetzelfde: je verzamelt geluk, geen informatie."
          ],
          "example": {
            "kind": "worked",
            "text": "Een as van Ø20 ±0,03 mm (Ø betekent diameter), dus een tolerantieband van 0,06 mm. Het capability-rapport toont een gemeten σ van 0,010 mm, wat een Cp van 1,00 geeft (de band is precies zo breed als zes sigma). Niet goed genoeg tegen een doel van 1,33.\n\nEen meetstudie vindt een meetspreiding σ van 0,006 mm. Haal die uit de gemeten spreiding en de echte processpreiding σ is 0,008 mm, dus de echte Cp is 1,25.\n\nConclusie: een beter meetmiddel, zoals een micrometer in plaats van een schuifmaat, tilt de gerapporteerde Cp van 1,00 naar zo’n 1,25 zonder de machine aan te raken. Eerst de meting op orde, dan pas een machine kopen."
          },
          "ask": [
            "r3"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Voordat we aan de machine zitten: hoeveel van die spreiding is het meetmiddel?”",
      "recall": [
        {
          "q": "De onderdelen uit een machine verschillen echt een beetje van elkaar: de spreiding is 0,012 mm. Het meetmiddel zelf spreidt ook, met 0,005 mm. Welke spreiding zie je in je metingen?",
          "options": [
            "0,017 mm: je telt de twee gewoon bij elkaar op",
            "Zo’n 0,013 mm: iets meer dan de onderdelen",
            "0,007 mm: de meetfout gaat er dan nog af",
            "0,012 mm: de meetfout middelt vanzelf uit"
          ],
          "answer": "Zo’n 0,013 mm: iets meer dan de onderdelen",
          "why": "Soms versterken de twee elkaar, soms heffen ze elkaar een beetje op. Daarom tel je de kwadraten op, en dat geeft 0,013 mm. Gewoon optellen is dus te veel. Uitmiddelen doet de meetfout niet: elke losse meting houdt hem."
        },
        {
          "q": "Een ring is 50,000 mm wijd. Je meet hem tien keer met een binnenmeter: soms 50,003, soms 50,005 mm, door elkaar genomen 50,004 mm. Welke soort meetfout valt hier het meest op?",
          "options": [
            "Bias: het gemiddelde ligt naast de echte waarde",
            "Herhaalbaarheid: dezelfde persoon krijgt sterk wisselende waarden",
            "Reproduceerbaarheid: twee mensen krijgen iets anders",
            "Lineariteit: de fout groeit mee met de maat die je meet"
          ],
          "answer": "Bias: het gemiddelde ligt naast de echte waarde",
          "why": "Het gemiddelde ligt 0,004 mm naast de echte maat, en dat heet bias. Vaker meten helpt niet: elke meting zit er even ver naast. Je lost het op door het meetmiddel bij te stellen."
        },
        {
          "q": "Een hoogtemeter leest een blok van 10 mm goed, maar een blok van 90 mm 0,01 mm te hoog. Welke soort meetfout is dat?",
          "options": [
            "Herhaalbaarheid: dezelfde persoon meet telkens iets anders",
            "Reproduceerbaarheid: twee mensen meten iets anders",
            "Stabiliteit: de fout loopt in de loop van weken op",
            "Lineariteit: de fout hangt af van de gemeten maat"
          ],
          "answer": "Lineariteit: de fout hangt af van de gemeten maat",
          "why": "De fout is klein bij kleine maten en groter bij grote. Dat heet een lineariteitsfout. Controleer een meetmiddel daarom over het hele bereik dat je gebruikt: een controle bij 10 mm had deze fout gemist."
        },
        {
          "q": "Een onderdeel zit net op de grens. Een operator meet het steeds opnieuw, tot het getal binnen de grenzen valt, en keurt het dan goed. Wat is het gevolg?",
          "options": [
            "De meting wordt beter, want hij meet vaker",
            "Het kost tijd, maar het besluit blijft hetzelfde",
            "Er komen foute stuks door, door een gelukje",
            "Er worden goede stuks afgekeurd, door pech"
          ],
          "answer": "Er komen foute stuks door, door een gelukje",
          "why": "Metingen schommelen altijd een beetje. Meet je lang genoeg, dan valt er wel een keer een getal goed uit. Vaker meten helpt pas als je vooraf afspreekt hoe vaak, en dan het gemiddelde neemt."
        },
        {
          "q": "Je meet hetzelfde ijkstuk heel vaak en de uitkomsten lopen meer uiteen dan verwacht. Welke soorten meetfout zorgen voor zulk uiteenlopen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Herhaalbaarheid: één persoon krijgt telkens iets anders",
            "Bias: het gemiddelde ligt een vast stuk naast de echte maat",
            "Reproduceerbaarheid: verschillende mensen krijgen iets anders",
            "Stabiliteit: het gemiddelde schuift in weken langzaam op",
            "Lineariteit: grote maten zitten er verder naast dan kleine"
          ],
          "answers": [
            "Herhaalbaarheid: één persoon krijgt telkens iets anders",
            "Reproduceerbaarheid: verschillende mensen krijgen iets anders"
          ],
          "why": "Herhaalbaarheid en reproduceerbaarheid zeggen hoe ver uitkomsten uit elkaar liggen. De andere drie zeggen hoe ver het gemiddelde ernaast zit. Dat verschil telt: een vaste afwijking kun je bijstellen, uiteenlopen niet."
        }
      ],
      "practice": [
        {
          "q": "Een meetmiddel, zoals een schuifmaat of meetklok, kan op meer manieren fout zitten. Wat beschrijft elke soort fout?",
          "kind": "match",
          "pairs": [
            [
              "Lineariteit",
              "De afwijking verandert met de gemeten maat"
            ],
            [
              "Stabiliteit",
              "De afwijking verloopt met de weken"
            ],
            [
              "Reproduceerbaarheid",
              "Metingen verschillen tussen mensen of opspanningen"
            ],
            [
              "Herhaalbaarheid",
              "Spreiding als dezelfde persoon opnieuw meet"
            ]
          ],
          "why": "De eerste twee zijn afwijkingen: je kunt ze vaak wegstellen, als je ze over het hele bereik en elke paar weken nakijkt. De andere twee zijn spreiding. Die maak je kleiner met een beter meetmiddel (herhaalbaarheid) of met een vaste werkwijze (reproduceerbaarheid)."
        }
      ],
      "situation": {
        "scene": "Je zit bij een metaalbedrijf. De plantmanager wil een nieuwe slijpmachine kopen voor € 400.000, omdat de Cp van een asdiameter 1,0 is. Niemand kan zeggen wanneer het meetmiddel voor het laatst is onderzocht.",
        "ask": "Wat vraag je vóór de investering?",
        "model": "Hoeveel van die spreiding is het meetmiddel? Kunnen we een gauge R&R en een biascontrole tegen een master doen, met de mensen die elke dag meten? Als de meetspreiding in de buurt van de processpreiding zit, tilt een beter meetmiddel de Cp op zonder nieuwe machine. Pas als we de echte processpreiding kennen, kunnen we beoordelen of de slijpmachine het probleem is.",
        "rubric": [
          "Vraagt hoeveel van de gemeten spreiding uit de meting komt",
          "Stelt een gauge R&R en een biascontrole vóór de investering voor",
          "Verbindt meetruis met de gerapporteerde Cp"
        ]
      },
      "sayIt": "Leg een productiemanager in 60 seconden uit waarom een ruizig meetmiddel een goed proces slecht laat lijken.",
      "terms": [
        {
          "term": "Meetfout",
          "def": "Het deel van een meting dat van het meetmiddel, de persoon en de methode komt, niet van het onderdeel zelf."
        },
        {
          "term": "Bias",
          "def": "Het gemiddelde verschil tussen wat het meetmiddel aangeeft en de referentiewaarde van een master; ook systematische afwijking."
        },
        {
          "term": "Lineariteit",
          "def": "Bias die over het meetbereik van een meetmiddel verandert."
        },
        {
          "term": "Herhaalbaarheid",
          "def": "EV (equipment variation): spreiding als één persoon hetzelfde onderdeel een paar keer meet met hetzelfde meetmiddel."
        },
        {
          "term": "Reproduceerbaarheid",
          "def": "AV (appraiser variation): spreiding door verschillen tussen operators, of tussen meetmiddelen of opspanningen."
        },
        {
          "term": "Gauge R&R",
          "def": "Herhaalbaarheid en reproduceerbaarheid samen: de toevallige spreiding van het meetsysteem."
        }
      ]
    },
    {
      "id": "eng.spc.msa",
      "gist": "Een gauge R&R geeft twee uitkomsten: % van de tolerantie zegt of je goed van fout scheidt, % van de studievariatie of je onderdelen onderscheidt.",
      "title": "Meetsysteemanalyse voorbij het kopgetal",
      "pre": [
        {
          "q": "Je test een meetmiddel op tien onderdelen uit hetzelfde uur. De meetfout is klein naast de tolerantie, de ruimte die een maat krijgt: 8%. Naast de verschillen tussen de tien onderdelen is hij groot: 35%. Hoe komt dat waarschijnlijk?",
          "options": [
            "Het meetmiddel is versleten en moet worden gerepareerd",
            "De mensen hebben op verschillende plekken gemeten",
            "De tolerantie op de tekening is veel te krap",
            "De tien onderdelen verschillen bijna niet van elkaar"
          ],
          "answer": "De tien onderdelen verschillen bijna niet van elkaar",
          "why": "Onderdelen uit één uur zijn bijna gelijk. Naast zulke kleine verschillen lijkt elke meetfout groot. Neem onderdelen van verschillende dagen en partijen, dan vergelijk je eerlijk. Versleten is het meetmiddel niet, want 8% van de tolerantie is goed."
        }
      ],
      "parts": [
        {
          "id": "twoways",
          "title": "Twee manieren om R&R te melden",
          "teach": [
            "Een gauge R&R splitst de toevallige meetspreiding in herhaalbaarheid (één persoon, hetzelfde onderdeel, nog eens) en reproduceerbaarheid (verschillen tussen mensen).\n\nDe uitkomst krijg je op twee manieren: als % van de tolerantie, de spreiding van het meetmiddel (6σ, zes standaardafwijkingen) gedeeld door de tolerantiebreedte, of als % van de studievariatie: dezelfde spreiding gedeeld door de totale spreiding van de onderdelen in de studie.",
            "De twee beantwoorden verschillende vragen. % van de tolerantie: kan ik goed van fout onderscheiden ten opzichte van de spec (de specificatiegrenzen)? % van de studievariatie: zie ik verschillen tussen onderdelen, wat je nodig hebt voor SPC (statistische procesbeheersing: een proces volgen met regelkaarten) en verbeterwerk?\n\nDe gangbare grenzen van AIAG, de Amerikaanse automotive-normorganisatie, gelden voor allebei: onder 10% goed, 10 tot 30% acceptabel afhankelijk van toepassing en kosten, boven 30% niet acceptabel. Veel klanten hebben eigen regels, dus check het klanthandboek."
          ],
          "why": [
            "Spreiding betekent pas iets tegenover een maatstaf: de tolerantie of de spreiding van de onderdelen. Hetzelfde meetmiddel scoort anders tegen elk van beide, omdat de maatstaven niet even breed zijn.",
            "Goed van fout scheiden vraagt een meetmiddel dat klein is naast de tolerantie; onderdelen uit elkaar houden vraagt dat het klein is naast de onderdeelspreiding. Ander werk, andere maatstaf: het kan voor de eerste slagen en voor de tweede zakken."
          ],
          "simpler": [
            "Denk aan de rondetijden van een hardloper. Dezelfde trilling van de stopwatch doet er bij een marathon nauwelijks toe, maar bij een sprint heel veel. Ook de spreiding van een meetmiddel beoordeel je tegen iets: de toegestane band, of de spreiding van de onderdelen.",
            "Denk aan een duimstok en wat planken. Wil je weten of een plank in de sparing past, dan moet de duimstok fijn genoeg zijn voor die sparing. Wil je planken die bijna gelijk zijn uit elkaar houden, dan moet de maatverdeling fijn genoeg zijn voor die kleine verschillen. Ander werk, andere eis."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "parts",
          "title": "Welke onderdelen je kiest",
          "teach": [
            "Studievariatie hangt af van welke onderdelen je kiest. Tien onderdelen uit één uur verschillen nauwelijks, dus zelfs een goed meetmiddel lijkt daarnaast slecht. Kies onderdelen die de echte processpreiding afdekken, over dagen en partijen.\n\nDe ndc, het aantal onderscheidbare categorieën (number of distinct categories), zegt hoeveel groepen het meetmiddel binnen die spreiding uit elkaar houdt; AIAG vraagt minstens 5. Met een ndc van 2 kan het meetmiddel alleen “groot” of “klein” zeggen, en daar heb je op een regelkaart niets aan."
          ],
          "why": [
            "Studievariatie is een verhouding, dus ze hangt af van de noemer: de spreiding van de gekozen onderdelen. Gelijke onderdelen maken die noemer klein, waardoor elke meetruis groot lijkt; onderdelen over de echte spreiding maken de vergelijking eerlijk."
          ],
          "simpler": [
            "Denk aan het testen van een thermometer op dagen die allemaal even warm zijn. Alle waarden lijken gelijk, dus elk wiebeltje van de thermometer valt op. Test je op koude ochtenden en hete middagen, dan is hetzelfde wiebeltje klein naast de echte verschillen."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "split",
          "title": "De verdeling lezen",
          "teach": [
            "Lees de verdeling, want de oplossingen verschillen compleet. Een grote herhaalbaarheid wijst naar het meetmiddel of de opspanning (fixture, het hulpstuk dat het onderdeel vasthoudt): speling, slecht vastzetten, de verkeerde taster (het puntje dat het onderdeel raakt), vuil op het onderdeel.\n\nEen grote reproduceerbaarheid wijst naar de methode: andere techniek, andere meetplekken, een onduidelijke instructie. Wat je op de vloer hoort: “de nachtploeg meet anders”. Meestal zei de instructie nooit waar je moest meten."
          ],
          "why": [
            "De twee bronnen hebben verschillende oorzaken: herhaalbaarheid komt uit de apparatuur en de opspanning, reproduceerbaarheid uit hoe mensen de methode toepassen. Weten welke overheerst, zegt wat je moet aanpakken."
          ],
          "simpler": [
            "Denk aan een wiebelende tafel. Wiebelt ze door ongelijke poten, dan repareer je de tafel. Wiebelt ze alleen als bepaalde mensen erop leunen, dan kijk je naar hoe zij ermee omgaan. Waar het wiebelen vandaan komt, bepaalt wat je aanpakt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "truth",
          "model": {
            "id": "eng.spc.msa.truth",
            "after": 0
          },
          "title": "Spreiding is geen waarheid",
          "teach": [
            "R&R gaat over spreiding, niet over waarheid: bias, lineariteit en stabiliteit vragen een eigen controle tegen een master. En het meetmiddel moet kleine genoeg stappen tonen. De resolutie, de kleinste stap op de uitlezing, mag hooguit een tiende van de tolerantie zijn: de regel van tien.\n\nScherpe vraag: “Is deze studie gedaan met onderdelen over de hele processpreiding, door de mensen die elke dag meten?” Een studie met uitgezochte onderdelen en de labmedewerker zegt weinig over de vloer."
          ],
          "why": [
            "R&R meet alleen hoe metingen rond het eigen gemiddelde spreiden, dus een afwijking van dat gemiddelde komt er nooit in naar voren. Een uitlezing met grove stappen verbergt bovendien kleine verschillen, wat de spreiding ook is."
          ],
          "simpler": [
            "Denk aan een oven die de temperatuur perfect vasthoudt maar te heet staat, met een draaiknop die alleen grote stappen heeft. De stabiliteit verbergt de afwijking en de grote stappen verbergen kleine veranderingen. Weinig spreiding bewijst dus niet dat het meetmiddel klopt."
          ],
          "example": {
            "kind": "worked",
            "text": "Een boring (een nauwkeurig gat) van Ø12 ±0,02 mm, dus een tolerantieband van 0,04 mm. Studie: 10 onderdelen, 3 operators, elk 3 herhalingen, 90 metingen. Uitkomst: R&R 28% van de tolerantie, bijna helemaal herhaalbaarheid; reproduceerbaarheid klein; ndc 3. De kwaliteitsengineer wil aftekenen: “Onder de 30%.”\n\nHoe je het leest: 28% zit op de rand, en een ndc van 3 betekent dat het meetmiddel onderdelen nauwelijks uit elkaar houdt, dus een SPC-kaart op deze boring toont vooral meetruis. De verdeling wijst naar het meetmiddel, niet naar de operators: check de opspanning, de taster, schone onderdelen en de resolutie (de regel van tien). Los dat op en herhaal de studie met onderdelen over de hele processpreiding."
          },
          "ask": [
            "r2",
            "r3"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Op tolerantie komt hij erdoor, maar de ndc is drie. Daar zou ik geen SPC op draaien.”",
      "recall": [
        {
          "q": "Twee mensen meten met hetzelfde meetmiddel. Meet een van hen hetzelfde onderdeel opnieuw, dan krijgt hij steeds een ander getal. Gemiddeld komen ze wel op hetzelfde uit. Waar zoek je het eerst?",
          "options": [
            "Bij de training van de twee mensen",
            "Bij het meetmiddel en hoe het onderdeel vastzit",
            "Bij de tolerantie op de tekening van het onderdeel",
            "Bij het aantal onderdelen dat is gemeten"
          ],
          "answer": "Bij het meetmiddel en hoe het onderdeel vastzit",
          "why": "Dezelfde persoon krijgt steeds iets anders: de herhaalbaarheid is slecht. Tussen de mensen zit weinig verschil: de reproduceerbaarheid is goed. Training helpt dus weinig. Kijk of het onderdeel vastligt, of er speling in het meetmiddel zit en of steeds op dezelfde plek wordt gemeten."
        },
        {
          "q": "Je test een meetmiddel twee keer, met dezelfde mensen. Met tien onderdelen van vandaag lijkt de meetfout groot naast de verschillen tussen de onderdelen. Met tien onderdelen uit de hele maand lijkt hij klein. Wat is de meest waarschijnlijke verklaring?",
          "options": [
            "De onderdelen van de tweede test verschillen meer van elkaar",
            "Het meetmiddel is bij de tweede test preciezer geworden",
            "De tolerantie op de tekening is tussendoor ruimer gemaakt",
            "Het meetmiddel wijst bij de eerste test te hoog aan"
          ],
          "answer": "De onderdelen van de tweede test verschillen meer van elkaar",
          "why": "De meetfout is twee keer ongeveer even groot; alleen waar je hem mee vergelijkt verandert. Onderdelen van één dag lijken sterk op elkaar, en dan lijkt elke meetfout groot. Kijk dus eerst welke onderdelen er zijn getest voordat je een nieuw meetmiddel koopt."
        },
        {
          "q": "Een meetmiddel toont grote stappen: elke stap is een kwart van de ruimte die de maat krijgt. Meet je een onderdeel opnieuw, dan zie je bijna steeds hetzelfde getal. In een test scoort het daarom heel goed. Wat doe je?",
          "options": [
            "De score niet geloven en een fijner meetmiddel testen",
            "De score goedkeuren, want opnieuw meten geeft hetzelfde",
            "Vaker meten en het gemiddelde nemen, dat is preciezer",
            "De test herhalen met meer mensen en meer onderdelen"
          ],
          "answer": "De score niet geloven en een fijner meetmiddel testen",
          "why": "Kleine verschillen verdwijnen in de afronding, dus het meetmiddel lijkt beter dan het is. Als vuistregel is een stap hooguit een tiende van de tolerantie. Middelen helpt niet als het display steeds hetzelfde toont, en met meer mensen of onderdelen blijven de stappen even groot."
        },
        {
          "q": "In een test meten drie mensen dezelfde tien onderdelen, ieder een paar keer. Hun metingen liggen dicht bij elkaar, en het meetmiddel krijgt een goede score. Wat kan er toch nog mis zijn met het meetmiddel?",
          "options": [
            "Er is niets mis, want een goede score bewijst dat het klopt",
            "Het kan steeds evenveel naast de echte maat zitten",
            "Het kan bij herhaling telkens een ander getal geven",
            "Het kan bij iedere persoon een ander getal geven"
          ],
          "answer": "Het kan steeds evenveel naast de echte maat zitten",
          "why": "De test (gauge R&R) kijkt hoe ver herhaalde metingen uit elkaar liggen. Leest het meetmiddel steeds 0,1 mm te hoog, dan zijn de metingen het keurig eens en toch allemaal fout. Die vaste afwijking heet bias. Je ziet haar pas als je een stuk meet waarvan je de echte maat kent."
        },
        {
          "q": "Je test vier meetmiddelen. De meetfout vergelijk je met de tolerantie (de ruimte die een maat krijgt) of met de verschillen tussen je onderdelen. Wat weet je bij elke uitkomst?",
          "kind": "match",
          "pairs": [
            [
              "8% van de tolerantie",
              "Je kunt er goede en foute onderdelen mee scheiden"
            ],
            [
              "8% van de verschillen tussen onderdelen",
              "Je kunt er een kleine verbetering mee zien"
            ],
            [
              "20% van de tolerantie",
              "Het hangt af van het gebruik en de kosten"
            ],
            [
              "35% van de tolerantie",
              "Het meetmiddel is niet goed genoeg om te keuren"
            ]
          ],
          "why": "Voor keuren telt de tolerantie, voor verbeteren tellen de verschillen tussen onderdelen. Onder 10% is goed, boven 30% niet acceptabel. Vraag dus eerst waar je het meetmiddel voor gebruikt: het kan goed genoeg zijn om te keuren en te grof om een verbetering te zien."
        }
      ],
      "practice": [
        {
          "q": "Je wilt weten of een meetmiddel de verschillen tussen onderdelen uit je proces kan laten zien. Daarvoor laat je een paar mensen dezelfde tien onderdelen meten. Welke onderdelen kies je? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Onderdelen van meerdere dagen",
            "Tien onderdelen uit één uur",
            "Onderdelen uit verschillende partijen",
            "Onderdelen die midden in de tolerantie liggen",
            "Kleine, gewone en grote onderdelen"
          ],
          "answers": [
            "Onderdelen van meerdere dagen",
            "Onderdelen uit verschillende partijen",
            "Kleine, gewone en grote onderdelen"
          ],
          "why": "De fout van het meetmiddel vergelijk je met de verschillen tussen de tien onderdelen. Die moeten dus net zo ver uiteenlopen als in de echte productie. Stuks uit één uur of uit het midden van de tolerantie lijken te veel op elkaar, en dan lijkt elk meetmiddel slecht."
        }
      ],
      "situation": {
        "scene": "Je zit bij een automotive toeleverancier. De klant vindt te grote onderdelen, maar de eigen metingen van de leverancier zeggen dat elk onderdeel binnen spec was. De plantmanager zegt dat de klant verkeerd meet.",
        "ask": "Wat vraag je?",
        "model": "Hebben we ons meetmiddel en dat van de klant op dezelfde onderdelen vergeleken, een correlatiestudie? Wat zeggen onze R&R- en biascontroles, wanneer zijn die gedaan, en met onderdelen over het hele bereik? Meten we op dezelfde plek, bij dezelfde temperatuur en met dezelfde methode als de klant? Als ons meetmiddel 0,01 mm te laag leest, gaan onderdelen vlak bij de bovengrens hier goed en daar fout.",
        "rubric": [
          "Stelt voor dezelfde onderdelen op beide meetmiddelen te meten (correlatie)",
          "Vraagt om de uitkomsten van R&R en bias, niet alleen of het meetmiddel “goedgekeurd” is",
          "Checkt meetmethode, meetplek en temperatuur"
        ]
      },
      "sayIt": "Leg een productiemanager in 60 seconden uit waarom “het meetmiddel is door de R&R gekomen” niet betekent dat de meting klopt.",
      "terms": [
        {
          "term": "Studievariatie",
          "def": "De totale spreiding van de onderdelen in een meetstudie; % van de studievariatie zet de meetspreiding daartegen af."
        },
        {
          "term": "ndc",
          "def": "Aantal onderscheidbare categorieën dat het meetmiddel binnen de processpreiding uit elkaar houdt; minstens 5 is de gangbare eis."
        },
        {
          "term": "Resolutie",
          "def": "De kleinste stap die een meetmiddel kan tonen."
        },
        {
          "term": "Regel van tien",
          "def": "De resolutie van het meetmiddel is hooguit een tiende van de tolerantieband."
        }
      ]
    },
    {
      "id": "eng.spc.attribute",
      "gist": "Ook visuele goed-fout-controles hebben een meetstudie nodig: check of inspecteurs overeenstemmen met zichzelf, elkaar en de expert, en tel ontsnappingen en onterechte afkeur apart.",
      "title": "Visuele inspectie en attributieve overeenstemming",
      "pre": [
        {
          "q": "Getrainde inspecteurs bekijken de hele dag elk onderdeel op een bekend defect. Welk deel van de foute onderdelen vinden ze volgens onderzoek gemiddeld ongeveer?",
          "options": [
            "Ongeveer 95%: een training voor inspecteurs haalt de meeste missers eruit",
            "Ongeveer 99%: de onderdelen komen allemaal langs een inspecteur",
            "Ongeveer 80%: door de dag heen verslapt de aandacht",
            "Ongeveer 50%: kijken is net zo goed als een munt opgooien"
          ],
          "answer": "Ongeveer 80%: door de dag heen verslapt de aandacht",
          "why": "Urenlang hetzelfde bekijken houdt niemand vol: in veel studies glipt ongeveer één op de vijf foute stuks erdoor. Bij vermoeidheid, een snelle lijn of zeldzame defecten zijn het er meer. Reken er dus niet op dat kijken de klant volledig beschermt."
        }
      ],
      "parts": [
        {
          "id": "study",
          "title": "De overeenstemmingsstudie",
          "teach": [
            "Veel controles zijn goed of fout, geen getal: krassen, kleur, bramen (scherpe restrandjes), etiketten, het uiterlijk van een las. Dat zijn attributieve controles, en ook die hebben een meetstudie nodig: een overeenstemmingsanalyse (attribute agreement analysis).\n\nMeestal 30 tot 50 onderdelen, een mix van goede, foute en twijfelgevallen waarvan een expert de status heeft vastgesteld. Elke inspecteur beoordeelt elk onderdeel twee of drie keer, blind en in willekeurige volgorde, zodat niemand een eerder antwoord onthoudt.",
            "De studie stelt drie vragen. Is elke inspecteur het met zichzelf eens (de herhaalbaarheid van die inspecteur)? Zijn de inspecteurs het met elkaar eens? Zijn ze het eens met de expertstandaard?\n\nOvereenstemming wordt vaak uitgedrukt in kappa, een score die corrigeert voor wat je met puur gokken ook zou halen: 1 is perfect, 0 is niet beter dan toeval. AIAG-richtlijn: boven 0,75 goed, onder 0,4 slecht. Negentig procent overeenstemming kan nog steeds een slechte kappa zijn als bijna elk onderdeel goed is."
          ],
          "why": [
            "Oordelen zijn alleen onafhankelijk als de onderdelen blind en in willekeurige volgorde komen, zodat niemand leunt op een eerder antwoord. Onderdelen met een vaste status geven die oordelen iets om mee te vergelijken.",
            "Kappa trekt de overeenstemming af die puur toeval zou geven. Zijn bijna alle onderdelen goed, dan komt zelfs gokken op “goed” vaak overeen, dus een hoog ruw percentage kan slechte echte overeenstemming verbergen."
          ],
          "simpler": [
            "Denk aan een wijnproeverij waar de glazen blind en in willekeurige volgorde worden ingeschonken. Niemand kan terugvallen op een eerder antwoord. Alleen doordat de echte wijnen bekend zijn, zie je wie goed oordeelt.",
            "Denk aan een quiz waarin bijna elk antwoord “ja” is. Wie altijd ja zegt, scoort hoog zonder iets te weten. Kappa haalt die gratis score eraf, zodat alleen echte overeenstemming overblijft."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "errors",
          "model": {
            "id": "eng.spc.attribute.errors",
            "after": 0
          },
          "title": "Ontsnappingen en onterechte afkeur",
          "teach": [
            "Kijk naar beide soorten fouten. Een ontsnapping, op de vloer vaak gewoon escape, is een fout onderdeel dat erdoor komt: het risico van de klant. Een onterechte afkeur (false reject) is een goed onderdeel dat wordt afgekeurd: jouw eigen kosten, in uitval en herstelwerk.\n\nOnder druk schuiven inspecteurs naar één kant. Na een klantklacht stijgen de onterechte afkeuren; aan het eind van een lange dienst de ontsnappingen. Vraag beide getallen apart; één “nauwkeurigheid” verbergt welke kant de fouten op gaan."
          ],
          "why": [
            "Een fout onderdeel dat erdoor komt en een goed onderdeel dat wordt afgekeurd zijn verschillende fouten, met verschillende kosten en andere gedupeerden. Eén nauwkeurigheidscijfer telt ze op en verbergt welke kant de fouten op gaan."
          ],
          "simpler": [
            "Denk aan de beveiligingscontrole op een vliegveld. Gevaarlijke spullen doorlaten is slecht voor de passagiers; onschuldige tassen tegenhouden kost alleen tijd en ergernis. Alles samen “fouten” noemen verbergt welke soort je echt maakt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "eighty",
          "title": "Ook goede inspecteurs missen defecten",
          "teach": [
            "Ook goede mensen missen defecten. Onderzoek naar 100% visuele inspectie meldt vaak dat zo’n 80% van de defecten wordt gevonden, met een brede spreiding van grofweg 70 tot 90%, en minder bij vermoeidheid, zeldzame defecten en snelle lijnen.\n\nEen tweede inspecteur helpt, maar maakt het niet perfect. Daarom is “we hebben 100%-inspectie toegevoegd” een noodmaatregel (containment): een tijdelijke maatregel die de klant beschermt terwijl je de oorzaak zoekt, geen oplossing."
          ],
          "why": [
            "Mensen raken moe, defecten zijn zeldzaam en zeldzame dingen zijn tijdens het scannen makkelijk te missen. Zelfs zorgvuldige inspecteurs missen er dus wat, en een tweede inspecteur vangt maar een deel van de rest."
          ],
          "simpler": [
            "Denk aan het nalezen van een lange bladzijde, regel voor regel. Hoe zorgvuldig je ook bent, typfouten glippen erdoor, en een zeldzame typfout lees je makkelijk voorbij. Nog eens lezen helpt, maar vangt nooit alles."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "samples",
          "title": "Grensmonsters",
          "teach": [
            "Maak het defect beoordeelbaar. Een grensmonster (boundary sample), ook limietmonster genoemd, is een afgesproken fysiek voorbeeld van de grens tussen acceptabel en niet acceptabel. Zorg daarnaast voor goede verlichting, een vaste kijkafstand en kijktijd, en een defectencatalogus met foto’s. Doe daarna de studie opnieuw.\n\nBlijft de overeenstemming laag, dan is de spec zelf vaag: spreek die af met de klant. Scherpe vraag: “Wie heeft deze grensmonsters getekend, en heeft de klant dezelfde?”"
          ],
          "why": [
            "Slechte overeenstemming betekent meestal dat mensen verschillende beelden hebben van waar acceptabel ophoudt. Een fysiek monster en vaste kijkomstandigheden vervangen die eigen beelden door dezelfde referentie."
          ],
          "simpler": [
            "Denk aan de lengtestreep op de muur bij een kermisattractie. Niemand discussieert op het oog over wie lang genoeg is: de streep beslist. Een grensmonster doet dat voor de grens tussen goed en niet goed."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "paint",
          "title": "Voorbeeld: de lakstraat",
          "example": {
            "kind": "faded",
            "text": "Een lakstraat keurt 6% van de panelen af op “sinaasappelhuid”, een hobbelig lakoppervlak zoals de schil van een sinaasappel. Een attributieve studie: 40 panelen, 3 inspecteurs, elk 2 rondes. Elke inspecteur is het bij zo’n 90% van de panelen met zichzelf eens.\n\nMaar ten opzichte van de expert keurt inspecteur A 4 goede panelen af en laat inspecteur C 5 foute door. Productie zegt dat het lakproces het probleem is en wil een nieuwe spuitrobot.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Eerst de meting op orde. A en C hanteren een andere grens: A keurt te veel af (kosten), C laat defecten door (risico voor de klant). Maak grensmonsters in overleg met de klant, leg verlichting en kijkafstand vast, train, en doe de studie opnieuw.\n\nPas daarna is die 6% een echt getal om in het lakproces aan te pakken; een deel verdwijnt misschien vanzelf. Een spuitrobot kopen op een getal dat niemand consistent kan meten, is gokken."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Voordat we aan het lakproces zitten, moeten die drie inspecteurs het eerst eens worden over wat sinaasappelhuid is.”",
      "recall": [
        {
          "q": "Een inspecteur keurt onderdelen goed die volgens de experts fout zijn. Wie heeft er last van die fout?",
          "options": [
            "De leverancier zelf, want hij gooit goede stuks weg",
            "De klant, want foute stuks komen bij hem terecht",
            "Niemand, want de fouten middelen in de tijd uit",
            "De inspecteur, vanwege het extra papierwerk"
          ],
          "answer": "De klant, want foute stuks komen bij hem terecht",
          "why": "Een fout stuk dat door de controle komt, heet een ontsnapping. De klant bouwt het in en merkt het pas later. De omgekeerde fout, een goed stuk afkeuren, kost juist jou geld. Eén van de twee verlagen verhoogt vaak de andere, dus kijk altijd naar beide."
        },
        {
          "q": "Een attributieve overeenstemmingsstudie geeft tussen de inspecteurs een kappa (overeenstemming gecorrigeerd voor toeval, van 0 tot 1) van 0,35. Wat betekent dat?",
          "hint": "Nul betekent niet beter dan gokken en 1 altijd eens. Waar op die schaal zit 0,35, en wat zegt de richtlijn daar?",
          "options": [
            "Uitstekende overeenstemming tussen de inspecteurs",
            "Slecht: nauwelijks meer eens dan toeval",
            "35% van de onderdelen in de studie is fout",
            "De inspecteurs werken 35% sneller dan de norm"
          ],
          "answer": "Slecht: nauwelijks meer eens dan toeval",
          "why": "Twee mensen die een munt opgooien zijn het ook vaak eens. Kappa haalt dat toeval eraf: 0 is niet beter dan de munt, 1 is altijd eens. Onder ongeveer 0,4 geldt als slecht. Spreek eerst af wat goed en fout is, met voorbeelden, en test dan opnieuw."
        },
        {
          "q": "Klanten klaagden over krassen. Nu kijken inspecteurs elk product na. Een maand later vindt de klant er nog steeds een paar. Hoe komt dat, en wat doe je?",
          "options": [
            "De inspecteurs zijn slordig: train ze opnieuw",
            "Inspecteurs missen er altijd wat: pak de oorzaak aan",
            "Eén inspecteur is te weinig: zet er een tweede bij",
            "Een paar krassen is normaal: houd het zo"
          ],
          "answer": "Inspecteurs missen er altijd wat: pak de oorzaak aan",
          "why": "Ook goede inspecteurs missen een deel, in veel studies zo’n 20%, en meer als ze moe zijn. Een tweede helpt, maar maakt het niet perfect. Alles nakijken beschermt de klant dus maar tijdelijk, terwijl jij de oorzaak in het proces zoekt en wegneemt."
        },
        {
          "q": "Inspecteurs keuren dezelfde gelakte panelen. De een keurt krassen af die de ander goedvindt. Wat is de beste eerste stap?",
          "options": [
            "Een tweede inspecteur per ploeg die het eerste oordeel controleert",
            "Voorbeelden van net goed en net fout afspreken, met vast licht",
            "De defectgrens zo aanscherpen dat minder twijfelgevallen erdoor komen",
            "De inspecteurs vervangen door de meest ervaren mensen die er zijn"
          ],
          "answer": "Voorbeelden van net goed en net fout afspreken, met vast licht",
          "why": "Ieder trekt nu zijn eigen grens. Met voorbeelden (grensmonsters) en hetzelfde licht kijkt iedereen naar dezelfde grens. Daarna laat je ze opnieuw keuren om te zien of het hielp. Een extra of ervarener inspecteur heeft zonder die voorbeelden ook weer een eigen grens."
        },
        {
          "q": "Je wilt weten of inspecteurs die onderdelen goed- of afkeuren het met elkaar en met een expert eens zijn. In welke volgorde doe je die overeenstemmingsstudie?",
          "kind": "order",
          "items": [
            "Een expert legt van elk testonderdeel vast of het goed of fout is",
            "Elke inspecteur beoordeelt die onderdelen, zonder het oordeel van de expert te zien",
            "Elke inspecteur beoordeelt ze nog een keer, in een nieuwe volgorde",
            "De oordelen worden vergeleken: tussen de rondes, onderling en met de expert"
          ],
          "why": "Zonder het oordeel van de expert weet je niet wie er gelijk heeft. De inspecteurs mogen het niet zien, anders praten ze het na. De tweede ronde laat zien of iemand het met zichzelf eens is, dus pas daarna kun je alles vergelijken."
        }
      ],
      "practice": [
        {
          "q": "Bij het keuren van onderdelen gebruik je deze begrippen. Wat betekent elk?",
          "kind": "match",
          "pairs": [
            [
              "Ontsnapping",
              "Een fout onderdeel dat erdoor komt: risico voor de klant"
            ],
            [
              "Onterechte afkeur",
              "Een goed onderdeel dat wordt afgekeurd: eigen kosten"
            ],
            [
              "Noodmaatregel",
              "Een tijdelijke maatregel die de klant beschermt"
            ],
            [
              "Grensmonster",
              "Een afgesproken voorbeeld van de grens tussen goed en niet goed"
            ]
          ],
          "why": "De twee fouten vragen om iets anders: een ontsnapping raakt de klant, onterechte afkeur kost jezelf goede stuks. Met een grensmonster ernaast maken inspecteurs beide fouten minder. Een noodmaatregel, zoals alles nakijken, blijft alleen tot de oorzaak weg is."
        }
      ],
      "situation": {
        "scene": "Je zit bij een leverancier van kunststof behuizingen. De klant klaagt over krassen. De kwaliteitsmanager belooft de klant een tweede visuele inspecteur op elke ploeg.",
        "ask": "Wat vraag je?",
        "model": "Hoe goed zijn onze inspecteurs het nu met elkaar en met de standaard van de klant eens: is er een attributieve studie? Hebben we grensmonsters die met de klant zijn afgesproken? Een tweede inspecteur mist nog steeds defecten en is een noodmaatregel, geen oplossing: waar in het proces ontstaan de krassen, en wat houdt ze daar tegen?",
        "rubric": [
          "Vraagt om een attributieve overeenstemmingsstudie of de uitkomsten",
          "Vraagt om grensmonsters die met de klant zijn afgesproken",
          "Ziet extra inspectie als noodmaatregel en vraagt naar de bron van de krassen"
        ]
      },
      "sayIt": "Leg een plantmanager in 60 seconden uit waarom “100%-inspectie” geen 100% van de defecten vangt.",
      "terms": [
        {
          "term": "Overeenstemmingsanalyse",
          "def": "Een studie naar hoe consistent inspecteurs goed of fout beoordelen: met zichzelf, onderling en tegen een expertstandaard."
        },
        {
          "term": "Kappa",
          "def": "Een maat voor overeenstemming die corrigeert voor toeval; boven 0,75 goed, onder 0,4 slecht (AIAG-richtlijn)."
        },
        {
          "term": "Ontsnapping",
          "def": "Een fout onderdeel dat door de controle komt en bij de klant belandt: het risico van de klant."
        },
        {
          "term": "Onterechte afkeur",
          "def": "Een goed onderdeel dat wordt afgekeurd: eigen kosten in uitval, herstelwerk en capaciteit."
        },
        {
          "term": "Noodmaatregel",
          "def": "Een tijdelijke maatregel, zoals extra inspectie, die de klant beschermt terwijl je de oorzaak zoekt en oplost."
        },
        {
          "term": "Grensmonster",
          "def": "Een echt product waarvan is afgesproken dat het nog net goed is, of net niet meer; keurders leggen twijfelgevallen ernaast."
        }
      ]
    },
    {
      "id": "eng.spc.uncertainty",
      "gist": "Een type-1-studie toetst het meetmiddel alleen; bij destructief meten bepaalt de keuze van proefstukken of de studie iets zegt, en Wheeler bekritiseert %GRR.",
      "title": "Type-1-studie, destructief meten en de discussie over %GRR",
      "pre": [
        {
          "q": "Je wilt weten of drie operators hetzelfde meten. Normaal meten ze alle drie een paar keer hetzelfde onderdeel (een gauge R&R). Nu gaat het om een trekproef, en die trekt het onderdeel kapot. Hoe pak je het dan aan?",
          "options": [
            "Geef elke operator eigen proefstukken die bijna gelijk zijn",
            "Laat de drie operators samen hetzelfde proefstuk testen",
            "Laat voortaan één vaste operator de trekproeven doen",
            "Sla de controle over: hier meet de machine, niet de operator"
          ],
          "answer": "Geef elke operator eigen proefstukken die bijna gelijk zijn",
          "why": "Een gebroken proefstuk kun je niet nog eens meten. Daarom krijgt elke operator eigen stukken, bijvoorbeeld uit dezelfde partij, die je als gelijk beschouwt. Dat heet een geneste studie. Met één vaste operator weet je nog steeds niet of de drie verschillen, en ook bij een trekproef kan de een anders inspannen dan de ander."
        }
      ],
      "parts": [
        {
          "id": "type1",
          "title": "De type-1-studie",
          "teach": [
            "Vóór er mensen en onderdelen bij komen, vragen veel Duitse klanten een type-1-studie (Bosch-boekje 10): één operator meet één master 50 keer (minstens 25). Zo check je het meetmiddel alleen.\n\nDaar komen twee indexen uit. Cg vergelijkt de spreiding van de metingen met een deel van de tolerantie, en zegt dus of het meetmiddel goed genoeg herhaalt. Cgk telt ook hoe ver het gemiddelde van de master af zit, en bestraft dus een meetmiddel dat ernaast leest. Bosch wordt meestal gelezen als 1,33 of meer voor allebei; klanten verschillen."
          ],
          "why": [
            "De spreiding van herhaalde metingen op de master laat zien hoe goed het meetmiddel herhaalt, en het gemiddelde waar het zit. Cg gebruikt het eerste, Cgk beide, dus een meetmiddel kan voor de ene slagen en voor de andere zakken."
          ],
          "simpler": [
            "Denk aan een dartspeler die de pijlen steeds op dezelfde kleine plek gooit, maar naast de roos. Die kleine plek toont dat de worp stabiel is, de misser dat het richten niet klopt. Cg kijkt naar de stabiliteit, Cgk ook naar de misser."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "nested",
          "title": "Destructieve proeven",
          "teach": [
            "Destructieve en niet-herhaalbare proeven vragen een andere opzet: trek- en pelproeven, barstdruk, de grootte van een laslens, chemische analyse. In een geneste studie (nested study) krijgt elke operator eigen proefstukken, zo gelijk mogelijk gekozen: opeenvolgende stuks, één materiaalpartij.\n\nHet addertje: echte verschillen tussen proefstukken tellen nu als meetspreiding, dus de uitkomst ziet er slechter uit dan het meetmiddel is. De keuze van de proefstukken bepaalt of de studie iets zegt."
          ],
          "why": [
            "Een gebroken proefstuk kun je niet opnieuw meten, dus elke operator test andere proefstukken. Wat er echt verschilt tussen die proefstukken, belandt dan in de uitkomst alsof het meetmiddel het veroorzaakte."
          ],
          "simpler": [
            "Denk aan het testen hoe hard eieren kraken: elk ei breekt, dus elke tester krijgt eigen eieren. Verschillen de eieren in schaal, dan lijkt dat een verschil tussen de testers, terwijl niemand iets anders deed."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "wheeler",
          "title": "De discussie over %GRR",
          "teach": [
            "Statisticus Donald Wheeler bekritiseert %GRR (“An Honest Gauge R&R Study”). Het is een verhouding van standaardafwijkingen, maar standaardafwijkingen tellen niet op; varianties wel. Bij 30% GRR heeft het meetmiddel maar zo’n 9% van de variantie; de onderdelen nog 91%.\n\nWheeler gebruikt de intraclass-correlatie (intraclass correlation), het deel van de variantie dat van de onderdelen komt, en volgens hem zijn de AIAG-grenzen te streng. De meeste fabrieken houden de AIAG-getallen, omdat het klanthandboek ze eist."
          ],
          "why": [
            "Spreidingen tellen niet op, varianties wel, dus het aandeel variantie van een meetmiddel is de verhouding in het kwadraat. Een meetmiddel op 30% van de spreiding claimt dus ruim minder dan een tiende van de variantie."
          ],
          "simpler": [
            "Denk aan een luid koor met zacht gesis op de achtergrond. Het gesis klinkt als een flink deel van het koor, maar voegt weinig toe aan het totale geluid, omdat luidheid in kwadraten opstapelt. Zo werkt een meetmiddel naast de onderdelen."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "guard",
          "model": {
            "id": "eng.spc.uncertainty.guard",
            "after": 0
          },
          "title": "Onzekerheid en veiligheidsband",
          "teach": [
            "Meetonzekerheid (VDA 5, ISO 22514-7, GUM) telt bronnen als meetmiddel en temperatuur op tot een uitgebreide onzekerheid U (meestal 95% betrouwbaar).\n\nISO 14253-1 legt een veiligheidsband op: aan beide kanten gaat een strook van de spec af, en een meting binnen de rest bewijst dat een onderdeel goed is. Vroeger was die strook standaard U breed. Sinds 2017 geldt 95% zekerheid, en dan is ruim 80% van U meestal genoeg. Met de volle U zit je veiliger: 10,00 ±0,02 mm met U = 0,003 mm wordt 9,983 tot 10,017."
          ],
          "why": [
            "Elke bron van twijfel telt mee in de totale onzekerheid. Om zeker te zijn dat een onderdeel goed is, moet de meting ver genoeg binnen de grens liggen dat de onzekerheid de echte waarde er niet overheen kan duwen."
          ],
          "simpler": [
            "Denk aan een lift met een bordje voor de maximale belasting, terwijl de meter die de lading aangeeft een beetje kan afwijken. Om nooit te zwaar te beladen, stop je iets onder het bordje, ongeveer zoveel als die onzekerheid. Een veiligheidsband doet hetzelfde met een meetgrens."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "expert",
          "title": "Wat een expert afweegt",
          "teach": [
            "Wat een expert afweegt: welke methode het klanthandboek eist (AIAG MSA in het grootste deel van automotive, VDA 5 bij Duitse autobouwers), en wat je doet met stuks binnen de veiligheidsband: afkeuren, opnieuw meten op een beter meetmiddel, of een regel afspreken met de klant. Een beter meetmiddel is vaak goedkoper dan een blijvende veiligheidsband op een krappe tolerantie.\n\nScherpe vraag: “Welke norm eist onze klant, en wat gebeurt er met een stuk dat net binnen de grens meet?”"
          ],
          "why": [
            "Het klanthandboek bepaalt welke methode telt, en een meting binnen de veiligheidsband is werkelijk onbeslist. De echte keuze is dus beter meten, afkeuren of een vooraf afgesproken regel."
          ],
          "simpler": [
            "Denk aan buren die ruziën over waar het hek hoort te staan. Een landmeter kost minder dan jarenlang discussiëren, maar de getekende akte maakt de dienst uit. Zo is beter meten vaak goedkoper dan ruzie over grensgevallen, maar de afspraak met de klant bepaalt wat geldt."
          ],
          "example": {
            "kind": "faded",
            "text": "Een boring van Ø12 ±0,010 mm, tolerantie T = 0,020 mm, gemeten met een luchtmeter (een meetmiddel dat de boring via luchtdruk meet). Type-1-studie op een master van 12,0030 mm: 50 metingen, gemiddelde 12,0042 mm.\n\nCg komt uit op 1,67: de metingen spreiden heel weinig. Het gemiddelde zit 0,0012 mm boven de master. Cgk, die die afwijking ook meetelt, komt uit op 0,67.",
            "ask": "Komt het meetmiddel erdoor, en wat doe je?",
            "reveal": "Cg komt erdoor, Cgk niet: het meetmiddel herhaalt goed maar leest 1,2 µm (duizendsten van een millimeter) te hoog.\n\nCheck het certificaat en de temperatuur van de master, zet het meetmiddel opnieuw op nul op de master en herhaal de type-1-studie. Pas daarna de R&R met de operators; een meetstudie met een meetmiddel dat ernaast zit, meet heel consequent het verkeerde."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Cg is prima, Cgk niet. Hij herhaalt prachtig, hij leest alleen te hoog. Eerst opnieuw nullen, dan pas een R&R.”",
      "recall": [
        {
          "q": "Je meet vijftig keer een ijkstuk waarvan je de maat kent. De score voor hoe dicht de metingen bij elkaar liggen is goed. De score die ook de afstand tot de echte maat meetelt is te laag. Wat zegt dat over het meetmiddel?",
          "options": [
            "Het geeft telkens een heel ander getal",
            "De mensen die ermee meten doen het verschillend",
            "Het geeft bijna steeds hetzelfde, maar zit ernaast",
            "De tolerantie is te krap voor dit meetmiddel"
          ],
          "answer": "Het geeft bijna steeds hetzelfde, maar zit ernaast",
          "why": "Aan uiteenlopen ligt het niet, want de eerste score is goed. Dan blijft over dat alle metingen er even ver naast zitten. Dat kun je meestal bijstellen. De scores heten Cg (alleen spreiding) en Cgk (spreiding en afwijking)."
        },
        {
          "q": "Een rapport zegt: het meetmiddel geeft 30% van de spreiding, gerekend in standaardafwijkingen. Een collega denkt: “Dus 70% komt van de onderdelen.” Maar alleen kwadraten (varianties) tellen op tot 100%. Welk deel komt in kwadraten van de onderdelen?",
          "options": [
            "Zo’n 70%, want samen moeten de delen op 100% uitkomen",
            "Zo’n 45%, want een klein deel wordt in kwadraten groter",
            "Zo’n 90%, want een klein deel wordt in kwadraten kleiner",
            "Zo’n 40%, want het meetmiddel telt in kwadraten dubbel"
          ],
          "answer": "Zo’n 90%, want een klein deel wordt in kwadraten kleiner",
          "why": "Het kwadraat van 0,3 is 0,09. Van het meetmiddel komt dus maar 9%, en van de onderdelen 91%. Bij delen die je gewoon mag optellen, had de collega gelijk. Een meetmiddel met “30%” is dus minder erg dan het klinkt. Toch keuren veel klanten boven 30% af, omdat hun handboek die grens zo stelt."
        },
        {
          "q": "Bij een trekproef breekt elk proefstuk, dus je kunt het maar één keer meten. Elke operator test daarom eigen, bijna gelijke proefstukken. Waarom lijkt het meetmiddel dan vaak slechter dan het is?",
          "options": [
            "Operators zijn minder zorgvuldig met stuks die toch breken",
            "De afwijking van de echte waarde telt zo dubbel mee",
            "De testbank slijt sneller doordat er proefstukken op breken",
            "Verschillen tussen proefstukken tellen mee als meetfout"
          ],
          "answer": "Verschillen tussen proefstukken tellen mee als meetfout",
          "why": "Meet je 510 en daarna 520, dan weet je niet of het proefstuk sterker was of de meting anders uitviel. In deze opzet, een geneste studie, komt alles bij het meetmiddel terecht. Neem daarom proefstukken die zo gelijk mogelijk zijn."
        },
        {
          "q": "Een maat moet tussen 9,960 en 10,040 mm liggen. Elke meting kan er 0,005 mm naast zitten, naar boven of naar beneden. Bij welke meetwaarden weet je dat het onderdeel echt goed is?",
          "options": [
            "9,965 tot 10,035 mm",
            "9,960 tot 10,040 mm",
            "9,955 tot 10,045 mm",
            "9,995 tot 10,005 mm"
          ],
          "answer": "9,965 tot 10,035 mm",
          "why": "Meet je 9,962, dan kan de echte maat 9,957 zijn, en dat is te klein. Daarom haal je aan beide kanten 0,005 mm van de tolerantie af. Die vrije strook heet de veiligheidsband; de norm ISO 14253-1 geeft er regels voor."
        },
        {
          "q": "Omdat elke meting onzeker is, houd je net binnen de tolerantiegrens een strook vrij: de veiligheidsband. Een onderdeel meet precies in die strook. Wat mag je ermee doen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Opnieuw meten op een beter meetmiddel",
            "Leveren en niets zeggen over de veiligheidsband",
            "Het onderdeel afkeuren",
            "Met de klant een regel voor zulke stuks afspreken",
            "De grens op de tekening verruimen"
          ],
          "answers": [
            "Opnieuw meten op een beter meetmiddel",
            "Het onderdeel afkeuren",
            "Met de klant een regel voor zulke stuks afspreken"
          ],
          "why": "In die strook kan het onderdeel goed zijn, maar door de meetfout ook net fout. Een beter meetmiddel geeft meer zekerheid, afkeuren sluit het risico uit, en met een afspraak weet de klant ervan. Stil leveren schuift het risico naar de klant."
        }
      ],
      "practice": [
        {
          "q": "Bij het beoordelen van meetmiddelen en meetonzekerheid kom je deze methoden en hulpmiddelen tegen. Waar gaat elk over?",
          "kind": "match",
          "pairs": [
            [
              "Type-1-studie",
              "Eén persoon meet met het middel steeds hetzelfde referentiestuk"
            ],
            [
              "Geneste studie",
              "Elke operator test eigen, bijna gelijke proefstukken"
            ],
            [
              "Veiligheidsband",
              "Een strook binnen de tolerantiegrens die je vrijhoudt"
            ],
            [
              "VDA 5",
              "De methode voor meetonzekerheid die Duitse autobouwers vragen"
            ]
          ],
          "why": "Begin met de type-1-studie: deugt het meetmiddel alleen niet, dan heeft een studie met mensen geen zin. Genest test je als een proefstuk kapotgaat. De veiligheidsband voorkomt dat een meetfout een fout onderdeel goedkeurt."
        }
      ],
      "situation": {
        "scene": "Je zit bij een leverancier van remslangen. De barstdrukproef (een slang onder druk zetten tot hij barst) zakte voor de gauge R&R met 45%, en de Duitse klant vraagt nu ook een meetonzekerheid volgens VDA 5. De kwaliteitsengineer wil een nieuwe testbank kopen.",
        "ask": "Wat vraag je vóór de aankoop?",
        "model": "Barstdruk is destructief, dus hoe zijn de proefstukken voor de geneste studie gekozen: opeenvolgende slangen uit één partij, of een mix? Verschillen tussen de proefstukken kunnen die 45% opblazen. Wat laat een type-1-achtige check van de druksensor van de bank zien? En wat vraagt VDA 5 van ons: een onzekerheidsbegroting, en dan een veiligheidsband? Pas dan weten we of de bank het probleem is.",
        "rubric": [
          "Zet vraagtekens bij de keuze van de proefstukken in de geneste studie",
          "Scheidt de check van het instrument van het effect van de proefstukken",
          "Vraagt wat de norm van de klant echt eist"
        ]
      },
      "sayIt": "Leg een kwaliteitsmanager in 60 seconden uit waarom 30% GRR niet betekent dat het meetmiddel 30% van wat je ziet opeet.",
      "terms": [
        {
          "term": "Type-1-studie",
          "def": "Type-1 study: één operator meet één master zo’n 50 keer, om het meetmiddel alleen te checken met Cg en Cgk."
        },
        {
          "term": "Cgk",
          "def": "Meetmiddelgeschiktheid die ook de bias meetelt: (0,1 × T − |bias|) / (3 × s); 1,33 of meer is de gangbare eis."
        },
        {
          "term": "Geneste studie",
          "def": "Een meetstudie voor destructieve proeven waarbij elke operator een eigen set bijna gelijke proefstukken meet."
        },
        {
          "term": "Intraclass-correlatie",
          "def": "Het deel van de gemeten variantie dat van de onderdelen komt en niet van de meting; Wheelers maat voor een meetmiddel."
        },
        {
          "term": "Meetonzekerheid",
          "def": "Een begroting van alle foutbronnen samen, uitgedrukt als uitgebreide onzekerheid U, meestal bij zo’n 95% betrouwbaarheid."
        },
        {
          "term": "Veiligheidsband",
          "def": "Guard band: de marge waarmee de spec aan elke kant wordt versmald, met de meetonzekerheid, voordat een meting als bewijs telt."
        }
      ]
    },
    {
      "id": "eng.spc.limits",
      "gist": "Regelgrenzen zijn de stem van het proces, berekend uit de kortetermijnvariatie, niet uit alle data en niet uit de spec.",
      "title": "Waar regelgrenzen vandaan komen",
      "pre": [
        {
          "q": "Een fabriek berekent de grenzen van een regelkaart uit de spreiding van alle metingen van vorige maand. Halverwege die maand verschoof het proces. Wat gebeurt er met de grenzen?",
          "options": [
            "Ze worden te smal en geven loos alarm",
            "Ze blijven goed, want er zijn genoeg metingen",
            "Ze worden te smal en verbergen de verschuiving",
            "Ze worden te breed en verbergen de verschuiving"
          ],
          "answer": "Ze worden te breed en verbergen de verschuiving",
          "why": "De metingen van voor en na de verschuiving liggen uit elkaar. Samen lijkt de spreiding dus groter dan het proces echt heeft, en dan worden de grenzen te breed. De verandering die ze moeten laten zien, valt er zo binnen."
        }
      ],
      "parts": [
        {
          "id": "voice",
          "title": "De stem van het proces",
          "teach": [
            "Een regelkaart zet een uitkomst in de tijd uit met een middellijn en twee regelgrenzen. De grenzen zijn de stem van het proces (voice of the process): wat dit proces uit zichzelf doet, berekend uit zijn eigen data. Ze zijn niet de spec, de stem van de klant.\n\nW. Edwards Deming noemde twee fouten. Fout 1: reageren op gewone ruis alsof er iets veranderd is. Fout 2: een echte verandering missen. Elke grens is een afweging tussen die twee.",
            "Walter Shewhart koos in de jaren twintig bij Bell Labs voor driesigmagrenzen (Economic Control of Quality of Manufactured Product, 1931) als economisch compromis: breed genoeg dat een stabiel proces er zelden overheen gaat, zo’n 3 punten op 1.000 bij normale data, smal genoeg om echte veranderingen te vangen.\n\nHij bedoelde het als praktische regel, niet als exacte kans. Wheeler benadrukt dat het voor de meeste vormen van data goed werkt."
          ],
          "why": [
            "Het proces maakt zijn eigen patroon van variatie, wat de klant ook wil, en alleen zijn eigen data kunnen dat beschrijven. Specgrenzen komen uit behoeften, dus ze zeggen niets over wanneer er iets veranderde.",
            "Brede grenzen geven zelden toevallig alarm maar missen kleine veranderingen; smalle grenzen vangen meer maar roepen vaak wolf. Drie sigma is een werkbare balans waarbij een stabiel proces er zelden per ongeluk overheen gaat."
          ],
          "simpler": [
            "Denk aan het gewone weer in een stad. De lijst met temperaturen uit het verleden zegt wat daar gebruikelijk is, en dat staat los van wat het schoolreisje nodig heeft. Koude dagen voor het reisje kunnen voor de stad heel gewoon zijn.",
            "Denk aan de rookmelder in de keuken. Te gevoelig en de melder piept bij brood in de broodrooster, te sloom en de melder slaapt door een brand heen. De grens ligt waar valse alarmen zeldzaam zijn en echte branden toch worden opgemerkt."
          ],
          "ask": [
            "r0",
            "r3"
          ]
        },
        {
          "id": "short",
          "model": {
            "id": "eng.spc.limits.short",
            "after": 0
          },
          "title": "Kortetermijnvariatie",
          "teach": [
            "De belangrijkste keuze is welke sigma. Grenzen komen uit de kortetermijnvariatie: de spreiding binnen subgroepen, of tussen opeenvolgende waarden. Niet uit de standaardafwijking van alle data, want daar zitten de verschuivingen en het verloop al in die je wilt vinden.\n\nVoor één waarde tegelijk gebruikt de I-MR-kaart (individuele waarden en bewegend bereik, ook XmR genoemd) het bewegend bereik (moving range): het verschil tussen elke waarde en de waarde ervoor, zonder op het teken te letten."
          ],
          "why": [
            "Verschuivingen en verloop vergroten de totale spreiding, dus grenzen op alle data worden verbreed door precies de veranderingen die ze moeten tonen. Opeenvolgende waarden ontstaan onder bijna dezelfde omstandigheden, dus de verschillen tussen buren tonen alleen de gewone ruis."
          ],
          "simpler": [
            "Denk aan de diepte van een rivier, elke dag gemeten. Wil je de gewone dagelijkse rimpeling kennen, vergelijk dan elke dag met de dag ervoor. Neem je het hele seizoen, dan blazen overstromingen en droogte de rimpeling op en verbergen ze echte veranderingen."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "constants",
          "title": "De vaste constanten",
          "teach": [
            "De natuurlijke procesgrenzen (natural process limits) van de kaart met individuele waarden zijn het gemiddelde ± 2,66 × het gemiddelde bewegend bereik. De 2,66 is 3 / 1,128, een vaste tabelconstante. De kaart van het bewegend bereik krijgt een bovengrens van 3,27 × het gemiddelde bewegend bereik.\n\nDat zijn Wheelers getallen voor de XmR-kaart, ook gebruikt voor weekcijfers; de 3,27 staat onafgerond als 3,268."
          ],
          "why": [
            "Een gemiddeld bewegend bereik valt kleiner uit dan de echte spreiding, met een vaste factor die statistici voor paren waarden hebben uitgerekend. De constanten rekenen het gewoon terug naar een driesigmabreedte."
          ],
          "simpler": [
            "Denk aan de koers bij een wisselkantoor. Wat je ziet is de gemiddelde stap tussen buurwaarden; een vaste koers rekent die om naar de breedte die je zoekt. Niemand rekent de koers elke keer opnieuw uit."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "signals",
          "title": "Een signaal lezen",
          "teach": [
            "Een signaal is een punt buiten een grens, of een lange reeks aan één kant van de middellijn (7, 8 of 9 op rij, afhankelijk van de regelset: AIAG, Western Electric of Nelson). Meer regels vangen meer veranderingen maar geven ook meer loos alarm.\n\nMet minder dan zo’n 20 waarden zijn de grenzen voorlopig. Scherpe vraag: “Waar komen deze grenzen vandaan, en uit welke periode?”"
          ],
          "why": [
            "Toeval zet zelden een lange reeks punten aan dezelfde kant van de middellijn, dus zo’n reeks toont dat het centrum verschoof, ook als geen punt een grens raakt. Grenzen op weinig waarden zijn onzeker en blijven daarom voorlopig."
          ],
          "simpler": [
            "Denk aan het opgooien van een munt. Af en toe dezelfde kant is normaal, maar een lange reeks laat je aan de munt twijfelen. Een lange reeks aan dezelfde kant van de middellijn is zo’n reeks."
          ],
          "example": {
            "kind": "worked",
            "text": "Een hardingsoven (een oven voor warmtebehandeling) geeft één hardheidsmeting per batch, in HRC (Rockwell C, een hardheidsschaal). Tien batches: 58, 60, 59, 61, 60, 58, 59, 62, 61, 60. Het gemiddelde is 59,8 HRC.\n\nDe sprongen van batch naar batch zijn klein, gemiddeld zo’n 1,6 HRC. De grenzen van de kaart met individuele waarden lopen dan van ongeveer 55,7 tot 63,9 HRC, en de grens van het bewegend bereik ligt op ongeveer 5,1.\n\nConclusie: geen signaal; deze oven varieert uit zichzelf met zo’n ±4 HRC. Een batch op 56 is geen reden om bij te stellen; een batch op 55 is een signaal om de oorzaak te zoeken. Met maar tien waarden zijn deze grenzen voorlopig."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Die grenzen komen uit het hele jaar, verschuiving en al. Geen wonder dat de kaart nooit iets zegt.”",
      "recall": [
        {
          "q": "Op een regelkaart van een aanhaalmoment valt een meting onder de onderste regelgrens, terwijl het onderdeel nog binnen de spec zit. Hoe lees je dat punt?",
          "options": [
            "Als ruis: het onderdeel zit binnen de spec, dus er hoeft niets te gebeuren",
            "Als signaal: het proces heeft iets gedaan, dus zoek de oorzaak",
            "Als bewijs dat de specgrenzen naar de regelgrenzen moeten worden verplaatst",
            "Als afkeur: het onderdeel moet worden uitgesorteerd en afgekeurd"
          ],
          "answer": "Als signaal: het proces heeft iets gedaan, dus zoek de oorzaak",
          "why": "Een regelgrens laat zien hoe ver metingen normaal uit elkaar liggen. Ligt er een punt buiten, dan is er waarschijnlijk iets veranderd, ook al is dit onderdeel nog goed. Zoek je nu, dan ben je er vaak bij voordat er afkeur komt. Dit stuk hoeft niet weg."
        },
        {
          "q": "Naast een regelkaart van losse metingen houd je een tweede kaart bij, met de sprong tussen elke twee metingen na elkaar. Waar ligt de bovengrens van die tweede kaart, als alleen een ongewoon grote sprong moet opvallen?",
          "options": [
            "Net onder de gemiddelde sprong, zodat je er vroeg bij bent",
            "Ruim drie keer zo hoog als de gemiddelde sprong",
            "Op de gemiddelde sprong zelf, zodat een grotere opvalt",
            "Op de grootste maat die de klant nog goedkeurt"
          ],
          "answer": "Ruim drie keer zo hoog als de gemiddelde sprong",
          "why": "Bijna de helft van de sprongen is groter dan het gemiddelde, dus een grens daar zou steeds loos alarm geven. Statistisch komt de grens uit op 3,27 keer de gemiddelde sprong. De eis van de klant gaat over maten, niet over sprongen."
        },
        {
          "q": "Voor de grenzen van een regelkaart kijk je hoeveel stuks verschillen die vlak na elkaar zijn gemaakt. Waarom gebruik je niet de spreiding van alle metingen van de maand?",
          "options": [
            "Een paar stuks na elkaar zijn makkelijker met de hand uit te rekenen",
            "De eis van de klant gaat over stuks die vlak na elkaar komen",
            "In die maand zitten ook de verschuivingen die je juist wilt zien",
            "Over de hele maand gemeten worden de grenzen veel te smal"
          ],
          "answer": "In die maand zitten ook de verschuivingen die je juist wilt zien",
          "why": "Vlak na elkaar verschillen stuks alleen door toeval, en dat is precies de ruimte die de grenzen moeten geven. Verschoof het proces in die maand, dan is de spreiding over de maand groter. De grenzen worden dan zo breed dat je zo’n verschuiving niet meer ziet."
        },
        {
          "q": "Deming noemde twee fouten bij het reageren op metingen. De eerste: je ziet een verandering die er niet is. De tweede: je mist een verandering die er wel is. Welk gedrag past bij de eerste fout?",
          "options": [
            "Je grijpt in terwijl het proces gewoon wat schommelt",
            "Je wacht met ingrijpen tot de klant over fouten klaagt",
            "Je tekent de grenzen van de klant op de regelkaart",
            "Je past de grenzen telkens aan de laatste punten aan"
          ],
          "answer": "Je grijpt in terwijl het proces gewoon wat schommelt",
          "why": "Metingen schommelen altijd een beetje. Stel je de machine bij terwijl er niets veranderd is, dan maak je het proces onrustiger. Dat is fout 1. Wie nooit reageert maakt fout 2. Regelgrenzen zeggen wanneer reageren zin heeft, en houden de twee in evenwicht."
        },
        {
          "q": "Op een regelkaart zet je steeds een nieuwe meting als punt, om te zien of het proces verandert. Wat op de kaart is een signaal dat er iets veranderd is? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een punt dicht bij de specgrens maar binnen de regelgrenzen",
            "Een punt buiten een regelgrens",
            "Een punt dat de operator vreemd vindt",
            "Het twintigste punt op de kaart",
            "Een lange reeks aan één kant van de middellijn"
          ],
          "answers": [
            "Een punt buiten een regelgrens",
            "Een lange reeks aan één kant van de middellijn"
          ],
          "why": "Bij een proces dat gewoon doorloopt, vallen punten afwisselend boven en onder de middellijn en bijna nooit buiten de regelgrenzen. Gebeurt dat toch, of blijven ze lang aan één kant, dan is er waarschijnlijk iets veranderd. De specgrens komt van de klant en zegt niets over een verandering in het proces."
        }
      ],
      "practice": [
        {
          "q": "Regelkaarten houden een proces in de gaten, met deze begrippen. Wat is elk ervan?",
          "kind": "match",
          "pairs": [
            [
              "I-MR-kaart",
              "Zet steeds één losse meting per keer uit"
            ],
            [
              "Bewegend bereik",
              "Het verschil met de vorige meting"
            ],
            [
              "Natuurlijke procesgrenzen",
              "De ruimte waarin het proces vanzelf schommelt"
            ],
            [
              "Specgrenzen",
              "Wat de klant nog goedkeurt"
            ]
          ],
          "why": "Regelgrenzen komen uit het proces en specgrenzen van de klant. Een proces kan dus heel rustig draaien en toch afkeur maken. Zet ze niet samen op één kaart, want dan gaat iemand op de verkeerde grens reageren."
        }
      ],
      "situation": {
        "scene": "Je zit bij een verpakkingsbedrijf voor levensmiddelen. De procesengineer laat een I-MR-kaart van de sealsterkte zien, met grenzen uit de spec: 18 tot 30 N. Er is nog nooit een punt buiten gevallen.",
        "ask": "Wat vraag of stel je voor?",
        "model": "Dat zijn specgrenzen, de stem van de klant, geen regelgrenzen. Wat doet het proces zelf? Laten we de natuurlijke procesgrenzen uitrekenen uit het gemiddelde bewegend bereik van een stabiele periode. Komen die uit op 22 tot 26 N, dan is een meting van 20 N al een signaal lang voordat de spec wordt bereikt. Welke periode nemen we, en wie reageert op een signaal?",
        "rubric": [
          "Scheidt specgrenzen van regelgrenzen",
          "Stelt grenzen voor uit het bewegend bereik van een stabiele periode",
          "Laat zien dat echte grenzen waarschuwen voordat de spec is bereikt"
        ]
      },
      "sayIt": "Leg een operator in 60 seconden uit waarom regelgrenzen uit het proces komen en niet van de tekening.",
      "terms": [
        {
          "term": "Stem van het proces",
          "def": "Wat een proces uit zichzelf doet, zichtbaar in regelgrenzen uit zijn eigen data; de spec is de stem van de klant."
        },
        {
          "term": "Driesigmagrenzen",
          "def": "Three-sigma limits: Shewharts economische keuze voor regelgrenzen, breed genoeg voor weinig loos alarm, smal genoeg voor echte veranderingen."
        },
        {
          "term": "I-MR-kaart",
          "def": "Regelkaart voor één waarde tegelijk: individuele waarden plus het bewegend bereik tussen opeenvolgende waarden; ook XmR."
        },
        {
          "term": "Bewegend bereik",
          "def": "Het verschil tussen een waarde en de waarde ervoor, zonder op het teken te letten."
        },
        {
          "term": "Natuurlijke procesgrenzen",
          "def": "Het gemiddelde ± 2,66 × het gemiddelde bewegend bereik: de bandbreedte die een stabiel proces uit zichzelf levert."
        }
      ]
    },
    {
      "id": "eng.spc.charts",
      "gist": "Kies de regelkaart naar de soort data, meetwaarde of telling, en maak subgroepen van stuks vlak na elkaar uit één stroom.",
      "title": "De juiste regelkaart kiezen",
      "pre": [
        {
          "q": "Een fabriek meet van elke partij verf één keer hoe dik die is. Er is één partij per dag. Wat zet je op je regelkaart?",
          "options": [
            "Het gemiddelde van vijf partijen (X-gemiddelde en R-kaart)",
            "Het deel dat per maand is afgekeurd (p-kaart)",
            "Elke meting, en het verschil met de vorige (I-MR-kaart)",
            "Het aantal fouten per partij (c-kaart)"
          ],
          "answer": "Elke meting, en het verschil met de vorige (I-MR-kaart)",
          "why": "Er komt maar één getal per dag, dus er is geen groepje om te middelen. Je zet daarom elke uitslag zelf uit, plus het verschil met de vorige. Vijf dagen samennemen kan ook, maar dan zie je een probleem pas na een week."
        }
      ],
      "parts": [
        {
          "id": "data",
          "title": "Kies de kaart op de data",
          "teach": [
            "Kies de kaart op basis van de data. Voor meetwaarden: X-gemiddelde en R (gemiddelden en ranges van subgroepen, hoogste min laagste) bij subgroepen van 2 tot 9 onderdelen die vlak na elkaar zijn gemaakt; X-gemiddelde en S (standaardafwijking in plaats van range) bij ongeveer 10 of meer.\n\nEen I-MR-kaart, individuele waarden en bewegend bereik, zet één waarde tegelijk uit plus de sprong vanaf de vorige: een batchuitslag, een dagelijkse labtest.",
            "Voor tellingen zijn er vier. Een p-kaart zet de fractie afkeur uit en kan omgaan met een wisselende steekproefgrootte. Een np-kaart zet het aantal afgekeurde stuks uit bij een vaste steekproefgrootte.\n\nEen c-kaart zet het aantal defecten per eenheid uit, zoals krassen per paneel, als de eenheden even groot zijn. Een u-kaart zet defecten per eenheid uit als de grootte varieert, zoals defecten per vierkante meter doek."
          ],
          "why": [
            "De kaart moet passen bij hoe de data ontstaat: een meetwaarde varieert op een schaal, een telling komt in hele getallen. Gemiddelden en ranges vragen meerdere stuks die samen zijn gemaakt; een losse waarde heeft zulke buren niet.",
            "Afgekeurde stuks tellen en defecten op een stuk tellen zijn verschillende dingen, en de steekproefgrootte kan wel of niet vast zijn. Elke combinatie verandert de rekensom van de grenzen, vandaar vier telkaarten."
          ],
          "simpler": [
            "Denk aan een bibliotheek. Het gewicht van elk boek meet je, het aantal uitgeleende boeken tel je. Soorten data toon je op een andere manier, en boek voor boek bekijken vraagt een eigen aanpak.",
            "Denk aan het nakijken van tentamens. Je kunt tellen hoeveel studenten zakten, of hoeveel fouten elk werk telt. Zijn de werken even lang, dan vergelijk je de aantallen direct; verschillen ze, dan vergelijk je per pagina."
          ],
          "pictures": [
            {
              "id": "eng.spc.charts.choice",
              "alt": "Tabel: welke regelkaart bij welke data. Subgroepen van 2 tot 9 geven X-gemiddelde en R, 10 of meer X-gemiddelde en S, tellingen een p-, np-, c- of u-kaart."
            }
          ],
          "ask": [
            "r0",
            "r1",
            "c0"
          ]
        },
        {
          "id": "plimits",
          "title": "p-kaartgrenzen en kleine steekproeven",
          "teach": [
            "De grenzen van een p-kaart liggen drie sigma aan weerszijden van de gemiddelde fractie afkeur, dus ze hangen van de steekproefgrootte af: hoe kleiner de steekproef, hoe breder de grenzen. Bij lage afkeurpercentages heb je grote steekproeven nodig: bij 1% afkeur en steekproeven van 50 is de ondergrens nul en de bovengrens zo’n 5,2%, dus blijven zelfs twee foute stuks in één steekproef (4%) binnen de grenzen.\n\nTelkaarten reageren laat. Kun je het kenmerk als getal meten, dan zegt een kaart met meetwaarden meestal meer, en eerder."
          ],
          "why": [
            "Een fractie afkeur uit een kleine steekproef springt heen en weer, omdat elk stuk een groot deel uitmaakt. Bij weinig afkeur zakt de ondergrens onder nul, dus ligt ze op nul en valt één extra fout stuk nauwelijks op."
          ],
          "simpler": [
            "Denk aan het aandeel winnende loten in een kleine doos met loten. Pak je maar een handvol, dan zit er misschien geen winnaar bij of juist veel, puur door geluk. Pas bij grote trekkingen toont het aandeel de echte verhouding, daarom vragen zeldzame fouten grote steekproeven."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "subgroup",
          "title": "Rationele subgroepen",
          "teach": [
            "Een rationele subgroep is een groepje stuks, vlak na elkaar gemaakt, zodat erbinnen alleen gewone oorzaken werken, de dagelijkse achtergrondruis: vijf achter elkaar uit één holte van een matrijs (de uitsparing die één onderdeel vormt), niet vijf verspreid over de dienst.\n\nVier holtes of twee spindels (de draaiende assen die gereedschap of werkstuk vasthouden) in één subgroep blazen de range op en verbergen echte signalen. Scherpe vraag: “Wat zit er in één subgroep, en waarom?”"
          ],
          "why": [
            "Binnen een subgroep hoort alleen gewone ruis te werken, zodat verschillen tussen subgroepen op echte veranderingen wijzen. Stromen mengen zet het verschil tussen stromen in de subgroep, wat de range en de grenzen opblaast."
          ],
          "simpler": [
            "Denk aan appels van dezelfde boom die je samen weegt, tegenover manden uit verschillende boomgaarden die je mengt. Appels van dezelfde boom tonen de normale variatie; gemengde manden tonen de verschillen tussen boomgaarden alsof het ruis is."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "freeze",
          "model": {
            "id": "eng.spc.charts.freeze",
            "after": 0
          },
          "title": "De grenzen vastzetten",
          "teach": [
            "Regelgrenzen komen uit het proces in een stabiele periode, meestal 20 tot 25 subgroepen, en worden daarna vastgezet. Herbereken ze alleen na een bekende, bewuste wijziging, zoals een nieuw gereedschapsontwerp of ander materiaal.\n\nGrenzen die elke week opnieuw worden berekend, schuiven mee met het probleem dat ze moeten laten zien. Teken ook nooit specgrenzen op een X-gemiddelde-kaart: gemiddelden spreiden minder dan losse stuks, dus de kaart oogt veilig terwijl losse stuks buiten tolerantie zijn."
          ],
          "why": [
            "Grenzen moeten een stabiel proces beschrijven, dus een signaal beoordeel je aan een vaste maatstaf. Herberekenen zodra er problemen zijn, verschuift de maatstaf mee met het probleem en het signaal verdwijnt."
          ],
          "simpler": [
            "Denk aan de grenslijn op een sportveld. De lijn blijft liggen terwijl het spel beweegt. Verschuif je de lijn mee met de bal, dan is niets ooit uit. Regelgrenzen moeten op dezelfde manier blijven liggen."
          ],
          "example": {
            "kind": "worked",
            "text": "Een matrijs met 4 holtes (één schot maakt vier onderdelen, één per holte). Elk uur vormt één onderdeel uit elke holte een subgroep van 4 op een X-gemiddelde en R-kaart voor de wanddikte. De R-kaart is breed, de X-kaart geeft nooit een signaal, maar de klant vindt dunne wanden, allemaal uit holte 3.\n\nHoe je het leest: de subgroep mengt vier holtes, dus de range meet het verschil tussen de holtes, niet de kortetermijnruis. Dat blaast de grenzen op en verbergt het verloop van holte 3.\n\nDe oplossing: een kaart per holte, met subgroepen van opeenvolgende onderdelen uit één holte, en het vaste verschil tussen de holtes behandelen als matrijsprobleem dat in de matrijs wordt opgelost."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Je hebt vier holtes in één subgroep. Je R-kaart meet gewoon de matrijs.”",
      "recall": [
        {
          "q": "Elke dag pak je 200 schroeven en tel je hoeveel er fout zijn. Op welke regelkaart zet je dat aantal?",
          "options": [
            "De kaart voor foute stuks in een vaste steekproef (np)",
            "De kaart voor het aantal fouten op één stuk (c)",
            "De kaart voor één gemeten waarde per keer (I-MR)",
            "De kaart voor het gemiddelde van een groepje metingen (X-bar en S)"
          ],
          "answer": "De kaart voor foute stuks in een vaste steekproef (np)",
          "why": "Je keurt een schroef goed of fout, en de steekproef is steeds 200. Dan kun je de aantallen direct vergelijken. Pak je de ene dag 150 en de andere 300, dan heb je het percentage nodig: de p-kaart. Tel je meerdere foutjes op één stuk, dan de c-kaart."
        },
        {
          "q": "Je telt hoeveel krassen er op elk gelakt paneel zitten. Alle panelen zijn even groot. Welke regelkaart past?",
          "options": [
            "p-kaart: het percentage foute stuks in een steekproef",
            "c-kaart: het aantal defecten op stuks van gelijke grootte",
            "X-gemiddelde en R-kaart: het gemiddelde van een groepje metingen",
            "np-kaart: het aantal foute stuks in een vaste steekproef"
          ],
          "answer": "c-kaart: het aantal defecten op stuks van gelijke grootte",
          "why": "Je telt krassen en geen foute panelen: op één paneel kunnen er vijf zitten. Doordat de panelen even groot zijn, mag je die aantallen vergelijken. Bij wisselende grootte reken je om naar krassen per vierkante meter: de u-kaart."
        },
        {
          "q": "Een lijn maakt gemiddeld 1% foute stuks. Je neemt steekproeven van 50 en zet het percentage fout op een regelkaart. In één steekproef zitten 2 foute stuks, dus 4%. Wat zegt de kaart?",
          "options": [
            "Geen signaal: bij 50 stuks kan dit toeval zijn",
            "Een signaal, want 4% is viermaal het gemiddelde",
            "Een signaal, want de ondergrens is nul foute stuks",
            "Een signaal, want de steekproef was te klein"
          ],
          "answer": "Geen signaal: bij 50 stuks kan dit toeval zijn",
          "why": "In zo’n kleine steekproef is één fout stuk al 2%, dus het percentage springt vanzelf. De bovengrens ligt daarom hoog, op ongeveer 5,2%. Wil je bij zeldzame fouten een verandering zien, dan heb je grotere steekproeven nodig."
        },
        {
          "q": "Een machine heeft twee spindels die net iets andere maten maken. Je meet steeds twee stuks, één van elke spindel. De grenzen van je regelkaart komen uit het verschil binnen elk tweetal. Wat gebeurt er met de kaart?",
          "options": [
            "De kaart wordt gevoeliger voor kleine verschuivingen",
            "De grenzen worden te ruim en verbergen verschuivingen",
            "Er verandert niets, want een groepje blijft twee stuks",
            "De middellijn schuift op naar de betere spindel toe"
          ],
          "answer": "De grenzen worden te ruim en verbergen verschuivingen",
          "why": "Elk tweetal bevat het vaste verschil tussen de spindels. De kaart houdt dat voor gewone schommeling en legt de grenzen te ver uit elkaar. Schuift het proces echt op, dan blijft het punt erbinnen. Geef elke spindel daarom een eigen kaart."
        },
        {
          "q": "De grenzen van een regelkaart bereken je uit een periode waarin het proces rustig liep. Daarna zet je ze vast. Wanneer is het goed om ze toch opnieuw te berekenen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Op een vast weekrooster, om de regelgrenzen vers te houden",
            "Na de overstap op een nieuw ontwerp van het gereedschap",
            "Als een punt buiten de grenzen valt",
            "Na de overstap op een ander materiaal",
            "Als de kaart te veel signalen geeft"
          ],
          "answers": [
            "Na de overstap op een nieuw ontwerp van het gereedschap",
            "Na de overstap op een ander materiaal"
          ],
          "why": "Na een bewuste wijziging is het een ander proces, dus horen er nieuwe grenzen bij. Bereken je ze opnieuw omdat er een signaal is, dan passen de grenzen zich aan het probleem aan en zie je het niet meer."
        }
      ],
      "practice": [
        {
          "q": "Soms meet je niets maar tel je: foute stuks, of defecten zoals krassen. Daar zijn vier regelkaarten voor. Wat zet elke kaart uit?",
          "kind": "match",
          "pairs": [
            [
              "p-kaart",
              "Het percentage foute stuks, bij wisselende steekproeven"
            ],
            [
              "np-kaart",
              "Het aantal foute stuks, bij steeds dezelfde steekproef"
            ],
            [
              "c-kaart",
              "Het aantal defecten per stuk, bij even grote stuks"
            ],
            [
              "u-kaart",
              "Het aantal defecten per stuk, omgerekend bij wisselende grootte"
            ]
          ],
          "why": "Tel je foute stuks (p en np) of losse defecten (c en u)? Eén paneel is één fout stuk, maar kan vijf krassen hebben. Verandert de grootte van je steekproef of paneel, dan zijn aantallen niet eerlijk te vergelijken en reken je om: p of u."
        }
      ],
      "situation": {
        "scene": "Je zit bij een verpakkingsklant. De procesengineer wil SPC starten op het dagelijkse afkeurpercentage per lijn. De dagproductie schommelt tussen 8.000 en 20.000 verpakkingen.",
        "ask": "Wat vraag of stel je voor?",
        "model": "Afkeur is een fractie fout bij een wisselende steekproefgrootte, dus een p-kaart, met grenzen die met de dagproductie meebewegen. Tellen we de afkeur elke dag op dezelfde manier? Moeten we splitsen per product of defecttype, omdat een mix van oorzaken in één kaart signalen verbergt? En wie reageert er als een punt buiten de grenzen valt, met welk plan?",
        "rubric": [
          "Kiest een p-kaart omdat de steekproefgrootte varieert",
          "Checkt consistent tellen en overweegt splitsen per product of defect",
          "Vraagt om een reactieplan"
        ]
      },
      "sayIt": "Leg een kwaliteitsmedewerker in 60 seconden uit hoe je kiest tussen een I-MR-kaart, een X-gemiddelde en R-kaart en een p-kaart.",
      "terms": [
        {
          "term": "p-kaart",
          "def": "Kaart voor de fractie afkeur; de grenzen passen zich aan als de steekproefgrootte wisselt."
        },
        {
          "term": "np-kaart",
          "def": "Kaart voor het aantal afgekeurde stuks in een steekproef van vaste grootte."
        },
        {
          "term": "c-kaart",
          "def": "Kaart voor het aantal defecten per eenheid, als elke eenheid even groot is."
        },
        {
          "term": "u-kaart",
          "def": "Kaart voor defecten per eenheid van grootte, als de grootte van de eenheid wisselt."
        },
        {
          "term": "Rationele subgroep",
          "def": "Onderdelen die vlak na elkaar zijn gemaakt, zodat binnen de subgroep alleen gewone oorzaken werken."
        }
      ]
    },
    {
      "id": "eng.spc.smallshift",
      "gist": "Een Shewhart-kaart is traag bij kleine verschuivingen; CUSUM en EWMA hebben geheugen en vangen ze eerder, maar reageren trager op grote sprongen.",
      "title": "Kleine verschuivingen: CUSUM en EWMA",
      "pre": [
        {
          "q": "Een proces schuift een klein stukje op en blijft daar. Op de regelkaart valt daarna maar 2,3% van de punten buiten de grenzen. Hoeveel punten duurt het gemiddeld voordat je het merkt?",
          "options": [
            "Ongeveer 44 punten",
            "Ongeveer 3 punten",
            "Ongeveer 370 punten",
            "Ongeveer 1 punt"
          ],
          "answer": "Ongeveer 44 punten",
          "why": "2,3% is ongeveer 1 op de 44. Bij één meting per uur draai je dus bijna twee dagen door voordat de kaart iets laat zien. Daarom bestaan er kaarten die eerdere punten onthouden: die vinden een kleine verschuiving eerder."
        }
      ],
      "parts": [
        {
          "id": "arl",
          "title": "Waarom Shewhart traag is",
          "teach": [
            "Een Shewhart-kaart beoordeelt elk punt op zich, dus is ze snel bij grote sprongen en traag bij kleine verschuivingen. De ARL (average run length, gemiddelde runlengte) is hoeveel punten het gemiddeld duurt tot een signaal. Na een verschuiving van 1σ heeft een kaart met individuele waarden zo’n 44 punten nodig (Montgomery, Introduction to Statistical Quality Control).\n\nExtra regels helpen, maar geven meer loos alarm. Telt een kleine verschuiving, zoals een vulgewicht op een snelle lijn, gebruik dan een kaart met geheugen."
          ],
          "why": [
            "Een Shewhart-kaart beoordeelt elk punt apart, dus een kleine verschuiving beweegt de punten maar weinig en duwt zelden een punt over een grens. Het duurt dan lang voor het toeval er een buiten brengt."
          ],
          "simpler": [
            "Denk aan een langzaam druppelende kraan. Geen druppel valt op, en toch loopt de emmer vol. Een kaart die losse punten beoordeelt ziet elke druppel als onopvallend; een kaart met geheugen telt de druppels op."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "cusum",
          "model": {
            "id": "eng.spc.smallshift.cusum",
            "after": 0
          },
          "title": "CUSUM telt afwijkingen op",
          "teach": [
            "De CUSUM (cumulatieve som; E. S. Page, 1954) telt afwijkingen van het doel op, elk min een speling k (slack), en geeft een signaal als de som een beslisgrens h passeert. Een meting onder doel plus speling trekt de som omlaag, nooit onder nul.\n\nGangbaar: speling een halve sigma, beslisgrens 4 of 5 sigma. Met 5 sigma geeft een tweezijdige CUSUM bij een stabiel proces zo’n eens per 465 punten loos alarm, terwijl een verschuiving van 1σ in zo’n 10 punten wordt gevangen (ARL-tabellen van Montgomery)."
          ],
          "why": [
            "Kleine afwijkingen boven het doel zijn stuk voor stuk normaal, maar ze houden hetzelfde teken als het gemiddelde is verschoven. Optellen laat ze opstapelen terwijl toevallige ruis wegvalt, tot de som de beslisgrens passeert."
          ],
          "simpler": [
            "Denk aan een spaarpot waarin je het kleine verschil tussen wat je verdient en je budget stopt. Echt te veel uitgeven vult de pot langzaam, terwijl toevallige uitschieters tegen elkaar wegvallen. Is de pot vol genoeg, dan grijp je in."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "ewma",
          "title": "EWMA laat oude waarden vervagen",
          "teach": [
            "De EWMA (exponentially weighted moving average, een exponentieel gewogen voortschrijdend gemiddelde; S. W. Roberts, 1959) zet z = λ × x + (1 − λ) × vorige z uit. De wegingsfactor λ (smoothing constant), meestal 0,05 tot 0,25, bepaalt hoeveel elke nieuwe waarde telt; oude waarden vervagen.\n\nOmdat z middelt, zijn de grenzen smaller: op den duur maar ±1σ bij λ = 0,2. EWMA kan goed tegen data die niet klokvormig is."
          ],
          "why": [
            "Elke uitgezette waarde mengt de nieuwste meting met wat eerder is uitgezet, dus een blijvende verschuiving trekt de lijn steeds dezelfde kant op terwijl losse ruis vervaagt. Het middelen maakt de lijn ook rustiger, dus de grenzen zijn smaller."
          ],
          "simpler": [
            "Denk aan een aandelenkoers die als een vloeiende lijn wordt getoond. De koers van gisteren telt nog mee, maar elke dag minder. Een echte trend buigt de lijn; een wilde dag beweegt de lijn nauwelijks."
          ],
          "ask": [
            "r1",
            "c0"
          ]
        },
        {
          "id": "price",
          "model": {
            "id": "eng.spc.smallshift.price",
            "after": 0
          },
          "title": "De prijs van geheugen",
          "teach": [
            "De prijs. Beide reageren trager op een grote plotselinge sprong dan een Shewhart-kaart, dus veel fabrieken draaien ze naast elkaar. Ze vragen een doelwaarde, een goede schatting van σ, en software. De kaart toont geen ruwe metingen meer, dus operators lezen hem moeilijker.\n\nEen handige extra: als een CUSUM een signaal geeft, schat het laatste punt waar de som nul was wanneer de verschuiving begon. Dat versmalt de zoektocht naar de oorzaak en naar verdachte stuks."
          ],
          "why": [
            "Geheugen werkt twee kanten op: een grote losse sprong wordt over de volgende punten uitgesmeerd, dus je merkt de sprong later. Beide kaarten vragen ook een doelwaarde, een goede schatting van sigma en software voor de rekensom."
          ],
          "simpler": [
            "Denk aan een thermostaat die de kamertemperatuur over het afgelopen uur middelt. Een langzame opwarming merk je vroeg, maar een raam dat even wijd openstaat valt amper op. Geheugen helpt bij langzame veranderingen en vertraagt de reactie op plotselinge."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "choose",
          "title": "Kiezen met getallen",
          "teach": [
            "De procesengineer beslist met getallen: welke verschuiving, in σ, kost geld, en binnen hoeveel punten moeten we die zien? Vergelijk de ARL’s van de opties voordat je kiest.\n\nCUSUM en EWMA zijn gangbaar in de procesindustrie, zoals chemie en voeding, waar verloop langzaam is en elk monster duur. Scherpe vraag: “Welke verschuiving moeten we vangen, en in hoeveel monsters?”"
          ],
          "why": [
            "Hoe snel een kaart een signaal geeft hangt af van de grootte van de verschuiving, dus de keuze volgt uit de verschuiving die geld kost. De gemiddelde runlengtes van de opties vergelijken maakt van die keuze een getal."
          ],
          "simpler": [
            "Denk aan het kiezen van een visnet. Een fijn net vangt kleine vis maar is traag op te halen; een wijd net is snel maar laat kleine vis door. Bepaal welke vis je nodig hebt voor je het net kiest."
          ],
          "example": {
            "kind": "faded",
            "text": "Een vulmachine vult zakken van 500 g; σ is 2 g. Een CUSUM telt op hoeveel elke zak boven het doel zit, min een speling van 1 g. De beslisgrens is 10 g. Negen metingen: 502, 503, 502, 503, 499, 502, 504, 502 en 503 g.\n\nDe som: 1, 3, 4, 6, 4, 5, 8, 9 en 11 g. Ze komt nooit terug op nul. De kaart met individuele waarden, met grenzen van 494 en 506 g, laat niks zien.",
            "ask": "Wat vertelt de CUSUM je, en wat doe je?",
            "reveal": "Bij de negende zak komt de som op 11 g, voorbij de beslisgrens van 10 g: een signaal. Elke losse zak lijkt gewoon, maar bijna allemaal zijn ze iets te zwaar, gemiddeld zo’n 2 g. Dat is een verschuiving van ongeveer 1σ, waar de kaart met individuele waarden gemiddeld zo’n 44 punten voor nodig heeft.\n\nDe som viel nooit terug naar nul, dus de verschuiving was er vanaf de eerste meting of eerder. Check de instelling van de vuller en de dichtheid van het product, en de zakken sinds dat moment op weggegeven product (giveaway, product boven het doel)."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “De Shewhart-kaart is prima voor het grove werk. Voor een verloop van één sigma op de vuller zet je er een CUSUM naast.”",
      "recall": [
        {
          "q": "Een CUSUM-kaart telt op hoe ver metingen boven het doel liggen. Zo groeit de som als een proces te hoog blijft. De som staat nu op 1,2. De volgende meting ligt onder het doel. Wat doet de som?",
          "options": [
            "Die zakt onder nul, want de meting is te laag",
            "Die gaat meteen naar nul, want er ligt een meting onder het doel",
            "Die daalt, maar stopt als ze bij nul komt",
            "Die blijft op 1,2 tot er weer een hoge meting komt"
          ],
          "answer": "Die daalt, maar stopt als ze bij nul komt",
          "why": "De lage meting trekt een stuk van de 1,2 af. De bodem van nul is bewust: anders spaart de kaart lage metingen op, en merkt ze een latere stijging pas als dat tegoed op is. Voor te lage waarden houdt de kaart een tweede som bij."
        },
        {
          "q": "Een EWMA-kaart zet een lopend gemiddelde uit. Een factor bepaalt hoe zwaar de nieuwste meting telt. Je verlaagt die factor van 0,2 naar 0,05. Dan komt er één erg hoge meting. Wat doet de lijn, vergeleken met vroeger?",
          "options": [
            "Ze springt verder omhoog, en zakt daarna sneller terug",
            "Ze springt mee naar die meting, en blijft daar dan staan",
            "Ze blijft vlak, want losse metingen tellen niet meer mee",
            "Ze gaat minder omhoog, en zakt daarna trager terug"
          ],
          "answer": "Ze gaat minder omhoog, en zakt daarna trager terug",
          "why": "De hoge meting telt nu voor 5% mee in plaats van 20%. De lijn wordt dus rustiger, maar onthoudt langer wat er geweest is. Zo zie je een kleine, blijvende verschuiving beter. De prijs: op een grote sprong reageert ze trager."
        },
        {
          "q": "Een gewone regelkaart bekijkt elk punt apart. Een CUSUM- of EWMA-kaart onthoudt ook de punten ervoor. Wanneer is zo’n kaart met geheugen duidelijk beter?",
          "options": [
            "Als één punt opeens ver buiten de grenzen valt",
            "Als de operators de ruwe metingen willen zien",
            "Als er geen doel is en je de spreiding niet kent",
            "Als het proces iets opschuift en daar blijft"
          ],
          "answer": "Als het proces iets opschuift en daar blijft",
          "why": "Eén punt dat iets te hoog ligt valt niet op, maar twintig achter elkaar wel, als je ze optelt. Dat doet een kaart met geheugen. Een grote sprong ziet een gewone kaart meteen, dus daar win je niets."
        },
        {
          "q": "Een fabriek vervangt een gewone regelkaart door een kaart die eerdere punten meetelt (CUSUM of EWMA). Zo ziet ze kleine verschuivingen eerder. Op welke zwakte van de nieuwe kaart moet ze letten?",
          "options": [
            "Ze geeft bij een stabiel proces veel vaker loos alarm",
            "Ze werkt niet als je foute stuks telt in plaats van meet",
            "Ze reageert trager op een grote plotselinge sprong",
            "Ze heeft per keer een groepje van minstens tien stuks nodig"
          ],
          "answer": "Ze reageert trager op een grote plotselinge sprong",
          "why": "Eén extreem punt wordt gedempt door alle gewone punten ervoor. Breekt er een gereedschap, dan slaat een gewone kaart meteen alarm en deze pas later. Daarom laten fabrieken de gewone kaart er vaak naast lopen."
        },
        {
          "q": "Een chemische fabriek werkt met gewone regelkaarten. Een engineer stelt een kaart voor die de afwijkingen van het doel bij elkaar optelt (CUSUM of EWMA). Wat mag het team verwachten? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Operators zien op die kaart de ruwe metingen",
            "Er is een doelwaarde nodig en een schatting van de spreiding",
            "Een grote sprong valt er eerder op dan op de gewone kaart",
            "Een langzaam verloop valt er eerder op dan op de gewone kaart",
            "De kaart werkt niet meer als de metingen niet klokvormig zijn verdeeld"
          ],
          "answers": [
            "Er is een doelwaarde nodig en een schatting van de spreiding",
            "Een langzaam verloop valt er eerder op dan op de gewone kaart"
          ],
          "why": "De kaart telt kleine afwijkingen van het doel op, dus een langzaam verloop valt snel op. Een grote sprong ziet de gewone kaart meestal minstens zo snel. Zonder doel weet je niet waarvan je afwijkt, en zonder de spreiding niet wat veel is. Operators zien een som of gemiddelde, dus de kaart vraagt uitleg."
        }
      ],
      "practice": [
        {
          "q": "Een vulmachine gaat heel langzaam iets te veel vullen. Er zijn regelkaarten die zo’n kleine verandering sneller merken. Wat betekent elk woord daarbij?",
          "kind": "match",
          "pairs": [
            [
              "ARL",
              "Hoeveel punten het gemiddeld duurt tot het alarm afgaat"
            ],
            [
              "CUSUM",
              "Een kaart die de afwijkingen van het doel bij elkaar optelt"
            ],
            [
              "EWMA",
              "Een kaart waarin oude metingen steeds minder meetellen"
            ],
            [
              "Wegingsfactor",
              "Hoe zwaar de nieuwste meting meetelt"
            ]
          ],
          "why": "CUSUM en EWMA onthouden eerdere punten. Veel kleine afwijkingen naar dezelfde kant tellen dan samen op, terwijl een gewone kaart elk punt los bekijkt. Met de ARL vergelijk je kaarten: hoe lager na een verandering, hoe sneller het alarm. Een kleine wegingsfactor geeft een lang geheugen."
        }
      ],
      "situation": {
        "scene": "Je zit bij een zuivelfabriek. Yoghurtbekers worden gemiddeld zo’n 1 g te vol gevuld, wat € 80.000 per jaar aan weggegeven product kost. De Shewhart-kaart op het vulgewicht geeft nooit een signaal. De lijnmanager zegt dat het proces beheerst is, dus dat er niks aan te doen valt.",
        "ask": "Wat vraag of stel je voor?",
        "model": "Een verschuiving van een gram kan ruim onder 1σ zitten, en die vangt een Shewhart-kaart pas na tientallen punten. Wat is σ, en welke verschuiving willen we zien? Een CUSUM of EWMA op dezelfde data laat een kleine blijvende afwijking snel zien. Dan wordt de vraag waarom de vuller hoog loopt: instelling, dichtheid, of een bewuste veiligheidsmarge die iemand heeft toegevoegd.",
        "rubric": [
          "Legt uit waarom een Shewhart-kaart een kleine verschuiving mist",
          "Stelt een CUSUM of EWMA voor, met een doelwaarde en σ",
          "Vraagt naar de oorzaak van de afwijking, ook bewuste marges"
        ]
      },
      "sayIt": "Leg een lijnmanager in 60 seconden uit waarom “geen signalen” niet hetzelfde is als “geen verschuiving”, en wat een CUSUM toevoegt.",
      "terms": [
        {
          "term": "ARL",
          "def": "Average run length: het gemiddelde aantal punten tot een kaart een signaal geeft, bij een stabiel of een verschoven proces."
        },
        {
          "term": "CUSUM",
          "def": "Cumulatieve-somkaart: telt afwijkingen van het doel boven een speling k op en geeft een signaal als de som h passeert."
        },
        {
          "term": "EWMA",
          "def": "Exponentieel gewogen voortschrijdend gemiddelde: elke nieuwe waarde telt met λ, oudere waarden vervagen."
        },
        {
          "term": "Wegingsfactor",
          "def": "Smoothing constant: λ in een EWMA, meestal 0,05 tot 0,25; klein betekent meer geheugen en meer gevoeligheid voor kleine verschuivingen."
        }
      ]
    },
    {
      "id": "eng.spc.shortrun",
      "gist": "Bij kleine series volg je het proces, niet het artikel, bijvoorbeeld met een DNOM-kaart; bij samenhangende automatische data geven gewone grenzen loos alarm.",
      "title": "Kleine series, veel artikelen en automatische data",
      "pre": [
        {
          "q": "Een fabriek maakt 30 verschillende onderdelen op één draaibank, in series van 20 tot 50 stuks. Voor de grenzen van een regelkaart heb je zo’n 20 groepjes van 5 stuks nodig. Waarom werkt een eigen kaart per onderdeel slecht?",
          "hint": "Tel na hoeveel stuks één artikel in één serie levert. Wat heeft een kaart nodig voordat je grenzen kunt berekenen?",
          "options": [
            "De draaibank verandert te veel tussen twee series",
            "Zulke kleine series zijn van zichzelf onstabiel",
            "Operators kunnen zoveel kaarten niet met de hand bijhouden",
            "De serie is al klaar voordat je grenzen kunt berekenen"
          ],
          "answer": "De serie is al klaar voordat je grenzen kunt berekenen",
          "why": "20 groepjes van 5 is 100 stuks, en een serie is er hooguit 50. Je hebt dus nog geen grenzen als de serie al klaar is. De oplossing: zet van elk onderdeel de afwijking van zijn doel op één gezamenlijke kaart."
        }
      ],
      "parts": [
        {
          "id": "dnom",
          "title": "Kleine series en de DNOM-kaart",
          "teach": [
            "Grenzen bepalen vraagt 20 tot 25 subgroepen. Een serie van 40 is weg voordat je ze hebt, en de volgende serie van dat artikel komt pas maanden later. Een kleine serie (short run) is zo’n te kleine serie. Het antwoord: volg het proces, niet het artikel: dezelfde machine en bewerking, over artikelnummers heen.\n\nHet AIAG-handboek SPC (2e editie, 2005) en Montgomery beschrijven de gangbare opties.",
            "De DNOM-kaart (deviation from nominal, afwijking van nominaal) zet elke meting min haar doelwaarde uit: een as van 20 mm, van 35 mm en van 50 mm komen allemaal rond nul uit op één kaart. Markeer elke artikelwissel op de kaart.\n\nDat werkt als de artikelen een vergelijkbare spreiding hebben. Neem het midden van de tolerantie als doel als de tolerantie asymmetrisch is, zoals +0,03/0, anders lijken alle afwijkingen te hoog."
          ],
          "why": [
            "Grenzen vragen veel subgroepen uit één stabiele stroom, en een kleine serie is klaar voor die er zijn. De machine volgen in plaats van het artikel houdt één doorlopende stroom.",
            "Het eigen doel van elk artikel aftrekken brengt elke maat rond nul, dus verschillende artikelen delen één schaal. Dat werkt alleen als ze ongeveer even veel spreiden en het doel het midden is van de band waaromheen ze worden gemaakt."
          ],
          "simpler": [
            "Denk aan een taxibedrijf dat de punctualiteit beoordeelt. De ritten van een klant op zichzelf zeggen weinig, maar de ritten van de hele vloot vormen snel een patroon. De machine volgen in plaats van het artikel verzamelt genoeg.",
            "Denk aan de waterstand in havens, gemeten tegen de eigen normaallijn van elke haven. Trek je die lijn af, dan staan alle havens op dezelfde schaal van boven of onder. Dat is alleen eerlijk als elke normaallijn op de juiste plek ligt."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "zchart",
          "title": "De gestandaardiseerde kaart",
          "teach": [
            "Verschillen de spreidingen, dan deelt een gestandaardiseerde kaart (standardised chart, ook Z-kaart) elke afwijking door de eigen σ van dat artikel: z = (x − doel) / σ artikel. Elk artikel heeft dan grenzen van ±3. Daarvoor heb je per artikel een σ uit de historie nodig, die een bedrijf met kleine series moet opbouwen.\n\nEen andere check is een eerstestukcontrole per serie met een smal venster, maar die test de instelling, niet de stabiliteit van het proces."
          ],
          "why": [
            "Delen door de eigen sigma van elk artikel haalt het verschil in spreiding weg, dus elk artikel krijgt dezelfde grenzen van drie. De prijs is dat je per artikel een betrouwbare sigma nodig hebt."
          ],
          "simpler": [
            "Denk aan zwemmers die worden vergeleken op hoeveel ze hun gebruikelijke tijd verbeteren, in eenheden van hun eigen gebruikelijke variatie. Een sprinter met kleine variatie en een afstandszwemmer met grote variatie worden vergelijkbaar zodra iedereen in eigen eenheden wordt gemeten."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "auto",
          "title": "Automatische data",
          "teach": [
            "Automatische data geeft het omgekeerde probleem: duizenden metingen. Opeenvolgende metingen hangen samen (autocorrelatie: elke waarde lijkt op de vorige), en gewone grenzen geven de hele dag alarm.\n\nOpties: minder vaak bemonsteren, zodat de punten onafhankelijk zijn; of het patroon modelleren en het residu uitzetten (residual), wat overblijft na het model. Waar een regelaar automatisch bijstelt, volg je wat de regelaar doet: een steeds grotere correctie is het signaal."
          ],
          "why": [
            "Als opeenvolgende metingen op elkaar lijken, is een punt niet onafhankelijk van het vorige, dus de kaart ziet patronen die alleen het geheugen van het proces zijn. Minder bemonsteren of een model dat het patroon weghaalt herstelt de onafhankelijkheid."
          ],
          "simpler": [
            "Denk aan de wave in een stadion: elke toeschouwer kopieert de buurman, dus de golf lijkt nieuws maar is gewoon nadoen. Kijk af en toe in plaats van elke seconde en je ziet de echte veranderingen."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "share",
          "title": "Welke artikelen delen een kaart",
          "teach": [
            "Wat de manufacturing engineer afweegt: welke artikelen een kaart mogen delen (zelfde machine, materiaal en bewerking, vergelijkbare maat en spreiding), en of de kosten van SPC opwegen tegen artikelen die twee keer per jaar langskomen.\n\nVoor veel loonbedrijven is een DNOM-kaart per machine plus eerstestukcontroles het verstandige midden. Scherpe vraag: “Welke artikelen delen een spreiding, zodat ze een kaart kunnen delen?”"
          ],
          "why": [
            "Een gedeelde kaart heeft alleen zin als artikelen zich gelijk gedragen op dezelfde machine en hetzelfde materiaal. Daarbuiten moet je de kosten van SPC afwegen tegen wat een zelden gemaakt artikel waard is."
          ],
          "simpler": [
            "Denk aan een gedeeld moestuinbed. Groenten die dezelfde zon en hetzelfde water nodig hebben doen het goed naast elkaar. Meng je dorstige planten met droogteminnaars, dan past de verzorging van het bed bij geen plant."
          ],
          "example": {
            "kind": "faded",
            "text": "Een CNC-draaibank (een computergestuurde draaibank) draait drie artikelen op één DNOM-kaart van de diameter, met de doelen in het midden van de tolerantie. Het gemiddelde bewegend bereik is voor alle drie 0,004 mm, dus de grenzen zijn ongeveer ±0,011 mm.\n\nAfwijkingen in recente series: artikel A +0,002, −0,001, +0,003; artikel B +0,006, +0,008, +0,007; artikel C +0,001, 0,000, +0,002 mm. Artikel B zat ook in de vorige vijf series steeds hoog.",
            "ask": "Mogen deze drie één kaart delen, en wat vertelt artikel B je?",
            "reveal": "Ja: vergelijkbare bewegende bereiken betekenen vergelijkbare spreidingen, dus DNOM is eerlijk. Geen punt valt buiten de grenzen, maar artikel B zit serie na serie zo’n +0,007 mm boven het doel: een reeks aan één kant.\n\nDat wijst op iets wat specifiek is voor B, zoals een gereedschapscorrectie in het programma van B of een andere wisselplaat (insert), niet op de machine. Corrigeer het in het programma van B. Had je nominaal als doel genomen in plaats van het midden van de tolerantie, dan had elk artikel met een asymmetrische tolerantie op B geleken."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “We volgen niet het artikel, we volgen de machine. Dertig artikelnummers, één DNOM-kaart.”",
      "recall": [
        {
          "q": "Op een DNOM-kaart zet je van elke meting de afwijking van een doel uit, zodat meer artikelen op één kaart passen. Een maat is 35,000 +0,030/0 mm. Waarom neem je als doel het midden van de tolerantie en niet 35,000?",
          "options": [
            "Met 35,000 als doel lijken bijna alle afwijkingen te hoog",
            "Zo lijkt de spreiding van het proces kleiner dan ze is",
            "Zo kunnen artikelen met verschillende spreidingen één kaart delen",
            "Zo hoef je de wissels van artikel niet meer op de kaart te markeren"
          ],
          "answer": "Met 35,000 als doel lijken bijna alle afwijkingen te hoog",
          "why": "De maat mag van 35,000 tot 35,030 lopen, dus de machinist mikt op het midden: 35,015. Reken je vanaf 35,000, dan ligt bijna elk punt boven nul, ook als alles goed gaat. De kaart lijkt dan steeds een verschuiving te tonen."
        },
        {
          "q": "Op één regelkaart staan verschillende onderdelen. Van elke meting trek je het doel af en je deelt door sigma, de gewone spreiding van dat onderdeel. Een meting ligt drie sigma boven haar doel. Waar komt ze op de kaart?",
          "options": [
            "Op +3, precies op de bovengrens",
            "Op +1, ruim binnen de grenzen",
            "Op +9, ver buiten de grenzen",
            "Op 0, want het doel gaat eraf"
          ],
          "answer": "Op +3, precies op de bovengrens",
          "why": "Je deelt de afwijking van drie sigma door één sigma, en dat is 3. Zo betekent +3 voor elk onderdeel hetzelfde, ook als het ene veel meer schommelt dan het andere. Daarom kan één kaart met grenzen op +3 en −3 voor alle onderdelen dienen."
        },
        {
          "q": "Een fabriek zet verschillende artikelen op één DNOM-kaart, die alleen de afwijking van elk doel uitzet. Wanneer is die ene kaart niet eerlijk voor alle artikelen?",
          "hint": "Alle artikelen delen op deze kaart dezelfde grenzen. Wat moet dan bij die artikelen ongeveer gelijk zijn?",
          "options": [
            "Als de artikelen duidelijk verschillende spreidingen hebben",
            "Als de artikelen onderling heel verschillende nominale maten hebben",
            "Als de series kleiner zijn dan zo’n 50 stuks",
            "Als de onderdelen op dezelfde machine worden gemaakt"
          ],
          "answer": "Als de artikelen duidelijk verschillende spreidingen hebben",
          "why": "De kaart heeft één stel grenzen voor alle artikelen. Een artikel dat veel schommelt, geeft daar steeds loos alarm, en een rustig artikel kan ver verschuiven zonder dat het opvalt. Deel elke afwijking dan door de gewone spreiding van dat artikel: de gestandaardiseerde kaart."
        },
        {
          "q": "Een sensor meet elke seconde een temperatuur. Elke meting lijkt sterk op de vorige, want zo snel verandert het product niet. Een gewone regelkaart geeft daardoor veel loos alarm. Welke aanpak past?",
          "options": [
            "Vaker meten, en van vijf metingen het gemiddelde tonen",
            "Bredere grenzen kiezen, tot het loos alarm ophoudt",
            "Minder vaak meten, of het verschil met een voorspelling tonen",
            "Minder regels gebruiken, en kleine signalen overslaan"
          ],
          "answer": "Minder vaak meten, of het verschil met een voorspelling tonen",
          "why": "Metingen vlak na elkaar verschillen weinig, dus de kaart krijgt te smalle grenzen. Meet je minder vaak, dan zie je de echte schommeling. Een model kan ook de volgende waarde voorspellen; je zet dan uit wat overblijft, het residu. Vijf metingen vlak na elkaar middelen lost niets op: ze lijken nog steeds op elkaar."
        },
        {
          "q": "Op een DNOM-kaart delen artikelen een kaart: je zet van elk de afwijking van zijn eigen doel uit. Welke artikelen mogen zo’n kaart delen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Gemaakt voor dezelfde klant",
            "Zelfde machine, materiaal en bewerking",
            "Gemaakt in dezelfde week",
            "Vergelijkbare maat en spreiding",
            "Zelfde voorvoegsel in het tekeningnummer"
          ],
          "answers": [
            "Zelfde machine, materiaal en bewerking",
            "Vergelijkbare maat en spreiding"
          ],
          "why": "De kaart heeft één stel grenzen voor alle artikelen. Dat klopt alleen als ze ongeveer evenveel schommelen, en dat doen ze als machine, materiaal, bewerking en maat op elkaar lijken. Klant, week en tekeningnummer zeggen niets over hoeveel een maat schommelt."
        }
      ],
      "practice": [
        {
          "q": "Een werkplaats maakt veel artikelen in kleine aantallen en wil toch regelkaarten gebruiken. Wat betekent elk begrip daarbij?",
          "kind": "match",
          "pairs": [
            [
              "Kleine serie",
              "Een serie die te klein is om grenzen op te baseren"
            ],
            [
              "DNOM-kaart",
              "Elke meting min het eigen doel"
            ],
            [
              "Gestandaardiseerde kaart",
              "De afwijking gedeeld door de sigma van dat artikel"
            ],
            [
              "Residukaart",
              "Het verschil tussen de meting en wat een model voorspelde"
            ]
          ],
          "why": "Eén kleine serie is te kort voor eigen grenzen, dus zet je onderdelen samen op een DNOM-kaart. Schommelt het ene onderdeel veel meer dan het andere, dan deel je ook door sigma. Een residu gebruik je als metingen sterk op de vorige lijken."
        }
      ],
      "situation": {
        "scene": "Je zit bij een precisie-loonbedrijf met 400 actieve artikelnummers, de meeste twee keer per jaar gemaakt. Een grote klant eist “SPC op alle kritieke maten”. De kwaliteitsmanager vreest 400 kaarten die nooit verder komen dan 10 punten.",
        "ask": "Wat stel je voor?",
        "model": "Volg de processen, niet de artikelen: een DNOM-kaart per machine en bewerking, met artikelen van vergelijkbare spreiding samen, en een gestandaardiseerde kaart waar de spreidingen verschillen. Plus een eerstestukcontrole per serie voor de instelling. Kunnen we de klant die aanpak laten zien, met de redenering, in plaats van 400 kaarten? En welke maten zijn voor hen echt kritiek?",
        "rubric": [
          "Stelt voor per proces te volgen met DNOM- of gestandaardiseerde kaarten",
          "Groepeert artikelen op vergelijkbare spreiding",
          "Combineert het met eerstestukcontroles en stemt de aanpak af met de klant"
        ]
      },
      "sayIt": "Leg de eigenaar van een loonbedrijf in 60 seconden uit hoe SPC kan werken als geen enkel artikel meer dan 50 stuks maakt.",
      "terms": [
        {
          "term": "Kleine serie",
          "def": "Short run: een serie te klein voor de 20 tot 25 subgroepen die je voor gewone regelgrenzen nodig hebt."
        },
        {
          "term": "DNOM-kaart",
          "def": "Kaart van de afwijking van nominaal: meting min doel, zodat artikelen met een vergelijkbare spreiding één kaart delen."
        },
        {
          "term": "Gestandaardiseerde kaart",
          "def": "Kaart van (meting − doel) / σ van dat artikel, met grenzen ±3; voor artikelen met verschillende spreidingen."
        },
        {
          "term": "Residu",
          "def": "Wat er van een meting overblijft na aftrek van een model van het patroon; uitgezet als ruwe data samenhangen."
        }
      ]
    },
    {
      "id": "eng.spc.capread",
      "gist": "Nul buiten spec in een kleine steekproef bewijst weinig; lees het capability-rapport met de verwachte ppm, de twee krommes en het histogram erbij.",
      "title": "Een capability-rapport lezen",
      "pre": [
        {
          "q": "Van 125 gemeten onderdelen valt er geen buiten de eisen. Het rapport kijkt ook hoe breed de metingen spreiden, en verwacht daardoor 900 foute stuks per miljoen. Welk getal zegt meer over volgende maand?",
          "options": [
            "De 900 per miljoen, want die gebruikt de hele spreiding",
            "De 0, want dat zijn tenminste echt gemeten onderdelen",
            "Geen van beide, want 125 onderdelen zeggen niets",
            "Allebei evenveel, want ze komen uit dezelfde onderdelen"
          ],
          "answer": "De 900 per miljoen, want die gebruikt de hele spreiding",
          "why": "Met 900 per miljoen verwacht je in 125 stuks nog geen enkele fout, dus die 0 bewijst weinig. De spreiding laat zien hoe dicht de metingen bij de grens komen. De voorspelling klopt alleen als het proces stabiel blijft en de kromme past."
        }
      ],
      "parts": [
        {
          "id": "report",
          "title": "Het rapport en zijn ppm-getallen",
          "teach": [
            "Procesgeschiktheid vergelijkt de processpreiding met de tolerantie. Een capability-rapport uit SPC-software toont een histogram, een staafdiagram van hoe vaak elke maat voorkomt, met de specgrenzen en het doel erin getekend.\n\nDaaroverheen liggen twee gefitte krommes: binnen (within, de kortetermijnspreiding binnen subgroepen) en totaal (overall, alle data). Ernaast: Cp en Cpk (getallen die zeggen hoe goed de spreiding in de tolerantie past) uit de spreiding binnen, Pp en Ppk uit de totale spreiding, en drie ppm-getallen.",
            "Waargenomen ppm (observed) telt de onderdelen in de steekproef die echt buiten spec waren. Met 125 onderdelen bewijst nul buiten spec weinig. De regel van drie (rule of three): bij nul fouten in n onderdelen ligt het echte percentage met 95% betrouwbaarheid onder zo’n 3 / n (Hanley en Lippman-Hand, 1983). Voor 125 onderdelen is dat 2,4%, of 24.000 ppm.\n\nVerwachte ppm (expected) komt uit de gefitte kromme: wat de spreiding voorspelt voorbij de grenzen. Die is maar zo goed als de kromme en de stabiliteit."
          ],
          "why": [
            "Procesgeschiktheid is één beeld uit meerdere onderdelen: de data, twee gefitte krommes en de grenzen. Elk onderdeel beantwoordt een andere vraag, dus geen enkel getal zegt alles.",
            "Een kleine steekproef kan geen enkel fout stuk tonen terwijl het echte percentage nog flink is, omdat zeldzame gebeurtenissen nog niet zijn voorgekomen. De gefitte kromme voorspelt de staarten, maar alleen als het proces stabiel is en de kromme past."
          ],
          "simpler": [
            "Denk aan de kaart aan het voeteneinde van een ziekenhuisbed: een curve voor de temperatuur, een band voor wat normaal is en wat getallen. Je leest de curve, de band en de getallen samen, nooit apart.",
            "Denk aan een nachtwaker die in een rustige straat weken lang geen inbraak zag. Rustige weken bewijzen weinig over de volgende maand; het gebruikelijke misdaadcijfer van de buurt zegt meer."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "curves",
          "title": "Krommes en histogramvormen",
          "teach": [
            "Vergelijk de twee krommes. Is de totale kromme veel breder dan de kromme binnen, dan beweegt het proces tussen subgroepen: partijen, omstellingen, ploegen.\n\nLees ook de vorm van het histogram: twee bulten (twee stromen gemengd), een klif bij een specgrens met niks erachter (foute stuks eruit gesorteerd vóór het meten), of een kam met gaten (het meetmiddel rondt af in grove stappen)."
          ],
          "why": [
            "Echte procesdata laten kenmerkende vormen na. Een brede totale kromme, twee bulten, een klif of een kam volgen elk uit een specifieke oorzaak, dus de vorm wijst direct aan waar je moet zoeken."
          ],
          "simpler": [
            "Denk aan sporen in het zand. Verschillende reeksen voetafdrukken betekenen verschillende lopers, een rand waar de afdrukken abrupt stoppen betekent dat iemand de rest wegveegde, en afdrukken met gaten op vaste afstand wijzen op grove stempels."
          ],
          "ask": [
            "r1",
            "r2",
            "r3"
          ]
        },
        {
          "id": "before",
          "title": "Eerst checken, dan geloven",
          "teach": [
            "Check vóór elk getal de vakjes op het rapport: hoeveel onderdelen en subgroepen, over welke periode; de regelkaart ernaast (stabiel?); welke spec en welk doel zijn ingevoerd. Een verkeerde spec in de software is een gewone, pijnlijke fout.\n\nEn het meetmiddel: is de meetfout onderzocht (een gauge R&R)? Een ruizig meetmiddel maakt elke index slechter.",
            "Waar experts over discussiëren: verwachte ppm leunt op de verre staarten van de kromme, het deel van de verdeling waar je de minste data over hebt. Wheeler waarschuwt ervoor om uit 125 onderdelen ppm op drie cijfers te lezen. Zeg liever “Ppk zo’n 1,4, uit 125 onderdelen over drie weken” dan “7 ppm”.\n\nScherpe vraag: “Is dat waargenomen of verwacht, en uit hoeveel onderdelen over welke periode?”"
          ],
          "why": [
            "Een index is zo goed als wat erin ging: de onderdelen, de periode, de ingevoerde spec en het meetmiddel. Elke fout daar loopt rechtstreeks door in alle getallen op het rapport.",
            "Verwachte ppm leunt op de verre staarten, waar de minste data zijn om de kromme te dragen. Een kleine fout in de fit wordt dan een grote fout in ppm."
          ],
          "simpler": [
            "Denk aan de checklist die piloten voor het opstijgen doorlopen. Voordat je de vlucht beoordeelt, controleer je het toestel, de route en de ingevoerde instellingen. Foute instellingen bederven alles wat volgt.",
            "Denk aan het voorspellen van de hoogste golf aan de hand van dagen met kleine golven. Het midden van de zee ken je goed, de zeldzame reuzengolven nauwelijks, dus voorspellingen daar zijn wankel."
          ],
          "example": {
            "kind": "worked",
            "text": "Rapport: spec 10,00 ±0,05 mm, 125 onderdelen in 25 subgroepen van 5 over drie weken. Gemiddelde 10,012 mm, σ binnen 0,010 mm, σ totaal 0,013 mm. Waargenomen: 0 ppm.\n\nDe dichtstbijzijnde grens is 10,05, op 0,038 mm. Dat geeft een Cpk van 1,27 en een Ppk van 0,97. De verwachte totale ppm boven de grens is zo’n 1.700, omdat de grens maar 2,9σ weg ligt. De regel van drie laat tot 24.000 ppm toe, dus “nul buiten spec” past daarbij.\n\nConclusie: niet capabel tegen een Ppk-doel van 1,33, en het verschil tussen binnen en totaal zegt dat het proces beweegt. Volgende stap: zoeken wat er tussen de subgroepen verandert."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Nul afkeur op 125 stuks, prima. Maar verwacht totaal zegt zo’n 1.700 ppm, en dat gaat de klant zien.”",
      "recall": [
        {
          "q": "Van hetzelfde proces zijn twee steekproeven gemeten: een van 60 onderdelen en een van 600. In allebei zat 0 fout. Wat kun je daarover zeggen?",
          "options": [
            "Allebei bewijzen ze dat het proces geen fouten maakt",
            "Geen van beide bewijst nul, maar 600 zegt meer dan 60",
            "Die van 600 bewijst dat het goed is, die van 60 niet",
            "Ze zeggen evenveel, want het is hetzelfde proces"
          ],
          "answer": "Geen van beide bewijst nul, maar 600 zegt meer dan 60",
          "why": "Nul gevonden is niet nul in werkelijkheid. Volgens de regel van drie ligt het echte percentage met 95% zekerheid onder ongeveer 3 gedeeld door het aantal onderdelen: zo’n 5% bij 60 onderdelen, maar 0,5% bij 600. Een grotere steekproef verlaagt dat plafond, maar nul bewijst een steekproef nooit."
        },
        {
          "q": "Een grafiek laat zien hoe vaak elke maat voorkomt. De staven lopen door tot de bovengrens van de klant en stoppen daar ineens. Wat is de meest waarschijnlijke reden?",
          "hint": "Een natuurlijk proces loopt geleidelijk uit. Komt zo’n rechte wand van het proces, het meten, of iets daartussen?",
          "options": [
            "Het proces zit mooi in het midden van de tolerantie",
            "Het meetmiddel meet in te kleine stappen",
            "De tolerantie is ruimer dan nodig is",
            "Te grote stuks zijn er vóór het meten uitgehaald"
          ],
          "answer": "Te grote stuks zijn er vóór het meten uitgehaald",
          "why": "Een proces weet niet waar de grens ligt: maten lopen langzaam af, met steeds minder stuks verderop. Stopt het precies bij de grens, dan heeft iemand de rest eruit gehaald. Reken met zulke data geen capability uit, want die toont een beter proces dan je hebt."
        },
        {
          "q": "Het histogram lijkt op een kam: metingen alleen op 10,00, 10,01, 10,02 mm enzovoort, met lege staven ertussen. Waar wijst dat op?",
          "hint": "De onderdelen zelf kunnen elke tussenliggende maat hebben. Kijk dus naar wat er tussen onderdeel en getal zit.",
          "options": [
            "Twee processtromen zijn gemengd",
            "Slijtage verschuift het gemiddelde langzaam",
            "Het meetmiddel rondt grof af",
            "De onderdelen zijn op verschillende dagen gemaakt"
          ],
          "answer": "Het meetmiddel rondt grof af",
          "why": "De onderdelen zelf hebben ook maten ertussenin, zoals 10,004 mm. Maar het meetmiddel toont alleen hele honderdsten, dus elke meting springt naar de dichtstbijzijnde stap. Bij twee gemengde stromen zie je eerder twee bulten."
        },
        {
          "q": "Een capability-rapport tekent twee krommes: de kromme binnen, voor de korte termijn, en de kromme totaal, voor alle data. De totale is veel breder. Waar zoek je naar?",
          "options": [
            "Wat er tussen subgroepen verandert: partijen, omstellingen, ploegen",
            "Een meetmiddel dat gemiddeld te hoog leest",
            "Een tolerantie die te ruim is ingevoerd",
            "Onderdelen die per ongeluk twee keer in dezelfde subgroep zijn gemeten"
          ],
          "answer": "Wat er tussen subgroepen verandert: partijen, omstellingen, ploegen",
          "why": "Stuks die vlak na elkaar komen lijken op elkaar; over de hele periode lopen ze veel verder uiteen. Er verandert dus iets in de tussentijd. Leg de tijdstippen naast het logboek en kijk naar partijen, omstellingen en ploegen. Een meter die steeds te hoog leest, verschuift beide krommen maar maakt ze niet breder."
        },
        {
          "q": "Een capability-rapport zegt met een cijfer, zoals een Cpk van 1,5, hoe ruim een proces binnen de eisen past. Wat controleer je voordat je zo’n cijfer gelooft? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Het kleurenschema en het logo van het rapport",
            "Welke eis en welk doel zijn ingevoerd",
            "Of de regelkaart een stabiel proces laat zien",
            "Het merk van de software die het maakte",
            "Hoeveel onderdelen zijn gemeten, en over welke periode"
          ],
          "answers": [
            "Welke eis en welk doel zijn ingevoerd",
            "Of de regelkaart een stabiel proces laat zien",
            "Hoeveel onderdelen zijn gemeten, en over welke periode"
          ],
          "why": "Een mooi cijfer uit een half uur productie zegt weinig over een maand. Springt het proces heen en weer, dan voorspelt het cijfer niets. En met een verkeerd ingevulde grens klopt de hele berekening niet. Merk en kleuren veranderen het cijfer niet."
        }
      ],
      "practice": [
        {
          "q": "Een capability-rapport toont twee soorten ppm (delen per miljoen buiten spec) en twee krommes. Wat laat elk onderdeel zien?",
          "kind": "match",
          "pairs": [
            [
              "Waargenomen ppm",
              "Onderdelen in de steekproef die echt buiten spec waren"
            ],
            [
              "Verwachte ppm",
              "Een voorspelling: het deel van de kromme voorbij de grenzen"
            ],
            [
              "Kromme binnen",
              "De spreiding tussen stuks die vlak na elkaar zijn gemaakt"
            ],
            [
              "Kromme totaal",
              "De spreiding van alle data over de hele periode"
            ]
          ],
          "why": "Ook als je geen fout stuk vond, kan de verwachte ppm hoog zijn: de kromme loopt dan door tot over de grens. Is de kromme totaal veel breder dan de kromme binnen, dan verandert er iets in de loop van de tijd, zoals een partij of instelling."
        }
      ],
      "situation": {
        "scene": "Je zit in een startoverleg bij een leverancier van stuuronderdelen. De kwaliteitsengineer presenteert een capability-rapport: “Nul afkeur op 125 stuks, dus we zijn capabel.” De Ppk op het rapport is 1,05.",
        "ask": "Wat vraag je?",
        "model": "Nul op 125 zegt alleen dat het percentage waarschijnlijk onder de 2,4% ligt. De Ppk van 1,05 op het rapport zegt dat de spreiding bijna de hele tolerantie gebruikt, wat zo’n duizend ppm of meer voorspelt. Over welke periode en uit hoeveel partijen komen deze onderdelen? Is de kaart ernaast stabiel? En waarom is de totale spreiding breder dan de spreiding binnen?",
        "rubric": [
          "Legt uit waarom nul afkeur in een kleine steekproef weinig bewijst",
          "Wijst op de Ppk en de verwachte ppm",
          "Vraagt naar periode, partijen en het verschil tussen spreiding binnen en totaal"
        ]
      },
      "sayIt": "Leg een projectmanager in 60 seconden uit waarom “nul afkeur in de steekproef” niet hetzelfde is als “capabel”.",
      "terms": [
        {
          "term": "Capability-rapport",
          "def": "Uitvoer van software met histogram, gefitte krommes, Cp/Cpk, Pp/Ppk en waargenomen en verwachte ppm."
        },
        {
          "term": "Histogram",
          "def": "Een staafdiagram van hoe vaak elke maat voorkomt; de vorm toont mengen, sorteren of afronden."
        },
        {
          "term": "Waargenomen ppm",
          "def": "Delen per miljoen in de steekproef die echt buiten spec waren."
        },
        {
          "term": "Verwachte ppm",
          "def": "Delen per miljoen buiten spec zoals de gefitte kromme die voorspelt, binnen of totaal."
        },
        {
          "term": "Regel van drie",
          "def": "Bij nul fouten in n onderdelen ligt het echte percentage met 95% betrouwbaarheid onder zo’n 3 / n."
        }
      ]
    },
    {
      "id": "eng.spc.ppk",
      "gist": "Cpk gebruikt de spreiding binnen subgroepen, Ppk de totale; een groot gat is de bevinding, en geschiktheid zegt alleen iets bij een stabiel proces.",
      "title": "Cpk tegen Ppk, en eerst stabiel dan capabel",
      "pre": [
        {
          "q": "Een leverancier meldt Cpk 1,8 en Ppk 0,9 voor hetzelfde proces. Beide zeggen hoe ruim het binnen de eisen past. Cpk kijkt naar stuks vlak na elkaar, Ppk naar alle stuks over de hele periode. Wat zegt het verschil?",
          "options": [
            "Het procesgemiddelde zit te dicht bij de dichtstbijzijnde grens",
            "Het meetmiddel meet zo slecht dat beide cijfers onzin zijn",
            "De eisen zijn zo ruim dat beide cijfers niets meer zeggen",
            "Het proces verschuift: even gaat het goed, op den duur niet"
          ],
          "answer": "Het proces verschuift: even gaat het goed, op den duur niet",
          "why": "Stuks vlak na elkaar lijken sterk op elkaar, maar over de hele periode lopen ze ver uiteen. Er verandert dus iets in de tijd, zoals een partij, instelling of ploeg. Een gemiddelde te dicht bij de grens zou beide cijfers verlagen."
        }
      ],
      "parts": [
        {
          "id": "cpk",
          "title": "Cpk en de kortetermijnsigma",
          "teach": [
            "Cpk is de afstand van het procesgemiddelde tot de dichtstbijzijnde specgrens, gedeeld door 3 sigma (sigma, σ, is de standaardafwijking: hoe breed het proces spreidt). Ppk deelt dezelfde afstand door een andere sigma.\n\nCpk gebruikt de kortetermijnsigma (within sigma): de spreiding binnen subgroepen, geschat uit de gemiddelde range van de subgroepen met een tabelconstante. Die beschrijft het proces alsof het nooit verschuift."
          ],
          "why": [
            "Binnen één subgroep worden de onderdelen vrijwel tegelijk gemaakt, dus de spreiding ervan laat alles weg wat tussen subgroepen beweegt. Cpk daarop gebouwd toont het proces op zijn best, alsof het nooit bewoog."
          ],
          "simpler": [
            "Denk aan het beoordelen van een danser op basis van een stilgehouden pose. Alles ziet er rustig en in balans uit, alsof de danser nooit bewoog. Cpk bekijkt het proces op die bevroren manier."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "ppk",
          "title": "Ppk en het verschil",
          "teach": [
            "Ppk gebruikt de totale sigma (overall sigma): de gewone standaardafwijking van alle data, dus verschuivingen, verloop, omstellingen en materiaalpartijen zitten erin.\n\nEen groot gat tussen Cpk en Ppk betekent dat het proces tussen subgroepen beweegt. Dat gat is zelf de bevinding: zoek naar wat er verandert tussen uren, ploegen of partijen, in plaats van de machine strakker te zetten."
          ],
          "why": [
            "De totale sigma bevat elke verschuiving, omstelling en partij, dus ze is normaal minstens zo groot als de kortetermijnsigma. De omvang van het verschil laat zien hoeveel variatie tussen subgroepen ontstaat."
          ],
          "simpler": [
            "Denk aan een bezorgronde: de snelheid op een vrije weg tegenover de gemiddelde snelheid inclusief files. Het verschil zegt dat de files, niet de bestelbus, de tijd kosten."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "stable",
          "model": {
            "id": "eng.spc.ppk.stable",
            "after": 0
          },
          "title": "Eerst stabiel, dan capabel",
          "teach": [
            "Procesgeschiktheid zegt alleen iets bij een stabiel proces: een proces met alleen gewone oorzaken van variatie, de dagelijkse achtergrondruis, zonder signalen van speciale oorzaken op de regelkaart: punten die laten zien dat er iets specifieks veranderde. Laat de kaart wel speciale oorzaken zien, dan kan volgende maand er heel anders uitzien.\n\nDe volgorde: eerst stabiel maken, dan de geschiktheid meten, dan centrering en spreiding verbeteren. Een geschiktheidsindex op een instabiel proces beschrijft een proces dat al niet meer bestaat."
          ],
          "why": [
            "Een capability-index voorspelt de toekomst uit het verleden, en dat werkt alleen als één stabiel proces het verleden maakte. Met speciale oorzaken aan het werk komt de volgende periode uit een ander proces."
          ],
          "simpler": [
            "Denk aan een vers getapt glas bier. Zolang het schuim nog stijgt en inzakt, zegt kijken hoe vol het glas is weinig. Wacht tot het is bezonken en beoordeel dan pas."
          ],
          "ask": [
            "r2",
            "c1"
          ]
        },
        {
          "id": "targets",
          "title": "Doelen en de ppm-richtlijn",
          "teach": [
            "Gangbare eisen in automotive (AIAG PPAP, het handboek voor onderdeelgoedkeuring; klanten stellen hun eigen eisen): Ppk ≥ 1,67 in de eerste processtudie vóór de start, Cpk ≥ 1,33 in lopende productie. Een machinestudie (alleen de machine, over een korte run) vraagt meestal minstens 50 onderdelen; een processtudie zo’n 100 metingen in 25 subgroepen.\n\nAls ruwe richtlijn bij gecentreerde, normaal verdeelde data: Cpk 1,0 betekent zo’n 2.700 ppm (delen per miljoen) buiten spec, 1,33 zo’n 63 ppm, 1,67 minder dan 1 ppm."
          ],
          "why": [
            "Bij een gecentreerde normale kromme legt de index vast hoeveel sigma er tussen gemiddelde en grens past, en de klokvorm maakt daar een aandeel buiten van. Daarom hoort bij elke indexwaarde een ppm-getal."
          ],
          "simpler": [
            "Denk aan de tabel die voetlengte omzet in schoenmaat. Zo’n grove tabel zet een maat om in een andere waar het je om gaat. De ppm-richtlijn doet dat voor capability en het aandeel foute onderdelen."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "flatter",
          "title": "Getallen zijn makkelijk mooi te maken",
          "teach": [
            "Capability-getallen zijn makkelijk mooi te maken: 30 onderdelen uit één goed uur, “uitschieters” weglaten, één smalle materiaalpartij, een meetmiddel dat afrondt. Statistici waarschuwen ook dat een Cpk van 1,33 uit 30 onderdelen een 95%-betrouwbaarheidsmarge heeft van grofweg ±0,35.\n\nVraag hoeveel onderdelen, over welke periode, hoeveel partijen en omstellingen, en of de data op normaliteit is gecheckt: volgt hij de klokvorm? Een Ppk over een paar weken productie zegt meer dan een Cpk van één ochtend."
          ],
          "why": [
            "Een kleine of uitgezochte steekproef verbergt de variatie die pas over tijd en partijen opduikt. Hoe kleiner de steekproef, hoe breder de onzekerheid van de index zelf."
          ],
          "simpler": [
            "Denk aan het beoordelen van een restaurant op de beste avond, bij perfect licht. Een rustige avond in de keuken zegt weinig over een drukke zaterdag. Een beoordeling over veel avonden is meer waard."
          ],
          "example": {
            "kind": "worked",
            "text": "Het goedkeuringspakket van een leverancier toont Cpk 2,1 op een kritieke diameter, uit 30 opeenvolgende onderdelen van één ochtend. Drie maanden na de start van de serieproductie meet de klant 125 onderdelen verspreid over 5 weken en vindt Ppk 1,05.\n\nHoe je het leest: beide getallen kunnen kloppen. Eén ochtend heeft geen partijwissels, gereedschapsslijtage, omstellingen of temperatuurschommelingen; vijf weken hebben ze allemaal. De 1,05 is de echte prestatie.\n\nVolgende stappen: vraag de regelkaart over die vijf weken om te zien waar de extra variatie vandaan komt, verschuivingen tussen partijen of omstellingen, of verloop door slijtage. Neem dat weg en herhaal de studie over een langere periode met meerdere partijen."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Cpk twee van één ochtend zegt niks. Laat me Ppk zien over vijf weken en drie partijen.”",
      "recall": [
        {
          "q": "Ppk is een cijfer voor wat de klant over langere tijd krijgt: hoe ruim past het proces binnen zijn eisen? Welke standaardafwijking gebruik je daarvoor?",
          "hint": "De klant krijgt niet alleen de stuks van één rustig uur. Welke stuks horen er dus allemaal bij?",
          "options": [
            "Die binnen groepjes stuks die vlak na elkaar zijn gemaakt",
            "Die van alle metingen samen, over de hele periode",
            "De breedte van de tolerantie, gedeeld door zes",
            "Die van het meetmiddel, uit een aparte meetstudie"
          ],
          "answer": "Die van alle metingen samen, over de hele periode",
          "why": "De klant krijgt alle stuks, ook die van na een omstelling of uit een andere partij. Dat verschil zit alleen in de spreiding over de hele periode. Neem je groepjes van vlak na elkaar, dan mis je het: dat doet Cpk."
        },
        {
          "q": "Een as mag 9,70 tot 10,30 mm dik zijn. Gemiddeld is hij 10,10 mm. Het cijfer Cpk zegt hoeveel ruimte er is tot een grens, vergeleken met de spreiding. Met welke afstand reken je?",
          "hint": "Cpk kijkt naar de kant waar het het eerst misgaat. Welke grens is dat bij dit gemiddelde?",
          "options": [
            "0,60 mm, van de ene grens tot de andere",
            "0,40 mm, van het gemiddelde tot de ondergrens",
            "0,20 mm, van het gemiddelde tot de bovengrens",
            "0,10 mm, van het gemiddelde tot het midden"
          ],
          "answer": "0,20 mm, van het gemiddelde tot de bovengrens",
          "why": "De bovengrens is het dichtstbij: 10,30 − 10,10 = 0,20 mm. Daar gaat het als eerste mis als het proces schuift, dus die kant bepaalt het cijfer. Zet je het gemiddelde in het midden, op 10,00, dan stijgt de Cpk zonder dat de spreiding verandert."
        },
        {
          "q": "De regelkaart van een maat geeft meerdere signalen: er verandert steeds iets in het proces. De klant vraagt om een Cpk, een cijfer voor hoe goed het proces binnen de eisen past. Wat doe je eerst?",
          "options": [
            "De Cpk geven, en erbij schrijven dat de kaart signalen gaf",
            "Uitzoeken wat er steeds verandert, en dat wegnemen",
            "De signalen uit de kaart halen, en dan de Cpk uitrekenen",
            "Een maand langer meten, zodat de signalen uitmiddelen"
          ],
          "answer": "Uitzoeken wat er steeds verandert, en dat wegnemen",
          "why": "Een Cpk voorspelt pas iets als het proces morgen hetzelfde doet als vandaag. Een opmerking erbij is eerlijk, maar het cijfer blijft waardeloos. Zonder de signaalpunten lijkt het mooier, terwijl de oorzaak terugkomt. Langer meten geeft meer wisselingen. Vertel de klant dat je het proces eerst rustig maakt."
        },
        {
          "q": "Cpk zegt hoe ruim een proces binnen de eisen past. Bij Cpk 1 vallen zo’n 2.700 stuks per miljoen erbuiten. Met Cpk 1,33 krijgt elke kant één standaardafwijking extra ruimte. Wat doet dat met het aantal foute stuks?",
          "options": [
            "Het blijft rond 2.700, want de spreiding zelf verandert niet",
            "Het zakt naar zo’n 63, want ver van het midden ligt bijna niets",
            "Het zakt naar 0, want zo ver van het midden komt een stuk niet",
            "Het zakt naar 2.030 stuks, want 1,33 is een derde meer dan 1"
          ],
          "answer": "Het zakt naar zo’n 63, want ver van het midden ligt bijna niets",
          "why": "De metingen vormen een klok, en die loopt aan de randen heel snel leeg. Eén standaardafwijking verder ligt er dus bijna niets meer buiten: zo’n 63 per miljoen. Daarom vragen klanten om 1,33: een klein hoger cijfer scheelt veel fouten."
        },
        {
          "q": "Een Cpk van 1,33 uit 120 onderdelen kan er ongeveer 0,18 naast zitten. Pas met vier keer zoveel onderdelen wordt die marge half zo groot. Jouw Cpk van 1,33 komt uit maar 30 onderdelen. Hoe groot is de marge dan?",
          "options": [
            "Ongeveer 1,00",
            "Ongeveer 0,01",
            "Ongeveer 0,05",
            "Ongeveer 0,35"
          ],
          "answer": "Ongeveer 0,35",
          "why": "Een kwart van de onderdelen geeft een dubbele marge: grofweg 0,35. De echte Cpk ligt dan ergens tussen 1,0 en 1,7, dus van matig tot uitstekend. Vraag bij een Cpk daarom hoeveel onderdelen er gemeten zijn."
        }
      ],
      "practice": [
        {
          "q": "Klanten in de autobranche willen bewijs dat een proces ruim binnen de eisen past. Ppk en Cpk drukken dat uit: hoger is beter. Wat vragen ze meestal in elke situatie?",
          "kind": "match",
          "pairs": [
            [
              "De eerste proef, vóór de start van de productie",
              "Ppk van 1,67 of meer"
            ],
            [
              "Een productie die al een tijd loopt",
              "Cpk van 1,33 of meer"
            ],
            [
              "Een korte test van alleen de machine",
              "Minstens 50 onderdelen achter elkaar"
            ],
            [
              "Een proef van het hele proces, over langere tijd",
              "Zo’n 100 metingen, verspreid over 25 momenten"
            ]
          ],
          "why": "Vóór de start is er weinig ervaring, dus ligt de lat hoger. Een machinetest duurt kort: alleen de machine telt. Een procesproef moet ook ploegen, partijen en omstellingen zien, dus die spreid je over veel momenten."
        },
        {
          "q": "De maten van je proces springen soms onverklaarbaar heen en weer, en er is ook te veel afkeur. In welke volgorde pak je dat aan?",
          "kind": "order",
          "items": [
            "Neem de oorzaken van de sprongen weg, zodat het proces voorspelbaar wordt",
            "Meet hoe ruim dat voorspelbare proces binnen de eisen past",
            "Verschuif het gemiddelde of verklein de spreiding als die ruimte te klein is"
          ],
          "why": "Zolang het proces springt, geldt een meting van vandaag morgen niet meer. Daarom haal je eerst de oorzaken van de sprongen weg. Dan pas zegt de geschiktheid iets, en zie je of je het gemiddelde moet verschuiven of de spreiding moet verkleinen."
        }
      ],
      "situation": {
        "scene": "Je zit bij een leverancier. De klant eist Cpk ≥ 1,33 op 20 kenmerken van een nieuw onderdeel. De kwaliteitsengineer wil vrijdag 30 stuks draaien en maandag de getallen rapporteren.",
        "ask": "Wat vraag of stel je voor?",
        "model": "Zijn deze kenmerken stabiel: hebben we regelkaarten? 30 stuks uit één run laat alleen kortetermijngeschiktheid zien; wat ziet de klant na partijwissels, slijtage en omstellingen? Kunnen we een langere studie plannen met meerdere partijen en omstellingen, en ook Ppk rapporteren? En zijn de meetmiddelen goed genoeg, met een R&R, voor de kenmerken met krappe toleranties?",
        "rubric": [
          "Vraagt eerst naar stabiliteit (regelkaarten) en dan pas naar capability",
          "Wijst erop dat één korte run de capability opblaast; stelt een langere studie met meerdere partijen voor",
          "Checkt het meetsysteem voor de krappe kenmerken"
        ]
      },
      "sayIt": "Leg een inkoopmanager in 60 seconden het verschil uit tussen Cpk en Ppk.",
      "terms": [
        {
          "term": "Cpk",
          "def": "Procesgeschiktheid met de kortetermijnsigma: afstand van het gemiddelde tot de dichtstbijzijnde grens gedeeld door 3 sigma."
        },
        {
          "term": "Ppk",
          "def": "Procesgeschiktheid met de totale sigma van alle data, inclusief verschuivingen en verloop."
        },
        {
          "term": "Kortetermijnsigma",
          "def": "De spreiding binnen subgroepen, geschat uit de gemiddelde range van de subgroepen."
        },
        {
          "term": "Totale sigma",
          "def": "De standaardafwijking van alle data samen, inclusief variatie tussen subgroepen."
        },
        {
          "term": "Stabiel proces",
          "def": "Een proces met alleen gewone oorzaken van variatie, zodat de toekomst voorspelbaar is."
        },
        {
          "term": "Processtudie",
          "def": "Een geschiktheidsstudie over een langere run, meestal zo’n 100 metingen in 25 subgroepen, gerapporteerd als Ppk."
        }
      ]
    },
    {
      "id": "eng.spc.nonnormal",
      "gist": "Capability-formules nemen een normale verdeling aan; bij scheve data zoals slag kijk je eerst naar de kansplot en kies je een passende methode.",
      "title": "Niet-normale data en eenzijdige specs",
      "pre": [
        {
          "q": "Een plaat mag hooguit 0,05 mm krom zijn. De meeste platen zitten vlak bij nul, maar een paar zitten veel hoger. Je berekent met de gewone formule (Cpk) of het proces goed genoeg is. Wat kun je met de uitkomst?",
          "options": [
            "Die klopt, want de formule gebruikt het gemiddelde",
            "Die is te streng, dus je zit aan de veilige kant",
            "Die kan misleiden, want de formule verwacht een klokvorm",
            "Die is bruikbaar, want de meeste platen zitten vlak bij nul"
          ],
          "answer": "Die kan misleiden, want de formule verwacht een klokvorm",
          "why": "De formule doet alsof de metingen een nette klok vormen, met aan beide kanten evenveel uitlopers. Hier zit de lange staart juist aan de kant van de grens. Er vallen dus meestal meer platen buiten dan het cijfer belooft: dat is niet de veilige kant."
        }
      ],
      "parts": [
        {
          "id": "skew",
          "title": "Scheve kenmerken",
          "teach": [
            "Capability-formules en ppm-schattingen gaan uit van een normale verdeling: de symmetrische klokvorm. Veel kenmerken zijn niet normaal. Vlakheid, rondheid, slag (runout: hoeveel een draaiende as slingert), parallelliteit en ruwheid kunnen niet onder nul en hopen zich daar op, met een lange staart naar boven. Dat is een scheve verdeling. Verontreinigingen, lekdebieten en cyclustijden zien er vaak net zo uit."
          ],
          "why": [
            "Een grootheid die niet onder nul kan heeft aan één kant een muur. Waarden stapelen zich tegen die muur op en de zeldzame grote rekken een lange staart uit, wat geen symmetrische klokvorm kan nabootsen."
          ],
          "simpler": [
            "Denk aan wachttijden aan een balie. Ze kunnen nooit onder nul komen, de meesten wachten kort en af en toe wacht iemand heel lang. Een symmetrische klokvorm is daar het verkeerde beeld van."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "oneside",
          "title": "Eenzijdige specs en Cpu",
          "teach": [
            "Die hebben meestal een eenzijdige specificatie: alleen een bovengrens, want minder is altijd beter. Dan telt alleen de bovenste index, Cpu: de afstand van het gemiddelde tot de bovengrens, gedeeld door 3σ.\n\nEen normale kromme op scheve data leggen zit ernaast in de staart, juist het stuk waar het om gaat. Het geschatte aantal ppm boven de grens kan een flinke factor afwijken, naar beide kanten. Software die stilletjes normale data aanneemt, is de gewone valkuil."
          ],
          "why": [
            "Met alleen een bovengrens gaat er aan de lage kant niets verloren, dus telt alleen de afstand tot de bovengrens. Een normale kromme op scheve data zit fout in de staart, en de staart bepaalt de ppm."
          ],
          "simpler": [
            "Denk aan een maximumsnelheid. Alleen te snel rijden geeft problemen; langzaam rijden overtreedt geen regel. Alleen de afstand tot de bovengrens zegt dus hoeveel ruimte je hebt."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "plot",
          "title": "De kansplot",
          "teach": [
            "Eerst kijken. Een kansplot (probability plot) zet de data af tegen de verwachte vorm van een gekozen verdeling; een rechte lijn betekent een goede fit, een lijn die bovenaan afbuigt betekent dat de staart niet doet wat het model verwacht.\n\nEen histogram helpt ook, maar met 30 onderdelen ziet elk histogram er rommelig uit. Vanaf 100 of meer begint het iets te zeggen."
          ],
          "why": [
            "Een kansplot rekt de schaal zo uit dat data uit de gekozen verdeling op een rechte lijn vallen. Elke knik toont precies waar de data zich niet meer gedragen als het model, meestal in de staart."
          ],
          "simpler": [
            "Denk aan een waterpas op een schap. Blijft de luchtbel in het midden, dan ligt het schap recht; drijft de bel naar een uiteinde, dan zie je welke kant laag zit. De plot is de rechte liniaal voor je data."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "fit",
          "title": "Een betere kromme fitten",
          "teach": [
            "Betere opties: fit een verdeling die past, zoals lognormaal of Weibull (vormen met een lange staart), en bereken daarmee de capability. Of gebruik de percentielmethode uit ISO 22514, de norm voor procesgeschiktheid: de spreiding is de afstand tussen het 0,135%- en het 99,865%-punt van de gefitte verdeling, wat bij normale data precies 6σ is.\n\nSoftware doet dit in seconden, maar iemand moet de fit checken. Statistici discussiëren over transformeren (bijvoorbeeld logaritmes nemen) tegenover fitten; allebei is prima als de fit gecheckt is."
          ],
          "why": [
            "Een gefitte verdeling met de juiste staartvorm voorspelt het aandeel voorbij de grens beter dan een normale. De percentielspreiding behoudt de betekenis van zes sigma zonder een klokvorm aan te nemen."
          ],
          "simpler": [
            "Denk aan een kleermaker die het patroon op de klant afstemt in plaats van iedereen in de standaardmaat te persen. Een kromme die bij de data past geeft een eerlijker beeld dan de opgelegde klokvorm."
          ],
          "ask": [
            "r3",
            "c0"
          ]
        },
        {
          "id": "why",
          "model": {
            "id": "eng.spc.nonnormal.why",
            "after": 0
          },
          "title": "Waarom is de data niet normaal?",
          "teach": [
            "Vraag vóór je iets fit waaróm de data niet normaal is. Twee machines of holtes door elkaar, een verschuiving halverwege, data die is afgekapt doordat foute stuks eruit zijn gesorteerd, of een meetmiddel dat in grove stappen afrondt: dat ziet er allemaal ook niet-normaal uit.\n\nDat zijn proces- of meetproblemen, geen keuze van verdeling. Scherpe vraag: “Is dit één proces, of twee door elkaar?”"
          ],
          "why": [
            "Mengsels, verschuivingen, afgekapte data en grove afronding buigen een histogram weg van de klokvorm. Het zijn fouten in proces of meting, dus geen keuze van kromme kan ze herstellen."
          ],
          "simpler": [
            "Denk aan radiozenders die dezelfde frequentie delen. Het gekraak komt niet door de aard van de muziek maar door bronnen die door elkaar lopen. Voordat je de ontvanger bijstelt, zoek je uit of je naar gemengde bronnen luistert."
          ],
          "example": {
            "kind": "faded",
            "text": "Slag op een as: USL 0,040 mm, geen ondergrens. 100 onderdelen: gemiddelde 0,012 mm, σ 0,006 mm, duidelijk scheef naar rechts met een paar onderdelen op 0,030 tot 0,034 mm. De normale berekening geeft een Cpu van 1,56, en het team meldt “capabel”.",
            "ask": "Wat zou jij nu doen?",
            "reveal": "Eerst plotten: een kansplot laat zien dat de normale fit faalt in de bovenste staart, precies waar de grens ligt. Fit een lognormale of Weibull-verdeling en bereken de capability met de percentielmethode; de bovenste staart is zwaarder dan de normale kromme voorspelt, dus de capability valt meestal lager uit.\n\nKijk ook of de staart een eigen oorzaak heeft, zoals één spindel, één opspanning of een klemprobleem. Die oorzaak oplossen is beter dan welke statistiek ook."
          },
          "ask": [
            "r2",
            "c1"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Slag is nooit normaal verdeeld. Laat me eerst de kansplot zien, dan pas een Cpk.”",
      "recall": [
        {
          "q": "De ruwheid van een oppervlak mag hoogstens 1,6 µm zijn; gladder is altijd goed. Je wilt in één cijfer zeggen hoe ruim het proces binnen die eis past. Welk cijfer neem je?",
          "options": [
            "Cp, de afstand tussen twee grenzen gedeeld door zes sigma",
            "Cpk, met nul als verzonnen ondergrens voor de ruwheid",
            "Cpu, de afstand van het gemiddelde tot de bovengrens",
            "Cpm, dat de afstand tot een doel in het midden meetelt"
          ],
          "answer": "Cpu, de afstand van het gemiddelde tot de bovengrens",
          "why": "Er is maar één kant waar het mis kan gaan: boven 1,6. Dus telt alleen de ruimte tussen het gemiddelde en die bovengrens, en die meet Cpu (de u van upper). Cp heeft twee grenzen nodig, en een ondergrens van nul verzinnen straft juist gladde stuks af."
        },
        {
          "q": "Een klokvorm krijg je als een maat net zo goed iets te groot als iets te klein kan uitvallen. Een fabriek volgt vier kenmerken. Welk kenmerk geeft meestal geen klokvorm?",
          "options": [
            "De maat van een as die op een draaibank is gemaakt",
            "Hoeveel een gefreesd oppervlak afwijkt van helemaal vlak",
            "De lengte van een staaf die op maat wordt gezaagd",
            "Hoeveel een gevulde zak weegt, iets meer of minder"
          ],
          "answer": "Hoeveel een gefreesd oppervlak afwijkt van helemaal vlak",
          "why": "Beter dan helemaal vlak bestaat niet, dus die afwijking komt nooit onder nul. De meeste stuks zitten vlak bij nul en een paar ver erboven: een scheve vorm. Een diameter, lengte of gewicht kan naar twee kanten uitvallen."
        },
        {
          "q": "Je zet honderden metingen van één maat in een staafgrafiek (histogram). Je ziet niet één bult, maar twee. Wat is de meest waarschijnlijke verklaring?",
          "hint": "Eén manier van werken geeft meestal één bult. Wat wil je over de herkomst van de delen weten bij twee?",
          "options": [
            "De maat volgt van nature een scheve kromme",
            "Er zijn stuks uit twee bronnen gemengd, zoals twee machines",
            "De tolerantie is te krap voor dit proces",
            "De steekproef is te klein om de echte vorm van de verdeling te tonen"
          ],
          "answer": "Er zijn stuks uit twee bronnen gemengd, zoals twee machines",
          "why": "Eén manier van werken geeft meestal één bult, rond het gemiddelde. Twee bulten betekenen twee gemiddelden, bijvoorbeeld van twee machines of matrijzen. Splits de metingen naar herkomst en kijk of er per groep één bult overblijft."
        },
        {
          "q": "Bij klokvormige data ligt 99,73% van de stuks binnen drie sigma aan weerszijden van het midden. De percentielmethode meet de breedte van het 0,135%-punt tot het 99,865%-punt. Hoe breed is dat bij zulke data?",
          "options": [
            "2σ",
            "4σ",
            "6σ",
            "8σ"
          ],
          "answer": "6σ",
          "why": "Tussen die twee punten zit 99,865 − 0,135 = 99,73% van de stuks. Dat is drie sigma naar links en drie naar rechts, samen zes. Bij scheve data werkt de methode ook, omdat je daar dezelfde punten opzoekt in plaats van met sigma te rekenen."
        },
        {
          "q": "Je kiest een kromme om te voorspellen hoeveel stuks te groot worden. In een controlegrafiek (kansplot) liggen metingen die bij de kromme passen op een rechte lijn. De grootste metingen buigen van de lijn af. Wat zegt dat?",
          "options": [
            "De kromme past niet bij de grootste stuks",
            "De metingen passen goed bij de kromme",
            "Het meetmiddel rondt te grof af",
            "Er zijn te weinig metingen voor een grafiek"
          ],
          "answer": "De kromme past niet bij de grootste stuks",
          "why": "Juist de grootste stuks bepalen hoeveel er buiten de bovengrens vallen. Als de kromme daar niet klopt, is je voorspelling van de afkeur verkeerd, ook al past het midden goed. Kies dan een andere kromme."
        }
      ],
      "practice": [
        {
          "q": "Een reparatie duurt meestal een uur, maar soms een hele dag. Zulke cijfers vormen geen klokkromme. Wat betekent elk begrip dat je dan tegenkomt?",
          "kind": "match",
          "pairs": [
            [
              "Lognormaal of Weibull",
              "Vormen met een lange staart naar één kant"
            ],
            [
              "Percentielmethode",
              "De spreiding nemen tussen het 0,135%-punt en het 99,865%-punt"
            ],
            [
              "Kansplot",
              "Een grafiek waarin een rechte lijn zegt dat de gekozen vorm past"
            ],
            [
              "Eenzijdige specificatie",
              "Er is één grens, bijvoorbeeld een maximum zonder minimum"
            ]
          ],
          "why": "Heeft je data een lange staart, dan voorspelt een klokkromme de afkeur verkeerd. Je kiest een vorm die wel past en controleert dat met een kansplot. Of je neemt de percentielen, want die werken bij elke vorm."
        },
        {
          "q": "De variatie van een proces heeft zelf gewoon de vorm van een klok (normaal verdeeld). Wat kan de meetdata er toch anders uit laten zien? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een krappe tolerantie op het proces",
            "Een verschuiving halverwege de data",
            "Een meetmiddel dat in grove stappen afrondt",
            "Data die is afgekapt doordat foute stuks eruit zijn gesorteerd",
            "Een lange productierun zonder onderbreking"
          ],
          "answers": [
            "Een verschuiving halverwege de data",
            "Een meetmiddel dat in grove stappen afrondt",
            "Data die is afgekapt doordat foute stuks eruit zijn gesorteerd"
          ],
          "why": "Verschuift het proces, dan zie je twee klokken door elkaar. Rondt het meetmiddel grof af, dan krijg je losse staven. Zijn foute stuks eruit gehaald, dan mist er een stuk aan de rand. Een krappe tolerantie is een eis op papier en verandert geen enkele maat."
        }
      ],
      "situation": {
        "scene": "Je zit bij een leverancier van hydraulische ventielen. De lektestuitslagen per ventiel zijn sterk scheef: de meeste ventielen lekken bijna niks, een paar lekken veel. De leverancier rapporteert Cpk 2,0 tegen het maximale lekdebiet.",
        "ask": "Wat vraag je?",
        "model": "Is die Cpk berekend met een normale verdeling? Bij scheve lekdata kan de normale kromme de bovenste staart flink verkeerd inschatten, en daar ligt de grens. Kunnen we een kansplot zien en een capability uit een gefitte verdeling of met de percentielmethode? En wat zit er achter die paar lekkers: een eigen oorzaak, zoals één station dat de zittingen bewerkt of één monteur?",
        "rubric": [
          "Zet vraagtekens bij de normale verdeling voor scheve data",
          "Vraagt om een kansplot en een capability uit een gefitte verdeling of de percentielmethode",
          "Zoekt een eigen oorzaak achter de staart"
        ]
      },
      "sayIt": "Leg een kwaliteitsmanager in 60 seconden uit waarom een Cpk op vlakheid of slag kan misleiden.",
      "terms": [
        {
          "term": "Scheve verdeling",
          "def": "Een ongelijke verdeling met een lange staart aan één kant, typisch voor waarden die op nul begrensd zijn."
        },
        {
          "term": "Eenzijdige specificatie",
          "def": "Een specificatie met alleen een bovengrens (of alleen een ondergrens), zoals een maximale vlakheid."
        },
        {
          "term": "Cpu",
          "def": "Procesgeschiktheid tegen alleen een bovengrens: (USL − gemiddelde) / 3σ."
        },
        {
          "term": "Kansplot",
          "def": "Een grafiek die laat zien of data een gekozen verdeling volgt; een rechte lijn betekent een goede fit."
        },
        {
          "term": "Percentielmethode",
          "def": "Capability uit het 0,135%- en 99,865%-punt van een gefitte verdeling (ISO 22514)."
        }
      ]
    },
    {
      "id": "eng.spc.capspec",
      "gist": "Een capability-eis noemt de kenmerken, de index, de steekproef en periode en het gevolg bij niet halen; een sigmalabel verbergt een afspraak.",
      "title": "Capability-eisen: wat vraag je en wat geloof je",
      "pre": [
        {
          "q": "Een leverancier noemt zijn proces “six sigma”: van het gemiddelde tot de grens is het zes standaardafwijkingen (σ). De afspraak is dat het gemiddelde op lange termijn 1,5σ naar die grens schuift. Hoe ver ligt de grens dan nog?",
          "options": [
            "4,5σ",
            "3σ",
            "6σ",
            "7,5σ"
          ],
          "answer": "4,5σ",
          "why": "6 − 1,5 = 4,5σ. Bij die afstand valt 3,4 per miljoen buiten de grens, het bekende getal uit de reclame. Zonder die verschuiving zou het veel minder zijn. Vraag een leverancier dus of hij de verschuiving gemeten heeft of aanneemt."
        }
      ],
      "parts": [
        {
          "id": "ask",
          "title": "Wat een eis noemt",
          "teach": [
            "Een capability-eis is meer dan een getal. Hij noemt de kenmerken: elk bijzonder kenmerk (special characteristic), aangegeven op de tekening of uit de FMEA (de risicoanalyse) omdat het veiligheid, wetgeving of functie raakt. Hij noemt de index, de minimale steekproef en periode, en wat er gebeurt als het doel niet wordt gehaald.\n\nAIAG PPAP vraagt doorgaans Ppk voor de startstudie en Cpk voor lopende productie. Een kale “Cpk ≥ 1,33” lokt een flatterende studie van één goede ochtend uit."
          ],
          "why": [
            "Een index betekent alleen iets voor bepaalde kenmerken, uit een bepaalde steekproef, over een bepaalde periode. Laat je daar iets open, dan voldoet een flatterende studie aan het getal zonder aan de bedoeling te voldoen."
          ],
          "simpler": [
            "Denk aan een huurcontract. Het noemt het object, de periode, de borg en wat er bij schade gebeurt. Vage contracten nodigen uit tot ruzie, en vage capability-eisen ook."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "sigma",
          "title": "Sigmalabels verbergen een afspraak",
          "teach": [
            "Sigma-niveaus verbergen een afspraak. Motorola nam aan dat het gemiddelde op lange termijn tot 1,5σ verloopt (de 1,5-sigmaverschuiving). Opgegeven niveau min 1,5, gedeeld door 3, geeft ruwweg de Ppk op lange termijn: “six sigma” is zo’n Ppk 1,5, “five sigma” zo’n 1,17.\n\nWheeler en anderen vinden dat die vaste 1,5 geen goede basis heeft: een goed beheerst proces verloopt minder, een onbeheerst proces meer. Vraag om een gemeten Ppk en ppm in plaats van een sigmalabel."
          ],
          "why": [
            "Een sigmaniveau vertaalt pas naar ppm als je aanneemt hoe ver het gemiddelde verloopt. De aangenomen 1,5 sigma is een afspraak, geen meting, dus het label kan gemeten data niet vervangen."
          ],
          "simpler": [
            "Denk aan maatlabels in kleding die per winkel verschillen. De letter verbergt een afspraak. Vraag naar de gemeten borstbreedte in plaats van het label en de vergelijking wordt eerlijk."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "time",
          "title": "Tijdsafhankelijke processen",
          "teach": [
            "Niet elk proces is één klokvorm. Bij gereedschapsslijtage verschuift het gemiddelde bewust binnen elke standtijd (de levensduur van het gereedschap) en springt het terug bij de wissel. ISO 22514-2 beschrijft zo’n proces met een tijdsafhankelijk model (time-dependent model): het sorteert processen naar hoe ligging en spreiding in de tijd veranderen en berekent de capability uit de percentielen van het geheel.\n\nVoor zo’n proces is Ppk of de percentielspreiding het eerlijke getal. Spreek het model vóór de studie af met de klant."
          ],
          "why": [
            "Als het gemiddelde bewust beweegt en terugspringt, beschrijft geen enkele klokvorm het proces. Capability moet dan komen uit de percentielen van het hele patroon over complete standtijden."
          ],
          "simpler": [
            "Denk aan een kaars die opbrandt. De kaars wordt steeds korter, dan vervang je haar en de hoogte springt terug. Een momentopname verbergt die cyclus; je moet kijken over de hele levensduur van de kaars."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "cpm",
          "title": "Cpm: afstand tot het doel",
          "teach": [
            "Cpm, de Taguchi-index, bestraft ook de afstand tot het doel, niet alleen tot de grens: hij deelt de tolerantie door zes keer een spreiding die groeit als het gemiddelde naast het doel zit. Je gebruikt hem waar uit het midden zitten geld kost, ook binnen spec, zoals bij passingen en samenbouw.\n\nVoorbeeld: tolerantie 0,06 mm, σ 0,008 mm, gemiddelde 0,006 mm naast het doel. Het gemiddelde naast het midden verhoogt de effectieve spreiding tot 0,010 mm, dus Cpm is 1,0, terwijl Cp 1,25 is."
          ],
          "why": [
            "Cpm telt de afstand tussen gemiddelde en doel bij de spreiding op. Een gemiddelde naast het midden verlaagt de index dan ook als elk onderdeel binnen spec is, wat past bij de kosten van slechte passingen."
          ],
          "simpler": [
            "Denk aan een wip die iets uit het midden is gebalanceerd. Niemand valt eraf, maar de rit is ruwer. Cpm straft die scheve balans ook als alles binnen de spec blijft."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "manager",
          "model": {
            "id": "eng.spc.capspec.manager",
            "after": 0
          },
          "title": "Wat een manager afweegt",
          "teach": [
            "Wat een manager afweegt: de kosten van 1,67 halen tegen automatische 100%-inspectie; of de klant 1,33 tot 1,67 accepteert met een plan; dat je bij onderdelen die een paar honderd per jaar gemaakt worden geen capability statistisch kunt aantonen, dus een machinestudie en een sterk control plan het moeten doen. Accepteer nooit capability uit gesorteerde data.\n\nScherpe vraag: “Welke index, uit hoeveel onderdelen over welke periode, en wat gebeurt er als we hem missen?”"
          ],
          "why": [
            "Capability kost geld om te halen en om aan te tonen. Bij zelden gemaakte onderdelen zijn de statistieken niet aan te tonen, dus de eis moet worden afgewogen tegen inspectie of een sterk control plan."
          ],
          "simpler": [
            "Denk aan het afzetten van een zelden gebruikte vijver tegenover het betalen van een vaste toezichthouder. Je weegt kosten tegen risico, en voor de rustige vijver kunnen hekken en duidelijke regels genoeg zijn."
          ],
          "example": {
            "kind": "faded",
            "text": "De offerteaanvraag van een klant eist “Cpk ≥ 1,67 op alle 48 maten, uit 30 onderdelen”. Eén ervan is een boring met geplande gereedschapsslijtage: in elke standtijd loopt de diameter omhoog door de tolerantie, dan wordt het gereedschap gewisseld. Tolerantie 0,040 mm, gecentreerd. σ binnen 0,002 mm, σ totaal over meerdere standtijden 0,004 mm.\n\nCp binnen is 3,33. Pp totaal is 1,67.",
            "ask": "Wat stel je de klant voor?",
            "reveal": "Beperk de 48 tot de bijzondere kenmerken en een paar sleutelmaten; de rest gaat naar het control plan zonder capability-eis. Vraag Ppk over meerdere partijen en standtijden in plaats van Cpk uit 30 onderdelen.\n\nVoor de boring: 30 opeenvolgende onderdelen dekken een snippertje van één standtijd en tonen een flatteuze Cp van 3,33. Spreek een tijdsafhankelijk model af, beoordeel op Pp of Ppk over hele standtijden (hier Pp 1,67), en leg de slijtagecompensatie vast."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Cpk op 48 maten uit 30 stuks? Laten we afspreken welke ertoe doen, en die beoordelen op Ppk over echte productie.”",
      "recall": [
        {
          "q": "Alle onderdelen vallen binnen de eisen, maar het gemiddelde ligt ver van het doel. Het cijfer dat alleen naar de spreiding kijkt is goed (Cp 1,50). Het cijfer dat ook de afstand tot het doel telt is laag (Cpm 1,0). Wat leer je daarvan?",
          "hint": "Alles is binnen spec, en toch scoort de ene index lager. Wat ziet die index wel en de andere niet?",
          "options": [
            "Er is te kort gemeten om de 1,50 te kunnen vertrouwen",
            "Het tweede cijfer telt afgekeurde onderdelen dubbel",
            "Ver van het doel draaien kost kwaliteit, ook zonder afkeur",
            "De 1,50 is met de verkeerde tolerantie uitgerekend"
          ],
          "answer": "Ver van het doel draaien kost kwaliteit, ook zonder afkeur",
          "why": "Een onderdeel vlak bij de grens is goedgekeurd, maar past of werkt vaak minder goed dan een onderdeel op het doel. Cpm laat dat zien, Cp niet. De spreiding is hier al klein, dus het gemiddelde verschuiven is genoeg."
        },
        {
          "q": "Een klant eist dat er ook op lange termijn 4σ (vier standaardafwijkingen) tussen het gemiddelde en de grens past. Bij je leverancier is dat nu 5σ, maar zijn gemiddelde schuift later 1,5σ naar de grens. Haalt hij de eis?",
          "options": [
            "Ja: 5σ is ruim meer dan de 4σ van de klant",
            "Nee: na het schuiven blijft er 3,5σ over",
            "Ja: na het schuiven is er 6,5σ over",
            "Nee: met een schuivend gemiddelde kun je niets zeggen"
          ],
          "answer": "Nee: na het schuiven blijft er 3,5σ over",
          "why": "Het “five sigma” van de leverancier geldt voor de korte termijn. Na de verschuiving blijft er 3,5σ over, en dat is te weinig. In een Ppk uitgedrukt: zo’n 1,2 waar 1,33 nodig is. Vraag dus of zo’n getal voor de korte of de lange termijn geldt."
        },
        {
          "q": "Een gereedschap maakt gaten en slijt volgens plan; na 500 stuks wordt het gewisseld. Een leverancier meet 30 stuks achter elkaar, en ze passen ruim binnen de eisen. Wat is het grootste bezwaar tegen dat resultaat?",
          "options": [
            "Dertig is te weinig; vijftig stuks op een rij was genoeg",
            "Bij een slijtend gereedschap zegt meten van de maat niets",
            "Stuks die achter elkaar komen, verschillen juist extra veel",
            "Vlak voor de wissel kan de maat al veel anders zijn"
          ],
          "answer": "Vlak voor de wissel kan de maat al veel anders zijn",
          "why": "In 30 stuks slijt het gereedschap nauwelijks, dus lijken ze op elkaar en is het resultaat mooi. Met vijftig op een rij is dat nog zo. Over 500 stuks schuift de maat veel verder. Meet daarom stuks van vlak na een wissel tot vlak voor de volgende."
        },
        {
          "q": "In het contract eist een klant “Cpk minstens 1,33”: dat zegt hoe ruim een proces binnen de eisen past. De leverancier toont het zelf aan. Wat moet erbij, zodat het cijfer iets zegt over de leveringen van het hele jaar?",
          "options": [
            "Welk cijfer er volgend jaar geldt, en het jaar daarna",
            "Hoeveel foute stuks erbij horen, en wie die uitzoekt",
            "Hoeveel stuks hij meet, en over welke periode dat is",
            "Hoe goed zijn meetmiddel is, en wanneer dat is geijkt"
          ],
          "answer": "Hoeveel stuks hij meet, en over welke periode dat is",
          "why": "Een leverancier die 30 stuks op zijn beste ochtend meet, haalt de 1,33 bijna zeker, ook met een geijkt meetmiddel. Met een aantal en een periode tellen ook andere ploegen en partijen mee. Wie foute stuks uitzoekt, is ook een goede afspraak, maar maakt het cijfer niet betrouwbaarder."
        },
        {
          "q": "Een klant eist een Cpk van 1,67. Dat cijfer zegt hoe ruim je maten binnen de grenzen blijven. Jullie halen het net niet en maken maar 300 stuks per jaar. Welke voorstellen zijn verstandig? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Een iets lagere Cpk afspreken, met een plan voor extra controles",
            "Eerst de foute stuks weghalen en dan pas de Cpk meten",
            "De machine apart testen en tijdens het maken streng controleren",
            "Een Cpk uit 30 stuks laten zien, als hard bewijs",
            "Elk stuk nameten, als dat goedkoper is dan 1,67 halen"
          ],
          "answers": [
            "Een iets lagere Cpk afspreken, met een plan voor extra controles",
            "De machine apart testen en tijdens het maken streng controleren",
            "Elk stuk nameten, als dat goedkoper is dan 1,67 halen"
          ],
          "why": "Een Cpk uit weinig stuks is onzeker, zeker uit 30. Een machinetest en strenge controle geven meer houvast. Soms is de klant tevreden met iets minder, als er een plan bij zit. Elk stuk nameten beschermt hem ook. Haal je de foute stuks eerst weg, dan beschrijft het cijfer een proces dat niet bestaat."
        }
      ],
      "practice": [
        {
          "q": "Een autofabrikant wil bewijs dat jouw proces binnen de grenzen blijft. Wat betekent elk begrip uit zijn eisen?",
          "kind": "match",
          "pairs": [
            [
              "Bijzonder kenmerk",
              "Een maat die de veiligheid, de wet of de werking raakt"
            ],
            [
              "1,5-sigmaverschuiving",
              "De afspraak dat het gemiddelde op lange termijn wat wegschuift"
            ],
            [
              "Tijdsafhankelijk model",
              "Voor een proces waarvan het gemiddelde voorspelbaar opschuift, zoals bij slijtage"
            ],
            [
              "Cpm",
              "Een getal dat ook daalt als je naast het doel draait"
            ]
          ],
          "why": "Gaat het mis bij een bijzonder kenmerk, dan raakt dat de veiligheid of de wet, dus daar vraagt de klant het meeste bewijs. De 1,5 sigma is een afspraak en geen meting. Cpm daalt als je naast het doel draait, ook zonder afkeur."
        }
      ],
      "situation": {
        "scene": "Je zit bij een leverancier die over een nieuw contract onderhandelt. Inkoop heeft met de klant al “six sigma-kwaliteit” afgesproken, en de plantmanager vraagt wat dat voor de fabriek betekent.",
        "ask": "Wat vraag of adviseer je?",
        "model": "Six sigma als label betekent meestal 3,4 ppm met de 1,5σ-verschuiving, ruwweg Ppk 1,5. Op welke kenmerken slaat het: alle, of de bijzondere kenmerken? Hoe gemeten, over welke periode, en wat gebeurt er als we het missen? Laten we het label omzetten in een geschreven eis: Ppk-doelen op benoemde kenmerken, een steekproefplan en een reactie.",
        "rubric": [
          "Vertaalt het sigmalabel naar Ppk en ppm",
          "Vraagt naar welke kenmerken, welke steekproef en periode",
          "Stelt voor het label om te zetten in een geschreven eis"
        ]
      },
      "sayIt": "Leg een inkoopmanager in 60 seconden uit waarom “six sigma-kwaliteit” in een contract meer woorden nodig heeft.",
      "terms": [
        {
          "term": "Bijzonder kenmerk",
          "def": "Special characteristic: een kenmerk dat op de tekening of uit de FMEA is aangewezen omdat het veiligheid, wetgeving of functie raakt; het krijgt extra beheersing."
        },
        {
          "term": "1,5-sigmaverschuiving",
          "def": "Motorola’s afspraak dat het gemiddelde op lange termijn tot 1,5σ verloopt; omstreden bij Wheeler en anderen."
        },
        {
          "term": "Tijdsafhankelijk model",
          "def": "Beschrijving in ISO 22514-2 van hoe ligging en spreiding van een proces in de tijd veranderen, zoals bij geplande slijtage."
        },
        {
          "term": "Cpm",
          "def": "Taguchi-geschiktheidsindex die ook de afstand van het gemiddelde tot het doel meetelt."
        }
      ]
    },
    {
      "id": "eng.spc.floor",
      "gist": "Bij een signaal is alles sinds de laatste goede controle verdacht, dus weeg de meetfrequentie af tegen het aantal stuks dat risico loopt.",
      "title": "SPC aan de machine: wat, wie en hoe vaak",
      "pre": [
        {
          "q": "Je kunt 10 stuks per uur meten. Plan A meet er 10 tegelijk, één keer per uur. Plan B meet er 2 tegelijk, vijf keer per uur. Met welk plan merk je meestal eerder dat het proces langzaam verschuift?",
          "options": [
            "Plan A, want 10 stuks tegelijk geven een beter beeld",
            "Plan B, want je kijkt vaker, ook al is het met minder stuks",
            "Allebei even snel, want het zijn 10 stuks per uur",
            "Geen van beide, want 10 stuks per uur is te weinig"
          ],
          "answer": "Plan B, want je kijkt vaker, ook al is het met minder stuks",
          "why": "Een drift wordt bij de eerstvolgende controle na het begin gevonden, dus vaker controleren vangt hem eerder. Kleine subgroepen die vaak worden genomen verslaan meestal grote die zelden worden genomen, omdat er minder stuks op het spel staan tussen controles."
        }
      ],
      "parts": [
        {
          "id": "board",
          "title": "De routine en wat je volgt",
          "teach": [
            "Op de vloer is SPC een routine. In het control plan, het document dat beschrijft hoe elk kenmerk wordt gecontroleerd, staat een regel die zegt welk kenmerk, welk meetmiddel, hoeveel stuks en hoe vaak. De operator meet, zet het punt uit of tikt het in op een terminal, checkt de regels, en reageert.\n\nPapieren kaarten aan de machine of SPC-software: software rekent de grenzen en regels uit, maar een punt met de hand zetten laat mensen kijken. Veel fabrieken gebruiken software met een groot scherm aan de lijn.",
            "Je kunt het onderdeel volgen of het proces. Een productkenmerk (product characteristic) meet je aan het onderdeel, zoals een diameter of wanddikte: het vertelt wat de klant krijgt. Een procesparameter is een instelling of omstandigheid die het onderdeel bepaalt, zoals perskracht, smelttemperatuur of lasstroom: die geeft vaak eerder een signaal, en machines kunnen hem elke cyclus loggen.\n\nGoede plannen volgen van allebei een paar, gekozen met de procesengineer."
          ],
          "why": [
            "Een met de hand gezet punt laat de operator elke keer naar het proces kijken, terwijl software alleen het resultaat toont. Hoe dan ook werkt de routine alleen als de operator op de regels reageert.",
            "Een productkenmerk toont wat de klant al kreeg, terwijl een procesparameter de omstandigheden toont die het onderdeel maken. Omstandigheden bewegen voordat het onderdeel beweegt, dus parameters waarschuwen eerder."
          ],
          "simpler": [
            "Denk aan een boodschappenlijstje: met de hand schrijven of afvinken op de telefoon. Door elk ding op te schrijven kijk je er echt naar. Zo houdt het zelf zetten van punten je blik op het proces.",
            "Denk aan een kamerplant. De kleur van de bladeren vertelt hoe het al ging, de droogte van de aarde vertelt vroeg wat eraan komt. Door op de aarde te letten geef je water op tijd."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "frequency",
          "title": "Hoe vaak je meet",
          "teach": [
            "De meetfrequentie (sampling frequency) weegt de kosten van meten af tegen stuks die risico lopen. Komt er een signaal, dan is alles sinds de laatste goede controle verdacht. Bij 600 stuks per uur en een meting elke twee uur zijn dat tot 1.200 stuks.\n\nMeet vaker waar dingen veranderen: na een gereedschapswissel, bij het opstarten, bij een nieuwe materiaalpartij. Een eerstestukcontrole (first-off check), het eerste stuk na een omstelling meten voordat de serie doorloopt, vangt instelfouten voordat ze zich vermenigvuldigen."
          ],
          "why": [
            "Meten kost tijd, maar elk stuk sinds de laatste goede controle loopt risico als er een signaal komt. Meten na wijzigingen vangt verschuivingen voordat ze zich vermenigvuldigen."
          ],
          "simpler": [
            "Denk aan een kopieermachine waarvan de toner opraakt vlak nadat je in de uitvoerbak keek. Alle vellen sindsdien komen vaal uit, en je merkt het pas bij de volgende blik. Vaker kijken, en na elke vulling, beperkt de schade."
          ],
          "ask": [
            "r0",
            "r2"
          ]
        },
        {
          "id": "subgroup",
          "title": "De grootte van een subgroep",
          "teach": [
            "Subgroepen zijn meestal 3 tot 5 opeenvolgende stuks, uit één stroom (de rationele subgroep: stuks die onder dezelfde omstandigheden zijn gemaakt). Grotere subgroepen zien kleinere verschuivingen maar kosten meer meettijd. Montgomery merkt op dat vaak een kleine subgroep meestal beter werkt dan af en toe een grote.\n\nSpreek de frequentie af en check haar dan: met hoeveel verdachte stuks zou je kunnen leven als er nu een signaal kwam?"
          ],
          "why": [
            "Kleine groepen die vaak worden genomen volgen het proces dicht en tonen een verschuiving snel. Een grote groep die zelden wordt genomen kost meer en laat lange gaten waarin een verschuiving ongezien doorloopt."
          ],
          "simpler": [
            "Denk aan een herder die vaak op een dag even naar de kudde kijkt. Een ontbrekend schaap valt snel op. De hele kudde alleen bij schemer tellen kost meer tijd en de misser blijkt uren te laat."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "strong",
          "title": "Zwakke en sterke fabrieken",
          "teach": [
            "Wat je ziet in zwakke fabrieken: kaarten die aan het eind van de dienst uit het hoofd worden ingevuld, keurige punten zonder één notitie, operators die niet kunnen zeggen wat de lijnen betekenen. In sterke fabrieken legt de operator het laatste signaal uit en wat er is gedaan.\n\nScherpe vraag bij het bord: “Wat deed je de laatste keer dat een punt buiten de grens viel, en wie heb je gebeld?”"
          ],
          "why": [
            "Een kaart die achteraf zonder notities wordt ingevuld, toont dat niemand ermee stuurt. Een kaart in gebruik laat sporen van reacties na, omdat de operator het laatste signaal kan uitleggen."
          ],
          "simpler": [
            "Denk aan een dagboek dat je pas zondagavond in bulk invult. De bladzijden zien er netjes uit maar bevatten geen echte details, want niets werd opgeschreven toen het gebeurde. Een dagelijks bijgehouden dagboek staat vol kleine notities."
          ],
          "example": {
            "kind": "worked",
            "text": "Een spuitgietcel (gesmolten kunststof wordt in een stalen matrijs gespoten) maakt 240 schoten per uur met een matrijs met 4 holtes: 960 stuks per uur. Het control plan zegt: wanddikte, 5 stuks elke 4 uur.\n\nDan geeft een meting van de wanddikte een signaal. Alles sinds de laatste goede controle is verdacht: 4 × 960 = 3.840 stuks om tegen te houden en te sorteren.\n\nDe verandering: de machine logt elk schot de smelttemperatuur en het restkussen (cushion, het kleine restje kunststof voor de schroef), met grenzen, en de operator meet elk uur één schot, per holte uitgezet, plus een eerstestukcontrole na elke matrijsstart en materiaalwissel. Verdachte stuks na een signaal: hooguit 960."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Elke vier uur is 3.840 stuks in quarantaine als het misgaat. Meet elk uur en laat de machine het kussen bewaken.”",
      "recall": [
        {
          "q": "Een draaibank wordt elk uur gemeten. Om 09:00 is de meting goed. Om 10:00 valt ze buiten de grenzen, maar de operator draait door. Om 11:00 is het weer mis en stopt de lijn. Vanaf wanneer zijn de stuks verdacht?",
          "options": [
            "Vanaf 09:00, want daarna ging het ergens mis",
            "Vanaf 10:00, want toen was de eerste foute meting",
            "Vanaf 11:00, want pas de tweede meting is bewijs",
            "Vanaf 09:30, want dat ligt er middenin"
          ],
          "answer": "Vanaf 09:00, want daarna ging het ergens mis",
          "why": "De meting van 10:00 was al een signaal: het proces veranderde ergens tussen 09:00 en 10:00. De meting van 09:00 was de laatste goede, dus vanaf dan houd je de stuks apart. Halverwege beginnen is een gok, waarbij foute stuks door kunnen gaan. Eén meting buiten de grenzen is genoeg om te stoppen."
        },
        {
          "q": "Een kenmerk meet je aan het product als het klaar is. Een procesparameter stel je in op de machine, dus daar kun je ingrijpen voordat er een fout stuk is. Welke van deze is een procesparameter?",
          "options": [
            "De nadruk, de druk na het vullen, bij spuitgieten",
            "De wanddikte van het gespoten kunststof onderdeel",
            "De buitendiameter van een gedraaid onderdeel",
            "Het gewicht van een gevulde zak, gemeten aan het product"
          ],
          "answer": "De nadruk, de druk na het vullen, bij spuitgieten",
          "why": "De nadruk stel je in op de spuitgietmachine. Zakt hij, dan weet je dat de onderdelen straks te licht of te dun worden, nog voor je er een meet. Gewicht, diameter en wanddikte zie je pas als het onderdeel er al is."
        },
        {
          "q": "Een lijn wordt met steekproeven gecontroleerd. Wanneer is een extra meting het nuttigst?",
          "options": [
            "Op willekeurige momenten in de dienst",
            "Halverwege een lange, stabiele run zonder enige wijziging erin",
            "Direct na een gereedschapswissel of nieuwe materiaalpartij",
            "Aan het eind van de dienst, bij de afrekening"
          ],
          "answer": "Direct na een gereedschapswissel of nieuwe materiaalpartij",
          "why": "Een proces verandert meestal als jij iets verandert: een ander gereedschap, een nieuwe partij, een instelling. Meet je meteen daarna, dan ontdek je een fout na een paar stuks. Aan het eind van de dienst ligt er al een hele stapel."
        },
        {
          "q": "Je loopt langs een machine waar een regelkaart hangt. Waaraan zie je dat de kaart wel wordt ingevuld, maar niet wordt gebruikt om het proces te sturen?",
          "options": [
            "Een omcirkeld signaal in rood, met een notitie van wat eraan is gedaan",
            "Regelgrenzen die meer dan een jaar geleden voor het laatst zijn bepaald",
            "Een operator die het laatste signaal uitlegt en wat er is gedaan",
            "Een hele dienst lang keurige punten, maar nergens een notitie"
          ],
          "answer": "Een hele dienst lang keurige punten, maar nergens een notitie",
          "why": "Wie een kaart gebruikt, schrijft erbij wat hij zag en deed. Een hele dienst punten zonder één woord betekent vaak dat niemand keek, of dat de kaart achteraf is ingevuld. Oude grenzen zijn geen teken: die mogen blijven zolang het proces gelijk blijft."
        },
        {
          "q": "Een operator meet elk uur vijf stuks en zet het gemiddelde op een regelkaart. Zo wil hij zien of de machine verloopt. Collega’s geven tips. Welke kloppen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "“Meet er tien per keer, dan zie je ook een kleinere verschuiving”",
            "“Pak ze van drie machines door elkaar, dan heb je een eerlijk beeld”",
            "“Meet je er tien, dan ben je wel langer bezig”",
            "“Verspreid de vijf over het hele uur, dan mis je niets”",
            "“Pak er vijf die vlak na elkaar van één machine komen”"
          ],
          "answers": [
            "“Meet er tien per keer, dan zie je ook een kleinere verschuiving”",
            "“Meet je er tien, dan ben je wel langer bezig”",
            "“Pak er vijf die vlak na elkaar van één machine komen”"
          ],
          "why": "Stuks die vlak na elkaar van één machine komen, verschillen door toeval. Verandert er iets, dan zie je dat tussen het ene uur en het volgende. Meng je machines of een heel uur, dan zit die verandering al ín het groepje en valt ze niet meer op."
        }
      ],
      "practice": [
        {
          "q": "Een fabriek perst onderdelen en controleert ze met steekproeven. Deze begrippen kom je daarbij tegen. Wat hoort bij elk?",
          "kind": "match",
          "pairs": [
            [
              "Productkenmerk",
              "Gemeten aan het onderdeel, toont wat de klant krijgt"
            ],
            [
              "Procesparameter",
              "Een instelling zoals perskracht, vaak elke cyclus gelogd"
            ],
            [
              "Meetfrequentie",
              "Bepaalt hoeveel stuks verdacht zijn na een signaal"
            ],
            [
              "Eerstestukcontrole",
              "Het eerste stuk na een omstelling, gemeten voordat de serie doorloopt"
            ]
          ],
          "why": "Een parameter zoals perskracht kun je bijsturen vóór er een fout stuk is; een kenmerk zie je pas aan het product. Meet je één keer per uur, dan is na een signaal een heel uur productie verdacht. De eerstestukcontrole vindt een instelfout na één stuk."
        }
      ],
      "situation": {
        "scene": "Je loopt een gemba walk (een ronde over de werkvloer om het werk te zien) bij een stansbedrijf. Het SPC-bord bij pers 7 staat vol keurige punten; de laatste notitie is van vier maanden geleden. De pers maakt 1.500 stuks per uur en wordt elke 3 uur gemeten.",
        "ask": "Wat vraag je de teamleider?",
        "model": "Wanneer gaf deze kaart voor het laatst een signaal, en wat gebeurde er toen? Gaat er vlak na een meting iets mis, dan zijn 4.500 stuks verdacht: is dat acceptabel? Kunnen we vaker meten, of na gereedschaps- en rolwissels? En logt de pers elke slag de perskracht? Die kan ons tussen de metingen door waarschuwen.",
        "rubric": [
          "Vraagt naar het laatste signaal en de reactie",
          "Rekent de verdachte stuks uit productie en frequentie uit",
          "Stelt metingen bij wijzigingen of een procesparameter voor"
        ]
      },
      "sayIt": "Leg een teamleider in 60 seconden uit waarom hoe vaak je meet bepaalt hoeveel stuks je misschien moet sorteren.",
      "terms": [
        {
          "term": "Productkenmerk",
          "def": "Een eigenschap die je aan het onderdeel meet, zoals een diameter; laat zien wat de klant krijgt."
        },
        {
          "term": "Procesparameter",
          "def": "Een instelling of omstandigheid die het onderdeel bepaalt, zoals perskracht of smelttemperatuur; vaak elke cyclus gelogd."
        },
        {
          "term": "Meetfrequentie",
          "def": "Hoe vaak een subgroep wordt gemeten; bepaalt hoeveel stuks verdacht zijn als er een signaal komt."
        },
        {
          "term": "Eerstestukcontrole",
          "def": "Het eerste stuk na een omstelling meten voordat de serie doorloopt, om instelfouten te vangen."
        }
      ]
    },
    {
      "id": "eng.spc.tampering",
      "gist": "Bijstellen op toevallige variatie maakt een stabiel proces slechter; stel alleen bij op een signaal, plan bekend verloop in en leg een reactieplan vast.",
      "title": "Overbijsturen en reactieplannen",
      "film": "eng.spc.tampering",
      "pre": [
        {
          "q": "Een operator meet elk onderdeel en stelt de machine elke keer bij met de volledige afwijking van dat onderdeel ten opzichte van nominaal (de doelwaarde). Het proces was stabiel. Wat gebeurt er met de variatie?",
          "options": [
            "De spreiding wordt groter",
            "De spreiding zakt naar bijna nul",
            "De spreiding blijft gelijk",
            "Het gemiddelde schuift, de spreiding niet"
          ],
          "answer": "De spreiding wordt groter",
          "why": "De afwijking van één onderdeel is hier toeval: het volgende was vanzelf anders uitgevallen. Stel je toch bij, dan verschuif je een machine die goed stond. Elk stuk krijgt zo zijn eigen toeval plus dat van het vorige."
        }
      ],
      "parts": [
        {
          "id": "noise",
          "title": "Waarom bijstellen ruis toevoegt",
          "teach": [
            "Overbijsturen (tampering) is een stabiel proces bijstellen op toevallige variatie. Na elk onderdeel verzet de operator de instelling met de afwijking van dat onderdeel. Maar elke afwijking is vooral toevallige ruis, dus corrigeren daarop zet er een tweede ruis bovenop.\n\nOperators doen het met de beste bedoelingen, zeker bij een krappe tolerantie en een digitale uitlezing met drie decimalen. Wat je op de kaart ziet: een zigzag van stuk tot stuk, en meer spreiding dan de meetstudie verklaart."
          ],
          "why": [
            "De afwijking van elk onderdeel is vooral toevallige ruis, geen echte verschuiving. De instelling verzetten om die ruis te compenseren zet er een tweede portie ruis bovenop."
          ],
          "simpler": [
            "Denk aan handschrift. Corrigeer je elk klein trilletje van de pen, dan voeg je nieuwe trillingen toe en wordt de lijn onrustiger. Een kalme hand die de kleine trillingen negeert schrijft een vloeiender lijn."
          ],
          "ask": [
            "r4"
          ]
        },
        {
          "id": "funnel",
          "title": "Het trechterexperiment",
          "teach": [
            "Het trechterexperiment, bekend gemaakt door W. Edwards Deming in Out of the Crisis (1986), laat het zien. Laat knikkers door een trechter op een doel vallen. Verzet je de trechter na elke worp om de laatste misser te corrigeren, dan stijgt de standaardafwijking met zo’n 41%: de variantie (sigma in het kwadraat) verdubbelt.\n\nAndere regels in het experiment, zoals de trechter boven de laatste landingsplek hangen, zijn nog erger: het patroon dwaalt weg."
          ],
          "why": [
            "Elke nieuwe correctie vertrekt vanaf de vorige misser, die deels toeval was. De nieuwe plek draagt dus het oude toeval plus nieuw toeval, en de wolk van resultaten wordt breder."
          ],
          "simpler": [
            "Denk aan bowlen. Verzet je je houding na elke toevallige goot, dan verspreiden je ballen zich breder dan wanneer je je houding houdt en kleine missers accepteert. Elke verzetting voegt een eigen fout toe."
          ],
          "film": true,
          "ask": [
            "r0"
          ]
        },
        {
          "id": "signal",
          "title": "Alleen bijstellen op een signaal",
          "teach": [
            "De regel: alleen bijstellen op een signaal. Een regelkaart vertelt je wanneer een verschuiving echt is; tussen signalen laat je de machine met rust.\n\nVoor bekend verloop, zoals slijtage van gereedschap of slijpschijf, plan je de slijtagecompensatie: een vaste correctie na een vast aantal stuks, of bijstellen als het gemiddelde een vooraf afgesproken lijn passeert. Zo vang je het voorspelbare deel op zonder achter ruis aan te jagen."
          ],
          "why": [
            "Een signaal op de kaart betekent een echte verandering, dus een correctie lost iets op. Tussen signalen is de beweging alleen ruis, en bekende slijtage vang je met een plan op zonder op losse stuks te reageren."
          ],
          "simpler": [
            "Denk aan een haag die gestaag groeit. Je knipt volgens een vast schema, niet na elke windvlaag die de twijgen buigt. Knip voor de groei die zeker is, en laat de beweging door de wind met rust."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "reaction",
          "title": "Reactieplannen",
          "teach": [
            "Een reactieplan maakt van een signaal actie: wie doet wat, en hoe snel. Stoppen of niet; wat je checkt (gereedschap, materiaalpartij, temperatuur, instelling); wie je belt; hoe je het vastlegt.\n\nHet moet ook zeggen wat er gebeurt met de verdachte delen: alles wat sinds de laatste goede controle is gemaakt, want de oorzaak kan op elk moment daarna zijn begonnen. Houd ze apart en controleer ze. Zonder reactieplan verzamelen kaarten punten en komt niemand in beweging."
          ],
          "why": [
            "Een signaal helpt alleen als iemand er snel en telkens op dezelfde manier op reageert. Stuks sinds de laatste goede controle kunnen dezelfde oorzaak delen, dus ze worden vastgehouden tot ze gecontroleerd zijn."
          ],
          "simpler": [
            "Denk aan een EHBO-poster aan de muur. Die vertelt wie je belt en wat je doet, in duidelijke stappen, zodat niemand in paniek hoeft na te denken. Een kaart met zo’n poster leidt tot actie, zonder poster kijken mensen alleen toe."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "auto",
          "title": "Automatische correctie vraagt filteren",
          "teach": [
            "Automatische terugkoppeling, zoals een meting in de machine die de CNC-correctie aanpast (de gereedschapspositie van de computergestuurde machine), volgt dezelfde logica. Die heeft filtering nodig: bijstellen op een trend of op het gemiddelde van meerdere stuks, niet op één meting.\n\nScherpe vraag aan de automatiseringsengineer: “Wat is de correctieregel, hoe vaak grijpt hij in, en heeft iemand de spreiding vergeleken met de correctie uitgeschakeld?”"
          ],
          "why": [
            "Een machine kan sneller achter ruis aan jagen dan welke persoon ook, want ze meet en corrigeert elke cyclus. Filteren betekent reageren op een gemiddelde of trend, die de echte beweging bevatten en het meeste ruis weglaten."
          ],
          "simpler": [
            "Denk aan een automatisch raamscherm. Beweegt het bij elke wolk die voorbijtrekt, dan gaat het de hele dag op en neer. Reageert het alleen op een blijvende verandering van het licht, dan blijft het rustig en doet het toch wat het moet."
          ],
          "example": {
            "kind": "worked",
            "text": "Een slijper meet elke as op een digitale meetklok en verzet de correctie elke keer met de afwijking van dat stuk: “Ik hou hem op nominaal.” De kaart van individuele stuks laat een grotere spreiding zien dan de meetstudie verklaart, en een zigzagpatroon van stuk tot stuk.\n\nHoe je het leest: dit is overbijsturen; de correcties jagen achter ruis aan. De afspraak: niet bijstellen tenzij de kaart een signaal geeft of het gemiddelde van vijf stuks een vaste lijn passeert, plus een geplande correctie voor slijtage van de schijf. Leg het uit met de trechter, niet als verwijt.\n\nCheck na twee weken: als overbijsturen de grootste extra bron was, zakt de standaardafwijking met ruwweg 30% (1 − 1/√2 = 29%)."
          },
          "ask": [
            "r3",
            "c0"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Blijf er nou eens van af na elk stuk. Je zet je eigen variatie boven op die van de machine.”",
      "recall": [
        {
          "q": "Je laat knikkers door een trechter op een punt vallen. Na elke worp verzet je de trechter om de laatste misser goed te maken. De knikkers komen daardoor juist verder uit elkaar te liggen. Hoe kan dat?",
          "options": [
            "De trechter raakt los door het verzetten, zodat hij gaat trillen",
            "Je verzet de trechter te weinig, dus een deel van de misser blijft",
            "Je telt het toeval van de vorige worp op bij dat van de volgende",
            "Je verzet de trechter te laat: na de worp in plaats van ervoor"
          ],
          "answer": "Je telt het toeval van de vorige worp op bij dat van de volgende",
          "why": "Een misser is toeval: de volgende knikker valt weer anders. Verzet je de trechter, dan komt het toeval van de vorige worp bovenop dat van de nieuwe. De standaardafwijking wordt zo’n 41% groter. Hetzelfde gebeurt als je een machine na elk stuk bijstelt."
        },
        {
          "q": "Een draaibank maakt assen en de regelkaart is rustig. Wanneer hoort de operator de machine bij te stellen?",
          "options": [
            "Zodra één as een maat heeft die iets afwijkt van het gemiddelde",
            "Als de kaart alarm geeft, of volgens plan bij slijtage",
            "Als de klant klaagt over afwijkende assen",
            "Bij de ploegwissel, voor zekerheid over de assen"
          ],
          "answer": "Als de kaart alarm geeft, of volgens plan bij slijtage",
          "why": "Op een rustige kaart is het verschil tussen assen toeval. Stel je na één as bij, dan jaag je het toeval na en wordt de spreiding groter. Een alarm wijst op een echte verandering. En weet je dat de beitel per honderd assen iets slijt, dan mag je dat volgens plan corrigeren. Van de machine afblijven is soms vakwerk."
        },
        {
          "q": "Een punt op de regelkaart valt buiten de grenzen. Je controleert elk uur, en het vorige punt was goed. Wat doe je met de onderdelen die sinds dat goede punt zijn gemaakt, en waarom?",
          "options": [
            "Je controleert het laatste stuk, want eerder was er geen signaal",
            "Je houdt ze apart en meet ze, want het kan al eerder zijn misgegaan",
            "Je gooit ze weg, want ze zijn na de goede controle gemaakt",
            "Je levert ze gewoon, want de fout begint pas bij het punt erbuiten"
          ],
          "answer": "Je houdt ze apart en meet ze, want het kan al eerder zijn misgegaan",
          "why": "Je weet alleen dat er tussen de twee controles iets veranderde, maar niet wanneer. Elk stuk uit dat uur kan dus fout zijn. Alles weggooien is ook niet nodig: een deel is waarschijnlijk gemaakt voordat het misging."
        },
        {
          "q": "Een draaibank draait stabiel. Een meter in de machine stelt haar voortaan na elk onderdeel automatisch bij, op basis van die ene meting. Wat is het risico?",
          "options": [
            "Weinig, want de machine meet nauwkeuriger dan een mens",
            "De bijsturing volgt toeval en maakt de spreiding groter",
            "Het kost tijd per stuk, maar de maat blijft even goed",
            "De meter slijt sneller, omdat hij de stuks aanraakt"
          ],
          "answer": "De bijsturing volgt toeval en maakt de spreiding groter",
          "why": "Eén onderdeel wijkt meestal door toeval af. Stel je daarop bij, dan verschuif je een proces dat goed stond, en dat duizend keer per dag. Laat de automaat pas ingrijpen als meerdere metingen dezelfde kant op wijzen."
        },
        {
          "q": "Overbijsturen is een proces bijstellen terwijl het alleen door toeval schommelt. Een machine draait stabiel. Wat is daar overbijsturen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Na elk onderdeel de machine bijstellen met de gemeten afwijking",
            "De instelling met rust laten terwijl de metingen een beetje variëren",
            "Een stabiel proces bijstellen na een enkele opvallende meting",
            "Het meetmiddel controleren aan de hand van de master",
            "De onderdelen meten en de resultaten noteren zonder de machine aan te raken"
          ],
          "answers": [
            "Na elk onderdeel de machine bijstellen met de gemeten afwijking",
            "Een stabiel proces bijstellen na een enkele opvallende meting"
          ],
          "why": "Bij een stabiel proces zegt één onderdeel niets: het volgende valt vanzelf weer anders uit. Stel je er toch op bij, dan maak je de spreiding groter. Meten, noteren en het meetmiddel nakijken kan geen kwaad, want daarmee verandert er niets aan de machine."
        }
      ],
      "practice": [
        {
          "q": "Bij het bijstellen van een machine kom je deze begrippen tegen. Wat betekent elk?",
          "kind": "match",
          "pairs": [
            [
              "Overbijsturen",
              "Een stabiel proces bijstellen op toevallige variatie"
            ],
            [
              "Trechterexperiment",
              "Een proef met knikkers die laat zien dat bijstellen na elke misser de spreiding vergroot"
            ],
            [
              "Slijtagecompensatie",
              "Een geplande correctie, omdat je weet hoe snel het gereedschap slijt"
            ],
            [
              "Reactieplan",
              "Wie wat doet, en hoe snel, na een signaal"
            ]
          ],
          "why": "Een stabiel proces wordt slechter van bijstellen na elke misser; het trechterexperiment laat dat zien. Slijtage is geen toeval maar een bekend verloop, dus daarvoor mag je wel corrigeren. Bij een signaal zegt het reactieplan wat je doet."
        }
      ],
      "situation": {
        "scene": "Je zit bij een verspaningsklant. De plantmanager wil dat operators “elke maat op nominaal houden” en de machines elk uur bijstellen op basis van het laatste onderdeel.",
        "ask": "Wat zeg of vraag je?",
        "model": "Bijstellen op één onderdeel jaagt achter ruis aan en vergroot meestal de spreiding. Wat laten de regelkaarten zien: is het proces stabiel, en zijn er echte verschuivingen? Ik zou voorstellen alleen bij te stellen op signalen van de kaart, plus een geplande compensatie voor gereedschapsslijtage, met een duidelijk reactieplan. Kunnen we dat twee weken op één machine testen en de spreiding vergelijken?",
        "rubric": [
          "Legt uit dat bijstellen op losse onderdelen de variatie vergroot",
          "Stelt bijstellen alleen op signalen plus geplande compensatie voor",
          "Stelt een gemeten proef voor om het effect te laten zien"
        ]
      },
      "sayIt": "Leg een operator in 60 seconden het trechterexperiment uit, zonder dat het als verwijt klinkt.",
      "terms": [
        {
          "term": "Overbijsturen",
          "def": "Een stabiel proces bijstellen op toevallige variatie, waardoor de spreiding groter wordt."
        },
        {
          "term": "Trechterexperiment",
          "def": "Demings demonstratie dat corrigeren na elk resultaat met de afwijking de variantie verdubbelt."
        },
        {
          "term": "Slijtagecompensatie",
          "def": "Een geplande correctie voor bekend verloop zoals gereedschapsslijtage, in plaats van op elk stuk te reageren."
        },
        {
          "term": "Reactieplan",
          "def": "Wat er moet gebeuren, door wie en hoe snel, als een regelkaart een signaal geeft."
        },
        {
          "term": "Verdachte delen",
          "def": "Alles wat na een signaal sinds de laatste goede controle is gemaakt; apart houden en controleren voor vrijgave."
        }
      ]
    },
    {
      "id": "eng.spc.patterns",
      "gist": "Patronen op de kaart, zoals verschuiving, trend en cyclus, geven een hint naar de oorzaak; splits de data en houd een proceslogboek bij.",
      "title": "Patronen lezen en de oorzaak vinden",
      "pre": [
        {
          "q": "Op een regelkaart van gemiddelden ligt wekenlang bijna elk punt vlak bij het midden. De grenzen zijn net opnieuw berekend uit de verschillen binnen elk groepje gemeten stuks. Wat is de meest waarschijnlijke verklaring?",
          "options": [
            "Het proces is rustiger dan toen de grenzen werden bepaald",
            "De operators stellen de machine na elk groepje een beetje bij",
            "Elk groepje bestaat uit stuks van twee verschillende machines",
            "Elk groepje bestaat uit stuks die vlak na elkaar zijn gemaakt"
          ],
          "answer": "Elk groepje bestaat uit stuks van twee verschillende machines",
          "why": "Maken twee machines net een andere maat, dan zit dat vaste verschil in elk groepje. Daardoor komen de grenzen te ver weg te liggen, en lijken alle punten rustig. Is het proces zelf rustiger, dan zijn nieuwe grenzen ook smaller. Zo’n kaart ziet er mooi uit, maar mist een echte verschuiving."
        }
      ],
      "parts": [
        {
          "id": "shape",
          "title": "Verschuivingen en trends",
          "teach": [
            "Signaalregels vertellen dát er iets veranderde; het patroon geeft een hint wát. Het Western Electric Statistical Quality Control Handbook (1956) geeft de klassieke patronen een naam.\n\nEen plotselinge verschuiving (shift): er veranderde op één moment iets, zoals een gereedschap, een materiaalpartij, een operator of een instelling. Een trend, een gestage stijging of daling: iets slijt of warmt op, zoals een beitel, een slijpschijf of een filter dat dichtslibt."
          ],
          "why": [
            "Een plotselinge verschuiving betekent dat er op één moment iets veranderde, een trend dat iets langzaam slijt of opwarmt. De vorm van het patroon in de tijd wijst naar het soort oorzaak."
          ],
          "simpler": [
            "Denk aan een ballon. Bij een speldenprik knapt de ballon plotseling, bij langzaam lekken wordt de ballon steeds slapper. De vorm van de verandering vertelt wat er aan de hand was."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "rhythm",
          "title": "Cycli en mengpatronen",
          "teach": [
            "Cycli: op en neer in een terugkerend ritme, met de ploegen, de temperatuur over de dag of een draaiende set opspanningen. Stratificatie (stratification), zoals het handboek het noemt: punten kleven aan de middellijn, omdat elke subgroep meerdere stromen bevat, zodat de range is opgeblazen (bijvoorbeeld de vier holtes van de matrijs die samen als subgroep worden gemeten).\n\nEen mengpatroon (mixture): punten mijden het midden en zitten bij beide grenzen, omdat twee stromen om de beurt een subgroep leveren, zoals twee machines op één kaart."
          ],
          "why": [
            "Cycli volgen iets wat zich herhaalt, zoals ploegen of de temperatuur over de dag. Stromen die om de beurt komen, of samen in een subgroep zitten, geven patronen die de middellijn mijden of eraan kleven."
          ],
          "simpler": [
            "Denk aan een supermarktkassa waar kassières om de beurt zitten, snelle en trage afwisselend. Klanten worden snel geholpen, dan traag, dan weer snel. Het ritme verraadt dat verschillende stromen dezelfde rij delen."
          ],
          "ask": [
            "r0",
            "c0"
          ]
        },
        {
          "id": "split",
          "model": {
            "id": "eng.spc.patterns.split",
            "after": 0
          },
          "title": "Data splitsen en een proceslogboek",
          "teach": [
            "Splits daarna de data: per machine, holte, spindel, ploeg, partij en operator, en zet elk apart uit. En houd een proceslogboek (process log) naast de kaart bij: elke wijziging met de tijd erbij, zoals een gereedschapswissel, een nieuwe partij of een bijstelling.\n\nZonder die notities kan niemand een week later een punt aan een oorzaak koppelen. Met notities is de oorzaak vaak de laatste regel vóór het eerste rare punt."
          ],
          "why": [
            "Elke machine, holte of partij apart uitzetten toont welke stroom het patroon draagt. Een logboek met tijden van wijzigingen laat je een punt lang daarna nog aan zijn oorzaak koppelen."
          ],
          "simpler": [
            "Denk aan de zwarte doos van een vliegtuig. Die legt vast wat er gebeurde, met de tijd erbij, zodat onderzoekers een storing aan de gebeurtenis ervoor kunnen koppelen. Een proceslogboek doet hetzelfde voor kaarten."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "ocap",
          "model": {
            "id": "eng.spc.patterns.ocap",
            "after": 0
          },
          "title": "De OCAP en de notities",
          "teach": [
            "Een OCAP (out-of-control action plan, een actieplan bij een signaal) is een stroomschema per kaart: de eerste checks, op volgorde van snelheid en waarschijnlijkheid (het stuk opnieuw meten, het meetmiddel op de master checken, kijken naar de laatste gereedschapswissel), de beslissingen, en wie wanneer escaleert.\n\nElk signaal eindigt in een notitie: wat gevonden en wat gedaan. Na een paar maanden geven die notities een pareto (een rangorde naar hoe vaak iets voorkomt) van echte oorzaken."
          ],
          "why": [
            "Checks op volgorde van snelheid en waarschijnlijkheid vinden de gebruikelijke oorzaak snel. Een notitie bij elk signaal bouwt een overzicht op dat toont welke oorzaken blijven terugkomen."
          ],
          "simpler": [
            "Denk aan een zaklamp die niet brandt. Je kijkt naar de schakelaar, dan de batterij, dan het lampje: snelle en waarschijnlijke oorzaken voor trage en zeldzame. Opschrijven wat hielp toont wat het vaakst misgaat."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "weigh",
          "title": "Wat de engineer afweegt",
          "teach": [
            "Wat de procesengineer afweegt: bij elk signaal de lijn stilzetten, of doordraaien met de verdachte stuks apart; hoeveel loos alarm de gekozen regels geven, want elke extra regel voegt er wat toe; en nooit grenzen herberekenen om een signaal te laten verdwijnen.\n\nScherpe vraag: “Wat veranderde er vlak voor het eerste punt van dit patroon?”"
          ],
          "why": [
            "Stilzetten of doordraaien is een afweging tussen kosten en risico, en elke extra regel geeft meer loos alarm. De grenzen verschuiven om een signaal te verbergen haalt de waarschuwing weg, niet de oorzaak."
          ],
          "simpler": [
            "Denk aan het overschilderen van een vochtvlek op de muur. De vlek verdwijnt uit het zicht maar het lek gaat door. Grenzen verschuiven om signalen te verbergen doet hetzelfde: het probleem blijft, alleen de waarschuwing verdwijnt."
          ],
          "example": {
            "kind": "faded",
            "text": "Een CNC-draaibank, X-gemiddelde-kaart van een diameter, subgroepen van 4 elk uur. De gemiddelden stijgen zo’n drie uur gestaag, vallen dan scherp terug, en stijgen weer: een zaagtand. Daarbovenop zit de eerste subgroep elke ochtend om 06:00 hoog, en zakt die binnen een uur terug.\n\nHet proceslogboek toont wisselplaatwissels om 09:10, 12:05 en 15:00.",
            "ask": "Wat lees je in de kaart, en wat doe je?",
            "reveal": "De zaagtand is gereedschapsslijtage: de diameter groeit als de wisselplaat (insert) slijt, en valt terug bij elke wissel, precies zoals in het logboek. Dat is verwacht; vang het op met geplande slijtagecompensatie en een regel voor wanneer je wisselt, niet met bijstellen op losse punten.\n\nDe sprong om 06:00 is een speciale oorzaak: de machine is koud na stilstand en groeit als hij opwarmt. Een opwarmprogramma vóór het eerste stuk haalt hem weg. Twee patronen, twee verschillende oorzaken."
          },
          "ask": [
            "r4"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Die zaagtand zijn de wisselplaten, prima. De sprong om zes uur is de machine die wakker wordt. Geef hem een opwarmprogramma.”",
      "recall": [
        {
          "q": "Op een regelkaart liggen de punten steeds dicht bij de bovenste of de onderste grens, en bijna nooit in het midden. Wat is de meest waarschijnlijke oorzaak?",
          "options": [
            "Het meetmiddel leest veel fijner af dan nodig is",
            "Het proces is heel stabiel en blijft ruim binnen de eisen",
            "Een gereedschap slijt langzaam terwijl het werkt",
            "De stuks komen om de beurt van twee verschillende machines"
          ],
          "answer": "De stuks komen om de beurt van twee verschillende machines",
          "why": "De ene machine maakt steeds iets te groot, de andere iets te klein. Hun punten wisselen elkaar af: hoog, laag, hoog. In het midden zit bijna niets, want geen van beide draait daar. Geef elke machine een eigen kaart."
        },
        {
          "q": "Op een kaart van gemiddelden stijgt de lijn urenlang gestaag en valt ze terug bij elke gereedschapswissel. Wat is de meest waarschijnlijke oorzaak?",
          "options": [
            "Het gereedschap slijt tijdens het werk",
            "Het meetmiddel verloopt in de loop van de dag",
            "Stuks van twee machines lopen door elkaar",
            "De operator wordt moe tijdens de dienst"
          ],
          "answer": "Het gereedschap slijt tijdens het werk",
          "why": "De maat loopt langzaam op en springt terug zodra er een nieuw gereedschap in zit. Dus ligt het aan het gereedschap: de snijkant slijt en neemt steeds iets minder weg. Vermoeidheid of een verlopend meetmiddel zou niet stoppen bij een wissel."
        },
        {
          "q": "Een team schrijft bij elk signaal op de regelkaart kort op wat het vond en deed. Wat leveren die notities na een paar maanden op?",
          "options": [
            "Nieuwe regelgrenzen om de kaart mee bij te werken",
            "Een lijst van de oorzaken die het vaakst terugkomen",
            "Een lijst van operators die extra training nodig hebben",
            "Nieuwe regels voor wat er als signaal telt"
          ],
          "answer": "Een lijst van de oorzaken die het vaakst terugkomen",
          "why": "Eén notitie lost één signaal op. Tel je ze na een paar maanden, dan zie je dat bijvoorbeeld de helft bij materiaalwissels ontstond. Zo’n lijst op volgorde van aantal heet een pareto, en die zegt waar verbeteren het meeste oplevert."
        },
        {
          "q": "Een kaart toont een signaal en niemand weet waarom. Waarom houd je een proceslogboek naast de regelkaart bij?",
          "hint": "Een kaart laat zien wanneer iets veranderde, niet wat. Wat heb je naast dat tijdstip nodig?",
          "options": [
            "Omdat de klant het logboek als bewijs bij de levering wil zien",
            "Om de regelgrenzen uit het logboek te kunnen herberekenen",
            "Om een signaal te koppelen aan de wijziging vlak ervoor",
            "Om te laten zien welke operator een signaal veroorzaakte"
          ],
          "answer": "Om een signaal te koppelen aan de wijziging vlak ervoor",
          "why": "Een proces verandert zelden vanzelf: meestal kwam er een nieuwe partij, gereedschap of instelling. Staat in het logboek dat om 10:40 de partij wisselde en komt het signaal om 11:00, dan weet je waar je begint te zoeken."
        },
        {
          "q": "Op de regelkaart van een machine valt een punt buiten de grenzen, en niemand weet waarom. Welke reacties passen? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "De grenzen herberekenen zodat het punt erbinnen valt",
            "Vragen wat er veranderde vlak voor het eerste rare punt",
            "Opschrijven “gecheckt, OK” bij het signaal en doorgaan",
            "Noteren wat gevonden en wat gedaan is",
            "Bewust beslissen of je de lijn stilzet of doordraait met de verdachte stuks apart"
          ],
          "answers": [
            "Vragen wat er veranderde vlak voor het eerste rare punt",
            "Noteren wat gevonden en wat gedaan is",
            "Bewust beslissen of je de lijn stilzet of doordraait met de verdachte stuks apart"
          ],
          "why": "De oorzaak is meestal een verandering van vlak ervoor, dus daar vraag je naar. Schrijf je het op, dan herken je het de volgende keer. En draai je door, houd de stuks dan apart. Verruim je de grenzen, dan verdwijnt het signaal maar niet het probleem."
        }
      ],
      "practice": [
        {
          "q": "Op een regelkaart vormen de punten soms een patroon. Aan de vorm zie je waar je de oorzaak moet zoeken. Welke oorzaak past bij elk patroon?",
          "kind": "match",
          "pairs": [
            [
              "Plotselinge verschuiving",
              "Er veranderde op één moment iets"
            ],
            [
              "Gestage trend",
              "Iets slijt of warmt op"
            ],
            [
              "Cyclus",
              "Een terugkerend ritme zoals ploegen of temperatuur"
            ],
            [
              "Punten springen steeds van hoog naar laag",
              "Twee machines leveren om de beurt de gemeten stuks"
            ]
          ],
          "why": "De vorm vertelt je waar je moet zoeken. Bij een sprong vraag je wat er op dat moment veranderde, bij een trend wat er slijt of opwarmt. Keert het patroon terug, zoek dan iets met hetzelfde ritme, zoals de ploegwissel."
        }
      ],
      "situation": {
        "scene": "Je zit bij een automotive toeleverancier. De X-gemiddelde-kaart van een lagerzitting gaf deze week drie keer een signaal. Elke keer schreef de teamleider “gecheckt, OK” en draaide de productie door. Niemand houdt bij wanneer gereedschap of partijen wisselen.",
        "ask": "Wat vraag of stel je voor?",
        "model": "Welk patroon vormen de drie signalen: een verschuiving, een trend, een cyclus? Wat veranderde er vlak voor elk signaal: een gereedschap, een partij, een instelling? Zonder logboek kunnen we dat niet zeggen. Kunnen we een eenvoudig proceslogboek aan de machine starten, en een OCAP met de eerste checks op volgorde? Dan eindigt elk signaal in een oorzaak, en zien we na een paar weken welke oorzaken terugkomen.",
        "rubric": [
          "Vraagt welk patroon de signalen vormen",
          "Stelt een proceslogboek van wijzigingen voor",
          "Stelt een OCAP voor zodat elk signaal in een oorzaak eindigt"
        ]
      },
      "sayIt": "Leg een teamleider in 60 seconden uit waarom “gecheckt, OK” geen reactie op een signaal is.",
      "terms": [
        {
          "term": "Stratificatie",
          "def": "Western Electric-patroon: punten kleven aan de middellijn omdat elke subgroep meerdere stromen bevat."
        },
        {
          "term": "Mengpatroon",
          "def": "Mixture: Western Electric-patroon waarbij punten het midden mijden en bij beide grenzen zitten, door twee stromen die elkaar afwisselen."
        },
        {
          "term": "Proceslogboek",
          "def": "Een overzicht met tijden van elke wijziging aan de machine, naast de kaart, om signalen aan oorzaken te koppelen."
        },
        {
          "term": "OCAP",
          "def": "Out-of-control action plan: een stroomschema van eerste checks, beslissingen en escalatie voor één kaart."
        }
      ]
    },
    {
      "id": "eng.spc.programme",
      "gist": "Een kaart waar niemand op reageert kost tijd en leert mensen kaarten te negeren; kies kaarten bij hoge risico’s en meet de reactiegraad.",
      "title": "Een SPC-programma leiden",
      "pre": [
        {
          "q": "Een fabriek heeft 120 regelkaarten. In drie maanden is maar bij 9% van de signalen opgeschreven wat iemand deed. Wat is de beste eerste stap?",
          "options": [
            "Een tweede controleur die de 120 kaarten ook nakijkt",
            "De grenzen ruimer zetten, zodat er minder signalen komen",
            "De operators trainen in het lezen van regelkaarten",
            "De nuttige kaarten houden, en bij een signaal iets noteren"
          ],
          "answer": "De nuttige kaarten houden, en bij een signaal iets noteren",
          "why": "Bij 120 kaarten komen er meer signalen dan iemand kan uitzoeken, dus leren mensen ze te negeren. Met minder kaarten krijgt een signaal wel aandacht. Door training of een extra controleur worden signalen beter gezien, maar niemand heeft tijd om ze op te lossen. Ruimere grenzen verbergen echte problemen."
        }
      ],
      "parts": [
        {
          "id": "law",
          "title": "Wat de norm vraagt",
          "teach": [
            "In automotive vraagt IATF 16949 (de kwaliteitsnorm voor toeleveranciers in de auto-industrie, clausule 9.1.1.1) processtudies op elk nieuw productieproces, capability op het niveau dat in PPAP is goedgekeurd, en reactieplannen uit het control plan als een kenmerk instabiel of niet capabel is. Het AIAG-handboek SPC is de gangbare referentie.\n\nAuditors vragen de kaart én het bewijs van de reactie, niet alleen de kaart."
          ],
          "why": [
            "Een norm kan niet in een kaart kijken, dus vraagt de norm om bewijs. Een kaart tonen bewijst dat ze bestaat; de reactie op elk signaal tonen bewijst dat ze gebruikt wordt."
          ],
          "simpler": [
            "Denk aan een belastingaangifte. Alleen totalen opgeven is niet genoeg; de fiscus wil bonnetjes die de cijfers onderbouwen. Zo wil een auditor ook de vastlegging van wat er gedaan is, niet alleen de kaart."
          ],
          "ask": [
            "r2"
          ]
        },
        {
          "id": "choose",
          "title": "Kaarten kiezen en opheffen",
          "teach": [
            "Kaarten kiezen begint bij de bijzondere kenmerken en de FMEA-punten met hoog risico, met een voorkeur voor procesparameters stroomopwaarts. Hef een kaart op als het kenmerk lang stabiel en zeer capabel is, zeg Ppk boven 2 gedurende een jaar: zet het om naar een periodieke audit, een check per week of maand. Spreek dat af met de klant als het control plan de kaart noemt.\n\nEen kaart waar niemand op reageert, kost tijd en leert mensen alle kaarten te negeren."
          ],
          "why": [
            "Kaarten horen waar het risico het hoogst is. Een stabiel, zeer capabel kenmerk geeft zelden een signaal, en elke ongebruikte kaart laat mensen minder naar alle kaarten kijken."
          ],
          "simpler": [
            "Denk aan een prikbord vol oude mededelingen. Mensen stoppen met het bord lezen, en de mededeling die telt wordt niet gezien. De verouderde weghalen maakt de rest weer de moeite waard."
          ],
          "ask": [
            "r1"
          ]
        },
        {
          "id": "measure",
          "title": "Het programma meten",
          "teach": [
            "Meet het programma zelf. De reactiegraad (reaction rate) is het deel van de signalen met een vastgelegde reactie en oorzaak. Voeg toe: de tijd van signaal tot reactie, het verloop van de capability van sleutelkenmerken, en klachten op kenmerken met een kaart.\n\nAls vuistregel betekent een reactiegraad rond 9% dat de kaarten decoratie zijn; boven 90% sturen ze. Bespreek signalen kort in het dagelijkse of wekelijkse werkvloeroverleg, zodat teamleiders zien dat reacties ertoe doen."
          ],
          "why": [
            "Een kaart is alleen nuttig als signalen tot actie leiden. Het deel signalen met een vastgelegde reactie toont of de kaarten sturen of alleen aan de muur hangen."
          ],
          "simpler": [
            "Denk aan een postbak met klantbrieven. Tellen hoeveel brieven binnenkwamen zegt weinig; tellen hoeveel een antwoord kregen toont of iemand erom geeft. De reactiegraad doet dat voor signalen."
          ],
          "ask": [
            "r0"
          ]
        },
        {
          "id": "software",
          "title": "Software en alarmen",
          "teach": [
            "SPC-software gekoppeld aan de meetmiddelen verzamelt data, past regels toe en stuurt alarmen. De risico’s: duizenden kaarten die niemand opent, overal alle regels aan, wat loos alarm vermenigvuldigt, en operators die het gevoel voor hun proces kwijtraken.\n\nHoud een mens in de lus: elk alarm gaat naar iemand die de machine mag stilzetten, en de software legt vast wat die persoon deed."
          ],
          "why": [
            "Software vermenigvuldigt kaarten en alarmen sneller dan mensen kunnen volgen. Als de meeste alarmen loos zijn, leren mensen ze allemaal te negeren, dus een persoon met bevoegdheid moet in de lus blijven."
          ],
          "simpler": [
            "Denk aan een telefoon die de hele dag trilt van meldingen. Na verloop van tijd kijk je niet meer, en het bericht dat echt telt glipt voorbij. Alarmen werken alleen als er weinig zijn en iemand erop reageert."
          ],
          "ask": [
            "r3"
          ]
        },
        {
          "id": "thinking",
          "title": "SPC als denkwijze",
          "teach": [
            "Deming en Wheeler zeggen allebei dat SPC meer een manier van denken is dan een stapel kaarten. Het management moet ophouden operators ruis te laten verklaren (toevallige schommelingen die niets betekenen), tijd geven om signalen uit te zoeken, en systeemwijzigingen betalen als een proces stabiel maar niet capabel is.\n\nScherpe vraag aan de plantmanager: “Wie heeft deze maand een machine stilgezet vanwege een kaart, en wat gebeurde er met die persoon?”"
          ],
          "why": [
            "Het meeste variatie komt uit het systeem, dat alleen het management kan veranderen. Operators ruis laten verklaren verspilt de tijd van operators en verbergt de echte hefboom."
          ],
          "simpler": [
            "Denk aan een zeilboot in een storm. De bemanning valt niet te verwijten voor elke golf; als de boot te klein is voor de zee, moet de eigenaar voor groter materiaal betalen. Zo vraagt stabiel maar niet capabel om systeemwijzigingen."
          ],
          "example": {
            "kind": "faded",
            "text": "Een automotive toeleverancier met 3 lijnen en 140 kaarten krijgt een IATF-auditbevinding: “reactie op onbeheerste situaties niet aangetoond”. De data over drie maanden: 420 signalen, 38 met een vastgelegde reactie, dus 38 / 420 = 9%. Zestig kaarten staan op kenmerken met een Ppk boven 3 en gaven nooit een signaal.",
            "ask": "Maak het plan voor de komende drie maanden.",
            "reveal": "Eerst snoeien: zet de 60 zeer capabele kenmerken om naar periodieke audit, met instemming van de klant waar het control plan ze noemt. Stel op de overige kaarten de regels per kaart in en schrijf voor elke kaart een OCAP.\n\nMaak daarna reacties zichtbaar: elk signaal krijgt een notitie in het systeem, signalen worden dagelijks bij het lijnbord besproken, en de reactiegraad wordt een fabrieks-KPI met een doel boven 90%. Train de teamleiders en doe na drie maanden een interne heraudit met dezelfde getallen."
          },
          "ask": [
            "r4",
            "c0"
          ]
        }
      ],
      "said": "Wat engineers zeggen: “Honderdveertig kaarten en negen procent reactie. Laten we tachtig kaarten draaien waar mensen echt op reageren.”",
      "recall": [
        {
          "q": "Een fabriek telt bij hoeveel signalen op haar regelkaarten iemand opschreef wat de oorzaak was en wat er is gedaan. Dat is 95%. Wat mag je daaruit opmaken?",
          "hint": "Lees precies welke twee dingen er geteld en gedeeld worden. Welke conclusie heeft geen ander gegeven nodig?",
          "options": [
            "Het proces is stabiel, want signalen worden snel opgelost",
            "De grenzen staan goed, want er is weinig loos alarm",
            "De kaarten worden gebruikt, want op signalen volgt actie",
            "Het product is goed, want 95% van de signalen is opgelost"
          ],
          "answer": "De kaarten worden gebruikt, want op signalen volgt actie",
          "why": "Bij bijna elk signaal ging iemand kijken en deed er iets mee. Dat is precies waar een kaart voor is. Over het proces zelf zegt dit percentage niets: er kunnen veel of weinig signalen zijn geweest. Of het proces stabiel is, zie je aan het aantal signalen op de kaart."
        },
        {
          "q": "Een fabriek wil bij één kenmerk de regelkaart vervangen door een controle af en toe. Ppk zegt hoe ruim een proces binnen de eisen past; 1,33 is gangbaar. Bij welk kenmerk kan het het best?",
          "hint": "Een periodieke audit kijkt veel minder vaak. Bij welk kenmerk is het risico daarvan het kleinst?",
          "options": [
            "Een kenmerk dat een jaar stabiel is met Ppk boven 2",
            "Een veiligheidskenmerk dat vorige maand een signaal gaf",
            "Een nieuw proces dat pas twee weken geleden is gestart",
            "Een kenmerk met een Ppk van 1,1 en vaak een signaal"
          ],
          "answer": "Een kenmerk dat een jaar stabiel is met Ppk boven 2",
          "why": "Een jaar zonder verandering en veel ruimte tot de grens: de kaart vertelt daar bijna niets nieuws. Bij de andere kan het snel misgaan. Een veiligheidskenmerk met een signaal of een nieuw proces moet je juist vaak bekijken."
        },
        {
          "q": "IATF 16949 is de kwaliteitsnorm voor autoleveranciers. Een auditor bekijkt bij jullie een regelkaart. Er staan drie signalen op: punten buiten de grenzen. Waar vraagt hij vanwege die signalen naar?",
          "hint": "De auditor wil weten of de kaart meer is dan papier aan de muur. Aan welk spoor zie je dat mensen ermee werken?",
          "options": [
            "De berekening waar de grenzen op de kaart uit komen",
            "Het opleidingsbewijs van wie de punten heeft gezet",
            "Het klachtenoverzicht van de klant over die weken",
            "De notities van wat er na die punten is gedaan"
          ],
          "answer": "De notities van wat er na die punten is gedaan",
          "why": "Een regelkaart helpt pas als iemand op een signaal ingrijpt. De norm vraagt daarom een reactieplan, en bewijs dat je het volgt: wat was de oorzaak, wat is er gedaan, en waar zijn de verdachte stuks gebleven? De berekening van de grenzen kan ook aan bod komen, maar toont niet dat er is gereageerd."
        },
        {
          "q": "Software kan regelkaarten bewaken en alarm slaan volgens acht verschillende regels. Een fabriek zet alle regels aan, voor elke maat van elk onderdeel. Wat is het grootste risico?",
          "options": [
            "Mensen reageren na een tijd niet meer op de software",
            "De regels maken de grenzen te breed om een verschuiving te zien",
            "De regels spreken elkaar tegen, zodat het alarm uitblijft",
            "Operators stellen de machine bij voordat de regel iets ziet"
          ],
          "answer": "Mensen reageren na een tijd niet meer op de software",
          "why": "Elke regel slaat af en toe loos alarm. Met acht regels op honderden maten komt er de hele dag iets binnen waar niets aan de hand is. Na een week kijkt niemand meer, ook niet als er echt iets mis is. De grenzen zelf veranderen niet."
        },
        {
          "q": "Een fabriek gebruikt regelkaarten om op tijd te zien dat een proces verandert. Wat moet het management doen om dat te laten werken? Kies alle juiste antwoorden.",
          "kind": "all",
          "options": [
            "Operators toevallige schommelingen laten verklaren",
            "Mensen tijd geven om signalen uit te zoeken",
            "Betalen voor een beter proces als het rustig loopt maar te veel afkeur maakt",
            "De grenzen aanscherpen tot de meeste punten signaleren",
            "Mensen waarderen die een machine durfden stil te zetten om een signaal"
          ],
          "answers": [
            "Mensen tijd geven om signalen uit te zoeken",
            "Betalen voor een beter proces als het rustig loopt maar te veel afkeur maakt",
            "Mensen waarderen die een machine durfden stil te zetten om een signaal"
          ],
          "why": "Zonder tijd en rugdekking negeert de vloer elk signaal. Schommelt een proces alleen door toeval maar maakt het te veel afkeur, dan kan een operator dat niet oplossen: er is geld nodig voor een andere machine of methode. Uitleg vragen over toeval levert verzonnen oorzaken op."
        }
      ],
      "practice": [
        {
          "q": "Een fabriek wil dat haar regelkaarten echt gebruikt worden. Wat betekent elk begrip daarbij?",
          "kind": "match",
          "pairs": [
            [
              "Reactiegraad",
              "Deel van de signalen met een vastgelegde reactie en oorzaak"
            ],
            [
              "Periodieke audit",
              "Een wekelijkse of maandelijkse check in plaats van een kaart"
            ],
            [
              "Mens in de lus",
              "Elk alarm gaat naar iemand die de machine mag stilzetten"
            ],
            [
              "IATF 16949",
              "Vraagt reactieplannen, niet alleen kaarten"
            ]
          ],
          "why": "De reactiegraad laat zien of kaarten gebruikt worden: een laag cijfer betekent punten zetten voor de vorm. Is een proces lang stabiel, dan is een audit genoeg. Een alarm helpt alleen als iemand erbij mag ingrijpen, en de norm vraagt daar bewijs van."
        }
      ],
      "situation": {
        "scene": "De plantdirecteur van een gieterij vraagt je na een klantklacht om “SPC werkend te krijgen”. Er staan 200 kaarten in de SPC-software; de teamleiders zeggen dat ze geen tijd hebben om ernaar te kijken.",
        "ask": "Wat stel je voor in het eerste overleg?",
        "model": "Begin met getallen: hoeveel signalen per week, en welk deel kreeg een vastgelegde reactie? Snoei dan tot de kaarten die ertoe doen, vanuit de bijzondere kenmerken en de FMEA, en zet de zeer capabele om naar periodieke audit, met instemming van de klant. Elk overblijvend signaal krijgt een OCAP en een notitie, besproken bij het dagelijkse bord. En we volgen de reactiegraad als KPI, zodat we zien of het werkt.",
        "rubric": [
          "Meet eerst de huidige reactiegraad",
          "Snoeit de kaarten tot wat ertoe doet, met instemming van de klant",
          "Bouwt reageren in de dagelijkse routine in en volgt het"
        ]
      },
      "sayIt": "Leg een plantdirecteur in 60 seconden uit waarom minder kaarten tot betere procesbeheersing kan leiden.",
      "terms": [
        {
          "term": "IATF 16949",
          "def": "De kwaliteitsnorm voor toeleveranciers in de auto-industrie; eist processtudies en reactieplannen."
        },
        {
          "term": "Periodieke audit",
          "def": "Een check per week of maand in plaats van een lopende kaart, voor kenmerken die stabiel en zeer capabel zijn."
        },
        {
          "term": "Reactiegraad",
          "def": "Het deel van de signalen met een vastgelegde reactie en oorzaak; een maat voor of SPC wordt gebruikt."
        },
        {
          "term": "SPC-software",
          "def": "Software gekoppeld aan meetmiddelen die data verzamelt, regels toepast en alarmen stuurt."
        }
      ]
    }
  ]
};
