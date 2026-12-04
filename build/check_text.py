#!/usr/bin/env python3
"""Verify every text fragment from the original page exists in the new partial(s).
usage: python3 check_text.py <page> [extra partials...]   (blogs auto-includes blog-* partials)"""
import sys, re, html, glob, os
from html.parser import HTMLParser
B = os.path.dirname(os.path.abspath(__file__))
class T(HTMLParser):
    def __init__(s): super().__init__(); s.out=[]; s.skip=0
    def handle_starttag(s,t,a):
        if t in('script','style','svg'): s.skip+=1
    def handle_endtag(s,t):
        if t in('script','style','svg'): s.skip-=1
    def handle_data(s,d):
        if not s.skip: s.out.append(d)
def norm(x): return re.sub(r'\s+',' ',html.unescape(x).replace('’',"'").replace('‘',"'")).strip().lower()
def texts(src):
    t=T(); t.feed(src); return [norm(x) for x in t.out if norm(x) and norm(x)!='[svg]']
name=sys.argv[1]
orig=open(f'{B}/source/pages/{name}.html',encoding='utf-8').read()
files=[f'{B}/partials/{name}.html']+[f'{B}/partials/{x}.html' for x in sys.argv[2:]]
if name=='blogs': files+=sorted(glob.glob(f'{B}/partials/blog-*.html'))
if name=='insights': files+=sorted(glob.glob(f'{B}/partials/case-*.html'))
new=' '.join(norm(' '.join(texts(open(f,encoding='utf-8').read()))) for f in files if os.path.exists(f))
newc=new.replace(' ','')
miss=[s for s in texts(orig) if s.replace(' ','') not in newc and len(s)>1 and s not in('›','→','←','&rarr;')]
print(f'{name}: {len(texts(orig))} fragments, {len(miss)} missing')
for m in miss: print('  MISSING:', m[:160])
