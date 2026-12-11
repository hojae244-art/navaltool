// Home page thumbnails for the featured tools: real screenshots of the result.
// Usage: node _build/make-thumbs.js   (local server on :8765 from the repo root)
const { chromium } = require('playwright');
const sharp = (() => { try { return require('sharp'); } catch (e) { return null; } })();
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
  const shot = async (lang, url, file, prep) => {
    const p = await b.newPage({ viewport: { width: 760, height: 475 }, deviceScaleFactor: 1 });
    await p.goto('http://localhost:8765/' + (lang === 'ko' ? 'ko/' : '') + url);
    await p.waitForTimeout(3500);
    const clip = prep ? await prep(p) : null;
    await p.screenshot({ path: `assets/thumbs/${file}-${lang}.jpg`, type: 'jpeg', quality: 78, clip: clip || undefined });
    await p.close();
  };
  for (const lang of ['en', 'ko']) {  // map, island and game thumbnails are drawn SVG / game art, see build.py FEATURED
    await shot(lang, 'ship-globe/', 'ship-globe', async (p) => {
      const r = await p.evaluate(() => { const c = document.querySelector('canvas'); c.scrollIntoView({ block: 'center' }); const q = c.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height }; });
      await p.waitForTimeout(800);
      const r2 = await p.evaluate(() => { const q = document.querySelector('canvas').getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height }; });
      const w = Math.min(r2.w, 760), h = Math.min(r2.h, w * 0.625);
      return { x: r2.x + (r2.w - w) / 2, y: Math.max(0, r2.y + (r2.h - h) / 2), width: w, height: h };
    });
  }
  await b.close();
})();
