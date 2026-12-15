<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import {gsap} from 'gsap';
  import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';

  let proof=$state(false);
  function trace(node:SVGGElement){
    gsap.registerPlugin(DrawSVGPlugin);
    const strokes=node.querySelectorAll('path');
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      gsap.fromTo(strokes,{drawSVG:'12% 51%'},{
        drawSVG:'9% 100%',duration:2.96,stagger:{amount:1.32,from:'start'},
        ease:'power2.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 19　/　12 pens</small>
  <h1>Roll Angle</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      <text x="0" y="38" text-anchor="middle" textLength="238" lengthAdjust="spacingAndGlyphs" font-size="111" fill="var(--spot)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 38)" >90°</text><circle cx="-289" cy="0" r="25" fill="var(--ink)" stroke="none" stroke-width="0"/>
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*15+0)+')'}><path d="M-251 0Q0 -268 251 0" fill="none" stroke="var(--shade)" stroke-width="13" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>A bank of curved ticks bends around the axis.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(59.7% 0.221 275.4); --paper: oklch(19.4% 0.056 268.5); --ink: oklch(93.7% 0.038 271.3); --spot: oklch(73.2% 0.157 273.2); --shade: oklch(59.8% 0.189 272.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:"number button" "title title" "plate plate" "caption caption";grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr auto}
  small {grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}
  h1 {grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;background:linear-gradient(90deg,transparent 50%,color-mix(in oklch,var(--spot) 21%,transparent) 50%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(16px 9px var(--shade));transform:skewX(-16deg)}
  .proof button {color:var(--paper);background:var(--ink)}
  @media(min-width:968px){
    main {grid-template-areas:"title number" "plate plate" "caption button";grid-template-columns:66fr 34fr;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5.3vw,10dvh)}
    p {font-size:min(2vw,5.6dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .strokes {transition:transform .82s cubic-bezier(.17,.81,.22,1),filter .56s}
  }
  
</style>
