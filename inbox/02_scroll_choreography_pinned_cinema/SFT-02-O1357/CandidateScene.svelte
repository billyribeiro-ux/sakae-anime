<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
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
   uniform sampler2D weather;
   float cloud(vec2 p){
     mat2 m=mat2(1.71,1.06,-1.06,1.71);
     float sum=0.,weight=.52;
     for(int i=0;i<5;i++){
       sum+=texture(weather,p).r*weight;
       p=m*p+vec2(.19,.47);weight*=.51;
     }
     return sum;
   }
   void main(){
     float k=aperture, t=time*0.6+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.81+k*.52;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.031,0.098,0.169),low=vec3(0.098,0.455,0.506),mid=vec3(0.639,0.784,0.459),high=vec3(1.000,0.910,0.686),col=dark;
     vec2 uv=vec2(x*.36+.05*t,y*.32);
     float f=cloud(uv*.036);
     float g=cloud(uv*.053+vec2(.044*f,.006*t));
     float fog=f*.42+g*.58;
     float z=abs(x+.11*sin(7.*y+t)+f-.52);col+=low*.67*g+mid*exp(-16.*z);float moon=length(p-vec2(.27,.4));col+=mid*exp(-2.9*moon);if(moon<.41)col=high;if(y<.16*sin(4.*x)-.19)col=low*.61;for(int j=0;j<3;j++){float m=float(j),v=x*(4.+m*2.)+m;float u=y+.3*m-.64*rng(vec2(floor(v),m));if(abs(fract(v)-.5)<-.68*u&&u<0.)col=dark*(1.6-.55*m);}
     pixel=vec4(col+.039*(rng(gl_FragCoord.xy)-.5),1.);
   }`);
   gl.linkProgram(program);
   gl.useProgram(program);
   const loc=(key:string)=>gl.getUniformLocation(program,key);
   const [size,clock,amount]=['size','time','aperture'].map(loc);
   const grain=gl.createTexture(),samples=new Uint8Array(256*256);
   let seed=16925;
   for(let i=0;i<samples.length;i++){
     seed=(Math.imul(seed,1664525)+1013904223)>>>0;
     samples[i]=seed>>>24;
   }
   gl.bindTexture(gl.TEXTURE_2D,grain);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,samples);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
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
     const s=Math.min(1.5,830/surface.clientWidth);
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
     gl.deleteTexture(grain);
     gl.deleteProgram(program);
     gl.getExtension('WEBGL_lose_context')?.loseContext();
   };
 };
</script>
<div class="journey"><main>
 <canvas {@attach print} aria-label="A moonlit forest stands at the edge of a fault."></canvas>
 <article><small><b></b> Ancient Earth　＋　17</small><h1>Night fault</h1><span class="reading">Scroll ↓　{Math.round(travel*100)}%<span class="meter" style:transform={"scaleX("+travel+")"}></span></span></article>
 <footer><p>A moonlit forest stands at the edge of a fault.</p><label>Vapor<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></footer>
</main></div>
<style>
 .journey{height:260dvh;background:#08192b}
 .journey main{position:sticky;top:0}
 .meter{display:block;width:100%;height:3px;background:#ffe8af;transform-origin:left}
 .reading{font:12px monospace;text-transform:uppercase;letter-spacing:.11em;margin:1em 0;display:grid;gap:8px}
 
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #08192b l c h);color:#fff9ef}
 main{outline:1px solid #fff6;outline-offset:-1.6vmin}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{pointer-events:none;content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{border-radius:50%;width:1em;height:1em;background:#ffe8af;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{text-shadow:0 .05em .5em #10132144;font:730 clamp(1.6rem,10.363636363636363vw,11rem)/.99 'Plus Jakarta Sans Variable',serif;letter-spacing:-.05em;margin:.21em 0 0}
 footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#151518dc;border:1px solid #fff6;border-radius:4px}
 input{min-height:48px;accent-color:#ffe8af;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#ffe8af}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,7.7272727272727275vw)}article{display:flex;align-items:center;justify-content:space-between;flex-direction:row-reverse}h1{font-size:min(7dvh,5vw);margin:0}}
</style>
