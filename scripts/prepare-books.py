"""Builds data/books.json and /public/images/books from the original covers. Usage: python3 scripts/prepare-books.py ORIGINALS_DIR"""
import sys,json
from PIL import Image,ImageOps
I=sys.argv[1]+'/img/'
# slug,title,subtitle,author,genre,file,kind,description
F='flat';M='mockup'
B=[
('deeper-roots','Deeper Roots','Developing a lifelong spiritual capacity as a young believer','Winner Anigbogu, Ph.D.','Religion','m_2026_01_Front-cover-scaled.jpg',F,'Built on the parable of the wise builder, this guide helps young believers lay a spiritual foundation that holds through the storms of life.'),
('kannakanna','Kànnàkánnà','An epic faith based fiction','Omoyemi Adeayo','Fiction','m_2026_01_Kannakanna-front-cover.png',F,'In early 1900s Nigeria, a young Yoruba warrior chosen by prophecy leaves his village for an unknown land and has to decide where his destiny truly lies.'),
('interceding-with-love','Interceding with Love','A call to stand in the gap','Boamah Ayooluwa','Religion','m_2025_08_20250722_115803-scaled.jpg',F,'A guide to prophetic, Spirit led intercession for intercessors, ministry leaders and believers who want to go deeper in prayer.'),
('the-complete-woman','The Complete Woman','Navigating life against societal pressure','Bolade Ajimisogbe','Religion','m_2026_01_Front-page-Complete-Woman.jpg',F,'A faith filled book for women seeking purpose and balance in faith, family, career and identity, without compromise.'),
('unbound','Unbound','Prayers to break every chain and find your freedom','Boamah Ayooluwa','Religion','m_2026_01_Front-cover-.jpg',F,'Testimonies, strategic prayers and practical tools for overcoming fear, doubt and delay.'),
('time-to-rise','Time to Rise','','Boamah Ayooluwa','','m_2026_01_Front-cover-1.png',F,'An invitation to stop living on autopilot, told through real stories, biblical truth and practical guidance on finding purpose.'),
('my-improov-experience','My IMPROOV Experience','A 40 week journey through the Visionary Compass Accelerator Program','Janet Ayooluwa Adeyemo','Self help','m_2026_01_1-scaled.png',F,'A memoir of growth, resilience and visionary leadership drawn from a forty week journey.'),
('once-broken-never-the-same','Once Broken, Never the Same','Hope for the future','Sunday Okechi Egwuonwu','','m_2026_01_1001276649.jpg',F,''),
('a-doctors-guide-to-facing-failure',"A Doctor's Guide to Facing Failure",'','Hadassah','','m_2026_01_Front-cover-.png',F,''),
('the-voice-of-jacob','The Voice of Jacob and the Hand of Esau','Power against the spirit of deceptions and manipulations','Dr Ayobami Oladejo','','m_2026_01_Front-cover-1.jpg',F,''),
('be-like-water','Be Like Water','Cultivating patience, power and peace in a chaotic world','Usman Haruna','','p07_0.png',F,'Reflections and practical lessons on meeting life with the patience and quiet strength of water.'),
('still-i-rise','Still I Rise','Healing, hope and the courage to begin again','Usman Haruna','Self help','p08_0.jpg',F,'Lessons on healing, resilience and personal growth for anyone finding the strength to begin again.'),
('thin-line','Thin Line','Narrowness of life and the unending struggles','Usman A. Haruna','Self help','p06_0.png',F,"An exploration of life's fragile crossroads, and of the path forward that remains in the darkest moments."),
('the-foolishness-of-the-black-man','The Foolishness of the Black Man','A challenge to confront our self sabotage','Mike Effa','','p12_0.jpg',F,'A provocative work of nonfiction that challenges Black men to confront inherited mindsets and patterns of self sabotage.'),
('ashes-of-control','Ashes of Control','The Unseen Cage','Diyah Ashbourne','','p00_0.jpg',F,'A dark romance thriller novella about what comes after survival, and what two people owe each other once the cage is gone.'),
('the-quiet-truth','The Quiet Truth','','Major One','','p09_0.png',F,'Journalist Lila Maren reunites with a former lover, and a dangerous secret surfaces that someone is willing to silence them for.'),
('from-idea-to-income','From Idea to Income','Your book publishing blueprint','Penstribe Publishing House','','p13_0.png',F,'A publishing blueprint for first time and experienced authors who want to turn a book idea into several income streams.'),
('beyond-balance','Beyond Balance','','Marcus C. Isaiah','Self help','p33_1.jpg',F,'On bringing stability to every sphere of life and godliness.'),
('when-men-speak','When Men Speak','','Arinze Paschal Elemuo','Self help','p04_0.jpg',F,''),
('laughing-at-the-enemy','Laughing at the Enemy','','Paschal Arinze Elemuo','Self help','p01_0.jpg',F,'How humour, wit and satire can disarm hostility, heal wounds and build bridges between people.'),
('whispers-in-shadows','Whispers in Shadows','Unmasking the art of gossip concealment','Arinze Paschal Elemuo','Self help','p02_0.jpg',F,'A look at the hidden power of gossip and the damage it does to relationships and communities.'),
('the-solace-of-the-heart','The Solace of the Heart','','Paschal Arinze Elemuo','Self help','p03_0.jpg',F,'Reflections on pain, loss and meaning, and on the healing found in love, forgiveness and inner peace.'),
('light-in-the-dark','Light in the Dark','Breaking free from sin and living daily in grace','Olamide Olukayode','Religion','p16_0.png',M,'A call to honesty, daily discipline and a deeper walk with God.'),
('dear-best-eens','Dear Best-eens','A heartfelt letter to every teenager','Boluwatifekori Olajide','Young adult','p19_0.png',M,'Letters offering faith based guidance to teenagers working through identity, pressure and purpose.'),
('faith-facts-and-future','Faith, Facts and Future',"A teen's guide to knowledge",'Compiled by Reuben Olowojoba','Religion','p20_0.png',M,'Seven authors tackle the questions that shape a generation of teenagers.'),
('destiny-malpractice','Destiny Malpractice','','Ibukun Afolabi','Self help','p21_0.png',M,'A startling parable, real anecdotes and practical exercises on confronting fear and waking dormant potential.'),
('but-no-one-understands','But No One Understands','','Adesegun Oluwatoyin Adetola','Young adult','p22_0.png',M,'A practical guide for teenage girls and the mothers raising them, covering puberty, peer pressure and self esteem.'),
('you-worth-more','You Worth More','','Adegoke Similoluwa Rosemary','Religion','p23_0.png',M,'For readers who struggle with their seeming weaknesses and believe they have no good to offer.'),
('gratitude-stretch','Gratitude Stretch','21 days of cultivating a grateful heart','Tolulope I. Adetunji','Religion','p24_0.png',M,'A 21 day devotional rooted in Scripture, made to deepen worship and shift perspective.'),
('from-ordinary-to-extraordinary','From Ordinary to Extraordinary','','Olajide Tolulope','Self help','p25_0.png',M,'A clear, practical guide to academic excellence for students who feel stuck.'),
('lively-childbirth','Lively Childbirth','','Joy Msulsuhiima Solomon-Nwachi','Self help','p26_0.png',M,'Scriptures, prayers and personal experience offering comfort to women trusting God for a child or facing a difficult pregnancy.'),
('finding-god-early','Finding God Early',"A teenager's guide to knowing God",'Ifeoluwa Taiwo Ajayi','Young adult','p27_0.jpg',M,'A guide for young people building a personal faith in their early years.'),
('911-no-let-emotions-run-you-street','911','No let emotions run you street','Faith Dare','Romance','p28_0.png',M,'Written in Nigerian Pidgin: how to take charge of your emotions, in love and in life.'),
('you-too-can-hear-god','You Too Can Hear God','A guide to an intimate relationship','Reuben Olowojoba','Religion','p29_0.png',M,'Biblical and personal insight into the ways God reveals and speaks his mind to his people.'),
('the-visibility-guide','The Visibility Guide','For voice over artists','Akinremi Fiyinfoluwa','Professional','p31_0.png',M,'A practical guide for voice over artists on personal branding, content and winning paid work.'),
('identifying-the-real-you','Identifying the Real You','A book on purpose and self discovery','Boluwatife Akinmuyiwa','Self help','p32_0.jpg',M,'Why it matters to discover yourself and your purpose early in life, and how to begin.'),
('girlmatics','Girlmatics',"Codes to exploring and enjoying girls' world",'Faith Oluleye','Self help','p35_0.png',M,'A confident reply to the idea that all girls are the same.'),
('beyond-the-surface','Beyond the Surface','A guide to discussing sex in courtship','Faith Dare','Romance','p36_0.png',M,'More than thirty questions to help couples preparing for marriage hold a necessary conversation.'),
('transgenerational-blessings','Transgenerational Blessings',"Releasing God's blessings across generations",'Segun Feranmi Adebayo','Religion','p37_0.png',M,'How divine favour travels across time, borders and generations, drawn from biblical principles.'),
('who-do-men-say-i-am','Who Do Men Say I Am?','','Abiodun Ogunsola','','p38_0.png',M,"On answering life's deep spiritual questions, and what those answers prepare you for."),
('the-unveiling','The Unveiling','Compendium of voices within','Abiodun Ogunsola','','p39_0.png',M,'Insights into human nature, growth and the path to success, for readers going deeper in faith.'),
('secrets-to-discovering-your-place-in-life','Secrets to Discovering Your Place in Life','','Abiodun Ogunsola','Religion','p40_0.png',M,'Everyone has a role to play. This book is about finding yours.'),
('the-way-to-the-north','The Way to the North','','Abiodun Ogunsola','Religion','p41_0.png',M,'A God given pattern for the journey to the top in life.'),
('before-you-give','Before You Give','','Uduak Saturday','Religion','p42_0.png',M,'The purpose, principles and impact of giving, seen as a spiritual practice.'),
('do-it-afraid-how','Do It Afraid! How?','6 proven strategies for your visions, goals and dreams when you are afraid','Abiodun Ogunsola','Self help','p43_0.png',M,'Six practical strategies for acting on your goals while the fear is still there.'),
('family-issues','Family Issues','','Jeremiah Ugochukwu Iduma (Ezigbo)','Self help','p05_0.jpeg',M,'How generational patterns and unspoken expectations shape us, and how to set healthier boundaries.'),
('the-holy-spirit-in-you','The Holy Spirit in You','Volume 1','','Religion','p18_0.jpg',M,'An expository guide to understanding the person of the Holy Spirit in the believer.'),
]
out=[]
for i,(s,t,st,a,g,f,k,d) in enumerate(B):
    im=Image.open(I+f).convert('RGB')
    if f=='p33_1.jpg':
        import PIL.ImageOps as o
        bb=o.invert(im.convert('L')).point(lambda x:255 if x>40 else 0).crop((0,30,im.width,im.height)).getbbox();im=im.crop((bb[0]+6,bb[1]+36,bb[2]-6,bb[3]+24))
    tw=760 if i<10 else 620
    if im.width>tw: im=im.resize((tw,round(im.height*tw/im.width)),Image.LANCZOS)
    im.save(f'public/images/books/{s}.webp',quality=84,method=6)
    sm=im.resize((360,round(im.height*360/im.width)),Image.LANCZOS) if im.width>360 else im
    sm.save(f'public/images/books/{s}-sm.webp',quality=80,method=6)
    # spine tint sampled from the cover's own left edge
    c=im.crop((2,0,14,im.height)).resize((1,1),Image.BOX).getpixel((0,0));c=tuple(int(v*.72) for v in c)
    out.append(dict(slug=s,title=t,subtitle=st,author=a,genre=g,description=d,kind=k,w=im.width,h=im.height,spine='#%02x%02x%02x'%c,featured=i<10))
json.dump(out,open('data/books.json','w'),ensure_ascii=False,indent=1);print(len(out))
