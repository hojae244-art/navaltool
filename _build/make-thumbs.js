// Home page thumbnails for the rotating "Start here" cards: real screenshots of each tool's main visual.
// Usage: node _build/make-thumbs.js   (local server on :8765 from the repo root). Map, island and game use drawn SVG / game art.
const { chromium } = require('playwright');
const LIST = [
  ['ship-globe/', 'canvas'],
  ['sea-distance/', 'main svg'],
  ['container-load/', 'main svg'],
  ['warship-builder/', 'canvas.wb-canvas'],
  ['ship-size-comparison/', 'main svg'],
  ['seasickness/', 'svg.ss-map'],
];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  for (const lang of ['en', 'ko']) for (const [url, sel] of LIST) {
    const p = await b.newPage({ viewport: { width: 1200, height: 900 } });
    await p.goto('http://localhost:8765/' + (lang === 'ko' ? 'ko/' : '') + url);
    await p.waitForTimeout(3500);
    const el = await p.$(sel); await el.scrollIntoViewIfNeeded(); await p.waitForTimeout(600);
    await el.screenshot({ path: `assets/thumbs/${url.replace('/', '')}-${lang}.jpg`, type: 'jpeg', quality: 80 });
    await p.close();
  }
  await b.close();
})();
