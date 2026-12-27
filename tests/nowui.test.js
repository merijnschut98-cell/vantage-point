// "Wereld nu" on screen (design 2026-12-18, section 3.5): the list, the item cards and the card on the subject home.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { installFakeDom } from './fixtures/fakedom.js';
installFakeDom();
window.matchMedia = (q) => ({ matches: /reduced-motion/.test(q) }); // a card turns at once
const { renderNow, nowCard } = await import('../src/ui/nowpack.js');
const { translator } = await import('../src/i18n.js');
const { defaultState } = await import('../src/core/storage.js');
const { samplePack, sampleIndex } = await import('./fixtures/nowpack-sample.js');

const PACK = 'world.now.d20261228';
function makeApp({ lang = 'nl', day = '2026-12-28', index = sampleIndex(), pack = samplePack() } = {}) {
  const went = [];
  const app = {
    state: defaultState(), lang, went,
    get t() { return translator(lang); },
    today: () => day,
    setState(s) { this.state = s; },
    go: (screen, params) => went.push([screen, params]),
    nowSource: { index: async () => index, pack: async () => pack },
  };
  return app;
}
const render = async (app, params = {}) => {
  const root = document.createElement('div');
  const stop = renderNow(app, params, root);
  await stop.ready;
  return { root, stop };
};
const all = (el, sel) => [...el.querySelectorAll(sel)];

test('the list names the pack, its age and every item still valid', async () => {
  const { root } = await render(makeApp());
  assert.equal(root.querySelector('h1').textContent, 'Wereld nu');
  assert.match(root.querySelector('.now-age').textContent, /28 dec.*vandaag/);
  assert.equal(root.querySelector('.now-old'), null);
  assert.equal(all(root, '.now-row').length, 8);
  const later = await render(makeApp({ day: '2027-01-11', lang: 'en' }));
  assert.equal(all(later.root, '.now-row').length, 7, 'the expired item is gone');
  assert.match(later.root.querySelector('.now-age').textContent, /14 days old/);
  assert.match(later.root.querySelector('.now-old').textContent, /no newer pack/);
});

test('with no live pack it says the next one is coming; a pack that cannot load says so', async () => {
  const gone = await render(makeApp({ day: '2027-03-01' }));
  assert.match(gone.root.textContent, /Het volgende pack komt eraan/);
  assert.equal(all(gone.root, '.now-row').length, 0);
  const app = makeApp();
  app.nowSource.pack = async () => { throw new Error('offline'); };
  const bad = await render(app);
  assert.match(bad.root.textContent, /kon niet laden/);
});

test('a row opens its item; the card shows text, source with date and link, hedge and why', async () => {
  const app = makeApp();
  const { root } = await render(app);
  all(root, '.now-row')[2].click();
  assert.deepEqual(app.went.at(-1), ['now', { packId: PACK, itemId: 'i3' }]);
  const deck = await render(app, { packId: PACK, itemId: 'i3' });
  const cards = all(deck.root, '.now-card');
  assert.equal(cards.length, 8);
  const c = cards[2];
  assert.match(c.textContent, /Verkiezingsdatum staat vast/);
  assert.equal(all(c, '.now-view').length, 2, 'both views of a contested item');
  assert.match(c.querySelector('.now-sources').textContent, /CBS, 24 dec.*NOS, 23 dec/);
  const links = all(c, '.now-sources a');
  assert.equal(links.length, 2);
  assert.equal(links[0].getAttribute('href'), 'https://www.cbs.nl/verzonnen-voorbeeld-3');
  assert.equal(links[0].getAttribute('rel'), 'noopener noreferrer');
  assert.match(c.querySelector('.now-why summary').textContent, /Waarom het ertoe doet/);
  assert.match(c.querySelector('.now-asof').textContent, /Stand van 24 dec.*Bevestigd/);
  assert.match(deck.root.querySelector('.now-age').textContent, /28 dec/, 'the deck says how old the pack is too');
  deck.stop();
});

test('a link to a site that is not on the list is shown as text only; markup stays text', async () => {
  const pack = samplePack();
  pack.items[0].sources[0].url = 'javascript:alert(1)';
  pack.items[0].title.nl = '<img src=x onerror=1>';
  const { root, stop } = await render(makeApp({ pack }), { itemId: 'i1' });
  const c = root.querySelector('.now-card');
  assert.equal(all(c, '.now-sources a').length, 1);
  assert.match(c.querySelector('h2').textContent, /<img/);
  assert.equal(all(c, 'img').length, 0);
  stop();
});

