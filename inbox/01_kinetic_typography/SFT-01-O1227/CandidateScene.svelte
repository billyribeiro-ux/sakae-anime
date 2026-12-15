<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  import { gsap } from 'gsap';
  import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
  let invert=$state(false);

  function engrave(node:SVGSVGElement) {
    gsap.registerPlugin(ScrambleTextPlugin);
    const media=gsap.matchMedia();
    media.add('(prefers-reduced-motion:no-preference)',()=>{
      const type=node.querySelector('.run');
      const reveal=gsap.timeline({repeat:-1,repeatDelay:.96});
      for (const text of ['kaze','mizu']) {
        reveal.to(type,{scrambleText:{text,chars:'123456789',speed:.52},duration:1.9,ease:'sine.inOut'},'+=.76');
      }
    });
    return ()=>{media.revert();if(!gsap.globalTimeline.getChildren().length) gsap.ticker.sleep();};
  }
</script>

<main class={{inverted:invert}}>
  <header>
    <h1>Mori Ink</h1>
    <small>Type Foundry　/　02</small>
  </header>
  <figure>
    <svg viewBox="-420 -310 840 620" role="img" aria-label="mizu alternating with kaze" {@attach engrave}>
      <g class="plate"><circle cx="-122" cy="62" r="236" fill="var(--shade)" stroke="none" stroke-width="0"/><circle cx="-2" cy="-157" r="100" fill="var(--spot)" stroke="none" stroke-width="0"/></g><text x="14" y="80" text-anchor="middle" textLength="618" lengthAdjust="spacingAndGlyphs" font-size="257" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(8 14 80)" class="run" paint-order="stroke fill">mizu</text><g class="gauge">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 132)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--ink)" stroke-width="9" /></g></g>
        {/each}</g>
    </svg>
  </figure>
  <footer>
    <span>mizu → kaze</span>
    <button aria-pressed={invert} onclick={()=>invert=!invert}>{invert?'Positive':'Negative'}</button>
  </footer>
</main>

<style>
  main { --light:oklch(80.9% 0.104 67.2); --paper: oklch(28.0% 0.055 28.5); --ink: oklch(92.2% 0.030 94.6); --spot: oklch(71.8% 0.148 45.6); --shade: oklch(57.8% 0.036 150.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {isolation:isolate;display:flex;flex-direction:column;box-sizing:border-box;overflow:clip;justify-content:space-around;padding:5dvh 5vw;height:100dvh}
  header,footer {display:flex;gap:1.3em;align-items:center;justify-content:space-between}
  header {flex-direction:row-reverse;text-align:left}
  h1 {margin:0;font-size:clamp(2rem,8vw,6.5rem);line-height:.93;letter-spacing:-.05em}
  small {font:600 clamp(.8rem,1.2vw,1.55rem) system-ui;letter-spacing:.1em;text-transform:uppercase}
  span {font-size:clamp(1rem,3.8vw,2.5rem);letter-spacing:.05em}
  figure {height:51dvh;position:relative;margin:0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .gauge,.plate {transform-box:fill-box;transform-origin:center}
  .inverted figure {filter:invert(1) hue-rotate(67deg)}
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
    .plate {animation:tick 4.56s ease-in-out alternate-reverse infinite;animation-delay:-1s}
    figure {transition:filter .54s}
    @keyframes tick {to{transform:rotate(-19deg)}}
  }
  main{background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px) var(--paper)}
</style>
