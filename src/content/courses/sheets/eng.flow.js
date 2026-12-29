// Cheat sheet (Spiekkaart) of eng.flow: the worked example of docs/superpowers/specs/2026-12-24-cheat-sheet-design.md.
// Every line names the lesson text it stands on (src) and carries the stamp of that text (at); terms are copies of the
// lesson's own terms; model (may be left out) is the id of a model card of the topic. Checked by ../validatesheet.js.
const L = (nl, en) => ({ nl, en });

export default {
  id: 'eng.flow',
  topics: [
    {
      id: 'takt',
      model: 'eng.flow.takt.lead',
      core: { src: 'eng.flow.takt', at: 'f2cfc207', t: L('Ligt de cyclustijd boven de takt, dan haalt de lijn de klantvraag niet.', 'If cycle time is above takt, the line misses customer demand.') },
      ask: { src: 'eng.flow.takt#which', at: '5d7de5df', t: L('“Is dat de machinecyclus, of de tijd tussen goede producten?”', '“Is that the machine cycle, or the time between good parts?”') },
      num: { src: 'eng.flow.takt#cycle', at: '0171d5b5', t: L('Engineers plannen de cyclustijd meestal op 85 tot 90% van de takt.', 'Engineers usually plan cycle time at 85 to 90% of takt.') },
      warn: { src: 'eng.flow.balance#yamazumi', at: 'f70c9e54', t: L('Balanceren op oude standaardtijden: vraag wanneer de taaktijden voor het laatst op de lijn zijn gemeten.', 'Balancing on old standard times: ask when the task times were last measured on the line.') },
      terms: [
        { src: 'eng.flow.takt', i: 0, t: L('Takttijd', 'Takt time'), d: L('Netto beschikbare tijd gedeeld door de klantvraag: het tempo dat je nodig hebt.', 'Net available time divided by customer demand: the pace you need.') },
        { src: 'eng.flow.takt', i: 1, t: L('Cyclustijd', 'Cycle time'), d: L('De echte tijd tussen twee goede producten van een station of lijn.', 'The real time between two good parts off a station or line.') },
        { src: 'eng.flow.takt', i: 2, t: L('Doorlooptijd', 'Lead time'), d: L('De totale kalendertijd die één product in het proces zit, wachten meegerekend.', 'Total calendar time one part spends in the process, waiting included.') },
      ],
    },
    {
      id: 'bottleneck',
      core: { src: 'eng.flow.bottleneck', at: '48bca8c5', t: L('De langzaamste stap bepaalt de output van de hele lijn.', 'The slowest step sets the output of the whole line.') },
      ask: { src: 'eng.flow.bottleneck#shift', at: '4efb85b9', t: L('“Welke machine mag nooit stilstaan?”', '“Which machine must never stand still?”') },
      num: { src: 'eng.flow.capacity#reserve', at: 'e5034b8b', t: L('Plan de bottleneck op zo’n 80 tot 85% van wat hij echt kan maken.', 'Plan the bottleneck at around 80 to 85% of what it can really make.') },
      warn: { src: 'eng.flow.bottleneck#spot', at: '722912f2', t: L('Een grote stapel kan nog van de storing van gisteren zijn. Het echte teken: welke machine continu draait.', 'A big pile can be left over from yesterday’s breakdown. The real tell: which machine runs all the time.') },
      terms: [
        { src: 'eng.flow.bottleneck', i: 0, t: L('Bottleneck', 'Bottleneck'), d: L('De langzaamste stap, die de output van de hele lijn bepaalt. Ook constraint of knelpunt.', 'The slowest step, which sets the output of the whole line. Also called constraint.') },
        { src: 'eng.flow.bottleneck', i: 1, t: L('WIP', 'WIP'), d: L('Work in progress, onderhanden werk: producten die gestart maar nog niet af zijn.', 'Work in progress: products that are started but not finished.') },
        { src: 'eng.flow.bottleneck', i: 3, t: L('Wet van Little', 'Little’s law'), d: L('Doorlooptijd = WIP / throughput, gemiddeld genomen.', 'Lead time = WIP / throughput, on average.') },
      ],
    },
    {
      id: 'oee',
      model: 'eng.flow.oee.six',
      core: { src: 'eng.flow.oee#score', at: '2c7cb9b4', t: L('OEE is beschikbaarheid × performance × kwaliteit: vermenigvuldigen, nooit middelen.', 'OEE is availability × performance × quality: multiply, never average.') },
      ask: { src: 'eng.flow.oee#use', at: '03156e84', t: L('“OEE van welke machine, tegen welke ideale cyclustijd, en wat laat je buiten de geplande tijd?”', '“OEE of which machine, against which ideal cycle time, and what is left out of planned time?”') },
      num: { src: 'eng.flow.oee#good', at: 'c30707b9', t: L('Losse producten, eerlijk gemeten: rond 60% is gangbaar. 85% (“world class”) is geen norm.', 'Separate products, honestly measured: around 60% is common. 85% (“world class”) is no norm.') },
      warn: { src: 'eng.flow.oee#good', at: 'c30707b9', t: L('Wie 90% rapporteert, rekent zich meestal rijk: omstellen niet meegeteld, of een trage “ideale” cyclustijd.', 'A plant reporting 90% is usually flattering the sum: changeovers left out, or a slow “ideal” cycle time.') },
      terms: [
        { src: 'eng.flow.oee', i: 0, t: L('OEE', 'OEE'), d: L('Overall equipment effectiveness: beschikbaarheid × performance × kwaliteit.', 'Overall equipment effectiveness: availability × performance × quality.') },
        { src: 'eng.flow.oee', i: 3, t: L('Ideale cyclustijd', 'Ideal cycle time'), d: L('De snelste bewezen tijd per stuk; de meetlat voor performance.', 'The fastest proven time per part; the yardstick for performance.') },
        { src: 'eng.flow.oee', i: 4, t: L('Microstops', 'Small stops'), d: L('Korte vastlopers en stops, meestal onder 5 minuten en zelden geregistreerd.', 'Short jams and stoppages, usually under 5 minutes and rarely logged.') },
      ],
    },
    {
      id: 'changeover',
      model: 'eng.flow.changeover.smed',
      core: { src: 'eng.flow.changeover', at: '5f316463', t: L('Omsteltijd loopt van het laatste goede stuk A tot het eerste goede stuk B.', 'Changeover runs from the last good part A to the first good part B.') },
      ask: { src: 'eng.flow.changeover#adjust', at: 'b1912a43', t: L('“Hoeveel proefstuks heb je nodig voor het eerste goede, en waarom?”', '“How many trial parts before the first good one, and why?”') },
      num: { src: 'eng.flow.changeover#smed', at: '46efc40a', t: L('SMED (sneller omstellen) mikt op omstellingen onder de 10 minuten.', 'SMED (a way to change over faster) aims for changeovers under 10 minutes.') },
      warn: { src: 'eng.flow.smed#trap', at: 'fb5ac015', t: L('De winst van een SMED-workshop zakt binnen een paar maanden weg als niemand eigenaar is van de standaard.', 'The gain of a SMED workshop fades within a few months when nobody owns the standard.') },
      terms: [
        { src: 'eng.flow.changeover', i: 1, t: L('Intern werk', 'Internal work'), d: L('Omstelwerk waarvoor de machine stil moet staan.', 'Changeover work that needs the machine stopped.') },
        { src: 'eng.flow.changeover', i: 2, t: L('Extern werk', 'External work'), d: L('Omstelwerk dat kan terwijl de machine nog draait.', 'Changeover work that can be done while the machine still runs.') },
        { src: 'eng.flow.changeover', i: 5, t: L('Seriegrootte', 'Batch size'), d: L('Het aantal stuks dat je maakt tussen twee omstellingen.', 'The number of parts made between two changeovers.') },
      ],
    },
  ],
};