test('guess first: the story shows after the guess; the item counts when every question is answered', async () => {
  const app = makeApp();
  const { root, stop } = await render(app, { itemId: 'i1' });
  const c = root.querySelector('.now-card');
  const body = c.querySelector('.now-body');
  assert.equal(body.hidden, true);
  const qs = () => all(c, '.now-q');
  assert.equal(qs().length, 2);
  const wrong = all(qs()[0], '.opt').find((b) => b.textContent !== 'Die gaat eerder omlaag');
  wrong.click();
  assert.equal(body.hidden, false);
  assert.match(qs()[0].textContent, /Niet goed/);
  assert.match(qs()[0].textContent, /Banken geven minder/);
  // the question's card turned: his answer beside the right one; turned back, the options stand as he left them
  assert.match(qs()[0].querySelector('.fc-back').textContent, /Jouw antwoord.*Die gaat eerder omlaag/);
  qs()[0].querySelector('.answer-turn').click();
  // right and wrong are told by a word and a sign, not by the colour alone
  assert.match(qs()[0].querySelector('.opt.fc-right').textContent, /Het antwoord/);
  assert.ok(qs()[0].querySelector('.opt.fc-right .fc-right-label .ico'));
  assert.match(qs()[0].querySelector('.opt.fc-wrong').textContent, /Niet goed/);
  assert.equal(all(qs()[0], '.opt').length > 1 && all(qs()[0], '.opt').every((b) => b.disabled), true);
  qs()[0].querySelector('.answer-turn').click();
  assert.ok(qs()[0].querySelector('.fc-back'));
  assert.deepEqual(app.state.courses.world.lessons, {}, 'one of two answered: nothing yet');
  all(qs()[1], '.opt')[0].click();
  assert.deepEqual(Object.keys(app.state.courses.world.lessons[PACK].parts), ['i1']);
  assert.equal(app.state.xp, 2);
  assert.match(c.querySelector('.now-done').textContent, /\+2 XP/);
  stop();
  // read before: no guess gate, no XP again
  const again = await render(app, { itemId: 'i1' });
  const card = again.root.querySelector('.now-card');
  assert.equal(card.querySelector('.now-body').hidden, false);
  all(card, '.now-q .opt').forEach((b) => b.click());
  assert.equal(app.state.xp, 2);
  again.stop();
});

test('background, what is not known and why he would care are on the card', async () => {
  const { root, stop } = await render(makeApp(), { itemId: 'i2' });
  const cards = all(root, '.now-card');
  assert.match(cards[0].querySelector('.now-care').textContent, /Voor jou: Verzonnen/);
  assert.match(cards[0].querySelector('.now-background').textContent, /Nieuw hierin\?.*centrale bank/);
  assert.match(cards[0].querySelector('.now-unknown').textContent, /Nog niet bekend.*verlaging/);
  assert.equal(cards[1].querySelector('.now-unknown'), null, 'nothing open: no heading');
  stop();
});

test('a link to a module that is not open shows nothing; an item without a link has no module line', async () => {
  const pack = samplePack();
  delete pack.items[1].module;
  delete pack.items[1].topic;
  const { root, stop } = await render(makeApp({ pack }), { itemId: 'i1' });
  const links = all(root, '.now-card').map((c, i) => [pack.items[i].module, all(c, '.now-lesson').length]);
  const { MODULES } = await import('../src/content/courses/index.js');
  for (const [id, n] of links) assert.equal(n, MODULES.some((m) => m.id === id && !m.coming) ? 1 : 0, String(id));
  assert.equal(all(root, '.now-card')[1].querySelector('.now-meta').textContent, '2/8');
  stop();
});

test('a running event shows its time; a party\'s own statement is named as such', async () => {
  const pack = samplePack();
  Object.assign(pack.items[0], { running: true, asOf: '2026-12-27T22:00' });
  pack.items[0].sources[1] = { name: 'ASML', url: 'https://www.asml.com/x', date: '2026-12-23', tier: 'party' };
  const { root, stop } = await render(makeApp({ pack }), { itemId: 'i1' });
  const c = root.querySelector('.now-card');
  assert.match(c.querySelector('.now-asof').textContent, /27 dec, 22:00 \(Nederlandse tijd\).*loopt nog/);
  assert.match(c.querySelector('.now-sources').textContent, /ASML, 23 dec \(eigen verklaring\)/);
  stop();
});

