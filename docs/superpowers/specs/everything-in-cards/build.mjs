// Makes everything-in-cards.html: phone screens of now (screenshots in now/) and of the design (drawn here), one file
// with the fonts and pictures inside. The question texts are the app's own (eng.flow.oee, the bank of eng.gridbasics).
// Run: node docs/superpowers/specs/everything-in-cards/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../../../..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const b64 = (f) => readFileSync(f).toString('base64');
const font = (f) => `url(data:font/woff2;base64,${b64(resolve(root, 'fonts', f))})`;
const now = (f) => `data:image/jpeg;base64,${b64(resolve(here, 'now', `${f}.jpg`))}`;
const ken = (f) => `data:image/webp;base64,${b64(resolve(root, 'brand/ken', `${f}.webp`))}`;

const ICON = {
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  left: '<path d="M15 5l-7 7 7 7"/>',
  right: '<path d="M9 5l7 7-7 7"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  repeat: '<path d="M17 3l4 4-4 4"/><path d="M3 11V9a2 2 0 0 1 2-2h16"/><path d="M7 21l-4-4 4-4"/><path d="M21 13v2a2 2 0 0 1-2 2H3"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  pen: '<path d="M4 20h4l10-10-4-4L4 16v4z"/>',
  drama: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
};
const ico = (n) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

// ---- pieces of a card
const count = (text, chip = '') => `<p class="count"><span>${esc(text)}</span>${chip ? `<span class="chip">${esc(chip)}</span>` : ''}</p>`;
const q = (text) => `<p class="q">${esc(text)}</p>`;
const opts = (list) => `<div class="opts">${list.map(([t, s = '']) => `<div class="opt ${s}">${esc(t)}${s === 'wrong' ? `<span class="wl">${ico('x')}Niet goed</span>` : ''}</div>`).join('')}</div>`;
const quiet = (...labels) => `<div class="quiet">${labels.map((l) => `<span>${esc(l)}</span>`).join('')}</div>`;
const arrows = (prev = true, next = true) => `<div class="arrows"><span class="${prev ? '' : 'off'}">${ico('left')}</span><span class="${next ? '' : 'off'}">${ico('right')}</span></div>`;
const head = (title, pose = 'sit') => `<div class="bhead"><img src="${ken(pose)}" alt=""><h3>${esc(title)}</h3></div><hr>`;
const label = (t) => `<p class="lab">${esc(t)}</p>`;
const p = (t, cls = '') => `<p class="${cls}">${t}</p>`;
const filled = (t, icon = '') => `<div class="filled">${icon ? ico(icon) : ''}${esc(t)}</div>`;

function phone({ theme = 'light', title, icon = '', right = '', bar = null, card, petrol = false, stack = true, note, tag = 'Straks' }) {
  return `<figure class="shot"><div class="phone ${theme}">
  <header class="top"><span class="tb">${ico('x')}</span><div class="ttl">${icon ? ico(icon) : ''}<span>${esc(title)}</span></div><span class="rt">${esc(right)}</span></header>
  ${bar == null ? '' : `<div class="bar"><i style="width:${bar}%"></i></div>`}
  <div class="deck">${stack ? '<div class="under"></div>' : ''}<section class="card${petrol ? ' petrol' : ''}">${card}</section></div>
</div><figcaption><b>${esc(tag)}.</b> ${esc(note)}</figcaption></figure>`;
}
const shot = (file, note) => `<figure class="shot"><div class="phone real"><img src="${now(file)}" alt=""></div><figcaption><b>Nu.</b> ${esc(note)}</figcaption></figure>`;
const thumb = (file, note) => `<figure class="thumb"><img src="${now(file)}" alt=""><figcaption>${esc(note)}</figcaption></figure>`;

