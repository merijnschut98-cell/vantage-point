// A card of the deck moves for 600 ms: it slides, turns or comes up from scale .93, so a 44 px button is 41 px high for a
// moment. Wait for this before measuring or taking a picture of a card; without a deck it is true at once.
export const cardStill = (page) => page.waitForFunction(() => !document.querySelector('.card-copy')
  && [...document.querySelectorAll('.reel-card')].every((c) => c.getAnimations().every((a) => a.playState === 'finished')), null, { timeout: 10000 });
