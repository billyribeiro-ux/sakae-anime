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
      gsap.fromTo(strokes,{drawSVG:'0% 61%'},{
        drawSVG:'0% 100%',duration:2.00,stagger:{amount:1.32,from:'end'},
        ease:'power1.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 21　/　11 pens</small>
  <h1>Twin Comet</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      <circle cx="-247" cy="-113" r="81" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="243" cy="121" r="137" fill="var(--spot)" stroke="none" stroke-width="0"/>{#each Array.from({length:61},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*14)+')'}><path d="M-357 -35C-129 -316 228 299 324 11" fill="none" stroke="var(--ink)" stroke-width="6" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>Two threads of dust orbit an unseen star.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(63.7% 0.258 255.4); --paper: oklch(97.0% 0.049 61.8); --ink: oklch(30.4% 0.095 238.2); --spot: oklch(52.2% 0.260 239.1); --shade: oklch(74.3% 0.258 19.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:"title title" "plate plate" "caption caption" "number button";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto auto}
  small {grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}
  h1 {grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;background:linear-gradient(67deg,var(--shade),transparent);border-radius:3rem 18rem}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(7px 19px var(--shade));transform:translateX(48px)}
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
