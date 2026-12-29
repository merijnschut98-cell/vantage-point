// Model cards of speak.voice: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 29 December 2026, not shown in the app.
const L = (nl, en) => ({ nl, en });
const OURS = L('Eigen tekening van Vantage Point', 'Our own Vantage Point drawing');

export default {
  'speak.voice.pace.words': {
    shape: 'rate',
    own: true,
    name: L('Twee soorten tempo', 'Two kinds of speed'),
    by: OURS,
    alt: L('Bovenaan spraak met pauzes: alles telt mee in de spreeksnelheid. Onderaan dezelfde spraak zonder pauzes: de articulatiesnelheid.', 'On top speech with pauses: all of it counts in the speaking rate. Below the same speech without pauses: the articulation rate.'),
    draw: {
      all: L('Spreeksnelheid', 'Speaking rate'), talk: L('pauzes tellen mee', 'pauses count'), pause: L('pauze', 'pause'),
      bare: L('Articulatiesnelheid', 'Articulation rate'), only: L('alleen het praten', 'only the talking'),
    },
    parts: [
      [L('Spreeksnelheid', 'Speaking rate'), L('Lettergrepen per seconde. De pauzes tellen mee.', 'Syllables per second. Here the pauses count.')],
      [L('Articulatiesnelheid', 'Articulation rate'), L('Hoe snel je praat: alleen het praten telt.', 'How fast you talk: only the talking counts.')],
      [L('Vergelijk met jezelf', 'Compare with yourself'), L('Er is geen norm waaraan je moet voldoen.', 'There is no norm you have to meet.')],
    ],
    work: L('Je maakt meer pauzes en praat verder even snel. Je spreeksnelheid gaat omlaag, je articulatiesnelheid blijft gelijk.', 'You pause more and otherwise talk as fast as before. Your speaking rate drops, your articulation rate stays the same.'),
  },

  'speak.voice.pause.keypoint': {
    shape: 'phrases',
    own: true,
    name: L('Pauze om je kernpunt', 'A pause around your point'),
    by: OURS,
    alt: L('Een zin in drie stukken: de aanloop, een pauze, het kernpunt, weer een pauze, en dan de rest.', 'A message in three pieces: the lead-in, a pause, the key point, another pause, then the rest.'),
    draw: {
      items: [
        { text: L('“Nog één ding over volgende week.”', '“One more thing about next week.”') },
        { gap: L('pauze', 'pause') },
        { text: L('“De audit is op dinsdag.”', '“The audit is on Tuesday.”'), on: true },
        { gap: L('pauze', 'pause') },
        { text: L('“Ik stuur straks de planning.”', '“I will send the plan later.”') },
      ],
    },
    parts: [
      [L('Ervoor', 'Before'), L('De stilte zegt: let op, nu komt het.', 'The silence says: listen, here it comes.')],
      [L('Kernpunt', 'Key point'), L('De datum, het besluit of het verzoek dat ze moeten onthouden.', 'The date, the decision or the request they must remember.')],
      [L('Erna', 'After'), L('De luisteraar krijgt tijd om het op te slaan.', 'The listener gets time to store it.')],
    ],
    work: L('“Nog één ding over volgende week.” Stil. “De audit is op dinsdag.” Stil. “Ik stuur straks de planning.”', '“One more thing about next week.” Silence. “The audit is on Tuesday.” Silence. “I will send the plan later.”'),
  },

  'speak.voice.chunk.vary': {
    shape: 'phrases',
    own: true,
    name: L('Denkgroepen en tempo', 'Thought groups and pace'),
    by: OURS,
    alt: L('Een update in blokjes: de context gaat vlot, het verzoek gaat trager en staat apart na een stilte.', 'An update in blocks: the context goes briskly, the request goes slower and stands apart after a silence.'),
    draw: {
      items: [
        { text: L('“Maandag viel de oven uit,”', '“The oven failed on Monday,”'), tag: L('vlot', 'brisk') },
        { text: L('“Bram was erbij,”', '“Bram was there,”'), tag: L('vlot', 'brisk') },
        { gap: L('stilte', 'silence') },
        { text: L('“ik vraag een monteur”', '“I’m asking for a fitter”'), on: true, tag: L('trager', 'slower') },
        { text: L('“voor twee dagen.”', '“for two days.”'), on: true, tag: L('trager', 'slower') },
      ],
    },
    parts: [
      [L('Denkgroep', 'Thought group'), L('Drie tot zeven woorden met één gedachte en daarna een kleine stilte.', 'Three to seven words carrying one thought, then a small silence.')],
      [L('Vlot', 'Brisk'), L('Context en wat iedereen al kent.', 'Context and what everyone already knows.')],
      [L('Trager', 'Slower'), L('Het getal, het besluit en het verzoek, met stilte ervoor.', 'The number, the decision and the request, with silence before.')],
    ],
    work: L('Vlot: “Maandag viel de oven uit,” “Bram was erbij,” en na een stilte trager: “ik vraag een monteur” “voor twee dagen.”', 'Brisk: “The oven failed on Monday,” “Bram was there,” and after a silence, slower: “I’m asking for a fitter” “for two days.”'),
  },

  'speak.voice.pitch.flat': {
    shape: 'tones',
    own: true,
    name: L('Vlak of levendig', 'Flat or lively'),
    by: OURS,
    alt: L('Twee toonlijnen: een vlakke die bijna op één hoogte blijft, en een levendige die stijgt bij nieuws en daalt als iets af is.', 'Two pitch lines: a flat one that stays at almost one height, and a lively one that rises for news and falls when done.'),
    draw: {
      panels: [
        { head: L('Vlak', 'Flat'), note: L('bijna één toon', 'almost one tone'), line: [50, 52, 49, 51, 50, 52, 50, 49] },
        { head: L('Levendig', 'Lively'), note: L('hoger bij nieuws, lager bij wat af is', 'higher for news, lower when done'), line: [45, 55, 90, 60, 50, 80, 40, 15] },
      ],
    },
    parts: [
      [L('Toonhoogte', 'Pitch'), L('De hoogte van je stem.', 'The height of your voice.')],
      [L('Melodie', 'Melody'), L('De beweging van die hoogte terwijl je praat.', 'The movement of that height while you talk.')],
      [L('Vlak', 'Flat'), L('Rustig, bijna één toon: de luisteraar hoort niet wat telt.', 'Calm, almost one tone: the listener can’t hear what matters.')],
      [L('Levendig', 'Lively'), L('Je stem gaat hoger bij nieuws, lager bij wat af is.', 'Your voice goes higher for news, lower when done.')],
    ],
    work: L('“De proef is gelukt.” Vlak gezegd klinkt het als een lijstje. Ga omhoog bij “gelukt” en je team hoort het nieuws.', '“The trial worked.” Said flat it sounds like a list. Go up on “worked” and your team hears the news.'),
  },

  'speak.voice.stress.meaning': {
    shape: 'stresswords',
    own: true,
    name: L('Eén zin, vier betekenissen', 'One sentence, four meanings'),
    by: OURS,
    alt: L('Dezelfde zin vier keer, steeds met nadruk op een ander woord en met wat het dan betekent.', 'The same sentence four times, each time stressing another word, with what it then means.'),
    draw: {
      words: [L('Wij', 'We'), L('testen', 'test'), L('vrijdag', 'Friday'), L('pomp 2', 'pump 2')],
      means: [L('niet de leverancier', 'not the supplier'), L('nog niet vervangen', 'not replacing yet'), L('niet op een andere dag', 'not on another day'), L('niet pomp 1', 'not pump 1')],
    },
    parts: [
      [L('Nadruk', 'Stress'), L('Het woord met nadruk zegt wat het niet is.', 'The stressed word says what it is not.')],
      [L('Zelfde woorden', 'Same words'), L('De zin verandert niet, de boodschap wel.', 'The sentence stays, the message changes.')],
      [L('Kies vooraf', 'Choose first'), L('Vraag je af wat de ander nu verkeerd zou kunnen denken.', 'Ask yourself what the other might get wrong now.')],
    ],
    work: L('“Wij testen vrijdag pomp 2.” Met nadruk op steeds een ander woord hoor je: niet de leverancier, nog niet vervangen, niet op een andere dag, niet pomp 1.', '“We test pump 2 on Friday.” Stress another word each time and you hear: not the supplier, not replacing yet, not on another day, not pump 1.'),
  },

  'speak.voice.stress.how': {
    shape: 'blocks',
    own: true,
    name: L('Drie manieren van klemtoon', 'Three ways to stress'),
    by: OURS,
    alt: L('Bovenaan klemtoon, daaronder drie manieren: toon, lengte en volume, elk met wat je doet.', 'Stress on top, below it three ways: pitch, length and volume, each with what you do.'),
    draw: {
      note: L('Zo valt een woord op', 'How a word stands out'), top: L('Klemtoon', 'Stress'),
      points: [L('Toon', 'Pitch'), L('Lengte', 'Length'), L('Volume', 'Volume')],
      under: [L('hoger, met een sprong', 'higher, with a jump'), L('het woord iets rekken', 'stretch the word'), L('iets luider', 'a bit louder')],
    },
    parts: [
      [L('Toon', 'Pitch'), L('Zet het woord op een andere toon, meestal hoger, met een sprong.', 'Put the word on another pitch, usually higher, with a jump.')],
      [L('Lengte', 'Length'), L('Houd de klinker vast: je mag het woord iets rekken.', 'Hold the vowel: you may stretch the word a little.')],
      [L('Volume', 'Volume'), L('Iets luider, niet hard.', 'A bit louder, not loud.')],
    ],
    work: L('Zo valt een woord op: “De storing zat in de SENSOR.” Maak “sensor” iets hoger en langer. Harder roepen is meestal niet nodig.', 'How a word stands out: “The fault was in the SENSOR.” Make “sensor” a bit higher and longer. Shouting it is rarely needed.'),
  },

  'speak.voice.endings.rise': {
    shape: 'tones',
    own: true,
    name: L('Dalend of stijgend einde', 'Falling or rising end'),
    by: OURS,
    alt: L('Twee toonlijnen: bij een besluit zakt de stem aan het eind, bij een vraag gaat hij omhoog.', 'Two pitch lines: for a decision the voice drops at the end, for a question it goes up.'),
    draw: {
      panels: [
        { head: L('Dalend einde', 'Falling end'), note: L('klinkt als: dit is af', 'sounds like: this is settled'), line: [55, 62, 58, 65, 60, 55, 35, 10] },
        { head: L('Stijgend einde', 'Rising end'), note: L('klinkt als: vraag of twijfel', 'sounds like: question or doubt'), line: [40, 46, 42, 48, 44, 50, 70, 95] },
      ],
    },
    parts: [
      [L('Dalend', 'Falling'), L('Klinkt als: dit is af. Voor een mededeling, besluit of verzoek.', 'Sounds like: this is settled. For a statement, decision or request.')],
      [L('Stijgend', 'Rising'), L('Klinkt als: vraag of twijfel. Ook voor een opsomming waarin nog iets komt.', 'Sounds like: question or doubt. Also for a list with more to come.')],
      [L('Let op', 'Watch out'), L('Stijg je bij een besluit, dan hoort de ander: weet je het zeker?', 'Rise on a decision and the other hears: are you sure?')],
    ],
    work: L('“We starten om zeven uur.” Zak op “uur”. “Red je dat?” Daar mag je stem omhoog.', '“We start at seven.” Drop on “seven”. “Can you make that?” There your voice may rise.'),
  },

  'speak.voice.melody.weight': {
    shape: 'tones',
    own: true,
    name: L('Gewicht of energie', 'Weight or energy'),
    by: OURS,
    alt: L('Twee melodieën: voor gewicht een lage lijn met weinig beweging die daalt, voor energie een hogere lijn die veel beweegt.', 'Two melodies: for weight a low line with little movement that falls, for energy a higher line that moves a lot.'),
    draw: {
      panels: [
        { head: L('Gewicht', 'Weight'), note: L('lager, trager, weinig beweging', 'lower, slower, little movement'), line: [30, 34, 28, 32, 24, 10] },
        { head: L('Energie', 'Energy'), note: L('hoger, sneller, meer beweging', 'higher, faster, more movement'), line: [50, 85, 45, 90, 55, 95, 60, 88, 50] },
      ],
    },
    parts: [
      [L('Gewicht', 'Weight'), L('Voor een besluit, slecht nieuws of een afspraak.', 'For a decision, bad news or an agreement.')],
      [L('Energie', 'Energy'), L('Hoger, sneller, meer beweging: voor een kick-off of een compliment.', 'Higher, faster, more movement: for a kick-off or a compliment.')],
      [L('Kies vooraf', 'Choose first'), L('Vraag je af wat deze boodschap nodig heeft, en begin dan.', 'Ask yourself what this message needs, then start.')],
    ],
    work: L('“De levering is afgezegd” zeg je laag en rustig. “Het team heeft de prijs gewonnen” mag omhoog en omlaag.', '“The delivery is cancelled” you say low and calm. “The team has won the award” may go up and down.'),
  },

  'speak.voice.breath.machine': {
    shape: 'voicebox',
    name: L('Longen, stembanden, mond', 'Lungs, vocal folds, mouth'),
    by: L('Bron en filter naar Gunnar Fant, 1960; eigen tekening', 'Source and filter after Gunnar Fant, 1960; our own drawing'),
    source: 'https://en.wikipedia.org/wiki/Gunnar_Fant',
    alt: L('Van boven naar beneden: de longen geven lucht, de stembanden maken geluid, keel en mond vormen er woorden van.', 'From top to bottom: the lungs give air, the vocal folds make sound, throat and mouth shape it into words.'),
    draw: {
      stages: [
        { name: L('Longen', 'Lungs'), does: L('de luchtvoorraad', 'the air supply') },
        { name: L('Stembanden', 'Vocal folds'), does: L('de bron van het geluid', 'the source of the sound') },
        { name: L('Mond en neus', 'Mouth and nose'), does: L('het filter: kleur en woorden', 'the filter: colour and words') },
      ],
    },
    parts: [
      [L('Lucht', 'Air'), L('Je longen zijn de luchtvoorraad. Een rustige stroom is genoeg.', 'Your lungs are the air supply. A calm stream is enough.')],
      [L('Bron', 'Source'), L('Je stembanden, de bron van het geluid, gaan snel open en dicht.', 'Your vocal folds, the source of the sound, open and close fast.')],
      [L('Filter', 'Filter'), L('Keel, mond en neus zijn het filter: kleur en woorden, met tong en lippen.', 'Throat, mouth and nose are the filter: colour and words, with tongue and lips.')],
    ],
    work: L('Ben je verkouden en zit je neus dicht, dan trillen je stembanden nog, maar het filter is anders: je klinkt dof.', 'With a blocked nose your vocal folds still vibrate, but the filter has changed: you sound dull.'),
  },

  'speak.voice.breath.lowhigh': {
    shape: 'torso',
    own: true,
    name: L('Laag en hoog ademen', 'Low and high breathing'),
    by: OURS,
    alt: L('Twee bovenlijven: bij laag ademen zakt het middenrif en komt de buik naar buiten; bij hoog ademen gaan de schouders omhoog.', 'Two torsos: in low breathing the diaphragm drops and the belly moves out; in high breathing the shoulders go up.'),
    draw: {
      low: { name: L('Laag', 'Low'), note: L('middenrif zakt, buik en ribben naar buiten', 'diaphragm drops, belly and ribs move out') },
      high: { name: L('Hoog', 'High'), note: L('schouders en borst omhoog, kortere adem', 'shoulders and chest up, shorter breath') },
    },
    parts: [
      [L('Laag', 'Low'), L('Je middenrif zakt, buik en ribben naar buiten, schouders rustig.', 'Your diaphragm drops, belly and ribs move out, shoulders still.')],
      [L('Hoog', 'High'), L('Schouders en borst omhoog, kortere adem: je neemt minder lucht.', 'Shoulders and chest up, shorter breath: you take in less air.')],
      [L('Houding', 'Posture'), L('Voeten plat, rug lang, kin recht: zo hebben ribben en middenrif ruimte.', 'Feet flat, back long, chin level: ribs and diaphragm get room.')],
    ],
    work: L('Leg voor je overleg een hand op je buik. Beweegt de hand mee en blijven je schouders liggen, dan adem je laag.', 'Before your meeting put a hand on your belly. If the hand moves and your shoulders stay put, you are breathing low.'),
  },

  'speak.voice.breathpoints.places': {
    shape: 'phrases',
    own: true,
    name: L('Waar adem je?', 'Where do you breathe?'),
    by: OURS,
    alt: L('Twee zinnen in stukken. Na een punt en na een komma mag je ademen, tussen een lidwoord en zijn woord niet.', 'Two sentences in pieces. You may breathe after a full stop and a comma, not between an article and its noun.'),
    draw: {
      items: [
        { text: L('“De pers draait weer.”', '“The press is running again.”') },
        { gap: L('adem', 'breathe') },
        { text: L('“Vanaf maandag,”', '“From Monday,”') },
        { gap: L('adem', 'breathe') },
        { text: L('“controleren we de”', '“we check the”') },
        { gap: L('hier niet', 'not here'), bad: true },
        { text: L('“matrijs elke ochtend.”', '“mould every morning.”') },
      ],
    },
    parts: [
      [L('Goed', 'Good'), L('Waar een zin of stukje eindigt, en voor een nieuw idee.', 'Where a sentence or piece ends, and before a new idea.')],
      [L('Niet goed', 'Not good'), L('Midden in een groep, of als het slot van je zin nog moet komen.', 'In the middle of a group, or with the close of your sentence still to come.')],
      [L('Vooraf', 'Beforehand'), L('Zet de streepjes in je tekst voor je begint.', 'Mark the places in your text before you start.')],
    ],
    work: L('“De pers draait weer.” “Vanaf maandag,” “controleren we de” “matrijs elke ochtend.” Adem na de eerste twee stukken, hier niet na “de”.', '“The press is running again.” “From Monday,” “we check the” “mould every morning.” Breathe after the first two pieces, not here after “the”.'),
  },

  'speak.voice.calm.exhale': {
    shape: 'curve',
    own: true,
    name: L('Lange uitademing', 'The long out-breath'),
    by: OURS,
    alt: L('Een lijn van de lucht in je longen: kort en steil omhoog bij het inademen, lang en rustig omlaag bij het uitademen.', 'A line of the air in your lungs: short and steep up breathing in, long and gentle down breathing out.'),
    draw: {
      x: L('tijd', 'time'), y: L('lucht in je longen', 'air in your lungs'),
      line: [[0, 10], [15, 45], [30, 80], [53, 60], [76, 33], [100, 10]],
      zones: [{ to: 30, label: L('in', 'in') }, { to: 100, label: L('uit, langer', 'out, longer') }],
    },
    parts: [
      [L('In', 'In'), L('Rustig door je neus, zoals altijd: zo komt er lucht in je longen. Niet dieper.', 'Calmly through your nose, as always: that puts air in your lungs. No deeper.')],
      [L('Uit', 'Out'), L('Langzaam door licht getuite lippen, langer dan in.', 'Slowly through lightly pursed lips, longer than in.')],
      [L('Hoe lang', 'How long'), L('Ongeveer een minuut, in je eigen tempo. Licht in je hoofd of tintelende handen? Adem weer gewoon.', 'About a minute, at your own pace. Light-headed or tingling hands? Breathe normally again.')],
    ],
    work: L('In de lift naar een klant: twee of drie rustige keren uit, langer dan in. Niemand ziet het.', 'In the lift up to a client: two or three calm breaths out, longer than in. Nobody sees it.'),
  },

  'speak.voice.volume.loud': {
    shape: 'aim',
    own: true,
    name: L('Harder of gericht', 'Louder or aimed'),
    by: OURS,
    alt: L('Boven: hard praten gaat alle kanten op. Onder: projectie richt de stem op de luisteraar achterin.', 'Top: talking loud goes in all directions. Below: projection aims the voice at the listener at the back.'),
    draw: {
      loud: { name: L('Alleen harder', 'Only louder'), note: L('alle kanten op, en je forceert', 'all directions, and you strain') },
      aimed: { name: L('Projectie', 'Projection'), note: L('gericht op wie achterin zit', 'aimed at the person at the back') },
    },
    parts: [
      [L('Volume', 'Volume'), L('Hoe hard je klinkt. Alleen harder gaat alle kanten op, en je forceert.', 'How loud you sound. Only louder goes in all directions, and you strain.')],
      [L('Projectie', 'Projection'), L('Je stem, gericht op wie achterin zit, komt aan zonder forceren.', 'Your voice, aimed at the person at the back, arrives without strain.')],
      [L('Zo doe je dat', 'How'), L('Richt op de plek van de ander, adem gelijkmatig uit en spreek duidelijk.', 'Aim at where they sit, breathe out evenly and speak clearly.')],
    ],
    work: L('In de hal stelt iemand achterin een vraag. Kijk hem aan en antwoord naar die plek, niet naar de tafel voor je.', 'In the hall someone at the back asks a question. Look at him and answer towards that spot, not at the table in front of you.'),
  },

  'speak.voice.finish.strong': {
    shape: 'tones',
    own: true,
    name: L('Helder tot het eind', 'Clear to the end'),
    by: OURS,
    alt: L('Twee lijnen van het volume in een zin: bij de ene zakt het aan het eind weg, bij de andere blijft het tot het laatste woord.', 'Two lines of volume in a sentence: in one it fades at the end, in the other it holds to the last word.'),
    draw: {
      panels: [
        { head: L('Volume zakt weg', 'Volume fades'), note: L('het laatste woord verdwijnt', 'the last word is lost'), line: [70, 74, 70, 68, 60, 42, 22, 6] },
        { head: L('Volume blijft', 'Volume holds'), note: L('het laatste woord komt aan', 'the last word arrives'), line: [70, 74, 70, 72, 69, 70, 68, 68] },
      ],
    },
    parts: [
      [L('Adem door', 'Breathe on'), L('Bewaar lucht voor het einde van je zin.', 'Save air for the end of your sentence.')],
      [L('Maak af', 'Finish'), L('Zeg de laatste medeklinker helemaal.', 'Say the final consonant in full.')],
      [L('Toon', 'Pitch'), L('Je toon mag wel dalen, dat klinkt afgerond. Je volume niet.', 'Your pitch may drop, that sounds finished. Your volume should not.')],
      [L('Verschil', 'Difference'), L('Volume zakt weg: het laatste woord verdwijnt. Volume blijft: het laatste woord komt aan.', 'Volume fades: the last word is lost. Volume holds: the last word arrives.')],
    ],
    work: L('“De keuring is donderdag.” Hoort de ander “donder…”, dan was je lucht op. Zeg de zin opnieuw, tot en met de g.', '“The inspection is on Thursday.” If they hear “Thurs…”, you ran out of air. Say it again, to the end of the word.'),
  },

  'speak.voice.presence.together': {
    shape: 'triangle',
    own: true,
    name: L('Tempo, toonhoogte, volume', 'Pace, pitch, volume'),
    by: OURS,
    alt: L('Een driehoek met tempo, toonhoogte en volume als zijden en uitstraling in het midden.', 'A triangle with pace, pitch and volume as its sides and presence in the middle.'),
    draw: {
      sides: [L('Tempo', 'Pace'), L('Toonhoogte', 'Pitch'), L('Volume', 'Volume')],
      plain: true,
      inside: L('Uitstraling', 'Presence'),
      note: L('wie aan één trekt, beweegt alle drie', 'pull one and all three move'),
    },
    parts: [
      [L('Sneller', 'Faster'), L('Maakt je vaak ook hoger en vlakker.', 'Often makes you higher and flatter too.')],
      [L('Harder', 'Louder'), L('Maakt je tempo vaak gejaagd.', 'Often makes your pace rushed.')],
      [L('Uitstraling', 'Presence'), L('De drie passen samen bij wat je wilt zeggen. Wie aan één trekt, beweegt alle drie.', 'The three together fit what you want to say. Pull one and all three move.')],
    ],
    work: L('Je merkt dat je in een discussie harder gaat. Vertraag dan ook bewust, anders klinkt het gejaagd.', 'You notice you get louder in a discussion. Then slow down on purpose too, or it sounds rushed.'),
  },
};