// ---- the app's own texts
const OEE = {
  q: 'Beschikbaarheid is 80%, performance 90% en kwaliteit 95%. Welke uitspraak over de OEE klopt?',
  options: ['Hij is lager dan alle drie, onder de 80%', 'Hij is het gemiddelde van de drie, ongeveer 88%', 'Hij ligt tussen de beschikbaarheid en de kwaliteit, ergens in het midden', 'Hij is gelijk aan de zwakste van de drie, de beschikbaarheid van 80%'],
  why: 'De drie percentages worden vermenigvuldigd, dus elk verlies komt bovenop de andere: 0,80 × 0,90 × 0,95 is 0,684. Hij komt zelfs onder de zwakste factor uit.',
};
const GRID = {
  q: 'Een graafmachine beschadigt een MS-kabel en een hele straat valt op zaterdag zonder stroom. Welke partij stuurt monteurs om de levering te herstellen?',
  options: ['De regionale netbeheerder, die de kabel beheert', 'De energieleverancier, want die verkoopt de stroom', 'TenneT, want die beheert het landelijke net', 'De ACM, want die houdt toezicht op de kwaliteit'],
  why: 'Storingen herstellen is een van de vijf kerntaken van de regionale netbeheerder, die de MS- en LS-kabels beheert. De leverancier verkoopt alleen energie, TenneT beheert het net van 110 kV en hoger en de ACM houdt toezicht maar repareert niet.',
};
const SIT = {
  ask: 'Hoe breng je het gesprek van mening naar oorzaak?',
  mine: 'Ik zou vragen welk deel van de OEE gezakt is, en of we de stops van deze week naast vorige week kunnen leggen.',
  rubric: ['Splitst OEE in beschikbaarheid, performance en kwaliteit', 'Vraagt om verliesdata per oorzaak, deze week tegenover vorige week', 'Neemt geen vage oorzaak aan zonder data'],
  model: 'Welke van de drie is gezakt: beschikbaarheid, performance of kwaliteit? Als het performance is, kijken we naar microstops en snelheid; als het beschikbaarheid is, welke storingen of omstellingen.',
};

// ---- the cards of the design
const dueFront = () => count('Vraag 1 van 3') + q(OEE.q) + opts([[OEE.options[0]], [OEE.options[1], 'wrong'], [OEE.options[2]], [OEE.options[3]]]) + quiet('Hint', 'Overslaan') + arrows(false, false);
const dueBack = () => count('Vraag 1 van 3', '+1 XP') + head('Goed, in poging 2') + p(esc(OEE.q), 'small muted') + p(esc(OEE.options[0]), 'ans') + label('Waarom') + p(esc(OEE.why)) + arrows(false, true);
const dueDone = () => `<div class="done"><img src="${ken('cheer')}" alt=""><h3>Opgehaald</h3><p class="xp">+6 XP</p><p>2 vragen zitten er nu goed in.</p><p class="small muted">1 overgeslagen: die staat morgen weer klaar.</p></div>${quiet('Terug naar de cursus')}${arrows(true, false)}`;

const testFront = (chosen = -1) => count('Vraag 4 van 12') + q(GRID.q) + opts(GRID.options.map((o, i) => [o, i === chosen ? 'chosen' : ''])) + arrows(false, chosen >= 0);
const testBackWrong = () => count('Vraag 4 van 12') + head('Niet goed', 'think') + p(esc(GRID.q), 'small muted') + p(`Jouw antwoord: ${esc(GRID.options[2])}`, 'small yours') + label('Het antwoord') + p(esc(GRID.options[0]), 'ans') + label('Waarom') + p(esc(GRID.why)) + arrows(false, true);
const testResult = () => `<div class="done"><img src="${ken('sit')}" alt=""><h3>Toets gehaald</h3><p class="xp">10 van 12 goed (83%)</p><p>Het elektriciteitsnet · Basis</p><p class="small muted">Zwakste onderwerp: Wie doet wat (2 van 4).</p></div><div class="mid">${filled('Oefen je zwakste onderwerp')}</div>${quiet('Terug naar de cursus')}${arrows(true, false)}`;
const testAnswerCard = () => count('Antwoorden · gemist 1 van 2') + q(GRID.q) + opts([[GRID.options[0]], [GRID.options[1]], [GRID.options[2], 'chosen'], [GRID.options[3]]]) + p('Jouw antwoord staat aan. Tik op de kaart voor het goede antwoord.', 'small muted') + arrows(true, true);

