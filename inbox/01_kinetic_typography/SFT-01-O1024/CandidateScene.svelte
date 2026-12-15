<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { gsap } from 'gsap';

  function kinetic(stage:SVGSVGElement) {
    const scope = gsap.matchMedia();
    scope.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.fromTo(stage.querySelectorAll('text'),{fontWeight:300},{fontWeight:840,stagger:.09,duration:1.35,repeat:-1,yoyo:true,ease:'sine.inOut'});
    });
    return ()=>{scope.revert();gsap.globalTimeline.clear();gsap.ticker.sleep();};
  }
  const modes = ['Close', 'Open'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　24</small><h1>Clamp</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Clamp in motion" role="img" {@attach kinetic}>
      <g class="body"><g class="swing">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*509)+')'}><rect x="86" y="69" width="814" height="137" rx="4" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g><g class="body"><g class="swing"><text x="502" y="536" text-anchor="middle" textLength="832" lengthAdjust="spacingAndGlyphs" font-size="305" fill="var(--paper)" stroke="var(--ink)" stroke-width="14" transform="rotate(0 502 536)" >CLAMP</text></g></g>
    </svg>
  </section>
  <p>Two steel jaws squeeze the letters into a block.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(87.7% 0.219 135.2); --paper: oklch(22.9% 0.026 149.2); --ink: oklch(94.1% 0.061 99.4); --spot: oklch(46.1% 0.083 155.7); --shade: oklch(59.0% 0.115 149.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
  section {grid-area:plate;overflow:hidden;position:relative;background:repeating-linear-gradient(-60deg,var(--shade) 0 62px,var(--spot) 62px 123px)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:rotate(8deg) scaleX(.73)}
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
    @keyframes bend {from{}to{transform:scaleY(.68);}}
  }
  
</style>
