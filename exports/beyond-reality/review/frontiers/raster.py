from art import *
canvas="""<script lang="ts">
 import { untrack } from 'svelte';
 import type { Attachment } from 'svelte/attachments';
 let dial=$state(40);
 let refresh=()=>{};
 const film: Attachment<HTMLCanvasElement> = node=>{
   const ctx=node.getContext('2d',{alpha:false});
   if(!ctx)return;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   let frame=0,last=0,clock=0;
   SETUP
   refresh=()=>{
     const k=untrack(()=>dial)*.01,t=clock*RATE+k*3;
     const w=node.width,h=node.height,s=Math.min(w,h);
     DRAW
   };
   const step=(ms:number)=>{
     if(last)clock+=Math.min(.09,(ms-last)*.001);
     last=ms;
     refresh();
     frame=requestAnimationFrame(step);
   };
   const fit=()=>{
     cancelAnimationFrame(frame);
     last=0;
     const z=Math.min(2,RES/Math.max(node.clientWidth,node.clientHeight));
     node.width=Math.max(1,Math.round(node.clientWidth*z));
     node.height=Math.max(1,Math.round(node.clientHeight*z));
     INIT
     refresh();
     if(!document.hidden&&!reduce.matches)frame=requestAnimationFrame(step);
   };
   const adjust=new ResizeObserver(fit);
   adjust.observe(node);
   document.addEventListener('visibilitychange',fit);
   reduce.addEventListener('change',fit);
   fit();
   return ()=>{
     cancelAnimationFrame(frame);
     document.removeEventListener('visibilitychange',fit);
     reduce.removeEventListener('change',fit);
     adjust.disconnect();
     refresh=()=>{};
   };
 };
</script>"""
card="""<main>
 <canvas aria-label="CAPTION" {@attach film}></canvas>
 <HEAD><small>COLLECT　 № NUM</small><h1>TITLE</h1></HEAD>
 <TAIL><p>CAPTION</p><label>CONTROL<input type="range" value={dial} oninput={e=>{dial=+e.currentTarget.value;refresh()}}/><output>{dial}</output></label></TAIL>
</main>
<style>
 main{min-height:100dvh;background:oklch(from ~0 l c h);color:#fffae7;isolation:isolate;position:relative;overflow:clip;display:grid;align-content:space-between;padding:5dvh 5vw;box-sizing:border-box;font:500 16px/1.3 system-ui}
 canvas,main:before{position:absolute;inset:0;z-index:-2;width:100%;height:100%;image-rendering:pixelated}
 main:before{content:'';background:linear-gradient(#0b0813cc,transparent 29% 63%,#040408de);z-index:-1}
 h1{font:FONTWT clamp(1.7rem,VVSvw,9rem)/.96 "FONTFACE",serif;letter-spacing:-.05em;margin:.18em 0}
 small{font:12px monospace;text-transform:uppercase;letter-spacing:.09em;border-bottom:2px solid;padding-bottom:4px}
 label,TAIL{display:flex;align-items:center;justify-content:space-between;gap:1em}
 TAIL{flex-wrap:wrap}
 p{max-width:28ch;text-wrap:balance;margin:0;font-size:clamp(1rem,1.4vw,1.5rem)}
 label{font:13px monospace;background:~4;color:~0;padding:0 1rem;border-radius:CORNERpx}
 input{width:clamp(95px,20vw,260px);min-height:46px;margin:0;accent-color:~1;cursor:pointer}
 output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{background:white}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(12dvh,VVDvw)}ALT}
</style>"""
def tile(group,i,row,setup,init,draw,res=310):
 title,desc,control,pal,body=row
 dep,n,wid=locate(group,i)
 name=[v for book in groups for k,v in book.items() if k==group][0]
 code=canvas+card
 if group!='pixels':code=code.replace('image-rendering:pixelated','')
 alt=['HEAD{justify-self:end;text-align:right}', 'HEAD{display:flex;justify-content:space-between;align-items:center}h1{font-size:min(9dvh,5vw)}', 'HEAD{position:absolute;left:4vw;top:5dvh;writing-mode:vertical-rl}main{align-content:end}TAIL{flex-direction:column;align-items:end;text-align:right}', 'main{align-content:end;gap:1em}TAIL{padding-top:1em;border-top:1px solid}main:before{background:linear-gradient(transparent 48%,#050512eb)}','HEAD{text-align:center}TAIL{justify-content:center}', 'main{padding-left:71vw;align-content:center;gap:2em}canvas{width:67%}main:before{display:none}TAIL{align-items:start;flex-direction:column}input{width:9vw}h1{font-size:SMvw}', 'main{padding-right:71vw;align-content:space-between;gap:2em}canvas{width:68%;left:32%}main:before{display:none}TAIL{align-items:start;flex-direction:column}input{width:8vw}h1{font-size:SMvw}', 'TAIL{flex-direction:row-reverse;text-align:right}', 'main{align-content:end;gap:2dvh}HEAD{justify-self:end}small{display:block;text-align:right}TAIL{flex-direction:row-reverse}', 'HEAD{display:flex;justify-content:space-between;align-items:center;flex-direction:row-reverse}h1{font-size:min(9dvh,5vw)}'][[6,1,3,9,0,4,5,8,2,7][i%10]]
 rgb=[[int(c[j:j+2],16) for j in (0,2,4)] for c in pal.split()]
 for key,val in {'SETUP':setup,'INIT':init,'DRAW':draw,'BODY':body,'RGB':json.dumps(rgb),'RATE':str(round(.6+.07*(i%8),2)),'RES':str(res),'COLLECT':name,'ALT':alt,'HEAD':['article','header','section'][i%3],'TAIL':['footer','aside','div'][i//3%3],'CAPTION':desc,'CONTROL':control,'CORNER':str([0,35,9][i%3]),'NUM':str(i+1).zfill(2),'VVS':str(round(min(17,116/len(title)),1)),'VVD':str(round(min(10,86/len(title)),1)),'SM':str(round(min(6,32/len(title)),1))}.items():code=code.replace(key,val)
 method='Quantize a scalar light field into five inks, ordered-dither adjacent bands and reuse the same image buffer.' if group=='pixels' else 'Sweep conic highlights along closed vector paths and composite layers around a fixed center.'
 write(dep,n,group,title,wid,'Create an interactive canvas poster. '+desc+' Add a range control for '+control.lower()+'.',desc+' '+method+' Cap the frame step and redraw on resize.',colorize(code,pal.split()),font=[6,2,1,4,7,9,5,0,6,8][wid])
def pixels(rows):
 for i,row in enumerate(rows):
    setup="""const palette=RGB;
   let plate:ImageData;
   const {sin,cos,hypot,abs,floor,max,min,atan2,sqrt,exp}=Math;
   const frac=(v:number)=>v-floor(v);
   const hash=(a:number,b=0)=>frac(sin(a*17.29+b*113.2)*1093.13);"""
    draw="""for(let j=0;j<h;j++){
       const y=(h-2*j)/s;
       for(let i=0;i<w;i++){
         const x=(2*i-w)/s,r=hypot(x,y);
         BODY
         const d=(i%2)*.5+((i+j)%2)*.25;
         const c=palette[max(0,min(4,floor(light*4+d)))];
         const offset=(j*w+i)*4;
         plate.data[offset]=c[0];plate.data[offset+1]=c[1];plate.data[offset+2]=c[2];plate.data[offset+3]=255;
       }
     }
     ctx.putImageData(plate,0,0);"""
    setup=setup.replace('sin,cos,hypot,abs,floor,max,min,atan2,sqrt,exp',','.join(k for k in 'sin,cos,hypot,abs,floor,max,min,atan2,sqrt,exp'.split(',') if k+'(' in row[-1]+draw or k in ['sin','floor']))
    if 'hash(' not in row[-1]:
        setup=setup.split('   const hash=')[0]
        if 'frac(' not in row[-1]:setup=setup.split('   const frac=')[0]
    if not re.search(r'\br\b',row[-1]):draw=draw.replace(',r=hypot(x,y)','');setup=setup if 'hypot(' in row[-1] else setup.replace('hypot,','')
    tile('pixels',i,row,setup,'plate=ctx.createImageData(node.width,node.height);',draw)

