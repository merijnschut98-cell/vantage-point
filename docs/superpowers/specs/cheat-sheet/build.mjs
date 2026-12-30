// Makes cheat-sheet.html: the two example sheets as phone screens, one file with the fonts inside.
// Run: node docs/superpowers/specs/cheat-sheet/build.mjs   (after a change to src/content/courses/sheets/eng.flow.js, pm.intake.js or this file)
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../../..');
const { metaOf } = await import(pathToFileURL(resolve(root, 'src/content/courses/index.js')).href);
const sheets = {};
for (const id of ['eng.flow', 'pm.intake']) sheets[id] = (await import(pathToFileURL(resolve(root, `src/content/courses/sheets/${id}.js`)).href)).default;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const font = (f) => `url(data:font/woff2;base64,${readFileSync(resolve(root, 'fonts', f)).toString('base64')})`;
const T = {
  nl: { sheet: 'Spiekkaart', core: 'De kern', ask: 'Vraag om te stellen', num: 'Getal', warn: 'Pas op', terms: 'Woorden die je hoort', turn: 'Draai om: valkuil en woorden', front: 'Terug naar de voorkant', close: 'Sluiten', prev: 'Vorige kaart', next: 'Volgende kaart', locked: 'Vuistregel, getal en valkuil komen erbij als je Basis en Werkkennis van dit onderwerp hebt gedaan.', toLesson: 'Naar de les', after: 'na Werkkennis' },
  en: { sheet: 'Cheat sheet', core: 'The core', ask: 'Question to ask', num: 'Number', warn: 'Watch out', terms: 'Words you will hear', turn: 'Turn over: trap and words', front: 'Back to the front', close: 'Close', prev: 'Previous card', next: 'Next card', locked: 'Rule of thumb, number and trap are added once you have done Basis and Werkkennis of this topic.', toLesson: 'To the lesson', after: 'after Werkkennis' },
};
const ICON = {
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  turn: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15"/><path d="M4 20v-5h5"/>',
};
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

function phone({ id, lang, theme = 'light', card, side = 'front', width = 412, height = 800, scale = 1, open = true, note }) {
  const t = T[lang];
  const meta = metaOf(id);
  const sheet = sheets[id];
  const n = sheet.topics.length + 1;
  const row = (i) => `<div class="reel-row"><button class="qbtn" aria-label="${t.prev}"${i === 0 ? ' hidden' : ''}>${ico('left')}</button><button class="qbtn next" aria-label="${t.next}"${i === n - 1 ? ' hidden' : ''}>${ico('right')}</button></div>`;
  let body;
  let at;
  if (card === 'core') {
    at = 0;
    body = `<h2 class="sheet-h small">${t.core}</h2>` + sheet.topics.map((tp, i) => {
      const title = metaOf(id).topics[i].title[lang];
      const isOpen = open === true || open.includes(tp.id);
      return `<div class="core-line"><p class="lab">${esc(title)}</p>${isOpen ? `<p class="core">${esc(tp.core.t[lang])}</p>` : `<p class="core closed">${t.after}</p>`}</div>`;
    }).join('') + row(0);
  } else {
    at = sheet.topics.findIndex((x) => x.id === card) + 1;
    const tp = sheet.topics[at - 1];
    const title = meta.topics[at - 1].title[lang];
    const isOpen = open === true || open.includes(tp.id);
    const head = `<div class="sheet-top"><h2 class="sheet-h">${esc(title)}</h2>${isOpen ? `<button class="qbtn turn" aria-label="${side === 'front' ? t.turn : t.front}">${ico('turn')}</button>` : ''}</div>`;
    if (!isOpen) {
      body = `${head}<p class="lab">${t.ask}</p><p class="ask">${esc(tp.ask.t[lang])}</p><p class="locked">${t.locked}</p><button class="link">${t.toLesson} ${ico('right')}</button>${row(at)}`;
    } else if (side === 'front') {
      body = `${head}<p class="core lead">${esc(tp.core.t[lang])}</p><p class="lab">${t.ask}</p><p class="ask">${esc(tp.ask.t[lang])}</p>${tp.num ? `<p class="lab">${t.num}</p><p class="num">${esc(tp.num.t[lang])}</p>` : ''}${row(at)}`;
    } else {
      body = `${head}<p class="lab warn">${t.warn}</p><p class="warn-t">${esc(tp.warn.t[lang])}</p><p class="lab">${t.terms}</p><dl class="terms">${tp.terms.map((x) => `<div><dt>${esc(x.t[lang])}${lang === 'nl' && x.t.en.toLowerCase() !== x.t.nl.toLowerCase() ? ` <span class="en" lang="en">· ${esc(x.t.en)}</span>` : ''}</dt><dd>${esc(x.d[lang])}</dd></div>`).join('')}</dl>${row(at)}`;
    }
  }
  return `<figure class="shot"><div class="phone ${theme}" lang="${lang}" style="--w:${width}px;--h:${height}px;--k:${scale}">
  <header class="top"><button class="qbtn" aria-label="${t.close}">${ico('x')}</button><div class="ttl"><span class="kind">${t.sheet}</span><span class="mod">${esc(meta.title[lang])}</span></div><span class="count">${at + 1} / ${n}</span></header>
  <div class="deck"><div class="under"></div><section class="card">${body}</section></div>
</div><figcaption>${esc(note)}</figcaption></figure>`;
}

