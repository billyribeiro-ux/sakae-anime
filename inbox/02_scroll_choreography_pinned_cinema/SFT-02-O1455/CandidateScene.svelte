<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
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
<main {@attach track}>
 <article style:--phase={progress}>
   <header><strong>Plate　05</strong><span>Scroll studies</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="A bank of gauges rotates around the pilot light.">
     <circle cx="300" cy="300" r="285" fill="none" stroke="#ffcb6f" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(9) as _,i (i)}
         <g transform={'rotate('+(i*360/9)+' 300 300)'}>
           <g class="blade"><path d="M294 298V129H308V298Z" fill="#065e79"/>
    <circle cx="300" cy="111" r="56" fill="#065e79"/>
    <circle cx="300" cy="111" r="45" fill="#071c28"/>
    <circle cx="300" cy="111" r="36" fill="#099fb5"/>
    <circle cx="300" cy="111" r="23" fill="#071c28"/>
    <path d="M300 121L312 67L308 126Z" fill="#ffcb6f"/></g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="#ffcb6f"/>
     <circle cx="300" cy="300" r="8" fill="#071c28"/>
    </svg>
   </figure>
   <section><h1>Control dial</h1><p>A bank of gauges rotates around the pilot light.</p></section>
   <footer><span>Scroll to turn ↓</span><output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from #071c28 l c h);color:#ffcb6f;font:500 16px/1.4 system-ui;min-height:250dvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid #ffffff47;padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,#099fb5 calc(var(--phase)*100%),#ffffff36 0)}
 output{order:2;text-align:right;width:4ch}
 
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*135deg)) translateY(calc(var(--phase)*-21px))}
 h1{font:730 clamp(2rem,9.08vw,9rem)/.94 'Bricolage Grotesque Variable',serif;letter-spacing:-.055em;margin:0}
 p{font-size:clamp(1rem,1.48vw,1.45rem);max-width:29ch;margin:.8em 0 0;text-wrap:balance}
 @media(min-width:840px) and (orientation:landscape){
   article{grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto}
   header,footer{grid-column:1/-1}
   figure{width:min(48vw,72dvh)}
   h1{font-size:min(7.29vw,15dvh)}
   figure{grid-column:2;grid-row:2}section{grid-row:2;grid-column:1;text-align:center}p{margin-inline:auto}
 }
 @media(hover: hover) and (pointer: fine){figure:hover{filter:brightness(1.12)}}
</style>
