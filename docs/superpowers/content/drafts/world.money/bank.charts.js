// Charts of the practice-test bank world.money; goes into src/content/courses/pictures/world.money.js. Sources: README-bank.md.
export default {
  'world.money.test.hicp': { kind: 'chart', type: 'line', title: { nl: 'Inflatie per jaar (HICP)', en: 'Inflation per year (HICP)' }, decimals: 1, x: { from: 2019 }, axis: { min: 0, max: 12, step: 3, unit: { nl: 'procent', en: 'percent' } }, series: [{ look: 'solid', label: { nl: 'Nederland', en: 'Netherlands' }, values: [2.7, 1.1, 2.8, 11.6, 4.1, 3.2, 3] }, { look: 'outline', label: { nl: 'Duitsland', en: 'Germany' }, values: [1.4, 0.4, 3.2, 8.7, 6, 2.5, 2.3] }] },
};
