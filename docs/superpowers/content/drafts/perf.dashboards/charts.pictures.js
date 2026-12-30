// perf.dashboards pictures for topic B2 (charts), DRAFT: plain data like src/content/courses/pictures/*.js; labels occur in the lesson text. All values are made up; the calculations are in charts.README.md.
const L = (en, nl = en) => ({ en, nl });
const s = (look, label, values) => ({ look, label, values });
const pct = L('%');
const months = [L('Jan', 'jan'), L('Feb', 'feb'), L('Mar', 'mrt'), L('Apr', 'apr'), L('May', 'mei'), L('Jun', 'jun')];
const year = [...months, L('Jul', 'jul'), L('Aug', 'aug'), L('Sep', 'sep'), L('Oct', 'okt'), L('Nov', 'nov'), L('Dec', 'dec')];
const north = L('North', 'Noord');
const south = L('South', 'Zuid');
const nv = [14, 16, 19, 21, 24, 26];
const sv = [22, 21, 23, 20, 22, 21];
const reports = L('reports', 'meldingen');
const onTime = L('on time', 'op tijd');
const overtime = L('overtime', 'overuren');
const faults = L('faults', 'storingen');
const ov = [120, 130, 145, 150, 170, 180];
const fv = [30, 31, 31, 32, 33, 33];
const groups = (names) => names.map(([en, nl]) => L(en, nl));
const team = (title, values) => ({ title: L(title), series: [s('solid', onTime, values)] });

