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
      for (const text of ['RX01','TX00']) {
        reveal.to(type,{scrambleText:{text,chars:'-+:=|!',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Packet</h1>
    <small>Type Foundry　/　03</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="TX00 alternating with RX01" {@attach engrave}>
      <g class="plate">{#each Array.from({length:19},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*18.947)+' 0 0)'}><rect x="-26" y="-284" width="38" height="164" rx="3" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <circle r={18+j*42} stroke="var(--ink)" stroke-width="4" fill="none"/>
        {/each}<rect x="-327" y="-86" width="654" height="189" rx="8" fill="var(--shade)" stroke="var(--paper)" stroke-width="12" /></g><text x="-6" y="47" text-anchor="middle" textLength="563" lengthAdjust="spacingAndGlyphs" font-size="172" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 -6 47)" class="run" paint-order="stroke fill">TX00</text><g class="gauge">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*71)+' '+(j*0)+')'}><rect x="-311" y="165" width="50" height="55" rx="10" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
  </figure>
  <footer>
    <span>TX00 → RX01</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(55.7% 0.221 274.4); --paper: oklch(16.1% 0.065 283.7); --ink: oklch(93.6% 0.003 125.5); --spot: oklch(84.8% 0.204 124.4); --shade: oklch(51.1% 0.143 269.7);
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
  header {flex-direction:column;text-align:center}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(134deg)}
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
    .plate {animation:tick 4.98s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:translate(-15px,47px) scale(.81)}}
  }
figure{background:radial-gradient(circle,var(--shade) 28%,transparent 28%)}main{background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px var(--paper)} @media(min-width:970px){main{grid-template-areas:"copy type" "bar type";grid-template-columns:37% 63%}header,footer{margin:0;flex-direction:column;align-items:stretch;text-align:left}h1{font-size:7.1vw}}
</style>