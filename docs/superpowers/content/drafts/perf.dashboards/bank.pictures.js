// perf.dashboards pictures for the practice test, DRAFT: charts that questions name with `chart:`. All values are made
// up and differ from every lesson chart (the check script compares the value rows). Titles are neutral.
const L = (en, nl = en) => ({ en, nl });
const s = (look, label, values) => ({ look, label, values });
const names = (list) => ({ labels: list.map(([en, nl]) => L(en, nl)) });
const pct = L('%');

// One small panel per letter, for the "choose" items.
const bars = (title, rows, label, values, axis) => ({ title: L(title), type: 'bars', x: names(rows), axis, series: [s('solid', label, values)] });
const cols = (title, rows, label, values, axis) => ({ title: L(title), type: 'columns', x: names(rows), axis, series: [s('solid', label, values)] });
const line = (title, label, values, axis) => ({ title: L(title), type: 'line', x: { from: 1 }, axis, series: [s('solid', label, values)] });

// a line over weeks, with “wk” under the axis (a small chart shows the first and last label only)
const weekly = (title, label, values, axis) => ({ ...line(title, label, values, axis), x: names(values.map((_, i) => [`wk ${i + 1}`])) });
const hours = L('hours', 'uren');
const wait = L('days waiting', 'dagen wachten');
const onTime = L('on time', 'op tijd');
const a12 = { min: 0, max: 12, step: 6 };
const a60 = { min: 60, max: 100, step: 20 };
const a16 = { min: 0, max: 16, step: 8 };

