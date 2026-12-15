<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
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
   uniform float time,aperture;
   out vec3 ink;
   out float edge;
   vec2 trace(float u,float f,float k,float t){
     float a=u*6.2831853,b=f*6.2831853,x=u*2.-1.,y=f*2.-1.;
     float h=4.*u+t*.27+.7*f;return vec2(1.35*x+.7*cos(h)*sin(u*3.14),.63*sin(h)+.48*y+.12*k*sin(6.*h));
   }
   void main(){
     float u=float(gl_VertexID>>1)/360.,f=float(gl_InstanceID)/78.;
     float t=time*0.48+aperture*2.,k=aperture;
     edge=float(gl_VertexID&1)*2.-1.;
     vec2 center=trace(u,f,k,t);
     vec2 tangent=trace(u+.001,f,k,t)-center;
     vec2 normal=normalize(vec2(-tangent.y,tangent.x)+1e-8);
     vec2 pos=center+normal*edge*0.00392*(1.25+.53*cos(24.*u-t));
     gl_Position=vec4(pos*min(size.x,size.y)/size,0.,1.);
     float shine=.5+.5*cos(9.*u+4.*f-1.8*t);
     ink=mix(mix(vec3(0.086,0.306,0.643),vec3(0.282,0.733,0.773),f),vec3(0.996,0.953,0.800),shine*shine);
   }`);
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   in vec3 ink;
   in float edge;
   out vec4 pixel;
   void main(){pixel=vec4(ink,.23+.74*(1.-abs(edge)));}
   `);
   gl.linkProgram(program);
   gl.useProgram(program);
   const loc=(key:string)=>gl.getUniformLocation(program,key);
   const [size,clock,amount]=['size','time','aperture'].map(loc);
   let frame=0,elapsed=0,prev=0;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   draw=()=>{
     gl.uniform1f(clock,elapsed);
     gl.uniform1f(amount,untrack(()=>focus)/100);
     gl.enable(gl.BLEND);
     gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
     gl.clearColor(0.0824,0.102,0.2353,1);
     gl.clear(gl.COLOR_BUFFER_BIT);
     gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,722,79);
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
 <canvas {@attach print} aria-label="Sea spray drifts off the crest of a breaking wave."></canvas>
 <header><small><b></b> Light Drawings　 /　22</small><h1>Spindrift</h1></header>
 <aside><p>Sea spray drifts off the crest of a breaking wave.</p><label>Crest<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></aside>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #151a3c l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#fef3cc;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:400 clamp(1.6rem,12.666666666666666vw,11rem)/.99 'Instrument Serif',serif;letter-spacing:-.05em;margin:.2em 0 0}
 aside{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:0px}
 input{min-height:48px;accent-color:#fef3cc;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#fef3cc}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,9.444444444444445vw)}header{justify-self:end}small{justify-content:end}}
</style>