test('the card on the subject home: items and last day, new until one is read', async () => {
  const app = makeApp();
  const card = nowCard(app);
  await card.ready;
  assert.match(card.textContent, /Wereld nu/);
  assert.match(card.textContent, /8 berichten, tot 4 feb/);
  assert.match(card.textContent, /nieuw/);
  card.querySelector('.row-card').click();
  assert.equal(app.went.at(-1)[0], 'now');
  app.state.courses.world.lessons[PACK] = { parts: { i1: { ts: 1, ok: true } } };
  const seen = nowCard(app);
  await seen.ready;
  assert.ok(!/nieuw\b/.test(seen.textContent));
  assert.match(seen.textContent, /1 van 8 gelezen/);
});

// Merijn's subject opens before the first pack: with nothing to read there is no card, no line and no empty place.
test('without a live pack the subject home shows nothing of it, not even a place kept while it loads', async () => {
  for (const opts of [{ index: [] }, { day: '2027-03-01' }]) {
    const none = nowCard(makeApp(opts));
    assert.equal(none.classList.contains('loading'), false);
    await none.ready;
    assert.equal(none.childNodes.length, 0);
    assert.equal(none.classList.contains('loading'), false);
  }
  // with a live pack its place is kept from the moment the index is there
  const app = makeApp();
  let give;
  app.nowSource.pack = () => new Promise((r) => { give = r; });
  const card = nowCard(app);
  await new Promise((r) => { setTimeout(r, 0); });
  assert.equal(card.classList.contains('loading'), true);
  give(samplePack());
  await card.ready;
  assert.equal(card.classList.contains('loading'), false);
  assert.ok(card.querySelector('.row-card'));
});

test('the index is empty until the first pack is approved', async () => {
  assert.deepEqual((await import('../src/content/courses/world/now/index.js')).default, []);
});

test('only World knowledge asks for the card, and the app knows the screen', () => {
  const home = fs.readFileSync(new URL('../src/ui/subjectpage.js', import.meta.url), 'utf8');
  assert.match(home, /subject === 'world' \? nowCard\(app\) : null/);
  assert.match(fs.readFileSync(new URL('../src/app.js', import.meta.url), 'utf8'), /now: renderNow/);
});

test('cards turn by swiping: two small arrows without a word, as on the lesson cards, and no filled button', async () => {
  const { root, stop } = await render(makeApp(), { itemId: 'i1' });
  const cards = all(root, '.now-card');
  const arrows = (c) => all(c, '.reel-row button');
  assert.deepEqual(arrows(cards[0]).map((b) => [b.getAttribute('aria-label'), b.textContent]), [['Volgende kaart', '']]);
  assert.deepEqual(arrows(cards[3]).map((b) => b.getAttribute('aria-label')), ['Vorige kaart', 'Volgende kaart']);
  assert.deepEqual(arrows(cards[7]).map((b) => b.getAttribute('aria-label')), ['Vorige kaart'], 'the way back to the list is in the header');
  assert.equal(all(root, '.btn-primary').length, 0);
  stop();
});

test('a part that is not there leaves nothing behind on the card', async () => {
  const { root, stop } = await render(makeApp(), { itemId: 'i2' });
  for (const c of all(root, '.now-card')) assert.ok(!/null|undefined/.test(c.textContent), c.textContent);
  stop();
});

// ---- Review of 23 December ----
test('the views say that they are a summary in our words', async () => {
  for (const [lang, re] of [['nl', /in onze woorden/], ['en', /in our words/]]) {
    const { root, stop } = await render(makeApp({ lang }), { itemId: 'i3' });
    assert.match(all(root, '.now-card')[2].querySelector('.now-views h3').textContent, re);
    stop();
  }
});

test('an older pack beside a newer one says so, and never that there is no newer one', async () => {
  const older = { id: 'world.now.d20261228', published: '2026-12-28', expires: '2027-02-04' };
  const newer = { id: 'world.now.d20270104', published: '2027-01-04', expires: '2027-02-10' };
  const app = makeApp({ day: '2027-01-08', index: [older, newer] });
  for (const params of [{ packId: older.id }, { packId: older.id, itemId: 'i1' }]) {
    const { root, stop } = await render(app, params);
    assert.match(root.querySelector('.now-old').textContent, /Er is een nieuwer pack/);
    assert.doesNotMatch(root.querySelector('.now-old').textContent, /nog geen/);
    stop();
  }
});

