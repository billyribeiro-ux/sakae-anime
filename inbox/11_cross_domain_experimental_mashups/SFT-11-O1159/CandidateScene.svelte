<script lang="ts">
  import '@fontsource-variable/fraunces';
 import { untrack } from 'svelte';
 import type { Attachment } from 'svelte/attachments';
 let dial=$state(40);
 let refresh=()=>{};
 const film: Attachment<HTMLCanvasElement> = node=>{
   const ctx=node.getContext('2d',{alpha:false});
   if(!ctx)return;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   let frame=0,last=0,clock=0;
   const palette=[[14, 13, 40], [51, 36, 100], [109, 81, 169], [49, 201, 203], [254, 230, 171]];
   let plate:ImageData;
   const {sin,hypot,floor,max,min}=Math;
   const frac=(v:number)=>v-floor(v);
   const hash=(a:number,b=0)=>frac(sin(a*17.29+b*113.2)*1093.13);
   refresh=()=>{
     const k=untrack(()=>dial)*.01,t=clock*0.81+k*3;
     const w=node.width,h=node.height,s=Math.min(w,h);
     for(let j=0;j<h;j++){
       const y=(h-2*j)/s;
       for(let i=0;i<w;i++){
         const x=(2*i-w)/s;
         const u=frac(x*1.5)-.5;
         let light=hypot(u,max(0,y-.24))<.42&&y>-.51?.44+.22*y+.11*sin(12*x):.06;
         if(frac(y*2+t*(1+hash(i))+hash(i))<.02+k*.06)light+=.41;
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
 <canvas aria-label="Rain slides down the panes of a midnight arcade." {@attach film}></canvas>
 <article><small>Pixel Cinema　 № 04</small><h1>Cathedral</h1></article>
 <aside><p>Rain slides down the panes of a midnight arcade.</p><label>Rain<input type="range" value={dial} oninput={e=>{dial=+e.currentTarget.value;refresh()}}/><output>{dial}</output></label></aside>
</main>
<style>
 main{min-height:100dvh;background:oklch(from #0e0d28 l c h);color:#fffae7;isolation:isolate;position:relative;overflow:clip;display:grid;align-content:space-between;padding:5dvh 5vw;box-sizing:border-box;font:500 16px/1.3 system-ui}
 canvas,main:before{position:absolute;inset:0;z-index:-2;width:100%;height:100%;image-rendering:pixelated}
 main:before{content:'';background:linear-gradient(#0b0813cc,transparent 29% 63%,#040408de);z-index:-1}
 h1{font:570 clamp(1.7rem,12.9vw,9rem)/.96 "Fraunces Variable",serif;letter-spacing:-.05em;margin:.18em 0}
 small{font:12px monospace;text-transform:uppercase;letter-spacing:.09em;border-bottom:2px solid;padding-bottom:4px}
 label,aside{display:flex;align-items:center;justify-content:space-between;gap:1em}
 aside{flex-wrap:wrap}
 p{max-width:28ch;text-wrap:balance;margin:0;font-size:clamp(1rem,1.4vw,1.5rem)}
 label{font:13px monospace;background:#fee6ab;color:#0e0d28;padding:0 1rem;border-radius:0px}
 input{width:clamp(95px,20vw,260px);min-height:46px;margin:0;accent-color:#332464;cursor:pointer}
 output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{background:white}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(12dvh,9.6vw)}article{display:flex;justify-content:space-between;align-items:center;flex-direction:row-reverse}h1{font-size:min(9dvh,5vw)}}
</style>
