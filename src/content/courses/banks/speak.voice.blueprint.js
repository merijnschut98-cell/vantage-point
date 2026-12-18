// Blueprint speak.voice: per topic and level what the level tests (aims) and the real misconceptions
// a distractor can use (traps), in nl and en. The brief for the bank writer and the anchor for the AI test generator.
// Speaking rules: no calculation items, tap answers first, and never claim the app measures what it does not
// (it reads pace, pauses, phrases, pitch, endings and volume roughly; resonance and clarity you hear yourself; nothing is a medical measurement).
const L = (aimsNl, aimsEn, trapsNl, trapsEn) => ({ aims: { nl: aimsNl, en: aimsEn }, traps: { nl: trapsNl, en: trapsEn } });
export default {
  module: "speak.voice",
  topics: {
    pace: {
      1: L(
        ["Tempo lezen als eigen basislijn in plaats van norm: spreeksnelheid (met pauzes) en articulatiesnelheid (zonder), en zien dat spanning versnelt zonder dat je het zelf merkt."],
        ["Read pace as your own baseline rather than a norm: speaking rate (pauses in) and articulation rate (pauses out), and see that nerves speed you up without you noticing."],
        ["Een norm of een getal van een collega zien als doel.", "Spreeksnelheid en articulatiesnelheid door elkaar halen.", "Denken dat een snel tempo zelfvertrouwen uitstraalt.", "Woorden per minuut eerlijker vinden dan lettergrepen per seconde.", "Denken dat je zelf hoort dat je versnelt."],
        ["Seeing a norm or a colleague’s number as the goal.", "Mixing up speaking rate and articulation rate.", "Thinking a fast pace signals confidence.", "Finding words per minute fairer than syllables per second.", "Thinking you hear yourself speeding up."],
      ),
      2: L(
        ["Een pauze inzetten waar ze telt: voor en na het kernpunt, met de mond dicht, en in het beeld kijken of de pauze staat waar de streep stond."],
        ["Use a pause where it counts: before and after the key point, with your mouth closed, and check in the picture that the pause sits where the bar stood."],
        ["Meer pauzes zien als beter, ongeacht de plek.", "Het kernpunt luider of sneller zeggen in plaats van er stilte omheen te zetten.", "Een opname beoordelen als geslaagd of mislukt.", "Het kernpunt bij de kleine punten aan het eind noemen."],
        ["Seeing more pauses as better, wherever they sit.", "Saying the key point louder or faster instead of putting silence around it.", "Judging a take as passed or failed.", "Mentioning the key point at the end with the small items."],
      ),
      3: L(
        ["Het tempo bewust afwisselen: denkgroepen van drie tot zeven woorden, vlot door de context en trager op wat telt, en wachttijd na een vraag."],
        ["Vary pace on purpose: thought groups of three to seven words, brisk through the context and slower on what counts, and wait time after a question."],
        ["Alles traag zeggen om belangrijk te klinken.", "Een lange zin harder of gelijkmatig langzamer lezen in plaats van opsplitsen.", "Een vraag na een seconde zelf redden met een voorbeeld.", "Meteen antwoorden om te laten zien dat je het weet."],
        ["Saying everything slowly to sound important.", "Reading a long sentence louder or evenly slower instead of splitting it.", "Rescuing a question yourself with an example after a second.", "Answering at once to show you know the subject."],
      ),
      4: L(
        ["Stilte afwegen en afstemmen op wie luistert: kort of benoemd bij tijdsdruk, korter voor wie stilte als afkeuring leest, anders voor anderstaligen en online, en een tempoprofiel over weken lezen."],
        ["Weigh silence and tune it to who is listening: short or named under time pressure, shorter for those who read silence as disapproval, different for non-native listeners and online, and read a pace profile over weeks."],
        ["Twee tellen zwijgen als vaste regel, ook in een crisis.", "Een opvuller of herhaling gebruiken om de stilte te vullen.", "Eén snelle dag zien als je echte tempo.", "Hetzelfde tempo en dezelfde grapjes voor elke luisteraar.", "Het tempoprofiel vergelijken met collega’s."],
        ["Two counts of silence as a fixed rule, even in a crisis.", "Using a filler or repetition to fill the silence.", "Seeing one fast day as your real pace.", "The same pace and the same jokes for every listener.", "Comparing the pace profile with colleagues."],
      ),
    },
    pitch: {
      1: L(
        ["Toonhoogte en melodie uit elkaar houden: er is geen goede toon, het bereik op de sirene is alleen om met jezelf te vergelijken, en een vlakke stem laat niet horen wat telt."],
        ["Keep pitch and melody apart: there is no right note, the siren range is only for comparing with yourself, and a flat voice does not show what matters."],
        ["Hoger of lager praten zien als overtuigender.", "Het bereik van de sirene zien als maat voor een goede stem of om met een collega te vergelijken.", "Een vlakke stem serieuzer vinden.", "Levendig zien als overdreven.", "Denken dat de app de comfortabele toon beoordeelt."],
        ["Seeing a higher or lower voice as more convincing.", "Seeing the siren range as a measure of a good voice or for comparing with a colleague.", "Finding a flat voice more serious.", "Seeing lively as overdone.", "Thinking the app judges the comfortable note."],
      ),
      2: L(
        ["Klemtoon laten antwoorden op de vraag van de luisteraar, hem maken met toon en lengte (volume hooguit als extra), en per zin één of twee kernwoorden kiezen."],
        ["Let stress answer the listener’s question, make it with pitch and length (volume at most as an extra), and choose one or two key words per sentence."],
        ["Het woord stressen dat net niet bij de vraag past.", "Harder gaan als eerste middel.", "Elk woord laten opvallen.", "Een kernwoord sneller of lager zeggen om het te laten opvallen."],
        ["Stressing the word that does not fit the question.", "Going louder as the first means.", "Making every word stand out.", "Saying a key word faster or lower to make it stand out."],
      ),
      3: L(
        ["Zinseinden kiezen: dalend voor een besluit of mededeling, stijgend voor een echte vraag, een opsomming of twijfel; een hoog hangend einde klinkt alsof er nog iets komt."],
        ["Choose sentence endings: falling for a decision or statement, rising for a real question, a list or doubt; a high-hanging end sounds as if more is coming."],
        ["Een stijgend einde zien als altijd fout.", "Een dalend einde zien als te ver zakken of te hard klinken.", "Een zin die hoog blijft hangen als afgerond horen.", "Het zinseinde laten afhangen van de lengte van het deel."],
        ["Seeing a rising end as always wrong.", "Seeing a falling end as dropping too far or sounding too harsh.", "Hearing a sentence that hangs high as finished.", "Letting the sentence ending depend on the length of the part."],
      ),
      4: L(
        ["Melodie afstemmen op de boodschap: gewicht (lager, trager, minder beweging) voor een besluit of slecht nieuws, energie (meer beweging, sneller, hoger) voor een kick-off of compliment."],
        ["Fit melody to the message: weight (lower, slower, less movement) for a decision or bad news, energy (more movement, faster, higher) for a kick-off or compliment."],
        ["Één melodie voor elke boodschap, om consequent te klinken.", "Een kick-off op één lage toon zien als rustig en sterk.", "Slecht nieuws met een opgewekte stem als vriendelijk zien.", "Energie en gewicht omdraaien."],
        ["One melody for every message, to sound consistent.", "Seeing a kick-off on one low note as calm and strong.", "Seeing bad news in a cheerful voice as friendly.", "Swapping energy and weight."],
      ),
    },
    breath: {
      1: L(
        ["Begrijpen hoe stem ontstaat (lucht, stembanden, mond) en dat een rustige, lage ademhaling zonder forceren een goede basis is; geen adem inhouden en niet snel ademen."],
        ["Understand how voice is made (air, vocal folds, mouth) and that calm, low breathing without forcing is a good base; no breath holds and no fast breathing."],
        ["Meer lucht erdoorheen jagen om sterker te klinken.", "De adem inhouden of snel ademen om de longen voor te bereiden.", "Denken dat de lucht er niet toe doet omdat de stembanden het geluid maken.", "De houdingscontrole laten afhangen van een stijve, rechte rug.", "De laatste lucht eruit persen bij de lange sss en aaa."],
        ["Pushing more air through to sound stronger.", "Holding the breath or breathing fast to prepare the lungs.", "Thinking air does not matter because the vocal folds make the sound.", "Letting the posture check depend on a stiff, straight back.", "Squeezing out the last air in the long sss and aaa."],
      ),
      2: L(
        ["Ademplekken kiezen op pauzes en gedachten: na een punt, na een komma die afsluit en voor een nieuw idee, niet tussen lidwoord en zelfstandig naamwoord of vlak voor het laatste woord."],
        ["Choose breathing places at pauses and thoughts: after a full stop, after a comma that closes off and before a new idea, not between an article and its noun or just before the last word."],
        ["Overal ademen waar de zin lang is, ook midden in een groep.", "Alles in één ademgroep persen om sneller klaar te zijn.", "Een ademgroep van een paar seconden zien als te kort.", "Het laatste woord van de zin als goede ademplek zien."],
        ["Breathing anywhere the sentence is long, even in the middle of a group.", "Squeezing everything into one breath group to finish sooner.", "Seeing a breath group of a few seconds as too short.", "Seeing the last word of the sentence as a good breathing place."],
      ),
      3: L(
        ["Spanning bijsturen met de adem: spanning is een lichaamsreactie, de lange uitademing werkt via de rustige uitademing (niet dieper, niet sneller, niet inhouden), en een herstart geeft rust terug."],
        ["Steer tension with the breath: tension is a bodily reaction, the long exhale works through the calm out-breath (not deeper, not faster, no holding), and a restart restores calm."],
        ["Spanning zien als zwakte of gebrek aan voorbereiding.", "Een paar grote, snelle ademhalingen of de adem inhouden om te kalmeren.", "Dieper inademen zien als de kern van de oefening.", "Harder praten om de spanning te verbergen."],
        ["Seeing tension as weakness or lack of preparation.", "A few big, fast breaths or holding the breath to calm down.", "Seeing deeper breathing as the core of the exercise.", "Talking louder to cover up the tension."],
      ),
      4: L(
        ["Een stemdag plannen en signalen lezen: rust en water, het ochtend-avondbeeld is geen medische meting, ongeveer drie weken schor dan huisarts, eerder bij pijn, slikken, bloed, knobbel of plotseling wegvallen, en bij moeite met ademen meteen hulp."],
        ["Plan a voice day and read the signs: rest and water, the morning-evening picture is no medical measurement, about three weeks hoarse then the GP, sooner with pain, swallowing, blood, a lump or sudden loss, and with trouble breathing urgent help."],
        ["De ochtend-avondvergelijking van de app zien als bewijs van stembandschade.", "Een schorre dag na een lange dag of verkoudheid zien als reden voor haast.", "Bij moeite met ademen eerst drie weken of een afspraak afwachten.", "Rust en water zien als vervanging van de huisarts bij blijvende klachten.", "Een droge keel of een vermoeide stem aan het eind van de dag zien als alarmsignaal voor de huisarts."],
        ["Seeing the app’s morning-evening comparison as proof of vocal fold damage.", "Seeing one hoarse day after a long day or a cold as a reason to hurry.", "Waiting three weeks or booking an appointment first with trouble breathing.", "Seeing rest and water as a replacement for the GP with lasting trouble.", "Seeing a dry throat or a tired voice at the end of the day as an alarm signal for the GP."],
      ),
    },
    clarity: {
      1: L(
        ["Volume en projectie uit elkaar houden en weten wat de app wel en niet laat zien: klank meet hij niet, volumegetallen zijn relatief per telefoon, en een losse kaak geeft de klinkers ruimte."],
        ["Keep volume and projection apart and know what the app does and does not show: it does not measure resonance, volume numbers are relative per phone, and a loose jaw gives the vowels room."],
        ["Denken dat de app klank of resonantie beoordeelt.", "Volumegetallen van twee telefoons of twee mensen vergelijken.", "Een hoger volumegetal zien als betere projectie.", "Projectie zien als harder praten.", "Een stijve kaak zien als hulp voor de klinkers."],
        ["Thinking the app judges resonance.", "Comparing volume numbers of two phones or two people.", "Seeing a higher volume number as better projection.", "Seeing projection as talking louder.", "Seeing a stiff jaw as help for the vowels."],
      ),
      2: L(
        ["Het zinseinde helder houden: de toon mag dalen maar het volume en de laatste medeklinker blijven, en de app hoort niet of woorden helder zijn (alleen tempo en volume)."],
        ["Keep the sentence ending clear: the pitch may fall but the volume and the last consonant stay, and the app cannot hear whether words are clear (only pace and volume)."],
        ["Het volume laten zakken om afgerond te klinken.", "Toon en volume allebei vlak houden.", "De app laten beoordelen of woorden helder zijn.", "Het laatste woord sneller zeggen zodat het niet wegzakt."],
        ["Letting the volume drop to sound finished.", "Keeping both pitch and volume level.", "Letting the app judge whether words are clear.", "Saying the last word faster so it does not fade."],
      ),
      3: L(
        ["Je stem afstemmen op de ruimte: in lawaai recht voor de ander en korte zinnen, op de werkvloer de regels voor gehoorbescherming (beschikbaar boven 80 dB(A), dragen vanaf 85 dB(A)), en op telefoon of Teams een vaste microfoonafstand."],
        ["Fit your voice to the room: in noise right in front of the other person and short sentences, on the floor the hearing protection rules (available above 80 dB(A), worn from 85 dB(A)), and on a phone or Teams a fixed microphone distance."],
        ["Gehoorbescherming al vanaf 80 dB(A) verplicht dragen of pas vanaf 85 dB(A) iets van de werkgever vragen.", "Vanaf de zijkant praten of zachter praten in lawaai.", "Een hogere toon of meer snelheid op de telefoon om klanken terug te krijgen.", "Dichter bij de microfoon gaan als je zacht praat."],
        ["Wearing hearing protection from 80 dB(A) already, or expecting something from the employer only from 85 dB(A).", "Speaking from the side or speaking softer in noise.", "A higher pitch or more speed on the phone to get sounds back.", "Moving closer to the microphone when speaking softly."],
      ),
      4: L(
        ["Tempo, toonhoogte en volume samen inzetten voor de situatie: voor een belangrijk punt iets langzamer, lager, wat meer volume en een pauze, en het stemprofiel lezen als verloop over weken, vier weken tussen basistekstopnames."],
        ["Use pace, pitch and volume together for the situation: for an important point a little slower, lower, a bit more volume and a pause, and read the voice profile as a trend over weeks, four weeks between baseline recordings."],
        ["Het belangrijke punt luider en sneller zeggen.", "Het belangrijke punt even natuurlijk laten klinken als de rest.", "De energieversie (sneller, meer beweging) gebruiken voor gewicht.", "Het stemprofiel vergelijken met collega’s of na één opname beoordelen."],
        ["Saying the important point louder and faster.", "Making the important point sound as natural as the rest.", "Using the energy version (faster, more movement) for weight.", "Comparing the voice profile with colleagues or judging it after one recording."],
      ),
    },
  },
};
