<script lang="ts">
  import '@fontsource-variable/archivo';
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
<main {@attach track}>
 <article style:--phase={progress}>
   <header><strong>Plate　06</strong><span>Scroll studies</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="A jester’s crown turns into a gleaming sun.">
     <path fill="#f9b138" d="M20 208L183 342L300 155L427 343L580 200L497 538L117 538Z"/><path fill="#c24567" d="M103 467H512L499 508H113Z"/><circle fill="#fff3c0" cx="20" cy="207" r="19"/><circle fill="#fff3c0" cx="580" cy="207" r="19"/>
     <g transform="translate(134 -25) scale(.56)">
     <circle cx="300" cy="300" r="285" fill="none" stroke="#fff3c0" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(11) as _,i (i)}
         <g transform={'rotate('+(i*360/11)+' 300 300)'}>
           <g class="blade"><path d="M300 294L240 158L300 19L358 158Z" fill="#c24567"/>
    <path d="M300 294V19L358 158Z" fill="#f9b138"/>
    <circle cx="300" cy="47" r="11" fill="#fff3c0"/>
    <circle cx="299" cy="195" r="21" fill="#fff3c0"/></g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="#fff3c0"/>
     <circle cx="300" cy="300" r="8" fill="#722149"/>
     </g>
    </svg>
   </figure>
   <section><h1>Crown royal</h1><p>A jester’s crown turns into a gleaming sun.</p></section>
   <footer><span>Scroll to turn ↓</span><output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from #722149 l c h);color:#fff3c0;font:500 16px/1.4 system-ui;min-height:250dvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid color-mix(in oklch,#fff3c0 34%,transparent);padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,#f9b138 calc(var(--phase)*100%),color-mix(in oklch,#fff3c0 20%,transparent) 0)}
 output{order:2;text-align:right;width:4ch}
 
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*-92deg)) translateY(calc(var(--phase)*-21px))}
 h1{font:730 clamp(2rem,9.91vw,9rem)/.94 'Archivo Variable',serif;letter-spacing:-.055em;margin:0}
 p{font-size:clamp(1rem,1.48vw,1.45rem);max-width:29ch;margin:.8em 0 0;text-wrap:balance}
 @media(min-width:840px) and (orientation:landscape){
   article{grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto}
   header,footer{grid-column:1/-1}
   figure{width:min(48vw,72dvh)}
   h1{font-size:min(10.2vw,15dvh)}
   section{border-left:2px solid;padding-left:2em}
 }
 @media(hover: hover) and (pointer: fine){figure:hover{filter:brightness(1.12)}}
</style>
