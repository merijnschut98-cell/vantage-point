// The World knowledge map (design 2026-12-18). Two zones, one per field (FIELDS in
// src/content/courses/index.js). No road; within a zone the places run in the order of the field.
// Plain data: the drawer is src/ui/subjectmap.js, the rules are checkMap in validate.js.
import { phoneLayout, wideLayout } from './layout.js';

const LABEL = {
  'world.field.works': { en: 'How the world works', nl: 'Hoe de wereld werkt' },
  'world.field.society': { en: 'Money, power and business', nl: 'Geld, macht en bedrijven' },
};
const sec = (field, rows) => ({ field, label: LABEL[field], rows });

const WIDE = wideLayout('world', [
  sec('world.field.works', [
    { h: 104, items: [['world.how', 'machine'], ['world.earth', 'pylon'], ['world.history', 'board']] }]),
  sec('world.field.society', [
    { h: 104, items: [['world.money', 'dashboard'], ['world.power', 'gate'], ['world.business', 'handshake']] }]),
]);

// The phone: rows of two; the third place of a zone gets its own row.
const PHONE = phoneLayout([
  sec('world.field.works', [
    { cols: 2, h: 58, items: [['world.how', 'machine'], ['world.earth', 'pylon']] },
    { cols: 1, h: 58, items: [['world.history', 'board']] }]),
  sec('world.field.society', [
    { cols: 2, h: 58, items: [['world.money', 'dashboard'], ['world.power', 'gate']] },
    { cols: 1, h: 58, items: [['world.business', 'handshake']] }]),
]);

export default { ...WIDE, phone: PHONE };
