// Model cards of eng.gridops (running the grid): the picture that belongs to a model a lesson explains
// (src/ui/modelcard.js). Loaded with the lesson. Both pictures are our own; the numbers in them too.
const L = (nl, en) => ({ nl, en });
const P = (nlTerm, enTerm, nl, en) => [L(nlTerm, enTerm), L(nl, en)];

export default {
  'eng.gridops.chain.commission': {
    shape: 'strip',
    name: L('De keten van een aansluiting', 'The connection chain'),
    own: true,
    alt: L('Een lange balk van 30 weken met vier dunne blokjes werk erin. Daaronder staan de blokjes tegen elkaar: samen 3 weken.', 'A long bar of 30 weeks with four thin blocks of work in it. Below, the blocks stand together: 3 weeks in all.'),
    draw: {
      whole: { label: L('doorlooptijd', 'lead time'), value: L('30 weken', '30 weeks') },
      work: { label: L('werk aan de aansluiting', 'work on the connection'), value: L('samen 3 weken', '3 weeks in all') },
      wait: L('wachten', 'waiting'),
      total: 30, pieces: [{ at: 0, size: 0.5 }, { at: 4, size: 1 }, { at: 14, size: 0.5 }, { at: 29, size: 1 }],
    },
    parts: [
      P('De keten', 'The chain', 'Aanvraag, offerte, ontwerp, vergunning, materiaal, planning, uitvoering en inbedrijfname volgen op elkaar.', 'Request, quote, design, permit, material, planning, building and commissioning follow each other.'),
      P('De blokjes', 'The blocks', 'Dit is het werk aan de aansluiting: samen 3 weken waarin iemand er echt mee bezig is.', 'This is the work on the connection: 3 weeks in all of someone actually busy with it.'),
      P('Wachten', 'Waiting', 'Daartussen ligt de order stil: bij een ander team, bij de gemeente of bij de leverancier.', 'In between the order sits still: with another team, the municipality or the supplier.'),
      P('Doorlooptijd', 'Lead time', 'Dit is de hele balk, van aanvraag tot werkende aansluiting, hier 30 weken.', 'This is the whole bar, from request to working connection, here 30 weeks.'),
    ],
    work: L('Een klant vraagt waarom zijn aansluiting zo lang duurt. Jij zoekt op waar zijn order nu stilligt, want harder graven maakt de lange balk weinig korter.', 'A customer asks why his connection takes so long. You look up where his order sits now, because digging faster hardly shortens the long bar.'),
  },

  'eng.gridops.cmdesk.forecast': {
    shape: 'loop',
    name: L('De ronde van elke dag', 'The daily round'),
    own: true,
    alt: L('Een kring van vijf stappen: prognose, beslissen, inkopen, volgen en afrekenen. Daarna begint de ronde opnieuw.', 'A ring of five steps: forecast, decide, buy, watch and settle. Then the round starts again.'),
    draw: { steps: [L('prognose', 'forecast'), L('beslissen', 'decide'), L('inkopen', 'buy'), L('volgen', 'watch'), L('afrekenen', 'settle')] },
    parts: [
      P('Prognose en beslissen', 'Forecast and decide', 'Het team voorspelt de belasting van morgen en beslist of er een tekort is.', 'The team predicts tomorrow’s load and decides whether there will be a shortage.'),
      P('Inkopen', 'Buy', 'Is er een tekort, dan koopt het team flexibiliteit in of roept het een contract af.', 'If there is a shortage, the team buys flexibility or calls off a contract.'),
      P('Volgen', 'Watch', 'Op de dag zelf kijkt het team of de belasting zich gedraagt zoals verwacht.', 'On the day itself the team checks whether the load behaves as expected.'),
      P('Afrekenen', 'Settle', 'Achteraf controleert het of de klant echt leverde, en daarna volgt de betaling.', 'Afterwards it checks whether the customer really delivered, and then payment follows.'),
    ],
    work: L('De desk is elke avond laat klaar. Jij loopt met het team één hele ronde door en vraagt bij elke stap waar de tijd heen gaat.', 'The desk finishes late every evening. You walk through one whole round with the team and ask at each step where the time goes.'),
  },
};
