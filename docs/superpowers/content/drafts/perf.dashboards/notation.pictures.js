// perf.dashboards pictures for topic B3 (notation), DRAFT: plain data like src/content/courses/pictures/*.js. All values are made up.
const L = (en, nl = en) => ({ en, nl });
const s = (look, label, values) => ({ look, label, values });
const actual = L('actual', 'werkelijk');
const plan = L('plan');
const lastYear = L('last year', 'vorig jaar');
const forecast = L('forecast', 'verwachting');
const difference = L('difference', 'verschil');
const months = [L('jan'), L('feb'), L('mar', 'mrt'), L('apr')];
const money = L('× €1,000', '× €1.000');

export default {
  // samelook, part "forms": the four kinds side by side; actual is known for Q3, forecast is for Q4
  'perf.dashboards.samelook.four': {
    kind: 'chart', type: 'columns', title: L('Orders, four kinds of number', 'Orders, vier soorten cijfers'),
    x: { labels: [L('Q3', 'K3'), L('Q4', 'K4')] }, axis: { min: 0, max: 100, step: 25 },
    series: [s('light', lastYear, [72, 78]), s('outline', plan, [80, 84]), s('solid', actual, [76, null]), s('hatched', forecast, [null, 81])],
  },
  // samelook, part "pages": the worked example, two pages that swap the looks
  'perf.dashboards.samelook.pages': {
    kind: 'chart', type: 'columns', title: L('Two pages from one report', 'Twee pagina’s van één rapport'),
    x: { labels: months.slice(0, 3) }, axis: { min: 0, max: 100, step: 50 },
    panels: [
      { title: L('Page 1, deliveries', 'Pagina 1, leveringen'), series: [s('solid', actual, [72, 78, 66]), s('outline', plan, [80, 80, 80])] },
      { title: L('Page 2, repairs', 'Pagina 2, reparaties'), series: [s('outline', actual, [44, 52, 47]), s('solid', plan, [50, 50, 50])] },
    ],
  },
  // question chart, samelook c1: one page that breaks the fixed looks
  'perf.dashboards.samelook.quiz': {
    kind: 'chart', type: 'columns', title: L('Inspections per month', 'Inspecties per maand'),
    x: { labels: [L('May', 'mei'), L('Jun', 'jun')] }, axis: { min: 0, max: 40, step: 10 },
    series: [s('outline', actual, [28, 33]), s('solid', plan, [30, 30])],
  },
  // variance, part "gap": plan and actual side by side
  'perf.dashboards.variance.months': {
    kind: 'chart', type: 'columns', title: L('Maintenance costs per month', 'Onderhoudskosten per maand'),
    x: { labels: months }, axis: { min: 0, max: 60, step: 20, unit: money },
    series: [s('outline', plan, [50, 50, 50, 50]), s('solid', actual, [53, 48, 56, 47])],
  },
  // variance, part "meaning": only the differences, same scale, good or bad in words
  'perf.dashboards.variance.diff': {
    kind: 'chart', type: 'bars', title: L('Difference with plan', 'Verschil met het plan'),
    axis: { min: -10, max: 10, step: 5, unit: money },
    panels: [
      { title: L('Costs', 'Kosten'), x: { labels: [L('jan, bad', 'jan, slecht'), L('feb, good', 'feb, goed'), L('mar, bad', 'mrt, slecht'), L('apr, good', 'apr, goed')] }, series: [s('solid', difference, [3, -2, 6, -3])] },
      { title: L('Sales', 'Omzet'), x: { labels: [L('jan, good', 'jan, goed'), L('feb, bad', 'feb, slecht'), L('mar, good', 'mrt, goed'), L('apr, bad', 'apr, slecht')] }, series: [s('solid', difference, [4, -2, 3, -5])] },
    ],
  },
  // question chart, variance c1: three differences without a judgement
  'perf.dashboards.variance.quiz': {
    kind: 'chart', type: 'bars', title: L('June against plan', 'Juni tegenover het plan'),
    x: { labels: [L('scrap', 'uitval'), L('output', 'productie'), L('overtime', 'overuren'), L('complaints', 'klachten')] }, axis: { min: -10, max: 10, step: 5, unit: L('%') },
    series: [s('solid', difference, [-4, -6, 8, -2])],
  },
  // standard, part "choices"
  'perf.dashboards.standard.choices': {
    kind: 'table',
    head: [L('choice', 'keuze'), L('gives', 'levert'), L('costs', 'kost')],
    rows: [
      [L('published standard', 'gepubliceerde standaard'), L('worked out already', 'al uitgewerkt'), L('learning time', 'leertijd')],
      [L('one-page house rule', 'huisregel op één pagina'), L('short and your own', 'kort en eigen'), L('someone must maintain it', 'iemand moet het bijhouden')],
      [L('tool defaults', 'instelling van het programma'), L('ready at once', 'meteen klaar'), L('looks can differ', 'uiterlijk kan verschillen')],
    ],
  },
  // convert, part "sidebyside": the same values in the old and the new looks
  'perf.dashboards.convert.oldnew': {
    kind: 'chart', type: 'bars', title: L('The same report, old and new', 'Hetzelfde rapport, oud en nieuw'),
    x: { labels: [L('Team North', 'Team Noord'), L('Team South', 'Team Zuid')] }, axis: { min: 0, max: 60, step: 20 },
    panels: [
      { title: L('Old', 'Oud'), series: [s('light', actual, [54, 47]), s('solid', plan, [50, 50])] },
      { title: L('New', 'Nieuw'), series: [s('solid', actual, [54, 47]), s('outline', plan, [50, 50])] },
    ],
  },
};
