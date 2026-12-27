// Model cards of eng.gridops (running the grid): the picture that belongs to a model a lesson explains
// (src/ui/modelcard.js). Loaded with the lesson. Both pictures are our own; the numbers in them too.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.gridops.chain.wait': {
    shape: 'strip',
    name: L('Werken en wachten aan een aansluiting', 'Working and waiting on a connection'),
    own: true,
    alt: L('Een lange balk van 30 weken met vier dunne blokjes werk erin. Daaronder staan de blokjes tegen elkaar: samen 3 weken.', 'A long bar of 30 weeks with four thin blocks of work in it. Below, the blocks stand together: 3 weeks in all.'),
    draw: {
      whole: { label: L('doorlooptijd', 'lead time'), value: L('30 weken', '30 weeks') },
      work: { label: L('werk', 'work'), value: L('samen 3 weken', '3 weeks in all') },
      wait: L('wachten', 'waiting'),
      total: 30, pieces: [{ at: 0, size: 0.5 }, { at: 4, size: 1 }, { at: 14, size: 0.5 }, { at: 29, size: 1 }],
    },
    parts: [
      P('De blokjes', 'The blocks', 'In elk blokje is iemand echt bezig, zoals met tekenen of graven. Dat is hier samen 3 weken.', 'In each block someone is actually busy, such as designing or digging: 3 weeks in all.'),
      P('Wachten', 'Waiting', 'Daartussen ligt de order stil. Hij wacht op een ontwerper, een vergunning, een transformator of een schakelmoment.', 'In between the order sits still. It waits for a designer, permit, transformer or switching slot.'),
      P('Doorlooptijd', 'Lead time', 'De hele balk: van aanvraag tot werkende aansluiting. Dat merkt de klant, hier 30 weken.', 'The whole bar: from request to working connection. The customer notices this, here 30 weeks.'),
    ],
    work: L('Een teamleider wil een extra graafploeg om sneller te leveren. Jij tekent deze balk: zelfs als het graven niets meer kost, blijven er 29 van de 30 weken over.', 'A team leader wants an extra digging crew to deliver faster. You draw this bar: even if digging took no time at all, 29 of the 30 weeks would remain.'),
  },

  'eng.gridops.cmbasics.cycle': {
    shape: 'loop',
    name: L('De dagelijkse congestieronde', 'The daily congestion round'),
    own: true,
    alt: L('Een kring van vijf stappen: prognose, beslissen, inkopen, volgen en afrekenen. Daarna begint de ronde opnieuw.', 'A ring of five steps: forecast, decide, buy, watch and settle. Then the round starts again.'),
    draw: { steps: [L('prognose', 'forecast'), L('beslissen', 'decide'), L('inkopen', 'buy'), L('volgen', 'watch'), L('afrekenen', 'settle')] },
    parts: [
      P('Prognose en beslissen', 'Forecast and decide', 'Het team voorspelt de drukte per station. Komt dat boven de grens, dan dreigt een tekort.', 'The team predicts tomorrow’s load per station. If that is above the limit, there is a shortfall.'),
      P('Inkopen', 'Buy', 'Bij een tekort betaalt het team klanten om minder te gebruiken, via GOPACS of een contract.', 'With a shortfall the team pays customers to use less, through GOPACS or a contract.'),
      P('Volgen', 'Watch', 'Op de dag zelf kijkt het team of de belasting zich gedraagt zoals verwacht.', 'On the day itself the team checks whether the load behaves as expected.'),
      P('Afrekenen', 'Settle', 'Achteraf controleert het of de klant echt leverde, en daarna volgt de betaling.', 'Afterwards it checks whether the customer really delivered, and then payment follows.'),
    ],
    work: L('De desk is elke avond laat klaar. Jij loopt met het team één hele ronde door en vraagt bij elke stap waar de tijd heen gaat.', 'The desk finishes late every evening. You walk through one whole round with the team and ask at each step where the time goes.'),
  },
};