const roundFront = () => `<div class="center"><span class="big-ico">${ico('pause')}</span><h3 class="serif">Pauze, geen eh</h3></div>`
  + p('Praat over het onderwerp. Voel je een “eh” aankomen: zwijg dan even. Doel: 3 of meer pauzes, 0 stopwoorden.')
  + `<p class="topic">Wat sport je leert over werk</p>` + p('15 s bedenken · 30 s spreken', 'small muted mono')
  + `<div class="mid">${filled('Start', 'mic')}</div>` + quiet('Tip', 'Typen', 'Moeilijker (+5 XP)') + arrows(false, false);
const roundRun = () => `<p class="topic">Wat sport je leert over werk</p><div class="ring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="r0"/><circle cx="50" cy="50" r="44" class="r1"/></svg><span>18</span></div>`
  + `<div class="counters"><div><span>${ico('pause')} pauzes</span><b>2</b></div><div><span>${ico('x')} stopwoorden</span><b>1</b></div></div>`
  + `<div class="mid">${filled('Klaar')}</div>` + p(`${ico('lock')} Opname loopt: de kaart ligt vast.`, 'small muted lockline');
const roundBack = () => count('Pauze, geen eh', '+12 XP') + head('Wat je zei', 'cheer')
  + p('Van hockey leer je dat je afspraken maakt vóór de wedstrijd, niet erna. <mark>Eh</mark> Op het werk is dat de dagstart. Wie doet wat, en wanneer horen we het.')
  + `<div class="nums"><div><b>31</b><span>woorden</span></div><div><b>112</b><span>per minuut</span></div><div><b>3</b><span>pauzes</span></div><div><b>1</b><span>stopwoord</span></div></div>` + arrows(false, true);
const roundFeel = () => count('Kaart 2 van 3') + q('Hoe voelde dat?') + `<div class="five">${['Stroef', 'Matig', 'Oké', 'Goed', 'Raak'].map((w, i) => `<div><b>${i + 1}</b><span>${w}</span></div>`).join('')}</div>` + p('Tik een cijfer: de kaart draait naar één punt voor de volgende keer.', 'small muted') + arrows(true, false);

const sitFront = () => count('Situatie · kaart 2 van 4') + q(SIT.ask) + `<div class="field">Wat zou je zeggen of vragen?</div>` + `<div class="mid two">${`<span class="ghost">${ico('mic')} Inspreken</span>`}${filled('Klaar')}</div>` + arrows(true, false);
const sitBack = () => count('Situatie · kaart 2 van 4') + label('Jouw antwoord') + p(esc(SIT.mine), 'small')
  + q('Wat zat erin? Tik aan.') + `<div class="opts">${SIT.rubric.map((r, i) => `<div class="opt tick ${i < 2 ? 'on' : ''}"><i>${i < 2 ? ico('check') : ''}</i>${esc(r)}</div>`).join('')}</div>` + arrows(true, true);
const sitModel = () => count('Situatie · kaart 3 van 4', '+8 XP') + head('2 van 3 punten') + label('Zo kan het') + p(esc(SIT.model)) + p('Tik op de kaart: jouw antwoord ernaast.', 'small muted') + quiet('Hij zegt nee, wat nu?', 'Zeg het hardop') + arrows(true, true);

