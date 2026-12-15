<script lang="ts">
  import '@fontsource-variable/newsreader';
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
     float j=float(gl_InstanceID),f=j/410.,u=hash(j),v=hash(j+47.),w=hash(j-175.);
     float k=aperture,t=time*0.54+3.*k,pi=3.141593;
     vec3 dark=vec3(0.027,0.063,0.141),low=vec3(0.078,0.212,0.663),mid=vec3(0.651,0.553,0.933),high=vec3(0.961,0.988,0.855);
     vec2 dim=size/min(size.x,size.y);
     
     float h=f*6.283,g=h*2.+t,a=g+k*sin(5.*h);
     vec2 at=vec2(.93*sin(h),.44*cos(h)*cos(h+t*.3)),scale=vec2(.045,.39+.16*cos(g));
     shade=mix(low,mix(mid,high,pow(abs(sin(g*3.)),8.)),.5+.5*cos(4.*g));

     vec2 p=at+mat2(cos(a),sin(a),-sin(a),cos(a))*(q*scale);
     gl_Position=vec4(p/dim,0.,1.);
   }`);
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   in vec2 q;
   in vec3 shade;
   out vec4 pixel;
   void main(){
     float x=q.x,y=q.y,r=length(q);
     float light=.9+.1*cos(y*32.);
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
     gl.clearColor(0.0275,0.0627,0.1412,1);
     gl.clear(gl.COLOR_BUFFER_BIT);
     gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,410);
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
 <canvas {@attach print} aria-label="An iridescent belt turns inside out."></canvas>
 <header><small><b></b> Flock studies　 /　16</small><h1>Chrome wrap</h1></header>
 <div><p>An iridescent belt turns inside out.</p><label>Torque<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></div>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #071024 l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#f5fcda;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:570 clamp(1.6rem,10.363636363636363vw,11rem)/.99 'Newsreader Variable',serif;letter-spacing:-.05em;margin:.2em 0 0}
 div{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:0px}
 input{min-height:48px;accent-color:#f5fcda;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#f5fcda}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,7.7272727272727275vw)}main{align-content:center;padding-left:69vw;gap:5dvh}canvas{width:66%}main:after{display:none}h1{font-size:2.8181818181818183vw}div{flex-direction:column;align-items:start}input{width:8vw}}
</style>
