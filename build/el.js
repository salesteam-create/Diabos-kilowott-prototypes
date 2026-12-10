// node el.js <page> <selector> <out> [parent]
const {chromium}=require('playwright');
(async()=>{const [pg,sel,out,par]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.goto('file://'+__dirname+'/../diabos-website.html');await p.waitForTimeout(300);await p.evaluate(n=>diabosShow(n),pg);await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelectorAll('[data-r],[data-words]').forEach(e=>{e.classList.add('in');e.style.transition='none'}));
let el=await p.$('.pg-'+pg+' '+sel);if(par)el=await el.evaluateHandle(e=>e.parentElement);await el.scrollIntoViewIfNeeded();await p.waitForTimeout(700);await el.screenshot({path:out});await b.close();})();
