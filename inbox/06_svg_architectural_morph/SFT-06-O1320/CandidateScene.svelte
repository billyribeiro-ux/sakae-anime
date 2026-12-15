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
      gsap.fromTo(strokes,{drawSVG:'18% 56%'},{
        drawSVG:'12% 100%',duration:3.28,stagger:{amount:1.32,from:'edges'},
        ease:'sine.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 20　/　12 pens</small>
  <h1>Shutter</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      <circle cx="0" cy="0" r="246" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="0" cy="0" r="67" fill="var(--shade)" stroke="none" stroke-width="0"/>
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*30+0)+')'}><path d="M0 -78L-133 -224L-237 -127L-61 -28" fill="none" stroke="var(--paper)" stroke-width="11" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>Overlapping corners narrow the opening.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(83.4% 0.168 101.8); --paper: oklch(24.1% 0.005 191.7); --ink: oklch(97.0% 0.020 126.6); --spot: oklch(61.6% 0.165 64.8); --shade: oklch(70.6% 0.026 172.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:"plate plate" "title title" "caption caption" "button number";grid-template-columns:1fr 1fr;grid-template-rows:1fr auto auto auto}
  small {grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}
  h1 {grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;background:var(--spot);border-radius:50% 50% 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(19px 14px var(--shade));transform:rotate(66deg)}
  .proof button {color:var(--paper);background:var(--ink)}
  @media(min-width:968px){
    main {grid-template-areas:"plate title" "plate number" "plate caption" "button caption";grid-template-columns:52fr 48fr;grid-template-rows:auto 1fr auto auto;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(6vw,10dvh)}
    p {font-size:min(3.5vw,5.6dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .strokes {transition:transform .82s cubic-bezier(.17,.81,.22,1),filter .56s}
  }
  
</style>
