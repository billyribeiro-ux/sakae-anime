<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import {gsap} from 'gsap';
  import {DrawSVGPlugin} from 'gsap/DrawSVGPlugin';

  let proof=$state(false);
  function trace(node:SVGGElement){
    gsap.registerPlugin(DrawSVGPlugin);
    const strokes=node.querySelectorAll('path');
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      gsap.fromTo(strokes,{drawSVG:'12% 71%'},{
        drawSVG:'6% 100%',duration:2.64,stagger:{amount:1.32,from:'start'},
        ease:'sine.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 23　/　13 pens</small>
  <h1>Cedar Gate</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      {#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*90.0)+' 0 0)'}><circle cx="-104" cy="5" r="59" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'scale('+(0.28+j*0.061)+')'}><path d="M-254 241L-236 -131Q-63 -48 55 -109L224 241" fill="none" stroke="var(--ink)" stroke-width="6" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>A pine branch bends down to mark the entrance.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(91.1% 0.104 226.3); --paper: oklch(22.2% 0.042 267.4); --ink: oklch(93.0% 0.034 350.1); --spot: oklch(73.1% 0.172 16.8); --shade: oklch(59.1% 0.184 315.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;overflow:clip;display:grid;box-sizing:border-box;padding:4dvh 5vw;gap:2.6dvh 2vw;grid-template-areas:"plate plate" "title title" "caption caption" "button number";grid-template-columns:1fr 1fr;grid-template-rows:1fr auto auto auto}
  small {grid-area:number;font:600 clamp(.77rem,1.15vw,1.38rem) system-ui;text-transform:uppercase;letter-spacing:.07em;align-self:center}
  h1 {grid-area:title;line-height:.94;align-self:center;letter-spacing:-.055em;font-size:clamp(2rem,9vw,6.05rem);margin:0}
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;background:linear-gradient(19deg,var(--shade),transparent 47%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(13px 14px var(--shade));transform:translate(-15px,47px) scale(.81)}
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
