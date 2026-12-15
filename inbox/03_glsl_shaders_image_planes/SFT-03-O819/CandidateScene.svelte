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
     float k=aperture, t=time*0.91+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.76+k*.65;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.075,0.031,0.188),low=vec3(0.333,0.169,0.682),mid=vec3(0.576,0.373,0.961),high=vec3(0.973,0.878,0.918),col=dark;
     
     vec2 tile=p*58.;
     float star=rng(floor(tile));
     float sparkle=max(0.,1.-length(fract(tile)-.5)*7.);
     col+=high*step(.905,star)*sparkle*(.64+.32*cos(star*240.+t*2.));

     vec2 b=rot(0.14+.12*sin(t*.4))*(p-vec2(.78,.92));
     vec2 q=b/1.16;
     float g=length(q);
     float h=sqrt(max(.0,1.-g*g));
     float light=clamp(dot(vec3(q,h),normalize(vec3(-.83,.35,.16+.28*cos(t*.81)))),.0,1.);
     col+=mid*exp(-13.*abs(g-1.))*.52;
     float value=.14+.29*sin(q.x*11.+h*13.+t);
     if(g<1.)col=mix(dark,mix(low,high,value),light)+mid*pow(1.-h,4.)*light;

     vec2 m=vec2(-.36+.25*cos(t*.63),-.41-.21*sin(t*.63));
     vec2 d=rot(.61)*(p-m);float sphere=length(d);col+=mid*exp(-abs(d.x)*81.)*exp(-.85*abs(d.y));
     if(abs(d.x)<.053 && d.y<0.)col+=high*.47*pow(.5+.5*cos(32.*d.y+t*4.),4.);col+=mid*.035/(.08+abs(sphere-.16));
     if(sphere<.16)col=mix(dark,high,pow(sphere/.16,6.)*.9);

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
 <figure><canvas {@attach print} aria-label="a satellite in shadow"></canvas></figure>
 <aside><small>a satellite in shadow</small><h1>Nyx</h1></aside>
 <footer><label>Focus<input type="range" min="0" max="100" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/></label></footer>
</main>
<style>
 main{font:500 14px system-ui;position:relative;isolation:isolate;min-height:100dvh;background:oklch(from #130830 l c h);color:#fffaf0;overflow:clip}
 figure{margin:0;position:absolute;inset:0;z-index:-1}
 canvas{width:100%;height:100%;display:block}
 h1{margin:.08em 0 0;letter-spacing:-.055em;font:400 clamp(2.5rem,15vw,10rem)/1 'Instrument Serif',serif}
 small{font:500 .72rem ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase}
 aside{position:absolute;top:0;left:0;right:0;padding:5dvh 5vw 8dvh;background:linear-gradient(#000a,transparent)}
 footer{position:absolute;bottom:5dvh;right:6vw}
 label{display:flex;gap:1rem;align-items:center;padding:0 1.25rem;background:#121215dc;border-radius:2rem;color:white}
 input{accent-color:white;cursor:ew-resize;margin:0;min-height:48px;width:min(45vw,12rem)}
 @media(hover: hover) and (pointer: fine){label:hover{outline:1px solid}}
 @media(min-width:800px) and (orientation:landscape){h1{font-size:min(16vw,21dvh)}aside{top:auto;bottom:0;background:linear-gradient(transparent,#000c);padding:8dvh 4vw 4dvh;text-align:right}footer{right:auto;left:5vw}}
</style>
