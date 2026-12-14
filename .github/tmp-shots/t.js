// Temporary: screenshot check for korea/where-to-stay.html (removed before merge)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const out=[];
for(const [w,h] of [[390,844],[1400,900]]) for(const lang of ['en','ko']){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto(`http://127.0.0.1:8765/korea/where-to-stay.html#lang=${lang}`);await p.waitForTimeout(1500);
 await p.screenshot({path:`shots/a-${w}-${lang}.png`});
 await p.click('#pics .pic >> nth=0');await p.click('#pics .pic >> nth=2');await p.click('#do .chip >> nth=1');await p.click('#eve .chip >> nth=1');await p.click('#bud .chip >> nth=0');
 await p.waitForTimeout(1200);
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 await p.screenshot({path:`shots/b-${w}-${lang}.png`});
 await p.evaluate(()=>document.getElementById('res').scrollIntoView());await p.waitForTimeout(800);
 await p.screenshot({path:`shots/c-${w}-${lang}.png`});
 out.push({w,lang,ov,errs,hash:await p.evaluate(()=>location.hash),top:await p.$$eval('.card h3',e=>e.map(x=>x.firstChild.textContent.trim()))});
 if(lang==='en'){await p.click('#city .chip >> nth=1');await p.waitForTimeout(1200);await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:`shots/d-busan-${w}.png`,fullPage:w>900});
  await p.click('#city .chip >> nth=2');await p.click('#xtra .chip >> nth=0');await p.waitForTimeout(1200);await p.evaluate(()=>document.getElementById('res').scrollIntoView());await p.screenshot({path:`shots/e-jeju-${w}.png`});
  out.push({w,city:'jeju',top:await p.$$eval('.card h3',e=>e.map(x=>x.firstChild.textContent.trim())),errs})}
 await p.close()}
// shared link opens the same answers, and the image card
const p=await b.newPage({viewport:{width:1400,height:900},acceptDownloads:true});
await p.goto('http://127.0.0.1:8765/korea/where-to-stay.html#c=seoul&p=bukchon,ikseon&t=history,food&e=early&w=couple&b=2&f=y&lang=en');await p.waitForTimeout(1200);
out.push({shared:await p.$$eval('.card h3',e=>e.map(x=>x.firstChild.textContent.trim())),pressed:await p.$$eval('[aria-pressed=true]',e=>e.length)});
const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#img')]);await dl.saveAs('shots/f-card.png');
await p.goto('http://127.0.0.1:8765/korea/bukchon.html');const link=await p.$eval('a[href^="where-to-stay.html"]',a=>a.getAttribute('href'));out.push({areaLink:link});
require('fs').writeFileSync('shots/result.json',JSON.stringify(out,null,1));console.log(JSON.stringify(out,null,1));await b.close()})();
