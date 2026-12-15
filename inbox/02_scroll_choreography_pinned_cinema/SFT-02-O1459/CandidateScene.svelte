<script lang="ts">
  import '@fontsource-variable/fraunces';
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
<main {@attach track}>
 <article style:--phase={progress}>
   <header><strong>Plate　09</strong><span>Scroll studies</span></header>
   <figure>
    <svg viewBox="0 0 600 600" role="img" aria-label="Wheels of brass drive an endless chain.">
     <path fill="none" stroke="#fff1a1" stroke-width="6" stroke-dasharray="10 7" d="M37 127Q25 10 157 10H441Q564 10 564 129L413 496Q304 678 188 501Z"/><circle fill="#b6844d" cx="157" cy="130" r="86"/><circle fill="#eb8443" cx="434" cy="130" r="86"/><path fill="#2a2130" d="M106 79H206V179H106ZM392 88H476V172H392Z"/>
     <g transform="translate(112 207) scale(.63)">
     <circle cx="300" cy="300" r="285" fill="none" stroke="#fff1a1" stroke-opacity=".5" stroke-dasharray="1 8" stroke-width="9"/>
     <g class="field">
       <g class="orbit" {@attach float}>
        {#each Array(6) as _,i (i)}
         <g transform={'rotate('+(i*360/6)+' 300 300)'}>
           <g class="blade"><ellipse cx="300" cy="167" rx="68" ry="123" fill="#b6844d"/>
    <ellipse cx="300" cy="167" rx="51" ry="108" fill="#2a2130"/>
    <circle cx="300" cy="107" r="43" fill="#eb8443"/>
    <circle cx="300" cy="107" r="27" fill="#2a2130"/>
    <circle cx="300" cy="107" r="9" fill="#fff1a1"/>
    <circle cx="300" cy="209" r="36" fill="#eb8443"/>
    <circle cx="300" cy="209" r="14" fill="#fff1a1"/></g>
         </g>
        {/each}
       </g>
     </g>
     <circle cx="300" cy="300" r="18" fill="#fff1a1"/>
     <circle cx="300" cy="300" r="8" fill="#2a2130"/>
     </g>
    </svg>
   </figure>
   <section><h1>Pulley</h1><p>Wheels of brass drive an endless chain.</p></section>
   <footer><span>Scroll to turn ↓</span><output>{Math.round(progress*100)}%</output></footer>
 </article>
</main>
<style>
 main{background:oklch(from #2a2130 l c h);color:#fff1a1;font:500 16px/1.4 system-ui;min-height:250dvh}
 article{position:sticky;top:0;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto 1fr auto auto;align-items:center;min-height:100dvh;padding:3dvh 5vw;overflow:clip;isolation:isolate;gap:1.45rem}
 header,footer{display:flex;align-items:center;justify-content:space-between;font:13px monospace;letter-spacing:.06em;gap:1em}
 header{text-transform:uppercase;border-bottom:1px solid color-mix(in oklch,#fff1a1 34%,transparent);padding-bottom:1em}
 footer:before{content:"";height:4px;flex:1;order:1;background:linear-gradient(to right,#eb8443 calc(var(--phase)*100%),color-mix(in oklch,#fff1a1 20%,transparent) 0)}
 output{order:2;text-align:right;width:4ch}
 
 figure{width:min(88vw,52dvh);margin:0;justify-self:center}
 svg{width:100%;display:block;overflow:visible}
 .field,.orbit{transform-origin:300px 300px}
 .field{transform:scale(calc(.82 + var(--phase)*.23)) rotate(calc(var(--phase)*70deg))}
 .blade{transform-origin:300px 208px;transform:rotate(calc(var(--phase)*-163deg)) translateY(calc(var(--phase)*-21px))}
 h1{font:570 clamp(2rem,17vw,9rem)/.94 'Fraunces Variable',serif;letter-spacing:-.055em;margin:0}
 p{font-size:clamp(1rem,1.48vw,1.45rem);max-width:29ch;margin:.8em 0 0;text-wrap:balance}
 @media(min-width:840px) and (orientation:landscape){
   article{grid-template-columns:1.1fr 1fr;grid-template-rows:auto 1fr auto}
   header,footer{grid-column:1/-1}
   figure{width:min(48vw,72dvh)}
   h1{font-size:min(8.5vw,15dvh)}
   section{align-self:start;padding-top:6dvh}
 }
 @media(hover: hover) and (pointer: fine){figure:hover{filter:brightness(1.12)}}
</style>
