<script lang="ts">
  import '@fontsource-variable/syne';
 import type { Attachment } from 'svelte/attachments';
 let progress=$state(0);
 
 const float:Attachment<SVGElement>=layer=>{
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   const orbit=layer.animate([{transform:'rotate(0deg)'},{transform:'rotate(-360deg)'}],{duration:19000,iterations:Infinity});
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
   <header><strong>Plate　25</strong><span>Folding screens</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="A radiant window opens on rows of lemon-yellow glass.">
     <path fill="#300e29" d="M67 598V245A233 233 0 0 1 533 245V598Z"/><path fill="#fffbd7" d="M97 556V245A203 203 0 0 1 503 245V556Z"/><path fill="#f1be3a" d="M97 556L465 121L503 245L503 556Z"/>
     <g transform="translate(92 19) scale(.7)">
     <circle cx="300" cy="300" r="285" fill="none" stroke="#300e29" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(26) as _,i (i)}
         <g transform={'rotate('+(i*360/26)+' 300 300)'}>
           <g class="blade"><path d="M292 285L269 86L303 22L327 86L309 285Z" fill="#b5331f"/>
    <path d="M302 254L303 22L327 86Z" fill="#9e2d25"/>
    <path d="M290 121L302 41L313 121Z" fill="#300e29"/></g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="#300e29"/>
     <circle cx="300" cy="300" r="8" fill="#f1be3a"/>
     </g>
    </svg>
   </figure>
   <section><h1>First light</h1><p>A radiant window opens on rows of lemon-yellow glass.</p></section>
   <footer><button aria-expanded={progress===1} onclick={()=>progress=1-progress}>{progress?'Fold screen':'Unfold screen'}</button><output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from #f1be3a l c h);color:#300e29;font:500 16px/1.4 system-ui;min-height:100dvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid color-mix(in oklch,#300e29 34%,transparent);padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,#9e2d25 calc(var(--phase)*100%),color-mix(in oklch,#300e29 20%,transparent) 0)}
 output{order:2;text-align:right;width:4ch}
 button{background:#300e29;color:#f1be3a;border:0;border-radius:48px;min-height:48px;font:650 1rem system-ui;padding:0 1.42rem;cursor:pointer}
 @media(prefers-reduced-motion:no-preference){.field,.blade{transition:transform 1.1s cubic-bezier(.7,.04,.13,1)}}
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*96deg)) translateY(calc(var(--phase)*-21px))}
 h1{font:730 clamp(2rem,9.91vw,9rem)/.94 'Syne Variable',serif;letter-spacing:-.055em;margin:0}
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
