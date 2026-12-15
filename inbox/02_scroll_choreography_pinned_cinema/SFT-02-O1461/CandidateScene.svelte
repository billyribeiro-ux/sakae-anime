<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 import type { Attachment } from 'svelte/attachments';
 let progress=$state(0);
 const track:Attachment<HTMLElement>=host=>{
   const read=()=>{
     const b=host.getBoundingClientRect();
     progress=Math.max(0,Math.min(1,-b.top/Math.max(1,b.height-innerHeight)));
   };
   read();
   window.addEventListener('scroll',read,{passive:true});
   window.addEventListener('resize',read);
   return ()=>{
     window.removeEventListener('scroll',read);
     window.removeEventListener('resize',read);
   };
 };
 const float:Attachment<SVGElement>=layer=>{
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   const orbit=layer.animate([{transform:'rotate(0deg)'},{transform:'rotate(-360deg)'}],{duration:23600,iterations:Infinity});
   const sync=()=>{
     if(reduce.matches||document.hidden)orbit.pause();else orbit.play();
   };
   sync();
   reduce.addEventListener('change',sync);
   document.addEventListener('visibilitychange',sync);
   return ()=>{
     reduce.removeEventListener('change',sync);
     document.removeEventListener('visibilitychange',sync);
     orbit.cancel();
   };
 };
</script>
<main {@attach track}>
 <article style:--phase={progress}>
   <header><strong>Plate　11</strong><span>Scroll studies</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="Thin petals of spun candy fold like a paper umbrella.">
     <path d="M300 84V514Q300 603 382 570Q407 559 401 535" fill="none" stroke="#291436" stroke-width="18"/><path fill="#9f628e" d="M140 550L116 602H482L457 550Z"/>
     <g transform="translate(46 -9) scale(.84 .66)">
     <circle cx="300" cy="300" r="285" fill="none" stroke="#291436" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(16) as _,i (i)}
         <g transform={'rotate('+(i*360/16)+' 300 300)'}>
           <g class="blade"><path d="M300 300L242 90L358 84Z" fill="#9f628e"/>
    <path d="M311 239L242 90L300 28L358 84Z" fill="#d64e66"/>
    <path d="M300 26L358 84L299 73Z" fill="#291436"/></g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="#291436"/>
     <circle cx="300" cy="300" r="8" fill="#efe1ff"/>
     </g>
    </svg>
   </figure>
   <section><h1>Sugar glass</h1><p>Thin petals of spun candy fold like a paper umbrella.</p></section>
   <footer><span>Scroll to turn ↓</span><output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from #efe1ff l c h);color:#291436;font:500 16px/1.4 system-ui;min-height:250dvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid color-mix(in oklch,#291436 34%,transparent);padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,#d64e66 calc(var(--phase)*100%),color-mix(in oklch,#291436 20%,transparent) 0)}
 output{order:2;text-align:right;width:4ch}
 
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*-67deg)) translateY(calc(var(--phase)*-21px))}
 h1{font:400 clamp(2rem,9.91vw,9rem)/.94 'Instrument Serif',serif;letter-spacing:-.055em;margin:0}
 p{font-size:clamp(1rem,1.48vw,1.45rem);max-width:29ch;margin:.8em 0 0;text-wrap:balance}
 @media(min-width:840px) and (orientation:landscape){
   article{grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto}
   header,footer{grid-column:1/-1}
   figure{width:min(48vw,72dvh)}
   h1{font-size:min(10.2vw,15dvh)}
   figure{grid-column:2;grid-row:2}section{grid-row:2;grid-column:1;text-align:center}p{margin-inline:auto}
 }
 @media(hover: hover) and (pointer: fine){figure:hover{filter:brightness(1.12)}}
</style>
