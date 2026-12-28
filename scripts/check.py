"""Links, interactions and accessibility against the built site on :4100"""
import asyncio,re,os,glob
from urllib.parse import unquote
from playwright.async_api import async_playwright
B='http://localhost:4100'
async def main():
    # links and images inside the built files
    bad=set();ext=set();n=0
    for f in glob.glob('out/**/*.html',recursive=True):
        t=open(f).read()
        for u in re.findall(r'(?:href|src)="([^"]+)"',t):
            n+=1
            if u.startswith(('http','mailto:','tel:')): ext.add(u.split('?')[0]);continue
            q=u.split('#')[0].split('?')[0]
            if q and not any(os.path.isfile(x) for x in('out'+q,'out'+q+'index.html')): bad.add((f,u))
            if '#' in u and u.split('#')[1]:
                tgt='out'+(q or '/'+os.path.relpath(f,'out').replace('index.html',''))+('index.html' if (q or '/').endswith('/') else '');tgt=tgt if os.path.isfile(tgt) else f
                if f'id="{u.split("#")[1]}"' not in open(tgt).read(): bad.add((f,u))
    print('links checked',n,'broken',list(bad)[:8]);print('outside',sorted(ext))
    ts={};
    for f in glob.glob('out/**/index.html',recursive=True):
        t=open(f).read();ts.setdefault(re.search('<title>(.*?)</title>',t)[1],[]).append(f);assert len(re.findall('<h1',t))==1,f
    print('duplicate titles',{k:v for k,v in ts.items() if len(v)>1})
    axe=open('node_modules/axe-core/axe.min.js').read()
    async with async_playwright() as p:
        b=await p.chromium.launch();c=await b.new_context(viewport={'width':1440,'height':900},reduced_motion='reduce');g=await c.new_page()
        for w in(1440,390):
            await g.set_viewport_size({'width':w,'height':900})
            for u in('/','/services/','/services/marketing/','/portfolio/','/portfolio/unbound/','/pricing/','/start/','/contact/','/faqs/','/terms-and-conditions/'):
                await g.goto(B+u);await g.wait_for_timeout(200);await g.evaluate(axe)
                v=await g.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+' x'+v.nodes.length+' '+v.nodes.slice(0,3).map(n=>n.target+' '+(n.any[0]?.message||'').slice(0,110)).join(' || ')))")
                if v: print(w,u,*v,sep='\n   ')
        # interactions
        await g.set_viewport_size({'width':390,'height':844});await g.goto(B+'/')
        await g.click('.nav .burger');await g.wait_for_timeout(400);print('menu open',await g.is_visible('.mm.show'));await g.screenshot(path='../shots/menu.png');await g.keyboard.press('Escape');await g.wait_for_timeout(400);print('menu closed',not await g.is_visible('.mm.show'))
        await g.set_viewport_size({'width':1440,'height':900});await g.goto(B+'/')
        await g.hover('.has-drop');await g.wait_for_timeout(400);print('dropdown',await g.is_visible('.drop.show'));await g.screenshot(path='../shots/drop.png')
        await g.locator('.shelf button').nth(1).scroll_into_view_if_needed();await g.locator('.shelf button').nth(1).click();await g.wait_for_timeout(500);print('dialog',await g.locator('.bookdlg h3').inner_text());await g.screenshot(path='../shots/dialog.png');await g.keyboard.press('Escape');print('dialog closed',not await g.is_visible('.bookdlg'))
        x=await g.evaluate("document.querySelector('.shelf').scrollLeft");await g.click('[aria-label="More books"]');await g.wait_for_timeout(500);print('carousel',x,'>',await g.evaluate("document.querySelector('.shelf').scrollLeft"))
        await g.locator('.calc label',has_text='Line editing').click();await g.locator('[aria-label="More copies"]').click();print('calc',(await g.locator('.calc-n').inner_text()).replace('\n',' '),unquote(await g.locator('.calc-r .btn').get_attribute('href'))[-150:])
        d=g.locator('.faqs details');await d.nth(3).locator('summary').click();print('faq exclusive',[await d.nth(i).get_attribute('open') is not None for i in range(4)])
        await g.goto('http://localhost:4100/start/?words=40000&size=5.5+%C3%97+8.5+in&copies=50&services=Copyediting%7CLine+editing%7CProofreading%7CCover+design%7CInterior+formatting');await g.wait_for_timeout(500);print('prefill',await g.locator('.pform .chips .on').all_inner_texts(),await g.input_value('#words'))
        await g.click('text=Send on WhatsApp');print('validation',await g.locator('.fe').all_inner_texts())
        await g.fill('#name','Test Author');await g.fill('#email','test@example.com')
        await g.evaluate("window.open=(u)=>{window.__u=u}");await g.click('text=Send on WhatsApp');print('whatsapp',unquote(await g.evaluate('window.__u')))
        await g.goto(B+'/portfolio/');await g.fill('[type=search]','kannak');print('search',await g.locator('.cat li').count());await g.fill('[type=search]','');await g.click('text=Self help');print('filter',await g.locator('.cat li').count())
        nc=await b.new_context(java_script_enabled=False,viewport={'width':1440,'height':900});q=await nc.new_page();await q.goto(B+'/');print('no JS: h1 visible',await q.is_visible('h1'),'hidden reveals',await q.evaluate('1') if False else await q.locator('.stage-t h3').is_visible())
        await b.close()
asyncio.run(main())
