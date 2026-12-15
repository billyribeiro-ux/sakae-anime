<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import {gsap} from 'gsap';
  import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';

  let proof=$state(false);
  function trace(node:SVGGElement){
    gsap.registerPlugin(DrawSVGPlugin);
    const strokes=node.querySelectorAll('path');
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      gsap.fromTo(strokes,{drawSVG:'0% 41%'},{
        drawSVG:'9% 100%',duration:2.96,stagger:{amount:1.32,from:'end'},
        ease:'power1.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 09　/　17 pens</small>
  <h1>Long Span</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      <rect x="-360" y="159" width="712" height="44" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" />{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*251)+' '+(j*0)+')'}><rect x="-450" y="-340" width="125" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*7)+' '+(j*11)+')'}><path d="M-313 -220Q-92 273 241 -164" fill="none" stroke="var(--ink)" stroke-width="5" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>The weight of a deck bends each cable.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(83.4% 0.156 94.8); --paper: oklch(92.6% 0.039 101.3); --ink: oklch(33.0% 0.022 86.9); --spot: oklch(56.3% 0.100 94.9); --shade: oklch(64.3% 0.039 91.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:"title title" "plate plate" "caption caption" "number button";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto auto}
  small {grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}
  h1 {grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;background:linear-gradient(143deg,var(--shade),transparent 54%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(16px 19px var(--shade));transform:skewX(-16deg)}
  .proof button {color:var(--paper);background:var(--ink)}
  @media(min-width:968px){
    main {grid-template-areas:"number plate" "title plate" "caption plate" "button plate";grid-template-columns:27fr 73fr;grid-template-rows:auto 1fr auto auto;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(4.4vw,10dvh)}
    p {font-size:min(2.1vw,5.6dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .strokes {transition:transform .82s cubic-bezier(.17,.81,.22,1),filter .56s}
  }
  
</style>
