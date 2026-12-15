<script lang="ts">
  import '@fontsource-variable/rethink-sans';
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
     float k=aperture, t=time*0.51+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.76+k*.65;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.027,0.106,0.196),low=vec3(0.133,0.294,0.651),mid=vec3(0.376,0.835,0.914),high=vec3(0.965,0.820,0.749),col=dark;
     
     vec2 b=p+vec2(.0,.54);
     float u=atan(b.x,b.y);
     float d=length(b),fan=1.33+.26*cos(t);
     float pleat=fract(22.*u/fan);
     if(abs(u)<fan&&d<1.22+.04*cos(36.*u)){
       col=mix(low,high,pleat)*(.63+.38*sin(d*9.+t))+mid*exp(-abs(d-.95)*32.);
       if(d<.36)col*=.4;
     }
     col+=high*.04/(.04+d);

     pixel=vec4(col+.058*(rng(gl_FragCoord.xy)-.5),1.);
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
     const s=Math.min(1.5,1000/surface.clientWidth);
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
 <canvas {@attach print} aria-label="A dance of opal silk fans."></canvas>
 <article><span>Light theatre　/　08</span><h1>Spirits</h1></article>
 <div><p>A dance of opal silk fans.</p><label>Travel<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/></label></div>
</main>
<style>
 main{background:oklch(from #071b32 l c h);color:#fff7ea;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;font:500 15px/1.3 system-ui}
 canvas,main:before{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:before{content:"";background:linear-gradient(#0009,transparent 31%,transparent 65%,#090713b8);z-index:-1}
 h1{font:730 clamp(2.8rem,16.285714285714285vw,12rem)/.94 "Rethink Sans Variable",serif;margin:.12em 0 0;letter-spacing:-.052em}
 span{font:12px monospace;letter-spacing:.13em;text-transform:uppercase}
 div{display:flex;gap:1em 3em;flex-wrap:wrap;align-items:center;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,2rem);max-width:29ch}
 label{display:flex;align-items:center;justify-content:space-between;gap:1.1em;padding:0 1.4em;background:#fff7ea;color:#0f1123;border-radius:40px}
 input{min-height:49px;accent-color:#19172a;width:clamp(9rem,17vw,280px);margin:0;cursor:pointer}
 @media(hover: hover) and (pointer: fine){input:hover{accent-color:#d93523}}
 @media(min-width:870px) and (orientation:landscape){h1{font-size:min(14dvh,13vw)}article{padding:2vw;background:#071b32;justify-self:end}h1{font-size:6vw}div{flex-direction:row-reverse}}
</style>
