#!/usr/bin/env python3
"""Assemble the single-file Diabos site: original home page + v2 internal pages."""
import re, os, glob, sys
B = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(B, 'source', 'diabos-website_3.html')
OUT = os.path.join(os.path.dirname(B), 'diabos-website.html')

# page order (name, nav title)
PAGES = ['about','contact','da','cms','pia','agent','compliance','charter','toolkit','dia',
         'tech','system','integration','security',
         'insights','case-tanker','case-bulk','case-large','case-medium','case-small','industry','blogs','blog-hidden-leak','blog-evaluate','blog-90-days',
         'policies','dpn','privacy','quality','conduct','abc','csr','login']

src = open(SRC, encoding='utf-8').read()
styles = re.findall(r'<style>(.*?)</style>', src, re.S)
base_css = styles[0]
m = re.search(r'/\* ===== page: home ===== \*/(.*?)/\* ===== page: about ===== \*/', styles[1], re.S)
home_css = m.group(1)
body = src[src.index('<body>') + 6: src.rindex('</body>')]
home = re.search(r'<div class="pg pg-home">.*?(?=<div class="pg pg-about" hidden>)', body, re.S).group(0)
home = home.replace('data-goto="home" data-anchor="home-contact">Contact us', 'data-goto="contact">Contact us')
head_meta = src[:src.index('<style>')]

core = lambda f: open(os.path.join(B, 'core', f), encoding='utf-8').read()
header, footer = core('header.html'), core('footer.html')
v2css = core('v2.css') + '\n' + '\n'.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(B, 'css', '*.css')))) + '\n' + core('v3.css')

out_pages = []
missing = []
for name in PAGES:
    p = os.path.join(B, 'partials', name + '.html')
    if not os.path.exists(p):
        missing.append(name); continue
    html = open(p, encoding='utf-8').read()
    t = re.search(r'<!--\s*title:\s*(.*?)\s*-->', html)
    title = t.group(1) if t else 'Diabos'
    html = re.sub(r'loading="eager"', 'loading="lazy"', html)
    html = re.sub(r'<img(?![^>]*\bloading=)', '<img loading="lazy"', html)
    html = re.sub(r'<img(?![^>]*\bdecoding=)', '<img decoding="async"', html)
    out_pages.append(f'<div class="pg pg-{name} v2" data-title="{title}" hidden>\n<main>\n{html}\n</main>\n</div>')

def mincss(c):
    c = re.sub(r'/\*.*?\*/', '', c, flags=re.S)
    c = re.sub(r'\s+', ' ', c)
    c = re.sub(r'\s*([{};,>])\s*', r'\1', c)
    c = re.sub(r':\s+', ':', c)
    return c.replace(';}', '}').strip()
v2css = mincss(v2css); home_css = mincss(home_css)

fonts = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
         '<link href="https://fonts.googleapis.com/css2?family=Google+Sans+Flex:opsz,wght@6..144,300..700&family=Questrial&display=swap" rel="stylesheet">\n')
doc = (head_meta + fonts + '<style>' + base_css + '</style>\n<style>/* ===== page: home ===== */' + home_css + '</style>\n<style>\n' + v2css + '\n</style>\n</head>\n<body>\n'
       + core('icons.svg') + '\n' + home + '\n<div class="v2 x-chrome x-top" hidden>' + header + '</div>\n' + '\n'.join(out_pages) + '\n<div class="v2 x-chrome x-bot" hidden>' + footer + '</div>\n<script>\n' + core('v2.js') + '\n</script>\n</body>\n</html>\n')
open(OUT, 'w', encoding='utf-8').write(doc)
open(os.path.join(os.path.dirname(B), 'index.html'), 'w', encoding='utf-8').write(doc)

# link validation
ids = set(re.findall(r'\sid="([^"]+)"', doc))
pgs = set(re.findall(r'class="pg pg-([a-z0-9-]+)', doc))
bad = set()
for g, a in re.findall(r'data-goto="([^"]+)"(?:\s+data-anchor="([^"]+)")?', doc):
    if g not in pgs: bad.add('page:' + g)
    if a and a not in ids: bad.add('anchor:' + g + '/' + a)
for h in re.findall(r'href="#([^"/]+)"', doc):
    if h not in ids: bad.add('href:#' + h)
print('wrote', OUT, f'{len(doc)//1024} KB', '| pages:', len(out_pages), '| missing:', missing)
if bad: print('BROKEN LINKS:', sorted(bad))
