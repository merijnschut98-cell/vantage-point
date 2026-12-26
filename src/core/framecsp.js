// Films and figures are srcdoc frames, which inherit the page's Content Security Policy: a script runs only when
// the policy in index.html lists its hash (scripts/csp.mjs writes that list). A device normally holds
// index.html and every frame page from one version (sw.js). They can be out of step in a window that was open while
// another version took over. Such a page is not put in a frame, where it would show blank. Runs in the page and in
// Node; no import.

// Comments and raw text elements are matched too, so that a '<script' inside them is not read as a tag.
const OPEN = /<!--[\s\S]*?(?:-->|$)|<(script|style|textarea|title)(?=[\s/>])((?:"[^"]*"|'[^']*'|[^>"'])*)>/gi;
const ATTR = /([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
const RUNS = new Set(['', 'module', 'text/javascript']);

// The text of every inline script a browser would run; data blocks (application/json) are not.
export function inlineScripts(html) {
  const out = [];
  const open = new RegExp(OPEN.source, OPEN.flags);
  let tag;
  while ((tag = open.exec(html))) {
    if (!tag[1]) continue; // a comment
    const close = new RegExp(`</${tag[1]}(?=[\\s/>])`, 'gi');
    close.lastIndex = open.lastIndex;
    const end = close.exec(html);
    if (!end) break;
    if (tag[1].toLowerCase() === 'script') {
      const attrs = new Map([...tag[2].matchAll(ATTR)].map((a) => [a[1].toLowerCase(), a[2] ?? a[3] ?? a[4] ?? '']));
      if (!attrs.has('src') && RUNS.has((attrs.get('type') || '').trim().toLowerCase())) out.push(html.slice(open.lastIndex, end.index));
    }
    open.lastIndex = end.index;
  }
  return out;
}

export async function hashesOf(html) {
  return Promise.all(inlineScripts(html).map(async (text) => {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return `sha256-${btoa(String.fromCharCode(...new Uint8Array(digest)))}`;
  }));
}

// True when this document has no policy, or its script-src lists every script of the page.
export async function frameAllowed(html, doc = globalThis.document) {
  const meta = doc && doc.querySelector ? doc.querySelector('meta[http-equiv="Content-Security-Policy"]') : null;
  if (!meta) return true;
  const directive = (meta.getAttribute('content') || '').split(';').map((d) => d.trim().split(/\s+/)).find((d) => d[0] === 'script-src');
  const listed = new Set(directive || []);
  return (await hashesOf(html)).every((hash) => listed.has(`'${hash}'`));
}

// `html` when it may run; else the page is fetched once more (a second look, in case the first answer came from
// the network). Null: still not on the list, so it must not go in a frame.
export async function allowedPage(html, again, wait = (ms) => new Promise((r) => setTimeout(r, ms))) {
  if (await frameAllowed(html)) return html;
  await wait(1500);
  const next = await again();
  return next !== null && await frameAllowed(next) ? next : null;
}