const sections = [
  ['1. Ophalen', 'Het scherm dat je na de les het vaakst ziet. Een goed antwoord draait de kaart om; de lijst aan het eind en de ronde “Nog een keer” vervallen.', [
    shot('due', 'Een vak met de vraag. Na je tik staat de volgende vraag er meteen.'),
    shot('answers', 'Goed of fout lees je pas na de laatste vraag, in een lijst. Daarna komen de gemiste nog een keer.'),
    phone({ title: 'Ophalen', icon: 'repeat', right: '1 / 3', bar: 0, card: dueFront(), note: 'Een kaart op de stapel. Fout getikt: de kaart schudt, dat antwoord gaat op slot, je kiest opnieuw. “Hint” en “Overslaan” zijn kleine tekst.' }),
    phone({ title: 'Ophalen', icon: 'repeat', right: '1 / 3', bar: 33, petrol: true, card: dueBack(), note: 'Goed: de kaart draait om naar het waarom. Veeg naar links voor de volgende; het pijltje doet hetzelfde.' }),
    phone({ title: 'Ophalen', icon: 'repeat', right: '', bar: 100, card: dueDone(), note: 'De laatste kaart. Sluit je eerder af, dan telt wat je al beantwoord hebt.' }),
  ]],
  ['2. Oefentoets', 'De kaarten zijn dezelfde. Wanneer je het antwoord ziet, is vraag 1 voor jou: A meteen, B aan het eind.', [
    shot('test-question', 'Vragen in een vak. Na de laatste vraag: alle twaalf antwoorden onder elkaar in dezelfde soort lijst als bij Ophalen.'),
    phone({ title: 'Oefentoets', icon: 'pen', right: '4 / 12', bar: 25, card: testFront(), note: 'Eén vraag per kaart. Geen hint, één antwoord telt.' }),
    phone({ title: 'Oefentoets', icon: 'pen', right: '4 / 12', bar: 33, card: testBackWrong(), tag: 'Straks, keuze A', note: 'Je tik draait de kaart: goed of fout, jouw antwoord, het goede en waarom. Een begonnen toets gaat altijd verder waar je was.' }),
    phone({ title: 'Oefentoets', icon: 'pen', right: '', bar: 100, card: testAnswerCard(), tag: 'Straks, keuze B', note: 'Tijdens de toets draait er niets; de kaart schuift weg. Na de uitslag komen de vragen terug en draai je ze zelf om, de gemiste eerst.' }),
    phone({ title: 'Oefentoets', icon: 'pen', right: '', bar: 100, card: testResult(), note: 'De uitslag is de laatste kaart. Eén gevulde knop, omdat een veeg dat niet kan.' }),
  ]],
  ['3. Spreekronde', 'Wat draait de kaart als je antwoord gesproken is? Het einde van je opname.', [
    shot('round-drill', 'Een vak met uitleg en een grote knop, daarna een apart scherm met de klok en nog een met de uitslag.'),
    phone({ title: 'Pauze, geen eh', icon: 'pause', card: roundFront(), note: 'De opdracht is de voorkant. “Start” blijft een gevulde knop: de microfoon gaat nooit per ongeluk aan door een veeg.' }),
    phone({ title: 'Pauze, geen eh', icon: 'pause', card: roundRun(), stack: false, note: 'Tijdens de opname ligt de kaart vast: vegen en tikken doen niets. “Klaar”, of de tijd is om.' }),
    phone({ title: 'Pauze, geen eh', icon: 'pause', petrol: true, card: roundBack(), note: 'De opname stopt: de kaart draait om. Achterop staat wat je zei, met de cijfers.' }),
    phone({ title: 'Pauze, geen eh', icon: 'pause', card: roundFeel(), note: 'Daarna een paar kaarten in plaats van één lange pagina. Je tik op een cijfer is het antwoord en draait de kaart.' }),
  ]],
  ['4. Situatie', 'De enige plek met een lang antwoord. “Klaar” draait de kaart.', [
    shot('situation', 'Verhaal, vraag, tekstvak en een grote knop in één vak; daarna vinkjes en een uitslag op losse schermen.'),
    phone({ title: 'Situatie', icon: 'drama', right: '2 / 4', bar: 25, card: sitFront(), note: 'Kaart 1 is het verhaal (alleen lezen). Kaart 2 is de vraag. Inspreken staat voorop; “Klaar” is gevuld, want tekst verstuur je niet met een veeg.' }),
    phone({ title: 'Situatie', icon: 'drama', right: '2 / 4', bar: 50, petrol: true, card: sitBack(), note: 'De achterkant: jouw antwoord en de punten. Met een sleutel vinkt de coach; zonder tik je ze zelf aan.' }),
    phone({ title: 'Situatie', icon: 'drama', right: '3 / 4', bar: 75, card: sitModel(), note: 'Het voorbeeldantwoord. Een tik wisselt tussen dat en het jouwe.' }),
  ]],
  ['Donker', 'Dezelfde kaarten in het donkere thema.', [
    phone({ theme: 'dark', title: 'Ophalen', icon: 'repeat', right: '1 / 3', bar: 33, petrol: true, card: dueBack(), note: 'Ophalen, achterkant.' }),
    phone({ theme: 'dark', title: 'Oefentoets', icon: 'pen', right: '4 / 12', bar: 33, card: testBackWrong(), tag: 'Straks, keuze A', note: 'Oefentoets, fout antwoord.' }),
    phone({ theme: 'dark', title: 'Pauze, geen eh', icon: 'pause', petrol: true, card: roundBack(), note: 'Spreekronde, achterkant.' }),
  ]],
];

