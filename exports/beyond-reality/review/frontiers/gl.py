from art import *
def lens(i,n,name,medium,pal,body,collection='lenses',style=None):
 layout=i%8 if style is None else style
 script="""<script lang="ts">
 import { untrack } from 'svelte';
 import type { Attachment } from 'svelte/attachments';
 let focus=$state(36);
 let draw=()=>{};
 const print: Attachment<HTMLCanvasElement> = surface=>{
   const gl=surface.getContext('webgl2',{alpha:false,antialias:false});
   if(!gl)return;
   const program=gl.createProgram()!;
   function stage(kind:number,src:string){
     const shader=gl!.createShader(kind)!;
     gl!.shaderSource(shader,'#version 300 es\\n'+src);
     gl!.compileShader(shader);
     if(!gl!.getShaderParameter(shader,gl!.COMPILE_STATUS))throw Error(gl!.getShaderInfoLog(shader)??'Shader');
     gl!.attachShader(program,shader);
     gl!.deleteShader(shader);
   }
   stage(gl.VERTEX_SHADER,'void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);}');
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   uniform vec2 size;
   uniform float time, aperture;
   out vec4 pixel;
   mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
   float rng(vec2 u){vec3 q=fract(u.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   EXTRA
   void main(){
     float k=aperture, t=time*RATE+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.81+k*.52;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=COL0,low=COL1,mid=COL2,high=COL3,col=dark;
     BODY
     pixel=vec4(col+.039*(rng(gl_FragCoord.xy)-.5),1.);
   }`);
   gl.linkProgram(program);
   gl.useProgram(program);
   const loc=(key:string)=>gl.getUniformLocation(program,key);
   const [size,clock,amount]=['size','time','aperture'].map(loc);
   let frame=0,elapsed=0,prev=0;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   draw=()=>{
     gl.uniform1f(clock,elapsed);
     gl.uniform1f(amount,untrack(()=>focus)/100);
     gl.drawArrays(gl.TRIANGLES,0,3);
   };
   const loop=(ms:number)=>{
     if(prev)elapsed+=Math.min(.07,(ms-prev)*.001);
     prev=ms;
     draw();
     frame=requestAnimationFrame(loop);
   };
   function fit(){
     cancelAnimationFrame(frame);
     prev=0;
     const s=Math.min(1.5,RES/surface.clientWidth);
     surface.width=Math.round(surface.clientWidth*s);
     surface.height=Math.round(surface.clientHeight*s);
     gl!.viewport(0,0,surface.width,surface.height);
     gl!.uniform2f(size,surface.width,surface.height);
     draw();
     if(!reduce.matches&&!document.hidden)frame=requestAnimationFrame(loop);
   }
   const watch=new ResizeObserver(fit);
   watch.observe(surface);
   document.addEventListener('visibilitychange',fit);
   reduce.addEventListener('change',fit);
   fit();
   return ()=>{
     draw=()=>{};
     watch.disconnect();
     reduce.removeEventListener('change',fit);
     document.removeEventListener('visibilitychange',fit);
     cancelAnimationFrame(frame);
     gl.deleteProgram(program);
     gl.getExtension('WEBGL_lose_context')?.loseContext();
   };
 };
</script>
"""
 scene="""<main>
 <canvas {@attach print} aria-label="THEME"></canvas>
 <HEAD><small><b></b> GROUP　 /　NUM</small><h1>TITLE</h1></HEAD>
 <TAIL><p>THEME</p><label>CONTROL<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></TAIL>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from ~0 l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{pointer-events:none;content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:~3;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:FONTWT clamp(1.6rem,VVSvw,11rem)/.99 'FONTFACE',serif;letter-spacing:-.05em;margin:.2em 0 0}
 TAIL{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:RADIUSpx}
 input{min-height:48px;accent-color:~3;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:~3}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,VVDvw)}ALT}
</style>"""
 title,desc,label,colors_,note,fragment,extra,transform=body
 group=[v for g in groups for k,v in g.items() if k==collection][0]
 dep,num,wid=locate(collection,i)
 offset=wid-i
 colors=colors_.split()
 def vec(c):return 'vec3('+','.join(f'{int(c[j:j+2],16)/255:.3f}' for j in (0,2,4))+')'
 alt=['HEAD{justify-self:end}small{justify-content:end}', 'HEAD{align-self:start}TAIL{flex-direction:row-reverse}p{text-align:right}', 'HEAD{display:flex;justify-content:space-between;align-items:center}h1{margin:0;font-size:min(8dvh,6vw)}','HEAD{writing-mode:vertical-rl;position:absolute;top:6dvh;left:4vw}main{align-content:end}TAIL{flex-direction:column;align-items:end;text-align:right}', 'main{align-content:end;gap:3dvh}TAIL{border-top:1px solid #fff7;padding-top:1em}main:after{background:linear-gradient(transparent 60%,#090a0ded)}', 'HEAD{text-align:center}small,TAIL{justify-content:center}h1{font-size:min(8dvh,8vw)}', 'main{padding:0}canvas{left:31%;width:69%}main:after{display:none}HEAD,TAIL{width:26vw;margin:5dvh 2.5vw}h1{font-size:SMvw}input{width:8vw}TAIL{flex-direction:column;align-items:start}', 'main{align-content:center;padding-left:69vw;gap:5dvh}canvas{width:66%}main:after{display:none}h1{font-size:SMvw}TAIL{flex-direction:column;align-items:start}input{width:8vw}', 'HEAD{display:flex;align-items:center;justify-content:space-between;flex-direction:row-reverse}h1{font-size:min(7dvh,5vw);margin:0}', 'main{align-content:end;gap:2dvh}HEAD{justify-self:end}TAIL{flex-direction:row-reverse}small{justify-content:end}p{text-align:right}'][layout]
 if dep==2:
    scene=scene.replace('<main>', '<div class="journey"><main>').replace('</main>','</main></div>').replace('<style>',"""<style>
 .journey{height:260dvh;background:~0}
 .journey main{position:sticky;top:0}
 .meter{display:block;width:100%;height:3px;background:~3;transform-origin:left}
 .reading{font:12px monospace;text-transform:uppercase;letter-spacing:.11em;margin:1em 0;display:grid;gap:8px}
 """).replace('</h1>', '</h1><span class="reading">Scroll ↓　{Math.round(travel*100)}%<span class="meter" style:transform={"scaleX("+travel+")"}></span></span>')
    script=script.replace(' let draw=', ' let travel=$state(0);\n let draw=').replace('gl.uniform1f(clock,elapsed);','gl.uniform1f(clock,elapsed+untrack(()=>travel)*8);').replace('   const watch=',"""   const scroll=()=>{
     const max=document.documentElement.scrollHeight-innerHeight;
     travel=Math.min(1,Math.max(0,window.scrollY/Math.max(1,max)));
     draw();
   };
   window.addEventListener('scroll',scroll,{passive:true});
   scroll();
   const watch=""").replace('     watch.disconnect();',"     window.removeEventListener('scroll',scroll);\n     watch.disconnect();")
    note+=' Pin the stage for 160dvh of travel and map scroll progress to eight seconds of phase.'
 if collection in ['epochs','warps','facets']:
    scene=scene.replace('b{width:1em','b{border-radius:50%;width:1em').replace('margin:.2em 0 0','margin:.21em 0 0').replace(' h1{font:FONTWT',' h1{text-shadow:0 .05em .5em #10132144;font:FONTWT').replace('GROUP　 /　NUM','GROUP　＋　NUM').replace('<output>{focus}</output>', '<output>{focus}</output>').replace('border-radius:RADIUSpx','border-radius:4px').replace('background:#091018c7','background:#151518dc')
    scene=scene.replace(' canvas,main:after', ' main{outline:1px solid #fff6;outline-offset:-1.6vmin}\n canvas,main:after')
 if collection=='warps' and num in {1427,1428,1429,1430,1431,1433,1434,1435,1438,1439,1440,1441,1443,1444,1449,1450}:
    scene=scene.replace('#06060bc9,transparent 29%,transparent 64%,#07080de5','#06060bf2,#06060ba8 16%,transparent 34%,transparent 63%,#07080da6 81%,#07080df7').replace('text-shadow:0 .05em .5em #10132144','text-shadow:0 2px .19em #090914d4').replace('p{margin:0','p{ text-shadow:0 1px 3px #070810;margin:0')
    if layout==3:alt+='main:after{background:linear-gradient(90deg,#080815df,transparent 24%),linear-gradient(transparent 67%,#07080de8)}'
    if layout in [4,9]:alt+='main:after{background:linear-gradient(transparent 51%,#080913bf 73%,#07080de8)}'
 code=transform(script)+scene
 for key,val in {'BODY':fragment,'EXTRA':extra,'RES':str(1050 if collection!='materials' else 680),'RATE':str(round(.48+.06*(i%7),3)),'ALT':alt,'SM':str(min(6,31/len(title))),'VVS':str(min(19,114/len(title))),'VVD':str(min(11,85/len(title))),'HEAD':['header','article','section'][i%3],'TAIL':['footer','aside','footer' if dep==2 else 'div'][i//3%3],'NUM':str(i+1).zfill(2),'RADIUS':str([0,40,10][i%3]),'THEME':desc,'GROUP':group,'CONTROL':label,**{'COL'+str(j):vec(c) for j,c in enumerate(colors)}}.items():code=code.replace(key,val)
 write(dep,num,collection,title,(i+offset)%10,'Compose a cinematic interactive WebGL study. '+desc+' Vary the '+label.lower()+' with a live range input.'+(' Add a pinned scroll journey with a progress indicator.' if dep==2 else ''),note+' Normalize by the shorter canvas side. Advance the phase with capped delta time and release the context on exit.',colorize(code,colors),gl=True,font=[0,6,1,2,7,5,8,9,0,4][(i+offset)%10])
