<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import {gsap} from 'gsap';
  import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';

  let proof=$state(false);
  function trace(node:SVGGElement){
    gsap.registerPlugin(DrawSVGPlugin);
    const strokes=node.querySelectorAll('path');
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      gsap.fromTo(strokes,{drawSVG:'18% 56%'},{
        drawSVG:'3% 100%',duration:2.32,stagger:{amount:1.32,from:'edges'},
        ease:'power1.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 12　/　17 pens</small>
  <h1>Nocturne</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      {#each Array.from({length:51},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}<circle cx="92" cy="-101" r="114" fill="var(--spot)" stroke="none" stroke-width="0"/>
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*15)+' '+(j*17)+')'}><path d="M-227 -240V-79Q-227 202 24 84V-237" fill="none" stroke="var(--ink)" stroke-width="4" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>A tuning fork draws the sound of dusk.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(90.6% 0.091 120.7); --paper: oklch(19.8% 0.035 307.3); --ink: oklch(94.9% 0.033 117.5); --spot: oklch(63.9% 0.157 62.4); --shade: oklch(44.6% 0.092 21.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:"title title" "plate plate" "caption caption" "number button";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto auto}
  small {grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}
  h1 {grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;background:radial-gradient(ellipse at top,var(--shade),transparent 58%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(10px 19px var(--shade));transform:rotate(-19deg)}
  .proof button {color:var(--paper);background:var(--ink)}
  @media(min-width:968px){
    main {grid-template-areas:"number title" "plate plate" "button caption";grid-template-columns:32fr 68fr;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(6.3vw,10dvh)}
    p {font-size:min(2.3vw,5.6dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .strokes {transition:transform .82s cubic-bezier(.17,.81,.22,1),filter .56s}
  }
  
</style>
