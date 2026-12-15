<script lang="ts">
  import '@fontsource-variable/fraunces';
  import {gsap} from 'gsap';
  import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';

  let proof=$state(false);
  function trace(node:SVGGElement){
    gsap.registerPlugin(DrawSVGPlugin);
    const strokes=node.querySelectorAll('path');
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      gsap.fromTo(strokes,{drawSVG:'18% 76%'},{
        drawSVG:'0% 100%',duration:2.00,stagger:{amount:1.32,from:'edges'},
        ease:'power2.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 16　/　10 pens</small>
  <h1>Dry Fern</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      <path d="M0 -303V313" fill="none" stroke="var(--shade)" stroke-width="18" /><circle cx="-88" cy="-88" r="124" fill="var(--spot)" stroke="none" stroke-width="0"/>
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*-35)+')'}><path d="M0 140Q-98 239 -222 120Q-99 44 0 140Q88 41 221 128Q114 222 0 140" fill="none" stroke="var(--ink)" stroke-width="3" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>A frond unfolds in pairs around a central rib.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(75.0% 0.130 341.6); --paper: oklch(22.0% 0.064 133.9); --ink: oklch(89.7% 0.131 94.3); --spot: oklch(78.5% 0.174 62.3); --shade: oklch(52.9% 0.113 138.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:"number button" "title title" "plate plate" "caption caption";grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr auto}
  small {grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}
  h1 {grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;border-radius:0 50% 0 50%;border:2px solid}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(7px 9px var(--shade));transform:rotate(31deg) skewX(7deg)}
  .proof button {color:var(--paper);background:var(--ink)}
  @media(min-width:968px){
    main {grid-template-areas:"plate number" "plate title" "plate caption" "plate button";grid-template-columns:61fr 39fr;grid-template-rows:auto auto 1fr auto;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(6.1vw,10dvh)}
    p {font-size:min(3.3vw,5.6dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .strokes {transition:transform .82s cubic-bezier(.17,.81,.22,1),filter .56s}
  }
  
</style>
