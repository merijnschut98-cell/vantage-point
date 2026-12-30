// perf.variation pictures for the practice test, DRAFT: charts that questions name with `chart:`. All values are made
// up and differ from every lesson chart. Signals and limits are recalculated by the check script (see bank.README.md).
const L = (en, nl = en) => ({ en, nl });
const s = (look, label, values) => ({ look, label, values });
const pct = L('%');
const week = L('week');
const ot = L('on time', 'op tijd');
const avg = L('average', 'gemiddelde');
const lower = L('lower limit', 'ondergrens');
const upper = L('upper limit', 'bovengrens');
const action = L('action line', 'actiegrens');
const before = L('average before', 'gemiddelde ervoor');
const usual = L('usual level', 'gewone niveau');

// One small line panel per letter, for the "choose" items.
const small = (title, axis, values, refs, from = 1) => ({ title: L(title), type: 'line', x: { from }, axis, series: [s('solid', ot, values)], ...(refs ? { refs } : {}) });
const a4 = { min: 60, max: 100, step: 20 };
const a5 = { min: 50, max: 90, step: 20 };
const a23 = { min: 70, max: 100, step: 10 };
const ref85 = [{ role: 'average', at: 85, label: L('12-month average', 'gemiddelde 12 maanden') }];
const ref70 = [{ role: 'average', at: 70, label: before }];

