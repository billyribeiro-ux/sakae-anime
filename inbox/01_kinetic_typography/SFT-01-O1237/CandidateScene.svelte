<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['super','ultra']) {
        reveal.to(type,{scrambleText:{text,chars:'123456789',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Nebula</h1>
    <small>Type Foundry　/　12</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="ultra alternating with super" {@attach engrave}>
      <g class="plate">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--spot)" stroke-width="12" /></g>
        {/each}</g><text x="-8" y="91" text-anchor="middle" textLength="659" lengthAdjust="spacingAndGlyphs" font-size="227" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(-13 -8 91)" class="run" paint-order="stroke fill">ultra</text><g class="gauge">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*40.0)+' 0 0)'}><circle cx="0" cy="-228" r="36" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
    </svg>
  </figure>
  <footer>
    <span>ultra → super</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(57.7% 0.221 253.4); --paper: oklch(93.4% 0.042 59.8); --ink: oklch(24.4% 0.081 236.2); --spot: oklch(46.2% 0.222 237.1); --shade: oklch(68.3% 0.221 17.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-evenly;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:column-reverse;text-align:center}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(17deg)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {display:grid;grid-template-areas:"copy bar" "type type";grid-template-columns:43% 57%;grid-template-rows:auto 1fr;gap:2dvh 0}
    header {grid-area:copy;flex-direction:row;align-items:center}
    h1 {font-size:min(3.4vw,10dvh)}
    footer {grid-area:bar;margin-left:4vw}
    figure {grid-area:type;height:100%}
    span {font-size:1.8vw}
  }
  @media(prefers-reduced-motion:no-preference) {
    .gauge {animation:tick 3.35s ease-in-out alternate infinite}
    .plate {animation:tick 4.56s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:rotate(-19deg)}}
  }
  main{background:radial-gradient(ellipse at top,var(--shade),transparent 58%) var(--paper)}
</style>
