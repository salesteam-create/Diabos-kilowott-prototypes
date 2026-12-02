const {chromium}=require('playwright');
const pages=process.argv.slice(2);
(async()=>{const b=await chromium.launch();
for(const w of [1440,390]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/../diabos-website.html');await p.waitForTimeout(500);
for(const n of pages){await p.evaluate(n=>window.diabosShow(n),n);await p.waitForTimeout(300);
 const r=await p.evaluate(()=>({sw:document.documentElement.scrollWidth,h:document.body.scrollHeight,imgs:[...document.querySelectorAll('.pg:not([hidden]) img')].length}));
 if(r.sw>w+1||errs.length)console.log(w,n,JSON.stringify(r),errs.splice(0));}
await p.close();}
console.log('sweep done');await b.close();})();
