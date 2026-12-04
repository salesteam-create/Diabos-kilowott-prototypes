const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('file://'+__dirname+'/../diabos-website.html#toolkit/toolkit-portfolio');await p.waitForTimeout(600);
await p.evaluate(()=>document.querySelectorAll('[data-r],[data-words]').forEach(e=>e.classList.add('in')));
const el=await p.$('.pg-toolkit .tw-frame');await el.scrollIntoViewIfNeeded();await p.waitForTimeout(400);
for(const [i,t] of [[0,4600],[1,4600],[2,4800],[3,4700]]){await p.click(`.pg-toolkit .tw-item[data-i="${i}"]`);await p.waitForTimeout(t);await el.screenshot({path:`qa/twend-${i}.png`});}
await b.close();})();
