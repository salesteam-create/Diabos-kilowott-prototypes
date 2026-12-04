const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/../diabos-website.html#toolkit/toolkit-portfolio');await p.waitForTimeout(600);
await p.evaluate(()=>document.querySelectorAll('[data-r],[data-words]').forEach(e=>e.classList.add('in')));
const el=await p.$('.pg-toolkit [data-tw]');await el.scrollIntoViewIfNeeded();
const shots=[[2300,'dia-a'],[4600,'dia-b'],[7300,'adms-a'],[9600,'adms-b'],[12200,'esof-a'],[13900,'esof-b'],[14800,'esof-c'],[17000,'mob-a'],[19700,'mob-b']];
let t0=Date.now();for(const [t,n] of shots){const w=t-(Date.now()-t0);if(w>0)await p.waitForTimeout(w);await el.screenshot({path:'qa/tw-'+n+'.png'});}
console.log(errs);await b.close();})();
