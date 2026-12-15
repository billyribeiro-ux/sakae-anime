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
     float k=aperture, t=time*0.79+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.76+k*.65;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.039,0.027,0.118),low=vec3(0.427,0.129,0.686),mid=vec3(0.890,0.322,0.549),high=vec3(1.000,0.969,0.557),col=dark;
     
     float id=floor(x*18.);
     float mag=.1+.67*abs(sin(.34*id+t+.53*cos(id*2.+t)));
     vec3 hue=.61+.38*cos(id*.108+t*.4+vec3(0.,2.,4.));
     if(y<mag&&y>-.22*mag-.1&&fract(x*18.)<.74&&fract(y*34.)<.7)col=hue*(y<0.?.43:1.);
     col+=.13*hue*exp(-abs(y)*3.);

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
 <canvas {@attach print} aria-label="A ribbon of floating neon blocks."></canvas>
 <header><span>Light theatre　/　19</span><h1>Spectrum</h1></header>
 <footer><p>A ribbon of floating neon blocks.</p><label>Travel<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/></label></footer>
</main>
<style>
 main{background:oklch(from #0a071e l c h);color:#fff7ea;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;padding:5dvh 6vw;display:grid;align-content:space-between;font:500 15px/1.3 system-ui}
 canvas,main:before{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:before{content:"";background:linear-gradient(#0009,transparent 31%,transparent 65%,#090713b8);z-index:-1}
 h1{font:400 clamp(2.8rem,14.25vw,12rem)/.94 "Instrument Serif",serif;margin:.12em 0 0;letter-spacing:-.052em}
 span{font:12px monospace;letter-spacing:.13em;text-transform:uppercase}
 footer{display:flex;gap:1em 3em;flex-wrap:wrap;align-items:center;justify-content:space-between}
 p{margin:0;font-size:clamp(1rem,1.46vw,2rem);max-width:29ch}
 label{display:flex;align-items:center;justify-content:space-between;gap:1.1em;padding:0 1.4em;background:#fff7ea;color:#0f1123;border-radius:0px}
 input{min-height:49px;accent-color:#19172a;width:clamp(9rem,17vw,280px);margin:0;cursor:pointer}
 @media(hover: hover) and (pointer: fine){input:hover{accent-color:#d93523}}
 @media(min-width:870px) and (orientation:landscape){h1{font-size:min(14dvh,11.75vw)}main{padding:4dvh 3vw}header{writing-mode:vertical-rl;position:absolute;left:3vw;top:5dvh}h1{font-size:11dvh}footer{flex-direction:column;align-items:end;margin-top:70dvh;text-align:right}}
</style>
