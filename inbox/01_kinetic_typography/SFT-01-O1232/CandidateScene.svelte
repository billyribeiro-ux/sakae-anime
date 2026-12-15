<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['SLOW','FAST']) {
        reveal.to(type,{scrambleText:{text,chars:'XYZVWT',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Cold Plate</h1>
    <small>Type Foundry　/　07</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="FAST alternating with SLOW" {@attach engrave}>
      <g class="plate"><rect x="-326" y="-141" width="660" height="269" rx="137" fill="var(--light)" stroke="var(--spot)" stroke-width="21" /></g><g class="gauge">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*90.0)+' 0 0)'}><ellipse cx="0" cy="0" rx="371" ry="57" fill="none" stroke="var(--shade)" stroke-width="8"/></g>
        {/each}</g><text x="0" y="71" text-anchor="middle" textLength="608" lengthAdjust="spacingAndGlyphs" font-size="198" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 0 71)" class="run" paint-order="stroke fill">FAST</text>
    </svg>
  </figure>
  <footer>
    <span>FAST → SLOW</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(97.0% 0.057 131.4); --paper: oklch(96.3% 0.029 312.3); --ink: oklch(24.2% 0.049 314.5); --spot: oklch(59.5% 0.199 294.7); --shade: oklch(83.0% 0.058 332.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-between;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:column;text-align:center}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(42deg)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {display:grid;grid-template-areas:"type type" "copy bar";grid-template-columns:54% 46%;grid-template-rows:1fr auto;gap:2dvh 0}
    header {grid-area:copy;flex-direction:row;align-items:center}
    h1 {font-size:min(4vw,10dvh)}
    footer {grid-area:bar;margin-left:4vw}
    figure {grid-area:type;height:100%}
    span {font-size:1.8vw}
  }
  @media(prefers-reduced-motion:no-preference) {
    .gauge {animation:tick 4.34s ease-in-out alternate infinite}
    .plate {animation:tick 4.56s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:scaleX(.73)}}
  }
  figure{background:linear-gradient(42deg,var(--shade),var(--paper),var(--shade));border-radius:50%}

</style>
