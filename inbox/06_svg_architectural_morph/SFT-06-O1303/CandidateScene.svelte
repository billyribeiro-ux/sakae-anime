<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import {gsap} from 'gsap';
  import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';

  let proof=$state(false);
  function trace(node:SVGGElement){
    gsap.registerPlugin(DrawSVGPlugin);
    const strokes=node.querySelectorAll('path');
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      gsap.fromTo(strokes,{drawSVG:'12% 51%'},{
        drawSVG:'6% 100%',duration:2.64,stagger:{amount:1.32,from:'start'},
        ease:'power1.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 03　/　19 pens</small>
  <h1>Chrome Rail</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      <circle cx="9" cy="-41" r="157" fill="var(--shade)" stroke="none" stroke-width="0"/>
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:19},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*4)+' '+(j*9)+')'}><path d="M-335 125C343 261 -241 -299 163 -221S-126 255 302 17" fill="none" stroke="var(--ink)" stroke-width="4" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>A cold strip of metal loops back on itself.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(97.0% 0.052 102.4); --paper: oklch(27.7% 0.036 267.6); --ink: oklch(97.0% 0.010 230.9); --spot: oklch(81.3% 0.105 258.6); --shade: oklch(70.2% 0.125 314.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:"title title" "plate plate" "caption caption" "number button";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto auto}
  small {grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}
  h1 {grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;background:linear-gradient(145deg,var(--light),var(--shade),var(--paper),var(--shade));border-radius:12rem 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(13px 19px var(--shade));transform:translate(-15px,47px) scale(.81)}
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
