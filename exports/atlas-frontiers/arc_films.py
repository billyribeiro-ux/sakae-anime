"""Score and edit three photographic shots in landscape and portrait."""
import subprocess,math,concurrent.futures,os,shutil
from pathlib import Path
def cut(index):
 i,vertical=index
 g='arc'+chr(97+i//10)+chr(97+i%10)
 root=Path('static/media')/g
 name=g+('-tall' if vertical else '')
 target=Path('static/motion')/(name+'.webm')
 if target.exists() and g not in os.environ.get("REFRESH","").split(","):return
 if not all((root/(str(n)+'.jpg')).is_file() for n in range(3)):return
 w,h=(432,768) if vertical else (896,504)
 cmd=[shutil.which('ffmpeg'),'-loglevel','error','-y','-filter_complex_threads','2']
 seq=[]
 for j in range(3):
  cmd+=['-i',str(root/(str(j)+'.jpg'))]
  z='1.03+0.16*on/96' if (i+j)%2==0 else '1.22-0.18*on/96'
  x='(iw-iw/zoom)*(.35+.3*on/96)' if j%2 else '(iw-iw/zoom)*.5'
  seq.append(f"[{j}:v]scale={w*2}:{h*2}:force_original_aspect_ratio=increase,crop={w*2}:{h*2},setsar=1,format=yuv444p,zoompan=z='{z}':x='{x}':y='(ih-ih/zoom)*.5':d=96:s={w}x{h}:fps=24,format=yuv420p,fade=in:d=0.32,fade=out:st=3.68:d=0.32[s{j}]")
 seq.append('[s0][s1][s2]concat=n=3:v=1:a=0[out]')
 f=round(82.41*2**((i%17)/12),4)
 # Three chord tones and a soft pulse at each chapter boundary.
 score=f'aevalsrc=0.07*sin(2*PI*{f}*t)+0.04*sin(2*PI*{f*1.5}*t)+0.026*sin(2*PI*{f*(2.5 if i%2 else 2.4)}*t)*(1+sin(2*PI*t/{1+i%4}))+0.08*sin(2*PI*{f*3}*t)*exp(-3*mod(t\\,4)):s=24000:d=12,afade=in:d=0.6,afade=out:st=11:d=1'
 tmp=target.with_suffix('.part.webm')
 cmd+=['-f','lavfi','-i',score,'-filter_complex',';'.join(seq),'-map','[out]','-map','3:a','-c:v','libvpx-vp9','-deadline','realtime','-cpu-used','7','-threads','2','-b:v','0','-crf','34','-g','48','-c:a','libopus','-b:a','48k',str(tmp)]
 subprocess.run(cmd,check=True)
 tmp.replace(target)
 print(name,flush=True)
with concurrent.futures.ThreadPoolExecutor(5) as pool:
 list(pool.map(cut,[(i,v) for i in range(100) for v in [False,True]]))
