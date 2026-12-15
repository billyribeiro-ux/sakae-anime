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
      gsap.fromTo(strokes,{drawSVG:'0% 61%'},{
        drawSVG:'6% 100%',duration:2.64,stagger:{amount:1.32,from:'end'},
        ease:'power2.inOut',yoyo:true,repeat:-1
      });
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>
<main class={{proof}}>
  <small>Plate 13　/　11 pens</small>
  <h1>Torque</h1>
  <figure>
    <svg viewBox="-365 -300 730 600" aria-hidden="true">
      <path d="M0 -242 42 -103 171 -171 103 -42 242 0 103 42 171 171 42 103 0 242 -42 103 -171 171 -103 42 -242 0 -103 -42 -171 -171 -42 -103Z" fill="var(--shade)" stroke="none" stroke-width="0" />
      <g class="strokes" stroke-linecap="round" stroke-linejoin="round" {@attach trace}>
        {#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*8+0)+')'}><path d="M-161 -161H161V161H-161Z" fill="none" stroke="var(--spot)" stroke-width="14" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>A square rotates against its own shadow.</p>
  <button aria-pressed={proof} onclick={()=>proof=!proof}>{proof?'Restore':'Carbon copy'}</button>
</main>
<style>
  main { --light:oklch(74.9% 0.150 213.0); --paper: oklch(14.9% 0.032 261.8); --ink: oklch(96.1% 0.029 89.0); --spot: oklch(70.1% 0.255 300.0); --shade: oklch(90.5% 0.247 111.5);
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
  figure {grid-area:plate;position:relative;overflow:hidden;margin:0;background:var(--ink);outline:9px solid var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  p {grid-area:caption;line-height:1.19;font-size:clamp(1.25rem,5vw,2.6rem);margin:0;text-wrap:balance;align-self:center}
  button {grid-area:button;align-self:center;padding:.38em;min-height:6.5dvh}
  .proof .strokes {filter:drop-shadow(13px 9px var(--shade));transform:translate(-15px,47px) scale(.81)}
  .proof button {color:var(--paper);background:var(--ink)}
  @media(min-width:968px){
    main {grid-template-areas:"number plate" "title plate" "caption plate" "button plate";grid-template-columns:27fr 73fr;grid-template-rows:auto 1fr auto auto;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(4.4vw,10dvh)}
    p {font-size:min(2.1vw,5.6dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .strokes {transition:transform .82s cubic-bezier(.17,.81,.22,1),filter .56s}
  }
  svg{rotate:17deg}
</style>
