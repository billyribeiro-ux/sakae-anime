<script lang="ts">
  import '@fontsource-variable/fraunces';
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
   uniform sampler2D weft; uniform vec2 target;
   void main(){
     float k=aperture, t=time*0.66+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.81+k*.52;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.133,0.114,0.231),low=vec3(0.361,0.251,0.812),mid=vec3(0.820,0.302,0.584),high=vec3(0.969,0.937,0.682),col=dark;
     vec2 s=size/min(size.x,size.y);
     vec2 q=p-(target-.5)*s*2.+vec2(.19*cos(t),.21*sin(t*.61));
     float d=length(q),h=atan(q.y,q.x+.00001);
     vec2 uv=p*.47+.5;
     uv-=q*(.34+k*.21)*(1.-smoothstep(.26,.81,d));
     col=texture(weft,uv).rgb;
     pixel=vec4(col+.039*(rng(gl_FragCoord.xy)-.5),1.);
   }`);
   gl.linkProgram(program);
   gl.useProgram(program);
   const loc=(key:string)=>gl.getUniformLocation(program,key);
   const [size,clock,amount]=['size','time','aperture'].map(loc);
   const atlas=document.createElement('canvas');
   atlas.width=atlas.height=720;
   const ctx=atlas.getContext('2d')!;
   ctx.fillStyle='#221d3b';
   ctx.fillRect(0,0,720,720);
   ctx.translate(360,360);
   const inks=['#5c40cf','#d14d95','#f7efae'];
   for(let j=0;j<100;j++){
     ctx.fillStyle=ctx.strokeStyle=inks[j%3];
     ctx.save();
     ctx.beginPath();ctx.arc(j%10*72-324,Math.floor(j/10)*72-324,31,0,Math.PI*2);ctx.fill();
     ctx.restore();
   }
   const tex=gl.createTexture();
   gl.bindTexture(gl.TEXTURE_2D,tex);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);
   gl.generateMipmap(gl.TEXTURE_2D);
   const target=loc('target');
   let px=.5,py=.5;
   const move=(event:PointerEvent)=>{
     const b=surface.getBoundingClientRect();
     px=(event.clientX-b.left)/b.width;
     py=1-(event.clientY-b.top)/b.height;
     draw();
   };
   surface.addEventListener('pointermove',move);
   surface.addEventListener('pointerdown',move);
   let frame=0,elapsed=0,prev=0;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   draw=()=>{
     gl.uniform2f(target,px,py);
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
     surface.removeEventListener('pointermove',move);
     surface.removeEventListener('pointerdown',move);
     gl.deleteTexture(tex);
     gl.deleteProgram(program);
     gl.getExtension('WEBGL_lose_context')?.loseContext();
   };
 };
</script>
<main>
 <canvas {@attach print} aria-label="An ink grid swims through a fisheye lens."></canvas>
 <header><small><b></b> Image Warps　＋　04</small><h1>Spot check</h1></header>
 <aside><p>An ink grid swims through a fisheye lens.</p><label>Force<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></aside>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #221d3b l c h);color:#fff9ef}
 main{outline:1px solid #fff6;outline-offset:-1.6vmin}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{pointer-events:none;content:"";background:linear-gradient(#06060bf2,#06060ba8 16%,transparent 34%,transparent 63%,#07080da6 81%,#07080df7);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{border-radius:50%;width:1em;height:1em;background:#f7efae;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{text-shadow:0 2px .19em #090914d4;font:570 clamp(1.6rem,11.4vw,11rem)/.99 'Fraunces Variable',serif;letter-spacing:-.05em;margin:.21em 0 0}
 aside{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{ text-shadow:0 1px 3px #070810;margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#151518dc;border:1px solid #fff6;border-radius:4px}
 input{min-height:48px;accent-color:#f7efae;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#f7efae}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,8.5vw)}header{writing-mode:vertical-rl;position:absolute;top:6dvh;left:4vw}main{align-content:end}aside{flex-direction:column;align-items:end;text-align:right}main:after{background:linear-gradient(90deg,#080815df,transparent 24%),linear-gradient(transparent 67%,#07080de8)}}
</style>
