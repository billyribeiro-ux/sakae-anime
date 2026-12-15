"""Write an original Rive 7 menu glyph using the public runtime object definitions."""
import struct, math
from pathlib import Path
def var(n):
 return (bytes([n]) if n<128 else bytes([(n&127)|128])+var(n>>7))
def obj(t,*pairs):
 buf.extend(var(t))
 for k,v in pairs:
  buf.extend(var(k))
  if isinstance(v,bytes):buf.extend(v)
  elif type(v)==str:buf.extend(var(len(v.encode()))+v.encode())
  elif type(v)==float:buf.extend(struct.pack('<f',v))
  else:buf.extend(var(v))
 buf.append(0)
def build(mode):
 global buf
 buf=bytearray(b'RIVE'+bytes([7,0,0,0]))
 obj(23)
 obj(1,(4,'Signal'),(7,64.),(8,64.))
 for i in range(3):
  obj(3,(4,'Bar'+str(i)),(5,0),(13,32.),(14,float(18+i*14)))
  obj(7,(5,1+4*i),(20,46.),(21,4.),(31,2.))
  obj(20,(5,1+4*i))
  obj(18,(5,3+4*i),(37,struct.pack('<I',0xffffffff)))
 for reverse in (False,True):
  obj(31,(55,'Close' if reverse else 'Open'),(56,60),(57,32))
  for i in range(3):
   obj(25,(51,1+i*4))
   for prop in (13,14,15,16):
    obj(26,(53,prop))
    for index in range(9):
     q=(8-index if reverse else index)/8
     a=q*q*(3-2*q)
     mid=math.sin(a*math.pi)
     # The first five film series open like opposing shutter blades.
     shutter=math.sin(2*math.pi*a)*(mode-10)*(i-1) if 12<=mode<=16 else 0.0
     value={13:32+(i-1)*mid*(mode%4-1.5)*6+mid*(0 if mode<16 else (mode-16)*.08),14:32+shutter+(i-1)*14*(1-a),
      15:(1-i)*math.pi/4*a+a*math.pi*(mode%2)+mid*(mode%3-1)*.4,
      16:(1-a)*([1,.65+.1*(mode%4),1][i])+(0.001 if i==1 else 1)*a}[prop]
     obj(30,(67,index*4),(68,1),(70,float(value)))
 return bytes(buf)
if __name__=='__main__':
 Path('static/marks').mkdir(exist_ok=True)
 for n in range(160):Path('static/marks/'+str(n)+'.riv').write_bytes(build(n))
