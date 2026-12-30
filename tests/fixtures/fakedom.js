// A tiny DOM, enough for ui/dom.js's h() and the flair screens' tests:
// elements, text, attributes, classes, events and simple selectors
// ('.a', '.a.b', 'tag', '[attr]', 'tag.a', and descendant chains).
// Real-browser collection types: NodeList (querySelectorAll, childNodes) and HTMLCollection (children).
// They carry length, index access, item() and iteration, and NO array methods (find, map, filter ...),
// so code that works on a fake DOM also works in a browser. NodeList also has forEach/entries/keys/values.
class NodeListLike {
  constructor(items) {
    const arr = [...items];
    Object.defineProperty(this, '_items', { value: arr });
    arr.forEach((v, i) => { Object.defineProperty(this, i, { value: v, enumerable: true }); });
  }
  get length() { return this._items.length; }
  item(i) { return this._items[i] || null; }
  forEach(fn, thisArg) { this._items.forEach((v, i) => fn.call(thisArg, v, i, this)); }
  entries() { return this._items.entries(); }
  keys() { return this._items.keys(); }
  values() { return this._items.values(); }
  [Symbol.iterator]() { return this._items.values(); }
}
class HTMLCollectionLike {
  constructor(items) {
    const arr = [...items];
    Object.defineProperty(this, '_items', { value: arr });
    arr.forEach((v, i) => { Object.defineProperty(this, i, { value: v, enumerable: true }); });
  }
  get length() { return this._items.length; }
  item(i) { return this._items[i] || null; }
  namedItem(name) { return this._items.find((e) => e.getAttribute('id') === name || e.getAttribute('name') === name) || null; }
  [Symbol.iterator]() { return this._items.values(); }
}
class FakeNode {
  constructor() { this.parentNode = null; this.kids = []; }
  get childNodes() { return new NodeListLike(this.kids); }
  set childNodes(v) { this.kids = v; }
  get children() { return new HTMLCollectionLike(this.kids.filter((c) => c instanceof FakeElement)); }
  get childElementCount() { return this.kids.filter((c) => c instanceof FakeElement).length; }
  get firstElementChild() { return this.kids.find((c) => c instanceof FakeElement) || null; }
  get isConnected() { return true; }
  append(...nodes) {
    for (const n of nodes) {
      const node = n instanceof FakeNode ? n : new FakeText(String(n));
      if (node.parentNode) node.parentNode.kids = node.parentNode.kids.filter((c) => c !== node);
      node.parentNode = this;
      this.kids.push(node);
    }
  }
  prepend(...nodes) { const old = this.kids; this.kids = []; this.append(...nodes); for (const c of old) if (!this.kids.includes(c)) this.kids.push(c); }
  appendChild(n) { this.append(n); return n; }
  replaceChildren(...nodes) { this.kids = []; this.append(...nodes); }
  remove() { if (this.parentNode) this.parentNode.kids = this.parentNode.kids.filter((c) => c !== this); this.parentNode = null; }
  replaceWith(n) {
    const p = this.parentNode;
    if (!p) return;
    const i = p.kids.indexOf(this);
    n.parentNode = p;
    p.kids[i] = n;
    this.parentNode = null;
  }
  get textContent() { return this.kids.map((c) => c.textContent).join(''); }
  set textContent(v) { this.kids = [new FakeText(String(v))]; }
}
class FakeText extends FakeNode {
  constructor(text) { super(); this.data = text; }
  get textContent() { return this.data; }
}
class FakeElement extends FakeNode {
  constructor(tag) {
    super();
    this.tagName = tag.toUpperCase();
    this.attributes = {};
    this.listeners = {};
    this.style = {};
    this.dataset = {};
    this.innerHTMLValue = '';
    this.disabled = false;
    this.hidden = false;
    this.value = '';
    this.checked = false;
  }
  get className() { return this.attributes.class || ''; }
  set className(v) { this.attributes.class = String(v); }
  get classList() {
    const el = this;
    const list = () => el.className.split(/\s+/).filter(Boolean);
    const add = (...cs) => { el.className = [...new Set([...list(), ...cs])].join(' '); };
    const remove = (...cs) => { el.className = list().filter((x) => !cs.includes(x)).join(' '); };
    return {
      contains: (c) => list().includes(c),
      add,
      remove,
      toggle: (c, on) => { const want = on === undefined ? !list().includes(c) : on; if (want) add(c); else remove(c); },
    };
  }
  set innerHTML(v) { this.innerHTMLValue = String(v); this.kids = []; }
  get innerHTML() { return this.innerHTMLValue; }
  get textContent() { return this.kids.length ? super.textContent : this.innerHTMLValue.replace(/<[^>]*>/g, ''); }
  set textContent(v) { super.textContent = v; }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return k in this.attributes ? this.attributes[k] : null; }
  hasAttribute(k) { return k in this.attributes; }
  removeAttribute(k) { delete this.attributes[k]; }
  addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
  removeEventListener() {}
  dispatch(type, extra = {}) { for (const fn of this.listeners[type] || []) fn({ currentTarget: this, target: this, preventDefault() {}, ...extra }); }
  click() { if (!this.disabled) this.dispatch('click'); }
  focus() {}
  matches(sel) { return matchOne(this, sel); }
  closest(sel) { let n = this; while (n && n instanceof FakeElement) { if (matchOne(n, sel)) return n; n = n.parentNode; } return null; }
  querySelectorAll(sel) {
    const out = [];
    // One attribute-value selector, as built with CSS.escape (the quiz kinds use [data-key="..."]).
    const av = sel.trim().match(/^\[([\w-]+)="((?:[^"\\]|\\.)*)"\]$/);
    if (av) {
      const want = av[2].replace(/\\(.)/g, '$1');
      const find = (n) => { for (const c of n.kids.filter((k) => k instanceof FakeElement)) { if (c.getAttribute(av[1]) === want) out.push(c); find(c); } };
      find(this);
      return new NodeListLike(out);
    }
    const parts = sel.trim().split(/\s+/);
    const walk = (n) => { for (const c of n.kids.filter((k) => k instanceof FakeElement)) { if (matchChain(c, parts, this)) out.push(c); walk(c); } };
    walk(this);
    return new NodeListLike(out);
  }
  querySelector(sel) { return this.querySelectorAll(sel).item(0); }
}