export default {
  // perf.dashboards.question, part "bars": the same six months as a line and as columns
  'perf.dashboards.question.forms': {
    kind: 'chart', title: L('Fault reports in two districts', 'Storingsmeldingen in twee districten'),
    x: { labels: months }, axis: { min: 0, max: 30, step: 10 },
    series: [s('solid', north, nv), s('outline', south, sv)],
    panels: [
      { title: L('Line: how does it move?', 'Lijn: hoe loopt het?'), type: 'line' },
      { title: L('Columns: which is bigger?', 'Kolommen: welke is groter?'), type: 'columns' },
    ],
  },
  // perf.dashboards.question, part "table": the same values again
  'perf.dashboards.question.table': {
    kind: 'table',
    head: [L('month', 'maand'), north, south],
    rows: months.map((m, i) => [m, L(String(nv[i])), L(String(sv[i]))]),
  },
  // perf.dashboards.question, part "number", question only: choose the chart
  'perf.dashboards.question.pick': {
    kind: 'chart', small: true, title: L('Four charts to choose from', 'Vier grafieken om uit te kiezen'), axis: { min: 0, max: 40, step: 20 },
    panels: [
      { title: L('A'), type: 'bars', x: { labels: groups([['cable', 'kabel'], ['box', 'kast'], ['meter', 'meter']]) }, series: [s('solid', reports, [38, 29, 20])] },
      { title: L('B'), type: 'bars', x: { labels: groups([['North', 'Noord'], ['West', 'West'], ['South', 'Zuid'], ['East', 'Oost']]) }, series: [s('solid', reports, [26, 23, 21, 17])] },
      { title: L('C'), type: 'columns', x: { labels: months }, series: [s('solid', reports, sv)] },
      { title: L('D'), type: 'line', x: { labels: months }, series: [s('solid', reports, nv)] },
    ],
  },
  // perf.dashboards.clean, part "zero", question only: two bars on a cut axis
  'perf.dashboards.clean.two': {
    kind: 'chart', type: 'bars', title: L('On-time delivery of two teams', 'Levering op tijd van twee teams'), cut: true,
    x: { labels: [L('Team A'), L('Team B')] }, axis: { min: 80, max: 90, step: 5, unit: pct },
    series: [s('solid', onTime, [82, 86])],
  },
  // perf.dashboards.clean, part "beforeafter": the same six values, first badly drawn
  'perf.dashboards.clean.beforeafter': {
    kind: 'chart', type: 'bars', title: L('On time per product group', 'Op tijd per productgroep'),
    panels: [
      {
        title: L('First: no order, axis from 60', 'Eerst: door elkaar, as vanaf 60'), cut: true, axis: { min: 60, max: 100, step: 10, unit: pct },
        x: { labels: groups([['pumps', 'pompen'], ['valves', 'kleppen'], ['motors', 'motoren'], ['shafts', 'assen'], ['frames', 'frames'], ['bearings', 'lagers']]) },
        series: [s('solid', onTime, [72, 88, 66, 91, 79, 84])],
      },
      {
        title: L('Then: sorted, from zero', 'Daarna: gesorteerd, vanaf nul'), axis: { min: 0, max: 100, step: 25, unit: pct },
        x: { labels: groups([['shafts', 'assen'], ['valves', 'kleppen'], ['bearings', 'lagers'], ['frames', 'frames'], ['pumps', 'pompen'], ['motors', 'motoren']]) },
        series: [s('solid', onTime, [91, 88, 84, 79, 72, 66])],
      },
    ],
  },
  // perf.dashboards.dense, part "bullet"
  'perf.dashboards.dense.target': {
    kind: 'chart', type: 'bullet', title: L('One number against its target', 'Eén cijfer tegen het doel'),
    x: { labels: [L('on time this week', 'op tijd deze week')] }, axis: { min: 0, max: 100, step: 25, unit: pct },
    refs: [{ role: 'target', at: 90, label: L('target', 'doel') }],
    bands: [{ to: 75, label: L('poor', 'slecht') }, { to: 85, label: L('fair', 'matig') }, { label: L('good', 'goed') }],
    series: [s('solid', L('actual', 'werkelijk'), [82])],
  },
  // perf.dashboards.dense, part "multiples": six teams on one scale
  'perf.dashboards.dense.teams': {
    kind: 'chart', type: 'line', small: true, title: L('Six teams, twelve weeks, % on time', 'Zes teams, twaalf weken, % op tijd'),
    x: { from: 1 }, axis: { min: 60, max: 100, step: 20 },
    panels: [
      team('Team A', [85, 87, 84, 86, 83, 86, 88, 84, 85, 87, 84, 86]),
      team('Team B', [88, 86, 89, 87, 90, 86, 88, 89, 85, 88, 87, 89]),
      team('Team C', [82, 84, 81, 85, 83, 80, 84, 82, 85, 81, 83, 82]),
      team('Team D', [86, 84, 85, 83, 82, 81, 79, 77, 76, 74, 72, 71]),
      team('Team E', [90, 92, 89, 91, 93, 90, 92, 89, 91, 90, 92, 91]),
      team('Team F', [84, 82, 86, 83, 85, 87, 84, 83, 86, 84, 82, 85]),
    ],
  },
  // perf.dashboards.dense, part "choose", question only: one of four teams slides
  'perf.dashboards.dense.four': {
    kind: 'chart', type: 'line', small: true, title: L('% on time per team', '% op tijd per team'),
    x: { from: 1 }, axis: { min: 60, max: 100, step: 20 },
    panels: [
      team('A', [86, 83, 87, 85, 82, 86, 84, 87, 83, 85]),
      team('B', [78, 80, 77, 79, 81, 78, 80, 77, 79, 78]),
      team('C', [89, 88, 86, 85, 83, 80, 79, 76, 74, 72]),
      team('D', [92, 90, 93, 91, 92, 94, 91, 93, 92, 91]),
    ],
  },
  // perf.dashboards.mislead, part "axis": the mistake and the better version
  'perf.dashboards.mislead.axis': {
    kind: 'chart', type: 'bars', title: L('72 and 75, drawn twice', '72 en 75, twee keer getekend'),
    x: { labels: [L('supplier A', 'leverancier A'), L('supplier B', 'leverancier B')] }, series: [s('solid', onTime, [72, 75])],
    panels: [
      { title: L('Wrong: axis from 70', 'Fout: as vanaf 70'), axis: { min: 70, max: 76, step: 2, unit: pct }, cut: true },
      { title: L('Right: axis from zero', 'Goed: as vanaf nul'), axis: { min: 0, max: 100, step: 25, unit: pct } },
    ],
  },
  // perf.dashboards.mislead, part "twoaxes": both lines on a second axis, then each from zero
  'perf.dashboards.mislead.measures': {
    kind: 'chart', type: 'line', title: L('The scale makes the line steep', 'De schaal maakt de lijn steil'),
    x: { labels: months },
    panels: [
      { title: L('Together, with a second axis', 'Samen, met een tweede as'), axis: { min: 100, max: 200, step: 20, unit: L('hours', 'uren') }, badAxis: { min: 29, max: 34, step: 1, unit: L('number', 'aantal'), label: L('second axis', 'tweede as') }, series: [s('solid', overtime, ov), s('outline', faults, fv)] },
      { title: L('Overtime hours from zero', 'Overuren vanaf nul'), axis: { min: 0, max: 200, step: 50 }, series: [s('solid', overtime, ov)] },
      { title: L('Faults from zero', 'Storingen vanaf nul'), axis: { min: 0, max: 40, step: 10 }, series: [s('outline', faults, fv)] },
    ],
  },
  // perf.dashboards.mislead, part "period", question only: a whole year
  'perf.dashboards.mislead.year': {
    kind: 'chart', type: 'line', title: L('Complaints per month, one year', 'Klachten per maand, een jaar'),
    x: { labels: year }, axis: { min: 0, max: 40, step: 10 },
    series: [s('solid', L('complaints', 'klachten'), [18, 22, 31, 27, 23, 19, 21, 24, 20, 22, 19, 21])],
  },
};
