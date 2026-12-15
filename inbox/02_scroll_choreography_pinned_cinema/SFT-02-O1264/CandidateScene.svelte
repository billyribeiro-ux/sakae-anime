<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 import { untrack } from 'svelte';
 import type { Attachment } from 'svelte/attachments';
 let focus=$state(36);
 let travel=$state(0);
 let draw=()=>{};
 const print: Attachment<HTMLCanvasElement> = surface=>{
   const gl=surface.getContext('webgl2',{alpha:false,antialias:false});
   if(!gl)return;
   const program=gl.createProgram()!;
   function stage(kind:number,src:string){
     const shader=gl!.createShader(kind)!;
     gl!.shaderSource(shader,'#version 300 es\n'+src);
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
   
   void main(){
     float k=aperture, t=time*0.6+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.81+k*.52;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.024,0.110,0.094),low=vec3(0.071,0.318,0.220),mid=vec3(0.537,0.812,0.333),high=vec3(1.000,0.957,0.647),col=dark;
     col=mix(dark,low,.48+.37*cos(12.*x+t*.34));
     for(int i=0;i<24;i++){
       float j=float(i),h=j/24.,z=fract(h+t*.083);
       float seed=rng(vec2(j,4.));
       vec2 q=p*(.25+2.4*(1.-z));
       float g=x-(seed-.5)*3.+.19*sin(t*.28+h)+.07*y;if(abs(g)<.016+.066*h)col*=.53;col+=high*exp(-38.*length(vec2(g+.15,y-2.*z+1.)));
     }
     pixel=vec4(col+.039*(rng(gl_FragCoord.xy)-.5),1.);
   }`);
   gl.linkProgram(program);
   gl.useProgram(program);
   const loc=(key:string)=>gl.getUniformLocation(program,key);
   const [size,clock,amount]=['size','time','aperture'].map(loc);
   let frame=0,elapsed=0,prev=0;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   draw=()=>{
     gl.uniform1f(clock,elapsed+untrack(()=>travel)*8);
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
     const s=Math.min(1.5,800/surface.clientWidth);
     surface.width=Math.round(surface.clientWidth*s);
     surface.height=Math.round(surface.clientHeight*s);
     gl!.viewport(0,0,surface.width,surface.height);
     gl!.uniform2f(size,surface.width,surface.height);
     draw();
     if(!reduce.matches&&!document.hidden)frame=requestAnimationFrame(loop);
   }
   const scroll=()=>{
     const max=document.documentElement.scrollHeight-innerHeight;
     travel=Math.min(1,Math.max(0,window.scrollY/Math.max(1,max)));
     draw();
   };
   window.addEventListener('scroll',scroll,{passive:true});
   scroll();
   const watch=new ResizeObserver(fit);
   watch.observe(surface);
   document.addEventListener('visibilitychange',fit);
   reduce.addEventListener('change',fit);
   fit();
   return ()=>{
     draw=()=>{};
     window.removeEventListener('scroll',scroll);
     watch.disconnect();
     reduce.removeEventListener('change',fit);
     document.removeEventListener('visibilitychange',fit);
     cancelAnimationFrame(frame);
     gl.deleteProgram(program);
     gl.getExtension('WEBGL_lose_context')?.loseContext();
   };
 };
</script>
<div class="journey"><main>
 <canvas {@attach print} aria-label="Golden spores drift between the trunks."></canvas>
 <section><small><b></b> Deep Voyages　 /　24</small><h1>Forest floor</h1><span class="reading">Scroll ↓　{Math.round(travel*100)}%<span class="meter" style:transform={"scaleX("+travel+")"}></span></span></section>
 <aside><p>Golden spores drift between the trunks.</p><label>Distance<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></aside>
</main></div>
<style>
 .journey{height:260dvh;background:#061c18}
 .journey main{position:sticky;top:0}
 .meter{display:block;width:100%;height:3px;background:#fff4a5;transform-origin:left}
 .reading{font:12px monospace;text-transform:uppercase;letter-spacing:.11em;margin:1em 0;display:grid;gap:8px}
 
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #061c18 l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#fff4a5;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:400 clamp(1.6rem,9.5vw,11rem)/.99 'Instrument Serif',serif;letter-spacing:-.05em;margin:.2em 0 0}
 aside{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:10px}
 input{min-height:48px;accent-color:#fff4a5;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#fff4a5}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,7.083333333333333vw)}section{writing-mode:vertical-rl;position:absolute;top:6dvh;left:4vw}main{align-content:end}aside{flex-direction:column;align-items:end;text-align:right}}
</style>
