"""Rebuilds /public/images from the downloaded originals. Usage: python3 scripts/prepare-images.py ORIGINALS_DIR PHOTOS_DIR"""
import sys,glob,os
from PIL import Image,ImageFilter,ImageOps,ImageEnhance
R,G=sys.argv[1],sorted(glob.glob(sys.argv[2]+'/mcp-Vercel*'))
O='public/images/'
def save(im,p,w=None,q=80):
    if w and im.width>w: im=im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
    im.save(O+p+'.webp',quality=q,method=6)
hero,cta,consult,stage,arch,clouds,ped,printer,writer=[Image.open(f).convert('RGB') for f in G]
# hero: extend the plain sky up and to the left so the author stands on the right with room for type
W,H=hero.size;L,T=520,190
c=Image.new('RGB',(W+L,H+T))
c.paste(hero.crop((0,0,W,60)).filter(ImageFilter.GaussianBlur(20)).resize((W,T+4)),(L,0));c.paste(hero,(L,T))
strip=c.crop((L,0,L+260,H+T));c.paste(ImageOps.mirror(strip).resize((L,H+T),Image.LANCZOS).filter(ImageFilter.GaussianBlur(14)),(0,0))
for x0 in (L,):
    b=c.crop((x0-60,0,x0+60,H+T)).filter(ImageFilter.GaussianBlur(18));m=Image.linear_gradient('L').rotate(90).resize((60,H+T));mm=Image.new('L',(120,H+T));mm.paste(ImageOps.mirror(m),(0,0));mm.paste(m,(60,0))
    if mm.getpixel((60,5))<128: mm=ImageOps.invert(mm)
    c.paste(b,(x0-60,0),mm)
# melt the join where the sky was extended upwards
band=c.crop((0,T-110,W+L,T+110)).resize((40,22),Image.BOX).resize((W+L,220),Image.BICUBIC);m=Image.new('L',(1,220));[m.putpixel((0,y),int(255*max(0,1-abs(y-110)/110)**.7)) for y in range(220)]
c.paste(band,(0,T-110),m.resize((W+L,220)))
save(c,'hero/hero-author',2440,82);save(c,'hero/hero-author-1440',1440,80)
save(hero.crop((980,40,1900,1088)),'hero/hero-author-mobile',900,80)
save(cta,'backgrounds/closing-author',1920,80);save(cta.crop((960,40,1800,1088)),'backgrounds/closing-author-mobile',800,78)
save(consult,'services/consultation',1500,80)
save(stage,'services/book-stage',1920,82)
save(arch,'backgrounds/reading-room',1920,78)
save(clouds,'backgrounds/pages-sky',1920,78)
# bring the dusk sky onto the brand navy: pull saturation out of the blues only
px=ped.convert('HSV');h,s,v=px.split()
mask=h.point(lambda x:255 if 140<=x<=190 else 0).filter(ImageFilter.GaussianBlur(12))
cool=Image.merge('HSV',(h.point(lambda x:158),s.point(lambda x:int(x*.66)),v.point(lambda x:int(x*.82)))).convert('RGB')
ped=Image.composite(cool,ped,mask);save(ped,'backgrounds/pedestal',1200,80)
# remove a stray mark on the apron shirt
patch=printer.crop((955,600,1015,645)).resize((66,44));m=Image.new('L',(66,44),0);m.paste(255,(8,6,58,38));m=m.filter(ImageFilter.GaussianBlur(5));printer.paste(patch,(925,645),m)
save(printer,'services/print-workshop',1000,78);save(writer,'services/writer-at-desk',1000,78)
# logo, trimmed
lg=Image.open(R+'/img/m_2025_05_cropped-penstribe-pubcc1-scaled-1.png').convert('RGBA');print('alpha',lg.getchannel('A').getextrema())
bg=Image.new('RGB',lg.size,'white');bg.paste(lg,mask=lg.getchannel('A'));bb=ImageOps.invert(bg.convert('L')).point(lambda x:255 if x>16 else 0).getbbox();print(bb)
if lg.getchannel('A').getextrema()[0]==255: # opaque white backing: turn white into transparency, colours untouched
    import numpy as np
    a=np.asarray(bg).astype(float);al=(255-a.min(2))/255;al=np.clip(al*1.0,0,1);rgb=np.where(al[...,None]>0,(a-255*(1-al[...,None]))/np.maximum(al[...,None],1e-3),0)
    lg=Image.fromarray(np.dstack([np.clip(rgb,0,255),al*255]).astype('uint8'),'RGBA')
lg=lg.crop(bb);lg.thumbnail((720,720));lg.save(O+'brand/penstribe-logo.png');lg.save(O+'brand/penstribe-logo.webp',lossless=True);print(lg.size)

# sharing image
og=c.crop((c.width-2100,c.height-1102,c.width,c.height)).resize((1200,630),Image.LANCZOS);pl=Image.new('RGBA',(330,176),'white');l2=lg.copy();l2.thumbnail((280,140));pl.paste(l2,((330-l2.width)//2,(176-l2.height)//2),l2);og.paste(pl.convert('RGB'),(70,70))
from PIL import ImageDraw,ImageFont
import urllib.request
d=ImageDraw.Draw(og)
try: ft=ImageFont.truetype(os.environ.get('OG_FONT','/tmp/aspekta.ttf'),66);ft.set_variation_by_axes([500])
except Exception as e: print('og font',e);ft=ImageFont.load_default(60)
for i,t in enumerate(['Your story','deserves to be','published.']): d.text((70,330+i*70),t,font=ft,fill='white')
og.save(O+'og.jpg',quality=86)
