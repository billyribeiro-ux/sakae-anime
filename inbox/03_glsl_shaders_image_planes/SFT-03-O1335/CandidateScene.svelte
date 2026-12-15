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
   stage(gl.VERTEX_SHADER,'void main(){gl_Position=vec4(vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.,0.,1.);}');
   stage(gl.FRAGMENT_SHADER,`precision highp float;
   uniform vec2 size;
   uniform float time, aperture;
   out vec4 pixel;
   mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
   float rng(vec2 u){vec3 q=fract(u.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   uniform sampler2D plate;
   float bevel(vec2 q,float t,float k){
     return .74*abs(q.y-.38*cos(q.x*4.+t))-.17;
   }
   void main(){
     float k=aperture, t=time*0.6+k*3.4;
     vec2 p=(2.*gl_FragCoord.xy-size)/min(size.x,size.y);
     p*=.81+k*.52;
     float x=p.x,y=p.y,r=length(p),a=atan(y,x+.00001);
     vec3 dark=vec3(0.090,0.082,0.118),low=vec3(0.388,0.224,0.408),mid=vec3(0.788,0.522,0.286),high=vec3(1.000,0.808,0.553),col=dark;
     vec2 q=rot(.24*sin(t*.48))*p;
     float d=bevel(q,t,k);
     vec2 e=vec2(.003,0.);
     vec2 normal=vec2(bevel(q+e.xy,t,k)-d,bevel(q+e.yx,t,k)-d)/.003;
     vec2 u=.5+q*.57+vec2(t*.091,.055*sin(.53*t));
     float shine=clamp(dot(normal,vec2(.69,.71)),.0,1.);
     col=mix(dark,texture(plate,u).rgb,.23+.16*sin(q.y*4.+t));
     if(d<.0){
       vec2 lens=u+normal*(.17+k*.27)*exp(5.*d);
       vec2 ca=normal*.012;
       col=vec3(texture(plate,lens+ca).r,texture(plate,lens).g,texture(plate,lens-ca).b);
       col=mix(col,vec3(1.),.56*pow(shine,6.)*exp(3.*d));
     }
     col+=vec3(.72,.84,.91)*exp(-110.*abs(d))*(.28+.7*shine);
     pixel=vec4(col+.039*(rng(gl_FragCoord.xy)-.5),1.);
   }`);
   gl.linkProgram(program);
   gl.useProgram(program);
   const loc=(key:string)=>gl.getUniformLocation(program,key);
   const [size,clock,amount]=['size','time','aperture'].map(loc);
   const panel=document.createElement('canvas');
   panel.width=panel.height=512;
   const brush=panel.getContext('2d')!;
   const texture=gl.createTexture();
   brush.fillStyle='#17151e';
   brush.fillRect(0,0,512,512);
   const swatches=['#633968','#c98549','#ffce8d'];
   for(let i=0;i<32;i++){
     brush.fillStyle=swatches[i%3];
     brush.save();brush.translate(256,256);brush.rotate(0.62);brush.fillRect(-435,i*22-352,870,16);brush.restore();
   }
   gl.bindTexture(gl.TEXTURE_2D,texture);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,panel);
   gl.generateMipmap(gl.TEXTURE_2D);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.MIRRORED_REPEAT);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.MIRRORED_REPEAT);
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
     const s=Math.min(1.5,860/surface.clientWidth);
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
     gl.deleteTexture(texture);
     gl.deleteProgram(program);
     gl.getExtension('WEBGL_lose_context')?.loseContext();
   };
 };
</script>
<main>
 <canvas {@attach print} aria-label="A bent glass strip concentrates the light into a thin seam."></canvas>
 <header><small><b></b> Crystal Optics　 /　10</small><h1>Light sheet</h1></header>
 <footer><p>A bent glass strip concentrates the light into a thin seam.</p><label>Bevel<input type="range" value={focus} oninput={event=>{focus=+event.currentTarget.value;draw()}}/><output>{focus}</output></label></footer>
</main>
<style>
 main{font:500 16px/1.4 system-ui;position:relative;isolation:isolate;overflow:clip;box-sizing:border-box;min-height:100dvh;display:grid;align-content:space-between;padding:5dvh 5vw;background:oklch(from #17151e l c h);color:#fff9ef}
 canvas,main:after{position:absolute;inset:0;width:100%;height:100%;z-index:-2}
 main:after{content:"";background:linear-gradient(#06060bc9,transparent 29%,transparent 64%,#07080de5);z-index:-1}
 small{display:flex;gap:.9rem;align-items:center;text-transform:uppercase;font:12px monospace;letter-spacing:.13em}
 b{width:1em;height:1em;background:#ffce8d;clip-path:polygon(0 42%,42% 42%,42% 0,58% 0,58% 42%,100% 42%,100% 58%,58% 58%,58% 100%,42% 100%,42% 58%,0 58%)}
 h1{font:570 clamp(1.6rem,10.363636363636363vw,11rem)/.99 'Newsreader Variable',serif;letter-spacing:-.05em;margin:.2em 0 0}
 footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:1em 2em;align-items:center}
 p{margin:0;font-size:clamp(1rem,1.36vw,1.6rem);max-width:28ch;text-wrap:balance}
 label{display:flex;align-items:center;justify-content:space-between;gap:.75em;font:13px monospace;padding:0 1.35em;background:#091018c7;border:1px solid #fff6;border-radius:0px}
 input{min-height:48px;accent-color:#ffce8d;width:clamp(100px,21vw,285px);margin:0;cursor:pointer}output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{border-color:#ffce8d}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(11dvh,7.7272727272727275vw)}main{padding:0}canvas{left:31%;width:69%}main:after{display:none}header,footer{width:26vw;margin:5dvh 2.5vw}h1{font-size:2.8181818181818183vw}input{width:8vw}footer{flex-direction:column;align-items:start}}
</style>
