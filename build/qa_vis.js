const {chromium}=require('playwright');
const items=[['charter','.cp-trail'],['charter','.cp-docs'],['charter','.cp-sla'],['compliance','.co-scale'],['security','.t-caps.n5'],['integration','.t-ccards'],['integration','.t-steps4'],['integration','#integration-systems'],['system','.t-caps'],['toolkit','.tk-mod:not([hidden])'],['insights','.ins-size'],['industry','.ind-feat'],['agent','.sa-ben'],['cms','.cm-ask']];
const ws=+process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:ws,height:900}});
await p.addInitScript(()=>{document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='*{transition:none!important}';document.head.appendChild(s)})});
await p.goto('file://'+__dirname+'/../diabos-website.html');await p.waitForTimeout(400);
let i=0;for(const [pg,sel] of items){await p.evaluate(n=>window.diabosShow(n),pg);await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelectorAll('.pg:not([hidden]) [data-r],.pg:not([hidden]) [data-words]').forEach(e=>e.classList.add('in')));
const el=p.locator('.pg:not([hidden]) '+sel).first();try{await el.scrollIntoViewIfNeeded();await p.waitForTimeout(300);await el.screenshot({path:`qa/v${ws}-${i}-${pg}.png`});}catch(e){console.log('fail',pg,sel)}i++;}
await b.close();})();
