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
      for (const text of ['XYZ','ABC']) {
        reveal.to(type,{scrambleText:{text,chars:'AENO',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Unit Grotesk</h1>
    <small>Type Foundry　/　10</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="ABC alternating with XYZ" {@attach engrave}>
      <g class="plate">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*249)+' '+(j*0)+')'}><rect x="-355" y="-250" width="187" height="480" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g><text x="0" y="80" text-anchor="middle" textLength="626" lengthAdjust="spacingAndGlyphs" font-size="255" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 0 80)" class="run" paint-order="stroke fill">ABC</text><g class="gauge"><circle cx="-239" cy="-181" r="85" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="240" cy="183" r="85" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
    </svg>
  </figure>
  <footer>
    <span>ABC → XYZ</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(86.4% 0.086 13.0); --paper: oklch(95.0% 0.044 106.7); --ink: oklch(21.9% 0.009 93.4); --spot: oklch(51.5% 0.125 155.8); --shade: oklch(78.7% 0.159 49.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
  .inverted figure {filter:invert(1) hue-rotate(243deg)}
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
    .plate {animation:tick 5.82s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:rotate(66deg)}}
  }
  
figure{border-radius:61% 0;background:linear-gradient(90deg,transparent 50%,color-mix(in oklch,var(--spot) 21%,transparent) 50%)}svg{rotate:-16deg} header{border-left:2vw solid var(--shade);padding-left:2vw}
</style>
