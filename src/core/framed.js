// The app does not run inside another site's page (audit F8). GitHub Pages sends no frame-ancestors header, so this is
// done in code. No import: it must run before anything else of the app (see frameguard.js). The copy lives here, not in
// i18n.js, for the same reason.

export function isFramed(win = window) {
  try {
    return win.top !== win.self;
  } catch {
    return true; // not even allowed to look at the parent
  }
}

// Replaces the page with a notice and a link that opens the app in the whole window. Text nodes only.
export function refuseFrame(doc = document, href = location.origin + location.pathname) {
  const p = doc.createElement('p');
  p.textContent = 'Vantage Point does not open inside another page. Vantage Point opent niet binnen een andere pagina.';
  const a = doc.createElement('a');
  a.textContent = 'Open Vantage Point';
  a.setAttribute('class', 'btn btn-primary');
  a.setAttribute('href', href);
  a.setAttribute('target', '_top');
  a.setAttribute('rel', 'noopener');
  p.style.margin = '0 0 16px';
  a.style.display = 'inline-block';
  a.style.textDecoration = 'none';
  doc.body.style.padding = '16px';
  doc.body.replaceChildren(p, a);
}
