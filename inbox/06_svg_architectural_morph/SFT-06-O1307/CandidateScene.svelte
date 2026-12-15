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
      gsap.fromTo(strokes,{drawSVG:'12% 71%'},{
        drawSVG:'3% 100%',duration:2.32,stagger:{amount:1.32,from:'start'},
        ease:'power2.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 07　/　15 pens</small>
  <h1>Sweep Arc</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      {#each Array.from({length:9},(_,index)=>index) as j (j)}
          <circle r={18+j*33} stroke="var(--shade)" stroke-width="3" fill="none"/>
        {/each}<path d="M-288 0H290M0 -271V269" fill="none" stroke="var(--ink)" stroke-width="4" />
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*23+0)+')'}><path d="M0 -79V-225A225 225 0 0 1 151 -166L61 -61" fill="none" stroke="var(--spot)" stroke-width="9" /></g>
        {/each}
      </g>
    <text x="177" y="184" text-anchor="middle" textLength="153" lengthAdjust="spacingAndGlyphs" font-size="132" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 177 184)" >°7</text></svg>
  </figure>
  <p>A rotating receiver searches for a weak echo.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(57.7% 0.184 239.4); --paper: oklch(17.4% 0.047 232.5); --ink: oklch(91.7% 0.032 235.3); --spot: oklch(71.2% 0.131 237.2); --shade: oklch(57.8% 0.158 236.9);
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
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;border:1px solid}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(10px 9px var(--shade));transform:scaleX(.73)}
  .proof button {color:var(--paper);background:var(--ink)}
  @media(min-width:968px){
    main {grid-template-areas:"plate number" "plate title" "plate caption" "plate button";grid-template-columns:61fr 39fr;grid-template-rows:auto auto 1fr auto;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(6.1vw,10dvh)}
    p {font-size:min(3.3vw,5.6dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .strokes {transition:transform .82s cubic-bezier(.17,.81,.22,1),filter .56s}
  }
  h1{text-transform:uppercase}
figure{background:repeating-linear-gradient(55deg,var(--shade) 0 11px,var(--paper) 11px 47px);border-radius:50% 0 0 0}svg{rotate:-15deg;scale:.87}main{border-right:2.7vw solid var(--shade)}
</style>
