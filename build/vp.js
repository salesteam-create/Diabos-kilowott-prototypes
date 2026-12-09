// node vp.js <page> <width> <height> <out>
const {chromium}=require('playwright');
(async()=>{const [pg,w,h,out]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w,height:+h}});
await p.goto('file://'+__dirname+'/../diabos-website.html#'+pg);await p.waitForTimeout(700);
await p.evaluate(()=>document.querySelectorAll('[data-r],[data-words],.x-visual,.x-steps').forEach(e=>e.classList.add('in')));await p.waitForTimeout(1200);
await p.screenshot({path:out,fullPage:true});await b.close();})();
