<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 import type { Attachment } from 'svelte/attachments';
 let progress=$state(0);
 
 const float:Attachment<SVGElement>=layer=>{
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   const orbit=layer.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:30500,iterations:Infinity});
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
<main >
 <article style:--phase={progress}>
   <header><strong>Plate　22</strong><span>Folding screens</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="An origami blossom opens to reveal its gold center.">
     <path stroke="#305837" stroke-width="13" fill="none" d="M368 74Q158 322 273 532"/><path fill="#43765c" d="M335 152Q138 172 127 12Q296-7 335 152M241 358Q262 240 522 225Q517 331 241 358"/><path fill="#923639" d="M150 463H380L346 593H183Z"/>
     <g transform="translate(198 -28) scale(.56)">
     <circle cx="300" cy="300" r="285" fill="none" stroke="#2a1527" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(8) as _,i (i)}
         <g transform={'rotate('+(i*360/8)+' 300 300)'}>
           <g class="blade"><path d="M300 300L184 152L292 44L384 149Z" fill="#79102e"/>
    <path d="M292 44L300 300L384 149Z" fill="#923639"/>
    <path d="M300 295L248 178L349 178Z" fill="#2a1527"/></g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="#2a1527"/>
     <circle cx="300" cy="300" r="8" fill="#efd5bf"/>
     </g>
    </svg>
   </figure>
   <section><h1>Poinsettia</h1><p>An origami blossom opens to reveal its gold center.</p></section>
   <footer><button aria-expanded={progress===1} onclick={()=>progress=1-progress}>{progress?'Fold screen':'Unfold screen'}</button><output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from #efd5bf l c h);color:#2a1527;font:500 16px/1.4 system-ui;min-height:100dvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid color-mix(in oklch,#2a1527 34%,transparent);padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,#923639 calc(var(--phase)*100%),color-mix(in oklch,#2a1527 20%,transparent) 0)}
 output{order:2;text-align:right;width:4ch}
 button{background:#2a1527;color:#efd5bf;border:0;border-radius:48px;min-height:48px;font:650 1rem system-ui;padding:0 1.42rem;cursor:pointer}
 @media(prefers-reduced-motion:no-preference){.field,.blade{transition:transform 1.1s cubic-bezier(.7,.04,.13,1)}}
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*86deg)) translateY(calc(var(--phase)*-21px))}
 h1{font:730 clamp(2rem,10.9vw,9rem)/.94 'Bricolage Grotesque Variable',serif;letter-spacing:-.055em;margin:0}
 p{font-size:clamp(1rem,1.48vw,1.45rem);max-width:29ch;margin:.8em 0 0;text-wrap:balance}
 @media(min-width:840px) and (orientation:landscape){
   article{grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto}
   header,footer{grid-column:1/-1}
   figure{width:min(48vw,72dvh)}
   h1{font-size:min(5.1vw,15dvh)}
   section{align-self:start;padding-top:6dvh}
 }
 @media(hover: hover) and (pointer: fine){figure:hover{filter:brightness(1.12)}}
</style>
