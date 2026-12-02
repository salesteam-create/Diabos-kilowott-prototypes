const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();for(const pg of ['agent','dia']){const p=await b.newPage({viewport:{width:390,height:900}});
await p.goto('file:///home/user/Diabos-kilowott-prototypes/diabos-website.html#'+pg);await p.waitForTimeout(600);
const r=await p.evaluate(()=>{const W=document.documentElement.clientWidth;const o=[];document.querySelectorAll('.pg:not([hidden]) main *').forEach(e=>{const b=e.getBoundingClientRect();if(b.width&&b.right>W+1&&!e.closest('.x-sublinks,.sa-nav,.x-mesh,.x-photo,.x-img,.sa-out')&&getComputedStyle(e).position!=='absolute')o.push(e.className+' '+Math.round(b.right))});return [document.documentElement.scrollWidth,o.slice(0,10)]});console.log(pg,JSON.stringify(r));}await b.close();})();
