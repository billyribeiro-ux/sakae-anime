<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['BLOCK','PLAZA']) {
        reveal.to(type,{scrambleText:{text,chars:'123456789',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Rail Display</h1>
    <small>Type Foundry　/　22</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="PLAZA alternating with BLOCK" {@attach engrave}>
      <g class="plate">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="var(--shade)"/>
        {/each}{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g><g class="gauge"><rect x="-361" y="139" width="723" height="32" rx="6" fill="var(--ink)" stroke="none" stroke-width="0" /></g><text x="0" y="79" text-anchor="middle" textLength="648" lengthAdjust="spacingAndGlyphs" font-size="159" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 0 79)" class="run" paint-order="stroke fill">PLAZA</text>
    </svg>
  </figure>
  <footer>
    <span>PLAZA → BLOCK</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(93.1% 0.113 212.3); --paper: oklch(24.2% 0.045 253.4); --ink: oklch(95.0% 0.037 336.1); --spot: oklch(75.1% 0.188 2.8); --shade: oklch(61.1% 0.201 301.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-between;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:row-reverse;text-align:left}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(327deg)}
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
    .plate {animation:tick 4.56s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:rotate(-19deg)}}
  }
  
figure{overflow:clip}
</style>
