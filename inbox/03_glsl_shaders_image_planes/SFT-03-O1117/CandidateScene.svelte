<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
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
     gl!.shaderSource(shader,'#version 300 es\n'+src);
     gl!.compileShader(shader);
     if(!gl!.getShaderParameter(shader,gl!.COMPILE_STATUS))throw Error(gl!.getShaderInfoLog(shader)??'Shader');
     gl!.attachShader(program,shader);
     gl!.deleteShader(shader);
   }
   stage(gl.VERTEX_SHADER,`uniform vec2 size;
   uniform float time, aperture;
   out vec2 q;
   out vec3 shade;
   float hash(float j){return fract(sin(j*327.4+4.7)*1768.5);}
   void main(){
     q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;
     float j=float(gl_InstanceID),f=j/1600.,u=hash(j),v=hash(j+47.),w=hash(j-175.);
     float k=aperture,t=time*0.6+3.*k,pi=3.141593;
     vec3 dark=vec3(0.071,0.059,0.173),low=vec3(0.286,0.133,0.835),mid=vec3(0.016,0.863,0.992),high=vec3(1.000,0.941,0.816);
     vec2 dim=size/min(size.x,size.y);
     
     float g=fract(u+t*(.12+k*.25)),a=v*6.283;
     vec2 at=vec2(cos(a),sin(a))*(.03+2.6*g*g)+.35*vec2(sin(t*.52),cos(t*.76));
     vec2 scale=vec2(.01+g*g*(.26+.45*k),.001+.008*g*w);
     shade=mix(low,mix(mid,high,w),g);

     vec2 p=at+mat2(cos(a),sin(a),-sin(a),cos(a))*(q*scale);
     gl_Position=vec4(p/dim,0.,1.);
   }`);
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   in vec2 q;
   in vec3 shade;
   out vec4 pixel;
   void main(){
     float x=q.x,y=q.y,r=length(q);
     if(abs(y)>1.-x*x)discard;float light=.6+.38*step(0.,y)+.17*x;
     pixel=vec4(shade*light,1.);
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
     gl.clearColor(0.0706,0.0588,0.1725,1);
     gl.clear(gl.COLOR_BUFFER_BIT);
     gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,1600);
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
     const s=Math.min(1.5,1050/surface.clientWidth);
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
<main>
 <canvas {@attach print} aria-label="Stars streak past a moving vanishing point."></canvas>
 <article><small><b></b> Flock studies　 /　17</small><h1>Slipstream</h1></article>
 <div><p>Stars streak past a moving vanishing point.</p><label>Speed<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></div>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #120f2c l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#fff0d0;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:730 clamp(1.6rem,11.4vw,11rem)/.99 'Plus Jakarta Sans Variable',serif;letter-spacing:-.05em;margin:.2em 0 0}
 div{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:40px}
 input{min-height:48px;accent-color:#fff0d0;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#fff0d0}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,8.5vw)}article{display:flex;justify-content:space-between;align-items:center}h1{margin:0;font-size:min(8dvh,6vw)}}
</style>
