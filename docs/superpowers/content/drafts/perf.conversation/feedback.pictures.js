// perf.conversation pictures for topic C2, DRAFT. The chart follows docs/superpowers/specs/2026-12-22-chart-component-design.md
// (kind 'chart', built on branch chart-stage1). Series labels occur in the lesson text.
const L = (en, nl) => ({ en, nl });

export default {
  // perf.conversation.teamnumbers: one crew's last twelve weeks, with nothing else on it
  'perf.conversation.teamnumbers.weeks': {
    kind: 'chart', type: 'line',
    title: L('Mark’s crew, 12 weeks', 'De ploeg van Mark, 12 weken'),
    axis: { min: 60, max: 90, step: 10, unit: L('%', '%') },
    x: { from: 1, title: L('Week', 'Week') },
    series: [{ look: 'solid', label: L('started on the planned day', 'gestart op de geplande dag'), values: [71, 70, 72, 70, 71, 71, 80, 81, 79, 81, 80, 80] }],
  },
};
