const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();for(const [w,out] of [[1440,'qa/globe-d.png'],[390,'qa/globe-m.png']]){
const p=await b.newPage({viewport:{width:w,height:900},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/../diabos-website.html#charter');await p.waitForTimeout(500);
await p.evaluate(()=>document.querySelectorAll('[data-r],[data-words]').forEach(e=>e.classList.add('in')));
const el=await p.$('#charter-pick');await el.scrollIntoViewIfNeeded();await p.waitForTimeout(2500);
if(w>1000){await p.hover('.pg-charter .cp-n');await p.waitForTimeout(600);}
await el.screenshot({path:out});console.log(out,errs);await p.close();}await b.close();})();
