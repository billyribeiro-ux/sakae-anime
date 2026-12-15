from fair import *
def ray(n,s,x=0,y=0,a=360):return turn(n,s,x,y,a)
def line(d,c='@i',width=4,extra=''):return path(d,'none',c,width,extra)
def poles(n=16,c='@b',dx=62):return rows(n,rect(-450,-340,dx//2,713,0,c),dx,0)
def rings(n=17,c='@i',width=3,b=16):
 return loop(n,'<circle r={18+j*'+str(b)+'} stroke="'+c+'" stroke-width="'+str(width)+'" fill="none"/>')
def dust(n=51,c='@i'):
 return loop(n,'<circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="'+c+'"/>')
def mountain(c='@b'):return path('M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z',c)
def wave(c='@a',y=45,n=9):return rows(n,group(line('M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0',c,9),f'transform="translate(0 {y})"'),0,31)
def waves(c='@a'):return path('M-524 106Q-411 39 -281 105T-24 105T244 105T513 105V410H-524Z',c)
def skyline(c='@i'):
 return loop(18,'<rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="'+c+'"/>')
def bundle(c='@i'):return rows(14,line('M-474 -141C-190 -432 128 154 487 -161',c,12),0,29)
def sun(c='@a',x=-54,y=-71,r=134):return dot(x,y,r,c)
def bars(c='@b',n=15):return rows(n,rect(-456,-281,914,22,0,c),0,39)
def translate(s,x,y):return group(s,f'transform="translate({x} {y})"')
def petal(c='@a',count=14):return ray(count,oval(0,-124,48,128,c,'@p',4))
def shine(c='@a'):return ray(23,path('M-9 -264L8 -264L3 -97Z',c))+dot(0,0,87,c)
def halo(n,p,c='@i',width=4):return ray(n,oval(0,0,p,57,'none',c,width))
def swatch(i,s):return palette(i%10,(i//10+s)%4)
def pair(n):
 return ['translateX(48px)','rotate(-19deg)','translate(-15px,47px) scale(.81)','translate(33px,-28px)','scale(1.3)','rotate(31deg) skewX(7deg)','scaleX(.73)','translateY(-61px)','skewX(-16deg)','rotate(66deg)'][n%10]
def stage(n):
 return ['linear-gradient(40deg,@b 22%,transparent 22%)','radial-gradient(ellipse,@b,transparent 71%)','repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,@i 17%,transparent) 33px 34px)','linear-gradient(153deg,@b 27%,transparent 27%)','radial-gradient(@b 1px,transparent 1px) 0 0/17px 17px','linear-gradient(19deg,@b,transparent 47%)','repeating-radial-gradient(ellipse,transparent 0 27px,color-mix(in oklch,@i 21%,transparent) 27px 28px)','linear-gradient(90deg,transparent 50%,color-mix(in oklch,@a 21%,transparent) 50%)','linear-gradient(143deg,@b,transparent 54%)','radial-gradient(ellipse at top,@b,transparent 58%)'][n%10]
def transform(s):return flex(s,'tide')
def saveScene(dep,n,w,title,question,explain,s,libs=[]):
 body=code(s.replace('@property','PROPERTY').replace('@supports','SUPPORTS')).replace('PROPERTY','@property').replace('SUPPORTS','@supports')
 save(dep,n,w,title,title+' Zenith Fold',question,explain,body,libs)

def theme_for(w,seed,hexes=''):
 if hexes:return palette(w,seed,hexes)
 basecode=palette(w,seed)
 def shift(m):
    h,s,l=[float(v)for v in m.groups()]
    angle=(seed*107%78)-39
    return 'oklch(%.1f%% %.3f %.1f)'%(min(97,max(11,h+(seed*13%11-5))), min(.29,s*(.9+(seed%5)*.09)),(l+angle)%360)
 return re.sub(r'oklch\((\d+.\d+)% (\d+.\d+) (\d+.\d+)\)',shift,basecode)
def idcode(group,n):
 dep,k,w=lookup(group,n)
 return 'C'+str(dep)+'x'+str(1101+k)
def word(s,x=0,y=48,size=121,width=512,c='@i',stroke='@p',sw=6,ang=0):
 return letters(s,x,y,width,size,c,stroke,sw,ang)
def lettered(n,txt,config,tint='@i',stroke='@p'):
 return ''.join(flex(word(ch,x,y,sz,wide,tint,stroke,6,rot),'ink')for ch,(x,y,sz,wide,rot)in zip(txt,config))
def colsize(word):
 return min(4.8,36/max(map(len,word.split())))
def rose(k=9,c='@a'):return burst(0,0,242,111,k,c)
def repeat(n,item,transform):
 return loop(n,group(item,"transform={"+transform+"}"))
def hand(n):return ['@i','@c','@a','@b'][n%4]

