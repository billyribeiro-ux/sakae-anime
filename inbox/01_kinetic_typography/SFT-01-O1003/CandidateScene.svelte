<script lang="ts">
  import '@fontsource-variable/newsreader';
  import { gsap } from 'gsap';

  function kinetic(stage:SVGSVGElement) {
    const scope = gsap.matchMedia();
    scope.add('(prefers-reduced-motion: no-preference)',()=>{
      gsap.fromTo(stage.querySelectorAll('text'),{fontWeight:300},{fontWeight:840,stagger:.09,duration:1.35,repeat:-1,yoyo:true,ease:'sine.inOut'});
    });
    return ()=>{scope.revert();gsap.globalTimeline.clear();gsap.ticker.sleep();};
  }
  const modes = ['Invert', 'Surface'];
  let charged = $state(false);
</script>

<main class={{ charged }}>
  <header><small>Type lab　/　03</small><h1>Tide</h1></header>
  <section>
    <svg viewBox="0 0 1000 800" preserveAspectRatio="none" aria-label="Tide in motion" role="img" {@attach kinetic}>
      <circle cx="508" cy="365" r="335" fill="var(--shade)" stroke="none" stroke-width="0"/><g class="body"><g transform="translate(0 810) scale(1 -1)"><text x="500" y="392" text-anchor="middle" textLength="888" lengthAdjust="spacingAndGlyphs" font-size="364" fill="var(--spot)" stroke="none" stroke-width="0" transform="rotate(0 500 392)" >Tide</text></g></g><g class="body"><g class="swing"><text x="500" y="385" text-anchor="middle" textLength="876" lengthAdjust="spacingAndGlyphs" font-size="354" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 500 385)" >Tide</text></g></g>{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*61)+')'}><path d="M32 413Q296 384 482 421T985 413" fill="none" stroke="var(--paper)" stroke-width="12" /></g>
        {/each}
    </svg>
  </section>
  <p>The reflection lifts before the letters sink.</p>
  <button aria-pressed={charged} onclick={()=>charged=!charged}>{modes[+charged]}</button>
</main>

<style>
  main { --light:oklch(78.5% 0.062 67.5); --paper: oklch(90.4% 0.026 82.4); --ink: oklch(25.2% 0.036 300.7); --spot: oklch(50.1% 0.138 31.8); --shade: oklch(74.1% 0.118 41.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;overflow:clip;display:grid;grid-template-areas:"head head" "plate plate" "sub control";grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr minmax(34vw,7rem);gap:3dvh 2vw;padding:4dvh 4vw}
  header {grid-area:head;align-self:center}
  small {font:600 clamp(.75rem,1.1vw,1.4rem)/1.4 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.84rem,7vw,4rem);margin:.13em 0 0;line-height:1;letter-spacing:-.04em}
  section {grid-area:plate;overflow:hidden;position:relative;background:linear-gradient(var(--paper) 50%,var(--light) 50%)}
  svg {width:100%;height:100%;position:absolute;inset:0}
  text {paint-order:stroke fill;stroke-linejoin:round;}
  .body {transform-box:fill-box;transform-origin:center}
  .charged .body {transform:rotate(180deg)}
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
    .swing {transform-box:fill-box;transform-origin:center;animation:bend 2.43s ease-in-out alternate infinite}
    @keyframes bend {from{}to{transform:translateY(-48px) skewX(-8deg);}}
  }
  
</style>
