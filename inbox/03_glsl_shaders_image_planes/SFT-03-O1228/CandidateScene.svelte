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
   uniform sampler2D enamel;
   float mapScene(vec3 q){
     float t=time*.54+aperture*3.,k=aperture;
     q.xz*=rot(t);q.yz*=rot(.6+.38*cos(t));
     float h=.21+.09*k;q.y-=clamp(round(q.y/h),-2.,2.)*h;return max(length(q.xz)-.57,abs(q.y)-.046)-.036;
   }
   void main(){
     float k=aperture, t=time*0.6+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.81+k*.52;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.125,0.055,0.094),low=vec3(0.514,0.161,0.192),mid=vec3(0.996,0.514,0.529),high=vec3(0.992,0.894,0.725),col=dark;
     vec3 eye=vec3(0,0,3.1),ray=normalize(vec3(p,-2.75)),q;
     col=mix(dark,low,.52*exp(-.93*r*r));
     float depth=0.,d;
     for(int i=0;i<54;i++){
       q=eye+ray*depth;
       d=mapScene(q);
       if(d<.0016||depth>5.)break;
       depth+=d*.75;
     }
     if(d<.003){
       vec2 e=vec2(.003,0);
       vec3 n=normalize(vec3(mapScene(q+e.xyy),mapScene(q+e.yxy),mapScene(q+e.yyx))-d);
       vec3 h=reflect(ray,n);
       float g=clamp(1.+dot(ray,n),0.,1.);
       col=texture(enamel,vec2(.5+.31*h.y+.11*h.x+.06*sin(t),.5)).rgb;
       col*=.67+.32*n.y;
       col+=high*(pow(g,3.)+.71*pow(max(0.,dot(h,normalize(vec3(.7,1,-.4)))),24.));
     }
     pixel=vec4(col+.039*(rng(gl_FragCoord.xy)-.5),1.);
   }`);
   gl.linkProgram(program);
   gl.useProgram(program);
   const loc=(key:string)=>gl.getUniformLocation(program,key);
   const [size,clock,amount]=['size','time','aperture'].map(loc);
   const lut=gl.createTexture();
   gl.bindTexture(gl.TEXTURE_2D,lut);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,8,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([32,14,24,131,41,49,254,131,135,253,228,185,131,41,49,32,14,24,254,131,135,253,228,185]));
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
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
     const s=Math.min(1.5,670/surface.clientWidth);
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
     gl.deleteTexture(lut);
     gl.deleteProgram(program);
     gl.getExtension('WEBGL_lose_context')?.loseContext();
   };
 };
</script>
<main>
 <canvas {@attach print} aria-label="Five candy wafers balance on their edges."></canvas>
 <section><small><b></b> Prismatic Studies　 /　03</small><h1>Candy stack</h1></section>
 <footer><p>Five candy wafers balance on their edges.</p><label>Spacing<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></footer>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #200e18 l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#fde4b9;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:400 clamp(1.6rem,10.363636363636363vw,11rem)/.99 'Instrument Serif',serif;letter-spacing:-.05em;margin:.2em 0 0}
 footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:10px}
 input{min-height:48px;accent-color:#fde4b9;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#fde4b9}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,7.7272727272727275vw)}main{align-content:center;padding-left:69vw;gap:5dvh}canvas{width:66%}main:after{display:none}h1{font-size:2.8181818181818183vw}footer{flex-direction:column;align-items:start}input{width:8vw}}
</style>
