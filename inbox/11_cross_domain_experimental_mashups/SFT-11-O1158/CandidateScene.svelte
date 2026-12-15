<script lang="ts">
  import '@fontsource-variable/archivo';
 import { untrack } from 'svelte';
 import type { Attachment } from 'svelte/attachments';
 let dial=$state(40);
 let refresh=()=>{};
 const film: Attachment<HTMLCanvasElement> = node=>{
   const ctx=node.getContext('2d',{alpha:false});
   if(!ctx)return;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   let frame=0,last=0,clock=0;
   const palette=[[49, 21, 36], [128, 36, 58], [212, 89, 49], [248, 167, 70], [255, 243, 189]];
   let plate:ImageData;
   const {sin,hypot,abs,floor,max,min}=Math;
   const frac=(v:number)=>v-floor(v);

   refresh=()=>{
     const k=untrack(()=>dial)*.01,t=clock*0.74+k*3;
     const w=node.width,h=node.height,s=Math.min(w,h);
     for(let j=0;j<h;j++){
       const y=(h-2*j)/s;
       for(let i=0;i<w;i++){
         const x=(2*i-w)/s;
         let light=.62-.18*y;
         if(hypot(x+.46+.13*sin(t*.4),y-.44)<.24)light=1;
         for(let j=0;j<4;j++){
           if(y<.08-.21*j+.17*sin(3*x+j*3+t*.4)+.15*k*sin(5*x+j))light=.48-j*.12;
         }
         const u=x+.32*sin(t*.37),z=y+.18;
         const gap=abs(frac((u+.6)*2.5)-.5)*.4;
         if(abs(u)<.6&&((gap<.16&&z<.15-.41*gap&&z>-.04)||(abs(gap-.092)<.021&&z>-.24&&z<0)))light=.02;
         if(y<-.43+.11*sin(x*2+t*.18))light=.04;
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
 <canvas aria-label="Caravans cross a white sun in an endless dune field." {@attach film}></canvas>
 <section><small>Pixel Cinema　 № 03</small><h1>Sand sea</h1></section>
 <footer><p>Caravans cross a white sun in an endless dune field.</p><label>Heat<input type="range" value={dial} oninput={e=>{dial=+e.currentTarget.value;refresh()}}/><output>{dial}</output></label></footer>
</main>
<style>
 main{min-height:100dvh;background:oklch(from #311524 l c h);color:#fffae7;isolation:isolate;position:relative;overflow:clip;display:grid;align-content:space-between;padding:5dvh 5vw;box-sizing:border-box;font:500 16px/1.3 system-ui}
 canvas,main:before{position:absolute;inset:0;z-index:-2;width:100%;height:100%;image-rendering:pixelated}
 main:before{content:'';background:linear-gradient(#0b0813cc,transparent 29% 63%,#040408de);z-index:-1}
 h1{font:730 clamp(1.7rem,14.5vw,9rem)/.96 "Archivo Variable",serif;letter-spacing:-.05em;margin:.18em 0}
 small{font:12px monospace;text-transform:uppercase;letter-spacing:.09em;border-bottom:2px solid;padding-bottom:4px}
 label,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 footer{flex-wrap:wrap}
 p{max-width:28ch;text-wrap:balance;margin:0;font-size:clamp(1rem,1.4vw,1.5rem)}
 label{font:13px monospace;background:#fff3bd;color:#311524;padding:0 1rem;border-radius:9px}
 input{width:clamp(95px,20vw,260px);min-height:46px;margin:0;accent-color:#80243a;cursor:pointer}
 output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{background:white}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(12dvh,10vw)}main{align-content:end;gap:1em}footer{padding-top:1em;border-top:1px solid}main:before{background:linear-gradient(transparent 48%,#050512eb)}}
</style>
