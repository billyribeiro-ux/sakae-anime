<script lang="ts">
  import '@fontsource-variable/unbounded';
  import {gsap} from 'gsap';
  import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';

  let proof=$state(false);
  function trace(node:SVGGElement){
    gsap.registerPlugin(DrawSVGPlugin);
    const strokes=node.querySelectorAll('path');
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      gsap.fromTo(strokes,{drawSVG:'18% 56%'},{
        drawSVG:'9% 100%',duration:2.96,stagger:{amount:1.32,from:'edges'},
        ease:'power2.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 04　/　10 pens</small>
  <h1>Loud Hail</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      <text x="0" y="154" text-anchor="middle" textLength="201" lengthAdjust="spacingAndGlyphs" font-size="419" fill="var(--shade)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 154)" >!</text>
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'scale('+(0.22+j*0.091)+')'}><path d="M-247 -177L314 10L-222 220Z" fill="none" stroke="var(--spot)" stroke-width="12" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>Three corners carry a shout through the room.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(78.9% 0.164 264.0); --paper: oklch(24.0% 0.002 137.6); --ink: oklch(97.0% 0.037 134.4); --spot: oklch(68.4% 0.239 65.0); --shade: oklch(92.2% 0.217 151.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:"number button" "title title" "plate plate" "caption caption";grid-template-columns:1fr 1fr;grid-template-rows:auto auto 1fr auto}
  small {grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}
  h1 {grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;background:var(--ink);rotate:6deg}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(16px 9px var(--shade));transform:translate(33px,-28px)}
  .proof button {color:var(--paper);background:var(--ink)}
  @media(min-width:968px){
    main {grid-template-areas:"plate title" "plate number" "plate caption" "button caption";grid-template-columns:52fr 48fr;grid-template-rows:auto 1fr auto auto;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(6vw,10dvh)}
    p {font-size:min(3.5vw,5.6dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .strokes {transition:transform .82s cubic-bezier(.17,.81,.22,1),filter .56s}
  }
  h1{text-transform:uppercase}
figure{rotate:-5deg;scale:.9}
</style>
