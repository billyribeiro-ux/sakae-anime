<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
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
     float k=aperture, t=time*1.0+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.76+k*.65;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.078,0.027,0.110),low=vec3(0.502,0.212,0.392),mid=vec3(0.973,0.510,0.208),high=vec3(1.000,0.965,0.655),col=dark;
     
     vec2 tile=p*58.;
     float star=rng(floor(tile));
     float sparkle=max(0.,1.-length(fract(tile)-.5)*7.);
     col+=high*step(.905,star)*sparkle*(.64+.32*cos(star*240.+t*2.));

     vec2 v=rot(.3)*p;
     float u = length(v*vec2(.76,1.7));
     float w = atan(v.y,v.x);
     float facet = .54+.39*cos(floor(w*5.)*.58+t)+.07*cos(26.*u-4.*w+t);
     if(u<.62)col=low*(.27+.12*sin(5.*w+t)) + mid*pow(u/.62,5.)*facet;
     col+=high*exp(-abs(u-.62)*82.)*facet;
     for(int j=0;j<35;j++){
       float n=float(j);
       vec2 b=rot(.09*n+t*.14)*p;
       b.x-=.8+.12*sin(n*17.);
       float d=max(abs(b.x)+.3*abs(b.y),abs(b.y));
       if(d<.035+.028*cos(n*2.))col=mix(mid,dark,.46+.45*sin(n*71.+t+atan(b.y,b.x)));
     }
     col+=low*exp(-u)*.26;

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
 <div><canvas {@attach print} aria-label="a faceted obsidian lens and drifting shards"></canvas></div>
 <article><small>a faceted obsidian lens and drifting shards</small><h1>Lapilli</h1></article>
 <form><label>Focus<input type="range" min="0" max="100" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/></label></form>
</main>
<style>
 main{font:500 14px system-ui;position:relative;isolation:isolate;min-height:100dvh;background:oklch(from #14071c l c h);color:#fffaf0;overflow:clip}
 div{margin:0;position:absolute;inset:0;z-index:-1}
 canvas{width:100%;height:100%;display:block}
 h1{margin:.08em 0 0;letter-spacing:-.055em;font:730 clamp(2.5rem,15vw,10rem)/1 'Bricolage Grotesque Variable',serif}
 small{font:500 .72rem ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase}
 article{position:absolute;top:0;left:0;right:0;padding:5dvh 5vw 8dvh;background:linear-gradient(#000a,transparent)}
 form{position:absolute;bottom:5dvh;right:6vw}
 label{display:flex;gap:1rem;align-items:center;padding:0 1.25rem;background:#121215dc;border-radius:2rem;color:white}
 input{accent-color:white;cursor:ew-resize;margin:0;min-height:48px;width:min(45vw,12rem)}
 @media(hover: hover) and (pointer: fine){label:hover{outline:1px solid}}
 @media(min-width:800px) and (orientation:landscape){h1{font-size:min(13.714285714285714vw,21dvh)}article{top:auto;bottom:0;background:linear-gradient(transparent,#000c);padding:8dvh 4vw 4dvh}}
</style>
