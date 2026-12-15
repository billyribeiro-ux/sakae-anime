<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['DOOR','WALL']) {
        reveal.to(type,{scrambleText:{text,chars:'XYZVWT',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Beam Text</h1>
    <small>Type Foundry　/　17</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="WALL alternating with DOOR" {@attach engrave}>
      <g class="plate">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*52)+' '+(j*0)+')'}><rect x="-450" y="-340" width="26" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<rect x="-311" y="-136" width="620" height="238" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /></g><text x="-8" y="55" text-anchor="middle" textLength="579" lengthAdjust="spacingAndGlyphs" font-size="183" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 -8 55)" class="run" paint-order="stroke fill">WALL</text><g class="gauge"><path d="M-323 -190H327V188H-323Z" fill="none" stroke="var(--ink)" stroke-width="6" /></g>
    </svg>
  </figure>
  <footer>
    <span>WALL → DOOR</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(97.0% 0.109 90.7); --paper: oklch(26.9% 0.026 180.4); --ink: oklch(97.0% 0.045 86.4); --spot: oklch(83.1% 0.134 69.2); --shade: oklch(51.7% 0.059 189.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-around;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:row;text-align:left}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(352deg)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:970px) {
    main {display:grid;grid-template-areas:"copy type" "bar type";grid-template-columns:30% 70%;grid-template-rows:1fr auto;gap:2dvh 0}
    header {grid-area:copy;flex-direction:column-reverse;align-items:start}
    h1 {font-size:min(5.7vw,10dvh)}
    footer {grid-area:bar;flex-direction:column;align-items:stretch}
    figure {grid-area:type;height:100%}
    span {font-size:1.8vw}
  }
  @media(prefers-reduced-motion:no-preference) {
    .gauge {animation:tick 2.36s ease-in-out alternate infinite}
    .plate {animation:tick 4.56s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:scaleX(.73)}}
  }
  figure{clip-path:polygon(2% 0,100% 24%,97% 100%,3% 88%)}
</style>
