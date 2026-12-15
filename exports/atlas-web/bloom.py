"""Rive artboards with a two-state botanical mechanism."""
from pathlib import Path
import struct,math
import menu
from menu import obj
def build(seed):
 menu.buf=bytearray(b'RIVE'+bytes([7,0,0,0]))
 obj(23);obj(1,(4,'Specimen'),(7,640.),(8,640.))
 count=10+seed%9
 palettes=[[0xfffcb55d,0xffffe5ac,0xfff27a53],[0xffdbf9a0,0xfff2ffd5,0xff75bc86],[0xffffbfbe,0xffffece0,0xffe46172],[0xffa3cdfc,0xfff3f5ff,0xff6d86ec]]
 palette=palettes[(seed//3)%4]
 def part(i,width,height,radius,color):
  obj(3,(4,'Blade '+str(i)),(5,0),(13,320.),(14,320.))
  obj(7,(5,1+i*4),(20,float(width)),(21,float(height)),(31,float(radius)))
  obj(20,(5,1+i*4));obj(18,(5,3+i*4),(37,struct.pack('<I',color)))
 for i in range(count*2):
  inner=i>=count
  part(i,(21+seed%12) if not inner else 16,188 if not inner else 100,(13 if seed%3 else 2),palette[2 if inner else i%2])
 part(count*2,54,54,27,0xfff5f2cd)
 for opened in (False,True):
  obj(31,(55,'Bloom' if opened else 'Bud'),(56,60),(57,60))
  for i in range(count*2):
   obj(25,(51,1+i*4))
   inner=i>=count
   for key in (13,14,15,16,17):
    obj(26,(53,key))
    for tick in range(16):
     v=min(1,max(0,(tick/15-(i%count)/count*.23-.12*inner)/.65))
     t=v*v*(3-2*v)
     if not opened:t=1-t
     angle=(i%count+inner/2)*math.tau/count+t*(.42+seed%6*.13)
     r=(45 if inner else 82)+t*((38 if inner else 80)+(i%2)*18+12*math.cos(seed*.24+i*math.tau/count*3))
     value={13:320.+math.cos(angle)*r,14:320.+math.sin(angle)*r,15:angle+math.pi/2+(1-t)*.94+t*(seed%4)*.09,16:.48+.52*t,17:.5+.5*t}[key]
     obj(30,(67,tick*4),(68,1),(70,float(value)))
 obj(53,(55,'Garden'))
 obj(59,(138,'Sunlight'))
 obj(57,(138,'Growth'))
 obj(63);obj(65,(151,3))
 obj(62);obj(64)
 obj(61,(149,0));obj(65,(151,4));obj(71,(155,0),(156,0))
 obj(61,(149,1));obj(65,(151,3));obj(71,(155,0),(156,1))
 return bytes(menu.buf)
folder=Path('static/instruments')
folder.mkdir(exist_ok=True)
for n in range(120):(folder/(str(n)+'.riv')).write_bytes(build(n))
