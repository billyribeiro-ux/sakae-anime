<script lang="ts">
  import '@fontsource-variable/fraunces';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['DN','UP']) {
        reveal.to(type,{scrambleText:{text,chars:'♡♢♧♤',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Glide</h1>
    <small>Type Foundry　/　14</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="UP alternating with DN" {@attach engrave}>
      <g class="plate">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*18)+')'}><path d="M-381 102L387 -188" fill="none" stroke="var(--shade)" stroke-width="12" /></g>
        {/each}</g><text x="-113" y="93" text-anchor="middle" textLength="492" lengthAdjust="spacingAndGlyphs" font-size="275" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(-19 -113 93)" class="run" paint-order="stroke fill">UP</text><g class="gauge">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*91)+')'}><path d="M184 54L248 -61L312 54Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
  </figure>
  <footer>
    <span>UP → DN</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(77.0% 0.111 24.6); --paper: oklch(87.7% 0.016 65.1); --ink: oklch(25.3% 0.050 13.6); --spot: oklch(42.4% 0.162 40.1); --shade: oklch(66.1% 0.095 67.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-around;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:row-reverse;text-align:left}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(151deg)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {display:grid;grid-template-areas:"type copy" "type bar";grid-template-columns:68% 32%;grid-template-rows:1fr auto;gap:2dvh 0}
    header {grid-area:copy;flex-direction:column-reverse;align-items:start}
    h1 {font-size:min(5.3vw,10dvh)}
    footer {grid-area:bar;flex-direction:column;align-items:stretch}
    figure {grid-area:type;height:100%}
    span {font-size:1.8vw}
  }
  @media(prefers-reduced-motion:no-preference) {
    .gauge {animation:tick 4.01s ease-in-out alternate infinite}
    .plate {animation:tick 5.40s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:translate(33px,-28px)}}
  }
  header{border-bottom:3px solid;padding-bottom:1rem}
</style>
