<script lang="ts">
  import '@fontsource-variable/archivo';
 import { untrack } from 'svelte';
 import type { Attachment } from 'svelte/attachments';
 let focus=$state(36);
 let draw=()=>{};
 const print: Attachment<HTMLCanvasElement> = surface=>{
   const gl=surface.getContext('webgl2',{alpha:false,antialias:false});
   if(!gl)return;
   let program=gl.createProgram()!;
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
     vec3 dark=vec3(0.031,0.043,0.106),low=vec3(0.153,0.298,0.859),mid=vec3(0.161,0.761,1.000),high=vec3(1.000,0.384,0.267),col=dark;
     
     vec2 q=vec2(x,1.8*y-.52*x);
     float z=length(q),h=atan(q.y,q.x+.0001);
     float lane=floor(z*28.);
     col=mix(dark,low,.37*exp(-abs(z-.81)*4.));
     if(z>.41&&z<1.22){
       col+=mix(mid,high,step(.5,rng(vec2(lane))))*smoothstep(.63,1.,fract(h*2.+rng(vec2(lane))*4.+t*(.28+lane*.01)))*(1.-smoothstep(.11,.47,abs(fract(z*28.)-.5)));
     }

     pixel=vec4(col+.039*(rng(gl_FragCoord.xy)-.5),1.);
   }`);
   gl.linkProgram(program);
   gl.useProgram(program);
   const loc=(key:string)=>gl.getUniformLocation(program,key);
   const [size,clock,amount]=['size','time','aperture'].map(loc);
   const film=program, tex=gl.createTexture(), buffer=gl.createFramebuffer();
   gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
   for(const dir of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,dir,gl.CLAMP_TO_EDGE);
   program=gl.createProgram()!;
   stage(gl.VERTEX_SHADER,'void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);}');
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   uniform sampler2D image;
   uniform float phase;
   out vec4 screen;
   void main(){
     vec2 s=vec2(textureSize(image,0)),u=gl_FragCoord.xy/s,p=(u-.5)*s/min(s.x,s.y);
     float r=length(p);u+=p*.16*smoothstep(.44,.1+.45,r)*sin(r*42.-phase);vec2 d=p*.009;
     screen=vec4(texture(image,u+d).r,texture(image,u).g,texture(image,u-d).b,1.);
   }`);
   gl.linkProgram(program);
   const phase=loc('phase');
   let frame=0,elapsed=0,prev=0;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   draw=()=>{
     gl.bindFramebuffer(gl.FRAMEBUFFER,buffer);
     gl.useProgram(film);
     gl.uniform1f(clock,elapsed);
     gl.uniform1f(amount,untrack(()=>focus)/100);
     gl.drawArrays(gl.TRIANGLES,0,3);
     gl.bindFramebuffer(gl.FRAMEBUFFER,null);
     gl.useProgram(program);
     gl.uniform1f(phase,elapsed+untrack(()=>focus)*.08);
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
     const s=Math.min(1.5,1050/surface.clientWidth);
     surface.width=Math.round(surface.clientWidth*s);
     surface.height=Math.round(surface.clientHeight*s);
     gl!.viewport(0,0,surface.width,surface.height);
     gl!.bindFramebuffer(gl!.FRAMEBUFFER,buffer);
     gl!.texImage2D(gl!.TEXTURE_2D,0,gl!.RGBA,surface.width,surface.height,0,gl!.RGBA,gl!.UNSIGNED_BYTE,null);
     gl!.framebufferTexture2D(gl!.FRAMEBUFFER,gl!.COLOR_ATTACHMENT0,gl!.TEXTURE_2D,tex,0);
     gl!.useProgram(film);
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
     gl.deleteTexture(tex);
     gl.deleteFramebuffer(buffer);
     gl.deleteProgram(film);
     gl.deleteProgram(program);
     gl.getExtension('WEBGL_lose_context')?.loseContext();
   };
 };
</script>
<main>
 <canvas {@attach print} aria-label="An orbital motorway races around a dark core."></canvas>
 <section><small><b></b> Optical Cinema　 /　03</small><h1>Ring road</h1></section>
 <footer><p>An orbital motorway races around a dark core.</p><label>Lens<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></footer>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #080b1b l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#ff6244;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:730 clamp(1.6rem,12.666666666666666vw,11rem)/.99 'Archivo Variable',serif;letter-spacing:-.05em;margin:.2em 0 0}
 footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:10px}
 input{min-height:48px;accent-color:#ff6244;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#ff6244}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,9.444444444444445vw)}section{display:flex;align-items:center;justify-content:space-between;flex-direction:row-reverse}h1{font-size:min(7dvh,5vw);margin:0}}
</style>
