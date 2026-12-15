"""Generate mechanical studies using the Rive 7 binary format.

Drive is a boolean state machine layer. Its mechanics have keyed motion.
Selector is a numeric state machine layer. Each of its five states places
the outer calibrated needle at a different angle.
"""
from pathlib import Path
from math import sin, cos, tau, pi
import struct
import menu
from menu import obj

def build(seed):
    style, version = divmod(seed, 10)
    menu.buf = bytearray(b'RIVE' + bytes([7,0,0,0]))
    obj(23)
    obj(1, (4,'Bench'), (7,640.), (8,640.))
    ink, paper, grey = '131515', 'fffae6', '737977'
    accent, hue = [('ff592a','ffb362'),('66ccff','c9f4ff'),('ffcc20','ef743e'),
        ('81ead0','1bab92'),('dafe29','8cb237'),('ff6680','df994d'),
        ('ffd75a','ff6025'),('ddadff','a17afe'),('ff924e','ffda92'),
        ('54fbdb','ff799d')][style]
    if version%3==1: accent,hue=hue,accent
    parts=[]
    def part(w,h,r,c,pose,kind='fixed'):
        i=4*len(parts)+1
        x,y,a,z,l=pose(0)
        obj(3,(4,'Unit '+str(i)),(5,0),(13,float(x)),(14,float(y)),(15,float(a)),(16,float(z)),(17,float(l)))
        obj(7,(5,i),(20,float(w)),(21,float(h)),(31,float(r)))
        obj(20,(5,i))
        obj(18,(5,i+2),(37,struct.pack('<I',0xff000000|int(c,16))))
        parts.append((i,kind,pose))
    def spot(x,y,d,c): part(d,d,d/2,c,lambda t:(x,y,0,1,1))
    def polar(a,r,theta=0,x=1,y=1):
        return (320+r*sin(a),320-r*cos(a),a+theta,x,y)
    def ticks():
        for j in range(100):
            major=j%5==0
            if j%10==version: spot(320+302*sin(j*tau/100),320-302*cos(j*tau/100),8,accent)
            part(4 if major else 2,24 if major else 10,1,paper if major else grey,lambda t:polar(tau*j/100,277 if major else 284))
    # The numerical layer is independent of the drivetrain, so changing
    # transmission ratios never interrupts an in-progress movement.
    part(16,58,7,accent,lambda t:polar((t-2)*pi*.35,274),'ratio')
    ticks()
    n=9+version%5
    def instrument():
        if style in (0,1,4,9):
            if style==4:
                spot(320,320,48,ink);spot(320,320,60,paper)
            for j in range(n if style!=4 else 3+version%3):
                count=n if style!=4 else 3+version%3
                def blade(t,j=j):
                    a=j*tau/count+t*(.68+version*.08)
                    if style==0:return polar(a,133+t*46,.62+t*.69,1,.83+.12*t)
                    if style==1:return polar(a,132,.03+t*.53,.8+t*.25,1)
                    if style==4:return polar(a,112,.04+t*(.12+version*.02),.54+.46*t,1)
                    return polar(a,153+t*22,t*.84,.68+t*.28,1)
                part([106,43,0,0,52,0,0,0,0,83][style],219 if style!=9 else 134,16 if style==4 else 2,[accent,hue,paper][j%3],blade,'drive')
            if style==1:
                spot(320,320,69,ink);spot(320,320,78,grey)
            if style==9:
                for j in range(n):
                    part(21,145,5,accent if j%2 else hue,lambda t,j=j:polar(j*tau/n-t*.9,78,t*.25),'drive')
        elif style==2:
            for x in range(-3,4):
                for y in range(-3,4):
                    if abs(x)+abs(y)>4: continue
                    part(54,54,2,[accent,hue,paper][(x-y+version)%3],lambda t,x=x,y=y:(320+x*61,320+y*61,.18*sin(x+y+t*2+version*.42),1,.15+.84*t),'drive')
        elif style==3:
            spot(320,320,18,paper)
            spot(320,320,48,ink)
            for j in range(8):
                for k in range(10):
                    part(38-k*3.6,29,2,accent if j==0 else (paper if j%2==0 else hue),
                        lambda t,j=j,k=k:polar(j*pi/4+t*(1+version*.14),24+k*(21 if j%2==0 else 13)),'drive')
        elif style==5:
            spot(320,320,26,paper)
            part(10,56,4,ink,lambda t:polar(t*4+version*.14,46),'drive')
            spot(320,320,148,accent)
            for j in range(14):
                d=170+20*j+version*.8
                spot(320,320,d,grey if j%2==0 else ink)
            for j in range(16):
                part(8,37,4,paper,lambda t,j=j:polar(j*tau/16+t*4,236),'drive')
        elif style==6:
            for j in range(15):
                part(19,372,9,[accent,hue,paper][j%3], lambda t,j=j:(110+30*j,320,0,1,.11+.42*(1+sin(j*.82+version+t*3.8))*cos((j-7)*.17)),'drive')
        elif style==7:
            for j in range(16):
                part(14,364,7,accent if j%2 else paper, lambda t,j=j:(140+j*24,320,(-1)**j*t*(.32+version*.035),1,1),'drive')
                part(14,364,7,hue, lambda t,j=j:(320,140+j*24,pi*.5+(-1)**j*t*(.24+version*.03),1,1),'drive')
        elif style==8:
            spot(320,320,30,ink)
            spot(320,320,56,paper)
            part(18,233,9,accent,lambda t:polar(-2.09+t*(3.05+version*.16),104),'drive')
            for j in range(39):
                part(18,59,3,paper if j<31 else hue,lambda t,j=j:polar((j-19)*.108,203))
            spot(320,320,342,ink)
            spot(320,320,354,grey)
    instrument()
    def animation(name,kind,frames):
        obj(31,(55,name),(56,60),(57,60))
        for i,k,pose in parts:
            if kind!=k: continue
            obj(25,(51,i))
            for idx,values in enumerate(zip(*(pose(t) for t in frames))):
                if kind=='drive' and max(values)==min(values):continue
                obj(26,(53,13+idx))
                for j,v in enumerate(values):
                    obj(30,(67,j*5),(68,1),(70,float(v)))
    ease=[(j/12)**2*(3-2*j/12) for j in range(13)]
    animation('Release','drive',ease[::-1])
    animation('Engage','drive',ease)
    for j in range(5):animation('Position '+str(j+1),'ratio',[j])
    obj(53,(55,'Transmission'))
    obj(59,(138,'Drive'))
    obj(56,(138,'Selector'))
    obj(57,(138,'Drive train'))
    obj(63);obj(65,(151,3))
    obj(62);obj(64)
    obj(61,(149,0));obj(65,(151,4),(158,185));obj(71,(155,0),(156,0))
    obj(61,(149,1));obj(65,(151,3),(158,185));obj(71,(155,0),(156,1))
    obj(57,(138,'Index'))
    obj(63);obj(65,(151,3))
    obj(62);obj(64)
    for j in range(5):
        obj(61,(149,2+j))
        for target in range(5):
            if target==j:continue
            obj(65,(151,3+target),(158,320))
            obj(70,(155,1),(156,0),(157,float(target)))
    return bytes(menu.buf)

if __name__=='__main__':
    folder=Path('static/rig')
    folder.mkdir(exist_ok=True)
    for seed in range(100):(folder/f'{seed}.riv').write_bytes(build(seed))

