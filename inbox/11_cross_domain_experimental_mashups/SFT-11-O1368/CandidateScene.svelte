<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 import { untrack } from 'svelte';
 import type { Attachment } from 'svelte/attachments';
 let dial=$state(40);
 let refresh=()=>{};
 const film: Attachment<HTMLCanvasElement> = node=>{
   const ctx=node.getContext('2d',{alpha:false});
   if(!ctx)return;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   let frame=0,last=0,clock=0;
   const mould=new Path2D('M-90 0A90 46 0 1 0 90 0A90 46 0 1 0 -90 0Z');
   const inks=['#5835a4','#dd36d9','#fcf3b3','#651652','#5835a4','#dd36d9','#180c28','#5835a4'];
   const {sin,cos,PI}=Math;
   refresh=()=>{
     const k=untrack(()=>dial)*.01,t=clock*1.02+k*3;
     const w=node.width,h=node.height,s=Math.min(w,h);
     ctx.fillStyle='#180c28';
     ctx.fillRect(0,0,w,h);
     ctx.save();
     ctx.translate(w/2,h/2);
     ctx.scale(s/720,s/720);
     ctx.globalCompositeOperation='source-over';
     for(let j=0;j<30;j++){
       const f=j/30,a=2*PI*f;
       ctx.save();
       ctx.rotate(k*.32*sin(t));ctx.translate(50*cos(a+t),f*421-195);ctx.scale(.42+1.65*sin(f*PI),.47);
       const sheen=ctx.createConicGradient(t*.42+a,0,0);
       inks.forEach((ink,l)=>sheen.addColorStop(l/(inks.length-1),ink));
       ctx.fillStyle=sheen;
       ctx.fill(mould,'evenodd');
       ctx.lineWidth=1.25;
       ctx.strokeStyle='#180c28';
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
 <canvas aria-label="A tower of polished rings lists to one side." {@attach film}></canvas>
 <header><small>Chromatic Objects　 № 23</small><h1>Spinning top</h1></header>
 <aside><p>A tower of polished rings lists to one side.</p><label>Lean<input type="range" value={dial} oninput={e=>{dial=+e.currentTarget.value;refresh()}}/><output>{dial}</output></label></aside>
</main>
<style>
 main{min-height:100dvh;background:oklch(from #180c28 l c h);color:#fffae7;isolation:isolate;position:relative;overflow:clip;display:grid;align-content:space-between;padding:5dvh 5vw;box-sizing:border-box;font:500 16px/1.3 system-ui}
 canvas,main:before{position:absolute;inset:0;z-index:-2;width:100%;height:100%;}
 main:before{content:'';background:linear-gradient(#0b0813cc,transparent 29% 63%,#040408de);z-index:-1}
 h1{font:730 clamp(1.7rem,9.7vw,9rem)/.96 "Space Grotesk Variable",serif;letter-spacing:-.05em;margin:.18em 0}
 small{font:12px monospace;text-transform:uppercase;letter-spacing:.09em;border-bottom:2px solid;padding-bottom:4px}
 label,aside{display:flex;align-items:center;justify-content:space-between;gap:1em}
 aside{flex-wrap:wrap}
 p{max-width:28ch;text-wrap:balance;margin:0;font-size:clamp(1rem,1.4vw,1.5rem)}
 label{font:13px monospace;background:#fcf3b3;color:#180c28;padding:0 1rem;border-radius:35px}
 input{width:clamp(95px,20vw,260px);min-height:46px;margin:0;accent-color:#5835a4;cursor:pointer}
 output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{background:white}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(12dvh,7.2vw)}main{align-content:end;gap:1em}aside{padding-top:1em;border-top:1px solid}main:before{background:linear-gradient(transparent 48%,#050512eb)}}
</style>