const others = [
  ['lesson-question', 'Les, vraagkaart: zo moet alles worden'],
  ['lesson-back', 'Les, na je gok: de kaart is omgedraaid'],
  ['known-q', '“Dit ken ik al”: wordt nu omgebouwd'],
  ['apply', '“Heb je het gebruikt?”: formulier'],
  ['feedback', 'Na een spreekronde: lange pagina'],
  ['conversation', 'Live gesprek: vak en grote knop'],
  ['weekly', 'Nieuwe week: lijst met keuzes'],
  ['glossary', 'Begrippen: lijst, blijft een lijst'],
];

const css = `
@font-face { font-family: 'Figtree'; src: ${font('Figtree-Variable.woff2')} format('woff2'); font-weight: 300 900; }
@font-face { font-family: 'Fraunces'; src: ${font('Fraunces-Variable.woff2')} format('woff2'); font-weight: 100 900; }
* { box-sizing: border-box; }
body { margin: 0; padding: 24px; background: #E9E5DB; color: #17231C; font: 400 16px/1.5 'Figtree', system-ui, sans-serif; }
h1 { font: 500 28px/1.2 'Fraunces', serif; margin: 0 0 4px; }
h2 { font: 500 22px/1.3 'Fraunces', serif; margin: 40px 0 2px; }
.intro, .sub { max-width: 780px; margin: 0 0 12px; color: #4F5B53; }
.row { display: flex; flex-wrap: wrap; gap: 20px; align-items: flex-start; }
.shot { margin: 0; width: 330px; }
figcaption { margin-top: 8px; font-size: 14px; line-height: 1.4; color: #4F5B53; }
figcaption b { color: #17231C; }
.thumbs { display: flex; flex-wrap: wrap; gap: 16px; }
.thumb { margin: 0; width: 190px; }
.thumb img { display: block; width: 190px; height: 330px; object-fit: cover; object-position: top; border-radius: 14px; outline: 1px solid rgba(0,0,0,.25); }
/* the app's own values: styles.css :root and the dark theme */
.phone { --bg: #F4F1EA; --card: #FBF9F4; --ink: #17231C; --muted: #626C65; --hairline: rgba(20,32,26,.10); --line: rgba(20,32,26,.16); --accent: #276F81; --accent-dark: #1C5563; --bad: #7E3128; --good: #357554; --tint: rgba(39,111,129,.10); --fill: #17231C; --fill-ink: #F0E9DA; --shadow: none;
  width: 330px; height: 640px; background: var(--bg); color: var(--ink); border-radius: 24px; outline: 1px solid rgba(0,0,0,.25); overflow: hidden; display: flex; flex-direction: column; font-size: 14px; line-height: 1.45; }
.phone.dark { --bg: #0B291B; --card: #0D252B; --ink: #F0E9DA; --muted: #9FB3A6; --hairline: rgba(240,233,218,.16); --line: rgba(240,233,218,.24); --accent: #5C9FAE; --accent-dark: #5C9FAE; --bad: #D08A7E; --good: #6BA383; --tint: rgba(92,159,174,.12); --fill: #F0E9DA; --fill-ink: #0B291B; --shadow: 0 4px 16px rgba(0,0,0,.35); }
.phone.real { height: 640px; }
.phone.real img { display: block; width: 330px; height: auto; }
.top { display: flex; align-items: center; gap: 4px; padding: 6px 12px 4px 4px; flex: none; border-bottom: 1px solid var(--hairline); }
.tb { width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; color: var(--muted); flex: none; }
.ttl { flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px; font: 600 16px/1.2 'Fraunces', serif; }
.rt { min-width: 40px; text-align: right; font-size: 12px; color: var(--muted); font-variant-numeric: tabular-nums; }
.ico { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; flex: none; }
.bar { height: 3px; margin: 8px 12px 0; background: var(--hairline); border-radius: 2px; flex: none; }
.bar i { display: block; height: 3px; background: var(--accent); border-radius: 2px; }
.deck { position: relative; flex: 1; min-height: 0; }
.under { position: absolute; inset: 12px 8px; border: 1px solid var(--hairline); border-radius: 12px; background: var(--card); transform: rotate(2.5deg); }
.card { position: absolute; inset: 12px 8px; background: var(--card); border: 1px solid var(--hairline); border-radius: 12px; box-shadow: var(--shadow); padding: 14px 14px 0; overflow: hidden; display: flex; flex-direction: column; gap: 8px; }
.card.petrol { border-color: var(--accent); }
.card p, .card h3 { margin: 0; }
.count { display: flex; justify-content: space-between; align-items: center; font-size: 11px; color: var(--muted); }
.chip { font-size: 13px; font-weight: 600; color: var(--accent-dark); }
.q { font-size: 15px; line-height: 1.4; font-weight: 500; }
.opts { display: flex; flex-direction: column; gap: 6px; }
.opt { border: 1px solid var(--line); border-radius: 4px; padding: 8px 10px; font-size: 13px; line-height: 1.35; }
.opt.wrong { outline: 2px solid var(--bad); outline-offset: -2px; color: var(--muted); }
.opt.chosen { border-color: var(--accent); background: var(--tint); font-weight: 600; }
.wl { display: flex; align-items: center; gap: 4px; margin-top: 3px; font-size: 11px; font-weight: 600; color: var(--bad); }
.wl .ico { width: 11px; height: 11px; }
.opt.tick { display: flex; gap: 8px; align-items: flex-start; }
.opt.tick i { width: 18px; height: 18px; border: 1px solid var(--line); border-radius: 4px; flex: none; display: flex; align-items: center; justify-content: center; }
.opt.tick.on { border-color: var(--accent); background: var(--tint); }
.opt.tick.on i { background: var(--accent); border-color: var(--accent); color: var(--card); }
.opt.tick .ico { width: 12px; height: 12px; }
.quiet { display: flex; justify-content: center; gap: 22px; font-size: 13px; font-weight: 500; color: var(--accent-dark); padding: 4px 0; }
.arrows { margin-top: auto; display: flex; justify-content: space-between; height: 36px; align-items: center; color: var(--muted); flex: none; margin-left: -4px; margin-right: -4px; }
.arrows span { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; }
.arrows .off { visibility: hidden; }
.bhead { display: flex; align-items: center; gap: 10px; }
.bhead img { height: 56px; width: auto; }
.bhead h3 { font: 600 17px/1.25 'Fraunces', serif; }
hr { border: 0; border-top: 1px solid var(--hairline); margin: 0; width: 100%; }
.small { font-size: 12px; } .muted { color: var(--muted); } .mono { font-variant-numeric: tabular-nums; text-align: center; }
.ans { font-weight: 600; }
.yours { color: var(--bad); }
.lab { font-size: 11px; color: var(--muted); margin-top: 2px !important; }
.done { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px; padding-top: 28px; }
.done img { height: 110px; width: auto; }
.done h3, .serif { font: 500 22px/1.2 'Fraunces', serif; }
.xp { font-size: 18px; font-weight: 600; color: var(--accent-dark); }
.mid { display: flex; justify-content: center; padding: 8px 0 2px; }
.mid.two { gap: 12px; align-items: center; }
.filled { display: inline-flex; align-items: center; gap: 6px; min-width: 132px; justify-content: center; background: var(--fill); color: var(--fill-ink); border-radius: 6px; padding: 10px 18px; font-weight: 600; font-size: 14px; }
.ghost { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; color: var(--accent-dark); }
.center { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 4px; padding-top: 6px; }
.big-ico .ico { width: 30px; height: 30px; color: var(--accent); }
.topic { font: 500 18px/1.3 'Fraunces', serif; text-align: center; padding: 8px 0 2px; }
.ring { position: relative; width: 120px; height: 120px; margin: 10px auto 4px; }
.ring svg { width: 120px; height: 120px; transform: rotate(-90deg); }
.ring circle { fill: none; stroke-width: 5; }
.ring .r0 { stroke: var(--hairline); } .ring .r1 { stroke: var(--accent); stroke-dasharray: 276; stroke-dashoffset: 110; stroke-linecap: round; }
.ring span { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 30px; font-variant-numeric: tabular-nums; }
.counters { display: flex; gap: 8px; }
.counters div { flex: 1; border: 1px solid var(--line); border-radius: 4px; padding: 6px; text-align: center; display: flex; flex-direction: column; font-size: 12px; color: var(--muted); }
.counters span { display: flex; gap: 4px; align-items: center; justify-content: center; } .counters .ico { width: 12px; height: 12px; }
.counters b { font-size: 20px; color: var(--ink); font-weight: 500; }
.lockline { display: flex; gap: 6px; align-items: center; justify-content: center; margin-top: auto !important; padding-bottom: 14px; }
mark { background: var(--tint); color: inherit; outline: 1px solid var(--accent); border-radius: 3px; padding: 0 3px; }
.nums { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 4px; }
.nums div { text-align: center; display: flex; flex-direction: column; font-size: 11px; color: var(--muted); border-top: 1px solid var(--hairline); padding-top: 6px; }
.nums b { font-size: 18px; font-weight: 500; color: var(--ink); font-variant-numeric: tabular-nums; }
.five { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; }
.five div { border: 1px solid var(--line); border-radius: 4px; padding: 8px 0; text-align: center; display: flex; flex-direction: column; font-size: 11px; color: var(--muted); }
.five b { font-size: 16px; color: var(--ink); font-weight: 500; }
.field { border: 1px solid var(--line); border-radius: 4px; padding: 8px 10px; min-height: 96px; font-size: 13px; color: var(--muted); }
`;

