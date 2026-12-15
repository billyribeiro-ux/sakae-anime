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
      for (const text of ['PILE','PIER']) {
        reveal.to(type,{scrambleText:{text,chars:'▒░■▀▪',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Plinth Bold</h1>
    <small>Type Foundry　/　01</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="PIER alternating with PILE" {@attach engrave}>
      <g class="plate"><path d="M-373 171V-200H391V55H-144V171Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g><text x="0" y="45" text-anchor="middle" textLength="704" lengthAdjust="spacingAndGlyphs" font-size="258" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 0 45)" class="run" paint-order="stroke fill">PIER</text><g class="gauge">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*69)+' '+(j*0)+')'}><rect x="-140" y="98" width="44" height="144" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
  </figure>
  <footer>
    <span>PIER → PILE</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(79.4% 0.156 93.8); --paper: oklch(24.8% 0.004 327.3); --ink: oklch(92.6% 0.016 99.7); --spot: oklch(79.0% 0.079 91.7); --shade: oklch(48.6% 0.103 63.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-between;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:row;text-align:left}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(0deg)}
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
    .plate {animation:tick 4.14s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:translateX(48px)}}
  }
  
figure{background:repeating-linear-gradient(42deg,var(--shade) 0 2rem,var(--paper) 2rem 5rem);border-radius:48% 0} svg{rotate:9deg} main{border-top:3vh solid var(--spot)}
</style>
