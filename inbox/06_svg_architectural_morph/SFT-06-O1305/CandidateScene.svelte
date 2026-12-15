<script lang="ts">
  import '@fontsource-variable/newsreader';
  import {gsap} from 'gsap';
  import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';

  let proof=$state(false);
  function trace(node:SVGGElement){
    gsap.registerPlugin(DrawSVGPlugin);
    const strokes=node.querySelectorAll('path');
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      gsap.fromTo(strokes,{drawSVG:'0% 61%'},{
        drawSVG:'12% 100%',duration:3.28,stagger:{amount:1.32,from:'end'},
        ease:'sine.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 05　/　15 pens</small>
  <h1>Colonnade</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      <circle cx="-113" cy="-38" r="165" fill="var(--shade)" stroke="none" stroke-width="0"/><rect x="-327" y="221" width="688" height="44" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" />
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*16)+' '+(j*0)+')'}><path d="M-145 230V-85A145 147 0 0 1 145 -85V230" fill="none" stroke="var(--ink)" stroke-width="4" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>Thin arches close around a small courtyard.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(92.3% 0.071 82.4); --paper: oklch(85.7% 0.019 55.7); --ink: oklch(20.4% 0.018 284.4); --spot: oklch(41.6% 0.149 6.6); --shade: oklch(39.1% 0.081 233.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:"plate plate" "title title" "caption caption" "button number";grid-template-columns:1fr 1fr;grid-template-rows:1fr auto auto auto}
  small {grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}
  h1 {grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;border-radius:50% 50% 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(19px 14px var(--shade));transform:scale(1.3)}
  .proof button {color:var(--paper);background:var(--ink)}
  @media(min-width:968px){
    main {grid-template-areas:"number plate" "title plate" "caption plate" "button plate";grid-template-columns:27fr 73fr;grid-template-rows:auto 1fr auto auto;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(4.4vw,10dvh)}
    p {font-size:min(2.1vw,5.6dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .strokes {transition:transform .82s cubic-bezier(.17,.81,.22,1),filter .56s}
  }
  svg{translate:-12% 0}
</style>
