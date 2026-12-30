// Generates 1200×630 share-preview images (og:image) for every tool in EN and KO, plus a site card.
// Run from the repo root with the site served on :8765:  python3 -m http.server 8765 & node _build/make-og.js
// Needs Playwright (preinstalled in the dev container). Output: assets/og/<tool>-<lang>.jpg
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.resolve(__dirname, '..'), OUT = path.join(ROOT, 'assets/og');
const tools = JSON.parse(fs.readFileSync(path.join(__dirname, 'og-tools.json'), 'utf8'));
const NOSHOT = new Set(['ship-on-map/', 'game/']); // map tiles / heavy WebGL: use the big icon instead
const SHOTSEL = { 'korea-port-congestion/': '.cg-top', 'ko/korea-port-congestion/': '.cg-top', 'port-week/': '.pw-scroll', 'ports/': '#ppRoot', 'glossary/': '.gs-sec' }; // pages whose result is not in .out-card
const SHOTURL = { 'ports/': 'ports/rotterdam/' }; // directory pages: show one example page instead
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LOGO = '<svg viewBox="0 0 32 32" width="54" height="54"><rect width="32" height="32" rx="8" fill="#0e9aa7"/><path d="M6 19h20l-3 5H9z" fill="#fff"/><path d="M10 19v-5h8v5M18 15h4v4" stroke="#fff" stroke-width="2" fill="none"/><path d="M4 27c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1 2 1 4 1" stroke="#9be7ee" stroke-width="1.6" fill="none"/></svg>';

function card({ title, desc, icon, shot, lang }) {
  const ko = lang === 'ko';
  const right = shot
    ? `<div class="shot"><img src="data:image/png;base64,${shot}"></div>`
    : `<div class="ico">${icon.replace('<svg ', '<svg width="300" height="300" ')}</div>`;
  return `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0}body{width:1200px;height:630px;overflow:hidden;font-family:"Pretendard","Noto Sans KR","Inter",system-ui,sans-serif;
  background:linear-gradient(135deg,#0b2545 0%,#13315c 60%,#174a6e 100%);color:#fff;position:relative}
  .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:40px 40px}
  .l{position:absolute;left:64px;top:56px;width:${shot ? 560 : 640}px;bottom:56px;display:flex;flex-direction:column}
  .brand{display:flex;align-items:center;gap:14px;font-size:34px;font-weight:800}.brand b{color:#5fd4dd}
  h1{font-size:${title.length > 22 ? 60 : 72}px;line-height:1.08;margin-top:46px;letter-spacing:-.5px;word-break:keep-all}
  p{font-size:28px;line-height:1.4;color:#c9d8ea;margin-top:22px;word-break:keep-all;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
  .chips{margin-top:auto;display:flex;gap:12px}.chips span{background:#0e9aa7;border-radius:999px;padding:9px 20px;font-size:24px;font-weight:700}
  .chips span+span{background:rgba(255,255,255,.12)}
  .shot{position:absolute;right:-30px;top:70px;width:600px;height:520px;border-radius:22px;overflow:hidden;background:#fff;box-shadow:0 30px 60px rgba(0,0,0,.35);transform:rotate(-2deg)}
  .shot img{width:100%;display:block}
  .ico{position:absolute;right:90px;top:150px;width:330px;height:330px;border-radius:60px;background:rgba(14,154,167,.25);display:grid;place-items:center;color:#9be7ee}
  </style></head><body><div class="grid"></div><div class="l"><div class="brand">${LOGO}<span>Naval<b>Tool</b></span></div>
  <h1>${esc(title)}</h1><p>${esc(desc)}</p><div class="chips"><span>${ko ? '무료' : 'Free'}</span><span>${ko ? '가입 없이 바로' : 'No sign-up'}</span><span>navaltool.com</span></div></div>${right}</body></html>`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const page = await b.newPage({ viewport: { width: 1400, height: 1000 } });
  await page.route(/googlesyndication|googletagmanager|google-analytics|openfreemap|nominatim/, (r) => r.abort());
  const cardPage = await b.newPage({ viewport: { width: 1200, height: 630 } });
  const only = process.argv[2];
  for (const t of tools) {
    if (only && !t.path.startsWith(only)) continue;
    for (const lang of ['en', 'ko']) {
      let shot = null;
      if (!NOSHOT.has(t.path)) {
        try {
          await page.goto(`http://localhost:8765/${lang === 'ko' ? 'ko/' : ''}${SHOTURL[t.path] || t.path}`, { waitUntil: 'load' });
          await page.waitForTimeout(t.path.includes('globe') || t.path.includes('warship') ? 2500 : 700);
          await page.evaluate(() => { document.querySelectorAll('#consent,.consent,.cookie,.rpill').forEach((e) => e.remove()); });
          if (SHOTSEL[t.path]) await page.waitForSelector(SHOTSEL[t.path], { timeout: 6000 }).catch(() => {});
          const el = (SHOTSEL[t.path] && (await page.$(SHOTSEL[t.path]))) || (await page.$('.out-card')) || (await page.$('.sm-view, .gl-wrap, .wb-view, canvas')) || (await page.$('main .wrap'));
          const bb = el && (await el.boundingBox());
          if (bb) shot = (await page.screenshot({ fullPage: true, clip: { x: bb.x, y: bb.y, width: Math.min(bb.width, 640), height: Math.min(bb.height, 560) } })).toString('base64');
        } catch (e) { console.log('shot failed', t.path, e.message); }
      }
      const [title, desc] = t[lang];
      await cardPage.setContent(card({ title, desc, icon: t.icon, shot, lang }));
      await cardPage.waitForTimeout(100);
      const f = path.join(OUT, `${t.path.replace(/\/$/, '')}-${lang}.jpg`);
      await cardPage.screenshot({ path: f, type: 'jpeg', quality: 80 });
      console.log('wrote', path.relative(ROOT, f));
    }
  }
  if (!only) for (const lang of ['en', 'ko']) {
    await cardPage.setContent(card({
      title: lang === 'ko' ? '무료 해상·선박 도구' : 'Free Maritime Calculators and Ship Tools',
      desc: lang === 'ko' ? '해상 거리, 컨테이너 적재, 뱃멀미, 3D 함정 만들기 등 브라우저에서 바로 쓰는 도구.' : 'Sea distance, container load, seasickness, a 3D warship builder and more. Runs in your browser.',
      icon: tools.find((x) => x.path === 'ship-globe/')?.icon || '', shot: null, lang }));
    await cardPage.screenshot({ path: path.join(OUT, `default-${lang}.jpg`), type: 'jpeg', quality: 80 });
  }
  await b.close();
})();
