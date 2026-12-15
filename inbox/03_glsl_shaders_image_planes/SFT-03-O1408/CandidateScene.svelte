<script lang="ts">
  import '@fontsource-variable/archivo';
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
   out vec3 point;
   out vec2 weave;
   mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
   vec3 surface(float u,float v,float t,float k){
     float a=u*6.283185,b=v*6.283185,x=u*2.-1.,y=v*2.-1.;
     float r=.094+.57*y*y;return vec3(r*sin(a+t*.14),.76*y,r*cos(a+t*.14));
   }
   void main(){
     int j=gl_InstanceID;
     vec2 base=vec2(j%32,j/32);
     int corners[6]=int[6](0,1,2,1,3,2);
     int c=corners[gl_VertexID];
     weave=base+vec2(c&1,c>>1);
     vec2 uv=weave/vec2(32.,34.);
     float t=time*0.48+aperture*3.;
     point=surface(uv.x,uv.y,t,aperture);
     point.xz*=rot(t*.62);
     point.yz*=rot(.31+.41*sin(t*.76));
     point.xy*=rot(0.59);
     gl_Position=vec4(point.xy*min(size.x,size.y)/size,point.z*.56,1.+point.z*.21);
   }`);
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   in vec3 point;
   in vec2 weave;
   out vec4 pixel;
   void main(){
     vec3 n=normalize(cross(dFdx(point),dFdy(point)));
     float l=.5+.5*dot(n,normalize(vec3(-.6,.8,.25)));
     vec3 enamel=mix(vec3(0.298,0.161,0.510),vec3(0.584,0.475,0.961),l);
     enamel=mix(enamel,vec3(0.882,1.000,0.733),pow(l,4.));
     vec2 line=abs(fract(weave+.5)-.5)/max(fwidth(weave),vec2(.00001));
     enamel*=.63+.37*smoothstep(0.,.92,min(line.x,line.y));
     pixel=vec4(enamel*(.84-.25*point.z),1.);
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
     gl.enable(gl.DEPTH_TEST);
     gl.clearColor(0.0902,0.051,0.1451,1);
     gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
     gl.drawArraysInstanced(gl.TRIANGLES,0,6,1088);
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
 <canvas {@attach print} aria-label="A pair of mirrored horns opens into space."></canvas>
 <article><small><b></b> Facet Studio　＋　08</small><h1>Divergence</h1></article>
 <div><p>A pair of mirrored horns opens into space.</p><label>Phase<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></div>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #170d25 l c h);color:#fff9ef}
 main{outline:1px solid #fff6;outline-offset:-1.6vmin}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{border-radius:50%;width:1em;height:1em;background:#e1ffbb;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{text-shadow:0 .05em .5em #10132144;font:730 clamp(1.6rem,11.4vw,11rem)/.99 'Archivo Variable',serif;letter-spacing:-.05em;margin:.21em 0 0}
 div{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#151518dc;border:1px solid #fff6;border-radius:4px}
 input{min-height:48px;accent-color:#e1ffbb;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#e1ffbb}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,8.5vw)}article{align-self:start}div{flex-direction:row-reverse}p{text-align:right}}
</style>
