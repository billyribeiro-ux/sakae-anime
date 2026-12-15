<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
 import type { Attachment } from 'svelte/attachments';
 let progress=$state(0);
 
 const float:Attachment<SVGElement>=layer=>{
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   const orbit=layer.animate([{transform:'rotate(0deg)'},{transform:'rotate(-360deg)'}],{duration:28200,iterations:Infinity});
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
   <header><strong>Plate　21</strong><span>Folding screens</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="Fine copper loops sweep open like a feather fan.">
     <circle cx="300" cy="300" r="285" fill="none" stroke="#f9c170" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(24) as _,i (i)}
         <g transform={'rotate('+(i*360/24)+' 300 300)'}>
           <g class="blade"><path fill="none" d="M300 276C135 183 257 54 300 56Q373 122 300 276" stroke="#e07338" stroke-width="6"/>
    <path fill="none" d="M300 242Q244 177 276 78" stroke="#f9c170" stroke-width="3"/>
    <circle cx="300" cy="83" r="14" fill="#773038"/></g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="#f9c170"/>
     <circle cx="300" cy="300" r="8" fill="#22141a"/>
    </svg>
   </figure>
   <section><h1>Capillary</h1><p>Fine copper loops sweep open like a feather fan.</p></section>
   <footer><button aria-expanded={progress===1} onclick={()=>progress=1-progress}>{progress?'Fold screen':'Unfold screen'}</button><output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from #22141a l c h);color:#f9c170;font:500 16px/1.4 system-ui;min-height:100dvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid #ffffff47;padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,#e07338 calc(var(--phase)*100%),#ffffff36 0)}
 output{order:2;text-align:right;width:4ch}
 button{background:#f9c170;color:#22141a;border:0;border-radius:48px;min-height:48px;font:650 1rem system-ui;padding:0 1.42rem;cursor:pointer}
 @media(prefers-reduced-motion:no-preference){.field,.blade{transition:transform 1.1s cubic-bezier(.7,.04,.13,1)}}
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*-73deg)) translateY(calc(var(--phase)*-21px))}
 h1{font:730 clamp(2rem,12.11vw,9rem)/.94 'Plus Jakarta Sans Variable',serif;letter-spacing:-.055em;margin:0}
 p{font-size:clamp(1rem,1.48vw,1.45rem);max-width:29ch;margin:.8em 0 0;text-wrap:balance}
 @media(min-width:840px) and (orientation:landscape){
   article{grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto}
   header,footer{grid-column:1/-1}
   figure{width:min(48vw,72dvh)}
   h1{font-size:min(5.67vw,15dvh)}
   figure{grid-column:2;grid-row:2}section{align-self:end;grid-row:2;grid-column:1;padding-bottom:7dvh}
 }
 @media(hover: hover) and (pointer: fine){figure:hover{filter:brightness(1.12)}}
</style>