const html = `<!DOCTYPE html>
<html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Alles in kaarten: nu en straks</title>
<style>${css}</style></head><body>
<h1>Alles in kaarten: nu en straks</h1>
<p class="intro">Bij het ontwerp van 24 december 2026 (docs/superpowers/specs/2026-12-24-everything-in-cards-design.md). Links steeds het scherm van vandaag (een schermafdruk van de app, 412 px breed), daarnaast hetzelfde scherm als kaarten, getekend in de kleuren en letters van de app. Een tik of je antwoord draait de kaart om; een veeg gaat naar de volgende. De knoppen daarvoor blijven, klein en grijs. Een gevulde knop staat er alleen waar een tik of veeg het niet kan.</p>
${sections.map(([title, sub, shots]) => `<h2>${esc(title)}</h2><p class="sub">${esc(sub)}</p><div class="row">${shots.join('\n')}</div>`).join('\n')}
<h2>Zo is het nu: de andere schermen</h2>
<p class="sub">Eén afdruk per soort. De eerste twee zijn de les: die is al in kaarten en is het voorbeeld voor de rest.</p>
<div class="thumbs">${others.map(([f, n]) => thumb(f, n)).join('\n')}</div>
</body></html>
`;
if (/<script|https?:\/\//.test(html)) throw new Error('a script or an outside address in the page');
writeFileSync(resolve(here, 'everything-in-cards.html'), html);
console.log(`everything-in-cards.html ${(html.length / 1024).toFixed(0)} kB`);