const rows = [
  ['Engineering: Capaciteit en flow (eng.flow), Nederlands, licht', [
    { id: 'eng.flow', lang: 'nl', card: 'core', note: 'Kaart 1: de kern, één regel per onderwerp. Geen achterkant.' },
    { id: 'eng.flow', lang: 'nl', card: 'bottleneck', note: 'Kaart 3, voorkant: vuistregel, vraag, getal.' },
    { id: 'eng.flow', lang: 'nl', card: 'bottleneck', side: 'back', note: 'Kaart 3, achterkant na een tik: valkuil en woorden.' },
  ]],
  ['Engineering: Capacity and flow, English, dark', [
    { id: 'eng.flow', lang: 'en', theme: 'dark', card: 'oee', note: 'Card 4, front.' },
    { id: 'eng.flow', lang: 'en', theme: 'dark', card: 'oee', side: 'back', note: 'Card 4, back.' },
    { id: 'eng.flow', lang: 'en', theme: 'dark', card: 'core', note: 'Card 1: the core.' },
  ]],
  ['Projecten: Intake (pm.intake), Nederlands, licht', [
    { id: 'pm.intake', lang: 'nl', card: 'core', note: 'Kaart 1: de kern.' },
    { id: 'pm.intake', lang: 'nl', card: 'people', note: 'Kaart 3, voorkant.' },
    { id: 'pm.intake', lang: 'nl', card: 'people', side: 'back', note: 'Kaart 3, achterkant.' },
  ]],
  ['Projects: Intake, dark (English front and back, Dutch front)', [
    { id: 'pm.intake', lang: 'en', theme: 'dark', card: 'scope', note: 'Card 4, front.' },
    { id: 'pm.intake', lang: 'en', theme: 'dark', card: 'scope', side: 'back', note: 'Card 4, back.' },
    { id: 'pm.intake', lang: 'nl', theme: 'dark', card: 'case', note: 'Kaart 5, voorkant, donker.' },
  ]],
  ['Een onderwerp dat nog niet open is (alleen "Takt en lijnbalans" is tot en met Werkkennis gedaan)', [
    { id: 'eng.flow', lang: 'nl', card: 'core', open: ['takt'], note: 'De kern: wat nog niet geleerd is, staat er als titel.' },
    { id: 'eng.flow', lang: 'nl', card: 'changeover', open: ['takt'], note: 'De vraag staat er altijd; de rest komt na Werkkennis. Geen draaiteken.' },
  ]],
  ['Smal en groot: 360 px breed, tekst op 130 procent', [
    { id: 'eng.flow', lang: 'nl', card: 'oee', width: 360, height: 660, scale: 1.3, note: 'Voorkant met de langste vraag van de twee kaarten.' },
    { id: 'pm.intake', lang: 'nl', card: 'case', side: 'back', width: 360, height: 660, scale: 1.3, note: 'Achterkant: past niet alles, dan schuift de kaart zelf.' },
    { id: 'pm.intake', lang: 'nl', theme: 'dark', card: 'core', width: 360, height: 660, scale: 1.3, note: 'De kern, donker.' },
  ]],
];