export default {
  // b2: which decision this chart serves
  'perf.dashboards.test.regions': {
    kind: 'chart', type: 'bars', title: L('Open repairs per region, this morning', 'Open reparaties per regio, vanochtend'),
    x: names([['North', 'Noord'], ['Middle', 'Midden'], ['South', 'Zuid']]), axis: { min: 0, max: 40, step: 10 },
    series: [s('solid', L('open repairs', 'open reparaties'), [14, 33, 18])],
  },
  // b11: which of four shows whether answering takes longer
  'perf.dashboards.test.mail': {
    kind: 'chart', small: true, title: L('Time to answer a mail, in hours', 'Antwoordtijd per mail, in uren'),
    panels: [
      bars('A', [['team 1'], ['team 2'], ['team 3']], hours, [9, 6, 7], a12),
      { ...line('B', hours, [3, 4, 4, 6, 7, 8, 10, 11], a12), x: names([['8:00'], ['9:00'], ['10:00'], ['11:00'], ['12:00'], ['13:00'], ['14:00'], ['15:00']]) },
      { ...line('C', hours, [5, 6, 6, 7, 7, 8, 9, 9], a12), x: names([['wk 1'], ['wk 2'], ['wk 3'], ['wk 4'], ['wk 5'], ['wk 6'], ['wk 7'], ['wk 8']]) },
      cols('D', [['Mon', 'ma'], ['Tue', 'di'], ['Wed', 'wo'], ['Thu', 'do'], ['Fri', 'vr']], hours, [11, 9, 8, 7, 10], a12),
    ],
  },
  // b12: reading a line that rises and then falls
  'perf.dashboards.test.desks': {
    kind: 'chart', type: 'line', title: L('Open questions per month', 'Open vragen per maand'),
    x: names([['Jan', 'jan'], ['Feb', 'feb'], ['Mar', 'mrt'], ['Apr', 'apr'], ['May', 'mei'], ['Jun', 'jun']]), axis: { min: 0, max: 30, step: 10 },
    series: [s('solid', L('open questions', 'open vragen'), [11, 16, 21, 27, 23, 18])],
  },
  // b14: months sorted by size, which loses the order in time
  'perf.dashboards.test.bymonth': {
    kind: 'chart', type: 'bars', title: L('Complaints per month', 'Klachten per maand'),
    x: names([['March', 'maart'], ['January', 'januari'], ['May', 'mei'], ['February', 'februari'], ['April', 'april']]), axis: { min: 0, max: 50, step: 10 },
    series: [s('solid', L('complaints', 'klachten'), [44, 38, 33, 27, 21])],
  },
  // b15: a chart that does not say what it counts
  'perf.dashboards.test.untitled': {
    kind: 'chart', type: 'bars', title: L('Overview of figures', 'Overzicht cijfers'),
    x: names([['team Blue', 'team Blauw'], ['team Red', 'team Rood'], ['team Yellow', 'team Geel']]), axis: { min: 0, max: 80, step: 20 },
    series: [s('solid', L('value', 'waarde'), [64, 51, 37])],
  },
  // b17: which site is low week after week
  'perf.dashboards.test.sites': {
    kind: 'chart', small: true, title: L('On time per week, in percent', 'Op tijd per week, in procenten'),
    panels: [
      weekly('A', onTime, [73, 71, 74, 72, 70, 73, 71, 74, 72, 73], a60),
      weekly('B', onTime, [86, 85, 87, 86, 84, 62, 85, 87, 86, 85], a60),
      weekly('C', onTime, [95, 93, 92, 90, 88, 87, 85, 83, 82, 80], a60),
      weekly('D', onTime, [91, 93, 90, 92, 89, 92, 91, 93, 90, 92], a60),
    ],
  },
  // b18: stand-in for a bullet graph; the question is about movement
  'perf.dashboards.test.kept': {
    kind: 'chart', type: 'bars', title: L('Appointments kept', 'Afspraken nagekomen'),
    x: names([['this week', 'deze week']]), axis: { min: 0, max: 100, step: 25, unit: pct },
    refs: [
      { role: 'limit', at: 55, label: L('start of fair', 'begin matig') },
      { role: 'limit', at: 70, label: L('start of good', 'begin goed') },
      { role: 'target', at: 78, label: L('target', 'doel') },
    ],
    series: [s('solid', L('actual', 'werkelijk'), [64])],
  },
  // b20: a line on a cut axis, without a word about it
  'perf.dashboards.test.solved': {
    kind: 'chart', type: 'line', title: L('Complaints solved within 5 days', 'Klachten binnen 5 dagen opgelost'),
    x: names([['Jan', 'jan'], ['Feb', 'feb'], ['Mar', 'mrt'], ['Apr', 'apr'], ['May', 'mei'], ['Jun', 'jun']]),
    axis: { min: 90, max: 96, step: 2, unit: pct },
    series: [s('solid', L('solved', 'opgelost'), [91, 92, 92, 93, 94, 95])],
  },
  // b23: the largest gap is not at the largest column
  'perf.dashboards.test.trips': {
    kind: 'chart', type: 'columns', title: L('Trips per depot in May', 'Ritten per depot in mei'),
    x: names([['Assen'], ['Breda'], ['Ede'], ['Delft']]), axis: { min: 0, max: 100, step: 25 },
    series: [s('outline', L('plan'), [30, 90, 60, 70]), s('solid', L('actual', 'werkelijk'), [36, 86, 41, 65])],
  },
  // b24: differences where higher is worse; the longest bar is good news
  'perf.dashboards.test.downtime': {
    kind: 'chart', type: 'bars', title: L('Machine downtime against plan', 'Stilstand van machines tegen plan'),
    x: names([['January', 'januari'], ['February', 'februari'], ['March', 'maart'], ['April', 'april']]), axis: { min: -20, max: 20, step: 10, unit: hours },
    series: [s('solid', L('difference', 'verschil'), [12, -8, 5, -16])],
  },
  // b25: plan and actual so close that the gap does not show
  'perf.dashboards.test.orders': {
    kind: 'chart', type: 'columns', title: L('Orders delivered per month', 'Geleverde orders per maand'),
    x: names([['Jan', 'jan'], ['Feb', 'feb'], ['Mar', 'mrt'], ['Apr', 'apr']]), axis: { min: 0, max: 100, step: 50 },
    series: [s('outline', L('plan'), [80, 80, 80, 80]), s('solid', L('actual', 'werkelijk'), [79, 81, 78, 82])],
  },
  // b27: which column the tool fills
  'perf.dashboards.test.defaults': {
    kind: 'chart', type: 'columns', title: L('Hours worked, two pages', 'Gewerkte uren, twee pagina’s'),
    axis: { min: 0, max: 800, step: 400 },
    panels: [
      { title: L('Page for January', 'Pagina over januari'), x: names([['Jan', 'jan']]), series: [s('solid', L('plan'), [560]), s('outline', L('actual', 'werkelijk'), [690])] },
      { title: L('Page for February', 'Pagina over februari'), x: names([['Feb', 'feb']]), series: [s('solid', L('actual', 'werkelijk'), [655]), s('outline', L('plan'), [620])] },
    ],
  },
  // b30: old and new report with one number that differs
  'perf.dashboards.test.oldnew': {
    kind: 'chart', type: 'bars', title: L('Claims handled in June', 'Afgehandelde claims in juni'),
    x: names([['team West'], ['team East', 'team Oost']]), axis: { min: 0, max: 60, step: 20 },
    panels: [
      { title: L('Old report', 'Oud rapport'), series: [s('solid', L('handled', 'afgehandeld'), [48, 39])] },
      { title: L('New report', 'Nieuw rapport'), series: [s('solid', L('handled', 'afgehandeld'), [48, 44])] },
    ],
  },
  // b36: an hour-by-hour board as a chart
  'perf.dashboards.test.hours': {
    kind: 'chart', type: 'columns', title: L('Crates packed per hour, today', 'Ingepakte kratten per uur, vandaag'),
    x: names([['6–7'], ['7–8'], ['8–9'], ['9–10']]), axis: { min: 0, max: 30, step: 10 },
    series: [s('outline', L('plan'), [24, 24, 24, 24]), s('solid', L('actual', 'werkelijk'), [24, 17, 16, 25])],
  },
  // b40: notes fall, but only because the red boxes fall
  'perf.dashboards.test.notes': {
    kind: 'chart', type: 'columns', title: L('Red boxes on the board per week', 'Rode vakken op het bord per week'),
    x: names([['wk 1'], ['wk 2'], ['wk 3'], ['wk 4'], ['wk 5']]), axis: { min: 0, max: 8, step: 4 },
    series: [s('outline', L('red boxes', 'rode vakken'), [6, 5, 3, 2, 1]), s('solid', L('with a note', 'met notitie'), [6, 5, 3, 2, 1])],
  },
  // b41: which of four carries the title about a steady fall
  'perf.dashboards.test.waiting': {
    kind: 'chart', small: true, title: L('Waiting time, in days', 'Wachttijd, in dagen'),
    panels: [
      cols('A', [['wk 1'], ['wk 8']], wait, [13, 6], a16),
      weekly('B', wait, [13, 13, 12, 13, 13, 12, 13, 6], a16),
      bars('C', [['team 1'], ['team 2'], ['team 3']], wait, [8, 6, 4], a16),
      weekly('D', wait, [13, 12, 11, 10, 9, 8, 7, 6], a16),
    ],
  },
};
