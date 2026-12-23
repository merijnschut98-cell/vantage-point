// perf.data pictures for the practice test, DRAFT: charts that questions name with `chart:`. All values are made
// up and differ from every lesson chart. They are recalculated by the check script (see bank.README.md).
const L = (en, nl = en) => ({ en, nl });
const s = (look, label, values) => ({ look, label, values });
const days = L('days', 'dagen');

// One small dot panel per letter, for the "choose" items.
const dots = (title, label, values) => ({ title: L(title), series: [s('solid', label, values)] });
const job = L('one job', 'één klus');
const noted = L('written down', 'genoteerd');
const col = (title, look, label, values, axis, refs) => ({ title: L(title), x: { labels: [L('Apr'), L('May', 'mei'), L('Jun', 'jun')] }, axis, series: [s(look, label, values)], ...(refs ? { refs } : {}) });
const d20 = { min: 0, max: 20, step: 10 };
const n100 = { min: 0, max: 100, step: 50 };
const promise = [{ role: 'target', at: 10, label: L('promised', 'beloofd') }];
const months = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((m, i) => L(m, ['mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt'][i]));

export default {
  // b12: which of four has only noise around the true value of 20
  'perf.data.test.writers': {
    kind: 'chart', small: true, type: 'dots', title: L('Changeovers as written down, in minutes', 'Omstellingen zoals genoteerd, in minuten'),
    axis: { min: 10, max: 35, step: 5 }, refs: [{ role: 'target', at: 20, label: L('true value', 'echte waarde') }],
    panels: [
      dots('A', noted, [15, 16, 16, 17, 17, 18, 18]),
      dots('B', noted, [16, 18, 19, 20, 21, 22, 24]),
      dots('C', noted, [23, 24, 24, 25, 25, 26, 28]),
      dots('D', noted, [22, 23, 25, 26, 27, 29, 30]),
    ],
  },
  // b20: two assessors who agree except at one area
  'perf.data.test.assessors': {
    kind: 'chart', type: 'bars', title: L('Score per area, 0 to 5', 'Score per afdeling, 0 tot 5'),
    x: { labels: [L('Sawing', 'Zagerij'), L('Painting', 'Spuiterij'), L('Packing', 'Inpak'), L('Office', 'Kantoor')] },
    axis: { min: 0, max: 5, step: 1 },
    series: [s('solid', L('assessor A', 'beoordelaar A'), [4, 3, 4, 2]), s('outline', L('assessor B', 'beoordelaar B'), [4, 3, 2, 2])],
  },
  // b32: the same average of 15 days, four shapes
  'perf.data.test.crews': {
    kind: 'chart', small: true, type: 'dots', title: L('Days per job, four crews', 'Dagen per klus, vier ploegen'),
    axis: { min: 0, max: 60, step: 10 }, refs: [{ role: 'average', at: 15, label: L('average', 'gemiddelde') }],
    panels: [
      dots('A', job, [8, 8, 9, 9, 10, 10, 11, 55]),
      dots('B', job, [7, 8, 8, 9, 21, 22, 22, 23]),
      dots('C', job, [13, 14, 14, 15, 15, 16, 16, 17]),
      dots('D', job, [3, 4, 5, 21, 21, 22, 22, 22]),
    ],
  },
  // b33: one long quote pulls the average above nine of the ten
  'perf.data.test.quotes': {
    kind: 'chart', type: 'dots', title: L('Days per quote, ten quotes', 'Dagen per offerte, tien offertes'),
    axis: { min: 0, max: 40, step: 10, unit: days }, refs: [{ role: 'average', at: 10, label: L('average', 'gemiddelde') }],
    series: [s('solid', L('one quote', 'één offerte'), [5, 6, 6, 7, 7, 8, 9, 9, 10, 33])],
  },
  // b35: which of four answers "did we keep the promise of 10 days"
  'perf.data.test.promise': {
    kind: 'chart', small: true, type: 'columns', title: L('Deliveries, April to June', 'Leveringen, april tot en met juni'),
    panels: [
      col('A', 'outline', L('average in days', 'gemiddelde in dagen'), [8, 7, 8], d20, promise),
      col('B', 'solid', L('% on time', '% op tijd'), [84, 76, 66], n100),
      col('C', 'light', L('number of orders', 'aantal orders'), [62, 70, 81], n100),
      col('D', 'hatched', L('median in days', 'mediaan in dagen'), [6, 6, 5], d20, promise),
    ],
  },
  // b36: delivered orders only; the open ones are missing
  'perf.data.test.open': {
    kind: 'chart', type: 'dots', title: L('Days per order', 'Dagen per order'),
    axis: { min: 0, max: 30, step: 5, unit: days }, refs: [{ role: 'target', at: 15, label: L('promised', 'beloofd') }],
    series: [s('solid', L('delivered', 'geleverd'), [6, 8, 9, 11, 12, 12, 13, 14, 14, 16])],
  },
  // b38: same mix, one kind got worse
  'perf.data.test.kinds': {
    kind: 'chart', type: 'bars', title: L('Connections on time', 'Aansluitingen op tijd'),
    x: { labels: [L('homes', 'woningen'), L('business', 'bedrijven')] }, axis: { min: 0, max: 100, step: 25, unit: L('% on time', '% op tijd') },
    series: [s('light', L('May', 'mei'), [90, 70]), s('solid', L('June', 'juni'), [90, 55])],
  },
  // b40: a total that rose while both kinds fell; the counts are missing
  'perf.data.test.helpdesk': {
    kind: 'chart', type: 'columns', title: L('Tickets solved the same day, all kinds', 'Dezelfde dag opgelost, alle soorten'),
    x: { labels: [L('May', 'mei'), L('June', 'jun')] }, axis: { min: 0, max: 100, step: 25, unit: L('%') },
    series: [s('solid', L('total', 'totaal'), [70, 80])],
  },
  // b41: the board switches to the median in July, and the average falls as well
  'perf.data.test.bothdrop': {
    kind: 'chart', type: 'line', title: L('Lead time per month, board switches in July', 'Doorlooptijd per maand, bord wisselt in juli'),
    x: { labels: months }, axis: { min: 0, max: 25, step: 5, unit: days },
    series: [
      s('solid', L('average', 'gemiddelde'), [18, 19, 18, 18, 13, 12, 13, 12]),
      s('outline', L('median', 'mediaan'), [12, 13, 12, 12, 9, 8, 9, 8]),
    ],
  },
};
