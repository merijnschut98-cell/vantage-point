// What comes after a speaking round is a deck of cards, one thing each (src/ui/feedback.js). These helpers walk it with
// the small arrows of the cards, as a finger would: only the card on top can be tapped.
const top = '.screen.feedback .reel-card:not([aria-hidden])';

// Press on until the card that holds `selector` lies on top; back again from the start when it was passed.
export async function toCard(page, selector) {
  await page.locator('.screen.feedback .reel-card').first().waitFor({ state: 'attached' });
  const has = () => page.evaluate(([t, s]) => { const c = document.querySelector(t); return !!c && (c.matches(s) || !!c.querySelector(s)); }, [top, selector]);
  for (const dir of ['reel-next', 'reel-prev']) {
    for (let i = 0; i < 20; i++) {
      if (await has()) return page.locator(top).locator(selector).first();
      const arrow = page.locator(`${top} .${dir}`);
      if (!(await arrow.count())) { if (i === 0 && dir === 'reel-next') await page.waitForTimeout(800); if (!(await arrow.count())) break; }
      await arrow.click();
    }
  }
  throw new Error(`no card with ${selector} after the round`);
}

// To the last card and on: the next round, the lesson or the done screen.
export async function goOn(page) {
  const next = await toCard(page, '.round-next');
  await page.waitForTimeout(600); // it takes no tap in the first half second
  await next.click();
}

// The self-rating (1 to 5), on its card.
export async function rate(page, n) {
  await (await toCard(page, '.rate-row')).locator('.rate-btn').nth(n - 1).click();
}

// Wait until the card with `selector` is there (the coach answers later), and lay it on top.
export async function seeCard(page, selector, { timeout = 30000 } = {}) {
  await page.locator(`.screen.feedback ${selector}`).first().waitFor({ state: 'attached', timeout });
  return toCard(page, selector);
}