test('an item of a pack that is not there never opens the same number in another pack', async () => {
  const { root, stop } = await render(makeApp(), { packId: 'world.now.d20261221', itemId: 'i3' });
  assert.equal(all(root, '.now-card').length, 0);
  assert.equal(all(root, '.now-row').length, 8, 'the list of the pack that is there');
  assert.equal(root.querySelector('h1').className, 'now-title');
  stop();
});

test('an old pack he never opened is not called new', async () => {
  const card = nowCard(makeApp({ day: '2027-01-11' }));
  await card.ready;
  assert.doesNotMatch(card.textContent, /nieuw\b/);
  assert.match(card.textContent, /14 dagen oud/);
});

test('a corrected item says so in the list and on the card, with what was wrong', async () => {
  const pack = samplePack();
  pack.items[0].corrected = { on: '2026-12-30', what: { nl: 'De datum klopte niet.', en: 'The date was wrong.' } };
  const app = makeApp({ pack, day: '2026-12-30' });
  app.state.courses.world.lessons[PACK] = { parts: { i1: { ts: 1, ok: true } } };
  const { root } = await render(app);
  assert.match(all(root, '.now-row')[0].textContent, /gelezen · verbeterd op 30 dec/);
  const deck = await render(app, { itemId: 'i1' });
  assert.match(deck.root.querySelector('.now-corrected').textContent, /Verbeterd op 30 dec: De datum klopte niet\./);
  assert.equal(all(deck.root, '.now-corrected').length, 1);
  deck.stop();
});

test('what he read and was withdrawn is told once more in the list', async () => {
  const pack = samplePack();
  pack.withdrawn = [{ id: 'i9', on: '2026-12-30', what: { nl: 'De bron trok het bericht in.', en: 'The source withdrew it.' } }];
  const app = makeApp({ pack, day: '2026-12-30' });
  assert.equal((await render(app)).root.querySelector('.now-withdrawn'), null);
  app.state.courses.world.lessons[PACK] = { parts: { i9: { ts: 1, ok: true } } };
  assert.match((await render(app)).root.querySelector('.now-withdrawn').textContent, /Een bericht dat je las, is op 30 dec ingetrokken: De bron trok het bericht in\./);
});

test('who speaks for himself follows the list of sites, not the pack', async () => {
  const pack = samplePack();
  pack.items[0].sources = [{ name: 'ASML', url: 'https://www.asml.com/x', date: '2026-12-23', tier: 'A' }, { name: 'NOS', url: 'https://nos.nl/x', date: '2026-12-23', tier: 'party' }];
  const { root, stop } = await render(makeApp({ pack }), { itemId: 'i1' });
  assert.match(root.querySelector('.now-sources').textContent, /ASML, 23 dec \(eigen verklaring\) · NOS, 23 dec$/);
  stop();
});

test('back: from an item to the list, from the list home, as the button says', async () => {
  const app = makeApp();
  const list = await render(app);
  assert.equal(list.root.querySelector('[data-step]'), null);
  list.root.querySelector('[data-back]').click();
  assert.deepEqual(app.went.at(-1)[0], 'home');
  const deck = await render(app, { packId: PACK, itemId: 'i3' });
  assert.equal(deck.root.querySelector('[data-step]').getAttribute('data-step'), '1');
  deck.root.querySelector('[data-back]').click();
  assert.deepEqual(app.went.at(-1), ['now', { packId: PACK }]);
  deck.stop();
});

test('the card is measured again when the window changes size, and no more once he left', async () => {
  const on = new Map();
  const had = [window.addEventListener, window.removeEventListener];
  window.addEventListener = (type, fn) => on.set(type, fn);
  window.removeEventListener = (type, fn) => { if (on.get(type) === fn) on.delete(type); };
  try {
    const { root, stop } = await render(makeApp(), { packId: PACK, itemId: 'i1' });
    const main = root.querySelector('main');
    const reel = root.querySelector('.reel');
    const sets = [];
    main.style.setProperty = (k, v) => sets.push([k, v]);
    reel.getBoundingClientRect = () => ({ top: 97 });
    on.get('resize')();
    assert.deepEqual(sets, [['--reel-offset', '97px']]);
    stop();
    assert.equal(on.has('resize'), false);
  } finally { [window.addEventListener, window.removeEventListener] = had; }
});
