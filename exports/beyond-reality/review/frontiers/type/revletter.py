from patch import *
from atlas import *
def change(i,bg,sil,swivel,compress,frame,overlay='',top='',gap=''):
 s=f'''  figure{{background:{bg};{frame}}}svg{{rotate:{swivel}deg;scale:{compress}}}
 @media(max-width:939px){{main{{grid-template-areas:"title button" "sheet sheet" "line line"}}{gap}}}
 @media(min-width:940px){{{top}}}'''
 def fix(src):return src.replace('preserveAspectRatio="none">','preserveAspectRatio="none">\n      '+code(sil)).replace('</svg>',code(overlay)+'</svg>')
 tweak(1,100+i,s,fix)
wide='main{grid-template-areas:"sheet title" "sheet button" "sheet line";grid-template-columns:68fr 32fr;grid-template-rows:30fr 20fr 50fr}'
side='main{grid-template-areas:"title sheet" "line sheet" "button sheet";grid-template-columns:27fr 73fr;grid-template-rows:auto 1fr auto}'
long='main{grid-template-areas:"title line button" "sheet sheet sheet";grid-template-columns:28fr 49fr 23fr;grid-template-rows:auto 1fr}'
change(1,'@c',poles(7,'@p',154),8,.89,'border-radius:0 0 35% 0',gap='figure{border-radius:45%}')
change(2,'linear-gradient(22deg,@p 43%,@a 43%)',dust(99,'@b')+rect(-324,-149,649,313,99,'@p'),-13,.89,'border-radius:0 35% 0 35%',top=wide,gap='figure{border-radius:50%}svg{scale:.86 .49}')
change(3,'repeating-conic-gradient(@p 0 12deg,@b 12deg 21deg)',sun('@c',9,0,205),5,.8,'',gap='figure{clip-path:polygon(0 0,100% 11%,100% 90%,0 100%)}')
change(4,'@b',bars('@p',17),12,.81,'border-radius:14rem 0 14rem 0',top=long,gap='figure{border-radius:0}svg{rotate:90deg;scale:1.43 .55}')
change(5,'radial-gradient(ellipse,@p 42%,@a 43%)',mountain('@a'),-14,.84,'',top=side)
change(8,'linear-gradient(66deg,@b,@a)',ray(19,path('M1 0L-41 -524L39 -514Z','@p')),15,.74,'border-radius:1rem',top=long,gap='figure{border-radius:14rem 14rem 0 0}svg{scale:.92 .62}')
change(9,'@p',dot(0,0,239,'@p'),-17,.8,'border:9px double @i;clip-path:polygon(0 23%,100% 0,100% 74%,0 100%)',top=wide,gap='svg{scale:.73 .52}figure{background:repeating-radial-gradient(circle,@p 0 36px,@b 36px 39px)}')
change(13,'radial-gradient(circle,@b 34%,@p 34%)',dust(111,'@i')+ray(6,path('M15 -28L-32 -301L34 -378Z','@a')),-6,.76,'border:2px solid @b',top=side,gap='figure{background:repeating-linear-gradient(35deg,@b 0 16px,@p 16px 42px);border-radius:50%}')
change(14,'@p',bars('@a',16),10,.74,'border-radius:50% 50% 0 0',top=long)
change(15,'radial-gradient(ellipse at 10% 20%,@b,transparent 62%)',sun('@b',-116,-103,183)+dust(81,'@i'),-12,.85,'border-bottom:19px solid @b',top=wide,gap='figure{background:@c;border-radius:50% 0}')
change(16,'linear-gradient(35deg,@a 28%,transparent 28%)',rows(8,oval(0,0,151,234,'none','@i',6),29,-9),-19,.8,'',top=side,gap='figure{background:repeating-linear-gradient(120deg,@b 0 45px,@p 45px 81px);clip-path:polygon(0 10%,100% 0,100% 100%,0 87%)}')
change(20,'@i',halo(27,279,'@b',16),19,.81,'border-radius:50%',top=long,gap='figure{background:repeating-linear-gradient(19deg,@b 0 56px,@i 56px 91px);border-radius:0 50%}svg{scale:.68}')
change(21,'linear-gradient(118deg,@b 11%,@c 11% 68%,@b 68%)',bundle('@p'),7,.84,'border:8px solid @b',top=long,gap='figure{border-radius:9rem 9rem 0 0}')

