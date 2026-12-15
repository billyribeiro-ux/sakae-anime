<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['fruit','bloom']) {
        reveal.to(type,{scrambleText:{text,chars:'草木雲雨',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Sweet Stem</h1>
    <small>Type Foundry　/　15</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="bloom alternating with fruit" {@attach engrave}>
      <g class="plate"><path d="M-398 254C153 51 -102 -312 398 -233" fill="none" stroke="var(--shade)" stroke-width="38" /></g><text x="0" y="74" text-anchor="middle" textLength="642" lengthAdjust="spacingAndGlyphs" font-size="212" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(11 0 74)" class="run" paint-order="stroke fill">bloom</text><g class="gauge">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*72.0)+' 0 0)'}><ellipse cx="13" cy="-189" rx="35" ry="93" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
    </svg>
  </figure>
  <footer>
    <span>bloom → fruit</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(76.4% 0.156 95.8); --paper: oklch(17.1% 0.004 185.7); --ink: oklch(90.4% 0.018 120.6); --spot: oklch(54.6% 0.152 58.8); --shade: oklch(63.6% 0.024 166.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-evenly;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:column;text-align:center}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(218deg)}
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
    .plate {animation:tick 5.82s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:scale(1.3)}}
  }
  figure{border-radius:50%;background:radial-gradient(ellipse,var(--shade),transparent 71%)}
</style>
