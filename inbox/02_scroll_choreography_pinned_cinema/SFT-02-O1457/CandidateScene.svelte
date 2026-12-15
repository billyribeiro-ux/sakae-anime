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
   const orbit=layer.animate([{transform:'rotate(0deg)'},{transform:'rotate(-360deg)'}],{duration:32800,iterations:Infinity});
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
   <header><strong>Plate　07</strong><span>Scroll studies</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="A wave of cobalt ink opens around a central pin.">
     <circle cx="300" cy="300" r="285" fill="none" stroke="#fff0bb" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(13) as _,i (i)}
         <g transform={'rotate('+(i*360/13)+' 300 300)'}>
           <g class="blade"><path d="M300 299Q147 181 307 69Q340 27 371 61Q209 112 300 299" fill="#2843a9"/>
    <path d="M300 299Q200 124 336 66Q238 148 300 299" fill="#549ffb"/>
    <circle cx="340" cy="53" r="8" fill="#fff0bb"/></g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="#fff0bb"/>
     <circle cx="300" cy="300" r="8" fill="#091337"/>
    </svg>
   </figure>
   <section><h1>Wave press</h1><p>A wave of cobalt ink opens around a central pin.</p></section>
   <footer><span>Scroll to turn ↓</span><output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from #091337 l c h);color:#fff0bb;font:500 16px/1.4 system-ui;min-height:250dvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid #ffffff47;padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,#549ffb calc(var(--phase)*100%),#ffffff36 0)}
 output{order:2;text-align:right;width:4ch}
 
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*116deg)) translateY(calc(var(--phase)*-21px))}
 h1{font:400 clamp(2rem,10.9vw,9rem)/.94 'Instrument Serif',serif;letter-spacing:-.055em;margin:0}
 p{font-size:clamp(1rem,1.48vw,1.45rem);max-width:29ch;margin:.8em 0 0;text-wrap:balance}
 @media(min-width:840px) and (orientation:landscape){
   article{grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto}
   header,footer{grid-column:1/-1}
   figure{width:min(48vw,72dvh)}
   h1{font-size:min(10.2vw,15dvh)}
   section{text-align:right;justify-self:end}p{margin-left:auto}
 }
 @media(hover: hover) and (pointer: fine){figure:hover{filter:brightness(1.12)}}
</style>
