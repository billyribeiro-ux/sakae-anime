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
     vec3 dark=vec3(0.024,0.024,0.067),low=vec3(0.216,0.090,0.220),mid=vec3(0.941,0.325,0.173),high=vec3(1.000,0.945,0.690),col=dark;
     
 vec2 z=rot((size.y>size.x?-.76:-.39)+.06*sin(t))*p;
 float D=.34+.14*k;
 vec2 f=p*(1.-D*D/max(.001,r*r))*80.;
 col+=pow(rng(floor(f)),32.)*exp(-18.*length(fract(f)-.5))*3.;
 float bend=exp(-z.x*z.x*3.7);
 float arc=z.y-.55*bend;
 float g=abs(arc)+.18*abs(z.x);
 col+=mix(low,mid,.6)*exp(-3.*g);
 float thick=.03+.105*bend;
 float d=length(vec2(z.x,arc*2.3));
 float lane=.61+.29*sin(65.*d-2.*t+5.*a)+.1*cos(146.*d+t);
 col+=mix(mid,high,lane)*exp(-abs(arc)/thick)*1.9*exp(-.85*abs(z.x));
 col=mix(dark*.26,col,smoothstep(D-.01,D,r));
 col+=high*.8*exp(-abs(r-D)*180.)+mid*.29*exp(-abs(r-D)*24.);
 {
 col=mix(col,col.bgr,smoothstep(.05,.64,z.x));
 col+=vec3(.07,.18,.45)*exp(-3.*abs(z.x))*smoothstep(.39,.98,abs(z.y));
 }
 float nearArc=abs(z.y+.09+.05*sin(3.*x+t));
 col+=mix(mid,high,.55+.42*cos(nearArc*166.+t+4.*x))*exp(-nearArc*33.)*1.6;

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
 <canvas {@attach print} aria-label="Starlight bends around a collapsed sun."></canvas>
 <header><small><b></b> Field notes　 /　01</small><h1>Event Horizon</h1></header>
 <footer><p>Starlight bends around a collapsed sun.</p><label>Gravity<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></footer>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #060611 l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#fff1b0;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:400 clamp(2.2rem,9.538461538461538vw,11rem)/.99 'Instrument Serif',serif;letter-spacing:-.05em;margin:.2em 0 0}
 footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.9em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:0px}
 input{min-height:48px;accent-color:#fff1b0;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#fff1b0}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,6.538461538461538vw)}main{align-content:end;gap:3dvh}footer{border-top:1px solid #fff7;padding-top:1em}main:after{background:linear-gradient(transparent 60%,#090a0ded)}}
</style>
