<script lang="ts">
  import '@fontsource-variable/archivo';
  import { gsap } from 'gsap';

  function kinetic(stage:SVGSVGElement) {
    const scope = gsap.matchMedia();
    scope.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.fromTo(stage.querySelectorAll('text'),{fontWeight:300},{fontWeight:840,stagger:.09,duration:1.35,repeat:-1,yoyo:true,ease:'sine.inOut'});
    });
    return ()=>{scope.revert();gsap.globalTimeline.clear();gsap.ticker.sleep();};
  }
  const modes = ['Bleed', 'Blot'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　12</small><h1>Ink</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Ink in motion" role="img" {@attach kinetic}>
      <g class="body"><g class="swing">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*3.455)+' 500 419)'}><text x="508" y="544" text-anchor="middle" textLength="707" lengthAdjust="spacingAndGlyphs" font-size="411" fill="none" stroke="var(--spot)" stroke-width="4" transform="rotate(0 508 544)" >INK</text></g>
        {/each}</g></g><g class="body"><g class="swing"><text x="495" y="552" text-anchor="middle" textLength="743" lengthAdjust="spacingAndGlyphs" font-size="441" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 495 552)" >INK</text></g></g>
    </svg>
  </section>
  <p>Successive impressions drift out of register.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(37.9% 0.105 254.2); --paper: oklch(93.5% 0.031 81.8); --ink: oklch(23.0% 0.014 203.8); --spot: oklch(43.7% 0.150 258.8); --shade: oklch(79.1% 0.129 64.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head head" "plate plate" "sub control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(113deg,transparent 51%,var(--shade) 51%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:rotate(25deg) skewX(-15deg)}
  p {grid-area:sub;align-self:center;margin:0;font:500 clamp(1rem,3vw,1.8rem)/1.25 system-ui;text-wrap:balance}
  button {grid-area:control;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding-inline:.5em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"plate head" "plate sub" "plate control";grid-template-columns:76fr 24fr;grid-template-rows:auto 1fr auto;padding:5dvh 3vw}
    h1 {font-size:min(3.5vw,8dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .body {transition:transform .79s cubic-bezier(.28,.78,.18,1.12)}
    .body:nth-of-type(2n) .swing {animation-delay:-.63s} .body:nth-of-type(3n) .swing {animation-delay:-1.36s}
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 3.21s ease-in-out alternate infinite}
    @keyframes bend {from{}to{transform:rotate(-16deg) scale(.83);}}
  }
  
</style>
