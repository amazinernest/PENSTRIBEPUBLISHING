"""Pulls the company's own legal text out of the saved pages, leaving unrelated text behind."""
import sys,json,re
from bs4 import BeautifulSoup
R=sys.argv[1]
for f,o in(('terms-and-conditions','terms'),('royalty-payment','royalty')):
    s=BeautifulSoup(open(f'{R}/{f}.html',errors='ignore').read(),'html.parser')
    out=[];seen=set()
    for w in s.select('.elementor-widget-text-editor,.elementor-widget-heading'):
        if w.find_parent(['header','footer']) or w.find_parent(class_=re.compile('elementor-location-(header|footer)')): continue
        for e in w.find_all(['h1','h2','h3','h4','h5','h6','p','li']):
            if e.find(['p','li','ul','ol']) and e.name=='li': 
                t=' '.join(x.get_text(' ',strip=True) for x in e.children if getattr(x,'name',None) not in('ul','ol') and hasattr(x,'get_text')) 
            else: t=e.get_text(' ',strip=True)
            t=re.sub(r'\s+([.,:;])',r'\1',re.sub(r'\s+',' ',t)).strip()
            if not t or t in seen or re.search('casino|gaming|spins',t,re.I): continue
            seen.add(t)
            k='li' if e.name=='li' else 'h' if e.name[0]=='h' or (e.find(['strong','b']) and len(t)<80 and e.get_text(strip=True)==''.join(b.get_text(strip=True) for b in e.find_all(['strong','b']) if not b.find_parent(['strong','b']))) else 'p'
            out.append([k,t])
    json.dump(out,open(f'data/{o}.json','w'),ensure_ascii=False,indent=0);print(o,len(out))
    for k,t in out: print(k,t[:90])
