const {chromium}=require('playwright');
const pages=['about','contact','da','cms','pia','agent','compliance','charter','toolkit','dia','tech','system','integration','security','insights','case-tanker','case-bulk','case-large','case-medium','case-small','industry','blogs','blog-hidden-leak','blog-evaluate','blog-90-days','policies','dpn','privacy','quality','conduct','abc','csr','login'];
(async()=>{const b=await chromium.launch();
for(const w of [390,768,1024,1180,1280,1366,1440,1536,1680,1920]){const p=await b.newPage({viewport:{width:w,height:850}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/../diabos-website.html');await p.waitForTimeout(400);
for(const n of pages){await p.evaluate(n=>window.diabosShow(n),n);await p.waitForTimeout(120);
 const r=await p.evaluate(()=>{if(!document.getElementById('qa-st')){const st=document.createElement('style');st.id='qa-st';st.textContent='*{transition:none!important;animation-play-state:paused!important}';document.head.appendChild(st);}const pg=document.querySelector('.pg:not([hidden])');pg.querySelectorAll('[data-r],[data-words]').forEach(e=>e.classList.add('in'));
  const vw=document.documentElement.clientWidth,bad=[];
  pg.querySelectorAll('h1,h2,h3,h4,p,li,b,span,a,td,th,figure,.x-card,.x-col,.x-step').forEach(e=>{if(e.closest('.ind-marq,.tw-stage,[class^=sa-],.x-mesh,.x-globe,.t-gvid,.ab-gvid,table,.x-tscroll'))return;const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden')return;const rc=e.getBoundingClientRect();if(rc.width===0)return;
   if(rc.right>vw+2||rc.left<-2)bad.push(e.tagName+'.'+(e.className+'').slice(0,30)+':'+Math.round(rc.left)+'-'+Math.round(rc.right));
   else if(e.scrollWidth>e.clientWidth+2&&s.overflowX==='visible'&&/H\d|P|LI|TD/.test(e.tagName))bad.push('wrap:'+e.tagName+'.'+(e.className+'').slice(0,30)+' '+(e.textContent||'').slice(0,30));});
  return {sw:document.documentElement.scrollWidth,bad:[...new Set(bad)].slice(0,5)}});
 if(r.sw>w+1||r.bad.length||errs.length)console.log(w,n,r.sw,JSON.stringify(r.bad),errs.splice(0));}
await p.close();}console.log('done');await b.close();})();
