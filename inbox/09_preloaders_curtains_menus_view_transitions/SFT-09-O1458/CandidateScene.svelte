<script lang="ts">
  import '@fontsource-variable/archivo';
 import type { Attachment } from 'svelte/attachments';
 let progress=$state(0);
 
 const float:Attachment<SVGElement>=layer=>{
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   const orbit=layer.animate([{transform:'rotate(0deg)'},{transform:'rotate(360deg)'}],{duration:21300,iterations:Infinity});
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
   <header><strong>Plate　18</strong><span>Folding screens</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="Four mechanical arms carry bright rings into alignment.">
     <path fill="#6343b3" d="M21 228L225 23H571V370L379 578H21Z"/><path fill="#edeafd" d="M21 311L311 23H337L21 337M245 578L571 252V281L275 578"/>
     <g transform="translate(87 87) scale(.71)">
     <circle cx="300" cy="300" r="285" fill="none" stroke="#161845" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(4) as _,i (i)}
         <g transform={'rotate('+(i*360/4)+' 300 300)'}>
           <g class="blade"><path d="M273 295V93H327V295Z" fill="#27204c"/>
    <circle cx="300" cy="127" r="89" fill="#6343b3"/>
    <circle cx="300" cy="127" r="57" fill="#edeafd"/>
    <circle cx="300" cy="127" r="30" fill="#161845"/>
    <circle cx="300" cy="127" r="18" fill="#27204c"/>
    <circle cx="300" cy="261" r="7" fill="#161845"/></g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="#161845"/>
     <circle cx="300" cy="300" r="8" fill="#edeafd"/>
     </g>
    </svg>
   </figure>
   <section><h1>Rendezvous</h1><p>Four mechanical arms carry bright rings into alignment.</p></section>
   <footer><button aria-expanded={progress===1} onclick={()=>progress=1-progress}>{progress?'Fold screen':'Unfold screen'}</button><output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from #edeafd l c h);color:#161845;font:500 16px/1.4 system-ui;min-height:100dvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid color-mix(in oklch,#161845 34%,transparent);padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,#6343b3 calc(var(--phase)*100%),color-mix(in oklch,#161845 20%,transparent) 0)}
 output{order:2;text-align:right;width:4ch}
 button{background:#161845;color:#edeafd;border:0;border-radius:48px;min-height:48px;font:650 1rem system-ui;padding:0 1.42rem;cursor:pointer}
 @media(prefers-reduced-motion:no-preference){.field,.blade{transition:transform 1.1s cubic-bezier(.7,.04,.13,1)}}
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*146deg)) translateY(calc(var(--phase)*-21px))}
 h1{font:730 clamp(2rem,10.9vw,9rem)/.94 'Archivo Variable',serif;letter-spacing:-.055em;margin:0}
 p{font-size:clamp(1rem,1.48vw,1.45rem);max-width:29ch;margin:.8em 0 0;text-wrap:balance}
 @media(min-width:840px) and (orientation:landscape){
   article{grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto}
   header,footer{grid-column:1/-1}
   figure{width:min(48vw,72dvh)}
   h1{font-size:min(5.1vw,15dvh)}
   figure{grid-column:2;grid-row:2}section{grid-row:2;grid-column:1;text-align:center}p{margin-inline:auto}
 }
 @media(hover: hover) and (pointer: fine){figure:hover{filter:brightness(1.12)}}
</style>
