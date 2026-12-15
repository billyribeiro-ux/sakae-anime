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
   const mould=new Path2D('M-5 201Q-46 70 -3 -81Q-34 -98 -33 -150L-16 -129L0 -160L17 -129L36 -150Q37 -100 3 -81Q-32 70 5 201Z');
   const inks=['#907624','#f3a00e','#fff494','#a1d381','#907624','#f3a00e','#082027','#907624'];
   const {sin,cos,PI}=Math;
   refresh=()=>{
     const k=untrack(()=>dial)*.01,t=clock*0.95+k*3;
     const w=node.width,h=node.height,s=Math.min(w,h);
     ctx.fillStyle='#082027';
     ctx.fillRect(0,0,w,h);
     ctx.save();
     ctx.translate(w/2,h/2);
     ctx.scale(s/720,s/720);
     ctx.globalCompositeOperation='screen';
     for(let j=0;j<9;j++){
       const f=j/9,a=2*PI*f;
       ctx.save();
       ctx.translate((j-4)*63,45+65*cos(a));ctx.rotate((.16+k*.24)*sin(t+a));ctx.scale(.88,.98+.23*cos(a*3+.2*t));
       const sheen=ctx.createConicGradient(t*.42+a,0,0);
       inks.forEach((ink,l)=>sheen.addColorStop(l/(inks.length-1),ink));
       ctx.globalAlpha=.49;
       ctx.fillStyle=sheen;
       ctx.fill(mould,'evenodd');
       ctx.lineWidth=1.25;
       ctx.strokeStyle='#082027';
       ctx.stroke(mould);
       ctx.restore();
     }
     ctx.restore();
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
     const z=Math.min(2,1270/Math.max(node.clientWidth,node.clientHeight));
     node.width=Math.max(1,Math.round(node.clientWidth*z));
     node.height=Math.max(1,Math.round(node.clientHeight*z));
     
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
 <canvas aria-label="Golden cups nod on slender, sweeping stems." {@attach film}></canvas>
 <article><small>Chromatic Objects　 № 22</small><h1>Buttercups</h1></article>
 <aside><p>Golden cups nod on slender, sweeping stems.</p><label>Breeze<input type="range" value={dial} oninput={e=>{dial=+e.currentTarget.value;refresh()}}/><output>{dial}</output></label></aside>
</main>
<style>
 main{min-height:100dvh;background:oklch(from #082027 l c h);color:#fffae7;isolation:isolate;position:relative;overflow:clip;display:grid;align-content:space-between;padding:5dvh 5vw;box-sizing:border-box;font:500 16px/1.3 system-ui}
 canvas,main:before{position:absolute;inset:0;z-index:-2;width:100%;height:100%;}
 main:before{content:'';background:linear-gradient(#0b0813cc,transparent 29% 63%,#040408de);z-index:-1}
 h1{font:730 clamp(1.7rem,11.6vw,9rem)/.96 "Rethink Sans Variable",serif;letter-spacing:-.05em;margin:.18em 0}
 small{font:12px monospace;text-transform:uppercase;letter-spacing:.09em;border-bottom:2px solid;padding-bottom:4px}
 label,aside{display:flex;align-items:center;justify-content:space-between;gap:1em}
 aside{flex-wrap:wrap}
 p{max-width:28ch;text-wrap:balance;margin:0;font-size:clamp(1rem,1.4vw,1.5rem)}
 label{font:13px monospace;background:#fff494;color:#082027;padding:0 1rem;border-radius:0px}
 input{width:clamp(95px,20vw,260px);min-height:46px;margin:0;accent-color:#907624;cursor:pointer}
 output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{background:white}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(12dvh,8.6vw)}article{display:flex;justify-content:space-between;align-items:center}h1{font-size:min(9dvh,5vw)}}
</style>
