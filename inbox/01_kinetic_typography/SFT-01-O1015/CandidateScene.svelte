<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { gsap } from 'gsap';

  function kinetic(stage:SVGSVGElement) {
    const scope = gsap.matchMedia();
    scope.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.fromTo(stage.querySelectorAll('text'),{fontWeight:300},{fontWeight:840,stagger:.09,duration:1.35,repeat:-1,yoyo:true,ease:'sine.inOut'});
    });
    return ()=>{scope.revert();gsap.globalTimeline.clear();gsap.ticker.sleep();};
  }
  const modes = ['Pour', 'Cap'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　15</small><h1>Liquid</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Liquid in motion" role="img" {@attach kinetic}>
      <g transform="rotate(17 500 200)"><g class="body"><g class="swing"><rect x="185" y="92" width="634" height="243" rx="121" fill="var(--spot)" stroke="var(--ink)" stroke-width="11" /><rect x="201" y="139" width="390" height="76" rx="38" fill="var(--light)" stroke="none" stroke-width="0" /></g></g></g><ellipse cx="497" cy="628" rx="442" ry="110" fill="var(--shade)" stroke="none" stroke-width="0"/><g class="body"><g class="swing"><text x="501" y="636" text-anchor="middle" textLength="812" lengthAdjust="spacingAndGlyphs" font-size="271" fill="var(--ink)" stroke="var(--paper)" stroke-width="11" transform="rotate(0 501 636)" >Liquid</text></g></g>
    </svg>
  </section>
  <p>A silver capsule leaks a pool of letters.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(91.9% 0.091 200.0); --paper: oklch(21.4% 0.066 273.2); --ink: oklch(94.8% 0.024 265.6); --spot: oklch(84.9% 0.105 193.8); --shade: oklch(48.9% 0.195 282.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head head" "plate plate" "sub control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(var(--paper),var(--shade))}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:rotate(-19deg) translateY(-60px)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.43s ease-in-out alternate infinite}
    @keyframes bend {from{}to{transform:translateY(80px) skewX(-13deg);}}
  }
  
</style>
