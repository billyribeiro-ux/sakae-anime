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
   uniform float time,aperture,delta;
   layout(location=0) in vec2 previous;
   out vec2 nextPos;
   out vec3 ink;
   float hash(float j){return fract(5321.43*sin(48.7*j+4.1));}
   mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
   void main(){
     float j=float(gl_VertexID),u=hash(j),v=hash(j+179.),w=hash(-j);
     float k=aperture,t=time*0.66+2.*k,b=6.283185*u;
     vec2 origin=vec2(2.7*u-1.35,(v-.5)*(.2+.74*u)+.28*cos(b-.4));
     vec2 p=previous;
     if(delta<0.||length(p)>2.8||fract(w+.17*time)<max(0.,delta)*.17)p=origin;
     float r=length(p),x=p.x,y=p.y,a=atan(y,x+.00001);
     vec2 velocity=vec2(.22+.15*y,.28*sin(3.*x+6.*y+t));
     nextPos=p+velocity*abs(delta)*(.32+k);
     gl_Position=vec4(nextPos*min(size.x,size.y)/size,0.,1.);
     gl_PointSize=2.4+5.3*pow(w,3.);
     ink=mix(mix(vec3(0.439,0.188,0.102),vec3(1.000,0.573,0.318),v),vec3(1.000,0.933,0.533),pow(w,6.));
   }`);
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   in vec3 ink;
   out vec4 pixel;
   void main(){float d=length(gl_PointCoord-.5);pixel=vec4(ink,.79*(1.-smoothstep(.08,.5,d)));}
   `);
   gl.transformFeedbackVaryings(program,['nextPos'],gl.INTERLEAVED_ATTRIBS);
   gl.linkProgram(program);
   gl.useProgram(program);
   const loc=(key:string)=>gl.getUniformLocation(program,key);
   const [size,clock,amount]=['size','time','aperture'].map(loc);
   const feedback=gl.createTransformFeedback(),step=loc('delta');
   const buffers=[0,1].map(()=>{
     const b=gl.createBuffer();
     gl.bindBuffer(gl.ARRAY_BUFFER,b);
     gl.bufferData(gl.ARRAY_BUFFER,11000*8,gl.DYNAMIC_COPY);
     return b;
   });
   gl.enable(gl.BLEND);
   gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
   gl.enableVertexAttribArray(0);
   gl.clearColor(0.1255,0.0549,0.0431,1);
   let side=0,dt=-.08;
   let frame=0,elapsed=0,prev=0;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   draw=()=>{
     gl.uniform1f(clock,elapsed);
     gl.uniform1f(amount,untrack(()=>focus)/100);
     gl.clear(gl.COLOR_BUFFER_BIT);
     gl.uniform1f(step,dt);
     gl.bindBuffer(gl.ARRAY_BUFFER,buffers[side]);
     gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
     side=1-side;
     gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,feedback);
     gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,buffers[side]);
     gl.beginTransformFeedback(gl.POINTS);
     gl.drawArrays(gl.POINTS,0,11000);
     gl.endTransformFeedback();
     gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,null);
     gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);
     dt=-.08;

   };
   const loop=(ms:number)=>{
     dt=prev?Math.min(.07,(ms-prev)*.001):-.08;
     elapsed+=Math.max(0,dt);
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
     gl.deleteTransformFeedback(feedback);
     for(const b of buffers)gl.deleteBuffer(b);
     gl.deleteProgram(program);
     gl.getExtension('WEBGL_lose_context')?.loseContext();
   };
 };
</script>
<main>
 <canvas {@attach print} aria-label="Desert dust forms scallops on the horizon."></canvas>
 <header><small><b></b> Particle Currents　 /　04</small><h1>Sandstorm</h1></header>
 <aside><p>Desert dust forms scallops on the horizon.</p><label>Wind<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></aside>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #200e0b l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#ffee88;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:570 clamp(1.6rem,12.666666666666666vw,11rem)/.99 'Newsreader Variable',serif;letter-spacing:-.05em;margin:.2em 0 0}
 aside{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:0px}
 input{min-height:48px;accent-color:#ffee88;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#ffee88}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,9.444444444444445vw)}main{padding:0}canvas{left:31%;width:69%}main:after{display:none}header,aside{width:26vw;margin:5dvh 2.5vw}h1{font-size:3.4444444444444446vw}input{width:8vw}aside{flex-direction:column;align-items:start}}
</style>
