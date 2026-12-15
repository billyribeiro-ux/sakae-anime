<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { gsap } from 'gsap';

  function kinetic(stage:SVGSVGElement) {
    const scope = gsap.matchMedia();
    scope.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.fromTo(stage.querySelectorAll('text'),{fontWeight:300},{fontWeight:840,stagger:.09,duration:1.35,repeat:-1,yoyo:true,ease:'sine.inOut'});
    });
    return ()=>{scope.revert();gsap.globalTimeline.clear();gsap.ticker.sleep();};
  }
  const modes = ['Quake', 'Settle'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　06</small><h1>Strata</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Strata in motion" role="img" {@attach kinetic}>
      <g class="body"><g class="swing">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*8)+' '+(j*79)+')'}><text x="486" y="222" text-anchor="middle" textLength="837" lengthAdjust="spacingAndGlyphs" font-size="203" fill="var(--paper)" stroke="var(--ink)" stroke-width="4" transform="rotate(0 486 222)" >STRATA</text></g>
        {/each}</g></g><text x="477" y="679" text-anchor="middle" textLength="859" lengthAdjust="spacingAndGlyphs" font-size="207" fill="var(--spot)" stroke="var(--ink)" stroke-width="12" transform="rotate(0 477 679)" >STRATA</text>
    </svg>
  </section>
  <p>Cut stone shifts on a fault line.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(77.1% 0.111 93.6); --paper: oklch(89.8% 0.027 80.2); --ink: oklch(30.0% 0.019 80.4); --spot: oklch(53.3% 0.154 39.5); --shade: oklch(70.6% 0.091 71.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(162deg,var(--shade) 50%,transparent 50%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:rotate(13deg) scale(.78)}
  p {grid-area:sub;align-self:center;margin:0;font:500 clamp(1rem,3vw,1.8rem)/1.25 system-ui;text-wrap:balance}
  button {grid-area:control;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding-inline:.5em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"head plate" "sub plate" "control plate";grid-template-columns:21fr 79fr;grid-template-rows:auto 1fr auto;padding:5dvh 3vw}
    h1 {font-size:min(3.5vw,8dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .body {transition:transform .79s cubic-bezier(.28,.78,.18,1.12)}
    .body:nth-of-type(2n) .swing {animation-delay:-.63s} .body:nth-of-type(3n) .swing {animation-delay:-1.36s}
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 3.21s ease-in-out alternate infinite}
    @keyframes bend {from{}to{transform:skewX(-13deg) translateY(-79px);}}
  }
  
</style>
