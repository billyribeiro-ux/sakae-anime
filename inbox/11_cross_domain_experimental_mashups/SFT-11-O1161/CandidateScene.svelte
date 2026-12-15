<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 import { untrack } from 'svelte';
 import type { Attachment } from 'svelte/attachments';
 let dial=$state(40);
 let refresh=()=>{};
 const film: Attachment<HTMLCanvasElement> = node=>{
   const ctx=node.getContext('2d',{alpha:false});
   if(!ctx)return;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   let frame=0,last=0,clock=0;
   const palette=[[7, 27, 39], [20, 87, 88], [60, 152, 128], [239, 165, 76], [255, 244, 145]];
   let plate:ImageData;
   const {sin,cos,abs,floor,max,min}=Math;
   const frac=(v:number)=>v-floor(v);
   const hash=(a:number,b=0)=>frac(sin(a*17.29+b*113.2)*1093.13);
   refresh=()=>{
     const k=untrack(()=>dial)*.01,t=clock*0.95+k*3;
     const w=node.width,h=node.height,s=Math.min(w,h);
     for(let j=0;j<h;j++){
       const y=(h-2*j)/s;
       for(let i=0;i<w;i++){
         const x=(2*i-w)/s;
         const u=x-.84*sin(t*.58);
         let light=.63-.24*y;
         if(y<-.13)light=.22+.18*cos(43*y+2*x+t)+k*.29*hash(i,j);
         if(abs(u)<.39+y&&y>-.13&&y<.02)light=.07;
         if(abs(u)<.19&&y>.02&&y<.14)light=frac(u*16)>.6?.99:.1;
         const d=(i%2)*.5+((i+j)%2)*.25;
         const c=palette[max(0,min(4,floor(light*4+d)))];
         const offset=(j*w+i)*4;
         plate.data[offset]=c[0];plate.data[offset+1]=c[1];plate.data[offset+2]=c[2];plate.data[offset+3]=255;
       }
     }
     ctx.putImageData(plate,0,0);
   };
   const step=(ms:number)=>{
     if(last)clock+=Math.min(.09,(ms-last)*.001);
     last=ms;
     refresh();
     frame=requestAnimationFrame(step);
   };
   const fit=()=>{
     cancelAnimationFrame(frame);
     last=0;
     const z=Math.min(2,310/Math.max(node.clientWidth,node.clientHeight));
     node.width=Math.max(1,Math.round(node.clientWidth*z));
     node.height=Math.max(1,Math.round(node.clientHeight*z));
     plate=ctx.createImageData(node.width,node.height);
     refresh();
     if(!document.hidden&&!reduce.matches)frame=requestAnimationFrame(step);
   };
   const adjust=new ResizeObserver(fit);
   adjust.observe(node);
   document.addEventListener('visibilitychange',fit);
   reduce.addEventListener('change',fit);
   fit();
   return ()=>{
     cancelAnimationFrame(frame);
     document.removeEventListener('visibilitychange',fit);
     reduce.removeEventListener('change',fit);
     adjust.disconnect();
     refresh=()=>{};
   };
 };
</script><main>
 <canvas aria-label="A ferry trails its reflection across the inlet." {@attach film}></canvas>
 <section><small>Pixel Cinema　 № 06</small><h1>First ferry</h1></section>
 <aside><p>A ferry trails its reflection across the inlet.</p><label>Wake<input type="range" value={dial} oninput={e=>{dial=+e.currentTarget.value;refresh()}}/><output>{dial}</output></label></aside>
</main>
<style>
 main{min-height:100dvh;background:oklch(from #071b27 l c h);color:#fffae7;isolation:isolate;position:relative;overflow:clip;display:grid;align-content:space-between;padding:5dvh 5vw;box-sizing:border-box;font:500 16px/1.3 system-ui}
 canvas,main:before{position:absolute;inset:0;z-index:-2;width:100%;height:100%;image-rendering:pixelated}
 main:before{content:'';background:linear-gradient(#0b0813cc,transparent 29% 63%,#040408de);z-index:-1}
 h1{font:730 clamp(1.7rem,10.5vw,9rem)/.96 "Rethink Sans Variable",serif;letter-spacing:-.05em;margin:.18em 0}
 small{font:12px monospace;text-transform:uppercase;letter-spacing:.09em;border-bottom:2px solid;padding-bottom:4px}
 label,aside{display:flex;align-items:center;justify-content:space-between;gap:1em}
 aside{flex-wrap:wrap}
 p{max-width:28ch;text-wrap:balance;margin:0;font-size:clamp(1rem,1.4vw,1.5rem)}
 label{font:13px monospace;background:#fff491;color:#071b27;padding:0 1rem;border-radius:9px}
 input{width:clamp(95px,20vw,260px);min-height:46px;margin:0;accent-color:#145758;cursor:pointer}
 output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{background:white}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(12dvh,7.8vw)}section{text-align:center}aside{justify-content:center}}
</style>