function matchOne(el, sel) {
  const m = sel.match(/^([a-z0-9]+)?((?:\.[\w-]+)*)((?:\[[\w-]+\])*)$/i);
  if (!m) throw new Error(`fakedom: unsupported selector ${sel}`);
  if (m[1] && el.tagName !== m[1].toUpperCase()) return false;
  const classes = (m[2] || '').split('.').filter(Boolean);
  if (!classes.every((c) => el.classList.contains(c))) return false;
  const attrs = [...(m[3] || '').matchAll(/\[([\w-]+)\]/g)].map((x) => x[1]);
  return attrs.every((a) => el.hasAttribute(a));
}
function matchChain(el, parts, root) {
  if (!matchOne(el, parts[parts.length - 1])) return false;
  let i = parts.length - 2;
  let n = el.parentNode;
  while (i >= 0 && n && n !== root.parentNode) {
    if (n instanceof FakeElement && matchOne(n, parts[i])) i--;
    if (n === root) break;
    n = n.parentNode;
  }
  return i < 0;
}

export { NodeListLike, HTMLCollectionLike };
export function installFakeDom() {
  globalThis.Node = FakeNode;
  globalThis.document = { createElement: (t) => new FakeElement(t), createElementNS: (_ns, t) => new FakeElement(t), createTextNode: (t) => new FakeText(t), documentElement: new FakeElement('html'),
    activeElement: null,
    // Document-level events (the reel pager's keys): dispatchEvent(type, extra) runs the listeners still added.
    listeners: {},
    addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); },
    removeEventListener(type, fn) { this.listeners[type] = (this.listeners[type] || []).filter((f) => f !== fn); },
    dispatchEvent(type, extra = {}) { for (const fn of [...(this.listeners[type] || [])]) fn({ target: this, preventDefault() {}, ...extra }); } };
  if (!globalThis.CSS) globalThis.CSS = { escape: (v) => String(v).replace(/["\\]/g, '\\$&') };
  if (!globalThis.window) globalThis.window = { scrollTo() {}, matchMedia: () => ({ matches: false }) };
  return { FakeElement };
}
