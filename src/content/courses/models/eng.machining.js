// Model cards of eng.machining: the picture that belongs to a model a lesson explains (src/ui/modelcard.js). Loaded with the lesson.
// source: the page for the form and the maker, opened on 27 December 2026, not shown in the app. The drawings and their numbers are ours.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  // "On the Art of Cutting Metals", Transactions of the ASME vol. 28: New York meeting of 1906, title page and copyright 1907.
  'eng.machining.toollife.taylor': {
    shape: 'taylor',
    name: L('De Taylorkromme', 'The Taylor curve'),
    by: L('F.W. Taylor, voorgedragen in december 1906 en gepubliceerd in 1907', 'F.W. Taylor, presented in December 1906 and published in 1907'),
    source: 'https://archive.org/details/transactionsof28amer',
    alt: L('Een dalende kromme: standtijd tegen snijsnelheid. Bij 160 m/min 49 minuten, bij 200 m/min 20 en bij 240 m/min 10.', 'A falling curve: tool life against cutting speed. At 160 m/min 49 minutes, at 200 m/min 20 and at 240 m/min 10.'),
    draw: { n: 0.25, speed: 200, life: 20, marks: [160, 200, 240], from: 150, to: 260, x: L('snijsnelheid (m/min)', 'cutting speed (m/min)'), y: L('standtijd (min)', 'tool life (min)') },
    parts: [
      P('De kromme', 'The curve', 'Naar rechts snijd je sneller. Hoe hoger een punt ligt, hoe langer de snijkant meegaat.', 'To the right you cut faster. The higher a point, the longer the edge lasts.'),
      P('V en T', 'V and T', 'V is de snijsnelheid (m/min). T is de standtijd (min): de minuten dat echt gesneden wordt.', 'V is the cutting speed (m/min). T is the tool life (min): the minutes of actual cutting.'),
      P('n en C', 'n and C', 'Dit zijn vaste getallen voor één gereedschap op één materiaal. Hier is n = 0,25 en C = 423.', 'These are fixed numbers for one tool on one material. Here n = 0.25 and C = 423.'),
    ],
    work: L('Een planner wil van 200 naar 240 m/min. Lees af dat de standtijd van 20 naar ongeveer 10 minuten zakt, en vraag of de kortere snijtijd dat waard is.', 'A planner wants to go from 200 to 240 m/min. Read off that tool life drops from 20 to about 10 minutes, and ask whether the shorter cutting time is worth it.'),
  },

  // Cost per unit against cutting speed: tool wear and tool life slides of King Saud University, figure 4.5
  // (https://faculty.ksu.edu.sa/sites/default/files/5_-_a_-_tool_wear_and_tool_life_dr_saqib.pdf).
  'eng.machining.toolcost.levers': {
    shape: 'toolopt',
    name: L('De economische snijsnelheid', 'The economic cutting speed'),
    by: L('Rekenmodel uit de verspaningsleer; eigen tekening met voorbeeldcijfers', 'A model from machining theory; our own drawing with example figures'),
    source: 'https://faculty.ksu.edu.sa/sites/default/files/5_-_a_-_tool_wear_and_tool_life_dr_saqib.pdf',
    alt: L('Kosten per stuk tegen snijsnelheid: machinetijd daalt, wissels en gereedschap stijgen. Het totaal is het laagst bij € 1,23.', 'Cost per part against cutting speed: machine time falls, changes and tool cost rise. The total is lowest at € 1.23.'),
    draw: {
      n: 0.25, speed: 200, life: 25, cut: 1, rate: 60, change: 2, edge: 4, from: 140, to: 340, x: L('snijsnelheid', 'cutting speed'), y: L('kosten per stuk', 'cost per part'),
      machine: L('machinetijd', 'machine time'), swap: L('wissels', 'changes'), tool: L('gereedschap', 'tool cost'), total: L('totaal', 'total'), best: L('laagst', 'lowest'),
    },
    parts: [
      P('Machinetijd', 'Machine time', 'Sneller snijden maakt de snijtijd per stuk korter, dus deze lijn daalt.', 'Cutting faster shortens the cutting time per part, so this line falls.'),
      P('Wissels en gereedschap', 'Changes and tools', 'Bij meer snelheid slijt een snijkant sneller, dus je wisselt en koopt vaker.', 'At higher speed an edge wears faster, so you change and buy more often.'),
      P('Totaal', 'Total', 'De dikke lijn telt de drie op. Haar laagste punt is de economische snijsnelheid.', 'The thick line adds up the three. Its lowest point is the economic cutting speed.'),
    ],
    work: L('Een insteller draait uit gewoonte heel rustig: links op de dikke lijn. Vraag wat een snijkant kost en hoe lang wisselen duurt. Daarmee rekent de engineer uit of sneller goedkoper is.', 'A setter runs very gently out of habit: on the left of the thick line. Ask what an edge costs and how long a change takes. The engineer then works out whether faster is cheaper.'),
  },
};
