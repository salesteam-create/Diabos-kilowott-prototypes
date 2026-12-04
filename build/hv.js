const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const css=fs.readFileSync(process.argv[2],'utf8');
for(const pg of ['charter','da']) for(const v of ['now','a','b','c']){
 const p=await b.newPage({viewport:{width:1440,height:900}});await p.goto('file://'+__dirname+'/../diabos-website.html#'+pg);
 await p.addStyleTag({content:css});await p.evaluate(v=>{if(v!=='now')document.body.classList.add('hv-'+v);document.querySelectorAll('[data-r],[data-words],.x-visual').forEach(e=>e.classList.add('in'))},v);
 await p.waitForTimeout(1800);const el=await p.$('.pg-'+pg+' .x-hero');await el.screenshot({path:`qa/hv-${pg}-${v}.png`});await p.close();}
await b.close();})();
