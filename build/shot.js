// usage: node shot.js <page> <out.png> [width]
const {chromium}=require('playwright');
(async()=>{const [pg,out,w]=process.argv.slice(2);const b=await chromium.launch();
const p=await b.newPage({viewport:{width:+(w||1440),height:900}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../diabos-website.html#'+pg);await p.waitForTimeout(800);
const h=await p.evaluate(()=>document.body.scrollHeight);
for(let y=0;y<h;y+=500){await p.evaluate(y=>window.scrollTo(0,y),y);await p.waitForTimeout(90);}
await p.evaluate(()=>{window.scrollTo(0,0);document.querySelectorAll('[data-r],.x-words,.x-steps,.x-visual,.x-bars,.x-tl').forEach(e=>e.classList.add('in'))});
await p.waitForTimeout(2200);
await p.screenshot({path:out,fullPage:true});
if(errs.length)console.log('ERRORS',errs.slice(0,5));await b.close();})();
