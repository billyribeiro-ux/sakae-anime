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
   
 float rounded(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(0.,max(q.x,max(q.y,q.z)));}
 float ring(vec3 q,float R,float h){return length(vec2(length(q.xz)-R,q.y))-h;}
 float mapScene(vec3 q,float t){
  q.xz=rot(t*.64)*q.xz;
  q.yz=rot(.6)*q.yz;
  vec2 b=clamp(round(q.xz*3.),-1.,1.);
 vec2 w=q.xz-b/3.;
 float h=.3+.34*cos(dot(b,vec2(21.,8.))+t);
 float edge=max(abs(w.x),.5*abs(w.x)+.866*abs(w.y));
 return max(max(abs(q.y)-.68,q.y-h-.18),edge-.147);
 }
 
   void main(){
     float k=aperture, t=time*0.84+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.81+k*.52;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.063,0.078,0.169),low=vec3(0.067,0.122,0.494),mid=vec3(0.110,0.455,1.000),high=vec3(0.694,0.937,1.000),col=dark;
     
 vec3 eye=vec3(0.,.0,3.1),ray=normalize(vec3(p,-2.38));
 float depth=1.38,d=0.;
 vec3 q=eye;
 for(int i=0;i<51;i++){
    q=eye+depth*ray;d=mapScene(q,t);
    if(d<.0025||depth>5.)break;
    depth+=d*.76;
 }
 col+=low*(.13+.24*(1.-smoothstep(-.64,.83,y)))+.26*mid*exp(-1.83*length(p+vec2(.0,.49)));
 col*=1.-.81*exp(-28.*length(vec2(.09*x,y+.91)));
 if(d<.0025){
    vec2 e=vec2(.003,0.);
    vec3 n=normalize(vec3(mapScene(q+e.xyy,t),mapScene(q+e.yxy,t),mapScene(q+e.yyx,t))-d);
    vec3 v=reflect(ray,n);
    float rim=pow(1.-clamp(dot(n,-ray),0.,1.),3.);
    float lit=max(.0,dot(n,normalize(vec3(-.47,.83,.41))));
    float b=dot(v,normalize(vec3(.46,.91,.23)));
    float key=exp(-abs(b-.39)*21.)+.85*exp(-abs(v.x+.72)*16.)+.6*smoothstep(.69,.84,b);
    col=mix(low,mid,.3+.39*sin(11.*v.y+6.*q.x+t)+.3*lit)+high*(key*.78+rim)+mid*.3*pow(.5+.5*sin(28.*v.x),8.);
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
     const s=Math.min(1.5,680/surface.clientWidth);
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
 <canvas {@attach print} aria-label="A mineral cluster on the turntable."></canvas>
 <article><small><b></b> Material study　 /　14</small><h1>Cobalt</h1></article>
 <aside><p>A mineral cluster on the turntable.</p><label>Spin<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></aside>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #10142b l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#b1efff;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:400 clamp(2.2rem,19vw,11rem)/.99 'Instrument Serif',serif;letter-spacing:-.05em;margin:.2em 0 0}
 aside{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.9em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:40px}
 input{min-height:48px;accent-color:#b1efff;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#b1efff}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,11vw)}article{display:flex;align-items:center;justify-content:space-between;flex-direction:row-reverse}h1{font-size:7dvh;margin:0}}
</style>