export default {
  // b3: one odd week in week 6, an ordinary last week
  'perf.variation.test.odd': {
    kind: 'chart', type: 'line', title: L('Orders ready on time per week', 'Orders op tijd klaar per week'),
    x: { from: 1, title: week }, axis: { min: 70, max: 100, step: 10, unit: pct },
    series: [s('solid', ot, [88, 86, 89, 87, 88, 72, 87, 89, 86, 88, 87, 89, 90, 85])],
  },
  // b4: which of four shows only ordinary up and down
  'perf.variation.test.fourweeks': {
    kind: 'chart', small: true, title: L('On time per week, in percent', 'Op tijd per week, in procenten'),
    panels: [
      small('A', a4, [84, 86, 83, 85, 87, 84, 66, 85, 83, 86, 84, 85]),
      small('B', a4, [76, 74, 77, 75, 86, 88, 85, 87, 89, 86, 88, 87]),
      small('C', a4, [82, 87, 84, 89, 83, 86, 81, 88, 85, 83, 87, 84]),
      small('D', a4, [91, 90, 89, 88, 87, 85, 84, 82, 81, 80, 78, 77]),
    ],
  },
  // b5: which of four supports "it got better since week 9"
  'perf.variation.test.better': {
    kind: 'chart', small: true, title: L('Answered in time, in percent', 'Op tijd beantwoord, in procenten'),
    panels: [
      small('A', a5, [70, 68, 72, 69, 71, 70, 68, 72, 71, 69, 70, 68, 72, 69, 71, 84], ref70),
      small('B', a5, [66, 76], ref70, 15),
      small('C', a5, [68, 72, 69, 71, 70, 68, 72, 70, 71, 69, 68, 72, 70, 69, 73, 74], ref70),
      small('D', a5, [70, 68, 72, 69, 71, 70, 68, 72, 74, 75, 73, 76, 74, 75, 73, 76], ref70),
    ],
  },
  // b6: limits that rest on five weeks
  'perf.variation.test.five': {
    kind: 'chart', type: 'line', title: L('Jobs ready on time per week', 'Klussen op tijd klaar per week'),
    x: { from: 21, title: week }, axis: { min: 50, max: 100, step: 10, unit: pct },
    refs: [{ role: 'average', at: 76, label: avg }, { role: 'limit', at: 91, label: upper }, { role: 'limit', at: 61, label: lower }],
    series: [s('solid', ot, [72, 78, 75, 81, 74])],
  },
  // b11: everything green, yet the last eight weeks below the average
  'perf.variation.test.green': {
    kind: 'chart', type: 'line', title: L('Rooms ready on time per week', 'Kamers op tijd klaar per week'),
    x: { from: 1, title: week }, axis: { min: 70, max: 100, step: 10, unit: pct },
    refs: [{ role: 'average', at: 88, label: avg }, { role: 'limit', at: 80, label: lower }, { role: 'target', at: 75, label: L('target', 'doel') }],
    series: [s('solid', ot, [89, 87, 91, 86, 90, 88, 85, 90, 88, 89, 86, 91, 87, 86, 85, 87, 84, 86, 85, 86])],
  },
  // b35: one week above the upper limit, the lowest week inside the limits
  'perf.variation.test.high': {
    kind: 'chart', type: 'line', title: L('Panes delivered on time per week', 'Ruiten op tijd geleverd per week'),
    x: { from: 1, title: week }, axis: { min: 70, max: 100, step: 10, unit: pct },
    refs: [{ role: 'average', at: 83, label: avg }, { role: 'limit', at: 91, label: upper }, { role: 'limit', at: 75, label: lower }],
    series: [s('solid', ot, [83, 86, 82, 85, 81, 84, 86, 83, 80, 85, 81, 80, 84, 81, 95, 82, 79, 85])],
  },
  // b14: two teams, two different weeks
  'perf.variation.test.periods': {
    kind: 'chart', type: 'bars', title: L('Parcels delivered on time', 'Pakketten op tijd bezorgd'),
    x: { labels: [L('North, week 31', 'Noord, week 31'), L('South, week 38', 'Zuid, week 38')] }, axis: { min: 0, max: 100, step: 25, unit: pct },
    series: [s('solid', ot, [91, 78])],
  },
  // b17: the chart starts at an unusually good week
  'perf.variation.test.rota': {
    kind: 'chart', type: 'line', title: L('Repairs ready on time per week', 'Reparaties op tijd klaar per week'),
    x: { from: 14, title: week }, axis: { min: 70, max: 100, step: 10, unit: pct },
    series: [s('solid', ot, [94, 86, 84, 87, 83, 85, 86, 84])],
  },
  // b18: a team with a morning start after a weak month, and a team without a weak month
  'perf.variation.test.twocrews': {
    kind: 'chart', type: 'bars', title: L('On time, May and June', 'Op tijd, mei en juni'),
    x: { labels: [L('May', 'mei'), L('June', 'jun')] }, axis: { min: 0, max: 100, step: 50, unit: pct },
    refs: [{ role: 'average', at: 84, label: usual }],
    panels: [
      { title: L('Crew Red, morning start from June', 'Ploeg Rood, dagstart vanaf juni'), series: [s('solid', ot, [73, 85])] },
      { title: L('Crew Blue, no morning start', 'Ploeg Blauw, geen dagstart'), series: [s('solid', ot, [84, 83])] },
    ],
  },
  // b20: four sites with their counts
  'perf.variation.test.sites': {
    kind: 'chart', type: 'bars', title: L('Delivered on time per site', 'Op tijd geleverd per vestiging'),
    x: { labels: [L('Lochem 20 (55–100)'), L('Goor 100 (73–95)'), L('Borne 400 (79–90)'), L('Rijssen 100 (73–95)')] },
    axis: { min: 0, max: 100, step: 25, unit: pct },
    refs: [{ role: 'average', at: 85, label: L('chain average', 'gemiddelde van de keten') }],
    series: [s('solid', ot, [65, 80, 76, 92])],
  },
  // b23: which of four answers "was June worse than usual"
  'perf.variation.test.june': {
    kind: 'chart', small: true, title: L('On time, in percent', 'Op tijd, in procenten'),
    panels: [
      small('A', a23, [85, 83, 87, 84, 86, 85, 86, 84, 87, 85, 86, 84], ref85),
      { title: L('B'), type: 'columns', x: { labels: [L('Jun 25', 'jun 25'), L('Jun 26', 'jun 26')] }, axis: { min: 0, max: 100, step: 50 }, series: [s('solid', ot, [93, 84])] },
      small('C', a23, [86, 84, 87, 85, 86, 84], [{ role: 'target', at: 90, label: L('budget') }]),
      { title: L('D'), type: 'line', x: { from: 1 }, axis: a23, refs: ref85, series: [s('outline', L('year to date', 'jaar tot nu toe'), [86, 85, 86, 86, 86, 85])] },
    ],
  },
  // b30: complaints, where high is bad
  'perf.variation.test.complaints': {
    kind: 'chart', type: 'line', title: L('Complaints per week', 'Klachten per week'),
    x: { from: 1, title: week }, axis: { min: 0, max: 40, step: 10 },
    refs: [{ role: 'average', at: 20, label: avg }, { role: 'limit', at: 32, label: upper }],
    series: [s('solid', L('complaints', 'klachten'), [18, 23, 17, 22, 19, 24, 16, 21, 20, 23, 18, 22, 19, 21])],
  },
  // b31: a week beyond the upper limit, short of a late action line
  'perf.variation.test.leadtime': {
    kind: 'chart', type: 'line', title: L('Lead time per week', 'Doorlooptijd per week'),
    x: { from: 1, title: week }, axis: { min: 5, max: 25, step: 5, unit: L('days', 'dagen') },
    refs: [{ role: 'average', at: 12, label: avg }, { role: 'limit', at: 17, label: upper }, { role: 'action', at: 21, label: action }],
    series: [s('solid', L('lead time', 'doorlooptijd'), [11, 13, 12, 10, 14, 12, 11, 13, 12, 11, 13, 12, 14, 19])],
  },
  // b33: the action line is not crossed, but there is a run below the average
  'perf.variation.test.run': {
    kind: 'chart', type: 'line', title: L('On-time delivery per week', 'Levering op tijd per week'),
    x: { from: 1, title: week }, axis: { min: 65, max: 90, step: 5, unit: pct },
    refs: [{ role: 'average', at: 84, label: avg }, { role: 'limit', at: 75, label: lower }, { role: 'action', at: 70, label: action }],
    series: [s('solid', ot, [85, 82, 86, 84, 87, 81, 85, 83, 86, 82, 85, 83, 82, 80, 83, 79, 81, 82, 80, 81])],
  },
};
