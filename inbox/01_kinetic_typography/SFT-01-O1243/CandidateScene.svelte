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
      for (const text of ['Dust','Film']) {
        reveal.to(type,{scrambleText:{text,chars:'+○□◈',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Dark Lens</h1>
    <small>Type Foundry　/　18</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="Film alternating with Dust" {@attach engrave}>
      <g class="plate">{#each Array.from({length:37},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*9.73)+' 0 0)'}><path d="M-8 -245H7V-100H-8Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g><text x="-22" y="78" text-anchor="middle" textLength="530" lengthAdjust="spacingAndGlyphs" font-size="338" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(-8 -22 78)" class="run" paint-order="stroke fill">Film</text><g class="gauge"><path d="M-301 135H214L312 78" fill="none" stroke="var(--spot)" stroke-width="12" /></g>
    </svg>
  </figure>
  <footer>
    <span>Film → Dust</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(97.0% 0.057 88.4); --paper: oklch(29.7% 0.039 253.6); --ink: oklch(97.0% 0.011 216.9); --spot: oklch(83.3% 0.114 244.6); --shade: oklch(72.2% 0.136 300.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-evenly;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:row-reverse;text-align:left}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(59deg)}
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
    .gauge {animation:tick 2.69s ease-in-out alternate infinite}
    .plate {animation:tick 4.98s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:translateY(-61px)}}
  }
  
</style>
