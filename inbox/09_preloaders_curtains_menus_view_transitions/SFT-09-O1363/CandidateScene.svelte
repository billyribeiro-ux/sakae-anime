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
   const mould=new Path2D('M-97 -31H97V31H-97Z');
   const inks=['#943516','#c55514','#fffadd','#f2c641','#943516','#c55514','#1a1610','#943516'];
   const {sin,PI}=Math;
   refresh=()=>{
     const k=untrack(()=>dial)*.01,t=clock*1.09+k*3;
     const w=node.width,h=node.height,s=Math.min(w,h);
     ctx.fillStyle='#1a1610';
     ctx.fillRect(0,0,w,h);
     ctx.save();
     ctx.translate(w/2,h/2);
     ctx.scale(s/720,s/720);
     const flap=Math.min(1,Math.max(0,.43+k+.12*sin(t*2)));
     ctx.beginPath();
     ctx.moveTo(0,0);
     ctx.arc(0,0,1050,-PI/2,-PI/2+2*PI*flap);
     ctx.closePath();
     ctx.clip();
     ctx.globalCompositeOperation='source-over';
     for(let j=0;j<43;j++){
       const f=j/43,a=2*PI*f;
       ctx.save();
       ctx.rotate(a+t*.32);ctx.translate(214,0);ctx.scale(.8+.31*sin(t*2+6*a),.44);
       const sheen=ctx.createConicGradient(t*.42+a,0,0);
       inks.forEach((ink,l)=>sheen.addColorStop(l/(inks.length-1),ink));
       ctx.fillStyle=sheen;
       ctx.fill(mould,'evenodd');
       ctx.lineWidth=1.25;
       ctx.strokeStyle='#1a1610';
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
 <canvas aria-label="A wheel of lacquered keys appears under a spotlight." {@attach film}></canvas>
 <header><small>Chromatic Objects　 № 08</small><h1>Roulette</h1></header>
 <div><p>A wheel of lacquered keys appears under a spotlight.</p><label>Reveal<input type="range" value={dial} oninput={e=>{dial=+e.currentTarget.value;refresh()}}/><output>{dial}</output></label></div>
</main>
<style>
 main{min-height:100dvh;background:oklch(from #1a1610 l c h);color:#fffae7;isolation:isolate;position:relative;overflow:clip;display:grid;align-content:space-between;padding:5dvh 5vw;box-sizing:border-box;font:500 16px/1.3 system-ui}
 canvas,main:before{position:absolute;inset:0;z-index:-2;width:100%;height:100%;}
 main:before{content:'';background:linear-gradient(#0b0813cc,transparent 29% 63%,#040408de);z-index:-1}
 h1{font:730 clamp(1.7rem,14.5vw,9rem)/.96 "Rethink Sans Variable",serif;letter-spacing:-.05em;margin:.18em 0}
 small{font:12px monospace;text-transform:uppercase;letter-spacing:.09em;border-bottom:2px solid;padding-bottom:4px}
 label,div{display:flex;align-items:center;justify-content:space-between;gap:1em}
 div{flex-wrap:wrap}
 p{max-width:28ch;text-wrap:balance;margin:0;font-size:clamp(1rem,1.4vw,1.5rem)}
 label{font:13px monospace;background:#fffadd;color:#1a1610;padding:0 1rem;border-radius:35px}
 input{width:clamp(95px,20vw,260px);min-height:46px;margin:0;accent-color:#943516;cursor:pointer}
 output{width:3ch}
 @media(hover: hover) and (pointer: fine){label:hover{background:white}}
 @media(min-width:850px) and (orientation:landscape){h1{font-size:min(12dvh,10vw)}main{align-content:end;gap:2dvh}header{justify-self:end}small{display:block;text-align:right}div{flex-direction:row-reverse}}
</style>
