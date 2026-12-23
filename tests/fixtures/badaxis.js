// The misleading chart of perf.dashboards.mislead: two numbers on two cut scales, so the lines look alike.
const L = (en, nl = en) => ({ en, nl });
const months = [L('jan'), L('feb'), L('mar', 'mrt'), L('apr'), L('may', 'mei'), L('jun')];
export const BADAXIS = {
  kind: 'chart', type: 'line', title: L('Two numbers, two scales', 'Twee cijfers, twee schalen'),
  x: { labels: months }, axis: { min: 100, max: 200, step: 20, unit: L('hours', 'uren') },
  badAxis: { min: 29, max: 34, step: 1, unit: L('number', 'aantal'), label: L('second axis', 'tweede as') },
  series: [
    { look: 'solid', label: L('overtime', 'overuren'), values: [120, 130, 145, 150, 170, 180] },
    { look: 'outline', label: L('faults', 'storingen'), values: [30, 31, 31, 32, 33, 33] },
  ],
};
