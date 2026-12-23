// perf.data pictures for the practice test, DRAFT: charts that questions name with `chart:`. All values are made
// up and differ from every lesson chart. They are recalculated by the check script (see bank.README.md).
const L = (en, nl = en) => ({ en, nl });
const s = (look, label, values) => ({ look, label, values });
const days = L('days', 'dagen');

// One small dot panel per letter, for the "choose" items.
const dots = (title, label, values) => ({ title: L(title), series: [s('solid', label, values)] });
const job = L('one job', 'één klus');
const noted = L('written down', 'genoteerd');
const delivery = L('one delivery', 'één levering');
const promise = [{ role: 'target', at: 10, label: L('promised', 'beloofd') }];
const months = ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((m, i) => L(m, ['mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt'][i]));

export default {
  // b12: which of four has only noise around the true value of 20
  'perf.data.test.writers': {
    kind: 'chart', small: true, type: 'dots', title: L('Changeovers as written down, in minutes', 'Omstellingen zoals genoteerd, in minuten'),
    axis: { min: 10, max: 35, step: 5 }, refs: [{ role: 'target', at: 20, label: L('true value', 'echte waarde') }],
    panels: [
      dots('A', noted, [15, 16, 16, 17, 17, 18, 18]),
      dots('B', noted, [15, 17, 18, 22, 23, 24, 28]),
      dots('C', noted, [23, 24, 24, 25, 25, 26, 28]),
      dots('D', noted, [22, 23, 25, 26, 27, 29, 30]),
    ],
  },
  // b20: two assessors who put a different area last
  'perf.data.test.assessors': {
    kind: 'chart', type: 'bars', title: L('Score per area, 0 to 5', 'Score per afdeling, 0 tot 5'),
    x: { labels: [L('Sawing', 'Zagerij'), L('Painting', 'Spuiterij'), L('Packing', 'Inpak'), L('Office', 'Kantoor')] },
    axis: { min: 0, max: 5, step: 1 },
    series: [s('solid', L('assessor A', 'beoordelaar A'), [4, 2, 4, 3]), s('outline', L('assessor B', 'beoordelaar B'), [4, 4, 2, 3])],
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
  // b35: the promise is kept best where the average is highest
  'perf.data.test.promise': {
    kind: 'chart', small: true, type: 'dots', title: L('Days per delivery, four branches', 'Dagen per levering, vier filialen'),
    axis: { min: 0, max: 30, step: 10 }, refs: promise,
    panels: [
      dots('A', delivery, [3, 3, 4, 4, 5, 12, 12, 13]),
      dots('B', delivery, [3, 4, 5, 5, 6, 12, 13, 13]),
      dots('C', delivery, [2, 3, 3, 3, 4, 4, 5, 24]),
      dots('D', delivery, [7, 7, 8, 8, 8, 8, 8, 8]),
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
  // b40: South is better for both kinds, North has the higher total (162 of 200 against 132 of 200)
  'perf.data.test.branches': {
    kind: 'chart', type: 'bars', title: L('On time per kind of work', 'Op tijd per soort werk'),
    x: { labels: [L('planned', 'gepland'), L('urgent', 'spoed')] }, axis: { min: 0, max: 100, step: 25, unit: L('% on time', '% op tijd') },
    series: [s('light', L('North', 'Noord'), [92, 48]), s('solid', L('South', 'Zuid'), [96, 56])],
  },
  // b41: board and recalculated average coincide up to July; the fall in June is in both
  'perf.data.test.switch': {
    kind: 'chart', type: 'line', title: L('Lead time per month', 'Doorlooptijd per maand'),
    x: { labels: months }, axis: { min: 0, max: 25, step: 5, unit: days },
    series: [
      s('outline', L('average, recalculated', 'gemiddelde, nagerekend'), [20, 19, 20, 14, 14, 15, 14, 15]),
      s('solid', L('on the board', 'op het bord'), [20, 19, 20, 14, 14, 9, 8, 9]),
    ],
  },
};
