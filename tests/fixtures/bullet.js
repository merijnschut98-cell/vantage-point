// The bullet graph of perf.dashboards.dense (one number against its target), and the same with three rows.
const L = (en, nl = en) => ({ en, nl });
export const BULLET = {
  kind: 'chart', type: 'bullet', title: L('One number against its target', 'Eén cijfer tegen het doel'),
  x: { labels: [L('this week', 'deze week')] }, axis: { min: 0, max: 100, step: 25, unit: L('%') },
  refs: [{ role: 'target', at: 90, label: L('target', 'doel') }],
  bands: [{ to: 75, label: L('poor', 'slecht') }, { to: 85, label: L('fair', 'matig') }, { label: L('good', 'goed') }],
  series: [{ look: 'solid', label: L('actual', 'werkelijk'), values: [82] }],
};
export const BULLETS = {
  ...BULLET, title: L('Three areas against one target', 'Drie wijken tegen één doel'),
  x: { labels: [L('North', 'Noord'), L('South', 'Zuid'), L('East', 'Oost')] },
  series: [{ ...BULLET.series[0], values: [82, 93, 68] }],
};
