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
   stage(gl.VERTEX_SHADER,'void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);}');
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   uniform vec2 size;
   uniform float time, aperture;
   out vec4 pixel;
   mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
   float rng(vec2 u){vec3 q=fract(u.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   
   void main(){
     float k=aperture, t=time*0.48+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.81+k*.52;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.027,0.047,0.153),low=vec3(0.145,0.075,0.263),mid=vec3(0.925,0.267,0.486),high=vec3(1.000,0.827,0.686),col=dark;
     
 vec2 sun=vec2(-0.26,0.28);
 float d=length(p-sun);
 col=mix(mid,low,smoothstep(-.46,.77,y))+.47*high*exp(-2.1*d);
 col+=.21*high*pow(rng(floor(p*178.)),105.)*smoothstep(.1,.5,y);
 if(d<0.19)col=high;
 
 for(int j=0;j<4;j++){
 float h=float(j),z=(x+t*(.026+h*h*.014))*(9.-1.54*h);
 float id=floor(z);
 float l=rng(vec2(id,h));
 float top=.12-.248*h+.54*l;
 float u=fract(z);
 if(y<top&&u>.078){
 col=mix(low,dark,.22+.24*h);
 float lamp=rng(vec2(floor(z*7.),floor(y*39.)));
 if(fract(z*7.)<.54&&fract(y*39.)<.34&&lamp>.49)col+=mix(mid,high,lamp)*(.26+.13*h);
 if(l>.52&&u>.83&&top-y<.35)col=vec3(.11,.98,1.)*(.59+.4*cos(y*167.));
 }
 }
 if(y<-.36&&y>-.58){
 col=dark;
 if(y>-.495&&y<-.39&&fract(x*3.-t*3.)>.19)col=high*(.56+.24*cos(x*19.-t*19.));
 }
 float u=x*86.+y*14.;float g=rng(vec2(floor(u),.74));
 col+=vec3(.26,.55,.84)*exp(-abs(fract(u)-.5)*13.-fract(y+t*3.+g)*8.);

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
     const s=Math.min(1.5,830/surface.clientWidth);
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
 <canvas {@attach print} aria-label="Rain glides past the last train over the city."></canvas>
 <header><small><b></b> Screen test　 /　01</small><h1>Midnight Tokyo</h1></header>
 <footer><p>Rain glides past the last train over the city.</p><label>Dolly<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></footer>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #070c27 l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#ffd3af;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:400 clamp(2.2rem,8.857142857142858vw,11rem)/.99 'Instrument Serif',serif;letter-spacing:-.05em;margin:.2em 0 0}
 footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.9em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:0px}
 input{min-height:48px;accent-color:#ffd3af;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#ffd3af}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,6.071428571428571vw)}main{align-content:end;gap:3dvh}footer{border-top:1px solid #fff7;padding-top:1em}main:after{background:linear-gradient(transparent 60%,#090a0ded)}}
</style>
