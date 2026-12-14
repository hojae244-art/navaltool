// Temporary: check the 12-month range on korea/index.html (removed before merge)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const out=[];
const real=JSON.parse(fs.readFileSync('korea/data/events.json','utf8'));
const far2={id:'kto-test-far2',src:'seoul',title:'TEST Far Exhibition',cat:'Exhibition',area:'Jongno-gu',place:'X',start:'2027-05-10',end:'2027-05-14',lat:37.57,lng:126.98,free:true,link:'',img:''};
const far={id:'kto-test-far',src:'kto',title:'TEST Far Festival',cat:'Festival',area:'Jongno-gu',place:'Test Plaza',start:'2027-06-10',end:'2027-06-14',lat:37.57,lng:126.98,free:true,link:'',img:''};
const data=JSON.stringify(Object.assign({},real,{events:real.events.concat([far,far2])}));
for(const [w,h] of [[390,844],[1400,900]]){
 const p=await b.newPage({viewport:{width:w,height:h}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/tile|favicon|404/i.test(m.text()))errs.push(m.text())});
 await p.route('**/data/events.json*',r=>r.fulfill({contentType:'application/json',body:data}));
 await p.goto('http://127.0.0.1:8765/korea/index.html#all/week');await p.waitForTimeout(2500);
 const r={w};
 for(const f of ["all","year"]){await p.click(`#when [data-f="${f}"]`);await p.waitForTimeout(900);
  r[f]={count:await p.$eval('#count',e=>e.textContent),far:await p.evaluate(()=>!!document.getElementById('c-kto-test-far')),picksHidden:await p.$eval('#picks',e=>e.hidden),first:await p.$$eval("#list .card",e=>e.slice(0,8).map(x=>x.innerText.split('\n').slice(0,3).join(' | ')))};
  await p.evaluate(()=>document.getElementById('when').scrollIntoView());await p.screenshot({path:`shots/${f}-${w}.png`});await p.evaluate(()=>document.getElementById('list').scrollIntoView());await p.screenshot({path:`shots/${f}-list-${w}.png`})}
 r.ov=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);r.hash=await p.evaluate(()=>location.hash);
 await p.reload();await p.waitForTimeout(2000);r.afterReload=await p.$eval('#when [aria-pressed=true]',e=>e.dataset.f);
 r.errs=errs;out.push(r);await p.close()}
fs.writeFileSync('shots/result.json',JSON.stringify(out,null,1));console.log(JSON.stringify(out,null,1));await b.close()})();
