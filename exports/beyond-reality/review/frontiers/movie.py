from PIL import Image,ImageDraw,ImageColor
from math import pi,cos,sin,floor,sqrt
from pathlib import Path
import sys,subprocess,random,concurrent.futures
tau=pi*2
movies=[
('Afterglow','A funicular crosses the last light on the ridge.','171532 463886 ca567a f79853 fff1aa'),
('Pelagic','A pod of whales surfaces beneath rolling waves.','041932 175682 1195a4 70d2bf f9edbe'),
('North star','A beacon sweeps the island at midnight.','0c1330 244b73 2c8b96 f45e44 ffe49d'),
('Golden city','Windows wake as an elevated train passes.','191337 342958 7b4770 f47137 ffcb61'),
('Crane lake','A flock of cranes flies over a red lake.','28151c 792735 ea4233 f4b66b fff1ca'),
('Slow burn','The crater sends out a shower of sparks.','170e26 512452 a42b46 fa5631 ffe088'),
('Kites','Two paper kites meet above the hills.','15314b 0e8387 72c4b2 f06f41 fff6c2'),
('Rain check','Umbrellas pass each other on a wet evening.','100a25 3e3c85 1695b5 fd4f68 ffee86'),
('Eastbound','A little red ferry threads a chain of islands.','142345 286198 61c1c6 e8402c fff1cc'),
('Moon walk','A rover crosses the shadow of a giant planet.','110e21 362d50 93648a ef8559 f9d692'),
('Wildflower','A field of poppies sways in a warm gust.','162b24 2a6945 8fa838 f24927 fff296'),
('Storm glass','A mountaintop observatory turns beneath the northern lights.','0b1325 293467 108791 5ce3a9 fff1bc'),
('Beacon hill','A water tower casts a slow shadow over the fields.','281c35 784454 ca6e42 e6a65c fff0cb'),
('Blue winter','Snow settles around a cabin in a fir forest.','111a37 254771 527fa0 fc9848 f5f6d6'),
('Big wheel','The fairground lights turn above the pier.','150e30 49217a c73f8b ff7949 fdeaa9'),
('Midnight run','A red car follows an empty elevated road.','12172b 383161 3657ab e84527 fde6a9'),
('Morning tide','Surfers ride three bands of teal water.','092b49 0d7788 39bca6 f8a865 fff8d4'),
('Orchard','A ripe pear falls through a canopy of leaves.','1d2921 325a37 7c9738 eac032 fdebb1'),
('Hazy days','A biplane loops over a cotton cloud bank.','243e66 2466a7 8bc7df f14526 fff7d9'),
('Jade pool','Orange fish circle beneath a cluster of lily pads.','091f28 0c5553 529448 fc6122 fbe386'),
('Pyramids','A caravan crosses the sand between two pyramids.','361f31 883c2d ce7025 f8b240 fff29c'),
('Upstream','Red salmon jump through a cascading river.','081825 114969 61afc3 f6412b fef6d4'),
('Warp gate','A silver ship slips between turning rings.','0a1031 341a7c 485df6 ff5796 fff6c4'),
('Summer bell','Wind bells stir over a sunny veranda.','392338 98394e e6542b ffbb41 fff1c3'),
('Quiet dune','A pair of wind turbines turns above the coast.','102344 0e5964 5fae93 ec9541 faf0d8')]
def frame(i,f):
 p=[ImageColor.getrgb('#'+k) for k in movies[i][2].split()]
 rng=random.Random(179*i+510)
 R=rng.random
 t=f*tau
 N=960
 im=Image.new('RGB',(N,N));D=ImageDraw.Draw(im);scale=N/600
 def col(c):return p[c] if type(c)==int else c
 def mix(a,b,u):return tuple(round(x*(1-u)+y*u) for x,y in zip(col(a),col(b)))
 def poly(c,pts):D.polygon([(round(x*scale),round(y*scale)) for x,y in pts],fill=col(c))
 def path(c,w,pts):D.line([(round(x*scale),round(y*scale)) for x,y in pts],fill=col(c),width=max(1,round(scale*w)),joint='curve')
 def oval(c,x,y,a,b=None):
    if b==None:b=a
    D.ellipse([(x-a)*scale,(y-b)*scale,(x+a)*scale,(y+b)*scale],fill=col(c))
 def box(c,x,y,w,h):D.rectangle((x*scale,y*scale,(x+w)*scale,(y+h)*scale),fill=col(c))
 def field(c,y,fn):
    poly(c,[(0,610)]+[(x,y+fn(x)) for x in range(-2,605,3)]+[(604,610)])
 def stars(count=78):
    for j in range(count):oval(4,R()*600,R()*520,.7+1.2*abs(cos(2*t+j)))
 def peaks(colors,h):
    for j,c in enumerate(colors):field(c,h+56*j,lambda x:35*sin(x*.011+j*5+.51*sin(t)) + 29*abs(sin(x*.025+t*.077*sin(t)/max(t,.01)+j)) + 27*sin(x*.004*3+j))
 def sun(x,y,r):oval(4,x+19*sin(t),y-14*cos(t),r)
 def waves(colors,y,amp):
    for j,c in enumerate(colors):field(c,y+j*49,lambda x:amp*(sin(x*.021+j-t)+.34*sin(x*.055+j*3-2*t)))
 def city(y):
    for n in range(2):
        for j in range(22):
            x=j*32+R()*11-25
            h=R()*157+58
            box(1-n,x,y+n*105-h,32,h+455)
            for m in range(2):
                for l in range(int(h/25)):
                    if R()>.59:box(4 if sin(t*2+l+j)>.3 else 3,x+5+m*13,y+n*105-h+12+l*23,6,9)
 def bird(c,x,y,l,phase):
    for k in [-1,1]:
        a=cos(t*4+phase)*l*.58
        poly(c,[(x,y),(x+k*.4*l,y-.24*l-a*.4),(x+k*l,y-a),(x+k*.43*l,y-.11*l-a*.15),(x,y+.09*l)])
 def fish(c,x,y,l,h):
    def pt(a,b):return x+l*(a*cos(h)-b*sin(h)),y+l*(a*sin(h)+b*cos(h))
    poly(c,[pt(-.63,.34),pt(-.63,-.34),pt(-.12,.0)])
    poly(c,[pt(.47*cos(a*tau/32),.218*sin(a*tau/32)) for a in range(32)])
    oval(0,*pt(.29,-.055),l*.034)
 sky=(1,3) if i in [0,3,5,12,20,23] else (0,2) if i in [11,2,7,9,13,14,15,21,22] else (2,4)
 for y in range(0,600,2):box(mix(*sky,min(1,y/464)),0,y,600,3)
 if i==0:
    sun(399,235,128);peaks([2,1,0],306)
    path(0,5,[(0,88),(600,238)])
    for j in [0,1]:
        x=(f*870+435*j)%870-150;y=88+.25*x
        path(0,9,[(x,y),(x,y+40)])
        box(3,x-60,y+35,120,91);box(0,x-63,y+35,126,10)
        for k in range(3):box(0,x-53+37*k,y+50,32,39)
        box(1,x-57,y+103,114,19)
 if i==1:
    sun(213,158,113);waves([2,1,0],325,22)
    for j in range(3):
        x=250+114*j+68*sin(t+j);y=331-j*13+31*cos(t+j)
        oval(0,x,y,107-j*15,54-j*6);oval(4,x+73-j*15,y-10,4)
        poly(0,[(x-74,y),(x-159,y-78+18*sin(t*2+j)),(x-75,y-45)])
    waves([1,2,1,0,1],355,28)
 if i==2:
    stars();sun(438,102,52)
    peaks([1,0],383)
    poly(4,[(197,204),(246,204),(268,425),(173,425)])
    for y in [237,320]:box(3,191-(y-231)*.11,y,62+(y-231)*.21,32)
    box(0,181,160,79,48);poly(3,[(163,162),(220,114),(276,162)])
    x=220+631*cos(t);poly(mix(2,4,.44),[(220,180),(x,36),(x,296)])
    oval(4,220,180,13);waves([0,1,0],477,14)
 if i==3:
    sun(188,230,126);city(395);box(0,0,455,610,31)
    for j in range(4):
        x=(f*756+189*j)%756-189
        box(3,x,396,182,56);box(4,x,398,182,6)
        for k in range(7):box(0,x+7+k*25,410,18,25)
 if i==4:
    sun(311,268,158);peaks([3,1,2],344)
    for j in range(11):bird(0,75+R()*460+35*sin(t),135+R()*198+28*cos(t*2+j),18+R()*43,j)
    waves([1,0],493,12)
 if i==5:
    stars();oval(3,300,291,141);oval(4,300,291,88)
    for j in range(188):
        h=(R()+f*2)%1
        oval(4 if j%4 else 3,300+h*(R()-.5)*617,337-(144+642*R())*h*(1-h)+179*h*h,1+R()*4)
    poly(0,[(0,535),(225,300),(370,300),(600,501),(600,600),(0,600)])
    for j in range(7):
        path(3,6,[(227+j*23+17*sin(k*.57+t+j)+(j-3)*k*1.5,300+k*12) for k in range(26)])
 if i==6:
    sun(188,178,83);peaks([2,1,0],379)
    for j in [0,1]:
        x=215+154*j+61*cos(t+j);y=227+61*sin(t+j*2)
        path(0,2,[(x+24*sin(t*2+k*.27),y+54+k*6) for k in range(52)])
        poly(3,[(x,y-79),(x+62,y-19),(x,y+91),(x-62,y-19)])
        poly(0,[(x,y-79),(x-62,y-19),(x,y+91)])
        path(4,3,[(x-62,y-19),(x+62,y-19)])
 if i==7:
    city(355)
    for j in range(4):
        x=(f*800+200*j)%800-100;y=366+36*sin(j+t)
        path(4,4,[(x,y),(x,y+136)])
        oval([2,3,4,1][j],x,y,103,90)
        box(0,x-104,y,208,87)
    for j in range(196):
        x=R()*640;y=(R()*646+f*1292)%646-32
        path(2,1,[(x,y),(x-6,y+19)])
 if i==8:
    sun(378,174,95);peaks([2,1],238);waves([1,2],345,11)
    x=300+114*sin(t);y=394+9*cos(3*t)
    poly(3,[(x-150,y-40),(x+160,y-40),(x+116,y+25),(x-118,y+25)])
    box(4,x-86,y-96,171,55);box(0,x-40,y-143,38,47)
    for j in range(5):box(0,x-71+j*30,y-81,21,22)
    waves([1,2,1,0],397,13)
 if i==9:
    stars();sun(244,224,149)
    path(2,26,[(31,168),(466,261)])
    peaks([2,1],316)
    field(0,488,lambda x:32*sin(t+x*.019))
    y=459+32*sin(t+300*.019)
    box(4,212,y-62,174,66)
    path(4,6,[(327,y-45),(348,y-131)])
    oval(3,350,y-136,15)
    for j in range(3):
        x=226+j*73;oval(0,x,y+4,31);oval(3,x,y+4,17);path(1,6,[(x+18*cos(5*t),y+4+18*sin(5*t)),(x-18*cos(5*t),y+4-18*sin(5*t))])
 if i==10:
    sun(188,162,92);peaks([1,2,0],294)
    for j in range(84):
        a=R()*650-25;b=190+j*4.4+R()*55
        u=29*sin(t+a*.021)+9*sin(2*t+j)
        path(0,2+j/27,[(a,670),(a+u*.23,(b+670)/2),(a+u,b)])
        for k in range(5):oval(3,a+u+(5+j*.19)*cos(k*1.257),b+(6+j*.19)*sin(k*1.257),6+j*.22)
        oval(0,a+u,b,3+j*.065)
 if i==11:
    stars(150)
    for j in range(160):
        x=j*4-20
        y=118+73*cos(t+.013*x)+39*sin(x*.018-t)
        h=107+55*cos(x*.04+t)
        for l in range(8):
            path(mix(3,1,.08+.12*l),4,[(x+l*5,y-h*l/8),(x+l*5+5,y-h*(l+1)/8)])
    peaks([1,0],336)
    poly(0,[(0,572),(244,352),(387,354),(630,612),(0,625)])
    poly(1,[(50,611),(351,353),(570,553),(422,523),(490,612)])
    oval(4,312,307,88)
    oval(3,321,307,79,88)
    oval(1,337,307,63,88)
    x=310+39*cos(t)
    box(0,221,302,182,62)
    box(3,223,307,178,5)
    box(4,246,330,27,14);box(4,282,330,12,14)
    path(0,29,[(x,307),(x+27,241),(x+56,201)])
    path(4,7,[(x+46,194),(x+68,210)])
    for j in range(57):
        x=R()*600;y=(R()*600+f*600)%600
        oval(4,x,y,1.4+R()*2)
 if i==12:
    sun(391,193,115);peaks([2,1],282)
    for j in range(3):
        x=196+95*j;path(0,12,[(x,229),(x+(j-1)*33,516)])
    path(0,10,[(186,262),(403,461),(179,469),(397,287)])
    box(1,155,123,268,163);box(2,174,133,148,149);box(3,192,133,62,149)
    poly(0,[(133,134),(295,49),(450,134)])
    field(0,484,lambda x:19*cos(.01*x+t))
    for j in range(5):bird(0,100+j*73,180+31*sin(t+j),14,t+j)
 if i==13:
    sun(401,173,77);peaks([1,2],252);waves([4],440,12)
    for j in range(32):
        x=R()*613;h=R()*193+73
        poly(0,[(x-44,456),(x,451-h),(x+44,456)])
    box(1,211,304,201,159)
    poly(0,[(142,324),(307,171),(465,324)])
    box(3,245,358,55,67);box(3,340,358,35,103)
    for j in range(250):oval(4,R()*600+11*sin(t+j),(R()*600+f*600)%600,R()*3+1)
 if i==14:
    stars();city(507)
    path(0,22,[(202,563),(300,257),(411,567)])
    for r in [203,187,119,52]:D.ellipse(((300-r)*scale,(271-r)*scale,(300+r)*scale,(271+r)*scale),outline=col(3),width=4)
    for j in range(16):
        h=j*tau/16+t*.785398/tau
        x=300+203*cos(h);y=271+203*sin(h)
        path(3,3,[(300,271),(x,y)])
        oval(4,x,y,8);box(2+j%2,x-18,y+9,36,29);box(4,x-12,y+14,24,12)
    oval(4,300,271,38);oval(2,300,271,21)
 if i==15:
    sun(413,177,98);city(313)
    box(1,0,431,600,169)
    for j in range(4):box(4,(j*183-f*732)%732-123,468,107,7)
    x=284+53*sin(t)
    poly(3,[(x-161,425),(x-145,360),(x-104,349),(x-67,288),(x+39,288),(x+95,352),(x+164,373),(x+168,425)])
    poly(0,[(x-79,351),(x-59,301),(x+26,301),(x+69,351)])
    for u in [x-103,x+103]:
        oval(0,u,423,41);oval(2,u,423,24)
        path(4,5,[(u+19*cos(-6*t),423+19*sin(-6*t)),(u-19*cos(-6*t),423-19*sin(-6*t))])
 if i==16:
    sun(423,152,99);peaks([2],277)
    for j in range(3):
        y=315+83*j
        field(1 if j%2 else 2,y,lambda x:44*sin(t+x*.017+j))
        path(4,7,[(x,y+44*sin(t+x*.017+j)) for x in range(0,605,3)])
        x=151+j*142+76*sin(t*2+j);y+=44*sin(t+x*.017+j)
        oval(3,x,y,68,9);oval(0,x-13,y-68,11)
        path(0,11,[(x-6,y-59),(x+12,y-32),(x-18,y-9)])
        path(0,8,[(x-41,y-28),(x-6,y-52),(x+33,y-51)])
 if i==17:
    for j in range(102):
        x=R()*628;y=R()*327-70
        oval(j%3,x+19*sin(t+x),y,R()*49+16,R()*42+17)
    for j in range(3):
        phase=(f+j/3)%1;x=156+j*148+21*sin(t+j);y=961*phase**2-143
        oval(3,x,y,53,60);oval(3,x,y-47,32,47);path(0,7,[(x,y-80),(x-13,y-118)])
        oval(1,x+19,y-95,26,12)
    field(0,523,lambda x:51*sin(x*.016+t))
 if i==18:
    for j in range(23):
        x=R()*600;y=478+65*cos(j+t)
        oval(4,x,y,85,85)
    path(4,8,[(300+177*cos(t-.01*j),255+156*sin(t-.01*j)) for j in range(337)])
    x=300+177*cos(t);y=255+156*sin(t)
    def jet(u,v):return x-u*sin(t)+v*cos(t),y+u*cos(t)+v*sin(t)
    poly(3,[jet(-90,-21),jet(75,-21),jet(83,15),jet(-81,8)])
    path(0,6,[jet(83,-47),jet(83,48)])
    path(3,13,[jet(1,-64),jet(3,47)]);path(3,11,[jet(-73,-46),jet(-67,18)])
 if i==19:
    for j in range(13):
        x=300+237*cos(t+j);y=300+217*sin(t+j)
        oval(1,x,y,66)
    for j in range(5):
        h=t+j*tau/5;fish(3 if j%2 else 4,300+156*cos(h),300+146*sin(h),117,h+1.67)
    for j in range(7):
        h=R()*tau;oval(2,300+235*cos(h),300+282*sin(h),47+R()*31)
 if i==20:
    sun(231,233,112)
    for x,y in [(192,126),(426,216)]:
        poly(1,[(x-274,433),(x,y),(x+229,433)]);poly(2,[(x+92,433),(x,y),(x+229,433)])
    field(3,392,lambda x:19*cos(x*.016+t))
    for j in range(5):
        x=(j*161+805*f)%805-125;y=469+12*cos(t+j)
        oval(0,x,y,46,22);oval(0,x-5,y-17,27,24)
        for k in [-1,1]:path(0,9,[(x+k*23,y),(x+k*26+11*sin(t*6+j+k),y+64)])
        path(0,13,[(x+31,y),(x+49,y-49),(x+70,y-49)])
 if i==21:
    for j in range(48):
        x=R()*600;y=(R()*661+f*1322)%661-54
        box(j%3,x,y,5+R()*41,66+R()*132)
    for j in range(4):
        u=(f+.25*j)%1
        fish(3,100+401*u,509-1330*u*(1-u),121,1.35*(2*u-1))
    waves([4,2,1],450,18)
 if i==22:
    stars(124)
    for j in range(10):
        z=(f+j*.1)%1;r=34+403*z*z;x=300+63*sin(t+z*6)
        D.ellipse(((x-r)*scale,(300-r)*scale,(x+r)*scale,(300+r)*scale),outline=mix(1,2+j%2,z),width=round(2+13*z))
    x=300+95*cos(t);y=328+42*sin(t)
    poly(4,[(x,y-143),(x+103,y+71),(x,y+26),(x-103,y+71)])
    poly(2,[(x,y-143),(x,y+26),(x-103,y+71)]);oval(3,x,y+36,22)
 if i==23:
    sun(316,305,176);peaks([2,1,0],403)
    for j in range(5):
        x=55+118*j+31*sin(t+j);y=138+66*(j%3)
        path(0,5,[(55+118*j,0),(x,y)])
        oval(3,x,y,52,58);box(0,x-49,y+18,98,8)
        path(0,4,[(x,y+17),(x+22*cos(t+j),y+123)])
        oval(0,x+22*cos(t+j),y+126,14)
 if i==24:
    sun(166,164,99);waves([1,2,1],316,11)
    for j in range(2):
        x=233+j*199;y=221+j*69;r=173-j*65
        poly(4,[(x-16,491),(x-4,y),(x+5,y),(x+16,491)])
        for k in range(3):
            h=t*(1+j)+k*tau/3
            poly(4,[(x,y),(x+r*cos(h),y+r*sin(h)),(x+.39*r*cos(h+.21),y+.39*r*sin(h+.21))])
        oval(0,x,y,10)
    waves([3,0],456,22)
 return im.resize((576,576),Image.Resampling.LANCZOS)
def render(i):
 dest=Path('films')/(str(i)+'.webm')
 dest.parent.mkdir(exist_ok=True)
 cmd=['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','576x576','-r','24','-i','pipe:','-an','-c:v','libvpx-vp9','-row-mt','1','-threads','2','-speed','5','-crf','30','-b:v','0','-pix_fmt','yuv420p',str(dest)]
 p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
 for j in range(96):p.stdin.write(frame(i,j/96).tobytes())
 p.stdin.close();assert not p.wait()
 print(i,dest.stat().st_size,flush=True)
if __name__=='__main__':
 with concurrent.futures.ThreadPoolExecutor(2) as ex:list(ex.map(render,[int(s) for s in sys.argv[1:]]))
