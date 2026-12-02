/* DIABOS v2 — router + micro-interactions for internal pages */
(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- router (replaces the original, same data-goto API) ---------- */
  function show(name, anchor){
    var found = false;
    document.querySelectorAll('.pg').forEach(function(p){
      var on = p.classList.contains('pg-' + name); p.hidden = !on; if (on) found = p;
    });
    if (!found) return;
    var el = anchor ? document.getElementById(anchor) : null;
    if (el) { setTimeout(function(){ el.scrollIntoView({behavior:'smooth', block:'start'}); }, 60); }
    else window.scrollTo(0, 0);
    if (history && history.replaceState) history.replaceState(null, '', '#' + name + (anchor ? '/' + anchor : ''));
    var t = found.getAttribute('data-title'); if (t) document.title = t;
    init(found);
  }
  document.addEventListener('click', function(e){
    var a = e.target.closest('[data-goto]');
    if (a){ e.preventDefault(); show(a.getAttribute('data-goto'), a.getAttribute('data-anchor')); return; }
    var link = e.target.closest('a[href^="#"]'), href = link && link.getAttribute('href');
    if (href && href.length > 1){
      var t = document.getElementById(href.slice(1));
      if (t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth', block:'start'}); }
    }
  });

  /* ---------- wire mesh (landing DNA) ---------- */
  function mesh(el){
    if (el.firstChild) return;
    var W = 1600, H = 420, rows = 16, cols = 40, out = '';
    for (var r = 0; r < rows; r++){
      var pts = [];
      for (var c = 0; c <= cols; c++){
        var x = c * W / cols;
        var y = H * (0.18 + r / rows * 0.82) + Math.sin(c / cols * Math.PI * 2 + r * .35) * (26 - r) + Math.cos(c / 6 + r) * 6;
        pts.push(x.toFixed(0) + ',' + y.toFixed(0));
      }
      out += '<polyline points="' + pts.join(' ') + '"/>';
    }
    for (var k = 0; k <= cols; k += 2){
      var x0 = k * W / cols;
      out += '<line x1="' + x0 + '" y1="' + (H * .18) + '" x2="' + (W / 2 + (x0 - W / 2) * 1.6).toFixed(0) + '" y2="' + H + '"/>';
    }
    var col = el.getAttribute('data-mesh') || '#9fb8cc';
    el.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none" width="100%" height="100%" aria-hidden="true"><g fill="none" stroke="' + col + '" stroke-width=".6"><path d="M0 0"/>' + out + '</g></svg>';
  }

  /* ---------- split words for headline reveal ---------- */
  function words(el){
    if (el.dataset.done) return; el.dataset.done = 1;
    var i = 0;
    (function walk(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(n){
        if (n.nodeType === 3){
          var frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function(w){
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var s = document.createElement('span'); s.className = 'w'; s.textContent = w;
            s.style.transitionDelay = (i++ * 55) + 'ms'; frag.appendChild(s);
          });
          n.parentNode.replaceChild(frag, n);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
      });
    })(el);
    el.classList.add('x-words');
  }

  /* ---------- count up ---------- */
  function countUp(el){
    if (el.dataset.counted) return; el.dataset.counted = 1;
    var txt = el.textContent, m = txt.match(/(\d[\d,]*\.?\d*)/);
    if (!m || reduce) return;
    var raw = m[1], dec = (raw.split('.')[1] || '').length, target = parseFloat(raw.replace(/,/g, '')), comma = raw.indexOf(',') > -1;
    var pre = txt.slice(0, m.index), post = txt.slice(m.index + raw.length), t0 = null, dur = 1600;
    function fmt(v){ var s = v.toFixed(dec); if (comma){ var p = s.split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); s = p.join('.'); } return s; }
    function step(ts){
      if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = pre + fmt(target * e) + post;
      if (k < 1) requestAnimationFrame(step); else el.textContent = txt;
    }
    el.textContent = pre + fmt(0) + post; requestAnimationFrame(step);
  }

  /* ---------- observers ---------- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
    es.forEach(function(en){
      if (!en.isIntersecting) return;
      var t = en.target; t.classList.add('in');
      if (t.hasAttribute('data-count')) countUp(t);
      t.querySelectorAll && t.querySelectorAll('[data-count]').forEach(countUp);
      io.unobserve(t);
    });
  }, {rootMargin:'0px 0px -8% 0px', threshold:.12}) : null;

  function observe(el){ if (io) io.observe(el); else { el.classList.add('in'); } }

  /* ---------- scroll-driven bits ---------- */
  var scrollers = [];
  window.addEventListener('scroll', function(){ scrollers.forEach(function(f){ f(); }); }, {passive:true});

  function spy(page){
    var sub = page.querySelector('.x-sublinks, .x-toc');
    if (!sub || sub.dataset.spy) return; sub.dataset.spy = 1;
    var links = Array.prototype.slice.call(sub.querySelectorAll('a[href^="#"]'));
    var secs = links.map(function(a){ return document.getElementById(a.getAttribute('href').slice(1)); });
    scrollers.push(function(){
      if (page.hidden) return;
      var cur = -1;
      secs.forEach(function(s, i){ if (s && s.getBoundingClientRect().top < 200) cur = i; });
      links.forEach(function(a, i){ a.classList.toggle('on', i === cur); });
    });
  }
  function timeline(page){
    page.querySelectorAll('.x-timeline').forEach(function(tl){
      if (tl.dataset.on) return; tl.dataset.on = 1;
      var bar = document.createElement('i'); bar.className = 'x-prog'; tl.appendChild(bar);
      scrollers.push(function(){
        if (page.hidden) return;
        var r = tl.getBoundingClientRect(), vh = window.innerHeight;
        var p = Math.max(0, Math.min(1, (vh * .6 - r.top) / r.height));
        bar.style.height = (p * (r.height - 16)) + 'px';
      });
    });
  }
  function readbar(page){
    var art = page.querySelector('[data-read]');
    if (!art || art.dataset.on) return; art.dataset.on = 1;
    var bar = document.createElement('div'); bar.className = 'x-readbar'; page.appendChild(bar);
    scrollers.push(function(){
      if (page.hidden) { bar.style.width = 0; return; }
      var r = art.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / (r.height - window.innerHeight)));
      bar.style.width = (p * 100) + '%';
    });
  }

  /* ---------- tabs ---------- */
  function tabs(page){
    page.querySelectorAll('[data-tabs]').forEach(function(g){
      if (g.dataset.on) return; g.dataset.on = 1;
      var btns = g.querySelectorAll('[data-tab]'), pans = g.querySelectorAll('[data-panel]');
      btns.forEach(function(b){
        b.addEventListener('click', function(){
          var k = b.getAttribute('data-tab');
          btns.forEach(function(x){ x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
          pans.forEach(function(p){ var on = p.getAttribute('data-panel') === k; p.hidden = !on; if (on){ p.classList.remove('in'); void p.offsetWidth; p.classList.add('in'); } });
        });
      });
    });
  }

  /* ---------- blog filters ---------- */
  function filters(page){
    page.querySelectorAll('[data-filter-group]').forEach(function(g){
      if (g.dataset.on) return; g.dataset.on = 1;
      var target = document.querySelector(g.getAttribute('data-filter-group'));
      g.querySelectorAll('[data-filter]').forEach(function(b){
        b.addEventListener('click', function(){
          var f = b.getAttribute('data-filter');
          g.querySelectorAll('[data-filter]').forEach(function(x){ x.classList.toggle('on', x === b); });
          target && target.querySelectorAll('[data-cat]').forEach(function(c){
            c.hidden = !(f === 'all' || c.getAttribute('data-cat').split(' ').indexOf(f) > -1);
          });
        });
      });
    });
  }

  /* ---------- smooth FAQ ---------- */
  function faq(page){
    page.querySelectorAll('.x-faq details').forEach(function(d){
      if (d.dataset.on) return; d.dataset.on = 1;
      var s = d.querySelector('summary'), a = d.querySelector('.x-ans');
      if (!s || !a || reduce) return;
      s.addEventListener('click', function(e){
        e.preventDefault();
        if (d.open){
          a.animate([{height:a.offsetHeight + 'px', opacity:1},{height:'0px', opacity:0}], {duration:320, easing:'cubic-bezier(.2,.7,.2,1)'}).onfinish = function(){ d.open = false; };
        } else {
          d.open = true; var h = a.offsetHeight;
          a.animate([{height:'0px', opacity:0},{height:h + 'px', opacity:1}], {duration:420, easing:'cubic-bezier(.2,.7,.2,1)'});
        }
      });
    });
  }

  /* ---------- parallax images ---------- */
  function parallax(page){
    page.querySelectorAll('[data-parallax]').forEach(function(img){
      if (img.dataset.on || reduce) return; img.dataset.on = 1;
      scrollers.push(function(){
        if (page.hidden) return;
        var r = img.parentNode.getBoundingClientRect(), vh = window.innerHeight;
        if (r.bottom < 0 || r.top > vh) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;
        img.style.transform = 'translateY(' + (p * -40).toFixed(1) + 'px) scale(1.12)';
      });
    });
  }

  function init(page){
    if (!page) return;
    page.querySelectorAll('[data-mesh]').forEach(mesh);
    page.querySelectorAll('[data-words]').forEach(words);
    if (!page.dataset.init){
      page.dataset.init = 1;
      page.querySelectorAll('[data-r],[data-words],.x-visual,.x-steps,.x-tl,.x-bars,.x-ring,.x-meter,.x-outcome,[data-count],.x-io').forEach(observe);
      spy(page); timeline(page); readbar(page); tabs(page); filters(page); faq(page); parallax(page);
    }
    scrollers.forEach(function(f){ f(); });
  }

  var h = (location.hash || '').replace('#', '').split('/');
  if (h[0] && document.querySelector('.pg-' + h[0])) show(h[0], h[1]);
  else init(document.querySelector('.pg:not([hidden])'));
  window.diabosShow = show;
})();
