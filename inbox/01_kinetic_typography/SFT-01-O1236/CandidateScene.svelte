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
      for (const text of ['PAGE','BOOK']) {
        reveal.to(type,{scrambleText:{text,chars:'▒░■▀▪',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Margin</h1>
    <small>Type Foundry　/　11</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="BOOK alternating with PAGE" {@attach engrave}>
      <g class="plate"><rect x="-361" y="-242" width="722" height="460" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /><path d="M0 -240V221" fill="none" stroke="var(--paper)" stroke-width="7" /></g><text x="12" y="-40" text-anchor="middle" textLength="562" lengthAdjust="spacingAndGlyphs" font-size="170" fill="var(--paper)" stroke="var(--ink)" stroke-width="8" transform="rotate(0 12 -40)" class="run" paint-order="stroke fill">BOOK</text><g class="gauge">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*23)+')'}><path d="M-280 0H265" fill="none" stroke="var(--paper)" stroke-width="7" /></g>
        {/each}</g>
    </svg>
  </figure>
  <footer>
    <span>BOOK → PAGE</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(93.1% 0.113 177.3); --paper: oklch(22.7% 0.072 275.9); --ink: oklch(97.0% 0.021 183.8); --spot: oklch(92.4% 0.114 184.7); --shade: oklch(70.4% 0.180 301.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-around;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:column;text-align:center}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(310deg)}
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
    .plate {animation:tick 4.14s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:translateX(48px)}}
  }
  
figure{overflow:clip}svg{rotate:6deg}
</style>
