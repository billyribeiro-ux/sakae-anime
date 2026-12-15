<script lang="ts">
  import '@fontsource-variable/archivo';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['MUTE','LOUD']) {
        reveal.to(type,{scrambleText:{text,chars:'AENO',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Heavy Slab</h1>
    <small>Type Foundry　/　20</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="LOUD alternating with MUTE" {@attach engrave}>
      <g class="plate"><rect x="-345" y="-203" width="581" height="306" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /><rect x="-220" y="-77" width="579" height="290" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g><text x="9" y="79" text-anchor="middle" textLength="667" lengthAdjust="spacingAndGlyphs" font-size="206" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 9 79)" class="run" paint-order="stroke fill">LOUD</text><g class="gauge"><text x="-261" y="249" text-anchor="middle" textLength="191" lengthAdjust="spacingAndGlyphs" font-size="217" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 -261 249)" >×</text></g>
    </svg>
  </figure>
  <footer>
    <span>LOUD → MUTE</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(87.4% 0.086 341.0); --paper: oklch(43.4% 0.203 227.8); --ink: oklch(97.0% 0.029 61.3); --spot: oklch(89.5% 0.184 64.5); --shade: oklch(20.9% 0.021 201.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-around;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:column-reverse;text-align:center}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(193deg)}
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
    .plate {animation:tick 5.82s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:rotate(66deg)}}
  }
  h1{rotate:-4deg}
figure{overflow:clip}svg{rotate:11deg;scale:.89}
@media(max-width:969px){figure{border-radius:50% 0 0 0;background:repeating-linear-gradient(59deg,var(--shade) 0 35px,var(--paper) 35px 48px)}svg{rotate:-9deg;scale:.88} header{border-block:6px solid var(--shade);padding-block:1rem} h1{text-transform:uppercase}}
</style>
