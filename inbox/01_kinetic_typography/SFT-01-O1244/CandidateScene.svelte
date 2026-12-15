<script lang="ts">
  import '@fontsource-variable/unbounded';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['orbit','axial']) {
        reveal.to(type,{scrambleText:{text,chars:'✵⁂*+',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Polar Axis</h1>
    <small>Type Foundry　/　19</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="axial alternating with orbit" {@attach engrave}>
      <g class="plate">{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--spot)" stroke-width="4" fill="none"/>
        {/each}</g><text x="0" y="52" text-anchor="middle" textLength="601" lengthAdjust="spacingAndGlyphs" font-size="191" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(-6 0 52)" class="run" paint-order="stroke fill">axial</text><g class="gauge"><circle cx="221" cy="-118" r="73" fill="var(--light)" stroke="var(--ink)" stroke-width="5"/><circle cx="-244" cy="185" r="116" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
    </svg>
  </figure>
  <footer>
    <span>axial → orbit</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(77.9% 0.164 210.0); --paper: oklch(23.0% 0.002 83.6); --ink: oklch(97.0% 0.037 80.4); --spot: oklch(67.4% 0.239 11.0); --shade: oklch(91.2% 0.217 97.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
  .inverted figure {filter:invert(1) hue-rotate(126deg)}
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
    .gauge {animation:tick 3.02s ease-in-out alternate infinite}
    .plate {animation:tick 5.40s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:skewX(-16deg)}}
  }
  main{background:linear-gradient(90deg,transparent 50%,color-mix(in oklch,var(--spot) 21%,transparent) 50%) var(--paper)}
</style>