const css = `
@font-face { font-family: 'Figtree'; src: ${font('Figtree-Variable.woff2')} format('woff2'); font-weight: 300 900; }
@font-face { font-family: 'Fraunces'; src: ${font('Fraunces-Variable.woff2')} format('woff2'); font-weight: 100 900; }
* { box-sizing: border-box; }
body { margin: 0; padding: 24px; background: #E9E5DB; color: #17231C; font: 400 16px/1.5 'Figtree', system-ui, sans-serif; }
h1 { font: 500 28px/1.2 'Fraunces', serif; margin: 0 0 4px; }
.intro { max-width: 760px; margin: 0 0 8px; color: #4F5B53; }
h3 { font: 500 20px/1.3 'Fraunces', serif; margin: 32px 0 12px; }
.row { display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start; }
.shot { margin: 0; }
figcaption { max-width: 412px; margin-top: 8px; font-size: 14px; color: #4F5B53; }
/* the app's own values: styles.css :root and :root[data-theme="dark"] */
.phone { --bg: #F4F1EA; --card: #FBF9F4; --ink: #17231C; --muted: #626C65; --hairline: rgba(20,32,26,.10); --accent: #1C5563; --warn: #6E4A1C; --shadow: none;
  width: var(--w); height: var(--h); background: var(--bg); color: var(--ink); border-radius: 28px; outline: 1px solid rgba(0,0,0,.25); overflow: hidden; display: flex; flex-direction: column; font-size: calc(16px * var(--k)); }
.phone.dark { --bg: #0B291B; --card: #0D252B; --ink: #F0E9DA; --muted: #9FB3A6; --hairline: rgba(240,233,218,.16); --accent: #5C9FAE; --warn: #C49A66; --shadow: 0 4px 16px rgba(0,0,0,.35); }
.top { display: flex; align-items: center; gap: 4px; padding: 8px 12px 0 4px; flex: none; }
.ttl { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.25; }
.kind { font-size: calc(12px * var(--k)); color: var(--muted); }
.mod { font: 500 calc(17px * var(--k))/1.25 'Fraunces', serif; overflow-wrap: anywhere; }
.count { font-size: calc(14px * var(--k)); color: var(--muted); font-variant-numeric: tabular-nums; white-space: nowrap; }
.qbtn { all: unset; width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: var(--muted); flex: none; cursor: pointer; }
.qbtn[hidden] { display: flex; visibility: hidden; }
.ico { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.deck { position: relative; flex: 1; min-height: 0; }
.under { position: absolute; inset: 12px 8px; border: 1px solid var(--hairline); border-radius: 10px; background: var(--card); transform: rotate(3deg); }
.card { position: absolute; inset: 12px 8px; background: var(--card); border: 1px solid var(--hairline); border-radius: 10px; box-shadow: var(--shadow); padding: 16px 16px 0; overflow-y: auto; display: flex; flex-direction: column; overflow-wrap: anywhere; }
.card p, .card dl, .card dd, .card h2 { margin: 0; }
.sheet-top { display: flex; align-items: flex-start; gap: 4px; margin: -8px -12px 0 0; }
.sheet-top .sheet-h { flex: 1; padding-top: 8px; }
.sheet-h { font: 500 calc(22px * var(--k))/1.25 'Fraunces', serif; }
.lab { font-size: calc(14px * var(--k)); line-height: 1.4; color: var(--muted); margin-top: calc(18px * var(--k)) !important; }
.core { font-size: calc(18px * var(--k)); line-height: 1.45; }
.core.lead { margin-top: calc(12px * var(--k)); font-weight: 600; }
.sheet-h.small { font-size: calc(18px * var(--k)); }
.core-line .core { font-size: calc(17px * var(--k)); line-height: 1.4; }
.core-line .lab { margin-top: calc(8px * var(--k)) !important; }
.core-line .core.closed { color: var(--muted); font-size: calc(16px * var(--k)); }
.ask { font-size: calc(18px * var(--k)); line-height: 1.45; padding-left: 12px; border-left: 2px solid var(--accent); margin-top: 4px !important; }
.num, .warn-t { font-size: calc(18px * var(--k)); line-height: 1.45; margin-top: 2px !important; }
.lab.warn { color: var(--warn); font-weight: 600; }
.terms > div { padding: calc(8px * var(--k)) 0; border-top: 1px solid var(--hairline); }
.terms > div:first-child { border-top: 0; padding-top: 2px; }
.terms dt { font-weight: 600; font-size: calc(16px * var(--k)); }
.terms .en { font-weight: 400; color: var(--muted); font-size: calc(14px * var(--k)); }
.terms dd { font-size: calc(16px * var(--k)); line-height: 1.45; color: var(--ink); }
.locked { margin-top: calc(20px * var(--k)) !important; color: var(--muted); font-size: calc(16px * var(--k)); line-height: 1.45; }
.link { all: unset; display: inline-flex; align-items: center; gap: 4px; min-height: 44px; color: var(--accent); font-size: calc(16px * var(--k)); align-self: flex-start; cursor: pointer; }
.reel-row { position: sticky; bottom: 0; flex: none; display: flex; height: 40px; margin: auto -8px 0; padding-top: 0; background: var(--card); }
.reel-row .qbtn { margin-top: -4px; }
.reel-row .next { margin-left: auto; }
`;

const html = `<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Spiekkaart: twee uitgewerkte voorbeelden</title>
<style>${css}</style></head><body>
<h1>Spiekkaart: twee uitgewerkte voorbeelden</h1>
<p class="intro">Bij het ontwerp van 24 december 2026 (docs/superpowers/specs/2026-12-24-cheat-sheet-design.md). Telefoonschermen van 412 px breed, in de kleuren en letters van de app. Elke zin komt uit een les; welke, staat in eng.flow.js en pm.intake.js in deze map. Een tik draait de kaart, een veeg gaat naar de volgende; de drie grijze tekens doen hetzelfde.</p>
${rows.map(([title, shots]) => `<h3>${esc(title)}</h3><div class="row">${shots.map(phone).join('\n')}</div>`).join('\n')}
</body></html>
`;
if (/<script|https?:\/\//.test(html)) throw new Error('a script or an outside address in the page');
writeFileSync(resolve(here, 'cheat-sheet.html'), html);
console.log(`cheat-sheet.html ${(html.length / 1024).toFixed(0)} kB`);
