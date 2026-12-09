const {chromium}=require('playwright');
const pages=['about','contact','da','cms','pia','agent','compliance','charter','toolkit','dia','tech','system','integration','security','insights','case-tanker','industry','blogs','blog-evaluate','policies','dpn','login'];
(async()=>{const b=await chromium.launch();
for(const w of [1280,1366,1440,1536,1680]){const p=await b.newPage({viewport:{width:w,height:800}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/../diabos-website.html');await p.waitForTimeout(400);
for(const n of pages){await p.evaluate(n=>window.diabosShow(n),n);await p.waitForTimeout(150);
 const r=await p.evaluate(()=>({sw:document.documentElement.scrollWidth}));if(r.sw>w+1||errs.length)console.log(w,n,r.sw,errs.splice(0));}
await p.close();}console.log('done');await b.close();})();
