<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 import { untrack } from 'svelte';
 import type { Attachment } from 'svelte/attachments';
 let dial=$state(40);
 let refresh=()=>{};
 const film: Attachment<HTMLCanvasElement> = node=>{
   const ctx=node.getContext('2d',{alpha:false});
   if(!ctx)return;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   let frame=0,last=0,clock=0;
   const palette=[[14, 22, 55], [36, 55, 117], [37, 132, 173], [237, 154, 116], [255, 242, 187]];
   let plate:ImageData;
   const {sin,cos,abs,floor,max,min,exp}=Math;

   refresh=()=>{
     const k=untrack(()=>dial)*.01,t=clock*0.6+k*3;
     const w=node.width,h=node.height,s=Math.min(w,h);
     for(let j=0;j<h;j++){
       const y=(h-2*j)/s;
       for(let i=0;i<w;i++){
         const x=(2*i-w)/s;
         const g=.38-y;
         let light=.38-.15*y+.11*cos(x*4+t);
         if(abs(y-.38)<.016+abs(x)*.08&&x*cos(t)>0)light+=.52*abs(cos(t));
         if(g>0&&abs(x)<.066+g*.06)light=g<.12?.96:.08;
         if(y<-.36+.13*cos(5*x)+.06*sin(13*x))light=.05;
         if(y<-.49)light=.26+.12*sin(54*y+t+sin(x*11))+.5*k*exp(-6*abs(x));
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
 <canvas aria-label="A lighthouse cuts through fog at dusk." {@attach film}></canvas>
 <article><small>Pixel Cinema　 № 01</small><h1>Blue hour</h1></article>
 <footer><p>A lighthouse cuts through fog at dusk.</p><label>Beacon<input type="range" value={dial} oninput={e=>{dial=+e.currentTarget.value;refresh()}}/><output>{dial}</output></label></footer>
</main>
<style>
 main{min-height:100dvh;background:oklch(from #0e1637 l c h);color:#fffae7;isolation:isolate;position:relative;overflow:clip;display:grid;align-content:space-between;padding:5dvh 5vw;box-sizing:border-box;font:500 16px/1.3 system-ui}
 canvas,main:before{position:absolute;inset:0;z-index:-2;width:100%;height:100%;image-rendering:pixelated}
 main:before{content:'';background:linear-gradient(#0b0813cc,transparent 29% 63%,#040408de);z-index:-1}
 h1{font:730 clamp(1.7rem,12.9vw,9rem)/.96 "Bricolage Grotesque Variable",serif;letter-spacing:-.05em;margin:.18em 0}
 small{font:12px monospace;text-transform:uppercase;letter-spacing:.09em;border-bottom:2px solid;padding-bottom:4px}
 label,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 footer{flex-wrap:wrap}
 p{max-width:28ch;text-wrap:balance;margin:0;font-size:clamp(1rem,1.4vw,1.5rem)}
 label{font:13px monospace;background:#fff2bb;color:#0e1637;padding:0 1rem;border-radius:0px}
 input{width:clamp(95px,20vw,260px);min-height:46px;margin:0;accent-color:#243775;cursor:pointer}
 output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{background:white}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(12dvh,9.6vw)}main{padding-right:71vw;align-content:space-between;gap:2em}canvas{width:68%;left:32%}main:before{display:none}footer{align-items:start;flex-direction:column}input{width:8vw}h1{font-size:3.6vw}}
</style>
