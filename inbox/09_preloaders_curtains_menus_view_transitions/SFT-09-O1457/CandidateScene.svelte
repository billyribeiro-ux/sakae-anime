<script lang="ts">
  import '@fontsource-variable/fraunces';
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
   <header><strong>Plate　17</strong><span>Folding screens</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="A microscopic organism unfurls a ring of perforated fins.">
     <circle cx="300" cy="300" r="285" fill="none" stroke="#f1fa82" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(22) as _,i (i)}
         <g transform={'rotate('+(i*360/22)+' 300 300)'}>
           <g class="blade"><ellipse cx="300" cy="161" rx="30" ry="110" fill="#04646a"/>
    <circle cx="300" cy="78" r="11" fill="#41cbc2"/>
    <circle cx="300" cy="115" r="16" fill="#071f25"/>
    <circle cx="300" cy="165" r="18" fill="#071f25"/>
    <circle cx="300" cy="210" r="13" fill="#071f25"/>
    <circle cx="300" cy="243" r="8" fill="#f1fa82"/></g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="#f1fa82"/>
     <circle cx="300" cy="300" r="8" fill="#071f25"/>
    </svg>
   </figure>
   <section><h1>Diatom</h1><p>A microscopic organism unfurls a ring of perforated fins.</p></section>
   <footer><button aria-expanded={progress===1} onclick={()=>progress=1-progress}>{progress?'Fold screen':'Unfold screen'}</button><output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from #071f25 l c h);color:#f1fa82;font:500 16px/1.4 system-ui;min-height:100dvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid #ffffff47;padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,#41cbc2 calc(var(--phase)*100%),#ffffff36 0)}
 output{order:2;text-align:right;width:4ch}
 button{background:#f1fa82;color:#071f25;border:0;border-radius:48px;min-height:48px;font:650 1rem system-ui;padding:0 1.42rem;cursor:pointer}
 @media(prefers-reduced-motion:no-preference){.field,.blade{transition:transform 1.1s cubic-bezier(.7,.04,.13,1)}}
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*-145deg)) translateY(calc(var(--phase)*-21px))}
 h1{font:570 clamp(2rem,17vw,9rem)/.94 'Fraunces Variable',serif;letter-spacing:-.055em;margin:0}
 p{font-size:clamp(1rem,1.48vw,1.45rem);max-width:29ch;margin:.8em 0 0;text-wrap:balance}
 @media(min-width:840px) and (orientation:landscape){
   article{grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto}
   header,footer{grid-column:1/-1}
   figure{width:min(48vw,72dvh)}
   h1{font-size:min(8.5vw,15dvh)}
   section{text-align:right;justify-self:end}p{margin-left:auto}
 }
 @media(hover: hover) and (pointer: fine){figure:hover{filter:brightness(1.12)}}
</style>
